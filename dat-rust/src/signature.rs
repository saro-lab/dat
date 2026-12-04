use crate::error::DatError;
use crate::signature::DatSignature::{Ecdsa, HmacShaMfs};
use crate::signature::DatSignatureAlgorithm::{
    EcdsaP256, EcdsaP384, EcdsaP521, HmacSha256Mfs, HmacSha384Mfs, HmacSha512Mfs, MlDsa44, MlDsa65,
    MlDsa87,
};
use crate::signature_ecdsa::{export_key_ecdsa, from_or_new_ecdsa, sign_ecdsa, verify_ecdsa};
use crate::signature_hmac::{from_or_new_hmac, sign_hmac, verify_hmac};
use crate::signature_mldsa::{from_or_new_mldsa, sign_mldsa};
use aws_lc_rs::hmac::Key;
use aws_lc_rs::signature::{EcdsaKeyPair, PqdsaKeyPair, UnparsedPublicKey};
use std::fmt::Display;
use std::str::FromStr;
use zeroize::{Zeroize, Zeroizing};

#[repr(u8)]
#[derive(Debug, Clone, Copy, Eq, PartialEq)]
pub enum DatSignatureAlgorithm {
    HmacSha256Mfs,
    HmacSha384Mfs,
    HmacSha512Mfs,
    EcdsaP256,
    EcdsaP384,
    EcdsaP521,
    MlDsa44,
    MlDsa65,
    MlDsa87,
}

impl DatSignatureAlgorithm {
    #[inline]
    pub fn list() -> &'static [DatSignatureAlgorithm] {
        &[
            HmacSha256Mfs,
            HmacSha384Mfs,
            HmacSha512Mfs,
            EcdsaP256,
            EcdsaP384,
            EcdsaP521,
            MlDsa44,
            MlDsa65,
            MlDsa87,
        ]
    }

    #[inline]
    pub fn as_str(&self) -> &'static str {
        match self {
            HmacSha256Mfs => "HMAC-SHA256-MFS",
            HmacSha384Mfs => "HMAC-SHA384-MFS",
            HmacSha512Mfs => "HMAC-SHA512-MFS",
            EcdsaP256 => "ECDSA-P256",
            EcdsaP384 => "ECDSA-P384",
            EcdsaP521 => "ECDSA-P521",
            MlDsa44 => "ML-DSA-44",
            MlDsa65 => "ML-DSA-65",
            MlDsa87 => "ML-DSA-87",
        }
    }
}

impl FromStr for DatSignatureAlgorithm {
    type Err = DatError;
    fn from_str(s: &str) -> Result<Self, Self::Err> {
        match s {
            "HMAC-SHA256-MFS" => Ok(HmacSha256Mfs),
            "HMAC-SHA384-MFS" => Ok(HmacSha384Mfs),
            "HMAC-SHA512-MFS" => Ok(HmacSha512Mfs),
            "ECDSA-P256" => Ok(EcdsaP256),
            "ECDSA-P384" => Ok(EcdsaP384),
            "ECDSA-P521" => Ok(EcdsaP521),
            "ML-DSA-44" => Ok(MlDsa44),
            "ML-DSA-65" => Ok(MlDsa65),
            "ML-DSA-87" => Ok(MlDsa87),
            _ => Err(DatError::ConfigAlgUnsupported(format!(
                "unknown signature algorithm: {s}"
            ))),
        }
    }
}

impl Display for DatSignatureAlgorithm {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        f.write_str(self.as_str())
    }
}

pub enum DatSignature {
    Ecdsa(
        DatSignatureAlgorithm,
        Option<EcdsaKeyPair>,
        UnparsedPublicKey<Vec<u8>>,
    ),
    HmacShaMfs(DatSignatureAlgorithm, Key, Vec<u8>),
    MlDsa(
        DatSignatureAlgorithm,
        Option<(PqdsaKeyPair, Zeroizing<[u8; 32]>)>,
        UnparsedPublicKey<Vec<u8>>,
        usize,
    ),
}

impl DatSignature {
    pub fn generate(algorithm: DatSignatureAlgorithm) -> Result<Self, DatError> {
        Self::from_or_new(true, algorithm, &[])
    }

    pub fn from_key(
        algorithm: DatSignatureAlgorithm,
        key: &[u8],
    ) -> Result<DatSignature, DatError> {
        Self::from_or_new(false, algorithm, key)
    }
    fn from_or_new(
        new: bool,
        algorithm: DatSignatureAlgorithm,
        key: &[u8],
    ) -> Result<DatSignature, DatError> {
        match algorithm {
            MlDsa44 | MlDsa65 | MlDsa87 => from_or_new_mldsa(new, algorithm, key),
            EcdsaP256 | EcdsaP384 | EcdsaP521 => from_or_new_ecdsa(new, algorithm, key),
            HmacSha256Mfs | HmacSha384Mfs | HmacSha512Mfs => from_or_new_hmac(new, algorithm, key),
        }
    }

    #[inline]
    pub fn algorithm(&self) -> DatSignatureAlgorithm {
        match self {
            Ecdsa(alg, _, _) | Self::MlDsa(alg, _, _, _) => *alg,
            HmacShaMfs(alg, _, _) => *alg,
        }
    }

    pub fn key_base64_len(&self) -> usize {
        match self.algorithm() {
            HmacSha256Mfs => 43,
            HmacSha384Mfs => 64,
            HmacSha512Mfs => 86,
            EcdsaP256 => 130,
            EcdsaP384 => 194,
            EcdsaP521 => 266,
            MlDsa44 | MlDsa65 | MlDsa87 if self.signable() => 43,
            MlDsa44 => 1750,
            MlDsa65 => 2603,
            MlDsa87 => 3456,
        }
    }

    #[inline]
    pub fn export_key(&self) -> Result<Vec<u8>, DatError> {
        self.export_key_option(false)
    }

    #[inline]
    pub fn export_verify_only_key(&self) -> Result<Vec<u8>, DatError> {
        self.export_key_option(true)
    }

    #[inline]
    pub fn export_key_option(&self, verify_only: bool) -> Result<Vec<u8>, DatError> {
        if verify_only && !self.support_verify_only() {
            return Err(DatError::KeyVerifyOnlyUnsupported(
                self.algorithm().to_string(),
            ));
        }
        match self {
            Ecdsa(alg, kp, pk) => export_key_ecdsa(*alg, kp, pk, verify_only),
            Self::MlDsa(_, Some((_, seed)), _, _) if !verify_only => Ok(seed.to_vec()),
            Self::MlDsa(_, _, public_key, _) => Ok(public_key.as_ref().to_vec()),
            HmacShaMfs(_, _, key_b) => Ok(key_b.clone()),
        }
    }

    pub fn sign(&self, data: &[u8]) -> Result<Box<[u8]>, DatError> {
        match self {
            Ecdsa(_, key_pair, _) => sign_ecdsa(key_pair, data),
            Self::MlDsa(_, Some((pair, _)), _, len) => sign_mldsa(pair, *len, data),
            Self::MlDsa(_, None, _, _) => Err(DatError::SigKeyMissing),
            HmacShaMfs(_, key, _) => sign_hmac(key, data),
        }
    }

    pub fn verify(&self, body: &[u8], sign: &[u8]) -> Result<(), DatError> {
        if sign.is_empty() {
            return Err(DatError::SigMalformed("signature is empty"));
        }
        match self {
            Ecdsa(_, _, public_key) => verify_ecdsa(public_key, body, sign),
            Self::MlDsa(_, _, _, len) if sign.len() != *len => Err(DatError::SigMalformed(
                "ML-DSA signature has the wrong length",
            )),
            Self::MlDsa(_, _, public_key, _) => public_key
                .verify(body, sign)
                .map_err(|_| DatError::SigMismatch),
            HmacShaMfs(_, key, _) => verify_hmac(key, body, sign),
        }
    }

    #[inline]
    pub fn signable(&self) -> bool {
        match self {
            Ecdsa(_, key_pair, _) => key_pair.is_some(),
            Self::MlDsa(_, key_pair, _, _) => key_pair.is_some(),
            HmacShaMfs(_, _, _) => true,
        }
    }

    #[inline]
    pub fn support_verify_only(&self) -> bool {
        match self {
            Ecdsa(_, _, _) | Self::MlDsa(_, _, _, _) => true,
            HmacShaMfs(_, _, _) => false,
        }
    }

    pub fn try_clone(&self) -> Result<Self, DatError> {
        let mut key = self.export_key_option(!self.signable())?;
        let cloned = Self::from_or_new(false, self.algorithm(), &key);
        key.zeroize();
        cloned
    }
}

impl Drop for DatSignature {
    fn drop(&mut self) {
        if let HmacShaMfs(_, _, key_b) = self {
            key_b.zeroize();
        }
    }
}
