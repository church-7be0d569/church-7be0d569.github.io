/* qt76.js v1: quiz timing. 5s between questions, 10s answer timer on the last two questions (timeout = wrong, deducts), quiet countdown tick with a remembered mute toggle. */
(function(){try{
window.__qt76=1;
var M="q_mute";
function muted(){try{return localStorage.getItem(M)==="1"}catch(e){return false}}
var AC=null;
function ctx(){try{if(!AC){var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;AC=new C()}if(AC.state==="suspended"){AC.resume().catch(function(){})}return AC}catch(e){return null}}
function beep(f,dur,vol){try{if(muted())return;var a=ctx();if(!a)return;var o=a.createOscillator(),g=a.createGain();o.type="sine";o.frequency.value=f;o.connect(g);g.connect(a.destination);var t=a.currentTime;g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(vol,t+0.012);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);o.start(t);o.stop(t+dur+0.03)}catch(e){}}
var tmr=null;
function stop(){if(tmr){clearInterval(tmr);tmr=null}}
function bar(n){try{
var host=document.getElementById("qpt");if(!host||!host.parentNode)return null;
var d=document.createElement("div");d.id="qt76";
d.style.cssText="display:flex;align-items:center;justify-content:space-between;gap:8px;margin:6px 0 0;font-size:13px;font-weight:700;color:#8a6d1f;background:#fff8e6;border:1px solid #e3c777;border-radius:10px;padding:6px 10px";
d.innerHTML='<span>باقي <b id="qt76n">'+n+'</b> ثانية</span><button id="qt76m" type="button" aria-label="الصوت" style="border:0;background:transparent;font-size:17px;line-height:1;cursor:pointer;padding:2px 4px"></button>';
host.parentNode.insertBefore(d,host.nextSibling);
var mb=document.getElementById("qt76m");
function pm(){try{mb.textContent=muted()?"\uD83D\uDD07":"\uD83D\uDD14"}catch(e){}}
pm();
mb.onclick=function(e){try{e.preventDefault();e.stopPropagation();localStorage.setItem(M,muted()?"0":"1")}catch(x){}pm();if(!muted())beep(900,0.06,0.03)};
return d;
}catch(e){return null}}
var _qShow=window.qShow,_qAns=window.qAns;
if(typeof _qShow==="function")window.qShow=function(){
 stop();
 try{_qShow.apply(this,arguments)}catch(e){}
 try{
  var i=qz.i,n=qz.n,lim=(i>=n-3)?10:15;
  if(true){
   var d=bar(lim);if(!d)return;
   var nn=document.getElementById("qt76n"),left=lim;
   beep(820,0.05,0.03);
   tmr=setInterval(function(){
    try{
     if(!document.getElementById("qt76")||qz.i!==i||qz.done===i){stop();return}
     left--;
     if(nn)nn.textContent=String(left>0?left:0);
     if(left>0){beep(left<=3?1060:780,0.045,0.026)}
     else{stop();beep(300,0.4,0.055);timeout(i)}
    }catch(e){stop()}
   },1000);
  }
 }catch(e){}
};
if(typeof _qAns==="function")window.qAns=function(){
 try{_qAns.apply(this,arguments)}catch(e){}
 stop();
 try{var b=document.getElementById("qnl");if(b){var base=(qz.i+1<qz.n)?"السؤال التالي":"عرض النتيجة";b.textContent=base;var _qs=document.getElementById("qns");if(_qs)_qs.textContent="بعد 5 ثوانٍ"}}catch(e){}
};
window.qAuto=function(){
 clearInterval(window.__qt);
 var n=5,i0=qz.i,base=(qz.i+1<qz.n)?"السؤال التالي":"عرض النتيجة";
 window.__qt=setInterval(function(){
  var b=document.getElementById("qnl");
  if(!b||!qz||qz.i!==i0||!document.getElementById("qr")){clearInterval(window.__qt);return}
  n--;
  if(n<=0){clearInterval(window.__qt);try{qNext()}catch(e){}return}
  b.textContent=base;var _qs=document.getElementById("qns");if(_qs)_qs.textContent=(n>=3?"بعد "+n+" ثوانٍ":(n===2?"بعد ثانيتين":"بعد ثانية"));
 },1000);
};
function timeout(i){try{
 if(qz.done===i)return;
 var k=-1;for(var j=0;j<qz.o.length;j++){if(!qz.o[j][1]){k=j;break}}
 if(k<0)return;
 qAns(k);
 try{
  document.querySelectorAll(".qo button").forEach(function(b){b.classList.remove("bad")});
  var p=document.querySelector("#qr p");
  if(p&&p.innerHTML.indexOf("انتهى الوقت")<0)p.innerHTML=p.innerHTML.replace("إجابة خاطئة","انتهى الوقت، إجابة خاطئة");
 }catch(e){}
}catch(e){}}
}catch(e){}})();
