// Extras 34: stacked liturgy readings on one page (preview). Order from KORD: Paul, Catholic epistle, Acts, Psalm, Gospel.
function kAll(n,si,foc){const day=KAT[KD(n)];if(!day)return;const es=day.filter(z=>z[0]===si).sort((a,b)=>KORD.indexOf(a[1])-KORD.indexOf(b[1]));
let h=`${back("readings("+n+")","القراءات")}<h2>${KSV[si]}</h2><div class="note">${DAYN[dowOf(n)]} ${copTxt(n)}.<br>الجدول من القطمارس القبطي الأرثوذكسي، والنص من ترجمة فان دايك (ملك عام). يراجع مع كاهن الرعية.</div>`;
h+=`<div class="nav" style="flex-wrap:wrap">`+es.map(e=>`<button onclick="kJump(${e[1]})">${KSL[e[1]]}</button>`).join("")+`</div>`;
es.forEach(e=>{e[2].forEach((x,gi)=>{h+=`<div id="kr${e[1]}_${gi}"><h2>${KSL[e[1]]}: ${kRef(x)}</h2>${e[1]===0&&x[5]?`<p class="sub">في الترقيم السبعيني: مزمور ${AR(x[5])}</p>`:""}<div class="txt">${kTxt(x)}</div></div>`})});
el(h,"rd");if(typeof foc==="number")setTimeout(()=>kJump(foc),60)}
function kJump(li){const t=document.getElementById("kr"+li+"_0");if(t)t.scrollIntoView({behavior:"smooth",block:"start"})}
kOpen=function(n,si,li,gi){kAll(n,si,li)};
{const _r=readings;readings=function(n){_r(n);const t0=TODAY();const m=(typeof n==="number")?n:t0;const day=KAT[KD(m)];if(!day)return;
document.querySelectorAll("#body h3").forEach(h=>{const s=KSV.indexOf(h.textContent.trim());if(s<0)return;const ls=day.filter(z=>z[0]===s).sort((a,b)=>KORD.indexOf(a[1])-KORD.indexOf(b[1])).map(z=>KSL[z[1]]);if(ls.length<3)return;const b=document.createElement("button");b.className="tile";b.innerHTML="<b>كل قراءات "+KSV[s]+" في صفحة واحدة</b><span>"+ls.join("، ")+"</span>";b.setAttribute("onclick","kAll("+m+","+s+")");h.after(b)})}}

// Extras 34b: liturgical closing formulas (approved by Peter 2026-12-04). Psalm/Gospel/Paul/Catholicon/Praxis endings per the Catholic Basilian liturgy. Idempotent; works on the stacked page (kr blocks) and the single-reading page.
(function(){
var CEND={"0":"هللويا.","1":"والمجد لله دائماً","2":"نعمة الله الآب تكون مع جميعكم.","3":"لا تحبوا العالم ولا الأشياء التي في العالم.","4":"لم تزل كلمة الرب تنمو وتزداد في كنيسته المقدسة آمين"};
function note(en){return '<div class="note cend" style="margin-top:10px">الختام: «'+en+'» — بحسب القداس الباسيلي الكاثوليكي على موقع الكنيسة</div>'}
function applyEnds(){try{
var blocks=document.querySelectorAll("#body [id^='kr']");
if(blocks.length){blocks.forEach(function(dv){var m=/^kr(\d+)_/.exec(dv.id);var en=m&&CEND[m[1]];if(!en)return;var tx=dv.querySelector(".txt");if(tx&&!tx.querySelector(".cend"))tx.insertAdjacentHTML("beforeend",note(en))});return}
var tx2=document.querySelector("#body .txt");if(!tx2||tx2.querySelector(".cend"))return;
var h2=document.querySelector("#body h2");if(!h2)return;
for(var li=0;li<5;li++){if(typeof KSL!=="undefined"&&h2.textContent.indexOf(KSL[li]+":")===0){var en2=CEND[String(li)];if(en2)tx2.insertAdjacentHTML("beforeend",note(en2));break}}
}catch(e){}}
function arm(){var tries=0,iv=setInterval(function(){tries++;applyEnds();if(tries>20)clearInterval(iv)},250)}
var _kO=window.kOpen;
if(typeof _kO==="function")window.kOpen=function(n,si,li,gi){var r=_kO(n,si,li,gi);arm();return r};
var _kA=window.kAll;
if(typeof _kA==="function")window.kAll=function(n,si,foc){var r=_kA(n,si,foc);arm();return r};
})();
