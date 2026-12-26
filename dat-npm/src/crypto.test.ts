import {randomBase62} from "../test/helpers.js";
import {assert, describe, expect, it} from 'vitest';
import {DatArrayBuffer, DatBytes, DatCrypto, DatCryptoAlgorithms,} from "./index.js";

describe('crypto', () => {
    it('crypto', async () => {

        const failKey = await DatCrypto.generate("IV-AES128-GCM");
        const inputText = randomBase62(100);

        for (const algorithm of DatCryptoAlgorithms) {
            for (let i = 0; i < 10; i++) {
                const newKey = await DatCrypto.generate(algorithm)
                const exportKey = await newKey.exports()
                const importKey = await DatCrypto.imports(algorithm, exportKey)
                const reExportKey = await importKey.exports()

                assert.strictEqual(reExportKey, exportKey)

                const encrypted = await newKey.encrypt(inputText);
                const encryptedBase64Url = DatArrayBuffer.toBase64Url(encrypted);

                const decrypted = DatBytes.toUtf8(await importKey.decrypt(encrypted));
                const decryptedBase64 = DatBytes.toUtf8(await importKey.decrypt(encryptedBase64Url));
                assert.strictEqual(decrypted, inputText)
                assert.strictEqual(decryptedBase64, inputText)

                await expect(failKey.decrypt(encrypted)).rejects.toMatchObject({code: "DAT_CRYPTO_TAG_MISMATCH"});
            }
        }
    });
});
