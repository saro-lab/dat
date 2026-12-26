package test.kt

import me.saro.dat.DatUtils.Companion.generateRandomBase62
import me.saro.dat.crypto.DatCryptoAlgorithm
import me.saro.dat.dat.DatCertificate
import me.saro.dat.dat.DatCertificate.Companion.generate
import me.saro.dat.dat.DatManager.Companion.issue
import me.saro.dat.dat.DatManager.Companion.newInstance
import me.saro.dat.signature.DatSignatureAlgorithm
import org.junit.jupiter.api.Test
import java.util.List

class ManagerTest {
    fun generate(
        kid: Long,
        signatureAlgorithm: DatSignatureAlgorithm,
        cryptoAlgorithm: DatCryptoAlgorithm
    ): DatCertificate {
        return generate(
            kid,
            System.currentTimeMillis() / 1000 - 10,
            200,
            100,
            signatureAlgorithm,
            cryptoAlgorithm
        )
    }

    @Test
    fun test() {
        val plain = generateRandomBase62(30)
        val secure = generateRandomBase62(30)
        val manager = newInstance()
        val dats: MutableList<String> = ArrayList<String>()
        var i: Long = 1

        for (signatureAlgorithm in DatSignatureAlgorithm.entries) {
            for (cryptoAlgorithm in DatCryptoAlgorithm.entries) {
                for (j in 0..19) {
                    val certificate = generate(i++, signatureAlgorithm, cryptoAlgorithm)
                    dats.add(issue(certificate, plain, secure).getOrThrow())
                    manager.imports(List.of<DatCertificate>(certificate), false)
                }
            }
        }

        val readManager = newInstance()
        readManager.imports(manager.exports(false), true)

        for (dat in dats) {
            val payload = readManager.parse(dat).getOrThrow()
            assert(plain == payload.plain)
            assert(secure == payload.secure)
            println("DatManager.PASS." + dat)
        }
    }
}
