/* extras56.js - فهرس الأقسام في الصفحة الرئيسية. لا يظهر قسم بلا محتوى. */
(function(){
  var SECTIONS=[
    {t:"الْكِتَاب الْمُقَدَّس",items:[
      {t:"الْعَهْد الْقَدِيم",s:"أسفار العهد القديم",go:"bible",fn2:"ot"},
      {t:"الْعَهْد الْجَدِيد",s:"أسفار العهد الجديد",go:"bible",fn2:"nt"}
    ]},
    {t:"الْكُتُب الطَّقْسِيَّة",items:[
      {t:"الْخُولَاجِي",s:"الْقُدَّاس الْبَاسِيلِي — رَفْع بَخُور عَشِيَّة وَبَاكِر",href:"./kholagy.html"}
    ]},
    {t:"خُطَط الْقِرَاءَة",items:[
      {t:"خُطَط الْقِرَاءَة",s:"اقرأ بهدوء — خطة لكل أسبوع",fn:"plansView"}
    ]},
    {t:"كُنُوز كَنِيسَتِنَا",items:[]}
  ];
  function css(){
    if(document.getElementById("sec56css"))return;
    var st=document.createElement("style");st.id="sec56css";
    st.textContent=
      ".sec56{margin:16px 0 6px}"+
      ".sec56 h4{font-size:12.5px;font-weight:700;color:#8b7a72;margin:0 2px 8px;letter-spacing:0}"+
      ".sec56 .si{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;text-align:right;background:#fff;border:1px solid #e6ddd7;border-radius:14px;padding:13px 14px;margin-bottom:8px;font-family:inherit;color:#3b2a26}"+
      ".sec56 .si b{font-size:15.5px;font-weight:700;display:block}"+
      ".sec56 .si span{font-size:12px;color:#8b7a72;display:block;margin-top:3px}"+
      ".sec56 .si i{font-style:normal;font-size:16px;color:#a8968d}";
    document.head.appendChild(st);
  }
  function build(){
    var body=document.getElementById("body"); if(!body)return;
    var c=(typeof cur!=="undefined"?cur:"home");
    if(c!=="home"){ var gone=document.getElementById("sec56"); if(gone)gone.remove(); return; }
    var old=document.getElementById("sec56"); if(old&&old.parentNode===body.querySelector("#q")&&false){} if(old&&document.getElementById("sec56more")&&old.isConnected)return; if(old)old.remove();
    var live=SECTIONS.filter(function(s){return s.items&&s.items.length});
    if(!live.length)return;
    var wrap=document.createElement("div");wrap.id="sec56";
    wrap.style.marginBottom="22px";
    var top=document.createElement("div");top.className="sec56 top";top.style.margin="18px 0 2px";
    var th=document.createElement("h4");th.textContent="الأقسام";top.appendChild(th);wrap.appendChild(top);
    live.forEach(function(s){
      var sec=document.createElement("div");sec.className="sec56";
      var solo=(s.items.length===1&&s.items[0].t===s.t);
      if(!solo){var h=document.createElement("h4");h.textContent=s.t;sec.appendChild(h);}
      s.items.forEach(function(it){
        var b=document.createElement("button");b.className="si";b.type="button";
        var txt=document.createElement("div");
        var bb=document.createElement("b");bb.textContent=it.t;txt.appendChild(bb);
        if(it.s){var sp=document.createElement("span");sp.textContent=it.s;txt.appendChild(sp)}
        var ar=document.createElement("i");ar.textContent="‹";
        b.appendChild(txt);b.appendChild(ar);
        if(it.go){b.onclick=function(){try{go(it.go);if(it.fn2&&typeof books==="function")books(it.fn2);scrollTo(0,0)}catch(e){}}}
        else if(it.href){b.onclick=function(){location.href=it.href}}
        else if(it.fn){b.onclick=function(){try{window[it.fn]()}catch(e){}}}
        sec.appendChild(b);
      });
      wrap.appendChild(sec);
    });
    var anchor=document.getElementById("q");
    if(anchor&&anchor.parentNode){anchor.parentNode.insertBefore(wrap,anchor.nextSibling)}
    else{body.insertBefore(wrap,body.firstChild)}
    var t55=document.getElementById("k55tile"); if(t55)t55.style.display="none";
    if(!document.getElementById("sec56more")){
      var nx=wrap.nextElementSibling;
      if(nx){
        var dv=document.createElement("div");dv.id="sec56more";
        dv.style.cssText="margin:26px 2px 10px;font-size:12.5px;font-weight:700;color:#8b7a72";
        dv.textContent="المَزِيد";
        wrap.parentNode.insertBefore(dv,wrap.nextSibling);
      }
    }
  }
  css();
  build();
  setInterval(build,1200);
})();
