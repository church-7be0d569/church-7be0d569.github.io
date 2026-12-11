/* welcome.js v3 - welcome sound plays only after the details are saved,
   and only on the first open of each calendar day (phone local time).
   Nothing plays on a fresh install before the details screen. */
(function () {
  var SRC = "https://church-7be0d569.github.io/church-media/audio/welcome.ogg";
  var EV = ["touchstart", "touchend", "pointerdown", "pointerup", "mousedown", "mouseup", "click", "keydown"];
  var KA = "sg_acct_v1";
  var KD = "w63_day";
  var A = null, armed = false, done = false, seen = "";

  function g(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function s(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function acct() { return g(KA) || ""; }
  function today() { var d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }

  try {
    A = new Audio(SRC);
    A.preload = "auto";
    A.addEventListener("playing", mark);
    try { A.load(); } catch (e) {}
    window.__wl = A;
  } catch (e) { return; }

  function mark() { done = true; disarm(); }
  function disarm() { armed = false; for (var i = 0; i < EV.length; i++) window.removeEventListener(EV[i], first, true); }
  function first() { if (done) return; try { var p = A.play(); if (p && p.then) p.then(null, function () {}); } catch (e) {} }
  function arm() { if (armed || done) return; armed = true; for (var i = 0; i < EV.length; i++) window.addEventListener(EV[i], first, true); }

  function playToday() {
    if (done) return;
    if (g(KD) === today()) return;
    s(KD, today());
    arm();
    try { var p = A.play(); if (p && p.then) p.then(null, function () {}); } catch (e) {}
  }

  seen = acct();
  if (seen) playToday();

  setInterval(function () {
    var a = acct();
    if (!a) { seen = ""; return; }
    if (a !== seen) { seen = a; playToday(); }
  }, 1000);
})();

;
/* notif.js v1 — جرس الإشعارات وسجلها في تطبيق كنيسة مارجرجس
   يقرأ notifications.json (اللي بيكتبه مُرسِل الإشعارات) ويعرض:
   - جرس في الشريط العلوي وعليه عدد الإشعارات اللي لسه ما اتفتحتش
   - شاشة فيها كل الإشعارات، غير المقروء عليها علامة
   المقروء محفوظ على الجهاز في notif_read_v1 (أرقام الإشعارات اللي اتفتحت). */
(function () {
  var SRC = 'notifications.json';
  var SENT_API = 'https://church-push.parish-7be0d569.workers.dev/notiflist';
  var SENT_PH = (function () { try { return localStorage.getItem('sg_acct_v1') || ''; } catch (e) { return ''; } })();
  var PEND = 'nt_pend_v1';
  var TAP = 'nt_tap_v1';
  var SEEN = 'notif_seen_v1';
  var READ = 'notif_read_v1';
  var list = null;

  function seen() {
    var v = 0;
    try { v = parseInt(localStorage.getItem(SEEN) || '0', 10) || 0; } catch (e) { v = 0; }
    return v;
  }
  function readIds() {
    var a = null;
    try { a = JSON.parse(localStorage.getItem(READ) || '[]'); } catch (e) { a = null; }
    if (!a || !a.length) {
      a = [];
      var s0 = seen();
      if (s0 > 0 && list) { for (var i0 = 0; i0 < list.length; i0++) { var id0 = list[i0].id || 0; if (id0 > 0 && id0 <= s0) a.push(id0); } }
    }
    return a;
  }
  function readMap() {
    var a = readIds(), m = {};
    for (var i = 0; i < a.length; i++) m[a[i]] = 1;
    return m;
  }
  function markRead(ids) {
    var m = readMap();
    for (var i = 0; i < ids.length; i++) m[ids[i]] = 1;
    var out = [];
    for (var k in m) { if (Object.prototype.hasOwnProperty.call(m, k)) out.push(+k); }
    try { localStorage.setItem(READ, JSON.stringify(out)); } catch (e) {}
  }
  function unreadCount() {
    if (!list) return 0;
    var m = readMap(), n = 0;
    for (var i = 0; i < list.length; i++) { var id = list[i].id || 0; if (id && !m[id]) n++; }
    return n;
  }
  function esc(t) {
    return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c];
    });
  }
  function when(ts) {
    if (!ts) return '';
    try {
      var d = new Date(ts);
      var p = function (n) { return (n < 10 ? '0' : '') + n; };
      return d.getFullYear() + '/' + p(d.getMonth() + 1) + '/' + p(d.getDate()) + ' — ' + p(d.getHours()) + ':' + p(d.getMinutes());
    } catch (e) { return ''; }
  }

  var CSS = ''
    + '.nt-bell{position:absolute;top:14px;left:14px;width:46px;height:46px;display:flex;align-items:center;justify-content:center;padding:0;border:1px solid #d9c9b6;border-radius:14px;background:#fff;color:#3b2a26;font-size:22px;line-height:1;z-index:6}'
    + 'header{position:relative;padding-left:70px}'
    + '.nt-badge{position:absolute;top:-6px;left:-6px;min-width:18px;height:18px;border-radius:9px;background:#b23b2e;color:#fff;font-size:11px;line-height:18px;text-align:center;padding:0 4px;box-sizing:border-box;font-weight:700}'
    + '.nt-ov{position:fixed;inset:0;background:rgba(30,20,16,.82);display:flex;align-items:flex-start;justify-content:center;z-index:99998;padding:14px;box-sizing:border-box;overflow:auto;direction:rtl}'
    + '.nt-box{background:#fdf8f0;color:#3b2a26;width:100%;max-width:520px;border-radius:20px;padding:16px 14px 18px;box-shadow:0 10px 40px rgba(0,0,0,.35);margin-top:8px}'
    + '.nt-h{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}'
    + '.nt-h b{font-size:18px}'
    + '.nt-x{border:0;background:#eee5d6;border-radius:10px;padding:8px 12px;font-family:inherit;font-size:15px}'
    + '.nt-i{border:1px solid #e2d5c2;background:#fff;border-radius:14px;padding:12px;margin-bottom:10px}'
    + '.nt-i.un{border-color:#c9a24b;background:#fffdf6}'
    + '.nt-t{font-weight:700;font-size:15px;margin-bottom:4px}'
    + '.nt-b{font-size:14px;line-height:1.7;white-space:pre-wrap}'
    + '.nt-d{font-size:11.5px;opacity:.6;margin-top:6px}'
    + '.nt-img{width:100%;max-height:45vh;object-fit:contain;border-radius:12px;margin-top:8px;display:block;cursor:zoom-in;background:#f4ece0}'
    + '.nt-sh{border:0;background:#eee5d6;border-radius:10px;padding:7px 14px;font-family:inherit;font-size:14px;margin-top:8px}'
    + '.nt-fail{font-size:12px;opacity:.7;margin-top:6px}'
    + '.nt-big{position:fixed;inset:0;background:rgba(0,0,0,.92);z-index:99999;display:flex;align-items:center;justify-content:center;padding:10px;box-sizing:border-box}'
    + '.nt-big img{max-width:100%;max-height:100%;object-fit:contain;border-radius:6px}'
    + '.nt-e{text-align:center;font-size:14px;opacity:.7;padding:18px 0}';

  function css() {
    if (document.getElementById('nt-css2')) return;
    var st2 = document.createElement('style'); st2.id = 'nt-css2';
    st2.textContent = '.nt-i.nt-hi{border:2px solid #c9a227;background:#fffdf3;box-shadow:0 0 0 3px #c9a22722}';
    document.head.appendChild(st2);
    if (document.getElementById('nt-css')) return;
    var st = document.createElement('style');
    st.id = 'nt-css'; st.textContent = CSS;
    document.head.appendChild(st);
  }

  function paintBadge(btn) {
    var n = unreadCount();
    var b = btn.querySelector('.nt-badge');
    if (!n) { if (b) b.remove(); return; }
    if (!b) { b = document.createElement('span'); b.className = 'nt-badge'; btn.appendChild(b); }
    b.textContent = n > 99 ? '99+' : String(n);
  }

  function showBig(src, it) {
    if (document.querySelector('.nt-big')) return;
    css();
    var big = document.createElement('div');
    big.className = 'nt-big';
    var im = document.createElement('img');
    var tries = 0;
    im.onerror = function () {
      if (tries++ < 3) setTimeout(function () { im.src = src + (src.indexOf('?') < 0 ? '?' : '&') + 'r=' + Date.now(); }, 1200 * tries);
    };
    im.src = src;
    big.appendChild(im);
    var sh = document.createElement('button');
    sh.type = 'button';
    sh.className = 'nt-sh';
    sh.style.cssText = 'position:absolute;bottom:18px;left:50%;transform:translateX(-50%)';
    sh.textContent = 'مشاركة';
    sh.onclick = function (ev) { ev.stopPropagation(); shareItem(it, sh); };
    var cl = document.createElement('button');
    cl.type = 'button';
    cl.className = 'nt-x';
    cl.style.cssText = 'position:absolute;top:14px;right:14px';
    cl.textContent = 'إغلاق';
    big.appendChild(sh);
    big.appendChild(cl);
    big.onclick = function () { big.remove(); };
    document.body.appendChild(big);
  }

  var CHURCH = 'كنيسة مارجرجس للأقباط الكاثوليك بجهينة';

  function wrapLines(ctx, text, maxW) {
    var out = [], paras = String(text || '').split('\n');
    for (var p = 0; p < paras.length; p++) {
      var raw = paras[p].split(/\s+/).filter(Boolean), words = [], gi;
      for (gi = 0; gi < raw.length; gi++) {
        var g = raw[gi];
        while (g.indexOf('(') >= 0 && g.indexOf(')') < 0 && gi + 1 < raw.length) { gi++; g += ' ' + raw[gi]; }
        words.push(g);
      }
      var line = '';
      for (var w = 0; w < words.length; w++) {
        var t = line ? line + ' ' + words[w] : words[w];
        if (ctx.measureText(t).width > maxW && line) { out.push(line); line = words[w]; } else line = t;
      }
      out.push(line);
    }
    return out;
  }

  function composeImage(im, it) {
    var W = Math.min(im.naturalWidth || 1080, 1080), sc = W / (im.naturalWidth || W), H = Math.round((im.naturalHeight || W) * sc);
    var pad = Math.round(W * 0.05), fs = Math.max(22, Math.round(W * 0.04));
    var c = document.createElement('canvas'), x = c.getContext('2d');
    c.width = W; c.height = H;
    x.font = '700 ' + fs + 'px sans-serif';
    var body = (it.title ? it.title + '\n' : '') + (it.body || '');
    body = body.replace(/\s*(\([^()]*\))\s*$/, '\n$1');
    var lines = wrapLines(x, body, W - 2 * pad);
    var lh = Math.round(fs * 1.55);
    var chFs = Math.round(fs * 0.82), chLh = Math.round(chFs * 1.35);
    x.font = '700 ' + chFs + 'px sans-serif';
    var chLines = wrapLines(x, CHURCH, W - 2 * pad);
    var band = pad + lines.length * lh + Math.round(fs * 0.9) + chLines.length * chLh + pad;
    c.height = H + band;
    x.fillStyle = '#fdf8f0'; x.fillRect(0, 0, W, c.height);
    x.drawImage(im, 0, 0, W, H);
    x.fillStyle = '#3b2a26'; x.textAlign = 'center'; x.direction = 'rtl';
    x.font = '700 ' + fs + 'px sans-serif';
    function rtl(t) { return '\u2067' + t + '\u2069'; }
    var y = H + pad + fs;
    for (var i = 0; i < lines.length; i++) { x.fillText(rtl(lines[i]), W / 2, y); y += lh; }
    x.fillStyle = '#6b1f2a'; x.fillRect(pad, y - Math.round(fs * 0.55), W - 2 * pad, 2);
    x.font = '700 ' + chFs + 'px sans-serif';
    y += Math.round(fs * 0.35);
    for (var j = 0; j < chLines.length; j++) { y += chLh; x.fillText(rtl(chLines[j]), W / 2, y); }
    return c.toDataURL('image/png').split(',')[1];
  }

  function _rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.lineTo(a+w-r,b);x.quadraticCurveTo(a+w,b,a+w,b+r);x.lineTo(a+w,b+h-r);x.quadraticCurveTo(a+w,b+h,a+w-r,b+h);x.lineTo(a+r,b+h);x.quadraticCurveTo(a,b+h,a,b+h-r);x.lineTo(a,b+r);x.quadraticCurveTo(a,b,a+r,b);x.closePath()}
  function drawNotifCard(it, cb) {
    var W = 1080, S = W / 520, pad = Math.round(12 * S), rad = Math.round(14 * S);
    var ff = ''; try { ff = getComputedStyle(document.body).fontFamily || ''; } catch (e) {}
    ff += ',"Noto Naskh Arabic","Droid Arabic Naskh",Tahoma,Arial,sans-serif';
    var inner = W - pad * 2;
    var tfs = Math.round(15 * S), bfs = Math.round(14 * S), dfs = Math.round(11.5 * S);
    var blh = Math.round(bfs * 1.7), tlh = Math.round(tfs * 1.35);
    var cvs = document.createElement('canvas'), x = cvs.getContext('2d');
    function wrap(txt, fs, maxw) {
      x.font = '400 ' + fs + 'px ' + ff;
      var out = [], paras = String(txt || '').split('\n');
      for (var i = 0; i < paras.length; i++) {
        var ws = paras[i].split(/\s+/).filter(Boolean);
        if (!ws.length) { out.push(''); continue; }
        var line = '';
        for (var j = 0; j < ws.length; j++) {
          var tt = line ? line + ' ' + ws[j] : ws[j];
          if (x.measureText(tt).width > maxw && line) { out.push(line); line = ws[j]; } else line = tt;
        }
        out.push(line);
      }
      return out;
    }
    var title = String(it.title || ''), body = String(it.body || '');
    var dateTxt = ''; try { dateTxt = it.tsTxt || when(it.ts) || ''; } catch (e) { dateTxt = it.tsTxt || ''; }
    var tlines = wrap(title, tfs, inner), blines = wrap(body, bfs, inner);
    function build(im) {
      var tH = tlines.length * tlh + Math.round(4 * S);
      var bH = blines.length * blh;
      var imgH = 0, imgW = inner;
      if (im && im.naturalWidth) imgH = Math.round(imgW * im.naturalHeight / im.naturalWidth);
      var dH = dateTxt ? Math.round(6 * S) + Math.round(dfs * 1.4) : 0;
      var H = pad + tH + bH + (imgH ? Math.round(8 * S) + imgH : 0) + dH + pad;
      cvs.width = W; cvs.height = H;
      x.fillStyle = '#ffffff'; _rr(x, 0, 0, W, H, rad); x.fill();
      x.lineWidth = Math.max(1, Math.round(S)); x.strokeStyle = '#e2d5c2'; _rr(x, x.lineWidth / 2, x.lineWidth / 2, W - x.lineWidth, H - x.lineWidth, rad); x.stroke();
      x.textAlign = 'right'; x.textBaseline = 'top'; x.direction = 'rtl';
      var y = pad;
      x.fillStyle = '#3b2a26'; x.font = '700 ' + tfs + 'px ' + ff;
      for (var i = 0; i < tlines.length; i++) { x.fillText(tlines[i], W - pad, y); y += tlh; }
      y += Math.round(4 * S);
      x.fillStyle = '#3b2a26'; x.font = '400 ' + bfs + 'px ' + ff;
      for (var k = 0; k < blines.length; k++) { x.fillText(blines[k], W - pad, y); y += blh; }
      if (imgH) {
        y += Math.round(8 * S);
        x.save(); _rr(x, pad, y, imgW, imgH, Math.round(12 * S)); x.clip();
        x.drawImage(im, pad, y, imgW, imgH); x.restore();
        y += imgH;
      }
      if (dateTxt) {
        y += Math.round(6 * S);
        x.fillStyle = 'rgba(59,42,38,0.6)'; x.font = '400 ' + dfs + 'px ' + ff;
        x.fillText(dateTxt, W - pad, y);
      }
      cb(cvs);
    }
    if (it.image) {
      var im = new Image(), done = false;
      im.crossOrigin = 'anonymous';
      im.onload = function () { if (!done) { done = true; build(im); } };
      im.onerror = function () { if (!done) { done = true; build(null); } };
      im.src = it.image;
      if (im.complete && im.naturalWidth) { done = true; build(im); }
    } else build(null);
  }
  function normImg(u) {
    u = String(u || '').trim();
    if (!u) return '';
    var o = location.origin + '/';
    while (u.length > o.length && u.indexOf(o) === 0 && /^https?:\/\//i.test(u.slice(o.length))) u = u.slice(o.length);
    if (u.indexOf('//') === 0) u = 'https:' + u;
    return u;
  }
  function shareItem(it, btn) {
    if (!it) return;
    var text = (it.title ? it.title + '\n' : '') + (it.body || '') + '\n\n' + CHURCH;
    function plain() {
      try {
        if (window.Native && Native.shareText) { Native.shareText(text); return; }
        if (navigator.share) { navigator.share({ text: text }); return; }
      } catch (e) {}
      if (btn) btn.textContent = 'المشاركة غير متاحة';
    }
    try {
      var body = String(it.body || '').trim();
      var m = body.match(/\(([^()]{2,40})\)\s*$/);
      var ref = m ? m[1].trim() : '';
      var verse = (m ? body.slice(0, m.index) : body).replace(/^\u00ab/, '').replace(/\u00bb$/, '').trim();
      if (verse) {
        var src = normImg(it.image);
        if (typeof _shareBg === 'function') { _shareBg(src ? { src: src } : { col: ['#3b2a26', '#1d140c'] }, verse, ref); return; }
        if (typeof shareArt === 'function') { shareArt(verse, ref, src || ''); return; }
      }
    } catch (e) {}
    plain();
  }

  var _hiKey = null;
  function keyOf(t, b) { return String(t || '') + '\u0001' + String(b || ''); }
  function open(ex) {
  if (typeof ex === "string") { try { ex = JSON.parse(ex); } catch (e) { ex = null; } }
    if (ex && typeof ex === 'object' && (ex.t || ex.b)) { try { localStorage.setItem(TAP, JSON.stringify({ t: ex.t || '', b: ex.b || '', i: ex.i || '', ts: Date.now() })); } catch (e) {} }
    css();
    if (document.getElementById('nt-ov')) return true;
    var items = (list || []).slice().sort(function (a, b) { return (b.id || 0) - (a.id || 0); });
    try { items.forEach(function (x) { var s0 = normImg(x.image); if (s0 && typeof _img === 'function') _img(s0); }); } catch (e) {}
    if (ex && typeof ex === 'object' && (ex.t || ex.b)) {
      var found = null;
      for (var k = 0; k < items.length; k++) {
        if ((items[k].title || '') === (ex.t || '') && (items[k].body || '') === (ex.b || '')) { found = items[k]; break; }
      }
      if (found) {
        items.splice(items.indexOf(found), 1);
        if (!found.image && ex.i) found.image = ex.i;
        items.unshift(found);
        _hiKey = keyOf(found.title, found.body);
      } else {
        items.unshift({ id: 0, ts: new Date().toISOString(), kind: 'update', title: ex.t || '', body: ex.b || '', image: ex.i || '' });
        _hiKey = keyOf(ex.t, ex.b);
      }
    }
    var rm = readMap();
    var focus = (ex && typeof ex === 'object' && (ex.t || ex.b)) ? { title: ex.t || 'إشعار', body: ex.b || '', image: (items[0] && keyOf(items[0].title, items[0].body) === keyOf(ex.t, ex.b) ? (items[0].image || ex.i || '') : (ex.i || '')), ts: (items[0] && keyOf(items[0].title, items[0].body) === keyOf(ex.t, ex.b) ? items[0].ts : new Date().toISOString()) } : null;
    if (focus) {
      var fh = '<div class="nt-ov" id="nt-ov"><div class="nt-box nt-one">'
        + '<div class="nt-h"><b>الإشعار</b><button class="nt-x" id="nt-x">إغلاق</button></div>'
        + '<div class="nt-t">' + esc(focus.title) + '</div>'
        + '<div class="nt-b">' + esc(focus.body) + '</div>'
        + (focus.image ? '<img class="nt-img" alt="" src="' + esc(normImg(focus.image)) + '" data-src="' + esc(normImg(focus.image)) + '">' : '')
        + '<div class="nt-d">' + esc(when(focus.ts)) + '</div>'
        + '<div style="display:flex;gap:8px;margin-top:10px">'
        + '<button class="nt-sh" type="button" data-i="0">مشاركة</button>'
        + '<button class="nt-all" type="button" id="nt-all">كل الإشعارات</button></div>'
        + '</div></div>';
      var fd = document.createElement('div'); fd.innerHTML = fh.trim();
      var fov = fd.firstChild; document.body.appendChild(fov);
      fov.querySelector('#nt-x').onclick = function () { fov.remove(); _hiKey = null; try { localStorage.removeItem(TAP); } catch (e) {} };
      fov.querySelector('#nt-all').onclick = function () { fov.remove(); _hiKey = null; try { localStorage.removeItem(TAP); } catch (e) {} open(); };
      var shb = fov.querySelector('.nt-sh');
      if (shb) shb.onclick = function () { shareItem(focus, shb); };
      var fimg = fov.querySelector('.nt-img');
      if (fimg) fimg.onclick = function () { showBig(fimg.getAttribute('data-src') || fimg.src, focus); };
      return true;
    }
    var rm = readMap();
    var html = '<div class="nt-ov" id="nt-ov"><div class="nt-box">'
      + '<div class="nt-h"><b>الإشعارات</b><button class="nt-x" id="nt-x">إغلاق</button></div>';
    if (!items.length) {
      html += '<div class="nt-e">مفيش إشعارات لسه.</div>';
    } else {
      for (var i = 0; i < items.length; i++) {
        var it = items[i], un = !!(it.id || 0) && !rm[it.id || 0];
        var hi = !!(_hiKey && keyOf(it.title, it.body) === _hiKey);
        html += '<div class="nt-i' + (un ? ' un' : '') + (hi ? ' nt-hi' : '') + '" data-hi="' + (hi ? 1 : 0) + '">'
          + '<div class="nt-t">' + esc(it.title || 'إشعار') + (un ? ' •' : '') + '</div>'
          + '<div class="nt-b">' + esc(it.body || '') + '</div>'
          + (it.image ? '<img class="nt-img" alt="" src="' + esc(normImg(it.image)) + '" data-src="' + esc(normImg(it.image)) + '">' : '')
          + '<div class="nt-d">' + esc(when(it.ts)) + '</div>'
          + '<button class="nt-sh" type="button" data-i="' + i + '">مشاركة</button>'
          + '</div>';
      }
    }
    html += '</div></div>';
    var d = document.createElement('div');
    d.innerHTML = html.trim();
    var ov = d.firstChild;
    document.body.appendChild(ov);
    ov.querySelector('#nt-x').onclick = function () { ov.remove(); _hiKey = null; };
    try { var hiel = ov.querySelector('.nt-hi'); if (hiel && hiel.scrollIntoView) hiel.scrollIntoView({ block: 'center' }); } catch (e) {}
    ov.addEventListener('click', function (e) {
      var t = e.target;
      if (t && t.classList && t.classList.contains('nt-img')) {
        showBig(t.getAttribute('data-src') || t.src, items[0] && items[0].image === t.getAttribute('data-src') ? items[0] : { title: '', body: '', image: t.getAttribute('data-src') });
        e.stopPropagation();
        return;
      }
      if (t && t.classList && t.classList.contains('nt-sh')) {
        e.stopPropagation();
        shareItem(items[+t.getAttribute('data-i')], t);
      }
    });
    ov.addEventListener('error', function (e) {
      var t = e.target;
      if (!t || !t.classList || !t.classList.contains('nt-img')) return;
      var n = +(t.getAttribute('data-n') || 0);
      if (n < 2) {
        t.setAttribute('data-n', String(n + 1));
        var base = t.getAttribute('data-src');
        setTimeout(function () { t.src = base + (base.indexOf('?') < 0 ? '?' : '&') + 'r=' + Date.now(); }, 1500 * (n + 1));
      } else if (!t.nextSibling || !(t.nextSibling.className || '').match(/nt-fail/)) {
        var f = document.createElement('div');
        f.className = 'nt-fail';
        f.textContent = 'تعذر تحميل الصورة الآن';
        t.parentNode.insertBefore(f, t.nextSibling);
        t.style.display = 'none';
      }
    }, true);
    ov.addEventListener('click', function (e) { if (e.target === ov) ov.remove(); });
    var ids = [];
    for (var q = 0; q < items.length; q++) { if (items[q].id) ids.push(items[q].id); }
    if (ids.length) markRead(ids);
    var btn = document.getElementById('nt-bell');
    if (btn) paintBadge(btn);
    if (ex && typeof ex === 'object' && ex.i) showBig(ex.i, { title: ex.t || '', body: ex.b || '', image: ex.i });
    return true;
  }

  function place() {
    var bar = document.querySelector('header') || document.querySelector('nav.topbar');
    if (!bar || document.getElementById('nt-bell')) return;
    css();
    var b = document.createElement('button');
    b.id = 'nt-bell';
    b.className = 'nt-bell';
    b.setAttribute('aria-label', 'الإشعارات');
    b.setAttribute('onclick', 'Notif.open()');
    b.textContent = '🔔';
    var ref = bar.querySelector('.mb');
    if (ref && ref.nextSibling) bar.insertBefore(b, ref.nextSibling);
    else bar.insertBefore(b, bar.firstChild);
    paintBadge(b);
  }

  function load() {
    var url = SRC + '?v=' + Date.now();
    var p1 = fetch(url, { cache: 'no-store' }).then(function (r) {
      if (!r.ok) throw new Error('http ' + r.status);
      return r.json();
    }).then(function (j) {
      return (j && j.items) ? j.items : (Array.isArray(j) ? j : []);
    }).catch(function () { return []; });
    var p2 = fetch(SENT_API + (SENT_PH ? '?ph=' + encodeURIComponent(SENT_PH) : ''), { cache: 'no-store' }).then(function (r) {
      if (!r.ok) throw new Error('http ' + r.status);
      return r.json();
    }).then(function (j) {
      return (j && j.items) ? j.items : [];
    }).catch(function () { return []; });
    Promise.all([p1, p2]).then(function (res) {
      var a = res[0] || [], b = res[1] || [], key = {}, i;
      for (i = 0; i < a.length; i++) key[(a[i].title || '') + '|' + (a[i].body || '') + '|' + (a[i].ts || '')] = 1;
      for (i = 0; i < b.length; i++) {
        var k = (b[i].title || '') + '|' + (b[i].body || '') + '|' + (b[i].ts || '');
        if (!key[k]) { a.push(b[i]); key[k] = 1; }
      }
      a.sort(function (x, y) { return (new Date(y.ts || 0).getTime() || 0) - (new Date(x.ts || 0).getTime() || 0); });
      list = a;
      place();
      var btn = document.getElementById('nt-bell');
      if (btn) paintBadge(btn);
      drain();
    });
  }

  var _pend = [], _drained = false;
  function takePending() {
    var q = [];
    try { if (window.Notif && window.Notif._drain) q = window.Notif._drain() || []; } catch (e) {}
    try {
      var rawT = localStorage.getItem(TAP);
      if (rawT) {
        var oT = JSON.parse(rawT);
        if (oT && (oT.t || oT.b) && (Date.now() - (oT.ts || 0) < 600000)) { q.push({ t: oT.t, b: oT.b, i: oT.i }); }
        else { localStorage.removeItem(TAP); }
      }
    } catch (e) {}
    try {
      var raw = localStorage.getItem(PEND);
      if (raw) {
        var a = JSON.parse(raw);
        if (a && a.length) q = q.concat(a);
        localStorage.removeItem(PEND);
      }
    } catch (e) {}
    return q;
  }
  var _lastPend = null;
  function drain() {
    _drained = true;
    var q = _pend; _pend = [];
    for (var i = 0; i < q.length; i++) { _lastPend = q[i]; try { open(q[i]); } catch (e) {} }
    retryOpen();
  }
  function retryOpen() {
    var tries = [700, 1800, 3500];
    for (var i = 0; i < tries.length; i++) {
      setTimeout(function () {
        if (!_lastPend) return;
        if (document.getElementById('nt-ov')) return;
        try { open(_lastPend); } catch (e) {}
      }, tries[i]);
    }
    document.addEventListener('visibilitychange', function () {
      if (!_lastPend || document.hidden) return;
      if (document.getElementById('nt-ov')) return;
      try { open(_lastPend); } catch (e) {}
    });
  }
  _pend = takePending();
  if (_pend.length) { try { drain(); } catch (e) {} }

  window.Notif = { open: open, load: load, count: unreadCount };

  function pullNative() {
    try {
      if (!window.Native || !Native.pendingTap) return;
      var raw = Native.pendingTap();
      if (!raw || raw === 'null' || raw === 'undefined') return;
      var o = (typeof raw === 'string') ? JSON.parse(raw) : raw;
      if (!o || (!o.t && !o.b)) return;
      try { open({ t: o.t || '', b: o.b || '', i: o.i || '' }); } catch (e) {}
      try { Native.clearTap(); } catch (e) {}
    } catch (e) {}
  }
  pullNative();
  setTimeout(pullNative, 1500);
  setTimeout(pullNative, 4000);

  try {
    var _st = window.settings;
    if (typeof _st === 'function') {
      window.settings = function () {
        _st.apply(this, arguments);
        try {
          var b = document.getElementById('body');
          if (!b) return;
          if (!window.Native || !Native.token || b.querySelector('.nt-tok')) return;
          var tk = Native.token();
          var d = document.createElement('div');
          d.className = 'sub nt-tok';
          d.style.cssText = 'margin:10px 0;font-size:11px;opacity:.7;word-break:break-all;direction:ltr;user-select:all';
          d.textContent = 'device id: ' + (tk || 'not ready, reopen the app');
          b.appendChild(d);
        } catch (e) {}
      };
    }
  } catch (e) {}

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', load);
  else load();
  setTimeout(drain, 3000);
  var tries = 0;
  var iv = setInterval(function () {
    place();
    if (document.getElementById('nt-bell') || ++tries > 20) clearInterval(iv);
  }, 700);
})();

;
var QRCode;!function(){function a(a){this.mode=c.MODE_8BIT_BYTE,this.data=a,this.parsedData=[];for(var b=[],d=0,e=this.data.length;e>d;d++){var f=this.data.charCodeAt(d);f>65536?(b[0]=240|(1835008&f)>>>18,b[1]=128|(258048&f)>>>12,b[2]=128|(4032&f)>>>6,b[3]=128|63&f):f>2048?(b[0]=224|(61440&f)>>>12,b[1]=128|(4032&f)>>>6,b[2]=128|63&f):f>128?(b[0]=192|(1984&f)>>>6,b[1]=128|63&f):b[0]=f,this.parsedData=this.parsedData.concat(b)}this.parsedData.length!=this.data.length&&(this.parsedData.unshift(191),this.parsedData.unshift(187),this.parsedData.unshift(239))}function b(a,b){this.typeNumber=a,this.errorCorrectLevel=b,this.modules=null,this.moduleCount=0,this.dataCache=null,this.dataList=[]}function i(a,b){if(void 0==a.length)throw new Error(a.length+"/"+b);for(var c=0;c<a.length&&0==a[c];)c++;this.num=new Array(a.length-c+b);for(var d=0;d<a.length-c;d++)this.num[d]=a[d+c]}function j(a,b){this.totalCount=a,this.dataCount=b}function k(){this.buffer=[],this.length=0}function m(){return"undefined"!=typeof CanvasRenderingContext2D}function n(){var a=!1,b=navigator.userAgent;return/android/i.test(b)&&(a=!0,aMat=b.toString().match(/android ([0-9]\.[0-9])/i),aMat&&aMat[1]&&(a=parseFloat(aMat[1]))),a}function r(a,b){for(var c=1,e=s(a),f=0,g=l.length;g>=f;f++){var h=0;switch(b){case d.L:h=l[f][0];break;case d.M:h=l[f][1];break;case d.Q:h=l[f][2];break;case d.H:h=l[f][3]}if(h>=e)break;c++}if(c>l.length)throw new Error("Too long data");return c}function s(a){var b=encodeURI(a).toString().replace(/\%[0-9a-fA-F]{2}/g,"a");return b.length+(b.length!=a?3:0)}a.prototype={getLength:function(){return this.parsedData.length},write:function(a){for(var b=0,c=this.parsedData.length;c>b;b++)a.put(this.parsedData[b],8)}},b.prototype={addData:function(b){var c=new a(b);this.dataList.push(c),this.dataCache=null},isDark:function(a,b){if(0>a||this.moduleCount<=a||0>b||this.moduleCount<=b)throw new Error(a+","+b);return this.modules[a][b]},getModuleCount:function(){return this.moduleCount},make:function(){this.makeImpl(!1,this.getBestMaskPattern())},makeImpl:function(a,c){this.moduleCount=4*this.typeNumber+17,this.modules=new Array(this.moduleCount);for(var d=0;d<this.moduleCount;d++){this.modules[d]=new Array(this.moduleCount);for(var e=0;e<this.moduleCount;e++)this.modules[d][e]=null}this.setupPositionProbePattern(0,0),this.setupPositionProbePattern(this.moduleCount-7,0),this.setupPositionProbePattern(0,this.moduleCount-7),this.setupPositionAdjustPattern(),this.setupTimingPattern(),this.setupTypeInfo(a,c),this.typeNumber>=7&&this.setupTypeNumber(a),null==this.dataCache&&(this.dataCache=b.createData(this.typeNumber,this.errorCorrectLevel,this.dataList)),this.mapData(this.dataCache,c)},setupPositionProbePattern:function(a,b){for(var c=-1;7>=c;c++)if(!(-1>=a+c||this.moduleCount<=a+c))for(var d=-1;7>=d;d++)-1>=b+d||this.moduleCount<=b+d||(this.modules[a+c][b+d]=c>=0&&6>=c&&(0==d||6==d)||d>=0&&6>=d&&(0==c||6==c)||c>=2&&4>=c&&d>=2&&4>=d?!0:!1)},getBestMaskPattern:function(){for(var a=0,b=0,c=0;8>c;c++){this.makeImpl(!0,c);var d=f.getLostPoint(this);(0==c||a>d)&&(a=d,b=c)}return b},createMovieClip:function(a,b,c){var d=a.createEmptyMovieClip(b,c),e=1;this.make();for(var f=0;f<this.modules.length;f++)for(var g=f*e,h=0;h<this.modules[f].length;h++){var i=h*e,j=this.modules[f][h];j&&(d.beginFill(0,100),d.moveTo(i,g),d.lineTo(i+e,g),d.lineTo(i+e,g+e),d.lineTo(i,g+e),d.endFill())}return d},setupTimingPattern:function(){for(var a=8;a<this.moduleCount-8;a++)null==this.modules[a][6]&&(this.modules[a][6]=0==a%2);for(var b=8;b<this.moduleCount-8;b++)null==this.modules[6][b]&&(this.modules[6][b]=0==b%2)},setupPositionAdjustPattern:function(){for(var a=f.getPatternPosition(this.typeNumber),b=0;b<a.length;b++)for(var c=0;c<a.length;c++){var d=a[b],e=a[c];if(null==this.modules[d][e])for(var g=-2;2>=g;g++)for(var h=-2;2>=h;h++)this.modules[d+g][e+h]=-2==g||2==g||-2==h||2==h||0==g&&0==h?!0:!1}},setupTypeNumber:function(a){for(var b=f.getBCHTypeNumber(this.typeNumber),c=0;18>c;c++){var d=!a&&1==(1&b>>c);this.modules[Math.floor(c/3)][c%3+this.moduleCount-8-3]=d}for(var c=0;18>c;c++){var d=!a&&1==(1&b>>c);this.modules[c%3+this.moduleCount-8-3][Math.floor(c/3)]=d}},setupTypeInfo:function(a,b){for(var c=this.errorCorrectLevel<<3|b,d=f.getBCHTypeInfo(c),e=0;15>e;e++){var g=!a&&1==(1&d>>e);6>e?this.modules[e][8]=g:8>e?this.modules[e+1][8]=g:this.modules[this.moduleCount-15+e][8]=g}for(var e=0;15>e;e++){var g=!a&&1==(1&d>>e);8>e?this.modules[8][this.moduleCount-e-1]=g:9>e?this.modules[8][15-e-1+1]=g:this.modules[8][15-e-1]=g}this.modules[this.moduleCount-8][8]=!a},mapData:function(a,b){for(var c=-1,d=this.moduleCount-1,e=7,g=0,h=this.moduleCount-1;h>0;h-=2)for(6==h&&h--;;){for(var i=0;2>i;i++)if(null==this.modules[d][h-i]){var j=!1;g<a.length&&(j=1==(1&a[g]>>>e));var k=f.getMask(b,d,h-i);k&&(j=!j),this.modules[d][h-i]=j,e--,-1==e&&(g++,e=7)}if(d+=c,0>d||this.moduleCount<=d){d-=c,c=-c;break}}}},b.PAD0=236,b.PAD1=17,b.createData=function(a,c,d){for(var e=j.getRSBlocks(a,c),g=new k,h=0;h<d.length;h++){var i=d[h];g.put(i.mode,4),g.put(i.getLength(),f.getLengthInBits(i.mode,a)),i.write(g)}for(var l=0,h=0;h<e.length;h++)l+=e[h].dataCount;if(g.getLengthInBits()>8*l)throw new Error("code length overflow. ("+g.getLengthInBits()+">"+8*l+")");for(g.getLengthInBits()+4<=8*l&&g.put(0,4);0!=g.getLengthInBits()%8;)g.putBit(!1);for(;;){if(g.getLengthInBits()>=8*l)break;if(g.put(b.PAD0,8),g.getLengthInBits()>=8*l)break;g.put(b.PAD1,8)}return b.createBytes(g,e)},b.createBytes=function(a,b){for(var c=0,d=0,e=0,g=new Array(b.length),h=new Array(b.length),j=0;j<b.length;j++){var k=b[j].dataCount,l=b[j].totalCount-k;d=Math.max(d,k),e=Math.max(e,l),g[j]=new Array(k);for(var m=0;m<g[j].length;m++)g[j][m]=255&a.buffer[m+c];c+=k;var n=f.getErrorCorrectPolynomial(l),o=new i(g[j],n.getLength()-1),p=o.mod(n);h[j]=new Array(n.getLength()-1);for(var m=0;m<h[j].length;m++){var q=m+p.getLength()-h[j].length;h[j][m]=q>=0?p.get(q):0}}for(var r=0,m=0;m<b.length;m++)r+=b[m].totalCount;for(var s=new Array(r),t=0,m=0;d>m;m++)for(var j=0;j<b.length;j++)m<g[j].length&&(s[t++]=g[j][m]);for(var m=0;e>m;m++)for(var j=0;j<b.length;j++)m<h[j].length&&(s[t++]=h[j][m]);return s};for(var c={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},d={L:1,M:0,Q:3,H:2},e={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},f={PATTERN_POSITION_TABLE:[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],G15:1335,G18:7973,G15_MASK:21522,getBCHTypeInfo:function(a){for(var b=a<<10;f.getBCHDigit(b)-f.getBCHDigit(f.G15)>=0;)b^=f.G15<<f.getBCHDigit(b)-f.getBCHDigit(f.G15);return(a<<10|b)^f.G15_MASK},getBCHTypeNumber:function(a){for(var b=a<<12;f.getBCHDigit(b)-f.getBCHDigit(f.G18)>=0;)b^=f.G18<<f.getBCHDigit(b)-f.getBCHDigit(f.G18);return a<<12|b},getBCHDigit:function(a){for(var b=0;0!=a;)b++,a>>>=1;return b},getPatternPosition:function(a){return f.PATTERN_POSITION_TABLE[a-1]},getMask:function(a,b,c){switch(a){case e.PATTERN000:return 0==(b+c)%2;case e.PATTERN001:return 0==b%2;case e.PATTERN010:return 0==c%3;case e.PATTERN011:return 0==(b+c)%3;case e.PATTERN100:return 0==(Math.floor(b/2)+Math.floor(c/3))%2;case e.PATTERN101:return 0==b*c%2+b*c%3;case e.PATTERN110:return 0==(b*c%2+b*c%3)%2;case e.PATTERN111:return 0==(b*c%3+(b+c)%2)%2;default:throw new Error("bad maskPattern:"+a)}},getErrorCorrectPolynomial:function(a){for(var b=new i([1],0),c=0;a>c;c++)b=b.multiply(new i([1,g.gexp(c)],0));return b},getLengthInBits:function(a,b){if(b>=1&&10>b)switch(a){case c.MODE_NUMBER:return 10;case c.MODE_ALPHA_NUM:return 9;case c.MODE_8BIT_BYTE:return 8;case c.MODE_KANJI:return 8;default:throw new Error("mode:"+a)}else if(27>b)switch(a){case c.MODE_NUMBER:return 12;case c.MODE_ALPHA_NUM:return 11;case c.MODE_8BIT_BYTE:return 16;case c.MODE_KANJI:return 10;default:throw new Error("mode:"+a)}else{if(!(41>b))throw new Error("type:"+b);switch(a){case c.MODE_NUMBER:return 14;case c.MODE_ALPHA_NUM:return 13;case c.MODE_8BIT_BYTE:return 16;case c.MODE_KANJI:return 12;default:throw new Error("mode:"+a)}}},getLostPoint:function(a){for(var b=a.getModuleCount(),c=0,d=0;b>d;d++)for(var e=0;b>e;e++){for(var f=0,g=a.isDark(d,e),h=-1;1>=h;h++)if(!(0>d+h||d+h>=b))for(var i=-1;1>=i;i++)0>e+i||e+i>=b||(0!=h||0!=i)&&g==a.isDark(d+h,e+i)&&f++;f>5&&(c+=3+f-5)}for(var d=0;b-1>d;d++)for(var e=0;b-1>e;e++){var j=0;a.isDark(d,e)&&j++,a.isDark(d+1,e)&&j++,a.isDark(d,e+1)&&j++,a.isDark(d+1,e+1)&&j++,(0==j||4==j)&&(c+=3)}for(var d=0;b>d;d++)for(var e=0;b-6>e;e++)a.isDark(d,e)&&!a.isDark(d,e+1)&&a.isDark(d,e+2)&&a.isDark(d,e+3)&&a.isDark(d,e+4)&&!a.isDark(d,e+5)&&a.isDark(d,e+6)&&(c+=40);for(var e=0;b>e;e++)for(var d=0;b-6>d;d++)a.isDark(d,e)&&!a.isDark(d+1,e)&&a.isDark(d+2,e)&&a.isDark(d+3,e)&&a.isDark(d+4,e)&&!a.isDark(d+5,e)&&a.isDark(d+6,e)&&(c+=40);for(var k=0,e=0;b>e;e++)for(var d=0;b>d;d++)a.isDark(d,e)&&k++;var l=Math.abs(100*k/b/b-50)/5;return c+=10*l}},g={glog:function(a){if(1>a)throw new Error("glog("+a+")");return g.LOG_TABLE[a]},gexp:function(a){for(;0>a;)a+=255;for(;a>=256;)a-=255;return g.EXP_TABLE[a]},EXP_TABLE:new Array(256),LOG_TABLE:new Array(256)},h=0;8>h;h++)g.EXP_TABLE[h]=1<<h;for(var h=8;256>h;h++)g.EXP_TABLE[h]=g.EXP_TABLE[h-4]^g.EXP_TABLE[h-5]^g.EXP_TABLE[h-6]^g.EXP_TABLE[h-8];for(var h=0;255>h;h++)g.LOG_TABLE[g.EXP_TABLE[h]]=h;i.prototype={get:function(a){return this.num[a]},getLength:function(){return this.num.length},multiply:function(a){for(var b=new Array(this.getLength()+a.getLength()-1),c=0;c<this.getLength();c++)for(var d=0;d<a.getLength();d++)b[c+d]^=g.gexp(g.glog(this.get(c))+g.glog(a.get(d)));return new i(b,0)},mod:function(a){if(this.getLength()-a.getLength()<0)return this;for(var b=g.glog(this.get(0))-g.glog(a.get(0)),c=new Array(this.getLength()),d=0;d<this.getLength();d++)c[d]=this.get(d);for(var d=0;d<a.getLength();d++)c[d]^=g.gexp(g.glog(a.get(d))+b);return new i(c,0).mod(a)}},j.RS_BLOCK_TABLE=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],j.getRSBlocks=function(a,b){var c=j.getRsBlockTable(a,b);if(void 0==c)throw new Error("bad rs block @ typeNumber:"+a+"/errorCorrectLevel:"+b);for(var d=c.length/3,e=[],f=0;d>f;f++)for(var g=c[3*f+0],h=c[3*f+1],i=c[3*f+2],k=0;g>k;k++)e.push(new j(h,i));return e},j.getRsBlockTable=function(a,b){switch(b){case d.L:return j.RS_BLOCK_TABLE[4*(a-1)+0];case d.M:return j.RS_BLOCK_TABLE[4*(a-1)+1];case d.Q:return j.RS_BLOCK_TABLE[4*(a-1)+2];case d.H:return j.RS_BLOCK_TABLE[4*(a-1)+3];default:return void 0}},k.prototype={get:function(a){var b=Math.floor(a/8);return 1==(1&this.buffer[b]>>>7-a%8)},put:function(a,b){for(var c=0;b>c;c++)this.putBit(1==(1&a>>>b-c-1))},getLengthInBits:function(){return this.length},putBit:function(a){var b=Math.floor(this.length/8);this.buffer.length<=b&&this.buffer.push(0),a&&(this.buffer[b]|=128>>>this.length%8),this.length++}};var l=[[17,14,11,7],[32,26,20,14],[53,42,32,24],[78,62,46,34],[106,84,60,44],[134,106,74,58],[154,122,86,64],[192,152,108,84],[230,180,130,98],[271,213,151,119],[321,251,177,137],[367,287,203,155],[425,331,241,177],[458,362,258,194],[520,412,292,220],[586,450,322,250],[644,504,364,280],[718,560,394,310],[792,624,442,338],[858,666,482,382],[929,711,509,403],[1003,779,565,439],[1091,857,611,461],[1171,911,661,511],[1273,997,715,535],[1367,1059,751,593],[1465,1125,805,625],[1528,1190,868,658],[1628,1264,908,698],[1732,1370,982,742],[1840,1452,1030,790],[1952,1538,1112,842],[2068,1628,1168,898],[2188,1722,1228,958],[2303,1809,1283,983],[2431,1911,1351,1051],[2563,1989,1423,1093],[2699,2099,1499,1139],[2809,2213,1579,1219],[2953,2331,1663,1273]],o=function(){var a=function(a,b){this._el=a,this._htOption=b};return a.prototype.draw=function(a){function g(a,b){var c=document.createElementNS("http://www.w3.org/2000/svg",a);for(var d in b)b.hasOwnProperty(d)&&c.setAttribute(d,b[d]);return c}var b=this._htOption,c=this._el,d=a.getModuleCount();Math.floor(b.width/d),Math.floor(b.height/d),this.clear();var h=g("svg",{viewBox:"0 0 "+String(d)+" "+String(d),width:"100%",height:"100%",fill:b.colorLight});h.setAttributeNS("http://www.w3.org/2000/xmlns/","xmlns:xlink","http://www.w3.org/1999/xlink"),c.appendChild(h),h.appendChild(g("rect",{fill:b.colorDark,width:"1",height:"1",id:"template"}));for(var i=0;d>i;i++)for(var j=0;d>j;j++)if(a.isDark(i,j)){var k=g("use",{x:String(i),y:String(j)});k.setAttributeNS("http://www.w3.org/1999/xlink","href","#template"),h.appendChild(k)}},a.prototype.clear=function(){for(;this._el.hasChildNodes();)this._el.removeChild(this._el.lastChild)},a}(),p="svg"===document.documentElement.tagName.toLowerCase(),q=p?o:m()?function(){function a(){this._elImage.src=this._elCanvas.toDataURL("image/png"),this._elImage.style.display="block",this._elCanvas.style.display="none"}function d(a,b){var c=this;if(c._fFail=b,c._fSuccess=a,null===c._bSupportDataURI){var d=document.createElement("img"),e=function(){c._bSupportDataURI=!1,c._fFail&&_fFail.call(c)},f=function(){c._bSupportDataURI=!0,c._fSuccess&&c._fSuccess.call(c)};return d.onabort=e,d.onerror=e,d.onload=f,d.src="data:image/gif;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAAFCAYAAACNbyblAAAAHElEQVQI12P4//8/w38GIAXDIBKE0DHxgljNBAAO9TXL0Y4OHwAAAABJRU5ErkJggg==",void 0}c._bSupportDataURI===!0&&c._fSuccess?c._fSuccess.call(c):c._bSupportDataURI===!1&&c._fFail&&c._fFail.call(c)}if(this._android&&this._android<=2.1){var b=1/window.devicePixelRatio,c=CanvasRenderingContext2D.prototype.drawImage;CanvasRenderingContext2D.prototype.drawImage=function(a,d,e,f,g,h,i,j){if("nodeName"in a&&/img/i.test(a.nodeName))for(var l=arguments.length-1;l>=1;l--)arguments[l]=arguments[l]*b;else"undefined"==typeof j&&(arguments[1]*=b,arguments[2]*=b,arguments[3]*=b,arguments[4]*=b);c.apply(this,arguments)}}var e=function(a,b){this._bIsPainted=!1,this._android=n(),this._htOption=b,this._elCanvas=document.createElement("canvas"),this._elCanvas.width=b.width,this._elCanvas.height=b.height,a.appendChild(this._elCanvas),this._el=a,this._oContext=this._elCanvas.getContext("2d"),this._bIsPainted=!1,this._elImage=document.createElement("img"),this._elImage.style.display="none",this._el.appendChild(this._elImage),this._bSupportDataURI=null};return e.prototype.draw=function(a){var b=this._elImage,c=this._oContext,d=this._htOption,e=a.getModuleCount(),f=d.width/e,g=d.height/e,h=Math.round(f),i=Math.round(g);b.style.display="none",this.clear();for(var j=0;e>j;j++)for(var k=0;e>k;k++){var l=a.isDark(j,k),m=k*f,n=j*g;c.strokeStyle=l?d.colorDark:d.colorLight,c.lineWidth=1,c.fillStyle=l?d.colorDark:d.colorLight,c.fillRect(m,n,f,g),c.strokeRect(Math.floor(m)+.5,Math.floor(n)+.5,h,i),c.strokeRect(Math.ceil(m)-.5,Math.ceil(n)-.5,h,i)}this._bIsPainted=!0},e.prototype.makeImage=function(){this._bIsPainted&&d.call(this,a)},e.prototype.isPainted=function(){return this._bIsPainted},e.prototype.clear=function(){this._oContext.clearRect(0,0,this._elCanvas.width,this._elCanvas.height),this._bIsPainted=!1},e.prototype.round=function(a){return a?Math.floor(1e3*a)/1e3:a},e}():function(){var a=function(a,b){this._el=a,this._htOption=b};return a.prototype.draw=function(a){for(var b=this._htOption,c=this._el,d=a.getModuleCount(),e=Math.floor(b.width/d),f=Math.floor(b.height/d),g=['<table style="border:0;border-collapse:collapse;">'],h=0;d>h;h++){g.push("<tr>");for(var i=0;d>i;i++)g.push('<td style="border:0;border-collapse:collapse;padding:0;margin:0;width:'+e+"px;height:"+f+"px;background-color:"+(a.isDark(h,i)?b.colorDark:b.colorLight)+';"></td>');g.push("</tr>")}g.push("</table>"),c.innerHTML=g.join("");var j=c.childNodes[0],k=(b.width-j.offsetWidth)/2,l=(b.height-j.offsetHeight)/2;k>0&&l>0&&(j.style.margin=l+"px "+k+"px")},a.prototype.clear=function(){this._el.innerHTML=""},a}();QRCode=function(a,b){if(this._htOption={width:256,height:256,typeNumber:4,colorDark:"#000000",colorLight:"#ffffff",correctLevel:d.H},"string"==typeof b&&(b={text:b}),b)for(var c in b)this._htOption[c]=b[c];"string"==typeof a&&(a=document.getElementById(a)),this._android=n(),this._el=a,this._oQRCode=null,this._oDrawing=new q(this._el,this._htOption),this._htOption.text&&this.makeCode(this._htOption.text)},QRCode.prototype.makeCode=function(a){this._oQRCode=new b(r(a,this._htOption.correctLevel),this._htOption.correctLevel),this._oQRCode.addData(a),this._oQRCode.make(),this._el.title=a,this._oDrawing.draw(this._oQRCode),this.makeImage()},QRCode.prototype.makeImage=function(){"function"==typeof this._oDrawing.makeImage&&(!this._android||this._android>=3)&&this._oDrawing.makeImage()},QRCode.prototype.clear=function(){this._oDrawing.clear()},QRCode.CorrectLevel=d}();
;
/* extras54.js — كود QR للتطبيق: يتولّد داخل الجهاز بدون إنترنت ولا خدمة خارجية */
(function () {
  var URL_APP = 'https://church-7be0d569.github.io/install.html';
  function css() {
    if (document.getElementById('qr-st')) return;
    var s = document.createElement('style');
    s.id = 'qr-st';
    s.textContent = '.qr-ov{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px}'
      + '.qr-b{background:#fffaf3;border-radius:18px;max-width:340px;width:100%;padding:16px;text-align:center}'
      + '.qr-t{font-weight:700;font-size:17px;margin:4px 0 10px}'
      + '.qr-c{display:flex;align-items:center;justify-content:center;background:#fff;padding:10px;border-radius:12px;min-height:280px}'
      + '.qr-c img,.qr-c canvas{width:260px!important;height:260px!important;display:block}'
      + '.qr-s{font-size:12px;opacity:.75;margin:10px 0 0;line-height:1.6}'
      + '.qr-x{margin-top:12px;width:100%;padding:11px;border-radius:12px;border:1px solid #c9b8a8;background:#fff;font:inherit}';
    document.head.appendChild(s);
  }
  function show() {
    css();
    if (document.getElementById('qr-ov')) return;
    var d = document.createElement('div');
    d.className = 'qr-ov';
    d.id = 'qr-ov';
    d.innerHTML = '<div class="qr-b"><div class="qr-t">امسح الكود لتنزيل التطبيق</div>'
      + '<div class="qr-c" id="qr-box"></div>'
      + '<p class="qr-s">افتح الكاميرا على الموبايل التاني وامسح الكود، هيوديك لصفحة تنزيل التطبيق.</p>'
      + '<button class="qr-x" id="qr-x">إغلاق</button></div>';
    document.body.appendChild(d);
    var box = document.getElementById('qr-box');
    try {
      if (!window.QRCode) throw new Error('no lib');
      new QRCode(box, { text: URL_APP, width: 260, height: 260, correctLevel: QRCode.CorrectLevel.M });
    } catch (e) { box.innerHTML = '<p class="qr-s">تعذر توليد الكود على الجهاز ده.</p>'; }
    document.getElementById('qr-x').onclick = function () { d.remove(); };
    d.addEventListener('click', function (e) { if (e.target === d) d.remove(); });
  }
  window.qrApp = show;
  function hook() {
    var st = window.settings;
    if (typeof st !== 'function' || st.__qr) return;
    window.settings = function () {
      st.apply(this, arguments);
      try {
        var b = document.getElementById('body');
        if (!b || b.querySelector('.qr-entry')) return;
        var d = document.createElement('div');
        d.className = 'sub qr-entry';
        d.style.cssText = 'margin:12px 0;padding:12px;border:1px solid #c9b8a8;border-radius:12px;display:flex;align-items:center;justify-content:space-between;cursor:pointer';
        d.innerHTML = '<span>شارك التطبيق</span><span style="opacity:.7">QR</span>';
        d.onclick = show;
        b.appendChild(d);
      } catch (e) {}
    };
    st.__qr = 1;
  }
  var t = 0;
  var iv = setInterval(function () {
    hook();
    if (window.settings && window.settings.__qr) { clearInterval(iv); return; }
    if (++t > 40) clearInterval(iv);
  }, 500);
})();
