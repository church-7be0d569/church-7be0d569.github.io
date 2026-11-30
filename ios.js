/* iPhone mode (test page only). */
(function(){
if(window.__ios)return;window.__ios=1;
var UA=navigator.userAgent||"";
var IOS=true;
var STAND=!!(navigator.standalone||(window.matchMedia&&matchMedia("(display-mode: standalone)").matches));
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
