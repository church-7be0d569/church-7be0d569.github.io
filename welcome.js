/* welcome.js v3 - welcome sound plays only after the details are saved,
   and only on the first open of each calendar day (phone local time).
   Nothing plays on a fresh install before the details screen. */
(function () {
  var SRC = "https://church-7be0d569.github.io/church-media/audio/welcome.ogg";
  var EV = ["touchstart", "touchend", "pointerdown", "pointerup", "mousedown", "mouseup", "click", "keydown"];
  var KA = "sg_acct_v1";
  var KD = "w63_day";
  var A = null, armed = false, done = false, seen = "";

  function g(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function s(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function acct() { return g(KA) || ""; }
  function today() { var d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }

  try {
    A = new Audio(SRC);
    A.preload = "auto";
    A.addEventListener("playing", mark);
    try { A.load(); } catch (e) {}
    window.__wl = A;
  } catch (e) { return; }

  function mark() { done = true; disarm(); s(KD, today()); }
  function disarm() { armed = false; for (var i = 0; i < EV.length; i++) window.removeEventListener(EV[i], first, true); }
  function first() { if (done) return; if (g(KD) === today()) return; try { var p = A.play(); if (p && p.then) p.then(null, function () {}); } catch (e) {} }
  function arm() { if (armed || done) return; armed = true; for (var i = 0; i < EV.length; i++) window.addEventListener(EV[i], first, true); }

  function playToday() {
    if (done) return;
    if (g(KD) === today()) return;
    arm();
    try { var p = A.play(); if (p && p.then) p.then(null, function () {}); } catch (e) {}
  }

  seen = acct();
  if (seen) playToday();

  setInterval(function () {
    var a = acct();
    if (!a) { seen = ""; return; }
    if (a !== seen) { seen = a; playToday(); }
  }, 1000);
})();
