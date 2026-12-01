/* extras54.js — كود QR للتطبيق: يتولّد داخل الجهاز بدون إنترنت ولا خدمة خارجية */
(function () {
  var URL_APP = 'https://church-7be0d569.github.io/install.html';
  function css() {
    if (document.getElementById('qr-st')) return;
    var s = document.createElement('style');
    s.id = 'qr-st';
    s.textContent = '.qr-ov{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px}'
      + '.qr-b{background:#fffaf3;border-radius:18px;max-width:340px;width:100%;padding:16px;text-align:center}'
      + '.qr-t{font-weight:700;font-size:17px;margin:4px 0 10px}'
      + '.qr-c{display:flex;align-items:center;justify-content:center;background:#fff;padding:10px;border-radius:12px;min-height:280px}'
      + '.qr-c img,.qr-c canvas{width:260px!important;height:260px!important;display:block}'
      + '.qr-s{font-size:12px;opacity:.75;margin:10px 0 0;line-height:1.6}'
      + '.qr-x{margin-top:12px;width:100%;padding:11px;border-radius:12px;border:1px solid #c9b8a8;background:#fff;font:inherit}';
    document.head.appendChild(s);
  }
  function show() {
    css();
    if (document.getElementById('qr-ov')) return;
    var d = document.createElement('div');
    d.className = 'qr-ov';
    d.id = 'qr-ov';
    d.innerHTML = '<div class="qr-b"><div class="qr-t">امسح الكود لتنزيل التطبيق</div>'
      + '<div class="qr-c" id="qr-box"></div>'
      + '<p class="qr-s">افتح الكاميرا على الموبايل التاني وامسح الكود، هيوديك لصفحة تنزيل التطبيق.</p>'
      + '<button class="qr-x" id="qr-x">إغلاق</button></div>';
    document.body.appendChild(d);
    var box = document.getElementById('qr-box');
    try {
      if (!window.QRCode) throw new Error('no lib');
      new QRCode(box, { text: URL_APP, width: 260, height: 260, correctLevel: QRCode.CorrectLevel.M });
    } catch (e) { box.innerHTML = '<p class="qr-s">تعذر توليد الكود على الجهاز ده.</p>'; }
    document.getElementById('qr-x').onclick = function () { d.remove(); };
    d.addEventListener('click', function (e) { if (e.target === d) d.remove(); });
  }
  window.qrApp = show;
  function hook() {
    var st = window.settings;
    if (typeof st !== 'function' || st.__qr) return;
    window.settings = function () {
      st.apply(this, arguments);
      try {
        var b = document.getElementById('body');
        if (!b || b.querySelector('.qr-entry')) return;
        var d = document.createElement('div');
        d.className = 'sub qr-entry';
        d.style.cssText = 'margin:12px 0;padding:12px;border:1px solid #c9b8a8;border-radius:12px;display:flex;align-items:center;justify-content:space-between;cursor:pointer';
        d.innerHTML = '<span>شارك التطبيق</span><span style="opacity:.7">QR</span>';
        d.onclick = show;
        b.appendChild(d);
      } catch (e) {}
    };
    st.__qr = 1;
  }
  var t = 0;
  var iv = setInterval(function () {
    hook();
    if (window.settings && window.settings.__qr) { clearInterval(iv); return; }
    if (++t > 40) clearInterval(iv);
  }, 500);
})();
