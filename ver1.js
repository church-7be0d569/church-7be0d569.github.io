(function(){try{
var ph="";try{ph=(localStorage.getItem('sg_acct_v1')||'').replace(/\D/g,'')}catch(e){}
if(!/^01\d{9}$/.test(ph))return;
var v=0;try{if(window.Native&&typeof window.Native.version==='function')v=window.Native.version()}catch(e){}
v=parseInt(v,10)||0;
fetch('https://church-push.parish-7be0d569.workers.dev/dev/ver',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({ph:ph,v:v})}).catch(function(){});
}catch(e){}})();
