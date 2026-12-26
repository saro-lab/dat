using Microsoft.Extensions.Logging;
using System.Text;
using Serilog;

namespace Saro.Dat.Tests;

public class ExampleCmsManagerTest
{
    private static ILoggerFactory CreateLoggerFactory()
    {
        Log.Logger = new LoggerConfiguration()
            .MinimumLevel.Debug()
            .WriteTo.Console(outputTemplate: "[{Timestamp:HH:mm:ss} {Level:u3}] {Message:lj}{NewLine}{Exception}")
            .CreateLogger();

        return LoggerFactory.Create(builder =>
        {
            builder.AddSerilog();
        });
    }

    [Test]
    public async Task UseDatCms()
    {
        using var loggerFactory = CreateLoggerFactory();
        var logger = loggerFactory.CreateLogger<DatCmsManager>();

        using var cert = DatCertificate.Generate(1, Unixtime.Now() - 10, 600, 60,
            DatSignatureAlgorithm.MlDsa65, DatCryptoAlgorithm.IvAes256Gcm);
        var handler = new FixtureHandler { Body = Encoding.ASCII.GetBytes($"42\n{cert.Exports()}") };
        using var client = new HttpClient(handler);
        await using var manager = await DatCmsManager.Builder()
            .Client(client)
            .IntervalOff()
            .Token("fixture")
            .Logger(logger)
            .BuildAsync();

        Assert.That(manager.LastError, Is.Null);
        Assert.That(manager.GetVersion(), Is.EqualTo(42));
        const string plain = "Unicode 유니코드 ユニコード 万国码 يونيكود यूनिकोड Юникод 🦄💻";
        const string secure = "Ciphertext 암호문 暗号文 密文 Шифротекст Texte chiffré Geheimtext نص مشفر सिफरपाठ 🔐";
        var payload = manager.Parse(manager.Issue(plain, secure));
        Assert.That(payload.Plain, Is.EqualTo(plain));
        Assert.That(payload.Secure, Is.EqualTo(secure));
    }
}
