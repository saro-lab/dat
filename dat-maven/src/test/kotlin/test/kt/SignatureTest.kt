package test.kt

import me.saro.dat.DatUtils.Companion.encodeBase64Url
import me.saro.dat.DatUtils.Companion.generateRandomBase62
import me.saro.dat.signature.DatSignature.Companion.fromKey
import me.saro.dat.signature.DatSignature.Companion.generate
import me.saro.dat.exception.DatErrorCode
import me.saro.dat.exception.DatException
import me.saro.dat.signature.DatSignatureAlgorithm
import org.junit.jupiter.api.Assertions
import org.junit.jupiter.api.Test

class SignatureTest {
    fun unit(alg: DatSignatureAlgorithm) {
        val tag = "Signature " + alg
        val body = generateRandomBase62(100).toByteArray()
        val signatureKey = generate(alg)
        val signatureKeyFail = generate(alg)
        val keyBytes = signatureKey.exportKey(false)
        val verifyingKeyBytes = signatureKey.exportKey(signatureKey.supportVerifyOnly())
        val signatureKeyFrom = fromKey(alg, keyBytes)
        val verifyKeyFrom = fromKey(alg, verifyingKeyBytes)

        val sign = signatureKeyFrom.sign(body)

        Assertions.assertTrue(signatureKey.verify(body, sign))
        Assertions.assertTrue(signatureKeyFrom.verify(body, sign))
        Assertions.assertTrue(verifyKeyFrom.verify(body, sign))
        Assertions.assertFalse(signatureKeyFail.verify(body, sign))
        println(tag + " PASS : " + encodeBase64Url(keyBytes))
    }

    @Test
    fun mlDsaWireKeys() {
        val profiles = listOf(
            Triple(DatSignatureAlgorithm.ML_DSA_44, 1312, 2420),
            Triple(DatSignatureAlgorithm.ML_DSA_65, 1952, 3309),
            Triple(DatSignatureAlgorithm.ML_DSA_87, 2592, 4627),
        )
        for ((algorithm, publicSize, signatureSize) in profiles) {
            val seed = ByteArray(32) { it.toByte() }
            val expected = seed.copyOf()
            val key = fromKey(algorithm, seed)
            seed.fill(0)
            Assertions.assertArrayEquals(expected, key.exportKey())
            val pub = key.exportKey(true)
            Assertions.assertEquals(publicSize, pub.size)
            val verifier = fromKey(algorithm, pub)
            val message = "dat-wire".toByteArray()
            val sig = key.sign(message)
            Assertions.assertEquals(signatureSize, sig.size)
            Assertions.assertTrue(verifier.verify(message, sig))
            Assertions.assertEquals(DatErrorCode.SIG_MALFORMED, Assertions.assertThrows(DatException::class.java) {
                verifier.verify(message, sig.copyOf(sig.size - 1))
            }.errorCode)
            sig[0] = (sig[0].toInt() xor 1).toByte()
            Assertions.assertFalse(verifier.verify(message, sig))
            Assertions.assertEquals(DatErrorCode.SIG_KEY_MISSING,
                Assertions.assertThrows(DatException::class.java) { verifier.sign(message) }.errorCode)
            Assertions.assertEquals(DatErrorCode.KEY_INVALID,
                Assertions.assertThrows(DatException::class.java) { fromKey(algorithm, ByteArray(33)) }.errorCode)
        }
    }

    @Test
    fun test() {
        for (algorithm in DatSignatureAlgorithm.entries) {
            for (i in 0..19) {
                unit(algorithm)
            }
        }
    }
}
