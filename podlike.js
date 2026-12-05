/* أعجبني + عدد المشاركات لكل حلقة من تأمل اليوم. العدّادات على السيرفر، وإعجاب الجهاز محفوظ عليه. */
(function(){try{if(window.__plk)return;window.__plk=1;
var W='https://church-push.parish-7be0d569.workers.dev';
function dev(){try{return localStorage.getItem('dev_id_v1')||''}catch(e){return ''}}
function liked(id){try{return localStorage.getItem('pod_like_'+id)==='1'}catch(e){return false}}
function setLiked(id,v){try{if(v)localStorage.setItem('pod_like_'+id,'1');else localStorage.removeItem('pod_like_'+id)}catch(e){}}
function ar(n){return String(n).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})}
function post(id,t){try{fetch(W+'/pod/ev',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({id:id,t:t,dev:dev()}),keepalive:true}).then(function(r){return r.json()}).then(function(j){if(j&&j.ok&&j.c)paint(id,j.c)}).catch(function(){})}catch(e){}}
function rowHTML(id,c){var l=liked(id);return '<div id="plk" style="display:flex;gap:10px;align-items:center;margin:0 0 12px">'
+'<button type="button" id="plkb" style="display:flex;align-items:center;gap:8px;flex:1;justify-content:center;padding:13px;border-radius:14px;border:1px solid '+(l?'#b23b3b':'#e6ddd7')+';background:'+(l?'#fbeaea':'#fff')+';color:'+(l?'#b23b3b':'#3b2a26')+';font:inherit;font-size:17px"><span style="font-size:22px">'+(l?'♥':'♡')+'</span><b>أعجبني</b><span id="plkn" style="color:#7a6a64">'+ar(c.l||0)+'</span></button>'
+'<div style="flex:1;text-align:center;padding:13px;border-radius:14px;border:1px solid #e6ddd7;background:#fff;color:#7a6a64;font-size:16px">مشاركات <b id="plks" style="color:#3b2a26">'+ar(c.s||0)+'</b></div></div>'}
var CNT={};
function paint(id,c){CNT[id]=c;var n=document.getElementById('plkn'),s=document.getElementById('plks');if(n)n.textContent=ar(c.l||0);if(s)s.textContent=ar(c.s||0)}
function mount(id){var h=document.getElementById('podS'),m=document.getElementById('podM');var anchor=(m&&m.parentNode)||h;if(!anchor||document.getElementById('plk'))return;
var c=CNT[id]||{l:0,s:0};anchor.insertAdjacentHTML('afterend',rowHTML(id,c));
var b=document.getElementById('plkb');if(b)b.onclick=function(){var v=!liked(id);setLiked(id,v);var cc=CNT[id]||{l:0,s:0};cc={l:Math.max(0,(cc.l||0)+(v?1:-1)),s:cc.s||0};CNT[id]=cc;var p=document.getElementById('plk');if(p)p.outerHTML=rowHTML(id,cc);var b2=document.getElementById('plkb');if(b2)b2.onclick=b.onclick;post(id,v?'like':'unlike')};
fetch(W+'/pod/counts').then(function(r){return r.json()}).then(function(j){if(j&&j.ok&&j.c&&j.c[id])paint(id,j.c[id])}).catch(function(){})}
function eid(i){try{return window.podId?window.podId(i):String(i+1)}catch(e){return String(i+1)}}
if(window.podOpen){var po=window.podOpen;window.podOpen=function(i){po.apply(this,arguments);setTimeout(function(){mount(eid(i))},60)}}
if(window.podShare){var ps=window.podShare;window.podShare=function(i){ps.apply(this,arguments);post(eid(i),'share')}}
window.__plkRow=rowHTML;
}catch(e){}})();
