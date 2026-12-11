/* extras57.js - خطط القراءة: قائمة الخطط، وكل خطة بأيامها. الصياغة من عندنا، والقراءة من الكتاب داخل التطبيق. */
(function(){
  var PLANS=[
    {id:"pr30",name:"٣٠ يومًا من الأمثال",days:30,desc:"إصحاح واحد كل يوم، ثلاثون يومًا في مدرسة الحكمة.",book:"الأمثال",start:0,lines:[
      "ابدأ بيوم واحد فقط، ولا تقرأ أكثر منه.",
      "علّم نفسك أن تسمع قبل أن تتكلم.",
      "احفظ ما يخصّك من كلام اليوم، لا كله.",
      "لاحظ من حولك: الحكمة تُرى في السلوك.",
      "اقرأ بصوت هادئ، ولو سطرًا واحدًا.",
      "اختر كلمة واحدة من الإصحاح وردّدها في نهارك.",
      "اكتب ما فهمته بجملة واحدة في ورقة.",
      "لا تستعجل الحكم على أحد اليوم.",
      "امتنع اليوم عن جدال لا ينفع.",
      "لاحظ لسانك أكثر من أي شيء آخر.",
      "اسأل نفسك: من أين يأتي قراري اليوم؟",
      "قدّم الصدق ولو خسرت شيئًا صغيرًا.",
      "لا تُقرض على غير بصيرة، ولا تَضِنّ.",
      "اسمع نصيحة شخص أكبر منك.",
      "قِف عند حدّك في المال والكلام.",
      "ابتعد اليوم عن صحبة تُسرف في الكلام.",
      "اعمل عملك كاملًا، ولو كان صغيرًا.",
      "لا تفتخر بما لم تفعله بعد.",
      "احسب نهاية الأمر قبل أن تبدأه.",
      "اسأل: ما الذي يفسد فرحي اليوم؟",
      "تعلّم أن تصمت في وقت الغضب.",
      "اعرف قيمة الوقت الذي في يدك.",
      "لا تَعِد بما لا تقدر عليه.",
      "اقرأ اليوم ببطء أكثر من أمس.",
      "خذ من كلام اليوم ما يخصّ البيت.",
      "راجع قرارًا قديمًا وأصلح ما انكسر.",
      "لا تكن سريعًا في المديح ولا في اللوم.",
      "اسأل الله فهمًا قبل أن تقرأ.",
      "دوّن ثلاث كلمات من الإصحاح تحبّها.",
      "اقرأ الإصحاح الأخير، ثم ابدأ من جديد."
    ]},
    {id:"nat7",name:"خطة الميلاد",days:7,desc:"سبعة أيام نستعد فيها للميلاد، قراءة واحدة كل يوم.",items:[
      {r:"لوقا ١",b:"لوقا",c:0,l:"يوم الانتظار: اقرأ على مهل، وسمِّ ما تنتظره."},
      {r:"لوقا ٢",b:"لوقا",c:1,l:"يوم الميلاد: اقرأه كأنك تسمعه أول مرة."},
      {r:"متى ١",b:"متى",c:0,l:"يوم النسب: تذكّر أنك جزء من سلسلة طويلة."},
      {r:"متى ٢",b:"متى",c:1,l:"يوم المجوس: ما الذي تحمله أنت إليه؟"},
      {r:"إشعياء ٧",b:"إشعياء",c:6,l:"يوم الآية: قف عند الوعد ولا تتجاوزه."},
      {r:"إشعياء ٩",b:"إشعياء",c:8,l:"يوم النور: اقرأه في مكان مضيء."},
      {r:"إشعياء ١١",b:"إشعياء",c:10,l:"يوم السلام: اكتب اسم من يحتاج سلامك اليوم."}
    ]},
    {id:"ps14",name:"١٤ يومًا من المزامير",days:14,desc:"مزمور كل يوم، أسبوعان من الصلاة على المهل.",book:"المزامير",start:0,lines:[
      "اقرأه كصلاة، لا كدرس.",
      "توقّف عند سطر واحد وأعده.",
      "قل ما تحسّ به قبل أن تقرأ.",
      "اقرأ بصوت مسموع ولو همسًا.",
      "احمل مزمور اليوم معك في نهارك.",
      "اكتب سطرًا واحدًا بخط يدك.",
      "صلِّ من أجل شخص واحد بعد القراءة.",
      "اقرأه مرتين: مرة سريعًا ومرة ببطء.",
      "اسأل: ما الذي يشتكي منه صاحب المزمور؟",
      "اجعل بعد القراءة دقيقة صمت.",
      "اقرأه في وقت غير وقتك المعتاد.",
      "ردّد السطر الذي تعلّقت به ثلاث مرات.",
      "صلِّ من أجل من أزعجك.",
      "اختم الأسبوعين بشكر واحد صريح."
    ]},
    {id:"hope7",name:"خطة الرجاء",days:7,desc:"سبعة أيام في نصوص الرجاء، لمن تعِبَ من الطريق.",items:[
      {r:"مزمور ٤٢",b:"المزامير",c:41,l:"يوم العطش: قل بصراحة ما ينقصك."},
      {r:"مزمور ٦٢",b:"المزامير",c:61,l:"يوم الصمت: اجلس خمس دقائق بلا شاشة."},
      {r:"إشعياء ٤٠",b:"إشعياء",c:39,l:"يوم القوة: اكتب ما يتعبك وضعه جانبًا."},
      {r:"مراثي أرميا ٣",b:"مراثي أرميا",c:2,l:"يوم الوسط: اقرأه كاملًا ولو ثقيلًا."},
      {r:"رومية ٨",b:"رومية",c:7,l:"يوم الحرية: سمِّ خوفًا واحدًا فقط."},
      {r:"مزمور ١٢١",b:"المزامير",c:120,l:"يوم الطريق: اقرأه قبل خروجك."},
      {r:"يوحنا ١٤",b:"يوحنا",c:13,l:"يوم الوداع: اكتب وعدًا تثق به."}
    ]}
  ];
  function ar(x){return String(x).replace(/[0-9]/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[+d]})}
  function norm(s){return (s||"").replace(/[\u064B-\u0652\u0670\u0640]/g,"").replace(/\s+/g," ").trim()}
  function bidx(name){
    try{
      if(typeof NAMES!=="undefined"&&NAMES&&NAMES.length){
        var n=norm(name);
        for(var i=0;i<NAMES.length;i++){ if(norm(NAMES[i])===n) return i; }
        for(var j=0;j<NAMES.length;j++){ var m=norm(NAMES[j]); if(m&&(m.indexOf(n)>=0||n.indexOf(m)>=0)) return j; }
      }
    }catch(e){}
    return -1;
  }
  function days(p){
    if(p.items) return p.items;
    var out=[];
    for(var d=0; d<p.days; d++) out.push({r:p.book+" "+ar(p.start+d+1), b:p.book, c:p.start+d, l:p.lines[d]||""});
    return out;
  }
  function style(){
    if(document.getElementById("pl57css"))return;
    var st=document.createElement("style"); st.id="pl57css";
    st.textContent=
      ".pl57{display:flex;flex-direction:column;gap:10px;margin:6px 0 10px}"+
      ".pl57 .pl{border:1px solid #e6ddd7;border-radius:14px;padding:14px;background:#fff;text-align:right;font-family:inherit;color:#3b2a26;width:100%}"+
      ".pl57 .pl b{display:block;font-size:16px;font-weight:700}"+
      ".pl57 .pl em{display:block;font-style:normal;font-size:12px;color:#8b7a72;margin-top:4px}"+
      ".pl57 .pl span{display:block;font-size:12.5px;color:#5d4c45;margin-top:6px;line-height:1.7}"+
      ".pd57{margin:6px 0 10px}"+
      ".pd57 .d{display:flex;gap:10px;align-items:flex-start;border-bottom:1px solid #efe7e1;padding:11px 2px;width:100%;background:none;border-left:0;border-right:0;border-top:0;text-align:right;font-family:inherit;color:#3b2a26}"+
      ".pd57 .d:last-child{border-bottom:0}"+
      ".pd57 .n{flex:0 0 30px;height:30px;border-radius:50%;background:#f3ece7;color:#6b1f2a;font-weight:700;font-size:12.5px;display:flex;align-items:center;justify-content:center}"+
      ".pd57 .t{flex:1;min-width:0}"+
      ".pd57 .t b{display:block;font-size:14.5px;font-weight:700}"+
      ".pd57 .t span{display:block;font-size:12px;color:#8b7a72;margin-top:3px;line-height:1.7}";
    document.head.appendChild(st);
  }
  window.plansView=function(){
    style();
    var cards=PLANS.map(function(p){
      return '<button class="pl" onclick="planOpen(\''+p.id+'\')"><b>'+p.name+'</b><em>'+ar(p.days)+' يومًا</em><span>'+p.desc+'</span></button>';
    }).join("");
    var head='<h2>خُطَط الْقِرَاءَة</h2><p class="sub">اقرأ بهدوء. كل يوم قراءة واحدة.</p>';
    if(typeof el==="function") el(head+'<div class="pl57">'+cards+'</div>',"plans");
    window.scrollTo(0,0);
  };
  window.planOpen=function(id){
    style();
    var p=null; for(var i=0;i<PLANS.length;i++) if(PLANS[i].id===id) p=PLANS[i];
    if(!p) return;
    var list=days(p).map(function(d,ix){
      var bi=bidx(d.b);
      var tap=bi>=0?(' onclick="rd('+bi+','+d.c+')"') : '';
      return '<button class="d"'+tap+'><span class="n">'+ar(ix+1)+'</span><span class="t"><b>'+d.r+'</b><span>'+(d.l||'')+'</span></span></button>';
    }).join("");
    var head='<button class="back" onclick="plansView()">← الخطط</button><h2>'+p.name+'</h2><p class="sub">'+p.days+' يومًا — '+p.desc+'</p>';
    if(typeof el==="function") el(head+'<div class="pd57">'+list+'</div>',"plans");
    window.scrollTo(0,0);
  };
})();

;
/* v58b: the schedule page draws the days saved in the private panel (/p2/sched.json). Old hard-coded list stays only if the fetch fails. */
(function(){
var URL_="https://church-push.parish-7be0d569.workers.dev/p2/sched.json";
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var CACHE=null,CT=0;
function load(cb){if(CACHE&&Date.now()-CT<30000)return cb(CACHE);
fetch(URL_+"?t="+Date.now(),{cache:"no-store"}).then(function(r){return r.json()}).then(function(j){if(j&&j.ok&&Array.isArray(j.days)&&j.days.length){CACHE=j.days;CT=Date.now();cb(CACHE)}else cb(null)}).catch(function(){cb(CACHE)})}

function shB(u,t){return '<button type="button" onclick="shImg(this)" data-u="'+esc(u)+'" data-t="'+esc(t)+'" style="display:block;width:100%;margin:2px 0 8px;padding:12px;border-radius:12px;border:1px solid #6b1f2a;background:#fff;color:#6b1f2a;font:inherit;font-weight:700;font-size:16px;cursor:pointer">\u0645\u0634\u0627\u0631\u0643\u0629 \u0627\u0644\u0635\u0648\u0631\u0629</button><div class="shm" style="font-size:13px;color:#7a5a2a;margin:0 0 8px"></div>'}
window.shImg=function(b){var u=b.getAttribute("data-u"),t=b.getAttribute("data-t")||"",m=b.nextElementSibling;function say(x){if(m)m.textContent=x}
say("\u062C\u0627\u0631\u064A \u062A\u062C\u0647\u064A\u0632 \u0627\u0644\u0635\u0648\u0631\u0629...");
fetch(u).then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(bl){
var ty=bl.type||"image/jpeg",f=new File([bl],"church-"+Date.now()+(ty.indexOf("png")>-1?".png":".jpg"),{type:ty});
if(navigator.canShare&&navigator.canShare({files:[f]})&&navigator.share){return navigator.share({files:[f],title:t}).then(function(){say("")}).catch(function(e){say(e&&e.name==="AbortError"?"":"\u0645\u0642\u062F\u0631\u062A\u0634 \u0623\u0634\u0627\u0631\u0643\u060C \u062C\u0631\u0628 \u062A\u0627\u0646\u064A")})}
var a=document.createElement("a");a.href=URL.createObjectURL(bl);a.download=f.name;document.body.appendChild(a);a.click();setTimeout(function(){a.remove()},1500);say("\u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629 \u0645\u0634 \u0645\u062A\u0627\u062D\u0629 \u0647\u0646\u0627\u060C \u0627\u062A\u062D\u0645\u0644\u062A \u0627\u0644\u0635\u0648\u0631\u0629 \u0639\u0644\u0649 \u0627\u0644\u062C\u0647\u0627\u0632 \u062A\u0642\u062F\u0631 \u062A\u0628\u0639\u062A\u0647\u0627 \u0645\u0646 \u0647\u0646\u0627\u0643")
}).catch(function(){say("\u0645\u0642\u062F\u0631\u062A\u0634 \u0623\u062C\u064A\u0628 \u0627\u0644\u0635\u0648\u0631\u0629")})};
window.annTog=function(i){var d=document.getElementById("annd"+i),c=document.getElementById("annc"+i);if(!d)return;var open=d.style.display!=="none";d.style.display=open?"none":"block";if(c)c.textContent=open?"\u25BE":"\u25B4"};
function render(days){
var b=document.getElementById("body");if(!b)return;
if(b.textContent.indexOf("\u0627\u0644\u0645\u0648\u0627\u0639\u064A\u062F \u0643\u0645\u0627 \u0623\u0641\u0627\u062F")<0)return;
var n=b.querySelector(".note");if(!n)return;
var old=document.getElementById("sch58");if(old)old.remove();
[].slice.call(b.querySelectorAll(":scope > .tile")).forEach(function(t){if(t.id!=="tk49"&&t.id!=="sch58")t.remove()});
var h='<div id="sch58">';
days.forEach(function(d,i){
var rows=(d.rows||[]).filter(function(r){return r&&r[0]});
if(!rows.length&&!d.note&&!d.img)return;
var isNote=(d.t==="\u0645\u0644\u0627\u062D\u0638\u0629");
if(isNote){h+='<div class="note" style="margin-top:10px">'+esc(d.note)+'</div>';return}
h+='<div class="tile" style="padding:6px 14px"><h3 style="margin:12px 0 4px;color:#6b1f2a">'+esc(d.t)+'</h3>';
rows.forEach(function(r){var nm=String(r[0]||""),lit=/\u0642\u062F\u0627\u0633/.test(nm),ac=lit?"#6b1f2a":"#a8821f",pb=lit?"#f6dfe2":"#f6e7c4",pf=lit?"#6b1f2a":"#4a1620";h+='<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:11px 4px 11px 10px;border-bottom:1px solid #eadfc8;border-inline-start:4px solid '+ac+'"><div style="flex:1;min-width:0;font-weight:700;font-size:17px;line-height:1.3">'+esc(nm)+'</div><div style="flex:0 0 auto;background:'+pb+';color:'+pf+';border-radius:999px;padding:7px 12px;font-weight:700;font-size:15px">'+esc(r[1])+'</div></div>'});
if(d.note||d.img){
if(!rows.length){h+='<div style="padding:11px 4px;font-size:16px;color:#4a1620;font-weight:700">'+esc(d.note)+'</div>'+(d.img?'<img src="'+esc(d.img)+'" alt="'+esc(d.t)+'" style="width:100%;height:auto;border-radius:14px;display:block;margin:4px 0 12px">'+shB(d.img,d.t):'')}
else{h+='<div role="button" onclick="annTog('+i+')" style="cursor:pointer;display:flex;align-items:center;justify-content:space-between;padding:12px 4px;color:#7a5a2a;font-weight:700;font-size:15px"><span>'+(d.img?'\u0625\u0639\u0644\u0627\u0646 \u0648\u0635\u0648\u0631\u0629':'\u0645\u0644\u0627\u062D\u0638\u0629')+'</span><span id="annc'+i+'">\u25BE</span></div><div id="annd'+i+'" style="display:none;padding:0 4px 14px">'+(d.img?'<img src="'+esc(d.img)+'" alt="'+esc(d.t)+'" style="width:100%;height:auto;border-radius:14px;display:block;margin:4px 0 8px">'+shB(d.img,d.t):'')+(d.note?'<div style="font-size:15px;color:#4a1620;font-weight:700">'+esc(d.note)+'</div>':'')+'</div>'}}
h+='</div>'});
h+='</div>';
n.insertAdjacentHTML("afterend",h)}

var MURL="https://church-push.parish-7be0d569.workers.dev/meetings.json";
window.mTog=function(i){var d=document.getElementById("md"+i),c=document.getElementById("mc"+i);if(!d)return;var o=d.style.display!=="none";d.style.display=o?"none":"block";if(c)c.textContent=o?"\u25BE":"\u25B4"};
function annRun(){
var b=document.getElementById("body");if(!b||b.textContent.indexOf("\u0627\u0644\u0645\u0648\u0627\u0639\u064A\u062F \u0643\u0645\u0627 \u0623\u0641\u0627\u062F")<0)return;
fetch(MURL+"?t="+Date.now(),{cache:"no-store"}).then(function(r){return r.json()}).then(function(j){
var b=document.getElementById("body");if(!b)return;var old=document.getElementById("ann58");if(old)old.remove();
var it=(j&&j.ok&&j.items)||[];if(!it.length)return;var n=b.querySelector(".note");if(!n)return;
var h='<div id="ann58" class="tile" style="padding:6px 14px"><h3 style="margin:12px 0 4px;color:#6b1f2a">\u0625\u0639\u0644\u0627\u0646\u0627\u062A</h3>';
it.forEach(function(x,i){var more=!!(x.img||x.note);
h+='<div style="border-bottom:1px solid #eadfc8"><div'+(more?' role="button" onclick="mTog('+i+')" style="cursor:pointer;':' style="')+'display:flex;align-items:center;justify-content:space-between;gap:8px;padding:13px 4px"><div style="flex:1;min-width:0;font-weight:700;font-size:17px;line-height:1.3">'+esc(x.t)+(more?' <span id="mc'+i+'" style="color:#7a5a2a">\u25BE</span>':'')+'</div>'+(x.w?'<div style="flex:0 0 auto;background:#f6e7c4;color:#4a1620;border-radius:999px;padding:7px 12px;font-weight:700;font-size:15px">'+esc(x.w)+'</div>':'')+'</div>';
if(more)h+='<div id="md'+i+'" style="display:none;padding:0 4px 14px">'+(x.img?'<img src="'+esc(x.img)+'" alt="'+esc(x.t)+'" style="width:100%;height:auto;border-radius:14px;display:block;margin:4px 0 8px">'+shB(x.img,x.t):'')+(x.note?'<div style="font-size:15px;color:#4a1620;font-weight:700">'+esc(x.note)+'</div>':'')+'</div>';
h+='</div>'});h+='</div>';n.insertAdjacentHTML("afterend",h)}).catch(function(){})}
function run(){load(function(d){if(d){try{render(d)}catch(e){}}annRun()})}
var t0=window.times30;
if(typeof t0==="function"){window.times30=function(){var r=t0.apply(this,arguments);run();setTimeout(run,800);setTimeout(run,2200);return r}}
})();

;
/* extras59.js - one quiet line at the bottom of home: age of the data. Never moves the page. */
(function(){
  var K="sync59";
  function getT(){try{return +localStorage.getItem(K)||0}catch(e){return 0}}
  var failed=false;
  var rx=/parish\.json|meetings\.json|sched\.json|news/;
  var of=window.fetch;
  if(of){window.fetch=function(u){
    var url=typeof u==="string"?u:(u&&u.url)||"";
    var p=of.apply(this,arguments);
    if(rx.test(url)){p.then(function(r){if(r&&r.ok){failed=false;try{localStorage.setItem(K,String(Date.now()))}catch(e){}paint()}else{failed=true;paint()}},function(){failed=true;paint()})}
    return p};}
  function fmt(t){try{return new Date(t).toLocaleTimeString("ar-EG",{hour:"numeric",minute:"2-digit",hour12:true})}catch(e){return ""}}
  function txt(){var t=getT();if(!t)return "";var off=(navigator.onLine===false)||failed;
    return (off?"آخر دخول بالنت كان الساعة ":"آخر تحديث الساعة ")+fmt(t)}
  function paint(){var el=document.getElementById("sync59");if(!el)return;var s=txt();if(el.textContent!==s)el.textContent=s}
  function ensure(){try{
    var body=document.getElementById("body");if(!body)return;
    var c=(typeof cur!=="undefined"?cur:"home");
    var el=document.getElementById("sync59");
    if(c!=="home"){if(el)el.remove();return}
    if(!el){el=document.createElement("div");el.id="sync59";el.style.cssText="text-align:center;font-size:11.5px;color:#a8968d;margin:18px 0 10px;min-height:16px;line-height:16px";body.appendChild(el)}
    else if(el.parentNode!==body||el!==body.lastElementChild){body.appendChild(el)}
    paint();
  }catch(e){}}
  addEventListener("online",paint);addEventListener("offline",paint);
  setInterval(ensure,2000);setTimeout(ensure,1500);
})();

;
/* extras61.js - new home (banner, 6 tiles, featured rows), 4-item bottom bar + drawer. No timers rebuilding DOM. */
(function(){
  if(window.__x62)return;window.__x62=1;window.__x61=1;
  var M="#7a1f2b",G="#b8892f";
  var css=document.createElement("style");css.textContent=
  "#body.h61>*:not(#h61):not(#old61){display:none!important}#old61{display:none!important}nav.tabs{display:none!important}body{padding-bottom:76px}"+
  "#h61{direction:rtl;padding:2px 0 8px}"+"body.h61on #hnm10{display:none!important}html body header{padding-right:62px!important}#hm61{position:absolute;right:8px;top:14px;width:42px;height:42px;border:0;background:none;color:"+M+";display:flex;align-items:center;justify-content:center;z-index:7}#hm61 svg{width:28px;height:28px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round}#h61 .chip{text-align:center;margin:0 0 12px}#h61 .chip span{display:inline-block;font-weight:700;font-size:14px;color:#8b6d1f;background:#fff8e6;border:1px solid #e3c777;border-radius:999px;padding:4px 14px}"+
  "#h61 .rel{text-align:center;font-size:12px;color:#8b7a72;height:18px;line-height:18px;margin:0 0 8px}"+
  "#h61 .top{display:flex;gap:10px;align-items:center;margin-bottom:10px}"+
  "#h61 .menu{flex:0 0 44px;height:44px;border:0;border-radius:14px;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.1);display:flex;align-items:center;justify-content:center;color:"+M+"}"+
  "#h61 .menu svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}"+
  "#h61 .srch{flex:1;height:44px;border:0;border-radius:14px;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.1);font:inherit;color:#8b7a72;text-align:right;padding:0 14px;display:flex;align-items:center;gap:8px;font-size:14px}"+
  "#h61 .srch svg{width:20px;height:20px;fill:none;stroke:"+M+";stroke-width:2;stroke-linecap:round}"+
  "#h61 .vban{position:relative;border-radius:20px;padding:22px 18px 16px;margin-bottom:14px;color:#fff;background:linear-gradient(135deg,#5e1520 0%,#7a1f2b 55%,#a5702a 120%);box-shadow:0 6px 16px rgba(122,31,43,.3);overflow:hidden}"+
  "#h61 .vban:after{content:'';position:absolute;left:-18px;bottom:-24px;width:110px;height:110px;opacity:.13;background:linear-gradient(#fff,#fff) 50% 0/14px 100% no-repeat,linear-gradient(#fff,#fff) 0 38%/100% 14px no-repeat}"+
  "#h61 .vban .tag{display:inline-block;background:rgba(255,255,255,.2);border-radius:10px;padding:3px 10px;font-size:12px;margin-bottom:10px}"+
  "#h61 .vban .tx{font-size:18px;line-height:1.9;font-weight:700;position:relative;z-index:1}"+
  "#h61 .vban .rf{font-size:12px;opacity:.9;margin-top:8px}"+
  "#h61 .dt{text-align:center;font-size:13px;line-height:1.75;color:#5a463d;height:46px;margin:0 0 8px}#h61 .dt b{color:#7a1f2b}"+
  "#h61 .vban .sh61{position:absolute;left:12px;bottom:10px;z-index:2;border:0;border-radius:14px;background:rgba(255,255,255,.22);color:#fff;font:inherit;font-size:13px;font-weight:700;padding:6px 14px 6px 12px;display:flex;align-items:center;gap:6px}#h61 .vban .sh61 svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}"+
  "#h61 .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:16px}"+
  "#h61 .gt{border:0;background:#fff;border-radius:18px;box-shadow:0 2px 9px rgba(0,0,0,.09);padding:14px 4px 10px;font:inherit;color:#3b2a26;text-align:center;font-size:13px;font-weight:700;line-height:1.35}"+
  "#h61 .gt svg{display:block;margin:0 auto 8px;width:34px;height:34px;fill:none;stroke:"+M+";stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}"+
  "#h61 .gt span{display:block;min-height:36px}"+
  "#h61 h3{margin:4px 0 10px;font-size:16px;color:#3b2a26;border-right:4px solid "+M+";padding-right:8px}"+
  "#h61 .row{display:flex;align-items:center;gap:12px;width:100%;border:0;background:#fff;border-radius:16px;box-shadow:0 2px 9px rgba(0,0,0,.09);padding:10px 12px;margin-bottom:10px;font:inherit;text-align:right;color:#3b2a26}"+
  "#h61 .row .ic{flex:0 0 52px;height:52px;border-radius:14px;display:flex;align-items:center;justify-content:center}"+
  "#h61 .row .ic svg{width:28px;height:28px;fill:none;stroke:#fff;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}"+
  "#h61 .row b{display:block;font-size:15px}#h61 .row small{display:block;font-size:12px;color:#8b7a72;margin-top:3px}"+
  "#h61 .row .ch{margin-right:auto;color:"+M+";font-size:20px}"+
  "#nav61{position:fixed;left:0;right:0;bottom:0;z-index:50;height:64px;background:#fff;border-top:1px solid #e6ddd7;display:flex;direction:rtl;box-shadow:0 -2px 10px rgba(0,0,0,.06)}"+
  "#nav61 button{flex:1;border:0;background:none;font:inherit;color:#8b7a72;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:11px;font-weight:700;white-space:nowrap;padding:0}"+
  "#nav61 button.on{color:"+M+"}#nav61 svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}"+
  "#dr61{position:fixed;inset:0;z-index:80;display:none;direction:rtl}#dr61.open{display:block}"+
  "#dr61 .sh{position:absolute;inset:0;background:rgba(0,0,0,.45)}"+
  "#dr61 .pn{position:absolute;top:0;bottom:0;right:0;width:82%;max-width:320px;background:#fff;overflow-y:auto;padding:14px 0 30px;box-shadow:-4px 0 18px rgba(0,0,0,.25)}"+
  "#dr61 .pf{display:flex;align-items:center;gap:12px;padding:6px 16px 14px;border-bottom:1px solid #eee;position:relative}"+
  "#dr61 .it.lo,#dr61 .it.lo svg{color:#a33a2c}"+"#dr61 .pf .av:after{content:'\\1F4F7';position:absolute;left:0;right:0;bottom:0;height:20px;line-height:20px;text-align:center;font-size:12px;background:rgba(0,0,0,.5)}#dr61 .pf .av{position:relative;flex:0 0 64px;height:64px;border-radius:50%;border:3px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.2);background:#7a1f2b center/cover no-repeat;display:flex;align-items:center;justify-content:center;overflow:hidden}"+
  "#dr61 .pf .av svg{width:34px;height:34px;fill:none;stroke:#d9b45a;stroke-width:2.2;stroke-linecap:round}"+
  "#dr61 .pf .tx{flex:1}#dr61 .pf .nm{font-size:17px;font-weight:800;color:#3b2a26;line-height:1.3}#dr61 .pf .gr{font-size:13px;color:#8b7a72;margin:2px 0 6px}"+
  "#dr61 .pf .ed{border:0;border-radius:12px;background:#f8e4e6;color:#7a1f2b;font:inherit;font-size:12.5px;font-weight:700;padding:6px 12px}"+
  "#dr61 .pf .x{position:absolute;left:10px;top:0}"+
  "#pf61{position:fixed;inset:0;z-index:90;background:rgba(20,10,5,.6);display:flex;align-items:flex-end;justify-content:center;direction:rtl}"+
  "#pf61 .sh{width:100%;max-width:420px;background:#fffaf0;border-radius:20px 20px 0 0;padding:18px 18px 22px;max-height:92vh;overflow-y:auto;color:#3b2a26}"+
  "#pf61 h4{margin:0 0 12px;font-size:18px;color:#7a1f2b}#pf61 label{display:block;font-size:13px;font-weight:700;margin:10px 0 5px}"+
  "#pf61 input{width:100%;box-sizing:border-box;border:1px solid #d9cdb8;border-radius:12px;padding:11px 12px;font:inherit;font-size:15px;background:#fff;color:#3b2a26}"+
  "#pf61 input:disabled{background:#efe8da;color:#8b7a72}"+
  "#pf61 .gg{display:flex;gap:10px}#pf61 .gg button{flex:1;border:1px solid #d9cdb8;border-radius:12px;background:#fff;padding:10px;font:inherit;font-size:15px;color:#3b2a26}#pf61 .gg button.on{background:#7a1f2b;color:#fff;border-color:#7a1f2b}"+
  "#pf61 .nt{font-size:12.5px;color:#7a6a5c;line-height:1.6;margin-top:6px}#pf61 .lk{color:#a33a2c;font-weight:700}"+
  "#pf61 .bt{display:flex;gap:10px;margin-top:16px}#pf61 .bt button{flex:1;border:0;border-radius:14px;padding:12px;font:inherit;font-size:15px;font-weight:700}"+
  "#pf61 .sv{background:#7a1f2b;color:#fff}#pf61 .cn{background:#efe8da;color:#3b2a26}#pf61 .ph{border:0;background:none;color:#7a1f2b;font:inherit;font-size:13px;text-decoration:underline;padding:0;margin-top:8px}"+
  "#dr61 .hd{display:flex;align-items:center;gap:10px;padding:4px 16px 12px;border-bottom:1px solid #eee}"+
  "#dr61 .hd b{flex:1;font-size:15px;color:"+M+";line-height:1.4}#dr61 .x{border:0;background:none;font-size:26px;color:#3b2a26;line-height:1}"+
  "#dr61 .gp{font-size:12px;color:#8b7a72;font-weight:700;padding:12px 16px 4px;border-top:1px solid #f0e8e3}#dr61 .gp:first-of-type{border-top:0}"+
  "#dr61 .it{display:flex;align-items:center;gap:12px;width:100%;border:0;background:none;font:inherit;font-size:15px;color:#3b2a26;padding:9px 16px;text-align:right}"+
  "#dr61 .it svg{flex:0 0 22px;width:22px;height:22px;fill:none;stroke:"+M+";stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}"+
  "#dr61 .it.on{background:#f8e4e6;color:"+M+";font-weight:700;border-radius:12px;margin:0 8px;width:calc(100% - 16px)}"+
  "#dr61 .it em{font-style:normal;font-size:11px;background:#f3ead8;color:#8a5a1f;border-radius:8px;padding:1px 7px;margin-right:auto}";
  document.head.appendChild(css);
  function S(p){return '<svg viewBox="0 0 24 24">'+p+'</svg>'}
  var I={home:S('<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>'),
   book:S('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/><path d="M12 7v6M9.5 9.5h5"/>'),
   cross:S('<path d="M12 3v18M6.5 9h11"/>'),
   chal:S('<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M12 14v5M8 20h8"/>'),
   pray:S('<path d="M12 3v7M9 6h6"/><path d="M5 21c0-5 3-8 7-8s7 3 7 8z"/>'),
   cal:S('<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>'),
   ask:S('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17v.1"/>'),
   cap:S('<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>'),
   ppl:S('<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.4"/><path d="M3 20c0-4 3-6 6-6s6 2 6 6M15 14c3 0 6 1.5 6 5"/>'),
   news:S('<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 9h8M8 13h8M8 17h5"/>'),
   star:S('<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>'),
   gear:S('<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>'),
   compass:S('<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>'),
   user:S('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.5 3.6-7 8-7s8 2.5 8 7"/>'),
   out:S('<path d="M9 4H5v16h4"/><path d="M16 8l4 4-4 4"/><path d="M20 12H9"/>'),
   srch:S('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/>'),
   menu:S('<path d="M4 7h16M4 12h16M4 17h16"/>'),
   trophy:S('<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H4v2a3 3 0 0 0 4 3M16 6h4v2a3 3 0 0 1-4 3M12 13v4M8 20h8"/>'),
   more:S('<circle cx="6" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="18" cy="12" r="1.4"/>'),
   list:S('<path d="M5 4h14v16H5z"/><path d="M9 9h6M9 13h6M9 17h3"/>'),
   hy:S('<path d="M9 18V6l10-2v12"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="16" r="2"/>')};
  function pl(x){return String(x).replace(/[\u064B-\u0652\u0670]/g,"")}
  function tile(t){var b=[].filter.call(document.querySelectorAll("#body button.tile"),function(x){return pl(x.innerText).indexOf(t)>=0})[0];if(b){b.click();return true}return false}
  function tileGo(t){if(tile(t))return;try{if(typeof go==="function")go("home")}catch(e){}var n=0,iv=setInterval(function(){n++;if(tile(t)||n>40)clearInterval(iv)},100)}
  function A(k){return function(){if(typeof go==="function")go(k)}}
  function T(t){return function(){tileGo(t)}}
  function bib(){if(typeof books==="function")books();else A("bible")()}
  function khol(){try{el('<button class="back" onclick="home()">← الرئيسية</button><h2>الخولاجي</h2><iframe id="kf62" src="kholagy.html" title="الخولاجي" style="display:block;width:100%;border:0;height:1500px;background:#fff;border-radius:12px"></iframe>',"khol");var f=document.getElementById("kf62");f.onload=function(){try{var d=f.contentDocument;var h=Math.max(d.documentElement.scrollHeight,d.body.scrollHeight);f.style.height=(h+8)+"px";f.contentWindow.scrollTo(0,0)}catch(e){}};window.scrollTo(0,0)}catch(e){location.href="./kholagy.html"}}
  window.kholOpen62=khol;
  document.addEventListener("click",function(e){var t=e.target&&e.target.closest?e.target.closest("#k55tile,[onclick*='kholagy.html'],#sec56 button,#sec56more button,#sec56 a,#sec56more a"):null;if(!t)return;var isK=t.id==="k55tile"||/kholagy\.html/.test(t.getAttribute("onclick")||"")||(/الخولاجي/.test(t.textContent||"")&&/sec56/.test((t.closest("#sec56,#sec56more")||{}).id||""));if(!isK)return;e.preventDefault();e.stopImmediatePropagation();khol()},true);
  function srch(){if(tile("بحث في الآيات"))return;var b=document.getElementById("vs50tile");if(b)b.click()}
  function lsg(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function lss(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  function prof(){try{return JSON.parse(lsg("sg_prof_v1")||"null")||{}}catch(e){return {}}}
  function nm(){var n=(lsg("wq_name")||"").trim();if(!n||n==="ضيف")n=(prof().name||n||"").trim();return n}
  function photo(){var id=lsg("sg_ph_v1");return id?"https://church-push.parish-7be0d569.workers.dev/ph/"+id+".jpg":""}
  function paintPf(){var d=document.getElementById("dr61");if(!d)return;var a=d.querySelector(".av"),n=d.querySelector(".nm");if(n)n.textContent=nm()||"حسابي";
    if(a){var u=photo();if(u){if(a.getAttribute("data-u")!==u){a.setAttribute("data-u",u);a.style.backgroundImage="url("+u+")";a.innerHTML=""}}else if(!a.querySelector("svg")){a.style.backgroundImage="";a.innerHTML=I.cross}}}
  function editPf(){close();if(document.getElementById("pf61"))return;var p=prof(),g=String(p.gender||"male").toLowerCase()==="female"?"female":"male";
    var locked=!!(p.birth||lsg("pf_birth_set")==="1");var o=document.createElement("div");o.id="pf61";
    o.innerHTML='<div class="sh"><h4>تعديل الملف الشخصي</h4><label>الاسم</label><input id="pf-n" maxlength="30" value="">'+
     '<label>النوع</label><div class="gg"><button type="button" data-g="male">ذكر</button><button type="button" data-g="female">أنثى</button></div>'+
     '<label>تاريخ الميلاد</label><input id="pf-b" type="date" min="1900-01-01" max="'+new Date().toISOString().slice(0,10)+'"'+(locked?' disabled':'')+'>'+
     (locked?'<div class="nt lk">تاريخ الميلاد اتسجّل ومش بيتغير تاني.</div>':'<div class="nt">تاريخ الميلاد بيتسجّل مرة واحدة بس ومش بيتغير بعد الحفظ. اتأكد منه قبل ما تحفظ. وفي يوم ميلادك كل سنة بتاخد ١٠ نقاط. تغيير التاريخ مش بيدّي نقاط زيادة.</div>')+
     '<div class="nt" id="pf-e" style="color:#a33a2c"></div><button type="button" class="ph" id="pf-ph">'+(photo()?'تغيير الصورة الشخصية':'إضافة صورة شخصية')+'</button>'+(photo()?'<button type="button" class="ph" id="pf-dl" style="margin-right:12px">مسح الصورة</button>':'')+''+
     '<div class="bt"><button type="button" class="cn">إلغاء</button><button type="button" class="sv">حفظ</button></div></div>';
    document.body.appendChild(o);o.querySelector("#pf-n").value=nm();if(p.birth)o.querySelector("#pf-b").value=p.birth;
    var G=g;function sg(){[].forEach.call(o.querySelectorAll(".gg button"),function(b){b.className=b.dataset.g===G?"on":""})}sg();
    [].forEach.call(o.querySelectorAll(".gg button"),function(b){b.onclick=function(){G=b.dataset.g;sg()}});
    function cl(){o.remove()}o.querySelector(".cn").onclick=cl;o.onclick=function(e){if(e.target===o)cl()};
    o.querySelector("#pf-ph").onclick=function(){var b=document.getElementById("sgp-add");cl();if(b)b.click()};var dl=o.querySelector("#pf-dl");if(dl)dl.onclick=function(){var b=document.getElementById("sgp-del");cl();if(b)b.click()};
    o.querySelector(".sv").onclick=function(){var n=o.querySelector("#pf-n").value.trim(),b=o.querySelector("#pf-b").value,e=o.querySelector("#pf-e");
      if(!n){e.textContent="اكتب الاسم.";return}
      var pr=prof();pr.name=n;pr.gender=G;var gotPts=false;
      if(!locked){if(!b){e.textContent="اختر تاريخ الميلاد.";return}pr.birth=b;lss("pf_birth_set","1");
}
      lss("sg_prof_v1",JSON.stringify(pr));lss("wq_name",n);
      try{var bk=JSON.parse(lsg("church_birthday_v2")||"null")||{};bk.name=n;bk.birth=pr.birth||bk.birth;bk.voice=G==="female"?"f":"m";if(typeof bk.lastCelebrated!=="string")bk.lastCelebrated="";lss("church_birthday_v2",JSON.stringify(bk))}catch(x){}
      try{if(typeof v44upd==="function")v44upd()}catch(x){}
      paintPf();cl();}
  }
  var K61="sync61",fail61=false;function now(){return Date.now()}
  var AR="٠١٢٣٤٥٦٧٨٩";function ar(n){return String(n).replace(/\d/g,function(d){return AR[d]})}
  function relTxt(){var t=+lsg(K61)||0;if(!t)return "";var m=Math.max(0,Math.floor((now()-t)/60000));var off=(navigator.onLine===false)||fail61,x;
    if(m<1)x="منذ ٠ دقيقة";else if(m===1)x="منذ دقيقة";else if(m===2)x="منذ دقيقتين";else if(m<11)x="منذ "+ar(m)+" دقائق";else if(m<60)x="منذ "+ar(m)+" دقيقة";else{var h=Math.floor(m/60);x=h===1?"منذ ساعة":h===2?"منذ ساعتين":h<11?"منذ "+ar(h)+" ساعات":"منذ "+ar(h)+" ساعة"}
    return (off?"آخر دخول بالنت ":"آخر تحديث ")+x}
  function hdr(){var H=document.querySelector("header");if(H&&!document.getElementById("hm61")){var b=document.createElement("button");b.id="hm61";b.setAttribute("aria-label","القائمة");b.innerHTML=I.menu;b.onclick=open;H.appendChild(b)}var c=document.getElementById("c61"),n=document.getElementById("hnm10");if(c&&n&&c.textContent!==n.textContent)c.textContent=n.textContent}
  function paintRel(){hdr();paintDt();var e=document.getElementById("rel61");if(e){var t=relTxt();if(e.textContent!==t)e.textContent=t}}
  function ping61(){try{fetch("version.json?t="+now(),{cache:"no-store"}).then(function(r){if(r&&r.ok){fail61=false;lss(K61,String(now()))}else fail61=true;paintRel()},function(){fail61=true;paintRel()})}catch(e){fail61=true}}
  addEventListener("online",ping61);addEventListener("offline",paintRel);
  function close(){var d=document.getElementById("dr61");if(d)d.classList.remove("open")}
  function open(){var d=document.getElementById("dr61");if(d){paintPf();d.classList.add("open")}}
  function then(f){return function(){close();f()}}
  function verse(){var v=document.querySelector("#body .tile.vod");var t=v?pl(v.innerText).replace(/\s+/g," ").trim():"";
    var m=t.match(/^آية اليوم\s*(.*?)\s*([^\s«»"]+\s*\d+\s*[:：]\s*\d+)\s*$/);return m?{t:m[1],r:m[2],a:v.innerText.replace(/\n+/g,"\n")}:{t:t.replace(/^آية اليوم\s*/,""),r:"",a:""}}
  var WD=["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"],GM=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
  function dTxt(n,y){var d=new Date(n*864e5),c="";try{c=copTxt(n)}catch(e){}return WD[d.getUTCDay()]+" "+ar(d.getUTCDate())+" "+GM[d.getUTCMonth()]+(y?" "+ar(d.getUTCFullYear()):"")+(c?" · "+c:"")}
  function paintDt(){var e=document.getElementById("dt61");if(!e)return;var t;try{t=TODAY()}catch(x){return}var h="<b>اليوم:</b> "+dTxt(t,1)+"<br><b>غدًا:</b> "+dTxt(t+1,0);if(e.getAttribute("data-k")!==h){e.setAttribute("data-k",h);e.innerHTML=h}}
  function toast61(m){try{var d=document.createElement("div");d.textContent=m;d.style.cssText="position:fixed;left:50%;bottom:92px;transform:translateX(-50%);z-index:9999;background:#3B2A20;color:#fff;padding:11px 18px;border-radius:999px;font-size:14px;direction:rtl;max-width:88%;text-align:center";document.body.appendChild(d);setTimeout(function(){d.remove()},2200)}catch(e){}}
  function shareV(){var h=document.getElementById("h61");if(!h)return;var tx=h.querySelector(".tx").textContent.trim(),rf=h.querySelector(".rf").textContent.trim();if(!tx)return;var t=tx+(rf?"\n"+rf:"");if(typeof shChoose==="function"){try{shChoose(tx,rf);return}catch(e){}}var N=window.Native;
    if(N&&typeof N.shareText!=="undefined"){try{N.shareText(t);return}catch(e){}}
    if(navigator.share){try{navigator.share({text:t}).catch(function(){});return}catch(e){}}
    var ok=false;try{var ta=document.createElement("textarea");ta.value=t;ta.style.cssText="position:fixed;top:0;left:0;opacity:0";document.body.appendChild(ta);ta.focus();ta.select();ok=document.execCommand("copy");ta.remove()}catch(e){}
    if(!ok&&navigator.clipboard){try{navigator.clipboard.writeText(t);ok=true}catch(e){}}
    toast61(ok?"الآية اتنسخت، الصقها في واتساب":"مقدرتش أشارك الآية")}
  function grid(){return [["الكتاب المقدس","book",bib],["الصلوات","pray",A("prayers")],["مكتبة","book",function(){try{libList("lib")}catch(e){}}],["المسابقة","trophy",A("quiz")],["اكتشف","compass",A("faith")]]}
  function build(body){
    var h=document.createElement("div");h.id="h61";
    var v=verse();
    h.innerHTML='<div class="rel" id="rel61"></div><div class="chip"><span id="c61"></span></div><div class="dt" id="dt61"></div>'+
     '<div class="vban"><span class="tag">آية اليوم</span><div class="tx"></div><div class="rf"></div><button type="button" class="sh61" id="sh61"><svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.6l6.8-4M8.6 13.4l6.8 4"/></svg>مشاركة</button></div><div class="grid"></div>'+
     '<h3>أبرز المحتوى</h3><div class="rows"></div>';
    var vt=document.querySelector("#body .tile.vod");
    if(vt){var vp=vt.querySelector(".vt"),sp=vt.querySelectorAll("span");h.querySelector(".tx").textContent=vp?vp.textContent:"";h.querySelector(".rf").textContent=sp.length?sp[sp.length-1].textContent.replace(/[\u2066\u2069]/g,""):""}
    grid().forEach(function(g){var b=document.createElement("button");b.className="gt";b.innerHTML=I[g[1]]+"<span>"+g[0]+"</span>";b.onclick=g[2];h.querySelector(".grid").appendChild(b)});
    [["قراءات اليوم","البولس والكاثوليكون والإبركسيس والمزمور والإنجيل","book","#7a1f2b",function(){try{rdt()}catch(e){}}],["بداية اليوم ونهايته","مزامير باكر والنوم وقراءات اليوم","book","#2f6b73",function(){try{bdn()}catch(e){}}],["القطمارس","قراءات القداس واليوم","book","#2f6b73",T("القطمارس")],["تسبحة كيهك","أجزاء تسبحة كل يوم من أيام الأسبوع","hy","#7a1f2b",A("kiahk")],["البصخة المقدسة","أسبوع الآلام: ليلة ويوم لكل يوم","cross","#7a1f2b",function(){location.assign("bascha.html")}],["الخولاجي","القداس الباسيلي - رفع بخور عشية وباكر","cross","#7a1f2b",khol],["آياتي المفضلة","احفظ آياتك المفضلة","star","#b8892f",T("آياتي المفضلة")]].forEach(function(r){
      var b=document.createElement("button");b.className="row";if(r[0]==="قراءات اليوم")b.setAttribute("data-rd61","1");b.innerHTML='<div class="ic" style="background:'+r[3]+'">'+I[r[2]]+'</div><div><b>'+r[0]+'</b><small>'+r[1]+'</small></div><span class="ch">‹</span>';b.onclick=r[4];h.querySelector(".rows").appendChild(b)});
    
    var sb=h.querySelector("#sh61");if(sb)sb.onclick=function(ev){ev.stopPropagation();shareV()};body.insertBefore(h,body.firstChild);paintRel()}
  function drawer(){if(document.getElementById("dr61"))return;var d=document.createElement("div");d.id="dr61";
    function wheel(){if(typeof v41open==="function")v41open();else T("عجلة الآية")()}
    var G=[["",[["الرئيسية","home",A("home"),"on"],["القطمارس","book",T("القطمارس")]]],
     ["العبادة والصلوات",[["الصلوات","pray",A("prayers")],["الأجبية","book",A("ag")],["المسبحة","star",A("ros")],["درب الصليب","cross",A("way")]]],
     ["الطقوس والمواسم",[["الطقوس","cross",A("rites")],["شهر كيهك","hy",A("kiahk")],["السنة والأعياد","cal",A("year")]]],
     ["الكتاب والقراءة",[["مكتبة الكنيسة","book",function(){try{libList("lib")}catch(e){}}],["الكتاب المقدس","book",bib],["القراءة اليومية","list",A("plan")],["الترانيم","hy",A("hym")]]],
     ["التعلم",[["اكتشف إيمانك","compass",A("faith")],["افهم القداس","cap",A("mass")],["أكاديمية الإيمان","cap",A("acad")]]],
     ["الكنيسة",[["سير القديسين","ppl",A("saint")],["مدارس الأحد","ppl",A("sund")]]],
     ["",[["الخولاجي","cross",khol],["عجلة الآية","star",wheel],["بحث في الآيات","srch",srch],["بطاقات الأعياد","news",T("بطاقات الأعياد")],["قصص الأطفال","book",T("قصص الأطفال")],["آياتي المفضلة","star",T("آياتي المفضلة")],["خدمة الكنيسة","ppl",null,"soon"],["المزيد","more",A("more")]]],
     ["الحساب",[["الإعدادات","gear",A("settings")],["عن التطبيق والمصادر","list",null,"soon"],["تسجيل الخروج","out",function(){if(window.Signup&&Signup.logout)Signup.logout()},"lo"]]]];
    var h='<div class="sh"></div><div class="pn"><div class="pf"><button class="x" style="border:0;background:none;font-size:26px;color:#3b2a26;line-height:1">×</button><div class="av">'+I.cross+'</div><div class="tx"><div class="nm"></div><div class="gr">مرحباً بك</div><button type="button" class="ed">تعديل الملف الشخصي</button></div></div>';
    G.forEach(function(g){if(g[0])h+='<div class="gp">'+g[0]+'</div>';g[1].forEach(function(i,n){h+='<button class="it'+(i[3]==="on"?" on":"")+(i[3]==="lo"?" lo":"")+'" data-g="'+G.indexOf(g)+'" data-i="'+n+'">'+I[i[1]]+'<span>'+i[0]+'</span>'+(i[3]==="soon"?'<em>قريباً</em>':'')+'</button>'})});
    d.innerHTML=h+'</div>';document.body.appendChild(d);
    d.querySelector(".sh").onclick=close;d.querySelector(".x").onclick=close;d.querySelector(".ed").onclick=editPf;d.querySelector(".av").onclick=function(){var b=document.getElementById("sgp-add");if(b){b.click();close()}};paintPf();
    [].forEach.call(d.querySelectorAll(".it"),function(b){b.onclick=function(){var f=G[+b.dataset.g][1][+b.dataset.i][2];close();if(f)f()}})}
  function nav(){if(document.getElementById("nav61"))return;var n=document.createElement("div");n.id="nav61";
    [["الرئيسية","home",A("home")],["الكتاب المقدس","book",bib],["المواعيد","cal",T("المواعيد")],["أخبار الكنيسة","news",A("news")]].forEach(function(x,i){var b=document.createElement("button");b.innerHTML=I[x[1]]+"<span>"+x[0]+"</span>";b.onclick=x[2];if(i===3)b.id="nb61";n.appendChild(b)});document.body.appendChild(n)}
  function hideAll(body,on){var o=document.getElementById("old61");
    if(on){if(!o){o=document.createElement("div");o.id="old61";o.style.display="none";body.appendChild(o)}
      [].slice.call(body.children).forEach(function(x){if(x.id!=="h61"&&x.id!=="old61")o.appendChild(x)})}
    else if(o){[].slice.call(o.children).forEach(function(x){body.insertBefore(x,o)});o.remove()}
    ["q","sec56","sec56more"].forEach(function(i){var e=document.getElementById(i);if(!e)return;var h=e.getAttribute("data-h61")==="1";if(on){if(!h)e.setAttribute("data-h61","1");if(e.style.getPropertyValue("display")!=="none"||e.style.getPropertyPriority("display")!=="important")e.style.setProperty("display","none","important")}else if(h){e.removeAttribute("data-h61");e.style.removeProperty("display")}})}
  var want61=true;try{var _h0=window.home;if(typeof _h0==="function")window.home=function(){want61=true;return _h0.apply(this,arguments)}}catch(e){}
  function tabIdx(c){c=String(c||"");if(c==="home")return 0;if(c==="bible"||c==="nt"||c==="ot"||c==="books"||c==="chs"||c==="rd")return 1;if(c==="church"||c==="meet")return 2;if(c==="news")return 3;return -1}
  function ensure(){try{var body=document.getElementById("body");if(!body)return;var c=(typeof cur!=="undefined"?cur:"home");
    var hh=document.getElementById("h61");var on=c==="home"&&(!!hh||(want61&&!body.querySelector(".back")));if(!on&&hh===null)want61=false;body.classList.toggle("h61",on);document.body.classList.toggle("h61on",on);hdr();hideAll(body,on);
    var h=document.getElementById("h61");if(on&&!h){build(body);want61=false}if(!on&&h)h.remove();if(!on){["fc51tile","vs50tile"].forEach(function(id){var e=document.getElementById(id);if(e&&e.parentNode===body)e.remove()})}
    var n=document.getElementById("nav61");if(n){var ti=tabIdx(c);for(var q=0;q<n.children.length;q++){var cn=q===ti?"on":"";if(n.children[q].className!==cn)n.children[q].className=cn}}}catch(e){window.__e61=String(e&&e.stack||e)}}
  try{var qp=new URLSearchParams(location.search).get("tab");if(qp){setTimeout(function(){try{if(qp==="bible")bib();else if(qp==="meet")tileGo("المواعيد");else if(qp==="news")go("news");else if(qp==="faith")go("faith");history.replaceState(null,"",location.pathname)}catch(e){}},900)}}catch(e){}
  window.addEventListener("popstate",function(){setTimeout(function(){try{if(typeof cur!=="undefined"&&cur==="home")want61=true;ensure()}catch(e){}},0)});nav();drawer();ensure();ping61();setInterval(ensure,400);setInterval(paintRel,20000);
})();

;
/* زرار الرجوع جوه الكتاب المقدس: يرجع مستوى واحد فوق (إصحاح -> قايمة إصحاحات السفر -> قايمة الأسفار -> اللي قبل الكتاب) من غير ما يعيد الصفحات اللي اتفتحت. شغال مع الخطافات في extras10.js */
(function(){
if(typeof books!=="function"||typeof chs!=="function"||typeof rd!=="function")return;
var _b=window.books,_c=window.chs,_r=window.rd;
window.__bibBT=null;
window.__bibHome=null;
function cap(){try{if(typeof cur!=="undefined"&&cur!=="bible"){window.__bibHome={h:app.innerHTML,k:cur,y:window.scrollY||0};window.__bibBT=null}}catch(e){}}
window.books=function(t){try{cap();if(typeof cur!=="undefined"&&cur==="bible")window.__bibRep=1;window.__bibBT={lvl:0}}catch(e){}return _b.apply(this,arguments)};
window.chs=function(i){try{cap();if(typeof cur!=="undefined"&&cur==="bible")window.__bibRep=1;window.__bibBT={lvl:1,i:i}}catch(e){}return _c.apply(this,arguments)};
window.rd=function(i,c){try{cap();if(typeof cur!=="undefined"&&cur==="bible")window.__bibRep=1;window.__bibBT={lvl:2,i:i,c:c}}catch(e){}return _r.apply(this,arguments)};
})();

;
/* draft months grid - القطمارس: شهر -> أيام -> قراءات. draft only */
(function(){
if(window.__kmReady)return;window.__kmReady=1;
try{var f=new FontFace("KopfM","url(mimg/mcopf.woff2)",{display:"swap"});f.load().then(function(ff){try{document.fonts.add(ff)}catch(e){}}).catch(function(){});}catch(e){}
var css=document.createElement("style");css.textContent=".kmg{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:4px 0 16px}.kmt{position:relative;overflow:hidden;border-radius:16px;height:190px;border:0;padding:0;background:#222;box-shadow:0 3px 10px rgba(0,0,0,.4);cursor:pointer;text-align:right;font-family:inherit}.kmt.kwide{grid-column:1/3;height:110px}.kmt img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.kmt .kms{position:absolute;inset:0;background:linear-gradient(to top,rgba(8,8,14,.85) 8%,rgba(8,8,14,.05) 55%)}.kmt .kmn{position:absolute;bottom:0;right:0;left:0;padding:10px 12px;color:#fff;text-shadow:0 1px 4px rgba(0,0,0,.85);display:block}.kmt .kmn b{font-size:19px;display:block}.kmt .kmn i{font-style:normal;font-family:KopfM,serif;font-size:13px;display:block;opacity:.95;letter-spacing:1px;margin-top:2px}.kmt .kmn u{text-decoration:none;font-size:10.5px;display:block;opacity:.92;margin-top:3px}.kmb{width:100%;height:90px;object-fit:cover;border-radius:14px;margin:0 0 10px}";
document.head.appendChild(css);
var KMM=[["توت","Ⲑⲱⲟⲩⲧ","رأس السنة القبطية (النيِّروز)","tout",30],["بابه","Ⲡⲁⲱⲡⲉ","موسم الزراعة","baba",30],["هاتور","Ϩⲁⲑⲱⲣ","","hathor",30],["كيهك","Ⲕⲟⲓⲁϩⲕ","عيد الميلاد ٢٩ كيهك","kiahk",30],["طوبه","Ⲧⲱⲃⲉ","عيد الغطاس ١١ طوبه","tobe",30],["أمشير","Ⲙϣⲓⲣ","شهر الهواء والعواصف","amshir",30],["برمهات","Ⲡⲁⲣⲉⲙϩⲁⲧ","تفتّح الربيع","paremhat",30],["برموده","Ⲫⲁⲣⲙⲟⲩⲑⲏ","أحد الشعانين وعيد القيامة غالبًا","parmoute",30],["بشنس","Ⲡⲁϣⲟⲛⲥ","دخول المسيح مصر ٢٤ بشنس","pashons",30],["بؤونه","Ⲡⲁⲱⲛⲏ","صوم الرسل يبدأ فيه غالبًا","paone",30],["أبيب","Ⲉⲡⲓⲡ","عيد الرسل ٥ أبيب","epip",30],["مسرى","Ⲙⲉⲥⲱⲣⲏ","صوم السيدة العذراء وعيدها ١٦ مسرى","mesore",30],["نسيء","ⲡⲓⲕⲟⲩϫⲓ ⲛ̀ⲁ̀ⲃⲟⲧ","الشهر الصغير — الاستعداد للسنة الجديدة","nesi",0]];
var GMN=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
window.kmGrid=function(){
var h='<h2>القطمارس</h2><div class="note">قراءات السنة القبطية — دوس على الشهر تشوف أيامه وقراءاته.</div><div class="kmg">';
for(var i=0;i<13;i++){var m=KMM[i];var w=(i===12)?" kwide":"";
h+='<button class="kmt'+w+'" onclick="kmDays('+i+')"><img src="mimg/'+m[3]+'.jpg" alt="" loading="lazy"><span class="kms"></span><span class="kmn"><b>'+m[0]+'</b><i>'+m[1]+'</i><u>'+(m[4]?"٣٠ يومًا":"٥ أو ٦ أيام")+(m[2]?" — "+m[2]:"")+'</u></span></button>'}
h+='</div>';el(h,"kmg")};
window.kmDays=function(mi){
var m=KMM[mi];var cy=copDate(TODAY()).y;var nd=(mi===12)?((cy%4===3)?6:5):30;var h=back("kmGrid()","القطمارس")+'<h2>'+m[0]+' <span style="font-family:KopfM,serif;font-size:15px">'+m[1]+'</span></h2><img class="kmb" src="mimg/'+m[3]+'.jpg" alt="">'+(m[2]?'<div class="note">'+m[2]+'.</div>':'');
for(var d=1;d<=nd;d++){var n=tout1(cy)+mi*30+(d-1);var g=new Date(n*864e5);
h+='<button class="tile" onclick="kmRd('+mi+','+n+')"><b>'+DAYN[dowOf(n)]+' '+AR(d)+' '+CM[mi]+'</b><span>'+AR(g.getUTCDate())+' '+GMN[g.getUTCMonth()]+' '+AR(g.getUTCFullYear())+'</span></button>'}
el(h,"kmd")};
window.kmRd=function(mi,n){readings(n);var fix=function(){try{var b=document.querySelector("#body .back")||document.querySelector(".back");if(b&&b.getAttribute("onclick")!=="kmDays("+mi+")"){b.setAttribute("onclick","kmDays("+mi+")");b.textContent="\u2190 "+KMM[mi][0]}}catch(e){}};fix();setTimeout(fix,300);setTimeout(fix,1200)};
function wireKm(){try{document.querySelectorAll("#body .tile,#drw .di,#drw button").forEach(function(t){if(t.dataset&&t.dataset.kmw)return;if((t.textContent||"").indexOf("القطمارس")<0)return;var c=t.cloneNode(true);c.dataset.kmw="1";c.removeAttribute("disabled");c.setAttribute("onclick","kmGrid()");t.replaceWith(c)})}catch(e){}}
try{new MutationObserver(function(){wireKm()}).observe(document.body,{childList:true,subtree:true})}catch(e){}
wireKm();
})();

// Extras 64b: Sunday lectionary section (Catholic refs where published by the Catholic source, Orthodox table otherwise). Approved by Peter 2026-12-04. Readings pages for Catholic Sundays render here; the daily readings table is unchanged.
(function(){
if(window.__sunReady)return;window.__sunReady=1;
var CATH=[{"k":"lent","a":-1,"b":0,"n":"أحد رفاع الصوم","s":{"2":[[46,11,16,11,23,0]],"3":[[60,1,1,1,8,0]],"4":[[43,21,15,21,26,0]],"0":[[18,2,10,2,11,2]],"1":[[39,6,1,6,18,0]]}},{"k":"lent","a":1,"b":0,"n":"الأحد الأول من الصوم","s":{"2":[[44,14,19,15,7,0]],"3":[[58,2,5,2,13,0]],"4":[[43,23,1,23,11,0]],"0":[[18,1,1,1,1,1],[18,1,5,1,5,1]],"1":[[39,4,1,4,11,0]]}},{"k":"lent","a":2,"b":0,"n":"الأحد الثاني من الصوم","s":{"2":"PH","3":[[58,3,1,3,12,0]],"4":[[43,24,1,24,23,0]],"0":[[18,79,8,79,9,78]],"1":"PH"}},{"k":"lent","a":3,"b":0,"n":"الأحد الثالث من الصوم","s":{"2":[[48,6,10,6,24,0]],"3":[[58,4,7,4,17,0]],"4":[[43,25,13,26,1,0]],"0":[[18,105,3,105,4,104]],"1":[[42,4,1,4,14,0]]}},{"k":"lent","a":4,"b":0,"n":"الأحد الرابع من الصوم","s":{"2":"PH","3":[[58,4,7,4,17,0]],"4":[[43,26,19,27,8,0]],"0":[[18,77,12,77,13,76]],"1":[[42,5,1,5,18,0]]}},{"k":"lent","a":5,"b":0,"n":"الأحد الخامس من الصوم","s":{"3":[[61,5,13,5,18,0]],"4":[[43,27,27,27,37,0]],"0":[[18,36,7,36,8,35]],"1":[[42,9,1,9,28,0]],"2":[[50,3,5,3,17,0]]}},{"k":"palm","a":0,"b":0,"n":"أحد الشعانين","s":{"2":[[57,9,11,9,28,0]],"3":[[59,4,1,4,11,0]],"4":[[43,28,11,28,28,0]],"0":[[18,82,1,82,3,81]],"1":[[39,21,1,21,17,0],[40,11,1,11,11,0],[41,19,29,19,48,0],[42,12,12,12,19,0]]}},{"k":"laz","a":0,"b":0,"n":"سبت لعازر","s":{"2":[[45,2,1,2,8,0]],"3":[[59,1,25,2,6,0]],"4":[[43,27,38,28,10,0]],"1":[[42,11,1,11,45,0]]}},{"k":"asc","a":0,"b":0,"n":"خميس الصعود","s":{"2":[[53,3,13,3,16,0]],"3":[[59,3,15,3,22,0]],"4":[[43,1,1,1,14,0]],"0":[[18,24,9,24,10,23]],"1":[[41,24,36,24,53,0]]}},{"k":"pent","a":2,"b":0,"n":"الأحد الثاني من الخماسين","s":{"3":[[61,5,10,5,20,0]],"4":"PH","0":[[18,89,1,89,7,88]],"1":[[42,6,27,6,46,0]],"2":[[48,2,19,3,10,0]]}},{"k":"pent","a":3,"b":0,"n":"الأحد الثالث من الخماسين","s":{"2":[[50,3,5,3,17,0]],"3":[[61,3,13,3,24,0]],"4":[[43,10,34,10,43,0]],"0":[[18,105,3,105,3,104]],"1":[[42,4,1,4,42,0]]}},{"k":"pent","a":4,"b":0,"n":"الأحد الرابع من الخماسين","s":{"2":[[52,2,12,3,5,0]],"3":[[61,4,7,4,13,0]],"4":[[43,6,1,6,7,0]],"0":[[18,89,7,89,7,88]],"1":[[42,6,27,6,46,0]]}},{"k":"pent","a":5,"b":0,"n":"الأحد الخامس من الخماسين","s":{"2":[[57,10,19,10,34,0]],"3":[[59,4,7,4,11,0]],"4":[[43,9,1,9,9,0]],"0":[[18,136,1,136,2,135]],"1":[[42,14,1,14,11,0]]}},{"k":"pent","a":6,"b":0,"n":"الأحد السادس من الخماسين","s":{"3":[[59,1,3,1,9,0]],"4":[[43,20,7,20,16,0]],"0":[[18,24,9,24,10,23]],"1":[[41,24,36,24,53,0]],"2":[[45,15,57,16,8,0]]}},{"k":"pente","a":0,"b":0,"n":"عيد العنصرة","s":{"2":[[45,12,1,12,31,0]],"3":[[61,2,2,2,25,0]],"4":[[43,2,1,2,23,0]],"0":[[18,47,6,47,9,46]],"1":[[42,15,26,16,15,0]]}},{"k":"fix","a":3,"b":29,"n":"عيد الميلاد المجيد","s":{"2":[[57,1,1,2,4,0]],"3":[[60,1,12,1,19,0]],"4":[[43,13,13,13,23,0]],"0":[[18,110,3,110,4,109]],"1":[[41,2,1,2,20,0]]}},{"k":"fix","a":4,"b":10,"n":"١٠ طوبة (برمون الغطاس)","s":{"2":[[45,1,1,1,17,0]],"3":[[64,1,13,1,24,0]],"4":[[43,16,16,16,34,0]],"0":[[18,45,3,45,4,44]],"1":[[41,3,1,3,21,0]]}},{"k":"fix","a":4,"b":11,"n":"عيد الغطاس المجيد","s":{"2":[[45,1,1,1,17,0]],"4":[[43,16,16,16,34,0]],"0":"PH","1":[[41,3,1,3,18,0]],"3":[[64,1,3,1,24,0]]}},{"k":"fix","a":10,"b":5,"n":"عيد الرسل","s":{"2":[[45,9,1,9,12,0]],"3":[[59,1,3,1,9,0]],"4":[[43,5,12,5,16,0]],"0":[[18,21,3,21,5,20]],"1":[[41,10,1,10,20,0]]}},{"k":"fix","a":11,"b":13,"n":"عيد التجلي","s":{"2":[[50,1,12,1,23,0]],"3":[[60,1,12,1,19,0]],"4":[[43,7,44,7,52,0]],"0":[[18,87,1,87,1,86],[18,87,5,87,5,86]],"1":[[40,9,1,9,8,0]]}},{"k":"sheart","a":0,"b":0,"n":"عيد قلب يسوع الأقدس","s":{"0":"PH","1":[[39,11,25,11,30,0]],"3":[[61,4,7,4,16,0]]}},{"k":"sun56","a":0,"b":5,"n":"الأحد الخامس (للشهور الستة الأولى)","s":{"2":[[46,2,12,3,6,0]],"3":[[59,1,22,2,5,0]],"4":[[43,13,36,13,43,0]],"0":[[18,34,1,34,2,33]],"1":[[40,2,1,2,12,0]]}},{"k":"sun","a":0,"b":1,"n":"الأحد الأول من توت","s":{"2":[[53,1,12,1,19,0]],"3":"PH","4":[[43,13,25,13,32,0]],"0":[[18,31,20,31,20,30]],"1":[[41,7,28,7,35,0]]}},{"k":"sun","a":0,"b":2,"n":"الأحد الثاني من توت","s":{"2":[[54,1,12,2,10,0]],"3":[[58,2,5,2,13,0]],"4":[[43,11,19,11,26,0]],"0":[[18,21,1,21,2,20]],"1":[[41,10,21,10,28,0]]}},{"k":"sun","a":0,"b":3,"n":"الأحد الثالث من توت","s":{"2":[[45,2,6,2,16,0]],"3":[[59,1,13,1,21,0]],"4":[[43,9,22,9,31,0]],"0":[[18,18,46,18,49,17]],"1":[[41,19,1,19,10,0]]}},{"k":"sun","a":0,"b":4,"n":"الأحد الرابع من توت","s":{"2":[[46,1,1,1,14,0]],"3":[[61,3,8,3,12,0]],"4":[[43,9,36,9,42,0]],"0":[[18,33,17,33,18,32]],"1":[[41,7,36,7,50,0]]}},{"k":"sun","a":1,"b":2,"n":"الأحد الثاني من بابه","s":{"2":[[46,4,5,4,15,0]],"3":[[58,3,13,4,6,0]],"4":"PH","0":[[18,66,1,66,2,65]],"1":[[41,5,1,5,11,0]]}},{"k":"sun","a":1,"b":3,"n":"الأحد الثالث من بابه","s":{"2":[[45,16,13,16,23,0]],"3":[[58,4,7,4,17,0]],"4":[[43,15,4,15,12,0]],"0":[[18,71,6,71,7,70]],"1":[[39,12,22,12,27,0]]}},{"k":"sun","a":1,"b":4,"n":"الأحد الرابع من بابه","s":{"2":[[53,6,3,6,21,0]],"3":[[58,5,1,5,11,0]],"4":[[43,15,36,16,5,0]],"0":"PH","1":[[39,12,22,12,27,0]]}},{"k":"sun","a":1,"b":5,"n":"الأحد الخامس من بابه","s":{"2":[[57,7,1,7,17,0]],"4":[[43,18,9,18,21,0]],"0":[[18,96,6,96,7,95]],"1":[[42,6,5,6,14,0]],"3":[[62,1,1,1,13,0]]}},{"k":"sun","a":2,"b":2,"n":"الأحد الثاني من هاتور","s":{"2":[[57,6,1,6,15,0]],"3":[[64,1,14,1,25,0]],"4":[[43,5,19,5,39,0]],"0":[[18,104,10,104,10,103],[18,104,16,104,16,103]],"1":[[39,13,1,13,9,0]]}},{"k":"sun","a":2,"b":4,"n":"الأحد الرابع من هاتور","s":{"2":[[45,4,1,4,16,0]],"3":[[60,1,1,1,8,0]],"4":[[43,17,1,17,8,0]],"0":[[18,102,11,102,14,101]],"1":[[40,10,17,10,31,0]]}},{"k":"sun","a":3,"b":1,"n":"الأحد الأول من كيهك","s":{"2":[[44,1,1,1,17,0]],"3":[[58,1,1,1,12,0]],"4":[[43,1,1,1,14,0]],"0":[[18,102,14,102,14,101]],"1":[[41,1,1,1,25,0]]}},{"k":"sun","a":3,"b":2,"n":"الأحد الثاني من كيهك","s":{"2":[[44,3,1,4,3,0]],"3":[[61,1,1,2,6,0]],"0":[[18,45,11,45,11,44]],"1":[[41,1,26,1,38,0]],"4":[[43,7,20,7,34,0]]}},{"k":"sun","a":3,"b":3,"n":"الأحد الثالث من كيهك","s":{"2":[[44,4,4,4,24,0]],"3":[[61,2,7,2,17,0]],"4":[[43,7,35,7,43,0]],"0":[[18,85,9,85,10,84]],"1":[[41,1,39,1,56,0]]}},{"k":"sun","a":3,"b":4,"n":"الأحد الرابع من كيهك","s":{"2":[[44,9,6,9,33,0]],"3":[[61,2,27,3,3,0]],"4":[[43,7,8,7,17,0]],"0":[[18,77,2,77,3,76]],"1":[[41,1,57,1,80,0]]}},{"k":"sun","a":4,"b":1,"n":"الأحد الأول من طوبة","s":{"2":[[44,15,4,15,11,0]],"3":[[61,3,1,3,11,0]],"4":[[43,14,23,15,13,0]],"0":[[18,113,2,113,2,112]],"1":[[39,2,13,2,23,0]]}},{"k":"sun","a":4,"b":3,"n":"الأحد الثالث من طوبة","s":{"2":[[57,10,19,10,34,0]],"3":[[61,4,11,4,21,0]],"4":[[43,2,38,2,45,0]],"0":[[18,66,7,66,11,65]],"1":[[42,3,22,3,36,0]]}},{"k":"sun","a":4,"b":4,"n":"الأحد الرابع من طوبة","s":{"2":"PH","3":[[61,5,13,5,18,0]],"4":[[43,11,2,11,14,0]],"0":[[18,36,10,36,10,35]],"1":[[42,9,1,9,28,0]]}},{"k":"sun","a":5,"b":1,"n":"الأحد الأول من أمشير","s":{"2":[[45,5,11,6,10,0]],"3":[[59,3,14,3,18,0]],"4":[[43,9,1,9,9,0]],"0":[[18,60,3,60,5,59]],"1":[[42,6,22,6,27,0]]}},{"k":"sun","a":5,"b":2,"n":"الأحد الثاني من أمشير","s":{"2":[[57,7,1,7,17,0]],"4":[[43,18,9,18,21,0]],"0":[[18,96,6,96,7,95]],"1":[[42,6,5,6,14,0]],"3":"PH"}},{"k":"sun","a":5,"b":3,"n":"الأحد الثالث من أمشير","s":{"2":[[57,3,1,3,13,0]],"4":[[43,20,7,20,16,0]],"0":[[18,89,1,89,1,88],[18,89,5,89,5,88]],"1":[[42,6,27,6,46,0]],"3":[[64,1,14,1,25,0]]}},{"k":"sun","a":9,"b":1,"n":"الأحد الأول من بؤونة","s":{"2":[[44,15,13,15,29,0]],"3":[[61,1,1,1,5,0]],"0":[[18,143,10,143,10,142]],"1":[[41,11,1,11,13,0]],"4":[[43,12,25,13,5,0]]}},{"k":"sun","a":9,"b":2,"n":"الأحد الثاني من بؤونة","s":{"2":[[45,2,1,2,16,0]],"3":[[60,1,9,2,8,0]],"4":[[43,14,18,14,22,0]],"0":[[18,13,6,13,6,12]],"1":[[41,5,17,5,26,0]]}},{"k":"sun","a":9,"b":3,"n":"الأحد الثالث من بؤونة","s":{"2":[[45,4,1,4,16,0]],"3":[[60,1,19,2,18,0]],"4":[[43,13,44,13,49,0]],"0":[[18,61,2,61,2,60],[18,61,6,61,6,60],[18,61,8,61,8,60]],"1":[[39,12,22,12,27,0]]}},{"k":"sun","a":9,"b":4,"n":"الأحد الرابع من بؤونة","s":{"2":[[45,14,18,14,25,0]],"4":[[43,11,2,11,14,0]],"1":[[41,6,27,6,38,0]],"3":[[60,1,1,1,11,0]]}},{"k":"sun","a":10,"b":2,"n":"الأحد الثاني من أبيب","s":{"2":[[47,1,11,1,24,0]],"3":[[58,5,9,5,20,0]],"4":[[43,18,1,18,18,0]],"0":[[18,119,1,119,2,118]],"1":[[39,18,1,18,9,0]]}},{"k":"sun","a":10,"b":3,"n":"الأحد الثالث من أبيب","s":{"2":[[53,6,3,6,21,0]],"3":[[58,3,1,3,12,0]],"4":[[43,18,9,18,21,0]],"0":[[18,145,17,145,18,144]],"1":[[41,9,10,9,17,0]]}},{"k":"sun","a":11,"b":1,"n":"الأحد الأول من مسرى","s":{"2":[[45,9,1,9,14,0]],"3":[[59,3,8,3,15,0]],"4":[[43,19,23,19,31,0]],"0":[[18,80,15,80,15,79]],"1":[[41,20,9,20,19,0]]}},{"k":"sun","a":11,"b":2,"n":"الأحد الثاني من مسرى","s":{"2":[[48,6,1,6,18,0]],"3":[[61,2,7,2,17,0]],"4":[[43,20,1,20,12,0]],"0":[[18,89,6,89,6,88],[18,89,6,89,6,88]],"1":[[41,5,27,5,39,0]]}},{"k":"sun","a":11,"b":4,"n":"الأحد الرابع من مسرى","s":{"2":[[51,2,13,3,4,0]],"3":[[58,4,7,4,17,0]],"4":[[43,19,11,19,13,0]],"0":[[18,89,12,89,13,88]],"1":[[40,13,3,13,37,0]]}}];
var PH=[[-1,0,0,0,0,0]];
function firstSun(y,m){var n0=tout1(y)+m*30;return n0+((7-dowOf(n0))%7)}
function match(n){
var cp=copDate(n),dw=dowOf(n),E=easter(cp.y+284),eo=n-E;
for(var i=0;i<CATH.length;i++){var o=CATH[i],k=o.k;
if(k==="sun"&&cp.m===o.a&&dw===0){var idx=Math.round((n-firstSun(cp.y,o.a))/7)+1;if(idx===o.b)return o}
else if(k==="sun56"&&cp.m<=5&&dw===0){var id2=Math.round((n-firstSun(cp.y,cp.m))/7)+1;if(id2===5)return o}
else if(k==="fix"&&cp.m===o.a&&cp.d===o.b)return o
else if(k==="lent"&&eo===(o.a<0?-49:-49+7*o.a))return o
else if(k==="palm"&&eo===-7)return o
else if(k==="laz"&&eo===-8)return o
else if(k==="asc"&&eo===39)return o
else if(k==="pente"&&eo===49)return o
else if(k==="pent"&&eo===49+7*(o.a-1))return o
else if(k==="sheart"&&eo===61)return o}
return null}
var ORD=["الأول","الثاني","الثالث","الرابع","الخامس"];
var CEND2={"0":"هللويا.","1":"والمجد لله دائماً","2":"نعمة الله الآب تكون مع جميعكم.","3":"لا تحبوا العالم ولا الأشياء التي في العالم.","4":"لم تزل كلمة الرب تنمو وتزداد في كنيسته المقدسة آمين"};
function cendNote(li){var en=CEND2[String(li)];return en?'<p class="cend">'+en+'</p>':""}
function curSun(){var t=TODAY();while(dowOf(t)!==0)t--;return t}
function gdate(n){var g=new Date(n*864e5);return AR(g.getUTCDate())+"/"+AR(g.getUTCMonth()+1)+"/"+AR(g.getUTCFullYear())}
function sunName(n,idx,m){var o=match(n);return o?o.n:("الأحد "+ORD[idx-1]+" من "+CM[m])}
function sunJump(li){var t=document.getElementById("kr"+li+"_0");if(t)t.scrollIntoView({behavior:"smooth",block:"start"})}
window.__sunBack="sunList()";
window.sunRd=function(n){
var o=match(n);
if(!o){readings(n);
var fix=function(){try{var b=document.querySelector("#body .back");
if(b){b.setAttribute("onclick",window.__sunBack);b.textContent="← قراءات الآحاد"}}catch(e){}};
fix();setTimeout(fix,300);setTimeout(fix,1200);return}
var lis=["2","3","4","0","1"];
var h=back("sunList()","قراءات الآحاد")+'<h2>'+o.n+'</h2><div class="note">'+DAYN[dowOf(n)]+' '+copTxt(n)+' — '+gdate(n)+' — قراءات القداس على القطمارس الكاثوليكي</div>';
h+='<div class="nav" style="flex-wrap:wrap">'+lis.filter(function(li){return o.s[li]&&o.s[li]!=="PH"}).map(function(li){return '<button onclick="sunJump('+li+')">'+KSL[+li]+'</button>'}).join("")+'</div>';
lis.forEach(function(li){var v=o.s[li];if(!v)return;
if(v==="PH")return;
v.forEach(function(x,gi){if(x&&x[0]===-1)return;h+='<div id="kr'+li+'_'+gi+'"><h2>'+KSL[+li]+': '+kRef(x)+'</h2>'+(li==="0"&&x[5]?'<p class="sub">في الترقيم السبعيني: مزمور '+AR(x[5])+'</p>':"")+'<div class="txt">'+kTxt(x)+cendNote(li)+'</div></div>'})});
el(h,"rd");
if(typeof foc!=="undefined")sunJump(1)};
window.sunList=function(cy){
if(!cy)cy=copDate(TODAY()).y;
var cur=curSun();
var h=back('kmGrid()','القطمارس')+'<h2>قِرَاءَاتُ الآحَاد</h2>'+'<div class="note">آحاد السنة القبطية '+AR(cy)+' — قراءات القداس على القطمارس الكاثوليكي حيثما نشرها المصدر الكاثوليكي، وما لم ينشر فيه فمعروض من الجدول الآخر. أحد هذا الأسبوع موسوم بإطار ذهبي.</div>';
if(KAT[KD(cur)]&&copDate(cur).y===cy){var cm0=copDate(cur).m,cidx=Math.round((cur-firstSun(cy,cm0))/7)+1;
h+='<button class="tile sunt2 suntcur" onclick="window.__sunBack=this.dataset.b;sunRd('+cur+')" data-b="sunList('+cy+')"><b>أحد هذا الأسبوع: '+sunName(cur,cidx,cm0)+'</b><span>'+gdate(cur)+' — اضغط للدخول مباشرة</span></button>'}
for(var m=0;m<13;m++){
var cnt=0;for(var n0=firstSun(cy,m);copDate(n0).m===m;n0+=7){if(KAT[KD(n0)])cnt++}
if(!cnt)continue;
var mk2=(copDate(cur).y===cy&&copDate(cur).m===m)?" suntcur":"";
h+='<button class="tile suntm'+mk2+'" onclick="sunMonth('+cy+','+m+')"><b>'+CM[m]+'</b><span>آحاد الشهر: '+AR(cnt)+'</span></button>'}
var sp=0,E=easter(cy+284);
CATH.forEach(function(o){var off=null;
if(o.k==="lent")off=o.a<0?-49:-49+7*o.a;
else if(o.k==="palm")off=-7;
else if(o.k==="pent")off=49+7*(o.a-1);
else if(o.k==="pente")off=49;
if(off!==null&&KAT[KD(E+off)])sp++});
if(sp)h+='<button class="tile suntm" onclick="sunSpecial('+cy+')"><b>الصوم المقدس والشعانين والخماسين</b><span>قراءات موسمية: '+AR(sp)+'</span></button>';
h+='<div class="nav"><button onclick="sunList('+(cy-1)+')">السنة السابقة</button><button onclick="sunList('+(cy+1)+')">السنة التالية</button></div>';
el(h,"sunl")};
window.sunMonth=function(cy,m){
var cur=curSun();
var h=back('sunList('+cy+')','قراءات الآحاد')+'<h2>آحاد '+CM[m]+'</h2>';
var idx=0;
for(var n=firstSun(cy,m);copDate(n).m===m;n+=7){idx++;
if(!KAT[KD(n)])continue;
var o=match(n);
var mk=o?"كاثوليكي":"غير منشور في المصدر الكاثوليكي — معروض من الجدول الآخر";
var c=(n===cur)?" suntcur":"";
h+='<button class="tile sunt2'+c+'" onclick="window.__sunBack=this.dataset.b;sunRd('+n+')" data-b="sunMonth('+cy+','+m+')"><b>'+sunName(n,idx,m)+'</b><span>'+gdate(n)+' — '+mk+'</span></button>'}
el(h,"sunm");
setTimeout(function(){try{var c=document.querySelector(".suntcur");if(c)c.scrollIntoView({block:"center"})}catch(e){}},50)};
var SIMG={"أحد رفاع الصوم":["rafa","12%"],"الأحد الأول من الصوم":["sun1","10%"],"الأحد الثاني من الصوم":["sun2","18%"],"الأحد الثالث من الصوم":["sun3","15%"],"الأحد الرابع من الصوم":["sun4","22%"],"الأحد الخامس من الصوم":["sun5","22%"]};
try{var st2=document.createElement("style");st2.textContent=".sunt2.imgt{position:relative;overflow:hidden;border-radius:16px;height:190px;padding:0;border:0;background:#1a1a1a;box-shadow:0 3px 10px rgba(0,0,0,.28);display:block;margin:0 0 12px;width:100%;text-align:right}.sunt2.imgt img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.sunt2.imgt .ov{position:absolute;inset:auto 0 0 0;padding:30px 14px 12px;text-align:right;background:linear-gradient(to top,rgba(0,0,0,.88) 0%,rgba(0,0,0,.55) 48%,rgba(0,0,0,0) 100%)}.sunt2.imgt .ov b{display:block;color:#fff;font-size:19.5px;line-height:1.3;text-shadow:0 1px 4px rgba(0,0,0,.7)}.sunt2.imgt .ov i{display:block;color:#f0e6cd;font-size:13.5px;font-style:normal;margin-top:3px;text-shadow:0 1px 4px rgba(0,0,0,.7)}";document.head.appendChild(st2)}catch(e){}
window.sunSpecial=function(cy){
var cur=curSun();
var h=back('sunList('+cy+')','قراءات الآحاد')+'<h2>الصوم المقدس والشعانين والخماسين</h2>';
var E=easter(cy+284);
CATH.forEach(function(o){
var off=null;
if(o.k==="lent")off=o.a<0?-49:-49+7*o.a;
else if(o.k==="palm")off=-7;
else if(o.k==="pent")off=49+7*(o.a-1);
else if(o.k==="pente")off=49;
if(off===null)return;
var n=E+off;if(!KAT[KD(n)])return;
var c=(n===cur)?" suntcur":"";
var im=SIMG[o.n],sub=DAYN[dowOf(n)]+' '+copTxt(n)+' — '+gdate(n)+' — كاثوليكي';
if(im)h+='<button class="tile sunt2 imgt'+c+'" onclick="window.__sunBack=this.dataset.b;sunRd('+n+')" data-b="sunSpecial('+cy+')"><img loading="lazy" src="mimg/sun/'+im[0]+'.jpg" style="object-position:center '+im[1]+'" alt=""><span class="ov"><b>'+o.n+'</b><i>'+sub+'</i></span></button>';
else h+='<button class="tile sunt2'+c+'" onclick="window.__sunBack=this.dataset.b;sunRd('+n+')" data-b="sunSpecial('+cy+')"><b>'+o.n+'</b><span>'+sub+'</span></button>'});
el(h,"suns");
setTimeout(function(){try{var c=document.querySelector(".suntcur");if(c)c.scrollIntoView({block:"center"})}catch(e){}},50)};
try{var st=document.createElement("style");st.textContent=".suntcur{outline:2.5px solid #c9a227;outline-offset:-2px}";document.head.appendChild(st)}catch(e){}
var _kmg=window.kmGrid;
if(typeof _kmg==="function")window.kmGrid=function(){_kmg();
try{var g=document.querySelector("#body .kmg");
if(g&&!g.querySelector(".sunt")){
var d=document.createElement("button");d.className="tile sunt";d.style.gridColumn="1/3";
d.setAttribute("onclick","sunList()");
d.innerHTML="<b>قراءات الآحاد</b><span>قراءات القداس لكل آحاد السنة القبطية</span>";
g.insertBefore(d,g.firstChild)}}catch(e){}};

})();

;
/* live: Catholic daily Kiahk lectionary (30 days) - refs from coptcatholic.net day-post images, text from BJS. Applies to non-Sunday Kiahk days only; 29 Kiahk (Nativity feast) and Sundays keep the app readings. */
(function(){
if(window.__kkReady)return;window.__kkReady=1;
var KIAHK={"1":{"e":[[[18,132,9,132,9,131],[18,132,17,132,18,131]],[[39,4,23,5,16,0]]],"m":[[[18,110,4,110,5,109],[18,110,7,110,7,109]],[[41,6,17,6,23,0]]],"l":{"2":[[57,13,7,13,21,0]],"3":[[59,5,1,5,14,0]],"4":[[43,20,17,20,38,0]],"0":[[18,107,32,107,32,106],[18,107,41,107,42,106]],"1":[[42,10,1,10,16,0]]}},"2":{"e":[[[18,112,6,112,7,111],[-1,0,0,0,0,0]],[[39,24,42,24,47,0]]],"m":[[[18,92,10,92,10,91],[18,92,14,92,15,91]],[[41,19,11,19,19,0]]],"l":{"2":[[57,11,32,12,2,0]],"3":[[58,5,9,5,20,0]],"4":[[43,18,24,19,6,0]],"0":[[18,34,19,34,19,33],[18,68,3,68,3,67]],"1":[[41,12,32,12,44,0]]}},"3":{"e":[[[18,87,3,87,3,86],[18,87,5,87,5,86],[18,87,7,87,7,86]],[[41,10,38,10,42,0]]],"m":[[[18,48,1,48,1,47],[18,48,8,48,8,47]],[[39,12,35,12,50,0]]],"l":{"2":[[57,9,1,9,10,0]],"3":[[62,1,1,1,13,0]],"4":[[43,1,1,1,14,0]],"0":[[18,45,12,45,13,44]],"1":"PH"}},"4":{"e":[[[18,68,11,68,11,67],[18,68,35,68,35,67]],[[40,3,7,3,21,0]]],"m":[[[18,145,10,145,12,144]],[[41,6,12,6,23,0]]],"l":{"2":[[44,10,4,10,18,0]],"3":[[53,1,12,1,21,0]],"4":[[43,3,1,3,16,0]],"0":[[18,19,1,19,1,18],[18,19,4,19,4,18]],"1":[[39,10,1,10,15,0]]}},"5":{"e":[[[18,105,14,105,15,104]],[[41,11,37,11,51,0]]],"m":[[[18,105,26,105,27,104],[18,105,45,105,45,104]],[[39,17,1,17,9,0]]],"l":{"2":[[57,11,17,11,27,0]],"3":"PH","4":[[43,15,21,15,29,0]],"0":[[18,107,32,107,32,106],[18,107,41,107,42,106]],"1":[[42,10,1,10,16,0]]}},"6":{"e":[[[18,110,4,110,4,109],[18,110,7,110,7,109]],[[39,16,13,16,19,0]]],"m":[[[18,73,23,73,24,72],[18,73,28,73,28,72]],[[42,15,17,15,25,0]]],"l":{"2":[[46,4,5,4,15,0]],"3":[[59,2,18,3,7,0]],"4":[[43,20,17,20,38,0]],"0":[[18,19,4,19,4,18],[18,132,9,132,10,131]],"1":[[39,16,13,16,19,0]]}},"7":{"e":[[[18,32,6,32,6,31],[18,32,11,32,11,31]],[[41,22,24,22,30,0]]],"m":[[[18,33,1,33,1,32],[18,33,12,33,12,32]],[[39,25,14,25,23,0]]],"l":{"2":[[57,13,7,13,21,0]],"3":[[59,5,1,5,14,0]],"4":[[43,15,12,15,21,0]],"0":[[18,132,9,132,10,131],[18,132,1,132,2,131]],"1":[[40,9,33,9,41,0]]}},"8":{"e":[[[18,34,19,34,20,33]],[[39,16,24,16,28,0]]],"m":[[[18,37,39,37,40,36]],[[40,13,9,13,13,0]]],"l":{"2":"PH","3":[[59,4,1,4,11,0]],"4":[[43,12,25,13,12,0]],"0":[[18,34,19,34,20,33]],"1":[[41,11,53,12,12,0]]}},"9":{"e":[[[18,32,11,32,11,31],[18,33,1,33,1,32]],[[39,25,14,25,23,0]]],"m":[[[18,33,1,33,1,32],[18,33,12,33,12,32]],[[41,19,11,19,19,0]]],"l":{"2":[[49,3,20,4,7,0]],"3":[[58,5,9,5,20,0]],"4":[[43,11,19,11,26,0]],"0":[[18,34,19,34,19,33],[18,68,3,68,3,67]],"1":[[41,12,32,12,44,0]]}},"10":{"e":[[[18,89,19,89,21,88]],[[39,10,34,10,42,0]]],"m":[[[18,132,9,132,10,131],[18,132,17,132,17,131]],[[41,6,17,6,23,0]]],"l":{"2":[[57,7,18,8,2,0]],"3":[[63,1,1,1,15,0]],"4":[[43,15,36,16,5,0]],"0":[[18,107,32,107,32,106],[18,107,41,107,42,106]],"1":[[42,10,1,10,16,0]]}},"11":{"e":[[[18,112,6,112,7,111],[-1,0,0,0,0,0]],[[39,24,42,24,47,0]]],"m":[[[18,92,10,92,10,91],[18,92,14,92,15,91]],[[41,19,11,19,19,0]]],"l":{"2":[[57,11,32,12,2,0]],"3":[[58,5,9,5,20,0]],"4":[[43,18,24,19,6,0]],"0":[[18,34,19,34,19,33],[18,68,3,68,3,67]],"1":[[41,12,32,12,44,0]]}},"12":{"e":[[[18,65,4,65,5,64]],[[39,24,42,24,47,0]]],"m":[[[18,37,17,37,18,36],[18,37,29,37,29,36]],[[40,13,33,13,37,0]]],"l":{"2":[[44,1,1,1,12,0]],"3":[[58,1,1,1,11,0]],"4":[[43,7,2,7,8,0]],"0":[[18,45,12,45,13,44]],"1":"PH"}},"13":{"e":[[[18,9,11,9,11,9],[18,9,14,9,14,9]],[[40,14,3,14,9,0]]],"m":[[[18,102,19,102,21,101]],[[40,12,41,12,44,0]]],"l":{"2":[[45,3,9,3,15,0]],"3":[[58,1,1,1,18,0]],"4":[[43,7,2,7,8,0]],"0":[[18,9,11,9,11,9],[18,9,14,9,14,9]],"1":[[40,14,3,14,9,0]]}},"14":{"e":[[[18,4,6,4,8,4]],[[39,16,24,16,28,0]]],"m":[[[18,5,11,5,12,5]],[[39,10,34,10,42,0]]],"l":{"2":[[44,8,28,8,36,0]],"3":[[59,3,8,3,15,0]],"4":[[43,19,23,19,40,0]],"0":[[18,68,35,68,35,67],[18,68,4,68,4,67]],"1":[[41,12,4,12,12,0]]}},"15":{"e":[[[18,132,9,132,9,131],[18,132,17,132,18,131]],[[39,4,23,5,16,0]]],"m":[[[18,110,4,110,5,109],[18,110,7,110,7,109]],[[41,6,17,6,23,0]]],"l":{"2":[[54,3,10,4,5,0]],"3":[[59,5,1,5,14,0]],"4":[[43,20,17,20,38,0]],"0":[[18,107,32,107,32,106],[18,107,41,107,42,106]],"1":[[42,10,1,10,16,0]]}},"16":{"e":[[[18,46,1,46,1,45],[18,46,7,46,7,45]],[[40,1,16,1,22,0]]],"m":[[[18,146,1,146,2,145],[18,146,5,146,5,145]],[[39,4,18,4,22,0]]],"l":{"2":[[47,1,1,1,10,0]],"3":[[58,1,1,1,12,0]],"4":[[43,15,13,15,21,0]],"0":[[18,21,3,21,3,20],[18,21,5,21,5,20]],"1":[[41,10,1,10,20,0]]}},"17":{"e":[[[18,40,2,40,3,39]],[[39,7,22,7,25,0]]],"m":[[[18,89,24,89,24,88],[18,89,19,89,19,88]],[[41,13,23,13,30,0]]],"l":{"2":[[45,3,1,3,8,0]],"3":[[60,1,1,1,11,0]],"4":[[43,15,13,15,29,0]],"0":[[18,61,1,61,3,60]],"1":[[41,14,25,14,35,0]]}},"18":{"e":[[[18,105,1,105,3,104]],[[42,9,1,9,6,0]]],"m":[[[18,68,24,68,24,67],[18,68,26,68,26,67]],[[42,17,5,17,10,0]]],"l":{"2":[[46,10,1,10,17,0]],"3":[[59,3,15,3,22,0]],"4":[[43,1,1,1,14,0]],"0":[[18,21,3,21,3,20],[18,21,5,21,5,20]],"1":[[41,10,1,10,20,0]]}},"19":{"e":[[[18,89,19,89,21,88]],[[39,10,34,10,42,0]]],"m":[[[18,132,9,132,10,131],[18,132,17,132,17,131]],[[41,6,17,6,23,0]]],"l":{"2":[[57,7,18,8,2,0]],"3":[[63,1,1,1,15,0]],"4":[[43,15,36,16,5,0]],"0":[[18,99,6,99,7,98]],"1":[[42,16,20,16,33,0]]}},"20":{"e":[[[18,105,14,105,15,104]],[[41,11,37,11,51,0]]],"m":[[[18,105,26,105,27,104],[18,105,45,105,45,104]],[[39,17,1,17,9,0]]],"l":{"2":[[57,11,17,11,27,0]],"3":"PH","4":[[43,15,21,15,29,0]],"0":[[18,99,6,99,7,98]],"1":[[39,23,13,23,36,0]]}},"21":{"e":[[[18,68,11,68,11,67],[18,68,35,68,35,67]],[[40,3,7,3,21,0]]],"m":[[[18,145,10,145,12,144]],[[41,6,12,6,23,0]]],"l":{"2":[[44,10,4,10,18,0]],"3":[[60,1,12,1,21,0]],"4":[[43,3,1,3,16,0]],"0":[[18,103,20,103,21,102]],"1":[[39,13,24,13,43,0]]}},"22":{"e":[[[18,34,7,34,8,33]],[[39,16,24,16,28,0]]],"m":[[[18,97,7,97,8,96]],[[39,18,10,18,20,0]]],"l":{"2":[[57,2,5,2,16,0]],"3":[[59,1,3,1,12,0]],"4":[[43,10,21,10,33,0]],"0":[[18,138,1,138,2,137]],"1":[[41,1,26,1,38,0]]}},"23":{"e":[[[18,105,14,105,15,104]],[[41,11,37,11,51,0]]],"m":[[[18,105,26,105,27,104],[18,105,45,105,45,104]],[[39,17,1,17,9,0]]],"l":{"2":[[57,11,17,11,27,0]],"3":"PH","4":[[43,15,21,15,29,0]],"0":[[18,99,6,99,7,98]],"1":[[39,23,13,23,36,0]]}},"24":{"e":[[[18,19,1,19,1,18],[18,19,4,19,4,18]],[[42,15,7,15,16,0]]],"m":[[[18,45,1,45,2,44]],[[42,1,1,1,17,0]]],"l":{"2":[[44,10,4,10,18,0]],"3":[[61,1,1,2,6,0]],"4":[[43,3,1,3,16,0]],"0":[[18,139,17,139,18,138]],"1":[[42,21,15,21,25,0]]}},"25":{"e":[[[18,32,6,32,6,31],[18,32,11,32,11,31]],[[41,22,24,22,30,0]]],"m":[[[18,23,1,23,1,22],[-1,0,0,0,0,0]],[[39,25,14,25,23,0]]],"l":{"2":[[57,11,32,12,2,0]],"3":[[59,5,1,5,14,0]],"4":[[43,15,12,15,21,0]],"0":[[18,132,9,132,10,131],[18,132,1,132,2,131]],"1":[[40,9,33,9,41,0]]}},"26":{"e":[[[18,68,25,68,26,67]],[[39,26,6,26,13,0]]],"m":[[[18,8,2,8,3,8]],[[42,4,15,4,24,0]]],"l":{"2":[[44,15,30,16,6,0]],"3":[[59,3,5,3,14,0]],"4":[[43,21,5,21,14,0]],"0":[[18,45,14,45,15,44]],"1":[[39,25,1,25,13,0]]}},"27":{"e":[[[18,89,19,89,21,88]],[[39,10,34,10,42,0]]],"m":[[[18,132,9,132,10,131],[18,132,18,132,18,131]],[[41,6,17,6,23,0]]],"l":{"2":[[57,4,14,5,5,0]],"3":[[63,1,1,1,15,0]],"4":[[43,15,36,16,5,0]],"0":[[18,99,6,99,7,98]],"1":[[42,16,20,16,33,0]]}},"28":{"e":[[[18,50,2,50,2,49],[18,50,23,50,23,49]],[[39,1,1,1,17,0]]],"m":[[[18,76,1,76,2,75]],[[39,1,18,1,25,0]]],"l":{"2":[[47,3,15,4,7,0]],"3":[[61,4,1,4,14,0]],"4":[[43,13,13,13,23,0]],"0":[[18,2,7,2,8,2]],"1":[[39,1,1,1,25,0]]}},"29":{"e":[[[18,72,10,72,10,71]],[[41,3,23,3,38,0]]],"m":[[[18,72,15,72,15,71]],[[42,1,1,1,17,0]]],"l":{"2":[[57,1,1,2,4,0]],"3":[[60,1,12,1,19,0]],"4":[[43,13,25,13,33,0]],"0":[[18,110,3,110,3,109]],"1":[[41,2,1,2,20,0]]}},"30":{"e":[[[18,72,11,72,13,71]],[[41,1,46,1,55,0]]],"m":[[[18,72,17,72,17,71]],[[42,1,1,1,17,0]]],"l":{"2":"PH","3":[[61,4,15,4,19,0]],"4":[[43,13,36,13,43,0]],"0":[[18,2,7,2,8,2]],"1":[[39,2,1,2,12,0]]}}};
var PH=[[-1,0,0,0,0,0]];
function isKk(n){try{var cp=copDate(n);return cp&&cp.m===3&&cp.d!==29&&dowOf(n)!==0&&KIAHK[String(cp.d)]}catch(e){return null}}
try{
Object.keys(KAT).forEach(function(key){
var n=Math.round(Date.parse(key+"T00:00:00Z")/864e5);
if(!isKk(n))return;
var d=KIAHK[String(copDate(n).d)];
var day=[];
var CL=function(a){return Array.isArray(a)?a.filter(function(x){return x&&x[0]!==-1}):a};
[[0,0,d.e[0]],[0,1,d.e[1]],[1,0,d.m[0]],[1,1,d.m[1]]].forEach(function(z){var c=CL(z[2]);if(c&&c.length)day.push([z[0],z[1],c])});
["2","3","4","0","1"].forEach(function(sl){var v=d.l[sl];if(!v)return;var cv=v==="PH"?null:CL(v);if(cv&&cv.length)day.push([2,parseInt(sl),cv])});
KAT[key]=day});
}catch(e){}
var _r3=window.readings;
if(typeof _r3==="function")window.readings=function(n){_r3(n);try{
if(!isKk(n))return;
setTimeout(function(){try{var h=document.querySelector("#body h2");
if(h&&!document.querySelector("#body .kiahknote"))h.insertAdjacentHTML("afterend",'<div class="note kiahknote">'+AR(copDate(n).d)+' كيهك — قراءات اليوم كلها (عشية وباكر والقداس) على الدلال الكاثوليكي المنشور، بالنص اليسوعي.</div>')}catch(e){}},0)}catch(e){}};
var _kO3=window.kOpen;
if(typeof _kO3==="function")window.kOpen=function(n,si,li,gi){
var r=_kO3(n,si,li,gi);
try{if(isKk(n)){
setTimeout(function(){try{document.querySelectorAll("#body .note").forEach(function(t){if(t.textContent.indexOf("فان دايك")>=0)t.textContent="الجدول من دلال القطمارس الكاثوليكي المنشور لشهر كيهك، والنص اليسوعي."})}catch(e){}},0);var _kt=0,_kiv=setInterval(function(){_kt++;try{document.querySelectorAll("#body [id^='kr']").forEach(function(dv){var hd=dv.querySelector("h2");if(hd&&hd.textContent.indexOf("يراجع")>=0)dv.querySelectorAll(".cend,.note.cend").forEach(function(x){x.remove()})})}catch(e){}if(_kt>20)clearInterval(_kiv)},250)}}catch(e){}
return r};
var _r4=window.readings;
if(typeof _r4==="function")window.readings=function(n){var r=_r4(n);try{if(isKk(n))setTimeout(function(){try{document.querySelectorAll("#body .note").forEach(function(t){if(t.classList&&t.classList.contains("kiahknote"))return;if(t.textContent.indexOf("القطمارس")>=0||t.textContent.indexOf("فان دايك")>=0)t.remove()})}catch(e){}},30)}catch(e){}return r};
var _kRef=window.kRef;
if(typeof _kRef==="function")window.kRef=function(x){try{if(x&&x[0]===-1)return "«يراجع»"}catch(e){}return _kRef(x)};
var _kTxt=window.kTxt;
if(typeof _kTxt==="function")window.kTxt=function(x){try{if(x&&x[0]===-1)return ""}catch(e){}return _kTxt(x)};
})();
;
/* kat_cards.js - card shape for the Katameros screens (Peter's design, 6 Dec 2026) */
(function(){
if(window.__katc)return;window.__katc=1;
var CSS=".katc,.katc *{box-sizing:border-box}.katc{display:flex;align-items:center;gap:12px;width:100%;text-align:right;padding:14px 16px;margin:0 0 14px;border:0;border-radius:20px;background:#fff;box-shadow:0 6px 18px rgba(90,40,40,.10);min-height:86px;font-family:inherit;cursor:pointer}"
+".katc .ki{flex:0 0 54px;height:54px;border-radius:16px;background:#fdf1ef;display:flex;align-items:center;justify-content:center}"
+".katc .ki svg{width:27px;height:27px;stroke:#c9a227;fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}"
+".katc .ktx{flex:1;display:flex;flex-direction:column;gap:3px;min-width:0}"
+".katc .ktx b{font-size:19px;color:#7a1f2b;font-weight:700;line-height:1.35}"
+".katc .ktx span{font-size:14px;color:#6f6a68;line-height:1.6}"
+".katc .kch{flex:0 0 32px;height:32px;border-radius:50%;background:#fdecea;display:flex;align-items:center;justify-content:center}"
+".katc .kch svg{width:15px;height:15px;stroke:#b3272d;fill:none;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}"
+".kattop{padding:2px 0 10px}";
var st=document.createElement("style");st.id="katccss";st.textContent=CSS;document.head.appendChild(st);
var P={cal:'<rect x="3.5" y="5.5" width="17" height="15" rx="3"/><path d="M8 3.5v4M16 3.5v4M3.5 10.5h17"/><path d="M12 13.5v4M10 15.5h4"/>',cup:'<path d="M8 3.5h8l-1 8.2a3.1 3.1 0 0 1-6 0z"/><path d="M12 14.8v5.7M8.5 20.5h7"/>',mail:'<rect x="3" y="6" width="18" height="12" rx="2.5"/><path d="M3.8 7.4 12 13l8.2-5.6"/>',book:'<path d="M12 6.5C10.5 5 8.6 4.6 6 4.6H3.5v13.2H6c2.6 0 4.5.6 6 1.9 1.5-1.3 3.4-1.9 6-1.9h2.5V4.6H18c-2.6 0-4.5.4-6 1.9z"/><path d="M12 6.5v13.2"/>',cross:'<path d="M12 3.5v17M6.5 9h11"/>'};
function svg(k){return '<svg viewBox="0 0 24 24">'+P[k]+'</svg>'}
var CHEV='<svg viewBox="0 0 24 24"><path d="M15 5 8 12l7 7"/></svg>';
function card(t,s,k,fn){
var b=document.createElement("button");b.className="katc";b.type="button";
b.innerHTML='<span class="ki">'+svg(k)+'</span><span class="ktx"><b></b><span></span></span><span class="kch">'+CHEV+'</span>';
b.querySelector(".ktx b").textContent=t;b.querySelector(".ktx span").textContent=s||"";
if(fn)b.addEventListener("click",fn);
return b;
}
function icon(t){if(/الأحاد|أحد/.test(t))return"cal";if(/الرسائل|رسائل/.test(t))return"mail";if(/الإنجيل|إنجيل/.test(t))return"book";if(/السنة|شهر/.test(t))return"cal";return"cross"}
function convList(box,ico,oneCol){
if(!box||box.dataset.katc)return;
box.dataset.katc="1";
var out=document.createElement("div");out.className="katl";
box.parentNode.insertBefore(out,box);
var bs=[].slice.call(box.querySelectorAll("button"));
bs.forEach(function(el){
var b=el.querySelector("b"),sp=el.querySelector("span");
if(!b)return;
var t=(b.textContent||"").trim(),s0=sp?(sp.textContent||"").trim():"";
out.appendChild(card(t,s0,ico,function(){el.click()}));
});
box.style.display="none";
}
function narrowGrid(el){
try{var p=el.parentElement;if(!p)return false;var cs=getComputedStyle(p);if(cs.display!=="grid")return false;
var t=(cs.gridTemplateColumns||"").trim();if(!t)return false;return t.split(/\s+/).length>1}catch(e){return false}
}
function convTile(el){
if(!el||el.dataset.katc)return;
if((el.className||"").indexOf("kmt")>=0)return;
if(narrowGrid(el)){
var t1=(el.querySelector("b")||{}).textContent||"";
if(/^قراءات السنة القبطية|قراءات ال[أآ]حاد|قطمارس الرسائل|قطمارس الإنجيل/.test(t1.trim())){el.dataset.katc="1";el.style.display="none";return}
var t0=(el.querySelector("b")||{}).textContent||"",s0=(el.querySelector("span")||{}).textContent||"";
if(!t0)return;
var c0=card(t0.trim(),(s0||"").trim(),icon(t0),function(){el.click()});
var bx=document.getElementById("katx");
if(!bx){bx=document.createElement("div");bx.id="katx";bx.style.cssText="margin:0 0 4px";
var g0=document.querySelector("#body .kmg");
if(g0&&g0.parentNode)g0.parentNode.insertBefore(bx,g0);else el.parentNode.insertBefore(bx,el)}
bx.appendChild(c0);el.dataset.katc="1";el.style.display="none";return}
var b=el.querySelector("b"),sp=el.querySelector("span");
if(!b)return;
var t=(b.textContent||"").trim(),s=sp?(sp.textContent||"").trim():"";
var c=card(t,s,icon(t),function(){el.click()});
el.dataset.katc="1";el.style.display="none";
el.parentNode.insertBefore(c,el);
}
function hideOld(host){try{host.querySelectorAll(".kmg button").forEach(function(b){var x=b.textContent||"";if(/قراءات ال[أآ]حاد|قطمارس الرسائل|قطمارس الإنجيل/.test(x))b.style.display="none"})}catch(e){}}
var KATH_CSS='.kath{text-align:center;padding:6px 0 2px}'
+'.kath-top{display:flex;direction:rtl;align-items:center;justify-content:center;gap:10px}'
+'.kath-t{font-size:30px;font-weight:800;color:#7a1f2b;margin:0;letter-spacing:0}'
+'html[data-th=dark] .kath-t{color:#e9b9b9}'
+'.kath-sub{color:var(--ink2);font-size:15px;margin-top:8px}'
+'.kath-rule{display:flex;direction:rtl;align-items:center;gap:7px;margin:12px 2px 0}'
+'.kath-rule i{flex:1;height:2px;border-radius:2px;background:linear-gradient(90deg,#e7d3a3,#c9a227)}'+'.kath-rule u{flex:0 0 6px;height:6px;border-radius:50%;background:#c9a227;text-decoration:none}'
+'.kath-hint{color:var(--ink2);font-size:13px;opacity:.85;margin-top:8px}';
var BOOKSVG='<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#c9a227" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M12 6.6C10.4 5.2 8.3 4.6 5.4 4.6v12.7c2.9 0 5 .6 6.6 2 1.6-1.4 3.7-2 6.6-2V4.6c-2.9 0-5 .6-6.6 2z"/><path d="M12 6.6v12.7"/></svg>';
var CROSSSVG='<svg width="20" height="25" viewBox="0 0 17 21" fill="#c9a227"><path d="M7.4 0h2.2v3.1h3.3v2.1H9.6v5.4h3.5l-1 2.2H9.6V21H7.4v-8.2H4.3l-1-2.2h4.1V5.2H4.1V3.1h3.3z"/></svg>';
function buildHeader(host){
if(host.querySelector('.kath'))return;
var RULES=[
[/^القطمارس$/,'القطمارس','قراءات السنة القبطية وترتيبها اليومي','دوس على الشهر تشوف أيامه وقراءاته'],
[/^قراءات ال[أآ]حاد$/,'قراءات الآحاد','قراءات القداس لكل أحد من السنة القبطية','دوس على الأحد تشوف قراءاته'],
[/^قطمارس الرسائل$/,'قطمارس الرسائل','البولس والكاثوليكون والإبركسيس لكل يوم','الشهر أو اليوم اللي لسه مجاش مكتوب عليه «غير متاح بعد»'],
[/^قطمارس الإنجيل$/,'قطمارس الإنجيل','المزامير والإنجيل لكل يوم','الشهر أو اليوم اللي لسه مجاش مكتوب عليه «غير متاح بعد»'],
[/^(القطمارس: )?قراءات اليوم$/,'قراءة اليوم','قراءات القداس واليوم بنص فان دايك','الجدول بيعرض إشارات القراءات، والنص من فان دايك']];
var h2=null,r=null,kids=host.children,i,k;
for(i=0;i<kids.length;i++){
if(kids[i].tagName!=='H2')continue;
var tx=(kids[i].textContent||'').replace(/[\u064B-\u0652\u0670\u0640]/g,'').replace(/\s+/g,' ').trim();
for(k=0;k<RULES.length;k++){if(RULES[k][0].test(tx)){h2=kids[i];r=RULES[k];break}}
if(h2)break;
}
if(!h2)return;
var st=document.getElementById('kath-css');
if(!st){st=document.createElement('style');st.id='kath-css';st.textContent=KATH_CSS;document.head.appendChild(st)}
var d=document.createElement('div');d.className='kath';
d.innerHTML='<div class="kath-top">'+BOOKSVG+'<h2 class="kath-t">'+r[1]+'</h2></div>'
+'<div class="kath-sub">'+r[2]+'</div>'
+'<div class="kath-rule"><i></i><u></u>'+CROSSSVG+'<u></u><i></i></div>'
+'<div class="kath-hint">'+r[3]+'</div>';
host.insertBefore(d,h2);
h2.style.display='none';
var nx=h2.nextElementSibling;
if(nx&&(nx.className||'').indexOf('note')>=0)nx.style.display='none';
}
function buildTop(host){hideOld(host);
if(host.querySelector("#kattop"))return;
var g=host.querySelector(".kmg");if(!g)return;
var box=document.createElement("div");box.id="kattop";box.className="kattop";
box.appendChild(card("قراءات السنة القبطية","دروس على الشهر وتشوف أيامه وقراءاته","cal",function(){g.scrollIntoView({behavior:"smooth",block:"start"})}));
box.appendChild(card("قراءات الآحاد","قراءات القداس لكل أحد من السنة القبطية","cup",function(){if(window.sunList)window.sunList()}));
box.appendChild(card("قطمارس الرسائل","الرسل، الكاثوليكون، والأبركسيس لكل يوم","mail",function(){if(window.k66l)window.k66l("r")}));
box.appendChild(card("قطمارس الإنجيل","المزامير والإنجيل لكل يوم","book",function(){if(window.k66l)window.k66l("g")}));
host.insertBefore(box,g);
hideOld(host);
}
function sectCards(host){
var kids=host.children,i,e,nx;
for(i=0;i<kids.length;i++){e=kids[i];
if(e.tagName!=="H2"||e.dataset.katc)continue;
nx=kids[i+1];
if(!nx||(nx.className||"").indexOf("txt")<0)continue;
var raw=(e.textContent||"").trim();
if(!raw||raw.length>90)continue;
var p=raw.indexOf(":"),t=raw,s="";
if(p>0){t=raw.slice(0,p).trim();s=raw.slice(p+1).trim()}
var body=nx;
var c=card(t,s,icon(t),function(){body.style.display=(body.style.display==="none")?"":"none"});
e.dataset.katc="1";e.style.display="none";
host.insertBefore(c,e);
}
}
function run(){
var host=document.getElementById("body");if(!host)return;
var h=host.querySelector("h2"),nm=h?(h.textContent||""):"";
host.querySelectorAll("button.tile").forEach(convTile);
buildHeader(host);
if(/^القطمارس$/.test(nm.trim()))buildTop(host);
var isRd=/^(القطمارس|قراءات|توت|بابة|هاتور|كيهك|طوبة|أمشير|برمهات|برمودة|بشنس|بؤونة|أبيب|مسرى|النسيء)/.test(nm.trim());if(isRd)sectCards(host);
convList(host.querySelector(".k66m"),"cal",true);
convList(host.querySelector(".k66d"),"book",false);
}
try{new MutationObserver(function(){clearTimeout(window.__kt);window.__kt=setTimeout(run,150)}).observe(document.body,{childList:true,subtree:true})}catch(e){}
setTimeout(run,700);
})();

;
/* extras66: قطمارس الرسائل وقطمارس الإنجيل من جداول قطمارس الرعية (window.RD). الأشهر والأيام غير الموجودة تقول "غير متاح بعد" ولا تُملأ من مصدر آخر. */
(function(){
if(window.__k66)return;window.__k66=1;
var MN=["توت","بابه","هاتور","كيهك","طوبه","أمشير","برمهات","برموده","بشنس","بؤونه","أبيب","مسرى","نسيء"];
function A(n){return String(n).replace(/\d/g,function(c){return"٠١٢٣٤٥٦٧٨٩"[c]})}
function R(mo,d){try{return window.RD&&window.RD[String(mo)]?window.RD[String(mo)][String(d)]||null:null}catch(e){return null}}
function RF(x){var t=x&&x[0]?String(x[0]).trim():"";return(t==="البولس"||t==="الكاثوليكون"||t==="الإبركسيس"||t==="الابركسيس")?"":t}
function nDays(mo){return mo===13?6:30}
function has(kind,rec){if(!rec)return false;if(kind==="r")return !!(rec.b||rec.k||rec.a);return !!(rec.z||rec.g)}
function cnt(kind,mo){var c=0;for(var d=1;d<=nDays(mo);d++)if(has(kind,R(mo,d)))c++;return c}
var T={r:"قطمارس الرسائل",g:"قطمارس الإنجيل"};
var S={r:"البولس والكاثوليكون والإبركسيس لكل يوم",g:"المزمور والإنجيل لكل يوم"};
function style(){if(document.getElementById("k66css"))return;var s=document.createElement("style");s.id="k66css";s.textContent=".k66m{display:grid;grid-template-columns:1fr 1fr;gap:10px}.k66m button,.k66d button{font:inherit;text-align:right;background:#fff;border:1px solid #e8dfd6;border-radius:14px;padding:12px;color:#2f2a28}.k66m b{display:block;color:#6b1f2a;font-size:17px}.k66m span{display:block;font-size:12.5px;color:#8a7a72;margin-top:3px}.k66na{opacity:.55}.k66d button{display:block;width:100%;margin:8px 0}.k66d b{color:#6b1f2a}.k66d span{display:block;font-size:12.5px;color:#8a7a72;margin-top:3px}";document.head.appendChild(s)}
function list(kind){style();
var h=back("kmGrid()","القطمارس")+"<h2>"+T[kind]+"</h2><div class=\"note\">"+S[kind]+". الشهر أو اليوم الذي لم يصل بعد يظهر بعبارة غير متاح بعد.</div><div class=\"k66m\">";
for(var mo=1;mo<=13;mo++){var c=cnt(kind,mo),n=nDays(mo);
h+="<button"+(c?"":" class=\"k66na\"")+" onclick=\"k66m('"+kind+"',"+mo+")\"><b>"+MN[mo-1]+"</b><span>"+(c?(c===n?"كل الأيام":A(c)+" من "+A(n)+" يومًا"):"غير متاح بعد")+"</span></button>"}
h+="</div>";el(h,"k66")}
function month(kind,mo){style();
var h=back("k66l('"+kind+"')",T[kind])+"<h2>"+MN[mo-1]+"</h2>";
if(!cnt(kind,mo)){h+="<div class=\"note\">قراءات هذا الشهر غير متاحة بعد.</div>";el(h,"k66");return}
h+="<div class=\"k66d\">";
for(var d=1;d<=nDays(mo);d++){var r=R(mo,d),ok=has(kind,r);
var ref="";if(ok){var f=kind==="r"?(r.b||r.k||r.a):(r.g||r.z);ref=RF(f)}
h+="<button"+(ok?"":" class=\"k66na\"")+" onclick=\"k66y('"+kind+"',"+mo+","+d+")\"><b>"+A(d)+" "+MN[mo-1]+"</b><span>"+(ok?ref:"غير متاح بعد")+"</span></button>"}
h+="</div>";el(h,"k66")}
function day(kind,mo,d){
var r=R(mo,d),h=back("k66m('"+kind+"',"+mo+")",MN[mo-1])+"<h2>"+A(d)+" "+MN[mo-1]+"</h2><div style=\"font-size:13px;color:#7a6a64;margin-bottom:6px\">"+T[kind]+"</div>";
if(!has(kind,r)){h+="<div class=\"note\">قراءة هذا اليوم غير متاحة بعد.</div>";el(h,"k66");return}
if(kind==="r"){
 if(r.b)h+=rdCard("البولس",RF(r.b),r.b[1]);
 if(r.k)h+=rdCard("الكاثوليكون",RF(r.k),r.k[1]);
 if(r.a)h+=rdCard("الإبركسيس",RF(r.a),r.a[1]);
}else{
 if(r.z){var m=String(r.z).match(/^مزمور\s*([^"]*)"(.*)"[.\s]*$/);h+=rdCard("المزمور",m?m[1].trim():"",m?m[2].trim():r.z)}
 if(r.g)h+=rdCard("الإنجيل",r.g[0],r.g[1]);
}
el(h,"k66")}
window.k66l=list;window.k66m=month;window.k66y=day;
function addTiles(g){
if(g.querySelector(".k66t"))return;
var ref=g.querySelector(".sunt"),prev=ref;
["r","g"].forEach(function(k){var b=document.createElement("button");b.className="tile k66t";b.style.gridColumn="1/3";b.setAttribute("onclick","k66l('"+k+"')");b.innerHTML="<b>"+T[k]+"</b><span>"+S[k]+"</span>";
if(prev&&prev.parentNode===g)g.insertBefore(b,prev.nextSibling);else g.insertBefore(b,g.firstChild);prev=b})}
var _g=window.kmGrid;
if(typeof _g==="function")window.kmGrid=function(){_g();try{var g=document.querySelector("#body .kmg");if(g)addTiles(g)}catch(e){}};
})();

;
(function(){
if(window.__hdr73)return;window.__hdr73=1;
var st=document.createElement("style");st.id="hdr73css";
st.textContent="header.h73{display:block!important;position:relative;padding:14px 14px 8px!important;border-bottom:0!important;min-height:0}"
+"header.h73 .nt-bell{top:14px;left:14px;width:54px;height:54px;border-radius:16px;border:1px solid #e9dfd3;box-shadow:0 1px 4px rgba(0,0,0,.06)}"
+"header.h73 .nt-bell{font-size:0!important;background:#fff url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23b3192b' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'><path d='M6 17V11a6 6 0 0 1 12 0v6l1.6 2H4.4z'/><path d='M10 21a2 2 0 0 0 4 0'/></svg>\") center/30px 30px no-repeat!important;overflow:visible}"
+"header.h73 .nt-badge{left:auto!important;right:-8px!important;top:-8px!important;font-size:12px!important}"
+"header.h73 #hm61{right:14px;top:14px;width:54px;height:54px;color:#8b1a2b}"
+"header.h73 #hm61 svg{width:34px;height:34px;stroke-width:2.6}"
+"body.h61on #chip,.v71g,#c61,body.h61on #dt61,body.h61on #rel61,#hl73{display:none!important}"
+"#hg73{margin:0 66px;height:54px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}"
+"body.h61on #hg73 #hnm10{display:block!important}"
+"#hg73 #hnm10w{max-width:none!important;align-self:auto!important}"
+"#hg73 #hnm10{background:none!important;border:0!important;padding:0!important;max-width:none!important;font-size:22px!important;font-weight:800!important;color:#2a1410!important;white-space:nowrap!important;line-height:1.3!important}"
+"#hg73 #hnm10:after{content:' \\1F44B'}"
+"#hg73:after{content:'';display:block;width:150px;height:19px;margin-top:0;background:url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 20'><defs><linearGradient id='g' x1='0' x2='1'><stop offset='0' stop-color='%23d9b45a'/><stop offset='.5' stop-color='%23b8892a'/><stop offset='1' stop-color='%23d9b45a'/></linearGradient></defs><path d='M1 11 C40 4 100 15 159 5 C100 21 40 10 1 11 Z' fill='url(%23g)'/></svg>\") center/100% 100% no-repeat}"
+"#hc73{margin:10px 0 0;padding:10px 10px;background:#fff;border-radius:22px;box-shadow:0 4px 18px rgba(80,40,20,.10);display:flex;align-items:center;gap:8px;direction:rtl}"
+"#hc73 .ic{flex:none;width:38px;height:38px;border-radius:13px;border:1.5px solid #8b1a2b;color:#8b1a2b;display:flex;align-items:center;justify-content:center}"
+"#hc73 .dt{flex:1;min-width:0;text-align:right}#hc73 .d1{white-space:nowrap;font-size:13px;font-weight:800;color:#2a1410;line-height:1.4}#hc73 .d2{white-space:nowrap;font-size:12px;color:#7a6a64;line-height:1.4}"
+"#hc73 .sp{flex:none;width:1px;align-self:stretch;background:#e6dccf}"
+"#hc73 #hnm10p{position:static!important;width:auto!important;flex:none;flex-direction:row-reverse!important;align-items:center!important;gap:6px;background:#fbefc9!important;border:0!important;border-radius:18px!important;padding:6px 8px!important;color:#8b6d1f!important}"
+"#hc73 #hnm10p span{font-size:12px!important;font-weight:800!important}#hc73 #hnm10p #hnm10pv{font-size:18px!important}#hc73 #hnm10p:before{content:'\\2606';font-size:17px;order:3}"
+"#hl73{display:flex;align-items:center;justify-content:center;gap:8px;margin:10px 0 0;direction:rtl}#hl73 .lg{width:26px;height:26px;border-radius:7px}#hl73 h1{margin:0;font-size:12.5px;font-weight:700;line-height:1.4;color:#5a4a44;display:inline}#hl73 h1 br{display:none}#hl73 h1 span{display:inline}#hl73 h1 span{margin-inline-end:.28em}#hl73 p{margin:0;font-size:11px;color:#9a8a84}";
document.head.appendChild(st);
var CAL='<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>';
function dateTxt(){var cp="";try{cp=(typeof copTxt==="function")?copTxt(Math.floor(Date.now()/864e5)):""}catch(_){cp=""}var e=document.getElementById("dt61"),t=e?e.textContent.replace(/\s+/g," "):"";var m=t.match(/اليوم\s*:\s*(.*?)\s*·\s*(.*?)\s*(?:غد|$)/);if(m)return[m[1].trim(),(m[2]||"").trim()||cp];
 try{return[new Intl.DateTimeFormat("ar-EG",{weekday:"long",day:"numeric",month:"long",year:"numeric"}).format(new Date()).replace("،",""),cp]}catch(x){return["",""]}}
function build(){var h=document.querySelector("header");if(!h||h.__h73)return true;var w=document.getElementById("hnm10w"),p=document.getElementById("hnm10p"),n=document.getElementById("hnm10");if(!w||!p||!document.getElementById("hm61")||!document.getElementById("nt-bell"))return false;
h.__h73=1;h.classList.add("h73");
var lg=w.querySelector(".lg"),ti=null;for(var i=0;i<h.children.length;i++){var c=h.children[i];if(c.querySelector&&c.querySelector("h1")&&c!==w)ti=c}
var g=document.createElement("div");g.id="hg73";g.appendChild(w);
var card=document.createElement("div");card.id="hc73";card.innerHTML='<div class="ic">'+CAL+'</div><div class="dt"><div class="d1"></div><div class="d2"></div></div><div class="sp"></div>';card.appendChild(p);
var l=document.createElement("div");l.id="hl73";if(lg)l.appendChild(lg);if(ti){ti.style.cssText="";l.appendChild(ti)}
h.appendChild(g);h.appendChild(card);h.appendChild(l);
function upd(){var d=dateTxt(),a=card.querySelector(".d1"),b=card.querySelector(".d2");if(a)a.textContent=d[0];if(b)b.textContent=d[1]}
upd();setTimeout(upd,1500);setTimeout(upd,4000);document.addEventListener("visibilitychange",upd);return true}
if(!build()){var mo=new MutationObserver(function(){if(build())mo.disconnect()});mo.observe(document.documentElement,{childList:true,subtree:true});setTimeout(function(){try{mo.disconnect()}catch(e){}},15000)}
})();

;
/* qt76.js v1: quiz timing. 5s between questions, 10s answer timer on the last two questions (timeout = wrong, deducts), quiet countdown tick with a remembered mute toggle. */
(function(){try{
window.__qt76=1;
var M="q_mute";
function muted(){try{return localStorage.getItem(M)==="1"}catch(e){return false}}
var AC=null;
function ctx(){try{if(!AC){var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;AC=new C()}if(AC.state==="suspended"){AC.resume().catch(function(){})}return AC}catch(e){return null}}
function beep(f,dur,vol){try{if(muted())return;var a=ctx();if(!a)return;var o=a.createOscillator(),g=a.createGain();o.type="sine";o.frequency.value=f;o.connect(g);g.connect(a.destination);var t=a.currentTime;g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(vol,t+0.012);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);o.start(t);o.stop(t+dur+0.03)}catch(e){}}
var tmr=null;
function stop(){if(tmr){clearInterval(tmr);tmr=null}}
function bar(n){try{
var host=document.getElementById("qpt");if(!host||!host.parentNode)return null;
var d=document.createElement("div");d.id="qt76";
d.style.cssText="display:flex;align-items:center;justify-content:space-between;gap:8px;margin:6px 0 0;font-size:13px;font-weight:700;color:#8a6d1f;background:#fff8e6;border:1px solid #e3c777;border-radius:10px;padding:6px 10px";
d.innerHTML='<span>باقي <b id="qt76n">'+n+'</b> ثانية</span><button id="qt76m" type="button" aria-label="الصوت" style="border:0;background:transparent;font-size:17px;line-height:1;cursor:pointer;padding:2px 4px"></button>';
host.parentNode.insertBefore(d,host.nextSibling);
var mb=document.getElementById("qt76m");
function pm(){try{mb.textContent=muted()?"\uD83D\uDD07":"\uD83D\uDD14"}catch(e){}}
pm();
mb.onclick=function(e){try{e.preventDefault();e.stopPropagation();localStorage.setItem(M,muted()?"0":"1")}catch(x){}pm();if(!muted())beep(900,0.06,0.03)};
return d;
}catch(e){return null}}
var _qShow=window.qShow,_qAns=window.qAns;
if(typeof _qShow==="function")window.qShow=function(){
 stop();
 try{_qShow.apply(this,arguments)}catch(e){}
 try{
  var i=qz.i,n=qz.n,lim=(i>=n-3)?10:15;
  if(true){
   var d=bar(lim);if(!d)return;
   var nn=document.getElementById("qt76n"),left=lim;
   beep(820,0.05,0.03);
   tmr=setInterval(function(){
    try{
     if(!document.getElementById("qt76")||qz.i!==i||qz.done===i){stop();return}
     left--;
     if(nn)nn.textContent=String(left>0?left:0);
     if(left>0){beep(left<=3?1060:780,0.045,0.026)}
     else{stop();beep(300,0.4,0.055);timeout(i)}
    }catch(e){stop()}
   },1000);
  }
 }catch(e){}
};
if(typeof _qAns==="function")window.qAns=function(){
 try{_qAns.apply(this,arguments)}catch(e){}
 stop();
 try{var b=document.getElementById("qnl");if(b){var base=(qz.i+1<qz.n)?"السؤال التالي":"عرض النتيجة";b.textContent=base}}catch(e){}
};
window.qAuto=function(){try{clearInterval(window.__qt)}catch(e){}}; // no auto-advance: the person moves to the next question
function timeout(i){try{
 if(qz.done===i)return;
 qz.done=i;
 var x=QZ[qz.a[qz.i]],nv=!x[3],v="";
 if(!nv){try{var _ar=BC(x[3][0],x[3][1]-1)||[];v=_ar[x[3][2]-1]||""}catch(e){v=""}}
 try{document.querySelectorAll(".qo button").forEach(function(b,j){b.disabled=true;if(qz.o[j][1])b.classList.add("good")})}catch(e){}
 var qr=document.getElementById("qr");
 if(!qr)return;
 var ref=nv?"":' · <b>الشاهد:</b> '+NAMES[x[3][0]]+' '+x[3][1]+':'+x[3][2];
 var body=nv?(x[6]||""):NAMES[x[3][0]]+" "+x[3][1]+": "+x[3][2]+"<br>"+v;
 qr.innerHTML='<p class="qb" style="margin:8px 0">انتهى الوقت</p>'
  +'<div style="margin:2px 0 6px;font-size:1.02rem"><b style="color:#1f7a3d">الإجابة الصح:</b> '+x[1]+ref+'</div>'
  +'<div class="note" style="font-size:1.05rem;line-height:1.8;padding:10px 12px;margin:6px 0 8px;max-height:36vh;overflow:auto">'+body+'</div>'
  +'<div style="height:'+(84+qNb())+'px"></div>'
  +'<div style="position:fixed;left:0;right:0;bottom:'+qNb()+'px;padding:10px 16px;background:var(--bg);border-top:1px solid var(--line);z-index:50"><button class="tile" style="margin:0;width:100%;max-width:560px;display:block;margin:0 auto" onclick="qNext()"><b>'+((qz.i+1<qz.n)?"السؤال التالي":"عرض النتيجة")+'</b></button></div>';
}catch(e){}}
}catch(e){}})();
