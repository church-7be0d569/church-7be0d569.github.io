/* extras66: قطمارس الرسائل وقطمارس الإنجيل من جداول قطمارس الرعية (window.RD). الأشهر والأيام غير الموجودة تقول "غير متاح بعد" ولا تُملأ من مصدر آخر. */
(function(){
if(window.__k66)return;window.__k66=1;
var MN=["توت","بابه","هاتور","كيهك","طوبه","أمشير","برمهات","برموده","بشنس","بؤونه","أبيب","مسرى","نسيء"];
function A(n){return String(n).replace(/\d/g,function(c){return"٠١٢٣٤٥٦٧٨٩"[c]})}
function R(mo,d){try{return window.RD&&window.RD[String(mo)]?window.RD[String(mo)][String(d)]||null:null}catch(e){return null}}
function RF(x){var t=x&&x[0]?String(x[0]).trim():"";return(t==="البولس"||t==="الكاثوليكون"||t==="الإبركسيس"||t==="الابركسيس")?"":t}
function nDays(mo){return mo===13?6:30}
function has(kind,rec){if(!rec)return false;if(kind==="r")return !!(rec.b||rec.k||rec.a);return !!(rec.z||rec.g)}
function cnt(kind,mo){var c=0;for(var d=1;d<=nDays(mo);d++)if(has(kind,R(mo,d)))c++;return c}
var T={r:"قطمارس الرسائل",g:"قطمارس الإنجيل"};
var S={r:"البولس والكاثوليكون والإبركسيس لكل يوم",g:"المزمور والإنجيل لكل يوم"};
function style(){if(document.getElementById("k66css"))return;var s=document.createElement("style");s.id="k66css";s.textContent=".k66m{display:grid;grid-template-columns:1fr 1fr;gap:10px}.k66m button,.k66d button{font:inherit;text-align:right;background:#fff;border:1px solid #e8dfd6;border-radius:14px;padding:12px;color:#2f2a28}.k66m b{display:block;color:#6b1f2a;font-size:17px}.k66m span{display:block;font-size:12.5px;color:#8a7a72;margin-top:3px}.k66na{opacity:.55}.k66d button{display:block;width:100%;margin:8px 0}.k66d b{color:#6b1f2a}.k66d span{display:block;font-size:12.5px;color:#8a7a72;margin-top:3px}";document.head.appendChild(s)}
function list(kind){style();
var h=back("kmGrid()","القطمارس")+"<h2>"+T[kind]+"</h2><div class=\"note\">"+S[kind]+". الشهر أو اليوم الذي لم يصل بعد يظهر بعبارة غير متاح بعد.</div><div class=\"k66m\">";
for(var mo=1;mo<=13;mo++){var c=cnt(kind,mo),n=nDays(mo);
h+="<button"+(c?"":" class=\"k66na\"")+" onclick=\"k66m('"+kind+"',"+mo+")\"><b>"+MN[mo-1]+"</b><span>"+(c?(c===n?"كل الأيام":A(c)+" من "+A(n)+" يومًا"):"غير متاح بعد")+"</span></button>"}
h+="</div>";el(h,"k66")}
function month(kind,mo){style();
var h=back("k66l('"+kind+"')",T[kind])+"<h2>"+MN[mo-1]+"</h2>";
if(!cnt(kind,mo)){h+="<div class=\"note\">قراءات هذا الشهر غير متاحة بعد.</div>";el(h,"k66");return}
h+="<div class=\"k66d\">";
for(var d=1;d<=nDays(mo);d++){var r=R(mo,d),ok=has(kind,r);
var ref="";if(ok){var f=kind==="r"?(r.b||r.k||r.a):(r.g||r.z);ref=RF(f)}
h+="<button"+(ok?"":" class=\"k66na\"")+" onclick=\"k66y('"+kind+"',"+mo+","+d+")\"><b>"+A(d)+" "+MN[mo-1]+"</b><span>"+(ok?ref:"غير متاح بعد")+"</span></button>"}
h+="</div>";el(h,"k66")}
function day(kind,mo,d){
var r=R(mo,d),h=back("k66m('"+kind+"',"+mo+")",MN[mo-1])+"<h2>"+A(d)+" "+MN[mo-1]+"</h2><div style=\"font-size:13px;color:#7a6a64;margin-bottom:6px\">"+T[kind]+"</div>";
if(!has(kind,r)){h+="<div class=\"note\">قراءة هذا اليوم غير متاحة بعد.</div>";el(h,"k66");return}
if(kind==="r"){
 if(r.b)h+=rdCard("البولس",RF(r.b),r.b[1]);
 if(r.k)h+=rdCard("الكاثوليكون",RF(r.k),r.k[1]);
 if(r.a)h+=rdCard("الإبركسيس",RF(r.a),r.a[1]);
}else{
 if(r.z){var m=String(r.z).match(/^مزمور\s*([^"]*)"(.*)"[.\s]*$/);h+=rdCard("المزمور",m?m[1].trim():"",m?m[2].trim():r.z)}
 if(r.g)h+=rdCard("الإنجيل",r.g[0],r.g[1]);
}
el(h,"k66")}
window.k66l=list;window.k66m=month;window.k66y=day;
function addTiles(g){
if(g.querySelector(".k66t"))return;
var ref=g.querySelector(".sunt"),prev=ref;
["r","g"].forEach(function(k){var b=document.createElement("button");b.className="tile k66t";b.style.gridColumn="1/3";b.setAttribute("onclick","k66l('"+k+"')");b.innerHTML="<b>"+T[k]+"</b><span>"+S[k]+"</span>";
if(prev&&prev.parentNode===g)g.insertBefore(b,prev.nextSibling);else g.insertBefore(b,g.firstChild);prev=b})}
var _g=window.kmGrid;
if(typeof _g==="function")window.kmGrid=function(){_g();try{var g=document.querySelector("#body .kmg");if(g)addTiles(g)}catch(e){}};
})();
