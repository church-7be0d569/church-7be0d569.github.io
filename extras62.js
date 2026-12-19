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
  function khol(){try{el('<button class="back" onclick="home()">← الرئيسية</button><h2>الخولاجي</h2><iframe id="kf62" src="kholagy.html" title="الخولاجي" style="display:block;width:100%;border:0;height:1500px;background:#fff;border-radius:12px;color:#3b2a26"></iframe>',"khol");var f=document.getElementById("kf62");f.onload=function(){try{var d=f.contentDocument;var h=Math.max(d.documentElement.scrollHeight,d.body.scrollHeight);f.style.height=(h+8)+"px";f.contentWindow.scrollTo(0,0)}catch(e){}};window.scrollTo(0,0)}catch(e){location.href="./kholagy.html"}}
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
     ["العبادة والصلوات",[["الصلوات","pray",A("prayers")],["الأجبية","book",A("ag")],["المسبحة","star",A("ros")],["درب الصليب","cross",A("way")],["شمعة صلاة","star",function(){location.href="shamaa.html"+(window.__ph122&&__ph122()?("#ph="+__ph122()):"")}],["نصلي معاً","cross",function(){location.href="https://church-push.parish-7be0d569.workers.dev/pray?v=2"}]]],
     ["الطقوس والمواسم",[["الطقوس","cross",A("rites")],["شهر كيهك","hy",A("kiahk")],["السنة والأعياد","cal",A("year")],["معايدات الأعياد","star",function(){location.href="greetings.html"}]]],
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
