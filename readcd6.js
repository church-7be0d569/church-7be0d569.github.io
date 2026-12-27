(function(){try{if(window.__rcd)return;window.__rcd=1;
var READ_SECS=10; // a chapter counts as read after it stays open this long (one place to change)

function KEY(){var d=new Date();return 'rd_'+d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function ar(n){return String(n).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})}
function mins(){var q=/[?&]cdmin=(\d+)/.exec(location.search);if(q)return parseInt(q[1],10);var h=cairoHour(),mi=new Date().getMinutes();return Math.max(0,(24-h)*60-mi)}
function cairoHour(){try{var p=new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Cairo',hour:'2-digit',hour12:false}).formatToParts(new Date());for(var i=0;i<p.length;i++)if(p[i].type==='hour')return parseInt(p[i].value,10)%24}catch(e){}return new Date().getHours()}
function inWindow(){if(/[?&]cdmin=\d+/.test(location.search))return true;return cairoHour()>=19}
function read(){try{return localStorage.getItem(KEY())==='1'}catch(e){return false}}
function txt(m){var h=Math.floor(m/60),mm=m%60;return (h?ar(h)+(h>=3&&h<=10?' ساعات ':' ساعة '):'')+(mm?ar(mm)+' دقيقة':'')+(h||mm?'':'أقل من دقيقة')}
function bar(){if(onQuiz())return null;var d=document.getElementById('rcd');if(d)return d;var b=document.getElementById('body');if(!b)return null;
 d=document.createElement('div');d.id='rcd';d.style.cssText='margin:10px 0 4px;padding:12px 14px;border-radius:16px;background:#fff8e6;border:1px solid #e6d9bf;display:flex;color:#3b2a26;align-items:center;gap:10px;font-family:inherit';
 d.innerHTML='<div style="flex:1"><b style="display:block;font-size:15px;color:#6b1f2a">قراءات اليوم لسه</b><span id="rcdt" style="font-size:13px;color:#7a6a64;text-wrap:balance"></span></div><button type="button" id="rcdb" style="border:0;border-radius:12px;background:#6b1f2a;color:#fff;font:700 14px/1 inherit;padding:11px 14px">افتح الكتاب المقدس</button>';
 var vb=document.querySelector('#body .vban')||b.querySelector('.vban');var par=vb?vb.parentNode:(b.querySelector('main')||b); d.style.flex='0 0 auto';d.style.width='100%';d.style.boxSizing='border-box'; if(vb)par.insertBefore(d,vb.nextSibling);else par.insertBefore(d,par.firstChild);
 d.querySelector('#rcdb').onclick=function(){try{go('bible')}catch(e){};tick()};return d}
function nat(fn){try{if(window.Native&&typeof window.Native[fn]==='function')window.Native[fn]()}catch(e){}}
var armed=0;try{document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible'){armed=0;setTimeout(tick,300)}});window.addEventListener('pageshow',function(){armed=0;setTimeout(tick,300)});setInterval(function(){armed=0;tick()},1800000)}catch(e){}
function onQuiz(){try{return (typeof cur!=='undefined'&&cur==='quiz')||!!document.querySelector('.qq')||!!document.querySelector('.qo')||!!document.getElementById('doq')||!!document.querySelector('.dop')||!!document.querySelector('#doq .dtx')}catch(e){return false}}
function tick(){if(!armed){armed=1;try{if(read())nat('rdOff');else nat('rdArm')}catch(e){}}
 var d=document.getElementById('rcd');if(read()||!inWindow()||onQuiz()){if(d&&d.parentNode)d.parentNode.removeChild(d);return}
 if(!d)d=bar();if(!d)return;var t=d.querySelector('#rcdt');if(t)t.textContent='فاضل '+txt(mins())+' على آخر\u00a0اليوم'}
function PH(){try{return (localStorage.getItem('sg_acct_v1')||'').replace(/\D/g,'')}catch(e){return ''}}
function post(o){try{var ph=PH();if(/^01\d{9}$/.test(ph)){o.ph=ph;o.day=KEY().slice(3);return fetch('https://church-push.parish-7be0d569.workers.dev/rd',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(o)})}}catch(e){}return null}
function mark(){post({})}
function show(m){try{var b=document.getElementById('body');if(!b)return;var d=document.getElementById('rdcok');if(d&&d.parentNode)d.parentNode.removeChild(d);d=document.createElement('div');d.id='rdcok';d.style.cssText='margin:10px 0 4px;padding:11px 14px;border-radius:16px;background:#eaf6ec;border:1px solid #b9dfc2;color:#1f5a33;font:700 14px/1.5 inherit;text-align:center';d.textContent=m;b.insertBefore(d,b.firstChild);setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d)},7000)}catch(e){}}
var SESS=null;
/* المدة المطلوبة للقراءة الحالية: من طول نصها (٢٠ لـ١٢٠ ثانية)، ولو مش معروف ترجع ١٢٠ */
function REQ(s){try{if(window.RDREQNAME&&s&&s.b){var r=window.RDREQNAME(s.b,s.c);if(r)return r}}catch(e){}return 120}
function dayOf(t){var d=new Date(t);return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function send(o,day){try{var ph=PH();if(!/^01\d{9}$/.test(ph))return null;o.ph=ph;o.day=day||KEY().slice(3);
 var body=JSON.stringify(o),url='https://church-push.parish-7be0d569.workers.dev/rd';
 if(window.__rdLeave){try{if(navigator.sendBeacon){var b=new Blob([body],{type:'application/json'});if(navigator.sendBeacon(url,b))return null}}catch(e){}}
 return pf(url,body)}catch(e){return null}}
function live(){try{if(!SESS||!SESS.t)return;if(document.visibilityState!=='visible')return;send2({k:'live',b:SESS.b||'',c:SESS.c||0,s:new Date(SESS.t).toISOString()},SESS.day)}catch(e){}}
function send2(o,day){try{var ph=PH();if(!/^01\d{9}$/.test(ph))return null;o.ph=ph;o.day=day||KEY().slice(3);var body=JSON.stringify(o),url='https://church-deduct.parish-7be0d569.workers.dev/rd2';if(window.__rdLeave){try{if(navigator.sendBeacon){var b=new Blob([body],{type:'application/json'});if(navigator.sendBeacon(url,b))return null}}catch(e){}}return pf(url,body)}catch(e){return null}}
function accGet(){try{var a=JSON.parse(localStorage.getItem('rd_acc_v1')||'{}');if(!a||typeof a!=='object')return {};var k=Object.keys(a);if(k.length>40){k.sort();k.slice(0,k.length-40).forEach(function(x){delete a[x]})}return a}catch(e){return {}}}
function accKey(s){return s.day+'|'+s.b+'|'+s.c}
function sessSave(){try{if(SESS){SESS.seen=Date.now();localStorage.setItem('rd_sess_v1',JSON.stringify(SESS))}else localStorage.removeItem('rd_sess_v1')}catch(e){}}
function snap(s,e){var a=accGet(),r=a[accKey(s)]||{t:0,s:new Date(s.t||s.seen||e).toISOString()};var run=s.t?Math.max(0,(e-s.t)/1000):0;return {tot:Math.round((r.t||0)+(s.acc||0)/1000+run),first:r.s}}
// ends the open chapter at time e (ms). The clock ran from s.t to e, in the app or away from it.
function flush(e,keep){if(!SESS)return;var s=SESS;try{kfixLast={b:s.b,c:s.c,at:Date.now()}}catch(_){}if(!keep)SESS=null;e=e||Date.now();var p=snap(s,e),tot=p.tot,req=REQ(s);
 if(!keep){try{var a=accGet();a[accKey(s)]={t:tot,s:p.first};localStorage.setItem('rd_acc_v1',JSON.stringify(a));localStorage.removeItem('rd_sess_v1')}catch(_){}}
 if(tot<3){try{send2({k:'short',u:Math.max(1,Math.round(tot)),r:req,b:s.b||'',c:s.c||0},s.day)}catch(_){}return;}
 /* قاعدة بيتر (١١ ديسمبر): الطبيعي = كلمات÷٣ (الحد الأدنى).
    أقل من الطبيعي بـ٣٠ ثانية: متحسبش. أطول من الطبيعي: تتحسب وتاخد نقاط، والسلسلة ما تتكسرش. */
 var allow=req+300;
 /* لو الطبيعي صفر أو مش معروف (req = 0) شرط التأخير ما يتطبّقش — القراءة تتحسب. */
 if(req>0&&tot>allow){try{send2({k:'over',u:tot,r:req,b:s.b||'',c:s.c||0},s.day)}catch(_){}return;}
 if(req>0&&tot<req-30){try{send2({k:'short',u:tot,r:req,b:s.b||'',c:s.c||0},s.day)}catch(_){}return;}
 if(s.day===KEY().slice(3)){try{localStorage.setItem(KEY(),'1')}catch(_){}try{armed=1;nat('rdOff')}catch(_){}tick()}
 var pr=send({k:'read',b:s.b||'',c:s.c||0,s:p.first,e:new Date(e).toISOString(),d:tot,r:req},s.day);
 if(pr&&pr.then){pr.then(function(r){return r.json()}).then(function(j){if(!j||!j.ok)return;var cur=parseInt(localStorage.getItem('wq_pts'),10)||0;if(typeof j.pt==='number'&&j.pt>cur){try{window.__ptc={n:'قراءة',t:Date.now()}}catch(e){}try{window.__ptq_off=1;localStorage.setItem('wq_pts',String(j.pt))}catch(e){}window.__ptq_off=0}if(j.add)show('تمت إضافة نقاط لإتمام القراءة (+'+ar(j.add)+')');try{if(j.v===1&&j.b&&window.NAMES){var _i=window.NAMES.indexOf(j.b);if(_i>=0&&parseInt(j.c,10)>0&&window.bSetRead){window.bSetRead(_i,parseInt(j.c,10)-1);if(window.bMarkUI)window.bMarkUI(_i,parseInt(j.c,10)-1)}}}catch(_){}try{if(j.v===1)marksPush()}catch(_){}}).catch(function(){})}}
// an open chapter left over from a closed app: end it at the last moment the app was seen
function sessRestore(){try{var r=JSON.parse(localStorage.getItem('rd_sess_v1')||'null');localStorage.removeItem('rd_sess_v1');if(r&&r.b&&!SESS){SESS=r;var e=r.t?Math.max(r.t,r.seen||r.t):(r.seen||Date.now());flush(e)}}catch(e){}}
/* kfix2: العدّاد يشتغل بس والتطبيق قصاد العين — الإخفاء يوقف العد، الرجوع يكمّل من جديد */
function pause(){try{if(!SESS||!SESS.t)return;SESS.acc=(SESS.acc||0)+Math.max(0,Date.now()-SESS.t);SESS.t=null;sessSave()}catch(e){}}
function resume(){try{if(!SESS||SESS.t)return;SESS.t=Date.now();sessSave();live()}catch(e){}}
var rdT=null;function stopT(){flush()}
function wrap(name,fn){var g=window[name];if(typeof g!=='function'||g.__rd)return;var w=function(){var r=g.apply(this,arguments);try{fn.apply(null,arguments)}catch(e){}return r};w.__rd=1;window[name]=w}
window.__rdSess=function(b,c){try{flush();SESS={b:String(b||""),c:(parseInt(c,10)||0),t:Date.now(),day:dayOf(Date.now())};sessSave()}catch(e){}};
window.__rdEnd=function(){try{flush()}catch(e){}};
/* kfix: الجلسة تتبع الإصحاح الظاهر على الشاشة، مش الإصحاح اللي اتفتح بيه */
function kfixCur(){try{var b=document.getElementById('body');if(!b)return null;var cn=b.querySelector('h2 .cn');if(!cn)return null;var c=parseInt(String(cn.textContent).replace(/[^0-9]/g,''),10);if(!c)return null;var h=cn.parentNode;var bn=String(h.textContent||'').replace(String(cn.textContent||''),'').replace(/\s+/g,' ').trim();if(!bn)return null;return {b:bn,c:c}}catch(e){return null}}
var kfixLast={b:'',c:0,at:0};
function kfixSync(){try{var k=kfixCur();if(!k)return;if(SESS&&(String(SESS.b)!==String(k.b)||Number(SESS.c)!==Number(k.c))){flush();}if(!SESS){var t0=Date.now();if(String(k.b)===String(kfixLast.b)&&Number(k.c)===Number(kfixLast.c)&&(t0-kfixLast.at)<6000)return;SESS={b:k.b,c:k.c,t:t0,day:dayOf(t0)};sessSave();live();}}catch(e){}}
/* v105: علامات القراءة تتبع الحساب — ترحيل علامات الموبايل القديمة مرة واحدة، ومزامنة مع السيرفر */
var __mkPushT=null;
function marksPush(){try{if(__mkPushT)return;__mkPushT=setTimeout(function(){__mkPushT=null;marksSync(1)},1500)}catch(e){}}
function marksSync(push){
 try{
  var ph=PH(); if(!/^01\d{9}$/.test(ph))return;
  var body={ph:ph,get:1};
  if(push){var A=window.bReadAll?window.bReadAll():{},add=[];
   for(var i in A){var m=A[i];if(!m||typeof m!=="object")continue;for(var c in m){if(!m[c])continue;var bn=window.NAMES&&window.NAMES[i];if(!bn)continue;add.push([bn,parseInt(c,10)+1]);if(add.length>=300)break}if(add.length>=300)break}
   if(add.length)body.add=add;
   try{localStorage.setItem('rd_mig_owner',ph)}catch(e){}
  }
  fetch('https://church-push.parish-7be0d569.workers.dev/dev/marks',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body),keepalive:true})
   .then(function(r){return r.json()}).then(function(j){
    try{
     if(!j||!j.ok||!j.m||!j.m.length)return;
     var B=window.bReadAll?window.bReadAll():{},ch=false;
     for(var k=0;k<j.m.length;k++){var p=j.m[k];var i=window.NAMES?window.NAMES.indexOf(p[0]):-1;var cc=parseInt(p[1],10);if(i<0||!cc)continue;var t=B[i]||{};if(!t[cc-1]){t[cc-1]=1;B[i]=t;ch=true}}
     if(ch&&window.bReadSet){window.bReadSet(B);try{var h=document.querySelector('#body h2 .cn');if(h){var c2=parseInt(String(h.textContent).replace(/[^0-9]/g,''),10);if(c2&&window.bMarkUI)window.bMarkUI(window.NAMES.indexOf(String(h.parentNode.textContent).replace(String(h.textContent||''),'').trim()),c2-1)}}catch(_){}}
    }catch(_){}
   }).catch(function(){});
 }catch(e){}
}
function hookGo(){if(typeof window.rd!=='function'||typeof window.go!=='function')return false;if(window.rd.__rd)return true;sessRestore();setInterval(sessSave,20000);
 try{marksSync(1)}catch(e){}
 wrap('go',function(s){flush();if(String(s)==='bible')mark()});
 wrap('rd',function(i,c){flush();try{marksPush()}catch(e){}try{kfixSync()}catch(e){}var bn='';try{bn=NAMES[i]||''}catch(e){}var cn=(parseInt(c,10)||0)+1;var n=Date.now();SESS={b:bn,c:cn,t:n,day:dayOf(n)};sessSave();live()});
 try{document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden'){pause()}else{resume();kfixSync()}})}catch(e){}
 try{window.addEventListener('pagehide',function(){window.__rdLeave=1;flush(Date.now(),0);window.__rdLeave=0;sessSave()})}catch(e){}
 ['books','chs','home'].forEach(function(n){wrap(n,stopT)});
 /* ١٨ ديسمبر: شيلنا kfixSync كل ١.٢ ثانية — كانت بترجف الصفحة */
 /* ١٨ ديسمبر: شيلنا مراقب #body */
 return true}
/* ٢٧ ديسمبر ٢٠٢٦: b10.js بيتحمّل بعدنا فبيلغي اللف — نحاول لحد ما ينجح، ونعيد اللف لو اتلغى */
var _hooked=0;
function hookTry(){try{if(hookGo())_hooked=1}catch(e){}}
if(!hookGo())[300,900,1800,3000,5000].forEach(function(t){setTimeout(hookTry,t)});
(function(){var iv=setInterval(function(){hookTry();if(_hooked)clearInterval(iv)},1500);setTimeout(function(){clearInterval(iv)},120000)})();
setInterval(function(){try{if(typeof window.rd==='function'&&!window.rd.__rd)hookTry()}catch(e){}},10000);
setInterval(tick,5000);setInterval(live,45000);document.addEventListener('DOMContentLoaded',tick);[800,1600,2600,4000,6000,8000].forEach(function(t){setTimeout(tick,t)});
}catch(e){}})();

/* ——— طابور إعادة إرسال القراءة ———
   لو الشبكة أو السيرفر رجعوا خطأ (مثلاً D1 واقع)، الطلب بيتحفظ في الجهاز وبيتبعت تاني
   لما الشبكة ترجع أو لما الصفحة تتفتح. السيرفر بيمنع التكرار (صف واحد لكل يوم وإصحاح). */
function pendGet(){try{var a=JSON.parse(localStorage.getItem('rd_pend_v1')||'[]');return Array.isArray(a)?a:[]}catch(e){return []}}
function pendSet(a){try{localStorage.setItem('rd_pend_v1',JSON.stringify(a.slice(-20)))}catch(e){}}
function pendAdd(url,body){try{var a=pendGet(),now=Date.now();a=a.filter(function(x){return x&&x.b!==body&&(now-(x.t||0))<259200000});a.push({u:url,b:body,t:now});pendSet(a)}catch(e){}}
function pf(url,body){try{return fetch(url,{method:'POST',headers:{'content-type':'application/json'},body:body,keepalive:true}).then(function(r){try{if(!r||!r.ok)pendAdd(url,body)}catch(_){}return r}).catch(function(e){try{pendAdd(url,body)}catch(_){}return null})}catch(e){return null}}
var _pf=0;
function pendFlush(){try{if(_pf)return;_pf=1;var a=pendGet(),left=[],i=0,now=Date.now();
 function one(){if(i>=a.length){pendSet(left);_pf=0;return}var x=a[i++];if(!x||!x.u||!x.b||(now-(x.t||0))>259200000){one();return}
  pf2(x,function(ok){if(!ok)left.push(x);one()})}
 function pf2(x,cb){try{fetch(x.u,{method:'POST',headers:{'content-type':'application/json'},body:x.b,keepalive:true}).then(function(r){cb(!!(r&&r.ok))}).catch(function(){cb(false)})}catch(e){cb(false)}}
 one()}catch(e){_pf=0}}
try{window.addEventListener('online',function(){pendFlush()});document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible')pendFlush()});setTimeout(pendFlush,2000)}catch(e){}
