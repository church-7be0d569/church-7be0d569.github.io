/* signup.js v7 - تسجيل إجباري لتطبيق كنيسة مارجرجس
   أربعة حقول فقط: رقم الموبايل، الاسم، تاريخ الميلاد، النوع.
   رقم الموبايل هو مفتاح الحساب. الشاشة تفتح تلقائياً ولا تُغلق
   إلا بعد نجاح التسجيل، وتُحفظ علامة على الجهاز حتى لا تُسأل مرة أخرى. */
(function () {
  var S = {};
  S.ENDPOINT = "https://church-push.parish-7be0d569.workers.dev/acct/create";
  S.KEY = "sg_acct_v1";
  S.LOGIN = "https://church-push.parish-7be0d569.workers.dev/acct/login";
  window.__devinfo = function () {
    var ua = navigator.userAgent || '';
    var o = { os: /iPhone|iPad/.test(ua) ? 'iOS' : (/Android/.test(ua) ? 'Android' : (/Windows/.test(ua) ? 'Windows' : (/Mac OS/.test(ua) ? 'macOS' : (/Linux/.test(ua) ? 'Linux' : '')))), br: window.NativePh ? 'new' : (window.Native ? 'old' : 'web') };
    try { var m = ua.match(/Android[^;)]*;\s*([^;)]+?)(?:\s+Build)?[;)]/); if (m && m[1] && !/^(wv|ar_|ar-)/i.test(m[1])) o.model = m[1].trim(); } catch (e) {}
    try { var did = localStorage.getItem('dev_id_v1') || ''; if (/^[0-9a-f-]{20,64}$/i.test(did)) o.id = did; } catch (e) {}
    return o;
  };

  var CSS = ''
    + '.sg-ov{position:fixed;inset:0;background:rgba(30,20,16,.82);display:flex;align-items:center;justify-content:center;z-index:99999;font-family:inherit;padding:12px;box-sizing:border-box}'
    + '.sg-box{background:#fdf8f0;color:#3b2a26;width:100%;max-width:460px;border-radius:22px;padding:20px 18px 22px;box-shadow:0 10px 40px rgba(0,0,0,.35);direction:rtl;max-height:94vh;overflow:auto}'
    + '.sg-h{font-size:19px;font-weight:700;text-align:center;margin:2px 0 4px}'
    + '.sg-sub{font-size:12.5px;opacity:.7;text-align:center;margin-bottom:14px;line-height:1.6}'
    + '.sg-l{font-size:13px;font-weight:600;margin:12px 0 5px;display:block}'
    + '.sg-i{width:100%;box-sizing:border-box;border:1px solid #d9c9b4;background:#fff;border-radius:12px;padding:13px 12px;font-size:16px;font-family:inherit;color:#3b2a26}'
    + '.sg-i:focus{outline:none;border-color:#c9a24b;box-shadow:0 0 0 3px rgba(201,162,75,.18)}'
    + '.sg-row{display:flex;gap:10px}'
    + '.sg-opt{flex:1;border:1px solid #d9c9b4;background:#fff;border-radius:12px;padding:13px 8px;text-align:center;font-size:15px;cursor:pointer;user-select:none}'
    + '.sg-opt.on{background:#c9a24b;border-color:#c9a24b;color:#2b1608;font-weight:700}'
    + '.sg-btn{width:100%;margin-top:18px;background:#c9a24b;color:#2b1608;border:0;border-radius:14px;padding:15px;font-size:16.5px;font-weight:700;font-family:inherit}'
    + '.sg-btn:disabled{opacity:.55}'
    + '.sg-e{color:#b23b2e;font-size:13px;margin-top:8px;min-height:18px;line-height:1.6}'
    + '.sg-ok{background:#eef7ee;border:1px solid #bcd9bc;border-radius:12px;padding:14px;font-size:14px;line-height:1.7;margin-top:14px;text-align:center}';

  function el(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  // موبايل مصري: 11 رقم يبدأ 010/011/012/015. يقبل +20 والمسافات.
  function normPhone(v) {
    var d = String(v || '').replace(/[^\d]/g, '');
    if (d.indexOf('0020') === 0) d = d.slice(4);
    else if (d.indexOf('20') === 0 && d.length === 12) d = d.slice(2);
    if (d.length === 10 && d.charAt(0) === '1') d = '0' + d;
    return d;
  }
  function phoneOK(d) { return /^01[0125]\d{8}$/.test(d); }

  function ageFrom(iso) {
    var b = new Date(iso + 'T00:00:00');
    if (isNaN(b.getTime())) return -1;
    var t = new Date();
    var a = t.getFullYear() - b.getFullYear();
    var m = t.getMonth() - b.getMonth();
    if (m < 0 || (m === 0 && t.getDate() < b.getDate())) a--;
    return a;
  }

  /* حساب في مكانين: localStorage + كوكي. الكوكي بتفضل في WebView حتى لو التخزين المحلي اتلخبط،
     ومستقلة عن الـService Worker. بنقرا من أي واحد فيهم. (١٩ ديسمبر ٢٠٢٦) */
  function setCk(v) {
    try {
      var d = new Date(); d.setTime(d.getTime() + 63072000000);
      document.cookie = 'sg_acct_v1=' + encodeURIComponent(v) + '; expires=' + d.toUTCString() + '; path=/; SameSite=Lax';
    } catch (e) {}
  }
  function getCk() {
    try { var m = document.cookie.match(/(?:^|;\s*)sg_acct_v1=([^;]+)/); return m ? decodeURIComponent(m[1]) : ''; } catch (e) { return ''; }
  }
  function saved() {
    try { var v = localStorage.getItem(S.KEY) || ''; if (v) return v; } catch (e) {}
    var c = getCk(); return /^01[0125]\d{8}$/.test(c) ? c : '';
  }
  /* ١٩ ديسمبر: أثر تالت مش في localStorage — IndexedDB. لو الـlocalStorage اتمسح،
     الرقم لسه موجود هنا. القراءة غير متزامنة، فبنستخدمها في init قبل أي قرار. */
  function idbSet(v) {
    try {
      if (!window.indexedDB || !/^01[0125]\d{8}$/.test(String(v || ''))) return;
      var rq = indexedDB.open('sgidb', 1);
      rq.onupgradeneeded = function () { try { rq.result.createObjectStore('k'); } catch (e) {} };
      rq.onsuccess = function () { try { rq.result.transaction('k', 'readwrite').objectStore('k').put(String(v), 'ph'); } catch (e) {} };
    } catch (e) {}
  }
  function idbGet(cb) {
    try {
      if (!window.indexedDB) return cb('');
      var rq = indexedDB.open('sgidb', 1);
      rq.onupgradeneeded = function () { try { rq.result.createObjectStore('k'); } catch (e) {} };
      rq.onerror = function () { cb(''); };
      rq.onsuccess = function () {
        try {
          var g = rq.result.transaction('k', 'readonly').objectStore('k').get('ph');
          g.onsuccess = function () { cb(String(g.result || '')); };
          g.onerror = function () { cb(''); };
        } catch (e) { cb(''); }
      };
    } catch (e) { cb(''); }
  }
  function anyTrace() {
    try {
      if (localStorage.getItem('sg_acct_v1') || localStorage.getItem('sg_prof_v1') || localStorage.getItem('sg_ph_v1')) return true;
    } catch (e) {}
    return /^01[0125]\d{8}$/.test(getCk());
  }
  function save(phone) {
    var v = phone || '1';
    try { localStorage.setItem(S.KEY, v); } catch (e) {}
    if (/^01[0125]\d{8}$/.test(v)) { setCk(v); idbSet(v); }
  }

  function css() {
    if (document.getElementById('sg-css')) return;
    var st = document.createElement('style'); st.id = 'sg-css'; st.textContent = CSS;
    document.head.appendChild(st);
  }

  S.open = function (opts) {
    opts = opts || {};
    if (document.getElementById('sg-ov')) return;
    css();
    var today = new Date();
    var maxD = today.getFullYear() + '-' + pad(today.getMonth() + 1) + '-' + pad(today.getDate());
    var gender = '';

    var ov = el('<div class="sg-ov" id="sg-ov"><div class="sg-box">'
      + '<div class="sg-h">الدخول برقم الموبايل</div>'
      + '<div class="sg-sub">اكتب رقم الموبايل واضغط «دخول».<br>لو الرقم جديد هنطلب الاسم وتاريخ الميلاد والنوع مرة واحدة بس.</div>'
      + '<label class="sg-l" for="sg-phone">رقم الموبايل</label>'
      + '<input class="sg-i" id="sg-phone" type="tel" inputmode="numeric" autocomplete="tel" placeholder="01xxxxxxxxx" maxlength="14">'
      + '<label class="sg-l" for="sg-name">الاسم</label>'
      + '<input class="sg-i" id="sg-name" type="text" autocomplete="name" placeholder="الاسم الأول واسم الأب">'
      + '<label class="sg-l" for="sg-birth">تاريخ الميلاد</label>'
      + '<input class="sg-i" id="sg-birth" type="date" min="1900-01-01" max="' + maxD + '">'
      + '<label class="sg-l">النوع</label>'
      + '<div class="sg-row"><div class="sg-opt" id="sg-m">ذكر</div><div class="sg-opt" id="sg-f">أنثى</div></div>'
      + '<div class="sg-e" id="sg-err"></div>'
      + '<button class="sg-btn" id="sg-send">دخول</button>'
      + '<div id="sg-res"></div>'
      + '</div></div>');

    document.body.appendChild(ov);
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    var $ = function (id) { return ov.querySelector('#' + id); };
    var err = $('sg-err'), res = $('sg-res'), btn = $('sg-send');

    function setG(g) {
      gender = g;
      $('sg-m').className = 'sg-opt' + (g === 'male' ? ' on' : '');
      $('sg-f').className = 'sg-opt' + (g === 'female' ? ' on' : '');
    }
    $('sg-m').onclick = function () { setG('male'); };
    $('sg-f').onclick = function () { setG('female'); };

    function fail(msg) { err.textContent = msg; return null; }

    function collect() {
      err.textContent = '';
      var phone = normPhone($('sg-phone').value);
      var name = $('sg-name').value.replace(/\s+/g, ' ').trim();
      var birth = $('sg-birth').value;
      if (!phoneOK(phone)) return fail('اكتب رقم موبايل مصري صحيح (11 رقم، يبدأ بـ 010 أو 011 أو 012 أو 015).');
      var words = name.split(' ').filter(function (w) { return w.length > 0; });
      if (words.length < 2 || name.length < 5) return fail('اكتب الاسم الأول واسم الأب — كلمتين على الأقل.');
      if (!birth) return fail('اختر تاريخ الميلاد.');
      var a = ageFrom(birth);
      if (a < 5 || a > 110) return fail('تاريخ الميلاد غير صحيح.');
      if (!gender) return fail('اختر النوع.');
      return { phone: phone, name: name, birth: birth, gender: gender };
    }

    function finish(p) {
      save(p.phone);
      try { localStorage.setItem('sg_prof_v1', JSON.stringify({ phone: p.phone, name: p.name, birth: p.birth, gender: p.gender })); } catch (e) {}
      try { var _b = document.getElementById('bdSheetWrap'); if (_b) _b.classList.remove('on'); } catch (e) {}
      try {
        var BK = 'church_birthday_v2', cur = null;
        try { cur = JSON.parse(localStorage.getItem(BK) || 'null'); } catch (e) { cur = null; }
        if (!cur || typeof cur !== 'object') cur = {};
        cur.name = p.name;
        cur.birth = p.birth;
        cur.voice = (p.gender === 'female') ? 'f' : 'm';
        if (typeof cur.lastCelebrated !== 'string') cur.lastCelebrated = '';
        localStorage.setItem(BK, JSON.stringify(cur));
      } catch (e) {}
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      res.innerHTML = '';
      res.appendChild(el('<div class="sg-ok">تم إنشاء الحساب. أهلاً بيك في تطبيق الكنيسة.</div>'));
      setTimeout(function () {
        ov.style.transition = 'opacity .35s';
        ov.style.opacity = '0';
        setTimeout(function () { if (ov.parentNode) ov.remove(); }, 400);
      }, 900);
      /* ٢١ ديسمبر ٢٠٢٦ (بيتر: «التسجيل لأجهزة حقيقية بس» + الصف يظهر فورًا):
         صف الجهاز بيتعمل من /dev/ping، والتسجيل نفسه ما بيعملوش. فبنبعت ping بعد الإنشاء على طول،
         عشان الصف يبان في الأجهزة فورًا حتى قبل ما يبقى للجهاز توكن إشعارات. */
      try {
        var _dv = window.__devinfo ? window.__devinfo() : {};
        var _vv = 0;
        try { if (window.Native && Native.version) _vv = parseInt(Native.version(), 10) || 0; } catch (e) {}
        var _pl = { id: _dv.id, os: _dv.os, model: _dv.model, br: _dv.br, phone: p.phone, v: _vv };
        try { var _tk = (window.Native && Native.token) ? Native.token() : ""; if (typeof _tk === "string" && _tk.length > 20) _pl.ft = _tk; } catch (e) {}
        if (_pl.id) fetch("https://church-push.parish-7be0d569.workers.dev/dev/ping", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(_pl), keepalive: true }).catch(function () {});
      } catch (e) {}
      if (S.onDone) S.onDone(p, true);
    }

    function sync(p, onDone) {
      try {
        fetch(S.ENDPOINT, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(Object.assign({}, p, window.__devinfo ? window.__devinfo() : {}))
        }).then(function (r) {
          return r.text().then(function (t) {
            var j = null; try { j = JSON.parse(t); } catch (e) {}
            var good = r.ok && (!j || j.ok || !j.err);
            try { if (good) localStorage.removeItem('sg_pend_v1'); else localStorage.setItem('sg_pend_v1', '1'); } catch (e) {}
            if (j && j.error === 'blocked') { try { localStorage.removeItem('sg_pend_v1'); } catch (e) {} }
            if (onDone) onDone(good, j);
          });
        }).catch(function () {
          try { localStorage.setItem('sg_pend_v1', '1'); } catch (e) {}
          if (onDone) onDone(false);
        });
      } catch (e) { try { localStorage.setItem('sg_pend_v1', '1'); } catch (e2) {} }
    }

    function login(phone, cb) {
      var body = { phone: phone };
      try { var d = window.__devinfo ? window.__devinfo() : null; if (d && d.id) body.id = d.id; } catch (e) {}
      try {
        fetch(S.LOGIN, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })
          .then(function (r) { return r.json(); })
          .then(function (j) { cb(j && j.ok && j.exists && j.prof ? j.prof : null); })
          .catch(function () { cb(null); });
      } catch (e) { cb(null); }
    }
    btn.onclick = function () {
      err.textContent = '';
      var phone0 = normPhone($('sg-phone').value);
      if (phoneOK(phone0)) {
        btn.disabled = true; btn.textContent = 'جاري الدخول…';
        login(phone0, function (prof) {
          if (prof) { finish(prof); return; }
          btn.disabled = false; btn.textContent = 'إنشاء الحساب';
          var p0 = collect();
          if (!p0) { err.textContent = 'الرقم ده جديد — اكتب الاسم وتاريخ الميلاد والنوع مرة واحدة بس.'; return; }
          btn.disabled = true; btn.textContent = 'جاري إنشاء الحساب…';
          sync(p0, function (good, j) {
            if (good) { finish(p0); return; }
            btn.disabled = false; btn.textContent = 'حاول تاني';
            if (j && j.error === 'blocked') { err.textContent = 'الرقم ده موقوف ومينفعش يدخل التطبيق. لو شايف إن ده غلط كلّم كاهن الرعية.'; return; }
            err.textContent = 'مش قادرين نوصل للسيرفر دلوقتي. اتأكد من الإنترنت واضغط حاول تاني.';
          });
        });
        return;
      }
      var p = collect();
      if (!p) return;
      btn.disabled = true;
      err.textContent = '';
      btn.textContent = 'جاري إنشاء الحساب…';
      sync(p, function (good, j) {
        if (good) { finish(p); return; }
        btn.disabled = false;
        btn.textContent = 'حاول تاني';
        if (j && j.error === 'blocked') { err.textContent = 'الرقم ده موقوف ومينفعش يدخل التطبيق. لو شايف إن ده غلط كلّم كاهن الرعية.'; return; }
        err.textContent = 'مش قادرين نوصل للسيرفر دلوقتي. اتأكد من الإنترنت واضغط حاول تاني.';
      });
    };

    try {
      var pr = JSON.parse(localStorage.getItem('sg_prof_v1') || 'null');
      if (pr && pr.phone) {
        try { if (localStorage.getItem('sg_pend_v1')) sync(pr); } catch (e) {}
        $('sg-phone').value = pr.phone;
        if (pr.name) $('sg-name').value = pr.name;
        if (pr.birth) $('sg-birth').value = pr.birth;
        if (pr.gender) setG(pr.gender);
        btn.textContent = 'دخول';
        var h = ov.querySelector('.sg-h'); if (h) h.textContent = 'أهلاً بيك تاني';
        var sub = ov.querySelector('.sg-sub'); if (sub) sub.textContent = 'بياناتك محفوظة على الجهاز. اضغط دخول وكمّل من غير ما تكتبها تاني.';
      }
    } catch (e) {}

    setTimeout(function () { $('sg-phone').focus(); }, 80);
  };

  // تشغيل تلقائي: لو الجهاز مش مسجّل، الشاشة تفتح لوحدها وتمنع استخدام التطبيق.
  S.init = function () {
    /* ١٩ ديسمبر: قبل أي قرار، دوّر على الأثر في IndexedDB كمان (القراءة غير متزامنة).
       لو لقيناه: نرجّعه للـlocalStorage والكوكي وما نفتحش الشاشة. */
    if (!anyTrace()) {
      idbGet(function (v) {
        if (/^01[0125]\d{8}$/.test(v)) {
          try { localStorage.setItem(S.KEY, v); } catch (e) {}
          setCk(v);
        }
        S._decide();
      });
      return true;
    }
    return S._decide();
  };

  S._decide = function () {
    if (anyTrace()) {
      /* فيه أثر لحساب (محلي أو كوكي): ممنوع تفتح شاشة التسجيل، ولو المحلي ضاع نرجّعه من الكوكي */
      var _a = ''; try { _a = localStorage.getItem(S.KEY) || ''; } catch (e) {}
      if (!_a) { var ck = getCk(); if (/^01[0125]\d{8}$/.test(ck)) save(ck); }
      return false;
    }
    /* استرجاع بحسب الجهاز (١٩ ديسمبر): لو الجهاز متسجّل قبل كده، نرجّع الرقم من السيرفر
       بدل ما نفتح شاشة إنشاء حساب تاني. محاولة واحدة، ولو ما فيش ربط نكمل عادي. */
    try {
      var did = '';
      try { did = localStorage.getItem('dev_id_v1') || ''; } catch (e) {}
      if (/^[0-9a-f-]{20,64}$/i.test(did)) {
        /* ١٩ ديسمبر: جهاز متسجّل قبل كده (فيه dev_id) وفقد أثره — يفتح ويشتغل للقراءة،
           ومش بنقفل الشاشة عليه. التسجيل متاح من الزرار، مش بالعافية. */
        var openIt = function () {
          try { window.__sgReadOnly = 1; } catch (e) {}
        };
        fetch('https://church-push.parish-7be0d569.workers.dev/dev/whoami', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: did }) })
          .then(function (r) { return r.json(); })
          .then(function (j) {
            if (j && j.ph && /^01[0125]\d{8}$/.test(j.ph)) {
              var _b=(localStorage.getItem('sg_acct_v1')||'')+'|'+(localStorage.getItem('sg_ph_v1')||'')+'|'+(localStorage.getItem('sg_prof_v1')||'');
              save(j.ph);
              try { localStorage.setItem('sg_ph_v1', j.ph); } catch (e) {}
              try {
                var pr = (j && j.prof) || {};
                if (pr && pr.name) localStorage.setItem('sg_prof_v1', JSON.stringify({ phone: j.ph, name: String(pr.name || ''), birth: String(pr.birth || ''), gender: String(pr.gender || '') }));
              } catch (e) {}
              try { var _a=(localStorage.getItem('sg_acct_v1')||'')+'|'+(localStorage.getItem('sg_ph_v1')||'')+'|'+(localStorage.getItem('sg_prof_v1')||''); if (_a!==_b) location.reload(); } catch (e) {}
              return;
            }
            openIt();
          })
          .catch(openIt);
        return true;
      }
    } catch (e) {}
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () { S.open(); });
    } else {
      S.open();
    }
    return true;
  };


  // تسجيل الخروج: يمسح علامة التسجيل وبيانات الملف الشخصي من الجهاز
  // ويعيد شاشة التسجيل. الحساب نفسه يبقى على السيرفر بنفس رقم الموبايل.
  // التأكيد داخل التطبيق نفسه (مش نافذة المتصفح) علشان يشتغل جوه تطبيق الأندرويد.
  S.logout = function () {
    if (document.getElementById('sg-cf')) return false;
    css();
    var ov = el('<div class="sg-ov" id="sg-cf" dir="rtl">'
      + '<div class="sg-box" style="max-width:400px">'
      + '<div class="sg-h">تسجيل الخروج؟</div>'
      + '<div class="sg-sub">هتحتاج تسجّل تاني بنفس رقم الموبايل علشان تدخل التطبيق.<br>بيانات حسابك على السيرفر مش هتتأثر.</div>'
      + '<button class="sg-btn" id="sg-cf-y" style="background:#b23b2e;color:#fff">تسجيل الخروج</button>'
      + '<button class="sg-btn" id="sg-cf-n" style="background:#eee5d6;color:#3b2a26;margin-top:10px">إلغاء</button>'
      + '</div></div>');
    document.body.appendChild(ov);
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    function shut() {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      if (ov.parentNode) ov.remove();
    }
    ov.querySelector('#sg-cf-n').onclick = shut;
    ov.querySelector('#sg-cf-y').onclick = function () {
      shut();
      try { localStorage.removeItem(S.KEY); } catch (e) {}
      try { localStorage.removeItem('church_birthday_v2'); } catch (e) {}
      try { if (typeof dr === 'function') dr(0); } catch (e) {}
      location.reload();
    };
    return true;
  };

  // بند «تسجيل الخروج» في القائمة الجانبية
  (function () {
    function add() {
      var d = document.getElementById('drw');
      if (!d || d.querySelector('.lo45')) return;
      var h = document.createElement('h4');
      h.className = 'lo45';
      h.textContent = 'الحساب';
      d.appendChild(h);
      var b = document.createElement('button');
      b.className = 'di lo45';
      b.setAttribute('onclick', 'Signup.logout()');
      b.textContent = 'تسجيل الخروج';
      d.appendChild(b);
    }
    if (typeof window.dr === 'function') {
      var prev = window.dr;
      window.dr = function (o) { if (o) add(); return prev.apply(this, arguments); };
    }
    function later() { setTimeout(add, 700); }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', later);
    else later();
  })();

  window.Signup = S;
  S.init();
})();
