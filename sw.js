const V="v23";
const SHELL=["./","index.html","style.css","app.js","manifest.json","icon-192.png","icon-512.png","logo-mark.png","bible.js","content.js","vod.json","quiz.js","extras.js","extras2.js","extras3.js","extras4.js","extras5.js","extras6.js","katameros.js","extras7.js","extras8.js","parish.json","version.json"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// المحتوى (content.js) من الشبكة أولًا ثم النسخة المحفوظة؛ الباقي من النسخة المحفوظة أولًا
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
if(u.pathname.endsWith("/content.js")||u.pathname.endsWith("/parish.json")||u.pathname.endsWith("/version.json")||u.pathname.endsWith("/extras.js")||u.pathname.endsWith("/extras2.js")||u.pathname.endsWith("/extras3.js")||u.pathname.endsWith("/extras4.js")||u.pathname.endsWith("/extras5.js")||u.pathname.endsWith("/extras6.js")||u.pathname.endsWith("/extras7.js")||u.pathname.endsWith("/extras8.js")||u.pathname.endsWith("/katameros.js")||u.pathname.endsWith("/quiz.js")||u.pathname.endsWith("/basil.js")||u.pathname.endsWith("/app.js")||u.pathname.endsWith("/style.css")||u.pathname.endsWith("/")||u.pathname.endsWith("/index.html")){e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)));return}
e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const c=n.clone();caches.open(V).then(x=>x.put(e.request,c));return n})))});

// تنبيه آية اليوم: الإشعار يصل بلا نص، والآية تُختار من vod.json بنفس ترتيب بطاقة الصفحة الرئيسية
self.addEventListener("push",e=>{e.waitUntil((async()=>{let t="آية اليوم",b="افتح التطبيق لقراءة آية اليوم";try{const r=await fetch("vod.json");const v=await r.json();const d=new Date();const n=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)%v.length;t="آية اليوم · "+v[n].r;b=v[n].t}catch(_){}
await self.registration.showNotification(t,{body:b,icon:"icon-192.png",badge:"icon-192.png",tag:"vod",lang:"ar",dir:"rtl",renotify:false})})())});
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(l=>l.length?l[0].focus():clients.openWindow("./")))});
