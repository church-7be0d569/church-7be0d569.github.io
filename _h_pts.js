// Offline harness: replay the real pts75.js + the real points-sync block from app201.js
// against a fake localStorage and a fake /dev/ping reply. No network, no server writes.
const fs = require('fs');
const vm = require('vm');

function makeCtx(seed) {
  const jar = new Map();
  if (seed !== null) jar.set('wq_pts', String(seed));
  const store = new Map();           // localStorage backing
  if (seed !== null) store.set('wq_pts', String(seed));
  store.set('sg_acct_v1', '01099999991');
  let cookie = '';
  class Storage {
    getItem(k) { return store.has(k) ? store.get(k) : null; }
    setItem(k, v) { store.set(k, String(v)); }
    removeItem(k) { store.delete(k); }
  }
  const ls = new Storage();
  const posts = [];
  const doc = {
    get cookie() { return cookie; },
    set cookie(v) { cookie = v; },
    getElementById() { return null; },
    addEventListener() {}, querySelector() { return null; },
  };
  const win = {
    localStorage: ls,
    document: doc,
    setTimeout, clearTimeout, setInterval: () => 0,
    console,
    fetch: null,
  };
  const ctx = {
    window: win, document: doc, Storage, localStorage: ls,
    setTimeout, clearTimeout, console,
    fetch: null,
  };
  ctx.globalThis = ctx;
  win.window = win;
  // fake network: /dev/ping answers {pt:141}; /dev/pts is recorded, never sent
  const net = function (input, opts) {
    const url = String((input && input.url) || input || '');
    if (/\/dev\/pts/.test(url)) {
      posts.push(opts && opts.body ? opts.body : '');
      return Promise.resolve({ ok: true, clone() { return this; }, json: () => Promise.resolve({ ok: true }) });
    }
    if (/\/dev\/ping/.test(url)) {
      const body = { pt: 141, adj: [] };
      return Promise.resolve({ ok: true, status: 200, clone() { return this; }, json: () => Promise.resolve(body) });
    }
    return Promise.resolve({ ok: true, status: 200, clone() { return this; }, json: () => Promise.resolve({}) });
  };
  win.fetch = net;
  Object.defineProperty(ctx, 'fetch', { get() { return win.fetch; }, set(v) { win.fetch = v; } });
  vm.createContext(ctx);
  return { ctx, store, posts, net };
}

function load(ctx, file) {
  vm.runInContext(fs.readFileSync(file, 'utf8'), ctx, { filename: file });
}

// pull the "play-time points" block out of app201.js verbatim
const app = fs.readFileSync('app201.js', 'utf8');
const a = app.indexOf('/* play-time points');
const b = app.indexOf('})();', a);
const ptsBlock = app.slice(a, b + 5);

async function run(label, ptsFile) {
  const { ctx, store, posts } = makeCtx(100);   // phone has 100, server has 141
  load(ctx, ptsFile);                            // pts75 first (index order)
  vm.runInContext(ptsBlock, ctx, { filename: 'app201-points' });
  // the app's own ping, exactly as app201 sends it
  vm.runInContext(`fetch('https://church-push.parish-7be0d569.workers.dev/dev/ping',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({phone:'01099999991',pts:100}),keepalive:true}).then(r=>r.json()).then(()=>{});`, ctx);
  await new Promise(r => setTimeout(r, 1500));
  const local = store.get('wq_pts');
  let sum = 0;
  posts.forEach(p => { try { sum += JSON.parse(p).d || 0; } catch (e) {} });
  console.log(`${label}: local after load = ${local}, /dev/pts posts = ${posts.length} [${posts.map(p => { try { return JSON.parse(p).d; } catch (e) { return '?'; } }).join(',')}]  -> server would be 141${sum ? (sum > 0 ? '+' : '') + sum : '+0'}`);
}

(async () => {
  fs.writeFileSync('/tmp/pts75_v2.js', require('child_process').execSync('git show 7a6a3ec:pts75.js', { encoding: 'utf8' }));
  await run('pts75 v3 (live now)', 'pts75.js');
  await run('pts75 v2 (what the old worker still serves)', '/tmp/pts75_v2.js');
})();
