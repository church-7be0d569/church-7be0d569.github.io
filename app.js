function schedCards(){return SCHED.map(c=>`<div class="tile mass"><b>${c.t}</b>${c.rows?`<table class="sch">${c.rows.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join("")}</tr>`).join("")}</table>`:""}${c.note?`<span class="tag">${c.note}</span>`:""}</div>`).join("")}
const app=document.getElementById("app");
let tab="nt",cur="home";
const $=s=>document.querySelector(s);
const TABS=[["home","الرئيسية"],["bible","الكتاب المقدس"],["khu","الخولاجي"],["lit","القداس"],["rites","الطقوس"],["pascha","البصخة"],["kiahk","كيهك"],["hym","ترانيم"],["news","أخبار الكنيسة"],["ag","الأجبية"],["year","السنة والأعياد"]];
function bar(){return `<nav class="tabs">${TABS.map(t=>`<button class="${cur===t[0]?"on":""}" onclick="go('${t[0]}')">${t[1]}</button>`).join("")}</nav><input id="q" class="q" placeholder="ابحث عن سفر أو صلاة أو طقس" oninput="srch(this.value)"><div id="res"></div>`}
function go(k){k==="hym"?hyl():k==="home"?home():k==="bible"?books():k==="ag"?agl():k==="news"?nws():lst(k)}
const el=(h,k)=>{if(k)cur=k;app.innerHTML=bar()+`<div id="body">${h}</div>`;window.scrollTo(0,0)};
const back=(a,l)=>`<button class="back" onclick="${a}">← ${l}</button>`;
function srch(v){v=v.trim();const r=$("#res"),b=$("#body");if(!v){r.innerHTML="";b.style.display="";return}
let o=[];BIBLE.forEach((x,i)=>{if(NAMES[i].includes(v))o.push(`<button class="tile" onclick="chs(${i})"><b>${NAMES[i]}</b><span>سفر</span></button>`)});
NEWS.forEach((x,i)=>{if(x.t.includes(v))o.push(`<button class="tile" onclick="nwd(${i})"><b>${x.t}</b><span>أخبار الكنيسة</span></button>`)});
PL.forEach((x,i)=>{if(x[0].includes(v))o.push(`<button class="tile" onclick="pd(${i})"><b>${x[0]}</b><span>صلوات عامة</span></button>`)});
for(const k in SEC)SEC[k].items.forEach((n,j)=>{if(n.includes(v)||SEC[k].t.includes(v))o.push(`<button class="tile" onclick="det('${k}',${j})"><b>${n}</b><span>${SEC[k].t}</span></button>`)});
b.style.display="none";r.innerHTML=o.length?o.slice(0,30).join(""):'<p class="sub">لا توجد نتائج</p>'}
function home(){el(`${schedCards()}<button class="tile" onclick="books()"><b>الكتاب المقدس</b><span>٦٦ سفرًا، ترجمة فان دايك</span><span class="tag">نص حقيقي كامل</span></button>
<button class="tile" onclick="pr()"><b>صلوات عامة</b><span>تسابيح، مزامير، تطويبات، ونصوص من الرسائل</span><span class="tag">من نص فان دايك · يراجع مع كاهن الرعية قبل النشر</span></button>`+`<button class="tile" onclick="nws()"><b>أخبار الكنيسة</b><span>إعلانات ومواعيد الكنيسة</span><span class="tag">أخبار تجريبية</span></button>`+`<button class="tile" onclick="agl()"><b>الأجبية</b><span>مزامير وإنجيل كل ساعة، من فان دايك</span><span class="tag">مخطط مجمّع · يراجع مع كاهن الرعية</span></button>`+Object.keys(SEC).map(k=>`<button class="tile" onclick="lst('${k}')"><b>${SEC[k].t}</b><span>${SEC[k].d}</span><span class="tag">نص تجريبي</span></button>`).join(""),"home")}
let TK=false,VER="vd";try{TK=localStorage.getItem("tk")==="1";VER=localStorage.getItem("ver")==="on"?"on":"vd"}catch(e){}
function BC(i,c){return(TK&&typeof BTK!=="undefined")?BTK[i][c]:BIBLE[i].ch[c]}
function BR(i,c){return(VER==="on"&&typeof BON!=="undefined")?BON[i][c]:BC(i,c)}
function hk(i,c,k){return(VER==="on"?"o":"")+i+":"+c+":"+k}
const CRED="النسخة المفتوحة الجديدة (Biblica Open New Arabic Version) © ١٩٨٨ ١٩٩٧ ٢٠١٢ Biblica, Inc. مرخصة بترخيص CC BY-SA 4.0. <bdi dir=\"ltr\">The original work by Biblica, Inc. is available for free at www.biblica.com and open.bible</bdi>. يجوز النسخ والمشاركة مع ذكر المصدر، وأي نسخة معدلة تشارك بنفس الترخيص.";
function vb(cb){const q=cb.replace(/'/g,"\\'");return `<div class="seg"><button class="${VER==="vd"?"on":""}" onclick="vsw('vd','${q}')">فان دايك</button><button class="${VER==="on"?"on":""}" onclick="vsw('on','${q}')">الترجمة المفتوحة الجديدة</button></div>`+(VER==="vd"?`<button class="tkb ${TK?"on":""}" onclick="tkt('${q}')">التشكيل: ${TK?"مفعّل":"غير مفعّل"}</button><p class="sub tkn">${TK?"نص فان دايك المشكول من eBible.org (ملك عام)":"اضغط لتفعيل النص المشكول (فان دايك، eBible.org، ملك عام)"}</p>`:`<p class="sub tkn">${CRED}</p>`)}
function lds(pre,N,cb,msg,ok,fail){const m=document.createElement("div");m.className="note";m.textContent=msg;document.getElementById("app").prepend(m);let k=0;const ld=()=>{if(k===N){ok();return}const sc=document.createElement("script");sc.src=pre+k+".js?v=8";k++;sc.onload=ld;sc.onerror=()=>{m.textContent="تعذر التحميل. تأكد من الاتصال بالإنترنت وحاول مرة أخرى."};document.head.appendChild(sc)};ld()}
function tkt(cb){const done=()=>{TK=!TK;try{localStorage.setItem("tk",TK?"1":"0")}catch(e){}eval(cb)};
if(TK||typeof BTK!=="undefined"){done();return}
lds("bible_tk",5,cb,"جارٍ تحميل النص المشكول (حوالي ٧ ميجابايت، مرة واحدة)...",()=>{window.BTK=[].concat(...window.BTKP);done()})}
function vsw(v,cb){const done=()=>{VER=v;try{localStorage.setItem("ver",v)}catch(e){}eval(cb)};
if(v==="vd"||typeof BON!=="undefined"){done();return}
lds("bible_on",6,cb,"جارٍ تحميل الترجمة المفتوحة الجديدة (حوالي ٨ ميجابايت، مرة واحدة)...",()=>{window.BON=[].concat(...window.BONP);done()})}
function books(t){if(t)tab=t;const ot=tab==="ot";
const b=BIBLE.map((x,i)=>i).filter(i=>(i<39)===ot).map(i=>`<button onclick="chs(${i})">${NAMES[i]}</button>`).join("");
el(`<div class="seg"><button class="${!ot?"on":""}" onclick="books('nt')">العهد الجديد</button><button class="${ot?"on":""}" onclick="books('ot')">العهد القديم</button></div>${vb("books()")}<div class="grid">${b}</div><p class="sub">الأسفار القانونية الثانية غير موجودة بعد في هذا النص.</p>`,"bible")}
function chs(i){el(`${back("books()","الأسفار")}<h2>${NAMES[i]}</h2><p class="sub">اختر الإصحاح</p>${vb(`chs(${i})`)}<div class="grid ch">${BIBLE[i].ch.map((_,c)=>`<button onclick="rd(${i},${c})">${c+1}</button>`).join("")}</div>`,"bible")}
const COL={y:["#fff0a8","أصفر"],g:["#cdebcf","أخضر"],b:["#cfe3f7","أزرق"],p:["#f8d3dc","وردي"]};
function HL(){try{return JSON.parse(localStorage.getItem("hl1")||"{}")}catch(e){return {}}}
function setHL(k,c){const h=HL();c?h[k]=c:delete h[k];try{localStorage.setItem("hl1",JSON.stringify(h))}catch(e){window.__hl=h}}
let sel=null;
function rd(i,c){const v=BR(i,c),h=HL();sel=null;
el(`${back(`chs(${i})`,NAMES[i])}<h2>${NAMES[i]} ${c+1}</h2><p class="sub">اضغط على آية لتلوينها</p>${vb(`rd(${i},${c})`)}<div class="txt">${v.map((t,k)=>{const key=hk(i,c,k),col=h[key];return `<p class="v" id="v${k}" style="${col?"background:"+COL[col][0]:""}" onclick="pick(${i},${c},${k})"><span class="vn">${k+1}</span>${t}</p><div class="pal" id="p${k}" hidden></div>`}).join("")}</div>
<div class="nav"><button ${c===0?"disabled":""} onclick="rd(${i},${c-1})">الإصحاح السابق</button><button ${c===BIBLE[i].ch.length-1?"disabled":""} onclick="rd(${i},${c+1})">الإصحاح التالي</button></div>`,"bible")}
function pick(i,c,k){document.querySelectorAll(".pal").forEach(p=>{p.hidden=true});if(sel===k){sel=null;return}sel=k;const p=$("#p"+k);
p.innerHTML=Object.keys(COL).map(x=>`<button style="background:${COL[x][0]}" onclick="paint(${i},${c},${k},'${x}')">${COL[x][1]}</button>`).join("")+`<button onclick="paint(${i},${c},${k},'')">إزالة التلوين</button>`;p.hidden=false}
function paint(i,c,k,x){setHL(hk(i,c,k),x);const v=$("#v"+k);v.style.background=x?COL[x][0]:"";$("#p"+k).hidden=true;sel=null}
function vs(b,c,a,z){return BC(b,c-1).slice(a-1,z).map((t,k)=>`<p><span class="vn">${a+k}</span>${t}</p>`).join("")}
const PG=[
["تسابيح الكتاب المقدس",[["تسبحة العذراء مريم (النفخة)",41,1,46,55],["تسبحة زكريا",41,1,68,79],["تسبحة سمعان الشيخ",41,2,29,32],["المجد لله في الأعالي",41,2,14,14],["تحية الملاك لمريم",41,1,28,28],["تطويب إليصابات",41,1,42,45],["الصلاة الربية",39,6,9,13],["التطويبات",39,5,3,12],["تسبحة التجسد (فيلبي ٢)",49,2,5,11],["المسيح صورة الله (كولوسي ١)",50,1,15,20],["تسبحة القديسين (رؤيا ٥)",65,5,9,13],["قدوس قدوس قدوس (إشعياء ٦)",22,6,1,4]]],
["مزامير الصباح",[["مزمور ٥",18,5,1,12],["مزمور ٣٠",18,30,1,12],["مزمور ٦٣",18,63,1,11],["مزمور ٩٠",18,90,1,17],["مزمور ٩٢",18,92,1,15]]],
["مزامير المساء",[["مزمور ٤",18,4,1,8],["مزمور ١٤١",18,141,1,10],["مزمور ١٣٤",18,134,1,3],["مزمور ١٣٦",18,136,1,26]]],
["مزامير التوبة",[["مزمور ٥١",18,51,1,19],["مزمور ٣٢",18,32,1,11],["مزمور ١٣٠",18,130,1,8],["مزمور ٦",18,6,1,10],["مزمور ٣٨",18,38,1,22]]],
["مزامير الشكر والتسبيح",[["مزمور ١٠٠",18,100,1,5],["مزمور ١٠٣",18,103,1,22],["مزمور ١٤٨",18,148,1,14],["مزمور ١٥٠",18,150,1,6],["مزمور ٩٥",18,95,1,11],["مزمور ٦٧",18,67,1,7]]],
["مزامير الثقة والرجاء",[["مزمور ٢٣",18,23,1,6],["مزمور ٩١",18,91,1,16],["مزمور ١٢١",18,121,1,8],["مزمور ٢٧",18,27,1,14],["مزمور ٤٦",18,46,1,11],["مزمور ١٣٩",18,139,1,24]]],
["من الرسائل والأناجيل",[["نشيد المحبة (١ كورنثوس ١٣)",45,13,1,13],["في البدء كان الكلمة (يوحنا ١)",42,1,1,14],["لا شيء يفصلنا عن محبة المسيح (رومية ٨)",44,8,31,39],["صلاة بولس لأجل أفسس (أفسس ٣)",48,3,14,21],["الله محبة (١ يوحنا ٤)",61,4,7,12],["ثمر الروح (غلاطية ٥)",47,5,22,25]]]];
const PL=[];PG.forEach((g,gi)=>g[1].forEach(x=>PL.push(x)));
function ref(x){return NAMES[x[1]]+" "+(x[2])+(x[4]>=x[3]&&!(x[3]===1&&x[4]>=BIBLE[x[1]].ch[x[2]-1].length&&0)?": "+(x[3]===x[4]?x[3]:x[3]+"-"+x[4]):"")}
function pr(){let n=0;el(`${back("home()","الرئيسية")}<h2>صلوات عامة</h2><div class="note">يراجع مع كاهن الرعية قبل النشر. كل النصوص هنا مأخوذة حرفيًا من الكتاب المقدس (فان دايك، ملك عام) مع ذكر المرجع.</div>`+PG.map(g=>`<h3>${g[0]}</h3>`+g[1].map(x=>{const i=PL.indexOf(x);return `<button class="tile" onclick="pd(${i})"><b>${x[0]}</b><span>${ref(x)}</span></button>`}).join("")).join("")+`<h3>بانتظار صيغة معتمدة</h3><ul class="list"><li><span class="n">•</span><div><strong>السلام عليك يا مريم (الصيغة الكاملة)</strong></div></li><li><span class="n">•</span><div><strong>قانون الإيمان</strong></div></li><li><span class="n">•</span><div><strong>المجد للآب</strong></div></li><li><span class="n">•</span><div><strong>علامة الصليب</strong></div></li></ul>`,"home")}
function pd(i){const x=PL[i];el(`${back("pr()","الصلوات")}<h2>${x[0]}</h2><p class="sub">المصدر: ${ref(x)} (فان دايك، ملك عام)</p><div class="note">يراجع مع كاهن الرعية قبل النشر.</div><div class="txt">${vs(x[1],x[2],x[3],x[4])}</div><div class="nav"><button ${i===0?"disabled":""} onclick="pd(${i-1})">السابق</button><button ${i===PL.length-1?"disabled":""} onclick="pd(${i+1})">التالي</button></div>`,"home")}

function basil(k){const sec=k==="lit"?"القداس":"الخولاجي";
const h=BAS.map(b=>b[0]==="h"?`<h3>${b[1]}</h3>`:b[0]==="t"?"":b[0]==="r"?`<p class="rub">${b[1]}</p>`:`<div class="bp">${b[1]?`<b>${b[1]}</b>`:""}<div>${b[2].join("<br>")}</div></div>`).join("");
el(`${back(`lst('${k}')`,sec)}<h2>القداس القبطي للقديس باسيليوس الكبير</h2><div class="note">منقول من موقع البطريركية القبطية الكاثوليكية - الإذن الكتابي مطلوب قبل النشر العام.</div><p class="sub">المصدر: coptcatholic.net/4276 (كنيسة الإسكندرية للأقباط الكاثوليك بمصر). نسخة للعرض على كاهن الرعية فقط.</p><div class="txt basil">${h}</div><p class="sub">${BASFOOT.replace(/^\[1\]\s*/,"* ")}</p>`,k)}
function agl(){el(`<h2>الأجبية</h2><div class="note">مخطط مجمّع للمراجعة مع كاهن الرعية: المزامير (فان دايك، ملك عام) والإنجيل لكل ساعة. بدون الصلوات والقطع والتحاليل الأخرى لعدم توفر نص حر مرخص. ترتيب المزامير والإنجيل مأخوذ من copticchurch.net/liturgy/agpeya.</div><p class="sub">أرقام المزامير في الأجبية على الترجمة السبعينية، وهنا تُعرض بترقيم فان دايك (العبري) مع الرقم السبعيني بين قوسين.</p>`+AGH.map((x,i)=>`<button class="tile" onclick="agd(${i})"><b>${x.n}</b><span>${x.ps.length} مزمورًا + إنجيل ${x.gr}</span></button>`).join(""),"ag")}
function psr(p){const r=p[2]?`${NAMES[18]} ${p[1]}: ${p[2]}-${p[3]}`:`${NAMES[18]} ${p[1]}`;return r}
function psb(p){const v=BC(18,p[1]-1);const a=p[2]?p[2]:1,z=p[3]?p[3]:v.length;return v.slice(a-1,z).map((t,k)=>`<p><span class="vn">${a+k}</span>${t}</p>`).join("")}
function agd(i){const x=AGH[i];
el(`${back("agl()","الأجبية")}<h2>${x.n}</h2><div class="note">مخطط مجمّع - يراجع مع كاهن الرعية قبل النشر. نص المزامير والإنجيل: فان دايك.</div><h3>المزامير</h3>`+x.ps.map(p=>`<h3 class="ph">${psr(p)}${p[0]!==p[1]&&!p[2]?` (سبعينية ${p[0]})`:""}</h3><div class="txt">${psb(p)}</div>`).join("")+`<h3>الإنجيل: ${x.gr}</h3><div class="txt">${x.g.map(g=>vs(g[0],g[1],g[2],g[3])).join("")}</div><div class="nav"><button ${i===0?"disabled":""} onclick="agd(${i-1})">السابق</button><button ${i===AGH.length-1?"disabled":""} onclick="agd(${i+1})">التالي</button></div>`,"ag")}
function nws(){el(`<h2>أخبار الكنيسة</h2><div class="note">الأخبار المكتوب عليها "خبر تجريبي" أمثلة فقط وليست أحداثًا حقيقية.</div>`+NEWS.map((x,i)=>`<button class="tile" onclick="nwd(${i})"><span>${x.d}</span><b>${x.t}</b>${x.s?'<span class="tag">خبر تجريبي</span>':""}</button>`).join(""),"news")}
function nwd(i){const x=NEWS[i];el(`${back("nws()","الأخبار")}<h2>${x.t}</h2><p class="sub">${x.d}</p>${x.s?'<div class="note">خبر تجريبي - يستبدل بخبر حقيقي معتمد.</div>':""}<div class="txt"><p>${x.b}</p></div><div class="nav"><button ${i===0?"disabled":""} onclick="nwd(${i-1})">الأحدث</button><button ${i===NEWS.length-1?"disabled":""} onclick="nwd(${i+1})">الأقدم</button></div>`,"news")}
function lst(k){const s=SEC[k];const o=OUT[k];
if(o){el(`<h2>${s.t}</h2><div class="note">${OUTN}</div><p class="sub">${o.n}</p>${o.groups.map(g=>`<h3 class="gh">${g.h}</h3><ul class="list">${g.items.map(x=>`<li class="lk"><div><strong>${x[0]}</strong><small>${x[1]}</small></div></li>`).join("")}</ul>${g.note?`<p class="sub">${g.note}</p>`:""}`).join("")}`,k);return}
el(`<h2>${s.t}</h2><div class="note">عرض تجريبي: الأقسام والترتيب للتجربة فقط، والنصوص تجريبية وتستبدل بالنص المعتمد من الكنيسة.</div><ul class="list">${s.items.map((x,n)=>`<li class="lk" onclick="det('${k}',${n})"><span class="n">${n+1}</span><div><strong>${x}</strong><small>${PH}</small></div></li>`).join("")}</ul>`,k)}
function det(k,n){if((k==="khu"||k==="lit")&&n===0&&BAS.length)return basil(k);const s=SEC[k],m=s.items.length;
el(`${back(`lst('${k}')`,s.t)}<h2>${s.items[n]}</h2><p class="sub">${s.t}</p><div class="note">${PH}</div>`+["الكاهن","الشماس","الشعب","ترنيمة"].map(r=>`<div class="step"><b>${r}</b><span>${PH}</span></div>`).join("")+`<div class="nav"><button ${n===0?"disabled":""} onclick="det('${k}',${n-1})">السابق</button><button ${n===m-1?"disabled":""} onclick="det('${k}',${n+1})">التالي</button></div>`,k)}
const HY=[["تسبحة العذراء (ماجنيفيكات)",41,1,46,55,"لوقا ١: ٤٦-٥٥"],["تسبحة زكريا (بندكتوس)",41,1,68,79,"لوقا ١: ٦٨-٧٩"],["تسبحة سمعان الشيخ",41,2,29,32,"لوقا ٢: ٢٩-٣٢"],["تسبحة الملائكة (المجد لله)",41,2,14,14,"لوقا ٢: ١٤"],["تسبحة موسى",1,15,1,19,"الخروج ١٥: ١-١٩"],["مزمور ٢٣",18,23,1,99,"المزامير ٢٣"],["مزمور ٥١",18,51,1,99,"المزامير ٥١"],["مزمور ١٠٠",18,100,1,99,"المزامير ١٠٠"],["مزمور ١١٧",18,117,1,99,"المزامير ١١٧"],["مزمور ١٥٠",18,150,1,99,"المزامير ١٥٠"]];
const HYN="ترانيم كتابية: نص فان دايك (١٨٦٥)، ملك عام، منسوخ حرفيًا بلا تعديل. لا توجد ألحان. يراجع مع كاهن الرعية لاختيار ما يرتل. لا توجد هنا كلمات ترانيم حديثة لأن حقوقها محفوظة.";
function hyl(){el(`<h2>ترانيم</h2><div class="note">${HYN}</div><ul class="list">${HY.map((x,n)=>`<li class="lk" onclick="hyd(${n})"><span class="n">${n+1}</span><div><strong>${x[0]}</strong><small>${x[5]}</small></div></li>`).join("")}</ul>`,"hym")}
function hyd(n){const x=HY[n];el(`${back("hyl()","ترانيم")}<h2>${x[0]}</h2><p class="sub">${x[5]} · فان دايك، ملك عام</p>${vs(x[1],x[2],x[3],x[4])}<div class="nav"><button ${n===0?"disabled":""} onclick="hyd(${n-1})">السابق</button><button ${n===HY.length-1?"disabled":""} onclick="hyd(${n+1})">التالي</button></div>`,"hym")}
home();
