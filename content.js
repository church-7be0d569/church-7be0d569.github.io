/* ===== دليل التعديل (للكنيسة) =====
1) المواعيد: عدّل SCHED بالأسفل. كل يوم له t (اسم اليوم) و rows (كل سطر: [الاسم، الوقت]). مثال: {t:"السبت",rows:[["قداس","٦:٠٠ مساءً"]]}. ويمكن إضافة note لملاحظة.
2) الأخبار: عدّل NEWS. كل خبر له d (التاريخ) و t (العنوان) و b (النص). احذف s:1 من الخبر التجريبي.
3) بيانات الكنيسة: عدّل INFO في آخر الملف (العنوان، الكاهن، التليفون...).
بعد التعديل ارفع الملف المعدل فقط. لا تحذف علامات الاقتباس ولا الفواصل. */

/* v107 batch v1 (17 Dec 2026, بأمر بيتر): تجميع التشخيص.
   /diag و /err ما بيتبعتوش واحد واحد — بيتجمعوا في طابور، وبيتبعتوا في طلب واحد
   كل دقيقة كأقصى حد، وبحد أقصى ٢٠ سطر في الطلب. الشكل والسلوك ما اتغيرش. */
(function(){
  try{
    if(window.__bq1) return; window.__bq1=1;
    var W="https://church-push.parish-7be0d569.workers.dev";
    var q=[], last=0, timer=null;
    function send(items){
      try{ fetch(W+"/diagq",{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({items:items}),keepalive:true}).catch(function(){}); }catch(e){}
    }
    function flush(){
      timer=null;
      if(!q.length) return;
      var items=q.slice(0,20); q=q.slice(items.length);
      last=Date.now();
      send(items);
      if(q.length) schedule();
    }
    function schedule(){
      if(timer) return;
      var w=Math.max(0, 60000-(Date.now()-last));
      try{ timer=setTimeout(flush, w); }catch(e){}
    }
    window.__bqPush=function(it){ try{ if(q.length<300) q.push(it); schedule(); }catch(e){} };
    var of=window.fetch;
    if(of&&!of.__bq1){
      var nf=function(u,o){
        var url=''; try{ url=(typeof u==='string')?u:((u&&u.url)||''); }catch(e){}
        try{
          var pn=''; try{ pn=new URL(url, location.href).pathname; }catch(e){ pn=url.split('?')[0]; }
          if(pn==='/diagq') return of.apply(this,arguments);
          if(pn==='/diag' || pn==='/err' || pn==='/dev/diag'){
            var b='';
            try{ if(o&&typeof o.body==='string') b=String(o.body).slice(0,400); }catch(e){}
            window.__bqPush({u:url.slice(0,220), b:b});
            return Promise.resolve(new Response('{"ok":true}',{status:200,headers:{'content-type':'application/json'}}));
          }
          /* نبضة الجهاز: مرة واحدة كل ٥ دقايق كأقصى حد (بأمر بيتر) */
          if(url.indexOf('/dev/ping')>=0){
            var now=Date.now(), lp=0;
            try{ lp=parseInt(localStorage.getItem('png_t_v1')||'0',10)||0; }catch(e){}
            if(lp && now-lp < 900000){
              return Promise.resolve(new Response('{"ok":true}',{status:200,headers:{'content-type':'application/json'}}));
            }
            try{ localStorage.setItem('png_t_v1', String(now)); }catch(e){}
          }
        }catch(e){}
        return of.apply(this,arguments);
      };
      nf.__bq1=1; window.fetch=nf;
    }
    try{ window.addEventListener('pagehide', function(){ try{ flush(); }catch(e){} }); }catch(e){}
    try{ document.addEventListener('visibilitychange', function(){ try{ if(document.visibilityState==='hidden') flush(); }catch(e){} }); }catch(e){}
  }catch(e){}
})();
const NEWS=[
{d:"١ ديسمبر ٢٠٢٦",t:"اجتماع الخدام",b:"اجتماع الخدام — بنبدأ الساعة ٥. مستنيينك",img:"img/khoddam-2026-12-01.jpg"},
{d:"٣٠ نوفمبر",t:"اجتماع شبيبة ثانوي: قلوب مقدسة",b:"قلوب مقدسة ✨<br>أول محطة في رحلتنا: معرفة الله.<br>هل عرفته بجد، ولا سمعت عنه بس؟<br>الاتنين ٣٠ نوفمبر، الساعة ٥ بالظبط، في الكنيسة، مع الأخ جون.<br>متتأخرش، الرحلة بتبدأ في الميعاد.",img:"news-qulub.jpg"}
];
const SCHED=[
{t:"الأحد",rows:[["قداس الصباح","٧:٣٠ صباحًا"],["قداس المساء","٥:٠٠ مساءً"],["اجتماع الأسرة (حياة الجسد الواحد) (كل ١٥ يومًا)","٦:٠٠ مساءً"]]},
{t:"الاثنين",rows:[["اجتماع ثانوي","٥:٠٠ مساءً"]]},
{t:"الثلاثاء",rows:[["اجتماع السيدات","٨:٠٠ صباحًا"],["اجتماع الخدام (كل ١٥ يومًا)","٥:٠٠ مساءً"]]},
{t:"الأربعاء",rows:[["اجتماع إعدادي","٥:٠٠ مساءً"]]},
{t:"الخميس",rows:[["اجتماع الشباب","٥:٠٠ مساءً"]]},
{t:"الجمعة",rows:[["قداس الصباح","٨:٣٠ صباحًا"],["مدارس الأحد","٣:٠٠ مساءً"]]},
{t:"السبت",note:"لا توجد مواعيد مؤكدة بعد"},
{t:"ملاحظة",note:"كل المواعيد"}
];
const BAS=[];let BASFOOT="";
const AGH=[{"k": "mid1", "n": "نصف الليل: الخدمة الأولى", "ps": [[3, 3, 0, 0], [6, 6, 0, 0], [12, 13, 0, 0], [69, 70, 0, 0], [85, 86, 0, 0], [90, 91, 0, 0], [116, 117, 0, 0], [117, 118, 0, 0], [118, 119, 0, 0]], "g": [[39, 25, 1, 13]], "gr": "متى ٢٥: ١-١٣"}, {"k": "mid2", "n": "نصف الليل: الخدمة الثانية", "ps": [[119, 120, 0, 0], [120, 121, 0, 0], [121, 122, 0, 0], [122, 123, 0, 0], [123, 124, 0, 0], [124, 125, 0, 0], [125, 126, 0, 0], [126, 127, 0, 0], [127, 128, 0, 0], [128, 129, 0, 0]], "g": [[41, 7, 36, 50]], "gr": "لوقا ٧: ٣٦-٥٠"}, {"k": "mid3", "n": "نصف الليل: الخدمة الثالثة", "ps": [[129, 130, 0, 0], [130, 131, 0, 0], [131, 132, 0, 0], [132, 133, 0, 0], [133, 134, 0, 0], [136, 137, 0, 0], [137, 138, 0, 0], [140, 141, 0, 0], [141, 142, 0, 0], [145, 146, 0, 0], [146, 147, 1, 11], [147, 147, 12, 20]], "g": [[41, 12, 32, 46]], "gr": "لوقا ١٢: ٣٢-٤٦"}, {"k": "prime", "n": "الساعة الأولى (باكر)", "ps": [[50, 51, 0, 0], [1, 1, 0, 0], [2, 2, 0, 0], [3, 3, 0, 0], [4, 4, 0, 0], [5, 5, 0, 0], [6, 6, 0, 0], [8, 8, 0, 0], [11, 12, 0, 0], [12, 13, 0, 0], [14, 15, 0, 0], [15, 16, 0, 0], [18, 19, 0, 0], [24, 25, 0, 0], [26, 27, 0, 0], [62, 63, 0, 0], [66, 67, 0, 0], [69, 70, 0, 0], [112, 113, 0, 0], [142, 143, 0, 0]], "g": [[42, 1, 1, 17]], "gr": "يوحنا ١: ١-١٧"}, {"k": "terce", "n": "الساعة الثالثة", "ps": [[50, 51, 0, 0], [19, 20, 0, 0], [22, 23, 0, 0], [23, 24, 0, 0], [25, 26, 0, 0], [28, 29, 0, 0], [29, 30, 0, 0], [33, 34, 0, 0], [40, 41, 0, 0], [42, 43, 0, 0], [44, 45, 0, 0], [45, 46, 0, 0], [46, 47, 0, 0]], "g": [[42, 14, 26, 99], [42, 15, 1, 3]], "gr": "يوحنا ١٤: ٢٦ - ١٥: ٣"}, {"k": "sext", "n": "الساعة السادسة", "ps": [[50, 51, 0, 0], [53, 54, 0, 0], [56, 57, 0, 0], [60, 61, 0, 0], [62, 63, 0, 0], [66, 67, 0, 0], [69, 70, 0, 0], [83, 84, 0, 0], [84, 85, 0, 0], [85, 86, 0, 0], [86, 87, 0, 0], [90, 91, 0, 0], [92, 93, 0, 0]], "g": [[39, 5, 1, 16]], "gr": "متى ٥: ١-١٦"}, {"k": "none", "n": "الساعة التاسعة", "ps": [[50, 51, 0, 0], [95, 96, 0, 0], [96, 97, 0, 0], [97, 98, 0, 0], [98, 99, 0, 0], [99, 100, 0, 0], [100, 101, 0, 0], [109, 110, 0, 0], [110, 111, 0, 0], [111, 112, 0, 0], [112, 113, 0, 0], [114, 116, 1, 9], [115, 116, 10, 19]], "g": [[41, 9, 10, 17]], "gr": "لوقا ٩: ١٠-١٧"}, {"k": "vespers", "n": "الساعة الحادية عشرة (الغروب)", "ps": [[50, 51, 0, 0], [116, 117, 0, 0], [117, 118, 0, 0], [119, 120, 0, 0], [120, 121, 0, 0], [121, 122, 0, 0], [122, 123, 0, 0], [123, 124, 0, 0], [124, 125, 0, 0], [125, 126, 0, 0], [126, 127, 0, 0], [127, 128, 0, 0], [128, 129, 0, 0]], "g": [[41, 4, 38, 41]], "gr": "لوقا ٤: ٣٨-٤١"}, {"k": "compline", "n": "الساعة الثانية عشرة (النوم)", "ps": [[50, 51, 0, 0], [129, 130, 0, 0], [130, 131, 0, 0], [131, 132, 0, 0], [132, 133, 0, 0], [133, 134, 0, 0], [136, 137, 0, 0], [137, 138, 0, 0], [140, 141, 0, 0], [141, 142, 0, 0], [145, 146, 0, 0], [146, 147, 1, 11], [147, 147, 12, 20]], "g": [[41, 2, 25, 32]], "gr": "لوقا ٢: ٢٥-٣٢"}, {"k": "veil", "n": "صلاة الستار", "ps": [[50, 51, 0, 0], [4, 4, 0, 0], [6, 6, 0, 0], [12, 13, 0, 0], [15, 16, 0, 0], [24, 25, 0, 0], [26, 27, 0, 0], [66, 67, 0, 0], [69, 70, 0, 0], [22, 23, 0, 0], [29, 30, 0, 0], [42, 43, 0, 0], [56, 57, 0, 0], [85, 86, 0, 0], [90, 91, 0, 0], [96, 97, 0, 0], [109, 110, 0, 0], [114, 116, 1, 9], [115, 116, 10, 19], [120, 121, 0, 0], [128, 129, 0, 0], [129, 130, 0, 0], [130, 131, 0, 0], [131, 132, 0, 0], [132, 133, 0, 0], [133, 134, 0, 0], [136, 137, 0, 0], [140, 141, 0, 0], [145, 146, 0, 0], [118, 119, 0, 0]], "g": [[42, 6, 15, 23]], "gr": "يوحنا ٦: ١٥-٢٣"}];
const PH="نص تجريبي - يستبدل بالنص المعتمد";
const SEC={
khu:{t:"الخولاجي",d:"القداسات والصلوات والأسرار",items:["القداس الغريغوري","القداس الكيرلسي","صلاة الشكر","المجمع"]},
lit:{t:"القداس",d:"مراحل القداس",items:["نص القداس الباسيلي","قداس الموعوظين","القراءات","قداس المؤمنين","الاعتراف والقسمة","المناولة والبركة"]},
rites:{t:"الطقوس",d:"المعمودية والإكليل والجنازات والمزيد",items:["الأسرار السبعة"]},
year:{t:"السنة والأعياد",d:"الأعياد والأصوام",items:[]}};

/* مخططات عامة (بلا نصوص صلوات). كلها بصياغتنا */
const OUTN="مخطط عام بصياغة تعريفية، وليس نص صلاة.";
const OUT={
year:{n:"التواريخ الميلادية تقريبية وتتحرك يومًا واحدًا في بعض السنوات (قبل السنة الكبيسة الميلادية). المواعيد المتحركة تتبع موعد عيد القيامة.",
 groups:[
 {h:"الشهور القبطية (١٣ شهرًا)",items:[
 ["توت","يبدأ ١١ سبتمبر · رأس السنة القبطية (النيروز)"],["بابه","يبدأ ١١ أكتوبر"],["هاتور","يبدأ ١٠ نوفمبر"],["كيهك","يبدأ ١٠ ديسمبر · شهر التسبحة والاستعداد للميلاد"],["طوبة","يبدأ ٩ يناير"],["أمشير","يبدأ ٨ فبراير"],["برمهات","يبدأ ١٠ مارس"],["برمودة","يبدأ ٩ أبريل"],["بشنس","يبدأ ٩ مايو"],["بؤونة","يبدأ ٨ يونيو"],["أبيب","يبدأ ٨ يوليو"],["مسرى","يبدأ ٧ أغسطس"],["النسيء","الشهر الصغير: ٥ أيام (٦ في السنة الكبيسة) بعد مسرى، يبدأ ٦ سبتمبر"]],
 note:"كل شهر من الشهور الاثني عشر الأولى ٣٠ يومًا."},
 {h:"أعياد ثابتة التاريخ (بحسب التقويم القبطي المعروف، ولم نؤكد موعدها في كنيستنا الكاثوليكية)",items:[
 ["رأس السنة القبطية (النيروز)","١ توت · ١١ سبتمبر"],["عيد الصليب","١٧ توت · ٢٧ سبتمبر"],["عيد الميلاد المجيد","٢٥ ديسمبر (بحسب الكنيسة القبطية الكاثوليكية)."],["ختان السيد المسيح","٦ طوبة · ١٤ يناير"],["عيد الغطاس (الظهور الإلهي)","١١ طوبة · ١٩ يناير"],["عرس قانا الجليل","١٣ طوبة · ٢١ يناير"],["دخول السيد المسيح الهيكل","٨ أمشير · ١٥ فبراير"],["البشارة (الإعلان للعذراء مريم)","٢٩ برمهات · ٧ أبريل"],["استشهاد مارجرجس (شفيع الكنيسة) - يؤكد مع الكاهن","٢٣ برمودة · ١ مايو"],["دخول العائلة المقدسة أرض مصر","٢٤ بشنس · ١ يونيو"],["عيد الرسل بطرس وبولس","٢٩ يونيو."],["عيد التجلي","١٣ مسرى · ١٩ أغسطس"],["انتقال السيدة العذراء","١٥ أغسطس."]]},
 {h:"أعياد متحركة (تتبع موعد القيامة)",items:[
 ["أحد الشعانين","الأحد قبل القيامة · بداية أسبوع الآلام"],["خميس العهد","الخميس من أسبوع الآلام"],["الجمعة العظيمة","الجمعة من أسبوع الآلام"],["سبت النور","السبت قبل القيامة"],["عيد القيامة المجيد","أحد، يحدد بالحساب الإسكندري"],["الصعود","بعد القيامة بأربعين يومًا (يوم خميس)"],["العنصرة (حلول الروح القدس)","بعد القيامة بخمسين يومًا (يوم أحد)"]]},
 {h:"الأصوام (يراجع مع الكاهن لمعرفة ما تتبعه الرعية)",items:[
 ["صوم الميلاد","من ٢٣ ديسمبر إلى ٦ يناير، ١٥ يوم"],["صوم نينوى (يونان)","ثلاثة أيام قبل الصوم الكبير بأسبوعين تقريبًا، ٣ يوم"],["الصوم الكبير","يبدأ يوم الاثنين بعد أسبوع الاستعداد ويستمر حتى القيامة، ٤٨ يوم في تقويم التطبيق."],["صوم الرسل","أسبوع واحد، ٧ يوم، يبدأ يوم الاثنين بعد العنصرة."],["صوم السيدة العذراء","من ١ إلى ١٥ أغسطس، ١٥ يوم. في إيبارشيات الصعيد يصام من ٧ إلى ٢٢ أغسطس، ١٦ يوم حفاظًا على وحدة العائلة"]]}
 ]},
khu:{n:"عناوين أقسام الخولاجي (الكتاب الطقسي للصلوات) فقط، بلا نصوص.",
 groups:[{h:"أقسام الكتاب",items:[
 ["القداسات","القداس الباسيلي، القداس الغريغوري، القداس الكيرلسي"],["صلوات الأسرار","المعمودية، الميرون، الاعتراف، الإكليل، مسحة المرضى"],["صلوات الراحلين","الجنازات والتماجيد"],["صلوات الأيام والمناسبات","صلوات البركة والتدشين وغيرها"]]}]},
lit:{n:"مراحل القداس بشكل عام، كما تعرف في الكنيسة، بعناوين فقط، بلا نصوص.",
 groups:[{h:"ترتيب القداس",items:[
 ["التحضير","تهيئة الحمل والكأس قبل القداس"],["قداس الموعوظين","الصلوات والقراءات من الكتاب المقدس والعظة"],["قداس المؤمنين","صلاة الشكر وتقديس القرابين"],["الاعتراف والقسمة","الإيمان وكسر الخبز"],["المناولة","التناول من الأسرار"],["الختام","الشكر والبركة والانصراف"]]}]},
rites:{n:"الأسرار السبعة والطقوس الأخرى بعناوين فقط، بلا نصوص.",
 groups:[{h:"الأسرار السبعة",items:[
 ["المعمودية","الدخول إلى الكنيسة بالماء والروح"],["الميرون","التثبيت بزيت الميرون"],["الإفخارستيا","جسد الرب ودمه"],["الاعتراف","التوبة والمصالحة"],["مسحة المرضى","الصلاة من أجل المرضى"],["الزواج (الإكليل)","بركة الزواج"],["الكهنوت","خدمة الكهنة والأساقفة"]]},
 {h:"طقوس أخرى",items:[["صلاة الجنازة","وداع المنتقلين"],["التدشين والبركات","تدشين الكنائس وبركات البيوت"]]}]}
};

/* بيانات الكنيسة: اتركها فارغة "" إلى أن تؤكدها الكنيسة. لا تخمن */
const INFO={name:"كنيسة مارجرجس للأقباط الكاثوليك بجهينة",address:"",priest:"",phone:"",whatsapp:"",hours:"",map:"",note:""};

// عنوان الـ Worker للتنبيهات وعدّاد الزيارات (يُملأ بعد النشر)
const PUSH_URL="https://church-push.parish-7be0d569.workers.dev";


/* ==== تحديث قائمة المكتبة من غير نسخة جديدة (صامت تمامًا) ====
   بيقرا نسخة محدّثة من library.js لو النت متاح، بيتحقق من بصمتها، بيخزنها محليًا،
   وبعد كده بيقرا منها دايمًا. لو أي خطوة فشلت، التطبيق بيفضل على اللي جوّه نفسه. */
(function(){try{
 var K='libboot1', KP='libboot1p';
 function hex(b){var s='';for(var i=0;i<b.length;i++){s+=('0'+b[i].toString(16)).slice(-2)}return s}
 function good(a){if(!Array.isArray(a)||a.length<10)return false;for(var i=0;i<a.length;i++){if(!a[i]||!a[i].id||!a[i].t)return false}return true}
 function apply(t){var before=window.LIB;try{new Function(t)()}catch(e){window.LIB=before;return false}if(!good(window.LIB)){window.LIB=before;return false}return true}
 function start(){
  var st=null;try{st=JSON.parse(localStorage.getItem(K)||'null')}catch(e){}
  if(st&&st.t){if(!apply(st.t)){try{localStorage.removeItem(K)}catch(e){};st=null}}
  if(navigator.onLine===false)return;
  var ctl=null;try{ctl=new AbortController();setTimeout(function(){ctl.abort()},6000)}catch(e){}
  fetch('c/lib.json?t='+Date.now(),{cache:'no-store',signal:ctl&&ctl.signal}).then(function(r){return r&&r.ok?r.json():null}).then(function(m){
   if(!m||!m.lib||!m.lib.u)return null;
   if(st&&st.v===m.v&&st.t)return null;
   return fetch(m.lib.u,{cache:'no-store',signal:ctl&&ctl.signal}).then(function(r){if(!r||!r.ok)throw 0;return r.arrayBuffer()}).then(function(buf){
    if(m.lib.s&&buf.byteLength!==m.lib.s)throw 0;
    if(!(window.crypto&&crypto.subtle&&crypto.subtle.digest))throw 0;
    return crypto.subtle.digest('SHA-256',buf).then(function(d){
     if(m.lib.h&&hex(new Uint8Array(d))!==m.lib.h)throw 0;
     var t=new TextDecoder().decode(buf);
     if(!apply(t))throw 0;
     try{localStorage.setItem(KP,localStorage.getItem(K)||'')}catch(e){}
     try{localStorage.setItem(K,JSON.stringify({v:m.v,h:m.lib.h,t:t}))}catch(e){}
    });
   });
  }).catch(function(){});
 }
 if(document.readyState==='complete')setTimeout(start,1500);
 else window.addEventListener('load',function(){setTimeout(start,1500)});
}catch(e){}})();

/* ===== اسم الهيدر في الوضع الداكن: أبيض عشان يبان (تعديل لون واحد بس) ===== */
(function(){try{
 var ID='hndk1';
 function put(){
  try{
   if(document.getElementById(ID))return;
   var st=document.createElement('style'); st.id=ID;
   st.textContent='html[data-th=dark] #sk-hg73 #sk-hnm10{color:#ffffff !important}';
   (document.head||document.documentElement).appendChild(st);
  }catch(e){}
 }
 put();
 try{new MutationObserver(put).observe(document.documentElement,{attributes:true,attributeFilter:['data-th'],childList:false,subtree:false})}catch(e){}
 try{setInterval(put,2000)}catch(e){}
}catch(e){}})();

/* ===== توكن الجهاز (مراقبة فقط — السيرفر لسه بيقبل من غيره) ===== */
(function(){try{
 var W='https://church-push.parish-7be0d569.workers.dev';
 var of=window.fetch;
 if(!of||window.__dtkWrap)return; window.__dtkWrap=1;
 window.fetch=function(u,o){
  var url='';
  try{ url=typeof u==='string'?u:((u&&u.url)||''); }catch(e){}
  try{
   if(url.indexOf(W)===0){
    var tk='';
    try{ tk=localStorage.getItem('dtok')||''; }catch(e){}
    if(tk){
     o=o||{};
     var h=o.headers;
     if(h&&typeof h.set==='function'){ try{h.set('x-devtok',tk)}catch(e){} }
     else{ var nh={}; try{ if(h&&typeof h.forEach==='function'){h.forEach(function(v,k){nh[k]=v})}else if(h){for(var k in h)nh[k]=h[k]} }catch(e){} nh['x-devtok']=tk; o.headers=nh; }
    }
   }
  }catch(e){}
  var pr=of.apply(this,arguments);
  try{
   if(url.indexOf('/dev/ping')>=0&&pr&&typeof pr.then==='function'){
    pr.then(function(r){ try{ r.clone().json().then(function(j){ try{ if(j&&j.tok)localStorage.setItem('dtok',j.tok); }catch(e){} }).catch(function(){}); }catch(e){} }).catch(function(){});
   }
  }catch(e){}
  return pr;
 };
}catch(e){}})();

/* ===== مفتاح الحساب: بياخده من السيرفر ويتبعت مع طلبات الوركر ===== */
(function(){try{
 if(window.__akW)return; window.__akW=1;
 function cur(){ try{ return String(localStorage.getItem('sg_acct_v1')||'').replace(/\D/g,''); }catch(e){ return ''; } }
 function get(ph){ try{ var m=JSON.parse(localStorage.getItem('atok_v1')||'{}')||{}; return ph?(m[ph]||''):''; }catch(e){ return ''; } }
 function set(ph,tk){ try{ if(!ph||!tk)return; var m=JSON.parse(localStorage.getItem('atok_v1')||'{}')||{}; m[ph]=tk; localStorage.setItem('atok_v1',JSON.stringify(m)); }catch(e){} }
 var of=window.fetch;
 if(!of)return;
 window.fetch=function(u,o){
  var url='';
  try{ url=typeof u==='string'?u:((u&&u.url)||''); }catch(e){}
  try{
   if(url.indexOf('church-push.')>=0){
    var ph=cur(), tk=get(ph);
    if(ph&&tk){
     o=o||{};
     var h=o.headers;
     if(h&&typeof h.set==='function'){ try{h.set('x-acctok',tk)}catch(e){} }
     else{ var nh={}; try{ if(h&&typeof h.forEach==='function'){h.forEach(function(v,k){nh[k]=v})}else if(h){for(var k in h)nh[k]=h[k]} }catch(e){} nh['x-acctok']=tk; o.headers=nh; }
    }
   }
  }catch(e){}
  var pr=of.apply(this,arguments);
  try{
   if(pr&&typeof pr.then==='function'&&(url.indexOf('/dev/ping')>=0||url.indexOf('/acct/create')>=0)){
    pr.then(function(r){ try{ r.clone().json().then(function(j){ try{ if(j&&j.atok){ var ph=cur(); set(ph||String((j&&j.ph)||''),j.atok); } }catch(e){} }).catch(function(){}); }catch(e){} }).catch(function(){});
   }
  }catch(e){}
  return pr;
 };
}catch(e){}})();

/* sgfix v2 (12 Dec 2026): يصلّح زرار «إنشاء الحساب» — يمسك الزرار ويبعت الطلب بنفسه.
   v2: الطلب بـkeepalive زي نبضة التطبيق اللي بتنجح، وXMLHttpRequest كاحتياطي، والبلاغات بنفس الطريقة. */
(function(){
  if (window.__sgfix2) return; window.__sgfix2 = 1; window.__sgfix = 1;
  var EP = "https://church-push.parish-7be0d569.workers.dev/acct/create";
  var BE = "https://church-push.parish-7be0d569.workers.dev/err";
  var _bsent = {};
  function post(url, body, cb){
    var done = false;
    function fin(ok, st, tx){ if(done) return; done = true; try{ cb(ok, st, tx); }catch(e){} }
    function xhr(){
      try{
        var x = new XMLHttpRequest();
        x.open('POST', url, true);
        x.setRequestHeader('content-type','application/json');
        x.timeout = 20000;
        x.onload = function(){ fin(true, x.status, x.responseText); };
        x.onerror = function(){ fin(false, 0, ''); };
        x.ontimeout = function(){ fin(false, 0, ''); };
        x.send(body);
      }catch(e){ fin(false, 0, ''); }
    }
    try{
      fetch(url, {method:'POST', headers:{'content-type':'application/json'}, body:body, keepalive:true})
        .then(function(r){ return r.text().then(function(t){ fin(true, r.status, t); }); })
        .catch(function(){ xhr(); });
    }catch(e){ xhr(); }
  }
  function beacon(m){
    try{
      if(_bsent[m]) return; _bsent[m]=1;
      post(BE, JSON.stringify({items:[{k:'sgfix',u:'/sgfix',m:String(m).slice(0,60)}]}), function(){});
    }catch(e){}
  }
  function say(el,m){ try{ if(el) el.textContent = m; }catch(e){} }
  function norm(v){
    var d=String(v||'').replace(/[^\d]/g,'');
    if(d.indexOf('0020')===0) d=d.slice(4);
    else if(d.indexOf('20')===0 && d.length===12) d=d.slice(2);
    if(d.length===10 && d.charAt(0)==='1') d='0'+d;
    return d;
  }
  function saved(){
    try{ return !!localStorage.getItem('sg_acct_v1'); }catch(e){ return false; }
  }
  function wire(){
    var ov=document.getElementById('sg-ov'); if(!ov) return;
    /* لو الحساب متسجل خلاص، شاشة التسجيل ما تظهرش تاني — تتشال لو ظهرت */
    if(saved()){
      beacon('guard');
      try{ ov.remove(); }catch(e){ try{ ov.parentNode.removeChild(ov); }catch(e2){} }
      try{ document.documentElement.style.overflow=''; document.body.style.overflow=''; }catch(e3){}
      return;
    }
    var btn=ov.querySelector('#sg-send'); if(!btn||btn.__sgfix) return;
    btn.__sgfix=1;
    beacon('wired');
    btn.onclick=function(){
      var err=ov.querySelector('#sg-err');
      var ph=norm((ov.querySelector('#sg-phone')||{}).value);
      var nm=String((ov.querySelector('#sg-name')||{}).value||'').replace(/\s+/g,' ').trim();
      var bd=String((ov.querySelector('#sg-birth')||{}).value||'');
      var m=ov.querySelector('#sg-m'), f=ov.querySelector('#sg-f');
      var g=(m&&m.className.indexOf('on')>=0)?'male':((f&&f.className.indexOf('on')>=0)?'female':'');
      if(!/^01[0125]\d{8}$/.test(ph)) return say(err,'اكتب رقم موبايل مصري صحيح (11 رقم، يبدأ بـ 010 أو 011 أو 012 أو 015).');
      var w=nm.split(' ').filter(function(x){return x.length>0});
      if(w.length<2||nm.length<5) return say(err,'اكتب الاسم الأول واسم الأب — كلمتين على الأقل.');
      if(!bd) return say(err,'اختر تاريخ الميلاد.');
      if(!g) return say(err,'اختر النوع.');
      var body={phone:ph,name:nm,birth:bd,gender:g};
      try{ var d=window.__devinfo&&window.__devinfo(); if(d) for(var k in d) body[k]=d[k]; }catch(e){}
      btn.disabled=true; say(err,'بنحفظ…'); beacon('try');
      post(EP, JSON.stringify(body), function(ok, st, tx){
        if(!ok){
          btn.disabled=false;
          say(err,'مفيش اتصال بالسيرفر. اتأكد من النت وجرّب تاني.');
          beacon('netfail');
          return;
        }
        var j=null; try{ j=JSON.parse(tx); }catch(e){}
        if(j&&j.ok){
          try{ localStorage.setItem('sg_acct_v1', ph); }catch(e){}
          try{ localStorage.setItem('sg_prof_v1', JSON.stringify({phone:ph,name:nm,birth:bd,gender:g})); }catch(e){}
          try{ if(window.__sg7bday) window.__sg7bday(); else if(window.__sg6bday) window.__sg6bday(); }catch(e){}
          try{ localStorage.removeItem('sg_pend_v1'); }catch(e){}
          beacon('ok');
          say(err,'تم إنشاء الحساب. أهلاً بيك.');
          try{ var o2=document.getElementById('sg-ov'); if(o2){ o2.style.transition='opacity .35s'; o2.style.opacity='0'; setTimeout(function(){ try{o2.remove()}catch(e){} },400); } }catch(e){}
          try{ document.documentElement.style.overflow=''; document.body.style.overflow=''; }catch(e){}
          return;
        }
        btn.disabled=false;
        var code=(j&&j.error)||('http '+st);
        beacon('status '+st+' '+code);
        if(j&&j.rl){ say(err,'حاول تاني بعد '+Math.max(1,Math.round((Number(j.retry)||3600)/60))+' دقيقة'); }
        else if(code==='blocked'){ say(err,'الرقم ده موقوف ومينفعش يدخل التطبيق. لو شايف إن ده غلط كلّم كاهن الرعية.'); }
        else if(code==='phone'){ say(err,'الرقم مش مقبول. اكتبه 11 رقم يبدأ بـ 010 أو 011 أو 012 أو 015.'); }
        else if(code==='name'){ say(err,'الاسم مش مقبول (من 3 لـ60 حرف).'); }
        else if(code==='birth'){ say(err,'تاريخ الميلاد مش مقبول.'); }
        else if(code==='gender'){ say(err,'النوع مطلوب (ذكر أو أنثى).'); }
        else { say(err,'السيرفر رد بكود '+st+'. جرّب تاني.'); }
      });
    };
  }
  setInterval(wire,800);
  try{ new MutationObserver(wire).observe(document.documentElement,{childList:true,subtree:true}); }catch(e){}
  beacon('loaded2');
})();

/* sgfix v4 (12 Dec 2026): النبضة والتعديلات من غير نسخة.
   - يقرا رد نبضة التطبيق نفسه، ولو فيه بند تعديل معلّم srv يكتب نقاط السيرفر في wq_pts ويحدّث الهيدر.
   - لو التطبيق ما بعتش نبضة خلال ٨ ثواني، يبعتها هو بنفسه.
   - يعيد نفس الشيء لما التطبيق يرجع للمقدمة. */
(function(){
  if(window.__sgfix4) return; window.__sgfix4=1;
  var W="https://church-push.parish-7be0d569.workers.dev";
  var _b={};
  function beacon(m){ try{ var k=String(m).slice(0,60); if(_b[k])return; _b[k]=1;
    fetch(W+"/err",{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({items:[{k:'sgfix',u:'/sgfix',m:k}]}),keepalive:true}).catch(function(){}); }catch(e){} }
  function g(k){ try{ return localStorage.getItem(k)||''; }catch(e){ return ''; } }
  function s(k,v){ var was=window.__ptq_off; try{ if(k==='wq_pts')window.__ptq_off=1; localStorage.setItem(k,v); window.__ptq_off=was; return 1; }catch(e){ window.__ptq_off=was; return 0; } }
  function ph(){ var d=String(g('sg_acct_v1')||'').replace(/\D/g,''); if(d.length===12&&d.slice(0,2)==='20')d=d.slice(2); if(d.length===10&&d.charAt(0)==='1')d='0'+d; return /^01[0125]\d{8}$/.test(d)?d:''; }
  function dev(){ var k='dev_id_v1',id=g(k); if(/^[0-9a-f-]{20,64}$/i.test(id))return id;
    try{ if(window.crypto&&crypto.randomUUID) id=crypto.randomUUID(); }catch(e){}
    if(!id){ var h=''; for(var i=0;i<24;i++)h+='0123456789abcdef'[Math.floor(Math.random()*16)]; id=h+Date.now().toString(16); }
    s(k,id); return id; }
  function apply(j){
    try{
      if(!j||!Array.isArray(j.adj)||!j.adj.length) return '';
      var done=[]; try{ done=JSON.parse(g('wq_adj_done')||'[]'); }catch(e){ done=[]; }
      if(!Array.isArray(done)) done=[];
      var n=parseInt(g('wq_pts')||'0',10)||0, ch=0, sv=0;
      j.adj.slice(0,10).forEach(function(x){
        if(!x||typeof x.id!=='string'||done.indexOf(x.id)>=0) return;
        var am=parseInt(x.amount,10)||0;
        if(x.type==='reset') n=0;
        else if(x.type==='bonus'&&am>=1&&am<=1000) n+=am;
        else if(x.type==='sub'&&am>=1&&am<=1000) n-=am;
        else return;
        if(x.srv) sv=1; done.push(x.id); ch=1;
      });
      if(sv&&typeof j.pt==='number'&&j.pt>=0&&j.pt<1000000) n=j.pt;
      if(!ch) return '';
      try{ window.__ptc={n:'من السيرفر',t:Date.now()}; }catch(e){}
      s('wq_pts',String(n)); s('wq_adj_done',JSON.stringify(done.slice(-50)));
      try{ if(typeof window.v44upd==='function') window.v44upd(); }catch(e){}
      return 'v4 sync '+n;
    }catch(e){ return ''; }
  }
  var last=0;
  try{
    var of=window.fetch;
    if(of&&!of.__sg4){
      var nf=function(u,o){
        var url=''; try{ url=typeof u==='string'?u:((u&&u.url)||''); }catch(e){}
        var pr=of.apply(this,arguments);
        try{ if(url.indexOf('/dev/ping')>=0&&pr&&typeof pr.then==='function'){
          pr.then(function(r){ try{ r.clone().json().then(function(j){ last=Date.now(); var m=apply(j); if(m) beacon(m); }).catch(function(){}); }catch(e){} }).catch(function(){});
        } }catch(e){}
        return pr;
      };
      nf.__sg4=1; window.fetch=nf;
    }
  }catch(e){}
  function selfPing(){
    var p=ph(); if(!p) return;
    var b={id:dev(), phone:p, br:(window.NativePh?'new':(window.Native?'old':'web')), lv:'L129'};
    var pv=g('wq_pts'); if(/^-?\d{1,6}$/.test(pv)) b.pts=parseInt(pv,10);
    try{ var dn=JSON.parse(g('wq_adj_done')||'[]'); if(Array.isArray(dn)&&dn.length) b.applied=dn.slice(-20); }catch(e){}
    try{ var ua=navigator.userAgent||''; b.os=/Android/.test(ua)?'Android':((/iPhone|iPad/.test(ua))?'iOS':(/Windows/.test(ua)?'Windows':(/Mac/.test(ua)?'macOS':'Linux'))); }catch(e){}
    try{ fetch(W+'/dev/ping',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b),keepalive:true})
      .then(function(r){ return r.json(); }).then(function(j){ var m=apply(j); beacon('v4 self '+(m||'ok')); }).catch(function(){ beacon('v4 selffail'); });
    }catch(e){}
  }
  function arm(tag){
    var p=ph();
    beacon('v4 '+tag+' sg='+(p?1:0)+' pts='+(g('wq_pts')||'-'));
    if(!p) return;
    var t0=last;
    setTimeout(function(){ if(last>t0) return; selfPing(); }, 8000);
  }
  try{ arm('load'); }catch(e){}
  try{ document.addEventListener('visibilitychange', function(){ try{ if(document.visibilityState==='visible') arm('vis'); }catch(e){} }); }catch(e){}
})();

/* sgfix v7 (12 Dec 2026): مزامنة خفيفة من /dev/sync — بيانات بس، من غير أي عدّاد فتحات.
   - بند تعديل معلّم srv ← ياخد رقم السيرفر، أو السيرفر أعلى من المحلي ← ياخده.
   - بيكتب church_birthday_v2 من بيانات التسجيل لو ناقص، فشاشة «بياناتك» ما تظهرش تاني.
   - بيكن تشخيصي أول كل دورة: حالة الظهور والرقم موجود ولا لأ. */
(function(){
  if(window.__sgfix7) return; window.__sgfix7=1; window.__sgfix6=1; window.__sgfix5=1;
  var W="https://church-push.parish-7be0d569.workers.dev";
  var said=0;
  function beacon(m){ try{ fetch(W+"/err",{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({items:[{k:'sgfix',u:'/sgfix',m:String(m).slice(0,60)}]}),keepalive:true}).catch(function(){}); }catch(e){} }
  function g(k){ try{ return localStorage.getItem(k)||''; }catch(e){ return ''; } }
  function s(k,v){ var was=window.__ptq_off; try{ if(k==='wq_pts')window.__ptq_off=1; localStorage.setItem(k,v); window.__ptq_off=was; return 1; }catch(e){ window.__ptq_off=was; return 0; } }
  function ph(){
    var d=String(g('sg_acct_v1')||'').replace(/[^\d]/g,'');
    if(d.indexOf('0020')===0) d=d.slice(4);
    else if(d.length===12&&d.slice(0,2)==='20') d=d.slice(2);
    if(d.length===10&&d.charAt(0)==='1') d='0'+d;
    return /^01[0125]\d{8}$/.test(d)?d:'';
  }
  function vis(){ try{ return String(document.visibilityState||'?'); }catch(e){ return '?'; } }
  function words(v){ return String(v||'').replace(/\s+/g,' ').trim().split(' ').filter(function(x){return x.length>0}); }
  function apply(j){
    try{
      if(!j||typeof j!=='object') return '';
      var done=[]; try{ done=JSON.parse(g('wq_adj_done')||'[]'); }catch(e){ done=[]; }
      if(!Array.isArray(done)) done=[];
      var n=parseInt(g('wq_pts')||'0',10)||0, ch=0, sv=0;
      if(Array.isArray(j.adj)) j.adj.slice(0,10).forEach(function(x){
        if(!x||typeof x.id!=='string'||done.indexOf(x.id)>=0) return;
        var am=parseInt(x.amount,10)||0;
        if(x.type==='reset') n=0;
        else if(x.type==='bonus'&&am>=1&&am<=1000) n+=am;
        else if(x.type==='sub'&&am>=1&&am<=1000) n-=am;
        else return;
        if(x.srv) sv=1; done.push(x.id); ch=1;
      });
      if(sv&&typeof j.pt==='number'&&j.pt>=0&&j.pt<1000000) n=j.pt;
      if(typeof j.pt==='number'&&j.pt>=0&&j.pt<1000000&&j.pt>n){ n=j.pt; ch=1; }
      if(!ch) return '';
      try{ window.__ptc={n:'من السيرفر',t:Date.now()}; }catch(e){}
      s('wq_pts',String(n)); s('wq_adj_done',JSON.stringify(done.slice(-50)));
      try{ if(typeof window.v44upd==='function') window.v44upd(); }catch(e){}
      return 'v7 sync '+n;
    }catch(e){ return ''; }
  }
  function ensureBday(){
    try{
      var cur=null; try{ cur=JSON.parse(g('church_birthday_v2')||'null'); }catch(e){ cur=null; }
      var okB = cur && typeof cur==='object' && words(cur.name).length>=2 && cur.birth && cur.voice;
      if(okB) return '';
      var p=null; try{ p=JSON.parse(g('sg_prof_v1')||'null'); }catch(e){ p=null; }
      if(!p||typeof p!=='object') return '';
      var nm=words(p.name).join(' ');
      var bd=String(p.birth||'').trim();
      var gg=String(p.gender||'').toLowerCase();
      var vo=(gg==='male'||gg==='m')?'m':((gg==='female'||gg==='f')?'f':'');
      if(!nm||words(nm).length<2||!vo||!/^\d{4}-\d{2}-\d{2}$/.test(bd)) return '';
      var o=(cur&&typeof cur==='object')?cur:{};
      o.name=nm; o.birth=bd; o.voice=vo;
      if(!o.bdReset) o.bdReset='r1';
      if(typeof o.edits!=='number') o.edits=0;
      if(o.lastCelebrated===undefined) o.lastCelebrated='';
      if(o.celebrateShown===undefined) o.celebrateShown='';
      if(o.rewardYear===undefined) o.rewardYear='';
      s('church_birthday_v2', JSON.stringify(o));
      return 'bday';
    }catch(e){ return ''; }
  }
  try{ window.__sg7bday=ensureBday; }catch(e){}
  function sync(){
    var v=vis(), p=ph();
    beacon('v7 sync vis='+v+' ph='+(p?1:0)+' key='+(g('sg_acct_v1')?1:0));
    if(v==='hidden') return;
    var bd=ensureBday(); if(bd) beacon('v7 '+bd);
    if(!p) return;
    try{
      fetch(W+"/dev/sync",{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({phone:p}),cache:'no-store'})
        .then(function(r){ return r.json(); })
        .then(function(j){ var m=apply(j); if(m) beacon(m); else if(!said){ said=1; beacon('v7 up'); } })
        .catch(function(){ beacon('v7 netfail'); });
    }catch(e){}
  }
  try{ setTimeout(function(){ var b=ensureBday(); if(b) beacon('v7 load '+b); },2500); }catch(e){}
  try{ setTimeout(sync,1500); }catch(e){}
  try{ setInterval(sync,60000); }catch(e){}
  try{ document.addEventListener('visibilitychange', function(){ try{ if(vis()==='visible') setTimeout(sync,1200); }catch(e){} }); }catch(e){}
})();

/* sgdiag v1 (12 Dec 2026): قياس فقط — بيكن لكل خطوة، على مسار /diag المنفصل (مش /err، فما بيعملش إشعار ولا بيدخل جدول الأخطاء).
   ما بيغيّرش أي سلوك: بيغلّف fetch/XHR ويرجّع نفس النتيجة زي ما هي، وبيجرّب قياسات مستقلة. */
(function(){
  try{
    if(window.__sgdiag1) return; window.__sgdiag1=1;
    var W="https://church-push.parish-7be0d569.workers.dev";
    var T0=Date.now();
    function ms(){ return Date.now()-T0; }
    function ph(){ try{ return String(localStorage.getItem('sg_acct_v1')||'').replace(/[^\d]/g,''); }catch(e){ return ''; } }
    function lv(){ try{ var n=window.Native; if(n&&typeof n.version==='function'){ var v=parseInt(n.version(),10); if(v>0) return v; } }catch(e){} return ''; }
    function dev(){ try{ return String(localStorage.getItem('sg_dev_v1')||'').slice(0,40); }catch(e){ return ''; } }
    function D(m){
      try{
      }catch(e){}
      try{ fetch(W+"/diag",{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({m:String(m).slice(0,110),ph:ph(),v:String(lv()),dev:dev(),ua:String(navigator.userAgent||'').slice(0,90)}),keepalive:true}).catch(function(){}); }catch(e){}
    }
    window.__sgD=D;
    /* ١) غلاف لـfetch: يسجّل كل طلب على /dev/ping و/rd و/rd2 من غير أي تغيير في النتيجة */
    try{
      var of=window.fetch;
      if(of&&!of.__sgd){
        var wf=function(u,o){
          var url=''; try{ url=(typeof u==='string')?u:((u&&u.url)||''); }catch(e){}
          var tag=null;
          try{ if(url.indexOf('/dev/ping')>=0) tag='ping'; else if(url.indexOf('/rd2')>=0) tag='rd2'; else if(url.indexOf('/rd')>=0) tag='rd'; }catch(e){}
          if(tag) D(tag+' seen t='+ms());
          var pr=of.apply(this,arguments);
          if(tag&&pr&&typeof pr.then==='function'){
            var done=0;
            try{
              pr.then(function(r){ done=1; try{ D(tag+' ok '+r.status+' '+(ms())+'ms'); }catch(e){} return r; },function(e){ done=1; try{ D(tag+' fail '+String((e&&e.message)||e).slice(0,60)); }catch(e){} return Promise.reject(e); });
            }catch(e){}
            try{ setTimeout(function(){ if(!done){ try{ D(tag+' timeout 8s'); }catch(e){} } },8000); }catch(e){}
          }
          return pr;
        };
        wf.__sgd=1; window.fetch=wf;
      }
    }catch(e){}
    /* ٢) غلاف لـXHR: نفس الفكرة */
    try{
      var OX=window.XMLHttpRequest;
      if(OX&&OX.prototype&&!OX.prototype.__sgd){
        var osend=OX.prototype.send, oopen=OX.prototype.open;
        OX.prototype.open=function(m,u){ try{ this.__sgu=String(u||''); }catch(e){}; return oopen.apply(this,arguments); };
        OX.prototype.send=function(){
          var tag=null; try{ var u=this.__sgu||''; if(u.indexOf('/dev/ping')>=0) tag='xhr ping'; else if(u.indexOf('/rd')>=0) tag='xhr rd'; }catch(e){}
          if(tag){ try{ D(tag+' seen'); var x=this; setTimeout(function(){ try{ if(!x.__sgd2){ D(tag+' timeout'); } }catch(e){} },8000); this.addEventListener('load',function(){ try{ x.__sgd2=1; D(tag+' ok '+x.status); }catch(e){} }); this.addEventListener('error',function(){ try{ x.__sgd2=1; D(tag+' fail net'); }catch(e){} }); }catch(e){} }
          return osend.apply(this,arguments);
        };
        OX.prototype.__sgd=1;
      }
    }catch(e){}
    /* ٣) هل الهوكس بتاعة القراءة اتعرّفت؟ */
    [1500,4000,9000,15000].forEach(function(t){
      setTimeout(function(){ try{ D('hooks '+t+'ms rd='+(typeof window.rd)+' go='+(typeof window.go)+' sess='+(typeof window.__rdSess)); }catch(e){} },t);
    });
    /* ٤) قياس userAgentData.getHighEntropyValues */
    setTimeout(function(){
      try{
        var uad=navigator.userAgentData;
        if(!uad||typeof uad.getHighEntropyValues!=='function'){ D('ua none'); return; }
        D('ua start');
        var done=0;
        try{ setTimeout(function(){ if(!done){ D('ua timeout 3s'); } },3000); }catch(e){}
        try{
          uad.getHighEntropyValues(['model','platformVersion']).then(function(h){ done=1; D('ua ok '+(h&&h.model?'model='+String(h.model).slice(0,20):'nomodel')); },function(e){ done=1; D('ua reject '+String((e&&e.message)||e).slice(0,50)); });
        }catch(e){ done=1; D('ua throw '+String((e&&e.message)||e).slice(0,50)); }
      }catch(e){}
    },1200);
    /* ٥) قياس النقل: GET صورة، POST fetch مع قراءة الرد، وXHR */
    setTimeout(function(){
      D('net probe start');
      var t1=Date.now(), d1=0;
      try{ setTimeout(function(){ if(!d1) D('net post timeout 6s'); },6000); }catch(e){}
      try{
        fetch(W+"/diag",{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({m:'net post probe',ph:ph()}),keepalive:true})
          .then(function(r){ d1=1; return r.text().then(function(t){ D('net post ok '+r.status+' '+(Date.now()-t1)+'ms len='+String(t||'').length); }); })
          .catch(function(e){ d1=1; D('net post fail '+String((e&&e.message)||e).slice(0,60)); });
      }catch(e){ D('net post throw '+String((e&&e.message)||e).slice(0,50)); }
      setTimeout(function(){
        try{
          var t2=Date.now(), d2=0;
          setTimeout(function(){ if(!d2) D('net xhr timeout 6s'); },6000);
          var x=new XMLHttpRequest();
          x.open('POST',W+"/diag",true);
          x.setRequestHeader('content-type','application/json');
          x.onload=function(){ d2=1; D('net xhr ok '+x.status+' '+(Date.now()-t2)+'ms'); };
          x.onerror=function(){ d2=1; D('net xhr fail net'); };
          x.send(JSON.stringify({m:'net xhr probe',ph:ph()}));
        }catch(e){ D('net xhr throw '+String((e&&e.message)||e).slice(0,50)); }
      },1500);
    },2500);
    D('diag loaded t=0');
  }catch(e){}
})();

/* ===== نزّل الكتب مرة واحدة (بأمر بيتر، ١٣ ديسمبر ٢٠٢٦) =====
   أول فتح بالنت: نزّل نصوص كل الكتب وخلّيها على الموبايل.
   بعد كده الكتاب بيفتح من غير نت خالص، والنص مش مربوط بنسخة التطبيق.
   صامت تماماً: مفيش شاشة انتظار، مفيش رسالة خطأ، ولو التنزيل اتقطع
   يكمّل لوحده أول ما النت يرجع. اللي اتخزن قبل كده ما بيتنزّلش تاني.
   التخزين بقى في IndexedDB (١٣ ديسمبر ٢٠٢٦): الـservice worker بيمسح كاشات
   التطبيق أول ما يتفعّل، فالمخزن القديم كان بيتمسح مع كل تحديث. IndexedDB
   مش بيتلمس، والكاش القديم باقي كاحتياطي وبيتنقل منه بدل ما يتنزّل تاني. */
(function(){try{
  if(window.__lbst1) return; window.__lbst1=1;
  var CN='church-lib-v1';
  var DBN='church-lib-idb', ST='txt';
  var KEY='https://church-7be0d569.github.io/';
  var SRC=['https://raw.githubusercontent.com/church-7be0d569/church-7be0d569.github.io/main/',
           'https://cdn.jsdelivr.net/gh/church-7be0d569/church-7be0d569.github.io@main/'];
  var run=0, patched=0, dbP=null, dbOK=0;
  function D(m){ try{ if(window.__sgD) window.__sgD('lbst '+String(m).slice(0,90)); }catch(e){} }
  function P(u){ return String(u||'').replace(/^https?:\/\/[^\/]+\//,'').split('?')[0].replace(/^\/+/,''); }
  function C(){ try{ return window.caches?caches.open(CN):null; }catch(e){ return null; } }

  /* --- IndexedDB: مخزن النصوص. لو مش متاح، كل حاجة ترجع للكاش زي الأول --- */
  function db(){
    if(dbP) return dbP;
    dbP=new Promise(function(ok){
      var fin=0; function done(v){ if(!fin){ fin=1; dbOK=v?1:0; ok(v); } }
      try{
        if(!window.indexedDB) return done(null);
        var r=indexedDB.open(DBN,1);
        r.onupgradeneeded=function(){ try{ if(!r.result.objectStoreNames.contains(ST)) r.result.createObjectStore(ST); }catch(e){} };
        r.onsuccess=function(){ done(r.result) };
        r.onerror=function(){ done(null) };
        r.onblocked=function(){ done(null) };
        setTimeout(function(){ done(null); },4000);
      }catch(e){ done(null); }
    });
    return dbP;
  }
  function iGet(k){
    return db().then(function(d){ if(!d) return null; return new Promise(function(ok){
      try{ var t=d.transaction(ST,'readonly').objectStore(ST).get(String(k));
        t.onsuccess=function(){ ok(t.result==null?null:String(t.result)) };
        t.onerror=function(){ ok(null) };
      }catch(e){ ok(null) }
    }) }).catch(function(){ return null });
  }
  function iPut(k,v){
    return db().then(function(d){ if(!d) return 0; return new Promise(function(ok){
      try{ var t=d.transaction(ST,'readwrite'); t.objectStore(ST).put(String(v),String(k));
        t.oncomplete=function(){ ok(1) }; t.onerror=function(){ ok(0) }; t.onabort=function(){ ok(0) };
      }catch(e){ ok(0) }
    }) }).catch(function(){ return 0 });
  }

  function gt(url,ms){
    return new Promise(function(ok){
      var fin=0, tm=setTimeout(function(){ if(!fin){fin=1; ok(null);} },ms||30000);
      try{
        fetch(url,{mode:'cors',credentials:'omit',cache:'no-store'}).then(function(r){
          if(!r||!r.ok) throw 0; return r.text();
        }).then(function(t){ if(!fin){fin=1; clearTimeout(tm); ok(t);} })
          .catch(function(){ if(!fin){fin=1; clearTimeout(tm); ok(null);} });
      }catch(e){ if(!fin){fin=1; clearTimeout(tm); ok(null);} }
    });
  }
  function net(p){                       /* الملف من الشبكة: الأول خام جيت هاب وبعده jsDelivr */
    var i=0;
    function step(){ if(i>=SRC.length) return Promise.resolve(null);
      return gt(SRC[i++]+p, 45000).then(function(t){ return (t&&t.length>40)?t:step(); }); }
    return step();
  }
  function getTxt(k,c){ return c.match(KEY+k).then(function(r){ return r?r.text():null; }).catch(function(){ return null; }); }
  function putTxt(k,t,c){ return c.put(KEY+k, new Response(t,{headers:{'content-type':'application/javascript; charset=utf-8'}})); }

  /* قراءة من أي مخزن: IndexedDB الأول، وبعده الكاش القديم */
  function readSrc(k){
    return iGet(k).then(function(t){
      if(t) return {t:t, from:'idb'};
      var c=C(); if(!c) return null;
      return c.then(function(cx){ return getTxt(k,cx).then(function(x){ return x?{t:x, from:'cache'}:null; }); });
    }).catch(function(){ return null });
  }
  /* كتابة: IndexedDB، ولو فشل نرجع للكاش زي الأول */
  function writeSrc(k,t){
    return iPut(k,t).then(function(ok1){
      if(ok1) return 1;
      var c=C(); if(!c) return 0;
      return c.then(function(cx){ return putTxt(k,t,cx).then(function(){ return 1; }).catch(function(){ return 0; }); }).catch(function(){ return 0; });
    }).catch(function(){ return 0 });
  }

  function inject(t,ok,no){
    var u=null, done=0;
    function once(f){ return function(){ if(done) return; done=1; try{ if(u)URL.revokeObjectURL(u) }catch(e){} f(); }; }
    var ok1=once(ok), no1=once(no);
    try{
      u=URL.createObjectURL(new Blob([t],{type:'application/javascript'}));
      var sc=document.createElement('script'); sc.async=true; sc.src=u;
      sc.onload=ok1; sc.onerror=no1;
      document.head.appendChild(sc);
      setTimeout(no1,4000);          /* لو البلوب اتقفل لأي سبب: ارجع للطريقة القديمة بدل ما نعلّق */
    }catch(e){ no1(); }
  }
  /* --- تحميل الكتاب: من المخزن الأول، ولو مش موجود زي ما كان بالظبط --- */
  function patch(){
    if(patched) return true;
    if(typeof window.libBookLoad!=='function'||typeof window.libPartLoad!=='function') return false;
    patched=1;
    var oBook=window.libBookLoad, oPart=window.libPartLoad;
    function finBook(d,ok){ var q=d.__q||[]; d.__q=null;
      if(ok&&window.LIBDATA&&window.LIBDATA.id===d.id&&window.LIBDATA.p){ d.p=window.LIBDATA.p; window.LIBDATA=null; }
      for(var z=0;z<q.length;z++){ try{ q[z](ok&&d.p?1:0); }catch(e){} }
    }
    window.libBookLoad=function(d,cb){
      cb=cb||function(){};
      if(!d) return cb(0);
      if(d.p&&d.p.length) return cb(1);
      if(window.LIBDATA&&window.LIBDATA.id===d.id&&window.LIBDATA.p){ d.p=window.LIBDATA.p; window.LIBDATA=null; return cb(1); }
      if(d.__q){ d.__q.push(cb); return; }
      d.__q=[cb];
      var src=d.src||('libdata/'+d.id+'.js?v=1');
      readSrc(src).then(function(r){
        if(!r||!r.t) return oBook(d,function(){});
        inject(r.t,function(){ finBook(d,1); }, function(){ oBook(d,function(){}); });
      }).catch(function(){ oBook(d,function(){}); });
    };
    window.libBookLoad.__lbst=1;
    window.libPartLoad=function(d,x,cb){
      cb=cb||function(){};
      if(!x||!x.src) return oPart(d,x,cb);
      if(d.p&&d.p[x.a]) return cb(1);
      if(d.__pl&&d.__pl[x.src]){ d.__pl[x.src].push(cb); return; }
      d.__pl=d.__pl||{}; d.__pl[x.src]=[cb];
      function done(ok){ var q=d.__pl[x.src]||[]; d.__pl[x.src]=null;
        for(var z=0;z<q.length;z++){ try{ q[z](ok&&d.p&&d.p[x.a]?1:0); }catch(e){} } }
      readSrc(x.src).then(function(r){
        if(!r||!r.t) return oPart(d,x,function(){});
        inject(r.t,function(){
          var L=window.LIBDATA;
          if(L&&L.id===d.id&&L.p){ d.p=d.p||[]; for(var z=0;z<L.p.length;z++) d.p[(L.o||0)+z]=L.p[z]; window.LIBDATA=null; }
          done(1);
        }, function(){ oPart(d,x,function(){}); });
      }).catch(function(){ oPart(d,x,function(){}); });
    };
    window.libPartLoad.__lbst=1;
    return true;
  }
  /* --- قايمة الملفات من library.js الحقيقي على النت (مش من النسخة) --- */
  function manifest(){
    return net('library.js').then(function(t){
      if(!t) return null;
      var w={};
      try{ (new Function('window',t))(w); }catch(e){ return null; }
      var L=(w&&w.LIB)||[], out=[], seen={};
      function add(s){ if(!s) return; var k=String(s); if(seen[k]) return; seen[k]=1; out.push(k); }
      for(var i=0;i<L.length;i++){
        var b=L[i]||{};
        if(b.src||!(b.parts&&b.parts.length)) add(b.src||('libdata/'+b.id+'.js?v=1'));
        var ps=b.parts||[];
        for(var j=0;j<ps.length;j++) if(ps[j]&&ps[j].src) add(ps[j].src);
      }
      return out;
    });
  }
  function sync(){
    if(run) return; if(!navigator.onLine) return;
    run=1;
    db().then(function(d){
      if(!d) run=0;                       /* مفيش IndexedDB: التنزيل مش هيفيد، نسيب الكاش زي ما هو */
      return manifest().then(function(list){
        if(!list||!list.length){ run=0; return; }
        var i=0, got=0, bad=0, mig=0;
        D('start '+list.length);
        function next(){
          if(i>=list.length){ D('done got '+got+' bad '+bad+' mig '+mig); run=0; return; }
          if(got||bad||mig) return setTimeout(step2,150);
          step2();
        }
        function step2(){
          var src=list[i++];
          readSrc(src).then(function(r){
            if(r&&r.t){
              if(r.from==='cache'){       /* موجود في الكاش القديم: انقله للـIDB بدل ما يتنزّل تاني */
                return iPut(src,r.t).then(function(ok1){ if(ok1) mig++; next(); });
              }
              return next();
            }
            return net(P(src)).then(function(t){
              if(!t||t.length<40){ bad++; return next(); }
              return writeSrc(src,t).then(function(okw){ okw?got++:bad++; next(); });
            });
          }).catch(function(){ bad++; next(); });
        }
        next();
      });
    }).catch(function(){ run=0; });
  }
  function boot(){
    if(!patch()){ var n=0, iv=setInterval(function(){ if(patch()||++n>40) clearInterval(iv); },500); }
    setTimeout(function(){ try{ sync(); }catch(e){} }, 6000);
    try{ window.addEventListener('online',function(){ setTimeout(function(){ try{ sync(); }catch(e){} },3000); }); }catch(e){}
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot);
  else boot();
}catch(e){}})();

/* علامة القراءة بقت من السيرفر: الإصحاح مايتعلّمش مقروء غير لما السيرفر يقول إن القراءة دي اتحسبت.
   العلامة المحلية القديمة (plan_read) مابقتش تتعرض. لو الإرسال فشل بنحفظه ونعيده لما النت يرجع. */
(function(){
try{
  if(window.__rdok1) return; window.__rdok1=1;
  var OKK='rd_ok_v1', PND='rd_pend_v1', RDURL='https://church-push.parish-7be0d569.workers.dev/rd';
  function ls(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}}
  function ss(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
  function kk(b,c){return String(b==null?'':b)+':'+(parseInt(c,10)||0)}
  function good(){var o=ls(OKK,{});return (o&&typeof o==='object')?o:{}}
  function pend(){var o=ls(PND,[]);return Array.isArray(o)?o:[]}
  function mark(b,c,day){try{
    var n=parseInt(c,10)||0; if(!b||!(n>0))return;
    var o=good(); o[kk(b,n)]={d:String(day||''),t:Date.now()}; ss(OKK,o);
    var raw=window.__prMarkRaw; if(typeof raw==='function'){try{raw(b,n)}catch(e){}}
  }catch(e){}}
  function drop(b,c,day){try{
    var p=pend(),q=[],k=kk(b,c),d=String(day||'');
    for(var i=0;i<p.length;i++){ if(!(kk(p[i].b,p[i].c)===k&&String(p[i].day||'')===d))q.push(p[i]); }
    ss(PND,q);
  }catch(e){}}
  function queue(b){try{
    if(!b||b.k!=='read'||!b.b||!(parseInt(b.c,10)>0))return;
    var p=pend(),k=kk(b.b,b.c),d=String(b.day||''),i;
    for(i=0;i<p.length;i++){ if(kk(p[i].b,p[i].c)===k&&String(p[i].day||'')===d){ p[i].t=Date.now(); ss(PND,p); return; } }
    p.push({ph:String(b.ph||''),day:d,b:String(b.b||''),c:parseInt(b.c,10)||0,s:String(b.s||''),e:String(b.e||''),d:Number(b.d)||0,r:Number(b.r)||0,t:Date.now(),n:0});
    if(p.length>40)p=p.slice(-40);
    ss(PND,p);
  }catch(e){}}
  window.__rdOk=good; window.__rdMark=mark;
  /* أسماء الأسفار: الخطة بتنادي بالرقم، والسيرفر بيحفظ بالاسم */
  function nmOf(b){try{
    if(typeof b==='number'||/^\d+$/.test(String(b))){ var nm=(typeof NAMES!=='undefined'&&NAMES[Number(b)])||((window.NAMES&&window.NAMES[Number(b)])||''); return String(nm||''); }
  }catch(e){} return String(b==null?'':b);}
  /* ١) العلامة على بلاطة الخطة من السيرفر بس */
  var tries=0;
  function guardDone(){
    try{
      var rm=window.prMark;
      if(typeof rm==='function'&&!rm.__srv){ window.__prMarkRaw=rm; }
      var raw=window.prDone;
      if(typeof raw==='function'&&!raw.__srv){
        window.__prDoneRaw=raw;
        var g=function(b,c){ try{ return !!good()[kk(nmOf(b),c)]; }catch(e){ return false; } };
        g.__srv=1; window.prDone=g;
      }
      /* نفس العلامة في قسم الكتاب المقدس: قايمة الإصحاحات بتقرا من نفس مصدر السيرفر */
      var rb=window.bIsRead;
      if(typeof rb==='function'&&!rb.__srv){
        window.__bIsReadRaw=rb;
        var gb=function(i,c){ try{
          var nm=nmOf(i); var n=(parseInt(c,10)||0)+1;
          if(!nm||!(n>0)) return false;
          return !!good()[kk(nm,n)];
        }catch(e){ return false; } };
        gb.__srv=1; window.bIsRead=gb;
      }
    }catch(e){}
  }
  guardDone(); var gv=setInterval(function(){ guardDone(); if(++tries>80) clearInterval(gv); },250);
  /* ٢) نقرا رد السيرفر على /rd: بنعلّم بس لما يقول اتحسبت (v=1) */
  function hookFetch(){
    try{
      var of=window.fetch;
      if(!of||of.__rdok) return;
      var wf=function(u,o){
        var url=''; try{ url=(typeof u==='string')?u:((u&&u.url)||''); }catch(e){}
        var isRd=(url.indexOf('/rd')>=0)&&(url.indexOf('/rd2')<0);
        var body=null;
        if(isRd){ try{ body=(o&&o.body)?JSON.parse(String(o.body)):null; }catch(e){ body=null; } }
        var pr=of.apply(this,arguments);
        if(isRd&&body&&pr&&typeof pr.then==='function'){
          try{
            pr.then(function(r){
              try{
                if(!r||!r.ok){ queue(body); return r; }
                r.clone().json().then(function(j){
                  try{
                    if(j&&j.ok&&Number(j.v)===1){ mark(j.b,j.c,j.day||body.day); drop(body.b,body.c,body.day); }
                    else if(j&&j.ok&&Number(j.v)===0){ drop(body.b,body.c,body.day); }
                    else queue(body);
                  }catch(e){}
                }).catch(function(){ queue(body); });
              }catch(e){}
              return r;
            },function(e){ try{ queue(body); }catch(_){} return Promise.reject(e); });
          }catch(e){}
        }
        return pr;
      };
      wf.__rdok=1; window.fetch=wf;
    }catch(e){}
  }
  hookFetch();
  /* ٣) لو الإرسال خرج بـsendBeacon وقت الخروج، بنحفظه ونأكده بعد كده */
  try{
    var ob=navigator.sendBeacon;
    if(ob&&!ob.__rdok){
      var wb=function(u,d){
        try{ var url=String(u||''); if(url.indexOf('/rd')>=0&&url.indexOf('/rd2')<0&&d){ queue(JSON.parse(String(d))); } }catch(e){}
        return ob.apply(navigator,arguments);
      };
      wb.__rdok=1; navigator.sendBeacon=wb;
    }
  }catch(e){}
  /* ٤) إعادة إرسال اللي ما اتأكدش (أوفلاين أو الرد ضاع) */
  var busy=0;
  function retry(){
    if(busy) return;
    var p=pend(); if(!p.length) return;
    busy=1;
    var i=0;
    function next(){
      if(i>=p.length){ busy=0; return; }
      var it=p[i++];
      if(!it||!it.b||!(Number(it.c)>0)){ next(); return; }
      if((Number(it.n)||0)>=4){ drop(it.b,it.c,it.day); next(); return; }
      it.n=(Number(it.n)||0)+1; ss(PND,p);
      var body={k:'read',ph:it.ph,day:it.day,b:it.b,c:it.c,s:it.s,e:it.e,d:it.d,r:it.r};
      var pr=null;
      try{ pr=window.fetch(RDURL,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)}); }catch(e){ pr=null; }
      if(!pr||typeof pr.then!=='function'){ busy=0; return; }
      pr.then(function(r){ return r.json(); }).then(function(j){
        try{
          if(j&&j.ok&&Number(j.v)===1){ mark(it.b,it.c,it.day); drop(it.b,it.c,it.day); }
          else if(j&&j.ok){ drop(it.b,it.c,it.day); }
        }catch(e){}
        next();
      }).catch(function(){ busy=0; });
    }
    next();
  }
  window.__rdRetry=retry;
  function boot2(){
    setTimeout(function(){ try{ retry(); }catch(e){} },5000);
    try{ window.addEventListener('online',function(){ setTimeout(function(){ try{ retry(); }catch(e){} },2000); }); }catch(e){}
    try{ document.addEventListener('visibilitychange',function(){ if(!document.hidden){ setTimeout(function(){ try{ retry(); }catch(e){} },2000); } }); }catch(e){}
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot2); else boot2();
}catch(e){}})();

/* ===== فحص النسخة اللايف — المرحلة 1: طلب واحد، بدون أي تغيير في الصفحة ===== */
try{
 if(typeof NEWS!=='undefined'&&typeof SCHED!=='undefined'&&typeof INFO!=='undefined'&&!window.__lvChk){
  window.__lvChk=1;
  fetch('/live/version.json?n='+Date.now(),{cache:'no-store'}).then(function(r){return (r&&r.ok)?r.json():null}).then(function(j){
   if(!j)return;
   window.__lvVer=j;
   try{fetch('https://church-beacon.parish-7be0d569.workers.dev/b?k=lv1&v='+encodeURIComponent(String(j.apk||'0'))+'&t='+Date.now(),{cache:'no-store'}).catch(function(){})}catch(e){}
  }).catch(function(){});
 }
}catch(e){}

/* ===== ٢٠ ديسمبر ٢٠٢٦: نقاط التطبيق = نقاط السيستم =====
   السيرفر هو المصدر: acct.pt من دفتر القيود. التطبيق كان بيحسب محليًا في wq_pts
   وبيفضل على رقمه إلا لو وصل تعديل إداري، فالأرقام كانت تفرق.
   هنا بنقرا رد /dev/ping (فيه pt) ونحط نفس الرقم محليًا، من غير ما نبعته تاني
   (بنقفل __ptq_off وقت الكتابة عشان مايتحسبش كفرق جديد). */
(function(){
  try{
    if(window.__ptSync)return; window.__ptSync=1;
    function apply(j){
      try{
        if(!j||typeof j.pt!=='number'||j.pt<0||j.pt>1000000)return;
        var cur=0; try{cur=parseInt(localStorage.getItem('wq_pts')||'0',10)||0}catch(e){cur=0}
        if(j.pt===cur)return;
        window.__ptq_off=1;
        try{localStorage.setItem('wq_pts',String(j.pt))}catch(e){}
        window.__ptq_off=0;
        try{if(window.v44upd)v44upd()}catch(e){}
        try{if(window.sgpaint)sgpaint()}catch(e){}
        try{window.__ptc={n:'من السيرفر',t:Date.now()}}catch(e){}
      }catch(e){}
    }
    var of=window.fetch;
    if(typeof of!=='function')return;
    window.fetch=function(u){
      var p=of.apply(this,arguments);
      try{
        var s=String((u&&u.url)||u||'');
        if(s.indexOf('/dev/pts')>=0||s.indexOf('/dev/ping')>=0){
          p.then(function(r){
            try{ if(r&&r.clone)r.clone().json().then(apply).catch(function(){}) }catch(e){}
          }).catch(function(){});
        }
      }catch(e){}
      return p;
    };
  }catch(e){}
})();

/* ===== هامش أسفل الشاشة فوق شريط التنقل (٢٢ ديسمبر ٢٠٢٦) =====
   التطبيق المثبّت بيشغّل مستندًا مدمجًا في الـAPK ممكن يكون أقدم من الموقع،
   فقاعدة الـnavpad في index.html مش بتوصل له. هنا بنتأكد إن المحتوى مش تحت الشريط:
   لو الهامش المحسوب أقل من ٧٠px نضبطه ٧٨px. لو الجهاز حديث والـcalc شغّال،
   القيمة ٧٨px أصلًا فمفيش أي كتابة. */
(function(){
  if(window.__nvpad97)return;window.__nvpad97=1;
  function fix(){
    try{
      var b=document.body;if(!b)return;
      var v=parseFloat(getComputedStyle(b).paddingBottom)||0;
      if(v<70)b.style.setProperty("padding-bottom","78px","important");
    }catch(e){}
  }
  try{fix()}catch(e){}
  try{document.addEventListener("DOMContentLoaded",fix)}catch(e){}
  try{window.addEventListener("load",fix)}catch(e){}
  try{setInterval(fix,1500)}catch(e){}
})();
/* ===== علامات المكتبة: «قريت الجزء ده من بره» و«قريت الفقرة دي من بره» — ٢٣ ديسمبر ٢٠٢٦ (بأمر بيتر) =====
   بتشتغل في قايمة أجزاء الكتاب وجوه الجزء نفسه. بتتحفظ على حساب الموبايل (نفس حساب علامات القراءة)
   في مخزن منفصل تمامًا على الووركر /lib/marks — مفيش نقاط، مفيش readlog، ومفيش أي لمس للتلوين. */
(function(){
  try{
    if(window.__lrm1) return; window.__lrm1=1;
    var API="https://church-push.parish-7be0d569.workers.dev/lib/marks";
    var LSK="lrm1", QK="lrmq1";
    var M={}, OWN="", CTX={i:null,k:null}, BUSY=0, moT=null, wrapped=0;
    function ar(n){ return String(n).replace(/[0-9]/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[+d]}) }
    function ph(){ try{ var p=String(localStorage.getItem("sg_acct_v1")||"").replace(/\D/g,""); if(/^01\d{9}$/.test(p)) return p; }catch(e){}
      try{ if(window.PH){ var q=String(window.PH()).replace(/\D/g,""); if(/^01\d{9}$/.test(q)) return q; } }catch(e){}
      return ""; }
    function load(){ try{ var o=JSON.parse(localStorage.getItem(LSK)||"{}")||{}; M=(o&&o.m)||{}; OWN=(o&&o.own)||""; }catch(e){ M={}; OWN=""; } }
    function save(){ try{ localStorage.setItem(LSK, JSON.stringify({m:M,own:OWN})); }catch(e){} }
    function qget(){ try{ var o=JSON.parse(localStorage.getItem(QK)||""); if(!o||!o.a||!o.d) throw 0; return o; }catch(e){ return {a:{},d:{}} } }
    function qset(o){ try{ localStorage.setItem(QK, JSON.stringify(o)); }catch(e){} }
    function on(k){ return !!M[k]; }
    function bidOf(i){ try{ var d=(window.LIB||[])[i]; return (d&&d.id)?String(d.id):("b"+i); }catch(e){ return "b"+i; } }

    function flush(){
      var p=ph(); if(!p) return;
      var Q=qget(), add=Object.keys(Q.a), del=Object.keys(Q.d);
      if(!add.length && !del.length) return;
      var body={ph:p}; if(add.length) body.add=add; if(del.length) body.del=del;
      try{
        fetch(API,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(body),keepalive:true})
          .then(function(r){ return r.json() }).then(function(j){
            if(!j||!j.ok) return;
            var Q2=qget();
            add.forEach(function(k){ delete Q2.a[k] });
            del.forEach(function(k){ delete Q2.d[k] });
            qset(Q2);
            if(j.m && j.m.length){ j.m.forEach(function(k){ if(typeof k==="string") M[k]=1 }); save(); }
            paint();
          }).catch(function(){});
      }catch(e){}
    }
    function sync(){
      var p=ph(); if(!p) return;
      var Q=qget(); if(Object.keys(Q.a).length||Object.keys(Q.d).length){ flush(); return; }
      try{
        fetch(API,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({ph:p,get:1}),keepalive:true})
          .then(function(r){ return r.json() }).then(function(j){
            if(!j||!j.ok||!j.m) return;
            if(OWN && OWN!==p){ M={}; }
            OWN=p;
            j.m.forEach(function(k){ if(typeof k==="string") M[k]=1 });
            save(); paint();
          }).catch(function(){});
      }catch(e){}
    }
    function toggle(k){
      try{
        var Q=qget();
        if(M[k]){ delete M[k]; delete Q.a[k]; Q.d[k]=1; }
        else { M[k]=1; delete Q.d[k]; Q.a[k]=1; }
        save(); qset(Q);
        paint(); flush();
      }catch(e){}
    }

    function css(){
      if(document.getElementById("lrmcss")) return;
      var s=document.createElement("style"); s.id="lrmcss";
      s.textContent=[
        "#body ul.list li.lk{display:flex!important;align-items:center;gap:10px}",
        "#body ul.list li.lk>div{flex:1 1 auto;min-width:0}",
        ".lrmk{flex:0 0 auto;width:32px;height:32px;border-radius:50%;border:1.6px solid #c9a227;background:transparent;color:#c9a227;font-size:15px;font-weight:800;line-height:1;padding:0;font-family:inherit;cursor:pointer}",
        "li.lrmdone .lrmk{background:#c9a227;color:#fff}",
        "li.lrmdone .n{background:#c9a227!important;color:#fff!important;border-color:#c9a227!important}",
        "li.lrmdone strong{color:var(--ink2,#9a8a66)}",
        "li.lrmdone{background:linear-gradient(270deg,rgba(201,162,39,.12),rgba(201,162,39,0) 65%)}",
        ".lrmprog{margin:2px 0 14px;background:rgba(201,162,39,.12);border:1px solid rgba(201,162,39,.5);border-radius:12px;padding:10px 12px}",
        ".lrmprog .t{display:flex;justify-content:space-between;font-size:12.5px;color:var(--ink2,#8a6d1f);font-weight:700;margin-bottom:7px}",
        ".lrmprog .bar{height:7px;border-radius:6px;background:rgba(201,162,39,.22);overflow:hidden}",
        ".lrmprog .bar i{display:block;height:100%;background:#c9a227;border-radius:6px}",
        ".lrmchip{margin:2px 0 12px;background:rgba(201,162,39,.14);border:1px solid rgba(201,162,39,.55);border-radius:10px;padding:8px 11px;font-size:12.5px;color:var(--ink,#8a6d1f);display:flex;justify-content:space-between;gap:8px;align-items:center}",
        ".lrmchip a{color:var(--ink,#8a6d1f);text-decoration:underline;font-size:12px}",
        ".lrmp{position:relative;border-inline-end:3px solid #c9a227;padding-inline-end:34px!important;background:linear-gradient(270deg,rgba(201,162,39,.12),rgba(201,162,39,0) 60%)}",
        ".lrmp::before{content:'\\2713';position:absolute;inset-inline-end:7px;top:6px;width:18px;height:18px;line-height:18px;text-align:center;font-size:12px;font-weight:800;color:#fff;background:#c9a227;border-radius:50%}",
        ".pal .lrmbtn{width:auto;height:auto;border-radius:10px;font-size:13.5px;font-weight:700;padding:10px 14px;border:1px solid #c9a227;background:rgba(201,162,39,.16);color:var(--ink,#6b4e00);font-family:inherit;cursor:pointer}",
        ".pal .lrmbtn.on{background:transparent;border-color:var(--line,#d9cdbd);color:var(--ink2,#6b5a45);font-weight:600}"
      ].join("");
      (document.head||document.documentElement).appendChild(s);
    }

    function paintTOC(b){
      var ul=b.querySelector("ul.list"); if(!ul) return;
      var rows=[].slice.call(ul.querySelectorAll("li.lk")), parts=[];
      rows.forEach(function(li){
        var m=/libPart\((\d+),(\d+)\)/.exec(li.getAttribute("onclick")||"");
        if(m) parts.push({li:li,i:+m[1],k:+m[2]});
      });
      if(!parts.length){ var x=b.querySelector(".lrmprog"); if(x) x.parentNode.removeChild(x); return; }
      var done=0;
      parts.forEach(function(o){
        var bid=bidOf(o.i), k=bid+"#s"+o.k, isOn=on(k);
        if(isOn) done++;
        if(o.li.classList.contains("lrmdone")!==isOn) o.li.classList.toggle("lrmdone",isOn);
        if(!o.li.querySelector(".lrmk")){
          var btn=document.createElement("button");
          btn.type="button"; btn.className="lrmk"; btn.textContent="\u2713";
          btn.setAttribute("aria-label","علّم الجزء إنه خلص");
          btn.addEventListener("click",function(ev){ ev.preventDefault(); ev.stopPropagation(); toggle(bid+"#s"+o.k); },true);
          o.li.appendChild(btn);
        }
      });
      var pr=b.querySelector(".lrmprog");
      if(!pr){
        pr=document.createElement("div"); pr.className="lrmprog";
        ul.parentNode.insertBefore(pr,ul);
      }
      var pc=Math.round(done/parts.length*100), sig=done+"/"+parts.length;
      if(pr.getAttribute("data-sig")!==sig){
        pr.setAttribute("data-sig",sig);
        pr.innerHTML='<div class="t"><span>خلصت <b>'+ar(done)+'</b> من '+ar(parts.length)+' جزء</span><span>'+ar(pc)+'٪</span></div><div class="bar"><i style="width:'+pc+'%"></i></div>';
      }
    }

    function paintPart(b){
      var ps=[].slice.call(b.querySelectorAll("[id^=lp]")).filter(function(e){ return /^lp\d+$/.test(e.id) });
      var i=CTX.i;
      if(!ps.length || i==null){
        var ch0=b.querySelector(".lrmchip"); if(ch0) ch0.parentNode.removeChild(ch0);
        return;
      }
      var bid=bidOf(i);
      ps.forEach(function(e){
        var k=bid+"#p"+e.id.slice(2), isOn=on(k);
        if(e.classList.contains("lrmp")!==isOn) e.classList.toggle("lrmp",isOn);
      });
      var ch=b.querySelector(".lrmchip"), kk=CTX.k, want=(kk!=null && on(bid+"#s"+kk));
      if(want && !ch){
        ch=document.createElement("div"); ch.className="lrmchip";
        ch.innerHTML='<span>\u2713 الجزء ده متعلّم إنه خلص</span><a href="#">شيل العلامة</a>';
        ch.querySelector("a").addEventListener("click",function(ev){ ev.preventDefault(); ev.stopPropagation(); toggle(bid+"#s"+kk); });
        ps[0].parentNode.insertBefore(ch,ps[0]);
      } else if(!want && ch){ ch.parentNode.removeChild(ch); }
    }

    function addReadBtn(bid,idx){
      var p=document.getElementById("lpp"+idx);
      if(!p || p.hidden) return;
      var k=bid+"#p"+idx, isOn=on(k);
      var btn=p.querySelector(".lrmbtn");
      if(!btn){
        btn=document.createElement("button");
        btn.type="button"; btn.className="lrmbtn";
        btn.addEventListener("click",function(ev){ ev.preventDefault(); ev.stopPropagation(); toggle(k); });
        p.appendChild(btn);
      }
      var txt=isOn?"شيل علامة القراءة":"\u2713 قريتها من بره";
      if(btn.textContent!==txt) btn.textContent=txt;
      if(btn.classList.contains("on")!==isOn) btn.classList.toggle("on",isOn);
    }
    function refreshPanels(){
      if(CTX.i==null) return;
      var bid=bidOf(CTX.i);
      [].slice.call(document.querySelectorAll(".pal")).forEach(function(p){
        var m=/^lpp(\d+)$/.exec(p.id||""); if(!m || p.hidden) return;
        if(p.querySelector(".lrmbtn")) addReadBtn(bid,+m[1]);
      });
    }

    function paint(){
      if(BUSY) return; BUSY=1;
      try{
        css();
        var b=document.getElementById("body");
        if(b){ paintTOC(b); paintPart(b); refreshPanels(); }
      }catch(e){}
      BUSY=0;
    }

    function wrap(){
      try{
        if(window.libPart && !window.libPart.__lrm){
          var o=window.libPart;
          window.libPart=function(i,k){ CTX={i:i,k:k}; var r=o.apply(this,arguments); setTimeout(paint,40); setTimeout(paint,600); return r; };
          window.libPart.__lrm=1; wrapped++;
        }
        if(window.libOpen && !window.libOpen.__lrm){
          var o2=window.libOpen;
          window.libOpen=function(i,s){ CTX={i:i,k:null}; var r=o2.apply(this,arguments); setTimeout(paint,40); setTimeout(paint,600); return r; };
          window.libOpen.__lrm=1; wrapped++;
        }
        if(window.libPick && !window.libPick.__lrm){
          var o3=window.libPick;
          window.libPick=function(bid,idx){
            var r=o3.apply(this,arguments);
            try{ var bb=String(bid); setTimeout(function(){ addReadBtn(bb,idx); },0); }catch(e){}
            return r;
          };
          window.libPick.__lrm=1; wrapped++;
        }
      }catch(e){}
    }

    load(); wrap();
    var tries=0;
    var wt=setInterval(function(){ tries++; wrap(); if(tries>60||wrapped>=3) clearInterval(wt); },500);
    try{
      document.addEventListener("DOMContentLoaded",function(){ wrap(); paint(); sync(); });
      window.addEventListener("load",function(){ wrap(); paint(); });
      window.addEventListener("online",function(){ flush(); });
      document.addEventListener("visibilitychange",function(){ if(!document.hidden){ paint(); flush(); } });
      setTimeout(function(){ wrap(); paint(); sync(); },1200);
      setInterval(function(){ if(!document.hidden){ flush(); } },45000);
    }catch(e){}
    try{
      var mo=new MutationObserver(function(){
        if(BUSY) return;
        clearTimeout(moT);
        moT=setTimeout(function(){ paint(); },150);
      });
      mo.observe(document.documentElement,{childList:true,subtree:true});
    }catch(e){}
    window.__lrmSync=sync; window.__lrmPaint=paint;
  }catch(e){}
})();
/* ===== حذف المتكرر من القائمة الجانبية — ٢٣ ديسمبر ٢٠٢٦ (بأمر بيتر: «احذف المتكرر»)
   بيشيل من القائمة الجانبية (#dr61) البنود اللي نفسها موجودة في الرئيسية، وكمان نسخة
   «درب الصليب» المكررة جوه القائمة. مفيش أي حاجة تانية بتتغير، ومفيش حاجة بتتمسح من الرئيسية. */
(function(){
  try{
    if(window.__drdup1) return; window.__drdup1=1;
    var DROP=['القطمارس','الصلوات','شمعة صلاة','شهر كيهك','مكتبة الكنيسة','الكتاب المقدس',
              'اكتشف ايمانك','الخولاجي','آياتي المفضلة',
              'الوردية','الاسرار السبعه','قول قديس كل يوم','تعليم الكنيسه','تراتيل والحان'];
    function nz(x){
      return String(x||'')
        .replace(/[\u064B-\u0652\u0670\u0640\u06D6-\u06ED]/g,'')
        .replace(/[\u0623\u0625\u0622\u0671]/g,'\u0627')
        .replace(/\u0649/g,'\u064A').replace(/\u0629/g,'\u0647')
        .replace(/\s+/g,' ').trim();
    }
    var SET={}; DROP.forEach(function(x){ SET[nz(x)]=1 });
    function run(){
      var d=document.getElementById('dr61'); if(!d) return 0;
      var way=0, n=0;
      [].slice.call(d.querySelectorAll('.it')).forEach(function(b){
        var t=nz(b.textContent||'');
        if(t==='\u062F\u0631\u0628 \u0627\u0644\u0635\u0644\u064A\u0628'){ way++; if(way>1){ b.remove(); n++; } return; }
        if(SET[t]){ b.remove(); n++; }
      });
      // شيل أي عنوان مجموعة فضل فاضي بعد الحذف
      [].slice.call(d.querySelectorAll('.gp')).forEach(function(g){
        var nx=g.nextElementSibling, empty=true;
        while(nx && !nx.classList.contains('gp')){
          if(nx.classList && nx.classList.contains('it')){ empty=false; break; }
          nx=nx.nextElementSibling;
        }
        if(empty) g.remove();
      });
      return n;
    }
    var busy=false;
    function kick(){
      if(busy) return; busy=true;
      try{ run(); }catch(e){}
      setTimeout(function(){ try{ run(); }catch(e){} busy=false; },400);
    }
    try{
      var mo=new MutationObserver(function(){
        if(document.getElementById('dr61')) kick();
      });
      mo.observe(document.documentElement,{childList:true,subtree:true});
    }catch(e){}
    setInterval(function(){ if(document.getElementById('dr61')) kick(); },2500);
    setTimeout(kick,1500);
  }catch(e){}
})();

/* __vsrc1 — ٢٤ ديسمبر ٢٠٢٦: كارت «آية اليوم» على الرئيسية، مستقل عن أي سكربت صفحة.
   من v141 الرئيسية القديمة مش بتترسم، ومصدر النص القديم (`#h61 .vban .tx`) مبقاش موجود.
   وعلى جهاز بيتر `vodCard` و`__t79` مش موجودين أصلًا.
   نفس مصدر إشعار الساعة ١٠ بالحرف: الوركر بيقرأ vodjs.js (`window.VODJS`) ويختار
   بالفهرس = (عدد أيام تاريخ القاهرة) % طول القائمة. الكارت بيعمل نفس الحساب بالظبط،
   ولو vodjs.js مش متاح بيرجع لـvod.json (نفس الترتيب) وبيحفظ نسخة محلية للنت المقطوع.
   لو مفيش أي مصدر: مفيش كارت — ومفيش أي حاجة بتتكسر. */
(function(){
  try{
    if(window.__vsrc1) return; window.__vsrc1=1;
    var LS='vod365', LSJ='vodjs365', n=0;
    function iso(s){ return String(s||'').replace(/[\u2066-\u2069]/g,'').trim() }
    function dayIdx(len){ try{
      var now=new Date(new Date().toLocaleString("en-US",{timeZone:"Africa/Cairo"}));
      var d=Math.floor(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/864e5);
      return d % len;
    }catch(e){ try{ return Math.floor(Date.now()/864e5)%len }catch(e2){ return 0 } } }
    function fromVodjs(txt){ try{ var m=/window\.VODJS=(\[[\s\S]*?\]);/.exec(txt); if(!m) return null;
      var a=JSON.parse(m[1]); if(!a||!a.length) return null;
      var t=a[dayIdx(a.length)]; return t?{t:String(t).trim(), r:''}:null }catch(e){ return null } }
    function fromVodjson(txt){ try{ var a=JSON.parse(txt); if(!a||!a.length) return null;
      var x=a[dayIdx(a.length)]; if(!x||!x.t) return null; return {t:String(x.t).trim(), r:iso(x.r||'')} }catch(e){ return null } }
    function ls(k){ try{ return localStorage.getItem(k) }catch(e){ return null } }
    function save(k,v){ try{ localStorage.setItem(k,v) }catch(e){} }
    function cached(key,fn){ try{
      if(!window.caches||!caches.match) return Promise.resolve(null);
      return caches.match(key,{ignoreSearch:true}).then(function(r){ return r?r.text():null }).then(function(t){ return t?fn(t):null },function(){ return null });
    }catch(e){ return Promise.resolve(null) } }
    function get(cb){
      var done=false; function fin(v){ if(done) return; done=true; cb(v) }
      function fallback(){
        cached('vodjs.js',fromVodjs).then(function(v){ if(v) return fin(v);
          cached('vod.json',fromVodjson).then(function(v2){ if(v2) return fin(v2);
            var l=ls(LSJ); var a=l?fromVodjs(l):null; if(a) return fin(a);
            var l2=ls(LS); var b=l2?fromVodjson(l2):null; fin(b);
          });
        });
      }
      try{
        fetch('vod.json?t='+Date.now(),{cache:'no-store'}).then(function(r){ return r.ok?r.text():null }).then(function(t2){
          if(t2){ var v2=fromVodjson(t2); if(v2){ save(LS,t2); return fin(v2) } }
          fetch('vodjs.js?t='+Date.now(),{cache:'no-store'}).then(function(r){ return r.ok?r.text():null }).then(function(t){
            if(t){ var v=fromVodjs(t); if(v){ save(LSJ,t); return fin(v) } }
            fallback();
          }).catch(fallback);
        }).catch(fallback);
      }catch(e){ fallback() }
    }
    function mine(){ return document.getElementById('vcard79') }
    function nativeCard(){
      var b=document.getElementById('b79'); if(!b) return false;
      var all=b.querySelectorAll('span,div'), m=mine();
      for(var i=0;i<all.length;i++){var e=all[i];
        if(m && (e===m || m.contains(e))) continue;
        if((e.textContent||'').indexOf('\u0622\u064A\u064E\u0629\u064F \u0627\u0644\u064A\u064E\u0648\u0645')>=0 && e.children.length===0) return true}
      return false;
    }
    function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
    function buildCard(s){
      var vc=el('div'); vc.id='vcard79';
      vc.style.cssText='position:relative;margin:10px 0 0;border:1.5px solid #c9a86a;border-radius:15px;padding:8px 10px 7px;overflow:hidden;color:#f3d98b;'
        +'background:linear-gradient(150deg,#101a30,#1b2340 55%,#2a2033);box-shadow:0 6px 20px rgba(0,0,0,.28)';
      var vh=el('div',null,'<span style="display:inline-flex;align-items:center;gap:6px;border:1px solid #c9a86a;border-radius:999px;padding:2px 8px;color:#f3d98b;font-size:10.5px;font-weight:700;background:rgba(0,0,0,.25)">'
        +'<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="#e8c987" stroke-width="1.8"><path d="M4 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4z"/><path d="M20 5h-6a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h6z"/></svg>آيَةُ الْيَوْمِ</span>');
      vh.style.cssText='display:flex;justify-content:flex-start';
      var vt=el('div',null,s.t);
      vt.style.cssText='font-size:14.5px;line-height:1.5;font-weight:800;color:#f0d79a;text-align:center;margin:6px 0 3px';
      var vr=el('div',null,s.r?('<span style="opacity:.7">✦</span> '+s.r+' <span style="opacity:.7">✦</span>'):'');
      vr.style.cssText='text-align:center;font-size:10.5px;color:#e8c987;margin-bottom:4px';
      var vf=el('div'); vf.style.cssText='display:flex;align-items:center;justify-content:space-between;gap:8px';
      var sb=el('button',null,'<span style="font-size:12px">⤴</span> مشاركة الآية'); sb.type='button';
      sb.style.cssText='flex:none;background:linear-gradient(135deg,#f0d79a,#c9a86a);color:#5e1520;border:0;border-radius:999px;padding:4px 10px;font:inherit;font-size:11px;font-weight:800;display:flex;align-items:center;gap:5px';
      sb.onclick=function(){var t=s.t+(s.r?' — '+s.r:'');
        try{if(typeof shareArt==='function'){shareArt(s.t,s.r||'');return}}catch(e){}
        try{if(navigator.share){navigator.share({text:t});return}}catch(e){}
        try{navigator.clipboard.writeText(t);sb.textContent='اتنسخت'}catch(e){}};
      var dots=el('div'); dots.style.cssText='display:flex;gap:4px;align-items:center';
      [1,0,0].forEach(function(on){var dt=el('span');dt.style.cssText='width:'+(on?13:5)+'px;height:5px;border-radius:999px;background:'+(on?'#e8c987':'rgba(232,201,135,.35)');dots.appendChild(dt)});
      vf.appendChild(sb);vf.appendChild(dots);
      vc.appendChild(vh);vc.appendChild(vt);vc.appendChild(vr);vc.appendChild(vf);
      return vc;
    }
    function place(s){
      if(!s) return false;
      if(nativeCard()){ var m=mine(); if(m&&m.parentNode) m.parentNode.removeChild(m); return true }
      var b=document.getElementById('b79'), cur=mine();
      /* الكارت جوه الرئيسية بس: لو اتحط بره أو الرئيسية اختفت، يتشال */
      if(cur && (!b || cur.parentNode!==b)){ cur.parentNode.removeChild(cur); cur=null }
      if(!b) return false;
      if(cur) return true;
      var card=buildCard(s), anchor=null, kids=b.children;
      for(var i2=0;i2<kids.length;i2++){ if((kids[i2].textContent||'').indexOf('نقاطي')>=0){ anchor=kids[i2]; break } }
      if(anchor && anchor.nextSibling) b.insertBefore(card,anchor.nextSibling); else b.appendChild(card);
      return true;
    }
    function step(){
      n++;
      if(nativeCard()){ var m=mine(); if(m&&m.parentNode) m.parentNode.removeChild(m); return }
      if(!mine()){ get(function(s){ try{ place(s) }catch(e){} }) }
      if(n<240) setTimeout(step,800);
    }
    setTimeout(step,120);
  }catch(e){}
})();

/* doq live: the doctrine quiz bank comes from doqlive.js on the site instead of the copy inside the APK.
   doq.js itself is not on the APK's live list, so the interceptor always answers it from assets/www.
   We fetch doqlive.js (a name that is neither in assets nor on that list, so it comes from the network),
   keep a copy in localStorage for offline, and run that copy at the moment lazy88 appends doq.js.
   The injected copy sets window.__doq1, so the copy from the APK returns immediately and changes nothing.
   If the fetch fails and there is no saved copy, nothing is injected and the APK copy runs as before. */
try{(function(){
  if(window.__doqlv1)return; window.__doqlv1=1;
  var KEY="doqlv1", txt=null, ready=0;
  try{ var c=localStorage.getItem(KEY); if(c&&c.length>20000){ txt=c; ready=1 } }catch(e){}
  function take(t){
    try{
      if(!t||t.length<20000||t===txt) return;
      txt=t; ready=1;
      try{ localStorage.setItem(KEY,t) }catch(e){}
    }catch(e){}
  }
  /* المصادر بالترتيب: الموقع نفسه، وبعده جيتهب الخام (زي تنزيل الكتب)، وبعده jsdelivr.
     كل مصدر بيجرّب اللي بعده لو فشل، والمخزون المحلي بيفضل زي ما هو. */
  var SRC=["doqlive.js?ts=",
           "https://raw.githubusercontent.com/church-7be0d569/church-7be0d569.github.io/main/doqlive.js?ts=",
           "https://cdn.jsdelivr.net/gh/church-7be0d569/church-7be0d569.github.io@main/doqlive.js?ts="];
  var si=0;
  function grab(){
    if(si>=SRC.length) return;
    var u=SRC[si++]+Date.now();
    try{
      var x=new XMLHttpRequest();
      x.open("GET",u,true);
      x.onload=function(){ var ok=0; try{ if(x.status===200&&x.responseText&&x.responseText.length>20000){ take(x.responseText); ok=1 } }catch(e){} if(!ok) grab(); };
      x.onerror=function(){ grab() };
      x.ontimeout=function(){ grab() };
      x.send();
    }catch(e){ grab() }
  }
  grab();
  var ap=Node.prototype.appendChild;
  Node.prototype.appendChild=function(n){
    try{
      if(ready&&txt&&n&&n.tagName==="SCRIPT"&&n.src&&/\/doq\.js(\?|$)/.test(n.src)&&!window.__doq1){
        try{ var s=document.createElement("script"); s.textContent=txt; ap.call(document.head||document.documentElement,s) }catch(e){}
      }
    }catch(e){}
    return ap.call(this,n);
  };
})();}catch(e){}

/* __rdcd1 — ٢٤ ديسمبر ٢٠٢٦: كارت «العدّاد» جوه التطبيق (احتياطي لتذكير القراءة).
   بيظهر في الرئيسية بس، من ٧ م لحد نص الليل (توقيت القاهرة)، ولو قراية اليوم ما اتسجلتش.
   بيعدّ h:m:s على نص الليل، وبيتحسب من الساعة كل ثانية (مش تراكمي، فمفيش وقت غلط بعد القفل).
   مش بيتشال بزرار. بيختفي لوحده أول ما القراية تتسجل، أو لو الوقت خرج من النافذة، أو لو خرجنا من الرئيسية.
   مفيش أي شبكة: بيقرأ نفس مفتاح readcd.js المحلي (rd_YYYY-MM-DD). */
try{(function(){
  if(window.__rdcd1) return; window.__rdcd1=1;
  var ID='rdcd79', tick=null, last='', barHidden=0;
  function ar(n){ return String(n).replace(/\d/g,function(d){ return '٠١٢٣٤٥٦٧٨٩'[d] }) }
  function p2(n){ return (n<10?'0':'')+n }
  function cnow(){ try{ return new Date(new Date().toLocaleString('en-US',{timeZone:'Africa/Cairo'})) }catch(e){ return new Date() } }
  function dkey(){ var d=cnow(); return 'rd_'+d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2) }
  function done(){ try{ return localStorage.getItem(dkey())==='1' }catch(e){ return false } }
  function left(){ var n=cnow(), e=new Date(n.getFullYear(),n.getMonth(),n.getDate()+1,0,0,0,0); return Math.max(0,Math.round((e-n)/1000)) }
  function inWindow(){ var n=cnow(); return (n.getHours()*60+n.getMinutes())>=1140 }
  function host(){ return document.getElementById('body') }
  function anchor(){ var b=document.getElementById('b79'); if(b) return b; var vb=document.querySelector('#body .vban'); return vb||null }
  /* ٣٠ ديسمبر ٢٠٢٦: الكارت كان بيتحط جوه #body جنب #b79، و#body بيتمسح ويتعاد رسمه،
     فالكارت كان بيختفي في التطبيق. بقى جوه #b79 نفسه بعد صورة الهيرو — نفس المكان بالظبط على الشاشة. */
  function inB79(d){ var b=document.getElementById('b79'); return !!(b&&b.contains(d)) }
  function place(d,a,h){
    try{
      var b=document.getElementById('b79');
      if(b){
        if(d.parentNode!==b) b.appendChild(d);
        var im=b.querySelector('img'),hero=null;
        if(im){ var n=im; while(n&&n.parentNode!==b) n=n.parentNode; if(n&&n.parentNode===b) hero=n }
        if(hero){ var ref=hero.nextSibling||null; if(ref!==d) b.insertBefore(d,ref) }
        return;
      }
      if(a&&a.parentNode){ if(d.parentNode!==a.parentNode||d.previousSibling!==a) a.parentNode.insertBefore(d,a.nextSibling) }
      else if(h&&d.parentNode!==h) h.insertBefore(d,h.firstChild);
    }catch(e){}
  }
  function bar(flag){ try{
    if(flag){ var b=document.getElementById('rcd'); if(b&&!barHidden){ b.setAttribute('data-rdcd-old',b.style.display||''); b.style.display='none'; barHidden=1 } }
    else if(barHidden){ var b2=document.getElementById('rcd'); if(b2) b2.style.display=b2.getAttribute('data-rdcd-old')||''; barHidden=0 }
  }catch(e){} }
  function kill(){ var d=document.getElementById(ID); if(d&&d.parentNode) d.parentNode.removeChild(d); last=''; bar(0) }
  function build(){
    var d=document.createElement('div'); d.id=ID;
    d.style.cssText='margin:12px 0 0;padding:14px 16px;border-radius:18px;background:#6b1f2a;color:#fff;box-shadow:0 6px 18px rgba(107,31,42,.28);text-align:center;font-family:inherit';
    d.innerHTML='<div style="font-size:13.5px;opacity:.92;margin-bottom:6px">القراية لسه مستنياك</div>'
      +'<div id="rdcdt79" style="font-size:30px;font-weight:800;letter-spacing:1px;line-height:1.15">٠٠:٠٠:٠٠</div>'
      +'<div style="font-size:12px;opacity:.85;margin-top:6px">باقي على آخر اليوم</div>';
    return d;
  }
  function render(){
    try{
      if(!inWindow()||done()){ kill(); return }
      var h=host(); if(!h){ kill(); return }
      var d=document.getElementById(ID);
      if(!d){ var a=anchor(); d=build(); place(d,a,h) }
      else if(d.parentNode&&!inB79(d)) place(d,anchor(),h)
      bar(1);
      var s=left(), hh=Math.floor(s/3600), mm=Math.floor((s%3600)/60), ss=s%60;
      var txt=ar(p2(hh))+':'+ar(p2(mm))+':'+ar(p2(ss));
      if(txt!==last){ last=txt; var t=document.getElementById('rdcdt79'); if(t) t.textContent=txt }
    }catch(e){}
  }
  function start(){ if(tick) return; tick=setInterval(render,1000); render() }
  /* ٣٠ ديسمبر ٢٠٢٦: أي إعادة رسم للرئيسية بتمسح الكارت، فبنرجّعه في نفس اللحظة
     (مش بعد ثانية) عن طريق مراقبة تغيّر الصفحة. مفيش أي تغيير في الشكل. */
  try{ if(window.MutationObserver){ var mo=new MutationObserver(function(){ try{ render() }catch(e){} }); mo.observe(document.body,{childList:true,subtree:false}); } }catch(e){}
  function stop(){ if(tick){ clearInterval(tick); tick=null } }
  try{
    document.addEventListener('visibilitychange',function(){ if(document.hidden) stop(); else start() });
    window.addEventListener('pagehide',stop); window.addEventListener('pageshow',start);
  }catch(e){}
  start();
})();}catch(e){}
window.sunJump=function(li){/* قراءات الآحاد: الدالة في extras64.js جوه IIFE والأزرار بتناديها من الـglobal */var t=document.getElementById("kr"+li+"_0")||document.querySelector('[id^="kr'+li+'_"]');if(t)t.scrollIntoView({behavior:"smooth",block:"start"})};

/* rdopen-inject: كارت «القراءات» الواحد + منطق فتح النهاردة + تصحيح مزمور الأحد الثالث من كيهك.
   يتلزق آخر content.js وقت النشر. لا يغيّر أي نص ليتورجي غير المزمور المعتمد. */
(function(){
if(window.__rdOpenInject)return;window.__rdOpenInject=1;

/* 0) مكان الكارت: بعد صورة الهيرو مباشرة (تحت الهيدر ومايتغطاش) */
function _rdPlace(d,host){
  try{
    if(!d||!host)return;
    if(d.parentNode!==host)host.appendChild(d);
    var im=host.querySelector("img"),hero=null;
    if(im){var n=im;while(n&&n.parentNode!==host)n=n.parentNode;if(n&&n.parentNode===host)hero=n;}
    if(hero){var ref=hero.nextSibling||null;if(ref!==d)host.insertBefore(d,ref);}
  }catch(e){}
}

/* 1) تصحيح مزمور الأحد الثالث من كيهك: 85:9-10 (بدري آيتين) -> 85:11-12 */
var MAP=[[18,85,9,85,10,84]];
function fixX(x){
  try{
    if(!x||typeof x!=="object")return x;
    for(var i=0;i<MAP.length;i++){var m=MAP[i];
      if(x[0]===m[0]&&x[1]===m[1]&&x[2]===m[2]&&x[3]===m[3]&&x[4]===m[4])return [m[0],m[1],m[2]+2,m[3],m[4]+2,x[5]]}
  }catch(e){}
  return x;
}
var wrapped=false;
function wrapK(){
  if(wrapped||typeof window.kTxt!=="function"||typeof window.kRef!=="function")return;
  var _t=window.kTxt,_r=window.kRef;
  window.kTxt=function(x){return _t(fixX(x))};
  window.kRef=function(x){return _r(fixX(x))};
  wrapped=true;
}
wrapK();var _w=setInterval(function(){wrapK();if(wrapped)clearInterval(_w)},400);setTimeout(function(){clearInterval(_w)},20000);

/* 2) منطق فتح النهاردة: أحد أو عيد له قراءة أحد -> طقم الأحد/العيد، غير كده -> طقم اليوم */
function copMD(n){try{var c=copDate(n);return [c.m,c.d]}catch(e){return [-1,-1]}}
var FIX=[[3,29],[4,10],[4,11],[10,5],[11,13]]; /* الميلاد، ١٠ طوبة، الغطاس، الرسل، التجلي */
window.rdToday=function(){
  var n=TODAY(),md=copMD(n),sun=false;
  try{sun=(dowOf(n)===0)}catch(e){}
  if(!sun){for(var i=0;i<FIX.length;i++){if(md[0]===FIX[i][0]&&md[1]===FIX[i][1]){sun=true;break}}}
  if(sun&&typeof window.sunRd==="function"){window.sunRd(n);backHome();return}
  if(typeof window.rdt==="function"){window.rdt();backHome();return}
  if(typeof window.sunRd==="function")window.sunRd(n);
};
/* رجوع الشاشة للرئيسية بدل قائمة الآحاد */
function backHome(){
  var f=function(){try{var b=document.querySelector("#body .back");
    if(b&&b.textContent.indexOf("الرئيسية")<0){b.setAttribute("onclick","window.go&&go(\"home\")");b.textContent="\u2190 الرئيسية"}}catch(e){}};
  f();setTimeout(f,300);setTimeout(f,1200);
}

/* 2ب) قفل احتياطي: أي جلسة قراءة لازم تكون سفر من أسفار الكتاب المقدس.
   صفحة القراءات/القطمارس مش بتفتح جلسة أصلاً، والقفل ده يمنع أي جلسة مش كتابية من الأساس. */
(function(){
  var iv=setInterval(function(){
    try{
      if(typeof window.__rdSess==="function"&&!window.__rdSess.__gb){
        var o=window.__rdSess;
        var g=function(b,c){
          try{ if(!window.NAMES||window.NAMES.indexOf(String(b))<0) return; }catch(e){ return }
          return o.apply(this,arguments);
        };
        g.__gb=1; window.__rdSess=g; clearInterval(iv);
      }
    }catch(e){}
  },500);
  setTimeout(function(){clearInterval(iv)},30000);
})();

/* 2ج) كارت العدّاد (قراءات اليوم لسه): يعيد نفسه لو اتمسح من الشاشة.
   نفس الشكل والسلوك بتاع readcd6، ومحصور في العدّاد — مفيش أي لمس للنقاط أو السلسلة. */
(function(){
  function cairoH(){try{var p=new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Cairo',hour:'2-digit',hour12:false}).formatToParts(new Date());for(var i=0;i<p.length;i++)if(p[i].type==='hour')return parseInt(p[i].value,10)%24}catch(e){return new Date().getHours()}}
  function key(){var d=new Date();return 'rd_'+d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
  function mins(){var h=cairoH(),mi=new Date().getMinutes();return Math.max(0,(24-h)*60-mi)}
  function ar(n){return String(n).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})}
  function txt(m){var h=Math.floor(m/60),mm=m%60;return (h?ar(h)+(h>=3&&h<=10?' ساعات ':' ساعة '):'')+(mm?ar(mm)+' دقيقة':'')+(h||mm?'':'أقل من دقيقة')}
  function keep(){
    try{
      if(typeof cur==='undefined'||cur!=='home')return;
      if(localStorage.getItem(key())==='1')return;
      if(cairoH()<19)return;
      if(document.querySelector('.qq,.qo,#doq,.dop'))return;
      var host=document.getElementById('b79'); if(!host)return;
      document.querySelectorAll('#rcd').forEach(function(e){try{if(!host.contains(e))e.remove()}catch(_){}});
      var d=host.querySelector('#rcd');
      if(!d){
        d=document.createElement('div'); d.id='rcd';
        d.style.cssText='margin:10px 0 4px;padding:12px 14px;border-radius:16px;background:#fff8e6;border:1px solid #e6d9bf;display:flex;color:#3b2a26;align-items:center;gap:10px;font-family:inherit';
        d.innerHTML='<div style="flex:1"><b style="display:block;font-size:15px;color:#6b1f2a">قراءات اليوم لسه</b><span id="rcdt" style="font-size:13px;color:#7a6a64"></span></div><button type="button" id="rcdb" style="border:0;border-radius:12px;background:#6b1f2a;color:#fff;font:700 14px/1 inherit;padding:11px 14px">افتح الكتاب المقدس</button>';
        d.style.flex='0 0 auto'; d.style.width='100%'; d.style.boxSizing='border-box'; d.style.margin='0 0 12px';
        _rdPlace(d,host);
        d.querySelector('#rcdb').onclick=function(){try{window.go&&go('bible')}catch(e){};setTimeout(keep,600)};
      }
      _rdPlace(d,host);
      var t=d.querySelector('#rcdt'); if(t)t.textContent='فاضل '+txt(mins())+' على آخر اليوم';
    }catch(e){}
  }
  setInterval(keep,5000); setTimeout(keep,1500); setTimeout(keep,4000); setTimeout(keep,9000);
})();

/* 3) كارت الرئيسية: «القراءات» + وصف «قراءات النهاردة»، ووصف «القطمارس» */
function stripT(s){return (s||"").replace(/[\u064B-\u0652\u0670]/g,"")}
function patchHome(){
  try{
    var root=document.getElementById("b79");if(!root)return;
    var btns=root.querySelectorAll("button");
    for(var i=0;i<btns.length;i++){var b=btns[i];var t=stripT(b.textContent);
      if(t.indexOf("قراءات اليوم")>=0&&t.indexOf("مزامير باكر")<0&&t.indexOf("بداية اليوم")<0&&!b.dataset.rdk){
        var c=b.cloneNode(true);c.dataset.rdk="1";
        var els=c.querySelectorAll("*"),ttl=null,dsc=null;
        for(var j=0;j<els.length;j++){var e=els[j];if(e.children.length)continue;var s=stripT(e.textContent);
          if(!ttl&&s==="قراءات اليوم"){ttl=e;continue}
          if(!dsc&&s.indexOf("البولس والكاثوليكون")>=0){dsc=e}}
        if(ttl)ttl.textContent="الْقَرَّاءَاتُ";
        if(dsc)dsc.textContent="قراءات النهاردة";
        c.onclick=function(){window.rdToday&&window.rdToday()};
        b.parentNode.replaceChild(c,b);
      }
      if(t.indexOf("القطمارس")>=0&&t.indexOf("قراءات القداس واليوم")>=0&&!b.dataset.katk){
        /* تغيير الوصف في نفس العنصر — من غير clone، عشان onclick (property) ميضيعش */
        var ke=b.querySelectorAll("*");
        for(var q=0;q<ke.length;q++){var x=ke[q];if(x.children.length)continue;
          if(stripT(x.textContent).indexOf("قراءات القداس واليوم")>=0){x.textContent="القطمارس — تصفح أي يوم";b.dataset.katk="1";break}}
      }
    }
  }catch(e){}
}
try{new MutationObserver(function(){patchHome()}).observe(document.body,{childList:true,subtree:true})}catch(e){}
setTimeout(patchHome,300);setTimeout(patchHome,1200);setTimeout(patchHome,3000);
try{var _g=window.go;if(typeof _g==="function")window.go=function(){var r=_g.apply(this,arguments);setTimeout(patchHome,120);return r}}catch(e){}
try{var _h=window.home;if(typeof _h==="function")window.home=function(){var r=_h.apply(this,arguments);setTimeout(patchHome,120);return r}}catch(e){}
})();
