/* sv78: سير القديسين — هوية بنفسجية/ذهبية (باند + ميدالية لكل قديس + شبكة كروت) */
(function(){
if(window.__sv78)return;window.__sv78=1;
var CSSR=["#svband78{background:linear-gradient(135deg,#3a2350,#5b3a7a);color:#fff;border-radius:18px;padding:16px 16px 14px;margin:2px 0 14px}", "#svband78 .sbt{font-size:22px;font-weight:800}", "#svband78 .sbs{font-size:13px;color:#d9c9ea;margin-top:6px}", "#body .svwide{display:flex!important;gap:12px!important;align-items:center!important;background:#fff!important;border:1px solid #e6dcf0!important;border-radius:18px!important;padding:12px 14px!important;margin:0 0 16px!important;box-shadow:0 4px 14px rgba(58,35,80,.09)!important;cursor:pointer}", "#body .svwide .svm{flex:0 0 64px!important;width:64px!important;height:64px!important;border-radius:50%!important;overflow:hidden!important;display:block!important}", "#body .svwide .svm img{width:64px!important;height:64px!important;display:block!important;object-fit:cover!important;border-radius:50%!important}", "#body .svwide .svt{flex:1!important;min-width:0!important}", "#body .svwide .svn{font-size:19px!important;font-weight:800!important;color:#3a2350!important;line-height:1.35!important}", "#body .svwide .svd{font-size:13px!important;color:#8b7a9c!important;margin-top:3px!important}", "#body .svwide .svc2{font-size:17px!important;color:#3b2a26!important;line-height:1.6!important;margin-top:6px!important}", "#body .svg78{display:grid!important;grid-template-columns:1fr 1fr!important;gap:12px!important;margin:0 0 10px!important}", "#body .svcard{background:#fff!important;border:1px solid #e6dcf0!important;border-radius:18px!important;padding:10px 10px 12px!important;text-align:center!important;cursor:pointer!important;box-shadow:0 3px 12px rgba(58,35,80,.07)!important;display:block!important}", "#body .svcard .svpic{width:100%!important;aspect-ratio:1/1!important;border-radius:14px!important;overflow:hidden!important;background:linear-gradient(135deg,#efe6f7,#e3d5f0)!important;display:flex!important;align-items:center!important;justify-content:center!important}", "#body .svcard .svpic img{width:74%!important;height:74%!important;object-fit:contain!important;display:block!important}", "#body .svcard .svnm{font-size:17px!important;font-weight:800!important;color:#3a2350!important;margin:8px 0 2px!important;line-height:1.35!important}", "#body .svcard .svdt{font-size:13px!important;color:#8b7a9c!important}", "#body .svcard .svcp{font-size:17px!important;color:#3b2a26!important;line-height:1.5!important;margin-top:6px!important;display:-webkit-box!important;-webkit-line-clamp:2!important;-webkit-box-orient:vertical!important;overflow:hidden!important}", "#body h3.svh{font-size:17px!important;color:#3a2350!important;margin:16px 0 10px!important;font-weight:800!important}", "#body .svnote78{font-size:13px!important;color:#8b7a9c!important;line-height:1.7!important;margin:0 0 12px!important}", "html[data-th=dark] #body .svcard,html[data-th=dark] #body .svwide{background:#1b1622!important;border-color:#332a3f!important}", "html[data-th=dark] #body .svcard .svnm,html[data-th=dark] #body .svwide .svn,html[data-th=dark] #body h3.svh{color:#d9c9ea!important}", "html[data-th=dark] #body .svcard .svcp,html[data-th=dark] #body .svwide .svc2{color:#e6dfe9!important}"];
try{if(!document.getElementById("sv78css")){var st=document.createElement("style");st.id="sv78css";st.textContent=CSSR.join("");document.head.appendChild(st)}}catch(e){}
function spic(s){for(var i=s.length-1;i>=0;i--){var v=s[i];if(typeof v==="string"&&/\.(jpg|jpeg|png|webp)$/i.test(v))return v}return ""}
function icon(){
 var svg='<svg xmlns="http://www.w3.org/2000/svg" width="140" height="140" viewBox="0 0 140 140">'
  +'<defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a2d63"/><stop offset="1" stop-color="#2c1a3d"/></linearGradient>'
  +'<linearGradient id="sgold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2dfb2"/><stop offset="1" stop-color="#c9a765"/></linearGradient></defs>'
  +'<circle cx="70" cy="70" r="66" fill="url(#sg)"/>'
  +'<circle cx="70" cy="70" r="58" fill="none" stroke="#e3cf9a" stroke-width="2.5"/>'
  +'<circle cx="70" cy="70" r="51" fill="none" stroke="#e3cf9a" stroke-width="1" opacity="0.55"/>'
  +'<circle cx="70" cy="50" r="21" fill="none" stroke="url(#sgold)" stroke-width="3" opacity="0.9"/>'
  +'<circle cx="70" cy="50" r="13.5" fill="url(#sgold)"/>'
  +'<path d="M70 67c-16.5 0-27.5 11.5-30.5 27.5a63 63 0 0 0 61 0C97.5 78.5 86.5 67 70 67z" fill="url(#sgold)"/>'
  +'</svg>';
 return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg);
}
function pic(s){var p=spic(s);return p?p:icon()}
window.saint=function(){
 var gf=(typeof greatFeastToday==="function")?greatFeastToday():"";
 var b=saintFor(),t=TODAY(),s=b.s,ti=SAINTS.indexOf(s);
 var ord=SAINTS.map(function(x,k){return k}).sort(function(i,j){return (SAINTS[i][0]*100+SAINTS[i][1])-(SAINTS[j][0]*100+SAINTS[j][1])});
 var list=ord.filter(function(k){return k!==ti});
 var h='<div id="svband78"><div class="sbt">سير القديسين</div><div class="sbs">سير مكتوبة لهذا التطبيق من مصادر موثقة · التواريخ ميلادية ومعها القبطي حيث يلزم</div></div>';
 if(gf){
  h+='<div class="svwide" style="cursor:default"><div class="svt"><div class="svn">'+gf+'</div><div class="svd">عيد · اليوم</div><div class="svc2">اليوم عيد أكبر من تذكار القديس.</div></div></div>';
 }else{
  if(b.n!==t)h+='<p class="svnote78">لا يوجد في قائمتنا بعد قديس مسجّل لهذا اليوم، وهذا أقرب تذكار قادم:</p>';
  h+='<h3 class="svh">قديس اليوم</h3>'
   +'<div class="svwide" onclick="saintOne('+ti+')"><div class="svm"><img src="'+pic(s)+'" alt=""></div><div class="svt">'
   +'<div class="svn">'+s[2]+'</div><div class="svd">'+sDate(s)+(b.n===t?' · اليوم':'')+'</div>'
   +(s[3]?'<div class="svc2">'+s[3]+'</div>':'')+'</div></div>';
 }
 h+='<h3 class="svh">كل القديسين في القائمة</h3><div class="svg78">'
  +list.map(function(k){var x=SAINTS[k];
    return '<div class="svcard" onclick="saintOne('+k+')"><div class="svpic"><img src="'+pic(x)+'" alt=""></div>'
     +'<div class="svnm">'+x[2]+'</div><div class="svdt">'+sDate(x)+(k===ti?' · اليوم':'')+'</div>'
     +(x[3]?'<div class="svcp">'+x[3]+'</div>':'')+'</div>'}).join("")
  +'</div>'
  +'<p class="svnote78">الصور من ويكيميديا كومنز: أغلبها ملكية عامة، وقليل منها برخص حرة مع ذكر المصوّر في صفحة القديس.</p>';
 el(h,"saint");
};
})();
