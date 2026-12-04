using System.Text;

namespace Saro.Dat.Tests;

public class SignatureTest
{
    private void Unit(DatSignatureAlgorithm alg)
    {
        var body = Encoding.UTF8.GetBytes(DatUtils.GenerateRandomBase62(100));
        var signatureKey = IDatSignature.Generate(alg);
        var signatureKeyFail = IDatSignature.Generate(alg);

        var allKeyBytes = signatureKey.ExportKey(false);
        var verifyingKeyBytes = signatureKey.ExportKey(signatureKey.SupportVerifyOnly());

        var signatureKeyFrom = IDatSignature.FromKey(alg, allKeyBytes);
        var verifyKeyFrom = IDatSignature.FromKey(alg, verifyingKeyBytes);

        var sign = signatureKeyFrom.Sign(body);

        Assert.That(signatureKey.Verify(body, sign), Is.True);
        Assert.That(signatureKeyFrom.Verify(body, sign), Is.True);
        Assert.That(verifyKeyFrom.Verify(body, sign), Is.True);
        Assert.That(signatureKeyFail.Verify(body, sign), Is.False);
    }

    [TestCase(DatSignatureAlgorithm.MlDsa44, 1312, 2420)]
    [TestCase(DatSignatureAlgorithm.MlDsa65, 1952, 3309)]
    [TestCase(DatSignatureAlgorithm.MlDsa87, 2592, 4627)]
    public void MlDsaWireKeys(DatSignatureAlgorithm algorithm, int publicSize, int signatureSize)
    {
        var seed = Enumerable.Range(0, 32).Select(i => (byte)i).ToArray();
        var key = IDatSignature.FromKey(algorithm, seed);
        var oldSeed = (byte[])seed.Clone();
        Array.Clear(seed);
        Assert.That(key.ExportKey(), Is.EqualTo(oldSeed));
        var pub = key.ExportKey(true);
        Assert.That(pub, Has.Length.EqualTo(publicSize));
        var verifier = IDatSignature.FromKey(algorithm, pub);
        var body = Encoding.ASCII.GetBytes("dat-wire");
        var sig = key.Sign(body);
        Assert.That(sig, Has.Length.EqualTo(signatureSize));
        Assert.That(verifier.Verify(body, sig), Is.True);
        Assert.That(Assert.Throws<DatException>(() => verifier.Verify(body, sig[..^1]))!.Code, Is.EqualTo(DatErrorCode.SigMalformed));
        sig[0] ^= 1;
        Assert.That(verifier.Verify(body, sig), Is.False);
        Assert.That(Assert.Throws<DatException>(() => verifier.Sign(body))!.Code, Is.EqualTo(DatErrorCode.SigKeyMissing));
        Assert.That(Assert.Throws<DatException>(() => IDatSignature.FromKey(algorithm, new byte[33]))!.Code, Is.EqualTo(DatErrorCode.KeyInvalid));
    }

    [Test]
    public void Test()
    {
        foreach (DatSignatureAlgorithm algorithm in Enum.GetValues<DatSignatureAlgorithm>())
        {
            TestContext.Progress.WriteLine($"sign test - {algorithm.ToText()}");
            for (int i = 0; i < 20; i++)
            {
                Unit(algorithm);
            }
        }
    }
}
