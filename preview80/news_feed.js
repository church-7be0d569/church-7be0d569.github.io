/* news_feed.js v2 — بيجيب الأخبار اللي بتتنشر من لوحة النشر ويعرضها في شاشة أخبار الكنيسة،
   وبيحط نقطة حمرا على زرار «أخبار الكنيسة» في الشريط السفلي لما يبقى في خبر جديد.
   من غير نت: مفيش نقطة جديدة ومفيش ضياع للحالة القديمة. */
(function () {
  var API = 'https://church-push.parish-7be0d569.workers.dev/news.json';
  var MAX = 20, TTL = 5 * 60 * 1000;
  var K_LATEST = 'nf_latest', K_SEEN = 'nf_seen';
  var lastOk = 0, busy = false;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function img(p) {
    p = String(p || '');
    if (!p) return '';
    if (/^https?:\/\//i.test(p)) return p;
    if (p.charAt(0) === '/') return 'https://church-push.parish-7be0d569.workers.dev' + p;
    return p;
  }

  /* ---- حالة النقطة الحمرا: آخر خبر معروف + آخر مرة الشخص فتح الشاشة ---- */
  function num(k) { try { var v = parseInt(localStorage.getItem(k) || '', 10); return isFinite(v) ? v : 0; } catch (e) { return 0; } }
  function setNum(k, v) { try { localStorage.setItem(k, String(v)); } catch (e) {} }

  function onNews() {
    var h = document.querySelector('#body h2');
    if (!h) return false;
    var t = (h.textContent || '').replace(/[\u064B-\u0652\u0670\u0640]/g, '').replace(/\s+/g, ' ').trim();
    return t === 'أخبار الكنيسة';
  }

  function paint() {
    var latest = num(K_LATEST);
    var here = onNews();
    if (here && latest) setNum(K_SEEN, latest);
    var b = document.getElementById('nb61');
    if (!b) return;
    var d = b.querySelector('.ndot');
    var want = !here && latest > 0 && latest > num(K_SEEN);
    if (want && !d) { d = document.createElement('i'); d.className = 'ndot'; b.appendChild(d); }
    else if (!want && d) { d.parentNode.removeChild(d); }
  }

  function apply(list) {
    if (typeof NEWS === 'undefined' || !NEWS || !NEWS.unshift) return false;
    var items = [], i, x, t;
    for (i = 0; i < list.length && items.length < MAX; i++) {
      x = list[i] || {};
      t = String(x.t || '').trim();
      if (!t) continue;
      var ims = [];
      if (x.imgs && x.imgs.length) { for (var k = 0; k < x.imgs.length && ims.length < 10; k++) { var u = img(x.imgs[k]); if (u) ims.push(u); } }
      var cover = img(x.img) || ims[0] || '';
      if (!ims.length && cover) ims = [cover];
      items.push({ t: esc(t), d: esc(x.d || ''), b: esc(x.b || ''), img: cover, imgs: ims, nid: Number(x.id) || 0, pub: 1 });
    }
    for (i = NEWS.length - 1; i >= 0; i--) if (NEWS[i] && NEWS[i].pub) NEWS.splice(i, 1);
    if (!items.length) return false;
    for (i = items.length - 1; i >= 0; i--) NEWS.unshift(items[i]);
    return true;
  }

  function draw() {
    if (onNews() && typeof window.nws === 'function') window.nws();
  }

  function load(force) {
    if (busy) return;
    if (!force && lastOk && (Date.now() - lastOk) < TTL) return;
    busy = true;
    var done = false;
    var fin = function () { if (done) return true; done = true; busy = false; clearTimeout(to); return false; };
    var to = setTimeout(function () { fin(); }, 8000);
    try {
      fetch(API, { cache: 'no-store' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) {
          if (fin()) return;
          lastOk = Date.now();
          var list = (j && j.news) || [];
          var top = 0, i, x;
          for (i = 0; i < list.length; i++) { x = list[i] || {}; if (String(x.t || '').trim() && Number(x.id) > top) top = Number(x.id); }
          if (top > 0) {
            var had = num(K_LATEST);
            if (top > had) setNum(K_LATEST, top);
          }
          if (apply(list)) draw();
          paint();
        })
        .catch(function () { fin(); paint(); });
    } catch (e) { fin(); }
  }

  var _nws = window.nws;
  if (typeof _nws === 'function') {
    window.nws = function () {
      var r = _nws.apply(this, arguments);
      load(false);
      paint();
      return r;
    };
  }

  setTimeout(function () { load(false); paint(); }, 600);
  setInterval(paint, 1200);
})();
