/* v2: kids stories + verse search + feast cards as visible cards on the home list */
(function(){
  function mk(id,title,sub,fn){
    var b=document.createElement("button");
    b.id=id;b.className="tile m43";b.type="button";
    b.innerHTML="<b>"+title+"</b><span>"+sub+"</span>";
    b.onclick=function(){try{fn()}catch(e){}};
    return b;
  }
  function add(){
    try{
      var body=document.getElementById("body");
      if(!body)return;
      var anchor=body.querySelector(".tile.vod");
      if(!anchor){
        var kids=[].slice.call(body.children);
        for(var j=0;j<kids.length;j++){
          var t=kids[j];
          if(/\btile\b/.test(t.className||"")&&t.offsetParent&&!/^\s*تجريبي/.test(t.textContent)){anchor=t;break}
        }
      }
      var defs=[
        ["k52tile","قصص الأطفال","قصص من الكتاب المقدس بأسلوب بسيط، مع تسجيل صوتي لكل قصة",function(){window.kids()}],
        ["vs50tile","بحث في الآيات","دوّر على أي آية في الكتاب المقدس من غير إنترنت",function(){window.vs50()}],
        ["fc51tile","بطاقات الأعياد","بطاقة معايدة جاهزة للمشاركة، بالتاريخ الغربي والشرقي",function(){window.feastCards()}]
      ];
      var pos=anchor;
      for(var i=defs.length-1;i>=0;i--){
        var d=defs[i],el=document.getElementById(d[0]);
        if(!el){el=mk(d[0],d[1],d[2],d[3]);}
        else{
          if(!/\bm43\b/.test(el.className||""))el.className=((el.className||"")+" m43").trim();
          el.style.display="";
        }
        if(pos&&pos.parentNode&&el!==pos)pos.parentNode.insertBefore(el,pos);
        else if(!pos)body.appendChild(el);
        pos=el;
      }
    }catch(e){}
  }
  window.k52add=add;
  var h0=window.home;
  if(typeof h0==="function"){window.home=function(){var r=h0.apply(this,arguments);setTimeout(add,0);setTimeout(add,300);return r}}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",add);else add();
  setTimeout(add,700);setTimeout(add,2000);setTimeout(add,4000);
})();
