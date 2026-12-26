#![cfg(not(feature = "container"))]

use dat::certificate::DatCertificate;
use serde_json::{Value, json};
use std::io::{Read, Write};
use std::net::{SocketAddr, TcpListener, TcpStream};
use std::process::{Child, Command, Stdio};
use std::time::{Duration, Instant};

struct Cms {
    child: Child,
    addr: SocketAddr,
}

impl Drop for Cms {
    fn drop(&mut self) {
        let _ = self.child.kill();
        let _ = self.child.wait();
    }
}

impl Cms {
    fn start() -> Self {
        let addr = TcpListener::bind("127.0.0.1:0")
            .unwrap()
            .local_addr()
            .unwrap();
        let child = Command::new(env!("CARGO_BIN_EXE_dat-cms"))
            .env("PORT", addr.port().to_string())
            .env("DEBUG", "0")
            .env("LOG_FILE", "")
            .env("LOG_CONSOLE", "0")
            .env("SINGLE_NODE", "")
            .env("DB_URI", "sqlite::memory:")
            .env("DB_CACHE_SECS", "3600")
            .env("TOKEN_MASTER", "master1,master2")
            .env("TOKEN_CERT_FULL", "full")
            .env("TOKEN_CERT_VERIFY", "verify")
            .stdout(Stdio::null())
            .spawn()
            .unwrap();
        let mut server = Self { child, addr };
        let deadline = Instant::now() + Duration::from_secs(10);
        while TcpStream::connect(addr).is_err() {
            assert!(
                server.child.try_wait().unwrap().is_none(),
                "CMS exited at startup"
            );
            assert!(Instant::now() < deadline, "CMS did not start");
            std::thread::sleep(Duration::from_millis(10));
        }
        server
    }

    fn request(&self, method: &str, path: &str, role: &str, expected: u16) -> String {
        let mut stream = TcpStream::connect(self.addr).unwrap();
        stream
            .set_read_timeout(Some(Duration::from_secs(5)))
            .unwrap();
        write!(stream, "{method} {path} HTTP/1.1\r\nHost: {}\r\nAuthorization: {role}\r\nConnection: close\r\nContent-Length: 0\r\n\r\n", self.addr).unwrap();
        let mut raw = String::new();
        stream.read_to_string(&mut raw).unwrap();
        let (headers, body) = raw.split_once("\r\n\r\n").unwrap();
        assert!(
            headers.starts_with(&format!("HTTP/1.1 {expected} ")),
            "{method} {path}: {headers}"
        );
        body.to_owned()
    }

    fn get(&self, path: &str, role: &str) -> String {
        self.request("GET", path, role, 200)
    }
}

#[test]
fn routes_enforce_independent_roles_and_validation_order() {
    let cms = Cms::start();
    assert_eq!(cms.get("/version", "master2"), env!("CARGO_PKG_VERSION"));
    assert_eq!(cms.get("/version/api", ""), "v1");
    for (path, role) in [
        ("/version", "full"),
        ("/v1/certs", "verify"),
        ("/v1/certs.json", "master1"),
        ("/v1/certs/verify-only", "full"),
        ("/v1/certs/verify-only.json", "master2"),
    ] {
        assert_eq!(
            cms.request("GET", path, "", 401),
            r#"{"code":"DAT_AUTH_UNAUTHORIZED"}"#
        );
        assert_eq!(
            cms.request("GET", path, role, 403),
            r#"{"code":"DAT_AUTH_FORBIDDEN"}"#
        );
    }
    for (sig, crypto, kind, rejected) in [
        ("ES256", "A256GCM", "signature", "ES256"),
        ("ML-DSA-65", "A256GCM", "crypto", "A256GCM"),
    ] {
        let path = format!("/v1/cert/{sig}/{crypto}/-1/0/0");
        let error = cms.request("POST", &path, "master1", 400);
        assert_eq!(
            serde_json::from_str::<Value>(&error).unwrap(),
            json!({"code":"DAT_REQ_ALG_UNSUPPORTED","details":{"kind":kind,"algorithm":rejected}})
        );
    }
    for args in ["-1/60/60", "0/0/60", "0/60/0", "0/60/315360001"] {
        let path = format!("/v1/cert/ML-DSA-65/IV-AES256-GCM/{args}");
        let error = cms.request("POST", &path, "master1", 400);
        assert_eq!(
            serde_json::from_str::<Value>(&error).unwrap()["code"],
            "DAT_REQ_MALFORMED"
        );
    }
    assert_eq!(cms.get("/v1/certs?version=0", "full"), "0");
}

#[test]
fn registration_refreshes_both_feeds_and_preserves_cursors_and_wire_bytes() {
    let cms = Cms::start();
    assert_eq!(cms.get("/v1/certs", "full"), "");
    for sig in ["HMAC-SHA256-MFS", "ML-DSA-65"] {
        let path = format!("/v1/cert/{sig}/IV-AES256-GCM/1200/3600/600");
        assert_eq!(cms.request("POST", &path, "master1", 200), "OK");
        if sig == "HMAC-SHA256-MFS" {
            assert_eq!(cms.get("/v1/certs/verify-only?version=0", "verify"), "1");
        }
    }
    let full = cms.get("/v1/certs", "full");
    let (first, second) = full.split_once('\n').unwrap();
    assert!(first.contains(".4800.600.HMAC-SHA256-MFS.IV-AES256-GCM."));
    assert!(second.contains(".3600.600.ML-DSA-65.IV-AES256-GCM."));
    let public = second
        .parse::<DatCertificate>()
        .unwrap()
        .export(true)
        .unwrap();
    assert_ne!(public, second);
    for (path, role, expected, incremental) in [
        ("/v1/certs", "full", full.as_str(), second),
        (
            "/v1/certs/verify-only",
            "verify",
            public.as_str(),
            public.as_str(),
        ),
    ] {
        assert_eq!(cms.get(path, role), expected);
        for (version, body) in [
            (0, format!("2\n{expected}")),
            (1, format!("2\n{incremental}")),
            (2, "2".to_owned()),
            (3, format!("2\n{expected}")),
        ] {
            let query = format!("?version={version}");
            assert_eq!(cms.get(&format!("{path}{query}"), role), body);
            let json_body = cms.get(&format!("{path}.json{query}"), role);
            let list = body.lines().skip(1).collect::<Vec<_>>();
            assert_eq!(
                serde_json::from_str::<Value>(&json_body).unwrap(),
                json!({"code":"ok","data":{"version":2,"list":list}})
            );
        }
    }
}
