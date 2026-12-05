const APPURL="https://church-7be0d569.github.io/";
// Extras 2: feasts and fasts calendar + reminders, saint of the day, children's stories, prayer guides, faith Q&A,
// reading progress, calm reading mode, parish.json (announcements + editable schedule), Bible search, QR share, update toast/banner.
// All texts here are written for this app (not copied). Anything uncertain says "يراجع مع كاهن الرعية".
const DN=(y,m,d)=>Math.round(Date.UTC(y,m,d)/864e5);
const TODAY=()=>{const d=new Date();return DN(d.getFullYear(),d.getMonth(),d.getDate())};
const FD=n=>{const d=new Date(n*864e5);return AR(d.getUTCDate())+" "+MN[d.getUTCMonth()]};
function easter(y){const a=y%4,b=y%7,c=y%19,d=(19*c+15)%30,e=(2*a+4*b-d+34)%7,m=Math.floor((d+e+114)/31),dd=(d+e+114)%31+1;return DN(y,m-1,dd)+13}
// Calendar follows the Coptic Catholic Church in Egypt where we found sources (Christmas Dec 25, Nativity fast 15 days Dec 10-24,
// Virgin Mary fast Aug 1-14 and Assumption Aug 15, Peter and Paul Jun 29, Great Lent one week after the Orthodox start, Easter by the Alexandrian date).
// u=1 means we could not confirm the Catholic date, so it is marked for priest review and gets no reminder.
const FEAST=[["رأس السنة القبطية (النيروز)",9,11,1],["عيد الصليب",9,27,1],["عيد الميلاد المجيد",12,25,0],["ختان السيد المسيح",1,14,1],["عيد الغطاس",1,19,1],["عرس قانا الجليل",1,21,1],["دخول السيد المسيح الهيكل",2,15,1],["البشارة",4,7,1],["استشهاد مارجرجس (شفيع الكنيسة)",5,1,1],["دخول العائلة المقدسة أرض مصر",6,1,1],["عيد الرسل بطرس وبولس",6,29,0],["عيد التجلي",8,19,1],["انتقال السيدة العذراء",8,15,0]];
function evts(){const t=TODAY(),y=new Date().getFullYear(),o=[];
for(let Y=y-1;Y<=y+1;Y++){const E=easter(Y);
FEAST.forEach(f=>o.push({n:f[0],s:DN(Y,f[1]-1,f[2]),k:"feast",u:f[3]}));
o.push({n:"صوم الميلاد",s:DN(Y,11,23),e:DN(Y+1,0,6),k:"fast",u:0},{n:"صوم السيدة العذراء",s:DN(Y,7,1),e:DN(Y,7,15),k:"fast",u:0},{n:"صوم السيدة العذراء (إيبارشيات الصعيد)",s:DN(Y,7,7),e:DN(Y,7,22),k:"fast",u:0},
{n:"صوم نينوى",s:E-69,e:E-67,k:"fast",u:1},{n:"الصوم الكبير",s:E-48,e:E-1,k:"fast",u:0},{n:"صوم الرسل",s:E+50,e:E+56,k:"fast",u:1},
{n:"أحد الشعانين",s:E-7,k:"feast",u:0},{n:"الجمعة العظيمة",s:E-2,k:"feast",u:0},{n:"عيد القيامة المجيد",s:E,k:"feast",u:0},{n:"الصعود",s:E+39,k:"feast",u:1},{n:"العنصرة (حلول الروح القدس)",s:E+49,k:"feast",u:0})}
o.forEach(x=>{if(x.e==null)x.e=x.s});
return o.filter(x=>x.e>=t).sort((a,b)=>a.s-b.s||a.e-b.e).filter((x,i,a)=>a.findIndex(y=>y.n===x.n&&y.s===x.s)===i)}
function relTxt(x){const t=TODAY();if(x.s<=t&&t<=x.e){const l=x.e-t;return x.k==="fast"?(l===0?"آخر يوم من الصوم":"جارٍ الآن · ينتهي بعد "+AR(l)+" يومًا"):"اليوم"}const d=x.s-t;return d===1?"غدًا":"بعد "+AR(d)+" يومًا"}
const FIMG=[["عيد الميلاد المجيد","christmas","42%",190],["ختان السيد المسيح","circumcision","22%",190],["عيد الغطاس","epiphany","10%",190],["أحد الشعانين","palm","12%",190],["الجمعة العظيمة","good-friday","8%",190],["عيد القيامة المجيد","easter","14%",190],["عرس قانا","cana","14%",190],["دخول السيد المسيح الهيكل","presentation","13%",190],["البشارة","annunciation","10%",190],["استشهاد مارجرجس","st-george","6%",190],["دخول العائلة","flight-egypt","13%",190],["الصعود","ascension","2%",190],["العنصرة","pentecost","20%",190],["بطرس وبولس","peter-paul","3%",190],["رأس السنة القبطية","nayrouz","42%",190],["عيد الصليب","cross","3%",190],["صوم الميلاد","nativity-fast","20%",110],["صوم نينوى","nineveh-fast","10%",110],["الصوم الكبير","great-lent","43%",110],["صوم الرسل","apostles-fast","37%",110],["صوم السيدة العذراء","theotokos-fast","9%",110],["انتقال السيدة العذراء","dormition","13%",190],["عيد التجلي","transfiguration","3%",190]];
try{const st=document.createElement("style");st.textContent=".fstt{position:relative;overflow:hidden;border-radius:16px;height:190px;background:#1a1a1a;box-shadow:0 3px 10px rgba(0,0,0,.28);display:block;margin:0 0 12px;text-align:right}.fstt img,.fband img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.fstt .ov{position:absolute;inset:auto 0 0 0;padding:26px 14px 10px;text-align:right;background:linear-gradient(to top,rgba(0,0,0,.9) 0%,rgba(0,0,0,.55) 50%,rgba(0,0,0,0) 100%)}.fstt .ov b{display:block;color:#fff;font-size:19.5px;line-height:1.28;text-shadow:0 1px 4px rgba(0,0,0,.7)}.fstt .ov i{display:block;color:#f0e6cd;font-size:13px;font-style:normal;margin-top:2px;text-shadow:0 1px 4px rgba(0,0,0,.7)}.fband{position:relative;overflow:hidden;border-radius:16px 16px 0 0;background:#1a1a1a;margin-bottom:-1px}.fband+.step{border-top-left-radius:0;border-top-right-radius:0;border-top:0;margin-top:0}";document.head.appendChild(st)}catch(e){}
function calRow(x){const d=x.k==="fast"?"صوم · من "+FD(x.s)+" إلى "+FD(x.e)+"، "+AR(x.e-x.s+1)+" يوم":FD(x.s),t=relTxt(x)+(x.u?" · يراجع مع كاهن الرعية":"");
const g=FIMG.find(f=>x.n.indexOf(f[0])>=0);
if(!g)return `<div class="step"><b>${x.n}</b><span>${d}</span><span class="tag" style="display:block">${t}</span></div>`;
const im=`<img loading="lazy" src="mimg/fst/${g[1]}.jpg" style="object-position:center ${g[2]}" alt="">`;
if(g[3]<150)return `<div class="fband" style="height:${g[3]}px">${im}</div><div class="step"><b>${x.n}</b><span>${d}</span><span class="tag" style="display:block">${t}</span></div>`;
return `<div class="fstt" style="height:${g[3]}px">${im}<div class="ov"><b>${x.n}</b><i>${d} · ${t}</i></div></div>`}
function cal(){const l=evts().slice(0,24);
el(`${back("home()","الرئيسية")}<h2>الأعياد والأصوام</h2><div class="note">التقويم هنا بحسب الكنيسة القبطية الكاثوليكية في مصر كما وجدناه في مصادر الكنيسة. عيد القيامة بالحساب الإسكندري. ما عليه علامة «يراجع» لم نتأكد من موعده، ويراجع كل شيء مع كاهن الرعية.</div>`+
l.map(calRow).join(""),"cal")}
function nextEv(){return evts()[0]}

/* reminders: need the Android app (the browser cannot schedule them reliably) */
const AD={"٠":0,"١":1,"٢":2,"٣":3,"٤":4,"٥":5,"٦":6,"٧":7,"٨":8,"٩":9};
const DAYI={"الأحد":0,"الاثنين":1,"الثلاثاء":2,"الأربعاء":3,"الخميس":4,"الجمعة":5,"السبت":6};
function massTimes(){const o=[];SCHED.forEach(c=>{if(!(c.t in DAYI)||!c.rows)return;c.rows.forEach(r=>{if(!/قداس/.test(r[0]))return;const m=String(r[1]).replace(/[٠-٩]/g,d=>AD[d]).match(/(\d+):(\d+)\s*(\S+)?/);if(!m)return;let h=+m[1];const pm=/مساء/.test(m[3]||"");if(pm&&h<12)h+=12;o.push({dow:DAYI[c.t],h,mi:+m[2],n:r[0]})})});return o}
function alarms(){const o=[],st=SG("rm",{}),now=Date.now();
if(st.mass){const t=new Date();for(let k=0;k<28;k++){const d=new Date(t.getFullYear(),t.getMonth(),t.getDate()+k);massTimes().forEach(m=>{if(m.dow!==d.getDay())return;const at=new Date(d.getFullYear(),d.getMonth(),d.getDate(),m.h,m.mi-30).getTime();if(at>now)o.push({at,t:"تذكير بالقداس",b:m.n+" بعد نصف ساعة"})})}}
if(st.feast){evts().filter(x=>!x.u&&x.s>TODAY()&&x.s-TODAY()<=60).slice(0,8).forEach(x=>{const d=new Date(x.s*864e5),at=new Date(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate()-1,18,0).getTime();if(at>now)o.push({at,t:"غدًا: "+x.n,b:(x.k==="fast"?"يبدأ الصوم غدًا":"عيد غدًا")+" · التاريخ يراجع مع الكنيسة"})})}
return o.sort((a,b)=>a.at-b.at).slice(0,60)}
function syncAl(){try{if(window.Native&&Native.setAlarms)Native.setAlarms(JSON.stringify(alarms()))}catch(e){}}
function remT(k){const s=SG("rm",{});s[k]=!s[k];SW("rm",s);syncAl();settings()}
function remUI(){const s=SG("rm",{}),ok=!!(window.Native&&Native.setAlarms);
return `${ok?"":'<div class="note">التذكيرات تعمل داخل تطبيق الأندرويد فقط. في المتصفح لا يمكن جدولتها بشكل موثوق.</div>'}
<button class="tkb ${s.mass?"on":""}" onclick="remT('mass')">تذكير بالقداس قبله بنصف ساعة: ${s.mass?"مفعّل":"غير مفعّل"}</button>
<p class="sub tkn">يستخدم مواعيد القداس الظاهرة في التطبيق. هذه المواعيد تجريبية حاليًا حتى تؤكدها الكنيسة. يتأخر التنبيه أحيانًا دقائق عند توفير البطارية.</p>
<button class="tkb ${s.feast?"on":""}" onclick="remT('feast')">تذكير بالأعياد والأصوام قبلها بيوم: ${s.feast?"مفعّل":"غير مفعّل"}</button>
<p class="sub tkn">يصل الساعة ٦ مساءً في اليوم السابق. التواريخ تقريبية.</p>
<button class="tkb ${SG("calm",0)?"on":""}" onclick="calmT()">وضع القراءة الهادئ: ${SG("calm",0)?"مفعّل":"غير مفعّل"}</button>
<p class="sub tkn">يخفي القوائم ويكبر المسافات في صفحات القراءة.</p>`}

/* calm reading */
function calmA(){document.documentElement.classList.toggle("calm",!!SG("calm",0))}calmA();
function calmT(){SW("calm",SG("calm",0)?0:1);calmA();const p=cur;if(p==="settings")settings()}
{const _r=rd;rd=function(i,c){_r(i,c);const h=document.querySelector("#body h2");if(h)h.insertAdjacentHTML("afterend",`<button class="tkb ${SG("calm",0)?"on":""}" onclick="calmT();rd(${i},${c})">القراءة الهادئة</button>`)}}

/* reading progress */
const rl=()=>SG("plog",[]);
{const _ps=planSet;planSet=function(n){const i=planI();if(n>i){const l=rl(),d=TODAY();if(!l.includes(d)){l.push(d);SW("plog",l)}const c=SG("pdone",0)+1;SW("pdone",c)}_ps(n)}}
{const _p=plan;plan=function(){_p();const l=rl(),t=TODAY();let s=0,d=l.includes(t)?t:t-1;while(l.includes(d)){s++;d--}const pc=SG("pdone",0);
const h=`<div class="step"><b>تقدمك</b><span>أنهيت ${AR(pc)} فصلًا في المجموع · عدد أيام القراءة: ${AR(l.length)} · أيام متتالية: ${AR(s)}</span><div style="height:10px;border-radius:6px;background:var(--line);margin-top:8px"><div style="height:10px;border-radius:6px;background:var(--ink);width:${Math.min(100,Math.round(planI()/PLAN.length*100))}%"></div></div><span class="tag" style="display:block">${AR(Math.round(planI()/PLAN.length*100))}٪ من الخطة · محفوظ على موبايلك فقط</span></div>`;
const x=document.querySelector("#body h2");if(x)x.insertAdjacentHTML("afterend",h)}}

/* parish.json: announcements + schedule that Peter can have changed without a new app version */
let PJ=null;
function annHTML(){if(!PJ||!PJ.ann||!PJ.ann.length)return"";return PJ.ann.slice(0,3).map(a=>`<div class="tile" style="border-color:#c0687b"><span class="tag" style="border:0;margin:0;padding:0">إعلان${a.d?" · "+a.d:""}</span><b>${a.t}</b>${a.b?`<span>${a.b}</span>`:""}</div>`).join("")}
function loadPJ(){fetch("parish.json?t="+Date.now(),{cache:"no-store"}).then(r=>r.ok?r.json():null).then(j=>{if(!j)return;PJ=j;if(Array.isArray(j.sched)&&j.sched.length){SCHED.length=0;j.sched.forEach(x=>SCHED.push(x))}syncAl();if(cur==="home")home()}).catch(()=>{})}
loadPJ();

/* saint of the day: Catholic saints, short bios written for this app (dates by the Roman calendar unless stated) */
const SAINTS=[
[1,17,"أنطونيوس الكبير","راهب مصري عاش في القرنين الثالث والرابع. ترك المدينة للصلاة والصوم في البرية، فتبعه كثيرون، ويلقب بأبي الرهبان."],
[1,21,"أغنس","فتاة رومانية صغيرة السن استشهدت في أوائل القرن الرابع لأنها ثبتت على إيمانها."],
[1,24,"فرنسيس دي سال","أسقف جنيف في القرن السابع عشر. اشتهر بوداعته، وعلّم أن الحياة الروحية ممكنة لكل الناس في بيوتهم وأعمالهم."],
[1,28,"توما الأكويني","كاهن ومعلم دومينيكاني من القرن الثالث عشر، كتب كثيرًا عن الإيمان والعقل."],
[2,14,"كيرلس وميثوديوس","أخوان من القرن التاسع حملا الإنجيل إلى الشعوب السلافية، وترجما الكتب المقدسة إلى لغتهم."],
[3,19,"يوسف خطيب مريم","رجل بار اعتنى بمريم ويسوع في بيت الناصرة. تكرمه الكنيسة شفيعًا للأسر والعمال."],
[4,23,"مارجرجس","جندي شهيد من القرن الثالث أو الرابع، مات بسبب إيمانه، وهو شفيع كنيستنا. في التقويم القبطي تذكاره ٢٣ برمودة (١ مايو تقريبًا). يراجع مع كاهن الرعية."],
[4,25,"مرقس الإنجيلي","كاتب الإنجيل الثاني. تقول تقاليد الكنيسة إنه بشّر في الإسكندرية، وتحتفل به الكنيسة القبطية في تاريخ آخر. يراجع مع كاهن الرعية."],
[5,1,"يوسف العامل","تذكار يوسف النجار الذي علّم يسوع العمل بيديه، وتكرمه الكنيسة شفيعًا للعمال."],
[5,3,"فيلبس ويعقوب الرسولان","رسولان من تلاميذ المسيح الاثني عشر."],
[5,14,"متياس الرسول","الرسول الذي اختاره التلاميذ بدل يهوذا، كما يروي سفر الأعمال (١: ٢٦)."],
[6,11,"برنابا الرسول","رفيق بولس في رحلته الأولى، ودعاه الرسل «ابن الوعظ» (أعمال ٤: ٣٦)."],
[6,13,"أنطونيوس البادواني","راهب فرنسيسكاني من القرن الثالث عشر، واعظ محبوب عُرف بحبه للفقراء."],
[6,24,"ميلاد يوحنا المعمدان","السابق الذي مهّد الطريق للمسيح ودعا الناس إلى التوبة."],
[6,29,"بطرس وبولس الرسولان","عمودان من أعمدة الكنيسة الأولى. في التقويم القبطي عيدهما ٥ أبيب (١٢ يوليو تقريبًا). يراجع مع كاهن الرعية."],
[7,3,"توما الرسول","التلميذ الذي قال للمسيح القائم «ربي وإلهي» (يوحنا ٢٠: ٢٨)."],
[7,11,"بندكتس","أبو الرهبنة في الغرب في القرن السادس. تلخص قاعدته في «صلِّ واعمل»."],
[7,22,"مريم المجدلية","أول من ظهر لها المسيح بعد قيامته، بحسب إنجيل مرقس (١٦: ٩)."],
[7,26,"يواكيم وحنة","والدا السيدة العذراء بحسب تقليد الكنيسة (الاسمان من التقليد وليسا من الأناجيل). يراجع مع كاهن الرعية."],
[8,4,"يوحنا ماري فياني","كاهن رعية فرنسي في القرن التاسع عشر، أمضى ساعات طويلة في خدمة الاعتراف."],
[8,8,"دومينيك","مؤسس رهبنة الدومينيكان في القرن الثالث عشر، اهتم بالوعظ والدراسة."],
[8,10,"لورنس","شماس في روما استشهد في القرن الثالث، وعُرف بخدمة الفقراء."],
[8,28,"أغسطينوس","أسقف هيبو في شمال أفريقيا (٣٥٤ - ٤٣٠). من أعظم معلمي الكنيسة، وكتب «الاعترافات» عن رحلته إلى الإيمان."],
[9,21,"متى الرسول","كان عشارًا فدعاه المسيح فترك كل شيء وتبعه (متى ٩: ٩)، وكتب الإنجيل الأول."],
[9,27,"فنسان دي بول","كاهن فرنسي من القرن السابع عشر، كرّس حياته لخدمة الفقراء والمرضى."],
[9,29,"رؤساء الملائكة: ميخائيل وجبرائيل ورافائيل","ملائكة ذكرهم الكتاب المقدس رسلًا من الله. جبرائيل بشّر مريم (لوقا ١: ٢٦)."],
[10,1,"تريزا الطفل يسوع","راهبة كرملية فرنسية عاشت ٢٤ سنة فقط، وعلّمت «الطريق الصغير»: أن نعمل الأشياء الصغيرة بمحبة كبيرة."],
[10,4,"فرنسيس الأسيزي","من القرن الثالث عشر. اختار الفقر البسيط، وأحب الله وخلائقه كلها."],
[10,15,"تريزا الأفيلية","راهبة كرملية إسبانية من القرن السادس عشر، ومعلمة للصلاة."],
[10,18,"لوقا الإنجيلي","الطبيب الذي كتب الإنجيل الثالث وسفر الأعمال (كولوسي ٤: ١٤)."],
[10,28,"سمعان ويهوذا الرسولان","رسولان من تلاميذ المسيح الاثني عشر."],
[11,11,"مارتينوس","جندي صار أسقفًا في فرنسا في القرن الرابع، ويذكر بأنه قسم معطفه مع فقير."],
[11,24,"الشهيد مار مينا","شهيد مصري من القرن الرابع تكرمه الكنيسة القبطية. التاريخ بالتقويم القبطي ١٥ هاتور. يراجع مع كاهن الرعية."],
[11,25,"كاترين الإسكندرية","بحسب التقليد، فتاة مثقفة من الإسكندرية استشهدت في القرن الرابع. يراجع مع كاهن الرعية."],
[11,30,"أندراوس الرسول","أخو بطرس، وأول تلميذ تبع المسيح (يوحنا ١: ٤٠)."],
[12,3,"فرنسيس كسفاريوس","مرسل يسوعي من القرن السادس عشر حمل الإنجيل إلى آسيا."],
[12,6,"نيقولاوس","أسقف في آسيا الصغرى في القرن الرابع، اشتهر بعطائه للفقراء."],
[12,7,"أمبروسيوس","أسقف ميلانو في القرن الرابع، ومعلّم أغسطينوس."],
[12,13,"لوسيا","فتاة من سيراقوسة استشهدت في أوائل القرن الرابع."],
[12,14,"يوحنا الصليب","راهب كرملي إسباني من القرن السادس عشر، كتب عن الاتحاد بالله."],
[12,26,"استفانوس","أول شهيد في المسيحية، وقصته في سفر الأعمال (٧: ٥٩)."],
[12,27,"يوحنا الحبيب","التلميذ الذي أحبه يسوع، وبحسب التقليد كاتب الإنجيل الرابع."]];
function saintFor(){const d=new Date(),y=d.getFullYear(),t=TODAY();let best=null;SAINTS.forEach(s=>{let n=DN(y,s[0]-1,s[1]);if(n<t)n=DN(y+1,s[0]-1,s[1]);if(!best||n<best.n)best={n,s}});return best}
function saint(){const b=saintFor(),t=TODAY(),s=b.s;
el(`${back("home()","الرئيسية")}<h2>سير القديسين</h2><div class="note">سير مختصرة كتبناها لهذا التطبيق، والتواريخ حسب التقويم الكاثوليكي المعروف. قائمة تجريبية وتراجع مع كاهن الرعية قبل النشر.</div>${b.n===t?"":'<p class="sub">لا يوجد في قائمتنا قديس لهذا اليوم، وهذا أقرب تذكار قادم:</p>'}
<h3>قديس اليوم</h3><div class="step"><span>${FD(b.n)}${b.n===t?" · اليوم":""}</span><b style="font-size:22px">${s[2]}</b><p style="margin:8px 0">${s[3]}</p></div><h3>كل القديسين في القائمة</h3>`+SAINTS.map(x=>`<div class="step"><b>${x[2]}</b><span>${AR(x[1])} ${MN[x[0]-1]}</span></div>`).join(""),"saint")}

/* children's Bible stories: retold in our own words, followed by the Van Dyck verses (public domain) */
const STORIES=[
["نوح والفلك","رأى الله أن الناس صاروا أشرارًا، لكن نوحًا كان يحب الله. قال الله لنوح أن يبني فلكًا كبيرًا. بنى نوح الفلك، ودخل فيه مع أسرته ومن كل نوع من الحيوانات. جاء الطوفان، وبقي الجميع آمنين في الفلك. بعد مدة أرسل نوح حمامة لترى هل جفّت الأرض. ثم خرج الجميع، ووعد الله ألا يحدث طوفان مثله مرة أخرى.","نطيع الله حتى لو لم نفهم كل شيء.",[0,8,8,11]],
["داود وجليات","كان جليات جنديًا ضخمًا يخيف الجميع. أما داود فكان راعي غنم صغيرًا، لكنه لم يخف لأنه يثق بالله. أخذ مقلاعه وخمسة حجارة ملساء، وخرج لجليات. رمى حجرًا فسقط جليات، وانتصر داود.","الله يعطينا قوة حين نثق به.",[8,17,45,47]],
["يونان والحوت","طلب الله من يونان أن يذهب إلى مدينة نينوى، لكنه هرب في سفينة في الاتجاه المعاكس. هاجت العاصفة، فألقوه في البحر. أرسل الله حوتًا كبيرًا ابتلعه، وبقي يونان داخل الحوت ثلاثة أيام يصلي. ثم أخرجه الله إلى البر، وذهب إلى نينوى كما طلب الله.","نسمع كلام الله، والله يعطينا فرصة جديدة.",[31,1,15,17]],
["دانيال وجب الأسود","كان دانيال يصلي لله ثلاث مرات كل يوم. غضب بعض الرجال منه، فألقوه في جب الأسود. لكن الله أرسل ملاكه وسد أفواه الأسود. وفي الصباح وجده الملك سالمًا.","الله يحمي من يثق به.",[26,6,21,23]],
["السامري الصالح","ضرب اللصوص رجلًا وتركوه على الطريق. مر كاهن ولم يقف، ومر لاوي ولم يقف. ثم جاء رجل سامري، فاقترب منه وضمّد جراحه وأخذه إلى فندق واعتنى به. قال يسوع: اذهب أنت أيضًا واصنع هكذا.","نساعد كل من يحتاج إلينا.",[41,10,33,36]],
["زكا على الشجرة","كان زكا رجلًا قصير القامة، وأراد أن يرى يسوع. صعد على شجرة جميز لأن الجموع كانت كثيرة. رآه يسوع، ونادى عليه ودخل بيته. فرح زكا وصار كريمًا مع الفقراء.","يسوع يحبنا ويريد أن يدخل بيوتنا وقلوبنا.",[41,19,5,6]],
["يسوع يطعم الجموع","جاء إلى يسوع جمع كبير جائع. كان مع ولد صغير خمسة أرغفة وسمكتان. أخذها يسوع وشكر الله، ووزعها، فأكل الجميع وشبعوا وزادت اثنتا عشرة قفة.","حين نعطي ما عندنا يبارك الله القليل.",[42,6,9,11]],
["يوسف وإخوته","كان يوسف يحب أباه، لكن إخوته غاروا منه وباعوه. وصل يوسف إلى مصر ومرت به سنوات صعبة، لكن الله كان معه. وصار مسؤولًا كبيرًا، ولما جاء إخوته يطلبون القمح سامحهم.","نسامح من أخطأ إلينا، والله يحول الصعب إلى خير.",[0,45,4,5]]];
function kids(){el(`${back("home()","الرئيسية")}<h2>قصص الكتاب المقدس للأطفال</h2><div class="note">القصص مكتوبة بأسلوب بسيط من عندنا، وتحتها نص الآيات من فان دايك (ملك عام). تراجع مع كاهن الرعية قبل النشر.</div>`+STORIES.map((s,i)=>`<button class="tile" onclick="kid(${i})"><b>${s[0]}</b></button>`).join(""),"kids")}
function kid(i){const s=STORIES[i];el(`${back("kids()","القصص")}<h2>${s[0]}</h2><div style="margin:12px 0 4px"><audio id="kida" controls preload="none" playsinline src="kids${i+1}.mp3" style="width:100%;height:46px;border-radius:12px"></audio></div><div class="txt"><p>${s[1]}</p></div><div class="step"><b>ماذا نتعلم؟</b><span>${s[2]}</span></div><h3>من الكتاب المقدس</h3><div class="txt">${vs(s[3][0],s[3][1],s[3][2],s[3][3])}</div><p class="sub">${refTxt(s[3][0],s[3][1],s[3][2],s[3][3])} · فان دايك</p><div class="nav"><button ${i===0?"disabled":""} onclick="kid(${i-1})">السابقة</button><button ${i===STORIES.length-1?"disabled":""} onclick="kid(${i+1})">التالية</button></div>`,"kids")}

/* prayer guides (steps written for this app; the scripture texts are Van Dyck, public domain) */
function guide(){el(`${back("home()","الرئيسية")}<h2>كيف أصلي؟</h2><div class="note">دليل بسيط للمبتدئين مكتوب لهذا التطبيق. النصوص المقتبسة من الكتاب المقدس (فان دايك، ملك عام). يراجع مع كاهن الرعية.</div>
<div class="step"><b>١. اختر وقتًا ومكانًا هادئًا</b><span>دقائق قليلة كل يوم تكفي للبداية، في الصباح أو قبل النوم.</span></div>
<div class="step"><b>٢. ابدأ بعلامة الصليب</b><span>باسم الآب والابن والروح القدس، آمين. ارسم الصليب على نفسك ببطء.</span></div>
<div class="step"><b>٣. اهدأ واعلم أنك أمام الله</b><span>خذ نفسًا عميقًا واترك الانشغالات قليلًا.</span></div>
<div class="step"><b>٤. اقرأ مقطعًا قصيرًا من الإنجيل</b><span>ابدأ بآيات قليلة، وتوقف عند كلمة لمستك. (القراءة اليومية في التطبيق تساعدك.)</span></div>
<div class="step"><b>٥. تكلم مع الله بكلماتك</b><span>اشكره على ثلاثة أشياء، واطلب ما تحتاجه، واطلب من أجل غيرك.</span></div>
<div class="step"><b>٦. صلِّ صلاة الرب</b><div class="txt">${vs(39,6,9,13)}</div><span>${refTxt(39,6,9,13)} · فان دايك</span></div>
<div class="step"><b>٧. اختم بعلامة الصليب</b><span>وخذ وعدًا صغيرًا لليوم، كأن تكون صبورًا أو تساعد أحدًا.</span></div>
<h3>مزمور للتأمل</h3><div class="txt">${vs(18,23,1,6)}</div><p class="sub">${refTxt(18,23,1,6)} · فان دايك</p>
<button class="tile" onclick="kp()"><b>كيف يصلي الأطفال؟</b><span>خطوات سهلة للصغار</span></button>
<button class="tile" onclick="ros()"><b>المسبحة</b><span>أسرار كل يوم من الأسبوع</span></button>`,"guide")}
function kp(){el(`${back("guide()","كيف أصلي")}<h2>كيف يصلي الأطفال؟</h2><div class="note">للأطفال، بكلمات بسيطة. يراجع مع كاهن الرعية.</div>
<div class="step"><b>١. أقف أو أجلس بهدوء</b><span>أغمض عيني وأعرف أن يسوع يسمعني.</span></div>
<div class="step"><b>٢. أرسم علامة الصليب</b><span>باسم الآب والابن والروح القدس.</span></div>
<div class="step"><b>٣. أقول «شكرًا يا يسوع»</b><span>أحكي له عن شيء جميل حدث اليوم.</span></div>
<div class="step"><b>٤. أقول «سامحني»</b><span>إن زعلت أحدًا أو لم أسمع الكلام.</span></div>
<div class="step"><b>٥. أطلب من أجل ناس أحبهم</b><span>ماما وبابا والأصدقاء والمرضى.</span></div>
<div class="step"><b>٦. أقول «أبانا الذي في السماوات»</b><div class="txt">${vs(39,6,9,13)}</div><span>${refTxt(39,6,9,13)} · فان دايك</span></div>
<div class="step"><b>٧. علامة الصليب مرة أخرى</b><span>وأذهب فرحًا إلى يومي.</span></div>`,"guide")}

/* faith Q&A: short answers written for this app; each marked for priest review */
const QA=[
["ماذا تعني كلمة «كاثوليك»؟","كلمة يونانية معناها «الجامعة» أي العامة لكل الناس. الكنيسة الكاثوليكية كنيسة واحدة في العالم كله، في شركة مع أسقف روما (البابا)."],
["من هم الأقباط الكاثوليك؟","هم كنيسة مصرية بتقاليدها وطقسها الإسكندري ولغتها القبطية والعربية، وهي في شركة مع الكنيسة الكاثوليكية العامة وأسقف روما."],
["ما هي الأسرار السبعة؟","المعمودية، والميرون (التثبيت)، والإفخارستيا (التناول)، والتوبة، ومسحة المرضى، والكهنوت، والزواج. هي علامات تعطينا نعمة الله."],
["ما هو القداس؟","هو أهم صلاة في الكنيسة. نسمع فيه كلمة الله ونشكر الله معًا ونتناول جسد المسيح ودمه."],
["لماذا نكرم السيدة العذراء؟","لأنها أم يسوع التي قالت «نعم» لله. نحن لا نعبدها، بل نكرمها ونطلب صلواتها، كما نطلب الصلاة من أصدقائنا."],
["ما هو سر التوبة؟","هو لقاء مع الله ومعاملته الرحيمة بواسطة الكاهن. نعترف بخطايانا ونطلب الغفران، ونبدأ من جديد. يمكنك أن تسأل كاهنك كيف تستعد."],
["كيف أستعد للتناول؟","بالصلاة والاعتراف إن كنت في حاجة، وبالصوم الذي تحدده الكنيسة. اسأل كاهن الرعية عن مدة الصوم قبل التناول."],
["لماذا نصوم؟","الصوم صلاة بالجسد: نمتنع عن بعض الطعام لنقترب من الله ونفكر في الفقراء. الأصوام المعروفة موجودة في صفحة الأعياد والأصوام."],
["كيف أبدأ قراءة الكتاب المقدس؟","ابدأ بإنجيل لوقا أو مرقس، فصل قصير كل يوم، وصلّ قبل القراءة. القراءة اليومية في التطبيق ترتب لك ذلك."],
["من هو الثالوث القدوس؟","إله واحد في ثلاثة أقانيم: الآب والابن والروح القدس. هذا سر نؤمن به، وتعلمنا إياه الكنيسة منذ البداية."]];
function qa(){el(`${back("home()","الرئيسية")}<h2>أسئلة عن الإيمان</h2><div class="note">إجابات قصيرة كتبناها لهذا التطبيق، وهي ليست بديلًا عن تعليم الكاهن. يراجع مع كاهن الرعية قبل النشر.</div>`+QA.map((x,i)=>`<button class="tile" onclick="qad(${i})"><b>${x[0]}</b></button>`).join(""),"qa")}
function qad(i){el(`${back("qa()","الأسئلة")}<h2>${QA[i][0]}</h2><div class="txt"><p>${QA[i][1]}</p></div><div class="note">يراجع مع كاهن الرعية.</div>`,"qa")}

/* church page: service times come from SCHED (placeholders until the church confirms) */
function church(){el(`${back("home()","الرئيسية")}<h2>الكنيسة والمواعيد</h2><div class="note">المواعيد الحالية تجريبية حتى تؤكدها الكنيسة. العنوان والخريطة لم يضافا بعد، وسيضافان بعد تأكيد العنوان الصحيح.</div>${schedCards()}<div class="step"><b>العنوان</b><span>سيضاف بعد تأكيده من الكنيسة.</span></div>`,"church")}

/* share the app: link + QR (QR made for the site address) */
const QRM="11111110101000011000101111111,10000010101010001011101000001,10111010101010011000101011101,10111010010110001110001011101,10111010110010111011101011101,10000010011000011000101000001,11111110101010101010101111111,00000000010001011011000000000,10011111101001001101110010111,00111000011101001011100110110,01101111011101011000110100100,11111100110101010100110111001,11011111000111001001101000001,11101101010111110110001111111,01101011000001010011010110101,10010100111100010000101110101,00010110011010100000010001000,10001101000011110101000010110,11010111101110010101000111001,11001000001000100011010001100,11110111101111101101111111110,00000000101110110110100011000,11111110111010110111101011000,10000010111010110111100010000,10111010100001101001111111011,10111010110111010001000000001,10111010011000011001000110111,10000010011111111000011101101,11111110101101010001101110000".split(",");
function shareApp(){const u=APPURL;
let c=document.createElement("canvas"),n=QRM.length,z=10,q=4;c.width=c.height=(n+q*2)*z;const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.fillStyle="#000";QRM.forEach((r,y)=>{for(let i=0;i<n;i++)if(r[i]==="1")x.fillRect((i+q)*z,(y+q)*z,z,z)});
el(`${back("home()","الرئيسية")}<h2>شارك التطبيق</h2><p class="sub">اعرض هذا الرمز على من تحب ليفتح التطبيق بكاميرا الموبايل، أو أرسل الرابط.</p><div style="text-align:center"><img alt="QR" src="${c.toDataURL()}" style="width:240px;height:240px;image-rendering:pixelated;border-radius:8px"></div><p class="sub" style="text-align:center;direction:ltr">${u}</p><button class="tile" onclick="shLink()"><b>أرسل الرابط</b></button>`,"shareapp")}
function shLink(){const u=APPURL,t="تطبيق كنيسة مارجرجس للأقباط الكاثوليك بجهينة";
if(window.Native&&Native.shareText){Native.shareText(t+"\n"+u);return}
if(navigator.share){navigator.share({title:t,text:t,url:u}).catch(()=>{});return}
try{navigator.clipboard.writeText(u);alert("تم نسخ الرابط")}catch(e){}}

/* Bible text search added to the existing search */
{const _s=srch;srch=function(v){_s(v);v=v.trim();if(v.length<3)return;const r=$("#res"),o=[];
outer:for(let b=0;b<BIBLE.length;b++)for(let c=0;c<BIBLE[b].ch.length;c++)for(let k=0;k<BIBLE[b].ch[c].length;k++)if(BIBLE[b].ch[c][k].includes(v)){o.push(`<button class="tile" onclick="rd(${b},${c})"><b>${refTxt(b,c+1,k+1)}</b><span>${BIBLE[b].ch[c][k].slice(0,140)}</span></button>`);if(o.length>=20)break outer}
if(o.length){if(r.querySelector(".sub"))r.innerHTML="";r.insertAdjacentHTML("beforeend",`<h3>في الكتاب المقدس (فان دايك)</h3>`+o.join(""))}}}

/* update toast + APK update banner */
function toast(t){const d=document.createElement("div");d.textContent=t;d.style.cssText="position:fixed;bottom:18px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--bg);padding:10px 18px;border-radius:999px;z-index:98;font-size:15px";document.body.appendChild(d);setTimeout(()=>d.remove(),3500)}
try{localStorage.removeItem("updd")}catch(e){}
window.__dg={a:"-",l:"-",r:"لم يبدأ",t:""};function apkCheck(){if(!(window.Native&&Native.version)){window.__dg.r="لا يوجد جسر التطبيق (نسخة قديمة أو متصفح)";return}try{window.__dg.a=Native.version()}catch(e){window.__dg.r="خطأ في قراءة النسخة"}fetch("version.json?t="+Date.now(),{cache:"no-store"}).then(r=>r.json()).then(j=>{window.__dg.l=j.apk;window.__dg.r=j.apk>Native.version()?"يوجد تحديث":"لا يوجد تحديث";window.__dg.t=new Date().toLocaleTimeString("ar-EG");if(j.apk>Native.version()){var fst=!window.__apkNew;window.__apkNew=j;if(fst&&cur==="home")home();if(fst)try{apkPopup()}catch(e){}}}).catch(e=>{window.__dg.r="فشل الفحص: "+(e&&e.message||e)})}
apkCheck();
document.addEventListener("visibilitychange",function(){if(!document.hidden)apkCheck()});window.addEventListener("focus",apkCheck);
function apkBanner(){return window.__apkNew?`<button class="tile" style="border-color:#c0687b" onclick="Native.download('${window.__apkNew.url}')"><b>يتوفر تحديث، اضغط للتحديث</b><span>هيتثبّت فوق النسخة الحالية من غير ما تمسح حاجة</span></button>`:""}


/* update popup: full dialog in front of the app, Arabic first then English */
function apkPopup(){var j=window.__apkNew;if(!j||document.getElementById("updPop"))return;try{if(sessionStorage.getItem("updPopX")===String(j.apk))return}catch(e){}
var ar=j.notes_ar||["تحسينات في الأداء وسرعة التطبيق","إصلاح مشاكل صغيرة","تحسينات في تاريخ الميلاد وتسجيل البيانات"],en=j.notes_en||["Performance and speed improvements","Small bug fixes","Birthday and registration improvements"];
var st=document.createElement("style");st.textContent="#updPop{position:fixed;inset:0;z-index:9999;background:rgba(20,14,12,.62);display:flex;align-items:center;justify-content:center;padding:18px;font-family:inherit}#updPop .bx{width:100%;max-width:420px;max-height:84vh;background:#fff;border-radius:18px;display:flex;flex-direction:column;box-shadow:0 18px 50px rgba(0,0,0,.35);overflow:hidden}#updPop .hd{padding:20px 20px 8px;direction:rtl;text-align:right}#updPop h2{margin:0;font-size:22px;color:#3b2a26}#updPop .vr{margin:4px 0 0;font-size:15px;color:#7a6a64}#updPop .bd{padding:6px 20px 8px;overflow-y:auto;direction:rtl;text-align:right;font-size:16px;line-height:1.7;color:#3b2a26}#updPop ul{margin:6px 0 12px;padding:0;list-style:none}#updPop li{margin:8px 0}#updPop li:before{content:\"•\";margin-left:8px}#updPop .en{direction:ltr;text-align:left;border-top:1px solid #e6ddd7;padding-top:10px;font-family:Georgia,serif}#updPop .en li:before{margin:0 8px 0 0}#updPop .ft{display:flex;justify-content:space-between;gap:10px;padding:10px 16px 14px;direction:rtl}#updPop button{border:0;background:none;font:inherit;font-size:17px;font-weight:700;padding:10px 16px;border-radius:10px;cursor:pointer}#updPop .go{color:#fff;background:#7a2e2e}#updPop .no{color:#5a6f8a}";document.head.appendChild(st);
var d=document.createElement("div");d.id="updPop";
var li=function(a){return a.map(function(x){return"<li>"+x+"</li>"}).join("")};
d.innerHTML='<div class="bx" role="dialog" aria-modal="true"><div class="hd"><h2>يوجد تحديث جديد</h2><p class="vr">تحديث جديد للتطبيق · New update available</p></div><div class="bd"><ul>'+li(ar)+'</ul><div class="en"><ul>'+li(en)+'</ul></div></div><div class="ft"><button class="go" id="updGo">تحديث</button><button class="no" id="updNo">إلغاء</button></div></div>';
document.body.appendChild(d);
document.getElementById("updNo").onclick=function(){try{sessionStorage.setItem("updPopX",String(j.apk))}catch(e){}d.remove()};
(function(){var go=document.getElementById("updGo"),no=document.getElementById("updNo"),ft=go.parentNode,st=document.createElement("div");st.id="updSt";st.style.cssText="display:none;margin:0 20px 10px;padding:12px 14px;border-radius:12px;background:#f6efe9;color:#3b2a26;font-size:17px;line-height:1.6;text-align:center;direction:rtl;font-weight:700";ft.parentNode.insertBefore(st,ft);
var M={perm:["اسمح للتطبيق بتثبيت التحديث: اضغط «افتح الإعدادات» وفعّل الإذن، وارجع للتطبيق واضغط «حاول تاني»","افتح الإعدادات"],start:["جارٍ التحميل...",null],prog:["جارٍ التحميل ",null],done:["تم التحميل. اضغط «تثبيت» في الشاشة اللي ظهرت لك","حاول تاني"],err:["تعذر التحميل. تأكد من الإنترنت واضغط «حاول تاني»","حاول تاني"]};
function show(k,p){var m=M[k];if(!m)return;st.style.display="block";st.textContent=m[0]+(k==="prog"?(p+"٪"):"");if(m[1]){go.style.display="";go.disabled=false;go.textContent=m[1]}else{go.disabled=true;go.style.opacity=".55"}if(m[1])go.style.opacity=""}
var o=window.onUpd;window.onUpd=function(k,p){try{o&&o(k,p)}catch(e){}show(k,p)};
go.onclick=function(){show("start");try{Native.download(j.url)}catch(e){show("err")}};
no.onclick=function(){try{sessionStorage.setItem("updPopX",String(j.apk))}catch(e){}d.remove()}})()}

/* home tiles */
{const _h=home;home=function(){_h();apkCheck();const n=nextEv(),s=saintFor().s,d=document.createElement("div");
d.innerHTML=annHTML()+`<button class="tile" onclick="cal()"><b>الأعياد والأصوام</b><span>${n.n}: ${relTxt(n)}</span><span class="tag">بحسب الكنيسة القبطية الكاثوليكية · يراجع مع كاهن الرعية</span></button><button class="tile" onclick="saint()"><b>سير القديسين</b><span>قديس اليوم: ${s[2]} · ${AR(SAINTS.length)} قديسًا</span><span class="tag">سير مختصرة · يراجع مع كاهن الرعية</span></button><button class="tile" onclick="kids()"><b>قصص الأطفال</b><span>قصص من الكتاب المقدس بأسلوب بسيط</span><span class="tag">يراجع مع كاهن الرعية</span></button><button class="tile" onclick="guide()"><b>كيف أصلي؟</b><span>دليل المبتدئين وصلاة الأطفال</span><span class="tag">يراجع مع كاهن الرعية</span></button><button class="tile" onclick="qa()"><b>أسئلة عن الإيمان</b><span>إجابات قصيرة وبسيطة</span><span class="tag">يراجع مع كاهن الرعية</span></button><button class="tile" onclick="church()"><b>الكنيسة والمواعيد</b><span>المواعيد والعنوان</span><span class="tag">مواعيد تجريبية</span></button><button class="tile" onclick="shareApp()"><b>شارك التطبيق</b><span>رمز QR ورابط</span></button>`;
const body=document.getElementById("body"),t=body.querySelector(".tile.vod");[...d.children].reverse().forEach(c=>t?t.after(c):body.prepend(c))}}
/* the new home (extras62) hides whatever we put in #body, so the feasts entry goes inside that home's own list */
(function(){try{
function put(){try{
 var h=document.getElementById("h61");if(!h)return;
 var rows=h.querySelector(".rows");if(!rows)return;
 var ex=rows.querySelector("[data-fc61]");if(ex){if(rows.firstElementChild!==ex)rows.insertBefore(ex,rows.firstElementChild);return}
 var n=nextEv(),b=document.createElement("button");
 b.className="row";b.setAttribute("data-fc61","1");
 b.innerHTML='<div class="ic" style="background:#7a1f2b"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg></div><div><b>الأعياد والأصوام</b><small>'+n.n+': '+relTxt(n)+'</small></div><span class="ch">‹</span>';
 b.onclick=function(){cal()};
 rows.insertBefore(b,rows.firstChild)
}catch(e){}}
setInterval(put,700);put();
}catch(e){}})();
/* top tab: saints, just before settings */
{const i=TABS.findIndex(t=>t[0]==="settings");TABS.splice(i<0?TABS.length:i,0,["saint","سير القديسين"]);const _g=go;go=function(k){k==="saint"?saint():_g(k)}}

{const _sg=settings;settings=function(){_sg();var b=document.getElementById("body");if(!b)return;var g=window.__dg||{},d=document.createElement("div");d.className="sub";d.style.cssText="margin:14px 0;font-size:12px;opacity:.75";d.textContent="نسخة التطبيق: "+g.a+" · أحدث نسخة: "+g.l+" · الفحص: "+g.r+(g.t?" · "+g.t:"")+(window.__FL&&__FL.length?" · تعذر تحميل: "+__FL.join(" ، "):"");b.appendChild(d)}}

/* update banner pinned at top of home */
setInterval(function(){try{var b=document.getElementById("body"),o=document.getElementById("apkb");if(!window.__apkNew||cur!=="home"||!b){if(o&&cur!=="home")o.remove();return}if(o&&o.parentNode===b&&b.firstChild===o)return;if(o)o.remove();var d=document.createElement("div");d.id="apkb";d.innerHTML=apkBanner();b.insertBefore(d,b.firstChild)}catch(e){}},700);

/* in-app update progress */
window.onUpd=function(k,p){var m={perm:"اسمح بتثبيت التطبيقات من هذا التطبيق ثم اضغط التحديث مرة أخرى",start:"جارٍ التحميل...",prog:"جارٍ التحميل "+p+"٪",done:"تم التحميل، اضغط تحديث في الشاشة التالية",err:"تعذر التحميل، تأكد من الإنترنت وحاول مرة أخرى"};var e=document.querySelector("#apkb .tile span");if(e)e.textContent=m[k]||""};

/* daily verse toggles (APK v6+) */
function vSync(){try{if(window.Native&&Native.setVerse)Native.setVerse(!!SG("vOn",1),!!SG("vLoud",1))}catch(e){}}
vSync();
window.vTog=function(k){SW(k,SG(k,1)?0:1);vSync();settings()};
{const _sv=settings;settings=function(){_sv();var b=document.getElementById("body");if(!b)return;var d=document.createElement("div"),ok=!!(window.Native&&Native.setVerse);d.innerHTML="<h3>آية اليوم</h3>"+(ok?'<button class="tkb '+(SG("vOn",1)?"on":"")+'" onclick="vTog(\'vOn\')">'+(SG("vOn",1)?"إشعار آية اليوم: يعمل":"إشعار آية اليوم: متوقف")+'</button><button class="tkb '+(SG("vLoud",1)?"on":"")+'" onclick="vTog(\'vLoud\')">'+(SG("vLoud",1)?"الصوت العالي (يعمل حتى في وضع الصامت): يعمل":"الصوت العالي: متوقف (إشعار عادي)")+'</button><p class="sub tkn">يصل إشعار آية اليوم في الوقت الذي تحدده الكنيسة، وتصل آية أخرى بدون صوت الساعة ١٢ منتصف الليل.</p>':'<p class="sub tkn">هذه الإعدادات تحتاج النسخة الجديدة من التطبيق.</p>');b.insertBefore(d,b.querySelector(".sub[style*=opacity]")||null)}}

/* visible, copyable APK link (home + settings) */
window.__apkUrl="https://church-7be0d569.github.io/church-app-v17.apk";
try{fetch("version.json?t="+Date.now(),{cache:"no-store"}).then(function(r){return r.json()}).then(function(j){if(j&&j.url)window.__apkUrl="https://church-7be0d569.github.io/"+j.url}).catch(function(){})}catch(e){}
function apkLinkCard(id){var d=document.createElement("div");d.id=id;d.style.cssText="margin:16px 0;padding:14px;border:1.5px solid #E6D9C0;border-radius:16px;background:rgba(201,162,39,.08);text-align:center";
d.innerHTML='<b style="display:block;font-size:16px;margin-bottom:6px">حمّل تطبيق الأندرويد</b><div class="sub" style="font-size:12.5px;margin-bottom:8px">انسخ الرابط وابعته لأي حد، وافتحه في كروم لتنزيل التطبيق</div><div dir="ltr" style="user-select:all;-webkit-user-select:all;word-break:break-all;font-size:13px;padding:10px;background:#fff;border-radius:10px;border:1px solid #E6D9C0;margin-bottom:8px">'+window.__apkUrl+'</div><div style="display:flex;gap:8px"><button type="button" class="apkCp" style="flex:1;padding:12px;border-radius:12px;border:none;background:#7A2E2E;color:#fff;font-weight:800;font-family:inherit;font-size:15px">نسخ الرابط</button><button type="button" class="apkSh" style="flex:1;padding:12px;border-radius:12px;border:1.5px solid #E6D9C0;background:#fff;color:#7A2E2E;font-weight:800;font-family:inherit;font-size:15px">مشاركة</button></div>';
d.querySelector(".apkCp").onclick=function(){var u=window.__apkUrl,btn=this,ok=false;try{var t=document.createElement("textarea");t.value=u;t.style.cssText="position:fixed;opacity:0;top:0;left:0";document.body.appendChild(t);t.focus();t.select();t.setSelectionRange(0,u.length);ok=document.execCommand("copy");t.remove()}catch(e){}
if(!ok&&navigator.clipboard){try{navigator.clipboard.writeText(u);ok=true}catch(e){}}
btn.textContent=ok?"تم النسخ ✓":"اضغط مطولًا على الرابط وانسخه";setTimeout(function(){btn.textContent="نسخ الرابط"},2500)};
d.querySelector(".apkSh").onclick=function(){var u=window.__apkUrl,m="حمّل تطبيق كنيسة مارجرجس للأقباط الكاثوليك بجهينة: "+u;try{if(window.Native&&Native.shareText){Native.shareText(m);return}if(navigator.share){navigator.share({text:m});return}}catch(e){}this.textContent="انسخ الرابط من فوق";var s=this;setTimeout(function(){s.textContent="مشاركة"},2500)};
return d}
setInterval(function(){try{var b=document.getElementById("body"),o=document.getElementById("apkl");if(window.Native){if(o)o.remove();return}if(cur!=="home"||!b){if(o&&cur!=="home")o.remove();return}if(o&&o.parentNode===b)return;if(o)o.remove();b.appendChild(apkLinkCard("apkl"))}catch(e){}},900);
{const _sg2=settings;settings=function(){_sg2();try{var b=document.getElementById("body");if(!b||document.getElementById("apkls"))return;b.appendChild(apkLinkCard("apkls"))}catch(e){}}}

/* photo picker: if the app was rebuilt while the gallery was open, reopen the photo sheet */
(function(){try{
document.addEventListener("click",function(e){var t=e.target;while(t&&t!==document){if((t.id==="bdPhotoBtn"||t.id==="bdPickPhoto"||t.id==="bdPhotoInput")){try{localStorage.setItem("bd_pend",String(Date.now()))}catch(x){}break}t=t.parentNode}},true);
document.addEventListener("change",function(e){if(e.target&&e.target.id==="bdPhotoInput"){try{localStorage.removeItem("bd_pend")}catch(x){}}},true);
setTimeout(function(){try{var p=+localStorage.getItem("bd_pend")||0;if(!p)return;localStorage.removeItem("bd_pend");if(Date.now()-p>600000)return;var w=document.getElementById("bdPhotoWrap");if(!w)return;w.classList.add("on");var t=document.getElementById("bdToast");if(t){t.textContent="التطبيق اتفتح من جديد. اختار الصورة تاني";t.style.display="block";setTimeout(function(){t.style.display="none"},4500)}}catch(x){}},2200);
}catch(e){}})();

/* verse menu: copy / share as image (search results tap, reader long-press) */
(function(){try{
function closeM(){var m=document.getElementById("vmenu");if(m)m.remove()}
function copyTxt(t){var ok=false;try{if(window.NativePh&&NativePh.copy){ok=NativePh.copy(t)}}catch(e){}
if(!ok){try{var a=document.createElement("textarea");a.value=t;a.style.cssText="position:fixed;opacity:0;top:0;left:0";document.body.appendChild(a);a.focus();a.select();a.setSelectionRange(0,t.length);ok=document.execCommand("copy");a.remove()}catch(e){}}
if(!ok&&navigator.clipboard){try{navigator.clipboard.writeText(t);ok=true}catch(e){}}return ok}
function toastM(s){var t=document.getElementById("vmtoast");if(!t){t=document.createElement("div");t.id="vmtoast";t.style.cssText="position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:9999;background:#3B2A20;color:#fff;padding:11px 18px;border-radius:999px;font-size:14px;direction:rtl;font-family:inherit";document.body.appendChild(t)}t.textContent=s;t.style.display="block";clearTimeout(t._t);t._t=setTimeout(function(){t.style.display="none"},2500)}
function openM(txt,ref){closeM();var m=document.createElement("div");m.id="vmenu";m.style.cssText="position:fixed;inset:0;z-index:9000;background:rgba(40,28,22,.5);display:flex;align-items:flex-end;direction:rtl;font-family:inherit";
var bs="display:block;width:100%;padding:15px;margin-top:10px;border-radius:14px;border:1.5px solid #E6D9C0;background:#fff;color:#7A2E2E;font-weight:800;font-size:16px;font-family:inherit";
m.innerHTML='<div style="width:100%;max-width:520px;margin:0 auto;background:#fff;border-radius:22px 22px 0 0;padding:16px 18px 22px;box-shadow:0 -8px 30px rgba(0,0,0,.2);color:#3B2A20"><div style="max-height:22vh;overflow:auto;font-size:15px;line-height:1.8;margin-bottom:4px"></div><div style="font-size:13px;color:#8A7461;margin-bottom:4px"></div><button type="button" class="vmc" style="'+bs+';background:#7A2E2E;color:#fff;border:none">نسخ</button><button type="button" class="vmi" style="'+bs+'">مشاركة كصورة</button><button type="button" class="vmx" style="'+bs+';border:none;color:#8A7461">إلغاء</button></div>';
var ds=m.querySelectorAll("div");ds[1].textContent=txt;ds[2].textContent=ref;
m.onclick=function(e){if(e.target===m)closeM()};
m.querySelector(".vmx").onclick=closeM;
m.querySelector(".vmc").onclick=function(){var ok=copyTxt("﴿"+txt+"﴾\n"+ref);closeM();toastM(ok?"تم النسخ":"مقدرتش أنسخ، جرّب مشاركة كصورة")};
m.querySelector(".vmi").onclick=function(){closeM();try{window.shareVod(txt,ref)}catch(e){toastM("حصلت مشكلة في عمل الصورة")}};
document.body.appendChild(m)}
function vtext(p){var c=p.cloneNode(true);c.querySelectorAll(".vn").forEach(function(x){x.remove()});return c.textContent.replace(/\s+/g," ").trim()}
document.addEventListener("click",function(e){try{var st=e.target.closest&&e.target.closest(".step");if(!st)return;var tx=st.querySelector(".txt"),sb=st.querySelector(".sub");if(!tx||!sb||!tx.querySelector(".vn")||sb.textContent.indexOf("فان دايك")<0)return;
var ps=[].slice.call(tx.querySelectorAll("p")).map(vtext).filter(Boolean);if(!ps.length)return;openM(ps.join(" "),sb.textContent.replace(/\s*·\s*فان دايك\s*$/,"").trim()+" · فان دايك")}catch(x){}},false);
var tmr=null,sx=0,sy=0,fired=false;
function vp(e){var t=e.target;return t&&t.closest?t.closest("p"):null}
function isRd(p){if(!p||!p.querySelector(".vn"))return false;var b=document.getElementById("body");var h=b&&b.querySelector("h2");return !!(h&&p.closest("#body")&&!p.closest(".step"))}
function startT(e){var p=vp(e);if(!isRd(p))return;var pt=(e.touches&&e.touches[0])||e;sx=pt.clientX;sy=pt.clientY;fired=false;clearTimeout(tmr);tmr=setTimeout(function(){fired=true;var h=document.querySelector("#body h2");var vn=p.querySelector(".vn");var ref=(h?h.textContent.trim():"")+": "+(vn?vn.textContent.trim():"");openM(vtext(p),ref+" · فان دايك")},550)}
function moveT(e){var pt=(e.touches&&e.touches[0])||e;if(Math.abs(pt.clientX-sx)>10||Math.abs(pt.clientY-sy)>10)clearTimeout(tmr)}
function endT(){clearTimeout(tmr)}
document.addEventListener("touchstart",startT,{passive:true});document.addEventListener("touchmove",moveT,{passive:true});document.addEventListener("touchend",endT);document.addEventListener("touchcancel",endT);
document.addEventListener("contextmenu",function(e){if(isRd(vp(e))||(e.target.closest&&e.target.closest(".step .txt")))e.preventDefault()});
document.addEventListener("click",function(e){if(fired){fired=false;e.stopPropagation();e.preventDefault()}},true);
}catch(e){}})();
