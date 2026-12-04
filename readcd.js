(function(){try{if(window.__rcd)return;window.__rcd=1;
function KEY(){var d=new Date();return 'rd_'+d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function ar(n){return String(n).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})}
function mins(){var q=/[?&]cdmin=(\d+)/.exec(location.search);if(q)return parseInt(q[1],10);var n=new Date(),e=new Date(n.getFullYear(),n.getMonth(),n.getDate()+1,0,0,0,0);return Math.max(0,Math.round((e-n)/60000))}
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
 var d=document.getElementById('rcd');if(read()){if(d&&d.parentNode)d.parentNode.removeChild(d);return}
 if(!d)d=bar();if(!d)return;var t=d.querySelector('#rcdt');if(t)t.textContent='فاضل '+txt(mins())+' على آخر\u00a0اليوم'}
function PH(){try{return (localStorage.getItem('sg_acct_v1')||'').replace(/\D/g,'')}catch(e){return ''}}
function mark(){try{localStorage.setItem(KEY(),'1')}catch(e){}
 try{nat('rdOff')}catch(e){}
 try{var ph=PH();if(/^01\d{9}$/.test(ph))fetch('https://church-push.parish-7be0d569.workers.dev/rd',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({ph:ph,day:KEY().slice(3)})})}catch(e){}
 tick()}
function hookGo(){var g=window.go;if(typeof g!=='function'||g.__rd)return false;var w=function(s){var r=g.apply(this,arguments);try{if(String(s)==='bible')mark()}catch(e){}return r};w.__rd=1;window.go=w;return true}
if(!hookGo())[300,900,1800,3000,5000].forEach(function(t){setTimeout(hookGo,t)});
setInterval(tick,1500);document.addEventListener('DOMContentLoaded',tick);[800,1600,2600,4000,6000,8000].forEach(function(t){setTimeout(tick,t)});}catch(e){}})();
