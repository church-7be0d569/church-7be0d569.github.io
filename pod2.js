/* بودكاست: قسم مستقل من الصفحة الرئيسية. الحلقات المرفوعة من اللوحة تظهر فوق القديمة. */
(function(){
if(window.__pod99)return;window.__pod99=1;
function E(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}
var TAG='';
var SHN="كنيسة مارجرجس للأقباط الكاثوليك بجهينة";var SHS="تطبيق الكنيسة";
var PD=null;
var PB="https://church-push.parish-7be0d569.workers.dev";
function lp(cb){if(PD)return cb(PD);
var a=fetch("pod.json",{cache:"no-cache"}).then(function(r){return r.json()}).catch(function(){return []});
var b=fetch(PB+"/podlist",{cache:"no-store"}).then(function(r){return r.json()}).catch(function(){return null});
Promise.all([a,b]).then(function(rs){
var base=Array.isArray(rs[0])?rs[0]:[];
var up=(rs[1]&&rs[1].items)||[];
var add=[];
for(var i=0;i<up.length;i++){var x=up[i];if(!x||!x.url)continue;add.push({id:x.id,t:x.t||"حلقة",m:x.url+(x.at?("?r="+x.at):""),s:x.s||("https://church-7be0d569.github.io/podsh/"+x.id+".mp4"),w:1})}
PD=add.concat(base);cb(PD)})}
window.podId=function(i){try{return PD&&PD[i]?String(PD[i].id):String(i+1)}catch(e){return String(i+1)}};
window.podMain=function(){lp(function(d){
var h='<button class="back" onclick="go(\'home\')">← الرئيسية</button><h2>بودكاست</h2><p class="sub">حلقات وتأملات قصيرة.</p>'+TAG;
if(!d.length){h+='<p class="sub">لا توجد حلقات بعد.</p>'}else{
var cand=[];d.forEach(function(x,i){if(!x.w)cand.push(i)});if(!cand.length){d.forEach(function(x,i){cand.push(i)})}
var dt=new Date(),n=cand[Math.floor(Date.UTC(dt.getFullYear(),dt.getMonth(),dt.getDate())/864e5)%cand.length];
h+='<button class="tile" onclick="podOpen('+n+')"><b>حلقة اليوم: '+E(d[n].t)+'</b><span>'+(d[n].w?'حلقة بودكاست':'تأمل قصير بصوتين')+'</span></button>';
h+='<h3 style="margin-top:18px">كل الحلقات</h3>';
d.forEach(function(x,i){h+='<button class="tile" onclick="podOpen('+i+')"><b>'+E(x.t)+'</b><span>'+(x.w?'حلقة بودكاست':'تأمل قصير بصوتين')+'</span></button>'})}
el(h,"more");window.scrollTo(0,0)})};
function podCan(){try{return !!(window.NativePh&&NativePh.shareVideo)||!!(navigator.share&&navigator.canShare)}catch(e){return false}}
function podMsg(t){var m=document.getElementById("podM");if(m)m.textContent=t}
window.podShare=function(i){lp(function(d){var x=d[i];if(!x)return;var f0=x.s||x.m;if(!f0)return;var b=document.getElementById("podS"),lb=b?b.querySelector("b"):null,old=lb?lb.textContent:"";
if(b){b.disabled=true;if(lb)lb.textContent="بجهز الفيديو…"}
function done(){if(b){b.disabled=false;if(lb)lb.textContent=old}}
var fb=(f0!==x.m&&x.m)?x.m:null;function grab(u){return fetch(u).then(function(r){if(!r.ok)throw 0;return r.blob()})}var P=grab(f0);if(fb)P=P.catch(function(){return grab(fb)});P.then(function(bl){
if(window.NativePh&&NativePh.shareVideo){return new Promise(function(ok,no){var fr=new FileReader();fr.onload=function(){try{NativePh.shareVideo(String(fr.result).split(",")[1]);ok()}catch(e){no(e)}};fr.onerror=no;fr.readAsDataURL(bl)})}
var f=new File([bl],"podcast.mp4",{type:"video/mp4"});if(!navigator.canShare({files:[f]}))throw 0;
return navigator.share({files:[f]}).catch(function(e){if(e&&e.name==="AbortError")return;throw e})
}).then(function(){podMsg("")}).catch(function(){podMsg("المشاركة غير متاحة الآن. تأكد من الاتصال وحاول مرة أخرى.")}).then(done)})};
window.podOpen=function(i){lp(function(d){var x=d[i];if(!x)return;
var med=x.m?'<video id="podA" controls playsinline preload="metadata" style="width:100%;border-radius:12px;background:#000" src="'+E(x.m)+'"></video>':'<audio id="podA" controls preload="none" style="width:100%" src="'+E(x.f)+'"></audio>';
el('<button class="back" onclick="podMain()">← بودكاست</button><h2>'+E(x.t)+'</h2>'+TAG+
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
function podRow(){
try{
 if(typeof cur!=="undefined"&&cur!=="home")return;
 var b=document.getElementById('body');if(!b)return;
 var rows=b.querySelector('.rows');if(!rows)return;
 if(rows.querySelector('.podrow'))return;
 var d=document.createElement('button');
 d.className='row podrow';
 d.setAttribute('onclick','podMain()');
 d.innerHTML='<div class="ic" style="background:#6b1f2a"><svg viewBox="0 0 24 24"><path d="M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3z"></path><path d="M5 11a7 7 0 0 0 14 0"></path><path d="M12 18v3"></path></svg></div><div><b>بودكاست</b><small>حلقات وتأملات قصيرة</small></div><span class="ch">&#8249;</span>';
 rows.insertBefore(d,rows.firstChild);
}catch(e){}}
window.podRow=podRow;
try{var _h=home;home=function(){_h.apply(this,arguments);try{podRow()}catch(e){}}}catch(e){}
try{var _pt=0;new MutationObserver(function(){clearTimeout(_pt);_pt=setTimeout(function(){try{podRow()}catch(e){}},150)}).observe(document.getElementById('app')||document.body,{childList:true,subtree:true})}catch(e){}
try{document.addEventListener('DOMContentLoaded',function(){setTimeout(podRow,900)})}catch(e){}
})();
