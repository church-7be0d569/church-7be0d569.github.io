/* v121: share footer: app label, caption, divider, church name. */
(function(){
if(window.__plus)return;window.__plus=1;
/* v120: لو حساب الجهاز مش موجود على السيرفر، امسح التسجيل المحلي واطلب تسجيل من جديد */
(function(){try{
var KEY='sg_acct_v1',PROF='sg_prof_v1';
var ph='';try{ph=localStorage.getItem(KEY)||''}catch(e){return}
if(!/^01[0125]\d{8}$/.test(ph))return;
var done=false;
var timer=setTimeout(function(){done=true},8000);
fetch('https://church-push.parish-7be0d569.workers.dev/acct/check',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({phone:ph})})
.then(function(r){if(done||!r.ok)return null;return r.json()})
.then(function(j){if(done||!j||j.ok!==true||j.exists!==false)return;done=true;clearTimeout(timer);var bl=j.blocked===true;
try{localStorage.removeItem(KEY);localStorage.removeItem(PROF);localStorage.removeItem('sg_pend_v1')}catch(e){}
var go=function(){try{if(window.Signup&&typeof window.Signup.open==='function')window.Signup.open();if(bl)setTimeout(function(){var e=document.getElementById('sg-err');if(e)e.textContent='الرقم ده موقوف ومينفعش يدخل التطبيق. لو شايف إن ده غلط كلّم كاهن الرعية.'},150)}catch(e){}};
if(window.Signup)go();else{if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else setTimeout(go,400)}
}).catch(function(){done=true;clearTimeout(timer)});
}catch(e){}})();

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
var CH="";try{CH=String(document.title||"").replace(/\s+/g," ").trim()}catch(e){}
var im=new Image();im.onload=function(){try{
var w=im.naturalWidth,h=im.naturalHeight;
var pad=Math.round(w*.06),lf=Math.round(w*.026),cf=Math.round(w*.036),nf=Math.round(w*.026),uf=Math.round(w*.021);
var llh=Math.round(lf*1.5),clh=Math.round(cf*1.62),nlh=Math.round(nf*1.55),ulh=Math.round(uf*1.5);
var dv=Math.round(pad*.5),dlh=dv*2;
var txt=String(x.b||"").replace(/\s+/g," ").trim();
var c=document.createElement("canvas"),g=c.getContext("2d");
g.font=cf+"px sans-serif";
var maxw=w-pad*2,words=txt?txt.split(" "):[],lines=[],cur="";
for(var q=0;q<words.length;q++){var tt=cur?cur+" "+words[q]:words[q];if(g.measureText(tt).width>maxw&&cur){lines.push(cur);cur=words[q]}else cur=tt}
if(cur)lines.push(cur);
if(lines.length>6){lines=lines.slice(0,6);lines[5]=lines[5].replace(/\s+\S*$/,"")+" …"}
var band=pad+llh+Math.round(pad*.25)+(lines.length?clh*lines.length:0)+dlh+nlh+Math.round(pad*.55);
c.width=w;c.height=h+band;
g=c.getContext("2d");
g.drawImage(im,0,0);
g.fillStyle="#ffffff";g.fillRect(0,h,w,band);
g.textAlign="center";g.textBaseline="middle";g.direction="rtl";
var y=h+pad;
g.fillStyle="#8a6d1f";g.font=lf+"px sans-serif";g.fillText("تطبيق الكنيسة",w/2,y+llh/2);
y+=llh+Math.round(pad*.25);
if(lines.length){g.fillStyle="#2a1a12";g.font=cf+"px sans-serif";for(var k3=0;k3<lines.length;k3++){g.fillText(lines[k3],w/2,y+clh/2);y+=clh}}
g.strokeStyle="#d9c48a";g.lineWidth=Math.max(2,Math.round(w*.0025));g.beginPath();g.moveTo(Math.round(w*.18),y+dv);g.lineTo(Math.round(w*.82),y+dv);g.stroke();
y+=dlh;
if(CH){g.fillStyle="#6b1f2a";g.font=nf+"px sans-serif";g.fillText(CH,w/2,y+nlh/2);y+=nlh}
N.shareImage(c.toDataURL("image/png").split(",")[1],"news.png")
}catch(e){note("المشاركة: "+((e&&e.message)||e))}};im.onerror=function(){note("تعذر تحميل الصورة")};im.crossOrigin="anonymous";im.src=x.img+(String(x.img).indexOf("?")<0?"?cors=1":"");return}
if(navigator.share){var go=function(b){var f=null;try{if(b)f=new File([b],"news.jpg",{type:b.type||"image/jpeg"})}catch(e){}
try{if(f&&navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:x.t||"",text:cap}).catch(function(){});return}}catch(e){}
try{navigator.share({title:x.t||"",text:x.t||"",url:u}).catch(function(){})}catch(e){copy(cap);note("اللينك اتنسخ")}};
var b=NB[x.img];if(b&&b.size)go(b);else fetch(x.img).then(function(r){return r.blob()}).then(go).catch(function(){go(null)});return}
copy(cap);note("الكابشن واللينك اتنسخوا")};
})();
