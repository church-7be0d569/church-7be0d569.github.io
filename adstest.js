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
    '#adToast{position:fixed;left:50%;bottom:86px;transform:translateX(-50%);z-index:330;background:#3B2A26;color:#fff;' +
    'padding:10px 16px;border-radius:999px;font-size:13.5px;display:none;direction:rtl;max-width:88vw;text-align:center}';
  document.head.appendChild(st);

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
