#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "dat/dat.h"

#define CHECK(expr) do { if (!(expr)) { fprintf(stderr, "%d: %s\n", __LINE__, #expr); abort(); } } while (0)
#define KEYS "HMAC-SHA256-MFS.IV-AES128-GCM.qJAPhAeRnxOPeR6acBQTt0ukGqmUNtlQX5co7HXJ6Yg.ofZMFCvJ8Y5gBY6vNHWF_Q"
#define FIRST "a.0.32506362000.600." KEYS
#define SECOND "b.0.32506363000.600." KEYS
#define FUTURE "c.32506364000.3600.600." KEYS
#define EXPIRED "d.0.1.1." KEYS
#define CONFLICT "a.0.32506365000.600.HMAC-SHA256-MFS.IV-AES256-GCM.YjL8_kk2TOKbviSezPWZIsqniIyjPAHbhIeQrJypQrE.WTcgu6VnaLPxD4V-qpkwzpKPnhmApnFqb36G6YaPZ2U"

static void check_export(dat_manager_t* manager, const char* expected) {
    char* exported = NULL;
    CHECK(dat_manager_export(manager, false, &exported) == DAT_SUCCESS);
    CHECK(strcmp(exported, expected) == 0);
    free(exported);
}

static void python_480_binary_payload(void) {
    const char* cert = "ab.0.4102444800.4102444800.HMAC-SHA256-MFS.IV-AES128-GCM.AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8.8PHy8_T19vf4-fr7_P3-_w";
    const char* token = "5900713820.ab.7Y-J66y4AA.f6G2IaW4hEKFhFB7Zcm8Hyn-yRo_ZYszYxgItsb6eQ.L7BNoXPZUitgHGT7hOsyjRQEQPJNJod0lBMBTjhipig";
    dat_manager_t* manager = dat_manager_new();
    CHECK(dat_manager_import(manager, cert, true, NULL) == DAT_SUCCESS);
    check_export(manager, cert);
    dat_payload_t* payload = NULL;
    CHECK(dat_manager_parse(manager, token, &payload) == DAT_SUCCESS);
    CHECK(payload->plain_len == 7 && memcmp(payload->plain_bytes, "평문", 7) == 0);
    CHECK(payload->secure_len == 3 && memcmp(payload->secure_bytes, "\x00\xff\x80", 3) == 0);
    dat_payload_free(payload);
    dat_manager_free(manager);
}

static void check_issuer(dat_manager_t* manager, const char* cid) {
    char* token = NULL;
    CHECK(dat_manager_issue(manager, "", "", &token) == DAT_SUCCESS);
    const char* start = strchr(token, '.');
    CHECK(start && strncmp(start, cid, strlen(cid)) == 0);
    free(token);
}

static void check_secure(dat_manager_t* manager, const char* token) {
    dat_payload_t* payload = NULL;
    CHECK(dat_manager_parse(manager, token, &payload) == DAT_SUCCESS);
    CHECK(payload->secure_len == 6 && memcmp(payload->secure_bytes, "secure", 6) == 0);
    dat_payload_free(payload);
}

static void import_and_rotate(void) {
    dat_manager_t* manager = dat_manager_new();
    size_t count = 0;
    CHECK(dat_manager_import(manager, FIRST, true, &count) == DAT_SUCCESS && count == 1);
    char* token = NULL;
    CHECK(dat_manager_issue(manager, "plain", "secure", &token) == DAT_SUCCESS);
    for (int clear = 0; clear <= 1; clear++) {
        CHECK(dat_manager_import(manager, SECOND "\n" FIRST "\n" CONFLICT, clear, NULL) == DAT_CERT_DUPLICATE_CID);
        CHECK(dat_manager_import(manager, SECOND "\ninvalid", clear, NULL) == DAT_CERT_MALFORMED);
        check_export(manager, FIRST);
        check_issuer(manager, ".a.");
        check_secure(manager, token);
    }

    CHECK(dat_manager_import(manager, FUTURE "\n" CONFLICT "\n" EXPIRED "\n" SECOND, false, &count) == DAT_SUCCESS && count == 3);
    CHECK(dat_manager_import(manager, CONFLICT, false, &count) == DAT_SUCCESS && count == 0);
    check_export(manager, FIRST "\n" SECOND "\n" FUTURE);
    check_issuer(manager, ".b.");
    check_secure(manager, token);

    CHECK(dat_manager_import(manager, EXPIRED "\n" SECOND, true, &count) == DAT_SUCCESS && count == 2);
    check_export(manager, SECOND);
    dat_payload_t* payload = NULL;
    CHECK(dat_manager_parse(manager, token, &payload) == DAT_CERT_NOT_FOUND);
    free(token);
    dat_manager_free(manager);
}

int main(void) {
    python_480_binary_payload();
    import_and_rotate();
    return 0;
}
