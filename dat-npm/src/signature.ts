import {DatArrayBuffer, DatUint8Array,} from "./index.js";
import {DatError, DatErrorCodes} from "./error.js";
import {exportMlDsaKey, importMlDsaKeys, isMlDsa, mlDsaSizes, PortableMlDsaKey, type MlDsaAlgorithm} from "./signature.mldsa.js";

export type DatSignatureAlgorithm =
    "HMAC-SHA256-MFS" | "HMAC-SHA384-MFS" | "HMAC-SHA512-MFS" |
    "ECDSA-P256" | "ECDSA-P384" | "ECDSA-P521" | MlDsaAlgorithm;

export const DatSignatureAlgorithms: DatSignatureAlgorithm[] = [
    "HMAC-SHA256-MFS", "HMAC-SHA384-MFS", "HMAC-SHA512-MFS",
    "ECDSA-P256", "ECDSA-P384", "ECDSA-P521",
    "ML-DSA-44", "ML-DSA-65", "ML-DSA-87"
];

type SignatureConfig = {
    name: string;
    hash?: { name: string };
    namedCurve?: string;
    privateLen?: number;
    publicLen?: number;
    hmacLen?: number;
};

const SIGNATURE_CONFIG: Record<string, SignatureConfig> = {
    "HMAC-SHA256-MFS": { name: "HMAC", hash: { name: "SHA-256" }, hmacLen: 32 },
    "HMAC-SHA384-MFS": { name: "HMAC", hash: { name: "SHA-384" }, hmacLen: 48 },
    "HMAC-SHA512-MFS": { name: "HMAC", hash: { name: "SHA-512" }, hmacLen: 64 },
    "ECDSA-P256": { name: "ECDSA", namedCurve: "P-256", hash: { name: "SHA-256" }, privateLen: 32, publicLen: 65 },
    "ECDSA-P384": { name: "ECDSA", namedCurve: "P-384", hash: { name: "SHA-384" }, privateLen: 48, publicLen: 97 },
    "ECDSA-P521": { name: "ECDSA", namedCurve: "P-521", hash: { name: "SHA-512" }, privateLen: 66, publicLen: 133 },
};

function getCryptoConfig(algorithm: string): SignatureConfig {
    if (isMlDsa(algorithm)) {
        return { name: algorithm };
    }
    if (Object.hasOwn(SIGNATURE_CONFIG, algorithm)) {
        return SIGNATURE_CONFIG[algorithm];
    }
    throw new DatError(DatErrorCodes.CONFIG_ALG_UNSUPPORTED, `unknown signature algorithm: ${algorithm}`);
}

export class DatSignature {
    private readonly config: SignatureConfig;
    public readonly algorithm: DatSignatureAlgorithm;
    private readonly signingKey: CryptoKey | null;
    private readonly verifyingKey: CryptoKey | PortableMlDsaKey;

    constructor(
        algorithm: DatSignatureAlgorithm,
        signingKey: CryptoKey | null,
        verifyingKey: CryptoKey | PortableMlDsaKey,
        config: SignatureConfig = getCryptoConfig(algorithm),
    ) {
        this.algorithm = algorithm;
        this.signingKey = signingKey;
        this.verifyingKey = verifyingKey;
        this.config = config;
    }

    static async generate(algorithm: DatSignatureAlgorithm): Promise<DatSignature> {
        const config = getCryptoConfig(algorithm);
        if (isMlDsa(algorithm)) {
            const seed = crypto.getRandomValues(new Uint8Array(32));
            try {
                return new DatSignature(algorithm, ...await importMlDsaKeys(algorithm, seed), config);
            } finally {
                seed.fill(0);
            }
        }
        if (config.name === "HMAC") {
            const key = await crypto.subtle.generateKey(
                { name: "HMAC", hash: config.hash!, length: config.hmacLen! * 8 },
                true,
                ["sign", "verify"]
            );
            return new DatSignature(algorithm, key, key, config);
        } else {
            const { publicKey, privateKey } = await crypto.subtle.generateKey(
                { name: "ECDSA", namedCurve: config.namedCurve! },
                true,
                ["sign", "verify"]
            );
            return new DatSignature(algorithm, privateKey, publicKey, config);
        }
    }

    static async imports(algorithm: string, base64: string): Promise<DatSignature> {
        const config = getCryptoConfig(algorithm);
        if (isMlDsa(algorithm)) {
            let bytes: Uint8Array<ArrayBuffer>;
            try {
                bytes = DatUint8Array.fromBase64Url(base64);
            } catch (error) {
                throw new DatError(DatErrorCodes.KEY_INVALID, "ML-DSA key is not base64url", error);
            }
            try {
                return new DatSignature(algorithm, ...await importMlDsaKeys(algorithm, bytes), config);
            } finally {
                bytes.fill(0);
            }
        }
        const bytes = DatUint8Array.fromBase64Url(base64);

        if (config.name === "HMAC") {
            if (bytes.length !== config.hmacLen) {
                throw new DatError(DatErrorCodes.KEY_INVALID, `hmac key must be ${config.hmacLen} bytes, got ${bytes.length}`);
            }
            const key = await crypto.subtle.importKey(
                "raw", bytes,
                { name: "HMAC", hash: config.hash! },
                true,
                ["sign", "verify"]
            );
            return new DatSignature(algorithm as DatSignatureAlgorithm, key, key, config);
        } else {
            const privateLen = config.privateLen!;
            const publicLen = config.publicLen!;

            let signingKey: CryptoKey | null = null;
            let verifyingKey: CryptoKey;

            if (bytes.length === privateLen + publicLen) {
                const privateBytes = bytes.slice(0, privateLen);
                const publicBytes = bytes.slice(privateLen);

                verifyingKey = await crypto.subtle.importKey(
                    "raw", publicBytes,
                    { name: "ECDSA", namedCurve: config.namedCurve! },
                    true,
                    ["verify"]
                );

                const xBytes = publicBytes.slice(1, 1 + (publicLen - 1) / 2);
                const yBytes = publicBytes.slice(1 + (publicLen - 1) / 2);

                const jwk = {
                    kty: "EC",
                    crv: config.namedCurve,
                    d: DatUint8Array.toBase64Url(privateBytes),
                    x: DatUint8Array.toBase64Url(xBytes),
                    y: DatUint8Array.toBase64Url(yBytes),
                    ext: true,
                };

                signingKey = await crypto.subtle.importKey(
                    "jwk", jwk,
                    { name: "ECDSA", namedCurve: config.namedCurve! },
                    true,
                    ["sign"]
                );
            } else if (bytes.length === publicLen) {
                verifyingKey = await crypto.subtle.importKey(
                    "raw", bytes,
                    { name: "ECDSA", namedCurve: config.namedCurve! },
                    true,
                    ["verify"]
                );
            } else {
                throw new DatError(DatErrorCodes.KEY_INVALID, "ecdsa key length matches neither private+public nor public");
            }

            return new DatSignature(algorithm as DatSignatureAlgorithm, signingKey, verifyingKey, config);
        }
    }

    async exports(verifyOnly: boolean = false): Promise<string> {
        if (verifyOnly && !this.supportVerifyOnly()) {
            throw new DatError(DatErrorCodes.KEY_VERIFY_ONLY_UNSUPPORTED, this.algorithm);
        }
        if (this.verifyingKey instanceof PortableMlDsaKey) {
            return DatUint8Array.toBase64Url(verifyOnly ? this.verifyingKey.publicKey : this.verifyingKey.seed ?? this.verifyingKey.publicKey);
        }
        if (isMlDsa(this.algorithm)) {
            const privateKey = verifyOnly ? null : this.signingKey;
            const bytes = new Uint8Array(await exportMlDsaKey(privateKey ?? this.verifyingKey));
            try {
                return DatUint8Array.toBase64Url(bytes);
            } finally {
                bytes.fill(0);
            }
        }
        if (this.config.name === "HMAC") {
            const bytes = await crypto.subtle.exportKey("raw", this.verifyingKey);
            return DatArrayBuffer.toBase64Url(bytes);
        } else {
            if (verifyOnly || !this.signingKey) {
                const bytes = await crypto.subtle.exportKey("raw", this.verifyingKey);
                return DatArrayBuffer.toBase64Url(bytes);
            } else {
                const jwk = await crypto.subtle.exportKey("jwk", this.signingKey);
                const key = DatArrayBuffer.concat(DatArrayBuffer.fromBase64Url(jwk.d!), await crypto.subtle.exportKey("raw", this.verifyingKey))
                return DatArrayBuffer.toBase64Url(key);
            }
        }
    }

    async sign(body: ArrayBufferLike | Uint8Array | string | null | undefined): Promise<ArrayBuffer> {
        if (!this.signable()) {
            throw new DatError(DatErrorCodes.SIG_KEY_MISSING, "this key is verify-only");
        }
        const bytes = DatArrayBuffer.from(body);
        if (!bytes.byteLength) {
            throw new DatError(DatErrorCodes.CONFIG_ARGUMENT_INVALID, "body to sign is empty");
        }
        if (this.verifyingKey instanceof PortableMlDsaKey) {
            return this.verifyingKey.sign(bytes);
        }
        if (isMlDsa(this.algorithm)) {
            return crypto.subtle.sign(this.algorithm, this.signingKey!, bytes);
        }
        if (this.config.name === "HMAC") {
            return crypto.subtle.sign(
                { name: "HMAC" },
                this.signingKey!, bytes
            );
        } else {
            return crypto.subtle.sign(
                { name: "ECDSA", hash: this.config.hash! },
                this.signingKey!, bytes
            );
        }
    }

    async verify(body: ArrayBufferLike | Uint8Array | string | null | undefined, signature: ArrayBufferLike | Uint8Array | string | null | undefined): Promise<boolean> {
        const bodyBytes = DatArrayBuffer.from(body);
        if (!bodyBytes.byteLength) {
            return false;
        }
        const sigBytes = DatArrayBuffer.fromBase64Url(signature);
        if (isMlDsa(this.algorithm) && sigBytes.byteLength !== mlDsaSizes[this.algorithm].signature) {
            throw new DatError(DatErrorCodes.SIG_MALFORMED, `expected ${mlDsaSizes[this.algorithm].signature} signature bytes`);
        }
        if (this.verifyingKey instanceof PortableMlDsaKey) {
            return this.verifyingKey.verify(bodyBytes, sigBytes);
        }
        if (isMlDsa(this.algorithm)) {
            return crypto.subtle.verify(this.algorithm, this.verifyingKey, sigBytes, bodyBytes);
        }
        if (this.config.name === "HMAC") {
            return crypto.subtle.verify(
                { name: "HMAC" },
                this.verifyingKey,
                sigBytes, bodyBytes
            );
        } else {
            return crypto.subtle.verify(
                { name: "ECDSA", hash: this.config.hash! },
                this.verifyingKey,
                sigBytes, bodyBytes
            );
        }
    }

    signable(): boolean {
        return this.verifyingKey instanceof PortableMlDsaKey ? this.verifyingKey.seed !== null : this.signingKey !== null;
    }

    pair(): boolean {
        return DatSignature.supportsVerifyOnly(this.algorithm);
    }

    static supportsVerifyOnly(algorithm: DatSignatureAlgorithm): boolean {
        return getCryptoConfig(algorithm).name !== "HMAC";
    }

    supportVerifyOnly(): boolean {
        return this.pair();
    }
}
