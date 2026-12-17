/* ptlog_unused.js - NOT loaded by the app.
   The per-phone points log (كان / زاد / بقى) that was live in app201 v203 and extras6 v117.
   Peter asked for it to come out of the app on 5 Dec 2026. Kept here so it can be reused
   if the owner panel ever gets a points history. To restore: paste block A into app201.js
   and block B into extras6.js, then bump the versions.
*/

/* ===== BLOCK A: logger (was app201.js) ===== */
/* سجل النقاط: كل تغيير يتسجل (كان / الفرق / بقى / الوقت / السبب) على الموبايل فقط */
(function(){try{if(window.__ptlog)return;window.__ptlog=1;
var S=Storage.prototype,o=S.setItem,K='ptlog_v1',MAX=200;
S.setItem=function(k,v){var b=null;if(k==='wq_pts'&&this===window.localStorage){try{b=this.getItem('wq_pts')}catch(e){}}
var r=o.apply(this,arguments);
try{if(k==='wq_pts'&&b!==null&&/^-?\d{1,6}$/.test(b)&&/^-?\d{1,6}$/.test(String(v))){var bv=parseInt(b,10),av=parseInt(v,10);
if(bv!==av){var L=JSON.parse(this.getItem(K)||'[]');if(!Array.isArray(L))L=[];
var c='';try{c=(window.__ptc&&Date.now()-window.__ptc.t<5000)?window.__ptc.n:''}catch(e){}
L.push({t:Date.now(),b:bv,a:av,d:av-bv,c:c||'غير معروف'});if(L.length>MAX)L=L.slice(-MAX);
o.call(this,K,JSON.stringify(L))}}}catch(e){}
return r};
}catch(e){}})();

/* ===== BLOCK B: statistics page section (was extras6.js) ===== */
/* سجل النقاط جوه صفحة الإحصائيات */
{var _st=stats;stats=function(){_st();try{var b=document.getElementById("body");if(!b)return;
var L=[];try{L=JSON.parse(localStorage.getItem("ptlog_v1")||"[]")}catch(e){}
var n=0;try{n=parseInt(localStorage.getItem("wq_pts")||"0",10)||0}catch(e){}
var rows=L.map(function(x){var d=new Date(x.t);var hh=("0"+d.getHours()).slice(-2)+":"+("0"+d.getMinutes()).slice(-2);
var dd=("0"+d.getDate()).slice(-2)+"/"+("0"+(d.getMonth()+1)).slice(-2);
return '<div class="step"><b>كان '+AR(x.b)+'، بقى '+AR(x.a)+'</b><span>'+(x.d>0?"زاد ":"نقص ")+AR(Math.abs(x.d))+' · '+x.c+' · '+dd+' '+hh+'</span></div>'}).reverse().join("");
b.insertAdjacentHTML("beforeend",'<h3>سجل النقاط</h3><div class="note">رصيدك الآن '+AR(n)+' نقطة. كل سطر تغيير واحد: كان كام، وبقى كام. محفوظ على موبايلك فقط.</div>'+(rows||'<p class="sub">مفيش تغييرات مسجلة لسه.</p>'))}catch(e){}}}
