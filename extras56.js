/* extras56.js - فهرس الأقسام في الصفحة الرئيسية. لا يظهر قسم بلا محتوى. */
(function(){
  var SECTIONS=[
    {t:"الْكِتَاب الْمُقَدَّس",items:[
      {t:"الْكِتَاب الْمُقَدَّس",s:"الْعَهْد الْقَدِيم وَالْجَدِيد",go:"bible"}
    ]},
    {t:"الْكُتُب الطَّقْسِيَّة",items:[
      {t:"الْخُولَاجِي",s:"الْقُدَّاس الْبَاسِيلِي — رَفْع بَخُور عَشِيَّة وَبَاكِر",href:"./kholagy.html"}
    ]},
    {t:"مَعْرِفَة الْكَنِيسَة",items:[]}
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
    var old=document.getElementById("sec56"); if(old)old.remove();
    var live=SECTIONS.filter(function(s){return s.items&&s.items.length});
    if(!live.length)return;
    var wrap=document.createElement("div");wrap.id="sec56";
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
        if(it.go){b.onclick=function(){try{go(it.go);scrollTo(0,0)}catch(e){}}}
        else if(it.href){b.onclick=function(){location.href=it.href}}
        sec.appendChild(b);
      });
      wrap.appendChild(sec);
    });
    var anchor=document.getElementById("q");
    if(anchor&&anchor.parentNode){anchor.parentNode.insertBefore(wrap,anchor.nextSibling)}
    else{body.insertBefore(wrap,body.firstChild)}
    var t55=document.getElementById("k55tile"); if(t55)t55.style.display="none";
  }
  css();
  build();
  setInterval(build,1200);
})();
