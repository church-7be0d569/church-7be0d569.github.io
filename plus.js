/* v117 staged: per-news links + iPhone mode. */
(function(){
if(window.__plus)return;window.__plus=1;
var BASE="https://church-7be0d569.github.io/";
var UA=navigator.userAgent||"";
var IOS=/iPad|iPhone|iPod/.test(UA)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
var STAND=!!(navigator.standalone||(window.matchMedia&&matchMedia("(display-mode: standalone)").matches));
function note(m){try{var d=document.createElement("div");d.textContent=m;d.style.cssText="position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:999;background:#3B2A20;color:#fff;padding:11px 18px;border-radius:999px;font-size:14px;font-family:inherit;direction:rtl;max-width:88%;text-align:center";document.body.appendChild(d);setTimeout(function(){try{d.remove()}catch(e){}},3200)}catch(e){}}
function nid(x){var s=(x.t||"")+"|"+(x.d||""),h=5381;for(var i=0;i<s.length;i++)h=((h*33)^s.charCodeAt(i))>>>0;return h.toString(36)}
function link(x){return BASE+"#n="+nid(x)}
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
if(N&&typeof N.shareText!=="undefined"){try{N.shareText(t);return}catch(e){copy(t);note("اللينك اتنسخ");return}}
if(navigator.share){try{navigator.share({title:x.t||"",text:x.t||"",url:u}).catch(function(){});return}catch(e){}}
copy(t);note("اللينك اتنسخ، الصقه في واتساب")};
/* share image: iPhone/web sends image + title + link together; the Android app cannot attach a caption, so the link is printed under the image and the caption is copied */
window.shni=function(i){var x=NEWS[i]||{},u=link(x),cap=(x.t||"")+"\n"+u,N=window.Native;
if(!x.img){window.shn(i);return}
if(N&&typeof N.shareImage!=="undefined"){var cp=copy(cap);if(cp)note("الكابشن واللينك اتنسخوا، الصقهم مع الصورة");
var im=new Image();im.onload=function(){try{var w=im.naturalWidth,h=im.naturalHeight,s=Math.round(w/9),c=document.createElement("canvas");c.width=w;c.height=h+s;var g=c.getContext("2d");g.drawImage(im,0,0);g.fillStyle="#3B2A20";g.fillRect(0,h,w,s);g.fillStyle="#fff";g.textAlign="center";g.textBaseline="middle";var fs=Math.round(s*.42),tx=u.replace(/^https?:\/\//,"");do{g.font=fs+"px sans-serif";fs-=2}while(g.measureText(tx).width>w*.92&&fs>10);g.fillText(tx,w/2,h+s/2);N.shareImage(c.toDataURL("image/png").split(",")[1],"news.png")}catch(e){note("المشاركة: "+((e&&e.message)||e))}};im.onerror=function(){note("تعذر تحميل الصورة")};im.src=x.img;return}
if(navigator.share){var go=function(b){var f=null;try{if(b)f=new File([b],"news.jpg",{type:b.type||"image/jpeg"})}catch(e){}
try{if(f&&navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:x.t||"",text:cap}).catch(function(){});return}}catch(e){}
try{navigator.share({title:x.t||"",text:x.t||"",url:u}).catch(function(){})}catch(e){copy(cap);note("اللينك اتنسخ")}};
var b=NB[x.img];if(b&&b.size)go(b);else fetch(x.img).then(function(r){return r.blob()}).then(go).catch(function(){go(null)});return}
copy(cap);note("الكابشن واللينك اتنسخوا")};
/* iPhone mode */
if(!IOS)return;
var st=document.createElement("style");st.textContent="#apkb{display:none!important}body{-webkit-text-size-adjust:100%}"+(STAND?"header{padding-top:calc(env(safe-area-inset-top) + 8px)}body{padding-bottom:env(safe-area-inset-bottom)}":"")+".iosh{position:fixed;left:10px;right:10px;bottom:12px;z-index:998;background:#fff;color:#3B2A20;border:1.5px solid #E6D9C0;border-radius:18px;padding:14px 16px;box-shadow:0 8px 30px rgba(0,0,0,.25);direction:rtl;font-family:inherit;font-size:15px;line-height:1.7}.iosh b{display:block;font-size:16px;margin-bottom:4px}.iosh ol{margin:4px 22px 8px 0;padding:0}.iosh button{width:100%;padding:11px;border:0;border-radius:12px;background:#3B2A20;color:#fff;font-family:inherit;font-size:15px}.iosh svg{vertical-align:middle;width:18px;height:18px}";document.head.appendChild(st);
[["apple-mobile-web-app-capable","yes"],["apple-mobile-web-app-title","مارجرجس"],["apple-mobile-web-app-status-bar-style","black-translucent"]].forEach(function(a){var m=document.createElement("meta");m.name=a[0];m.content=a[1];document.head.appendChild(m)});
function hint(){if(STAND)return;if(document.getElementById("v71o")||document.getElementById("wnov")){setTimeout(hint,4000);return}var off;try{off=localStorage.getItem("iosHint")}catch(e){}if(off||document.querySelector(".iosh"))return;
var other=/CriOS|FxiOS|EdgiOS|OPiOS/.test(UA);var d=document.createElement("div");d.className="iosh";
d.innerHTML="<b>ثبّت التطبيق على الآيفون</b>"+(other?"<div>افتح الموقع من متصفح سفاري (Safari) أولاً، ثم:</div>":"")+"<ol><li>اضغط زر المشاركة <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#3B2A20\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 3v12M8 7l4-4 4 4M5 11v9h14v-9\"/></svg> أسفل الشاشة</li><li>اختر «إضافة إلى الشاشة الرئيسية»</li><li>اضغط «إضافة»</li></ol><button type=\"button\">تمام</button>";
d.querySelector("button").onclick=function(){try{localStorage.setItem("iosHint","1")}catch(e){}d.remove()};document.body.appendChild(d)}
setTimeout(hint,1200);
/* push note + Android-only texts */
var NOPM=!("PushManager" in window);
if(NOPM){window.pushOk=function(){return typeof PUSH_URL==="string"&&!!PUSH_URL};window.pushSt=function(){return Promise.resolve(false)};window.pushTg=function(){var m=document.getElementById("pushm");if(m)m.textContent=STAND?"التنبيهات تحتاج iOS 16.4 أو أحدث.":"على الآيفون: أضف التطبيق إلى الشاشة الرئيسية أولاً (من زر المشاركة في سفاري)، ثم افتحه من الأيقونة وفعّل التنبيه من هنا. يحتاج iOS 16.4 أو أحدث."}}
function fix(){var ns=document.querySelectorAll(".note");for(var i=0;i<ns.length;i++){var n=ns[i];if(!n.__i&&/تطبيق الأندرويد فقط/.test(n.textContent)){n.__i=1;n.textContent="هذه الميزة غير متاحة على الآيفون حاليًا."}}}
try{new MutationObserver(fix).observe(document.getElementById("app"),{childList:true,subtree:true});fix()}catch(e){}
})();
