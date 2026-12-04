package dat

import (
	"bytes"

	"github.com/cloudflare/circl/sign"
	"github.com/cloudflare/circl/sign/mldsa/mldsa44"
	"github.com/cloudflare/circl/sign/mldsa/mldsa65"
	"github.com/cloudflare/circl/sign/mldsa/mldsa87"
)

func mlDsaScheme(algorithm SignatureAlgorithm) sign.Scheme {
	switch algorithm {
	case MlDsa44:
		return mldsa44.Scheme()
	case MlDsa65:
		return mldsa65.Scheme()
	case MlDsa87:
		return mldsa87.Scheme()
	}
	return nil
}

func newMlDsaKey(algorithm SignatureAlgorithm, seed, public []byte) (*Signature, error) {
	scheme := mlDsaScheme(algorithm)
	key := &Signature{algorithm: algorithm}
	if len(seed) != 0 {
		if len(seed) != scheme.SeedSize() {
			return nil, ErrKeyInvalid.With("wrong ML-DSA seed length")
		}
		key.mlDsaPublic, key.mlDsaPrivate = scheme.DeriveKey(seed)
		encoded, err := key.mlDsaPublic.MarshalBinary()
		if err != nil {
			return nil, ErrSigBackend.With("ML-DSA public key export failed")
		}
		if len(public) > 0 && !bytes.Equal(public, encoded) {
			return nil, ErrKeyInvalid.With("ML-DSA public key differs from seed")
		}
		key.privateBytes = bytes.Clone(seed)
		key.publicBytes = encoded
		return key, nil
	}
	if len(public) != scheme.PublicKeySize() {
		return nil, ErrKeyInvalid.With("wrong ML-DSA public key length")
	}
	pk, err := scheme.UnmarshalBinaryPublicKey(public)
	if err != nil {
		return nil, ErrKeyInvalid.With("invalid ML-DSA public key")
	}
	key.mlDsaPublic = pk
	key.publicBytes = bytes.Clone(public)
	return key, nil
}

func signMlDsa(private sign.PrivateKey, message []byte) ([]byte, error) {
	sig := make([]byte, private.Scheme().SignatureSize())
	var err error
	switch sk := private.(type) {
	case *mldsa44.PrivateKey:
		err = mldsa44.SignTo(sk, message, nil, true, sig)
	case *mldsa65.PrivateKey:
		err = mldsa65.SignTo(sk, message, nil, true, sig)
	case *mldsa87.PrivateKey:
		err = mldsa87.SignTo(sk, message, nil, true, sig)
	default:
		return nil, ErrKeyInvalid.With("invalid ML-DSA private key")
	}
	if err != nil {
		return nil, ErrSigBackend.With("ML-DSA signing failed")
	}
	return sig, nil
}
