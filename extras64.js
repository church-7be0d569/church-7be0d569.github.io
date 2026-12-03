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
