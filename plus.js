/* v117: per-news links. */
(function(){
if(window.__plus)return;window.__plus=1;
var BASE="https://church-7be0d569.github.io/";
var UA=navigator.userAgent||"";
var IOS=/iPad|iPhone|iPod/.test(UA)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
var STAND=!!(navigator.standalone||(window.matchMedia&&matchMedia("(display-mode: standalone)").matches));
function note(m){try{var d=document.createElement("div");d.textContent=m;d.style.cssText="position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:999;background:#3B2A20;color:#fff;padding:11px 18px;border-radius:999px;font-size:14px;font-family:inherit;direction:rtl;max-width:88%;text-align:center";document.body.appendChild(d);setTimeout(function(){try{d.remove()}catch(e){}},3200)}catch(e){}}
function nid(x){var s=(x.t||"")+"|"+(x.d||""),h=5381;for(var i=0;i<s.length;i++)h=((h*33)^s.charCodeAt(i))>>>0;return h.toString(36)}
function link(x){return BASE+"n-"+nid(x)+".html"}
function copy(t){try{var ta=document.createElement("textarea");ta.value=t;ta.style.cssText="position:fixed;top:0;left:0;opacity:0";document.body.appendChild(ta);ta.focus();ta.select();var ok=document.execCommand("copy");ta.remove();if(!ok&&navigator.clipboard)navigator.clipboard.writeText(t);return true}catch(e){try{navigator.clipboard.writeText(t);return true}catch(z){}}return false}
var NB={};
function prefetch(x){if(!x.img||NB[x.img])return;NB[x.img]=1;fetch(x.img).then(function(r){return r.blob()}).then(function(b){NB[x.img]=b}).catch(function(){NB[x.img]=0})}
/* deep link: keep the address in sync with the open news item */
function setHash(h){try{history.replaceState(null,"",location.pathname+location.search+h)}catch(e){}}
if(typeof nwd==="function"){var _n=nwd;nwd=function(i){_n(i);try{var x=NEWS[i];if(x){setHash("#n="+nid(x));prefetch(x)}}catch(e){}}}
if(typeof nws==="function"){var _s=nws;nws=function(){_s();setHash("")}}
function openLink(){var m=/[#&]n=([0-9a-z]+)/.exec(location.hash||"");if(!m||typeof NEWS==="undefined")return;for(var i=0;i<NEWS.length;i++){if(nid(NEWS[i])===m[1]){try{nwd(i)}catch(e){}return}}}
setTimeout(openLink,80);
/* share: text = title + link */
window.shn=function(i){var x=NEWS[i]||{},u=link(x),t=(x.t||"")+"\n"+u,N=window.Native;
if(N&&typeof N.shareText!=="undefined"){try{N.shareText(t)}catch(e){note("المشاركة: "+((e&&e.message)||e))}return}
if(navigator.share){try{navigator.share({title:x.t||"",text:x.t||"",url:u}).catch(function(){});return}catch(e){}}
copy(t);note("اللينك اتنسخ، الصقه في واتساب")};
/* share image: iPhone/web sends image + title + link together; the Android app cannot attach a caption, so the link is printed under the image and the caption is copied */
window.shni=function(i){var x=NEWS[i]||{},u=link(x),cap=(x.t||"")+"\n"+u,N=window.Native;
if(!x.img){window.shn(i);return}
if(N&&typeof N.shareImage!=="undefined"){
var im=new Image();im.onload=function(){try{var w=im.naturalWidth,h=im.naturalHeight,s=Math.round(w/9),c=document.createElement("canvas");c.width=w;c.height=h+s;var g=c.getContext("2d");g.drawImage(im,0,0);g.fillStyle="#3B2A20";g.fillRect(0,h,w,s);g.fillStyle="#fff";g.textAlign="center";g.textBaseline="middle";var fs=Math.round(s*.42),tx=u.replace(/^https?:\/\//,"");do{g.font=fs+"px sans-serif";fs-=2}while(g.measureText(tx).width>w*.92&&fs>10);g.fillText(tx,w/2,h+s/2);N.shareImage(c.toDataURL("image/png").split(",")[1],"news.png")}catch(e){note("المشاركة: "+((e&&e.message)||e))}};im.onerror=function(){note("تعذر تحميل الصورة")};im.crossOrigin="anonymous";im.src=x.img+(String(x.img).indexOf("?")<0?"?cors=1":"");return}
if(navigator.share){var go=function(b){var f=null;try{if(b)f=new File([b],"news.jpg",{type:b.type||"image/jpeg"})}catch(e){}
try{if(f&&navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:x.t||"",text:cap}).catch(function(){});return}}catch(e){}
try{navigator.share({title:x.t||"",text:x.t||"",url:u}).catch(function(){})}catch(e){copy(cap);note("اللينك اتنسخ")}};
var b=NB[x.img];if(b&&b.size)go(b);else fetch(x.img).then(function(r){return r.blob()}).then(go).catch(function(){go(null)});return}
copy(cap);note("الكابشن واللينك اتنسخوا")};
})();
