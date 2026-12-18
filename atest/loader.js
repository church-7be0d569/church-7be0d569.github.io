/* patch loader - signed bundle path (v112). The public key below is pinned in the APK. */
(function () {
  if (window.__plv) return; window.__plv = 1;
  var PK = "MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEYIYBresZXGjwmoZb8dgqS2g2MHPyATk8OgkuK03db6VzlaQqzDwDwrbx59rMv5cJwsuzGE9d5Ix7Ds2P9telLQ==";
  var SRC = "https://church-push.parish-7be0d569.workers.dev/patch/";
  var KEY = "patch_v1", PREV = "patch_prev_v1", KILL = "patch_kill_v1", BOOT = 4000;
  var okCalled = false, ranBundle = null;

  function ls(k) { try { return localStorage.getItem(k) || ""; } catch (e) { return ""; } }
  function lset(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function ldel(k) { try { localStorage.removeItem(k); } catch (e) {} }

  function b64buf(b64) {
    var s = atob(b64), a = new Uint8Array(s.length);
    for (var i = 0; i < s.length; i++) a[i] = s.charCodeAt(i);
    return a;
  }
  function verify(pubB64, code, sigB64) {
    try {
      if (!(window.crypto && crypto.subtle && crypto.subtle.importKey)) return Promise.resolve(false);
      var enc = new TextEncoder();
      return crypto.subtle.importKey("spki", b64buf(pubB64), { name: "ECDSA", namedCurve: "P-256" }, false, ["verify"])
        .then(function (k) {
          return crypto.subtle.verify({ name: "ECDSA", hash: { name: "SHA-256" } }, k, b64buf(sigB64), enc.encode(code));
        }).catch(function () { return false; });
    } catch (e) { return Promise.resolve(false); }
  }
  function run(code, tag) {
    try {
      var blob = new Blob([code], { type: "text/javascript" });
      var url = URL.createObjectURL(blob);
      var s = document.createElement("script");
      s.src = url; s.setAttribute("data-patch", tag || "1");
      s.onerror = function () { fallback(tag); };
      document.body.appendChild(s);
      ranBundle = tag || "1";
      setTimeout(function () {
        if (!okCalled) fallback(tag);
      }, BOOT);
      return true;
    } catch (e) { return false; }
  }
  function fallback(tag) {
    /* the bundle did not report a healthy boot: drop it and go back one step */
    try {
      var p = ls(PREV);
      ldel(PREV); ldel(KEY);
      if (p) { var o = JSON.parse(p); if (o && o.c) { run(o.c, "prev"); return; } }
    } catch (e) {}
  }
  window.__patchOk = function () { okCalled = true; };

  function start(code, tag) {
    okCalled = false;
    if (!run(code, tag)) fallback(tag);
  }

  /* 0) a kill switch set on an earlier open stops any bundle before it runs */
  if (ls(KILL) === "1") { ldel(KEY); ldel(PREV); return; }

  /* 1) a verified bundle saved from an earlier open runs first: works with no network */
  var cached = ls(KEY);
  if (cached) {
    try { var o = JSON.parse(cached); if (o && o.c) start(o.c, "cache"); } catch (e) {}
  }

  /* 2) then ask the source for a newer one */
  function boot() {
    var bust = "?t=" + Date.now();
    fetch(SRC + "state" + bust, { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (st) {
      if (st && st.kill) { ldel(KEY); ldel(PREV); lset(KILL, "1"); return; }
      ldel(KILL);
      if (!st || !st.v) return;
      var have = ""; try { have = (JSON.parse(ls(KEY)) || {}).v || ""; } catch (e) {}
      if (String(st.v) === String(have)) return;           /* already on it */
      return fetch(SRC + "bundle" + bust, { cache: "no-store" }).then(function (r) { return r.text(); }).then(function (code) {
        return fetch(SRC + "sig" + bust, { cache: "no-store" }).then(function (r) { return r.text(); }).then(function (sig) {
          if (!code || !sig || code.length > 4 * 1024 * 1024) return;
          return verify(PK, code, sig.trim()).then(function (good) {
            if (!good) return;                                /* tampered or corrupt: keep what works */
            if (cached) lset(PREV, cached);
            lset(KEY, JSON.stringify({ v: st.v, c: code }));
            if (!cached) start(code, "new");                  /* first install: run now */
          });
        });
      });
    }).catch(function () {});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
