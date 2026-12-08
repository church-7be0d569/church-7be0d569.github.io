/* sharecard.js — مشاركة الخبر كصورة واحدة: البوستر بعرض الكارت كله، وتحته الكلام على لون البوستر نفسه.
   قاعدة صارمة: مفيش صورة مشاركة من غير البوستر. لو البوستر مجاش، المشاركة تفشل وتقول للمستخدم. */
(function () {
  var W = 1080, GOLD = 'rgb(198,164,96)';
  var FB = '"CairoApp","Segoe UI",Tahoma,Arial,sans-serif';
  var FN = '"NaskhApp","Segoe UI",Tahoma,Arial,sans-serif';
  var TRIES = 3, TRY_TIMEOUT = 15000;

  function newsList() {
    try { if (typeof NEWS !== 'undefined' && NEWS) return NEWS; } catch (e) {}
    return window.NEWS || [];
  }
  function nativeBridge() {
    var c = [], i, b;
    try { if (typeof Native !== 'undefined' && Native) c.push(Native); } catch (e) {}
    try { if (typeof NativePh !== 'undefined' && NativePh) c.push(NativePh); } catch (e) {}
    if (window.Native) c.push(window.Native);
    if (window.NativePh) c.push(window.NativePh);
    for (i = 0; i < c.length; i++) {
      try { b = c[i]; if (b && typeof b.shareImage === 'function') return b; } catch (e) {}
    }
    return null;
  }
  function unesc(s) {
    return String(s == null ? '' : s)
      .replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '')
      .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"').replace(/&#39;/g, "'");
  }
  function note(m, ms) {
    try {
      var d = document.createElement('div');
      d.textContent = m;
      d.style.cssText = 'position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:999;background:#3B2A20;color:#fff;padding:11px 18px;border-radius:999px;font-size:14px;font-family:inherit;direction:rtl;max-width:86vw;text-align:center';
      document.body.appendChild(d);
      var rm = function () { try { d.remove(); } catch (e) {} };
      if (ms) setTimeout(rm, ms);
      return rm;
    } catch (e) { return function () {}; }
  }

  /* ---------- تحميل البوستر: مسارين + محاولات + مهلة، ومفيش نتيجة من غير صورة ---------- */
  var posterCache = {}, cacheOrder = [];
  function abs(u) { try { return new URL(String(u), document.baseURI).href; } catch (e) { return String(u); } }

  function imagePath(u, ok, bad) {
    var im = new Image();
    im.crossOrigin = 'anonymous';
    im.onload = function () {
      if (!im.naturalWidth || !im.naturalHeight) return bad(new Error('empty'));
      ok(im, im.naturalWidth, im.naturalHeight);
    };
    im.onerror = function () { bad(new Error('img')); };
    im.src = u;
  }
  function oneAttempt(u) {
    return new Promise(function (resolve, reject) {
      var done = false;
      var to = setTimeout(function () { if (done) return; done = true; reject(new Error('timeout')); }, TRY_TIMEOUT);
      function ok(el, w, h) { if (done) return; done = true; clearTimeout(to); resolve({ el: el, w: w, h: h }); }
      function bad(e) { if (done) return; done = true; clearTimeout(to); reject(e || new Error('fail')); }
      var viaFetch = false;
      if (window.fetch && window.createImageBitmap) {
        viaFetch = true;
        fetch(u, { mode: 'cors', credentials: 'omit', cache: 'default' })
          .then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.blob(); })
          .then(function (b) { if (!b || !b.size) throw new Error('blob'); return createImageBitmap(b); })
          .then(function (bm) { if (!bm || !bm.width) throw new Error('bitmap'); ok(bm, bm.width, bm.height); })
          .catch(function () { if (!done) imagePath(u, ok, bad); });
      } else {
        imagePath(u, ok, bad);
      }
    });
  }
  function loadPoster(src) {
    var u = abs(src);
    if (posterCache[u]) return posterCache[u];
    var p = new Promise(function (resolve, reject) {
      var n = 0;
      function attempt() {
        n++;
        var uu = n === 1 ? u : u + (u.indexOf('?') < 0 ? '?' : '&') + 'r=' + Date.now();
        oneAttempt(uu).then(resolve, function (e) {
          if (n >= TRIES) return reject(e);
          setTimeout(attempt, 600);
        });
      }
      attempt();
    });
    posterCache[u] = p;
    cacheOrder.push(u);
    while (cacheOrder.length > 6) { var old = cacheOrder.shift(); delete posterCache[old]; }
    p.catch(function () { delete posterCache[u]; });
    return p;
  }
  function preload(i) {
    var x = newsList()[i] || {};
    var s = x.img || (x.imgs && x.imgs[0]) || '';
    if (s) loadPoster(s).catch(function () {});
  }

  /* ---------- رسم الكارت ---------- */
  function baseColor(img) {
    try {
      var c = document.createElement('canvas'), g = c.getContext('2d');
      var w = 240, h = Math.max(24, Math.round(img.h * 240 / img.w));
      c.width = w; c.height = h;
      g.drawImage(img.el, 0, 0, w, h);
      var y0 = Math.max(0, h - 16), rows = Math.max(1, Math.min(9, h - y0 - 3));
      var d = g.getImageData(0, y0, w, rows).data, r = 0, gg = 0, b = 0, n = 0;
      for (var i = 0; i < d.length; i += 4) { r += d[i]; gg += d[i + 1]; b += d[i + 2]; n++; }
      if (!n) return [238, 219, 179];
      return [Math.round(r / n), Math.round(gg / n), Math.round(b / n)];
    } catch (e) { return [238, 219, 179]; }
  }
  function splitCite(txt) {
    var m = String(txt).match(/\s*[\(（]\s*([^()（）]{1,40}?)\s*[\)）]\s*$/);
    if (m && /[0-9٠-٩]/.test(m[1])) return { body: String(txt).slice(0, m.index), cite: '(' + m[1] + ')' };
    return { body: String(txt), cite: '' };
  }
  function wrap(g, txt, font, maxW) {
    g.font = font;
    var out = [], paras = String(txt || '').split('\n'), i, w, words, line, test;
    for (i = 0; i < paras.length; i++) {
      words = paras[i].split(/\s+/).filter(function (x) { return x.length; });
      if (!words.length) { out.push(' '); continue; }
      line = '';
      for (w = 0; w < words.length; w++) {
        test = line ? line + ' ' + words[w] : words[w];
        if (line && g.measureText(test).width > maxW) { out.push(line); line = words[w]; }
        else line = test;
      }
      out.push(line);
    }
    return out;
  }
  function draw(x, img) {
    var title = unesc(x.t).replace(/\s+/g, ' ').trim();
    var parts = splitCite(unesc(x.b).replace(/\s+/g, ' ').trim());
    var pw = W, ph = Math.round(img.h * pw / img.w), rgb = baseColor(img);
    var lum = 0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2];
    var dark = lum < 205;
    var tCol = dark ? 'rgb(255,238,198)' : 'rgb(122,32,34)';
    var bCol = dark ? 'rgb(249,241,229)' : 'rgb(74,50,22)';
    var cCol = dark ? 'rgb(219,201,168)' : 'rgb(140,112,70)';
    var c = document.createElement('canvas'), g = c.getContext('2d');
    var maxW = W - 120, fT = '700 42px ' + FB, fC = '26px ' + FN;
    var sizes = [42, 38, 34, 30], chosen = null, bl = null, lh = 0, k;
    for (k = 0; k < sizes.length; k++) {
      var f = sizes[k] + 'px ' + FN;
      var lines = wrap(g, parts.body, f, maxW);
      if (lines.length * Math.round(sizes[k] * 1.6) <= 1600 || k === sizes.length - 1) {
        chosen = f; bl = lines; lh = Math.round(sizes[k] * 1.6); break;
      }
    }
    var tl = title ? wrap(g, title, fT, maxW) : [];
    var th = 52;
    var band = 28 + 3 + 20 + tl.length * th + (tl.length ? 14 : 0) + bl.length * lh + (parts.cite ? 6 + 34 : 0) + 26;
    var H = ph + band;
    c.width = W; c.height = H;
    g = c.getContext('2d');
    g.direction = 'rtl'; g.textAlign = 'center'; g.textBaseline = 'top';
    var c0 = 'rgb(' + rgb.join(',') + ')';
    g.fillStyle = c0; g.fillRect(0, 0, W, H);
    var bw = Math.min(6, Math.floor(img.w / 40)), bh = Math.min(6, Math.floor(img.h / 40));
    g.drawImage(img.el, bw, bh, img.w - bw * 2, img.h - bh * 2, 0, 0, pw, ph);
    var y = ph + 28, cx = W / 2;
    g.fillStyle = GOLD; g.fillRect(cx - 90, y, 180, 3);
    y += 3 + 20;
    g.fillStyle = tCol; g.font = fT;
    for (k = 0; k < tl.length; k++) { g.fillText(tl[k], cx, y); y += th; }
    if (tl.length) y += 14;
    g.fillStyle = bCol; g.font = chosen;
    for (k = 0; k < bl.length; k++) { g.fillText(bl[k], cx, y); y += lh; }
    if (parts.cite) { y += 6; g.fillStyle = cCol; g.font = fC; g.fillText(parts.cite, cx, y); }
    return { canvas: c, w: c.width, h: c.height };
  }
  function compose(i) {
    var x = newsList()[i] || {};
    var src = x.img || (x.imgs && x.imgs[0]) || '';
    if (!src) return Promise.reject({ code: 'noimg' });
    return loadPoster(src).then(function (img) {
      if (!img || !img.w || !img.h) throw { code: 'loadfail' };
      return draw(x, img);
    }, function () { throw { code: 'loadfail' }; });
  }
  function toBlob(c) {
    return new Promise(function (res) {
      try { c.toBlob(function (b) { res(b); }, 'image/jpeg', 0.9); } catch (e) { res(null); }
    });
  }
  function b64(blob) {
    return new Promise(function (res) {
      var r = new FileReader();
      r.onload = function () { res(String(r.result).split(',')[1] || ''); };
      r.onerror = function () { res(''); };
      r.readAsDataURL(blob);
    });
  }

  window.__shareCard = function (i) { return compose(i); };
  window.__preloadNews = preload;
  window.shn = function (i) {
    var hide = note('بجهز الصورة…', 0);
    var fonts = [];
    try {
      fonts.push(document.fonts.load('700 42px CairoApp'));
      fonts.push(document.fonts.load('400 42px NaskhApp'));
    } catch (e) {}
    Promise.all(fonts).catch(function () {}).then(function () { return compose(i); }).then(function (r) {
      return toBlob(r.canvas).then(function (bl) {
        hide();
        if (!bl) { note('تعذر تجهيز الصورة. جرّب تاني.', 4000); return; }
        var N = nativeBridge();
        if (N) {
          return b64(bl).then(function (s) {
            if (!s) { note('تعذر تجهيز الصورة. جرّب تاني.', 4000); return; }
            try { N.shareImage(s, 'news.jpg'); } catch (e) { note('المشاركة مش متاحة هنا', 4000); }
          });
        }
        var f = null;
        try { f = new File([bl], 'news.jpg', { type: 'image/jpeg' }); } catch (e) {}
        if (f && navigator.canShare && navigator.canShare({ files: [f] })) {
          return navigator.share({ files: [f] }).catch(function () {});
        }
        var u = URL.createObjectURL(bl), a = document.createElement('a');
        a.href = u; a.download = 'news.jpg';
        document.body.appendChild(a); a.click();
        setTimeout(function () { try { URL.revokeObjectURL(u); a.remove(); } catch (e) {} }, 5000);
        note('الصورة اتحفظت في جهازك، ابعتها من معرض الصور', 4000);
      });
    }).catch(function (e) {
      hide();
      var code = e && e.code;
      note(code === 'noimg' ? 'الخبر ده مفيهوش صورة، فمش هينفع يتبعت كصورة.' : 'مش قادر أجيب صورة الخبر. اتأكد من النت وجرّب تاني.', 5000);
    });
  };
  /* تحميل البوستر أول ما صفحة الخبر تفتح، عشان يبقى جاهز وقت الضغط */
  try {
    var _nwd = window.nwd;
    if (typeof _nwd === 'function') {
      window.nwd = function (i) {
        var r = _nwd.apply(this, arguments);
        try { preload(i); } catch (e) {}
        return r;
      };
    }
  } catch (e) {}
})();
