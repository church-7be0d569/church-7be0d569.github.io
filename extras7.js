// Extras 7: daily and Sunday readings from the Coptic Orthodox Katameros (references only, 2026 to 2028).
// The reference table is in katameros.js (CC BY 4.0). Bible text shown is Van Dyck (public domain).
const KSV=["صلاة الغروب (العشية)","صلاة باكر","القداس"],KSL=["مزمور","إنجيل","البولس","الكاثوليكون","الإبركسيس"],KORD=[2,3,4,0,1];
const KD=n=>new Date(n*864e5).toISOString().slice(0,10);
const DAYN=["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"];
function kRef(x){const b=x[0],a=x[1],v=x[2],c=x[3],w=x[4];return NAMES[b]+` <bdi dir="ltr">`+AR(a)+":"+AR(v)+(a===c?(v===w?"":"-"+AR(w)):"-"+AR(c)+":"+AR(w))+"</bdi>"}
function kTxt(x){const b=x[0];let h="";for(let c=x[1];c<=x[3];c++){const vs=BC(b,c-1);if(!vs)continue;const s=c===x[1]?x[2]:1,e=c===x[3]?x[4]:vs.length;
if(x[3]>x[1])h+=`<h3 class="ph">${NAMES[b]} ${AR(c)}</h3>`;
for(let k=s;k<=e&&k<=vs.length;k++)h+=`<p><span class="vn">${AR(k)}</span>${vs[k-1]}</p>`}return h}
function kOpen(n,si,li,gi){const day=KAT[KD(n)],e=day.find(z=>z[0]===si&&z[1]===li),x=e[2][gi];
el(`${back("readings("+n+")","القراءات")}<h2>${KSL[li]}: ${kRef(x)}</h2><div class="note">${KSV[si]} · ${DAYN[dowOf(n)]} ${copTxt(n)}.<br>الجدول من القطمارس القبطي الأرثوذكسي، والنص من ترجمة فان دايك (ملك عام). يراجع مع كاهن الرعية.</div>${li===0&&x[5]?`<p class="sub">في الترقيم السبعيني: مزمور ${AR(x[5])}</p>`:""}<div class="txt">${kTxt(x)}</div>`,"rd")}
function readings(n){const t0=TODAY();n=(typeof n==="number")?n:t0;const day=KAT[KD(n)];
const nav=`<div class="nav"><button onclick="readings(${n-1})">اليوم السابق</button><button onclick="readings(${n+1})">اليوم التالي</button></div>`;
let h=`${back("home()","الرئيسية")}<h2>قراءات اليوم</h2><div class="note">هذا الجدول يتبع القطمارس القبطي الأرثوذكسي، وليس جدول الكنيسة القبطية الكاثوليكية. يعرض الإشارات فقط، والنص من فان دايك (ملك عام). يراجع مع كاهن الرعية.</div>
<h3>${DAYN[dowOf(n)]} ${FD(n)}${n===t0?" · اليوم":""}</h3><p class="sub">${copTxt(n)}</p>`;
if(!day){h+=`<div class="note">جدول القراءات متاح من ١ يناير ٢٠٢٦ إلى ٣١ ديسمبر ٢٠٢٨ فقط.</div>`+nav;el(h,"rd");return}
for(let s=0;s<3;s++){const es=day.filter(z=>z[0]===s).sort((a,b)=>KORD.indexOf(a[1])-KORD.indexOf(b[1]));if(!es.length)continue;
h+=`<h3>${KSV[s]}</h3>`+es.map(e=>e[2].map((x,gi)=>`<button class="tile" onclick="kOpen(${n},${s},${e[1]},${gi})"><b>${KSL[e[1]]}</b><span>${kRef(x)}</span></button>`).join("")).join("")}
h+=nav;
const dw=dowOf(n),s0=n+((7-dw)%7||7);h+=`<h3>قراءات الأحد القادمة</h3>`+[0,1,2,3].map(i=>{const d=s0+7*i;return KAT[KD(d)]?`<button class="tile" onclick="readings(${d})"><b>${DAYN[0]} ${FD(d)}</b><span>${copTxt(d)}</span></button>`:""}).join("");
h+=`<p class="sub">بيانات الجدول: @andraws/lectionary-data، حقوق جورج أندراوس، ترخيص CC BY 4.0، مأخوذة من قراءات موقع copticchurch.net.</p>`;el(h,"rd")}
{const _hm=home;home=function(){_hm();const t=[...document.querySelectorAll("#body .tile")].find(x=>(x.getAttribute("onclick")||"")==="readings()");if(t){const sp=t.querySelectorAll("span");if(sp[0])sp[0].textContent="قراءات القداس واليوم والأحد بنص فان دايك";if(sp[1])sp[1].textContent="من القطمارس القبطي الأرثوذكسي · يراجع مع كاهن الرعية"}}}
