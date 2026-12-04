import {assert, describe, expect, it} from 'vitest';
import {DatArrayBuffer, DatSignature, DatSignatureAlgorithms, DatUint8Array, randomBase62,} from "./index.test.js";


describe('signature', () => {
    it.each([
        ['ML-DSA-44', 2420, '9f107644c1084526af3bc8098680b05499a2325a644e388fb4f970e058d19d46'],
        ['ML-DSA-65', 3309, 'd666806e11cee19a7c989f7445f90dd419cf4d2d51db8c0fdb4c0f0a542238c9'],
        ['ML-DSA-87', 4627, '91dc389cfaa01470b7f66eee45a4ae9026d154817c754dfe22298b3fa241ffcd'],
    ] as const)('%s seed, public key and verification', async (algorithm, size, expectedHash) => {
        const seed = Uint8Array.from({length: 32}, (_, i) => i);
        const issuer = await DatSignature.imports(algorithm, DatUint8Array.toBase64Url(seed));
        const publicKey = await issuer.exports(true);
        const publicHash = await crypto.subtle.digest('SHA-256', DatUint8Array.fromBase64Url(publicKey));
        expect(DatUint8Array.toHex(new Uint8Array(publicHash))).toBe(expectedHash);
        expect(await issuer.exports()).toBe(DatUint8Array.toBase64Url(seed));
        const verifier = await DatSignature.imports(algorithm, publicKey);
        const message = '4133980800.1.ZGF0.';
        const signature = await issuer.sign(message);
        expect(signature.byteLength).toBe(size);
        expect(await verifier.verify(message, signature)).toBe(true);
        expect(await verifier.verify(message + 'x', signature)).toBe(false);
        await expect(verifier.verify(message, signature.slice(1))).rejects.toMatchObject({code: 'DAT_SIG_MALFORMED'});
        await expect(verifier.sign(message)).rejects.toMatchObject({code: 'DAT_SIG_KEY_MISSING'});
        await expect(DatSignature.imports(algorithm, 'AA')).rejects.toMatchObject({code: 'DAT_KEY_INVALID'});
        await expect(DatSignature.imports(algorithm, '!')).rejects.toMatchObject({code: 'DAT_KEY_INVALID'});
    });

    it('signature', async () => {
        const failKey = await DatSignature.generate("ECDSA-P256")
        const inputText = randomBase62(100)

        console.log(`random text: ${inputText}`)

        for (const algorithm of DatSignatureAlgorithms) {
            console.log(`# ${algorithm}`)
            for (let i = 0; i < 10; i++) {
                const newKey = await DatSignature.generate(algorithm)
                const verifyOnly = newKey.pair() && i % 2 == 0;
                const exportKey = await newKey.exports(verifyOnly)
                const importKey = await DatSignature.imports(algorithm, exportKey)
                const reExportKey = await importKey.exports(verifyOnly)

                assert.strictEqual(reExportKey, exportKey)
                console.info(`Signature Key ${algorithm} ${exportKey}\n- generate, export, import`)

                const signature = await newKey.sign(inputText);
                const signatureBase64 = DatArrayBuffer.toBase64Url(signature);
                assert.strictEqual(await importKey.verify(inputText, signature), true)
                assert.strictEqual(await importKey.verify(DatArrayBuffer.from(inputText), signature), true)
                assert.strictEqual(await importKey.verify(DatUint8Array.from(inputText), signature), true)
                assert.strictEqual(await importKey.verify(inputText, signatureBase64), true)
                assert.strictEqual(await failKey.verify(inputText, signature), false)

                console.info(`- pass sign / verify / fail: ${signature.byteLength}`)

            }
        }
    });
});
