package test.java;

import me.saro.dat.Unixtime;
import me.saro.dat.crypto.DatCryptoAlgorithm;
import me.saro.dat.dat.DatCertificate;
import me.saro.dat.dat.DatManager;
import me.saro.dat.dat.Payload;
import me.saro.dat.signature.DatSignatureAlgorithm;
import org.junit.jupiter.api.Test;

import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.List;

public class ExampleTest {

    @Test
    public void selfTest() {
        DatManager manager = DatManager.newInstance();

        long unixTime = Unixtime.now();

        DatCertificate certificate = DatCertificate.generate(
                0,
        unixTime - 10,
                200,
                100,
                DatSignatureAlgorithm.ML_DSA_65,
                DatCryptoAlgorithm.IV_AES128_GCM
        );

        manager.imports(List.of(certificate), false);

        String plainData = "plain data 유니코드 !!! ABCD";
        String secureData = ">! secure data 암호화 데이터 @@@@";

        System.out.println("plain : " + plainData);
        System.out.println("secure : " + secureData);

        String dat = manager.issue(plainData, secureData).getOrThrow();
        System.out.println("dat : " + dat);

        Payload payload = manager.parse(dat).getOrThrow();

        String payloadPlain = payload.getPlain();
        String payloadSecure = payload.getSecure();

        System.out.println("payload plain : " + payloadPlain);
        System.out.println("payload secure : " + payloadSecure);

        assert plainData.equals(payloadPlain);
        assert secureData.equals(payloadSecure);
    }

    public void useDatCms() throws IOException, InterruptedException {

        DatManager manager = DatManager.newInstance();

        HttpClient client = HttpClient.newHttpClient();
        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create("http://localhost:8088/certificates"))
                .build();
        String body = client.send(request, HttpResponse.BodyHandlers.ofString()).body();
        System.out.println("get certificate :");
        System.out.println(body);

        manager.imports(body, false);
        System.out.println("certificate " + manager.exportsIds().size() + " imported.");

        String plainData = "plain data 유니코드 !!! ABCD";
        String secureData = ">! secure data 암호화 데이터 @@@@";

        System.out.println("plain : " + plainData);
        System.out.println("secure : " + secureData);

        String dat = manager.issue(plainData, secureData).getOrThrow();
        System.out.println("dat : " + dat);

        Payload payload = manager.parse(dat).getOrThrow();

        String payloadPlain = payload.getPlain();
        String payloadSecure = payload.getSecure();

        System.out.println("payload plain : " + payloadPlain);
        System.out.println("payload secure : " + payloadSecure);

        assert plainData.equals(payloadPlain);
        assert secureData.equals(payloadSecure);
    }

    @Test
    public void useDatFormat() {

        DatManager manager = DatManager.newInstance();

        String format = DatCertificate.generate(
                0, Unixtime.now(), 200, 100,
                DatSignatureAlgorithm.ML_DSA_65, DatCryptoAlgorithm.IV_AES256_GCM
        ).exports(false);

        manager.imports(format, false);

        String plainData = "plain data 유니코드 !!!";
        String secureData = ">! secure data 암호화 데이터";

        System.out.println("plain : " + plainData);
        System.out.println("secure : " + secureData);

        String dat = manager.issue(plainData, secureData).getOrThrow();
        System.out.println("dat : " + dat);

        Payload payload = manager.parse(dat).getOrThrow();

        String payloadPlain = payload.getPlain();
        String payloadSecure = payload.getSecure();

        System.out.println("payload plain : " + payloadPlain);
        System.out.println("payload secure : " + payloadSecure);

        assert plainData.equals(payloadPlain);
        assert secureData.equals(payloadSecure);
    }
}
