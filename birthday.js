/* v106: عيد الميلاد. تسجيل إجباري (الاسم، تاريخ الميلاد، النوع)، ويحتفل التطبيق يوم الميلاد. كل شيء على الجهاز فقط (church_birthday_v2). */
(function(){var st=document.createElement("style");st.textContent=":root{--bd-maroon:#7A2E2E;--bd-gold:#C9A227;--bd-ink:#3B2A20;--bd-soft:#8A7461;--bd-line:#EADFCB}\n#bdSheetWrap,#bdCelebrate{font-family:inherit;direction:rtl;color:var(--bd-ink)}\n#bdSheetWrap{position:fixed;inset:0;background:rgba(59,42,32,.45);display:none;align-items:flex-end;z-index:60}\n#bdSheetWrap.on{display:flex}\n#bdSheetWrap .sheet{\n  width:100%;max-width:520px;margin:0 auto;background:#fff;border-radius:26px 26px 0 0;\n  padding:10px 18px 24px;box-shadow:0 -8px 30px rgba(0,0,0,.16)\n}\n#bdSheetWrap .grabber{width:44px;height:5px;border-radius:999px;background:#E6DCCB;margin:4px auto 12px}\n#bdSheetWrap .sheet h3{margin:0 0 4px;font-size:20px;color:var(--bd-maroon);font-weight:800}\n#bdSheetWrap .sheet p.lead{margin:0 0 10px;font-size:13.5px;color:var(--bd-soft);line-height:1.6}\n#bdSheetWrap label{display:block;font-size:14px;font-weight:700;margin:12px 0 6px}\n#bdSheetWrap label .opt{font-weight:400;color:var(--bd-soft);font-size:12.5px}\n#bdSheetWrap input[type=text]{\n  width:100%;padding:14px;border:1.5px solid var(--bd-line);border-radius:14px;\n  font-family:inherit;font-size:16px;background:#FFFDF9;color:var(--bd-ink);outline:none\n}\n#bdSheetWrap input[type=text]:focus{border-color:var(--bd-gold);background:#fff}\n#bdSheetWrap input[type=text].bad{border-color:#D9534F;background:#FFF6F5}\n#bdSheetWrap .err{display:none;color:#C0392B;font-size:13px;font-weight:700;margin:6px 2px 0}\n#bdSheetWrap .err.on{display:block}\n#bdSheetWrap .dateRow{display:flex;gap:8px}\n#bdSheetWrap .dateRow select{\n  flex:1;min-width:0;padding:13px 10px;border:1.5px solid var(--bd-line);border-radius:14px;\n  font-family:inherit;font-size:15px;background:#FFFDF9;color:var(--bd-ink);outline:none;\n  appearance:none;-webkit-appearance:none;text-align:center;font-weight:700\n}\n#bdSheetWrap .dateRow select:focus{border-color:var(--bd-gold);background:#fff}\n#bdSheetWrap .dateRow #bdDay{flex:.8}\n#bdSheetWrap .dateRow #bdMonth{flex:1.1}\n#bdSheetWrap .dateRow #bdYear{flex:1.25}\n#bdSheetWrap .seg{display:flex;gap:10px}\n#bdSheetWrap .seg button{\n  flex:1;padding:13px 8px;border-radius:14px;border:1.5px solid var(--bd-line);background:#FFFDF9;\n  font-family:inherit;font-size:16px;font-weight:700;color:var(--bd-soft);cursor:pointer\n}\n#bdSheetWrap .seg button.on{background:#FDF3DC;border-color:var(--bd-gold);color:var(--bd-maroon)}\n#bdSheetWrap .mini{font-size:12.5px;color:#4C7A55;margin:14px 0 0;line-height:1.6}\n#bdSheetWrap button.primary,#bdCelebrate button.primary{\n  width:100%;padding:15px;border-radius:16px;font-family:inherit;font-size:17px;font-weight:800;\n  border:none;cursor:pointer;margin-top:14px;background:var(--bd-maroon);color:#fff;\n  box-shadow:0 8px 18px rgba(122,46,46,.22)\n}\n#bdSheetWrap button.primary:disabled,#bdCelebrate button.primary:disabled{background:#CFC3B6;box-shadow:none;cursor:not-allowed}\n#bdSheetWrap button.ghost,#bdCelebrate button.ghost{\n  width:100%;padding:15px;border-radius:16px;font-family:inherit;font-size:17px;font-weight:800;\n  cursor:pointer;margin-top:12px;background:#fff;color:var(--bd-maroon);border:1.5px solid var(--bd-line)\n}\n#bdCelebrate{position:fixed;inset:0;background:#F6EBDD;overflow-y:auto;display:none;z-index:50}\n#bdCelebrate.on{display:block}\n#bdCelebrate .celebInner{max-width:520px;margin:0 auto;padding:18px 16px 34px;position:relative;z-index:2}\n#bdCelebrate .celebCard{\n  background:#fff;border:2px solid #F0E2C6;border-radius:26px;padding:16px 16px 20px;text-align:center;\n  box-shadow:0 16px 40px rgba(122,46,46,.14)\n}\n#bdCelebrate .kicker{margin:4px 0 2px;font-size:14px;color:var(--bd-gold);font-weight:800}\n#bdCelebrate .bname{font-size:32px;margin:2px 0 12px;color:var(--bd-maroon);font-weight:800;line-height:1.3}\n#bdCelebrate .videoOuter{display:flex;justify-content:center;margin:0 auto}\n#bdCelebrate .videoWrap{\n  position:relative;border-radius:20px;overflow:hidden;background:#F6EBDD;\n  height:min(54vh,580px);aspect-ratio:9/16;box-shadow:0 8px 22px rgba(122,46,46,.12)\n}\n#bdCelebrate .videoWrap video{width:100%;height:100%;object-fit:contain;display:block;background:#F6EBDD}\n#bdCelebrate .nameOverlay{position:absolute;left:0;right:0;bottom:5%;display:flex;justify-content:center;padding:0 10px}\n#bdCelebrate .nameOverlay span{\n  display:inline-block;max-width:100%;padding:9px 22px;border-radius:999px;\n  background:rgba(255,255,255,.94);color:var(--bd-maroon);\n  font-size:27px;font-weight:800;line-height:1.35;box-shadow:0 4px 14px rgba(0,0,0,.18)\n}\n#bdCelebrate .verse{font-size:15px;color:var(--bd-soft);margin:14px 0 2px;line-height:1.6}\n#bdCelebrate .confetti{position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:1}\n#bdCelebrate .confetti i{position:absolute;top:-24px;display:block;border-radius:2px;animation:bdfall linear infinite}\n#bdCelebrate keyframes fall{0%{transform:translateY(-30px) rotate(0deg)}\n#bdCelebrate 100%{transform:translateY(105vh) rotate(540deg)}\n@keyframes bdfall{0%{transform:translateY(-30px) rotate(0deg)}100%{transform:translateY(105vh) rotate(540deg)}}\n#bdSheetWrap{z-index:400}#bdCelebrate{z-index:350}.bdl{list-style:none;margin:6px 0 14px;padding:0;border:1px solid var(--line);border-radius:14px;overflow:hidden}.bdl li{display:flex;justify-content:space-between;gap:12px;padding:14px;border-bottom:1px solid var(--line);cursor:pointer;font-weight:700}.bdl li:last-child{border-bottom:none}.bdl .val{font-weight:600;opacity:.75;font-size:14.5px}";document.head.appendChild(st);var w=document.createElement("div");w.innerHTML="<div class=\"sheetWrap\" id=\"bdSheetWrap\">\n  <div class=\"sheet\">\n    <div class=\"grabber\"></div>\n    <h3>بياناتك</h3>\n    <p class=\"lead\">الاسم وتاريخ الميلاد والنوع، مرة واحدة. التطبيق هيحتفل بيك لوحده كل سنة.</p>\n\n    <label for=\"bdName\">الاسم <span class=\"opt\">(ثنائي على الأقل)</span></label>\n    <input id=\"bdName\" type=\"text\" autocomplete=\"name\" placeholder=\"الاسم الأول والأخير\" />\n    <p class=\"err\" id=\"bdNameErr\">اكتب الاسم ثنائي على الأقل.</p>\n\n    <label>تاريخ الميلاد</label>\n    <div class=\"dateRow\">\n      <select id=\"bdDay\" aria-label=\"اليوم\"></select>\n      <select id=\"bdMonth\" aria-label=\"الشهر\"></select>\n      <select id=\"bdYear\" aria-label=\"السنة\"></select>\n    </div>\n\n    <label>النوع</label>\n    <div class=\"seg\" id=\"bdGender\">\n      <button type=\"button\" data-g=\"m\">ذكر</button>\n      <button type=\"button\" data-g=\"f\">أنثى</button>\n    </div>\n\n    <p class=\"mini\">كل ده بيتحفظ على موبايلك بس. مفيش سيرفر ومحدش بيشوفه.</p>\n    <button class=\"primary\" id=\"bdSave\" disabled>احفظ</button>\n  </div>\n</div>\n\n<!-- 4) الاحتفال -->\n<div class=\"celebrate\" id=\"bdCelebrate\">\n  <div class=\"confetti\" id=\"bdConfetti\"></div>\n  <div class=\"celebInner\">\n    <div class=\"celebCard\">\n      <p class=\"kicker\">النهاردة عيد ميلادك</p>\n      <h2 class=\"bname\" id=\"bdCelebName\">كل سنة وأنت طيب</h2>\n      <div class=\"videoOuter\">\n        <div class=\"videoWrap\">\n          <video id=\"bdVideo\" src=\"birthday.mp4\" poster=\"birthday-poster.png\" muted loop playsinline autoplay></video>\n          <div class=\"nameOverlay\"><span id=\"bdVideoName\"></span></div>\n        </div>\n      </div>\n      <p class=\"verse\">«يباركك الرب ويحرسك» — عدد 6: 24</p>\n      <button class=\"primary\" id=\"bdSound\">🔊 اسمع التهنئة</button>\n      <button class=\"ghost\" id=\"bdClose\">اقفل</button>\n    </div>\n  </div>\n</div>";while(w.firstChild)document.body.appendChild(w.firstChild);})();
(function () {
  var KEY = 'church_birthday_v2';      /* v2: أي بيانات قديمة بتتمسح والناس بتتسجل من الأول */
  var OLD_KEY = 'church_birthday_v1';
  var MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  var $ = function (id) { return document.getElementById(id); };
  var audio = null;

  try { localStorage.removeItem(OLD_KEY); } catch (e) {}

  function read() { try { var r = localStorage.getItem(KEY); return r ? JSON.parse(r) : null; } catch (e) { return null; } }
  function write(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  var state = read() || { name: '', birth: '', voice: '', lastCelebrated: '' };
  var pendingGender = '';

  function todayKey() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function isBirthdayToday(b) {
    if (!b) return false;
    var p = b.split('-');
    if (p.length < 3) return false;
    var d = new Date();
    return parseInt(p[1], 10) === d.getMonth() + 1 && parseInt(p[2], 10) === d.getDate();
  }
  function prettyDate(b) {
    if (!b) return '';
    var p = b.split('-');
    if (p.length < 3) return '';
    return parseInt(p[2], 10) + ' ' + (MONTHS[parseInt(p[1], 10) - 1] || '');
  }
  function nameOk(v) {
    return (v || '').trim().split(/\s+/).filter(function (w) { return w.length > 0; }).length >= 2;
  }
  function complete() {
    return nameOk(state.name) && !!state.birth && !!state.voice;
  }

  function show(id) { if (id === 'bdCelebrate') $('bdCelebrate').classList.add('on'); }

  /* ---- pickers ---- */
  function pad(n) { return String(n).padStart(2, '0'); }
  function buildPickers() {
    var d = $('bdDay'), m = $('bdMonth'), y = $('bdYear'), i;
    d.appendChild(new Option('اليوم', ''));
    for (i = 1; i <= 31; i++) d.appendChild(new Option(i, pad(i)));
    m.appendChild(new Option('الشهر', ''));
    for (i = 1; i <= 12; i++) m.appendChild(new Option(MONTHS[i - 1], pad(i)));
    var now = new Date().getFullYear();
    y.appendChild(new Option('السنة', ''));
    for (i = now; i >= 1900; i--) y.appendChild(new Option(i, i));
  }
  function setPickers(birth) {
    var p = (birth || '').split('-');
    $('bdDay').value = p.length > 2 ? p[2] : '';
    $('bdMonth').value = p.length > 2 ? p[1] : '';
    var y = p.length > 2 ? p[0] : '';
    $('bdYear').value = (y && y !== '0000') ? y : '';
  }

  /* ---- sheet ---- */
  function openSheet() {
    $('bdName').value = state.name || '';
    $('bdName').classList.remove('bad');
    $('bdNameErr').classList.remove('on');
    setPickers(state.birth);
    pendingGender = state.voice || '';
    paintGender();
    $('bdSheetWrap').classList.add('on');
    updateSaveState();
  }
  function closeSheet() { $('bdSheetWrap').classList.remove('on'); }

  function paintGender() {
    var segs = $('bdGender').querySelectorAll('button');
    for (var i = 0; i < segs.length; i++) segs[i].classList.toggle('on', segs[i].dataset.g === pendingGender);
  }

  function updateSaveState() {
    var y = $('bdYear').value;
    var yearOk = !!y && +y >= 1900 && +y <= new Date().getFullYear();
    var ok = nameOk($('bdName').value) && !!$('bdDay').value && !!$('bdMonth').value && yearOk && !!pendingGender;
    $('bdSave').disabled = !ok;
  }

  function refreshRows() {
    $('bdRowNameVal').textContent = state.name ? state.name + ' ›' : 'مش محدد ›';
    var v = prettyDate(state.birth);
    $('bdRowBirthVal').textContent = v ? v + ' ›' : 'مش محدد ›';
    $('bdRowGenderVal').textContent = state.voice === 'm' ? 'ذكر ›' : (state.voice === 'f' ? 'أنثى ›' : 'مش محدد ›');
  }

  $('bdName').addEventListener('input', function () {
    var v = $('bdName').value;
    var bad = v.trim().length > 0 && !nameOk(v);
    $('bdName').classList.toggle('bad', bad);
    $('bdNameErr').classList.toggle('on', bad);
    updateSaveState();
  });
  $('bdDay').addEventListener('change', updateSaveState);
  $('bdMonth').addEventListener('change', updateSaveState);
  $('bdYear').addEventListener('change', updateSaveState);

  $('bdGender').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    pendingGender = b.dataset.g;
    paintGender(); updateSaveState();
  });

  $('bdSave').addEventListener('click', function () {
    var d = $('bdDay').value, m = $('bdMonth').value, y = $('bdYear').value;
    var name = ($('bdName').value || '').trim();
    var yearOk = !!y && +y >= 1900 && +y <= new Date().getFullYear();
    if (!nameOk(name) || !d || !m || !yearOk || !pendingGender) { updateSaveState(); return; }
    state.name = name;
    state.birth = y + '-' + m + '-' + d;
    state.voice = pendingGender;
    write(state); closeSheet(); refreshRows();
    if (isBirthdayToday(state.birth)) celebrate(true);
  });

  $('bdSheetWrap').addEventListener('click', function (e) { if (e.target === $('bdSheetWrap') && complete()) closeSheet(); });

  /* ---- celebration ---- */
  function confetti() {
    var box = $('bdConfetti'); box.innerHTML = '';
    var cols = ['#E4572E', '#FFC93C', '#2E86AB', '#8E6CC4', '#F48FB1', '#4CAF50'];
    for (var i = 0; i < 34; i++) {
      var el = document.createElement('i');
      var w = 6 + Math.random() * 7;
      el.style.left = (Math.random() * 100) + '%';
      el.style.width = w + 'px';
      el.style.height = (w * 0.55) + 'px';
      el.style.background = cols[i % cols.length];
      el.style.animationDuration = (3.6 + Math.random() * 3.4) + 's';
      el.style.animationDelay = (-Math.random() * 5) + 's';
      box.appendChild(el);
    }
  }

  function playGreeting() {
    try {
      if (audio) { audio.pause(); audio = null; }
      audio = new Audio(state.voice === 'f' ? 'birthday-female.mp3' : 'birthday-male.mp3');
      var p = audio.play(); if (p && p.catch) p.catch(function () {});
    } catch (e) {}
  }

  function celebrate(isReal, nameOverride) {
    var name = nameOverride || state.name || '';
    $('bdCelebName').textContent = name || (state.voice === 'f' ? 'كل سنة وأنتِ طيبة' : 'كل سنة وأنت طيب');
    $('bdVideoName').textContent = name;
    $('bdVideoName').parentNode.style.display = name ? 'flex' : 'none';
    confetti(); show('bdCelebrate');
    var v = $('bdVideo');
    try { v.currentTime = 0; var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); } catch (e) {}
    playGreeting();
    if (isReal) { state.lastCelebrated = todayKey(); write(state); }
  }

  function closeCelebration() {
    $('bdCelebrate').classList.remove('on');
    try { $('bdVideo').pause(); } catch (e) {}
    if (audio) { audio.pause(); audio = null; }
  }

  $('bdSound').addEventListener('click', playGreeting);
  $('bdClose').addEventListener('click', closeCelebration);

  /* ---- boot ---- */
  buildPickers();
  function rows() {
    var b = document.getElementById('body');
    if (!b || b.querySelector('#bdRowName')) return;
    var t = b.querySelector('h2');
    if (!t || t.textContent.replace(/[\u064B-\u0652\u0670]/g, '').indexOf('عداد') < 0) return;
    var d = document.createElement('div');
    d.innerHTML = '<h3>بيانات عيد الميلاد</h3><ul class="bdl" style="list-style:none;padding:0;margin:0 0 14px"><li style="display:flex;justify-content:space-between;align-items:center;padding:14px 16px;margin-bottom:8px;border:1px solid #e5dccd;border-radius:14px;background:#fff;cursor:pointer;font-size:16px" id="bdRowName"><span>الاسم</span><span class="val" style="color:#7a6a5a;font-weight:700" id="bdRowNameVal"></span></li><li style="display:flex;justify-content:space-between;align-items:center;padding:14px 16px;margin-bottom:8px;border:1px solid #e5dccd;border-radius:14px;background:#fff;cursor:pointer;font-size:16px" id="bdRowBirth"><span>تاريخ الميلاد</span><span class="val" style="color:#7a6a5a;font-weight:700" id="bdRowBirthVal"></span></li><li style="display:flex;justify-content:space-between;align-items:center;padding:14px 16px;margin-bottom:8px;border:1px solid #e5dccd;border-radius:14px;background:#fff;cursor:pointer;font-size:16px" id="bdRowGender"><span>النوع</span><span class="val" style="color:#7a6a5a;font-weight:700" id="bdRowGenderVal"></span></li></ul>';
    var h3 = b.querySelector('h3');
    if (h3) h3.parentNode.insertBefore(d, h3); else b.appendChild(d);
    ['bdRowName', 'bdRowBirth', 'bdRowGender'].forEach(function (id) { $(id).addEventListener('click', openSheet); });
    refreshRows();
  }
  try { var _st = settings; settings = function () { _st.apply(this, arguments); try { rows(); } catch (e) { window.__bderr = String(e); } }; } catch (e) {}
  function start() {
    if (isBirthdayToday(state.birth) && complete() && state.lastCelebrated !== todayKey()) { celebrate(true); }
    else if (!complete()) { openSheet(); }
  }
  var tries = 0;
  (function wait() {
    if (document.getElementById('v71o') && tries++ < 400) { setTimeout(wait, 500); return; }
    setTimeout(start, 900);
  })();
  setInterval(function () { if (!complete() && !$('bdSheetWrap').classList.contains('on') && !document.getElementById('v71o')) openSheet(); }, 4000);

  window.ChurchBirthday = {
    celebrate: function (n) { celebrate(false, n); },
    isRegistered: function () { return complete(); },
    isBirthdayToday: function () { return isBirthdayToday(state.birth); }
  };
})();

