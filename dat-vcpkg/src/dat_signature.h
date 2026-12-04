#ifndef DAT_SIGNATURE_H
#define DAT_SIGNATURE_H

#include "../include/dat/dat.h"
#include "dat_util.h"

#define DAT_SIG_ECDSA_PRIV_MAX 66
#define DAT_SIG_ECDSA_PUB_MAX  133

typedef enum {
    DAT_SIG_FAMILY_ECDSA,
    DAT_SIG_FAMILY_HMAC,
    DAT_SIG_FAMILY_ML_DSA
} dat_sig_family_t;

struct evp_pkey_st;

struct dat_signature {
    dat_signature_alg_t alg;
    dat_sig_family_t    family;
    union {
        struct {
            uint8_t priv_bytes[DAT_SIG_ECDSA_PRIV_MAX];
            size_t  priv_len;
            uint8_t pub_bytes[DAT_SIG_ECDSA_PUB_MAX];
            size_t  pub_len;
            int     has_private;
            struct evp_pkey_st* pkey;
        } ecdsa;
        struct {
            uint8_t key[64];
            size_t  key_len;
        } hmac;
        struct {
            struct evp_pkey_st* pkey;
            uint8_t seed[32];
            bool has_seed;
        } ml_dsa;
    };
};

#endif
