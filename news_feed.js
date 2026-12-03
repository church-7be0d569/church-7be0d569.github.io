/* news_feed.js v1 — بيجيب الأخبار اللي بتتنشر من لوحة النشر ويعرضها في شاشة أخبار الكنيسة.
   لو مفيش نت أو القايمة فاضية، الشاشة بتفضل زي ما هي بأخبار التطبيق. */
(function () {
  var API = 'https://church-push.parish-7be0d569.workers.dev/news.json';
  var MAX = 20, TTL = 5 * 60 * 1000;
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

  function apply(list) {
    if (typeof NEWS === 'undefined' || !NEWS || !NEWS.unshift) return false;
    var items = [], i, x, t;
    for (i = 0; i < list.length && items.length < MAX; i++) {
      x = list[i] || {};
      t = String(x.t || '').trim();
      if (!t) continue;
      items.push({ t: esc(t), d: esc(x.d || ''), b: esc(x.b || ''), img: img(x.img), pub: 1 });
    }
    for (i = NEWS.length - 1; i >= 0; i--) if (NEWS[i] && NEWS[i].pub) NEWS.splice(i, 1);
    if (!items.length) return false;
    for (i = items.length - 1; i >= 0; i--) NEWS.unshift(items[i]);
    return true;
  }

  function onNews() {
    var h = document.querySelector('#body h2');
    if (!h) return false;
    var t = (h.textContent || '').replace(/[\u064B-\u0652\u0670\u0640]/g, '').replace(/\s+/g, ' ').trim();
    return t === 'أخبار الكنيسة';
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
          if (apply((j && j.news) || [])) draw();
        })
        .catch(function () { fin(); });
    } catch (e) { fin(); }
  }

  var _nws = window.nws;
  if (typeof _nws === 'function') {
    window.nws = function () {
      var r = _nws.apply(this, arguments);
      load(false);
      return r;
    };
  }

  setTimeout(function () { load(false); }, 600);
})();
