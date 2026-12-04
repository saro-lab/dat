use dat::error::DatError;
use dat::signature::{DatSignature, DatSignatureAlgorithm};
use dat::util::{decode_base64_url, encode_base64_url};
use rand::RngExt;

fn rand_string() -> String {
    let mut rng = rand::rng();
    (0..100)
        .map(|_| rng.sample(rand::distr::Alphanumeric) as char)
        .collect()
}
fn test_key(alg: DatSignatureAlgorithm) -> Result<(), DatError> {
    let tag = format!("Signature {}", alg);
    let key = DatSignature::generate(alg)?;
    let key_b = key.export_key()?;
    let b64_key = encode_base64_url(&key_b);
    println!("{tag} Export {}", b64_key.len());
    assert_eq!(b64_key.len(), key.key_base64_len());
    let parse_key = DatSignature::from_key(alg, &*decode_base64_url(b64_key.clone())?)?;
    let rand_string = rand_string();
    let sign = encode_base64_url(key.sign(rand_string.as_bytes())?);
    println!("{tag} Sign {}", rand_string);
    let verify = parse_key
        .verify(rand_string.as_bytes(), &*decode_base64_url(sign.clone())?)
        .is_ok();
    println!("{tag} Verify {}", rand_string);
    assert!(verify);
    if key.support_verify_only() {
        let key_b = key.export_verify_only_key()?;
        let b64_key = encode_base64_url(&key_b);
        let parse_key = DatSignature::from_key(alg, &*decode_base64_url(b64_key)?)?;
        let verify = parse_key
            .verify(rand_string.as_bytes(), &*decode_base64_url(sign)?)
            .is_ok();
        assert!(verify);
        assert!(matches!(
            parse_key.sign(b"test"),
            Err(DatError::SigKeyMissing)
        ));
        println!("{tag} verify (verify only) {}", verify);
    }
    let un_verify = parse_key
        .verify(
            rand_string.as_bytes(),
            &*DatSignature::generate(alg)?.sign(rand_string.as_bytes())?,
        )
        .is_ok();
    println!("{tag} verify {} / unverify {}", verify, un_verify);
    assert!(!un_verify);
    Ok(())
}

#[test]
fn test() {
    let alg_arr = DatSignatureAlgorithm::list();
    alg_arr.iter().for_each(|alg| {
        (1..20).for_each(|_| assert!(test_key(*alg).is_ok()));
    })
}

#[test]
fn mldsa_wire_sizes_and_malformed_inputs() {
    use DatSignatureAlgorithm::*;
    for (alg, public_len, signature_len) in [
        (MlDsa44, 1312, 2420),
        (MlDsa65, 1952, 3309),
        (MlDsa87, 2592, 4627),
    ] {
        let seed = [7; 32];
        let key = DatSignature::from_key(alg, &seed).unwrap();
        assert_eq!(key.export_key().unwrap(), seed);
        let public = key.export_verify_only_key().unwrap();
        assert_eq!(public.len(), public_len);
        let verifier = DatSignature::from_key(alg, &public).unwrap();
        let sig = key.sign(b"hello").unwrap();
        assert_eq!(sig.len(), signature_len);
        assert!(matches!(
            verifier.verify(b"hello", &sig[..sig.len() - 1]),
            Err(DatError::SigMalformed(_))
        ));
        assert!(matches!(
            verifier.verify(b"different", &sig),
            Err(DatError::SigMismatch)
        ));
        assert!(matches!(
            DatSignature::from_key(alg, &[7; 31]),
            Err(DatError::KeyInvalid(_))
        ));
    }
}
