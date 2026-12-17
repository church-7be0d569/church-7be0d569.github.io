/* v3: kids stories + verse search + feast cards as visible cards at the top of the home list */
(function(){
  var DEFS=[
    ["k52tile","قصص الأطفال","قصص من الكتاب المقدس بأسلوب بسيط، مع تسجيل صوتي لكل قصة","kids"],
    ["vs50tile","بحث في الآيات","دوّر على أي آية في الكتاب المقدس من غير إنترنت","vs50"],
    ["fc51tile","بطاقات الأعياد","بطاقة معايدة جاهزة للمشاركة، بالتاريخ الغربي والشرقي","feastCards"]
  ];
  function mk(id,title,sub,fn){
    var b=document.createElement("button");
    b.id=id;b.className="tile m43";b.type="button";
    b.innerHTML="<b>"+title+"</b><span>"+sub+"</span>";
    b.onclick=function(){try{if(typeof window[fn]==="function")window[fn]()}catch(e){}};
    return b;
  }
  function add(){
    try{
      var body=document.getElementById("body");
      if(!body)return;
      var anchor=body.querySelector(".tile.vod");
      if(!anchor)return;
      var pos=anchor;
      for(var i=DEFS.length-1;i>=0;i--){
        var d=DEFS[i],el=document.getElementById(d[0]);
        if(!el)el=mk(d[0],d[1],d[2],d[3]);
        if(!/\bm43\b/.test(el.className||""))el.className=((el.className||"")+" m43").trim();
        try{el.style.setProperty("display","flex","important")}catch(e){el.style.display="flex"}
        if(pos&&pos.parentNode&&el!==pos&&el.nextSibling!==pos)pos.parentNode.insertBefore(el,pos);
        pos=el;
      }
    }catch(e){}
  }
  window.k52add=add;
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",add);else add();
  setInterval(add,1200);
})();
