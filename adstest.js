/* صفحة إعلانات تجريبية - للاختبار فقط (لا تُحمَّل في التطبيق الحقيقي) */
(function () {
  if (window.__adstestOn) return; window.__adstestOn = 1;
  var ADS = [
    { ic: '📚', t: 'مكتبة مارجرجس', s: 'خصم ٢٠٪ على الأدوات المدرسية', cta: 'اعرف أكتر', bg: '#FDF3DC', fg: '#7A2E2E' },
    { ic: '🚌', t: 'رحلة الكنيسة السنوية', s: 'احجز مكانك قبل ١٠ ديسمبر', cta: 'احجز', bg: '#E8F1FB', fg: '#1F4E79' },
    { ic: '🦷', t: 'عيادة النور للأسنان', s: 'كشف مجاني لأعضاء الكنيسة', cta: 'اتصل', bg: '#EAF6EC', fg: '#2E6B3A' },
    { ic: '🥖', t: 'مخبز الحصاد', s: 'طازج كل صباح — توصيل للمنازل', cta: 'اطلب', bg: '#FBEEE6', fg: '#8A4B23' }
  ];
  var st = document.createElement('style');
  st.textContent =
    '#adBar{position:fixed;left:0;right:0;bottom:0;z-index:320;font-family:inherit;direction:rtl;' +
    'background:#fff;border-top:1px solid #E6DDD7;box-shadow:0 -6px 18px rgba(59,42,38,.10);' +
    'padding:6px 10px calc(6px + env(safe-area-inset-bottom));}' +
    '#adBar .adIn{display:flex;align-items:center;gap:10px;max-width:520px;margin:0 auto;min-height:48px}' +
    '#adBar .adIc{width:40px;height:40px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:22px;flex:0 0 auto}' +
    '#adBar .adTx{flex:1;min-width:0;line-height:1.35}' +
    '#adBar .adT{font-size:14.5px;font-weight:800;margin:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '#adBar .adS{font-size:12px;color:#7A6A64;margin:1px 0 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '#adBar .adCta{flex:0 0 auto;border:none;border-radius:10px;padding:9px 13px;font-family:inherit;font-size:13.5px;font-weight:800;cursor:pointer;background:#7A2E2E;color:#fff}' +
    '#adBar .adLbl{position:absolute;top:-9px;right:12px;background:#3B2A26;color:#fff;font-size:10px;font-weight:700;border-radius:999px;padding:2px 8px;letter-spacing:.2px}' +
    '#adBar .adTest{position:absolute;top:-9px;left:12px;background:#C9A227;color:#3B2A26;font-size:10px;font-weight:800;border-radius:999px;padding:2px 8px}' +
    'body{padding-bottom:74px!important}' +
    '#adFull{position:fixed;inset:0;z-index:9998;background:#fff;display:flex;flex-direction:column;direction:rtl;font-family:inherit}' +
    '#adFull .top{display:flex;align-items:center;justify-content:space-between;padding:10px 14px}' +
    '#adFull .lbl{background:#3B2A26;color:#fff;font-size:11px;font-weight:700;border-radius:999px;padding:3px 10px}' +
    '#adFull .tst{background:#C9A227;color:#3B2A26;font-size:11px;font-weight:800;border-radius:999px;padding:3px 10px}' +
    '#adFull .x{border:none;background:#F1EAE4;color:#3B2A26;font-family:inherit;font-size:14px;font-weight:800;border-radius:999px;padding:9px 14px;cursor:pointer;min-width:64px}' +
    '#adFull .x:disabled{opacity:.55}' +
    '#adFull .hero{flex:1;margin:0 14px;border-radius:22px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:26px 20px;gap:10px}' +
    '#adFull .hero .ic{font-size:74px;line-height:1}' +
    '#adFull .hero h2{margin:6px 0 0;font-size:28px;font-weight:800}' +
    '#adFull .hero p{margin:0;font-size:17px;line-height:1.6;color:#5A4A44}' +
    '#adFull .hero .cta{margin-top:14px;border:none;border-radius:14px;padding:14px 30px;font-family:inherit;font-size:18px;font-weight:800;background:#7A2E2E;color:#fff;cursor:pointer}' +
    '#adFull .foot{padding:12px 16px calc(14px + env(safe-area-inset-bottom));text-align:center;color:#8A7A74;font-size:12px}' +
    '#adToast{position:fixed;left:50%;bottom:86px;transform:translateX(-50%);z-index:330;background:#3B2A26;color:#fff;' +
    'padding:10px 16px;border-radius:999px;font-size:13.5px;display:none;direction:rtl;max-width:88vw;text-align:center}';
  document.head.appendChild(st);

  function interstitial() {
    var a = ADS[0];
    var f = document.createElement('div');
    f.id = 'adFull';
    f.innerHTML = '<div class="top"><span class="tst">نسخة تجريبية</span><span class="lbl">إعلان</span>' +
      '<button class="x" id="adFullX" type="button">اقفل ✕</button></div>' +
      '<div class="hero" id="adFullHero"><div class="ic"></div><h2></h2><p></p><button class="cta" type="button"></button></div>' +
      '<div class="foot">ده إعلان تجريبي بيتعرض عند فتح التطبيق — في النسخة الحقيقية بيتقفل من الزرار</div>';
    document.body.appendChild(f);
    var ic = f.querySelector('.ic'), h = f.querySelector('h2'), pp = f.querySelector('p'), cta = f.querySelector('.cta');
    ic.textContent = a.ic; h.textContent = a.t; h.style.color = a.fg; pp.textContent = a.s; cta.textContent = a.cta;
    f.querySelector('.hero').style.background = a.bg;
    f.addEventListener('click', function (e) { e.preventDefault(); if (e.target.id !== 'adFullX') toast(); });
    var x = f.querySelector('#adFullX');
    x.addEventListener('click', function (ev) { ev.stopPropagation(); f.remove(); });
  }
  setTimeout(interstitial, 700);

  var bar = document.createElement('div');
  bar.id = 'adBar';
  bar.innerHTML = '<span class="adLbl">إعلان</span><span class="adTest">نسخة تجريبية</span>' +
    '<div class="adIn"><div class="adIc" id="adIc"></div>' +
    '<div class="adTx"><p class="adT" id="adT"></p><p class="adS" id="adS"></p></div>' +
    '<button class="adCta" id="adCta" type="button"></button></div>';
  document.body.appendChild(bar);

  var toastEl = document.createElement('div');
  toastEl.id = 'adToast'; toastEl.textContent = 'ده إعلان تجريبي — مش هيوديك لأي مكان';
  document.body.appendChild(toastEl);
  var tt;
  function toast() {
    toastEl.style.display = 'block';
    clearTimeout(tt); tt = setTimeout(function () { toastEl.style.display = 'none'; }, 2200);
  }

  var i = 0;
  function paint() {
    var a = ADS[i % ADS.length];
    var ic = document.getElementById('adIc');
    ic.textContent = a.ic; ic.style.background = a.bg;
    document.getElementById('adT').textContent = a.t;
    document.getElementById('adT').style.color = a.fg;
    document.getElementById('adS').textContent = a.s;
    document.getElementById('adCta').textContent = a.cta;
  }
  paint();
  setInterval(function () { i++; paint(); }, 7000);
  bar.addEventListener('click', function (e) { e.preventDefault(); toast(); });
})();
