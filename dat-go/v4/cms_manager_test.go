package dat

import (
	"io"
	"net/http"
	"net/http/httptest"
	"slices"
	"testing"
)

func TestDatCms(t *testing.T) {
	certs := loadCmsFixture(t).Certificates
	type exchange struct{ cursor, body string }
	responses := []exchange{
		{"0", "41\n" + certs["hmac0"].Wire},
		{"41", "42\n" + certs["hmacA"].Wire + "\ninvalid"},
		{"41", "42\n" + certs["hmacA"].Wire},
	}
	pending := make(chan exchange, len(responses))
	for _, response := range responses {
		pending <- response
	}
	close(pending)
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		response, ok := <-pending
		if !ok || r.Method != http.MethodGet || r.Header.Get("Authorization") != "test-token" || r.URL.RequestURI() != "/v1/certs?version="+response.cursor {
			t.Errorf("unexpected sync request: %s", r.URL)
			w.WriteHeader(http.StatusBadRequest)
			return
		}
		io.WriteString(w, response.body)
	}))
	defer server.Close()

	builder, err := NewDatCmsManagerBuilder().Url(server.URL)
	if err != nil {
		t.Fatal(err)
	}
	manager, err := builder.IntervalOff().Token("test-token").Build()
	if err != nil {
		t.Fatal(err)
	}
	defer manager.Close()
	if err := manager.LastError(); err != nil {
		t.Fatal(err)
	}

	token, err := manager.Issue("유니코드", "🔐")
	if err != nil {
		t.Fatal(err)
	}
	if err := manager.Sync(); Code(err) != CodeCmsImportFailed || Code(manager.LastError()) != CodeCmsImportFailed {
		t.Fatalf("expected import failure, got %v", err)
	}
	if manager.GetVersion() != 41 || !slices.Equal(manager.GetManager().ExportCids(), []uint64{0}) {
		t.Fatal("invalid batch changed cursor or certificates")
	}
	if err := manager.Sync(); err != nil || manager.LastError() != nil || manager.GetVersion() != 42 {
		t.Fatalf("sync did not recover: %v", err)
	}
	payload, err := manager.Parse(token)
	if err != nil || payload.PlainText() != "유니코드" || payload.SecureText() != "🔐" {
		t.Fatalf("original token not preserved: %v", err)
	}
	if !slices.Equal(manager.GetManager().ExportCids(), []uint64{0, 10}) {
		t.Fatal("retried batch was not committed")
	}
}
