// Extras 44: home date box: Gregorian date on top, Coptic date below, no tomorrow line.
(function(){
var _h=home;home=function(){_h.apply(this,arguments);try{
var b=document.getElementById("body");if(!b)return;
var n=[].slice.call(b.querySelectorAll(".note")).filter(function(x){var q=x.textContent.replace(/[\u064B-\u0652\u0670\u0640]/g,"").replace(/[أإآ]/g,"ا");return q.indexOf("غدا")>=0||q.indexOf("محسوب في التطبيق")>=0})[0];
if(!n)return;
var t=TODAY(),d=new Date(t*864e5),ev=evts().filter(function(x){return x.s<=t&&t<=(x.e||x.s)}),sn=SAINTS.filter(function(s){return s[0]===d.getUTCMonth()+1&&s[1]===d.getUTCDate()});
var fe=ev.map(function(x){return x.n+(x.k==="fast"?" (صوم)":"")+(x.u?" · يراجع مع كاهن الرعية":"")});
n.innerHTML="<b>اليوم:</b> "+GDAY[d.getUTCDay()]+" "+AR(d.getUTCDate())+" "+MN[d.getUTCMonth()]+" "+AR(d.getUTCFullYear())+"<br><b>القبطي:</b> "+copTxt(t)+(fe.length?"<br><b>المناسبة:</b> "+fe.join("، "):"")+(sn.length?"<br><b>تذكار:</b> "+sn.map(function(s){return s[2]}).join("، "):"")+'<br><span style="font-size:13px">التاريخ القبطي محسوب في التطبيق من التاريخ الميلادي، والمناسبات تراجع مع كاهن الرعية.</span>';
}catch(e){}}
})();
// v81 contrast fixes
(function(){
var s=document.createElement("style");s.id="c81";
s.textContent='html[data-th=light][data-ac]{--ink2:color-mix(in srgb,var(--ink) 80%,var(--bg))}'
+'.nav button:disabled,button:disabled{opacity:.88}'
+'html[data-th=dark] [style*="color:#7a5a2a"]{color:#e3c88f!important}'
+'html[data-th=dark] h3[style*="color:#6b1f2a"]{color:#f2adb5!important}';
document.head.appendChild(s);
var SC=window.applyScene;
if(typeof SC==="function"){window.applyScene=function(){SC.apply(this,arguments);var st=document.getElementById("scn");if(st&&st.textContent){st.textContent+='html header,html[data-th=dark] header,main#app{background:color-mix(in srgb,var(--bg) 88%,transparent)!important;text-shadow:none!important}.tile,.note,.q{background-color:color-mix(in srgb,var(--bg) 80%,transparent)!important}'}};window.applyScene()}
})();
