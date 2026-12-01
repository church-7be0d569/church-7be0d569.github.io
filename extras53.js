/* extras53.js - شاشة اختصارات خاصة بأبونا فقط.
   بتتفعّل بكود مرة واحدة على الجهاز: ?abona=CODE
   ولإلغائها: ?abona=off . مفيش أي تأثير على أي جهاز تاني. */
(function () {
  var CODE = 'kbnkaj1b';
  var KEY = 'abona_v1';
  var HIDE = 'abona_hide';

  function nz(s) { return (s || '').replace(/[\u064B-\u0652\u0670\u0640]/g, '').replace(/\s+/g, ' ').trim(); }
  function on() { try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; } }

  try {
    var p = new URLSearchParams(location.search);
    var v = p.get('abona');
    if (v === CODE) { localStorage.setItem(KEY, '1'); try { sessionStorage.removeItem(HIDE); } catch (e) {} }
    else if (v === 'off') { localStorage.removeItem(KEY); }
  } catch (e) {}
  if (!on()) return;

  var ITEMS = [
    { t: 'كنيسة مارجرجس', g: '⛪', c: '#7a2e2e', go: function () { if (window.go) go('home'); } },
    { t: 'الكتاب المقدس', g: '📖', c: '#2f5d3a', go: function () { if (window.go) go('bible'); } },
    { t: 'الترانيم', g: '🎵', c: '#6a4a8a', go: function () { if (window.go) go('hym'); } },
    { t: 'المناسبات', g: '📅', c: '#b06a2c', go: function () { return tap('المناسبات'); } },
    { t: 'المسابقات', g: '🏆', c: '#2c5b7a', go: function () { return tap('المسابقات'); } },
    { t: 'القديس اليوم', g: '✨', c: '#8a6a2c', go: function () { return tap('القديس'); } },
    { t: 'تواصل', g: '💬', c: '#2f6f6a', go: function () { return tap('تواصل'); } },
    { t: 'إحصائيات الكنيسة', g: '📊', c: '#4a4a52', go: function () {
        var k = prompt('مفتاح الإحصائيات');
        if (k) location.href = 'https://church-push.parish-7be0d569.workers.dev/stats?t=' + encodeURIComponent(k);
      } }
  ];

  function tap(label) {
    var els = [].slice.call(document.querySelectorAll('[onclick]'));
    for (var i = 0; i < els.length; i++) {
      if (nz(els[i].textContent).indexOf(label) === 0) { els[i].click(); return true; }
    }
    return false;
  }

  function css() {
    if (document.getElementById('ab53css')) return;
    var st = document.createElement('style');
    st.id = 'ab53css';
    st.textContent =
      '#ab53{position:fixed;inset:0;z-index:9990;background:#2b1a12;display:flex;flex-direction:column;' +
      'padding:18px 16px 22px;box-sizing:border-box;direction:rtl;font-family:inherit;overflow:auto}' +
      '#ab53 .hd{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;min-height:26px}' +
      '#ab53 .hd b{color:#e8d9c2;font-size:15px;font-weight:600;opacity:.85}' +
      '#ab53 .x{background:none;border:0;color:#e8d9c2;font-size:22px;line-height:1;opacity:.45;padding:2px 8px;cursor:pointer}' +
      '#ab53 .gr{display:grid;grid-template-columns:1fr 1fr;gap:14px;flex:1}' +
      '#ab53 .it{background:none;border:0;padding:0;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;font-family:inherit}' +
      '#ab53 .sq{width:100%;aspect-ratio:1/1;max-height:118px;border-radius:20px;display:flex;align-items:center;justify-content:center;' +
      'font-size:38px;box-shadow:0 6px 18px rgba(0,0,0,.35)}' +
      '#ab53 .lb{color:#fff;font-size:14px;font-weight:700;margin-top:8px;text-align:center;line-height:1.3}' +
      'html[data-th=dark] #ab53{background:#241512}';
    document.head.appendChild(st);
  }

  var box = null;
  function build() {
    css();
    box = document.createElement('div');
    box.id = 'ab53';
    var h = document.createElement('div'); h.className = 'hd';
    var b = document.createElement('b'); b.textContent = 'اختصارات أبونا'; h.appendChild(b);
    var x = document.createElement('button'); x.className = 'x'; x.type = 'button'; x.textContent = '×';
    x.onclick = function () { try { sessionStorage.setItem(HIDE, '1'); } catch (e) {} hide(); };
    h.appendChild(x);
    box.appendChild(h);
    var gr = document.createElement('div'); gr.className = 'gr';
    ITEMS.forEach(function (it) {
      var btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'it';
      var sq = document.createElement('div'); sq.className = 'sq';
      sq.style.background = it.c; sq.textContent = it.g;
      var lb = document.createElement('div'); lb.className = 'lb'; lb.textContent = it.t;
      btn.appendChild(sq); btn.appendChild(lb);
      btn.onclick = function () { hide(); try { it.go(); } catch (e) {} };
      gr.appendChild(btn);
    });
    box.appendChild(gr);
    document.body.appendChild(box);
  }

  function show() {
    try { if (sessionStorage.getItem(HIDE) === '1') return; } catch (e) {}
    if (!box) build();
    box.style.display = 'flex';
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
  }
  function hide() {
    if (box) box.style.display = 'none';
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
  }

  try {
    var og = window.go;
    if (typeof og === 'function') {
      window.go = function (k) { og.apply(this, arguments); if (k === 'home') show(); };
    }
  } catch (e) {}

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', show); else show();
  setTimeout(show, 900);
})();
