use crate::error::DatError;
use crate::signature::{DatSignature, DatSignatureAlgorithm};
use aws_lc_rs::signature::{
    KeyPair, ML_DSA_44, ML_DSA_44_SIGNING, ML_DSA_65, ML_DSA_65_SIGNING, ML_DSA_87,
    ML_DSA_87_SIGNING, PqdsaKeyPair, UnparsedPublicKey,
};
use zeroize::Zeroizing;

pub(crate) fn from_or_new_mldsa(
    new: bool,
    algorithm: DatSignatureAlgorithm,
    key: &[u8],
) -> Result<DatSignature, DatError> {
    let (signing, verifying) = match algorithm {
        DatSignatureAlgorithm::MlDsa44 => (&ML_DSA_44_SIGNING, &ML_DSA_44),
        DatSignatureAlgorithm::MlDsa65 => (&ML_DSA_65_SIGNING, &ML_DSA_65),
        DatSignatureAlgorithm::MlDsa87 => (&ML_DSA_87_SIGNING, &ML_DSA_87),
        _ => return Err(DatError::ConfigAlgUnsupported(algorithm.to_string())),
    };
    let (private, public) = if !new && key.len() == signing.public_key_len() {
        (None, key.to_vec())
    } else {
        let mut seed = Zeroizing::new([0u8; 32]);
        if new {
            aws_lc_rs::rand::fill(seed.as_mut())
                .map_err(|_| DatError::InternalUnknown("ML-DSA seed generation failed"))?;
        } else if key.len() == seed.len() {
            seed.copy_from_slice(key);
        } else {
            return Err(DatError::KeyInvalid(
                "ML-DSA key must be a seed or a raw public key",
            ));
        }
        let pair = PqdsaKeyPair::from_seed(signing, seed.as_ref())
            .map_err(|_| DatError::KeyInvalid("ML-DSA seed rejected"))?;
        let public = pair.public_key().as_ref().to_vec();
        (Some((pair, seed)), public)
    };
    Ok(DatSignature::MlDsa(
        algorithm,
        private,
        UnparsedPublicKey::new(verifying, public),
        signing.signature_len(),
    ))
}

pub(crate) fn sign_mldsa(
    pair: &PqdsaKeyPair,
    len: usize,
    data: &[u8],
) -> Result<Box<[u8]>, DatError> {
    let mut signature = vec![0u8; len];
    let written = pair
        .sign(data, &mut signature)
        .map_err(|_| DatError::SigBackend("ML-DSA signing failed"))?;
    if written != len {
        return Err(DatError::SigBackend("unexpected ML-DSA signature length"));
    }
    Ok(signature.into_boxed_slice())
}
