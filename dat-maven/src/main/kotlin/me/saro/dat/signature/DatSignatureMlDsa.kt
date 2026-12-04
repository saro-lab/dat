package me.saro.dat.signature

import me.saro.dat.exception.DatErrorCode
import me.saro.dat.exception.DatException
import org.bouncycastle.crypto.params.MLDSAParameters
import org.bouncycastle.crypto.params.MLDSAPrivateKeyParameters
import org.bouncycastle.crypto.params.MLDSAPublicKeyParameters
import org.bouncycastle.crypto.params.ParametersWithRandom
import org.bouncycastle.crypto.signers.MLDSASigner
import java.security.SecureRandom

internal class DatSignatureMlDsa private constructor(
    private val algorithm: DatSignatureAlgorithm,
    private val signingKey: MLDSAPrivateKeyParameters?,
    private val verifyingKey: MLDSAPublicKeyParameters,
    private val signatureSize: Int,
) : DatSignature {
    companion object {
        private val random = SecureRandom()

        private data class Profile(val params: MLDSAParameters, val publicSize: Int, val signatureSize: Int)
        private val profiles = mapOf(
            DatSignatureAlgorithm.ML_DSA_44 to Profile(MLDSAParameters.ml_dsa_44, 1312, 2420),
            DatSignatureAlgorithm.ML_DSA_65 to Profile(MLDSAParameters.ml_dsa_65, 1952, 3309),
            DatSignatureAlgorithm.ML_DSA_87 to Profile(MLDSAParameters.ml_dsa_87, 2592, 4627),
        )

        fun generate(algorithm: DatSignatureAlgorithm): DatSignature {
            val seed = ByteArray(32).also(random::nextBytes)
            return try { fromKey(algorithm, seed) } finally { seed.fill(0) }
        }

        fun fromKey(algorithm: DatSignatureAlgorithm, key: ByteArray): DatSignature {
            val profile = profiles.getValue(algorithm)
            return when (key.size) {
                32 -> {
                    val signingKey = MLDSAPrivateKeyParameters(profile.params, key.copyOf())
                    DatSignatureMlDsa(algorithm, signingKey, signingKey.publicKeyParameters, profile.signatureSize)
                }
                profile.publicSize -> DatSignatureMlDsa(algorithm, null, MLDSAPublicKeyParameters(profile.params, key), profile.signatureSize)
                else -> throw DatException(DatErrorCode.KEY_INVALID, "unexpected ML-DSA key size")
            }
        }
    }

    override fun algorithm() = algorithm
    override fun signable() = signingKey != null
    override fun supportVerifyOnly() = true
    override fun exportKey(verifyOnly: Boolean): ByteArray =
        if (verifyOnly || signingKey == null) verifyingKey.encoded else signingKey.seed

    override fun sign(body: ByteArray): ByteArray {
        val key = signingKey ?: throw DatException(DatErrorCode.SIG_KEY_MISSING, "this key is verify-only")
        return try {
            MLDSASigner().run {
                init(true, ParametersWithRandom(key, random))
                update(body, 0, body.size)
                generateSignature()
            }
        } catch (e: Exception) {
            throw DatException(DatErrorCode.SIG_BACKEND, "ML-DSA signing failed", e)
        }
    }

    override fun verify(body: ByteArray, signature: ByteArray): Boolean {
        if (signature.size != signatureSize) throw DatException(DatErrorCode.SIG_MALFORMED, "unexpected ML-DSA signature size")
        return try {
            MLDSASigner().run {
                init(false, verifyingKey)
                update(body, 0, body.size)
                verifySignature(signature)
            }
        } catch (e: Exception) {
            throw DatException(DatErrorCode.SIG_BACKEND, "ML-DSA verification failed", e)
        }
    }

    override fun clone(): DatSignature = DatSignatureMlDsa(algorithm, signingKey, verifyingKey, signatureSize)
}
