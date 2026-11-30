/* signup.js - شاشة إنشاء حساب لتطبيق كنيسة مارجرجس
   أربعة حقول فقط: رقم الموبايل، الاسم، تاريخ الميلاد، النوع.
   رقم الموبايل هو مفتاح الحساب.
   الاستخدام: <script src="signup.js"></script> ثم Signup.open(); */
(function () {
  var S = {};
  S.ENDPOINT = "https://church-push.parish-7be0d569.workers.dev/acct/create";
  S.onDone = null;

  var CSS = ''
    + '.sg-ov{position:fixed;inset:0;background:rgba(30,20,16,.55);display:flex;align-items:flex-end;justify-content:center;z-index:99999;font-family:inherit}'
    + '.sg-box{background:#fdf8f0;color:#3b2a26;width:100%;max-width:460px;border-radius:22px 22px 0 0;padding:18px 18px 22px;box-shadow:0 -8px 30px rgba(0,0,0,.25);direction:rtl;max-height:92vh;overflow:auto}'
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
    + '.sg-x{width:100%;margin-top:8px;background:transparent;color:#3b2a26;border:0;border-radius:14px;padding:12px;font-size:14px;font-family:inherit;opacity:.75}'
    + '.sg-e{color:#b23b2e;font-size:12.5px;margin-top:5px;min-height:16px;line-height:1.5}'
    + '.sg-ok{background:#eef7ee;border:1px solid #bcd9bc;border-radius:12px;padding:12px;font-size:13px;line-height:1.7;margin-top:14px;white-space:pre-wrap;word-break:break-word}';

  function el(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  // Egyptian mobile: 11 digits starting 010/011/012/015. Accepts +20 and spaces.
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

  S.open = function (opts) {
    opts = opts || {};
    if (!document.getElementById('sg-css')) {
      var st = document.createElement('style'); st.id = 'sg-css'; st.textContent = CSS;
      document.head.appendChild(st);
    }
    var today = new Date();
    var maxD = today.getFullYear() + '-' + pad(today.getMonth() + 1) + '-' + pad(today.getDate());
    var gender = '';

    var ov = el('<div class="sg-ov"><div class="sg-box">'
      + '<div class="sg-h">إنشاء حساب</div>'
      + '<div class="sg-sub">أربعة حقول فقط: رقم الموبايل، الاسم، تاريخ الميلاد، النوع.<br>رقم الموبايل هو مفتاح الحساب.</div>'
      + '<label class="sg-l" for="sg-phone">رقم الموبايل</label>'
      + '<input class="sg-i" id="sg-phone" type="tel" inputmode="numeric" autocomplete="tel" placeholder="01xxxxxxxxx" maxlength="14">'
      + '<label class="sg-l" for="sg-name">الاسم</label>'
      + '<input class="sg-i" id="sg-name" type="text" autocomplete="name" placeholder="الاسم كما تحب أن يُكتب">'
      + '<label class="sg-l" for="sg-birth">تاريخ الميلاد</label>'
      + '<input class="sg-i" id="sg-birth" type="date" min="1900-01-01" max="' + maxD + '">'
      + '<label class="sg-l">النوع</label>'
      + '<div class="sg-row"><div class="sg-opt" id="sg-m">ذكر</div><div class="sg-opt" id="sg-f">أنثى</div></div>'
      + '<div class="sg-e" id="sg-err"></div>'
      + '<button class="sg-btn" id="sg-send">إنشاء الحساب</button>'
      + '<button class="sg-x" id="sg-cancel">إلغاء</button>'
      + '<div id="sg-res"></div>'
      + '</div></div>');

    document.body.appendChild(ov);
    var $ = function (id) { return ov.querySelector('#' + id); };
    var err = $('sg-err'), res = $('sg-res'), btn = $('sg-send');

    function setG(g) {
      gender = g;
      $('sg-m').className = 'sg-opt' + (g === 'male' ? ' on' : '');
      $('sg-f').className = 'sg-opt' + (g === 'female' ? ' on' : '');
    }
    $('sg-m').onclick = function () { setG('male'); };
    $('sg-f').onclick = function () { setG('female'); };
    $('sg-cancel').onclick = function () { ov.remove(); };

    function fail(msg) { err.textContent = msg; return null; }

    function collect() {
      err.textContent = '';
      var phone = normPhone($('sg-phone').value);
      var name = $('sg-name').value.replace(/\s+/g, ' ').trim();
      var birth = $('sg-birth').value;
      if (!phoneOK(phone)) return fail('اكتب رقم موبايل مصري صحيح (11 رقم، يبدأ بـ 010 أو 011 أو 012 أو 015).');
      if (name.length < 3) return fail('اكتب الاسم (3 حروف على الأقل).');
      if (!birth) return fail('اختر تاريخ الميلاد.');
      var a = ageFrom(birth);
      if (a < 5 || a > 110) return fail('تاريخ الميلاد غير صحيح.');
      if (!gender) return fail('اختر النوع.');
      return { phone: phone, name: name, birth: birth, gender: gender };
    }

    btn.onclick = function () {
      var p = collect();
      if (!p) return;
      btn.disabled = true;
      if (!S.ENDPOINT) {
        res.innerHTML = '';
        var box = el('<div class="sg-ok"></div>');
        box.textContent = 'وضع التجربة (لا يُرسل شيء):\n' + JSON.stringify(p, null, 1);
        res.appendChild(box);
        btn.disabled = false;
        if (S.onDone) S.onDone(p, null);
        return;
      }
      fetch(S.ENDPOINT, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(p)
      }).then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        res.innerHTML = '';
        res.appendChild(el('<div class="sg-ok">تم إنشاء الحساب. بارك الله فيك.</div>'));
        setTimeout(function () { ov.remove(); }, 1200);
        if (S.onDone) S.onDone(p, true);
      }).catch(function (e) {
        fail('تعذّر إنشاء الحساب الآن. جرّب تاني بعد شوية.');
        btn.disabled = false;
        if (S.onDone) S.onDone(p, false);
      });
    };

    setTimeout(function () { $('sg-phone').focus(); }, 60);
  };

  window.Signup = S;
})();
