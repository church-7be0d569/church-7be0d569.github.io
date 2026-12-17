// Extras 3: app lock for private pages (APK), backup/restore, streak, offline download.
/* TODAY: رقم اليوم بتوقيت القاهرة (أيام من 1970) — كان ناقص وsStreak/sMark/streakTile بيعتمدوا عليه */
window.TODAY=window.TODAY||function TODAY(){try{const p=new Intl.DateTimeFormat("en-CA",{timeZone:"Africa/Cairo",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date()).split("-");return Math.floor(Date.UTC(+p[0],+p[1]-1,+p[2])/864e5)}catch(e){return Math.floor(Date.now()/864e5)}};
const BKEYS=/^(bm1|jr1|ex1|qwk|qb_.*|hl1|plog|pdone|pdays|plan|th|ac|fz|rm|calm|lock|lang)$/;
/* lock (device PIN / pattern / biometric through Android's own screen; only in the APK) */
let UNL=false,_pend=null;
document.addEventListener("visibilitychange",()=>{if(document.hidden)UNL=false});
function lockOn(){return !!(SG("lock",0)&&window.Native&&Native.unlock&&Native.canLock&&Native.canLock())}
function guard(fn){if(!lockOn()||UNL){fn();return}_pend=fn;Native.unlock()}
function onUnlock(ok){if(ok){UNL=true;const f=_pend;_pend=null;if(f)f()}else{_pend=null;toast("لم يتم فتح الصفحة")}}
{const _j=(typeof jr!=="undefined"&&jr)?jr:function(){},_e=(typeof exm!=="undefined"&&exm)?exm:function(){};jr=function(){guard(_j)};exm=function(){guard(_e)}}
function lockT(){if(!(window.Native&&Native.canLock&&Native.canLock())){toast("فعّل قفل الشاشة في الموبايل أولًا");return}SW("lock",SG("lock",0)?0:1);settings()}
/* backup + restore */
function bkJson(){const d={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(BKEYS.test(k))d[k]=localStorage.getItem(k)}return JSON.stringify({app:"church-georgios",v:1,t:Date.now(),d})}
function bkSave(){const j=bkJson();if(window.Native&&Native.saveBackup){Native.saveBackup(j);return}
const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([j],{type:"application/json"}));a.download="church-app-backup.json";document.body.appendChild(a);a.click();a.remove()}
function bkPick(){if(window.Native&&Native.pickBackup){Native.pickBackup();return}
const i=document.createElement("input");i.type="file";i.accept=".json,application/json";i.onchange=()=>{const f=i.files[0];if(f)f.text().then(restoreBackup)};i.click()}
function restoreBackup(t){let j;try{j=JSON.parse(t)}catch(e){}
if(!j||j.app!=="church-georgios"||!j.d){toast("الملف غير صالح");return}
let n=0;for(const k in j.d)if(BKEYS.test(k)){try{localStorage.setItem(k,j.d[k]);n++}catch(e){}}
toast("تمت الاستعادة ("+AR(n)+" عنصرًا)");setTimeout(()=>location.reload(),1200)}
/* streak: days with a recorded reading chapter or a tap on "I prayed/read today" */
const pdl=()=>SG("pdays",[]);
function sDays(){return [...new Set([...(SG("plog",[])),...pdl()])]}
function sStreak(){const l=sDays(),t=TODAY();let s=0,d=l.includes(t)?t:t-1;while(l.includes(d)){s++;d--}return s}
function sMark(){const l=pdl(),t=TODAY();if(!l.includes(t)){l.push(t);SW("pdays",l)}toast("سجلنا اليوم");home()}
function streakTile(){const t=TODAY(),done=sDays().includes(t);return `<div class="tile"><b>أيام متتالية: ${AR(sStreak())}</b><span>${done?"سجلت اليوم، بارك الله فيك":"سجل أنك صليت أو قرأت اليوم"}</span>${done?"":`<button class="tkb" onclick="sMark()">صليت أو قرأت اليوم</button>`}<span class="tag">محفوظ على موبايلك فقط</span></div>`}
if(typeof home==="function"){const _h=home;home=function(){_h();const d=document.createElement("div");d.innerHTML=streakTile();const b=document.getElementById("body"),t=b.querySelector(".tile.vod");t?t.after(d.firstChild):b.prepend(d.firstChild)}}
/* offline: download the optional Bible editions (ONAV, tashkeel) so everything works without internet */
const OFF=[...Array(6).keys()].map(i=>"bible_on"+i+".js").concat([...Array(5).keys()].map(i=>"bible_tk"+i+".js"));
async function offDl(){const b=$("#offb");let n=0;for(const f of OFF){try{await fetch(f);}catch(e){toast("تعذر التحميل، تحقق من الإنترنت");return}n++;if(b)b.textContent="جارٍ التحميل "+AR(n)+" من "+AR(OFF.length)}SW("offd",1);settings()}
if(typeof remUI==="function"){const _r=remUI;remUI=function(){const ok=window.Native&&Native.canLock&&Native.canLock();return _r()+
`<h3>الخصوصية والنسخ الاحتياطي</h3>${window.Native&&Native.unlock?`<button class="tkb ${SG("lock",0)?"on":""}" onclick="lockT()">قفل مفكرة الصلاة وفحص الضمير: ${SG("lock",0)?"مفعّل":"غير مفعّل"}</button><p class="sub tkn">يطلب بصمة أو رمز قفل الموبايل. ${ok?"":"فعّل قفل الشاشة في الموبايل أولًا. "}القفل يخفي الصفحتين فقط، والكتابات نفسها غير مشفرة على الموبايل.</p>`:`<p class="sub tkn">القفل متاح في تطبيق الأندرويد فقط.</p>`}
<button class="tkb" onclick="bkSave()">حفظ نسخة احتياطية (ملف)</button><button class="tkb" onclick="bkPick()">استعادة من ملف</button>
<p class="sub tkn">تشمل الآيات المفضلة والمفكرة والنتائج والإعدادات والتلوين. الملف غير مشفر، فاحفظه في مكان خاص.</p>
<h3>العمل بدون إنترنت</h3><p class="sub tkn">الأقسام الأساسية والكتاب المقدس (فان دايك) تعمل بدون إنترنت بعد أول فتح. لتشغيل الترجمة الثانية والنص المشكول أيضًا حمّلهما مرة واحدة (حوالي ١٨ ميجا).</p><button class="tkb ${SG("offd",0)?"on":""}" id="offb" onclick="offDl()">${SG("offd",0)?"تم التحميل · اضغط للتحديث":"تحميل كل النصوص للعمل بدون إنترنت"}</button>`}}
/* what's new: shown once per version, and from Settings */
const WNV=23;
const WN=[[24,"جديد في هذا التحديث",["التاريخ الميلادي والقبطي في الصفحة الرئيسية","التشكيل ثابت على نص الكتاب المقدس، وتشكيل آلي لباقي النصوص"]],[23,"جديد في هذا التحديث",["اسأل الكتاب: اكتب إحساسك واحصل على آيات من فان دايك مع تأمل قصير، بدون إنترنت","تصحيح أسماء بعض الأسفار في جدول القراءات (العبرانيين ورسائل يعقوب وبطرس ويوحنا ويهوذا)"]],[22,"التحديث السابق",["قراءات القداس واليوم والأحد من القطمارس القبطي (إشارات فقط) مع نص فان دايك"]],[21,"التحديث السابق",["اختبار يومي للأطفال مع نجوم","مشاركة قديس اليوم كصورة","إحصائيات القراءة: الأيام المتتالية والفصول","التاريخ القبطي لليوم وغدًا في الصفحة الرئيسية","قراءات اليوم والأحد (مقترحة من فان دايك، وليست قراءات القداس الرسمية)","الكتاب في سنة مع علامات إنجاز تحفظ على موبايلك","عداد المسبحة بلمسة واحدة","معجم الكنيسة لشرح الكلمات الصعبة","سير القديسين في الشريط العلوي وفي الصفحة الرئيسية"]],[18,"التحديث السابق",["الوضع الداكن وتغيير حجم الخط وألوان التطبيق","آياتي المفضلة، ومفكرة الصلاة، وفحص الضمير (على موبايلك فقط)","مشاركة الآية كصورة","مسابقة بمستويات (للأطفال، سهل، متوسط، صعب) وتحدي أسبوعي","الأعياد والأصوام مع العد التنازلي والتذكير","قديس اليوم، وقصص الأطفال، وكيف أصلي، وأسئلة عن الإيمان","متابعة القراءة اليومية وأيام متتالية","البحث داخل نص الكتاب المقدس","وضع القراءة الهادئ ورمز QR لمشاركة التطبيق","نسخة احتياطية واستعادة، والعمل بدون إنترنت","خيار اللغة الإنجليزية للقوائم","في تطبيق الأندرويد: تذكير بالقداس، ومشاركة الصور، وقفل بالبصمة أو الرمز"]]];
function wnHTML(){return WN.map(e=>`<h3>${e[1]}</h3><ul class="list">${e[2].map(x=>`<li><div>${x}</div></li>`).join("")}</ul>`).join("")}
function wnShow(){if(document.getElementById("sg-ov")||document.querySelector("#bdSheetWrap.on"))return;const o=document.createElement("div");o.id="wnov";o.style.cssText="position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:99;display:flex;align-items:center;justify-content:center;padding:18px";
o.innerHTML=`<div style="background:var(--bg);color:var(--ink);border-radius:16px;padding:18px;max-height:85vh;overflow:auto;max-width:520px;width:100%"><div style="display:flex;align-items:center;justify-content:space-between;gap:10px"><h2 style="margin:0 0 6px">ما الجديد</h2><button type="button" onclick="wnClose()" aria-label="إغلاق" style="border:0;background:transparent;color:var(--ink);font-size:22px;line-height:1;padding:2px 10px;cursor:pointer;font-family:inherit">✕</button></div>${wnHTML()}<button class="tile" onclick="wnClose()"><b>تمام</b></button></div>`;document.body.appendChild(o)}
function wnClose(){SW("wnseen",WNV);const o=document.getElementById("wnov");if(o)o.remove()}
var __wnT=0;function __wnMaybe(){__wnT++;if(SG("wnseen",0)>=WNV)return;if(document.querySelector(".qo"))return;if(document.getElementById("sg-ov")||document.getElementById("wnov")||document.querySelector("#bdSheetWrap.on")){if(__wnT<12)setTimeout(__wnMaybe,4000);return;}wnShow()}if(document.readyState==="complete")setTimeout(__wnMaybe,1500);else window.addEventListener("load",function(){setTimeout(__wnMaybe,1500)});
if(typeof remUI==="function"){const _r=remUI;remUI=function(){return _r()+`<h3>ما الجديد</h3><button class="tkb" onclick="wnShow()">عرض ما الجديد</button>`}}
