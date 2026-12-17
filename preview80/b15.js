/* v3: kids stories + verse search + feast cards as visible cards at the top of the home list */
(function(){
  var DEFS=[
    ["k52tile","قصص الأطفال","قصص من الكتاب المقدس بأسلوب بسيط، مع تسجيل صوتي لكل قصة","kids"],
    ["vs50tile","بحث في الآيات","دوّر على أي آية في الكتاب المقدس من غير إنترنت","vs50"],
    ["fc51tile","بطاقات الأعياد","بطاقة معايدة جاهزة للمشاركة، بالتاريخ الغربي والشرقي","feastCards"]
  ];
  function mk(id,title,sub,fn){
    var b=document.createElement("button");
    b.id=id;b.className="tile m43";b.type="button";
    b.innerHTML="<b>"+title+"</b><span>"+sub+"</span>";
    b.onclick=function(){try{if(typeof window[fn]==="function")window[fn]()}catch(e){}};
    return b;
  }
  function add(){
    try{
      var body=document.getElementById("body");
      if(!body)return;
      var anchor=body.querySelector(".tile.vod");
      if(!anchor)return;
      var pos=anchor;
      for(var i=DEFS.length-1;i>=0;i--){
        var d=DEFS[i],el=document.getElementById(d[0]);
        if(!el)el=mk(d[0],d[1],d[2],d[3]);
        if(!/\bm43\b/.test(el.className||""))el.className=((el.className||"")+" m43").trim();
        try{el.style.setProperty("display","flex","important")}catch(e){el.style.display="flex"}
        if(pos&&pos.parentNode&&el!==pos&&el.nextSibling!==pos)pos.parentNode.insertBefore(el,pos);
        pos=el;
      }
    }catch(e){}
  }
  window.k52add=add;
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",add);else add();
  setInterval(add,1200);
})();

;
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
        location.href = 'https://church-push.parish-7be0d569.workers.dev/panel';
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
