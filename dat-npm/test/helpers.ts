import {DatCertificate, DatCrypto, DatSignature, type DatSignatureAlgorithm, type DatCryptoAlgorithm} from "../src/index.js";
import {Unixtime} from "infinite-unixtime";

export function randomBase62(length: number): string {
    const alphabet = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    return Array.from({length}, () => alphabet[Math.floor(Math.random() * alphabet.length)]).join('');
}

export async function generate(cid: bigint|number, signature: DatSignatureAlgorithm, crypto: DatCryptoAlgorithm): Promise<DatCertificate> {
    return new DatCertificate(
        cid, Unixtime.now().time - 10n, 3600n, 1800n,
        await DatSignature.generate(signature),
        await DatCrypto.generate(crypto),
    );
}
