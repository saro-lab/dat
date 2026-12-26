package test.kt

import me.saro.dat.dat.DatCertificate
import me.saro.dat.dat.DatManager
import me.saro.dat.exception.DatErrorCode
import me.saro.dat.exception.DatException
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertThrows
import org.junit.jupiter.api.Test

class ManagerImportTest {
    private val keys = "HMAC-SHA256-MFS.IV-AES128-GCM.qJAPhAeRnxOPeR6acBQTt0ukGqmUNtlQX5co7HXJ6Yg.ofZMFCvJ8Y5gBY6vNHWF_Q"
    private val first = "a.0.32506362000.600.$keys"
    private val second = "b.0.32506363000.600.$keys"
    private val future = "c.32506364000.3600.600.$keys"
    private val expired = "d.0.1.1.$keys"
    private val conflict = "a.0.32506365000.600.HMAC-SHA256-MFS.IV-AES256-GCM.YjL8_kk2TOKbviSezPWZIsqniIyjPAHbhIeQrJypQrE.WTcgu6VnaLPxD4V-qpkwzpKPnhmApnFqb36G6YaPZ2U"
    private val manager = DatManager.newInstance()

    @Test
    fun python480BinaryPayload() {
        val certificate = "ab.0.4102444800.4102444800.HMAC-SHA256-MFS.IV-AES128-GCM.AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8.8PHy8_T19vf4-fr7_P3-_w"
        val token = "5900713820.ab.7Y-J66y4AA.f6G2IaW4hEKFhFB7Zcm8Hyn-yRo_ZYszYxgItsb6eQ.L7BNoXPZUitgHGT7hOsyjRQEQPJNJod0lBMBTjhipig"
        manager.imports(certificate, true)
        assertEquals(certificate, manager.exports(false))
        val payload = manager.parse(token).getOrThrow()
        assertEquals("평문\u0000", payload.plain)
        assertEquals(listOf<Byte>(0, -1, -128), payload.secureBytes.toList())
    }

    @Test
    fun mergePreservesKeysAndSelectsLatestActiveIssuer() {
        assertEquals(0, manager.imports(first, true))
        val token = manager.issue("plain", "secure").getOrThrow()
        val batch = listOf(future, conflict, expired, second).map { DatCertificate.parse(it) }
        assertEquals(3, manager.imports(batch, false))
        assertEquals(0, manager.imports(conflict, false))
        assertEquals(listOf(10L, 11L, 12L), manager.exportsIds())
        assertEquals("$first\n$second\n$future", manager.exports(false))
        assertEquals("secure", manager.parse(token).getOrThrow().secure)
        assertEquals("b", manager.issue("", "").getOrThrow().split('.')[1])

        assertEquals(0, manager.imports("$expired\n$second", true))
        assertEquals(second, manager.exports(false))
        assertEquals("DAT_CERT_NOT_FOUND", DatException.codeOf(manager.parse(token).exception))
    }

    @Test
    fun invalidBatchLeavesIssuerAndKeysUntouched() {
        manager.imports(first, true)
        val token = manager.issue("plain", "secure").getOrThrow()
        for (clear in listOf(false, true)) {
            val duplicate = listOf(second, first, conflict).map { DatCertificate.parse(it) }
            assertEquals(DatErrorCode.CERT_DUPLICATE_CID, assertThrows(DatException::class.java) {
                manager.imports(duplicate, clear)
            }.errorCode)
            assertEquals(DatErrorCode.CERT_MALFORMED, assertThrows(DatException::class.java) {
                manager.imports("$second\ninvalid", clear)
            }.errorCode)
            assertEquals(first, manager.exports(false))
            assertEquals("a", manager.issue("", "").getOrThrow().split('.')[1])
            assertEquals("secure", manager.parse(token).getOrThrow().secure)
        }
    }
}
