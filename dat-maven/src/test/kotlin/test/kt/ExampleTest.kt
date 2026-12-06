package test.kt

import me.saro.dat.Unixtime.Companion.now
import me.saro.dat.crypto.DatCryptoAlgorithm
import me.saro.dat.dat.DatCertificate
import me.saro.dat.dat.DatCertificate.Companion.generate
import me.saro.dat.dat.DatManager.Companion.newInstance
import me.saro.dat.signature.DatSignatureAlgorithm
import org.junit.jupiter.api.Test
import java.io.IOException
import java.net.URI
import java.net.http.HttpClient
import java.net.http.HttpRequest
import java.net.http.HttpResponse
import java.util.List

class ExampleTest {
    @Test
    fun selfTest() {
        val manager = newInstance()

        val unixTime = now()

        val certificate = generate(
            0,
            unixTime - 10,
            200,
            100,
            DatSignatureAlgorithm.ML_DSA_65,
            DatCryptoAlgorithm.IV_AES128_GCM
        )

        manager.imports(List.of<DatCertificate>(certificate), false)

        val plainData = "plain data 유니코드 !!! ABCD"
        val secureData = ">! secure data 암호화 데이터 @@@@"

        println("plain : " + plainData)
        println("secure : " + secureData)

        val dat = manager.issue(plainData, secureData).getOrThrow()
        println("dat : " + dat)

        val payload = manager.parse(dat).getOrThrow()

        val payloadPlain = payload.plain
        val payloadSecure = payload.secure

        println("payload plain : " + payloadPlain)
        println("payload secure : " + payloadSecure)

        assert(plainData == payloadPlain)
        assert(secureData == payloadSecure)
    }

    @Throws(IOException::class, InterruptedException::class)
    fun useDatCms() {

        val manager = newInstance()

        val client = HttpClient.newHttpClient()
        val request = HttpRequest.newBuilder()
            .uri(URI.create("http://localhost:8088/certificates"))
            .build()
        val body = client.send<String>(request, HttpResponse.BodyHandlers.ofString()).body()
        println("get certificate :")
        println(body)

        manager.imports(body, false)
        println("certificate " + manager.exportsIds().size + " imported.")

        val plainData = "plain data 유니코드 !!! ABCD"
        val secureData = ">! secure data 암호화 데이터 @@@@"

        println("plain : " + plainData)
        println("secure : " + secureData)

        val dat = manager.issue(plainData, secureData).getOrThrow()
        println("dat : " + dat)

        val payload = manager.parse(dat).getOrThrow()

        val payloadPlain = payload.plain
        val payloadSecure = payload.secure

        println("payload plain : " + payloadPlain)
        println("payload secure : " + payloadSecure)

        assert(plainData == payloadPlain)
        assert(secureData == payloadSecure)
    }

    @Test
    fun useDatFormat() {

        val manager = newInstance()

        val format = generate(
            0, now(), 200, 100,
            DatSignatureAlgorithm.ML_DSA_65, DatCryptoAlgorithm.IV_AES256_GCM
        ).exports()

        manager.imports(format, false)

        val plainData = "plain data 유니코드 !!!"
        val secureData = ">! secure data 암호화 데이터"

        println("plain : " + plainData)
        println("secure : " + secureData)

        val dat = manager.issue(plainData, secureData).getOrThrow()
        println("dat : " + dat)

        val payload = manager.parse(dat).getOrThrow()

        val payloadPlain = payload.plain
        val payloadSecure = payload.secure

        println("payload plain : " + payloadPlain)
        println("payload secure : " + payloadSecure)

        assert(plainData == payloadPlain)
        assert(secureData == payloadSecure)
    }
}
