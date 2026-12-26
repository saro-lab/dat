package test.java;

import me.saro.dat.dat.DatCmsManager;
import me.saro.dat.dat.Payload;
import org.junit.jupiter.api.Test;
import test.kt.ExampleCmsServer;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;

public class ExampleCmsManagerTest {
    @Test
    public void test() {
        try (var server = new ExampleCmsServer();
             var manager = DatCmsManager.builder().uri(server.getUri()).intervalOff().token("fixture").build()) {
            assertNull(manager.lastError());
            assertEquals(42L, manager.getVersion());
            String plain = "Unicode 유니코드 ユニコード 万国码 يونيكود यूनिकोड Юникод 🦄💻";
            String secure = "Ciphertext 암호문 暗号文 密文 Шифротекст Texte chiffré Geheimtext نص مشفر सिफरपाठ 🔐";
            String dat = manager.issue(plain, secure).getOrThrow();
            Payload payload = manager.parse(dat).getOrThrow();
            assertEquals(plain, payload.getPlain());
            assertEquals(secure, payload.getSecure());
        }
    }
}
