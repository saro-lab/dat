package test.kt

import com.sun.net.httpserver.HttpServer
import me.saro.dat.Unixtime
import me.saro.dat.crypto.DatCryptoAlgorithm
import me.saro.dat.dat.DatCertificate
import me.saro.dat.signature.DatSignatureAlgorithm
import java.net.InetSocketAddress

class ExampleCmsServer : AutoCloseable {
    private val server = HttpServer.create(InetSocketAddress("127.0.0.1", 0), 0)
    val uri = "http://127.0.0.1:${server.address.port}"

    init {
        val cert = DatCertificate.generate(
            1, Unixtime.now() - 10, 600, 60, DatSignatureAlgorithm.ML_DSA_65, DatCryptoAlgorithm.IV_AES256_GCM
        )
        val body = "42\n${cert.exports()}".toByteArray(Charsets.US_ASCII)
        server.createContext("/v1/certs") { exchange ->
            exchange.use {
                if (it.requestURI.toString() != "/v1/certs?version=0" || it.requestHeaders.getFirst("Authorization") != "fixture") {
                    it.sendResponseHeaders(400, -1)
                } else {
                    it.sendResponseHeaders(200, body.size.toLong())
                    it.responseBody.write(body)
                }
            }
        }
        server.start()
    }

    override fun close() = server.stop(0)
}
