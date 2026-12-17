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
function convList(box,ico,oneCol){
if(!box||box.dataset.katc)return;
box.dataset.katc="1";
var out=document.createElement("div");out.className="katl";
box.parentNode.insertBefore(out,box);
var bs=[].slice.call(box.querySelectorAll("button"));
bs.forEach(function(el){
var b=el.querySelector("b"),sp=el.querySelector("span");
if(!b)return;
var t=(b.textContent||"").trim(),s0=sp?(sp.textContent||"").trim():"";
out.appendChild(card(t,s0,ico,function(){el.click()}));
});
box.style.display="none";
}
function narrowGrid(el){
try{var p=el.parentElement;if(!p)return false;var cs=getComputedStyle(p);if(cs.display!=="grid")return false;
var t=(cs.gridTemplateColumns||"").trim();if(!t)return false;return t.split(/\s+/).length>1}catch(e){return false}
}
function convTile(el){
if(!el||el.dataset.katc)return;
if((el.className||"").indexOf("kmt")>=0)return;
if(narrowGrid(el)){
var t1=(el.querySelector("b")||{}).textContent||"";
if(/^قراءات السنة القبطية|قراءات ال[أآ]حاد|قطمارس الرسائل|قطمارس الإنجيل/.test(t1.trim())){el.dataset.katc="1";el.style.display="none";return}
var t0=(el.querySelector("b")||{}).textContent||"",s0=(el.querySelector("span")||{}).textContent||"";
if(!t0)return;
var c0=card(t0.trim(),(s0||"").trim(),icon(t0),function(){el.click()});
var bx=document.getElementById("katx");
if(!bx){bx=document.createElement("div");bx.id="katx";bx.style.cssText="margin:0 0 4px";
var g0=document.querySelector("#body .kmg");
if(g0&&g0.parentNode)g0.parentNode.insertBefore(bx,g0);else el.parentNode.insertBefore(bx,el)}
bx.appendChild(c0);el.dataset.katc="1";el.style.display="none";return}
var b=el.querySelector("b"),sp=el.querySelector("span");
if(!b)return;
var t=(b.textContent||"").trim(),s=sp?(sp.textContent||"").trim():"";
var c=card(t,s,icon(t),function(){el.click()});
el.dataset.katc="1";el.style.display="none";
el.parentNode.insertBefore(c,el);
}
function hideOld(host){try{host.querySelectorAll(".kmg button").forEach(function(b){var x=b.textContent||"";if(/قراءات ال[أآ]حاد|قطمارس الرسائل|قطمارس الإنجيل/.test(x))b.style.display="none"})}catch(e){}}
var KATH_CSS='.kath{text-align:center;padding:6px 0 2px}'
+'.kath-top{display:flex;direction:rtl;align-items:center;justify-content:center;gap:10px}'
+'.kath-t{font-size:30px;font-weight:800;color:#7a1f2b;margin:0;letter-spacing:0}'
+'html[data-th=dark] .kath-t{color:#e9b9b9}'
+'.kath-sub{color:var(--ink2);font-size:15px;margin-top:8px}'
+'.kath-rule{display:flex;direction:rtl;align-items:center;gap:7px;margin:12px 2px 0}'
+'.kath-rule i{flex:1;height:2px;border-radius:2px;background:linear-gradient(90deg,#e7d3a3,#c9a227)}'+'.kath-rule u{flex:0 0 6px;height:6px;border-radius:50%;background:#c9a227;text-decoration:none}'
+'.kath-hint{color:var(--ink2);font-size:13px;opacity:.85;margin-top:8px}';
var BOOKSVG='<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#c9a227" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M12 6.6C10.4 5.2 8.3 4.6 5.4 4.6v12.7c2.9 0 5 .6 6.6 2 1.6-1.4 3.7-2 6.6-2V4.6c-2.9 0-5 .6-6.6 2z"/><path d="M12 6.6v12.7"/></svg>';
var CROSSSVG='<svg width="20" height="25" viewBox="0 0 17 21" fill="#c9a227"><path d="M7.4 0h2.2v3.1h3.3v2.1H9.6v5.4h3.5l-1 2.2H9.6V21H7.4v-8.2H4.3l-1-2.2h4.1V5.2H4.1V3.1h3.3z"/></svg>';
function buildHeader(host){
if(host.querySelector('.kath'))return;
var RULES=[
[/^القطمارس$/,'القطمارس','قراءات السنة القبطية وترتيبها اليومي','دوس على الشهر تشوف أيامه وقراءاته'],
[/^قراءات ال[أآ]حاد$/,'قراءات الآحاد','قراءات القداس لكل أحد من السنة القبطية','دوس على الأحد تشوف قراءاته'],
[/^قطمارس الرسائل$/,'قطمارس الرسائل','البولس والكاثوليكون والإبركسيس لكل يوم','الشهر أو اليوم اللي لسه مجاش مكتوب عليه «غير متاح بعد»'],
[/^قطمارس الإنجيل$/,'قطمارس الإنجيل','المزامير والإنجيل لكل يوم','الشهر أو اليوم اللي لسه مجاش مكتوب عليه «غير متاح بعد»'],
[/^(القطمارس: )?قراءات اليوم$/,'قراءة اليوم','قراءات القداس واليوم بنص فان دايك','الجدول بيعرض إشارات القراءات، والنص من فان دايك']];
var h2=null,r=null,kids=host.children,i,k;
for(i=0;i<kids.length;i++){
if(kids[i].tagName!=='H2')continue;
var tx=(kids[i].textContent||'').replace(/[\u064B-\u0652\u0670\u0640]/g,'').replace(/\s+/g,' ').trim();
for(k=0;k<RULES.length;k++){if(RULES[k][0].test(tx)){h2=kids[i];r=RULES[k];break}}
if(h2)break;
}
if(!h2)return;
var st=document.getElementById('kath-css');
if(!st){st=document.createElement('style');st.id='kath-css';st.textContent=KATH_CSS;document.head.appendChild(st)}
var d=document.createElement('div');d.className='kath';
d.innerHTML='<div class="kath-top">'+BOOKSVG+'<h2 class="kath-t">'+r[1]+'</h2></div>'
+'<div class="kath-sub">'+r[2]+'</div>'
+'<div class="kath-rule"><i></i><u></u>'+CROSSSVG+'<u></u><i></i></div>'
+'<div class="kath-hint">'+r[3]+'</div>';
host.insertBefore(d,h2);
h2.style.display='none';
var nx=h2.nextElementSibling;
if(nx&&(nx.className||'').indexOf('note')>=0)nx.style.display='none';
}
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
buildHeader(host);
if(/^القطمارس$/.test(nm.trim()))buildTop(host);
var isRd=/^(القطمارس|قراءات|توت|بابة|هاتور|كيهك|طوبة|أمشير|برمهات|برمودة|بشنس|بؤونة|أبيب|مسرى|النسيء)/.test(nm.trim());if(isRd)sectCards(host);
convList(host.querySelector(".k66m"),"cal",true);
convList(host.querySelector(".k66d"),"book",false);
}
try{new MutationObserver(function(){clearTimeout(window.__kt);window.__kt=setTimeout(run,150)}).observe(document.body,{childList:true,subtree:true})}catch(e){}
setTimeout(run,700);
})();
