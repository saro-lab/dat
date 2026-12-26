import {expect, it} from "vitest";
import * as dat from "./index.js";

it("exports the 4.8 runtime API", () => {
    expect(Object.keys(dat).sort()).toEqual([
        "Dat", "DatArrayBuffer", "DatArrayBufferLike", "DatBytes", "DatCertificate", "DatCmsManager",
        "DatCrypto", "DatCryptoAlgorithms", "DatError", "DatErrorCodes", "DatInteger", "DatManager",
        "DatPayload", "DatSignature", "DatSignatureAlgorithms", "DatUint8Array",
    ]);
});

it("lists all 4.8 algorithm identifiers in their public order", () => {
    expect(dat.DatSignatureAlgorithms).toEqual([
        "HMAC-SHA256-MFS", "HMAC-SHA384-MFS", "HMAC-SHA512-MFS",
        "ECDSA-P256", "ECDSA-P384", "ECDSA-P521",
        "ML-DSA-44", "ML-DSA-65", "ML-DSA-87",
    ]);
    expect(dat.DatCryptoAlgorithms).toEqual(["IV-AES128-GCM", "IV-AES256-GCM"]);
});
