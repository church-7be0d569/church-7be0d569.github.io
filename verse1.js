/* verse1.js — آية اليوم: مصدر واحد للإشعار (٢١ ديسمبر ٢٠٢٦، بيتر: «صلحت دي»)
   الجهاز اللي عنده توكن FCM بيوصله إشعار السيرفر كل يوم ١٠ صباحًا، فبنقفل المنبه المحلي عشان مايبقاش إشعارين.
   الجهاز اللي مالوش توكن بيسيب المنبه المحلي شغال (ونعيد تسليحه لو كان مقفول). */
(function () {
  function hasTok() {
    try {
      var t = window.Native && Native.token ? Native.token() : "";
      return typeof t === "string" && t.length > 20;
    } catch (e) { return false; }
  }
  function apply() {
    try {
      if (!(window.Native && Native.setVerse)) return;
      var tok = hasTok();
      Native.setVerse(!tok, !tok);
      try { window.__vsrc = tok ? "server" : "local"; } catch (e) {}
    } catch (e) {}
  }
  var n = 0;
  function tick() {
    apply();
    n++;
    if (n < 6) setTimeout(tick, 1500);
  }
  try { tick(); } catch (e) {}
  try { document.addEventListener("DOMContentLoaded", apply); } catch (e) {}
  try { window.addEventListener("load", apply); } catch (e) {}
})();
