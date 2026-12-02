/* extras55.js - الخولاجي: فتح صفحة الخولاجي من الصفحة الرئيسية */
(function(){
  var HREF="./kholagy.html";
  function add(){
    try{
      var body=document.getElementById("body"); if(!body)return;
      var anchor=body.querySelector(".tile.vod"); if(!anchor)return;
      var b=document.getElementById("k55tile");
      if(!b){b=document.createElement("button");b.id="k55tile";b.type="button";b.className="tile m43";
        b.innerHTML="<b>الخولاجي</b><span>القداس الباسيلي — رفع بخور عشية وباكر</span>";
        b.onclick=function(){location.href=HREF};}
      try{b.style.setProperty("display","flex","important")}catch(e){b.style.display="flex"}
      if(anchor.parentNode&&b!==anchor&&anchor.nextSibling!==b)anchor.parentNode.insertBefore(b,anchor.nextSibling);
    }catch(e){}
  }
  window.k55add=add;
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",add);else add();
  setInterval(add,1200);
})();
