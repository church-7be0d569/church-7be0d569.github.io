/* v58b: the schedule page draws the days saved in the private panel (/p2/sched.json). Old hard-coded list stays only if the fetch fails. */
(function(){
var URL_="https://church-push.parish-7be0d569.workers.dev/p2/sched.json";
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var CACHE=null,CT=0;
function load(cb){if(CACHE&&Date.now()-CT<30000)return cb(CACHE);
fetch(URL_+"?t="+Date.now(),{cache:"no-store"}).then(function(r){return r.json()}).then(function(j){if(j&&j.ok&&Array.isArray(j.days)&&j.days.length){CACHE=j.days;CT=Date.now();cb(CACHE)}else cb(null)}).catch(function(){cb(CACHE)})}

function shB(u,t){return '<button type="button" onclick="shImg(this)" data-u="'+esc(u)+'" data-t="'+esc(t)+'" style="display:block;width:100%;margin:2px 0 8px;padding:12px;border-radius:12px;border:1px solid #6b1f2a;background:#fff;color:#6b1f2a;font:inherit;font-weight:700;font-size:16px;cursor:pointer">\u0645\u0634\u0627\u0631\u0643\u0629 \u0627\u0644\u0635\u0648\u0631\u0629</button><div class="shm" style="font-size:13px;color:#7a5a2a;margin:0 0 8px"></div>'}
window.shImg=function(b){var u=b.getAttribute("data-u"),t=b.getAttribute("data-t")||"",m=b.nextElementSibling;function say(x){if(m)m.textContent=x}
say("\u062C\u0627\u0631\u064A \u062A\u062C\u0647\u064A\u0632 \u0627\u0644\u0635\u0648\u0631\u0629...");
fetch(u).then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(bl){
var ty=bl.type||"image/jpeg",f=new File([bl],"church-"+Date.now()+(ty.indexOf("png")>-1?".png":".jpg"),{type:ty});
if(navigator.canShare&&navigator.canShare({files:[f]})&&navigator.share){return navigator.share({files:[f],title:t}).then(function(){say("")}).catch(function(e){say(e&&e.name==="AbortError"?"":"\u0645\u0642\u062F\u0631\u062A\u0634 \u0623\u0634\u0627\u0631\u0643\u060C \u062C\u0631\u0628 \u062A\u0627\u0646\u064A")})}
var a=document.createElement("a");a.href=URL.createObjectURL(bl);a.download=f.name;document.body.appendChild(a);a.click();setTimeout(function(){a.remove()},1500);say("\u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629 \u0645\u0634 \u0645\u062A\u0627\u062D\u0629 \u0647\u0646\u0627\u060C \u0627\u062A\u062D\u0645\u0644\u062A \u0627\u0644\u0635\u0648\u0631\u0629 \u0639\u0644\u0649 \u0627\u0644\u062C\u0647\u0627\u0632 \u062A\u0642\u062F\u0631 \u062A\u0628\u0639\u062A\u0647\u0627 \u0645\u0646 \u0647\u0646\u0627\u0643")
}).catch(function(){say("\u0645\u0642\u062F\u0631\u062A\u0634 \u0623\u062C\u064A\u0628 \u0627\u0644\u0635\u0648\u0631\u0629")})};
window.annTog=function(i){var d=document.getElementById("annd"+i),c=document.getElementById("annc"+i);if(!d)return;var open=d.style.display!=="none";d.style.display=open?"none":"block";if(c)c.textContent=open?"\u25BE":"\u25B4"};
function render(days){
var b=document.getElementById("body");if(!b)return;
if(b.textContent.indexOf("\u0627\u0644\u0645\u0648\u0627\u0639\u064A\u062F \u0643\u0645\u0627 \u0623\u0641\u0627\u062F")<0)return;
var n=b.querySelector(".note");if(!n)return;
var old=document.getElementById("sch58");if(old)old.remove();
[].slice.call(b.querySelectorAll(":scope > .tile")).forEach(function(t){if(t.id!=="tk49"&&t.id!=="sch58")t.remove()});
var h='<div id="sch58">';
days.forEach(function(d,i){
var rows=(d.rows||[]).filter(function(r){return r&&r[0]});
if(!rows.length&&!d.note&&!d.img)return;
var isNote=(d.t==="\u0645\u0644\u0627\u062D\u0638\u0629");
if(isNote){h+='<div class="note" style="margin-top:10px">'+esc(d.note)+'</div>';return}
h+='<div class="tile" style="padding:6px 14px"><h3 style="margin:12px 0 4px;color:#6b1f2a">'+esc(d.t)+'</h3>';
rows.forEach(function(r){var nm=String(r[0]||""),lit=/\u0642\u062F\u0627\u0633/.test(nm),ac=lit?"#6b1f2a":"#a8821f",pb=lit?"#f6dfe2":"#f6e7c4",pf=lit?"#6b1f2a":"#4a1620";h+='<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:11px 4px 11px 10px;border-bottom:1px solid #eadfc8;border-inline-start:4px solid '+ac+'"><div style="flex:1;min-width:0;font-weight:700;font-size:17px;line-height:1.3">'+esc(nm)+'</div><div style="flex:0 0 auto;background:'+pb+';color:'+pf+';border-radius:999px;padding:7px 12px;font-weight:700;font-size:15px">'+esc(r[1])+'</div></div>'});
if(d.note||d.img){
if(!rows.length){h+='<div style="padding:11px 4px;font-size:16px;color:#4a1620;font-weight:700">'+esc(d.note)+'</div>'+(d.img?'<img src="'+esc(d.img)+'" alt="'+esc(d.t)+'" style="width:100%;height:auto;border-radius:14px;display:block;margin:4px 0 12px">'+shB(d.img,d.t):'')}
else{h+='<div role="button" onclick="annTog('+i+')" style="cursor:pointer;display:flex;align-items:center;justify-content:space-between;padding:12px 4px;color:#7a5a2a;font-weight:700;font-size:15px"><span>'+(d.img?'\u0625\u0639\u0644\u0627\u0646 \u0648\u0635\u0648\u0631\u0629':'\u0645\u0644\u0627\u062D\u0638\u0629')+'</span><span id="annc'+i+'">\u25BE</span></div><div id="annd'+i+'" style="display:none;padding:0 4px 14px">'+(d.img?'<img src="'+esc(d.img)+'" alt="'+esc(d.t)+'" style="width:100%;height:auto;border-radius:14px;display:block;margin:4px 0 8px">'+shB(d.img,d.t):'')+(d.note?'<div style="font-size:15px;color:#4a1620;font-weight:700">'+esc(d.note)+'</div>':'')+'</div>'}}
h+='</div>'});
h+='</div>';
n.insertAdjacentHTML("afterend",h)}

var MURL="https://church-push.parish-7be0d569.workers.dev/meetings.json";
window.mTog=function(i){var d=document.getElementById("md"+i),c=document.getElementById("mc"+i);if(!d)return;var o=d.style.display!=="none";d.style.display=o?"none":"block";if(c)c.textContent=o?"\u25BE":"\u25B4"};
function annRun(){
var b=document.getElementById("body");if(!b||b.textContent.indexOf("\u0627\u0644\u0645\u0648\u0627\u0639\u064A\u062F \u0643\u0645\u0627 \u0623\u0641\u0627\u062F")<0)return;
fetch(MURL+"?t="+Date.now(),{cache:"no-store"}).then(function(r){return r.json()}).then(function(j){
var b=document.getElementById("body");if(!b)return;var old=document.getElementById("ann58");if(old)old.remove();
var it=(j&&j.ok&&j.items)||[];if(!it.length)return;var n=b.querySelector(".note");if(!n)return;
var h='<div id="ann58" class="tile" style="padding:6px 14px"><h3 style="margin:12px 0 4px;color:#6b1f2a">\u0625\u0639\u0644\u0627\u0646\u0627\u062A</h3>';
it.forEach(function(x,i){var more=!!(x.img||x.note);
h+='<div style="border-bottom:1px solid #eadfc8"><div'+(more?' role="button" onclick="mTog('+i+')" style="cursor:pointer;':' style="')+'display:flex;align-items:center;justify-content:space-between;gap:8px;padding:13px 4px"><div style="flex:1;min-width:0;font-weight:700;font-size:17px;line-height:1.3">'+esc(x.t)+(more?' <span id="mc'+i+'" style="color:#7a5a2a">\u25BE</span>':'')+'</div>'+(x.w?'<div style="flex:0 0 auto;background:#f6e7c4;color:#4a1620;border-radius:999px;padding:7px 12px;font-weight:700;font-size:15px">'+esc(x.w)+'</div>':'')+'</div>';
if(more)h+='<div id="md'+i+'" style="display:none;padding:0 4px 14px">'+(x.img?'<img src="'+esc(x.img)+'" alt="'+esc(x.t)+'" style="width:100%;height:auto;border-radius:14px;display:block;margin:4px 0 8px">'+shB(x.img,x.t):'')+(x.note?'<div style="font-size:15px;color:#4a1620;font-weight:700">'+esc(x.note)+'</div>':'')+'</div>';
h+='</div>'});h+='</div>';n.insertAdjacentHTML("afterend",h)}).catch(function(){})}
function run(){load(function(d){if(d){try{render(d)}catch(e){}}annRun()})}
var t0=window.times30;
if(typeof t0==="function"){window.times30=function(){var r=t0.apply(this,arguments);run();setTimeout(run,800);setTimeout(run,2200);return r}}
})();
