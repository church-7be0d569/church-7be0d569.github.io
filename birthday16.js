/* v109: عيد الميلاد. تسجيل إجباري (الاسم، تاريخ الميلاد، النوع)، ويحتفل التطبيق يوم الميلاد. كل شيء على الجهاز فقط (church_birthday_v2). */
(function(){var st=document.createElement("style");st.textContent=":root{--bd-maroon:#7A2E2E;--bd-gold:#C9A227;--bd-ink:#3B2A20;--bd-soft:#8A7461;--bd-line:#EADFCB}\n#bdSheetWrap,#bdPhotoWrap,#bdCelebrate{font-family:\"Noto Naskh Arabic\",\"Noto Sans Arabic\",\"Segoe UI\",Tahoma,Arial,sans-serif;direction:rtl;color:var(--bd-ink);box-sizing:border-box}\n#bdSheetWrap *,#bdPhotoWrap *,#bdCelebrate *{box-sizing:border-box}\n#bdSheetWrap,#bdPhotoWrap{position:fixed;inset:0;background:rgba(59,42,32,.45);display:none;align-items:flex-end;z-index:60}\n#bdSheetWrap.on,#bdPhotoWrap.on{display:flex}\n#bdSheetWrap .sheet,#bdPhotoWrap .sheet,#bdCelebrate .sheet{width:100%;max-width:520px;margin:0 auto;background:#fff;border-radius:26px 26px 0 0;\n  padding:10px 18px 24px;box-shadow:0 -8px 30px rgba(0,0,0,.16)}\n#bdSheetWrap .grabber,#bdPhotoWrap .grabber,#bdCelebrate .grabber{width:44px;height:5px;border-radius:999px;background:#E6DCCB;margin:4px auto 12px}#bdSheetWrap .sheet{position:relative}#bdSheetWrap .bd-x{position:absolute;top:10px;left:12px;width:34px;height:34px;border:0;border-radius:50%;background:#F3EBDD;color:#7A2E2E;font-size:16px;line-height:1;display:flex;align-items:center;justify-content:center;cursor:pointer;font-family:inherit;padding:0}\n#bdSheetWrap .sheet h3,#bdPhotoWrap .sheet h3,#bdCelebrate .sheet h3{margin:0 0 4px;font-size:20px;color:var(--bd-maroon);font-weight:800}\n#bdSheetWrap .sheet p.lead,#bdPhotoWrap .sheet p.lead,#bdCelebrate .sheet p.lead{margin:0 0 10px;font-size:13.5px;color:var(--bd-soft);line-height:1.6}\n#bdSheetWrap label,#bdPhotoWrap label,#bdCelebrate label{display:block;font-size:14px;font-weight:700;margin:12px 0 6px}\n#bdSheetWrap label .opt,#bdPhotoWrap label .opt,#bdCelebrate label .opt{font-weight:400;color:var(--bd-soft);font-size:12.5px}\n#bdSheetWrap input[type=text],#bdPhotoWrap input[type=text],#bdCelebrate input[type=text]{width:100%;padding:14px;border:1.5px solid var(--bd-line);border-radius:14px;\n  font-family:inherit;font-size:16px;background:#FFFDF9;color:var(--bd-ink);outline:none}\n#bdSheetWrap input[type=text]:focus,#bdPhotoWrap input[type=text]:focus,#bdCelebrate input[type=text]:focus{border-color:var(--bd-gold);background:#fff}\n#bdSheetWrap input[type=text].bad,#bdPhotoWrap input[type=text].bad,#bdCelebrate input[type=text].bad{border-color:#D9534F;background:#FFF6F5}\n#bdSheetWrap .err,#bdPhotoWrap .err,#bdCelebrate .err{display:none;color:#C0392B;font-size:13px;font-weight:700;margin:6px 2px 0}\n#bdSheetWrap .err.on,#bdPhotoWrap .err.on,#bdCelebrate .err.on{display:block}\n#bdSheetWrap .dateRow,#bdPhotoWrap .dateRow,#bdCelebrate .dateRow{display:flex;gap:8px}\n#bdSheetWrap .dateRow select,#bdPhotoWrap .dateRow select,#bdCelebrate .dateRow select{flex:1;min-width:0;padding:13px 10px;border:1.5px solid var(--bd-line);border-radius:14px;\n  font-family:inherit;font-size:15px;background:#FFFDF9;color:var(--bd-ink);outline:none;\n  appearance:none;-webkit-appearance:none;text-align:center;font-weight:700}\n#bdSheetWrap .dateRow select:focus,#bdPhotoWrap .dateRow select:focus,#bdCelebrate .dateRow select:focus{border-color:var(--bd-gold);background:#fff}\n#bdSheetWrap .dateRow #bdDay,#bdPhotoWrap .dateRow #bdDay,#bdCelebrate .dateRow #bdDay{flex:.8}\n#bdSheetWrap .dateRow #bdMonth,#bdPhotoWrap .dateRow #bdMonth,#bdCelebrate .dateRow #bdMonth{flex:1.1}\n#bdSheetWrap .dateRow #bdYear,#bdPhotoWrap .dateRow #bdYear,#bdCelebrate .dateRow #bdYear{flex:1.25}\n#bdSheetWrap .seg,#bdPhotoWrap .seg,#bdCelebrate .seg{display:flex;gap:10px}\n#bdSheetWrap .seg button,#bdPhotoWrap .seg button,#bdCelebrate .seg button{flex:1;padding:13px 8px;border-radius:14px;border:1.5px solid var(--bd-line);background:#FFFDF9;\n  font-family:inherit;font-size:16px;font-weight:700;color:var(--bd-soft);cursor:pointer}\n#bdSheetWrap .seg button.on,#bdPhotoWrap .seg button.on,#bdCelebrate .seg button.on{background:#FDF3DC;border-color:var(--bd-gold);color:var(--bd-maroon)}\n#bdSheetWrap .mini,#bdPhotoWrap .mini,#bdCelebrate .mini{font-size:12.5px;color:#4C7A55;margin:14px 0 0;line-height:1.6}\n#bdSheetWrap button.primary,#bdPhotoWrap button.primary,#bdCelebrate button.primary{width:100%;padding:15px;border-radius:16px;font-family:inherit;font-size:17px;font-weight:800;\n  border:none;cursor:pointer;margin-top:14px;background:var(--bd-maroon);color:#fff;\n  box-shadow:0 8px 18px rgba(122,46,46,.22)}\n#bdSheetWrap button.primary:disabled,#bdPhotoWrap button.primary:disabled,#bdCelebrate button.primary:disabled{background:#CFC3B6;box-shadow:none;cursor:not-allowed}\n#bdSheetWrap button.ghost,#bdPhotoWrap button.ghost,#bdCelebrate button.ghost{width:100%;padding:15px;border-radius:16px;font-family:inherit;font-size:17px;font-weight:800;\n  cursor:pointer;margin-top:12px;background:#fff;color:var(--bd-maroon);border:1.5px solid var(--bd-line)}\n#bdCelebrate{position:fixed;top:0;right:0;bottom:0;left:0;inset:0;background:#F6EBDD;overflow-y:auto;display:none;z-index:50}\n#bdCelebrate.on{display:block}\n#bdSheetWrap .celebInner,#bdPhotoWrap .celebInner,#bdCelebrate .celebInner{max-width:520px;margin:0 auto;padding:18px 16px 34px;position:relative;z-index:2}\n#bdSheetWrap .celebCard,#bdPhotoWrap .celebCard,#bdCelebrate .celebCard{background:#fff;border:2px solid #F0E2C6;border-radius:26px;padding:16px 16px 20px;text-align:center;\n  box-shadow:0 16px 40px rgba(122,46,46,.14)}\n#bdSheetWrap .churchHead,#bdPhotoWrap .churchHead,#bdCelebrate .churchHead{display:block;text-align:right;margin:0 0 4px;padding:0 2px}\n#bdSheetWrap .churchMark,#bdPhotoWrap .churchMark,#bdCelebrate .churchMark{width:27px;height:27px;border-radius:9px;background:var(--bd-maroon);display:flex;align-items:center;justify-content:center;flex:0 0 auto}\n#bdSheetWrap .churchMark svg,#bdPhotoWrap .churchMark svg,#bdCelebrate .churchMark svg{width:17px;height:17px}\n#bdSheetWrap .churchName,#bdPhotoWrap .churchName,#bdCelebrate .churchName{font-size:10.5px;line-height:1.35;font-weight:700;color:#B08A4C;letter-spacing:.1px;text-align:right}\n#bdSheetWrap .churchName span,#bdPhotoWrap .churchName span,#bdCelebrate .churchName span{display:block;white-space:nowrap}\n#bdSheetWrap .kicker,#bdPhotoWrap .kicker,#bdCelebrate .kicker{margin:6px 0 2px;font-size:14px;color:var(--bd-gold);font-weight:800}\n#bdSheetWrap .bname,#bdPhotoWrap .bname,#bdCelebrate .bname{font-size:32px;margin:2px 0 12px;color:var(--bd-maroon);font-weight:800;line-height:1.3}\n#bdSheetWrap .videoOuter,#bdPhotoWrap .videoOuter,#bdCelebrate .videoOuter{display:flex;justify-content:center;margin:0 auto}\n#bdSheetWrap .videoWrap,#bdPhotoWrap .videoWrap,#bdCelebrate .videoWrap{position:relative;border-radius:20px;overflow:hidden;background:#F6EBDD;\n  height:min(42vh,470px);aspect-ratio:9/16;box-shadow:0 8px 22px rgba(122,46,46,.12)}\n#bdSheetWrap .videoWrap video,#bdPhotoWrap .videoWrap video,#bdCelebrate .videoWrap video{width:100%;height:100%;object-fit:contain;display:block;background:#F6EBDD}\n#bdSheetWrap .nameOverlay,#bdPhotoWrap .nameOverlay,#bdCelebrate .nameOverlay{position:absolute;left:0;right:0;bottom:5%;display:flex;justify-content:center;padding:0 10px}\n#bdSheetWrap .nameOverlay span,#bdPhotoWrap .nameOverlay span,#bdCelebrate .nameOverlay span{display:inline-block;max-width:100%;padding:9px 22px;border-radius:999px;\n  background:rgba(255,255,255,.94);color:var(--bd-maroon);\n  font-size:27px;font-weight:800;line-height:1.35;box-shadow:0 4px 14px rgba(0,0,0,.18)}\n#bdSheetWrap .photoScene,#bdPhotoWrap .photoScene,#bdCelebrate .photoScene{position:absolute;inset:0;display:none}\n#bdSheetWrap .photoScene img,#bdPhotoWrap .photoScene img,#bdCelebrate .photoScene img{width:100%;height:100%;object-fit:cover;display:block}\n#bdSheetWrap .photoFrame,#bdPhotoWrap .photoFrame,#bdCelebrate .photoFrame{position:absolute;left:50%;top:46.875%;width:41.67%;aspect-ratio:1/1;transform:translate(-50%,-50%);\n  border-radius:50%;background:#FDF3DC center/cover no-repeat;\n  box-shadow:0 0 0 6px #fff, 0 12px 28px rgba(122,46,46,.22)}\n#bdSheetWrap .videoWrap.hasPhoto video,#bdPhotoWrap .videoWrap.hasPhoto video,#bdCelebrate .videoWrap.hasPhoto video{display:none}\n#bdSheetWrap .videoWrap.hasPhoto .photoScene,#bdPhotoWrap .videoWrap.hasPhoto .photoScene,#bdCelebrate .videoWrap.hasPhoto .photoScene{display:block}\n#bdSheetWrap .videoWrap.hasPhoto .nameOverlay,#bdPhotoWrap .videoWrap.hasPhoto .nameOverlay,#bdCelebrate .videoWrap.hasPhoto .nameOverlay{display:none}\n#bdSheetWrap .videoWrap.hasPhoto,#bdPhotoWrap .videoWrap.hasPhoto,#bdCelebrate .videoWrap.hasPhoto{height:min(46vh,500px)}\n#bdSheetWrap .verse,#bdPhotoWrap .verse,#bdCelebrate .verse{font-size:15px;color:var(--bd-soft);margin:14px 0 2px;line-height:1.6}\n#bdSheetWrap .fromApp,#bdPhotoWrap .fromApp,#bdCelebrate .fromApp{font-size:12px;color:var(--bd-soft);opacity:.9;margin:6px 0 0;line-height:1.5}\n#bdSheetWrap .ghost.small,#bdPhotoWrap .ghost.small,#bdCelebrate .ghost.small{padding:11px 16px;font-size:15px;border-radius:14px;margin-top:10px}\n#bdSheetWrap .photoHint,#bdPhotoWrap .photoHint,#bdCelebrate .photoHint{font-size:12.5px;color:var(--bd-soft);margin:8px 0 0;line-height:1.5}\n#bdSheetWrap .avatar,#bdPhotoWrap .avatar,#bdCelebrate .avatar{width:92px;height:92px;border-radius:50%;margin:2px auto 10px;position:relative;flex:none;\n  background:#FDF3DC;border:2px dashed var(--bd-gold);display:flex;align-items:center;justify-content:center;\n  overflow:hidden;cursor:pointer}\n#bdSheetWrap .avatar.has,#bdPhotoWrap .avatar.has,#bdCelebrate .avatar.has{border:2px solid #fff;box-shadow:0 6px 16px rgba(122,46,46,.18);cursor:default}\n#bdSheetWrap .avatar img,#bdPhotoWrap .avatar img,#bdCelebrate .avatar img{width:100%;height:100%;object-fit:cover;display:block}\n#bdSheetWrap .avatar .ph,#bdPhotoWrap .avatar .ph,#bdCelebrate .avatar .ph{display:flex;flex-direction:column;align-items:center;gap:1px;color:#B98A3E;font-size:11px;font-weight:800}\n#bdSheetWrap .avatar .ph svg,#bdPhotoWrap .avatar .ph svg,#bdCelebrate .avatar .ph svg{width:24px;height:24px}\n#bdSheetWrap .avatar.big,#bdPhotoWrap .avatar.big,#bdCelebrate .avatar.big{width:130px;height:130px;margin:6px auto 4px}\n#bdSheetWrap .linkbtn,#bdPhotoWrap .linkbtn,#bdCelebrate .linkbtn{background:none;border:none;color:var(--bd-soft);font-size:15px;font-weight:700;margin:8px 0 0;width:100%;padding:8px;cursor:pointer}\n#bdSheetWrap .confetti,#bdPhotoWrap .confetti,#bdCelebrate .confetti{position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:1}\n#bdSheetWrap .confetti i,#bdPhotoWrap .confetti i,#bdCelebrate .confetti i{position:absolute;top:-24px;display:block;border-radius:2px;animation:bdfall linear infinite}\n@keyframes bdfall{0%{transform:translateY(-30px) rotate(0deg)}100%{transform:translateY(105vh) rotate(540deg)}}\n#bdCelebrate .nameOverlay span{font-size:24px;padding:8px 18px}#bdSheetWrap{z-index:400}#bdPhotoWrap{z-index:410}#bdCelebrate{z-index:350}\n#bdSheetWrap label{display:block}\n.bdl{list-style:none;margin:6px 0 14px;padding:0}.bdl li{display:flex;justify-content:space-between;align-items:center;padding:14px 16px;margin-bottom:8px;border:1px solid #e5dccd;border-radius:14px;background:#fff;cursor:pointer;font-size:16px}.bdl .val{color:#7a6a5a;font-weight:700}\n#bdCelebrate label.bdLbl,#bdPhotoWrap label.bdLbl{display:block;text-align:center;width:100%;cursor:pointer;-webkit-tap-highlight-color:transparent;font-family:inherit;font-weight:800;border-radius:16px}\n#bdCelebrate label.ghost.small{padding:11px 16px;font-size:15px;border-radius:14px;margin:10px 0 0;background:#fff;color:var(--bd-maroon);border:1.5px solid var(--bd-line)}\n#bdPhotoWrap label.primary{padding:15px;font-size:17px;margin:14px 0 0;background:var(--bd-maroon);color:#fff}\n#bdCardView{position:fixed;inset:0;z-index:500;background:rgba(40,28,22,.9);display:none;flex-direction:column;align-items:center;justify-content:center;padding:14px;direction:rtl;font-family:inherit;color:#fff;text-align:center}\n#bdCardView.on{display:flex}#bdCardView img{max-width:100%;max-height:68vh;border-radius:14px;background:#fff}#bdCardView p{margin:10px 0;font-size:15px;line-height:1.6}#bdCardView a,#bdCardView button{display:block;width:100%;max-width:340px;padding:13px;margin-top:8px;border-radius:14px;border:none;font-size:16px;font-weight:800;font-family:inherit;text-decoration:none;cursor:pointer}#bdCardView a{background:#fff;color:#7A2E2E}#bdCardView button{background:transparent;color:#fff;border:1.5px solid rgba(255,255,255,.5)}#bdToast{position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:520;background:#3B2A20;color:#fff;padding:11px 18px;border-radius:999px;font-size:14px;display:none;font-family:inherit;direction:rtl}";document.head.appendChild(st);var w=document.createElement("div");w.innerHTML="<div id=\"bdRowsBox\" style=\"display:none\"><h3>بيانات عيد الميلاد</h3><ul class=\"bdl\"><li id=\"bdRowName\"><span>الاسم</span><span class=\"val\" id=\"bdRowNameVal\">مش محدد ›</span></li><li id=\"bdRowBirth\"><span>تاريخ الميلاد</span><span class=\"val\" id=\"bdRowBirthVal\">مش محدد ›</span></li><li id=\"bdRowGender\"><span>النوع</span><span class=\"val\" id=\"bdRowGenderVal\">مش محدد ›</span></li><li id=\"bdRowPhoto\"><span>صورتي في الكارت</span><span class=\"val\" id=\"bdRowPhotoVal\">مش مضافة ›</span></li></ul></div><div class=\"sheetWrap\" id=\"bdSheetWrap\">\n  <div class=\"sheet\">\n    <div class=\"grabber\"></div>\n    <h3>بياناتك</h3><button type=\"button\" class=\"bd-x\" id=\"bdX\" aria-label=\"إغلاق\">✕</button>\n    <p class=\"lead\">الاسم وتاريخ الميلاد والنوع، مرة واحدة. التطبيق هيحتفل بيك لوحده كل سنة.</p>\n\n    <label for=\"bdName\">الاسم <span class=\"opt\">(ثنائي على الأقل)</span></label>\n    <input id=\"bdName\" type=\"text\" autocomplete=\"name\" placeholder=\"الاسم الأول والأخير\" />\n    <p class=\"err\" id=\"bdNameErr\">اكتب الاسم ثنائي على الأقل.</p>\n\n    <label>تاريخ الميلاد</label>\n    <div class=\"dateRow\">\n      <select id=\"bdDay\" aria-label=\"اليوم\"></select>\n      <select id=\"bdMonth\" aria-label=\"الشهر\"></select>\n      <select id=\"bdYear\" aria-label=\"السنة\"></select>\n    </div>\n\n    <label>النوع</label>\n    <div class=\"seg\" id=\"bdGender\">\n      <button type=\"button\" data-g=\"m\">ذكر</button>\n      <button type=\"button\" data-g=\"f\">أنثى</button>\n    </div>\n\n    <p class=\"mini\">كل ده بيتحفظ على موبايلك بس. مفيش سيرفر ومحدش بيشوفه.</p>\n    <button class=\"primary\" id=\"bdSave\" disabled>احفظ</button>\n  </div>\n</div>\n\n<!-- 4) الاحتفال -->\n<div class=\"celebrate\" id=\"bdCelebrate\">\n  <div class=\"confetti\" id=\"bdConfetti\"></div>\n  <div class=\"celebInner\">\n    <div class=\"celebCard\">\n      <div class=\"churchHead\"><span class=\"churchName\"><span>كنيسة مارجرجس</span><span>للأقباط الكاثوليك بجهينة</span></span></div>\n      <p class=\"kicker\">النهاردة عيد ميلادك</p>\n      <h2 class=\"bname\" id=\"bdCelebName\">كل سنة وأنت طيب</h2>\n      <div class=\"videoOuter\">\n        <div class=\"videoWrap\">\n          <video id=\"bdVideo\" src=\"birthday.mp4\" poster=\"birthday-poster.png\" muted loop playsinline autoplay></video>\n          <div class=\"photoScene\" id=\"bdPhotoScene\" aria-hidden=\"true\">\n            <img src=\"birthday-scene.png\" alt=\"\" />\n            <div class=\"photoFrame\" id=\"bdPhotoFrame\"></div>\n          </div>\n          <div class=\"nameOverlay\"><span id=\"bdVideoName\"></span></div>\n        </div>\n      </div>\n      <p class=\"verse\">«يباركك الرب ويحرسك» — عدد 6: 24</p>\n      <p class=\"fromApp\">من ابليكشن الكنيسة</p>\n      <button class=\"primary\" id=\"bdSound\">🔊 اسمع التهنئة</button>\n      <label class=\"ghost small bdLbl\" id=\"bdPhotoBtn\" for=\"bdPhotoInput\">ضيف صورتك 📷</label>\n      <p class=\"photoHint\" id=\"bdPhotoHint\">تقدر تحط صورتك في الكارت — بتتخزن على موبايلك بس.</p>\n      <button class=\"ghost\" id=\"bdShare\">شارك الكارت</button>\n      <button class=\"linkbtn\" id=\"bdClose\">اقفل</button>\n    </div>\n  </div>\n</div>\n<!-- 5) صورة الكارت -->\n<input type=\"file\" accept=\"image/*\" id=\"bdPhotoInput\" style=\"position:absolute;width:1px;height:1px;opacity:0;pointer-events:none\" />\n<div class=\"sheetWrap\" id=\"bdPhotoWrap\">\n  <div class=\"sheet\">\n    <div class=\"grabber\"></div>\n    <h3>صورتك في الكارت</h3>\n    <p class=\"lead\">بتتخزن على موبايلك بس، ومش بتترفع على أي سيرفر.</p>\n    <div class=\"avatar big\" id=\"bdPhotoPreview\"></div>\n    <label class=\"primary bdLbl\" id=\"bdPickPhoto\" for=\"bdPhotoInput\">اختار صورة من المعرض</label>\n    <button class=\"ghost\" id=\"bdRemovePhoto\">امسح الصورة</button>\n  </div>\n</div>\n<div id=\"bdCardView\"><img id=\"bdCardImg\" alt=\"\"/><p>اضغط على الصورة مطولًا واختار «حفظ الصورة»، أو استخدم الزرار.</p><a id=\"bdCardDl\" download=\"birthday-card.jpg\" href=\"#\">نزّل الصورة</a><button type=\"button\" id=\"bdCardX\">اقفل</button></div><div id=\"bdToast\"></div>";while(w.firstChild)document.body.appendChild(w.firstChild);})();
(function () {
  var KEY = 'church_birthday_v2';      /* v2: أي بيانات قديمة بتتمسح والناس بتتسجل من الأول */
  var OLD_KEY = 'church_birthday_v1';
  var MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  var _c = {}; var $ = function (id) { var e = document.getElementById(id); if (e) { _c[id] = e; return e; } return _c[id] || null; };
  var audio = null;

  try { localStorage.removeItem(OLD_KEY); localStorage.removeItem('bdrew_test'); } catch (e) {}

  function read() { try { var r = localStorage.getItem(KEY); return r ? JSON.parse(r) : null; } catch (e) { return null; } }
  function write(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  var state = read() || { name: '', birth: '', voice: '', lastCelebrated: '', edits: 0, rewardYear: '' };
  /* one-time reset: unblocks phones whose day was marked celebrated by a build that never showed the card */
  try { if (state.bdReset !== 'r1') { state.lastCelebrated = ''; state.celebrateShown = ''; state.bdReset = 'r1'; write(state); } } catch (e) {}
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
  function isLocked() { return complete(); }
  function applyLock() {
    var lk = isLocked();
    ['bdDay', 'bdMonth', 'bdYear', 'bdName'].forEach(function (id) { var e = $(id); if (e) e.disabled = lk; });
    var gb = $('bdGender').querySelectorAll('button');
    for (var k = 0; k < gb.length; k++) gb[k].disabled = lk;
    var sv = $('bdSave'); if (sv) { var sc = lk && isBirthdayToday(state.birth); sv.style.display = sc ? '' : (lk ? 'none' : ''); sv.textContent = sc ? 'اعرض كارت عيد الميلاد' : 'حفظ'; }
    var h = $('bdLockHint');
    if (h) h.textContent = lk ? 'بياناتك اتسجّلت ومينفعش تتغيّر.' : 'اختار الاسم وتاريخ الميلاد والنوع بحرص: بتتسجّل مرة واحدة بس ومبتتغيّرش بعد كده.';
  }
  function openSheet() {
    $('bdName').value = state.name || '';
    $('bdName').classList.remove('bad');
    $('bdNameErr').classList.remove('on');
    setPickers(state.birth);
    applyLock();
    pendingGender = state.voice || '';
    paintGender();
    var _de = $('bdDateErr'); if (_de) _de.classList.remove('on');
    $('bdSheetWrap').classList.add('on'); try { var _bx = $('bdX'); if (_bx) _bx.onclick = dismissSheet; } catch (e) {}
    updateSaveState();
  }
  function closeSheet() { $('bdSheetWrap').classList.remove('on'); } function dismissSheet() { try { window.__bdSkip = 1; } catch (e) {} closeSheet(); }

  function paintGender() {
    var segs = $('bdGender').querySelectorAll('button');
    for (var i = 0; i < segs.length; i++) segs[i].classList.toggle('on', segs[i].dataset.g === pendingGender);
  }

  function updateSaveState() {
    var y = $('bdYear').value;
    var yearOk = !!y && +y >= 1900 && +y <= new Date().getFullYear();
    var ok = nameOk($('bdName').value) && !!$('bdDay').value && !!$('bdMonth').value && yearOk && !!pendingGender;
    $('bdSave').disabled = (isLocked() && isBirthdayToday(state.birth)) ? false : (!ok || isLocked());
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
    var b = e.target.closest('button'); if (!b || isLocked()) return;
    pendingGender = b.dataset.g;
    paintGender(); updateSaveState();
  });

  /* ---- the birthday date is written once and may be changed once ---- */
  function canSetBirth(prev, next) {
    if (!prev) return true;                       /* first time */
    if (prev === next) return true;               /* nothing changed */
    return (state.edits || 0) < 1;                /* exactly one change allowed */
  }

  /* ---- birthday points: 10 once per calendar year, stamped by year ---- */
  function giveReward() {
    try {
      if (!complete() || !isBirthdayToday(state.birth)) return false;
      var y = String(new Date().getFullYear());
      if (String(state.rewardYear || '') === y) return false;
      var p = parseInt(localStorage.getItem('wq_pts') || '0', 10);
      if (!isFinite(p)) p = 0;
      localStorage.setItem('wq_pts', String(p + 10));
      state.rewardYear = y;
      write(state);
      try { if (window.v44upd) v44upd(); } catch (e) {}
      toast('كل سنة وأنت طيب! اتضافت ١٠ نقاط لرصيدك');
      return true;
    } catch (e) { return false; }
  }

  $('bdSave').addEventListener('click', function () {
    if (isLocked()) { closeSheet(); if (isBirthdayToday(state.birth) && complete()) { try { celebrate(true); } catch (e) {} } return; }
    var d = $('bdDay').value, m = $('bdMonth').value, y = $('bdYear').value;
    var name = ($('bdName').value || '').trim();
    var yearOk = !!y && +y >= 1900 && +y <= new Date().getFullYear();
    if (!nameOk(name) || !d || !m || !yearOk || !pendingGender) { updateSaveState(); return; }
    var nb = y + '-' + m + '-' + d;
    state.name = name;
    state.birth = nb;
    state.voice = pendingGender;
    write(state); closeSheet(); refreshRows();
    if (isBirthdayToday(state.birth)) { try { giveReward(); } catch (e) {} celebrate(true); }
  });

  $('bdSheetWrap').addEventListener('click', function (e) { if (e.target === $('bdSheetWrap')) dismissSheet(); });
  $('bdRowName').addEventListener('click', openSheet);
  $('bdRowBirth').addEventListener('click', openSheet);
  $('bdRowGender').addEventListener('click', openSheet);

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

  /* ---- live animated card + video recording ---- */
  var PAL = ['#E74C3C', '#F1C40F', '#3498DB', '#9B59B6', '#2ECC71', '#FF8AAB', '#FFA726'];
  var CONF = (function () {
    var s = 7; function r() { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }
    var a = []; for (var i = 0; i < 60; i++) a.push({ x: r() * 720, y0: r() * 1340, v: 110 + r() * 150, w: 8 + r() * 7, h: 14 + r() * 10, r: r() * 6.28, rs: (r() - 0.5) * 12, c: PAL[(r() * 7) | 0], ph: r() * 6.28 });
    return a;
  })();
  var SPARK = [[150, 560], [570, 520], [120, 820], [600, 800], [270, 380], [470, 400], [330, 300]];
  var IMC = {};
  function gimg(src) {
    if (!src) return null;
    var e = IMC[src];
    if (!e) { e = IMC[src] = new Image(); e.src = src; }
    return (e.complete && e.naturalWidth) ? e : null;
  }
  function drawAnim(ctx, t, o) {
    var f = o.g === 'f';
    var sc0 = gimg(f ? 'birthday-scene-f.png' : 'birthday-scene.png');
    var ch = o.photo ? null : gimg(f ? 'bd-char-f.png' : 'bd-char-m.png');
    var ph = o.photo ? gimg(o.photo) : null;
    if (!sc0 || (!o.photo && !ch) || (o.photo && !ph)) return false;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.drawImage(sc0, 0, 0, 720, 1280);
    var sway = Math.sin(2 * Math.PI * 0.45 * t) * 7, y, k, dx;
    for (y = 360; y < 1130; y += 6) {
      k = Math.pow((1130 - y) / 770, 1.4); dx = sway * k;
      ctx.drawImage(sc0, 0, y, 185, 6, dx, y, 185, 6);
      ctx.drawImage(sc0, 535, y, 185, 6, 535 + dx, y, 185, 6);
    }
    var tt = Math.max(0, t - 0.15), pop = Math.min(1, tt / 0.45), pe = 1 - Math.pow(1 - pop, 3);
    var bob = Math.abs(Math.sin(2 * Math.PI * 1.3 * t)) * 14;
    var rot = Math.sin(2 * Math.PI * 0.65 * t) * 2.6 * Math.PI / 180;
    var sq = 1 + 0.018 * Math.sin(2 * Math.PI * 1.3 * t + 1.2);
    var sc = (o.photo ? 0.5 : 0.6) + (o.photo ? 0.5 : 0.4) * pe;
    ctx.save();
    ctx.translate(360, 885 - bob); ctx.rotate(rot); ctx.scale(sc, sc * sq); ctx.translate(-360, -885);
    if (o.photo) {
      var R = 150, cx = 360, cy = 600;
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, cy, R + 12, 0, 6.2832); ctx.fill();
      ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.2832); ctx.clip();
      var s = Math.min(ph.naturalWidth, ph.naturalHeight);
      ctx.drawImage(ph, (ph.naturalWidth - s) / 2, (ph.naturalHeight - s) / 2, s, s, cx - R, cy - R, 2 * R, 2 * R);
      ctx.restore();
    } else {
      ctx.drawImage(ch, 220, 390, 290, 520);
    }
    ctx.restore();
    ctx.drawImage(sc0, 338, 755, 44, 160, 338, 755, 44, 160);
    var fl = 0.75 + 0.25 * Math.sin(t * 23) + 0.1 * Math.sin(t * 37);
    var gr = ctx.createRadialGradient(360, 782, 2, 360, 782, 44 * fl);
    gr.addColorStop(0, 'rgba(255,214,90,' + (0.5 * fl).toFixed(3) + ')'); gr.addColorStop(1, 'rgba(255,214,90,0)');
    ctx.fillStyle = gr; ctx.fillRect(300, 722, 120, 120);
    var i, c, cy2, cx2, a, w2, h2;
    for (i = 0; i < CONF.length; i++) {
      c = CONF[i]; cy2 = ((c.y0 + c.v * t) % 1360) - 40; cx2 = c.x + 22 * Math.sin(t * 1.7 + c.ph); a = c.r + c.rs * t;
      w2 = c.w / 2 * Math.abs(Math.cos(a * 0.9)) + 2; h2 = c.h / 2;
      ctx.save(); ctx.translate(cx2, cy2); ctx.rotate(a); ctx.fillStyle = c.c; ctx.fillRect(-w2, -h2, w2 * 2, h2 * 2); ctx.restore();
    }
    for (i = 0; i < SPARK.length; i++) {
      var kk = Math.max(0, Math.sin(t * 3.2 + i * 1.3)); if (kk < 0.05) continue;
      var r = 8 + 22 * kk; ctx.fillStyle = 'rgba(255,236,150,' + (0.9 * kk).toFixed(3) + ')'; ctx.beginPath();
      for (var j = 0; j < 8; j++) { var an = j * Math.PI / 4, rr = j % 2 ? r * 0.28 : r; ctx[j ? 'lineTo' : 'moveTo'](SPARK[i][0] + rr * Math.sin(an), SPARK[i][1] - rr * Math.cos(an)); }
      ctx.closePath(); ctx.fill();
    }
    if (o.name) {
      var fs = 46; ctx.direction = 'rtl'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = '800 ' + fs + 'px "Noto Naskh Arabic","Noto Sans Arabic",Tahoma,Arial,sans-serif';
      var tw = ctx.measureText(o.name).width;
      if (tw > 560) { fs = Math.max(26, Math.floor(fs * 560 / tw)); ctx.font = '800 ' + fs + 'px "Noto Naskh Arabic","Noto Sans Arabic",Tahoma,Arial,sans-serif'; tw = ctx.measureText(o.name).width; }
      var pw = tw + 70, ph2 = 78, px = 360 - pw / 2, py = 1155 - ph2 / 2;
      ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(px, py, pw, ph2, 39); else ctx.rect(px, py, pw, ph2);
      ctx.fill(); ctx.fillStyle = '#7A2E2E'; ctx.fillText(o.name, 360, 1157);
    }
    /* two bottom lines: dark title colour, bigger, soft light halo for legibility */
    ctx.direction = 'rtl'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(255,248,235,.95)'; ctx.shadowBlur = 8;
    ctx.fillStyle = '#7A2E2E';
    ctx.font = '700 28px "Noto Naskh Arabic","Noto Sans Arabic",Tahoma,Arial,sans-serif';
    ctx.fillText('«يباركك الرب ويحرسك» — عدد \u20666:24\u2069', 360, 1220);
    ctx.font = '700 24px "Noto Naskh Arabic","Noto Sans Arabic",Tahoma,Arial,sans-serif';
    ctx.fillText('من ابليكشن الكنيسة', 360, 1250);
    ctx.shadowBlur = 0; ctx.shadowColor = 'rgba(0,0,0,0)';
    return true;
  }
  var LIVE = { raf: 0, t0: 0, cv: null };
  function liveOpts() { return { g: greetGender(), photo: state.photo || '', name: state.name || '' }; }
  function startLive() {
    try {
      var wrap = document.querySelector('#bdCelebrate .videoWrap'); if (!wrap) return;
      var cv = document.getElementById('bdLive');
      if (!cv) { cv = document.createElement('canvas'); cv.id = 'bdLive'; cv.width = 720; cv.height = 1280; cv.style.cssText = 'width:100%;height:100%;display:block;background:#F6EBDD'; wrap.insertBefore(cv, wrap.firstChild); }
      LIVE.cv = cv; LIVE.t0 = performance.now();
      cancelAnimationFrame(LIVE.raf);
      var ctx = cv.getContext('2d');
      (function loop() { drawAnim(ctx, (performance.now() - LIVE.t0) / 1000, liveOpts()); LIVE.raf = requestAnimationFrame(loop); })();
    } catch (e) {
      try { var c = document.getElementById('bdLive'); if (c && c.parentNode) c.parentNode.removeChild(c); } catch (e2) {}
      try { liveFallback(); } catch (e3) {}
    }
  }
  /* static card art when the live canvas cannot start (old WebView / no recording APIs) */
  function liveFallback() {
    var wrap = document.querySelector('#bdCelebrate .videoWrap'); if (!wrap) return;
    if (document.getElementById('bdFallback')) return;
    var im = document.createElement('img');
    im.id = 'bdFallback';
    im.src = state.voice === 'f' ? 'birthday-poster-f.png' : 'birthday-poster.png';
    im.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;display:block;z-index:2';
    wrap.insertBefore(im, wrap.firstChild);
    var ov = wrap.querySelector('.nameOverlay'), nm = document.getElementById('bdVideoName');
    if (ov && nm && state.name) { nm.textContent = state.name; ov.style.display = 'flex'; ov.style.zIndex = '3'; }
  }
  function stopLive() { try { cancelAnimationFrame(LIVE.raf); } catch (e) {} }

  /* ---- spoken name clip (from the name bank) ---- */
  function normName(s) {
    s = (s || '').replace(/[\u064B-\u0652\u0670\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').toLowerCase().replace(/['\u2019`\-\.]/g, '').trim();
    var w = s.split(/\s+/); var k = w[0] || '';
    if (k === 'عبد' && w[1]) k = k + w[1];
    return k;
  }
  var NIDX = null;
  function ensureIdx() {
    return Promise.resolve(NIDX || fetch('bdn-index.json').then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; })).then(function (ix) { NIDX = ix; return ix; });
  }
  function greetGender() {
    try {
      var ix = NIDX;
      if (ix && ix.male && ix.female) {
        var k = normName(state.name || '');
        if (k) { var inM = !!ix.male[k], inF = !!ix.female[k]; if (inM && !inF) return 'm'; if (inF && !inM) return 'f'; }
      }
    } catch (e) {}
    return state.voice === 'f' ? 'f' : 'm';
  }
  function greetText(withName) {
    var f = greetGender() === 'f';
    var s = f ? 'كل سنة وأنتِ طيبة' : 'كل سنة وأنت طيب';
    if (withName && state.name) s += ' يا ' + state.name;
    return s + (f ? '. النهاردة يوم ميلادك وكلنا فرحانين بيكِ. سنة حلوة مع يسوع' : '. النهاردة يوم ميلادك وكلنا فرحانين بيك. سنة حلوة مع يسوع');
  }
  function nameFile() {
    return Promise.resolve(NIDX || fetch('bdn-index.json').then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; })).then(function (ix) {
      NIDX = ix; var gg = greetGender(); var m = ix[gg === 'f' ? 'female' : 'male'] || ix[gg === 'f' ? 'f' : 'm'] || {}; var kk = normName(state.name); if (m[kk]) return m[kk]; if (/^[a-z]+$/.test(kk)) { var fz = function (x) { return x.replace(/ph/g, 'f').replace(/[ck]/g, 'k').replace(/y/g, 'i').replace(/ee|ea/g, 'i').replace(/oo|ou/g, 'u').replace(/(.)\1+/g, '$1').replace(/h/g, ''); }; var F = m.__fz; if (!F) { F = {}; Object.keys(m).forEach(function (q) { if (/^[a-z]+$/.test(q) && !F[fz(q)]) F[fz(q)] = m[q]; }); try { Object.defineProperty(m, '__fz', { value: F }); } catch (e) {} } return F[fz(kk)] || null; } return null;
    });
  }
  var nameAudio = null;
  /* the name bank is loaded when the page opens, never inside the tap: the tap itself must start sound */
  try { ensureIdx(); } catch (e) {}
  function hintAudio() {
    try {
      var w = document.querySelector('#bdCelebrate') || document.body;
      var el = document.getElementById('bdAudioHint');
      if (!el) {
        el = document.createElement('div'); el.id = 'bdAudioHint';
        el.style.cssText = 'position:absolute;left:0;right:0;bottom:12px;z-index:9;text-align:center;font:600 13px/1.5 system-ui,sans-serif;color:#fff;background:rgba(0,0,0,.62);padding:8px 10px;border-radius:10px;margin:0 10px';
        el.textContent = 'الصوت مش شغال. دوس على الكارت تاني عشان تسمع الرسالة.';
        w.appendChild(el);
      }
      el.style.display = 'block';
      setTimeout(function () { try { el.style.display = 'none'; } catch (e) {} }, 6000);
    } catch (e) {}
  }
  function playGreeting() {
    try {
      if (audio) { audio.pause(); audio = null; }
      if (nameAudio) { nameAudio.pause(); nameAudio = null; }
      /* runs synchronously inside the tap so the browser keeps the gesture: no fetch before play */
      var g = new Audio(greetGender() === 'f' ? 'birthday-female.mp3?v=2' : 'birthday-male.mp3?v=2');
      try { g.preload = 'auto'; } catch (e) {}
      audio = g;
      var started = false;
      var startG = function () {
        if (started) return; started = true;
        var p = g.play();
        if (p && p.catch) p.catch(function () { hintAudio(); });
        setTimeout(function () { try { if (audio === g && g.paused) hintAudio(); } catch (e) {} }, 1200);
      };
      var fn = null;
      try {
        if (NIDX) {
          var gg = greetGender(); var m = NIDX[gg === 'f' ? 'female' : 'male'] || NIDX[gg === 'f' ? 'f' : 'm'] || {};
          var kk = normName(state.name); fn = m[kk] || null;
          if (!fn && /^[a-z]+$/.test(kk) && m.__fz) fn = m.__fz[kk] || null;
        }
      } catch (e) {}
      if (!fn) { startG(); return; }
      var n = new Audio(fn); nameAudio = n;
      n.onended = function () { setTimeout(function () { if (audio === g) startG(); }, 120); };
      n.onerror = function () { if (audio === g) startG(); };
      var p1 = n.play();
      if (p1 && p1.catch) p1.catch(function () { if (audio === g) startG(); });
    } catch (e) { hintAudio(); }
  }

  /* ---- record the animated card as an mp4 with sound ---- */
  function mp4Mime() {
    try {
      if (!window.MediaRecorder || !MediaRecorder.isTypeSupported) return '';
      var c = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4;codecs=avc1,mp4a.40.2', 'video/mp4;codecs=avc1', 'video/mp4'];
      for (var i = 0; i < c.length; i++) if (MediaRecorder.isTypeSupported(c[i])) return c[i];
    } catch (e) {}
    return '';
  }
  function fetchBuf(u) { return fetch(u).then(function (r) { if (!r.ok) throw new Error('x'); return r.arrayBuffer(); }); }
  function recordVideo() {
    return new Promise(function (resolve, reject) {
      var mime = mp4Mime(); var AC = window.AudioContext || window.webkitAudioContext;
      if (!mime || !AC || !HTMLCanvasElement.prototype.captureStream) return reject(new Error('unsupported'));
      var o = liveOpts(); var ctxA = new AC();
      var vUrl = o.g === 'f' ? 'birthday-female.mp3?v=2' : 'birthday-male.mp3?v=2';
      var pending = [fetchBuf(vUrl)];
      pending.push(nameFile().then(function (fn) { return fn ? fetchBuf(fn).catch(function () { return null; }) : null; }));
      Promise.all(pending).then(function (bufs) {
        var dec = function (b) { return b ? new Promise(function (res, rej) { var p = ctxA.decodeAudioData(b, res, rej); if (p && p.catch) p.catch(rej); }).catch(function () { return null; }) : Promise.resolve(null); };
        return Promise.all([dec(bufs[0]), dec(bufs[1])]);
      }).then(function (ab) {
        return new Promise(function (res, rej) { var n = 0, sc = document.createElement('canvas'); sc.width = 720; sc.height = 1280; var sx = sc.getContext('2d'); (function chk() { if (drawAnim(sx, 0, o)) return res(ab); if (++n > 60) return rej(new Error('img')); setTimeout(chk, 100); })(); });
      }).then(function (ab) {
        var gb = ab[0], nb = ab[1]; if (!gb) throw new Error('audio');
        var t0 = 0.4, gs = nb ? t0 + nb.duration + 0.12 : t0, total = gs + gb.duration + 0.35;
        var cv = document.createElement('canvas'); cv.width = 720; cv.height = 1280; var cx = cv.getContext('2d');
        if (!drawAnim(cx, 0, o)) throw new Error('img');
        var dest = ctxA.createMediaStreamDestination();
        var vs = cv.captureStream(24); var at = dest.stream.getAudioTracks()[0]; if (at) vs.addTrack(at);
        var rec = new MediaRecorder(vs, { mimeType: mime, videoBitsPerSecond: 1200000, audioBitsPerSecond: 96000 });
        var chunks = []; rec.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
        rec.onerror = function () { reject(new Error('rec')); };
        rec.onstop = function () {
          try { ctxA.close(); } catch (e) {}
          var b = new Blob(chunks, { type: 'video/mp4' });
          if (!(b.size > 20000)) return reject(new Error('small'));
          LAST_EXP = total;
          /* report what the recorder actually produced, then repair the header and verify it */
          var dg = { mime: mime, size: b.size, exp: Math.round(total * 100) / 100 };
          probeBoxes(b).then(function (pb) {
            dg.head = pb.head; dg.mvex = pb.mvex; dg.moov = pb.moov;
            return durOf(b);
          }).then(function (r0) {
            dg.durBefore = r0 && isFinite(r0.d) && r0.d > 0 ? Math.round(r0.d * 100) / 100 : (r0 && r0.unknown ? -1 : 0);
            return fixDur(b);
          }).then(function (fx) {
            dg.why = LAST_WHY; dg.samples = LAST_SAMPLES; dg.patched = !!fx;
            LAST_PATCH = fx ? 1 : 0;
            var t = fx || b;
            try { if (fx) { fx.__patched = 1; } else { b.__patched = 0; } } catch (e) {}
            return durOf(t).then(function (r1) {
              dg.durAfter = r1 && isFinite(r1.d) && r1.d > 0 ? Math.round(r1.d * 100) / 100 : (r1 && r1.unknown ? -1 : 0);
              diagSend(dg);
              resolve(t);
            });
          }).catch(function () { dg.why = dg.why || 'flow'; diagSend(dg); resolve(b); });
        };
        var go = function () {
          var base = ctxA.currentTime + 0.05;
          if (nb) { var s1 = ctxA.createBufferSource(); s1.buffer = nb; s1.connect(dest); s1.start(base + t0); }
          var s2 = ctxA.createBufferSource(); s2.buffer = gb; s2.connect(dest); s2.start(base + gs);
          var st = performance.now(); rec.start(500);
          /* timer-driven, no requestAnimationFrame: an old WebView that throttles or drops rAF still records a full clip */
          var tm = setInterval(function () {
            var t = (performance.now() - st) / 1000; try { drawAnim(cx, t, o); } catch (e) {}
            if (t >= total) { clearInterval(tm); try { rec.stop(); } catch (e) { reject(e); } }
          }, 33);
          setTimeout(function () { clearInterval(tm); try { rec.stop(); } catch (e) {} }, (total * 1000) + 1500);
        };
        if (ctxA.state === 'suspended') ctxA.resume().then(go, go); else go();
      }).catch(function (e) { try { ctxA.close(); } catch (x) {} reject(e); });
    });
  }
  /* ---- mp4 duration repair ----
     MediaRecorder writes an mp4 whose mvhd/tkhd/mdhd durations are zero or garbage, so WhatsApp
     reads it as a one-second clip while players that scan samples (Telegram) play it whole.
     The file is non-fragmented, so every sample stays untouched: only a few 32-bit duration
     fields are rewritten, and the values come from the last sample's time in stts, never the clock. */
  function diagSend(o) {
    try {
      var id = '';
      try { id = localStorage.getItem('wq_dev') || localStorage.getItem('wq_devid') || localStorage.getItem('wq_id') || ''; } catch (e) {}
      if (!/^[0-9a-zA-Z_-]{8,40}$/.test(id)) { id = 'bd' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36); try { localStorage.setItem('wq_devid', id); } catch (e) {} }
      fetch('https://church-push.parish-7be0d569.workers.dev/dev/diag', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: id, ua: navigator.userAgent, d: o }), keepalive: true }).catch(function () {});
    } catch (e) {}
  }
  function probeBoxes(b) {
    return b.arrayBuffer().then(function (ab) {
      var u = new Uint8Array(ab), dv = new DataView(ab), n = u.length, head = '', moov = -1, moovEnd = -1, mvex = false;
      for (var i = 0; i < 12 && i < n; i++) head += ('0' + u[i].toString(16)).slice(-2);
      boxWalk(u, dv, 0, n, function (tp, s, e) { if (tp === 'moov') { moov = s; moovEnd = e; } });
      if (moov >= 0) boxWalk(u, dv, moov + 8, moovEnd, function (tp) { if (tp === 'mvex') mvex = true; });
      return { head: head, mvex: mvex, moov: moov >= 0, top: n };
    }).catch(function () { return { head: '', mvex: false, moov: false, top: 0 }; });
  }
  var LAST_EXP = 0, LAST_PATCH = 0, LAST_WHY = '', LAST_SAMPLES = 0;
  function boxWalk(u, dv, start, end, cb) {
    var p = start;
    while (p + 8 <= end) {
      var sz = dv.getUint32(p), tp = String.fromCharCode(u[p + 4], u[p + 5], u[p + 6], u[p + 7]), hdr = 8;
      if (sz === 1) { if (p + 16 > end) return; sz = dv.getUint32(p + 8) * 4294967296 + dv.getUint32(p + 12); hdr = 16; }
      else if (sz === 0) sz = end - p;
      if (sz < hdr || p + sz > end) return;
      cb(tp, p, p + sz, hdr);
      p += sz;
    }
  }
  /* fragmented mp4: MediaRecorder on Chrome/Android writes mvhd duration 0, junk tkhd durations,
     an empty stts and puts the real timing in the trun sample durations of each fragment.
     Sum those per track (tfhd/trex defaults when a fragment carries none) and write mdhd, tkhd, mvhd. */
  function fragPatch(u, dv, moov, moovEnd) {
    var n = u.length, mts = 0, mvhd = -1, mvhdV = 0, mehd = -1, mehdV = 0, trex = {}, traks = [], moofs = [];
    boxWalk(u, dv, 0, n, function (tp, s, e) { if (tp === 'moof') moofs.push([s, e]); });
    boxWalk(u, dv, moov + 8, moovEnd, function (tp, s, e, h) {
      if (tp === 'mvhd') { mvhd = s; mvhdV = u[s + h]; mts = dv.getUint32(s + h + (u[s + h] ? 20 : 12)); }
      else if (tp === 'mvex') boxWalk(u, dv, s + h, e, function (t2, s2, e2, h2) {
        if (t2 === 'mehd') { mehd = s2; mehdV = u[s2 + h2]; }
        else if (t2 === 'trex') { trex[dv.getUint32(s2 + h2 + 4)] = dv.getUint32(s2 + h2 + 12); }
      });
      else if (tp === 'trak') {
        var o = { id: 0, ts: 0, dur: 0, mdhd: -1, mdhdV: 0, tkhd: -1, tkhdV: 0 };
        boxWalk(u, dv, s + h, e, function (t3, s3, e3, h3) {
          if (t3 === 'tkhd') { o.tkhd = s3; o.tkhdV = u[s3 + h3]; o.id = dv.getUint32(s3 + h3 + (u[s3 + h3] ? 20 : 12)); }
          else if (t3 === 'mdia') boxWalk(u, dv, s3 + h3, e3, function (t4, s4, e4, h4) {
            if (t4 === 'mdhd') { o.mdhd = s4; o.mdhdV = u[s4 + h4]; o.ts = dv.getUint32(s4 + h4 + (u[s4 + h4] ? 20 : 12)); }
          });
        });
        traks.push(o);
      }
    });
    if (!mts || !moofs.length) { LAST_WHY = 'nomvhd'; return null; }
    var byId = {};
    for (var i = 0; i < traks.length; i++) if (traks[i].id) byId[traks[i].id] = traks[i];
    for (var mi = 0; mi < moofs.length; mi++) {
      boxWalk(u, dv, moofs[mi][0] + 8, moofs[mi][1], function (tp, s, e, h) {
        if (tp !== 'traf') return;
        var tid = 0, defd = 0, runs = [];
        boxWalk(u, dv, s + h, e, function (t2, s2, e2, h2) {
          if (t2 === 'tfhd') {
            tid = dv.getUint32(s2 + h2 + 4);
            var fl = dv.getUint32(s2 + h2) & 0xffffff, q = s2 + h2 + 8;
            if (fl & 0x01) q += 8;
            if (fl & 0x02) q += 4;
            if (fl & 0x08) defd = dv.getUint32(q);
          } else if (t2 === 'trun') runs.push([s2, h2]);
        });
        var t = byId[tid];
        if (!t) return;
        if (!defd && trex[tid]) defd = trex[tid];
        for (var ri = 0; ri < runs.length; ri++) {
          var s2 = runs[ri][0], h2 = runs[ri][1];
          var fl2 = dv.getUint32(s2 + h2) & 0xffffff;
          var cnt = dv.getUint32(s2 + h2 + 4);
          var q = s2 + h2 + 8;
          if (fl2 & 0x01) q += 4;
          if (fl2 & 0x04) q += 4;
          LAST_SAMPLES += cnt;
          var sum = 0;
          if (fl2 & 0x100) {
            var step = 4 * ((fl2 & 0x200 ? 1 : 0) + (fl2 & 0x400 ? 1 : 0) + (fl2 & 0x800 ? 1 : 0) + 1);
            for (var k = 0; k < cnt && q + k * step + 4 <= n; k++) sum += dv.getUint32(q + k * step);
          } else sum = cnt * defd;
          t.dur += sum;
        }
      });
    }
    var maxMovie = 0;
    for (var ti = 0; ti < traks.length; ti++) {
      var t = traks[ti];
      if (!t.ts || !t.dur) continue;
      if (t.mdhd >= 0) {
        var mo = t.mdhd + 8 + (t.mdhdV ? 24 : 16);
        if (t.mdhdV) { dv.setUint32(mo, Math.floor(t.dur / 4294967296)); dv.setUint32(mo + 4, t.dur >>> 0); }
        else dv.setUint32(mo, t.dur > 4294967295 ? 4294967295 : t.dur);
      }
      var inMovie = Math.round(t.dur * mts / t.ts);
      if (t.tkhd >= 0) {
        var to = t.tkhd + 8 + (t.tkhdV ? 32 : 20);
        if (t.tkhdV) { dv.setUint32(to, Math.floor(inMovie / 4294967296)); dv.setUint32(to + 4, inMovie >>> 0); }
        else dv.setUint32(to, inMovie > 4294967295 ? 4294967295 : inMovie);
      }
      if (inMovie > maxMovie) maxMovie = inMovie;
    }
    if (!maxMovie) { LAST_WHY = 'nodur'; return null; }
    var vo = mvhd + 8 + (mvhdV ? 24 : 16);
    if (mvhdV) { dv.setUint32(vo, Math.floor(maxMovie / 4294967296)); dv.setUint32(vo + 4, maxMovie >>> 0); }
    else dv.setUint32(vo, maxMovie);
    if (mehd >= 0) {
      var eo = mehd + 8 + 4;
      if (mehdV) { dv.setUint32(eo, Math.floor(maxMovie / 4294967296)); dv.setUint32(eo + 4, maxMovie >>> 0); }
      else dv.setUint32(eo, maxMovie);
    }
    LAST_WHY = 'frag';
    return new Blob([u], { type: 'video/mp4' });
  }
  function fixDur(b) {
    if (!b || !b.arrayBuffer) return Promise.resolve(null);
    return b.arrayBuffer().then(function (ab) {
      var u, dv, n, moov = -1, moovEnd = -1, mvex = false;
      try { u = new Uint8Array(ab); dv = new DataView(ab); n = u.length; } catch (e) { return null; }
      boxWalk(u, dv, 0, n, function (tp, s, e) { if (tp === 'moov') { moov = s; moovEnd = e; } });
      if (moov < 0) { LAST_WHY = 'nomov'; return null; }
      var mvhd = -1, mvhdV = 0, mts = 0, traks = [];
      boxWalk(u, dv, moov + 8, moovEnd, function (tp, s, e, h) {
        if (tp === 'mvhd') { mvhd = s; mvhdV = u[s + h]; mts = dv.getUint32(s + h + (u[s + h] ? 20 : 12)); }
        else if (tp === 'mvex') mvex = true;
        else if (tp === 'trak') traks.push([s, e]);
      });
      if (mvex) return fragPatch(u, dv, moov, moovEnd);
      if (mvhd < 0 || !mts) { LAST_WHY = 'nomvhd'; return null; }
      var maxDur = 0, any = false;
      for (var i = 0; i < traks.length; i++) {
        var tkhd = -1, tkhdV = 0, mdhd = -1, mdhdV = 0, mTs = 0, stts = -1, sttsEnd = -1;
        boxWalk(u, dv, traks[i][0] + 8, traks[i][1], function (tp, s, e, h) {
          if (tp === 'tkhd') { tkhd = s; tkhdV = u[s + h]; }
          else if (tp === 'mdia') boxWalk(u, dv, s + h, e, function (t2, s2, e2, h2) {
            if (t2 === 'mdhd') { mdhd = s2; mdhdV = u[s2 + h2]; mTs = dv.getUint32(s2 + h2 + (u[s2 + h2] ? 20 : 12)); }
            else if (t2 === 'minf') boxWalk(u, dv, s2 + h2, e2, function (t3, s3, e3, h3) {
              if (t3 === 'stbl') boxWalk(u, dv, s3 + h3, e3, function (t4, s4, e4) { if (t4 === 'stts') { stts = s4; sttsEnd = e4; } });
            });
          });
        });
        if (mdhd < 0 || !mTs || stts < 0) continue;
        var cnt = dv.getUint32(stts + 12), sum = 0, q = stts + 16;
        for (var j = 0; j < cnt && q + 8 <= sttsEnd; j++, q += 8) sum += dv.getUint32(q) * dv.getUint32(q + 4);
        LAST_SAMPLES += cnt;
        if (!sum) continue;
        any = true;
        var mo = mdhd + 8 + (mdhdV ? 24 : 16);
        if (mdhdV) { dv.setUint32(mo, Math.floor(sum / 4294967296)); dv.setUint32(mo + 4, sum >>> 0); }
        else dv.setUint32(mo, sum > 4294967295 ? 4294967295 : sum);
        var inMovie = Math.round(sum * mts / mTs);
        if (tkhd >= 0) {
          var to = tkhd + 8 + (tkhdV ? 32 : 20);
          if (tkhdV) { dv.setUint32(to, Math.floor(inMovie / 4294967296)); dv.setUint32(to + 4, inMovie >>> 0); }
          else dv.setUint32(to, inMovie > 4294967295 ? 4294967295 : inMovie);
        }
        if (inMovie > maxDur) maxDur = inMovie;
      }
      if (!any || !maxDur) { LAST_WHY = any ? 'nodur' : 'nostts'; return null; }
      var vo = mvhd + 8 + (mvhdV ? 24 : 16);
      if (mvhdV) { dv.setUint32(vo, Math.floor(maxDur / 4294967296)); dv.setUint32(vo + 4, maxDur >>> 0); }
      else dv.setUint32(vo, maxDur > 4294967295 ? 4294967295 : maxDur);
      LAST_WHY = 'ok';
      return new Blob([u], { type: 'video/mp4' });
    }).catch(function () { LAST_WHY = 'err'; return null; });
  }
  /* duration probe: MediaRecorder mp4 often carries no duration header, so seek far to force the real length */
  function durOf(b) {
    return new Promise(function (res) {
      var u = '', v = document.createElement('video'), fin = false;
      var done = function (d, unknown) { if (fin) return; fin = true; try { URL.revokeObjectURL(u); } catch (e) {} res({ d: d, unknown: !!unknown }); };
      try {
        u = URL.createObjectURL(b); v.preload = 'metadata'; v.muted = true; v.src = u;
        v.onloadedmetadata = function () {
          var d = v.duration;
          if (isFinite(d) && d > 0) return done(d, false);
          try { v.currentTime = 1e101; } catch (e) {}
        };
        v.ondurationchange = function () { var d = v.duration; if (isFinite(d) && d > 0) done(d, false); };
        v.onerror = function () { done(0, true); };
        setTimeout(function () { done(isFinite(v.duration) && v.duration > 0 ? v.duration : 0, true); }, 4500);
      } catch (e) { done(0, true); }
    });
  }
  function videoOk(b) {
    return durOf(b).then(function (r) {
      if (!r.unknown) {
        if (r.d < 2) return false;
        /* the repaired header must agree with the recording we just made */
        if (LAST_EXP && Math.abs(r.d - LAST_EXP) > 1.5) return false;
        return true;
      }
      /* duration still unreadable: never share a clip that would show up as one second */
      return false;
    });
  }
  function recordGood() {
    return recordVideo().then(function (b) {
      return videoOk(b).then(function (ok) {
        if (ok) return b;
        return recordVideo().then(function (b2) { return videoOk(b2).then(function (ok2) { if (ok2) return b2; throw new Error('short'); }); });
      });
    });
  }
  var vidBlob = null, vidKey = '', recBusy = false;
  function vKey() { return [state.voice, state.name, (state.photo || '').length, (state.photo || '').slice(-40)].join('|'); }
  function b64of(blob) { return new Promise(function (res, rej) { var r = new FileReader(); r.onload = function () { res(String(r.result).split(',')[1]); }; r.onerror = rej; r.readAsDataURL(blob); }); }
  function shareVideoCard(fallback) {
    if (recBusy) return;
    var nativeOk = !!(window.NativePh && (NativePh.shareVideoWithText || NativePh.shareVideo));
    var webOk = !!(navigator.share && navigator.canShare);
    if (!mp4Mime() || (!nativeOk && !webOk)) return fallback();
    recBusy = true; var btn = $('bdShare'); var old = btn.textContent; btn.disabled = true; btn.textContent = 'بجهز الفيديو… ثواني';
    toast('بجهز الفيديو بالصوت، استنى حوالي ١٠ ثواني');
    var key = vKey();
    var p = (vidBlob && vidKey === key) ? Promise.resolve(vidBlob) : recordGood().then(function (b) { vidBlob = b; vidKey = key; return b; });
    p.then(function (b) {
      if (nativeOk) return b64of(b).then(function (s) { (NativePh.shareVideoWithText?NativePh.shareVideoWithText(s,"كنيسة مارجرجس للأقباط الكاثوليك بجهينة\nتطبيق الكنيسة\nhttps://church-7be0d569.github.io/"):NativePh.shareVideo(s)); });
      var file = new File([b], 'birthday.mp4', { type: 'video/mp4' });
      if (!navigator.canShare({ files: [file] })) throw new Error('nofile');
      return navigator.share({ files: [file], title: 'عيد ميلاد' }).catch(function (err) { if (err && err.name === 'AbortError') return; throw err; });
    }).catch(function () { fallback(); }).then(function () { recBusy = false; btn.disabled = false; btn.textContent = old; });
  }

  var _cssA=document.createElement("style");_cssA.textContent="#bdCelebrate .photoScene,#bdCelebrate #bdPosterImg{display:none!important}#bdCelebrate .videoWrap.hasPhoto{height:min(42vh,470px)}";document.head.appendChild(_cssA);

  function applySkin() {
    try {
      var f = greetGender() === 'f';
      var wrap = document.querySelector('#bdCelebrate .videoWrap'); if (!wrap) return;
      var im = document.getElementById('bdPosterImg');
      if (!im) {
        im = document.createElement('img'); im.id = 'bdPosterImg'; im.alt = '';
        im.style.cssText = 'width:100%;height:100%;object-fit:contain;display:block;background:#F6EBDD';
        wrap.insertBefore(im, wrap.firstChild);
        var vv = document.getElementById('bdVideo'); if (vv) { vv.style.display = 'none'; try { vv.pause(); vv.removeAttribute('src'); vv.removeAttribute('poster'); } catch (e) {} }
      }
      im.src = f ? 'birthday-poster-f.png' : 'birthday-poster.png';
      im.style.display = 'none';
      var si = document.querySelector('#bdCelebrate .photoScene img');
      if (si) si.src = f ? 'birthday-scene-f.png' : 'birthday-scene.png';
    } catch (e) {}
  }

  function celebrate(isReal, nameOverride) {
    var name = nameOverride || state.name || '';
    try { show('bdCelebrate'); } catch (e) {}
    try { $('bdCelebName').textContent = name || greetText(false); } catch (e) {}
    try { ensureIdx().then(function () { if (!name) $('bdCelebName').textContent = greetText(false); }); } catch (e) {}
    try { $('bdVideoName').textContent = name; $('bdVideoName').parentNode.style.display = 'none'; } catch (e) {}
    try { confetti(); } catch (e) {}
    try { refreshPhoto(); } catch (e) {}
    try { prepCard(); } catch (e) {}
    try { applySkin(); } catch (e) {}
    try { startLive(); } catch (e) {}
    try { playGreeting(); } catch (e) {}
    if (isReal) { try { state.lastCelebrated = todayKey(); state.celebrateShown = todayKey(); write(state); } catch (e) {} }
  }

  function closeCelebration() {
    $('bdCelebrate').classList.remove('on');
    try { $('bdVideo').pause(); } catch (e) {}
    stopLive(); try { if (nameAudio) { nameAudio.pause(); nameAudio = null; } } catch (e) {}
    if (audio) { audio.pause(); audio = null; }
  }

  $('bdSound').addEventListener('click', playGreeting);
  $('bdClose').addEventListener('click', closeCelebration);

  /* ---- photo ---- */
  function avatarHTML(photo) {
    if (photo) return '<img src="' + photo + '" alt="" />';
    return '<div class="ph"><svg viewBox="0 0 24 24" fill="none">' +
      '<rect x="3" y="6.5" width="18" height="13" rx="3" stroke="#B98A3E" stroke-width="1.8"/>' +
      '<circle cx="12" cy="13" r="3.4" stroke="#B98A3E" stroke-width="1.8"/>' +
      '<path d="M9 6.5l1.2-2h3.6L15 6.5" stroke="#B98A3E" stroke-width="1.8" stroke-linejoin="round"/>' +
      '</svg><span>صورتك</span></div>';
  }

  function refreshPhoto() {
    var a = $('bdAvatar');
    if (a) {
      a.innerHTML = avatarHTML(state.photo);
      a.classList.toggle('has', !!state.photo);
    }
    var wrap = document.querySelector('.videoWrap');
    if (wrap) wrap.classList.toggle('hasPhoto', !!state.photo);
    var fr = $('bdPhotoFrame');
    if (fr) fr.style.backgroundImage = state.photo ? 'url("' + state.photo + '")' : 'none';
    var pb = $('bdPhotoBtn');
    if (pb) pb.textContent = state.photo ? 'غيّر الصورة' : 'ضيف صورتك 📷';
    var ph = $('bdPhotoHint');
    if (ph) ph.style.display = (!state.photo && !state.photoHint) ? 'block' : 'none';
    $('bdPhotoPreview').innerHTML = avatarHTML(state.photo);
    $('bdPhotoPreview').classList.toggle('has', !!state.photo);
    $('bdRemovePhoto').style.display = state.photo ? 'block' : 'none';
    $('bdRowPhotoVal').textContent = state.photo ? 'مضافة ›' : 'مش مضافة ›';
    applySkin();
  }

  function pickPhoto() { if (window.NativePh && NativePh.pickPhoto) { try { NativePh.pickPhoto(); return; } catch (e) {} } $('bdPhotoInput').click(); }

  $('bdPhotoInput').addEventListener('change', function (e) {
    var f = e.target.files && e.target.files[0];
    if (!f) return;
    var url = URL.createObjectURL(f);
    var img = new Image();
    img.onload = function () {
      var side = Math.min(img.width, img.height);
      var c = document.createElement('canvas');
      c.width = c.height = 512;
      c.getContext('2d').drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, 512, 512);
      state.photo = c.toDataURL('image/jpeg', 0.85);
      write(state); refreshPhoto(); prepCard(); toast('تمام، الصورة اتضافت');
      URL.revokeObjectURL(url);
    };
    img.onerror = function () { URL.revokeObjectURL(url); toast('الصورة دي مش مفتوحة، جرّب صورة تانية'); };
    img.src = url;
    e.target.value = '';
  });

  window.bdNativePhoto = function (d) {
    try {
      if (!d || d.indexOf('data:image') !== 0) { toast('الصورة دي مش مفتوحة، جرّب صورة تانية'); return; }
      state.photo = d; write(state); refreshPhoto(); prepCard(); toast('تمام، الصورة اتضافت'); try { localStorage.removeItem('bd_pend'); } catch (e) {}
      var w = $('bdPhotoWrap'); if (w) w.classList.remove('on');
    } catch (e) {}
  };
  document.addEventListener('click', function (ev) {
    if (!(window.NativePh && NativePh.pickPhoto)) return;
    var t = ev.target;
    while (t && t !== document) {
      if (t.id === 'bdPhotoBtn' || t.id === 'bdPickPhoto') { ev.preventDefault(); ev.stopPropagation(); pickPhoto(); return; }
      t = t.parentNode;
    }
  }, true);

  var av0 = $('bdAvatar');
  if (av0) av0.addEventListener('click', function () { if (!state.photo) pickPhoto(); });
  $('bdRowPhoto').addEventListener('click', function () { $('bdPhotoWrap').classList.add('on'); });
  $('bdRemovePhoto').addEventListener('click', function () {
    state.photo = ''; write(state); refreshPhoto(); prepCard();
    $('bdPhotoWrap').classList.remove('on');
  });

  /* ---- share the card as an image ---- */
  function rr(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function loadImg(src) {
    return new Promise(function (res) {
      if (!src) return res(null);
      var im = new Image();
      im.onload = function () { res(im); };
      im.onerror = function () { res(null); };
      im.src = src;
    });
  }

  function buildCard() {
    var W = 1080, H = 1620;
    var c = document.createElement('canvas');
    c.width = W; c.height = H;
    var ctx = c.getContext('2d');
    var AR = '"Noto Naskh Arabic","Noto Sans Arabic",Tahoma,Arial,sans-serif';
    return Promise.all([loadImg(state.voice === 'f' ? 'birthday-poster-f.png' : 'birthday-poster.png'), loadImg(state.voice === 'f' ? 'birthday-scene-f.png' : 'birthday-scene.png'), loadImg(state.photo)]).then(function (imgs) {
      var poster = imgs[0], scene = imgs[1], photo = imgs[2];
      ctx.fillStyle = '#F6EBDD'; ctx.fillRect(0, 0, W, H);
      rr(ctx, 60, 60, W - 120, H - 120, 54);
      ctx.fillStyle = '#FFFFFF'; ctx.fill();
      ctx.lineWidth = 6; ctx.strokeStyle = '#F0E2C6'; ctx.stroke();

      ctx.textAlign = 'center';
      ctx.direction = 'rtl';
      /* church header: two small right-aligned lines at the top corner (no cross) */
      ctx.textAlign = 'right';
      ctx.fillStyle = '#B08A4C';
      ctx.font = '700 25px ' + AR;
      ctx.fillText('كنيسة مارجرجس', W - 112, 138);
      ctx.fillText('للأقباط الكاثوليك بجهينة', W - 112, 170);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#C9A227';
      ctx.font = '700 34px ' + AR;
      ctx.fillText('النهاردة عيد ميلادك', W / 2, 244);

      var name = state.name || greetText(false);
      var size = 76;
      ctx.font = '700 ' + size + 'px ' + AR;
      while (ctx.measureText(name).width > 900 && size > 40) {
        size -= 4; ctx.font = '700 ' + size + 'px ' + AR;
      }
      ctx.fillStyle = '#7A2E2E';
      ctx.fillText(name, W / 2, 366);

      var shot = photo ? scene : poster;
      if (shot) {
        var pw = 480, ph = pw * shot.height / shot.width;
        if (ph > 900) { ph = 900; pw = ph * shot.width / shot.height; }
        var px = (W - pw) / 2, py = 424;
        ctx.save();
        rr(ctx, px, py, pw, ph, 40); ctx.clip();
        ctx.drawImage(shot, px, py, pw, ph);
        if (photo) {
          var fr = pw * 0.2083, fcx = px + pw / 2, fcy = py + ph * 0.46875;
          ctx.save();
          ctx.beginPath(); ctx.arc(fcx, fcy, fr, 0, Math.PI * 2); ctx.closePath(); ctx.clip();
          ctx.drawImage(photo, fcx - fr, fcy - fr, fr * 2, fr * 2);
          ctx.restore();
          ctx.beginPath(); ctx.arc(fcx, fcy, fr, 0, Math.PI * 2);
          ctx.lineWidth = 10; ctx.strokeStyle = '#FFFFFF'; ctx.stroke();
        }
        ctx.restore();
      }

      ctx.fillStyle = '#8A7461';
      ctx.font = '600 30px ' + AR;
      ctx.fillText('«يباركك الرب ويحرسك» — عدد 6: 24', W / 2, 1400);
      ctx.fillStyle = '#B49B7E';
      ctx.font = '600 24px ' + AR;
      ctx.fillText('من ابليكشن الكنيسة', W / 2, 1462);
      return c;
    });
  }

  var cardBlob = null, cardCv = null, cardUrl = '', prepping = false;
  function toast(t) { var e = $('bdToast'); if (!e) return; e.textContent = t; e.style.display = 'block'; clearTimeout(toast._t); toast._t = setTimeout(function () { e.style.display = 'none'; }, 3500); }
  function prepCard() {
    cardBlob = null; prepping = true;
    return buildCard().then(function (c) {
      cardCv = c;
      return new Promise(function (res) { c.toBlob(function (b) { cardBlob = b; prepping = false; res(b); }, 'image/jpeg', 0.92); });
    }).catch(function () { prepping = false; return null; });
  }
  function showCardView(blob) {
    try { if (cardUrl) URL.revokeObjectURL(cardUrl); } catch (e) {}
    cardUrl = URL.createObjectURL(blob);
    $('bdCardImg').src = cardUrl; $('bdCardDl').href = cardUrl;
    $('bdCardView').classList.add('on');
  }
  $('bdCardX').addEventListener('click', function () { $('bdCardView').classList.remove('on'); });
  function shareCard() { shareVideoCard(shareStill); }
  function shareStill() {
    if (!cardBlob) {
      toast('بجهز الكارت…');
      prepCard().then(function (b) { if (b) showCardView(b); else toast('مقدرتش أجهز الكارت'); });
      return;
    }
    var blob = cardBlob;
    if (window.Native && Native.shareImage && cardCv) {
      try { Native.shareImage(cardCv.toDataURL('image/png').split(',')[1], state.name ? greetText(true) : greetText(false)); return; } catch (e) {}
    }
    var file = null;
    try { file = new File([blob], 'birthday-card.jpg', { type: 'image/jpeg' }); } catch (e) {}
    if (file && navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
      navigator.share({ files: [file], title: 'عيد ميلاد' }).catch(function (err) {
        if (err && err.name === 'AbortError') return;
        showCardView(blob);
      });
      return;
    }
    showCardView(blob);
  }

  $('bdPhotoBtn').addEventListener('click', function () {
    if (!state.photoHint) { state.photoHint = 1; write(state); }
    toast(window.Native ? 'لو معرض الصور مفتحش، افتح الموقع من كروم عشان تضيف صورتك' : 'بفتح معرض الصور…');
  });
  $('bdClose').addEventListener('click', function () {
    if (!state.photoHint) { state.photoHint = 1; write(state); }
  });
  $('bdShare').addEventListener('click', shareCard);

  /* ---- boot ---- */
  buildPickers();
  refreshRows();
  refreshPhoto();
  function rows() {
    var b = document.getElementById('body');
    var box = $('bdRowsBox');
    if (!b || !box || b.contains(box)) return;
    var t = b.querySelector('h2');
    if (!t || t.textContent.replace(/[\u064B-\u0652\u0670]/g, '').indexOf('عداد') < 0) return;
    box.style.display = '';
    var h3 = b.querySelector('h3');
    if (h3) h3.parentNode.insertBefore(box, h3); else b.appendChild(box);
    refreshRows();
  }
  try { var _st = settings; settings = function () { _st.apply(this, arguments); try { rows(); } catch (e) {} }; } catch (e) {}
  (function bdDateErr() {
    var d = $('bdDay'); if (!d) return;
    var p = document.createElement('p'); p.className = 'err'; p.id = 'bdDateErr';
    p.textContent = 'تاريخ الميلاد بيتغير مرة واحدة بس.';
    var hint = document.createElement('p'); hint.id = 'bdLockHint'; hint.style.cssText = 'font-size:13px;color:#8A7461;margin:6px 0';
    var row = d.closest ? d.closest('.dateRow') : null;
    if (row && row.parentNode) { row.parentNode.insertBefore(p, row.nextSibling); row.parentNode.insertBefore(hint, row.nextSibling); } else if (d.parentNode) { d.parentNode.appendChild(p); d.parentNode.appendChild(hint); }
  })();
  function start() {
    giveReward();
    if (isBirthdayToday(state.birth) && complete() && (state.lastCelebrated !== todayKey() || state.celebrateShown !== todayKey())) { celebrate(true); }
    else if (!complete() && !window.__bdSkip) { openSheet(); }
  }
  var tries = 0;
  (function wait() {
    if (document.getElementById('v71o') && tries++ < 400) { setTimeout(wait, 500); return; }
    setTimeout(start, 900);
  })();
  setInterval(function () { if (!complete() && !$('bdSheetWrap').classList.contains('on') && !document.getElementById('v71o') && !window.__bdSkip) openSheet(); }, 4000);

  setInterval(function () { try { var fr = read(); if (fr) state = fr; var bw = $('bdSheetWrap'); if (bw && bw.classList.contains('on')) return; if (document.getElementById('v71o') || document.querySelector('.sg-ok')) return; if (isBirthdayToday(state.birth) && complete() && state.lastCelebrated !== todayKey()) celebrate(true); } catch (e) {} }, 1500);

 window.ChurchBirthday = {
    celebrate: function (n) { celebrate(false, n); },
    isRegistered: function () { return complete(); },
    isBirthdayToday: function () { return isBirthdayToday(state.birth); }
  };
})();


/* sheet close: X button, tap outside, drag down, Android back */
(function () {
  try {
    var ids = ['bdPhotoWrap', 'bdSheetWrap', 'bdCelebrate'];
    var open = null, ignore = 0;
    function g(id) { return document.getElementById(id); }
    function canClose(id) {
      if (id === 'bdSheetWrap') { try { return !!(window.ChurchBirthday && ChurchBirthday.isRegistered()); } catch (e) { return false; } }
      return true;
    }
    function doClose(id) {
      var w = g(id); if (!w || !w.classList.contains('on') || !canClose(id)) return;
      if (id === 'bdCelebrate') { var b = g('bdClose'); if (b) { b.click(); return; } }
      w.classList.remove('on');
    }
    ids.forEach(function (id) {
      var w = g(id); if (!w) return;
      var sh = w.querySelector('.sheet');
      if (id !== 'bdCelebrate' && sh && !sh.querySelector('.bdX')) {
        sh.style.position = 'relative';
        var x = document.createElement('button');
        x.type = 'button'; x.className = 'bdX'; x.setAttribute('aria-label', 'إغلاق'); x.textContent = '✕';
        x.style.cssText = 'position:absolute;top:8px;left:10px;width:38px;height:38px;border-radius:50%;border:none;background:#F3EBDD;color:#7A2E2E;font-size:18px;font-weight:700;line-height:38px;padding:0;cursor:pointer;z-index:2';
        x.addEventListener('click', function (e) { e.stopPropagation(); doClose(id); });
        sh.appendChild(x);
      }
      if (id !== 'bdCelebrate') w.addEventListener('click', function (e) { if (e.target === w) doClose(id); });
      /* drag down */
      if (sh) {
        var y0 = null, dy = 0;
        sh.addEventListener('touchstart', function (e) {
          var r = sh.getBoundingClientRect(), t = e.touches[0];
          y0 = (t.clientY - r.top < 64 && sh.scrollTop <= 0) ? t.clientY : null; dy = 0;
        }, { passive: true });
        sh.addEventListener('touchmove', function (e) {
          if (y0 == null) return;
          dy = e.touches[0].clientY - y0;
          if (dy > 0 && canClose(id)) { sh.style.transition = 'none'; sh.style.transform = 'translateY(' + dy + 'px)'; }
        }, { passive: true });
        sh.addEventListener('touchend', function () {
          if (y0 == null) return;
          sh.style.transition = 'transform .18s'; sh.style.transform = '';
          if (dy > 90) doClose(id);
          y0 = null; dy = 0;
        });
      }
      /* history entry for the back button */
      new MutationObserver(function () {
        var on = w.classList.contains('on');
        if (id === 'bdSheetWrap') { var xb = w.querySelector('.bdX'); if (xb) xb.style.display = canClose(id) ? 'block' : 'none'; }
        if (on && open !== id) {
          open = id;
          try { history.pushState({ bdS: id }, ''); } catch (e) {}
        } else if (!on && open === id) {
          open = null;
          try { if (history.state && history.state.bdS === id) { ignore = 1; history.back(); setTimeout(function () { ignore = 0; }, 300); } } catch (e) {}
        }
      }).observe(w, { attributes: true, attributeFilter: ['class'] });
    });
    window.addEventListener('popstate', function () {
      if (ignore) return;
      if (open) { var id = open; if (canClose(id)) { open = null; var w = g(id); if (id === 'bdCelebrate') { var b = g('bdClose'); if (b) b.click(); } else if (w) w.classList.remove('on'); } else { try { history.pushState({ bdS: id }, ''); } catch (e) {} } }
    });
  } catch (e) {}
})();
