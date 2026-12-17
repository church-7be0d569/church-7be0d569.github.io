/* home79.js - الشكل الجديد للشاشة الرئيسية: غامق (كحلي/عنابي/ذهبي) وفاتح (عاجي/أبيض/عنابي/ذهبي).
   بيشتغل فوق الرئيسية الحالية (#h61) من غير ما يغير أي وجهة: الاختصارات والتنقل بيوصلوا لنفس الأماكن،
   والاسم والنقاط وآية اليوم بيفضلوا الحقيقيين من التطبيق. التبديل بيستخدم آلية المظهر الموجودة (th + applyLook). */
(function(){
  if(window.__home79)return;window.__home79=1;
  var css=document.createElement("style");css.id="home79css";
  css.textContent=
  /* خلفية الرئيسية */
  "body.h61on{background:linear-gradient(180deg,#fbf6ec 0%,#f7efe0 45%,#f3e8d5 100%)!important;min-height:100vh}"+
  "html[data-th=dark] body.h61on{background:radial-gradient(120% 60% at 50% 0%,#2a1430 0%,#141b33 45%,#0d1220 100%)!important}"+
  "body.h61on main#app{background:transparent!important}"+
  /* الهيدر: تحية ونقاط وتاريخ */
  "body.h61on header.h73{background:transparent!important;height:auto;padding:14px 14px 8px!important}"+
  "body.h61on #hg73{display:flex!important}body.h61on #hc73{display:flex!important}"+
  "body.h61on #hg73 #hnm10{color:#5e1520!important}"+
  "html[data-th=dark] body.h61on #hg73 #hnm10{color:#f5efe6!important}"+
  "body.h61on header.h73 #hm61{color:#7a1f2b}"+
  "html[data-th=dark] body.h61on header.h73 #hm61{color:#e8c987}"+
  "body.h61on header.h73 .nt-bell{background:rgba(255,255,255,.85)!important;border-color:#e3cfa8!important}"+
  "html[data-th=dark] body.h61on header.h73 .nt-bell{background:rgba(23,30,51,.85)!important;border-color:#8a6a2f!important}"+
  "body.h61on #hc73{background:rgba(255,255,255,.88)!important;border:1px solid #e8d9b8;box-shadow:0 6px 20px rgba(122,31,43,.10)}"+
  "html[data-th=dark] body.h61on #hc73{background:rgba(23,30,51,.88)!important;border-color:#8a6a2f;box-shadow:0 6px 20px rgba(0,0,0,.45)}"+
  "html[data-th=dark] body.h61on #hc73 .d1{color:#f5efe6}html[data-th=dark] body.h61on #hc73 .d2{color:#cbbfa8}"+
  "html[data-th=dark] body.h61on #hc73 .ic{border-color:#c9a86a;color:#e8c987}"+
  "body.h61on #hc73 #hnm10p{background:linear-gradient(135deg,#7a1f2b,#5e1520)!important;color:#f3d98b!important;border:1px solid #c9a86a!important;border-radius:999px!important;padding:7px 14px!important}"+
  /* واجهة الزجاج الملون: قصّ فعلي من التصميمين المرجعيين (صليب ذهبي وشموع واسم الكنيسة) */
  "#hero79{position:relative;overflow:hidden;border-radius:26px;margin:2px 0 14px;aspect-ratio:754/412;border:1px solid #c9a86a;"+
  "background:linear-gradient(180deg,rgba(253,246,231,0) 62%,rgba(253,246,231,.94) 84%,#fdf6e7 100%),url(hero79-light.jpg) center top/100% auto no-repeat,#fdf3df;"+
  "box-shadow:0 10px 28px rgba(122,31,43,.16)}"+
  "html[data-th=dark] #hero79{background:linear-gradient(180deg,rgba(13,18,32,0) 62%,rgba(13,18,32,.94) 84%,#0d1220 100%),url(hero79-dark.jpg) center top/100% auto no-repeat,#0d1220;"+
  "box-shadow:0 10px 28px rgba(0,0,0,.55)}"+
  "#hero79:before{content:'';position:absolute;inset:9px;border:1.5px solid rgba(201,168,106,.55);border-radius:130px 130px 20px 20px;pointer-events:none;z-index:1}"+
  ".hero79bar{position:absolute;left:0;right:0;bottom:0;z-index:2;display:flex;align-items:flex-end;justify-content:space-between;gap:10px;padding:10px 16px 13px}"+
  ".hero79hi{text-align:right;min-width:0}"+
  ".hero79hi b{display:block;font-size:21px;font-weight:800;color:#5e1520;line-height:1.35;white-space:nowrap}"+
  "html[data-th=dark] .hero79hi b{color:#f5efe6}"+
  ".hero79hi small{display:block;font-size:12.5px;color:#7a5a3a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}"+
  "html[data-th=dark] .hero79hi small{color:#cbbfa8}"+
  ".hero79pts{flex:none;display:flex;align-items:center;gap:8px;background:linear-gradient(135deg,#7a1f2b,#5e1520);border:1px solid #c9a86a;border-radius:999px;padding:7px 16px;color:#f3d98b;box-shadow:0 6px 16px rgba(94,21,32,.4)}"+
  "html[data-th=dark] .hero79pts{background:linear-gradient(135deg,#8b2436,#5e1520)}"+
  ".hero79pts .st{width:26px;height:26px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#f7e3a1,#c9a86a 70%);color:#5e1520;display:flex;align-items:center;justify-content:center;font-size:15px}"+
  ".hero79pts small{display:block;font-size:11px;line-height:1.1;color:#f3d98b}"+
  ".hero79pts b{display:block;font-size:19px;line-height:1.15;color:#fff3d6}"+
  "#th79{position:absolute;top:12px;left:12px;z-index:3;border:1px solid #c9a86a;border-radius:999px;background:rgba(255,255,255,.88);color:#7a1f2b;font:inherit;font-size:13px;font-weight:800;padding:7px 14px;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.18)}"+
  "html[data-th=dark] #th79{background:rgba(13,18,32,.85);color:#f3d98b}"+
  /* آية اليوم */
  "#h61 .vban{border:1px solid #c9a86a;border-radius:24px;padding:46px 18px 54px 128px;min-height:196px;"+
  "background:url(verse79-light.jpg) left bottom/122px auto no-repeat,linear-gradient(135deg,#fdf6e7,#f7ead2);color:#5e1520;box-shadow:0 10px 26px rgba(122,31,43,.14)}"+
  "html[data-th=dark] #h61 .vban{background:url(verse79-dark.jpg) left bottom/122px auto no-repeat,linear-gradient(135deg,#1a2140,#10172c 60%,#2a1430);color:#f5efe6;box-shadow:0 10px 26px rgba(0,0,0,.5)}"+
  "#h61 .vban .tag{position:absolute;top:14px;inset-inline-start:16px;background:linear-gradient(135deg,#8b2436,#5e1520);color:#f3d98b;border:1px solid #c9a86a;border-radius:999px;padding:5px 16px;font-weight:800;z-index:2}"+
  "#h61 .vban .tx{font-size:22px;line-height:2;text-align:center}"+
  "#h61 .vban .rf{text-align:center}"+
  "#h61 .vban .rf{color:#8a6a2f;font-weight:700;opacity:1}"+
  "html[data-th=dark] #h61 .vban .rf{color:#e8c987}"+
  "#h61 .vban .sh61{position:absolute;bottom:14px;left:16px;background:linear-gradient(135deg,#f0d79a,#c9a86a);color:#23160a;border:0;border-radius:999px;padding:9px 20px;font:inherit;font-weight:800;box-shadow:0 4px 14px rgba(184,137,47,.45);display:flex;align-items:center;gap:7px}"+
  "#h61 .vban .sh61 svg{width:17px;height:17px;fill:none;stroke:#23160a;stroke-width:2}"+
  /* الاختصارات */
  "#h61 .grid{gap:12px}"+
  "#h61 .gt{background:linear-gradient(160deg,rgba(255,255,255,.97),rgba(253,246,231,.92));border:1px solid #e3cfa8;border-radius:20px;color:#5e1520;padding:16px 4px 12px;min-height:108px;box-shadow:0 6px 18px rgba(122,31,43,.10),inset 0 1px 0 #fff}"+
  "html[data-th=dark] #h61 .gt{background:linear-gradient(160deg,rgba(35,43,75,.95),rgba(16,23,44,.95));border-color:#8a6a2f;color:#f5efe6;box-shadow:0 6px 18px rgba(0,0,0,.45),inset 0 1px 0 rgba(232,201,135,.25)}"+
  "#h61 .gt svg{stroke:#b8892f;width:46px;height:46px;filter:drop-shadow(0 0 7px rgba(232,201,135,.8))}"+
  "#h61 .gt .ic79{display:block;margin:0 auto 7px;width:54px;height:54px;object-fit:cover;border-radius:14px;mix-blend-mode:multiply}"+
  "html[data-th=dark] #h61 .gt .ic79{mix-blend-mode:screen}"+
  "#h61 .gt span{min-height:22px;font-size:14px}"+
  /* خدمات اليوم */
  "#h61 h3{color:#5e1520;border-right-color:#c9a86a;font-size:19px}"+
  "html[data-th=dark] #h61 h3{color:#f3d98b}"+
  "#h61 .row{background:rgba(255,255,255,.92);border:1px solid #e8d9b8;border-radius:18px;color:#3b2a26;box-shadow:0 6px 18px rgba(122,31,43,.08)}"+
  "html[data-th=dark] #h61 .row{background:rgba(23,30,51,.92);border-color:#8a6a2f;color:#f5efe6;box-shadow:0 6px 18px rgba(0,0,0,.45)}"+
  "#h61 .row small{color:#8a7a68}html[data-th=dark] #h61 .row small{color:#cbbfa8}"+
  "#h61 .row{padding:8px 12px;gap:10px}"+
  "#h61 .row .ic{display:none}"+
  "#h61 .row .thumb79{order:2;flex:none;width:94px;height:60px;object-fit:cover;border-radius:12px;border:1px solid #c9a86a;margin-right:auto;box-shadow:0 3px 10px rgba(0,0,0,.18)}"+
  "#h61 .row .ch{order:3}"+
  "#h61 .row .ch{flex:none;width:32px;height:32px;border:1px solid #c9a86a;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#7a1f2b;font-size:18px;margin-right:0}"+
  "html[data-th=dark] #h61 .row .ch{color:#e8c987}"+
  "#h61 .rel,#h61 .dt{color:#8a7a68}html[data-th=dark] #h61 .rel,html[data-th=dark] #h61 .dt{color:#cbbfa8}"+
  "#h61 .chip span{background:rgba(255,255,255,.85);border-color:#c9a86a;color:#7a1f2b}"+
  "html[data-th=dark] #h61 .chip span{background:rgba(23,30,51,.85);color:#f3d98b}"+
  /* الشريط السفلي والقايمة */
  "#nav61{background:rgba(255,251,243,.96);border-top:1px solid #e8d9b8;box-shadow:0 -6px 20px rgba(122,31,43,.12)}"+
  "html[data-th=dark] #nav61{background:rgba(13,18,32,.96);border-top-color:#8a6a2f;box-shadow:0 -6px 20px rgba(0,0,0,.5)}"+
  "#nav61{height:68px}#nav61 button{color:#8a7a68}#nav61 button.on{color:#7a1f2b}"+
  "#nav61 svg{width:26px;height:26px}"+
  "#nav61 button.on svg{filter:drop-shadow(0 0 6px rgba(201,168,106,.9))}"+
  "html[data-th=dark] #nav61 button{color:#cbbfa8}html[data-th=dark] #nav61 button.on{color:#f3d98b}"+
  "#dr61 .pn{background:#fdf8ee}html[data-th=dark] #dr61 .pn{background:#141b33}"+
  "html[data-th=dark] #dr61 .pf .nm,html[data-th=dark] #dr61 .it{color:#f5efe6}"+
  "html[data-th=dark] #dr61 .gp,html[data-th=dark] #dr61 .pf .gr{color:#cbbfa8}"+
  "html[data-th=dark] #dr61 .it svg{stroke:#e8c987}"+
  "html[data-th=dark] #dr61 .it.on{background:#2a1430;color:#f3d98b}";
  document.head.appendChild(css);

  function S(p){return '<svg viewBox="0 0 24 24">'+p+'</svg>'}
  var I={
    book:S('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/><path d="M12 7v6M9.5 9.5h5"/>'),
    pray:S('<path d="M12 3v7M9 6h6"/><path d="M5 21c0-5 3-8 7-8s7 3 7 8z"/>'),
    ros:S('<circle cx="12" cy="10" r="6.5" stroke-dasharray="0.1 3.4" stroke-width="2.6"/><path d="M12 16.5V21M9.8 18.6h4.4"/>'),
    candle:S('<path d="M12 3c1.6 1.8 2.2 3 2.2 4.2a2.2 2.2 0 1 1-4.4 0C9.8 6 10.4 4.8 12 3z"/><path d="M9 12h6v8H9z"/><path d="M5.5 21h13"/>'),
    ppl:S('<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.4"/><path d="M3 20c0-4 3-6 6-6s6 2 6 6M15 14c3 0 6 1.5 6 5"/><path d="M12 2v4M10.2 3.6h3.6"/>'),
    trophy:S('<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H4v2a3 3 0 0 0 4 3M16 6h4v2a3 3 0 0 1-4 3M12 13v4M8 20h8"/>'),
    cal:S('<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>'),
    lib:S('<path d="M5 4h5v16H5z"/><path d="M10 4h4.5v16H10z"/><path d="M15.8 5.2l3.7 1.2-4.2 14.8-3.7-1.2z"/>'),
    compass:S('<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>'),
    cath:S('<path d="M12 3v18M6.5 8.5h11"/><circle cx="12" cy="12" r="9.2"/>'),
    star:S('<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>'),
    more:S('<circle cx="6" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="18" cy="12" r="1.4"/>')
  };
  var CROSS='<svg class="cross79" width="72" height="92" viewBox="0 0 72 92" fill="none" stroke="#b8892f" stroke-width="3" stroke-linecap="round">'+
    '<path d="M36 6v80M14 30h44" stroke-width="7"/>'+
    '<path d="M36 6v80M14 30h44" stroke="#f3d98b" stroke-width="2.4"/>'+
    '<circle cx="36" cy="30" r="9" stroke-width="2.4"/><circle cx="36" cy="6" r="3.4" fill="#f3d98b" stroke="none"/>'+
    '<circle cx="14" cy="30" r="3.4" fill="#f3d98b" stroke="none"/><circle cx="58" cy="30" r="3.4" fill="#f3d98b" stroke="none"/>'+
    '<circle cx="36" cy="86" r="3.4" fill="#f3d98b" stroke="none"/></svg>';

  function goK(k){return function(){if(typeof go==="function")go(k)}}
  function bib(){if(typeof books==="function")books();else goK("bible")()}
  function pl79(x){return String(x).replace(/[\u064B-\u0652\u0670]/g,"")}
  function tile79(t){var b=[].filter.call(document.querySelectorAll("#body button.tile"),function(x){return pl79(x.innerText).indexOf(t)>=0})[0];if(b){b.click();return true}return false}
  function tileGo79(t){return function(){if(tile79(t))return;try{if(typeof go==="function")go("home")}catch(e){}var n=0,iv=setInterval(function(){n++;if(tile79(t)||n>40)clearInterval(iv)},100)}}
  function cathGo(){
    if(typeof cathHub==="function"){cathHub();return}
    if(window.__lzStart&&window.__lzReady){try{window.__lzStart();window.__lzReady.then(function(){if(typeof cathHub==="function")cathHub()});return}catch(e){}}
    var sc=document.createElement("script");sc.src="cath77.js?v=88";
    sc.onload=function(){if(typeof cathHub==="function")cathHub()};
    document.head.appendChild(sc);
  }
  function isDark(){return document.documentElement.dataset.th==="dark"}
  function paintToggle(){var b=document.getElementById("th79");if(b)b.textContent=isDark()?"☀ فاتح":"☾ غامق";var m=isDark()?"dark":"light";[].forEach.call(document.querySelectorAll("img[data-ic79]"),function(im){var k79=im.dataset.ic79,isC=/^(lib|pray|book|cath|comp|trophy)$/.test(k79);var src=(isC?"t79-"+k79:"icon79-"+k79)+"-"+m+(isC?".png":".jpg");if(im.getAttribute("src")!==src)im.src=src});[].forEach.call(document.querySelectorAll("img[data-th79]"),function(im){var src="thumb79-"+im.dataset.th79+"-"+m+".jpg";if(im.getAttribute("src")!==src)im.src=src})}
  function toggleTheme(){
    var next=isDark()?"light":"dark";
    try{localStorage.setItem("th",JSON.stringify(next))}catch(e){}
    if(typeof applyLook==="function"){try{applyLook()}catch(e){document.documentElement.dataset.th=next}}
    else document.documentElement.dataset.th=next;
    paintToggle();
  }

  function syncHero(){
    var hi=document.getElementById("hero79hi"),pts=document.getElementById("hero79pts");
    if(!hi||!pts)return;
    var nm=document.getElementById("hnm10");
    var name=nm?nm.textContent.replace(/[\u{1F44B}\uFE0F]/gu,"").trim():"";
    if(!name){try{var pr=JSON.parse(localStorage.getItem("sg_prof_v1")||"null");if(pr&&pr.name)name="أهلاً "+String(pr.name).trim().split(/\s+/)[0]}catch(e){}}
    hi.querySelector("b").textContent=name||"أهلاً بك";
    var d1=document.querySelector("#hc73 .d1"),d2=document.querySelector("#hc73 .d2");
    var sub=[d1?d1.textContent:"",d2?d2.textContent:""].filter(Boolean).join(" · ");
    hi.querySelector("small").textContent=sub||"أحد مبارك، ليباركك الرب";
    var pv=document.getElementById("hnm10pv"),v=pv?pv.textContent:"";
    if(!v){try{v=String(parseInt(localStorage.getItem("wq_pts")||"0",10)||0)}catch(e){v="0"}}
    pts.querySelector("b").textContent=v;
  }
  function hero(h){
    if(h.querySelector("#hero79")){paintToggle();return}
    var d=document.createElement("div");d.id="hero79";
    d.innerHTML='<button type="button" id="th79" aria-label="تبديل المظهر"></button>'+
      '<div class="hero79bar"><div class="hero79hi"><b></b><small></small></div>'+
      '<div class="hero79pts"><span class="st">&#9733;</span><span class="n">0</span></div></div>';
    d.querySelector("#th79").onclick=toggleTheme;
    h.insertBefore(d,h.firstChild);
    paintToggle();fill79();
  }
  function grid(h){
    var g=h.querySelector(".grid");if(!g)return;
    var wantTiles="الكتاب المقدس|الصلوات|مكتبة|المسابقة|اكتشف|الإيمان الكاثوليكي";
    var haveTiles=[].map.call(g.children,function(x){var sp=x.querySelector("span");return sp?sp.textContent.trim():""}).join("|");
    if(g.dataset.done79)return;g.dataset.done79="1";
    var items=[["الكتاب المقدس","book",bib],["الصلوات","pray",goK("prayers")],
      ["مكتبة","lib",function(){try{libList("lib")}catch(e){}}],
      ["المسابقة","trophy",goK("quiz")],["اكتشف","comp",goK("faith")],
      ["الإيمان الكاثوليكي","cath",cathGo,"cath77t"],
      ["شمعة صلاة","candle",function(){location.href="/candle/"}]];
    var okIcon={book:1,pray:1,trophy:1,ros:1,ppl:1,candle:1};
    g.innerHTML="";
    var imgIcons={book:1,pray:1,ros:1,candle:1,ppl:1,trophy:1};
    items.forEach(function(it){
      var b=document.createElement("button");b.className="gt"+(it[3]?" "+it[3]:"");b.type="button";
      var crop79={lib:1,pray:1,book:1,cath:1,comp:1,trophy:1};
      var icon=crop79[it[1]]
        ? '<img class="ic79" data-ic79="'+it[1]+'" src="t79-'+it[1]+'-'+(isDark()?"dark":"light")+'.png" alt="">'
        : (I[it[1]]||I.book||"");
      b.innerHTML=icon+"<span>"+it[0]+"</span>";b.onclick=it[2];g.appendChild(b);
    });
  }
  function rows(h){
    var box=h.querySelector(".rows");if(!box)return;
    var title=h.querySelector("h3");
    if(title&&title.textContent!=="خدمات اليوم")title.textContent="خدمات اليوم";
    if(title&&title.parentElement&&!h.querySelector(".all79")){
      var a=document.createElement("button");a.className="all79";a.type="button";a.textContent="عرض الكل";
      a.onclick=function(){try{goK("year")}catch(e){}};title.parentElement.appendChild(a);
    }
    var th=isDark()?"dark":"light";
    var want=[["قراءات اليوم","القداس الإلهي · قراءات الأحد","dawn",function(){try{rdt()}catch(e){}}],
              ["القطمارس","تفسير إنجيل اليوم","kat",tileGo79("القطمارس")],
              ["الأعياد والأصوام","مواعيد الأعياد والصوم الكبير","feast",goK("year")]];
    var wrap=document.getElementById("sv79");
    if(!wrap){wrap=document.createElement("div");wrap.id="sv79";box.parentElement.insertBefore(wrap,box.nextSibling)}
    var sig=th+"|"+want.map(function(w){return w[0]}).join(",");
    if(wrap.dataset.sig===sig)return;
    wrap.dataset.sig=sig;wrap.innerHTML="";
    want.forEach(function(w){
      var b=document.createElement("button");b.className="row";b.type="button";
      b.innerHTML='<img class="th79" src="thumb79-'+w[2]+'-'+th+'.jpg" alt=""><div><b>'+w[0]+'</b><small>'+w[1]+'</small></div><span class="ch">‹</span>';
      b.onclick=w[3];wrap.appendChild(b);
    });
  }
  function nav(){
    var extra=document.getElementById("nav79more");if(extra)extra.remove();
    var n=document.getElementById("nav61");if(!n)return;
    var want=["الرئيسية","الكتاب المقدس","المواعيد","أخبار الكنيسة"],seen={};
    [].slice.call(n.children).forEach(function(b){
      var sp=b.querySelector("span"),label=sp?sp.textContent.trim():b.textContent.trim();
      if(seen[label])b.remove();else seen[label]=1;
    });
  }
  function fill79(){
    var bar=document.querySelector("#hero79 .hero79hi");if(!bar)return;
    var nm="";
    try{var pr=JSON.parse(localStorage.getItem("sg_prof_v1")||"null");if(pr&&pr.name)nm=String(pr.name).trim().split(/\s+/)[0]}catch(e){}
    if(!nm){var hn=document.querySelector("#hg73 #hnm10");if(hn&&hn.textContent.trim())nm=hn.textContent.trim().split(/\s+/)[0]}
    var b=bar.querySelector("b");if(b)b.textContent=nm?("أهلاً "+nm):"أهلاً بك";
    var hdr0=document.querySelector("header.h73")||document.querySelector("header");
    var dt="";
    if(hdr0){var tx0=(hdr0.textContent||"").replace(/\s+/g," ");
      var m1=tx0.match(/[\u0621-\u064A]+،?\s*[\u0660-\u0669\d]+\s*[\u0621-\u064A]+\s*[\u0660-\u0669\d]{4}/);
      var m2=tx0.match(/[\u0660-\u0669\d]+\s*[\u0621-\u064A]+\s*[\u0660-\u0669\d]{4}/);
      var p1=m1?m1[0].replace(/\s+/g," "):"",p2=m2?m2[0].replace(/\s+/g," "):"";if(p1.indexOf(p2)>=0||p2.indexOf(p1)>=0)p2="";dt=[p1,p2].filter(Boolean).join(" · ");}
    var dte=bar.querySelector(".hero79dt");
    if(!dte&&dt){dte=document.createElement("span");dte.className="hero79dt";bar.appendChild(dte)}
    if(dte)dte.textContent=dt;
    var sm=bar.querySelector("small");if(sm)sm.textContent="";
    var pts="";
    [".sk-hnm10pv","#hnm10pv",".h10pv"].some(function(sel){var e=document.querySelector(sel);if(e){var d=((e.textContent||"").match(/[0-9\u0660-\u0669]+/)||[""])[0];if(d){pts=d;return true}}return false});
    if(!pts){var hd=document.querySelector("header");var mm=hd?((hd.textContent||"").replace(/\s+/g," ").match(/نقاط[يى]?\s*([0-9\u0660-\u0669]+)/)):null;if(mm)pts=mm[1]}
    [].forEach.call(document.querySelectorAll("header,#hg73,#hc73"),function(e){
      if(e.closest&&e.closest("#hero79"))return;
      var t=e.textContent||"";
      if(/نقاط|أهلاً/.test(t)){e.style.setProperty("display","none","important")}
    });
    var chip=document.querySelector("#hero79 .hero79pts");
    if(chip)chip.innerHTML='<span class="st">&#9733;</span><span class="lbl">نقاطي</span><span class="n">'+(pts||"0")+'</span>';
  }
  function style79(){
    if(document.getElementById("home79css2"))return;
    var st=document.createElement("style");st.id="home79css2";
    st.textContent="main#app,#h61,.app{padding-bottom:150px!important}#nav61{z-index:70!important}.all79{background:none;border:0;color:#7a1f2b;font:inherit;font-size:13px;float:left}#hero79 .hero79dt{display:block;font-size:11px;opacity:.85;margin-top:2px}#h61 .row .th79{width:54px;height:54px;border-radius:12px;object-fit:cover;margin-inline-end:10px}"+
      "#nav61{position:fixed!important;bottom:0!important;left:0!important;right:0!important;z-index:60!important}"+
      "body.h61on header.h73,body.h61on #hg73,body.h61on #hc73,#hg73,#hc73{display:none!important}#hero79 .hero79bar{display:flex!important;align-items:flex-end!important;justify-content:space-between!important;gap:10px!important;padding:12px 14px 14px!important}"+
      "#hero79 .hero79hi b{white-space:normal!important;font-size:20px!important}"+
      "#hero79 .hero79hi small{display:none!important}"+
      "#hero79 .hero79pts{display:flex!important;align-items:center!important;gap:6px!important}"+
      "#hero79 .hero79pts .lbl{font-size:12px!important;opacity:.95}"+
      "#hero79 .hero79pts .n{font-weight:800!important}"+
      "#h61 .vban{padding:16px 16px 16px 112px!important;min-height:170px!important;overflow:visible!important}"+
      "#h61 .gt{min-height:104px!important}";
    document.head.appendChild(st);
    if(!window.__hd79){window.__hd79=setInterval(function(){[].forEach.call(document.querySelectorAll("header,#hg73,#hc73"),function(e){if(e.closest&&e.closest("#hero79"))return;if(/نقاط|أهلاً/.test(e.textContent||""))e.style.setProperty("display","none","important")});try{window.__tidy79&&window.__tidy79()}catch(e){}
      try{(function(){var map={"بودكاست":"pod","قراءات اليوم":"read","بداية اليوم ونهايته":"dawn","القطمارس":"kat","تسبحة كيهك":"kiahk","البصخة المقدسة":"pascha","الأعياد والأصوام":"feast","آياتي المفضلة":"fav","الخولاجي":"read","الخولاجى":"read"};
        var m=isDark()?"dark":"light";
        [].forEach.call(document.querySelectorAll("#h61 .rows .row"),function(r){
          var b=r.querySelector("b");if(!b)return;var nm=b.textContent.replace(/[\u064B-\u0652]/g,"").replace(/ى/g,"ي").trim();
          var key=map[nm];if(!key)return;
          var im=r.querySelector("img"),want="thumb79-"+key+"-"+m+".jpg";
          if(!im){im=document.createElement("img");im.className="th79";r.insertBefore(im,r.firstChild)}
          if(im.getAttribute("src")!==want&&(!im.complete||im.naturalWidth===0||/logo-mark|points|star|chip/i.test(im.getAttribute("src")||"")))im.src=want;
          if(im.getAttribute("src")!==want&&nm==="الأعياد والأصوام")im.src=want;
        });})()}catch(e){} },800)}
  }
  function ensure(){
    if(window.__e79busy)return;
    window.__e79busy=1;
    try{
      style79();
      if(!window.__top79){window.__top79=1;try{window.scrollTo(0,0);[].forEach.call(document.querySelectorAll("#app,main,.app"),function(e){e.scrollTop=0})}catch(e){}}
      nav();
      var h=document.getElementById("h61");if(!h)return;
      hero(h);grid(h);rows(h);fill79();
    }catch(e){window.__e79=String(e&&e.stack||e)}finally{window.__e79busy=0;if(window.__mo79){window.__mo79.disconnect();window.__mo79=0}}
  }
  ensure();
  try{window.__mo79=new MutationObserver(ensure);window.__mo79.observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
  setInterval(ensure,600);
  try{new MutationObserver(paintToggle).observe(document.documentElement,{attributes:true,attributeFilter:["data-th"]})}catch(e){}
})();
