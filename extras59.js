/* extras59.js - one quiet line at the bottom of home: age of the data. Never moves the page. */
(function(){
  var K="sync59";
  function getT(){try{return +localStorage.getItem(K)||0}catch(e){return 0}}
  var failed=false;
  var rx=/parish\.json|meetings\.json|sched\.json|news/;
  var of=window.fetch;
  if(of){window.fetch=function(u){
    var url=typeof u==="string"?u:(u&&u.url)||"";
    var p=of.apply(this,arguments);
    if(rx.test(url)){p.then(function(r){if(r&&r.ok){failed=false;try{localStorage.setItem(K,String(Date.now()))}catch(e){}paint()}else{failed=true;paint()}},function(){failed=true;paint()})}
    return p};}
  function fmt(t){try{return new Date(t).toLocaleTimeString("ar-EG",{hour:"numeric",minute:"2-digit",hour12:true})}catch(e){return ""}}
  function txt(){var t=getT();if(!t)return "";var off=(navigator.onLine===false)||failed;
    return (off?"آخر دخول بالنت كان الساعة ":"آخر تحديث الساعة ")+fmt(t)}
  function paint(){var el=document.getElementById("sync59");if(!el)return;var s=txt();if(el.textContent!==s)el.textContent=s}
  function ensure(){try{
    var body=document.getElementById("body");if(!body)return;
    var c=(typeof cur!=="undefined"?cur:"home");
    var el=document.getElementById("sync59");
    if(c!=="home"){if(el)el.remove();return}
    if(!el){el=document.createElement("div");el.id="sync59";el.style.cssText="text-align:center;font-size:11.5px;color:#a8968d;margin:18px 0 10px;min-height:16px;line-height:16px";body.appendChild(el)}
    else if(el.parentNode!==body||el!==body.lastElementChild){body.appendChild(el)}
    paint();
  }catch(e){}}
  addEventListener("online",paint);addEventListener("offline",paint);
  setInterval(ensure,2000);setTimeout(ensure,1500);
})();
