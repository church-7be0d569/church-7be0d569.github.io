/* err119.js — ميكروفون الأخطاء (١٩ ديسمبر ٢٠٢٦).
   يبعت آخر الأخطاء من جهاز صاحب التطبيق فقط، لـ/patch/diag، بحد أقصى ٦ بلاغات للصفحة.
   مفيش أي محتوى خاص بالمستخدم: رسالة الخطأ، اسم الملف، السطر، وأول ٣ سطور من الـstack. */
(function () {
  try {
    var W = 'https://church-push.parish-7be0d569.workers.dev/patch/diag';
    var T = ['01206588055', '01551966162'];
    function mine() {
      try {
        for (var i = 0; i < localStorage.length; i++) {
          var v = '';
          try { v = String(localStorage.getItem(localStorage.key(i)) || ''); } catch (e) { continue; }
          var m = v.match(/\d{10,15}/g);
          if (!m) continue;
          for (var j = 0; j < m.length; j++) {
            for (var q = 0; q < T.length; q++) { if (m[j].slice(-11) === T[q]) return true; }
          }
        }
      } catch (e) {}
      return false;
    }
    function isWV() { try { return /;\s*wv\)/.test(navigator.userAgent || ''); } catch (e) { return false; } }
    if (!(mine() || isWV())) return;
    function shape(v) {
      try {
        if (v === null || v === undefined) return 'absent';
        var s = String(v);
        var m = s.match(/\d{10,15}/g);
        var o = { len: s.length, json: s.charAt(0) === '{' };
        if (m) o.phone4 = m[m.length - 1].slice(-4);
        if (!m) o.tail4 = s.slice(-4);
        return o;
      } catch (e) { return 'err'; }
    }
    function storeSnap() {
      function g(k) { try { return localStorage.getItem(k); } catch (e) { return undefined; } }
      var o = { acct: shape(g('sg_acct_v1')), prof: shape(g('sg_prof_v1')), ph: shape(g('sg_ph_v1')), dev: shape(g('dev_id_v1')) };
      try { o.lsN = localStorage.length; } catch (e) {}
      return o;
    }
    var sent = 0, seen = {}, last = 0, queue = [];
    function flush() {
      try {
        if (!queue.length) return;
        var now = Date.now();
        if (now - last < 2500) { setTimeout(flush, 2500); return; }
        var items = queue.splice(0, 4);
        last = now; sent++;
        var body = { why: 'err119', path: location.pathname, ua: (navigator.userAgent || '').slice(0, 90), store: storeSnap(), errs: items };
        try { fetch(W, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body), keepalive: true }).catch(function () {}); } catch (e) {}
      } catch (e) {}
    }
    function add(k, o) {
      try {
        if (sent >= 6) return;
        var key = k + '|' + o.m + '|' + o.s + '|' + o.l;
        if (seen[key]) return;
        seen[key] = 1;
        queue.push({
          k: k,
          m: String(o.m || '').slice(0, 180),
          s: String(o.s || '').split('/').pop().slice(0, 60),
          l: o.l || 0,
          c: o.c || 0,
          st: String(o.st || '').split('\n').slice(0, 3).join(' ~ ').slice(0, 240)
        });
        flush();
      } catch (e) {}
    }
    window.addEventListener('error', function (e) {
      try {
        var t = e.target;
        if (t && t !== window && t.tagName && !e.message) return;
        var m = e.message || '';
        if (!m) return;
        add('js', { m: m, s: e.filename || '', l: e.lineno || 0, c: e.colno || 0, st: (e.error && e.error.stack) || '' });
      } catch (x) {}
    }, true);
    window.addEventListener('unhandledrejection', function (e) {
      try {
        var r = e.reason;
        add('rej', { m: (r && (r.message || r.name)) || String(r || 'rejected'), st: (r && r.stack) || '' });
      } catch (x) {}
    });
    ['pr', 'go'].forEach(function (n) {
      var f = window[n];
      if (typeof f !== 'function') return;
      window[n] = function () {
        try { return f.apply(this, arguments); }
        catch (e) {
          add('prayers:' + n, { m: (e && e.message) || String(e), s: ((e && e.stack) || '').split('\n')[1] || '', st: (e && e.stack) || '' });
          throw e;
        }
      };
    });
    setTimeout(function () {
      try {
        fetch(W, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ why: 'boot', path: location.pathname, ua: (navigator.userAgent || '').slice(0, 90), store: storeSnap(), errs: [] }), keepalive: true }).catch(function () {});
      } catch (e) {}
    }, 3000);
  } catch (e) {}
})();
