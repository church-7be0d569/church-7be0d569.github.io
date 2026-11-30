/* v116: خريطة الحياة + تأمل اليوم. Staged. */
(function(){
function E(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}
var TAG='<span class="tag">يراجع مع كاهن الرعية</span>';
var LM=[
{t:"أين أنا الآن؟",q:["كيف أصف حياتي اليوم في ثلاث كلمات؟","ما الذي أشعر بالامتنان له هذه الأيام؟","ما الذي يتعبني أو يقلقني الآن؟","هل أحاول أن أقرر تحت ضغط من أحد أو من الوقت؟ ما الذي يدفعني فعلًا؟","من الأشخاص الذين أثق بهم ويعرفونني جيدًا؟"]},
{t:"ما الذي يعطيني حياة؟",q:["متى شعرت أنني أنا على حقيقتي، وأن حياتي لها معنى؟","ما الأعمال أو الخدمات التي أقوم بها فيزداد فيها فرحي وسلامي، حتى عندما أتعب؟","ما المواهب التي يقول لي الناس إنها فيّ؟","ما الذي أخاف منه عندما أفكر في المستقبل؟ وهل هو خوف حقيقي أم صورة في ذهني؟","لو لم أخشَ حكم أحد، ماذا كنت سأتمنى أن أعيش؟"]},
{t:"أصغي لله",q:["كم من الوقت أخصصه للصمت والصلاة كل يوم؟ وماذا أستطيع أن أضيف بسهولة؟","ما الآية أو المقطع من الإنجيل الذي يعود إلى قلبي مرارًا؟","ماذا يقول لي الله في هذا المقطع عن حياتي؟","عندما أتخيل نفسي أضع هذا السؤال بين يديه، ما الذي أشعر به؟ سلام، أم خوف، أم شيئًا آخر؟","هل هناك ذنب أو جرح قديم يحتاج إلى سر الاعتراف أو إلى حديث مع أب روحي؟"]},
{t:"ثلاثة طرق للنظر فيها",sub:[
{t:"الزواج",q:["هل أرى نفسي أحب أن أعطي حياتي لشخص واحد ولأسرة، بالأمانة والصبر والتضحية؟","ماذا أفهم من معنى الزواج كسر في الكنيسة؟","هل أعرف شخصًا أو أسرة أرى فيها قدوة في الزواج؟ ماذا أتعلم منهم؟","هل أنا مستعد للحوار والغفران كل يوم مع شريك الحياة؟"]},
{t:"الكهنوت",q:["هل أحس برغبة هادئة وثابتة في خدمة الله والناس بالأسرار والكلمة، وليس فقط بحماس مؤقت؟","هل لاحظ آخرون، مثل كاهن الرعية، علامات تدعوني إلى التفكير في الخدمة الكهنوتية؟","هل أستطيع أن أتخيل حياة الطاعة والخدمة والاستعداد أن أُرسَل حيث تحتاج الكنيسة؟","ما رأي كاهن الرعية في هذا السؤال؟ وهل تحدثت معه؟"]},
{t:"الرهبنة والحياة المكرسة",q:["هل أشتاق إلى حياة تتمركز حول الصلاة والجماعة والخدمة، وأن أضع الله أولًا؟","كيف أعيش اليوم الصمت والصلاة والعمل؟ وهل أجد فيها سلامًا؟","هل زرت دير أو جماعة رهبانية وتعرفت على حياتهم عن قرب؟","هل لدي مرشد روحي يعرف قصتي ويرافقني بهدوء؟"]}
]},
{t:"الخطوة التالية",q:["مع من سأتحدث هذا الأسبوع: كاهن الرعية، أب اعتراف، أو مرشد روحي؟","ما الخطوة الصغيرة التي أستطيع أن أخطوها دون أن أقرر شيئًا نهائيًا؟ (زيارة، لقاء، رياضة روحية، صلاة مدة أسبوع)","ما الذي أحتاج أن أنتظر فيه، دون عجلة؟","ما الصلاة التي سأرددها كل يوم في هذه الفترة؟"]}
];
function ld(){try{return JSON.parse(localStorage.getItem("lm_a")||"{}")}catch(e){return{}}}
function sv(k,v){var a=ld();if(v&&v.trim())a[k]=v;else delete a[k];try{localStorage.setItem("lm_a",JSON.stringify(a))}catch(e){}}
function cnt(pre,n){var a=ld(),c=0;for(var i=0;i<n;i++)if(a[pre+"_"+i])c++;return c}
window.lmMain=function(){
var a=ld(),h='<button class="back" onclick="more43all()">← المزيد</button><h2>خريطة الحياة</h2>'+
'<div class="note"><b>القرار لك وحدك مع الله.</b> هذه الأسئلة تساعدك أن تفكر وتصلي في دعوتك: الزواج أو الكهنوت أو الرهبنة. التطبيق لا يعطيك نتيجة ولا درجات ولا يقرر عنك. إجاباتك تبقى على هاتفك فقط. ننصحك أن تتحدث مع كاهن الرعية أو أب اعتراف.</div>'+TAG;
LM.forEach(function(s,i){var n=s.q?s.q.length:0;h+='<button class="tile" onclick="lmSec('+i+')"><b>'+(i+1)+". "+s.t+'</b><span>'+(s.sub?"الزواج · الكهنوت · الرهبنة":"اكتب إجاباتك إن أردت، ولا يلزم الإجابة عن كل سؤال")+'</span></button>'});
h+='<button class="tile" onclick="lmMine()"><b>ما كتبته</b><span>اقرأ إجاباتك في مكان واحد</span></button>';
el(h,"more");window.scrollTo(0,0)};
function qs(pre,q){var a=ld();return q.map(function(x,j){var k=pre+"_"+j;return '<div class="sd-card" style="margin-bottom:12px"><div style="font-weight:700;margin-bottom:8px">'+E(x)+'</div><textarea rows="3" style="width:100%;box-sizing:border-box;font:inherit;padding:10px;border:1px solid var(--line);border-radius:12px;background:transparent;color:var(--ink)" placeholder="اكتب هنا، أو فكر في صمت" oninput="lmSave(\''+k+'\',this.value)">'+E(a[k]||"")+'</textarea></div>'}).join("")}
window.lmSave=function(k,v){sv(k,v)};
window.lmSec=function(i){var s=LM[i];if(s.sub){var h='<button class="back" onclick="lmMain()">← خريطة الحياة</button><h2>'+s.t+'</h2><p class="sub">لا تختر الآن. فقط تأمل في كل طريق بهدوء.</p>';s.sub.forEach(function(x,j){h+='<button class="tile" onclick="lmSub('+j+')"><b>'+x.t+'</b></button>'});el(h,"more");window.scrollTo(0,0);return}
el('<button class="back" onclick="lmMain()">← خريطة الحياة</button><h2>'+s.t+'</h2>'+qs("s"+i,s.q)+'<div class="note">خذ وقتك. لا يوجد جواب صحيح أو خاطئ هنا.</div>',"more");window.scrollTo(0,0)};
window.lmSub=function(j){var x=LM[3].sub[j];el('<button class="back" onclick="lmSec(3)">← ثلاثة طرق</button><h2>'+x.t+'</h2>'+qs("w"+j,x.q)+'<div class="note">لا تحتاج أن تعرف الآن. اطلب النور، وتحدث مع من يرافقك روحيًا.</div>',"more");window.scrollTo(0,0)};
window.lmMine=function(){var a=ld(),h='<button class="back" onclick="lmMain()">← خريطة الحياة</button><h2>ما كتبته</h2>',any=0;
function add(t,pre,q){q.forEach(function(x,j){var v=a[pre+"_"+j];if(v){any=1;h+='<div class="sd-card" style="margin-bottom:12px"><div style="font-size:14px;color:var(--ink2)">'+E(t)+'</div><div style="font-weight:700;margin:4px 0">'+E(x)+'</div><div>'+E(v).replace(/\n/g,"<br>")+'</div></div>'}})}
LM.forEach(function(s,i){if(s.sub)s.sub.forEach(function(x,j){add(x.t,"w"+j,x.q)});else add(s.t,"s"+i,s.q)});
if(!any)h+='<p class="sub">لم تكتب شيئًا بعد.</p>';else h+='<button class="tile" onclick="lmClear()"><b>مسح كل ما كتبته</b><span>يحذف الإجابات من هذا الهاتف</span></button>';
el(h,"more");window.scrollTo(0,0)};
window.lmClear=function(){if(confirm("مسح كل إجاباتك من هذا الهاتف؟")){try{localStorage.removeItem("lm_a")}catch(e){}lmMain()}};

var PD=null;
function lp(cb){if(PD)return cb(PD);fetch("pod.json",{cache:"no-cache"}).then(function(r){return r.json()}).then(function(d){PD=d;cb(d)}).catch(function(){cb([])})}
window.podMain=function(){lp(function(d){
var h='<button class="back" onclick="more43all()">← المزيد</button><h2>تأمل اليوم</h2><p class="sub">تأمل قصير بصوت هادئ، نحو ثلاث دقائق.</p>'+TAG;
if(!d.length){h+='<p class="sub">لا توجد تأملات بعد.</p>'}else{
var dt=new Date(),n=Math.floor(Date.UTC(dt.getFullYear(),dt.getMonth(),dt.getDate())/864e5)%d.length;
h+='<button class="tile" onclick="podOpen('+n+')"><b>تأمل اليوم: '+E(d[n].t)+'</b><span>'+E(d[n].v)+'</span></button>';
h+='<h3 style="margin-top:18px">كل التأملات</h3>';
d.forEach(function(x,i){h+='<button class="tile" onclick="podOpen('+i+')"><b>'+E(x.t)+'</b><span>'+E(x.v)+'</span></button>'})}
el(h,"more");window.scrollTo(0,0)})};
window.podOpen=function(i){lp(function(d){var x=d[i];if(!x)return;
el('<button class="back" onclick="podMain()">← تأمل اليوم</button><h2>'+E(x.t)+'</h2><p class="sub">'+E(x.v)+'</p>'+TAG+
'<div class="sd-card" style="margin:12px 0"><audio id="podA" controls preload="none" style="width:100%" src="'+E(x.f)+'"></audio><div id="podM" class="sub" style="margin-top:6px"></div></div>'+
'<div class="sd-card" style="line-height:2">'+E(x.x).replace(/\n\n/g,"</p><p>").replace(/\n/g,"<br>").replace(/^/,"<p>")+'</p></div>',"more");
var a=document.getElementById("podA");if(a)a.addEventListener("error",function(){var m=document.getElementById("podM");if(m)m.textContent="الصوت لم يصل بعد، يمكنك قراءة النص."});window.scrollTo(0,0)})};

var _m=window.more43all;
window.more43all=function(){_m();var b=document.getElementById("body");if(!b||document.getElementById("lm49"))return;
b.insertAdjacentHTML("beforeend",'<div id="lm49"><button class="tile" onclick="lmMain()"><b>خريطة الحياة</b><span>أسئلة تساعدك على التفكير والصلاة في دعوتك</span></button><button class="tile" onclick="podMain()"><b>تأمل اليوم</b><span>تأمل صوتي قصير</span></button></div>')};

/* meetings: tappable event entries (events.json) */
var EV=null;function nd(t){return String(t||"").replace(/[\u064B-\u0652\u0670\u0640]/g,"").replace(/\s+/g," ").trim()}
function le(cb){if(EV)return cb(EV);fetch("events.json",{cache:"no-cache"}).then(function(r){return r.json()}).then(function(d){var n=new Date(),t=n.getFullYear()+"-"+("0"+(n.getMonth()+1)).slice(-2)+"-"+("0"+n.getDate()).slice(-2);EV=d.filter(function(x){return !x.until||x.until>=t});cb(EV)}).catch(function(){cb([])})}
window.evOpen=function(i){le(function(d){var x=d[i];if(!x)return;
el('<button class="back" onclick="times30()">← المواعيد</button><h2>'+E(x.t)+'</h2><p class="sub">'+E(x.w||"")+'</p><img src="'+E(x.img)+'" alt="'+E(x.t)+'" style="width:100%;height:auto;border-radius:14px;display:block;margin:10px 0">',"church");window.scrollTo(0,0)})};
var _t30=window.times30;
if(typeof _t30==="function")window.times30=function(){_t30.apply(this,arguments);var __r=function(){le(function(d){if(!d.length)return;var b=document.getElementById("body");if(!b||b.querySelector(".evh"))return;var any=0;
[].forEach.call(b.querySelectorAll("div"),function(el2){if(el2.children.length||!el2.textContent)return;var nm=nd(el2.textContent);d.forEach(function(x,i){if(nm.indexOf(nd(x.m))!==0||nm.length>nd(x.m).length+12||el2.getAttribute("data-ev"))return;any=1;el2.setAttribute("data-ev","1");el2.style.cssText+=";text-decoration:underline;cursor:pointer";el2.setAttribute("role","button");el2.onclick=function(){evOpen(i)};el2.insertAdjacentHTML("beforeend",' <span style="display:inline-block;background:#c9a227;color:#3a1c0a;border-radius:999px;padding:1px 10px;font-size:13px;font-weight:700;text-decoration:none">حدث جديد</span>')})});
if(any){var tl=[].filter.call(b.querySelectorAll(".tile"),function(t){return /الاجتماعات/.test(t.textContent)})[0];(tl||b).insertAdjacentHTML("beforeend",'<div class="evh" style="display:none"></div>')}})};__r();setTimeout(__r,700);setTimeout(__r,2000)};

/* QR for the app download link (Settings). Matrix comes from qr.json (precomputed, no external service). */
function qrCard(cb){fetch("version.json?t="+Date.now(),{cache:"no-store"}).then(function(r){return r.json()}).then(function(v){return fetch("qr.json",{cache:"no-cache"}).then(function(r){return r.json()}).then(function(q){var m=q[v.url];if(!m)return cb(null);cb({m:m,u:"https://church-7be0d569.github.io/"+v.url})})}).catch(function(){cb(null)})}
function qrCanvas(m,withText){var n=m.length,z=16,pad=4,w=(n+pad*2)*z,h=withText?w+170:w,c=document.createElement("canvas");c.width=w;c.height=h;var x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,w,h);x.fillStyle="#000";
for(var r=0;r<n;r++)for(var i=0;i<n;i++)if(m[r].charAt(i)==="1")x.fillRect((i+pad)*z,(r+pad)*z,z,z);
if(withText){x.fillStyle="#3b2a26";x.textAlign="center";x.direction="rtl";x.font="bold 34px sans-serif";x.fillText("تطبيق كنيسة مارجرجس للأقباط الكاثوليك",w/2,w+50);x.font="28px sans-serif";x.fillText("امسح الرمز بكاميرا الموبايل لتحميل التطبيق",w/2,w+105)}
return c}
window.qrShare=function(){qrCard(function(d){if(!d)return;var c=qrCanvas(d.m,true),t="امسح الرمز لتحميل تطبيق كنيسة مارجرجس للأقباط الكاثوليك بجهينة";
try{if(window.Native&&Native.shareImage){Native.shareImage(c.toDataURL("image/png").split(",")[1],t);return}}catch(e){}
c.toBlob(function(b){try{var f=new File([b],"church-app-qr.png",{type:"image/png"});if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],text:t}).catch(function(){});return}}catch(e){}
var im=document.getElementById("qrimg");if(im){im.src=c.toDataURL("image/png")}alert("اضغط مطولًا على الصورة لحفظها")},"image/png")})};
var WEBV="v118";var _stg=settings;
settings=function(){_stg.apply(this,arguments);try{var b=document.getElementById("body");if(b&&!document.getElementById("vlab")){b.insertAdjacentHTML("beforeend",'<p id="vlab" class="sub" dir="ltr" style="text-align:center;font-size:12px">files: '+WEBV+" · new:"+(window.__NEW?"yes":"no")+" · video:"+(window.NativePh&&typeof NativePh.shareVideo)+"</p>")}if(!b||document.getElementById("qrcard"))return;qrCard(function(d){if(!d||document.getElementById("qrcard")||!document.getElementById("body"))return;var c=qrCanvas(d.m,false);
document.getElementById("body").insertAdjacentHTML("beforeend",'<div id="qrcard" class="sd-card" style="text-align:center;margin:16px 0"><h3 style="border:0;padding:0">رمز QR لتحميل التطبيق</h3><p class="sub">يفتح رابط التحميل لمن يمسحه بكاميرا الموبايل.</p><img id="qrimg" alt="QR" src="'+c.toDataURL("image/png")+'" style="width:220px;height:220px;image-rendering:pixelated;border-radius:8px;background:#fff"><div dir="ltr" class="sub" style="word-break:break-all;font-size:12px">'+E(d.u)+'</div><button class="tile" onclick="qrShare()"><b>شارك رمز QR كصورة</b></button></div>')})}catch(e){}};
})();

/* drawer: life map + podcast under المزيد */
try{var _b49=bar;bar=function(){var s=_b49.apply(this,arguments);try{return s.replace(/(<h4 class="ah[^"]*" onclick="acc43\(this\)">المزيد<\/h4><div class="acc[^"]*">[\s\S]*?)(<\/div>)/,function(m,a,c){return a+'<button class="di" onclick="dr(0);lmMain();scrollTo(0,0)">خريطة الحياة</button><button class="di" onclick="dr(0);podMain();scrollTo(0,0)">تأمل اليوم</button>'+c})}catch(e){return s}}}catch(e){}

/* meetings v2: robust, observer-driven (survives re-render and diacritic spans) */
(function(){var tm=0;
function ap(){try{le(function(d){if(!d||!d.length)return;var b=document.getElementById("body");if(!b||b.querySelector(".evh"))return;
var hd=null;[].forEach.call(b.querySelectorAll("*"),function(e){if(!e.children.length&&nd(e.textContent).indexOf("الاجتماعات والخدمات")>=0&&!hd)hd=e});if(!hd)return;
var c=hd,m0=nd(d[0].m);while(c.parentNode&&c.parentNode!==b&&nd(c.textContent).indexOf(m0)<0)c=c.parentNode;
d.forEach(function(x,i){var m=nd(x.m);var all=[].slice.call(c.querySelectorAll("*")).filter(function(e){var t=nd(e.textContent);return t.indexOf(m)===0&&t.length<=m.length+12&&!e.getAttribute("data-ev")});
all.forEach(function(e){if([].some.call(e.querySelectorAll("*"),function(k){var t=nd(k.textContent);return t.indexOf(m)===0&&t.length<=m.length+12}))return;e.setAttribute("data-ev","1");e.style.cssText+=";text-decoration:underline;cursor:pointer";e.setAttribute("role","button");e.setAttribute("onclick","evOpen("+i+")");if(!e.querySelector(".evb"))e.insertAdjacentHTML("beforeend",' <span class="evb" style="display:inline-block;background:#c9a227;color:#3a1c0a;border-radius:999px;padding:1px 10px;font-size:13px;font-weight:700;text-decoration:none">حدث جديد</span>')})});
if(!b.querySelector(".evh"))c.insertAdjacentHTML("afterend",'<div class="evh" style="display:none"></div>')})}catch(e){}}
try{new MutationObserver(function(){clearTimeout(tm);tm=setTimeout(ap,40)}).observe(document.getElementById("app")||document.body,{childList:true,subtree:true});setTimeout(ap,300)}catch(e){}
})();

/* news ticker (v21+): home + meetings screen */
(function(){var T="اضغط هنا لمعرفة احداث الاجتماع الخاص بك إن وجدت",tm=0;
var st=document.createElement("style");st.textContent="#tk49{direction:ltr;overflow:hidden;white-space:nowrap;background:#6b1e2e;color:#fff;border-radius:12px;margin:6px 0 10px;padding:0;width:100%;box-sizing:border-box;height:46px;line-height:46px;position:relative}#tk49 span{display:inline-block;direction:rtl;font-size:17px;font-weight:700;padding:0 8px;line-height:46px;animation:tk49 14s linear infinite;will-change:transform}@keyframes tk49{from{transform:translateX(-100%)}to{transform:translateX(100vw)}}";document.head.appendChild(st);
function fb(){try{var a=document.getElementById("app");if(!a||a.querySelector("nav.topbar"))return;var n=a.querySelector("nav.tabs");if(typeof bar!=="function")return;var t=document.createElement("div");t.innerHTML=bar();var nb=t.querySelector("nav.topbar");if(!nb)return;if(n)n.parentNode.replaceChild(nb,n);else a.insertBefore(nb,a.firstChild)}catch(e){}}
function tk(){fb();try{var b=document.getElementById("body");if(!b)return;var ex=b.querySelector("#tk49"),w=b.querySelector(".v41b");
if(w&&w.parentNode){if(ex){if(ex.nextElementSibling!==w)w.parentNode.insertBefore(ex,w);return}}else if(ex){return}
if(!w){var ok=false;[].forEach.call(b.querySelectorAll("*"),function(e){if(!ok&&!e.children.length&&String(e.textContent).replace(/[\u064B-\u0652\u0670\u0640]/g,"").indexOf("الاجتماعات والخدمات")>=0)ok=true});if(!ok)return}
var d=document.createElement("div");d.id="tk49";d.style.cursor="pointer";d.setAttribute("role","button");d.setAttribute("onclick","try{times30()}catch(e){};window.scrollTo(0,0)");d.setAttribute("aria-label",T);d.innerHTML="<span>"+T+"</span>";if(w&&w.parentNode)w.parentNode.insertBefore(d,w);else b.insertBefore(d,b.firstChild)}catch(e){}}
try{new MutationObserver(function(){clearTimeout(tm);tm=setTimeout(tk,40)}).observe(document.getElementById("app")||document.body,{childList:true,subtree:true});setTimeout(tk,300)}catch(e){}
})();
