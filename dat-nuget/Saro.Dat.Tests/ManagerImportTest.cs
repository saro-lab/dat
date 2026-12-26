namespace Saro.Dat.Tests;

public class ManagerImportTest
{
    private const string Keys = "HMAC-SHA256-MFS.IV-AES128-GCM.qJAPhAeRnxOPeR6acBQTt0ukGqmUNtlQX5co7HXJ6Yg.ofZMFCvJ8Y5gBY6vNHWF_Q";
    private const string First = "a.0.32506362000.600." + Keys;
    private const string Second = "b.0.32506363000.600." + Keys;
    private const string Future = "c.32506364000.3600.600." + Keys;
    private const string Expired = "d.0.1.1." + Keys;
    private const string Conflict = "a.0.32506365000.600.HMAC-SHA256-MFS.IV-AES256-GCM.YjL8_kk2TOKbviSezPWZIsqniIyjPAHbhIeQrJypQrE.WTcgu6VnaLPxD4V-qpkwzpKPnhmApnFqb36G6YaPZ2U";

    [Test]
    public void Python480BinaryPayload()
    {
        const string certificate = "ab.0.4102444800.4102444800.HMAC-SHA256-MFS.IV-AES128-GCM.AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8.8PHy8_T19vf4-fr7_P3-_w";
        const string token = "5900713820.ab.7Y-J66y4AA.f6G2IaW4hEKFhFB7Zcm8Hyn-yRo_ZYszYxgItsb6eQ.L7BNoXPZUitgHGT7hOsyjRQEQPJNJod0lBMBTjhipig";
        using var manager = DatManager.NewInstance();
        manager.Imports(certificate, true);
        Assert.That(manager.Exports(false), Is.EqualTo(certificate));
        var payload = manager.Parse(token);
        Assert.That(payload.Plain, Is.EqualTo("평문\0"));
        Assert.That(payload.SecureBytes, Is.EqualTo(new byte[] { 0, 255, 128 }));
    }

    [Test]
    public void MergePreservesKeysAndSelectsLatestActiveIssuer()
    {
        using var manager = DatManager.NewInstance();
        Assert.That(manager.Imports(First, true), Is.EqualTo(1));
        var token = manager.Issue("plain", "secure");
        Assert.That(manager.Imports($"{Future}\n{Conflict}\n{Expired}\n{Second}", false), Is.EqualTo(3));
        Assert.That(manager.Imports(Conflict, false), Is.Zero);
        Assert.That(manager.ExportsIds(), Is.EqualTo(new long[] { 10, 11, 12 }));
        Assert.That(manager.Exports(false), Is.EqualTo($"{First}\n{Second}\n{Future}"));
        Assert.That(manager.Parse(token).Secure, Is.EqualTo("secure"));
        Assert.That(manager.Issue("", "").Split('.')[1], Is.EqualTo("b"));

        Assert.That(manager.Imports($"{Expired}\n{Second}", true), Is.EqualTo(1));
        Assert.That(manager.Exports(false), Is.EqualTo(Second));
        Assert.That(Assert.Throws<DatException>(() => manager.Parse(token))!.Code, Is.EqualTo(DatErrorCode.CertNotFound));
    }

    [TestCase(false)]
    [TestCase(true)]
    public void InvalidBatchLeavesIssuerAndKeysUntouched(bool clear)
    {
        using var manager = DatManager.NewInstance();
        manager.Imports(First, true);
        var token = manager.Issue("plain", "secure");
        using var first = DatCertificate.Parse(First);
        using var second = DatCertificate.Parse(Second);
        using var conflict = DatCertificate.Parse(Conflict);
        Assert.That(Assert.Throws<DatException>(() => manager.Imports([second, first, conflict], clear))!.Code,
            Is.EqualTo(DatErrorCode.CertDuplicateCid));
        Assert.That(Assert.Throws<DatException>(() => manager.Imports($"{Second}\n{First}\n{Conflict}", clear))!.Code,
            Is.EqualTo(DatErrorCode.CertDuplicateCid));
        Assert.That(Assert.Throws<DatException>(() => manager.Imports($"{Second}\ninvalid", clear))!.Code,
            Is.EqualTo(DatErrorCode.CertMalformed));
        Assert.That(manager.Exports(false), Is.EqualTo(First));
        Assert.That(manager.Issue("", "").Split('.')[1], Is.EqualTo("a"));
        Assert.That(manager.Parse(token).Secure, Is.EqualTo("secure"));
        Assert.DoesNotThrow(() => DatManager.Issue(first, "", ""));
    }
}
