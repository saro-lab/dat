#ifndef DAT_TEST_SIGNATURE_PROVIDER_H
#define DAT_TEST_SIGNATURE_PROVIDER_H

#include <openssl/evp.h>
#include "dat/dat.h"

static inline int test_provider_supports(dat_signature_alg_t alg) {
    if (alg < DAT_SIG_ML_DSA_44 || alg > DAT_SIG_ML_DSA_87) return 1;
    EVP_KEYMGMT* provider = EVP_KEYMGMT_fetch(NULL, dat_signature_alg_to_str(alg), NULL);
    if (!provider) return 0;
    EVP_KEYMGMT_free(provider);
    return 1;
}

#endif
