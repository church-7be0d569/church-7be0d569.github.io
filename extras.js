// Extras: settings (dark mode, font size, color themes), bookmarks, prayer journal, examination of conscience, verse image share.
// All user data stays in this phone's localStorage. No text of prayers is written here.
window.__EXTRA_V="132";
(function(){try{setTimeout(function(){try{fetch("xver.json?t="+Date.now(),{cache:"no-store"}).then(function(r){return r.json()}).then(function(v){var lv=v&&String(v.extras||"");if(lv&&lv!==window.__EXTRA_V){var k="uv"+lv;try{if(sessionStorage.getItem(k))return;sessionStorage.setItem(k,"1")}catch(e){}if(typeof cur!=="undefined"&&cur!=="home")return;if(document.querySelector(".qo,#nt-ov,#qr")||/^(INPUT|TEXTAREA)$/.test((document.activeElement||{}).tagName))return;location.reload()}}).catch(function(){})}catch(e){}},6000)}catch(e){}})();
const _mem={};
function SG(k,d){try{const v=localStorage.getItem(k);return v==null?(k in _mem?_mem[k]:d):JSON.parse(v)}catch(e){return k in _mem?_mem[k]:d}}
function SW(k,v){_mem[k]=v;try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
const AR=n=>String(n).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]);
const ESC=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const MN=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];

/* ---------- theme, accent, font size ---------- */
const ACC=[["brown","بني"],["blue","أزرق"],["green","أخضر"],["purple","بنفسجي"]];
function applyLook(){const d=document.documentElement,th=SG("th","light"),ac=SG("ac","brown"),z=SG("fz",1);
let dark=th==="dark"||(th==="auto"&&window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches);
d.dataset.th=dark?"dark":"light";d.dataset.ac=ac;d.style.setProperty("--z",z);
const m=document.querySelector('meta[name=theme-color]');if(m)m.content=dark?"#1d1614":"#3b2a26"}
applyLook();
function setTh(v){SW("th",v);try{localStorage.setItem("h79th",(v==="dark"||(v==="auto"&&window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches))?"dark":"light")}catch(e){}applyLook();settings()}
function shareFont(){try{return localStorage.getItem("app_font_share_v1")||""}catch(e){return""}}
function setFontApp(f){try{if(window.APPFONTS)APPFONTS.set(f)}catch(e){}settings()}
function setFontShare(f){try{f?localStorage.setItem("app_font_share_v1",f):localStorage.removeItem("app_font_share_v1")}catch(e){}settings()}
function setAc(v){SW("ac",v);applyLook();settings()}
function setFz(v){v=Math.max(.85,Math.min(1.5,Math.round(v*100)/100));SW("fz",v);applyLook();settings()}
function settings(){const th=SG("th","light"),ac=SG("ac","brown"),z=SG("fz",1);
el(`${back("home()","الرئيسية")}<h2>الإعدادات</h2>
<h3>المظهر</h3><div class="seg">${[["light","فاتح"],["dark","داكن"],["auto","تلقائي"]].map(x=>`<button class="${th===x[0]?"on":""}" onclick="setTh('${x[0]}')">${x[1]}</button>`).join("")}</div>
<h3>اللون</h3><div class="seg">${ACC.map(x=>`<button class="${ac===x[0]?"on":""}" onclick="setAc('${x[0]}')">${x[1]}</button>`).join("")}</div>
<h3>حجم الخط</h3><div class="seg"><button onclick="setFz(${z}-.1)">أصغر  −</button><button onclick="setFz(1)">${AR(Math.round(z*100))}٪</button><button onclick="setFz(${z}+.1)">أكبر  +</button></div>
<h3>خط التطبيق</h3><div class="seg">${[["","الافتراضي"],["CairoApp","القاهرة"],["AmiriApp","أميري"],["NaskhApp","النسخ"]].map(x=>`<button class="${(window.APPFONTS?APPFONTS.current():"")===x[0]?"on":""}" style="${x[0]?"font-family:'"+x[0]+"'":""}" onclick="setFontApp('${x[0]}')">${x[1]}</button>`).join("")}</div>
<h3>خط صورة المشاركة</h3><div class="seg">${[["","نفس خط التطبيق"],["CairoApp","القاهرة"],["AmiriApp","أميري"],["NaskhApp","النسخ"]].map(x=>`<button class="${shareFont()===x[0]?"on":""}" style="${x[0]?"font-family:'"+x[0]+"'":""}" onclick="setFontShare('${x[0]}')">${x[1]}</button>`).join("")}</div>
<div class="note" style="background:transparent;${shareFont()?"font-family:'"+shareFont()+"'":""}">مثال المشاركة: في البدء خلق الله السماوات والأرض.</div>
<h3>التذكيرات</h3>${remUI()}`,"settings")}

/* ---------- bookmarks ---------- */
const bmList=()=>SG("bm1",[]);
const bmHas=(i,c,k)=>bmList().some(x=>x[0]===i&&x[1]===c&&x[2]===k);
function bmT(i,c,k){let l=bmList();if(bmHas(i,c,k))l=l.filter(x=>!(x[0]===i&&x[1]===c&&x[2]===k));else l.push([i,c,k]);SW("bm1",l);
const p=$("#p"+k);if(p){p.hidden=true;p.innerHTML=""}sel=null;mark(i,c)}
function mark(i,c){document.querySelectorAll(".txt .v").forEach((p,k)=>{const n=p.querySelector(".vn");if(n)n.textContent=(k+1)+(bmHas(i,c,k)?" ★":"")})}
function bms(){const l=bmList();
el(`${back("home()","الرئيسية")}<h2>آياتي المفضلة</h2><p class="sub">محفوظة على موبايلك فقط. تفتح الآية بالضغط عليها، والنص من اليسوعية (ملك عام).</p>`+
(l.length?l.map((x,n)=>`<div class="step"><b>${refTxt(x[0],x[1]+1,x[2]+1)}</b><p class="vt">${BC(x[0],x[1])[x[2]]}</p><div class="seg"><button onclick="rd(${x[0]},${x[1]})">افتح الإصحاح</button><button onclick="shV(${x[0]},${x[1]},${x[2]})">صورة</button><button id="bd${n}" onclick="bmDel(${n})">حذف</button></div></div>`).join(""):`<div class="note">لا توجد آيات مفضلة بعد. افتح أي إصحاح، اضغط على آية، ثم اختر «إضافة للمفضلة».</div>`),"bm")}
let _del=-1;function bmDel(n){if(_del!==n){_del=n;const b=$("#bd"+n);b.textContent="اضغط للتأكيد";return}_del=-1;const l=bmList();l.splice(n,1);SW("bm1",l);bms()}
if(typeof pick==="function"){const _p=pick;pick=function(i,c,k){_p(i,c,k);const p=$("#p"+k);if(p&&!p.hidden){p.innerHTML+=`<button onclick="bmT(${i},${c},${k})">${bmHas(i,c,k)?"إزالة من المفضلة":"إضافة للمفضلة ★"}</button><button onclick="shV(${i},${c},${k})">صورة للمشاركة</button>`}}}
if(typeof rd==="function"){const _r=rd;rd=function(i,c){_r(i,c);mark(i,c)}}

/* ---------- verse as image ---------- */
const SHS=[["#3b2a26","#6b4a40","#e3cf9a","#fbf4e0","#cdbfb7"],["#14223f","#2c4a7a","#e8d8a0","#f4f7fb","#b8c4d8"],["#1f3a2a","#3f6b4c","#e6d9a8","#f3f8ee","#bcd0c0"],["#4a1420","#7a2a3c","#f0d9a8","#fff3ec","#d8b8bc"],["#fbf4e0","#efe0bb","#6b3a2a","#3b2a26","#7a6a60"],["#2e1a4a","#5a3a8a","#ecd9a0","#f6f0fb","#c9bde0"],["#0f3b40","#25707a","#f0dfa8","#f0fafa","#b5d6d9"],["#161616","#2b2b2b","#e3c26a","#f5f1e6","#b5b0a4"],["#fbe4ea","#f3c6d2","#8a2f4a","#4a1f2c","#8a6470"],["#d6ecfa","#a9d3ef","#1d4f7a","#17324a","#5b7a94"],["#e9d7a8","#d2b87a","#5a3a1a","#3a2610","#6f5a3a"]],SHN=["بني وذهبي","أزرق ليلي","أخضر","عنابي","عاجي فاتح","بنفسجي","تركوازي","فحمي وذهبي","وردي هادئ","أزرق سماوي","رق قديم"];
function shChoose(t,r){const o0=document.getElementById("shcho");if(o0)o0.remove();const o=document.createElement("div");o.id="shcho";o.style.cssText="position:fixed;inset:0;z-index:99;background:rgba(0,0,0,.6);display:flex;align-items:flex-end;justify-content:center";
const b=document.createElement("div");b.style.cssText="background:var(--bg,#fff);color:var(--ink,#222);width:100%;max-width:560px;border-radius:18px 18px 0 0;padding:16px;direction:rtl";
b.innerHTML='<h3 style="margin:0 0 10px">اختر شكل الصورة</h3><div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center">'+SHS.map((q,n)=>'<button data-n="'+n+'" style="width:30%;min-width:96px;padding:6px;border:1px solid var(--line,#ccc);border-radius:12px;background:transparent;color:inherit"><div style="height:56px;border-radius:8px;background:linear-gradient('+q[0]+','+q[1]+');border:2px solid '+q[2]+';display:flex;align-items:center;justify-content:center;color:'+q[3]+';font-size:20px">✝</div><div style="margin-top:4px;font-size:14px">'+SHN[n]+'</div></button>').join("")+'</div><button id="shcx" style="margin-top:12px;width:100%;padding:10px;border:1px solid var(--line,#ccc);border-radius:12px;background:transparent;color:inherit">إلغاء</button>';
o.appendChild(b);document.body.appendChild(o);o.onclick=e=>{if(e.target===o)o.remove()};b.querySelector("#shcx").onclick=()=>o.remove();
b.querySelectorAll("button[data-n]").forEach(x=>x.onclick=()=>{o.remove();makeImg(t,r,+x.dataset.n)})}
function shV(i,c,k){let t=BC(i,c)[k];const e=document.getElementById("v"+k);if(e){const d=e.textContent.replace(/[★☆⭐]/g,"").replace(/^\s*[\d\u0660-\u0669]+\s*/,"").trim();if(d)t=d}const r=shRef2(i,c,k);const sf=shareFont();if(sf&&document.fonts&&document.fonts.load){try{Promise.all([document.fonts.load('40px "'+sf+'"',String(t).slice(0,60)),document.fonts.load('700 34px "'+sf+'"',String(r))]).catch(()=>0).then(()=>shareArt(t,r));return}catch(e){}}shareArt(t,r)}
function makeImg(t,r,sn){const sf=shareFont();if(sf&&window.document&&document.fonts&&document.fonts.load){try{Promise.all([document.fonts.load('40px "'+sf+'"',String(t).slice(0,60)),document.fonts.load('700 46px "'+sf+'"',String(r))]).catch(()=>0).then(()=>_makeImgD(t,r,sn,sf))}catch(e){_makeImgD(t,r,sn,sf)}return}_makeImgD(t,r,sn,sf)}
function _makeImgD(t,r,sn,sf){t=String(t).replace(/[★☆⭐]/g,"").replace(/\s+/g," ").trim();const S=SHS[sn||0];const W=1080,H=1350,cv=document.createElement("canvas");cv.width=W;cv.height=H;const x=cv.getContext("2d");
const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,S[0]);g.addColorStop(1,S[1]);x.fillStyle=g;x.fillRect(0,0,W,H);
x.strokeStyle=S[2];x.lineWidth=6;x.strokeRect(40,40,W-80,H-80);x.lineWidth=2;x.strokeRect(58,58,W-116,H-116);
const F=(sf?'"'+sf+'",':'')+'"Noto Naskh Arabic","Droid Arabic Naskh","Traditional Arabic",Tahoma,Arial,sans-serif';x.direction="rtl";x.textAlign="center";
x.fillStyle=S[2];x.font="bold 120px "+F;x.fillText("✝",W/2,210);
let fs=64,lines;const maxW=W-260,maxH=700;
for(;fs>=30;fs-=2){x.font=fs+"px "+F;lines=[];let cur="";for(const w of t.split(/\s+/)){const tt=cur?cur+" "+w:w;if(x.measureText(tt).width>maxW&&cur){lines.push(cur);cur=w}else cur=tt}lines.push(cur);if(lines.length*fs*1.75<=maxH)break}
x.fillStyle=S[3];x.font=fs+"px "+F;const lh=fs*1.75,top=300+(maxH-lines.length*lh)/2+fs;lines.forEach((l,n)=>x.fillText(l,W/2,top+n*lh));
x.fillStyle=S[2];x.font="bold 46px "+F;x.fillText(r,W/2,1090);
x.fillStyle=S[2];x.font="bold 30px "+F;x.textAlign="center";{const l2="للأقباط الكاثوليك بجهينة",cx=W-92-x.measureText(l2).width/2;x.fillText("كنيسة مارجرجس",cx,112);x.fillText(l2,cx,154)}
const url=cv.toDataURL("image/png");
if(window.Native&&Native.shareImage){Native.shareImage(url.split(",")[1],r);return}
cv.toBlob(async b=>{const f=new File([b],"verse.png",{type:"image/png"});
try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});return}}catch(e){if(e&&e.name==="AbortError")return}
showImg(url)},"image/png")}
function showImg(u,sh,note){const o=document.createElement("div");o.id="imgov";o.style.cssText="position:fixed;inset:0;background:rgba(0,0,0,.85);z-index:999999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px";
o.innerHTML=`<img src="${u}" style="max-width:100%;max-height:72vh;border-radius:10px">${note?'<div id="imgst" style="font-size:12px;line-height:1.5;color:#b9b0a8;max-width:92%;text-align:center;direction:ltr;word-break:break-all;opacity:.9">'+String(note).replace(/</g,"&lt;")+'</div>':''}${sh?'<button class="tkb" id="imsh">مشاركة</button>':''}<a download="verse.png" href="${u}" class="tkb" style="text-decoration:none">حفظ الصورة</a><button class="tkb" onclick="document.getElementById('imgov').remove()">إغلاق</button>`;document.body.appendChild(o);if(sh){const sb=o.querySelector("#imsh");if(sb)sb.onclick=function(){try{sh()}catch(e){}}}return o}

/* ---------- prayer journal (private) ---------- */
const jrL=()=>SG("jr1",[]);
function fmtD(t){const d=new Date(t);return AR(d.getDate())+" "+MN[d.getMonth()]+" "+AR(d.getFullYear())}
function jr(){const l=jrL();
el(`${back("home()","الرئيسية")}<h2>مُفَكِّرَةُ الصَّلَاة</h2><div class="note">كل ما تكتبه هنا يبقى على موبايلك فقط، ولا يرسل لأي مكان. إذا مسحت بيانات التطبيق أو حذفته تضيع الكتابات.</div>
<textarea id="jt" class="q" rows="4" placeholder="اكتب صلاتك أو شكرك أو طلبتك"></textarea><button class="tile" onclick="jrAdd()"><b>حفظ</b></button>`+
l.map((e,n)=>`<div class="step"><span>${fmtD(e.t)}</span><p style="white-space:pre-wrap;margin:6px 0">${ESC(e.x)}</p><div class="seg"><button id="jd${n}" onclick="jrDel(${n})">حذف</button></div></div>`).join(""),"jr")}
function jrAdd(){const v=$("#jt").value.trim();if(!v)return;const l=jrL();l.unshift({t:Date.now(),x:v});SW("jr1",l);jr()}
let _jd=-1;function jrDel(n){if(_jd!==n){_jd=n;$("#jd"+n).textContent="اضغط للتأكيد";return}_jd=-1;const l=jrL();l.splice(n,1);SW("jr1",l);jr()}

/* ---------- examination of conscience: questions are own-written prompts, answers private ---------- */
const EX=[
["الله أولًا",["هل أعطيت الله وقتًا للصلاة هذا الأسبوع؟","هل شاركت في القداس يوم الأحد بقلبي وانتباهي؟","هل قرأت شيئًا من الكتاب المقدس؟","هل شكرت الله على عطاياه؟"]],
["القريب",["هل كنت صبورًا ولطيفًا مع أسرتي؟","هل جرحت أحدًا بكلمة أو بصمت؟","هل ساعدت محتاجًا أستطيع مساعدته؟","هل بيني وبين أحد خصام يحتاج إلى مصالحة؟"]],
["أنا",["هل كنت صادقًا في كلامي وعملي؟","هل ضيعت وقتي أو استسلمت للكسل؟","هل اعتنيت بما أؤتمنت عليه من عمل ودراسة؟","هل عشت الاعتدال في الطعام والشاشات؟"]]];
function exm(){const st=SG("ex1",{});
el(`${back("home()","الرئيسية")}<h2>فَحْصُ الضَّمِير</h2><div class="note">أسئلة قصيرة تساعدك على الاستعداد لسر التوبة والاعتراف. اجاباتك تحفظ على موبايلك فقط ولا ترسل لأي مكان. هذه مساعدة للتأمل ولا تغني عن الكاهن.</div>`+
EX.map((g,a)=>`<h3>${g[0]}</h3>`+g[1].map((q,b)=>{const id=a+"_"+b;return `<div class="step"><b>${q}</b><div class="seg"><button class="${st[id]==="y"?"on":""}" onclick="exS('${id}','y')">نعم</button><button class="${st[id]==="n"?"on":""}" onclick="exS('${id}','n')">لا</button><button class="${st[id]==="t"?"on":""}" onclick="exS('${id}','t')">أحتاج أن أفكر</button></div></div>`}).join("")).join("")+`<button class="tile" id="exr" onclick="exR()"><b>مسح الإجابات</b></button>`,"ex")}
function exS(id,v){const s=SG("ex1",{});s[id]=s[id]===v?"":v;SW("ex1",s);const y=window.scrollY;exm();window.scrollTo(0,y)}
let _er=0;function exR(){if(!_er){_er=1;$("#exr").innerHTML="<b>اضغط مرة أخرى للتأكيد</b>";return}_er=0;SW("ex1",{});exm()}

/* ---------- home tiles + header gear ---------- */
if(typeof home==="function"){const _h=home;home=function(){_h();const d=document.createElement("div");
d.innerHTML=`<button class="tile" onclick="bms()"><b>آياتي المفضلة</b><span>${bmList().length?AR(bmList().length)+" آية محفوظة":"احفظ آياتك المحببة"}</span><span class="tag">محفوظة على موبايلك فقط</span></button><button class="tile" onclick="jr()"><b>مفكرة الصلاة</b><span>اكتب صلواتك وشكرك</span><span class="tag">خاصة بك على موبايلك فقط</span></button><button class="tile" onclick="exm()"><b>فحص الضمير</b><span>استعداد للاعتراف بأسئلة قصيرة</span><span class="tag">خاص</span></button><button class="tile" onclick="settings()"><b>الإعدادات</b><span>الوضع الداكن، حجم الخط، الألوان، التذكيرات</span></button>`;
const t=document.querySelector("#body .tile:not(.vod)");[...d.children].forEach(c=>t?t.before(c):document.getElementById("body").appendChild(c))}}
function remUI(){return `<p class="sub">قريبًا في هذه الصفحة.</p>`}
TABS.push(["settings","الإعدادات"]);
if(typeof go==="function"){const _g=go;go=function(k){k==="settings"?settings():_g(k)}}

function ar2(n){return String(n).replace(/[0-9]/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[+d]})}
function shRef2(i,c,k){var x=(typeof BJS!=="undefined")?BJS[i+":"+(c+1)]:null;var vn=(x&&x.n)?x.n[k]:ar2(k+1);return NAMES[i]+" "+ar2(c+1)+": "+vn}
const SHARTS=["share-art-1.jpg","share-art-2.jpg","share-art-3.jpg","share-art-4.jpg","share-art-5.jpg"];
const SHCOLS=[["#1f3a2a","#0d1f16"],["#14223f","#0a1226"],["#4a1420","#260a10"],["#3b2a26","#1d140c"],["#2b2b2b","#141414"]];
const _AC={};
function _img(src){var c=_AC[src];if(!c){c=new Image();try{var a=document.createElement("a");a.href=src;var same=(a.origin===location.origin)||String(src).indexOf("data:")===0||String(src).indexOf("blob:")===0;if(!same)c.crossOrigin="anonymous"}catch(e){try{c.crossOrigin="anonymous"}catch(e2){}}_AC[src]=c;c.src=src}return c}
function _ready(im){try{return !!(im&&im.complete&&im.naturalWidth>0)}catch(e){return false}}
try{SHARTS.forEach(function(s){_img(s)})}catch(e){}
function _toast(m){try{var d=document.createElement("div");d.textContent=m;d.style.cssText="position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:999999;background:#3b2a26;color:#fff;padding:10px 16px;border-radius:999px;font-size:14px;direction:rtl;max-width:86%;text-align:center";document.body.appendChild(d);setTimeout(function(){try{d.remove()}catch(e){}},2200)}catch(e){}}
function _smallB64(cv){try{var w=720,h=Math.round(cv.height*w/cv.width);var c=document.createElement("canvas");c.width=w;c.height=h;var x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,w,h);x.drawImage(cv,0,0,w,h);return c.toDataURL("image/jpeg",0.92).split(",")[1]}catch(e){return ""}}
function _natOrPrev(sm,u,r){
 function note(st){var t="";try{
  if(!window.Native)t="bridge: missing";
  else if(!Native.shareImage)t="shareImage: missing";
  else if(st==="err")t="shareImage threw";
  else t="status: "+String(st).slice(0,160);
  t+=" | img: "+(sm?String(sm.length)+"b":"empty")+" | png: "+(u?String(u.length)+"b":"empty");
 }catch(e){t="note error"}return t}
 function prev(st){try{
  if(window.Native&&Native.saveImage){
   var r2="";
   try{r2=String(Native.saveImage(sm))}catch(e){r2="err:"+((e&&e.message)?e.message:e)}
   if(r2==="ok"){_toast("الصورة اتحفظت في التنزيلات - شاركها من الاستوديو");return}
   _toast(note(st)+" | save:"+r2);return
  }
 }catch(e){}
 _toast(note(st))}
 try{
  if(sm&&window.Native&&Native.shareImage){
   var st=null;
   try{st=Native.shareImage(sm,r)}catch(e){st="err:"+((e&&e.message)?e.message:e)}
   if(st===null||st===undefined||st==="ok"){
    setTimeout(function(){try{if(document.visibilityState!=="hidden"&&!document.getElementById("imgov"))_toast("لم تفتح نافذة المشاركة")}catch(e){}},6000);
    return
   }
   prev(st);return
  }
 }catch(e){}
 prev(null)}
function _shareCv(cv,t,r){var u="";try{u=cv.toDataURL("image/png")}catch(e){u=""}
 var sm=_smallB64(cv);
 var f=null;
 if(u){try{var bs=atob(u.split(",")[1]),n=bs.length,a=new Uint8Array(n);for(var i=0;i<n;i++)a[i]=bs.charCodeAt(i);f=new File([a],"ayah.png",{type:"image/png"})}catch(e){f=null}}
 if(f&&navigator.share&&navigator.canShare){try{if(navigator.canShare({files:[f]})){navigator.share({files:[f],text:r}).then(function(){},function(e){if(e&&e.name==="AbortError")return;_natOrPrev(sm,u,r)});return}}catch(e){}}
 _natOrPrev(sm,u,r)}
function _metrics(q,r){const sf=shareFont(),F=(sf?'"'+sf+'",':'')+'"Noto Naskh Arabic","Droid Arabic Naskh","Traditional Arabic",Tahoma,Arial,sans-serif';
 const W=1080,ARTH=900,PAD=64,inner=W-PAD*2;
 const tc=document.createElement("canvas"),tx=tc.getContext("2d");
 let fs=59,lines=[];
 for(;fs>=36;fs-=2){tx.font="700 "+fs+"px "+F;lines=[];let cur="";
  q.split(/\s+/).forEach(function(w){const tt=cur?cur+" "+w:w;if(tx.measureText(tt).width>inner&&cur){lines.push(cur);cur=w}else cur=tt});
  if(cur)lines.push(cur);if(lines.length<=4)break}
 const lh=Math.round(fs*1.3),n=lines.length;
 const titleTop=40,verseTop=40,citeTop=verseTop+n*lh+8,ruleY=citeTop+55,churchTop=ruleY+36;
 const H=ARTH+churchTop+42+90;
 return {W:W,H:H,ARTH:ARTH,fs:fs,lines:lines,lh:lh,titleTop:titleTop,verseTop:verseTop,citeTop:citeTop,ruleY:ruleY,churchTop:churchTop,F:F}}
function _text(m,x,r){const GOLD="#e6c883",WHITE="#fdf9f0",W=m.W,ARTH=m.ARTH;
 x.direction="rtl";x.textAlign="center";x.textBaseline="top";
 x.fillStyle=WHITE;x.font="700 "+m.fs+"px "+m.F;
 m.lines.forEach(function(l,k){x.fillText(l,W/2,ARTH+m.verseTop+k*m.lh)});
 x.fillStyle=GOLD;x.font="700 46px "+m.F;if(r)x.fillText(r,W/2,ARTH+m.citeTop);
 x.fillStyle=GOLD;x.fillRect(W/2-115,ARTH+m.ruleY,230,3);
 x.fillStyle=WHITE;x.font="700 42px "+m.F;x.fillText("كنيسة مارجرجس للأقباط الكاثوليك بجهينة",W/2,ARTH+m.churchTop);
 x.strokeStyle="rgba(230,200,131,.55)";x.lineWidth=3;x.strokeRect(26,26,W-52,m.H-52)}
function _drawArt(im,q,r){const m=_metrics(q,r);const cv=document.createElement("canvas"),x=cv.getContext("2d");
 const W=m.W,panel=m.H-m.ARTH,iw=im.naturalWidth||1,ih=im.naturalHeight||1;
 var AH=Math.round(W*ih/iw);if(!isFinite(AH)||AH<520)AH=520;if(AH>1500)AH=1500;
 const H=AH+panel;
 cv.width=W;cv.height=H;
 const C=artTone(im);
 try{const s=Math.max(W/iw,AH/ih),dw=iw*s,dh=ih*s;
  x.save();x.filter="blur(26px) brightness(.5)";x.drawImage(im,(W-dw)/2,(AH-dh)/2,dw,dh);x.restore();
 }catch(e){x.fillStyle="rgb("+C[2]+")";x.fillRect(0,0,W,AH)}
 const s2=Math.min(W/iw,AH/ih),fw=iw*s2,fh=ih*s2;
 x.drawImage(im,Math.round((W-fw)/2),Math.round((AH-fh)/2),Math.round(fw),Math.round(fh));
 const fg=x.createLinearGradient(0,AH-260,0,AH);
 fg.addColorStop(0,"rgba("+C[2]+",0)");fg.addColorStop(1,"rgba("+C[2]+",0.93)");
 x.fillStyle=fg;x.fillRect(0,AH-260,W,260);
 const pg=x.createLinearGradient(0,AH,0,H);pg.addColorStop(0,"rgba("+C[2]+",0.93)");pg.addColorStop(1,"rgba("+C[3]+",0.96)");
 x.fillStyle=pg;x.fillRect(0,AH,W,H-AH);
 const m2={W:W,H:H,ARTH:AH,fs:m.fs,lines:m.lines,lh:m.lh,titleTop:m.titleTop,verseTop:m.verseTop,citeTop:m.citeTop,ruleY:m.ruleY,churchTop:m.churchTop,F:m.F};
 _text(m2,x,r);return cv}
function _drawColor(c,q,r){const b=_metrics(q,r);const cv=document.createElement("canvas"),x=cv.getContext("2d");
 const top=110,H=b.churchTop+42+top+110,W=b.W;
 const m={W:W,H:H,ARTH:top,fs:b.fs,lines:b.lines,lh:b.lh,titleTop:b.titleTop,verseTop:b.verseTop,citeTop:b.citeTop,ruleY:b.ruleY,churchTop:b.churchTop,F:b.F};
 cv.width=W;cv.height=H;
 const pg=x.createLinearGradient(0,0,0,H);pg.addColorStop(0,c[0]);pg.addColorStop(1,c[1]);
 x.fillStyle=pg;x.fillRect(0,0,W,H);
 _text(m,x,r);return cv}
function _bgList(defSrc){var L=[];
 if(defSrc)L.push({src:defSrc});
 SHARTS.forEach(function(s){if(!defSrc||s!==defSrc)L.push({src:s})});
 SHCOLS.forEach(function(c){L.push({col:c})});
 return L}
function _shareBg(g,t,r){const q=(t.charAt(0)==="«"&&t.slice(-1)==="»")?t:"«"+t+"»";
 var done=false,tm=null;
 function end(msg){try{if(tm){clearTimeout(tm);tm=null}}catch(e){} if(msg){try{_toast(msg)}catch(e){}}}
 function finish(cv,msg){if(done)return;var okc=false;try{var u=cv.toDataURL("image/png");okc=!!u&&u.length>2000}catch(e){okc=false}
  if(!okc){colour(msg);return}
  done=true;end(msg);try{_shareCv(cv,t,r)}catch(e){try{_toast("تعذر فتح المشاركة")}catch(x){}}}
 function colour(msg){if(done)return;var cv=null;try{cv=_drawColor(g.col||["#3b2a26","#1d140c"],q,r)}catch(e){cv=null}
  var okc=false;try{var u=cv.toDataURL("image/png");okc=!!u&&u.length>2000}catch(e){okc=false}
  if(okc){done=true;end(msg||"صورة الإشعار مش متاحة، اتبعت الكارت");try{_shareCv(cv,t,r)}catch(e){}return}
  if(!done){done=true;end(msg||"تعذر تحضير الصورة")}}
 if(!g.src){colour("");return}
 function imgTry(){var im=_img(g.src);
  function ok(){try{var cv=_drawArt(im,q,r);finish(cv,"");return true}catch(e){return false}}
  if(_ready(im)){if(ok())return}
  if(im.complete&&!im.naturalWidth){colour("صورة الإشعار مش متاحة، اتبعت الكارت");return}
  im.onload=function(){if(!ok())colour("صورة الإشعار مش متاحة، اتبعت الكارت")};
  im.onerror=function(){colour("صورة الإشعار مش متاحة، اتبعت الكارت")};
  if(!im.src)im.src=g.src}
 function fetchTry(){try{
  if(!window.fetch||!window.FileReader){return imgTry()}
  fetch(g.src,{mode:"cors"}).then(function(res){if(!res.ok)throw 0;return res.blob()}).then(function(b){var fr=new FileReader();
   fr.onload=function(){var i2=new Image();i2.onload=function(){try{finish(_drawArt(i2,q,r),"")}catch(e){imgTry()}};i2.onerror=function(){imgTry()};i2.src=fr.result};
   fr.onerror=function(){imgTry()};fr.readAsDataURL(b)}).catch(function(){imgTry()});
 }catch(e){imgTry()}}
 tm=setTimeout(function(){if(!done)colour("صورة الإشعار مش متاحة، اتبعت الكارت")},4000);
 fetchTry();
}
function shBg(t,r,defSrc){var o0=document.getElementById("shbgo");if(o0)o0.remove();
 var L=_bgList(defSrc);
 var o=document.createElement("div");o.id="shbgo";
 o.style.cssText="position:fixed;inset:0;z-index:999999;background:rgba(0,0,0,.72);display:flex;align-items:flex-end;justify-content:center;direction:rtl";
 var b=document.createElement("div");
 b.style.cssText="background:var(--bg,#fff);color:var(--ink,#222);width:100%;max-width:560px;border-radius:18px 18px 0 0;padding:14px 14px 16px;max-height:82vh;overflow:auto";
 var arts=[],cols=[];
 L.forEach(function(g,i){
  var inner=g.src?'<img src="'+g.src+'" alt="" onerror="this.onerror=null;this.style.visibility=\'hidden\';this.parentNode.style.background=\'#b3261e\'" style="width:100%;height:100%;object-fit:cover;border-radius:10px;display:block">'
                 :'<div style="width:100%;height:100%;border-radius:10px;background:'+g.col[0]+'"></div>';
  var btn='<button type="button" data-i="'+i+'" style="width:30%;min-width:90px;height:96px;padding:0;overflow:hidden;border-radius:12px;border:1px solid var(--line,#ccc);background:transparent">'+inner+'</button>';
  (g.src?arts:cols).push(btn)});
 var h='<h3 style="margin:0 0 10px;font-size:17px">اختر خلفية الصورة</h3>';
 if(defSrc)h+='<button type="button" id="shbgd" style="width:100%;padding:12px;margin:0 0 12px;border:0;border-radius:12px;background:#3b2a26;color:#fff;font-family:inherit;font-size:16px;font-weight:700">مشاركة بصورة الإشعار</button>';
 if(arts.length)h+='<div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center">'+arts.join("")+'</div>';
 if(cols.length)h+='<div style="margin:12px 0 8px;font-size:14px;opacity:.7">أو خلفية بلون واحد</div><div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center">'+cols.join("")+'</div>';
 h+='</div><button type="button" id="shbgx" style="margin-top:12px;width:100%;padding:10px;border:1px solid var(--line,#ccc);border-radius:12px;background:transparent;color:inherit">إلغاء</button>';
 b.innerHTML=h;o.appendChild(b);document.body.appendChild(o);
 o.onclick=function(e){if(e.target===o)o.remove()};
 b.querySelector("#shbgx").onclick=function(){o.remove()};
 var bd=b.querySelector("#shbgd");if(bd)bd.onclick=function(){o.remove();_shareBg(L[0],t,r)};
 b.querySelectorAll("button[data-i]").forEach(function(el){el.onclick=function(){var g=L[+el.getAttribute("data-i")];o.remove();_shareBg(g,t,r)}})}
function shareArt(t,r,defSrc){t=String(t).replace(/[★☆⭐]/g,"").replace(/\s+/g," ").trim();
 try{shBg(t,r,defSrc||"");return}catch(e){}
 _toast("تعذر فتح اختيار الخلفية");_shareBg({src:"share-art-1.jpg"},t,r)}
function artTone(im){const S=72,c=document.createElement("canvas");c.width=S;c.height=S;const g=c.getContext("2d");
 g.drawImage(im,0,0,im.naturalWidth,im.naturalHeight,0,0,S,S);
 let d;try{d=g.getImageData(0,0,S,S).data}catch(e){return ["#3a2a1e","#1d140c","58,42,30"]}
 let r=0,gg=0,b=0,n=0;
 for(let i=0;i<d.length;i+=4){const R=d[i],G=d[i+1],B=d[i+2],l=0.2126*R+0.7152*G+0.0722*B;if(l>238)continue;r+=R;gg+=G;b+=B;n++}
 if(!n)return ["#3a2a1e","#1d140c","58,42,30"];
 r/=n;gg/=n;b/=n;
 const mx=Math.max(r,gg,b)/255,mn=Math.min(r,gg,b)/255,dd=mx-mn;
 let h=0;if(dd){const R=r/255,G=gg/255,B=b/255;
  if(mx===R)h=((G-B)/dd)%6;else if(mx===G)h=(B-R)/dd+2;else h=(R-G)/dd+4;h*=60;if(h<0)h+=360}
 let s2=mx?(dd/mx):0;s2=Math.min(0.5,Math.max(0.18,s2));
 const hsl=(H,S2,L)=>{const C=(1-Math.abs(2*L-1))*S2,X=C*(1-Math.abs((H/60)%2-1)),m=L-C/2;let R1=0,G1=0,B1=0;
  if(H<60){R1=C;G1=X}else if(H<120){R1=X;G1=C}else if(H<180){G1=C;B1=X}else if(H<240){G1=X;B1=C}else if(H<300){R1=X;B1=C}else{R1=C;B1=X}
  const f=q=>Math.round((q+m)*255);return [f(R1),f(G1),f(B1)]};
 let L1=0.26;const cf=(a)=>{const f=q=>{q/=255;return q<=0.03928?q/12.92:Math.pow((q+0.055)/1.055,2.4)};return 1.05/(0.2126*f(a[0])+0.7152*f(a[1])+0.0722*f(a[2])+0.05)};
 let top=hsl(h,s2,L1);while(cf(top)<7&&L1>0.09){L1-=0.02;top=hsl(h,s2,L1)}
 const bot=hsl(h,s2,Math.max(0.06,L1-0.13));
 const hex=a=>"#"+a.map(q=>("0"+q.toString(16)).slice(-2)).join("");
 return [hex(top),hex(bot),top.join(","),bot.join(",")]}
