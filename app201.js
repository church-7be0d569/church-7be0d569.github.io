try{if(typeof NAMES==="undefined"){window.NAMES=[];}}catch(e){}
try{if(typeof BIBLE==="undefined"){window.BIBLE=[];}}catch(e){}
/* عدّاد الأجهزة: معرّف عشوائي لكل جهاز + نوع الجهاز والنظام، يُرسل عند فتح التطبيق */
(function(){try{
var k='dev_id_v1';var id='';try{id=localStorage.getItem(k)||''}catch(e){}
if(!/^[0-9a-f-]{20,64}$/i.test(id)){if(window.crypto&&crypto.randomUUID){id=crypto.randomUUID()}else{var h='';for(var i=0;i<24;i++){h+='0123456789abcdef'[Math.floor(Math.random()*16)]}id=h+Date.now().toString(16)}
try{localStorage.setItem(k,id)}catch(e){}}
var info={id:id};
var ua=navigator.userAgent||'';
info.os=/iPhone|iPad/.test(ua)?'iOS':(/Android/.test(ua)?'Android':(/Windows/.test(ua)?'Windows':(/Mac OS/.test(ua)?'macOS':(/Linux/.test(ua)?'Linux':''))));
info.br=window.NativePh?'new':(window.Native?'old':'web');
try{var m=ua.match(/Android[^;)]*;\s*([^;)]+?)(?:\s+Build)?[;)]/);if(m&&m[1]&&!/^(wv|ar_|ar-)/i.test(m[1]))info.model=m[1].trim()}catch(e){}
try{info.phone=localStorage.getItem('sg_acct_v1')||localStorage.getItem('sg_acct_v1')||''}catch(e){}
var send=function(){
try{if(navigator.userAgentData&&navigator.userAgentData.getHighEntropyValues){navigator.userAgentData.getHighEntropyValues(['model','platform','platformVersion']).then(function(h){if(h){if(h.platform)info.os=h.platform;if(h.model)info.model=h.model;if(h.platformVersion)info.osv=h.platformVersion}go()}).catch(go);return}}catch(e){}
go()};
var go=function(){try{
// مزامنة وقت آية اليوم مع المنبه المحلي في الـ APK: كل فتحة مع نت، نقرأ الوقت من السيرفر ونجدوله محليًا
try{var NB=window.Native;if(NB&&typeof NB.token==='function'){var tk=NB.token();if(typeof tk==='string'&&/^[A-Za-z0-9_:.\-]{100,400}$/.test(tk))info.ft=tk;else delete info.ft}}catch(e){}
try{var av=0;if(window.NativePh){if(typeof NativePh.version==='function')av=parseInt(NativePh.version(),10)||0;else if(typeof NativePh.getVersion==='function')av=parseInt(NativePh.getVersion(),10)||0}if(!av&&window.Native&&typeof Native.version==='function')av=parseInt(Native.version(),10)||0;if(av>0&&av<100000)info.v=av;else delete info.v}catch(e){}
try{info.lv='L129'}catch(e){}
try{var pv=localStorage.getItem('wq_pts');if(pv!==null&&/^-?\d{1,6}$/.test(pv))info.pts=parseInt(pv,10);else delete info.pts}catch(e){}
var dn=[];try{dn=JSON.parse(localStorage.getItem('wq_adj_done')||'[]');if(!Array.isArray(dn))dn=[]}catch(e){}
if(dn.length)info.applied=dn.slice(-20);else delete info.applied;
try{var qs=JSON.parse(localStorage.getItem('qst_v1')||'null');if(qs&&typeof qs==='object'&&/^\d{1,6}$/.test(String(+qs.a||0))){info.qs={p:+qs.p||0,a:+qs.a||0,ok:+qs.ok||0,bad:+qs.bad||0}}else delete info.qs}catch(e){}
fetch('https://church-push.parish-7be0d569.workers.dev/dev/ping',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(info),keepalive:true}).then(function(r){return r.json()}).then(function(j){
if(j&&j.ph){try{if(localStorage.getItem('sg_ph_v1')!==j.ph)localStorage.setItem('sg_ph_v1',j.ph);}catch(e){}}if(j&&j.acct===0&&localStorage.getItem('sg_acct_v1')){/* ١٩ ديسمبر: ممنوع مسح التسجيل بسبب رد سيرفر. بنحاول نستعيد بحسب الجهاز، ولو فشل نسيب القيمة زي ما هي. */
try{var _did='';try{_did=localStorage.getItem('dev_id_v1')||''}catch(e){}
if(/^[0-9a-f-]{20,64}$/i.test(_did)){fetch('https://church-push.parish-7be0d569.workers.dev/dev/whoami',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({id:_did})}).then(function(r){return r.json()}).then(function(w){if(w&&w.ph&&/^01[0125]\d{8}$/.test(w.ph)){var _b='';try{_b=(localStorage.getItem('sg_acct_v1')||'')+'|'+(localStorage.getItem('sg_ph_v1')||'')+'|'+(localStorage.getItem('sg_prof_v1')||'')}catch(e){}try{localStorage.setItem('sg_acct_v1',w.ph);localStorage.setItem('sg_ph_v1',w.ph);if(w.prof&&w.prof.name){localStorage.setItem('sg_prof_v1',JSON.stringify({phone:w.ph,name:String(w.prof.name||''),birth:String(w.prof.birth||''),gender:String(w.prof.gender||'')}))}}catch(e){}try{var _a=(localStorage.getItem('sg_acct_v1')||'')+'|'+(localStorage.getItem('sg_ph_v1')||'')+'|'+(localStorage.getItem('sg_prof_v1')||'');if(_a!==_b)location.reload()}catch(e){}}}).catch(function(){})}else{}}catch(e){}return}if(j&&j.gone===1&&localStorage.getItem('sg_acct_v1')){/* ١٩ ديسمبر، أمر بيتر: مفيش أي رد سيرفر يمسح الحساب من الجهاز — أبدًا. بنحاول whoami بالجهاز، ولو رجع رقم بنزامنه؛ ولو فشل مابنعملش أي حاجة ومابنفتحش أي شاشة. */try{var _gd='';try{_gd=localStorage.getItem('dev_id_v1')||''}catch(e){_gd=''}if(/^[0-9a-f-]{20,64}$/i.test(_gd)){fetch('https://church-push.parish-7be0d569.workers.dev/dev/whoami',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({id:_gd})}).then(function(r){return r.json()}).then(function(w){if(w&&w.ph&&/^01[0125]\d{8}$/.test(w.ph)){try{localStorage.setItem('sg_acct_v1',w.ph);localStorage.setItem('sg_ph_v1',w.ph)}catch(e){}}}).catch(function(){})}}catch(e){}return}if(!j||!Array.isArray(j.adj)||!j.adj.length)return;
var d2=[];try{d2=JSON.parse(localStorage.getItem('wq_adj_done')||'[]');if(!Array.isArray(d2))d2=[]}catch(e){}
var n=0,ch=0,sv=0;try{n=parseInt(localStorage.getItem('wq_pts')||'0',10)||0}catch(e){}
j.adj.slice(0,10).forEach(function(x){if(!x||typeof x.id!=='string'||d2.indexOf(x.id)>=0)return;var am=parseInt(x.amount,10)||0;
if(x.type==='reset')n=0;else if(x.type==='bonus'&&am>=1&&am<=1000)n+=am;else if(x.type==='sub'&&am>=1&&am<=1000)n-=am;else return;
if(x.srv)sv=1;d2.push(x.id);ch=1});
if(sv&&typeof j.pt==='number'&&j.pt>-1000000&&j.pt<1000000)n=j.pt;
if(ch){try{window.__ptc={n:'من السيرفر',t:Date.now()}}catch(e){}window.__ptq_off=1;try{localStorage.setItem('wq_pts',String(n));localStorage.setItem('wq_adj_done',JSON.stringify(d2.slice(-50)))}catch(e){}window.__ptq_off=0;
try{if(window.v44upd)v44upd()}catch(e){}
if(!go.__a){go.__a=1;setTimeout(go,1500)}}
}).catch(function(){})}catch(e){}};
send();
}catch(e){}})();
function schedCards(){return SCHED.map(c=>`<div class="tile mass"><b>${c.t}</b>${c.rows?`<table class="sch">${c.rows.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join("")}</tr>`).join("")}</table>`:""}${c.note?`<span class="tag">${c.note}</span>`:""}</div>`).join("")}
const app=document.getElementById("app");
let tab="nt",cur="home";
const $=s=>document.querySelector(s);
const TABS=[["home","الرئيسية"],["bible","الكتاب المقدس"],["khu","الخولاجي"],["lit","القداس"],["rites","الطقوس"],["kiahk","كيهك"],["hym","ترانيم"],["plan","القراءة اليومية"],["ros","المسبحة"],["way","درب الصليب"],["news","أخبار الكنيسة"],["ag","الأجبية"],["year","السنة والأعياد"],["lib","مكتبة"]];
function bar(){return `<nav class="tabs">${TABS.map(t=>`<button class="${cur===t[0]?"on":""}" onclick="go('${t[0]}')">${t[1]}</button>`).join("")}</nav><input id="q" class="q" placeholder="ابحث عن سفر أو صلاة أو طقس" oninput="srch(this.value)"><div id="res"></div>`}
function go(k){if(k==="lib"){libList("lib");return}if(k==="kiahk"){location.assign("tasbeha.html?g=k");return}k==="rd"?rdt():k==="plan"?plan():k==="ros"?ros():k==="way"?way():k==="info"?info():k==="hym"?hyl():k==="home"?home():k==="bible"?books():k==="ag"?agl():k==="news"?nws():lst(k)}
const _nz=x=>(x||"").replace(/[\u064B-\u0652\u0670\u0640]/g,"").replace(/\s+/g," ").trim();const _sc={};const el=(h,k,bare)=>{if(k==="home"&&window.__nh){try{if(k)cur=k;app.innerHTML=(bare?"":bar())+'<div id="body"><div id="h61"></div></div>';setTimeout(function(){try{window.__t79&&window.__t79()}catch(e){}},0);return}catch(e){}}try{window.__b96&&window.__b96(app.innerHTML,window.scrollY)}catch(e){}const y=window.scrollY,t=_nz((app.querySelector("#body h2")||{}).textContent);if(t)_sc[t]=y;if(k)cur=k;app.innerHTML=(bare?"":bar())+`<div id="body">${h}</div>`;try{if(k==="home"&&app.innerHTML.length>200)localStorage.setItem("home_html_v1",app.innerHTML);try{window.gsMount&&window.gsMount()}catch(e){}}catch(e){}const t2=_nz((app.querySelector("#body h2")||{}).textContent);const ty=(t2&&_sc[t2]!=null)?_sc[t2]:0;window.scrollTo(0,ty);try{requestAnimationFrame(function(){window.scrollTo(0,ty)})}catch(e){}};
const back=(a,l)=>`<button class="back" onclick="${a}">← ${l}</button>`;
function srch(v){v=v.trim();const r=$("#res"),b=$("#body");if(!v){r.innerHTML="";b.style.display="";return}
let o=[];BIBLE.forEach((x,i)=>{if(NAMES[i].includes(v))o.push(`<button class="tile" onclick="chs(${i})"><b>${NAMES[i]}</b><span>سفر</span></button>`)});
NEWS.forEach((x,i)=>{if(x.t.includes(v))o.push(`<button class="tile" onclick="nwd(${i})"><b>${x.t}</b><span>أخبار الكنيسة</span></button>`)});
PL.forEach((x,i)=>{if(x[0].includes(v))o.push(`<button class="tile" onclick="pd(${i})"><b>${x[0]}</b><span>صلوات عامة</span></button>`)});
for(const k in SEC)SEC[k].items.forEach((n,j)=>{if(n.includes(v)||SEC[k].t.includes(v))o.push(`<button class="tile" onclick="det('${k}',${j})"><b>${n}</b><span>${SEC[k].t}</span></button>`)});
b.style.display="none";r.innerHTML=o.length?o.slice(0,30).join(""):'<p class="sub">لا توجد نتائج</p>'}
function home(){el(`${vodCard()}${rdHomeTile()}${bdTile()}<button class="tile" onclick="books()"><b>الكتاب المقدس</b><span>٦٦ سفرًا، ترجمة اليسوعية</span><span class="tag">نص حقيقي كامل</span></button>
<button class="tile" onclick="pr()"><b>صلوات عامة</b><span>تسابيح، مزامير، تطويبات، ونصوص من الرسائل</span><span class="tag">من نص اليسوعية</span></button>`+`<button class="tile" onclick="nws()"><b>أخبار الكنيسة</b><span>إعلانات ومواعيد الكنيسة</span></button>`+`<button class="tile" onclick="libList('lib')"><b>مكتبة الكنيسة</b><span>كتب ووثائق كاثوليكية للقراءة</span><span class="tag">جديد</span></button><button class="tile" onclick="agl()"><b>الأجبية</b><span>مزامير وإنجيل كل ساعة، من اليسوعية</span></button>`+Object.keys(SEC).map(k=>`<button class="tile" onclick="lst('${k}')"><b>${SEC[k].t}</b><span>${SEC[k].d}</span></button>`).join(""),"home",1)}
let TK=false,VER="js";try{TK=localStorage.getItem("tk")==="1";VER=localStorage.getItem("ver")==="vd"?"vd":localStorage.getItem("ver")==="on"?"on":"js"}catch(e){}
function BCvd(i,c){try{if(TK&&typeof BTK!=="undefined"&&BTK[i]&&BTK[i][c])return BTK[i][c]}catch(e){}try{return(BIBLE[i]&&BIBLE[i].ch[c])||[]}catch(e){return[]}}
function BC(i,c){const j=jsVerse(i,c);return j?j.v:[]}
function BR(i,c){if(VER==="vd")return BCvd(i,c);if(VER==="on"&&typeof BON!=="undefined")return BON[i][c];const j=jsVerse(i,c);return j?j.v:[]}

/* النص المعتمد في التطبيق: الترجمة اليسوعية. ملاخي ٤ = ملاخي ٣: ١٩-٢٤ بالترقيم الكاثوليكي */
const JALIAS={"38:4":"38:3"};
function jsVerse(i,c){try{if(typeof BJS==="undefined")return null;const k=i+":"+(c+1);if(JALIAS[k]){const x=BJS[JALIAS[k]];return(x&&x.v)?{v:x.v.slice(18),alt:true}:null}const x=BJS[k];return(x&&x.v)?{v:x.v,alt:false}:null}catch(e){return null}}
function SRC(i,c){const j=jsVerse(i,c);return j?j.v:BC(i,c)}
function SRCALT(i,c){const j=jsVerse(i,c);return !!j&&j.alt}function JHD(i,c){if(VER!=="js"||typeof BJS==="undefined")return null;const x=BJS[i+":"+(c+1)];return(x&&x.h)?x.h:null}
function hk(i,c,k){return(VER==="on"?"o":VER==="js"?"j":"")+i+":"+c+":"+k}
const CRED="النسخة المفتوحة الجديدة (Biblica Open New Arabic Version) © ١٩٨٨ ١٩٩٧ ٢٠١٢ Biblica, Inc. مرخصة بترخيص CC BY-SA 4.0. <bdi dir=\"ltr\">The original work by Biblica, Inc. is available for free at www.biblica.com and open.bible</bdi>. يجوز النسخ والمشاركة مع ذكر المصدر، وأي نسخة معدلة تشارك بنفس الترخيص.";
function vb(cb){const q=cb.replace(/'/g,"\\'");return `<div class="seg"><button class="${VER==="js"?"on":""}" onclick="vsw('js','${q}')">اليسوعية</button><button class="${VER==="vd"?"on":""}" onclick="vsw('vd','${q}')">فان دايك</button><button class="${VER==="on"?"on":""}" onclick="vsw('on','${q}')">الترجمة المفتوحة الجديدة</button></div>`+(VER==="vd"?`<button class="tkb ${tkOn()?"on":""}" onclick="tkt('${q}')">التشكيل: ${tkOn()?"مفعّل":"غير مفعّل"}</button><p class="sub tkn">${tkOn()?"نص فان دايك المشكول من eBible.org (ملك عام)":"اضغط لتفعيل النص المشكول (فان دايك، eBible.org، ملك عام)"}</p>`:VER==="js"?`<p class="sub tkn">النص من الترجمة اليسوعية (1882).</p>`:`<p class="sub tkn">${CRED}</p>`)}
function lds(pre,N,cb,msg,ok,fail){const m=document.createElement("div");m.className="note";m.style.cssText="position:fixed;bottom:14px;left:12px;right:12px;z-index:50;box-shadow:0 2px 10px #0003";m.textContent=msg;document.getElementById("app").prepend(m);let k=0;const ld=()=>{if(k===N){ok();return}const sc=document.createElement("script");sc.src=pre+k+".js?v=8";k++;sc.onload=ld;sc.onerror=()=>{m.textContent="تعذر التحميل. تأكد من الاتصال بالإنترنت وحاول مرة أخرى."};document.head.appendChild(sc)};ld()}
const tkOn=()=>TK&&typeof BTK!=="undefined";
function tkt(cb){const want=!tkOn();const done=()=>{TK=want;try{localStorage.setItem("tk",TK?"1":"0")}catch(e){}eval(cb)};
if(!want||typeof BTK!=="undefined"){done();return}
lds("bible_tk",5,cb,"جارٍ تحميل النص المشكول (حوالي ٧ ميجابايت، مرة واحدة)...",()=>{window.BTK=[].concat(...window.BTKP);done()})}
const BJV=53;
/* اليسوعية: السماع بصوت الجهاز (بلا ملفات ولا خطط مدفوعة) — يقرأ نص اليسوعية نفسه كما هو مع تشكيله */
function jsTxt(i,c){const x=(typeof BJS!=="undefined")?BJS[i+":"+(c+1)]:null;if(!x)return [];return x.v.map(t=>t.replace(/\n/g," ").trim())}
var AUDON=true;/* مفتاح صوت الكتاب المقدس: false = مفيش صوت خالص في قسم الكتاب. خليها true يرجّع الشريطين */try{window.AUDON=AUDON}catch(e){}
const JSAUD={1:1,2:1,3:1,4:1,5:1,6:1,7:1,8:1,9:1,10:1,11:1,12:1,13:1,14:1,15:1,16:1,17:1,18:1,19:1,20:1,21:1,22:1,23:1,24:1,25:1,26:1,27:1,28:1};
function jsRateGet(){try{const r=parseFloat(localStorage.getItem("jsrate2"));return r>0?r:1}catch(e){return 1}}
function jsRate(r){try{localStorage.setItem("jsrate2",r)}catch(e){}
const a=document.getElementById("jsa");if(a)a.playbackRate=r;
document.querySelectorAll("[data-jr]").forEach(b=>{b.classList.toggle("on",parseFloat(b.dataset.jr)===r)})}
function jsRateBtns(){const r=jsRateGet();return '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:0;direction:rtl">'+[[0.5,"٠٫٥×"],[0.75,"٠٫٧٥×"],[1,"١×"],[1.25,"١٫٢٥×"],[1.5,"١٫٥×"],[2,"٢×"]].map(x=>'<button data-jr="'+x[0]+'" class="'+(r===x[0]?"on":"")+'" style="padding:4px 0;font-size:12.5px;min-width:0;width:100%" onclick="jsRate('+x[0]+')">'+x[1]+'</button>').join("")+'</div>'}
function jsAudBar(i,c,noAud){try{if(i!==39)return '';const n=(window.JSAUD||JSAUD)[c+1];if(n){return '<div style="display:flex;flex-direction:column;gap:6px;width:100%;flex:1 1 100%;direction:rtl"><button style="width:100%;white-space:nowrap" onclick="jsPlay(1,'+c+')">🔊 اسمع الإصحاح (صوت رجل)</button>'+(noAud?'':'<audio id="jsa" controls preload="none" style="width:100%;margin:0"></audio>'+jsRateBtns())+'</div>'}}catch(e){}
return ''}
function jsPlay(v,c){const a=document.getElementById('jsa');if(!a)return;const f='https://church-7be0d569.github.io/church-media/audio/bible/js/'+(v===1?'m':'f')+'/mat_'+String(c+1).padStart(2,'0')+'.mp3';if(a.dataset.src===f){a.paused?a.play():a.pause();return}a.dataset.src=f;a.src=f;a.playbackRate=jsRateGet();a.onloadedmetadata=function(){this.playbackRate=jsRateGet()};try{a.play().catch(()=>{})}catch(e){}}
function jsSpeak(i,c){try{const parts=jsTxt(i,c);if(!parts.length)return;
if(!("speechSynthesis"in window)){note("الصوت غير متاح على هذا المتصفح.");return}
const vs=speechSynthesis.getVoices();if(vs.length&&!vs.some(v=>/^ar/i.test(v.lang||""))){note("الصوت العربي غير مثبت على هذا الجهاز. ثبّته من إعدادات الهاتف ثم جرّب.");return}
speechSynthesis.cancel();const chunks=[];let buf="";parts.forEach(p=>{if(buf&&(buf+" "+p).length>220){chunks.push(buf);buf=p}else buf=buf?buf+" "+p:p});if(buf)chunks.push(buf);
chunks.forEach(ch=>{const u=new SpeechSynthesisUtterance(ch);u.lang="ar";u.rate=0.85;u.pitch=1;speechSynthesis.speak(u)})}catch(e){note("تعذر تشغيل الصوت.")}}/*نسخة ملف نص اليسوعية: تُزاد مع كل إصحاح جديد*/
function ldJs(cb,quiet){if(typeof BJS!=="undefined"){cb();return}
if(quiet){const sc=document.createElement("script");sc.src="bible_js0.js?v="+BJV;sc.onload=()=>{window.BJS=window.BJS||{};cb()};sc.onerror=()=>{jsFail(cb,true)};document.head.appendChild(sc);return}
const m=document.createElement("div");m.className="note";m.style.cssText="position:fixed;bottom:14px;left:12px;right:12px;z-index:50;box-shadow:0 2px 10px #0003";m.textContent="جارٍ تحميل النص اليسوعي...";document.getElementById("app").prepend(m);const sc=document.createElement("script");sc.src="bible_js0.js?v="+BJV;sc.onload=()=>{m.remove();window.BJS=window.BJS||{};cb()};sc.onerror=()=>{jsFail(cb,false)};document.head.appendChild(sc)}
function jsFail(cb,quiet){try{
window.__bjsFails=(window.__bjsFails||0)+1;
if(window.__bjsFails===1){ldJs(cb,quiet);return}
var m=document.getElementById("bjsnote");
if(!m&&!quiet){m=document.createElement("div");m.id="bjsnote";m.className="note";m.style.cssText="position:fixed;bottom:14px;left:12px;right:12px;z-index:50;box-shadow:0 2px 10px #0003";document.body.appendChild(m)}
if(m)m.textContent="النص اليسوعي بينزل مرة واحدة على التليفون (حوالي ٧ ميجا)، والتنزيل المرة دي ما كملش. اتأكد إن فيه نت وجرّب تاني.";
}catch(e){}}
function vsw(v,cb){const done=()=>{VER=v;try{localStorage.setItem("ver",v)}catch(e){}eval(cb)};
if(v==="js"){ldJs(done);return}
if(v==="vd"||typeof BON!=="undefined"){done();return}
lds("bible_on",6,cb,"جارٍ تحميل الترجمة المفتوحة الجديدة (حوالي ٨ ميجابايت، مرة واحدة)...",()=>{window.BON=[].concat(...window.BONP);done()})}
const JEX=["طوبيا","يهوديت","الحكمة","يشوع بن سيراخ","باروك","المكابيين الأول","المكابيين الثاني"];
const JCH={26:14,28:4,38:3,66:14,67:16,68:19,69:51,70:6,71:16,72:15};
const JORD={ot:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,66,67,16,71,72,17,18,19,20,21,68,69,22,23,24,70,25,26,27,28,29,30,31,32,33,34,35,36,37,38],nt:[39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65]};
function jxn(){try{if(NAMES.length===66)JEX.forEach(n=>NAMES.push(n))}catch(e){}}
function NCH(i){try{return(VER==="js"&&JCH[i])?JCH[i]:(BIBLE[i]?BIBLE[i].ch.length:0)}catch(e){return 0}}
function books(t){bStop();if(t)tab=t;const ot=tab==="ot";jxn();
const b=JORD[ot?"ot":"nt"].map(i=>`<button onclick="chs(${i})"${bkAttr(i)} onpointerdown="bkDown(event,${i})" onpointermove="bkMove(event)" onpointerup="bkUp()" onpointercancel="bkUp()" onpointerleave="bkUp()" oncontextmenu="return false">${NAMES[i]}</button>`).join("");
el(`<div class="seg"><button class="${!ot?"on":""}" onclick="books('nt')">العهد الجديد</button><button class="${ot?"on":""}" onclick="books('ot')">العهد القديم</button></div>${vb("books()")}<div class="grid">${b}</div><p class="sub" style="margin-top:10px">اضغط مطوّل على اسم السفر عشان تحطله علامة أو تشيلها.</p>`,"bible")}

// ---- علامة القراءة: آخر إصحاح اتفتح في كل سفر + لون العلامة (على التليفون) ----
var HCOL={1:{bg:"#fff3cf",bd:"#d4af37",fg:"#6b1f2a"},2:{bg:"#6b1f2a",bd:"#6b1f2a",fg:"#ffffff"},3:{bg:"#cdebcf",bd:"#2f8f4e",fg:"#14532d"},4:{bg:"#cfe3f7",bd:"#2f6f9f",fg:"#123a5a"}};
function HC(){try{var v=parseInt(localStorage.getItem("rd_hc_v1"),10);return (v>=1&&v<=4)?v:1}catch(e){return 1}}
function setHC(v){try{localStorage.setItem("rd_hc_v1",String(v))}catch(e){}}
function RDCH(){try{var o=JSON.parse(localStorage.getItem("rd_ch_v1")||"{}");if(!o||typeof o!=="object")return {};var cur=HC(),ch=false;for(var kk in o){var v=o[kk];if(typeof v==="number"){var t={};t[v]=cur;o[kk]=t;ch=true}}if(ch){try{localStorage.setItem("rd_ch_v1",JSON.stringify(o))}catch(e){}}return o}catch(e){return {}}}
function setRDCH(i,c,v){try{var o=RDCH();var m=(o[i]&&typeof o[i]==="object")?o[i]:{};m[c]=(v>=1&&v<=4)?v:HC();o[i]=m;localStorage.setItem("rd_ch_v1",JSON.stringify(o))}catch(e){}}
function chMark(i,c){try{var o=RDCH();var m=o[i];if(!m||typeof m!=="object")return "";var col=m[c];if(!col)return "";var k2=HCOL[col]||HCOL[1];return ' style="background:'+k2.bg+';border-color:'+k2.bd+';color:'+k2.fg+';font-weight:800"'}catch(e){return ""}}

function chDone(i,c){try{var o=RDCH();var m=o[i];return !!(m&&typeof m==="object"&&m[c])}catch(e){return false}}
function chColor(i,c){try{var o=RDCH();var m=o[i];return (m&&typeof m==="object"&&m[c])?m[c]:0}catch(e){return 0}}
function unsetRDCH(i,c){try{var o=RDCH();if(o[i]&&typeof o[i]==="object"){delete o[i][c];if(!Object.keys(o[i]).length)delete o[i];localStorage.setItem("rd_ch_v1",JSON.stringify(o))}}catch(e){}}
/* الإصحاح في الكتاب المقدس بيتعلّم مقروء بعد ١٢٠ ثانية على الإصحاح المفتوح، واللون بيفضل زي ما هو */
/* v105: علامات القراءة بقت تتبع الحساب بدل الموبايل (قرار بيتر ١٥ ديسمبر) */
function rdPhone(){try{return String(localStorage.getItem("sg_acct_v1")||"").replace(/\D/g,"")}catch(e){return ""}}
function bReadKey(){try{var p=rdPhone();return /^01\d{9}$/.test(p)?("rd_read_v2:"+p):"rd_read_v1"}catch(e){return "rd_read_v1"}}
function bRead(){try{var o=JSON.parse(localStorage.getItem(bReadKey())||"{}");if(!o||typeof o!=="object")o={};
 var p=rdPhone(),own="";try{own=localStorage.getItem("rd_mig_owner")||""}catch(e){}
 if(p&&(!own||own===p)){var L=null;try{L=JSON.parse(localStorage.getItem("rd_read_v1")||"null")}catch(e){}
  if(L&&typeof L==="object"){for(var i in L){var m=L[i];if(!m||typeof m!=="object")continue;var t=o[i]||{};for(var c in m){if(m[c]&&!t[c]){t[c]=1;o[i]=t}}}}}
 return o}catch(e){return {}}}
window.bReadAll=bRead;
window.bReadSet=function(o){try{localStorage.setItem(bReadKey(),JSON.stringify(o||{}))}catch(e){}};
window.bMarkUI=function(i,c){try{if(!document.querySelector('[data-bch="'+i+':'+c+'"]'))return;var t=document.getElementById("brmark");if(t)t.outerHTML='<p class="sub" id="brmark">\u2713 \u0627\u0644\u0625\u0635\u062d\u0627\u062d \u062f\u0647 \u0627\u062a\u0642\u0631\u0623</p>'}catch(e){}};
function bIsRead(i,c){try{var o=bRead();var m=o[i];return !!(m&&typeof m==="object"&&m[c])}catch(e){return false}}
function bSetRead(i,c){try{var o=bRead();var m=(o[i]&&typeof o[i]==="object")?o[i]:{};m[c]=1;o[i]=m;localStorage.setItem(bReadKey(),JSON.stringify(o))}catch(e){}}
var __bRT=null,__bRC="";
function bStop(){try{if(__bRT){clearTimeout(__bRT);__bRT=null}__bRC=""}catch(e){}}
function bStart(i,c){bStop();var key=i+":"+c;__bRC=key;
__bRT=setTimeout(function(){try{
if(__bRC!==key)return;
if(!document.querySelector('[data-bch="'+key+'"]')){__bRC="";return}
if(!bIsRead(i,c))bSetRead(i,c);
var t=document.getElementById("brmark");
if(t)t.outerHTML='<p class="sub" id="brmark">✓ الإصحاح ده اتقرأ</p>';
__bRC="";
}catch(e){}},rdReqBible(i,c+1)*1000)}
function rdDots(i,c){var cur=chColor(i,c);return [1,2,3,4].map(function(v){var k=HCOL[v];var on=(cur===v);return '<button type="button" onclick="markCh('+i+','+c+','+v+')" aria-label="لون '+v+'" style="width:44px;height:44px;border-radius:50%;border:3px solid '+(on?"#6b1f2a":k.bd)+';background:'+k.bg+';color:'+k.fg+';font-weight:900;font-size:18px;line-height:1;display:flex;align-items:center;justify-content:center;padding:0;box-shadow:'+(on?"0 0 0 3px rgba(107,31,42,.16)":"none")+'">'+(on?"✓":"")+'</button>'}).join("")+'<button type="button" onclick="clearCh('+i+','+c+')" aria-label="بدون لون" style="width:44px;height:44px;border-radius:50%;border:3px dashed '+(cur?"#b9a98c":"#6b1f2a")+';background:#fff;color:#7a6a64;font-weight:900;font-size:11px;line-height:1.1;display:flex;align-items:center;justify-content:center;padding:0">بدون</button>'}
function mkInner(i,c){var d=chDone(i,c);var t=d?"الإصحاح "+AN(c+1)+" معلّم. اختار لون تاني تغيّره، أو شيل العلامة.":"دوس على لون تعلّم الإصحاح "+AN(c+1)+" بيه.";
return '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><div style="font-weight:800;color:#6b1f2a;font-size:15px;margin-inline-end:auto">علامة القراءة</div><div style="display:flex;gap:12px">'+rdDots(i,c)+'</div></div><div style="display:flex;align-items:center;gap:10px;margin-top:10px"><div id="rdmkn" style="margin:0;color:#7a6a64;font-size:13px;flex:1;line-height:1.5">'+t+'</div>'+(d?'<button type="button" onclick="clearCh('+i+','+c+')" style="border:1px solid #c98b8b;background:#fff2f2;color:#8b1f1f;font-weight:800;font-size:13px;border-radius:12px;padding:9px 12px;white-space:nowrap">شيل العلامة</button>':'')+'</div>'}
function mkBar(i,c){return '<div id="rdmk" style="margin:12px 0 6px;padding:12px 14px;border:1px solid #e6dcc8;border-radius:16px;background:#fffdf8;color:#3b2a26">'+mkInner(i,c)+'</div>'}
function mkPaint(i,c){var w=$("#rdmk");if(w)w.innerHTML=mkInner(i,c)}
function markCh(i,c,v){var d=chDone(i,c),cur=chColor(i,c);
if(d&&cur===v){mkPaint(i,c);var n0=$("#rdmkn");if(n0)n0.textContent="الإصحاح "+AN(c+1)+" معلّم باللون ده بالفعل.";return}
setRDCH(i,c,v);try{setHC(v)}catch(e){}
mkPaint(i,c);var n=$("#rdmkn");if(n)n.textContent=(d?"اتغيّر لون العلامة.":"اتعلّم الإصحاح "+AN(c+1)+" باللون ده.")+" واللون ده بقى الافتراضي."}
function clearCh(i,c){unsetRDCH(i,c);mkPaint(i,c);var n=$("#rdmkn");if(n)n.textContent="اتشالت العلامة من الإصحاح "+AN(c+1)+"."}
var BKK="rd_bk_v1";
function BKM(){try{var o=JSON.parse(localStorage.getItem(BKK)||"{}");return (o&&typeof o==="object")?o:{}}catch(e){return {}}}
function bkColor(i){var o=BKM();var v=o[i];return (v>=1&&v<=4)?v:0}
function setBK(i,c){try{var o=BKM();if(c>=1&&c<=4)o[i]=c;else delete o[i];localStorage.setItem(BKK,JSON.stringify(o))}catch(e){}}
function bkAttr(i){var c=bkColor(i);if(!c)return "";var k=HCOL[c]||HCOL[1];return ' style="border:3px solid '+k.bd+';box-shadow:0 0 0 3px '+k.bg+';font-weight:800"'}
var __bkt=null,__bkx=0,__bky=0;
function bkDown(e,i){try{clearTimeout(__bkt);var p=e.touches?e.touches[0]:e;__bkx=p.clientX;__bky=p.clientY;__bkt=setTimeout(function(){__bkt=null;bkSheet(i)},550)}catch(x){}}
function bkMove(e){try{if(!__bkt)return;var p=e.touches?e.touches[0]:e;if(Math.abs(p.clientX-__bkx)+Math.abs(p.clientY-__bky)>16){clearTimeout(__bkt);__bkt=null}}catch(x){}}
function bkUp(){try{clearTimeout(__bkt)}catch(x){}__bkt=null}
function bkClose(){var d=document.getElementById("bksh");if(d&&d.parentNode)d.parentNode.removeChild(d)}
function bkSheet(i){window.__bkJust=Date.now();bkClose();var cur=bkColor(i);
var dots=[1,2,3,4].map(function(v){var k=HCOL[v];var on=(cur===v);return '<button type="button" onclick="bkMark('+i+','+v+')" style="width:48px;height:48px;border-radius:50%;border:3px solid '+(on?"#6b1f2a":k.bd)+';background:'+k.bg+';color:'+k.fg+';font-weight:900;font-size:20px;line-height:1;padding:0;display:flex;align-items:center;justify-content:center;box-shadow:'+(on?"0 0 0 3px rgba(107,31,42,.16)":"none")+'">'+(on?"✓":"")+'</button>'}).join("")+'<button type="button" onclick="bkClear('+i+')" aria-label="بدون لون" style="width:48px;height:48px;border-radius:50%;border:3px dashed '+(cur?"#b9a98c":"#6b1f2a")+';background:#fff;color:#7a6a64;font-weight:900;font-size:12px;line-height:1.1;padding:0;display:flex;align-items:center;justify-content:center">بدون</button>';
var d=document.createElement("div");d.id="bksh";
d.style.cssText="position:fixed;top:0;right:0;bottom:0;left:0;z-index:2147483000;background:rgba(20,10,5,.45);display:flex;align-items:flex-end;justify-content:center;direction:rtl";
d.innerHTML='<div style="width:100%;max-width:430px;background:#fffdf8;border-radius:20px 20px 0 0;padding:18px 16px 24px;color:#3b2a26;box-shadow:0 -4px 18px rgba(0,0,0,.25)"><div style="font-weight:800;color:#6b1f2a;font-size:17px">علامة السفر</div><div style="color:#7a6a64;font-size:13px;margin:4px 0 14px">'+NAMES[i]+'</div><div style="display:flex;gap:16px;justify-content:center;margin:4px 0 16px">'+dots+'</div><div style="display:flex;gap:10px"><button type="button" onclick="bkClose()" style="flex:1;border:1px solid #d9cdb8;background:#fff;color:#3b2a26;font-weight:800;font-size:14px;border-radius:14px;padding:12px">إلغاء</button>'+(cur?'<button type="button" onclick="bkClear('+i+')" style="flex:1;border:1px solid #c98b8b;background:#fff2f2;color:#8b1f1f;font-weight:800;font-size:14px;border-radius:14px;padding:12px">شيل علامة السفر</button>':'')+'</div></div>';
d.onclick=function(e){if(e.target===d)bkClose()};
document.body.appendChild(d)}
function bkMark(i,v){setBK(i,v);bkClose();books();window.__bkJust=Date.now()}
function bkClear(i){setBK(i,0);bkClose();books();window.__bkJust=Date.now()}
function chs(i){bStop();if(window.__bkJust&&Date.now()-window.__bkJust<900){window.__bkJust=0;return}jxn();if(i>=66&&VER!=="js"){vsw("js","chs("+i+")");return}el(`${back("books()","الكتاب المقدس")}<h2>${NAMES[i]}</h2><p class="sub">اختر الإصحاح</p>${vb(`chs(${i})`)}<div class="grid ch">${Array.from({length:NCH(i)},(_,c)=>`<button onclick="rd(${i},${c})"${chMark(i,c)}>${c+1}${bIsRead(i,c)?" ✓":""}</button>`).join("")}</div>`,"bible")}
const COL={y:["#fff0a8","أصفر"],g:["#cdebcf","أخضر"],b:["#cfe3f7","أزرق"],p:["#f8d3dc","وردي"],o:["#ffdcb8","برتقالي"],v:["#e3d6f5","بنفسجي"],t:["#c6ece8","تركوازي"],r:["#f7c6c0","أحمر فاتح"],e:["#e0e0e0","رمادي"],l:["#e6f0b5","ليموني"]};
function HL(){try{return JSON.parse(localStorage.getItem("hl1")||"{}")}catch(e){return {}}}
function setHL(k,c){const h=HL();c?h[k]=c:delete h[k];try{localStorage.setItem("hl1",JSON.stringify(h))}catch(e){window.__hl=h}}
let sel=null;
function rd(i,c){jxn();if(VER!=="js"&&(i>=66||c>=BIBLE[i].ch.length)){if(i>=66)vsw("js","rd("+i+","+c+")");else chs(i);return}const v=BR(i,c),h=HL();sel=null;
if(!v){el(`${back(`chs(${i})`,"سفر "+NAMES[i])}<h2>${NAMES[i]} <span class="cn">${c+1}</span></h2>${vb(`rd(${i},${c})`)}${((window.__bjsFails||0)>0||typeof BJS==="undefined"||!Object.keys(window.BJS||{}).length)?`<div class="note">النص اليسوعي بينزل مرة واحدة على التليفون (حوالي ٧ ميجا)، والتنزيل ما كملش. اتأكد إن فيه نت واضغط الزرار.</div><div class="nav"><button onclick="window.__bjsFails=0;ldJs(()=>rd(${i},${c}),false)">جرّب تنزيل النص تاني</button></div>`:`<div class="note">هذا الإصحاح لم يُضف بعد في الترجمة اليسوعية. الإصحاحات تُضاف واحدة واحدة، والنص لا يُستبدل بترجمة أخرى.</div><div class="nav"><button onclick="vsw('vd','rd(${i},${c})')">اقرأه بفان دايك</button></div>`}`,"bible");return}
const jx=(VER==="js"&&typeof BJS!=="undefined")?BJS[i+":"+(c+1)]:null;const jh=JHD(i,c);bStart(i,c);const jcls=VER==="js"?"txt ntk":"txt";const jt=t=>VER==="js"?t.replace(/\n/g,"<br>"):t;
el(`${back(`chs(${i})`,"سفر "+NAMES[i])}<h2 data-bch="${i}:${c}">${NAMES[i]} <span class="cn">${c+1}</span></h2>${bIsRead(i,c)?'<p class="sub" id="brmark">✓ الإصحاح ده اتقرأ</p>':'<span id="brmark"></span>'}<p class="sub">اضغط على آية لتلوينها</p>${vb(`rd(${i},${c})`)}${mkBar(i,c)}${(VER==="js"&&AUDON)?`<div class="nav" id="jsaw">${jsAudBar(i,c)}</div>`:""}<div class="${jcls}">${v.map((t,k)=>{const key=hk(i,c,k),col=h[key];return ((jh&&jh[k])?(Array.isArray(jh[k])?jh[k]:[jh[k]]).map(x=>`<h3 class="gh">${x}</h3>`).join(""):"")+(t?`<p class="v" id="v${k}" style="${col?"background:"+COL[col][0]:""}" onclick="pick(${i},${c},${k})"><span class="vn">${(jx&&jx.n)?jx.n[k]:k+1}</span>${jt(t)}</p><div class="pal" id="p${k}" hidden></div>`:"")}).join("")}${(jx&&jx.p)?`<p class="sub">الآيات ${jx.p} لم تُضف بعد في هذه الترجمة.</p>`:""}</div>${(VER==="js"&&AUDON)?`<div class="nav" id="jsab">${jsAudBar(i,c,1)}</div>`:""}
<div class="nav"><button ${c===0?"disabled":""} onclick="rd(${i},${c-1})">الإصحاح السابق</button><button ${c===NCH(i)-1?"disabled":""} onclick="rd(${i},${c+1})">الإصحاح التالي</button></div>`,"bible")}
function pick(i,c,k){document.querySelectorAll(".pal").forEach(p=>{p.hidden=true;p.innerHTML=""});if(sel===k){sel=null;return}sel=k;const p=$("#p"+k);
p.innerHTML=Object.keys(COL).map(x=>`<button style="background:${COL[x][0]}" onclick="paint(${i},${c},${k},'${x}')">${COL[x][1]}</button>`).join("")+`<button onclick="paint(${i},${c},${k},'')">إزالة التلوين</button>`;p.hidden=false}
function paint(i,c,k,x){setHL(hk(i,c,k),x);const v=$("#v"+k);v.style.background=x?COL[x][0]:"";$("#p"+k).hidden=true;$("#p"+k).innerHTML="";sel=null}
let selP=null;
function pickP(b,c,k){document.querySelectorAll(".pal").forEach(p=>{p.hidden=true;p.innerHTML=""});const kk=b+":"+c+":"+k;if(selP===kk){selP=null;return}selP=kk;const p=$("#pp"+k);if(!p)return;
p.innerHTML=Object.keys(COL).map(x=>`<button style="background:${COL[x][0]}" onclick="paintP(${b},${c},${k},'${x}')">${COL[x][1]}</button>`).join("")+`<button onclick="paintP(${b},${c},${k},'')">إزالة التلوين</button>`;p.hidden=false}
function paintP(b,c,k,x){setHL(hk(b,c-1,k),x);const v=$("#pv"+k);if(v)v.style.background=x?COL[x][0]:"";const q=$("#pp"+k);if(q){q.hidden=true;q.innerHTML=""}selP=null}
function vs(b,c,a,z){return SRC(b,c-1).slice(a-1,z).map((t,k)=>`<p><span class="vn">${a+k}</span>${t}</p>`).join("")}
const PG=[
["تسابيح الكتاب المقدس",[["تسبحة العذراء مريم (النفخة)",41,1,46,55],["تسبحة زكريا",41,1,68,79],["تسبحة سمعان الشيخ",41,2,29,32],["المجد لله في الأعالي",41,2,14,14],["تحية الملاك لمريم",41,1,28,28],["تطويب إليصابات",41,1,42,45],["الصلاة الربية",39,6,9,13],["التطويبات",39,5,3,12],["تسبحة التجسد (فيلبي ٢)",49,2,5,11],["المسيح صورة الله (كولوسي ١)",50,1,15,20],["تسبحة القديسين (رؤيا ٥)",65,5,9,13],["قدوس قدوس قدوس (إشعياء ٦)",22,6,1,4]]],
["مزامير الصباح",[["مزمور ٥",18,5,1,12],["مزمور ٣٠",18,30,1,12],["مزمور ٦٣",18,63,1,11],["مزمور ٩٠",18,90,1,17],["مزمور ٩٢",18,92,1,15]]],
["مزامير المساء",[["مزمور ٤",18,4,1,8],["مزمور ١٤١",18,141,1,10],["مزمور ١٣٤",18,134,1,3],["مزمور ١٣٦",18,136,1,26]]],
["مزامير التوبة",[["مزمور ٥١",18,51,1,19],["مزمور ٣٢",18,32,1,11],["مزمور ١٣٠",18,130,1,8],["مزمور ٦",18,6,1,10],["مزمور ٣٨",18,38,1,22]]],
["مزامير الشكر والتسبيح",[["مزمور ١٠٠",18,100,1,5],["مزمور ١٠٣",18,103,1,22],["مزمور ١٤٨",18,148,1,14],["مزمور ١٥٠",18,150,1,6],["مزمور ٩٥",18,95,1,11],["مزمور ٦٧",18,67,1,7]]],
["مزامير الثقة والرجاء",[["مزمور ٢٣",18,23,1,6],["مزمور ٩١",18,91,1,16],["مزمور ١٢١",18,121,1,8],["مزمور ٢٧",18,27,1,14],["مزمور ٤٦",18,46,1,11],["مزمور ١٣٩",18,139,1,24]]],
["من الرسائل والأناجيل",[["نشيد المحبة (١ كورنثوس ١٣)",45,13,1,13],["في البدء كان الكلمة (يوحنا ١)",42,1,1,14],["لا شيء يفصلنا عن محبة المسيح (رومية ٨)",44,8,31,39],["صلاة بولس لأجل أفسس (أفسس ٣)",48,3,14,21],["الله محبة (١ يوحنا ٤)",61,4,7,12],["ثمر الروح (غلاطية ٥)",47,5,22,25]]]];
const PL=[];PG.forEach((g,gi)=>g[1].forEach(x=>PL.push(x)));
function ref(x){var b=(typeof BIBLE!=="undefined"&&BIBLE)?BIBLE[x[1]]:null;return (NAMES[x[1]]||"")+" "+(x[2])+(x[4]>=x[3]&&!(x[3]===1&&b&&b.ch&&b.ch[x[2]-1]&&x[4]>=b.ch[x[2]-1].length&&0)?": "+(x[3]===x[4]?x[3]:x[3]+"-"+x[4]):"")}
var __prTries=0,__prAdded=0;
function __prList(){if(typeof BIBLE!=="undefined"&&BIBLE&&BIBLE.length){return PG.map(g=>`<h3>${g[0]}</h3>`+g[1].map(x=>{const i=PL.indexOf(x);return `<button class="tile" onclick="pd(${i})"><b>${x[0]}</b><span>${ref(x)}</span></button>`}).join("")).join("")+`<h3>بانتظار صيغة معتمدة</h3><ul class="list"><li><span class="n">•</span><div><strong>السلام عليك يا مريم (الصيغة الكاملة)</strong></div></li><li><span class="n">•</span><div><strong>قانون الإيمان</strong></div></li><li><span class="n">•</span><div><strong>المجد للآب</strong></div></li><li><span class="n">•</span><div><strong>علامة الصليب</strong></div></li></ul>`}__prLoad();return '<div class="note" id="prwait">جارٍ تحميل قائمة الصلوات… الكتب متاحة فوق.</div>'}
function __prLoad(){if(typeof BIBLE!=="undefined"&&BIBLE&&BIBLE.length){try{pr()}catch(e){}return}if(__prAdded)return;if(__prTries>=3){var w=document.getElementById("prwait");if(w)w.innerHTML='تعذّر تحميل قائمة الصلوات. الكتب متاحة فوق. <button class="tkb" onclick="__prTries=0;__prAdded=0;__prLoad()">جرّب تاني</button>';return}__prTries++;__prAdded=1;var sc=document.createElement("script");sc.src="bible.js?v=88&r="+Date.now();sc.onload=function(){setTimeout(function(){__prAdded=0;if(typeof BIBLE!=="undefined"&&BIBLE&&BIBLE.length){try{pr()}catch(e){}}else{__prLoad()}},200)};sc.onerror=function(){__prAdded=0;setTimeout(__prLoad,1200*__prTries)};document.head.appendChild(sc)}
function pr(){el(`<h3 class="gh">نصوص الطقوس</h3><div class="g2"><button class="tile" onclick="libOpen(6,'pray')"><b>كتاب الجنانيز</b><span>نصوص الجناز</span></button><button class="tile" onclick="libOpen(7,'pray')"><b>النصوص المنقّحة لرتبة سر الزواج</b><span>رسالة البطريركية — فبراير ١٩٩٤</span></button><button class="tile" onclick="libOpen(8,'pray')"><b>كتاب طقوس سرّي المعمودية والميرون</b><span>النصوص المنقّحة</span></button></div>`+`${back("home()","الرئيسية")}<h2>صَلَوَاتٌ عَامَّة</h2><div class="note">كل النصوص هنا مأخوذة حرفيًا من الكتاب المقدس (اليسوعية، ملك عام) مع ذكر المرجع.</div>`+__prList(),"home")}


function pd(i){const x=PL[i];el(`${back("pr()","الصلوات")}<h2>${x[0]}</h2><div class="txt">${vs(x[1],x[2],x[3],x[4])}</div><div class="nav"><button ${i===0?"disabled":""} onclick="pd(${i-1})">السابق</button><button ${i===PL.length-1?"disabled":""} onclick="pd(${i+1})">التالي</button></div>`,"home")}

function basil(k){const sec=k==="lit"?"القداس":"الخولاجي";
const h=BAS.map(b=>b[0]==="h"?`<h3>${b[1]}</h3>`:b[0]==="t"?"":b[0]==="r"?`<p class="rub">${b[1]}</p>`:`<div class="bp">${b[1]?`<b>${b[1]}</b>`:""}<div>${b[2].join("<br>")}</div></div>`).join("");
el(`${back(`lst('${k}')`,sec)}<h2>القداس القبطي للقديس باسيليوس الكبير</h2><div class="note">منقول من موقع البطريركية القبطية الكاثوليكية.</div><div class="txt basil">${h}</div><p class="sub">${BASFOOT.replace(/^\[1\]\s*/,"* ")}</p>`,k)}
function agl(){el(`<h2>الأَجْبِيَة</h2><div class="note">المزامير (اليسوعية، ملك عام) والإنجيل لكل ساعة.</div><p class="sub">أرقام المزامير في الأجبية على الترجمة السبعينية، وهنا تُعرض بترقيم اليسوعية (العبري) مع الرقم السبعيني بين قوسين.</p>`+AGH.map((x,i)=>`<button class="tile" onclick="agd(${i})"><b>${x.n}</b><span>${x.ps.length} مزمورًا + إنجيل ${x.gr}</span></button>`).join(""),"ag")}
function psr(p){const r=p[2]?`${NAMES[18]} ${p[1]}: ${p[2]}-${p[3]}`:`${NAMES[18]} ${p[1]}`;return r}
function psb(p){const v=SRC(18,p[1]-1);const a=p[2]?p[2]:1,z=p[3]?p[3]:v.length;return v.slice(a-1,z).map((t,k)=>`<p><span class="vn">${a+k}</span>${t}</p>`).join("")}
function agd(i){const x=AGH[i];
el(`${back("agl()","الأجبية")}<h2>${x.n}</h2><div class="note">نص المزامير والإنجيل: اليسوعية.</div><h3>المزامير</h3>`+x.ps.map(p=>`<h3 class="ph">${psr(p)}${p[0]!==p[1]&&!p[2]?` (سبعينية ${p[0]})`:""}</h3><div class="txt">${psb(p)}</div>`).join("")+`<h3>الإنجيل: ${x.gr}</h3><div class="txt">${x.g.map(g=>vs(g[0],g[1],g[2],g[3])).join("")}</div><div class="nav"><button ${i===0?"disabled":""} onclick="agd(${i-1})">السابق</button><button ${i===AGH.length-1?"disabled":""} onclick="agd(${i+1})">التالي</button></div>`,"ag")}
function nws(){var L=(typeof NEWS!=="undefined"&&NEWS)?NEWS:[];el(`<h2>أَخْبَارُ الكَنِيسَة</h2>`+(L.length?L.map(function(x,i){var raw=String(x.b||"");var t=raw.replace(/<br\s*\/?>/gi,"\n").replace(/<[^>]+>/g,"");var im=x.img?`<img class="nimg" src="${x.img}" alt="" loading="lazy">`:"";return `<button class="ncard${x.img?"":" noimg"}" onclick="nwd(${i})">${im}<span class="nd">${x.d||""}</span><b class="nt">${x.t}</b>${t?`<span class="nb">${raw.replace(/<br\s*\/?>/gi,"\n")}</span>`:""}${t.length>140?`<span class="nm">اقرأ المزيد</span>`:""}</button>`}).join(""):`<div class="note">لا توجد أخبار منشورة بعد.</div>`),"news")}
function nimgs(x){var a=[];if(x.imgs&&x.imgs.length){for(var i=0;i<x.imgs.length&&a.length<10;i++){if(x.imgs[i])a.push(x.imgs[i])}}else if(x.img)a=[x.img];return a}
function narD(n){return String(n).replace(/[0-9]/g,function(c){return"٠١٢٣٤٥٦٧٨٩"[+c]})}
function ncol(x,i){var A=nimgs(x);if(!A.length)return"";if(A.length===1)return`<img src="${A[0]}" alt="" onclick="nview(${i},0)" style="width:100%;border-radius:16px;margin:10px 0;display:block;cursor:pointer">`;var n=Math.min(A.length,5);var cells="";for(var k=0;k<n;k++){cells+=`<div class="ci" onclick="nview(${i},${k})"><img src="${A[k]}" alt="" loading="lazy">${k===4&&A.length>5?`<div class="more">+${narD(A.length-5)}</div>`:""}</div>`}return`<div class="ncoll n${n}">${cells}</div>`}
function nview(ni,ii){var x=NEWS[ni];if(!x)return;var A=nimgs(x);if(!A.length)return;var cur=ii||0;
var v=document.createElement("div");v.className="nviewer";
function rend(){v.innerHTML=`<img src="${A[cur]}" alt=""><button class="nvx" aria-label="إغلاق">✕</button>`+(A.length>1?`<div class="nvc" dir="rtl">${narD(cur+1)} من ${narD(A.length)}</div>`:"")}
rend();document.body.appendChild(v);document.body.style.overflow="hidden";
function cls(){if(v.parentNode)v.parentNode.removeChild(v);document.body.style.overflow=""}
v.onclick=function(e){if(e.target===v||(e.target.classList&&e.target.classList.contains("nvx")))cls()};
var sx=0,sy=0;v.addEventListener("touchstart",function(e){sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
v.addEventListener("touchend",function(e){var dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){if(dx<0&&cur<A.length-1){cur++;rend()}else if(dx>0&&cur>0){cur--;rend()}}},{passive:true})}
function nwd(i){const x=NEWS[i];el(`${back("nws()","الأخبار")}<h2>${x.t}</h2><p class="sub">${x.d}</p>${ncol(x,i)}<div class="txt"><p style="white-space:pre-line">${x.b}</p></div><button class="shr" onclick="shn(${i})"><svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><path d="M8.6 10.6l6.8-4M8.6 13.4l6.8 4"></path></svg>مشاركة الخبر</button><div class="nav"><button ${i===0?"disabled":""} onclick="nwd(${i-1})">الأحدث</button><button ${i===NEWS.length-1?"disabled":""} onclick="nwd(${i+1})">الأقدم</button></div>`,"news")}
function lst(k){if(k==="khu"&&window.KHU79)return khuList();if(k==="kiahk"){location.assign("tasbeha.html?g=k");return}const s=SEC[k];const o=OUT[k];if(o){el(`<h2>${s.t}</h2><div class="note">${OUTN}</div><p class="sub">${o.n}</p>${o.groups.map(g=>`<h3 class="gh">${g.h}</h3><ul class="list">${g.items.map(x=>`<li class="lk"><div><strong>${x[0]}</strong><small>${x[1]}</small></div></li>`).join("")}</ul>${g.note?`<p class="sub">${g.note}</p>`:""}`).join("")}`,k);return}
el(`<h2>${s.t}</h2><ul class="list">${s.items.map((x,n)=>`<li class="lk" onclick="det('${k}',${n})"><span class="n">${n+1}</span><div><strong>${x}</strong><small>${PH}</small></div></li>`).join("")}</ul>`,k)}
function det(k,n){if(k==="khu"&&window.KHU79)return khuUnit(n);if(k==="kiahk"){location.assign("tasbeha.html?g=k");return}if(k==="lit"&&n===0&&BAS.length)return basil(k);if(k==="rites"&&n===0&&typeof sacrList==="function")return sacrList();const s=SEC[k],m=s.items.length;
el(`${back(`lst('${k}')`,s.t)}<h2>${s.items[n]}</h2><p class="sub">${s.t}</p><div class="note">${PH}</div>`+["الكاهن","الشماس","الشعب","ترنيمة"].map(r=>`<div class="step"><b>${r}</b><span>${PH}</span></div>`).join("")+`<div class="nav"><button ${n===0?"disabled":""} onclick="det('${k}',${n-1})">السابق</button><button ${n===m-1?"disabled":""} onclick="det('${k}',${n+1})">التالي</button></div>`,k)}
const HY=[["تسبحة العذراء (ماجنيفيكات)",41,1,46,55,"لوقا ١: ٤٦-٥٥"],["تسبحة زكريا (بندكتوس)",41,1,68,79,"لوقا ١: ٦٨-٧٩"],["تسبحة سمعان الشيخ",41,2,29,32,"لوقا ٢: ٢٩-٣٢"],["تسبحة الملائكة (المجد لله)",41,2,14,14,"لوقا ٢: ١٤"],["تسبحة موسى",1,15,1,19,"الخروج ١٥: ١-١٩"],["مزمور ٢٣",18,23,1,99,"المزامير ٢٣"],["مزمور ٥١",18,51,1,99,"المزامير ٥١"],["مزمور ١٠٠",18,100,1,99,"المزامير ١٠٠"],["مزمور ١١٧",18,117,1,99,"المزامير ١١٧"],["مزمور ١٥٠",18,150,1,99,"المزامير ١٥٠"]];
const HYN="ترانيم كتابية: النص الكتابي من الترجمة اليسوعية (1882). لا توجد ألحان. لاختيار ما يرتل. لا توجد هنا كلمات ترانيم حديثة لأن حقوقها محفوظة.";
function hyl(){el(`<h2>تَرَانِيم</h2><div class="note">${HYN}</div><ul class="list">${HY.map((x,n)=>`<li class="lk" onclick="hyd(${n})"><span class="n">${n+1}</span><div><strong>${x[0]}</strong><small>${x[5]}</small></div></li>`).join("")}</ul>`,"hym")}
function hyd(n){const x=HY[n];el(`${back("hyl()","ترانيم")}<h2>${x[0]}</h2><p class="sub">${x[5]}</p>${vs(x[1],x[2],x[3],x[4])}<div class="nav"><button ${n===0?"disabled":""} onclick="hyd(${n-1})">السابق</button><button ${n===HY.length-1?"disabled":""} onclick="hyd(${n+1})">التالي</button></div>`,"hym")}
/* ===== آية اليوم، القراءة اليومية، المسبحة، درب الصليب، عن الكنيسة ===== */
const VOD=[[42,14,3],[18,84,12],[48,4,32],[22,53,5],[39,10,29],[54,3,16],[18,23,4],[22,49,15],[40,11,24],[18,139,14],[44,8,28],[1,20,12],[42,14,2],[44,13,8],[18,46,10],[4,31,8],[39,5,16],[18,63,2],[46,5,17],[20,12,13],[41,2,10],[47,5,22],[18,145,18],[22,30,21],[42,6,35],[18,86,5],[48,1,3],[1,3,14],[39,28,20],[52,3,16],[18,138,8],[3,23,19],[39,7,12],[18,42,2],[59,4,8],[2,19,18],[42,1,12],[61,4,4],[18,27,1],[26,2,20],[42,13,34],[18,55,23],[44,14,8],[22,41,10],[39,16,26],[65,1,8],[18,133,1],[4,33,27],[39,19,26],[18,143,8],[57,4,16],[4,4,29],[41,12,7],[44,5,8],[18,100,4],[5,1,9],[40,10,27],[18,37,5],[44,6,23],[22,6,8],[39,16,24],[46,4,7],[18,91,2],[22,43,19],[42,7,38],[18,34,19],[47,5,1],[25,34,26],[42,17,3],[60,3,18],[18,130,3],[26,12,3],[42,8,12],[18,51,12],[61,1,9],[1,15,2],[42,14,27],[65,21,5],[18,121,1],[0,8,22],[39,6,19],[18,34,2],[45,13,13],[1,34,6],[39,6,34],[44,10,9],[18,139,1],[8,12,24],[39,7,24],[18,118,24],[46,5,21],[22,55,9],[40,12,31],[46,9,7],[18,27,14],[22,64,8],[39,11,29],[18,90,12],[48,3,16],[23,1,5],[41,9,23],[49,1,6],[18,73,26],[23,31,3],[40,10,45],[18,91,11],[49,3,14],[22,26,3],[41,12,32],[50,3,17],[18,146,5],[22,41,13],[40,12,30],[18,94,19],[44,5,5],[22,12,2],[42,10,10],[44,15,13],[18,107,1],[19,31,30],[42,3,17],[18,126,3],[50,3,15],[0,1,27],[41,6,38],[58,1,2],[18,136,1],[22,44,22],[42,8,31],[18,37,4],[58,4,8],[25,36,26],[42,1,14],[44,1,16],[18,127,1],[6,6,12],[42,14,6],[18,23,1],[48,3,20],[19,1,7],[39,28,19],[45,13,4],[18,62,2],[32,7,7],[40,16,15],[18,103,2],[58,1,22],[22,55,11],[39,22,37],[61,5,14],[18,103,8],[10,8,57],[39,18,20],[18,121,2],[44,8,38],[22,25,1],[42,20,29],[48,2,8],[18,91,1],[8,2,2],[42,16,33],[48,4,15],[9,22,31],[41,2,14],[49,2,3],[22,43,2],[42,10,11],[61,5,4],[19,17,22],[41,11,9],[64,1,24],[27,6,3],[42,11,25],[43,4,12],[0,28,15],[42,5,24],[49,4,7],[4,7,9],[42,14,21],[53,4,12],[4,31,6],[39,11,28],[61,4,7],[22,1,18],[42,1,1],[43,17,28],[22,40,31],[39,25,40],[46,4,17],[23,17,7],[40,9,23],[58,5,16],[34,2,4],[42,3,16],[44,8,39],[0,12,2],[39,5,44],[53,2,5],[0,15,6],[42,15,9],[57,10,23],[4,6,5],[42,13,35],[46,4,18],[22,40,8],[42,15,7],[48,4,2],[22,54,10],[42,14,13],[57,13,5],[22,66,13],[42,15,13],[63,1,4],[8,17,47],[39,25,21],[65,3,20],[17,1,21],[41,10,27],[45,13,1],[19,18,24],[41,2,11],[45,13,7],[19,19,21],[42,4,24],[59,2,24],[19,28,13],[42,14,1],[48,5,2],[23,29,11],[40,8,36],[44,5,1],[32,7,18],[41,15,10],[44,8,32],[19,4,23],[39,7,7],[49,4,6],[19,15,1],[41,15,7],[45,6,19],[24,3,25],[39,9,37],[45,10,31],[35,3,17],[39,5,9],[62,1,6],[17,5,17],[42,10,27],[50,3,12],[28,2,13],[39,21,22],[44,5,3],[19,29,25],[39,6,6],[44,8,18],[22,55,8],[40,16,16],[48,2,10],[37,4,6],[41,6,31],[58,1,5],[38,3,6],[39,5,3],[44,8,6],[11,6,16],[39,6,33],[48,2,14],[19,16,9],[42,1,5],[54,1,7],[19,18,10],[39,5,14],[46,1,3],[31,2,9],[39,5,6],[58,1,12],[33,1,7],[39,22,39],[49,3,13],[17,42,2],[42,15,12],[49,4,19],[19,3,5],[41,18,27],[57,10,24],[23,32,17],[39,10,31],[57,11,1],[23,33,3],[39,5,8],[43,2,38],[20,4,9],[39,6,26],[46,4,16],[20,3,11],[42,15,5],[58,1,17],[22,58,11],[39,24,35],[44,12,12],[17,23,10],[41,6,35],[47,3,13],[23,29,13],[42,14,15],[50,3,23],[19,27,17],[42,4,14],[44,10,17],[22,40,29],[39,17,20],[46,3,17],[24,3,22],[47,6,2],[19,10,12],[49,2,13],[19,22,6],[61,3,16],[20,3,1],[50,3,2],[7,1,16],[57,6,19],[19,11,25],[44,8,37],[29,5,24],[51,5,11],[12,16,11],[47,5,23],[19,16,3],[47,6,9],[21,8,7],[44,12,9],[32,6,8],[45,3,16],[27,10,12],[45,15,57],[13,7,14],[48,4,29],[13,16,9],[55,3,5],[37,9,9],[61,4,19],[3,6,26],[44,8,14],[22,43,18],[44,8,31],[1,33,14],[45,1,9],[19,3,6],[45,6,20],[17,19,25],[48,6,18],[24,3,23],[51,5,18],[24,3,26],[61,4,18],[0,1,1],[43,16,31],[50,3,13],[59,3,15],[61,3,1],[65,22,13],[48,6,11],[54,4,7],[44,3,23]];
function dayN(){const d=new Date();return Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()))/864e5)}
function refTxt(b,c,v1,v2){try{if(typeof NAMES==="undefined"||!NAMES||NAMES[b]==null)return ""}catch(e){return ""}return NAMES[b]+" \u2066"+c+": "+v1+(v2&&v2!==v1?"-"+v2:"")+"\u2069"}
function vodCard(){const vi=dayN()%VOD.length,x=VOD[vi];const jx=jsVerse(x[0],x[1]-1);const vt=(jx&&jx.v[x[2]-1])||"";const nt=vt?"":`<p class="sub tkn">هذا الإصحاح غير موجود في الترجمة اليسوعية.</p>`;return `<div class="tile vod"><span class="tag">آية اليوم</span><p class="vt">${vt}</p><span>${refTxt(x[0],x[1],x[2])}</span>${nt}</div>`}
/* قراءة الأناجيل: فصل كل يوم بالترتيب (متى ثم مرقس ثم لوقا ثم يوحنا) */
const PLAN=[];[[39,28],[40,16],[41,24],[42,21]].forEach(a=>{for(let c=1;c<=a[1];c++)PLAN.push([a[0],c])});
function planI(){let n=0;try{n=parseInt(localStorage.getItem("plan")||"0")}catch(e){}const L=planN();return(n%L+L)%L}
function planSet(n){try{localStorage.setItem("plan",String(n))}catch(e){}plan()}
function AN(x){return String(x).replace(/\d/g,function(c){return "٠١٢٣٤٥٦٧٨٩"[c]})}
/* مدة القراءة المطلوبة: ٢.٥ كلمة في الثانية (١٥٠ كلمة في الدقيقة)، وبين ٢٠ و١٢٠ ثانية */
function rdWords(t){try{return String(t||"").replace(/\s+/g," ").trim().split(" ").filter(function(w){return w.length>0}).length}catch(e){return 0}}
var RD_RATE=3,RD_CAP=Infinity,RD_GRACE=180;/* سماحية +٣ دقايق فوق الوقت الطبيعي (كلمات÷٣ ثانية) */
function rdReqFromWords(n){if(!n)return 120;var s=Math.ceil(n/RD_RATE);if(!(s>0))return 20;return Math.max(20,Math.min(RD_CAP,s))}
function rdVerText(b,c0){try{if(VER==="vd")return BCvd(b,c0);if(VER==="on"&&typeof BON!=="undefined"&&BON[b])return BON[b][c0];var j=jsVerse(b,c0);if(j&&j.v&&j.v.length)return j.v;return BC(b,c0)||BR(b,c0)||[]}catch(e){return null}}
function rdNormBible(b,c){try{var c0=(parseInt(c,10)||1)-1;var v=rdVerText(b,c0);if(!v||!v.length)v=SRC(b,c0);if(!v||!v.length)v=BR(b,c0)||[];if(!v||!v.length)return 120;return rdReqFromWords(rdWords(v.join(" ")))}catch(e){return 120}}
function rdReqBible(b,c){return rdNormBible(b,c)}/* الوقت الطبيعي = الحد الأدنى */
window.RDGRACE=RD_GRACE;
window.RDREQNAME=function(nm,ch){try{var i=NAMES.indexOf(nm);if(i<0)return 120;return rdReqBible(i,parseInt(ch,10)||1)}catch(e){return 120}};
window.RDREQ=function(b,c){return rdReqBible(b,c)};
function planN(){return (window.P365&&window.P365.length)?window.P365.length:PLAN.length}
function planToday(){try{var s=localStorage.getItem("plan_start");if(!s){var d=new Date();s=d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2);localStorage.setItem("plan_start",s)}var p=s.split("-"),st=new Date(+p[0],+p[1]-1,+p[2]),t=new Date(),a=new Date(t.getFullYear(),t.getMonth(),t.getDate());return Math.max(0,Math.round((a-st)/86400000))}catch(e){return 0}}
function planOldNote(){try{if(localStorage.getItem("plan_old_note"))return "";localStorage.setItem("plan_old_note","1");return '<p class="sub">آخر قراءة قبل الخطة: متى ١</p>'}catch(e){return ""}}
function prGet(){try{var o=JSON.parse(localStorage.getItem("plan_read")||"{}");return (o&&typeof o==="object")?o:{}}catch(e){return {}}}
function prMark(b,c){try{var o=prGet();o[b+":"+c]=1;localStorage.setItem("plan_read",JSON.stringify(o))}catch(e){}}
function prDone(b,c){try{return !!prGet()[b+":"+c]}catch(e){return false}}
/* الإصحاح ميتحسبش مقروء غير بعد ١٢٠ ثانية على الإصحاح المفتوح. الفتح لوحده مش كفاية، والخروج قبل الدقيقتين مش بيحسب */
var __prC=null;
function prStop(){try{if(__prC){if(__prC.timer)clearInterval(__prC.timer);__prC=null}}catch(e){}}
function prStart(b,c){prStop();
var o={b:b,c:c,t0:Date.now(),done:false};
__prC=o;
function chk(){
if(__prC!==o)return;
var t=document.getElementById("pcTxt");
if(!t||t.getAttribute("data-pc")!==(b+":"+c)){prStop();return}
if(!o.done&&(Date.now()-o.t0)>=rdReqBible(b,c)*1000){o.done=true;prMark(b,c);prStop()}}
o.timer=setInterval(chk,3000)}
function planDayList(i){var d=(window.P365&&P365[i])||[],out=[];d.forEach(function(r){for(var c=r[1];c<=r[2];c++)out.push([r[0],c])});return out}
function planCh(b,c){var i=planI(),list=planDayList(i),k=-1;
for(var z=0;z<list.length;z++){if(list[z][0]===b&&list[z][1]===c){k=z;break}}
prStart(b,c);
var v=SRC(b,c-1),nm=NAMES[b];
var pv=(k>0)?'<button onclick="planCh('+list[k-1][0]+','+list[k-1][1]+')">الإصحاح السابق</button>':'<button disabled>الإصحاح السابق</button>';
var nx=(k>=0&&k<list.length-1)?'<button onclick="planCh('+list[k+1][0]+','+list[k+1][1]+')">الإصحاح التالي</button>':'<button disabled>الإصحاح التالي</button>';
el(back("plan()","القراءة اليومية")+'<h2>'+nm+" "+AN(c)+'</h2><p class="sub">اليوم '+AN(i+1)+' من '+AN(planN())+'</p><p class="sub">اضغط على آية لتلوينها</p><div class="txt rdcard" id="pcTxt" data-pc="'+b+':'+c+'">'+v.map(function(t,j){var col=HL()[hk(b,c-1,j)];return '<p class="v" id="pv'+j+'" style="'+(col?'background:'+COL[col][0]:'')+'" onclick="pickP('+b+','+c+','+j+')"><span class="vn">'+(j+1)+'</span>'+t+'</p><div class="pal" id="pp'+j+'" hidden></div>'}).join("")+'</div><div class="nav">'+pv+nx+'</div><div class="nav"><button onclick="plan()">رجوع لليوم</button></div>',"plan")}
function plan(){prStop();const i=planI();
if(window.P365&&window.P365.length){const d=P365[i];let label=[],body="",nch=0,nvs=0;
d.forEach(function(r){var nm=NAMES[r[0]];label.push(r[1]===r[2]?nm+" "+AN(r[1]):nm+" "+AN(r[1])+"–"+AN(r[2]));
for(var c=r[1];c<=r[2];c++){var v=SRC(r[0],c-1);nch++;nvs+=v.length;var dn=prDone(r[0],c);
body+='<button class="tile'+(dn?" prdone":"")+'" onclick="planCh('+r[0]+','+c+')"><b>'+nm+' '+AN(c)+(dn?' ✓':'')+'</b><span>'+AN(v.length)+' '+(v.length<11?'آيات':'آية')+(dn?' · خلصته':'')+'</span></button>'}});
var list=planDayList(i),dn2=0;list.forEach(function(x){if(prDone(x[0],x[1]))dn2++});
var all=dn2===list.length&&list.length>0;
var amt='النهارده: '+AN(nch)+' إصحاحات · '+AN(nvs)+' '+(nvs<11?'آيات':'آية')+(all?' · اليوم خلص ✓':'');
setTimeout(function(){try{window.__rdSess&&window.__rdSess(NAMES[d[0][0]],d[0][1])}catch(e){}},0);
var today=planToday(),cu="";
if(today>i){cu='<div class="tile"><b>النهارده يوم '+AN(today+1)+'</b><span>أنت ورا الخطة بـ '+((today-i)===1?'يوم واحد':((today-i)===2?'يومين':AN(today-i)+' أيام'))+'. تقدر تكمل من هنا أو تروح للنهارده.</span><div style="margin-top:8px"><button class="tkb" onclick="planSet('+today+')">روح لليوم '+AN(today+1)+'</button></div></div>'}
el(`<h2>القِرَاءَةُ اليَوْمِيَّة</h2><div class="note">خطة سنة كاملة: الكتاب المقدس كله بالترتيب من التكوين للرؤيا، ٣ أو ٤ إصحاحات كل يوم، ${AN(planN())} يومًا. النص من اليسوعية (ملك عام).</div><div class="rdh${all?" prall":""}"><span class="rdh-k">اليوم ${AN(i+1)} من ${AN(planN())}</span><b>${label.join(" · ")}</b><span class="rdh-a">${amt}</span></div>${planOldNote()}${body}${cu}<div class="nav"><button ${i===0?"disabled":""} onclick="planSet(${i-1})">السابق</button><button ${i===planN()-1?"disabled":""} onclick="planDone()">تمت القراءة، التالي</button></div><p class="sub">يحفظ التطبيق مكانك في هذا الجهاز فقط.</p>`,"plan");return}
const p=PLAN[i],v=SRC(p[0],p[1]-1);setTimeout(function(){try{window.__rdSess&&window.__rdSess(NAMES[p[0]],p[1])}catch(e){}},0);
el(`<h2>القِرَاءَةُ اليَوْمِيَّة</h2><div class="note">خطة بسيطة بترتيب من وضعنا: فصل واحد كل يوم من الأناجيل الأربعة بالترتيب (${PLAN.length} فصلًا ثم تعاد). النص من اليسوعية (ملك عام).</div><div class="rdh"><span class="rdh-k">اليوم ${i+1} من ${PLAN.length}</span><b>${NAMES[p[0]]} ${p[1]}</b></div><div class="txt rdcard">${v.map((t,k)=>{const col=HL()[hk(p[0],p[1]-1,k)];return `<p class="v" id="pv${k}" style="${col?"background:"+COL[col][0]:""}" onclick="pickP(${p[0]},${p[1]},${k})"><span class="vn">${k+1}</span>${t}</p><div class="pal" id="pp${k}" hidden></div>`}).join("")}</div><div class="nav"><button ${i===0?"disabled":""} onclick="planSet(${i-1})">السابق</button><button onclick="planSet(${i+1})">تمت القراءة، التالي</button></div><p class="sub">يحفظ التطبيق مكانك في هذا الجهاز فقط.</p>`,"plan")}
function planDone(){var i=planI(),list=planDayList(i);list.forEach(function(x){prMark(x[0],x[1])});planSet(i+1)}

/* المسبحة: الأسماء والترتيب فقط، والنصوص من الإنجيل (اليسوعية) */
const ROS=[
{t:"أسرار الفرح",d:"الاثنين والسبت",m:[["البشارة",41,1,38,38],["الزيارة",41,1,41,41],["الميلاد",41,2,7,7],["التقدمة في الهيكل",41,2,22,22],["العثور على يسوع في الهيكل",41,2,46,46]]},
{t:"أسرار الحزن",d:"الثلاثاء والجمعة",m:[["الصلاة في البستان",41,22,42,42],["الجلد",42,19,1,1],["إكليل الشوك",39,27,29,29],["حمل الصليب",42,19,17,17],["الصلب والموت",41,23,46,46]]},
{t:"أسرار المجد",d:"الأربعاء والأحد",m:[["القيامة",39,28,6,6],["الصعود",41,24,51,51],["حلول الروح القدس",43,2,4,4],["انتقال السيدة العذراء (تقليد)",41,1,48,49],["إكليل السيدة العذراء (تقليد)",65,12,1,1]]},
{t:"أسرار النور",d:"الخميس",m:[["معمودية يسوع",39,3,17,17],["عرس قانا",42,2,5,5],["إعلان ملكوت الله",40,1,15,15],["التجلي",41,9,35,35],["تأسيس سر الإفخارستيا",41,22,19,19]]}];
function ros(){const t=["أسرار الفرح","أسرار الحزن","أسرار المجد","أسرار النور"],g=[2,0,1,2,3,1,0,2];
const dw=new Date().getDay(),today=[2,0,1,2,3,1,0][ (dw+6)%7 ]; /* الاثنين=0 */
const map={1:0,2:1,3:2,4:3,5:1,6:0,0:2};const ti=map[dw];
el(`<h2>المَسْبَحَة</h2><div class="note">ترتيب الأسرار وعدد الصلوات فقط، مع آيات من الإنجيل (اليسوعية). لا توجد نصوص صلوات من عندنا. ترتيب أيام الأسبوع تقليد معروف</div><div class="tile"><b>الترتيب في كل سر</b><span>أبانا (مرة واحدة)، السلام لك يا مريم (١٠ مرات)، المجد للآب (مرة واحدة)</span><span class="tag">النص المعتمد لـ "المجد للآب" ولطلبة العذراء يضاف من الكنيسة</span></div><div class="tile"><b>اليوم: ${ROS[ti].t}</b><span>${ROS[ti].d}</span></div>`+ROS.map((r,i)=>`<button class="tile" onclick="rosd(${i})"><b>${r.t}</b><span>${r.d}</span></button>`).join("")+`<button class="tile" onclick="rosp()"><b>أبانا والسلام لك يا مريم</b><span>من آيات الإنجيل فقط (اليسوعية)</span></button>`,"ros")}
function rosd(i){const r=ROS[i];el(`${back("ros()","المسبحة")}<h2>${r.t}</h2><p class="sub">${r.d} · في كل سر: أبانا، ١٠ السلام لك يا مريم، المجد للآب</p>`+r.m.map((m,k)=>`<div class="tile"><span class="tag">السر ${k+1}</span><b>${m[0]}</b><p class="vt">${vs(m[1],m[2],m[3],m[4])}</p><span>${refTxt(m[1],m[2],m[3],m[4])}</span></div>`).join(""),"ros")}
function rosp(){el(`${back("ros()","المسبحة")}<h2>أبانا والسلام لك يا مريم</h2><div class="note">كلها آيات من الإنجيل كما في اليسوعية. صيغة الصلاة المستعملة في الكنيسة (مثل طلبة "يا قديسة مريم") تضاف من النص المعتمد ولم نكتبها.</div><div class="tile"><b>أبانا الذي في السماوات</b><div class="txt">${vs(39,6,9,13)}</div><span>متى ٦: ٩-١٣</span></div><div class="tile"><b>السلام لك يا مريم</b><div class="txt">${vs(41,1,28,28)}${vs(41,1,42,42)}</div><span>لوقا ١: ٢٨ و٤٢</span></div>`,"ros")}
/* درب الصليب: العناوين بصياغتنا، والآيات من اليسوعية. المحطات المعلمة تقليد وليست من الإنجيل مباشرة */
const WAY=[
["المحطة ١: يسوع يحكم عليه بالموت",39,27,26,26,0],["المحطة ٢: يسوع يحمل الصليب",42,19,17,17,0],["المحطة ٣: يسوع يسقط أول مرة",22,53,4,4,1],["المحطة ٤: يسوع يلتقي بأمه",42,19,25,25,1],["المحطة ٥: سمعان القيرواني يساعد يسوع",41,23,26,26,0],["المحطة ٦: امرأة تمسح وجه يسوع",39,25,40,40,1],["المحطة ٧: يسوع يسقط ثاني مرة",22,53,7,7,1],["المحطة ٨: يسوع يكلم نساء أورشليم",41,23,27,28,0],["المحطة ٩: يسوع يسقط ثالث مرة",39,11,28,28,1],["المحطة ١٠: يسوع يجرد من ثيابه",42,19,23,23,0],["المحطة ١١: يسوع يسمر على الصليب",41,23,33,33,0],["المحطة ١٢: يسوع يموت على الصليب",41,23,46,46,0],["المحطة ١٣: يسوع ينزل عن الصليب",41,23,52,53,0],["المحطة ١٤: يسوع يوضع في القبر",42,19,41,42,0]];
function way(){el(`<h2>دَرْبُ الصَّلِيب</h2><div class="note">أربع عشرة محطة. العناوين بصياغتنا والآيات من الإنجيل (اليسوعية). المحطات المكتوب عليها "تقليد" (٣ و٤ و٦ و٧ و٩) ليست من الإنجيل مباشرة، والآية المذكورة تناسب المعنى فقط. لا توجد صلوات مكتوبة هنا.</div><ul class="list">${WAY.map((w,n)=>`<li class="lk" onclick="wayd(${n})"><span class="n">${n+1}</span><div><strong>${w[0]}</strong><small>${w[5]?"تقليد · ":""}${refTxt(w[1],w[2],w[3],w[4])}</small></div></li>`).join("")}</ul>`,"way")}

/* ===== درب الصليب الطويل: نصوص من نسخة منشورة (انظر wl.js) ===== */
function wlN(n){return String(n).replace(/[0-9]/g,function(c){return "٠١٢٣٤٥٦٧٨٩"[+c]})}
function wlEsc(s){return String(s).replace(/[&<>]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;"}[c]})}
function wlLines(arr){return arr.map(function(x){var m=x.match(/^(القائد|الجماعة|ق|ج)\s*:\s*(.*)$/);if(m)return '<p class="wlp"><b class="wlr">'+m[1]+':</b> '+wlEsc(m[2])+'</p>';if(/^\(أبانا/.test(x))return '<p class="wln">'+wlEsc(x)+'</p>';return '<p class="wlp">'+wlEsc(x)+'</p>'}).join('')}
function wayL(){var W=window.WL;if(!W)return;el(`${back("way()","درب الصليب")}<h2>دَرْبُ الصَّلِيب</h2><p class="sub">النص الكامل: أربع عشرة محطة، مع تأمل وصلاة، والصلاة الافتتاحية والختامية</p><div class="tile"><b>الصلاة الافتتاحية</b><div class="wl">${wlLines(W.open)}</div></div><ul class="list">${W.st.map(function(s,n){return `<li class="lk" onclick="wayLs(${n})"><span class="n">${wlN(n+1)}</span><div><strong>${wlEsc(s.t)}</strong><small>المحطة ${wlN(n+1)}</small></div></li>`}).join("")}</ul><button class="tile" onclick="wayLh()"><b>زيّاح العذراء</b><span>يا أم الله يا حنونة — الترنيمة الختامية</span></button>`,"way")}
function wayLs(n){var W=window.WL,s=W.st[n];if(!s)return;var hv=(W.habib&&W.habib.length)?W.habib[n%W.habib.length]:[];var last=(n===W.st.length-1);var hb=hv.length?'<div class="wlh"><b class="wlht">وحبيبي</b>'+hv.map(function(x){return "<p>"+wlEsc(x)+"</p>"}).join("")+"</div>":"";el(`${back("wayL()","درب الصليب")}<h2>${wlEsc(s.t)}</h2><p class="sub">المحطة ${wlN(n+1)} من ${wlN(W.st.length)}</p><div class="wl wlcard">${wlLines(s.l)}</div>${hb}<div class="nav"><button ${n===0?"disabled":""} onclick="wayLs(${n-1})">السابقة</button><button ${last?"disabled":""} onclick="wayLs(${n+1})">التالية</button></div>`,"way")}
function wayL2(){var W=window.WL2;if(!W)return;var h=back("way()","درب الصليب")+'<h2>دَرْبُ الصَّلِيب</h2>'+'<div class="note">أربع عشرة محطة: في كل محطة إنجيل وتأمل وصلاة.</div>'+'<ul class="list">'+W.st.map(function(s,i){return '<li class="lk" onclick="wayL2s('+i+')"><span class="n">'+wlN(i+1)+'</span><div><strong>'+wlEsc(s.t)+'</strong></div></li>'}).join("")+'</ul>';el(h,"way")}
function wayL2s(n){var W=window.WL2;if(!W||!W.st[n])return;var s=W.st[n];var h=back("wayL2()","درب الصليب")+'<h2>'+wlEsc(s.t)+'</h2>'+'<p class="sub">المحطة '+wlN(n+1)+' من '+wlN(W.st.length)+'</p>'+'<div class="tile"><span class="tag">الإنجيل</span><div class="txt">'+wlEsc(s.g)+'</div>'+(s.gr?'<span>'+wlEsc(s.gr)+'</span>':'')+'</div>'+'<div class="wl wlcard">'+s.m.map(function(x){return '<p class="wlp">'+wlEsc(x)+'</p>'}).join("")+'</div>'+'<div class="wlh"><b class="wlht">الصلاة</b><p class="wlp"><b>لنُصلِّ قائلين: '+wlEsc(s.resp)+'</b></p>'+s.p.slice(0,5).map(function(x){return '<p class="wlp">'+wlEsc(x)+'</p>'}).join("")+'</div>'+'<div class="nav"><button '+(n===0?"disabled":"")+' onclick="wayL2s('+(n-1)+')">السابقة</button>'+'<button '+(n===W.st.length-1?"disabled":"")+' onclick="wayL2s('+(n+1)+')">التالية</button></div>';el(h,"way")}

function wayLh(){var W=window.WL;el(`${back("wayL()","درب الصليب")}<h2>زيّاح العذراء</h2><p class="sub">يا أم الله يا حنونة</p><div class="wl wlcard">${W.hymn.map(function(x){return '<p class="wlp">'+wlEsc(x)+'</p>'}).join("")}</div>`,"way")}
function wayd(n){const w=WAY[n];el(`${back("way()","درب الصليب")}<h2>${w[0]}</h2><p class="sub">${w[5]?"محطة من التقليد، والآية للتأمل · ":""}${refTxt(w[1],w[2],w[3],w[4])}</p><div class="txt">${vs(w[1],w[2],w[3],w[4])}</div><div class="nav"><button ${n===0?"disabled":""} onclick="wayd(${n-1})">السابقة</button><button ${n===WAY.length-1?"disabled":""} onclick="wayd(${n+1})">التالية</button></div>`,"way")}
/* عن الكنيسة: البيانات من INFO في content.js، والفارغ يظهر "لم تدخل بعد" */
function info(){const r=(k,v)=>`<div class="step"><b>${k}</b><span>${v&&v.trim()?v:"<i>لم تدخل بعد، تكتب في content.js</i>"}</span></div>`;
el(`<h2>عَنِ الكَنِيسَة</h2><div class="note">هذه الصفحة تعرض فقط البيانات التي أدخلتها الكنيسة في ملف content.js (الجزء INFO). لم نكتب أي بيانات من عندنا.</div><h3 class="gh">${INFO.name}</h3><div>${r("العنوان",INFO.address)}${r("الكاهن",INFO.priest)}${r("التليفون",INFO.phone)}${r("واتساب",INFO.whatsapp)}${r("مواعيد المكتب أو الاستقبال",INFO.hours)}${r("الخريطة (وصف المكان)",INFO.map)}${r("ملاحظات",INFO.note)}</div>`,"info")}
home();
if(VER==="js")ldJs(()=>{if(cur==="bible")books()},true);

// ===== تنبيه آية اليوم + عدّاد زيارات خاص (بلا بيانات شخصية) =====
function u8(s){s=s.replace(/-/g,"+").replace(/_/g,"/");const r=atob(s);return Uint8Array.from(r,c=>c.charCodeAt(0))}
function pushOk(){return typeof PUSH_URL==="string"&&PUSH_URL&&"serviceWorker"in navigator&&"PushManager"in window&&"Notification"in window}
async function pushSt(){try{const r=await navigator.serviceWorker.ready;return !!(await r.pushManager.getSubscription())&&Notification.permission==="granted"}catch(_){return false}}
async function pushTg(){const m=document.getElementById("pushm"),b=document.getElementById("pushb");b.disabled=true;try{const _ac=(function(){try{return localStorage.getItem("sg_acct_v1")||""}catch(e){return ""}})();if(!_ac){m.textContent="سجّل حسابك الأول عشان تفعّل التنبيهات.";b.disabled=false;try{if(window.Signup&&Signup.open)Signup.open()}catch(e){}return}const reg=await navigator.serviceWorker.ready;let s=await reg.pushManager.getSubscription();if(s&&Notification.permission==="granted"){await fetch(PUSH_URL+"/unsub",{method:"POST",body:JSON.stringify({endpoint:s.endpoint})});await s.unsubscribe();m.textContent="تم إيقاف التنبيه.";b.textContent="تفعيل التنبيه اليومي"}else{const p=await Notification.requestPermission();if(p!=="granted"){m.textContent="لم يتم السماح بالتنبيهات. يمكنك السماح بها من إعدادات المتصفح للموقع.";b.disabled=false;return}const k=(await (await fetch(PUSH_URL+"/key")).json()).key;s=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:u8(k)});const r=await fetch(PUSH_URL+"/sub",{method:"POST",body:JSON.stringify({endpoint:s.endpoint,phone:_ac})});if(!r.ok){await s.unsubscribe();m.textContent=r.status===409?"عدد المشتركين وصل للحد في هذا النموذج.":"تعذر التفعيل الآن، حاول لاحقًا.";b.disabled=false;return}m.textContent="تم التفعيل. ستصلك آية كل يوم الساعة ٨ صباحًا تقريبًا.";b.textContent="إيقاف التنبيه اليومي"}}catch(_){m.textContent="تعذر الاتصال الآن. تأكد من الإنترنت وحاول مرة أخرى."}b.disabled=false}
function pushCard(){if(!pushOk())return;const on=false;const h=document.getElementById("app");if(!h||document.getElementById("pushc"))return;const d=document.createElement("div");d.className="tile";d.id="pushc";d.innerHTML=`<b>تنبيه آية اليوم</b><span>إشعار يومي بآية من الكتاب المقدس (اليسوعية).</span><button class="tkb" id="pushb" onclick="pushTg()">${on?"إيقاف التنبيه اليومي":"تفعيل التنبيه اليومي"}</button><p class="sub tkn" id="pushm">لا نحفظ أي بيانات شخصية، فقط عنوان تقني مجهول للمتصفح لإرسال التنبيه، ويمكنك إيقافه في أي وقت.</p>`;const v=h.querySelector(".vod");v?v.after(d):h.prepend(d);pushSt().then(o=>{const b=document.getElementById("pushb");if(b&&o)b.textContent="إيقاف التنبيه اليومي"})}
{const _h=home;home=function(){_h();pushCard()}}
(function(){if(typeof PUSH_URL!=="string"||!PUSH_URL)return;const t=new Date().toISOString().slice(0,10);if(localStorage.getItem("cnt")===t)return;fetch(PUSH_URL+"/hit",{method:"POST",body:"{}",keepalive:true}).then(r=>{if(r.ok)localStorage.setItem("cnt",t)}).catch(()=>{})})();
if(document.querySelector(".vod"))pushCard();
document.addEventListener("selectstart",e=>{const t=e.target&&e.target.nodeType===1?e.target:e.target&&e.target.parentElement;if(t&&t.closest&&t.closest("input,textarea"))return;e.preventDefault()});
document.addEventListener("contextmenu",e=>{const t=e.target&&e.target.closest?e.target.closest("input,textarea"):null;if(t)return;e.preventDefault()});

/* core fallback: verse card on top even if extras10.js fails to load */
{const _hc=home;home=function(){_hc();if(window.__x10)return;const b=document.getElementById("body");if(!b)return;const v=b.querySelector(".tile.vod");if(v)b.prepend(v)}}
/* share a news item (v21+): system share sheet with the flyer when possible, else copy the text */
function nwsShare(i){var x=NEWS[i]||{};var b=String(x.b||"").replace(/<br\s*\/?>/gi,"\n").replace(/<[^>]+>/g,"").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/\n{3,}/g,"\n\n").replace(/^\s+|\s+$/g,"");var link=x.nid?("https://church-push.parish-7be0d569.workers.dev/n/"+x.nid):"https://church-7be0d569.github.io/";return "كنيسة مارجرجس للأقباط الكاثوليك بجهينة\n"+(x.t||"")+(x.d?"\n"+x.d:"")+(b?"\n\n"+b:"")+"\n\n"+link}
function nwsCard(i,cb){
  var x=NEWS[i]||{};
  var W=1080,PAD=56,IW=W-PAD*2,IH=560;
  var FAM='system-ui,"Segoe UI",Tahoma,Arial,sans-serif';
  var body=String(x.b||"").replace(/<br\s*\/?>/gi,"\n").replace(/<[^>]+>/g,"").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/[ \t]+/g," ");
  function mk(img){
    var c=document.createElement("canvas"),g=c.getContext("2d");
    g.direction="rtl";g.textAlign="right";g.textBaseline="top";
    function wrap(txt,font,maxW,maxLines){g.font=font;var out=[],paras=String(txt||"").split("\n"),p,w,words,line,test;
      for(p=0;p<paras.length;p++){words=paras[p].split(/\s+/);line="";
        for(w=0;w<words.length;w++){test=line?line+" "+words[w]:words[w];
          if(line&&g.measureText(test).width>maxW){out.push(line);line=words[w]}else line=test}
        out.push(line||" ");
        if(out.length>=maxLines)break}
      if(out.length>maxLines)out=out.slice(0,maxLines);
      return out}
    var fT="700 46px "+FAM,fB="400 34px "+FAM,fD="400 27px "+FAM,fN="700 31px "+FAM,fF="400 25px "+FAM;
    var tl=wrap(x.t||"",fT,IW,3),bl=wrap(body,fB,IW,11);
    var H=PAD+46+(img?22+IH+30:18)+(x.d?42:0)+tl.length*64+18+bl.length*56+50+PAD;
    c.width=W;c.height=H;
    g.direction="rtl";g.textAlign="right";g.textBaseline="top";
    g.fillStyle="#fdfbf9";g.fillRect(0,0,W,H);
    var y=PAD,a;
    g.font=fN;g.fillStyle="#8c1f24";g.fillText("كنيسة مارجرجس للأقباط الكاثوليك بجهينة",W-PAD,y);y+=46;
    if(img){g.save();var r=28,ix=PAD,iy=y,iw=IW,ih=IH;
      g.beginPath();g.moveTo(ix+r,iy);g.lineTo(ix+iw-r,iy);g.quadraticCurveTo(ix+iw,iy,ix+iw,iy+r);g.lineTo(ix+iw,iy+ih-r);g.quadraticCurveTo(ix+iw,iy+ih,ix+iw-r,iy+ih);g.lineTo(ix+r,iy+ih);g.quadraticCurveTo(ix,iy+ih,ix,iy+ih-r);g.lineTo(ix,iy+r);g.quadraticCurveTo(ix,iy,ix+r,iy);g.closePath();g.clip();
      var tr=iw/ih,ir=img.width/img.height,sw,sh,sx,sy;
      if(ir>tr){sh=img.height;sw=sh*tr;sx=(img.width-sw)/2;sy=0}else{sw=img.width;sh=sw/tr;sx=0;sy=(img.height-sh)/2}
      g.drawImage(img,sx,sy,sw,sh,ix,iy,iw,ih);g.restore();y+=IH+30}
    if(x.d){g.font=fD;g.fillStyle="#7a6a64";g.fillText(x.d,W-PAD,y);y+=42}
    g.fillStyle="#3b2a26";g.font=fT;
    for(a=0;a<tl.length;a++){g.fillText(tl[a],W-PAD,y);y+=64}
    y+=18;g.font=fB;g.fillStyle="#5b4a44";
    for(a=0;a<bl.length;a++){g.fillText(bl[a],W-PAD,y);y+=56}
    y+=10;g.font=fF;g.fillStyle="#8c1f24";g.fillText("أخبار الكنيسة",W-PAD,y);
    return c}
  function fin(){var c;try{c=mk(im)}catch(e){cb(null,null);return}
    try{c.toBlob(function(bl){cb(bl,c)},"image/jpeg",0.92)}catch(e){cb(null,null)}}
  var im=null;
  if(x.img){var o=new Image();o.crossOrigin="anonymous";o.onload=function(){im=o;fin()};o.onerror=function(){im=null;fin()};o.src=x.img+(String(x.img).indexOf("?")<0?"?cors=1":"")}
  else fin();
}
function shn(i){var x=NEWS[i]||{},cap=nwsShare(i);
function note(m){try{var d=document.createElement("div");d.textContent=m;d.style.cssText="position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:999;background:#3B2A20;color:#fff;padding:11px 18px;border-radius:999px;font-size:14px;font-family:inherit;direction:rtl";document.body.appendChild(d);setTimeout(function(){try{d.remove()}catch(e){}},3000)}catch(e){}}
var N=window.Native;
if(N&&typeof N.shareText!=="undefined"){try{N.shareText(cap);return}catch(e){}}
if(navigator.share){try{navigator.share({text:cap,title:x.t||""}).catch(function(){});return}catch(e){}}
try{navigator.clipboard.writeText(cap);note("الخبر اتنسخ، الصقه في واتساب")}catch(e){note("المشاركة مش متاحة هنا")}}
function shni(i){var x=NEWS[i]||{};function note(m){try{var d=document.createElement("div");d.textContent=m;d.style.cssText="position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:999;background:#3B2A20;color:#fff;padding:11px 18px;border-radius:999px;font-size:14px;font-family:inherit;direction:rtl";document.body.appendChild(d);setTimeout(function(){try{d.remove()}catch(e){}},3000)}catch(e){}}
var N=window.Native;if(!N||typeof N.shareImage==="undefined"){note("مشاركة الصورة غير متاحة هنا");return}
var cp=false;try{var bb=String(x.b||"").replace(/<br\s*\/?>/gi,"\n").replace(/<[^>]+>/g,"");var tt=nwsShare(i);var ta=document.createElement("textarea");ta.value=tt;ta.style.cssText="position:fixed;top:0;left:0;opacity:0";document.body.appendChild(ta);ta.focus();ta.select();cp=document.execCommand("copy");ta.remove();if(!cp&&navigator.clipboard){navigator.clipboard.writeText(tt);cp=true}}catch(e){}
if(cp)note("الكابشن اتنسخ، الصقه مع الصورة");
var im=new Image();im.onload=function(){try{var c=document.createElement("canvas");c.width=im.naturalWidth;c.height=im.naturalHeight;c.getContext("2d").drawImage(im,0,0);var u=c.toDataURL("image/png").split(",")[1];N.shareImage(u,"news.png")}catch(e){note("المشاركة: "+((e&&e.message)||e))}};im.onerror=function(){note("تعذر تحميل الصورة")};im.crossOrigin="anonymous";im.src=x.img+(String(x.img).indexOf("?")<0?"?cors=1":"")}

/* صورة شخصية اختيارية: صورة الشخص لو ضافها، وإلا صورة افتراضية على حسب النوع */
(function(){
  var P="https://church-push.parish-7be0d569.workers.dev";
  function ls(k){try{return localStorage.getItem(k)||""}catch(e){return ""}}
  function prof(){try{return JSON.parse(ls("sg_prof_v1")||"null")||{}}catch(e){return {}}}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  function av(g){
    var bg=g==="female"?"#fbe1ea":(g==="male"?"#dce9f7":"#e9e5dd");
    var shirt=g==="female"?"#d98cae":(g==="male"?"#7ba7d7":"#b7b1a5");
    var hair=g==="female"?"#5b3a2b":"#4a3427";
    var s="<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 96 96'>"
      +"<circle cx='48' cy='48' r='48' fill='"+bg+"'/>"
      +"<path d='M18 96c0-14 13-24 30-24s30 10 30 24z' fill='"+shirt+"'/>"
      +"<circle cx='48' cy='44' r='20' fill='#f0c8a0'/>"
      +(g==="female"
        ?"<path d='M26 44c0-16 9-27 22-27s22 11 22 27v18c0 5-6 6-7 1-1-5-1-10-1-15-5 4-9 5-14 5s-9-1-14-5c0 5 0 10-1 15-1 5-7 4-7-1z' fill='"+hair+"'/>"
        :"<path d='M28 44a20 20 0 0 1 40 0c0-5-2-9-6-11-5 3-10 4-14 4s-9-1-14-4c-4 2-6 6-6 11z' fill='"+hair+"'/>")
      +"<circle cx='41' cy='45' r='2.6' fill='#3b2a26'/><circle cx='55' cy='45' r='2.6' fill='#3b2a26'/>"
      +"<path d='M42 52c2.5 2.5 9.5 2.5 12 0' stroke='#b5563f' stroke-width='2.2' fill='none' stroke-linecap='round'/>"
      +(g==="female"?"<circle cx='68' cy='30' r='5' fill='#e06a9a'/>":"")
      +"</svg>";
    try{return "data:image/svg+xml;base64,"+btoa(s);}catch(e){return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s);}
  }
  function css(){
    if(document.getElementById("sgp-css"))return;
    var st=document.createElement("style");st.id="sgp-css";
    st.textContent=".sgp{display:flex;flex-direction:column;gap:8px;padding:12px 12px 6px;border-bottom:1px solid #e6dccb;margin-bottom:6px}"
      +".sgp-h{display:flex;align-items:center;gap:10px}"
      +".sgp-h img{width:52px;height:52px;border-radius:50%;object-fit:cover;background:#eee5d6;border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.12)}"
      +".sgp-h b{font-size:15px;color:#3b2a26;line-height:1.3}"
      +".sgp-b{font:inherit;border:0;border-radius:12px;padding:9px 12px;background:#f1e7d6;color:#3b2a26}"
      +".sgp-x{background:#f7e3e0;color:#a33a2c}"
      +".sgp-w{font-size:12px;color:#7a6a5c}";
    document.head.appendChild(st);
  }
  function cur(){
    var pr=prof(),g=String(pr.gender||"").toLowerCase(),id=ls("sg_ph_v1");
    return {pr:pr,g:g,id:id,src:id?(P+"/ph/"+id+".jpg"):av(g),sig:id+"|"+g+"|"+(pr.name||"")};
  }
  function paint(){
    var d=document.getElementById("drw"); if(!d)return;
    var c=cur();
    var el=document.getElementById("sgp");
    if(el&&d.contains(el)&&el.getAttribute("data-sig")===c.sig)return;
    css();
    if(!el||!d.contains(el)){el=document.createElement("div");el.id="sgp";d.insertBefore(el,d.firstChild);}
    el.className="sgp";el.setAttribute("data-sig",c.sig);
    el.innerHTML="<div class='sgp-h'><img id='sgp-img' alt=''><div><b>"+(c.pr.name?esc(c.pr.name):"حسابي")+"</b></div></div>"
      +"<button class='sgp-b' id='sgp-add'>"+(c.id?"تغيير الصورة الشخصية":"إضافة صورة شخصية")+"</button>"
      +(c.id?"<button class='sgp-b sgp-x' id='sgp-del'>مسح الصورة الشخصية</button>":"")
      +"<div class='sgp-w'>اختيارية. لو ما ضفتش صورة، بنعرض صورة افتراضية.</div>"
      +"<input id='sgp-f' type='file' accept='image/*' style='display:none'>";
    var img=el.querySelector("#sgp-img");
    img.onerror=function(){this.onerror=null;this.src=av(c.g);};
    img.src=c.src;
    var f=el.querySelector("#sgp-f");
    el.querySelector("#sgp-add").onclick=function(){f.value="";f.click();};
    f.onchange=function(){var fl=f.files&&f.files[0];if(!fl)return;shrink(fl,upload);};
    var dl=el.querySelector("#sgp-del");
    if(dl)dl.onclick=function(){del_();};
  }
  function shrink(file,cb){
    var r=new FileReader();
    r.onload=function(){
      var im=new Image();
      im.onload=function(){
        try{
          var mx=512,w=im.width,h=im.height;
          if(w>h&&w>mx){h=Math.round(h*mx/w);w=mx;}else if(h>=w&&h>mx){w=Math.round(w*mx/h);h=mx;}
          var cv=document.createElement("canvas");cv.width=w;cv.height=h;
          var cx=cv.getContext("2d");cx.fillStyle="#fff";cx.fillRect(0,0,w,h);cx.drawImage(im,0,0,w,h);
          cb(cv.toDataURL("image/jpeg",0.82));
        }catch(e){cb(null);}
      };
      im.onerror=function(){cb(null);};
      im.src=String(r.result||"");
    };
    r.onerror=function(){cb(null);};
    r.readAsDataURL(file);
  }
  function note(t){var el=document.getElementById("sgp");if(!el)return;var w=el.querySelector(".sgp-w");if(w)w.textContent=t;}
  function upload(data){
    if(!data){note("الصورة دي مش مقروءة. جرّب صورة تانية.");return;}
    var ph=prof().phone||ls("sg_acct_v1")||"";
    if(!/^01[0125]\d{8}$/.test(ph)){note("سجّل رقمك الأول، وبعدين ضيف الصورة.");return;}
    note("بنرفع الصورة...");
    fetch(P+"/ph/save",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({phone:ph,data:data})})
      .then(function(r){return r.json();})
      .then(function(j){
        if(j&&j.ok&&j.id){try{localStorage.setItem("sg_ph_v1",j.id);}catch(e){}paint();}
        else note(j&&j.error==="storage"?"التخزين مش قادر يستقبل دلوقتي. جرّب بعد شوية.":(j&&j.error==="too big"?"الصورة كبيرة. جرّب صورة أصغر.":"الصورة ما اترفعتش. جرّب تاني."));
      })
      .catch(function(){note("مفيش اتصال. جرّب تاني.");});
  }
  function del_(){
    var ph=prof().phone||ls("sg_acct_v1")||"";
    try{localStorage.removeItem("sg_ph_v1");}catch(e){}
    paint();
    if(/^01[0125]\d{8}$/.test(ph))fetch(P+"/ph/del",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({phone:ph})}).catch(function(){});
  }
  window.sgpaint=paint;
  /* ١٨ ديسمبر: شيلنا الرسم كل ٩٠٠ مللي (رجفة). رسمة عند التحميل + عند الرجوع للتطبيق بس */
  paint();
  setTimeout(paint,700);
  setTimeout(paint,1800);
  try{document.addEventListener("visibilitychange",function(){if(document.visibilityState==="visible")setTimeout(paint,60)})}catch(e){}
})();

/* play-time points: every change of wq_pts is sent to the server as a signed amount within about a second */
(function(){try{if(window.__ptq)return;window.__ptq=1;var S=Storage.prototype,orig=S.setItem,acc=0,tm=0,accS='app',accR='';
function pqGet(){try{var a=JSON.parse(localStorage.getItem('ptq_pend_v1')||'[]');return Array.isArray(a)?a:[]}catch(e){return []}}
function pqPut(a){try{localStorage.setItem('ptq_pend_v1',JSON.stringify(a.slice(-80)))}catch(e){}}
function pqPost(ph,it,cb){try{fetch('https://church-push.parish-7be0d569.workers.dev/dev/pts',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({phone:ph,d:it.d,u:it.u,s:it.s||'app',r:it.r||''}),keepalive:true}).then(function(r){cb(!!(r&&r.ok))}).catch(function(){cb(0)})}catch(e){cb(0)}}
function pqDrain(ph){var q=pqGet();if(!q.length)return;var it=q[0];pqPost(ph,it,function(ok){var a=pqGet();if(!a.length)return;
 if(ok){a.shift();pqPut(a);setTimeout(function(){pqDrain(ph)},120);return}
 a[0].a=(a[0].a||0)+1;if(a[0].a>20){a.shift()}pqPut(a)})}
function flush(){if(tm){clearTimeout(tm)}tm=0;var d=acc,s=accS,rr=accR;acc=0;accS='app';accR='';var ph='';try{ph=localStorage.getItem('sg_acct_v1')||''}catch(e){}if(!ph)return;
 if(d){var q=pqGet(),left=d;while(left!==0){var st=left>7?7:(left<-7?-7:left);left-=st;
  q.push({d:st,s:s||'app',r:rr||'',u:Date.now().toString(36)+Math.random().toString(36).slice(2,10)+(q.length%97)});}
  pqPut(q)}
 pqDrain(ph)}
S.setItem=function(k,v){var r;if(k==='wq_pts'&&this===window.localStorage&&!window.__ptq_off){var pv=null;try{pv=this.getItem('wq_pts')}catch(e){}
r=orig.apply(this,arguments);if(pv!==null&&/^-?\d{1,6}$/.test(pv)&&/^-?\d{1,6}$/.test(String(v))){var dd=parseInt(v,10)-parseInt(pv,10);if(dd){var ns='app',nr='';try{ns=window.__ptq_src||'app';nr=window.__ptq_rid||''}catch(e){}if(acc&&(ns!==accS||nr!==accR))flush();acc+=dd;accS=ns;accR=nr;if(!tm)tm=setTimeout(flush,700)}}return r}return orig.apply(this,arguments)};
try{window.addEventListener('online',function(){try{var ph0=localStorage.getItem('sg_acct_v1')||'';if(ph0)pqDrain(ph0)}catch(e){}});document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible'){try{var ph1=localStorage.getItem('sg_acct_v1')||'';if(ph1)pqDrain(ph1)}catch(e){}}})}catch(e){}
}catch(e){}})();



/* profile picture: a small 640px copy is sent to the admin stats page when the person adds, changes or removes their photo (the full picture stays on the phone) */
(function(){try{if(window.__avs)return;window.__avs=1;var KEY='church_birthday_v2',SK='wq_avsent3',tm=0,busy=0;
function cur(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');return s&&typeof s.photo==='string'&&s.photo.indexOf('data:image')===0?s.photo:''}catch(e){return ''}}
function sig(p){return p?(p.length+':'+p.slice(-40)):''}
function post(ph,img,sg){try{fetch('https://church-push.parish-7be0d569.workers.dev/dev/avatar',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({phone:ph,img:img})}).then(function(r){return r.json()}).then(function(j){busy=0;if(j&&j.ok){try{localStorage.setItem(SK,sg)}catch(e){}}}).catch(function(){busy=0})}catch(e){busy=0}}
function sync(){tm=0;if(busy)return;var ph='';try{ph=localStorage.getItem('sg_acct_v1')||''}catch(e){}if(!ph)return;var p=cur(),sg=sig(p),last='';try{last=localStorage.getItem(SK)||''}catch(e){}if(sg===last)return;
busy=1;if(!p){post(ph,'',sg);return}
var im=new Image();im.onload=function(){try{var c=document.createElement('canvas');c.width=c.height=640;var s=Math.min(im.width,im.height);c.getContext('2d').drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,640,640);var q=0.65,d=c.toDataURL('image/jpeg',q);if(d.length>140000)d=c.toDataURL('image/jpeg',0.5);if(d.length>140000){busy=0;return}post(ph,d,sg)}catch(e){busy=0}};im.onerror=function(){busy=0};im.src=p}
function later(ms){if(!tm)tm=setTimeout(sync,ms)}
var S=Storage.prototype,o=S.setItem;S.setItem=function(k){var r=o.apply(this,arguments);if(k===KEY&&this===window.localStorage)later(1500);return r};
later(6000);setInterval(function(){later(100)},300000);
}catch(e){}})();

/* قراءات اليوم: نصوص قطمارس الرعية كما أرسلها بيتر، والتاريخ القبطي يُحسب من rd.js */
const RD_MN=["توت","بابة","هاتور","كيهك","طوبة","أمشير","برمهات","برمودة","بشنس","بؤونة","أبيب","مسرى","النسئ"];
const RD_GN=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
const RD_DY=["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"];
const rdAr=n=>String(n).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]);
function rdHomeTile(){return `<button class="tile" onclick="rdt()"><b>قراءات اليوم</b><span>البولس والكاثوليكون والإبركسيس والمزمور والإنجيل</span><span class="tag">من قطمارس الرعية</span></button>`}
function rdSaint(dt){try{const m=dt.getMonth()+1,d=dt.getDate();const hit=SAINTS.find(x=>x[0]===m&&x[1]===d);return hit?hit[2]:""}catch(e){return ""}}
function rdCard(t,ref,body){return `<section style="background:#fff;border:1px solid #e8dfd6;border-radius:16px;padding:12px 14px;margin:10px 0;color:#3b2a26"><h3 style="margin:0 0 2px;font-size:16px;color:#6b1f2a">${t}</h3><span style="display:block;font-size:12px;color:#8a7a72;margin-bottom:8px">${ref||""}</span><p style="margin:0;font-size:15px;line-height:1.95;color:#2f2a28">${body}</p></section>`}
function rdt(){
  const dt=new Date();
  const cop=(window.rdCoptic?window.rdCoptic(dt):null);
  const ym=cop?cop[0]:0, mo=cop?cop[1]:0, dd=cop?cop[2]:0;
  const dateLine=`${RD_DY[dt.getDay()]} ${rdAr(dt.getDate())} ${RD_GN[dt.getMonth()]} ${rdAr(dt.getFullYear())}`+(cop?` · ${rdAr(dd)} ${RD_MN[mo-1]||""} ${rdAr(ym)}`:"");
  const saint=rdSaint(dt);
  let rec=null; try{rec=(window.RD&&window.RD[String(mo)])?window.RD[String(mo)][String(dd)]:null}catch(e){rec=null}
  let h=`<h2>قِرَاءَاتُ اليَوْم</h2><div style="font-size:13px;color:#7a6a64;margin-bottom:10px">${dateLine}</div>`;
  if(saint)h+=`<div style="background:#fff8e6;border:1px solid #e6d9bf;border-radius:14px;padding:10px 12px;margin-bottom:12px;color:#3b2a26"><b style="display:block;font-size:12px;color:#8a6a3a;margin-bottom:4px">قديس اليوم</b><span style="font-size:15px;color:#6b1f2a;font-weight:700">${saint}</span></div>`;
  if(rec){
    if(rec.b)h+=rdCard("البولس",rec.b[0],rec.b[1]);
    if(rec.k)h+=rdCard("الكاثوليكون",rec.k[0],rec.k[1]);
    if(rec.a)h+=rdCard("الإبركسيس",rec.a[0],rec.a[1]);
    if(rec.z){const m=rec.z.match(/^مزمور\s*([^"]*)"(.*)"\s*$/);h+=rdCard("المزمور",m?m[1].trim():"",m?m[2].trim():rec.z)}
    if(rec.g)h+=rdCard("الإنجيل",rec.g[0],rec.g[1]);
  }else{
    h+=`<div style="background:#fff8e6;border:1px solid #e6d9bf;border-radius:14px;padding:14px;margin:10px 0;font-size:15px;color:#6b1f2a">القراءات غير متاحة بعد</div><p style="font-size:13px;color:#7a6a64;line-height:1.8">هذا اليوم من الأيام التي لم تصل قراءاتها بعد. لن تُملأ من مصدر آخر.</p>`;
  }
  h+=`<p style="font-size:12px;color:#8a7a72;line-height:1.7;margin-top:16px">النصوص من قطمارس الرعية. الأيام التي لا قراءات لها في الملفات تظهر برسالة صريحة، ولا تُملأ من مصدر آخر.</p>`;
  el(h,"rd");
}

/* بداية اليوم ونهايته: مزامير باكر والنوم من الأجبية المخزنة في التطبيق، وقراءات اليوم من قطمارس الرعية. لا نص مكتوب هنا. */
function bdPs(h){const x=AGH.find(z=>z.k===h);if(!x)return "";return `<div style="margin:6px 0 4px;font-size:13px;color:#7a6a64">${rdAr(x.ps.length)} مزمورًا. اضغط على المزمور لقراءته.</div>`+x.ps.map(p=>`<details style="background:#fff;border:1px solid #e8dfd6;border-radius:14px;padding:10px 12px;margin:8px 0;color:#3b2a26"><summary style="font-weight:700;color:#6b1f2a;cursor:pointer">مزمور ${rdAr(p[1])}${p[2]?` (${rdAr(p[2])}-${rdAr(p[3])})`:""}</summary><div class="txt" style="margin-top:8px">${psb(p)}</div></details>`).join("")+`<details style="background:#fff;border:1px solid #e8dfd6;border-radius:14px;padding:10px 12px;margin:8px 0;color:#3b2a26"><summary style="font-weight:700;color:#6b1f2a;cursor:pointer">الإنجيل: ${x.gr}</summary><div class="txt">${x.g.map(g=>vs(g[0],g[1],g[2],g[3])).join("")}</div></details>`}
function bdTile(){return `<button class="tile" onclick="bdn()"><b>بداية اليوم ونهايته</b><span>مزامير باكر والنوم وقراءات اليوم</span></button>`}
function bdn(){
  const dt=new Date();
  const cop=(window.rdCoptic?window.rdCoptic(dt):null);
  const mo=cop?cop[1]:0, dd=cop?cop[2]:0;
  const dateLine=`${RD_DY[dt.getDay()]} ${rdAr(dt.getDate())} ${RD_GN[dt.getMonth()]} ${rdAr(dt.getFullYear())}`+(cop?` · ${rdAr(dd)} ${RD_MN[mo-1]||""} ${rdAr(cop[0])}`:"");
  let rec=null;try{rec=(window.RD&&window.RD[String(mo)])?window.RD[String(mo)][String(dd)]:null}catch(e){rec=null}
  const sec=t=>`<h2 style="margin:22px 0 4px;color:#6b1f2a">${t}</h2>`;
  let h=`<h2>بِدَايَةُ اليَوْمِ وَنِهَايَتُه</h2><div style="font-size:13px;color:#7a6a64;margin-bottom:6px">${dateLine}</div>`;
  h+=sec("بداية اليوم")+`<h3 style="margin:4px 0">صلاة باكر</h3>`+bdPs("prime");
  h+=sec("قراءات اليوم")+`<button class="tile" onclick="rdt()"><b>قراءات اليوم</b><span>البولس والكاثوليكون والإبركسيس والمزمور والإنجيل — في صفحة لوحدها</span></button>`;
  h+=sec("نهاية اليوم")+`<h3 style="margin:4px 0">صلاة النوم</h3>`+bdPs("compline");
  el(h,"bd");
}

(function(){var t=0;
 function inject(){
  try{
   var b=document.getElementById("body");if(!b||document.getElementById("hcpick"))return;
   var cur=HC();var d=document.createElement("div");d.id="hcpick";d.style.cssText="margin:12px 0 6px;padding:12px 14px;border:1px solid #e6dcc8;border-radius:16px;background:#fffdf8;color:#3b2a26";
   var row=[1,2,3,4].map(function(v){var k=HCOL[v];var sel=(v===cur);return '<button type="button" onclick="setHC('+v+');settings()" aria-label="لون '+v+'" style="width:44px;height:44px;border-radius:12px;border:2px solid '+(sel?"#6b1f2a":k.bd)+';background:'+k.bg+';color:'+k.fg+';font-weight:800;font-size:16px;margin-inline-end:8px'+(sel?";box-shadow:0 0 0 3px rgba(107,31,42,.18)":"")+'">'+v+'</button>'}).join("");
   d.innerHTML='<div style="font-weight:800;color:#6b1f2a;margin-bottom:8px">لون علامة القراءة</div><div style="display:flex;align-items:center">'+row+'</div><div class="sub" style="margin-top:8px;color:#7a6a64;font-size:13px">اللون ده هو الافتراضي، وتقدر تغيّره من صفحة القراءة نفسها.</div>';
   var h2=b.querySelector("h2");if(h2&&h2.parentNode)h2.parentNode.insertBefore(d,h2.nextSibling);else b.appendChild(d);
  }catch(e){}
 }
 function hook(){try{if(typeof settings==="function"&&!settings.__hc){var s0=settings;var w=function(){s0.apply(this,arguments);inject()};w.__hc=1;settings=w;return true}}catch(e){}return false}
 if(!hook()){var iv=setInterval(function(){if(hook()||++t>60)clearInterval(iv)},500)}
})();
let LIBS=false;
function libEsc(x){return String(x==null?"":x).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function libLoad(cb){if(window.LIB){cb();return}if(LIBS)return;LIBS=true;var host=document.getElementById("body")||document.getElementById("app");var m=document.createElement("div");m.className="note";m.textContent="جارٍ تحميل النصوص...";try{host.prepend(m)}catch(e){}var sc=document.createElement("script");sc.src="library.js?v=18";sc.onload=function(){LIBS=false;try{m.remove()}catch(e){}cb()};sc.onerror=function(){LIBS=false;try{m.textContent="مش قادر أحمّل النصوص. افتح النت مرة واحدة وهيشتغل بعدها من غير نت."}catch(e){}};document.head.appendChild(sc)}
function libList(sec){sec=(sec==="pray")?"pray":"lib";libLoad(function(){var L=window.LIB||[],it=[],n=0;L.forEach(function(d,i){if((d.s||"lib")===sec){n++;it.push([d,i,n])}});var title=(sec==="pray")?"صلوات":"مكتبة الكنيسة";var sub=(sec==="pray")?"نصوص الصلوات والطقوس":"كتب ووثائق كاثوليكية للقراءة داخل التطبيق";el(`<h2>${title}</h2><p class="sub">${sub}</p><ul class="list">${it.map(function(x){return `<li class="lk" onclick="libOpen(${x[1]},'${sec}')"><span class="n">${x[2]}</span><div><strong>${libEsc(x[0].t)}</strong><small>${libEsc(x[0].a)} · ${libEsc(x[0].sub)}</small></div></li>`}).join("")}</ul>`,sec)})}
function libHK(bid,i){return "L"+bid+":"+i}
function libApxRow(t){t=String(t==null?"":t);var m=/^([٠-٩]+:[٠-٩]+)\s+/.exec(t);if(!m)return null;var r=t.slice(m[0].length),H=[],A=[],i,c;for(i=0;i<r.length;i++){c=r.charCodeAt(i);if(c>=0x0590&&c<=0x05FF)H.push(i);else if((c>=0x0621&&c<=0x064A)||(c>=0x0671&&c<=0x06D3))A.push(i)}if(!H.length||!A.length)return null;var h0=H[0],h1=H[H.length-1];for(i=0;i<A.length;i++){if(A[i]<h1)return null}var hb=r.slice(h0,h1+1).trim(),ar=r.slice(h1+1).trim();if(!hb||!ar)return null;return [m[1],hb,ar]}
function libApxHead(d,i){var p=d.p[i],n=d.p[i+1];if(!p||!n||n[0])return false;var t=String(p[1]==null?"":p[1]).trim();if(t.length<3||t.length>34)return false;if(/[٠-٩]:[٠-٩]/.test(t))return false;if(!/[\u0590-\u05FF\u0621-\u064A]/.test(t))return false;if(libApxRow(n[1]))return true;var m=d.p[i+2];return !!(m&&!m[0]&&libApxRow(m[1]))}
function libBody(d,a,b){var o="",h=HL();for(var i=a;i<=b;i++){var x=d.p[i];if(!x)continue;if(x[0]===2){o+=`<img src="${libEsc(x[1])}" alt="" loading="lazy" style="width:100%;border-radius:14px;margin:12px 0;display:block">`;continue}if(x[0]){o+=`<h3 class="gh">${libEsc(x[1])}</h3>`;continue}var k=libHK(d.id,i),col=h[k],bg=col?"background:"+COL[col][0]+";":"",t=String(x[1]==null?"":x[1]);var rw=libApxRow(t);if(rw){o+=`<div class="apx" id="lp${i}" style="${bg}" onclick="libPick('${d.id}',${i})"><span class="r">${libEsc(rw[0])}</span><span class="h">${libEsc(rw[1])}</span><span class="a">${libEsc(rw[2])}</span></div><div class="pal" id="lpp${i}" hidden></div>`;continue}if(libApxHead(d,i)){o+=`<div class="apxh" id="lp${i}" style="${bg}" onclick="libPick('${d.id}',${i})">${libEsc(t)}</div><div class="pal" id="lpp${i}" hidden></div>`;continue}o+=`<p id="lp${i}" style="line-height:1.95;margin:0 0 11px;text-align:justify;font-size:16px;${bg}" onclick="libPick('${d.id}',${i})">${libEsc(t)}</p><div class="pal" id="lpp${i}" hidden></div>`}return o}
let selL=null;
function libPick(bid,i){document.querySelectorAll(".pal").forEach(p=>{p.hidden=true;p.innerHTML=""});var k=libHK(bid,i);if(selL===k){selL=null;return}selL=k;var p=$("#lpp"+i);if(!p)return;p.innerHTML=Object.keys(COL).map(x=>`<button style="background:${COL[x][0]}" onclick="libPaint('${bid}',${i},'${x}')">${COL[x][1]}</button>`).join("")+`<button onclick="libPaint('${bid}',${i},'')">إزالة التلوين</button>`;p.hidden=false}
function libPaint(bid,i,x){setHL(libHK(bid,i),x);var v=$("#lp"+i);if(v)v.style.background=x?COL[x][0]:"";var q=$("#lpp"+i);if(q){q.hidden=true;q.innerHTML=""}selL=null}
function libNormT(t){return String(t||"").replace(/[\s\u00a0\u0640]+/g," ").replace(/^[\s"'\u00ab\u00bb\u201c\u201d]+|[\s"'\u00ab\u00bb\u201c\u201d]+$/g,"").trim()}function libParts(d){var ps=[];if(!d.parts||!d.parts.length){if(!d.p||!d.p.length)return ps}if(d.parts&&d.parts.length){ps=d.parts.map(function(x){return {t:x.t,a:x.a,b:x.b,src:x.src}})}else{var last=-1;for(var k=0;k<d.p.length;k++){if(d.p[k][0]===1){if(last<0&&k>0)ps.push({t:d.t,a:0,b:k-1});else if(last>=0)ps[ps.length-1].b=k-1;ps.push({t:d.p[k][1],a:k,b:d.p.length-1});last=k}}if(!ps.length)ps=[{t:d.t,a:0,b:d.p.length-1}]}var nt=libNormT(d.t),i,j;for(i=0;i<ps.length;i++){if(libNormT(ps[i].t)===nt)ps[i]._d=1}var out=[];for(i=0;i<ps.length;i++){if(!ps[i]._d)out.push(ps[i])}for(i=0;i<ps.length;i++){var x=ps[i];if(!x._d)continue;var nx=null,pv=null;for(j=i+1;j<ps.length;j++){if(!ps[j]._d){nx=ps[j];break}}if(nx){if(x.a<nx.a)nx.a=x.a}else{for(j=i-1;j>=0;j--){if(!ps[j]._d){pv=ps[j];break}}if(pv&&x.b>pv.b)pv.b=x.b}}if(!out.length||(out.length===1&&libNormT(out[0].t)===nt))return [];return out}
function libBookLoad(d,cb){cb=cb||function(){};if(!d)return cb(0);if(d.p&&d.p.length)return cb(1);if(window.LIBDATA&&window.LIBDATA.id===d.id&&window.LIBDATA.p){d.p=window.LIBDATA.p;window.LIBDATA=null;return cb(1)}if(d.__q){d.__q.push(cb);return}d.__q=[cb];var sc=document.createElement("script");sc.async=true;sc.src=d.src||("libdata/"+d.id+".js?v=1");function fin(ok){var q=d.__q||[];d.__q=null;if(ok&&window.LIBDATA&&window.LIBDATA.id===d.id&&window.LIBDATA.p){d.p=window.LIBDATA.p;window.LIBDATA=null}for(var z=0;z<q.length;z++){try{q[z](ok&&d.p?1:0)}catch(e){}}}sc.onload=function(){fin(1)};sc.onerror=function(){fin(0)};document.head.appendChild(sc)}
function libOpen(i,sec){sec=(sec==="pray")?"pray":"lib";libLoad(function(){var d=(window.LIB||[])[i];if(!d)return;if(!(d.p&&d.p.length)&&d.src)libBookLoad(d,function(){});var bk=back(sec==="pray"?"prayers()":"libList('lib')",sec==="pray"?"الصلوات":"مكتبة الكنيسة");var head=`${bk}<h2>${libEsc(d.t)}</h2><p class="sub">${libEsc(d.a)}</p><p class="sub" style="margin-top:-4px">اضغط على فقرة لتلوينها</p>`;var _ps=libParts(d);if(_ps&&_ps.length){var it=_ps.map(function(x,k){return `<li class="lk" onclick="libPart(${i},${k})"><span class="n">${k+1}</span><div><strong>${libEsc(x.t)}</strong></div></li>`}).join("");el(head+`<ul class="list">${it}</ul>`,sec);return}if(!(d.p&&d.p.length)){el(head+`<p class="sub" style="margin-top:-6px">${libEsc(d.sub)}</p><div></div>`,sec);libBookLoad(d,function(ok){if(ok)libOpen(i,sec);else el(head+`<p class="sub" style="margin-top:-6px">مش قادر أحمّل النص. افتح النت مرة واحدة وهيشتغل بعدها من غير نت.</p>`,sec)});return}el(head+`<p class="sub" style="margin-top:-6px">${libEsc(d.sub)}</p><div>${libBody(d,0,d.p.length-1)}</div>`,sec)})}
function libPartLoad(d,x,cb){cb=cb||function(){};if(!x)return cb(0);if(d.p&&d.p[x.a])return cb(1);if(d.__pl&&d.__pl[x.src]){d.__pl[x.src].push(cb);return}d.__pl=d.__pl||{};d.__pl[x.src]=[cb];var sc=document.createElement("script");sc.async=true;sc.src=x.src;function done(ok){var q=d.__pl[x.src]||[];d.__pl[x.src]=null;for(var z=0;z<q.length;z++){try{q[z](ok&&d.p&&d.p[x.a]?1:0)}catch(e){}}}sc.onload=function(){var L=window.LIBDATA;if(L&&L.id===d.id&&L.p&&L.o===x.a){d.p=d.p||[];for(var z=0;z<L.p.length;z++)d.p[L.o+z]=L.p[z];window.LIBDATA=null;done(1);return}if(L&&L.id===d.id&&L.p){d.p=d.p||[];for(var z2=0;z2<L.p.length;z2++)d.p[L.o+z2]=L.p[z2];window.LIBDATA=null}done(1)};sc.onerror=function(){done(0)};document.head.appendChild(sc)}function libPart(i,k){if(!window.LIB){libLoad(function(){libPart(i,k)});return}var d=(window.LIB||[])[i];if(!d)return;var _pp=libParts(d);if(!_pp[k])return;var sc=(d.s==="pray")?"pray":"lib";var x=_pp[k];var bk=back("libOpen("+i+",'"+sc+"')",libEsc(d.t));var hd=`${bk}<h2>${libEsc(x.t)}</h2><p class="sub">اضغط على فقرة لتلوينها</p>`;function draw(){el(hd+`<div>${libBody(d,x.a,x.b)}</div>`,sc)}if(d.p&&d.p[x.a]){draw();return}el(hd+`<div id="lpb"></div>`,sc);var _tm=setTimeout(function(){var v=document.getElementById("lpb");if(v&&!v.getAttribute("data-d"))v.innerHTML=`<p class="sub" style="text-align:center">بيتحمّل…</p>`},250);function _cl(){clearTimeout(_tm);var v=document.getElementById("lpb");if(v)v.setAttribute("data-d","1")}if(x.src){libPartLoad(d,x,function(ok){_cl();if(ok){draw()}else{el(hd+`<p class="sub">مش قادر أحمّل النص. افتح النت مرة واحدة وهيشتغل بعدها من غير نت.</p>`,sc)}});return}libBookLoad(d,function(ok){_cl();if(ok&&d.p&&d.p.length){draw()}else{el(hd+`<p class="sub">مش قادر أحمّل النص. افتح النت مرة واحدة وهيشتغل بعدها من غير نت.</p>`,sc)}})}

/* بحث شامل: زرار جنب الجرس + تحميل شاشة البحث عند الطلب */
(function(){
if(window.__gsBtn)return;window.__gsBtn=1;

})();
