package main

import (
	"image/png"
	"net/http/httptest"
	"net/url"
	"strings"
	"testing"
)

func TestSocialPreview(t *testing.T) {
	a := &app{capURL: &url.URL{Scheme: "https", Host: "example.org", Path: "/custom/verify"}}
	w := httptest.NewRecorder()
	a.ServeHTTP(w, httptest.NewRequest("GET", "/custom/verify?request=private", nil))
	body := w.Body.String()
	for _, key := range []string{"og:image", "twitter:image"} {
		if !strings.Contains(body, key+`" content="https://example.org/custom/verify/social.png"`) || strings.Contains(body, "request=private") || strings.Contains(body, "__CAP_PUBLIC_URL__") {
			t.Fatal("invalid preview URL for", key)
		}
	}
	w = httptest.NewRecorder()
	a.ServeHTTP(w, httptest.NewRequest("GET", "/custom/verify/social.png", nil))
	size, err := png.DecodeConfig(w.Body)
	if err != nil || size.Width != 1200 || size.Height != 630 || w.Header().Get("Content-Type") != "image/png" {
		t.Fatal("invalid preview image", err)
	}
}
