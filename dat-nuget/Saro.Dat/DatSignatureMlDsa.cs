using System.Security.Cryptography;
using Org.BouncyCastle.Crypto.Parameters;
using Org.BouncyCastle.Crypto.Signers;

namespace Saro.Dat;

internal sealed class DatSignatureMlDsa : IDatSignature
{
    private readonly DatSignatureAlgorithm _algorithm;
    private readonly MLDsaPrivateKeyParameters? _private;
    private readonly MLDsaPublicKeyParameters _public;
    private readonly int _signatureSize;

    private DatSignatureMlDsa(DatSignatureAlgorithm algorithm, MLDsaPrivateKeyParameters? signingKey,
        MLDsaPublicKeyParameters verifyingKey, int signatureSize)
    {
        _algorithm = algorithm;
        _private = signingKey;
        _public = verifyingKey;
        _signatureSize = signatureSize;
    }

    public static IDatSignature Generate(DatSignatureAlgorithm algorithm)
    {
        var seed = RandomNumberGenerator.GetBytes(32);
        try { return FromKey(algorithm, seed); }
        finally { CryptographicOperations.ZeroMemory(seed); }
    }

    public static IDatSignature FromKey(DatSignatureAlgorithm algorithm, byte[] key)
    {
        if (key == null) throw new DatException(DatErrorCode.ConfigArgumentInvalid, "signature key bytes are null");
        var (parameters, publicSize, signatureSize) = algorithm switch
        {
            DatSignatureAlgorithm.MlDsa44 => (MLDsaParameters.ml_dsa_44, 1312, 2420),
            DatSignatureAlgorithm.MlDsa65 => (MLDsaParameters.ml_dsa_65, 1952, 3309),
            DatSignatureAlgorithm.MlDsa87 => (MLDsaParameters.ml_dsa_87, 2592, 4627),
            _ => throw new DatException(DatErrorCode.ConfigAlgUnsupported, $"unknown ML-DSA algorithm: {algorithm}")
        };
        if (key.Length == 32)
        {
            var signingKey = MLDsaPrivateKeyParameters.FromSeed(parameters, (byte[])key.Clone());
            return new DatSignatureMlDsa(algorithm, signingKey, signingKey.GetPublicKey(), signatureSize);
        }
        if (key.Length == publicSize)
            return new DatSignatureMlDsa(algorithm, null, MLDsaPublicKeyParameters.FromEncoding(parameters, key), signatureSize);
        throw new DatException(DatErrorCode.KeyInvalid, "unexpected ML-DSA key size");
    }

    public byte[] Sign(byte[] body)
    {
        if (_private == null) throw new DatException(DatErrorCode.SigKeyMissing, "this key is verify-only");
        try
        {
            var signer = new MLDsaSigner(_public.Parameters, deterministic: false);
            signer.Init(true, _private);
            signer.BlockUpdate(body, 0, body.Length);
            return signer.GenerateSignature();
        }
        catch (Exception e)
        {
            throw new DatException(DatErrorCode.SigBackend, "ML-DSA signing failed", e);
        }
    }

    public bool Verify(byte[] body, byte[] signature)
    {
        if (signature.Length != _signatureSize) throw new DatException(DatErrorCode.SigMalformed, "unexpected ML-DSA signature size");
        try
        {
            var verifier = new MLDsaSigner(_public.Parameters, deterministic: false);
            verifier.Init(false, _public);
            verifier.BlockUpdate(body, 0, body.Length);
            return verifier.VerifySignature(signature);
        }
        catch (Exception e)
        {
            throw new DatException(DatErrorCode.SigBackend, "ML-DSA verification failed", e);
        }
    }

    public byte[] ExportKey(bool verifyOnly = false) =>
        verifyOnly || _private == null ? _public.GetEncoded() : _private.GetSeed();
    public DatSignatureAlgorithm Algorithm() => _algorithm;
    public bool Signable() => _private != null;
    public bool SupportVerifyOnly() => true;
    public object Clone() => new DatSignatureMlDsa(_algorithm, _private, _public, _signatureSize);
    IDatSignature IDatSignature.Clone() => (IDatSignature)Clone();
}
