// Extras 9: diacritized (tashkeel) Van Dyck text is always on, and the home date box shows the Gregorian date and today's feasts and saints.
// Diacritized Van Dyck text: eBible.org, public domain.
TK=true;try{localStorage.setItem("tk","1")}catch(e){}
if(typeof BTK==="undefined"){let k=0;const ld=()=>{if(k===5){window.BTK=[].concat(...window.BTKP);if(typeof cur!=="undefined"&&(cur==="bible"||cur==="rd"))return}const sc=document.createElement("script");sc.src="bible_tk"+k+".js?v=8";k++;sc.onload=ld;sc.onerror=()=>{};document.head.appendChild(sc)};setTimeout(ld,300)}
vb=function(cb){const q=cb.replace(/'/g,"\\'");return `<div class="seg"><button class="${VER==="vd"?"on":""}" onclick="vsw('vd','${q}')">فان دايك</button><button class="${VER==="on"?"on":""}" onclick="vsw('on','${q}')">الترجمة المفتوحة الجديدة</button></div>`+(VER==="vd"?`<p class="sub tkn">نص فان دايك المشكول (eBible.org، ملك عام)</p>`:`<p class="sub tkn">${CRED}</p>`)};
const GDAY=["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"];
function dateBox(){const t=TODAY(),d=new Date(t*864e5),ev=evts().filter(x=>x.s<=t&&t<=(x.e||x.s)),sn=SAINTS.filter(s=>s[0]===d.getUTCMonth()+1&&s[1]===d.getUTCDate());
const fe=ev.map(x=>x.n+(x.k==="fast"?" (صوم)":"")+(x.u?" · يراجع مع كاهن الرعية":""));
return `<b>اليوم:</b> ${GDAY[d.getUTCDay()]} ${AR(d.getUTCDate())} ${MN[d.getUTCMonth()]} ${AR(d.getUTCFullYear())}<br><b>القبطي:</b> ${copTxt(t)}<br><b>غدًا:</b> ${copTxt(t+1)}`+(fe.length?`<br><b>المناسبة:</b> ${fe.join("، ")}`:"")+(sn.length?`<br><b>تذكار:</b> ${sn.map(s=>s[2]).join("، ")}`:"")+`<br><span style="font-size:13px">التاريخ القبطي محسوب في التطبيق من التاريخ الميلادي، والمناسبات تراجع مع كاهن الرعية.<br>التشكيل آلي ويراجع مع كاهن الرعية (آية الكتاب المقدس مشكولة من مصدرها).</span>`}
{const _h=home;home=function(){_h();const n=[...document.querySelectorAll("#body .note")].find(x=>x.innerText.includes("غدًا"));if(n)n.innerHTML=dateBox()}}
