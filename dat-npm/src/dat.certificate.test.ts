import {assert, describe, expect, it, vi} from 'vitest';
import {DatArrayBuffer, DatCertificate, DatCryptoAlgorithms, DatManager, DatSignatureAlgorithms, DatUint8Array} from "./index.js";
import {generate, randomBase62} from "../test/helpers.js";

describe('Dat Certificate', () => {
    it('Dat Certificate', {timeout: 30000}, async () => {

        const failCertificate = await generate(99999, "ECDSA-P256", "IV-AES128-GCM")
        const plain = randomBase62(10)
        const plainBytes = DatArrayBuffer.from(plain)
        const secure = randomBase62(10)
        const secureBytes = DatUint8Array.from(secure)

        for (const signatureAlgorithm of DatSignatureAlgorithms) {
            for (const cryptoAlgorithm of DatCryptoAlgorithms) {
                for (let i = 0; i < 10; i++) {
                    const newCertificate = await generate(i, signatureAlgorithm, cryptoAlgorithm);
                    const verifyOnly = newCertificate.pair() && i % 2 == 0;
                    const exportCertificate = await newCertificate.exports(verifyOnly)
                    const importCertificate = await DatCertificate.imports(exportCertificate)
                    const reExportCertificate = await importCertificate.exports(verifyOnly)

                    assert.strictEqual(reExportCertificate, exportCertificate)

                    const datFormText = await DatManager.issue(newCertificate, plain, secure);
                    const payloadFromText = await DatManager.parse(importCertificate, datFormText);
                    assert.strictEqual(payloadFromText.plain, plain)
                    assert.strictEqual(payloadFromText.secure, secure)

                    const datFormBytes = await DatManager.issue(newCertificate, plainBytes, secureBytes);
                    const payloadFromBytes = await DatManager.parse(importCertificate, datFormBytes);
                    assert.strictEqual(payloadFromBytes.plain, plain)
                    assert.strictEqual(payloadFromBytes.secure, secure)

                    await (expect(async () => await DatManager.parse(failCertificate, datFormText)).rejects.toThrow());
                }
            }
        }

        const emptyTestCertificate = await generate(0, "ECDSA-P256", "IV-AES128-GCM")
        const emptyDat = await DatManager.issue(emptyTestCertificate, DatArrayBuffer.from(''), (DatArrayBuffer.from('')));
        const emptyPayload = await DatManager.parse(emptyTestCertificate, emptyDat);
        assert.strictEqual(emptyPayload.plain, '')
        assert.strictEqual(emptyPayload.secure, '')
    });
});

describe("issuance and expiration boundaries", () => {
    it.each([
        [99, false, false], [100, true, false], [110, true, false],
        [111, false, false], [115, false, false], [116, false, true],
    ] as const)("at second %d", async (now, issuable, expired) => {
        const {signature, crypto} = await generate(1, "HMAC-SHA256-MFS", "IV-AES128-GCM");
        const cert = new DatCertificate(1, 100, 10, 5, signature, crypto);
        vi.useFakeTimers({now: now * 1000});
        try {
            expect(cert.issuable()).toBe(issuable);
            expect(cert.expired()).toBe(expired);
            const manager = DatManager.from([cert]);
            expect(manager.find(1n)).toBe(expired ? null : cert);
            if (issuable) {
                const dat = await manager.issue("p", "");
                expect(dat.split(".").slice(0, 4)).toEqual([String(now + 5), "1", "cA", ""]);
                vi.setSystemTime((now + 5) * 1000);
                await expect(manager.parse(dat)).rejects.toMatchObject({code: "DAT_TOKEN_EXPIRED"});
            }
        } finally {
            vi.useRealTimers();
        }
    });
});
