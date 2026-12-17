/* home79b.js — رسم الرئيسية الجديدة مرة واحدة من بيانات التطبيق.
   بيخفي محتوى الرئيسية القديم كله ويرسم: هيرو + تحية + نقاط + آية اليوم + ٧ مربعات + خدمات اليوم + أبرز المحتوى. */
(function(){
  if(window.__h79b)return;window.__h79b=1;
  function dark(){try{return document.documentElement.getAttribute("data-th")==="dark"}catch(e){return false}}
  function q(s,r){return (r||document).querySelector(s)}
  function name79(){
    var n="";
    try{var p=JSON.parse(localStorage.getItem("sg_prof_v1")||"null");if(p&&p.name)n=String(p.name).trim().split(/\s+/)[0]}catch(e){}
    if(!n){var e=q("#hnm10");if(e&&e.textContent.trim())n=e.textContent.trim().split(/\s+/)[0]}
    return n;
  }
  function pts79(){
    var e=q(".sk-hnm10pv");if(e){var d=(e.textContent||"").match(/[0-9\u0660-\u0669]+/);if(d)return d[0]}
    var h=q("header");if(h){var m=(h.textContent||"").replace(/\s+/g," ").match(/نقاط[يى]?\s*([0-9\u0660-\u0669]+)/);if(m)return m[1]}
    return "";
  }
  function dates79(){
    var h=q("header.h73")||q("header");if(!h)return "";
    var t=(h.textContent||"").replace(/\s+/g," ");
    var g=t.match(/[ء-ي]+،?\s*[٠-٩\d]+\s*[ء-ي]+\s*[٠-٩\d]{4}/);
    var c=t.match(/[٠-٩\d]+\s*[ء-ي]{3,}\s*[٠-٩\d]{3,4}/);
    var a=g?g[0]:"",b=c?c[0]:"";
    if(b&&(a.indexOf(b)>=0||b.indexOf(a)>=0))b="";
    return [a,b].filter(Boolean).join(" · ");
  }
  function verse79(){var e=q("#h61 .vban .tx");return e?(e.textContent||"").trim():""}
  function ref79(){var e=q("#h61 .vban .rf");return e?(e.textContent||"").trim():""}
  function call(f){try{if(typeof window[f]==="function")return window[f]()}catch(e){}}
  function go(fn){return function(){try{fn()}catch(e){}}}
  function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}

  function build(){
    var h=document.getElementById("h61");if(!h)return;
    if(document.getElementById("b79"))return;
    var nm=name79(),pt=pts79(),dt=dates79(),vt=verse79(),rf=ref79();
    /* اخفي كل محتوى الرئيسية القديم */
    [].forEach.call(h.children,function(c){
      if(c.id==="b79")return;
      c.style.setProperty("display","none","important");
    });
    var d=dark(),th=d?"dark":"light";
    var root=el("div",null,"");root.id="b79";

    /* الهيرو */
    var hero=el("div","b79hero");
    hero.style.cssText="position:relative;border-radius:0 0 26px 26px;overflow:hidden;background:linear-gradient(180deg,rgba(0,0,0,.15),rgba(0,0,0,.45)),url(hero79-"+th+".jpg) center top/cover no-repeat;min-height:196px;display:flex;flex-direction:column;justify-content:flex-end;padding:14px";
    var top=el("div",null,"");top.style.cssText="position:absolute;top:10px;inset-inline-start:10px";
    var tb=el("button","b79th","");tb.type="button";tb.textContent=d?"☀ فاتح":"☾ غامق";
    tb.style.cssText="background:rgba(255,255,255,.85);border:1px solid rgba(201,168,106,.7);border-radius:999px;padding:6px 12px;font:inherit;font-size:13px;color:#5e1520";
    tb.onclick=function(){var t=document.getElementById("th79");if(t){t.click();return}try{toggleTheme()}catch(e){}};
    var topR=el("div",null,"");topR.style.cssText="position:absolute;top:10px;inset-inline-end:10px";
    topR.appendChild(tb);hero.appendChild(topR);
    var bell=q(".nt-bell");
    if(bell){bell.style.setProperty("display","flex","important");top.appendChild(bell)}
    hero.appendChild(top);
    var bar=el("div",null,"");
    bar.style.cssText="display:flex;align-items:flex-end;justify-content:space-between;gap:10px;color:#f5efe6";
    var hi=el("div",null,"<b style=\"display:block;font-size:20px;font-weight:800\">"+((nm?"أهلاً "+nm:"أهلاً بك"))+"</b>"
      +(dt?"<span style=\"display:block;font-size:11px;opacity:.9;margin-top:3px\">"+dt+"</span>":""));
    var chip=el("div",null,"<span style=\"opacity:.9;font-size:12px\">نقاطي</span> <b style=\"font-weight:800\">"+(pt||"0")+"</b>");
    chip.style.cssText="background:linear-gradient(135deg,#7a1f2b,#5e1520);border:1px solid #c9a86a;border-radius:999px;padding:7px 14px;color:#f3d98b;flex:none";
    bar.appendChild(hi);bar.appendChild(chip);hero.appendChild(bar);root.appendChild(hero);

    /* آية اليوم */
    if(vt){
      var vc=el("div",null,"");
      vc.style.cssText="margin:12px 0 0;border:1px solid #c9a86a;border-radius:22px;padding:16px;background:url(verse79-"+th+".jpg) left bottom/120px auto no-repeat;min-height:150px";
      vc.innerHTML='<div style="font-size:12px;font-weight:700;color:#7a1f2b;margin-bottom:8px">آيَةُ الْيَوْمِ</div>'
        +'<div style="font-size:17px;line-height:1.7;font-weight:700">'+vt+'</div>'
        +'<div style="font-size:12px;opacity:.8;margin-top:8px">'+(rf||"")+'</div>';
      root.appendChild(vc);
    }

    /* المربعات */
    var tiles=[["الكتاب المقدس","book",function(){call("bib")}],
               ["الصلوات","pray",function(){try{goK("prayers")}catch(e){}}],
               ["مكتبة","lib",function(){try{libList("lib")}catch(e){}}],
               ["المسابقة","trophy",function(){try{goK("quiz")}catch(e){}}],
               ["اكتشف","comp",function(){try{goK("faith")}catch(e){}}],
               ["الإيمان الكاثوليكي","cath",function(){try{cathGo()}catch(e){}}],
               ["شمعة صلاة","candle",function(){location.href="shamaa.html"}]];
    var grid=el("div",null,"");
    grid.style.cssText="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:14px";
    tiles.forEach(function(t){
      var b=el("button",null,"");b.type="button";
      b.style.cssText="background:linear-gradient(160deg,#fffdf8,#fdf6e7);border:1px solid #e3cfa8;border-radius:20px;padding:12px 6px;display:flex;flex-direction:column;align-items:center;gap:6px;color:#5e1520;font:inherit;font-size:12.5px";
      var ic=(t[1]==="candle")
        ? '<svg viewBox="0 0 24 24" width="46" height="46" fill="none" stroke="#b8892f" stroke-width="1.6"><path d="M12 3c1.6 1.8 2.2 3 2.2 4.2a2.2 2.2 0 1 1-4.4 0C9.8 6 10.4 4.8 12 3z"/><path d="M9 12h6v8H9z"/><path d="M5.5 21h13"/></svg>'
        : '<img src="t79-'+t[1]+'-'+th+'.png" alt="" style="width:52px;height:52px;object-fit:contain">';
      b.innerHTML=ic+"<span>"+t[0]+"</span>";
      b.onclick=t[2];grid.appendChild(b);
    });
    root.appendChild(grid);

    /* خدمات اليوم */
    var svc=[["قراءات اليوم","القداس الإلهي · قراءات الأحد","dawn",function(){try{rdt()}catch(e){}}],
             ["القطمارس","تفسير إنجيل اليوم","kat",function(){try{tileGo79("القطمارس")}catch(e){}}],
             ["الأعياد والأصوام","مواعيد الأعياد والصوم الكبير","feast",function(){try{goK("year")}catch(e){}}]];
    root.appendChild(section("خدمات اليوم",svc,th));

    /* أبرز المحتوى */
    var big=[["بودكاست","حلقات وتأملات قصيرة","pod",function(){try{podMain()}catch(e){}}],
             ["قراءات اليوم","البولس والكاثوليكون والإبركسيس والمزمور والإنجيل","read",function(){try{rdt()}catch(e){}}],
             ["بداية اليوم ونهايته","مزامير باكر والنوم","dawn",function(){try{bdn()}catch(e){}}],
             ["القطمارس","قراءات القداس واليوم","kat",function(){try{tileGo79("القطمارس")}catch(e){}}],
             ["الأعياد والأصوام","مواعيد الأعياد والصوم الكبير","feast",function(){try{goK("year")}catch(e){}}],
             ["تسبحة كيهك","أجزاء تسبحة كل يوم","kiahk",function(){try{goK("kiahk")}catch(e){}}],
             ["البصخة المقدسة","أسبوع الآلام","pascha",function(){try{goK("pascha")}catch(e){}}],
             ["الخولاجي","صلوات الخولاجي","fav",function(){try{tileGo79("الخولاجي")}catch(e){}}],
             ["آياتي المفضلة","الآيات اللي حفظتها","fav",function(){try{tileGo79("آياتي المفضلة")}catch(e){}}]];
    root.appendChild(section("أبرز المحتوى",big,th));

    root.style.paddingBottom="150px";
    h.insertBefore(root,h.firstChild);
    h.style.setProperty("padding-bottom","150px","important");

    function section(title,rows,th){
      var w=el("div",null,"");w.style.marginTop="18px";
      var hd=el("div",null,"<b style=\"font-size:16px\">"+title+"</b>");
      hd.style.cssText="display:flex;justify-content:space-between;align-items:center;color:#7a1f2b;padding:0 2px 8px";
      w.appendChild(hd);
      rows.forEach(function(r){
        var b=el("button",null,"");b.type="button";
        b.style.cssText="width:100%;display:flex;align-items:center;gap:10px;background:#fffdf8;border:1px solid #e3cfa8;border-radius:16px;padding:8px 10px;margin-bottom:8px;color:#5e1520;font:inherit;text-align:start";
        b.innerHTML='<img src="thumb79-'+r[2]+'-'+th+'.jpg" alt="" style="width:54px;height:54px;border-radius:12px;object-fit:cover;flex:none">'
          +'<div style="flex:1"><b style="display:block;font-size:14px">'+r[0]+'</b><small style="opacity:.75;font-size:11.5px">'+r[1]+'</small></div>'
          +'<span style="opacity:.5">‹</span>';
        b.onclick=r[3];w.appendChild(b);
      });
      return w;
    }
  }
  setInterval(build,700);
  setTimeout(build,300);
})();
