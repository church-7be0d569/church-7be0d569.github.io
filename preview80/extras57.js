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
