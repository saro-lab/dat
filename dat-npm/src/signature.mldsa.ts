import type {DSA} from "@noble/post-quantum/ml-dsa.js";
import {DatError, DatErrorCodes} from "./error.js";

export const mlDsaSizes = {
    "ML-DSA-44": { publicKey: 1312, signature: 2420 },
    "ML-DSA-65": { publicKey: 1952, signature: 3309 },
    "ML-DSA-87": { publicKey: 2592, signature: 4627 },
} as const;

export type MlDsaAlgorithm = keyof typeof mlDsaSizes;

export function isMlDsa(algorithm: string): algorithm is MlDsaAlgorithm {
    return Object.hasOwn(mlDsaSizes, algorithm);
}

export class PortableMlDsaKey {
    private constructor(
        private readonly implementation: DSA,
        readonly publicKey: Uint8Array,
        readonly seed: Uint8Array | null,
        private readonly secretKey: Uint8Array | null,
    ) {}

    static async from(algorithm: MlDsaAlgorithm, bytes: Uint8Array): Promise<PortableMlDsaKey> {
        const {ml_dsa44, ml_dsa65, ml_dsa87} = await import("@noble/post-quantum/ml-dsa.js");
        const implementation = {"ML-DSA-44": ml_dsa44, "ML-DSA-65": ml_dsa65, "ML-DSA-87": ml_dsa87}[algorithm];
        if (bytes.length !== 32) {
            return new PortableMlDsaKey(implementation, bytes.slice(), null, null);
        }
        const {publicKey, secretKey} = implementation.keygen(bytes);
        return new PortableMlDsaKey(implementation, publicKey, bytes.slice(), secretKey);
    }

    sign(message: ArrayBuffer): ArrayBuffer {
        if (!this.secretKey) {
            throw new DatError(DatErrorCodes.SIG_KEY_MISSING, "this key is verify-only");
        }
        return Uint8Array.from(this.implementation.sign(new Uint8Array(message), this.secretKey)).buffer;
    }

    verify(message: ArrayBuffer, signature: ArrayBuffer): boolean {
        return this.implementation.verify(new Uint8Array(signature), new Uint8Array(message), this.publicKey);
    }
}

type ModernSubtleCrypto = SubtleCrypto & {
    getPublicKey?(key: CryptoKey, usages: KeyUsage[]): Promise<CryptoKey>;
    importKey(format: "raw-seed" | "raw-public", data: Uint8Array<ArrayBuffer>, algorithm: string, extractable: boolean, usages: KeyUsage[]): Promise<CryptoKey>;
    exportKey(format: "raw-seed" | "raw-public", key: CryptoKey): Promise<ArrayBuffer>;
};

export function exportMlDsaKey(key: CryptoKey): Promise<ArrayBuffer> {
    const subtle = crypto.subtle as ModernSubtleCrypto;
    return subtle.exportKey(key.type === "private" ? "raw-seed" : "raw-public", key);
}

export async function importMlDsaKeys(
    algorithm: MlDsaAlgorithm, bytes: Uint8Array<ArrayBuffer>,
): Promise<[CryptoKey | null, CryptoKey | PortableMlDsaKey]> {
    const privateKey = bytes.length === 32;
    if (!privateKey && bytes.length !== mlDsaSizes[algorithm].publicKey) {
        throw new DatError(DatErrorCodes.KEY_INVALID, "expected an ML-DSA seed or raw public key");
    }
    const subtle = crypto.subtle as ModernSubtleCrypto;
    try {
        if (!privateKey) {
            const key = await subtle.importKey("raw-public", bytes, algorithm, true, ["verify"]);
            return [null, key];
        }
        if (subtle.getPublicKey) {
            const key = await subtle.importKey("raw-seed", bytes, algorithm, true, ["sign"]);
            return [key, await subtle.getPublicKey(key, ["verify"])];
        }
    } catch (error) {
        if (!(error instanceof TypeError) && !(error instanceof DOMException && error.name === "NotSupportedError")) {
            throw error;
        }
    }
    return [null, await PortableMlDsaKey.from(algorithm, bytes)];
}
