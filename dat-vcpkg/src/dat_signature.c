#include "dat_signature.h"
#include <stdlib.h>
#include <string.h>
#include <openssl/ecdsa.h>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/rand.h>
#include <openssl/crypto.h>
#include <openssl/bn.h>
#include <openssl/core_names.h>
#include <openssl/param_build.h>
#include <openssl/params.h>

const dat_signature_alg_t DAT_SIGNATURE_ALG_LIST[9] = {
    DAT_SIG_HMAC_SHA256_MFS,
    DAT_SIG_HMAC_SHA384_MFS,
    DAT_SIG_HMAC_SHA512_MFS,
    DAT_SIG_ECDSA_P256,
    DAT_SIG_ECDSA_P384,
    DAT_SIG_ECDSA_P521,
    DAT_SIG_ML_DSA_44,
    DAT_SIG_ML_DSA_65,
    DAT_SIG_ML_DSA_87
};
const size_t DAT_SIGNATURE_ALG_COUNT = sizeof(DAT_SIGNATURE_ALG_LIST) / sizeof(DAT_SIGNATURE_ALG_LIST[0]);

const char* dat_signature_alg_to_str(dat_signature_alg_t alg) {
    switch (alg) {
        case DAT_SIG_HMAC_SHA256_MFS: return "HMAC-SHA256-MFS";
        case DAT_SIG_HMAC_SHA384_MFS: return "HMAC-SHA384-MFS";
        case DAT_SIG_HMAC_SHA512_MFS: return "HMAC-SHA512-MFS";
        case DAT_SIG_ECDSA_P256:      return "ECDSA-P256";
        case DAT_SIG_ECDSA_P384:      return "ECDSA-P384";
        case DAT_SIG_ECDSA_P521:      return "ECDSA-P521";
        case DAT_SIG_ML_DSA_44: return "ML-DSA-44";
        case DAT_SIG_ML_DSA_65: return "ML-DSA-65";
        case DAT_SIG_ML_DSA_87: return "ML-DSA-87";
        default: return NULL;
    }
}

dat_error_t dat_signature_alg_from_str(const char* s, dat_signature_alg_t* out) {
    if (!s || !out) return DAT_CONFIG_ARGUMENT_INVALID;
    for (size_t i = 0; i < DAT_SIGNATURE_ALG_COUNT; ++i) {
        dat_signature_alg_t alg = DAT_SIGNATURE_ALG_LIST[i];
        if (strcmp(s, dat_signature_alg_to_str(alg)) == 0) {
            *out = alg;
            return DAT_SUCCESS;
        }
    }
    return DAT_CONFIG_ALG_UNSUPPORTED;
}

static const char* ecdsa_group(dat_signature_alg_t alg) {
    switch (alg) {
        case DAT_SIG_ECDSA_P256: return "P-256";
        case DAT_SIG_ECDSA_P384: return "P-384";
        case DAT_SIG_ECDSA_P521: return "P-521";
        default: return NULL;
    }
}

static size_t ecdsa_priv_len(dat_signature_alg_t alg) {
    switch (alg) {
        case DAT_SIG_ECDSA_P256: return 32;
        case DAT_SIG_ECDSA_P384: return 48;
        case DAT_SIG_ECDSA_P521: return 66;
        default: return 0;
    }
}

static size_t ecdsa_pub_len(dat_signature_alg_t alg) {
    switch (alg) {
        case DAT_SIG_ECDSA_P256: return 65;
        case DAT_SIG_ECDSA_P384: return 97;
        case DAT_SIG_ECDSA_P521: return 133;
        default: return 0;
    }
}

static const EVP_MD* ecdsa_md(dat_signature_alg_t alg) {
    switch (alg) {
        case DAT_SIG_ECDSA_P256: return EVP_sha256();
        case DAT_SIG_ECDSA_P384: return EVP_sha384();
        case DAT_SIG_ECDSA_P521: return EVP_sha512();
        default: return NULL;
    }
}

static dat_sig_family_t alg_family(dat_signature_alg_t alg) {
    switch (alg) {
        case DAT_SIG_ECDSA_P256:
        case DAT_SIG_ECDSA_P384:
        case DAT_SIG_ECDSA_P521:
            return DAT_SIG_FAMILY_ECDSA;
        case DAT_SIG_ML_DSA_44:
        case DAT_SIG_ML_DSA_65:
        case DAT_SIG_ML_DSA_87:
            return DAT_SIG_FAMILY_ML_DSA;
        default:
            return DAT_SIG_FAMILY_HMAC;
    }
}

static size_t hmac_key_len(dat_signature_alg_t alg) {
    switch (alg) {
        case DAT_SIG_HMAC_SHA256_MFS: return 32;
        case DAT_SIG_HMAC_SHA384_MFS: return 48;
        case DAT_SIG_HMAC_SHA512_MFS: return 64;
        default: return 0;
    }
}

static const EVP_MD* hmac_md(dat_signature_alg_t alg) {
    switch (alg) {
        case DAT_SIG_HMAC_SHA256_MFS: return EVP_sha256();
        case DAT_SIG_HMAC_SHA384_MFS: return EVP_sha384();
        case DAT_SIG_HMAC_SHA512_MFS: return EVP_sha512();
        default: return NULL;
    }
}

static EVP_PKEY* ecdsa_pkey_build(dat_signature_alg_t alg,
                                   const uint8_t* priv, size_t priv_len,
                                   const uint8_t* pub,  size_t pub_len) {
    const char* group = ecdsa_group(alg);
    if (!group) return NULL;

    EVP_PKEY*       pkey = NULL;
    EVP_PKEY_CTX*   ctx  = NULL;
    OSSL_PARAM_BLD* bld  = NULL;
    OSSL_PARAM*     par  = NULL;
    BIGNUM*         d    = NULL;

    bld = OSSL_PARAM_BLD_new();
    if (!bld) goto done;
    if (!OSSL_PARAM_BLD_push_utf8_string(bld, OSSL_PKEY_PARAM_GROUP_NAME, group, 0)) goto done;
    if (!OSSL_PARAM_BLD_push_octet_string(bld, OSSL_PKEY_PARAM_PUB_KEY, pub, pub_len)) goto done;
    if (priv) {
        d = BN_bin2bn(priv, (int)priv_len, NULL);
        if (!d) goto done;
        BN_set_flags(d, BN_FLG_CONSTTIME);
        if (!OSSL_PARAM_BLD_push_BN(bld, OSSL_PKEY_PARAM_PRIV_KEY, d)) goto done;
    }
    par = OSSL_PARAM_BLD_to_param(bld);
    if (!par) goto done;

    ctx = EVP_PKEY_CTX_new_from_name(NULL, "EC", NULL);
    if (!ctx || EVP_PKEY_fromdata_init(ctx) <= 0) goto done;
    if (EVP_PKEY_fromdata(ctx, &pkey,
                          priv ? EVP_PKEY_KEYPAIR : EVP_PKEY_PUBLIC_KEY, par) <= 0)
        pkey = NULL;

done:
    BN_clear_free(d);
    OSSL_PARAM_free(par);
    OSSL_PARAM_BLD_free(bld);
    EVP_PKEY_CTX_free(ctx);
    return pkey;
}

static int ecdsa_pkey_check(EVP_PKEY* pkey, int has_private) {
    EVP_PKEY_CTX* ctx = EVP_PKEY_CTX_new_from_pkey(NULL, pkey, NULL);
    if (!ctx) return 0;
    int ok = EVP_PKEY_public_check(ctx) == 1;
    if (ok && has_private) {
        ok = EVP_PKEY_private_check(ctx) == 1 && EVP_PKEY_pairwise_check(ctx) == 1;
    }
    EVP_PKEY_CTX_free(ctx);
    return ok;
}

static dat_error_t generate_ecdsa(dat_signature_alg_t alg, dat_signature_t* sig) {
    const char* group = ecdsa_group(alg);
    size_t pl = ecdsa_priv_len(alg);
    size_t ql = ecdsa_pub_len(alg);
    if (!group || !pl || !ql) return DAT_CONFIG_ALG_UNSUPPORTED;

    EVP_PKEY*     pkey = NULL;
    EVP_PKEY_CTX* ctx  = EVP_PKEY_CTX_new_from_name(NULL, "EC", NULL);
    if (!ctx) return DAT_INTERNAL_UNKNOWN;

    OSSL_PARAM params[2] = {
        OSSL_PARAM_construct_utf8_string(OSSL_PKEY_PARAM_GROUP_NAME, (char*)group, 0),
        OSSL_PARAM_construct_end()
    };
    int ok = EVP_PKEY_keygen_init(ctx) > 0
          && EVP_PKEY_CTX_set_params(ctx, params) > 0
          && EVP_PKEY_generate(ctx, &pkey) > 0;
    EVP_PKEY_CTX_free(ctx);
    if (!ok || !pkey) { EVP_PKEY_free(pkey); return DAT_INTERNAL_UNKNOWN; }

    BIGNUM* d = NULL;
    size_t  publen = 0;
    ok = EVP_PKEY_get_bn_param(pkey, OSSL_PKEY_PARAM_PRIV_KEY, &d) > 0
      && BN_bn2binpad(d, sig->ecdsa.priv_bytes, (int)pl) == (int)pl
      && EVP_PKEY_get_octet_string_param(pkey, OSSL_PKEY_PARAM_PUB_KEY,
                                          sig->ecdsa.pub_bytes, ql, &publen) > 0
      && publen == ql
      && sig->ecdsa.pub_bytes[0] == 0x04;
    BN_clear_free(d);

    if (!ok) {
        OPENSSL_cleanse(sig->ecdsa.priv_bytes, pl);
        EVP_PKEY_free(pkey);
        return DAT_INTERNAL_UNKNOWN;
    }

    sig->ecdsa.priv_len    = pl;
    sig->ecdsa.pub_len     = ql;
    sig->ecdsa.has_private = 1;
    sig->ecdsa.pkey        = pkey;
    return DAT_SUCCESS;
}

static size_t ml_dsa_public_size(dat_signature_alg_t alg) {
    switch (alg) {
        case DAT_SIG_ML_DSA_44: return 1312;
        case DAT_SIG_ML_DSA_65: return 1952;
        case DAT_SIG_ML_DSA_87: return 2592;
        default: return 0;
    }
}

static dat_error_t ml_dsa_import(dat_signature_t* sig, const uint8_t* key, size_t len) {
    int has_seed = len == sizeof(sig->ml_dsa.seed);
    if (!has_seed && len != ml_dsa_public_size(sig->alg)) return DAT_KEY_INVALID;
    EVP_PKEY_CTX* ctx = EVP_PKEY_CTX_new_from_name(NULL, dat_signature_alg_to_str(sig->alg), NULL);
    if (!ctx) return DAT_CONFIG_ALG_UNSUPPORTED;
    int selection = has_seed ? EVP_PKEY_KEYPAIR : EVP_PKEY_PUBLIC_KEY;
    const char* parameter = has_seed ? "seed" : OSSL_PKEY_PARAM_PUB_KEY;
    const OSSL_PARAM* supported = EVP_PKEY_fromdata_settable(ctx, selection);
    if (!supported || !OSSL_PARAM_locate_const(supported, parameter)) {
        EVP_PKEY_CTX_free(ctx);
        return DAT_CONFIG_ALG_UNSUPPORTED;
    }
    OSSL_PARAM params[] = {
        OSSL_PARAM_construct_octet_string(parameter, (void*)key, len),
        OSSL_PARAM_construct_end()
    };
    int ok = EVP_PKEY_fromdata_init(ctx) > 0 &&
             EVP_PKEY_fromdata(ctx, &sig->ml_dsa.pkey, selection, params) > 0;
    EVP_PKEY_CTX_free(ctx);
    if (!ok) return has_seed ? DAT_SIG_BACKEND : DAT_KEY_INVALID;
    sig->ml_dsa.has_seed = has_seed;
    if (has_seed && key != sig->ml_dsa.seed) memcpy(sig->ml_dsa.seed, key, len);
    return DAT_SUCCESS;
}

dat_error_t dat_signature_new(dat_signature_alg_t alg, dat_signature_t** out) {
    if (!out) return DAT_CONFIG_ARGUMENT_INVALID;
    dat_signature_t* s = (dat_signature_t*)calloc(1, sizeof(dat_signature_t));
    if (!s) return DAT_INTERNAL_UNKNOWN;
    s->alg    = alg;
    s->family = alg_family(alg);

    dat_error_t e;
    if (s->family == DAT_SIG_FAMILY_ECDSA) {
        e = generate_ecdsa(alg, s);
    } else if (s->family == DAT_SIG_FAMILY_ML_DSA) {
        e = RAND_priv_bytes(s->ml_dsa.seed, sizeof(s->ml_dsa.seed)) == 1
            ? ml_dsa_import(s, s->ml_dsa.seed, sizeof(s->ml_dsa.seed)) : DAT_INTERNAL_UNKNOWN;
    } else {
        size_t kl = hmac_key_len(alg);
        if (!kl) { free(s); return DAT_CONFIG_ALG_UNSUPPORTED; }
        if (RAND_bytes(s->hmac.key, (int)kl) != 1) { free(s); return DAT_INTERNAL_UNKNOWN; }
        s->hmac.key_len = kl;
        e = DAT_SUCCESS;
    }

    if (e != DAT_SUCCESS) { dat_signature_free(s); return e; }
    *out = s;
    return DAT_SUCCESS;
}

dat_error_t dat_signature_from_key(dat_signature_alg_t alg,
                                    const uint8_t* key, size_t key_len,
                                    dat_signature_t** out) {
    if (!key || !out) return DAT_CONFIG_ARGUMENT_INVALID;

    dat_signature_t* s = (dat_signature_t*)calloc(1, sizeof(dat_signature_t));
    if (!s) return DAT_INTERNAL_UNKNOWN;
    s->alg    = alg;
    s->family = alg_family(alg);

    if (s->family == DAT_SIG_FAMILY_ECDSA) {
        size_t pl = ecdsa_priv_len(alg);
        size_t ql = ecdsa_pub_len(alg);
        if (!pl || !ql) { free(s); return DAT_CONFIG_ALG_UNSUPPORTED; }

        if (key_len == pl + ql) {
            memcpy(s->ecdsa.priv_bytes, key,      pl);
            memcpy(s->ecdsa.pub_bytes,  key + pl, ql);
            s->ecdsa.priv_len    = pl;
            s->ecdsa.pub_len     = ql;
            s->ecdsa.has_private = 1;
        } else if (key_len == ql) {
            memcpy(s->ecdsa.pub_bytes, key, ql);
            s->ecdsa.priv_len    = pl;
            s->ecdsa.pub_len     = ql;
            s->ecdsa.has_private = 0;
        } else {
            free(s);
            return DAT_KEY_INVALID;
        }

        s->ecdsa.pkey = ecdsa_pkey_build(alg,
                                         s->ecdsa.has_private ? s->ecdsa.priv_bytes : NULL,
                                         s->ecdsa.priv_len,
                                         s->ecdsa.pub_bytes, s->ecdsa.pub_len);
        if (!s->ecdsa.pkey || !ecdsa_pkey_check(s->ecdsa.pkey, s->ecdsa.has_private)) {
            dat_signature_free(s);
            return DAT_KEY_INVALID;
        }
    } else if (s->family == DAT_SIG_FAMILY_ML_DSA) {
        dat_error_t e = ml_dsa_import(s, key, key_len);
        if (e != DAT_SUCCESS) { dat_signature_free(s); return e; }
    } else {
        size_t kl = hmac_key_len(alg);
        if (!kl) { free(s); return DAT_CONFIG_ALG_UNSUPPORTED; }
        if (key_len != kl) { free(s); return DAT_KEY_INVALID; }
        memcpy(s->hmac.key, key, kl);
        s->hmac.key_len = kl;
    }

    *out = s;
    return DAT_SUCCESS;
}

void dat_signature_free(dat_signature_t* sig) {
    if (!sig) return;
    if (sig->family == DAT_SIG_FAMILY_ECDSA) EVP_PKEY_free(sig->ecdsa.pkey);
    if (sig->family == DAT_SIG_FAMILY_ML_DSA) EVP_PKEY_free(sig->ml_dsa.pkey);
    OPENSSL_cleanse(sig, sizeof(*sig));
    free(sig);
}

dat_signature_alg_t dat_signature_algorithm(const dat_signature_t* sig) {
    return sig->alg;
}

size_t dat_signature_key_base64_len(const dat_signature_t* sig) {
    if (sig->family == DAT_SIG_FAMILY_ML_DSA)
        return base64url_encoded_len(sig->ml_dsa.has_seed ? sizeof(sig->ml_dsa.seed) : ml_dsa_public_size(sig->alg));
    switch (sig->alg) {
        case DAT_SIG_HMAC_SHA256_MFS: return 43;
        case DAT_SIG_HMAC_SHA384_MFS: return 64;
        case DAT_SIG_HMAC_SHA512_MFS: return 86;
        case DAT_SIG_ECDSA_P256:      return 130;
        case DAT_SIG_ECDSA_P384:      return 194;
        case DAT_SIG_ECDSA_P521:      return 266;
        default: return 0;
    }
}

bool dat_signature_signable(const dat_signature_t* sig) {
    if (sig->family == DAT_SIG_FAMILY_ML_DSA) return sig->ml_dsa.has_seed;
    if (sig->family == DAT_SIG_FAMILY_ECDSA) return sig->ecdsa.has_private != 0;
    return true;
}

bool dat_signature_support_verify_only(const dat_signature_t* sig) {
    return sig->family == DAT_SIG_FAMILY_ECDSA || sig->family == DAT_SIG_FAMILY_ML_DSA;
}

static dat_error_t export_key_option(const dat_signature_t* sig, bool verify_only,
                                      uint8_t** key, size_t* key_len) {
    if (verify_only && !dat_signature_support_verify_only(sig))
        return DAT_KEY_VERIFY_ONLY_UNSUPPORTED;

    if (sig->family == DAT_SIG_FAMILY_ML_DSA) {
        bool use_seed = !verify_only && sig->ml_dsa.has_seed;
        size_t len = use_seed ? sizeof(sig->ml_dsa.seed) : ml_dsa_public_size(sig->alg);
        uint8_t* buffer = malloc(len);
        if (!buffer) return DAT_INTERNAL_UNKNOWN;
        if (use_seed) {
            memcpy(buffer, sig->ml_dsa.seed, len);
        } else if (EVP_PKEY_get_raw_public_key(sig->ml_dsa.pkey, buffer, &len) != 1 ||
                   len != ml_dsa_public_size(sig->alg)) {
            free(buffer);
            return DAT_SIG_BACKEND;
        }
        *key = buffer;
        *key_len = len;
        return DAT_SUCCESS;
    }
    if (sig->family == DAT_SIG_FAMILY_ECDSA) {
        if (!verify_only && sig->ecdsa.has_private) {
            size_t total = sig->ecdsa.priv_len + sig->ecdsa.pub_len;
            uint8_t* k = (uint8_t*)malloc(total);
            if (!k) return DAT_INTERNAL_UNKNOWN;
            memcpy(k,                        sig->ecdsa.priv_bytes, sig->ecdsa.priv_len);
            memcpy(k + sig->ecdsa.priv_len,  sig->ecdsa.pub_bytes,  sig->ecdsa.pub_len);
            *key     = k;
            *key_len = total;
        } else {
            uint8_t* k = (uint8_t*)malloc(sig->ecdsa.pub_len);
            if (!k) return DAT_INTERNAL_UNKNOWN;
            memcpy(k, sig->ecdsa.pub_bytes, sig->ecdsa.pub_len);
            *key     = k;
            *key_len = sig->ecdsa.pub_len;
        }
    } else {
        uint8_t* k = (uint8_t*)malloc(sig->hmac.key_len);
        if (!k) return DAT_INTERNAL_UNKNOWN;
        memcpy(k, sig->hmac.key, sig->hmac.key_len);
        *key     = k;
        *key_len = sig->hmac.key_len;
    }
    return DAT_SUCCESS;
}

dat_error_t dat_signature_export_key(const dat_signature_t* sig,
                                      uint8_t** key, size_t* key_len) {
    return export_key_option(sig, false, key, key_len);
}

dat_error_t dat_signature_export_verify_only_key(const dat_signature_t* sig,
                                                  uint8_t** key, size_t* key_len) {
    return export_key_option(sig, true, key, key_len);
}

dat_error_t dat_signature_sign(const dat_signature_t* sig,
                                const uint8_t* data, size_t data_len,
                                uint8_t** out, size_t* out_len) {
    if (!sig || !out || !out_len) return DAT_CONFIG_ARGUMENT_INVALID;

    if (sig->family == DAT_SIG_FAMILY_ML_DSA) {
        if (!sig->ml_dsa.has_seed) return DAT_SIG_KEY_MISSING;
        EVP_MD_CTX* ctx = EVP_MD_CTX_new();
        int size = EVP_PKEY_get_size(sig->ml_dsa.pkey);
        if (!ctx || size <= 0) { EVP_MD_CTX_free(ctx); return DAT_SIG_BACKEND; }
        size_t len = (size_t)size;
        uint8_t* result = malloc(len);
        if (!result) { EVP_MD_CTX_free(ctx); return DAT_INTERNAL_UNKNOWN; }
        int ok = EVP_DigestSignInit(ctx, NULL, NULL, NULL, sig->ml_dsa.pkey) == 1
              && EVP_DigestSign(ctx, result, &len, data, data_len) == 1 && len == (size_t)size;
        EVP_MD_CTX_free(ctx);
        if (!ok) { free(result); return DAT_SIG_BACKEND; }
        *out = result;
        *out_len = len;
        return DAT_SUCCESS;
    }
    if (sig->family == DAT_SIG_FAMILY_HMAC) {
        const EVP_MD* md = hmac_md(sig->alg);
        unsigned char mac[64];
        unsigned int mac_len = 0;
        if (!HMAC(md, sig->hmac.key, (int)sig->hmac.key_len,
                  data, data_len, mac, &mac_len))
            return DAT_SIG_BACKEND;
        uint8_t* k = (uint8_t*)malloc(mac_len);
        if (!k) return DAT_INTERNAL_UNKNOWN;
        memcpy(k, mac, mac_len);
        *out     = k;
        *out_len = mac_len;
        return DAT_SUCCESS;
    }

    if (!sig->ecdsa.has_private)
        return DAT_SIG_KEY_MISSING;
    if (!sig->ecdsa.pkey)
        return DAT_SIG_BACKEND;

    size_t pl = sig->ecdsa.priv_len;

    EVP_MD_CTX* mctx = EVP_MD_CTX_new();
    if (!mctx) return DAT_INTERNAL_UNKNOWN;

    uint8_t*    der     = NULL;
    size_t      der_len = 0;
    ECDSA_SIG*  esig    = NULL;
    dat_error_t rv      = DAT_SIG_BACKEND;

    if (EVP_DigestSignInit(mctx, NULL, ecdsa_md(sig->alg), NULL, sig->ecdsa.pkey) <= 0)
        goto sign_done;
    if (EVP_DigestSign(mctx, NULL, &der_len, data, data_len) <= 0)
        goto sign_done;
    der = (uint8_t*)malloc(der_len);
    if (!der) { rv = DAT_INTERNAL_UNKNOWN; goto sign_done; }
    if (EVP_DigestSign(mctx, der, &der_len, data, data_len) <= 0)
        goto sign_done;

    {
        const uint8_t* dp = der;
        esig = d2i_ECDSA_SIG(NULL, &dp, (long)der_len);
        if (!esig) goto sign_done;

        const BIGNUM *r, *s;
        ECDSA_SIG_get0(esig, &r, &s);

        uint8_t* fixed = (uint8_t*)malloc(2 * pl);
        if (!fixed) { rv = DAT_INTERNAL_UNKNOWN; goto sign_done; }
        if (BN_bn2binpad(r, fixed,      (int)pl) != (int)pl ||
            BN_bn2binpad(s, fixed + pl, (int)pl) != (int)pl) {
            free(fixed);
            goto sign_done;
        }
        *out     = fixed;
        *out_len = 2 * pl;
        rv       = DAT_SUCCESS;
    }

sign_done:
    ECDSA_SIG_free(esig);
    free(der);
    EVP_MD_CTX_free(mctx);
    return rv;
}

dat_error_t dat_signature_verify(const dat_signature_t* sig,
                                  const uint8_t* data, size_t data_len,
                                  const uint8_t* sign, size_t sign_len) {
    if (!sig) return DAT_CONFIG_ARGUMENT_INVALID;
    if (!sign || sign_len == 0) return DAT_SIG_MALFORMED;

    if (sig->family == DAT_SIG_FAMILY_ML_DSA) {
        if (sign_len != (size_t)EVP_PKEY_get_size(sig->ml_dsa.pkey)) return DAT_SIG_MALFORMED;
        EVP_MD_CTX* ctx = EVP_MD_CTX_new();
        int result = -1;
        if (ctx && EVP_DigestVerifyInit(ctx, NULL, NULL, NULL, sig->ml_dsa.pkey) == 1)
            result = EVP_DigestVerify(ctx, sign, sign_len, data, data_len);
        EVP_MD_CTX_free(ctx);
        if (result == 1) return DAT_SUCCESS;
        return result == 0 ? DAT_SIG_MISMATCH : DAT_SIG_BACKEND;
    }
    if (sig->family == DAT_SIG_FAMILY_HMAC) {
        const EVP_MD* md = hmac_md(sig->alg);
        unsigned char mac[64];
        unsigned int mac_len = 0;
        if (!HMAC(md, sig->hmac.key, (int)sig->hmac.key_len,
                  data, data_len, mac, &mac_len))
            return DAT_SIG_BACKEND;
        if (mac_len != sign_len) return DAT_SIG_MALFORMED;
        if (CRYPTO_memcmp(mac, sign, mac_len) != 0) return DAT_SIG_MISMATCH;
        return DAT_SUCCESS;
    }

    size_t pl = sig->ecdsa.priv_len;
    if (sign_len != 2 * pl) return DAT_SIG_MALFORMED;
    if (!sig->ecdsa.pkey) return DAT_SIG_BACKEND;

    BIGNUM* r = BN_bin2bn(sign,      (int)pl, NULL);
    BIGNUM* s = BN_bin2bn(sign + pl, (int)pl, NULL);
    ECDSA_SIG* esig = ECDSA_SIG_new();
    if (!r || !s || !esig) {
        BN_free(r); BN_free(s); ECDSA_SIG_free(esig);
        return DAT_INTERNAL_UNKNOWN;
    }
    ECDSA_SIG_set0(esig, r, s);

    uint8_t* der = NULL;
    int der_len = i2d_ECDSA_SIG(esig, &der);
    ECDSA_SIG_free(esig);
    if (der_len <= 0 || !der) { OPENSSL_free(der); return DAT_SIG_BACKEND; }

    EVP_MD_CTX* mctx = EVP_MD_CTX_new();
    int ret = -1;
    if (mctx && EVP_DigestVerifyInit(mctx, NULL, ecdsa_md(sig->alg),
                                     NULL, sig->ecdsa.pkey) > 0)
        ret = EVP_DigestVerify(mctx, der, (size_t)der_len, data, data_len);
    EVP_MD_CTX_free(mctx);
    OPENSSL_free(der);

    if (ret == 1) return DAT_SUCCESS;
    return (ret == 0) ? DAT_SIG_MISMATCH : DAT_SIG_BACKEND;
}

dat_error_t dat_signature_clone(const dat_signature_t* sig, dat_signature_t** out) {
    uint8_t* key = NULL;
    size_t key_len = 0;
    bool verify_only = !dat_signature_signable(sig);
    dat_error_t e = export_key_option(sig, verify_only, &key, &key_len);
    if (e) return e;
    e = dat_signature_from_key(sig->alg, key, key_len, out);
    OPENSSL_cleanse(key, key_len);
    free(key);
    return e;
}
