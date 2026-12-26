package dat_test

import (
	"slices"
	"strings"
	"testing"

	"github.com/saro-lab/dat/dat-go/v4"
)

const (
	keys480  = ".HMAC-SHA256-MFS.IV-AES128-GCM.AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8.8PHy8_T19vf4-fr7_P3-_w"
	cert480  = "ab.0.4102444800.4102444800" + keys480
	token480 = "5900713820.ab.7Y-J66y4AA.f6G2IaW4hEKFhFB7Zcm8Hyn-yRo_ZYszYxgItsb6eQ.L7BNoXPZUitgHGT7hOsyjRQEQPJNJod0lBMBTjhipig"
)

func TestManagerPython480Token(t *testing.T) {
	m := dat.NewManager()
	if _, err := m.Import(cert480, true); err != nil {
		t.Fatal(err)
	}
	p, err := m.Parse(token480)
	if err != nil || p.PlainText() != "평문\x00" || p.SecureText() != "\x00\xff\x80" {
		t.Fatalf("unexpected payload %v, err %v", p, err)
	}
	_, err = m.Parse(strings.Replace(token480, ".ab.", ".AB.", 1))
	wantCode(t, err, dat.CodeSigMismatch)
}

func TestManagerRotation(t *testing.T) {
	m := dat.NewManager()
	importBatch := func(batch string, clear bool, count int) {
		t.Helper()
		if n, err := m.Import(batch, clear); err != nil || n != count {
			t.Fatalf("import returned %d, %v, want %d, nil", n, err, count)
		}
	}
	importBatch(cert480, true, 1)
	const next = "bb.0.4202444800.600" + keys480
	const future = "cc.4302444800.1000.600" + keys480
	const expired = "dd.0.1.1" + keys480
	const sameCID = "ab.0.4502444800.60" + keys480
	importBatch(strings.Join([]string{future, expired, sameCID, next}, "\r\n"), false, 3)
	want := strings.Join([]string{cert480, next, future}, "\n")
	if got := m.ExportCids(); !slices.Equal(got, []uint64{0xab, 0xbb, 0xcc}) {
		t.Fatalf("unexpected cids %x", got)
	}
	for _, tc := range []struct{ batch, code string }{
		{sameCID + "\n" + cert480, dat.CodeCertDuplicateCid},
		{sameCID + "\ninvalid", dat.CodeCertMalformed},
	} {
		_, err := m.Import(tc.batch, true)
		wantCode(t, err, tc.code)
		if m.Export(false) != want {
			t.Fatal("failed import changed certificates")
		}
		if _, err := m.Parse(token480); err != nil {
			t.Fatal(err)
		}
		token, err := m.Issue("", "")
		if err != nil || !strings.Contains(token, ".bb...") {
			t.Fatalf("unexpected issuer or nonempty payload, err %v", err)
		}
	}
	importBatch(next, true, 1)
	if m.Export(false) != next {
		t.Fatal("clear did not replace the certificate list")
	}
	_, err := m.Parse(token480)
	wantCode(t, err, dat.CodeCertNotFound)
	importBatch(" \n", true, 0)
	_, err = m.Issue("", "")
	wantCode(t, err, dat.CodeManagerNoCertificate)
}
