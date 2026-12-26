package test.kt

import me.saro.dat.dat.DatCmsManager
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertNull
import org.junit.jupiter.api.Test

class ExampleCmsManagerTest {
    @Test
    fun test() {
        ExampleCmsServer().use { server ->
            DatCmsManager.builder().uri(server.uri).intervalOff().token("fixture").build().use { manager ->
                assertNull(manager.lastError())
                assertEquals(42L, manager.getVersion())
                val plain = "Unicode 유니코드 ユニコード 万国码 يونيكود यूनिकोड Юникод 🦄💻"
                val secure = "Ciphertext 암호문 暗号文 密文 Шифротекст Texte chiffré Geheimtext نص مشفر सिफरपाठ 🔐"
                val dat = manager.issue(plain, secure).getOrThrow()
                val payload = manager.parse(dat).getOrThrow()
                assertEquals(plain, payload.plain)
                assertEquals(secure, payload.secure)
            }
        }
    }
}
