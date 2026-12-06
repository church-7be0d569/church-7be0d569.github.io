// Extras 23: "نسخ" button in the Bible reader. Copies the displayed verse (with tashkeel) and a short reference such as "يو 3: 16". Nothing is sent anywhere.
(function(){
var AB=["تك","خر","لا","عد","تث","يش","قض","را","1صم","2صم","1مل","2مل","1أخ","2أخ","عز","نح","أس","أي","مز","أم","جا","نش","إش","إر","مرا","حز","دا","هو","يوء","عا","عو","يون","مي","نا","حب","صف","حج","زك","ملا","مت","مر","لو","يو","أع","رو","1كو","2كو","غل","أف","في","كو","1تس","2تس","1تي","2تي","تيط","فل","عب","يع","1بط","2بط","1يو","2يو","3يو","يه","رؤ"];
function toast(m){var o=document.getElementById("cpt");if(o)o.remove();o=document.createElement("div");o.id="cpt";o.textContent=m;o.style.cssText="position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:#3a2a28;color:#fff;padding:10px 18px;border-radius:20px;z-index:120;font-size:16px;direction:rtl";document.body.appendChild(o);setTimeout(function(){o.remove()},1800)}
function legacy(t){var a=document.createElement("textarea");a.value=t;a.style.cssText="position:fixed;opacity:0;top:0";document.body.appendChild(a);a.select();var ok=false;try{ok=document.execCommand("copy")}catch(e){}a.remove();return ok}
window.cpv=function(i,c,k){var p=document.getElementById("v"+k);if(!p)return;var vt=p.textContent.replace(/^\s*[\d\u0660-\u0669]+\s*/,"").trim();var t=vt+"\n("+(AB[i]||"")+" "+(c+1)+": "+(k+1)+")";
var done=function(){toast("تم النسخ")},fail=function(){if(legacy(t))done();else toast("تعذر النسخ")};
try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(done,fail)}else fail()}catch(e){fail()}};
var _c=(typeof pick!=="undefined"&&pick)?pick:function(){};pick=function(i,c,k){_c(i,c,k);var p=document.getElementById("p"+k);if(p&&!p.hidden){var b='<button onclick="cpv('+i+','+c+','+k+')">نسخ</button>';var f=p.firstElementChild;if(f)f.insertAdjacentHTML("afterend",b);else p.insertAdjacentHTML("afterbegin",b)}};
})();
;(function(){var s=document.createElement("style");s.textContent='html[data-th=dark] .pal button[style*="background"]{color:#3b2a26;font-weight:700;border-color:rgba(0,0,0,.25)}';document.head.appendChild(s)})();
