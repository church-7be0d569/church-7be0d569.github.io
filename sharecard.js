/* sharecard.js — مشاركة الخبر كصورة واحدة: البوستر + عنوانه + نصه، من غير أي كلام أو لينك برّاها */
(function () {
  var W = 1080, TOP = 20, PW = 800, MAXPH = 1250;
  var GOLD = 'rgb(198,164,96)', TITLE_C = 'rgb(122,32,34)', BODY_C = 'rgb(74,50,22)', CITE_C = 'rgb(140,112,70)';
  var FB = '"CairoApp","Segoe UI",Tahoma,Arial,sans-serif';
  var FN = '"NaskhApp","Segoe UI",Tahoma,Arial,sans-serif';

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
  function note(m) {
    try {
      var d = document.createElement('div');
      d.textContent = m;
      d.style.cssText = 'position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:999;background:#3B2A20;color:#fff;padding:11px 18px;border-radius:999px;font-size:14px;font-family:inherit;direction:rtl';
      document.body.appendChild(d);
      setTimeout(function () { try { d.remove(); } catch (e) {} }, 3200);
    } catch (e) {}
  }
  function loadImg(src) {
    return new Promise(function (res) {
      if (!src) return res(null);
      var i = new Image();
      i.crossOrigin = 'anonymous';
      i.onload = function () { res(i); };
      i.onerror = function () { res(null); };
      i.src = src + (String(src).indexOf('?') < 0 ? '?cors=1' : '&cors=1');
    });
  }
  /* لون كريمي من داخل أسفل البوستر نفسه، بعيد عن أي إطار */
  function baseColor(img) {
    try {
      var c = document.createElement('canvas'), g = c.getContext('2d');
      var w = 200, h = Math.max(20, Math.round(img.naturalHeight * 200 / img.naturalWidth));
      c.width = w; c.height = h;
      g.drawImage(img, 0, 0, w, h);
      var y0 = Math.max(0, h - 14), rows = Math.max(1, Math.min(8, h - y0 - 2));
      var d = g.getImageData(0, y0, w, rows).data, r = 0, gg = 0, b = 0, n = 0;
      for (var i = 0; i < d.length; i += 4) { r += d[i]; gg += d[i + 1]; b += d[i + 2]; n++; }
      if (!n) return [238, 219, 179];
      return [Math.round(r / n), Math.round(gg / n), Math.round(b / n)];
    } catch (e) { return [238, 219, 179]; }
  }
  function readable(rgb) {
    var C = [250, 244, 230], lumC = 244.2;
    var lum = 0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2];
    if (lum >= 205) return rgb;
    var t = Math.min(1, Math.max(0, (208 - lum) / (lumC - lum)));
    return rgb.map(function (v, i) { return Math.round(v + (C[i] - v) * t); });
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
  function compose(i) {
    var x = newsList()[i] || {};
    var title = unesc(x.t).replace(/\s+/g, ' ').trim();
    var parts = splitCite(unesc(x.b).replace(/\s+/g, ' ').trim());
    var src = x.img || (x.imgs && x.imgs[0]) || '';
    return loadImg(src).then(function (img) {
      var pw = PW, ph = 0, rgb = [238, 219, 179];
      if (img) {
        ph = Math.round(img.naturalHeight * pw / img.naturalWidth);
        if (ph > MAXPH) { ph = MAXPH; pw = Math.round(img.naturalWidth * ph / img.naturalHeight); }
        rgb = readable(baseColor(img));
      }
      var c = document.createElement('canvas'), g = c.getContext('2d');
      var maxW = 740, fT = '700 40px ' + FB, fC = '26px ' + FN;
      var sizes = [42, 38, 34, 30], chosen = null, bl = null, lh = 0, k;
      for (k = 0; k < sizes.length; k++) {
        var f = sizes[k] + 'px ' + FN;
        var lines = wrap(g, parts.body, f, maxW);
        if (lines.length * Math.round(sizes[k] * 1.6) <= 1400 || k === sizes.length - 1) {
          chosen = f; bl = lines; lh = Math.round(sizes[k] * 1.6); break;
        }
      }
      var tl = title ? wrap(g, title, fT, maxW) : [];
      var th = 50;
      var band = 26 + 3 + 18 + tl.length * th + (tl.length ? 16 : 0) + bl.length * lh + (parts.cite ? 6 + 34 : 0) + 22;
      var H = TOP + ph + band;
      c.width = W; c.height = H;
      g = c.getContext('2d');
      g.direction = 'rtl'; g.textAlign = 'center'; g.textBaseline = 'top';
      var c0 = 'rgb(' + rgb.join(',') + ')';
      var c1 = 'rgb(' + rgb.map(function (v) { return Math.max(0, Math.round(v * 0.9)); }).join(',') + ')';
      g.fillStyle = c0; g.fillRect(0, 0, W, H);
      if (img) {
        var bw = Math.min(6, Math.floor(img.naturalWidth / 40)), bh = Math.min(6, Math.floor(img.naturalHeight / 40));
        g.drawImage(img, bw, bh, img.naturalWidth - bw * 2, img.naturalHeight - bh * 2, Math.round((W - pw) / 2), TOP, pw, ph);
        var gr = g.createLinearGradient(0, TOP + ph, 0, H);
        gr.addColorStop(0, c0); gr.addColorStop(1, c1);
        g.fillStyle = gr; g.fillRect(Math.round((W - pw) / 2), TOP + ph, pw, band);
      }
      var y = TOP + ph + 26, cx = W / 2;
      g.fillStyle = GOLD; g.fillRect(cx - 90, y, 180, 3);
      y += 3 + 18;
      g.fillStyle = TITLE_C; g.font = fT;
      for (k = 0; k < tl.length; k++) { g.fillText(tl[k], cx, y); y += th; }
      if (tl.length) y += 16;
      g.fillStyle = BODY_C; g.font = chosen;
      for (k = 0; k < bl.length; k++) { g.fillText(bl[k], cx, y); y += lh; }
      if (parts.cite) { y += 6; g.fillStyle = CITE_C; g.font = fC; g.fillText(parts.cite, cx, y); }
      return { canvas: c, w: c.width, h: c.height };
    });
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
  window.shn = function (i) {
    var fonts = [];
    try {
      fonts.push(document.fonts.load('700 40px CairoApp'));
      fonts.push(document.fonts.load('400 42px NaskhApp'));
    } catch (e) {}
    Promise.all(fonts).catch(function () {}).then(function () { return compose(i); }).then(function (r) {
      return toBlob(r.canvas).then(function (bl) {
        if (!bl) { note('تعذر تجهيز الصورة'); return; }
        var N = nativeBridge();
        if (N) {
          return b64(bl).then(function (s) { try { N.shareImage(s, 'news.jpg'); } catch (e) { note('المشاركة مش متاحة هنا'); } });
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
        note('الصورة اتحفظت في جهازك، ابعتها من معرض الصور');
      });
    }).catch(function (e) { note('تعذر تجهيز الصورة'); });
  };
})();
