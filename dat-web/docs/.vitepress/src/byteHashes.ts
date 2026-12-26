import {md5, sha1} from "@noble/hashes/legacy.js";
import {sha224, sha256, sha384, sha512} from "@noble/hashes/sha2.js";
import {keccak_256, keccak_384, keccak_512} from "@noble/hashes/sha3.js";
import {bytesToHex} from "@noble/hashes/utils.js";

const algorithms = [
    ["MD5", md5],
    ["SHA 1", sha1],
    ["SHA 224", sha224],
    ["SHA 256", sha256],
    ["SHA 384", sha384],
    ["SHA 512", sha512],
    ["SHA-3 256", keccak_256],
    ["SHA-3 384", keccak_384],
    ["SHA-3 512", keccak_512],
] as const;

export function byteHashes(bytes?: Uint8Array) {
    return algorithms.map(([name, hash]) => ({name, value: bytes ? bytesToHex(hash(bytes)) : ""}));
}
