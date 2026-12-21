/* home79b.js — رسم الرئيسية الجديدة مرة واحدة من بيانات التطبيق. */
(function(){
  if(window.__h79b)return;window.__h79b=1;
  /* الرئيسية الجديدة هي الوحيدة: اخفي أي نسخة قديمة للرئيسية (حتى لو رُسمت بعدنا) */
  try{var h79c=document.createElement("style");h79c.id="h79css";
    h79c.textContent="#h61>*:not(#b79){display:none!important}#old61{display:none!important}#h61 #old61{display:none!important}";
    (document.head||document.documentElement).appendChild(h79c)}catch(e){}
  function th79(){try{var t=null;try{t=localStorage.getItem("th")}catch(e){}if(t!=null){try{t=JSON.parse(t)}catch(e){}if(typeof t==="string")t=t.replace(/^"|"$/g,"");if(t==="dark")return "dark";if(t==="light")return "light";if(t==="auto")return (window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches)?"dark":"light"}var h=localStorage.getItem("h79th");return h==="dark"?"dark":"light"}catch(e){return "light"}}
  function dark(){return th79()==="dark"}
  function q(s,r){return (r||document).querySelector(s)}
  function nm79(){var n="";try{var p=JSON.parse(localStorage.getItem("sg_prof_v1")||"null");if(p&&p.name)n=String(p.name).trim().split(/\s+/)[0]}catch(e){}if(!n){var e=q("#hnm10");if(e&&e.textContent.trim())n=e.textContent.trim().split(/\s+/)[0]}return n}
  function pt79(){var e=q(".sk-hnm10pv");if(e){var d=(e.textContent||"").match(/[0-9\u0660-\u0669]+/);if(d)return d[0]}var h=q("header");if(h){var m=(h.textContent||"").replace(/\s+/g," ").match(/نقاط[يى]?\s*([0-9\u0660-\u0669]+)/);if(m)return m[1]}return ""}
  function dt79(){var t=new Date();
    var WD=["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"];
    var MO=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
    return WD[t.getDay()]+" \u2066"+ar79(t.getDate())+"\u2069 "+MO[t.getMonth()]+" \u2066"+ar79(t.getFullYear())+"\u2069"}
  function ph79(){
    /* صورة الحساب بتحفظ في church_birthday_v2.photo (birthday13.js) */
    try{var bd=JSON.parse(localStorage.getItem("church_birthday_v2")||"null");
      if(bd&&typeof bd.photo==="string"&&bd.photo.indexOf("data:image")===0)return bd.photo}catch(e){}
    try{var p=JSON.parse(localStorage.getItem("sg_prof_v1")||"null");
      if(p){var ks=["img","photo","pic","ph","avatar"];for(var i=0;i<ks.length;i++){var v=p[ks[i]];if(typeof v==="string"&&v.length>40)return v}}}catch(e){}
    try{var dk=["sg_img_v1","sg_photo_v1","prof_img_v1","sg_av_v1","sg_pic_v1"];
      for(var j=0;j<dk.length;j++){var w=localStorage.getItem(dk[j]);if(w&&w.length>40)return w}}catch(e){}
    try{for(var k=0;k<localStorage.length;k++){var key=localStorage.key(k);if(/acct|prof/i.test(key)){var o=null;try{o=JSON.parse(localStorage.getItem(key))}catch(e){};if(o&&typeof o==="object"){var f=["img","pic","photo","avatar"];for(var m=0;m<f.length;m++){var q2=o[f[m]];if(typeof q2==="string"&&q2.length>40)return q2}}}}}catch(e){}
    return "";
  }
  var CM=["توت","بابه","هاتور","كيهك","طوبه","أمشير","برمهات","برمودة","بشنس","بؤونة","أبيب","مسرى","النسئ"];
  function ar79(n){return String(n).replace(/[0-9]/g,function(c){return "٠١٢٣٤٥٦٧٨٩"[+c]})}
  function cop79(){
    var t=new Date(),y=t.getFullYear(),m=t.getMonth()+1,d=t.getDate();
    var a=Math.floor((14-m)/12),yy=y+4800-a,mm=m+12*a-3;
    var jdn=d+Math.floor((153*mm+2)/5)+365*yy+Math.floor(yy/4)-Math.floor(yy/100)+Math.floor(yy/400)-32045;
    var n=jdn-1721425-103605;
    var yr=Math.floor((4*n+3)/1461),yd=n-Math.floor(1461*yr/4);
    if(yd<0){yr-=1;yd=n-Math.floor(1461*yr/4)}
    yd+=1;var mo=Math.floor((yd-1)/30)+1,dd=yd-30*(mo-1);if(mo>13)mo=13;
    return "\u2066"+ar79(dd)+"\u2069 "+CM[mo-1]+" \u2066"+ar79(yr+1)+"\u2069";
  }
  function daysTo(month,day){var t=new Date(),y=t.getFullYear();var tgt=new Date(y,month-1,day);if(tgt<t){tgt=new Date(y+1,month-1,day)}
    var a=new Date(t.getFullYear(),t.getMonth(),t.getDate());return Math.round((tgt-a)/86400000)}
  function nav79(){
    var els=[].slice.call(document.querySelectorAll("div,footer,nav"));
    for(var i=0;i<els.length;i++){var e=els[i];if(e.id==="b79")continue;var s=getComputedStyle(e),r=e.getBoundingClientRect();
      if((s.position==="fixed")&&r.bottom>window.innerHeight-6&&r.height>40&&r.height<110&&r.width>window.innerWidth*0.9){
        e.style.setProperty("padding-left","9px","important");e.style.setProperty("padding-right","9px","important");e.style.setProperty("box-sizing","border-box","important");
        [].forEach.call(e.children,function(c){c.style.setProperty("min-width","0","important");c.style.setProperty("overflow","visible","important")});
        return}}
  }
  function vv(sel){var e=q(sel);return e?(e.textContent||"").trim():""}
  function call(f){try{if(typeof window[f]==="function")return window[f]()}catch(e){}}
  function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}


  /* أيقونات الصفوف — واحدة لكل موضوع، مفيش تكرار */
  var IC={
    read:'<path d="M4 6h6a2 2 0 0 1 2 2v10a2 2 0 0 0-2-2H4z"/><path d="M20 6h-6a2 2 0 0 0-2 2v10a2 2 0 0 1 2-2h6z"/><path d="M12 5v13"/>',
    kat:'<path d="M6 4h9a2 2 0 0 1 2 2v14H8a2 2 0 0 1-2-2z"/><path d="M6 17h11"/><path d="M17 4h1a2 2 0 0 1 2 2v3h-3"/><path d="M10 9h3"/>',
    feast:'<path d="M12 3l2.2 4.5 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5L4.8 8.2l5-.7z"/><path d="M7 21h10"/>',
    pod:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/><path d="M8 21h8"/>',
    dawn:'<path d="M4 18h16"/><path d="M7 18a5 5 0 0 1 10 0"/><path d="M12 3v3"/><path d="M4.5 8.5l2 2"/><path d="M19.5 8.5l-2 2"/><path d="M2 21h20"/>',
    kiahk:'<path d="M9 18V6l6 3v9"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="17" r="2"/><path d="M15 9V5"/>',
    pascha:'<path d="M12 21V9"/><path d="M12 9V4"/><path d="M9.6 6.2h4.8"/><path d="M12 12c-2.6-.6-4.6-2.4-5.6-4.6 2.4-.4 4.6.9 5.6 4.6z"/><path d="M12 12c2.6-.6 4.6-2.4 5.6-4.6-2.4-.4-4.6.9-5.6 4.6z"/><path d="M12 16c-2.2-.5-3.8-1.9-4.6-3.8 2-.3 3.8.8 4.6 3.8z"/><path d="M12 16c2.2-.5 3.8-1.9 4.6-3.8-2-.3-3.8.8-4.6 3.8z"/>',
    khoul:'<path d="M8 3h8l-1 4H9z"/><path d="M9 7c0 3-2 3-2 6a5 5 0 0 0 10 0c0-3-2-3-2-6"/><path d="M6 21h12"/><path d="M12 14v4"/>',
    fav:'<path d="M12 3.6l2.5 5.1 5.6.8-4 3.9.9 5.6-5-2.6-5 2.6.9-5.6-4-3.9 5.6-.8z"/>',
    agpeya:'<path d="M6 4h8a2 2 0 0 1 2 2v14H8a2 2 0 0 1-2-2z"/><path d="M16 4h2a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-2"/><circle cx="10.5" cy="8" r="0.9"/><circle cx="10.5" cy="11.5" r="0.9"/><circle cx="10.5" cy="15" r="0.9"/>',
    psalms:'<path d="M5 19V7a2 2 0 0 1 2-2h11"/><path d="M5 19c5 0 11-3 13-9"/><path d="M9 6v11"/><path d="M12.5 6v9.5"/><path d="M16 6v6.5"/>',
    synax:'<circle cx="12" cy="12" r="8"/><path d="M12 8.2v7.6"/><path d="M9 11.2h6"/>'
  };
  var COLOUR={read:"#7a1f2b",kat:"#1f5f5b",feast:"#7a1f2b",pod:"#7a1f2b",dawn:"#1f5f5b",kiahk:"#7a1f2b",
              pascha:"#7a1f2b",khoul:"#7a1f2b",fav:"#b08524",agpeya:"#1f5f5b",psalms:"#7a1f2b",synax:"#1f5f5b"};
  function rowIcon(key,C,d,col){
    var bg=col||COLOUR[key]||"#7a1f2b";
    return '<span style="width:52px;height:52px;border-radius:15px;flex:none;display:flex;align-items:center;justify-content:center;background:'+bg+'">'
      +'<svg viewBox="0 0 24 24" width="27" height="27" fill="none" stroke="#ffffff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+(IC[key]||IC.read)+'</svg></span>';
  }  function menu79(ev){
    if(ev){ev.preventDefault();ev.stopPropagation()}
    try{
      var b=document.getElementById("hm61");
      if(b){b.click();setTimeout(function(){try{document.body.classList.remove("h61on")}catch(e){}},40);return}
      if(typeof window.dr==="function"){window.dr(1);return}
      var d=document.getElementById("dr61");if(d)d.classList.add("open");
    }catch(e){}
  }
  function bell79(){
    var bell=document.getElementById("nt-bell")||document.querySelector(".nt-bell");
    var row=document.getElementById("h79left");
    if(!bell||!row)return;
    /* جرس واحد بس: أي جرس تاني يتخفي */
    [].forEach.call(document.querySelectorAll(".nt-bell"),function(b){if(b!==bell){b.style.setProperty("display","none","important")}});
    if(bell.parentElement!==row){try{row.appendChild(bell)}catch(e){}}
    bell.style.setProperty("position","relative","important");
    var d=dark();
    bell.style.setProperty("display","flex","important");
    bell.style.setProperty("width","40px","important");bell.style.setProperty("height","40px","important");
    bell.style.setProperty("align-items","center","important");bell.style.setProperty("justify-content","center","important");
    bell.style.setProperty("border-radius","999px","important");
    bell.style.setProperty("background",d?"#1b2340":"#7a1f2b","important");
    bell.style.setProperty("border","1.5px solid #c9a86a","important");
    bell.style.setProperty("box-shadow","0 2px 8px rgba(0,0,0,.28)","important");
    bell.style.setProperty("font-size","18px","important");bell.style.setProperty("line-height","1","important");
    bell.style.setProperty("visibility","visible","important");bell.style.setProperty("opacity","1","important");
    /* جرس واحد مرسوم مرة واحدة: SVG بدل الإيموجي (الإيموجي كان بيترسم مرتين) */
    bell.style.setProperty("font-size","0px","important");bell.style.setProperty("background-image","none","important");
    if(!bell.querySelector("svg.h79b")){
      [].forEach.call(bell.childNodes,function(n){if(n.nodeType===3)try{n.remove()}catch(e){}});
      var sv=document.createElementNS("http://www.w3.org/2000/svg","svg");
      sv.setAttribute("class","h79b");sv.setAttribute("viewBox","0 0 24 24");sv.setAttribute("width","22");sv.setAttribute("height","22");
      sv.setAttribute("fill","none");sv.setAttribute("stroke",dark()?"#e8c987":"#ffffff");sv.setAttribute("stroke-width","1.8");
      sv.setAttribute("stroke-linecap","round");sv.setAttribute("stroke-linejoin","round");
      sv.innerHTML='<path d="M6 17V11a6 6 0 0 1 12 0v6l1.6 2H4.4z"/><path d="M10 21a2 2 0 0 0 4 0"/>';
      bell.insertBefore(sv,bell.firstChild);
    } else { var s0=bell.querySelector("svg.h79b"); if(s0)s0.setAttribute("stroke",dark()?"#e8c987":"#ffffff"); }
    /* النقطة الحمراء على الجرس الجديد نفسه */
    var badge=document.querySelector(".nt-badge");
    if(badge){
      if(badge.parentElement!==bell){try{bell.appendChild(badge)}catch(e){}}
      badge.style.setProperty("position","absolute","important");
      badge.style.setProperty("top","-5px","important");badge.style.setProperty("right","-5px","important");
      badge.style.setProperty("left","auto","important");
      badge.style.setProperty("min-width","12px","important");badge.style.setProperty("height","12px","important");
      badge.style.setProperty("border-radius","999px","important");
      badge.style.setProperty("background","#b3192b","important");
      badge.style.setProperty("border","2px solid "+(d?"#0e1526":"#fffdf8"),"important");
      badge.style.setProperty("box-sizing","content-box","important");
      badge.style.setProperty("box-shadow","0 1px 4px rgba(0,0,0,.35)","important");
      badge.style.setProperty("font-size","0px","important");
      badge.style.setProperty("color","transparent","important");
      badge.style.setProperty("display","block","important");
    }
    var mb=document.getElementById("m79");
    if(!mb){mb=el("button");mb.id="m79";mb.type="button";mb.setAttribute("aria-label","القائمة");mb.onclick=menu79;
      mb.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';}
    var col2=document.getElementById("h79col");
    if(col2){if(mb.parentElement!==col2)col2.insertBefore(mb,col2.firstChild);}
    else if(mb.parentElement!==row)row.appendChild(mb);
    mb.style.setProperty("display","flex","important");mb.style.setProperty("width","40px","important");mb.style.setProperty("height","40px","important");
    mb.style.setProperty("align-items","center","important");mb.style.setProperty("justify-content","center","important");
    mb.style.setProperty("border-radius","999px","important");
    mb.style.setProperty("background",d?"#1b2340":"#7a1f2b","important");
    mb.style.setProperty("border","1.5px solid #c9a86a","important");
    mb.style.setProperty("box-shadow","0 2px 8px rgba(0,0,0,.28)","important");
    mb.style.setProperty("color",d?"#e8c987":"#ffffff","important");
    mb.style.setProperty("padding","0","important");mb.style.setProperty("cursor","pointer","important");
    mb.style.setProperty("visibility","visible","important");mb.style.setProperty("opacity","1","important");
    mb.style.setProperty("flex","none","important");
  }
  function build(){
    var h=document.getElementById("h61");if(!h)return;
    try{var o61=document.getElementById("old61");if(o61){o61.style.setProperty("display","none","important")}}catch(e){}
    try{var bd61=document.getElementById("body");if(bd61){[].forEach.call(bd61.children,function(c){if(c.id!=="h61"&&c.id!=="b79")c.style.setProperty("display","none","important")})}}catch(e){}
    var prev=document.getElementById("b79");
    /* بعد ما الرئيسية تكون اترسمت: لو التطبيق بيرسم شاشة تانية، مالنهاش دعوة بيها */
    if(prev){try{var _bd=document.getElementById("body");
      if(_bd){var _oth=[].filter.call(_bd.children,function(c){return c.id!=="h61"&&c.id!=="b79"});
        if(_oth.length)return;}}catch(e){}}
    if(prev&&window.__h79th&&window.__h79th!==th79()){prev.remove();prev=null}
    
    if(prev)return;
    var name=nm79(),pts=pt79(),dates=dt79(),verse=vv("#h61 .vban .tx"),ref=vv("#h61 .vban .rf");
    var d=dark(),th=d?"dark":"light";
    var C=d?{card:"#141a2e",card2:"#1b2340",bd:"#8a6a2f",txt:"#f5efe6",sub:"#cbbfa8",ttl:"#e8c987"}
             :{card:"#fffdf8",card2:"#fdf6e7",bd:"#e3cfa8",txt:"#5e1520",sub:"#7a6a52",ttl:"#7a1f2b"};
    /* اخفي محتوى الرئيسية القديم كله */
    [].forEach.call(h.children,function(c){if(c.id!=="b79")c.style.setProperty("display","none","important")});
    /* صفّر ارتفاع شريط الهيدر القديم (الفراغ اللي فوق) — وبيرجع لوحده عند أي تنقل */
    var sk=document.getElementById("sk74");
    if(sk){sk.style.setProperty("height","0","important");sk.style.setProperty("min-height","0","important");sk.style.setProperty("padding","0","important");sk.style.setProperty("overflow","hidden","important");sk.style.setProperty("border","0","important")}

    var root=el("div");root.id="b79";root.style.cssText="padding:0;margin-top:0";

    /* الجرس + زرار الثيم */
    var top=el("div");top.style.cssText="position:absolute;top:0;left:0;right:0;z-index:9;display:flex;align-items:center;justify-content:space-between;gap:8px;box-sizing:border-box;"
      +"padding:max(8px, calc(env(safe-area-inset-top, 0px) + 4px)) 12px 0;min-height:0";
    var left=el("div");left.id="h79left";left.style.cssText="display:flex;align-items:center;gap:8px";
    var tb=el("button",null,d?"☀ فاتح":"☾ غامق");tb.type="button";
    tb.style.cssText="flex:none;box-sizing:border-box;white-space:nowrap;background:"+(d?"rgba(20,26,46,.9)":"rgba(255,255,255,.9)")+";border:1px solid "+C.bd+";border-radius:999px;padding:5px 12px;font:inherit;font-size:12.5px;color:"+C.txt;
    tb.onclick=function(){var _nv=dark()?"light":"dark";try{localStorage.setItem("h79th",_nv)}catch(e){}try{localStorage.setItem("th",JSON.stringify(_nv))}catch(e){}
      document.documentElement.setAttribute("data-th",dark()?"dark":"light");
      var b=document.getElementById("b79");if(b)b.remove();window.__h79th=null;build();};
    var col=el("div");col.id="h79col";col.style.cssText="display:flex;flex-direction:column;align-items:center;gap:5px";
    col.appendChild(tb);top.appendChild(col);top.appendChild(left);root.appendChild(top);

    /* صورة الهيرو (اسم الكنيسة جزء منها) */
    var hero=el("div");
    hero.style.cssText="border-radius:0 0 24px 24px;overflow:hidden;margin:0;line-height:0;background:"+(d?"#101a30":"#f3e4c8");
    var himg=el("img");
    himg.src="hero79-"+th+".jpg?v=2";himg.alt="";
    himg.style.cssText="display:block;width:100%;height:auto";
    hero.appendChild(himg);
    root.appendChild(hero);

    /* التحية والتاريخ تحت الصورة */
    var who=el("div");
    who.style.cssText="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;padding:12px 2px 2px;color:"+C.txt;
    /* الصورة + الاسم في صف، والتاريخ تحتهم */
    var blk=el("div");blk.style.cssText="display:flex;flex-direction:column;gap:6px;min-width:0;flex:1 1 auto";
    var row=el("div");row.style.cssText="display:flex;align-items:center;gap:10px;min-width:0";
    var pic=ph79();
    var av=el("div");
    av.style.cssText="width:46px;height:46px;border-radius:999px;flex:none;border:2px solid #c9a86a;box-shadow:0 0 0 2px rgba(201,168,106,.22);overflow:hidden;display:flex;align-items:center;justify-content:center;background:"+(d?"#1b2340":"#f3e4c8")+";color:"+(d?"#e8c987":"#7a1f2b")+";font-weight:800;font-size:19px";
    if(pic){av.innerHTML='<img src="'+pic+'" alt="" style="width:100%;height:100%;object-fit:cover">'}
    else{av.textContent=(name||"؟").trim().charAt(0)}
    var nm=el("b",null,(name?"أهلاً "+name:"أهلاً بك"));
    nm.style.cssText="font-size:20px;font-weight:800;color:"+C.ttl+";white-space:nowrap;overflow:hidden;text-overflow:ellipsis";
    row.appendChild(av);row.appendChild(nm);
    var dt=el("span",null,(dates?dates+" · ":"")+cop79());
    dt.style.cssText="display:block;font-size:11.5px;color:"+C.sub+";opacity:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis";
    blk.appendChild(row);blk.appendChild(dt);
    /* كارت النقاط شمال */
    var chip=el("div");
    chip.style.cssText="display:flex;align-items:center;gap:7px;background:linear-gradient(135deg,#7a1f2b,#5e1520);border:1px solid #c9a86a;border-radius:16px;padding:5px 9px;color:#f3d98b;flex:none;white-space:nowrap";
    var star=el("span",null,"★");star.style.cssText="width:26px;height:26px;border-radius:999px;background:linear-gradient(135deg,#f0d79a,#c9a86a);color:#7a1f2b;display:flex;align-items:center;justify-content:center;font-size:14px;flex:none";
    var lab=el("span",null,'<span style="display:block;font-size:10.5px;opacity:.95;line-height:1.1">نقاطي</span><b style="display:block;font-size:15px;font-weight:800;line-height:1.15">'+(pts||"0")+'</b>');
    var chev=el("span",null,"‹");chev.style.cssText="font-size:15px;opacity:.8";
    chip.appendChild(star);chip.appendChild(lab);chip.appendChild(chev);
    who.appendChild(blk);who.appendChild(chip);root.appendChild(who);

    /* آية اليوم */
    if(verse){
      var vc=el("div");
      vc.style.cssText="position:relative;margin:14px 0 0;border:1.5px solid #c9a86a;border-radius:22px;padding:14px 14px 12px;overflow:hidden;color:#f3d98b;"
        +"background:linear-gradient(150deg,#101a30,#1b2340 55%,#2a2033);box-shadow:0 6px 20px rgba(0,0,0,.28)";
      var vh=el("div",null,'<span style="display:inline-flex;align-items:center;gap:6px;border:1px solid #c9a86a;border-radius:999px;padding:4px 12px;color:#f3d98b;font-size:12.5px;font-weight:700;background:rgba(0,0,0,.25)">'
        +'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#e8c987" stroke-width="1.8"><path d="M4 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4z"/><path d="M20 5h-6a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h6z"/></svg>آيَةُ الْيَوْمِ</span>');
      vh.style.cssText="display:flex;justify-content:flex-start";
      var vt=el("div",null,verse);
      vt.style.cssText="font-size:22px;line-height:1.7;font-weight:800;color:#f0d79a;text-align:center;margin:12px 0 8px";
      var vr=el("div",null,'<span style="opacity:.7">✦</span> '+(ref||"")+' <span style="opacity:.7">✦</span>');
      vr.style.cssText="text-align:center;font-size:12.5px;color:#e8c987;margin-bottom:12px";
      var vf=el("div");
      vf.style.cssText="display:flex;align-items:center;justify-content:space-between;gap:8px";
      var sb=el("button",null,'<span style="font-size:13px">⤴</span> مشاركة الآية');
      sb.type="button";
      sb.style.cssText="flex:none;background:linear-gradient(135deg,#f0d79a,#c9a86a);color:#5e1520;border:0;border-radius:999px;padding:8px 14px;font:inherit;font-size:12.5px;font-weight:800;display:flex;align-items:center;gap:6px";
      sb.onclick=function(){var t=verse+(ref?" — "+ref:"");
        try{if(typeof shareArt==="function"){shareArt(verse,ref||"");return}}catch(e){}
        try{if(navigator.share){navigator.share({text:t});return}}catch(e){}
        try{navigator.clipboard.writeText(t);sb.textContent="اتنسخت"}catch(e){}};
      var dots=el("div");dots.style.cssText="display:flex;gap:5px";
      [1,0,0].forEach(function(on,i){var dt=el("span");dt.style.cssText="width:"+(on?16:6)+"px;height:6px;border-radius:999px;background:"+(on?"#e8c987":"rgba(232,201,135,.35)");dots.appendChild(dt)});
      vf.appendChild(sb);vf.appendChild(dots);
      vc.appendChild(vh);vc.appendChild(vt);vc.appendChild(vr);vc.appendChild(vf);
      root.appendChild(vc);
    }

    /* المربعات */
    function h79leave(){
      try{
        var b=document.getElementById("b79"); if(b) b.remove();
        var h=document.getElementById("h61");
        if(h)[].forEach.call(h.children,function(c){c.style.removeProperty("display")});
        var bd=document.getElementById("body");
        if(bd)[].forEach.call(bd.children,function(c){c.style.removeProperty("display")});
      }catch(e){}
    }
    function h79row(fns){
      return function(){ h79leave(); for(var i=0;i<fns.length;i++){var f=fns[i];try{if(typeof f==="function"){f();return}}catch(e){}} };
    }
    function h79go(){for(var i=0;i<arguments.length;i++){var f=arguments[i];try{if(typeof f==="function"){f();return true}}catch(e){}}return false}
    var tiles=[["الكتاب المقدس","book",function(){h79go(window.books,function(){window.go&&go("bible")},function(){call("bib")})}],
               ["الصلوات","pray",function(){if(typeof go==="function"){go("prayers");return}h79go(window.pr,function(){window.go&&go("pray")})}],
               ["مكتبة","lib",function(){h79go(function(){libList("lib")})}],
               ["المسابقة","trophy",function(){h79go(function(){go("quiz")},window.quizcorner)}],
               ["اكتشف","comp",function(){h79go(function(){go("faith")},window.cathHub)}],
               ["الإيمان الكاثوليكي","cath",function(){h79go(window.cathHub,function(){go("cath")},function(){go("faith")})}],
               ["شمعة صلاة","candle",function(){location.href="shamaa.html"+(window.__ph122&&__ph122()?("#ph="+__ph122()):"")}]];
    var grid=el("div");grid.style.cssText="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:14px";
    tiles.forEach(function(t){
      var b=el("button");b.type="button";
      b.style.cssText="background:linear-gradient(160deg,"+C.card+","+C.card2+");border:1px solid "+C.bd+";border-radius:20px;padding:12px 6px;display:flex;flex-direction:column;align-items:center;gap:6px;color:"+C.txt+";font:inherit;font-size:12.5px";
      var ic=(t[1]==="candle")
        ?'<svg viewBox="0 0 24 24" width="46" height="46" fill="none" stroke="#b8892f" stroke-width="1.6"><path d="M12 3c1.6 1.8 2.2 3 2.2 4.2a2.2 2.2 0 1 1-4.4 0C9.8 6 10.4 4.8 12 3z"/><path d="M9 12h6v8H9z"/><path d="M5.5 21h13"/></svg>'
        :'<img src="t79-'+t[1]+'-'+th+'.png" alt="" style="width:52px;height:52px;object-fit:contain">';
      if(t[1]==="candle")b.style.gridColumn="2";
      b.innerHTML=ic+"<span>"+t[0]+"</span>";b.onclick=t[2];grid.appendChild(b);
    });
    root.appendChild(grid);

    function section(title,rows){
      var w=el("div");w.style.marginTop="18px";
      var hd=el("div",null,'<b style="font-size:16px">'+title+'</b><span style="width:4px;height:18px;border-radius:2px;background:#7a1f2b;flex:none"></span>');
      hd.style.cssText="display:flex;justify-content:space-between;align-items:center;color:"+C.ttl+";padding:0 2px 8px";
      w.appendChild(hd);
      rows.forEach(function(r){
        var b=el("button");b.type="button";
        b.style.cssText="width:100%;display:flex;align-items:center;gap:9px;background:"+C.card+";border:1px solid "+C.bd+";border-radius:18px;padding:8px;margin-bottom:10px;color:"+C.txt+";font:inherit;text-align:start";
        var key=r[2],photo=r[5],gold=d?"#e8c987":"#7a1f2b";
        var svg='<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="'+gold+'" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+(IC[key]||IC.read)+'</svg>';
        var right = photo
          ? '<img src="'+(r[6]===2?'pod-cover.jpg?v=1':'ph79-'+photo+'.jpg?v=2')+'" alt="" style="width:92px;height:62px;border-radius:13px;object-fit:'+(r[6]===2?'contain':'cover')+';flex:none'+(r[6]?';box-sizing:border-box;border:1px solid '+(d?"rgba(232,201,135,.5)":"rgba(122,31,43,.22)"):'')+'">'
          : '<span style="width:92px;height:62px;border-radius:13px;flex:none;display:flex;align-items:center;justify-content:center;border:1px solid '+(d?"rgba(232,201,135,.42)":"rgba(122,31,43,.22)")+';background:radial-gradient(120% 120% at 30% 20%,'+(d?"rgba(232,201,135,.16)":"rgba(122,31,43,.07)")+' 0%,'+(d?"#141a2e":"#fdf6e7")+' 70%)">'
            +'<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="'+gold+'" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">'+(IC[key]||IC.read)+'</svg></span>';
        var head = d ? '<span style="display:block;margin-bottom:4px;line-height:0">'+svg+'</span>' : '';
        var mid='<div style="flex:1 1 auto;min-width:0"><div>'+head+'<b style="display:block;font-size:14.5px;font-weight:800">'+r[0]+'</b></div>'
          +'<small style="display:block;opacity:.72;font-size:11.5px;margin-top:3px;line-height:1.5">'+r[1]+'</small></div>';
        var ic='',chv;
        if(d){ chv='<span style="flex:none;color:'+C.sub+';font-size:19px;line-height:1;padding:0 2px">‹</span>'; }
        else{
          ic='<span style="width:30px;height:30px;border-radius:999px;flex:none;display:flex;align-items:center;justify-content:center;background:rgba(122,31,43,.07)">'+svg+'</span>';
          chv='<span style="width:30px;height:30px;border-radius:999px;flex:none;display:flex;align-items:center;justify-content:center;border:1px solid '+C.bd+';color:'+C.sub+';font-size:15px">‹</span>';
        }
        b.innerHTML=right+mid+ic+chv;
        b.onclick=r[3];w.appendChild(b);
      });
      return w;
    }

    root.appendChild(section("أبرز المحتوى",[
      ["بودكاست","حلقات وتأملات قصيرة","pod",h79row([function(){window.podMain&&podMain()},function(){window.podOpen&&podOpen()},function(){go("pod")}]),"#7a1f2b","pod",2],
      ["قراءات اليوم","البولس والكاثوليكون والإبركسيس والمزمور والإنجيل","read",h79row([function(){window.rdt&&rdt()},function(){window.go&&go("read")}]),"#7a1f2b","read"],
      ["بداية اليوم ونهايته","مزامير باكر والنوم وقراءات اليوم","dawn",h79row([function(){window.bdn&&bdn()},function(){window.rdt&&rdt()}]),"#1f5f5b","dawn"],
      ["القطمارس","قراءات القداس واليوم","kat",h79row([function(){window.kmGrid&&kmGrid()},function(){window.kmDays&&kmDays()}]),"#1f5f5b","kat"],
      ["الأعياد والأصوام","صوم الميلاد (حساب شرقي، ينتهي ٦ يناير): بعد "+ar79(daysTo(1,6))+" يوم","feast",h79row([function(){window.feastCards&&feastCards()},function(){window.feastCard&&feastCard()}]),"#7a1f2b","feast"],
      ["تسبحة كيهك","أجزاء تسبحة كل يوم من أيام الأسبوع","kiahk",h79row([function(){window.go&&go("kiahk")},function(){location.assign("tasbeha.html?g=k")}]),"#7a1f2b","kiahk"],
      ["البصخة المقدسة","أسبوع الآلام: ليلة ويوم لكل يوم","pascha",h79row([function(){window.sunSpecial&&sunSpecial()},function(){window.go&&go("pascha")}]),"#7a1f2b","pascha"],
      ["الخولاجي","القداس الباسيلي - رفع بخور عشية وباكر","khoul",h79row([function(){window.khuList&&khuList()},function(){window.kholOpen62&&kholOpen62()}]),"#7a1f2b","kat"],
      ["آياتي المفضلة","احفظ آياتك المفضلة","fav",h79row([function(){window.go&&go("fav")},function(){window.go&&go("saved")}]),"#b08524","favh",1]]));

    [].forEach.call(h.children,function(c){if(c.id!=="b79")c.style.setProperty("display","none","important")});
    h.insertBefore(root,h.firstChild);
    try{var off=root.getBoundingClientRect().top+window.pageYOffset;if(off>0)root.style.marginTop="-"+(off)+"px"}catch(e){}
    h.style.setProperty("padding-top","0","important");
    try{document.body.style.setProperty("padding-bottom","calc(78px + env(safe-area-inset-bottom,0px))","important")}catch(e){}
    h.style.setProperty("margin-top","0","important");
    h.style.setProperty("padding-bottom","18px","important");
  }
  function settle(){var b=document.getElementById("b79");if(!b)return;var t=b.getBoundingClientRect().top+window.pageYOffset;if(Math.abs(t)>0.5){var cur=parseFloat(b.style.marginTop)||0;b.style.marginTop=(cur-t)+"px"}}
  function __t79(){try{build()}catch(e){}try{settle()}catch(e){}try{nav79()}catch(e){}try{bell79()}catch(e){}try{if(window.__RUI_DATA_TRY)window.__RUI_DATA_TRY()}catch(e){}}
  /* ١٨ ديسمبر: شيلنا الحلقة كل ٧٠٠ مللي — الصفحة كانت بترجف.
     بنرسم مرة، وبعدها عند التنقّل بس (رجوع/هاش/تغيير شاشة/رجوع للتطبيق). */
  try{window.__t79=__t79}catch(e){}
  __t79();setTimeout(__t79,300);setTimeout(__t79,900);
  try{window.addEventListener("popstate",function(){setTimeout(__t79,60)})}catch(e){}
  try{window.addEventListener("hashchange",function(){setTimeout(__t79,60)})}catch(e){}
  try{document.addEventListener("visibilitychange",function(){if(document.visibilityState==="visible")setTimeout(__t79,60)})}catch(e){}
  try{var _g79=window.go;if(typeof _g79==="function"){window.go=function(){var r=_g79.apply(this,arguments);setTimeout(__t79,60);return r}}}catch(e){}
  try{var _h79=window.home;if(typeof _h79==="function"){window.home=function(){var r=_h79.apply(this,arguments);setTimeout(__t79,60);return r}}}catch(e){}setTimeout(function(){build();settle();nav79();bell79()},250);(function(){var __sn=0;function __save(){try{
  if(__sn)return;
  var c=(typeof cur!=="undefined"&&cur)?cur:"home";
  if(c!=="home")return;
  if(!document.getElementById("b79"))return;
  var a=document.getElementById("app");
  if(!a||a.innerHTML.length<800)return;
  localStorage.setItem("home_html_v1",a.innerHTML);__sn=1;
}catch(e){}}[1200,2500,4000,6000].forEach(function(ms){setTimeout(__save,ms)})})();
})();
/* RUI-DATA: data layer hook */
(function(){window.__RUI_DATA_BOOT=(window.__RUI_DATA_BOOT||0)+1;try{
var KEY='rui_data_v1',SRC='https://church-7be0d569.github.io/ui-data.json';
function A(d){try{if(!d)return;var r=document.documentElement;if(d.css){var st=document.getElementById('rui-data-css')||document.createElement('style');st.id='rui-data-css';st.textContent=d.css;if(!st.parentNode)document.head.appendChild(st)}if(d.theme)for(var k in d.theme){r.style.setProperty(k,d.theme[k])}
if(d.hide&&d.hide.length)for(var i=0;i<d.hide.length;i++){var e=document.querySelector(d.hide[i]);if(e)e.style.display='none'}
if(d.text)for(var s in d.text){var el=document.querySelector(s);if(el)el.textContent=d.text[s]}
window.__RUI_DATA_APPLIED=1}catch(e){}}
function GO(){try{var x=new XMLHttpRequest();x.open('GET',SRC+'?t='+Date.now(),true);x.timeout=5000;
x.onload=function(){try{if(x.status!==200)return;var d=JSON.parse(x.responseText);if(!d||typeof d.v!=='number')return;localStorage.setItem(KEY,JSON.stringify(d));A(d);window.__RUI_DATA_FETCH=1}catch(e){}};
x.send()}catch(e){}}
try{var c=localStorage.getItem(KEY);if(c)A(JSON.parse(c))}catch(e){}
var _last=0;window.__RUI_DATA_TRY=function(){if(window.__RUI_DATA_FETCH)return;var n=Date.now();if(n-_last<8000)return;_last=n;GO()};setTimeout(GO,4000);
}catch(e){window.__RUI_DATA_ERR=String(e&&e.message)}})();
