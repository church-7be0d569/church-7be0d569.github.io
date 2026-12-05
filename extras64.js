/* draft months grid - القطمارس: شهر -> أيام -> قراءات. draft only */
(function(){
if(window.__kmReady)return;window.__kmReady=1;
try{var f=new FontFace("KopfM","url(mimg/mcopf.woff2)",{display:"swap"});f.load().then(function(ff){try{document.fonts.add(ff)}catch(e){}}).catch(function(){});}catch(e){}
var css=document.createElement("style");css.textContent=".kmg{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:4px 0 16px}.kmt{position:relative;overflow:hidden;border-radius:16px;height:190px;border:0;padding:0;background:#222;box-shadow:0 3px 10px rgba(0,0,0,.4);cursor:pointer;text-align:right;font-family:inherit}.kmt.kwide{grid-column:1/3;height:110px}.kmt img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.kmt .kms{position:absolute;inset:0;background:linear-gradient(to top,rgba(8,8,14,.85) 8%,rgba(8,8,14,.05) 55%)}.kmt .kmn{position:absolute;bottom:0;right:0;left:0;padding:10px 12px;color:#fff;text-shadow:0 1px 4px rgba(0,0,0,.85);display:block}.kmt .kmn b{font-size:19px;display:block}.kmt .kmn i{font-style:normal;font-family:KopfM,serif;font-size:13px;display:block;opacity:.95;letter-spacing:1px;margin-top:2px}.kmt .kmn u{text-decoration:none;font-size:10.5px;display:block;opacity:.92;margin-top:3px}.kmb{width:100%;height:90px;object-fit:cover;border-radius:14px;margin:0 0 10px}";
document.head.appendChild(css);
var KMM=[["توت","Ⲑⲱⲟⲩⲧ","رأس السنة القبطية (النيِّروز)","tout",30],["بابه","Ⲡⲁⲱⲡⲉ","موسم الزراعة","baba",30],["هاتور","Ϩⲁⲑⲱⲣ","","hathor",30],["كيهك","Ⲕⲟⲓⲁϩⲕ","عيد الميلاد ٢٩ كيهك","kiahk",30],["طوبه","Ⲧⲱⲃⲉ","عيد الغطاس ١١ طوبه","tobe",30],["أمشير","Ⲙϣⲓⲣ","شهر الهواء والعواصف","amshir",30],["برمهات","Ⲡⲁⲣⲉⲙϩⲁⲧ","تفتّح الربيع","paremhat",30],["برموده","Ⲫⲁⲣⲙⲟⲩⲑⲏ","أحد الشعانين وعيد القيامة غالبًا","parmoute",30],["بشنس","Ⲡⲁϣⲟⲛⲥ","دخول المسيح مصر ٢٤ بشنس","pashons",30],["بؤونه","Ⲡⲁⲱⲛⲏ","صوم الرسل يبدأ فيه غالبًا","paone",30],["أبيب","Ⲉⲡⲓⲡ","عيد الرسل ٥ أبيب","epip",30],["مسرى","Ⲙⲉⲥⲱⲣⲏ","صوم السيدة العذراء وعيدها ١٦ مسرى","mesore",30],["نسيء","ⲡⲓⲕⲟⲩϫⲓ ⲛ̀ⲁ̀ⲃⲟⲧ","الشهر الصغير — الاستعداد للسنة الجديدة","nesi",0]];
var GMN=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
window.kmGrid=function(){
var h='<h2>القطمارس</h2><div class="note">قراءات السنة القبطية — دوس على الشهر تشوف أيامه وقراءاته.</div><div class="kmg">';
for(var i=0;i<13;i++){var m=KMM[i];var w=(i===12)?" kwide":"";
h+='<button class="kmt'+w+'" onclick="kmDays('+i+')"><img src="mimg/'+m[3]+'.jpg" alt="" loading="lazy"><span class="kms"></span><span class="kmn"><b>'+m[0]+'</b><i>'+m[1]+'</i><u>'+(m[4]?"٣٠ يومًا":"٥ أو ٦ أيام")+(m[2]?" — "+m[2]:"")+'</u></span></button>'}
h+='</div>';el(h,"kmg")};
window.kmDays=function(mi){
var m=KMM[mi];var cy=copDate(TODAY()).y;var nd=(mi===12)?((cy%4===3)?6:5):30;var h=back("kmGrid()","القطمارس")+'<h2>'+m[0]+' <span style="font-family:KopfM,serif;font-size:15px">'+m[1]+'</span></h2><img class="kmb" src="mimg/'+m[3]+'.jpg" alt="">'+(m[2]?'<div class="note">'+m[2]+'.</div>':'');
for(var d=1;d<=nd;d++){var n=tout1(cy)+mi*30+(d-1);var g=new Date(n*864e5);
h+='<button class="tile" onclick="kmRd('+mi+','+n+')"><b>'+DAYN[dowOf(n)]+' '+AR(d)+' '+CM[mi]+'</b><span>'+AR(g.getUTCDate())+' '+GMN[g.getUTCMonth()]+' '+AR(g.getUTCFullYear())+'</span></button>'}
el(h,"kmd")};
window.kmRd=function(mi,n){readings(n);var fix=function(){try{var b=document.querySelector("#body .back")||document.querySelector(".back");if(b&&b.getAttribute("onclick")!=="kmDays("+mi+")"){b.setAttribute("onclick","kmDays("+mi+")");b.textContent="\u2190 "+KMM[mi][0]}}catch(e){}};fix();setTimeout(fix,300);setTimeout(fix,1200)};
function wireKm(){try{document.querySelectorAll("#body .tile,#drw .di,#drw button").forEach(function(t){if(t.dataset&&t.dataset.kmw)return;if((t.textContent||"").indexOf("القطمارس")<0)return;var c=t.cloneNode(true);c.dataset.kmw="1";c.removeAttribute("disabled");c.setAttribute("onclick","kmGrid()");t.replaceWith(c)})}catch(e){}}
try{new MutationObserver(function(){wireKm()}).observe(document.body,{childList:true,subtree:true})}catch(e){}
wireKm();
})();

// Extras 64b: Sunday lectionary section (Catholic refs where published by the Catholic source, Orthodox table otherwise). Approved by Peter 2026-12-04. Readings pages for Catholic Sundays render here; the daily readings table is unchanged.
(function(){
if(window.__sunReady)return;window.__sunReady=1;
var CATH=[{"k":"lent","a":-1,"b":0,"n":"أحد رفاع الصوم","s":{"2":[[46,11,16,11,23,0]],"3":[[60,1,1,1,8,0]],"4":[[43,21,15,21,26,0]],"0":[[18,2,10,2,11,2]],"1":[[39,6,1,6,18,0]]}},{"k":"lent","a":1,"b":0,"n":"الأحد الأول من الصوم","s":{"2":[[44,14,19,15,7,0]],"3":[[58,2,5,2,13,0]],"4":[[43,23,1,23,11,0]],"0":[[18,1,1,1,1,1],[18,1,5,1,5,1]],"1":[[39,4,1,4,11,0]]}},{"k":"lent","a":2,"b":0,"n":"الأحد الثاني من الصوم","s":{"2":"PH","3":[[58,3,1,3,12,0]],"4":[[43,24,1,24,23,0]],"0":[[18,79,8,79,9,78]],"1":"PH"}},{"k":"lent","a":3,"b":0,"n":"الأحد الثالث من الصوم","s":{"2":[[48,6,10,6,24,0]],"3":[[58,4,7,4,17,0]],"4":[[43,25,13,26,1,0]],"0":[[18,105,3,105,4,104]],"1":[[42,4,1,4,14,0]]}},{"k":"lent","a":4,"b":0,"n":"الأحد الرابع من الصوم","s":{"2":"PH","3":[[58,4,7,4,17,0]],"4":[[43,26,19,27,8,0]],"0":[[18,77,12,77,13,76]],"1":[[42,5,1,5,18,0]]}},{"k":"lent","a":5,"b":0,"n":"الأحد الخامس من الصوم","s":{"3":[[61,5,13,5,18,0]],"4":[[43,27,27,27,37,0]],"0":[[18,36,7,36,8,35]],"1":[[42,9,1,9,28,0]],"2":[[50,3,5,3,17,0]]}},{"k":"palm","a":0,"b":0,"n":"أحد الشعانين","s":{"2":[[57,9,11,9,28,0]],"3":[[59,4,1,4,11,0]],"4":[[43,28,11,28,28,0]],"0":[[18,82,1,82,3,81]],"1":[[39,21,1,21,17,0],[40,11,1,11,11,0],[41,19,29,19,48,0],[42,12,12,12,19,0]]}},{"k":"laz","a":0,"b":0,"n":"سبت لعازر","s":{"2":[[45,2,1,2,8,0]],"3":[[59,1,25,2,6,0]],"4":[[43,27,38,28,10,0]],"1":[[42,11,1,11,45,0]]}},{"k":"asc","a":0,"b":0,"n":"خميس الصعود","s":{"2":[[53,3,13,3,16,0]],"3":[[59,3,15,3,22,0]],"4":[[43,1,1,1,14,0]],"0":[[18,24,9,24,10,23]],"1":[[41,24,36,24,53,0]]}},{"k":"pent","a":2,"b":0,"n":"الأحد الثاني من الخماسين","s":{"3":[[61,5,10,5,20,0]],"4":"PH","0":[[18,89,1,89,7,88]],"1":[[42,6,27,6,46,0]],"2":[[48,2,19,3,10,0]]}},{"k":"pent","a":3,"b":0,"n":"الأحد الثالث من الخماسين","s":{"2":[[50,3,5,3,17,0]],"3":[[61,3,13,3,24,0]],"4":[[43,10,34,10,43,0]],"0":[[18,105,3,105,3,104]],"1":[[42,4,1,4,42,0]]}},{"k":"pent","a":4,"b":0,"n":"الأحد الرابع من الخماسين","s":{"2":[[52,2,12,3,5,0]],"3":[[61,4,7,4,13,0]],"4":[[43,6,1,6,7,0]],"0":[[18,89,7,89,7,88]],"1":[[42,6,27,6,46,0]]}},{"k":"pent","a":5,"b":0,"n":"الأحد الخامس من الخماسين","s":{"2":[[57,10,19,10,34,0]],"3":[[59,4,7,4,11,0]],"4":[[43,9,1,9,9,0]],"0":[[18,136,1,136,2,135]],"1":[[42,14,1,14,11,0]]}},{"k":"pent","a":6,"b":0,"n":"الأحد السادس من الخماسين","s":{"3":[[59,1,3,1,9,0]],"4":[[43,20,7,20,16,0]],"0":[[18,24,9,24,10,23]],"1":[[41,24,36,24,53,0]],"2":[[45,15,57,16,8,0]]}},{"k":"pente","a":0,"b":0,"n":"عيد العنصرة","s":{"2":[[45,12,1,12,31,0]],"3":[[61,2,2,2,25,0]],"4":[[43,2,1,2,23,0]],"0":[[18,47,6,47,9,46]],"1":[[42,15,26,16,15,0]]}},{"k":"fix","a":3,"b":29,"n":"عيد الميلاد المجيد","s":{"2":[[57,1,1,2,4,0]],"3":[[60,1,12,1,19,0]],"4":[[43,13,13,13,23,0]],"0":[[18,110,3,110,4,109]],"1":[[41,2,1,2,20,0]]}},{"k":"fix","a":4,"b":10,"n":"١٠ طوبة (برمون الغطاس)","s":{"2":[[45,1,1,1,17,0]],"3":[[64,1,13,1,24,0]],"4":[[43,16,16,16,34,0]],"0":[[18,45,3,45,4,44]],"1":[[41,3,1,3,21,0]]}},{"k":"fix","a":4,"b":11,"n":"عيد الغطاس المجيد","s":{"2":[[45,1,1,1,17,0]],"4":[[43,16,16,16,34,0]],"0":"PH","1":[[41,3,1,3,18,0]],"3":[[64,1,3,1,24,0]]}},{"k":"fix","a":10,"b":5,"n":"عيد الرسل","s":{"2":[[45,9,1,9,12,0]],"3":[[59,1,3,1,9,0]],"4":[[43,5,12,5,16,0]],"0":[[18,21,3,21,5,20]],"1":[[41,10,1,10,20,0]]}},{"k":"fix","a":11,"b":13,"n":"عيد التجلي","s":{"2":[[50,1,12,1,23,0]],"3":[[60,1,12,1,19,0]],"4":[[43,7,44,7,52,0]],"0":[[18,87,1,87,1,86],[18,87,5,87,5,86]],"1":[[40,9,1,9,8,0]]}},{"k":"sheart","a":0,"b":0,"n":"عيد قلب يسوع الأقدس","s":{"0":"PH","1":[[39,11,25,11,30,0]],"3":[[61,4,7,4,16,0]]}},{"k":"sun56","a":0,"b":5,"n":"الأحد الخامس (للشهور الستة الأولى)","s":{"2":[[46,2,12,3,6,0]],"3":[[59,1,22,2,5,0]],"4":[[43,13,36,13,43,0]],"0":[[18,34,1,34,2,33]],"1":[[40,2,1,2,12,0]]}},{"k":"sun","a":0,"b":1,"n":"الأحد الأول من توت","s":{"2":[[53,1,12,1,19,0]],"3":"PH","4":[[43,13,25,13,32,0]],"0":[[18,31,20,31,20,30]],"1":[[41,7,28,7,35,0]]}},{"k":"sun","a":0,"b":2,"n":"الأحد الثاني من توت","s":{"2":[[54,1,12,2,10,0]],"3":[[58,2,5,2,13,0]],"4":[[43,11,19,11,26,0]],"0":[[18,21,1,21,2,20]],"1":[[41,10,21,10,28,0]]}},{"k":"sun","a":0,"b":3,"n":"الأحد الثالث من توت","s":{"2":[[45,2,6,2,16,0]],"3":[[59,1,13,1,21,0]],"4":[[43,9,22,9,31,0]],"0":[[18,18,46,18,49,17]],"1":[[41,19,1,19,10,0]]}},{"k":"sun","a":0,"b":4,"n":"الأحد الرابع من توت","s":{"2":[[46,1,1,1,14,0]],"3":[[61,3,8,3,12,0]],"4":[[43,9,36,9,42,0]],"0":[[18,33,17,33,18,32]],"1":[[41,7,36,7,50,0]]}},{"k":"sun","a":1,"b":2,"n":"الأحد الثاني من بابه","s":{"2":[[46,4,5,4,15,0]],"3":[[58,3,13,4,6,0]],"4":"PH","0":[[18,66,1,66,2,65]],"1":[[41,5,1,5,11,0]]}},{"k":"sun","a":1,"b":3,"n":"الأحد الثالث من بابه","s":{"2":[[45,16,13,16,23,0]],"3":[[58,4,7,4,17,0]],"4":[[43,15,4,15,12,0]],"0":[[18,71,6,71,7,70]],"1":[[39,12,22,12,27,0]]}},{"k":"sun","a":1,"b":4,"n":"الأحد الرابع من بابه","s":{"2":[[53,6,3,6,21,0]],"3":[[58,5,1,5,11,0]],"4":[[43,15,36,16,5,0]],"0":"PH","1":[[39,12,22,12,27,0]]}},{"k":"sun","a":1,"b":5,"n":"الأحد الخامس من بابه","s":{"2":[[57,7,1,7,17,0]],"4":[[43,18,9,18,21,0]],"0":[[18,96,6,96,7,95]],"1":[[42,6,5,6,14,0]],"3":[[62,1,1,1,13,0]]}},{"k":"sun","a":2,"b":2,"n":"الأحد الثاني من هاتور","s":{"2":[[57,6,1,6,15,0]],"3":[[64,1,14,1,25,0]],"4":[[43,5,19,5,39,0]],"0":[[18,104,10,104,10,103],[18,104,16,104,16,103]],"1":[[39,13,1,13,9,0]]}},{"k":"sun","a":2,"b":4,"n":"الأحد الرابع من هاتور","s":{"2":[[45,4,1,4,16,0]],"3":[[60,1,1,1,8,0]],"4":[[43,17,1,17,8,0]],"0":[[18,102,11,102,14,101]],"1":[[40,10,17,10,31,0]]}},{"k":"sun","a":3,"b":1,"n":"الأحد الأول من كيهك","s":{"2":[[44,1,1,1,17,0]],"3":[[58,1,1,1,12,0]],"4":[[43,1,1,1,14,0]],"0":[[18,102,14,102,14,101]],"1":[[41,1,1,1,25,0]]}},{"k":"sun","a":3,"b":2,"n":"الأحد الثاني من كيهك","s":{"2":[[44,3,1,4,3,0]],"3":[[61,1,1,2,6,0]],"0":[[18,45,11,45,11,44]],"1":[[41,1,26,1,38,0]],"4":[[43,7,20,7,34,0]]}},{"k":"sun","a":3,"b":3,"n":"الأحد الثالث من كيهك","s":{"2":[[44,4,4,4,24,0]],"3":[[61,2,7,2,17,0]],"4":[[43,7,35,7,43,0]],"0":[[18,85,9,85,10,84]],"1":[[41,1,39,1,56,0]]}},{"k":"sun","a":3,"b":4,"n":"الأحد الرابع من كيهك","s":{"2":[[44,9,6,9,33,0]],"3":[[61,2,27,3,3,0]],"4":[[43,7,8,7,17,0]],"0":[[18,77,2,77,3,76]],"1":[[41,1,57,1,80,0]]}},{"k":"sun","a":4,"b":1,"n":"الأحد الأول من طوبة","s":{"2":[[44,15,4,15,11,0]],"3":[[61,3,1,3,11,0]],"4":[[43,14,23,15,13,0]],"0":[[18,113,2,113,2,112]],"1":[[39,2,13,2,23,0]]}},{"k":"sun","a":4,"b":3,"n":"الأحد الثالث من طوبة","s":{"2":[[57,10,19,10,34,0]],"3":[[61,4,11,4,21,0]],"4":[[43,2,38,2,45,0]],"0":[[18,66,7,66,11,65]],"1":[[42,3,22,3,36,0]]}},{"k":"sun","a":4,"b":4,"n":"الأحد الرابع من طوبة","s":{"2":"PH","3":[[61,5,13,5,18,0]],"4":[[43,11,2,11,14,0]],"0":[[18,36,10,36,10,35]],"1":[[42,9,1,9,28,0]]}},{"k":"sun","a":5,"b":1,"n":"الأحد الأول من أمشير","s":{"2":[[45,5,11,6,10,0]],"3":[[59,3,14,3,18,0]],"4":[[43,9,1,9,9,0]],"0":[[18,60,3,60,5,59]],"1":[[42,6,22,6,27,0]]}},{"k":"sun","a":5,"b":2,"n":"الأحد الثاني من أمشير","s":{"2":[[57,7,1,7,17,0]],"4":[[43,18,9,18,21,0]],"0":[[18,96,6,96,7,95]],"1":[[42,6,5,6,14,0]],"3":"PH"}},{"k":"sun","a":5,"b":3,"n":"الأحد الثالث من أمشير","s":{"2":[[57,3,1,3,13,0]],"4":[[43,20,7,20,16,0]],"0":[[18,89,1,89,1,88],[18,89,5,89,5,88]],"1":[[42,6,27,6,46,0]],"3":[[64,1,14,1,25,0]]}},{"k":"sun","a":9,"b":1,"n":"الأحد الأول من بؤونة","s":{"2":[[44,15,13,15,29,0]],"3":[[61,1,1,1,5,0]],"0":[[18,143,10,143,10,142]],"1":[[41,11,1,11,13,0]],"4":[[43,12,25,13,5,0]]}},{"k":"sun","a":9,"b":2,"n":"الأحد الثاني من بؤونة","s":{"2":[[45,2,1,2,16,0]],"3":[[60,1,9,2,8,0]],"4":[[43,14,18,14,22,0]],"0":[[18,13,6,13,6,12]],"1":[[41,5,17,5,26,0]]}},{"k":"sun","a":9,"b":3,"n":"الأحد الثالث من بؤونة","s":{"2":[[45,4,1,4,16,0]],"3":[[60,1,19,2,18,0]],"4":[[43,13,44,13,49,0]],"0":[[18,61,2,61,2,60],[18,61,6,61,6,60],[18,61,8,61,8,60]],"1":[[39,12,22,12,27,0]]}},{"k":"sun","a":9,"b":4,"n":"الأحد الرابع من بؤونة","s":{"2":[[45,14,18,14,25,0]],"4":[[43,11,2,11,14,0]],"1":[[41,6,27,6,38,0]],"3":[[60,1,1,1,11,0]]}},{"k":"sun","a":10,"b":2,"n":"الأحد الثاني من أبيب","s":{"2":[[47,1,11,1,24,0]],"3":[[58,5,9,5,20,0]],"4":[[43,18,1,18,18,0]],"0":[[18,119,1,119,2,118]],"1":[[39,18,1,18,9,0]]}},{"k":"sun","a":10,"b":3,"n":"الأحد الثالث من أبيب","s":{"2":[[53,6,3,6,21,0]],"3":[[58,3,1,3,12,0]],"4":[[43,18,9,18,21,0]],"0":[[18,145,17,145,18,144]],"1":[[41,9,10,9,17,0]]}},{"k":"sun","a":11,"b":1,"n":"الأحد الأول من مسرى","s":{"2":[[45,9,1,9,14,0]],"3":[[59,3,8,3,15,0]],"4":[[43,19,23,19,31,0]],"0":[[18,80,15,80,15,79]],"1":[[41,20,9,20,19,0]]}},{"k":"sun","a":11,"b":2,"n":"الأحد الثاني من مسرى","s":{"2":[[48,6,1,6,18,0]],"3":[[61,2,7,2,17,0]],"4":[[43,20,1,20,12,0]],"0":[[18,89,6,89,6,88],[18,89,6,89,6,88]],"1":[[41,5,27,5,39,0]]}},{"k":"sun","a":11,"b":4,"n":"الأحد الرابع من مسرى","s":{"2":[[51,2,13,3,4,0]],"3":[[58,4,7,4,17,0]],"4":[[43,19,11,19,13,0]],"0":[[18,89,12,89,13,88]],"1":[[40,13,3,13,37,0]]}}];
var PH=[[-1,0,0,0,0,0]];
function firstSun(y,m){var n0=tout1(y)+m*30;return n0+((7-dowOf(n0))%7)}
function match(n){
var cp=copDate(n),dw=dowOf(n),E=easter(cp.y+284),eo=n-E;
for(var i=0;i<CATH.length;i++){var o=CATH[i],k=o.k;
if(k==="sun"&&cp.m===o.a&&dw===0){var idx=Math.round((n-firstSun(cp.y,o.a))/7)+1;if(idx===o.b)return o}
else if(k==="sun56"&&cp.m<=5&&dw===0){var id2=Math.round((n-firstSun(cp.y,cp.m))/7)+1;if(id2===5)return o}
else if(k==="fix"&&cp.m===o.a&&cp.d===o.b)return o
else if(k==="lent"&&eo===(o.a<0?-49:-49+7*o.a))return o
else if(k==="palm"&&eo===-7)return o
else if(k==="laz"&&eo===-8)return o
else if(k==="asc"&&eo===39)return o
else if(k==="pente"&&eo===49)return o
else if(k==="pent"&&eo===49+7*(o.a-1))return o
else if(k==="sheart"&&eo===61)return o}
return null}
var ORD=["الأول","الثاني","الثالث","الرابع","الخامس"];
var CEND2={"0":"هللويا.","1":"والمجد لله دائماً","2":"نعمة الله الآب تكون مع جميعكم.","3":"لا تحبوا العالم ولا الأشياء التي في العالم.","4":"لم تزل كلمة الرب تنمو وتزداد في كنيسته المقدسة آمين"};
function cendNote(li){var en=CEND2[String(li)];return en?'<p class="cend">'+en+'</p>':""}
function curSun(){var t=TODAY();while(dowOf(t)!==0)t--;return t}
function gdate(n){var g=new Date(n*864e5);return AR(g.getUTCDate())+"/"+AR(g.getUTCMonth()+1)+"/"+AR(g.getUTCFullYear())}
function sunName(n,idx,m){var o=match(n);return o?o.n:("الأحد "+ORD[idx-1]+" من "+CM[m])}
function sunJump(li){var t=document.getElementById("kr"+li+"_0");if(t)t.scrollIntoView({behavior:"smooth",block:"start"})}
window.__sunBack="sunList()";
window.sunRd=function(n){
var o=match(n);
if(!o){readings(n);
var fix=function(){try{var b=document.querySelector("#body .back");
if(b){b.setAttribute("onclick",window.__sunBack);b.textContent="← قراءات الآحاد"}}catch(e){}};
fix();setTimeout(fix,300);setTimeout(fix,1200);return}
var lis=["2","3","4","0","1"];
var h=back("sunList()","قراءات الآحاد")+'<h2>'+o.n+'</h2><div class="note">'+DAYN[dowOf(n)]+' '+copTxt(n)+' — '+gdate(n)+' — قراءات القداس على القطمارس الكاثوليكي</div>';
h+='<div class="nav" style="flex-wrap:wrap">'+lis.filter(function(li){return o.s[li]}).map(function(li){return '<button onclick="sunJump('+li+')">'+KSL[+li]+'</button>'}).join("")+'</div>';
lis.forEach(function(li){var v=o.s[li];if(!v)return;
if(v==="PH"){h+='<div id="kr'+li+'_0"><h2>'+KSL[+li]+': «يراجع»</h2><div class="note">مرجع هذه القراءة فيه خطأ في المصدر الكاثوليكي المنشور، والمرجع الصحيح قيد التحقق. «يراجع»</div></div>';return}
v.forEach(function(x,gi){h+='<div id="kr'+li+'_'+gi+'"><h2>'+KSL[+li]+': '+kRef(x)+'</h2>'+(li==="0"&&x[5]?'<p class="sub">في الترقيم السبعيني: مزمور '+AR(x[5])+'</p>':"")+'<div class="txt">'+kTxt(x)+cendNote(li)+'</div></div>'})});
el(h,"rd");
if(typeof foc!=="undefined")sunJump(1)};
window.sunList=function(cy){
if(!cy)cy=copDate(TODAY()).y;
var cur=curSun();
var h=back('kmGrid()','القطمارس')+'<h2>قراءات الآحاد</h2>'+'<div class="note">آحاد السنة القبطية '+AR(cy)+' — قراءات القداس على القطمارس الكاثوليكي حيثما نشرها المصدر الكاثوليكي، وما لم ينشر فيه فمعروض من الجدول الآخر. أحد هذا الأسبوع موسوم بإطار ذهبي.</div>';
if(KAT[KD(cur)]&&copDate(cur).y===cy){var cm0=copDate(cur).m,cidx=Math.round((cur-firstSun(cy,cm0))/7)+1;
h+='<button class="tile sunt2 suntcur" onclick="window.__sunBack=this.dataset.b;sunRd('+cur+')" data-b="sunList('+cy+')"><b>أحد هذا الأسبوع: '+sunName(cur,cidx,cm0)+'</b><span>'+gdate(cur)+' — اضغط للدخول مباشرة</span></button>'}
for(var m=0;m<13;m++){
var cnt=0;for(var n0=firstSun(cy,m);copDate(n0).m===m;n0+=7){if(KAT[KD(n0)])cnt++}
if(!cnt)continue;
var mk2=(copDate(cur).y===cy&&copDate(cur).m===m)?" suntcur":"";
h+='<button class="tile suntm'+mk2+'" onclick="sunMonth('+cy+','+m+')"><b>'+CM[m]+'</b><span>آحاد الشهر: '+AR(cnt)+'</span></button>'}
var sp=0,E=easter(cy+284);
CATH.forEach(function(o){var off=null;
if(o.k==="lent")off=o.a<0?-49:-49+7*o.a;
else if(o.k==="palm")off=-7;
else if(o.k==="pent")off=49+7*(o.a-1);
else if(o.k==="pente")off=49;
if(off!==null&&KAT[KD(E+off)])sp++});
if(sp)h+='<button class="tile suntm" onclick="sunSpecial('+cy+')"><b>الصوم المقدس والشعانين والخماسين</b><span>قراءات موسمية: '+AR(sp)+'</span></button>';
h+='<div class="nav"><button onclick="sunList('+(cy-1)+')">السنة السابقة</button><button onclick="sunList('+(cy+1)+')">السنة التالية</button></div>';
el(h,"sunl")};
window.sunMonth=function(cy,m){
var cur=curSun();
var h=back('sunList('+cy+')','قراءات الآحاد')+'<h2>آحاد '+CM[m]+'</h2>';
var idx=0;
for(var n=firstSun(cy,m);copDate(n).m===m;n+=7){idx++;
if(!KAT[KD(n)])continue;
var o=match(n);
var mk=o?"كاثوليكي":"غير منشور في المصدر الكاثوليكي — معروض من الجدول الآخر";
var c=(n===cur)?" suntcur":"";
h+='<button class="tile sunt2'+c+'" onclick="window.__sunBack=this.dataset.b;sunRd('+n+')" data-b="sunMonth('+cy+','+m+')"><b>'+sunName(n,idx,m)+'</b><span>'+gdate(n)+' — '+mk+'</span></button>'}
el(h,"sunm");
setTimeout(function(){try{var c=document.querySelector(".suntcur");if(c)c.scrollIntoView({block:"center"})}catch(e){}},50)};
var SIMG={"أحد رفاع الصوم":["rafa","12%"],"الأحد الأول من الصوم":["sun1","10%"],"الأحد الثاني من الصوم":["sun2","18%"],"الأحد الثالث من الصوم":["sun3","15%"],"الأحد الرابع من الصوم":["sun4","22%"],"الأحد الخامس من الصوم":["sun5","22%"]};
try{var st2=document.createElement("style");st2.textContent=".sunt2.imgt{position:relative;overflow:hidden;border-radius:16px;height:190px;padding:0;border:0;background:#1a1a1a;box-shadow:0 3px 10px rgba(0,0,0,.28);display:block;margin:0 0 12px;width:100%;text-align:right}.sunt2.imgt img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.sunt2.imgt .ov{position:absolute;inset:auto 0 0 0;padding:30px 14px 12px;text-align:right;background:linear-gradient(to top,rgba(0,0,0,.88) 0%,rgba(0,0,0,.55) 48%,rgba(0,0,0,0) 100%)}.sunt2.imgt .ov b{display:block;color:#fff;font-size:19.5px;line-height:1.3;text-shadow:0 1px 4px rgba(0,0,0,.7)}.sunt2.imgt .ov i{display:block;color:#f0e6cd;font-size:13.5px;font-style:normal;margin-top:3px;text-shadow:0 1px 4px rgba(0,0,0,.7)}";document.head.appendChild(st2)}catch(e){}
window.sunSpecial=function(cy){
var cur=curSun();
var h=back('sunList('+cy+')','قراءات الآحاد')+'<h2>الصوم المقدس والشعانين والخماسين</h2>';
var E=easter(cy+284);
CATH.forEach(function(o){
var off=null;
if(o.k==="lent")off=o.a<0?-49:-49+7*o.a;
else if(o.k==="palm")off=-7;
else if(o.k==="pent")off=49+7*(o.a-1);
else if(o.k==="pente")off=49;
if(off===null)return;
var n=E+off;if(!KAT[KD(n)])return;
var c=(n===cur)?" suntcur":"";
var im=SIMG[o.n],sub=DAYN[dowOf(n)]+' '+copTxt(n)+' — '+gdate(n)+' — كاثوليكي';
if(im)h+='<button class="tile sunt2 imgt'+c+'" onclick="window.__sunBack=this.dataset.b;sunRd('+n+')" data-b="sunSpecial('+cy+')"><img loading="lazy" src="mimg/sun/'+im[0]+'.jpg" style="object-position:center '+im[1]+'" alt=""><span class="ov"><b>'+o.n+'</b><i>'+sub+'</i></span></button>';
else h+='<button class="tile sunt2'+c+'" onclick="window.__sunBack=this.dataset.b;sunRd('+n+')" data-b="sunSpecial('+cy+')"><b>'+o.n+'</b><span>'+sub+'</span></button>'});
el(h,"suns");
setTimeout(function(){try{var c=document.querySelector(".suntcur");if(c)c.scrollIntoView({block:"center"})}catch(e){}},50)};
try{var st=document.createElement("style");st.textContent=".suntcur{outline:2.5px solid #c9a227;outline-offset:-2px}";document.head.appendChild(st)}catch(e){}
var _kmg=window.kmGrid;
if(typeof _kmg==="function")window.kmGrid=function(){_kmg();
try{var g=document.querySelector("#body .kmg");
if(g&&!g.querySelector(".sunt")){
var d=document.createElement("button");d.className="tile sunt";d.style.gridColumn="1/3";
d.setAttribute("onclick","sunList()");
d.innerHTML="<b>قراءات الآحاد</b><span>قراءات القداس لكل آحاد السنة القبطية</span>";
g.insertBefore(d,g.firstChild)}}catch(e){}};

})();
