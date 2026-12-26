import {assert, describe, expect, it} from 'vitest';
import {DatCryptoAlgorithms, DatManager, DatSignatureAlgorithms, DatUint8Array} from "./index.js";
import {generate, randomBase62} from "../test/helpers.js";

describe('DAT Manager Test', () => {
    it.each(['ML-DSA-44', 'ML-DSA-65', 'ML-DSA-87'] as const)('%s classifies signature errors', async algorithm => {
        const certificate = await generate(1, algorithm, 'IV-AES256-GCM');
        const manager = DatManager.from([certificate]);
        const fields = (await manager.issue('public', 'secret')).split('.');
        const signature = DatUint8Array.fromBase64Url(fields.pop()!);
        const tokenWith = (signatureBytes: Uint8Array) => [...fields, DatUint8Array.toBase64Url(signatureBytes)].join('.');

        await expect(manager.parse(tokenWith(signature.subarray(1)))).rejects.toMatchObject({code: 'DAT_SIG_MALFORMED'});
        await expect(manager.parse(tokenWith(DatUint8Array.concat(signature, Uint8Array.of(0))))).rejects.toMatchObject({code: 'DAT_SIG_MALFORMED'});
        signature[0] ^= 1;
        await expect(manager.parse(tokenWith(signature))).rejects.toMatchObject({code: 'DAT_SIG_MISMATCH'});
    });

    it('DAT Manager Test', {timeout: 30000}, async () => {

        let cid: number = 1;
        let certificates: string[] = [];
        let dats: string[] = [];

        const plain = randomBase62(10)
        const secure = randomBase62(10)

        for (const signatureAlgorithm of DatSignatureAlgorithms) {
            for (const cryptoAlgorithm of DatCryptoAlgorithms) {
                for (let i = 0; i < 10; i++) {
                    const newCertificate = await generate(cid++, signatureAlgorithm, cryptoAlgorithm);
                    const verifyOnly = newCertificate.pair() && i % 2 == 0;
                    certificates.push(await newCertificate.exports(verifyOnly))
                    dats.push(await DatManager.issue(newCertificate, plain, secure))
                }
            }
        }

        const certificateFormat = certificates.join("\n");

        const inOutManager = new DatManager();
        await inOutManager.imports(certificateFormat);

        const reOutManager = await inOutManager.exports();
        const manager = new DatManager();
        await manager.imports(reOutManager);

        for (const dat of dats) {
            const payload = await manager.parse(dat);
            assert.strictEqual(payload.plain, plain)
            assert.strictEqual(payload.secure, secure)
        }

        const duplicatedCertificates = [certificates[0], certificates[0]].join('\n');
        await (expect(async () => await manager.imports(duplicatedCertificates)).rejects.toThrow());

        for (let i = 0; i < 10; i++) {
            const dat = await inOutManager.issue(plain, secure);
            const payload = await manager.parse(dat);
            assert.strictEqual(payload.plain, plain)
            assert.strictEqual(payload.secure, secure)
        }
    });
});
