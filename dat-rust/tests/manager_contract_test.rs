use dat::certificate::DatCertificate;
use dat::dat::Dat;
use dat::error::{DatError, DatRetry};
use dat::manager::DatManager;
use dat::util::now_unix_timestamp;

const KEYS: &str = "HMAC-SHA256-MFS.IV-AES128-GCM.AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8.8PHy8_T19vf4-fr7_P3-_w";
const PYTHON_TOKEN: &str = "5900713820.ab.7Y-J66y4AA.f6G2IaW4hEKFhFB7Zcm8Hyn-yRo_ZYszYxgItsb6eQ.L7BNoXPZUitgHGT7hOsyjRQEQPJNJod0lBMBTjhipig";

fn cert(cid: u64, end: u64) -> String {
    format!("{cid:x}.0.{end}.4102444800.{KEYS}")
}

fn issuer(manager: &DatManager) -> u64 {
    Dat::try_from(manager.issue("", "").unwrap()).unwrap().cid()
}

#[test]
fn python_4_8_0_token_preserves_binary_fields_and_original_signed_bytes() {
    let manager = DatManager::new();
    let wire = cert(0xab, 4102444800);
    manager.import(&wire, true).unwrap();
    assert_eq!(manager.export(false).unwrap(), wire);
    let payload = manager.parse(PYTHON_TOKEN).unwrap();
    assert_eq!(payload.plain(), "평문\0".as_bytes());
    assert_eq!(payload.secure(), [0, 255, 128]);

    for changed in [
        PYTHON_TOKEN.replace(".ab.", ".AB."),
        PYTHON_TOKEN.replace(".ab.", ".000ab."),
        format!("0{PYTHON_TOKEN}"),
    ] {
        assert!(matches!(manager.parse(changed), Err(DatError::SigMismatch)));
    }
}

#[test]
fn merge_orders_by_end_preserves_ties_and_keeps_existing_cids() {
    let manager = DatManager::new();
    let a = cert(0xab, 4102444800);
    let b = cert(2, 4102444800);
    let c = cert(3, 4102444700);
    let changed = cert(0xab, 4102444900);
    manager.import(&a, true).unwrap();
    let delta = format!("{b}\r\n{changed}\r\n{c}\r\n");
    assert_eq!(manager.import(&delta, false).unwrap(), 2);
    assert_eq!(manager.export_cids(), [3, 0xab, 2]);
    assert_eq!(manager.export(false).unwrap(), format!("{c}\n{a}\n{b}"));
    assert_eq!(issuer(&manager), 2);
    assert_eq!(manager.import(&delta, false).unwrap(), 0);
    assert_eq!(issuer(&manager), 2);

    assert_eq!(manager.import(&changed, true).unwrap(), 1);
    assert_eq!(manager.export(false).unwrap(), changed);
    assert_eq!(issuer(&manager), 0xab);
}

#[test]
fn empty_or_invalid_import_never_partially_changes_certificates_or_issuer() {
    let manager = DatManager::new();
    let original = cert(0xab, 4102444800);
    manager.import(&original, false).unwrap();
    let next = cert(5, 4102444900);
    for clear in [false, true] {
        assert_eq!(manager.import(" \r\n", clear), Ok(0));
        assert_eq!(manager.import_certificates(vec![], clear), Ok(0));
        assert_eq!(
            manager.import(
                &format!("{next}\n{original}\n{}", cert(5, 4102444999)),
                clear
            ),
            Err(DatError::CertDuplicateCid)
        );
        assert!(matches!(
            manager.import(&format!("{next}\nbad"), clear),
            Err(DatError::CertMalformed(_))
        ));
        assert_eq!(manager.export(false).unwrap(), original);
        assert_eq!(issuer(&manager), 0xab);
        assert_eq!(manager.parse(PYTHON_TOKEN).unwrap().secure(), [0, 255, 128]);
    }
}

#[test]
fn expiration_filter_and_unavailable_issuer_keep_counts_and_error_priority() {
    let manager = DatManager::new();
    let now = now_unix_timestamp();
    let expired = format!("1.0.1.1.{KEYS}");
    let ended = cert(2, now - 60);
    let future = format!("3.{}.120.60.{KEYS}", now + 3600);
    assert_eq!(manager.import(&expired, true), Ok(1));
    assert!(manager.export_cids().is_empty());
    assert_eq!(manager.issue("", ""), Err(DatError::ManagerNoCertificate));
    assert_eq!(manager.import(&ended, false), Ok(1));
    let error = manager.issue("", "").unwrap_err();
    assert_eq!(error.cause(), Some(&DatError::CertIssuanceEnded));
    assert_eq!(error.retry(), DatRetry::Permanent);
    assert_eq!(manager.import(&future, false), Ok(1));
    let error = manager.issue("", "").unwrap_err();
    assert_eq!(error.cause(), Some(&DatError::CertNotYetIssuable));
    assert_eq!(error.retry(), DatRetry::Transient);
}

#[test]
fn field_counts_are_checked_before_expiry_or_algorithm_errors() {
    assert_eq!(
        "0.a...".parse::<Dat>().err().unwrap(),
        DatError::TokenExpired
    );
    for malformed in ["", "0", "0.a..", "0.a...AA."] {
        assert_eq!(
            malformed.parse::<Dat>().err().unwrap(),
            DatError::TokenMalformed("expected exactly 5 dot-separated fields")
        );
    }
    for malformed in ["", "0.0.1.1.BAD.BAD.x", "0.0.1.1.BAD.BAD.x.y."] {
        assert_eq!(
            malformed.parse::<DatCertificate>().err().unwrap(),
            DatError::CertMalformed("expected exactly 8 dot-separated fields")
        );
    }
}
