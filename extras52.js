/* v1: kids stories card on the home list (visible without swiping) */
(function(){
  function add(){
    try{
      var b=document.getElementById("body");
      if(!b||typeof window.kids!=="function")return;
      if(document.getElementById("k52tile"))return;
      var anchor=b.querySelector(".tile.vod");
      if(!anchor){
        var kids=[].slice.call(b.children);
        for(var i=0;i<kids.length;i++){
          var t=kids[i];
          if(/\btile\b/.test(t.className||"")&&t.offsetParent&&!/^\s*تجريبي/.test(t.textContent)){anchor=t;break}
        }
      }
      var btn=document.createElement("button");
      btn.id="k52tile";
      btn.className="tile m43";
      btn.type="button";
      btn.innerHTML="<b>قصص الأطفال</b><span>قصص من الكتاب المقدس بأسلوب بسيط، مع تسجيل صوتي لكل قصة</span>";
      btn.onclick=function(){try{window.kids()}catch(e){}};
      if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(btn,anchor);
      else b.appendChild(btn);
    }catch(e){}
  }
  window.k52add=add;
  var h0=window.home;
  if(typeof h0==="function"){
    window.home=function(){var r=h0.apply(this,arguments);setTimeout(add,0);setTimeout(add,300);return r};
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",add);else add();
  setTimeout(add,700);setTimeout(add,2000);setTimeout(add,4000);
})();
