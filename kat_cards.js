/* kat_cards.js - card shape for the Katameros screens (Peter's design, 6 Dec 2026) */
(function(){
if(window.__katc)return;window.__katc=1;
var CSS=".katc,.katc *{box-sizing:border-box}.katc{display:flex;align-items:center;gap:12px;width:100%;text-align:right;padding:14px 16px;margin:0 0 14px;border:0;border-radius:20px;background:#fff;box-shadow:0 6px 18px rgba(90,40,40,.10);min-height:86px;font-family:inherit;cursor:pointer}"
+".katc .ki{flex:0 0 54px;height:54px;border-radius:16px;background:#fdf1ef;display:flex;align-items:center;justify-content:center}"
+".katc .ki svg{width:27px;height:27px;stroke:#c9a227;fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}"
+".katc .ktx{flex:1;display:flex;flex-direction:column;gap:3px;min-width:0}"
+".katc .ktx b{font-size:19px;color:#7a1f2b;font-weight:700;line-height:1.35}"
+".katc .ktx span{font-size:14px;color:#6f6a68;line-height:1.6}"
+".katc .kch{flex:0 0 32px;height:32px;border-radius:50%;background:#fdecea;display:flex;align-items:center;justify-content:center}"
+".katc .kch svg{width:15px;height:15px;stroke:#b3272d;fill:none;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}"
+".kattop{padding:2px 0 10px}";
var st=document.createElement("style");st.id="katccss";st.textContent=CSS;document.head.appendChild(st);
var P={cal:'<rect x="3.5" y="5.5" width="17" height="15" rx="3"/><path d="M8 3.5v4M16 3.5v4M3.5 10.5h17"/><path d="M12 13.5v4M10 15.5h4"/>',cup:'<path d="M8 3.5h8l-1 8.2a3.1 3.1 0 0 1-6 0z"/><path d="M12 14.8v5.7M8.5 20.5h7"/>',mail:'<rect x="3" y="6" width="18" height="12" rx="2.5"/><path d="M3.8 7.4 12 13l8.2-5.6"/>',book:'<path d="M12 6.5C10.5 5 8.6 4.6 6 4.6H3.5v13.2H6c2.6 0 4.5.6 6 1.9 1.5-1.3 3.4-1.9 6-1.9h2.5V4.6H18c-2.6 0-4.5.4-6 1.9z"/><path d="M12 6.5v13.2"/>',cross:'<path d="M12 3.5v17M6.5 9h11"/>'};
function svg(k){return '<svg viewBox="0 0 24 24">'+P[k]+'</svg>'}
var CHEV='<svg viewBox="0 0 24 24"><path d="M15 5 8 12l7 7"/></svg>';
function card(t,s,k,fn){
var b=document.createElement("button");b.className="katc";b.type="button";
b.innerHTML='<span class="ki">'+svg(k)+'</span><span class="ktx"><b></b><span></span></span><span class="kch">'+CHEV+'</span>';
b.querySelector(".ktx b").textContent=t;b.querySelector(".ktx span").textContent=s||"";
if(fn)b.addEventListener("click",fn);
return b;
}
function icon(t){if(/الأحاد|أحد/.test(t))return"cal";if(/الرسائل|رسائل/.test(t))return"mail";if(/الإنجيل|إنجيل/.test(t))return"book";if(/السنة|شهر/.test(t))return"cal";return"cross"}
function convTile(el){
if(!el||el.dataset.katc)return;
if((el.className||"").indexOf("kmt")>=0)return;
var b=el.querySelector("b"),sp=el.querySelector("span");
if(!b)return;
var t=(b.textContent||"").trim(),s=sp?(sp.textContent||"").trim():"";
var c=card(t,s,icon(t),function(){el.click()});
el.dataset.katc="1";el.style.display="none";
el.parentNode.insertBefore(c,el);
}
function hideOld(host){try{host.querySelectorAll(".kmg button").forEach(function(b){var x=b.textContent||"";if(/قراءات ال[أآ]حاد|قطمارس الرسائل|قطمارس الإنجيل/.test(x))b.style.display="none"})}catch(e){}}
function buildTop(host){hideOld(host);
if(host.querySelector("#kattop"))return;
var g=host.querySelector(".kmg");if(!g)return;
var box=document.createElement("div");box.id="kattop";box.className="kattop";
box.appendChild(card("قراءات السنة القبطية","دروس على الشهر وتشوف أيامه وقراءاته","cal",function(){g.scrollIntoView({behavior:"smooth",block:"start"})}));
box.appendChild(card("قراءات الآحاد","قراءات القداس لكل أحد من السنة القبطية","cup",function(){if(window.sunList)window.sunList()}));
box.appendChild(card("قطمارس الرسائل","الرسل، الكاثوليكون، والأبركسيس لكل يوم","mail",function(){if(window.k66l)window.k66l("r")}));
box.appendChild(card("قطمارس الإنجيل","المزامير والإنجيل لكل يوم","book",function(){if(window.k66l)window.k66l("g")}));
host.insertBefore(box,g);
hideOld(host);
}
function sectCards(host){
var kids=host.children,i,e,nx;
for(i=0;i<kids.length;i++){e=kids[i];
if(e.tagName!=="H2"||e.dataset.katc)continue;
nx=kids[i+1];
if(!nx||(nx.className||"").indexOf("txt")<0)continue;
var raw=(e.textContent||"").trim();
if(!raw||raw.length>90)continue;
var p=raw.indexOf(":"),t=raw,s="";
if(p>0){t=raw.slice(0,p).trim();s=raw.slice(p+1).trim()}
var body=nx;
var c=card(t,s,icon(t),function(){body.style.display=(body.style.display==="none")?"":"none"});
e.dataset.katc="1";e.style.display="none";
host.insertBefore(c,e);
}
}
function run(){
var host=document.getElementById("body");if(!host)return;
var h=host.querySelector("h2"),nm=h?(h.textContent||""):"";
host.querySelectorAll("button.tile").forEach(convTile);
if(/^القطمارس$/.test(nm.trim()))buildTop(host);
var isRd=/^(القطمارس|قراءات|توت|بابة|هاتور|كيهك|طوبة|أمشير|برمهات|برمودة|بشنس|بؤونة|أبيب|مسرى|النسيء)/.test(nm.trim());if(isRd)sectCards(host);
}
try{new MutationObserver(function(){clearTimeout(window.__kt);window.__kt=setTimeout(run,150)}).observe(document.body,{childList:true,subtree:true})}catch(e){}
setTimeout(run,700);
})();
(function(){try{var m=/kattest=([123])/.exec(location.search);if(!m)return;var n=+m[1];setTimeout(function(){try{if(n===1&&window.kmGrid)kmGrid();else if(n===2&&window.sunList)sunList();else if(n===3&&window.kmRd){var cy=copDate(TODAY()).y;kmRd(0,tout1(cy)+5)}}catch(e){}},2500)}catch(e){}})();
