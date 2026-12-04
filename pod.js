/* تأمل اليوم: قسم مستقل تحت المزيد. الحلقة ١ فيديو، ٢ و٣ صوت. */
(function(){
if(window.__pod99)return;window.__pod99=1;
function E(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}
var TAG='';
var PD=null;
function lp(cb){if(PD)return cb(PD);fetch("pod.json",{cache:"no-cache"}).then(function(r){return r.json()}).then(function(d){PD=d;cb(d)}).catch(function(){cb([])})}
window.podMain=function(){lp(function(d){
var h='<button class="back" onclick="more43all()">← المزيد</button><h2>تأمل اليوم</h2><p class="sub">تأمل قصير بصوتين، نحو ثلاث دقائق.</p>'+TAG;
if(!d.length){h+='<p class="sub">لا توجد تأملات بعد.</p>'}else{
var dt=new Date(),n=Math.floor(Date.UTC(dt.getFullYear(),dt.getMonth(),dt.getDate())/864e5)%d.length;
h+='<button class="tile" onclick="podOpen('+n+')"><b>تأمل اليوم: '+E(d[n].t)+'</b><span>تأمل قصير بصوتين</span></button>';
h+='<h3 style="margin-top:18px">كل التأملات</h3>';
d.forEach(function(x,i){h+='<button class="tile" onclick="podOpen('+i+')"><b>'+E(x.t)+'</b><span>تأمل قصير بصوتين</span></button>'})}
el(h,"more");window.scrollTo(0,0)})};
function podCan(){try{return !!(window.NativePh&&NativePh.shareVideo)||!!(navigator.share&&navigator.canShare)}catch(e){return false}}
function podMsg(t){var m=document.getElementById("podM");if(m)m.textContent=t}
window.podShare=function(i){lp(function(d){var x=d[i];if(!x)return;var f0=x.s||x.m;if(!f0)return;var b=document.getElementById("podS"),lb=b?b.querySelector("b"):null,old=lb?lb.textContent:"";
if(b){b.disabled=true;if(lb)lb.textContent="بجهز الفيديو…"}
function done(){if(b){b.disabled=false;if(lb)lb.textContent=old}}
fetch(f0).then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(bl){
if(window.NativePh&&NativePh.shareVideo){return new Promise(function(ok,no){var fr=new FileReader();fr.onload=function(){try{NativePh.shareVideo(String(fr.result).split(",")[1]);ok()}catch(e){no(e)}};fr.onerror=no;fr.readAsDataURL(bl)})}
var f=new File([bl],"tameel-alyoum.mp4",{type:"video/mp4"});if(!navigator.canShare({files:[f]}))throw 0;
return navigator.share({files:[f],title:x.t}).catch(function(e){if(e&&e.name==="AbortError")return;throw e})
}).then(function(){podMsg("")}).catch(function(){podMsg("المشاركة غير متاحة الآن. تأكد من الاتصال وحاول مرة أخرى.")}).then(done)})};
window.podOpen=function(i){lp(function(d){var x=d[i];if(!x)return;
var med=x.m?'<video id="podA" controls playsinline preload="metadata" style="width:100%;border-radius:12px;background:#000" src="'+E(x.m)+'"></video>':'<audio id="podA" controls preload="none" style="width:100%" src="'+E(x.f)+'"></audio>';
el('<button class="back" onclick="podMain()">← تأمل اليوم</button><h2>'+E(x.t)+'</h2>'+TAG+
'<div class="sd-card" style="margin:12px 0">'+med+'<div id="podM" class="sub" style="margin-top:6px"></div></div>'+(podCan()?'<button type="button" id="podS" class="tile" onclick="podShare('+i+')"><b>شارك الفيديو</b><span>أرسله لمن تحب بالصوت</span></button>':'')+
'',"more");
var a=document.getElementById("podA");
if(a){
  var tries=0,src0=a.getAttribute("src")||"";
  var fail=function(){var m=document.getElementById("podM");if(m)m.textContent="الفيديو مش بيفتح على الموبايل ده. جرّب تحدّث التطبيق أو افتحه تاني."};
  var retry=function(){if(tries>=1){fail();return}tries++;try{a.src=src0+(src0.indexOf("?")>=0?"&":"?")+"r="+Date.now();a.load()}catch(e){fail()}};
  a.addEventListener("error",retry);
  setTimeout(function(){try{if(!a.duration||isNaN(a.duration))retry()}catch(e){}},7000)
}
window.scrollTo(0,0)})};
try{var _m=window.more43all;if(typeof _m==="function")window.more43all=function(){_m.apply(this,arguments);try{var b=document.getElementById("body");if(!b||b.querySelector('[onclick="podMain()"]'))return;b.insertAdjacentHTML("beforeend",'<div id="pd99"><button class="tile" onclick="podMain()"><b>تأمل اليوم</b><span>تأمل قصير بصوت هادئ</span></button></div>')}catch(e){}}}catch(e){}
try{var _b=bar;bar=function(){var s=_b.apply(this,arguments);try{if(s.indexOf("podMain()")>=0)return s;return s.replace(/(<h4 class="ah[^"]*" onclick="acc43\(this\)">المزيد<\/h4><div class="acc[^"]*">[\s\S]*?)(<\/div>)/,function(m,a,c){return a+'<button class="di" onclick="dr(0);podMain();scrollTo(0,0)">تأمل اليوم</button>'+c})}catch(e){return s}}}catch(e){}
})();
