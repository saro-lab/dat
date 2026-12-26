#![cfg(feature = "dat_cms")]

use dat::cms_manager::DatCmsManager;
use dat::error::DatError;
use std::time::Duration;

#[path = "support/http.rs"]
pub mod http;
use http::{MockServer, Response};

#[tokio::test]
async fn auto_sync_recovers_after_initial_failure_and_issues_a_verifiable_token() {
    let certificate = "ab.0.4102444800.4102444800.HMAC-SHA256-MFS.IV-AES128-GCM.AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8.8PHy8_T19vf4-fr7_P3-_w";
    let server = MockServer::start(vec![
        Response::status(503),
        Response::ok(format!("42\n{certificate}")),
        Response::ok("42").delayed(Duration::from_secs(5)),
    ])
    .await;
    let manager = DatCmsManager::builder()
        .url(&server.url())
        .unwrap()
        .token("testIssuer")
        .interval(Duration::from_millis(100))
        .build()
        .await;
    assert_eq!(
        manager.last_error().await,
        Some(DatError::CmsServerError(503))
    );
    assert_eq!(manager.issue("", ""), Err(DatError::ManagerNoCertificate));
    tokio::time::timeout(Duration::from_secs(5), async {
        while manager.get_version().await != 42 {
            tokio::time::sleep(Duration::from_millis(5)).await;
        }
    })
    .await
    .unwrap();
    assert_eq!(manager.last_error().await, None);
    assert!(
        server
            .authorization()
            .starts_with(&["testIssuer".to_owned(), "testIssuer".to_owned()])
    );
    let token = manager.issue("평문 🦄", "암호문 🔐").unwrap();
    let payload = manager.parse(token).unwrap();
    assert_eq!(payload.plain_text().unwrap(), "평문 🦄");
    assert_eq!(payload.secure_text().unwrap(), "암호문 🔐");
}
