/* v58: weekly announcements / meetings added from the private panel. One collapsed line each; tap opens the poster and the line; tap again closes. */
(function(){
var URL_="https://church-push.parish-7be0d569.workers.dev/meetings.json";
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var CACHE=null,CT=0;
function load(cb){if(CACHE&&Date.now()-CT<60000)return cb(CACHE);
fetch(URL_,{cache:"no-store"}).then(function(r){return r.json()}).then(function(j){CACHE=(j&&j.ok&&Array.isArray(j.items))?j.items:[];CT=Date.now();cb(CACHE)}).catch(function(){cb(CACHE||[])})}
window.annTog=function(i){var d=document.getElementById("annd"+i),c=document.getElementById("annc"+i);if(!d)return;var open=d.style.display!=="none";d.style.display=open?"none":"block";if(c)c.textContent=open?"\u25BE":"\u25B4"};
function render(items){
var b=document.getElementById("body");if(!b||!items.length)return;if(b.textContent.indexOf("\u0627\u0644\u0627\u062C\u062A\u0645\u0627\u0639\u0627\u062A \u0648\u0627\u0644\u062E\u062F\u0645\u0627\u062A")<0)return;
var old=document.getElementById("ann58");if(old)old.remove();
var h='<div id="ann58" class="tile" style="padding:6px 14px"><h3 style="margin:12px 0 4px;color:#6b1f2a">\uD83D\uDCE2 \u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0627\u0644\u0623\u0633\u0628\u0648\u0639</h3>';
items.forEach(function(x,i){
var more=!!(x.img||x.note);
h+='<div style="border-bottom:1px solid #eadfc8"><div'+(more?' role="button" onclick="annTog('+i+')" style="cursor:pointer;':' style="')+'display:flex;align-items:center;justify-content:space-between;gap:8px;padding:13px 4px"><div style="flex:1;min-width:0;font-weight:700;font-size:17px;line-height:1.3">'+esc(x.t)+(more?' <span id="annc'+i+'" style="color:#7a5a2a">\u25BE</span>':'')+'</div><div style="flex:0 0 auto;background:#f6e7c4;color:#4a1620;border-radius:999px;padding:7px 12px;font-weight:700;font-size:15px">'+esc(x.w)+'</div></div>';
if(more){h+='<div id="annd'+i+'" style="display:none;padding:0 4px 14px">'+(x.img?'<img src="'+esc(x.img)+'" alt="'+esc(x.t)+'" style="width:100%;height:auto;border-radius:14px;display:block;margin:4px 0 8px">':'')+(x.note?'<div style="font-size:15px;color:#4a1620;font-weight:700">'+esc(x.note)+'</div>':'')+'</div>'}
h+='</div>'});
h+='</div>';
var n=b.querySelector(".note");if(n)n.insertAdjacentHTML("afterend",h);else b.insertAdjacentHTML("afterbegin",h)}
function run(){load(function(it){try{render(it)}catch(e){}})}
var t0=window.times30;
if(typeof t0==="function"){window.times30=function(){var r=t0.apply(this,arguments);run();setTimeout(run,800);return r}}
})();
