import hashlib
import json
from pathlib import Path
import secrets
import string
import unittest

from saro_dat import DatSignatureAlgorithm, DatSignature, DatError, error
from saro_dat.util import encode_base64_url_str, decode_base64_url


def generate_base62(length: int) -> str:
    characters = string.ascii_letters + string.digits
    return ''.join(secrets.choice(characters) for _ in range(length))

def algorithm_test(algorithm: DatSignatureAlgorithm):
    tag = algorithm.value
    gen_key = DatSignature.generate(algorithm)

    export_key_pair = gen_key.exports(False)
    export_key_verifying = gen_key.exports(gen_key.support_verify_only())

    copy_export_key_pair = DatSignature.imports(algorithm, export_key_pair)
    copy_export_key_verifying = DatSignature.imports(algorithm, export_key_verifying)

    print(f"{tag} Generated-Imported key: {export_key_pair}")

    original_text = ">!#2 유니코드" + generate_base62(80)
    sign1 = gen_key.sign(original_text)
    sign2 = copy_export_key_pair.sign(original_text)

    assert gen_key.verify(original_text, sign1)
    assert copy_export_key_pair.verify(original_text, sign2)
    assert copy_export_key_verifying.verify(original_text, sign1)
    assert not copy_export_key_verifying.verify(b"", sign1)

    if gen_key.pair():
        assert export_key_pair != export_key_verifying
    else:
        assert export_key_pair == export_key_verifying

    print(f"{tag} Signing-Verify key")


class TestSignature(unittest.TestCase):

    def test_nist_ml_dsa_key_generation(self):
        fixture = Path(__file__).parent / "fixtures" / "mldsa_keygen_fips204.json"
        for case in json.loads(fixture.read_text())["cases"]:
            with self.subTest(algorithm=case["algorithm"], tcId=case["tcId"]):
                seed = encode_base64_url_str(bytes.fromhex(case["seed"]))
                key = DatSignature.imports(case["algorithm"], seed)
                public_key = decode_base64_url(key.exports(True))
                self.assertEqual(hashlib.sha256(public_key).hexdigest(), case["publicKeySha256"])

    def test_ml_dsa_wire_keys(self):
        for level, public_size, signature_size in [(44, 1312, 2420), (65, 1952, 3309), (87, 2592, 4627)]:
            algorithm = f"ML-DSA-{level}"
            seed = encode_base64_url_str(bytes(range(32)))
            key = DatSignature.imports(algorithm, seed)
            self.assertEqual(key.exports(), seed)
            public = key.exports(True)
            self.assertEqual(len(decode_base64_url(public)), public_size)
            verifier = DatSignature.imports(algorithm, public)
            sig = key.sign(b"dat-wire")
            self.assertEqual(len(sig), signature_size)
            self.assertTrue(verifier.verify(b"dat-wire", sig))
            with self.assertRaises(DatError) as malformed:
                verifier.verify(b"dat-wire", sig[:-1])
            self.assertEqual(malformed.exception.code, error.SIG_MALFORMED)
            self.assertFalse(verifier.verify(b"dat-wire", bytes([sig[0] ^ 1]) + sig[1:]))
            with self.assertRaises(DatError) as denied:
                verifier.sign(b"dat-wire")
            self.assertEqual(denied.exception.code, error.SIG_KEY_MISSING)
            with self.assertRaises(DatError) as invalid:
                DatSignature.imports(algorithm, encode_base64_url_str(bytes(33)))
            self.assertEqual(invalid.exception.code, error.KEY_INVALID)

    def test(self):
        for algorithm in DatSignatureAlgorithm:
            for i in range(30):
                algorithm_test(algorithm)

if __name__ == "__main__":
    unittest.main()
