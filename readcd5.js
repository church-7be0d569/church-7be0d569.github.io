(function(){try{if(window.__rcd)return;window.__rcd=1;
var READ_SECS=60; // a chapter counts as read after it stays open this long (one place to change)

function KEY(){var d=new Date();return 'rd_'+d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function ar(n){return String(n).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})}
function mins(){var q=/[?&]cdmin=(\d+)/.exec(location.search);if(q)return parseInt(q[1],10);var h=cairoHour(),mi=new Date().getMinutes();return Math.max(0,(24-h)*60-mi)}
function cairoHour(){try{var p=new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Cairo',hour:'2-digit',hour12:false}).formatToParts(new Date());for(var i=0;i<p.length;i++)if(p[i].type==='hour')return parseInt(p[i].value,10)%24}catch(e){}return new Date().getHours()}
function inWindow(){if(/[?&]cdmin=\d+/.test(location.search))return true;return cairoHour()>=19}
function read(){try{return localStorage.getItem(KEY())==='1'}catch(e){return false}}
function txt(m){var h=Math.floor(m/60),mm=m%60;return (h?ar(h)+(h>=3&&h<=10?' ساعات ':' ساعة '):'')+(mm?ar(mm)+' دقيقة':'')+(h||mm?'':'أقل من دقيقة')}
function bar(){var d=document.getElementById('rcd');if(d)return d;var b=document.getElementById('body');if(!b)return null;
 d=document.createElement('div');d.id='rcd';d.style.cssText='margin:10px 0 4px;padding:12px 14px;border-radius:16px;background:#fff8e6;border:1px solid #e6d9bf;display:flex;align-items:center;gap:10px;font-family:inherit';
 d.innerHTML='<div style="flex:1"><b style="display:block;font-size:15px;color:#6b1f2a">قراءات اليوم لسه</b><span id="rcdt" style="font-size:13px;color:#7a6a64;text-wrap:balance"></span></div><button type="button" id="rcdb" style="border:0;border-radius:12px;background:#6b1f2a;color:#fff;font:700 14px/1 inherit;padding:11px 14px">افتح الكتاب المقدس</button>';
 var vb=document.querySelector('#body .vban')||b.querySelector('.vban');var par=vb?vb.parentNode:(b.querySelector('main')||b); d.style.flex='0 0 auto';d.style.width='100%';d.style.boxSizing='border-box'; if(vb)par.insertBefore(d,vb.nextSibling);else par.insertBefore(d,par.firstChild);
 d.querySelector('#rcdb').onclick=function(){try{go('bible')}catch(e){};tick()};return d}
function nat(fn){try{if(window.Native&&typeof window.Native[fn]==='function')window.Native[fn]()}catch(e){}}
var armed=0;
function tick(){if(!armed){armed=1;try{if(read())nat('rdOff');else nat('rdArm')}catch(e){}}
 var d=document.getElementById('rcd');if(read()||!inWindow()){if(d&&d.parentNode)d.parentNode.removeChild(d);return}
 if(!d)d=bar();if(!d)return;var t=d.querySelector('#rcdt');if(t)t.textContent='فاضل '+txt(mins())+' على آخر\u00a0اليوم'}
function PH(){try{return (localStorage.getItem('sg_acct_v1')||'').replace(/\D/g,'')}catch(e){return ''}}
function post(o){try{var ph=PH();if(/^01\d{9}$/.test(ph)){o.ph=ph;o.day=KEY().slice(3);return fetch('https://church-push.parish-7be0d569.workers.dev/rd',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(o)})}}catch(e){}return null}
function mark(){try{localStorage.setItem(KEY(),'1')}catch(e){}
 try{nat('rdOff')}catch(e){}
 post({});tick()}
function ptLine(n){n=Number(n)||0;if(n===1)return 'تمت إضافة نقطة لإتمام القراءة';if(n===2)return 'تمت إضافة نقطتين لإتمام القراءة';return 'تمت إضافة '+ar(n)+' نقاط لإتمام القراءة'}
function show(m){try{var d=document.getElementById('rdcok');if(d&&d.parentNode)d.parentNode.removeChild(d);
 d=document.createElement('div');d.id='rdcok';
 d.style.cssText='position:fixed;top:0;left:0;right:0;z-index:2147483600;padding:14px 16px 15px;background:#eaf6ec;border-bottom:2px solid #b9dfc2;color:#1f5a33;font:700 15px/1.6 inherit;text-align:center;box-shadow:0 4px 16px rgba(0,0,0,.12)';
 d.textContent=m;document.body.appendChild(d);setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d)},7000)}catch(e){}}
var SESS=null;
function send(o){try{var ph=PH();if(!/^01\d{9}$/.test(ph))return null;o.ph=ph;o.day=KEY().slice(3);
 var body=JSON.stringify(o),url='https://church-push.parish-7be0d569.workers.dev/rd';
 if(window.__rdLeave){try{if(navigator.sendBeacon){var b=new Blob([body],{type:'application/json'});if(navigator.sendBeacon(url,b))return null}}catch(e){}}
 return fetch(url,{method:'POST',headers:{'content-type':'application/json'},body:body})}catch(e){return null}}
function markRead(){}
function nid(){try{return Date.now().toString(36)+Math.random().toString(36).slice(2,8)}catch(e){return 'x'+Date.now()}}
function flush(){if(!SESS)return;var s=SESS;SESS=null;var e=Date.now();var dur=Math.round((e-s.t)/1000);
 if(dur<3){send({k:'cancel',id:s.id});return}
 var pr=send({k:'read',id:s.id,b:s.b||'',c:s.c||0,s:new Date(s.t).toISOString(),e:new Date(e).toISOString()});
 if(pr&&pr.then){pr.then(function(r){return r.json()}).then(function(j){if(!j||!j.ok)return;var cur=parseInt(localStorage.getItem('wq_pts'),10)||0;if(j.add)show(ptLine(j.add));if(typeof j.pt==='number'&&j.pt>cur){try{window.__ptc={n:'قراءة',t:Date.now()}}catch(e){}try{window.__ptq_off=1;localStorage.setItem('wq_pts',String(j.pt))}catch(e){}window.__ptq_off=0}}).catch(function(){})}}
var rdT=null;function stopT(){flush()}
function wrap(name,fn){var g=window[name];if(typeof g!=='function'||g.__rd)return;var w=function(){var r=g.apply(this,arguments);try{fn.apply(null,arguments)}catch(e){}return r};w.__rd=1;window[name]=w}
function hookGo(){if(typeof window.rd!=='function'||typeof window.go!=='function')return false;if(window.rd.__rd)return true;
 wrap('go',function(s){flush();if(String(s)==='bible')mark()});
 wrap('rd',function(i,c){flush();var bn='';try{bn=NAMES[i]||''}catch(e){}var cn=(parseInt(c,10)||0)+1;SESS={id:nid(),b:bn,c:cn,t:Date.now()};send({k:'start',id:SESS.id,b:bn,c:cn,s:new Date(SESS.t).toISOString()})});
 try{document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden'){window.__rdLeave=1;flush();window.__rdLeave=0}})}catch(e){}
 try{window.addEventListener('pagehide',function(){window.__rdLeave=1;flush();window.__rdLeave=0})}catch(e){}
 ['books','chs','home'].forEach(function(n){wrap(n,stopT)});return true}
if(!hookGo())[300,900,1800,3000,5000].forEach(function(t){setTimeout(hookGo,t)});
setInterval(tick,1500);document.addEventListener('DOMContentLoaded',tick);[800,1600,2600,4000,6000,8000].forEach(function(t){setTimeout(tick,t)});}catch(e){}})();
