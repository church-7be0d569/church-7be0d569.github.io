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
    + '.nt-x{border:1px solid #dccdb4;background:#eee5d6;border-radius:10px;padding:8px 12px;font-family:inherit;font-size:15px;color:#6b1f2a;font-weight:700}'
    + '.nt-i{border:1px solid #e2d5c2;background:#fff;border-radius:14px;padding:12px;margin-bottom:10px}'
    + '.nt-i.un{border-color:#c9a24b;background:#fffdf6}'
    + '.nt-t{font-weight:700;font-size:15px;margin-bottom:4px}'
    + '.nt-b{font-size:14px;line-height:1.7;white-space:pre-wrap}'
    + '.nt-d{font-size:11.5px;opacity:.6;margin-top:6px}'
    + '.nt-img{width:100%;max-height:45vh;object-fit:contain;border-radius:12px;margin-top:8px;display:block;cursor:zoom-in;background:#f4ece0}'
    + '.nt-sh{border:1px solid #dccdb4;background:#eee5d6;border-radius:10px;padding:7px 14px;font-family:inherit;font-size:14px;margin-top:8px;color:#6b1f2a;font-weight:700}.nt-all{border:1px solid #dccdb4;background:#eee5d6;border-radius:10px;padding:7px 14px;font-family:inherit;font-size:14px;margin-top:8px;color:#6b1f2a;font-weight:700}'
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
