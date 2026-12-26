import pytest

from saro_dat import DatError, DatManager, error

KEYS = ".HMAC-SHA256-MFS.IV-AES128-GCM.AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8.8PHy8_T19vf4-fr7_P3-_w"
CERT = "ab.0.4102444800.4102444800" + KEYS
TOKEN = "5900713820.ab.7Y-J66y4AA.f6G2IaW4hEKFhFB7Zcm8Hyn-yRo_ZYszYxgItsb6eQ.L7BNoXPZUitgHGT7hOsyjRQEQPJNJod0lBMBTjhipig"


def test_python_480_token():
    manager = DatManager()
    manager.imports(CERT)
    payload = manager.parse(TOKEN)
    assert payload.plain == "평문\x00"
    assert payload.secure_bytes == b"\x00\xff\x80"
    with pytest.raises(DatError) as exc:
        manager.parse(TOKEN.replace(".ab.", ".AB."))
    assert exc.value.code == error.SIG_MISMATCH


def test_manager_rotation():
    manager = DatManager()
    assert manager.imports(CERT) == 1
    active = "bb.0.4202444800.600" + KEYS
    future = "cc.4302444800.1000.600" + KEYS
    expired = "dd.0.1.1" + KEYS
    same_cid = "ab.0.4502444800.60" + KEYS
    assert manager.imports("\r\n".join([future, expired, same_cid, active])) == 3
    expected = "\n".join([CERT, active, future])
    for batch, code in [
        (same_cid + "\n" + CERT, error.CERT_DUPLICATE_CID),
        (same_cid + "\ninvalid", error.CERT_MALFORMED),
    ]:
        with pytest.raises(DatError) as exc:
            manager.imports(batch, clear=True)
        assert exc.value.code == code
        assert manager.exports() == expected
        assert manager.parse(TOKEN).plain == "평문\x00"
        assert manager.issue("", "").split(".")[1:4] == ["bb", "", ""]

    assert manager.imports(active, clear=True) == 1
    assert manager.exports() == active
    with pytest.raises(DatError) as exc:
        manager.parse(TOKEN)
    assert exc.value.code == error.CERT_NOT_FOUND
    assert manager.imports(" \n", clear=True) == 0
    assert manager.import_certificates([], clear=True) == 0
    assert manager.exports() == active
