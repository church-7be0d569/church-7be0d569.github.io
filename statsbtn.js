/* statsbtn.js - private stats shortcut, only on the parish admin's own device */
(function(){
  function me(){try{return (localStorage.getItem("sg_acct_v1")||"").replace(/\D/g,"")}catch(e){return ""}}
  function add(){
    if(me()!=="01551966162")return;
    if(document.getElementById("adm-stats"))return;
    var b=document.createElement("button");b.id="adm-stats";b.type="button";
    b.style.cssText="position:fixed;bottom:14px;left:14px;z-index:50;background:#c9a24b;color:#2b1a12;border:0;border-radius:14px;padding:10px 14px;font-family:inherit;font-size:14px;font-weight:700;box-shadow:0 4px 14px #0003";
    b.textContent="إحصائيات الرعية";
    b.onclick=function(){var k=prompt("مفتاح الإحصائيات");if(k)location.href="https://church-push.parish-7be0d569.workers.dev/stats?t="+encodeURIComponent(k)};
    document.body.appendChild(b);
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",add);else add();
  setTimeout(add,1200);
})();
