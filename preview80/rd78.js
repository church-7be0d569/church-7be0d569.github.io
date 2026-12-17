/* rd78: قراءات اليوم — هوية خضراء/تركوازية خاصة بالقسم (باند + كروت القراءات بأيقونات ونص ١٧) */
(function(){
if(window.__rd78)return;window.__rd78=1;
var CSSR=["#rdband78{background:linear-gradient(135deg,#1f4b46,#2f6b63);color:#fff;border-radius:18px;padding:16px 16px 14px;margin:2px 0 14px}", "#rdband78 .rbt{font-size:22px;font-weight:800}", "#rdband78 .rbs{font-size:13px;color:#cfe3df;margin-top:6px}", "#rdband78 .rbsaint{margin-top:10px;background:rgba(255,255,255,.12);border-radius:12px;padding:8px 10px;font-size:14px;color:#eaf4f2}", "#body .rdc78{background:#fff!important;border:1px solid #dbe9e6!important;border-right:5px solid #2f6b63!important;border-radius:16px!important;padding:12px 14px!important;margin:10px 0!important;position:relative!important;box-shadow:0 3px 12px rgba(31,75,70,.07)!important;display:block!important}", "#body .rdc78 .rci{position:absolute!important;left:12px!important;top:12px!important;width:38px!important;height:38px!important;border-radius:12px!important;background:#e6f2ef!important;display:flex!important;align-items:center!important;justify-content:center!important;padding:0!important;margin:0!important}", "#body .rdc78 .rci svg{width:20px!important;height:20px!important;stroke:#2f6b63!important;fill:none!important;stroke-width:1.7!important}", "#body .rdc78 h3{margin:0 0 2px!important;font-size:17px!important;color:#1f4b46!important;padding:0!important}", "#body .rdc78 .rcref{display:block!important;font-size:13px!important;color:#7b8f8b!important;margin:0 0 8px!important;padding:0!important}", "#body .rdc78 p{margin:0!important;font-size:17px!important;line-height:1.95!important;color:#22302e!important}", "#body .rdnote78{font-size:12px!important;color:#7b8f8b!important;line-height:1.7!important;margin-top:14px!important}", "html[data-th=dark] #body .rdc78{background:#141a19!important;border-color:#243330!important;border-right-color:#4d9c92!important}", "html[data-th=dark] #body .rdc78 h3{color:#8fd0c6!important}", "html[data-th=dark] #body .rdc78 p{color:#e6eeec!important}", "html[data-th=dark] #body .rdc78 .rci{background:#1d2a28!important}", "html[data-th=dark] #body .rdc78 .rci svg{stroke:#8fd0c6!important}"];
var CSS=CSSR.join("");
var ICO={
 book:'<svg viewBox="0 0 24 24"><path d="M4 5.5h7v14H4zM13 5.5h7v14h-7z"/><path d="M11 5.5v14"/></svg>',
 mail:'<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="2.5"/><path d="M3.8 7.4 12 13l8.2-5.6"/></svg>',
 scroll:'<svg viewBox="0 0 24 24"><path d="M6 3.5h9l4 4v13H6z"/><path d="M9 12h6M9 16h6"/></svg>',
 star:'<svg viewBox="0 0 24 24"><path d="M12 3.5l2.6 5.6 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.9l6-.8z"/></svg>',
 cross:'<svg viewBox="0 0 24 24"><path d="M12 3.5v17M7 8h10"/></svg>'};
try{if(!document.getElementById("rd78css")){var st=document.createElement("style");st.id="rd78css";st.textContent=CSS;document.head.appendChild(st)}}catch(e){}
function card(t,ref,body,ic){
 return '<section class="rdc78"><div class="rci">'+(ICO[ic]||"")+'</div><h3>'+t+'</h3><span class="rcref">'+(ref||"")+'</span><p>'+body+'</p></section>';
}
window.rdt=function(){
 var dt=new Date();
 var cop=(window.rdCoptic?window.rdCoptic(dt):null);
 var ym=cop?cop[0]:0, mo=cop?cop[1]:0, dd=cop?cop[2]:0;
 var dateLine=(typeof RD_DY!=="undefined"?RD_DY[dt.getDay()]:"")+' '+rdAr(dt.getDate())+' '+RD_GN[dt.getMonth()]+' '+rdAr(dt.getFullYear())+(cop?' · '+rdAr(dd)+' '+(RD_MN[mo-1]||"")+' '+rdAr(ym):'');
 var saint="";try{saint=rdSaint(dt)}catch(e){}
 var rec=null;try{rec=(window.RD&&window.RD[String(mo)])?window.RD[String(mo)][String(dd)]:null}catch(e){rec=null}
 var h='<div id="rdband78"><div class="rbt">قراءات اليوم</div><div class="rbs">'+dateLine+'</div>'+(saint?'<div class="rbsaint">قديس اليوم: '+saint+'</div>':'')+'</div>';
 if(rec){
  if(rec.b)h+=card("البولس",rec.b[0],rec.b[1],"book");
  if(rec.k)h+=card("الكاثوليكون",rec.k[0],rec.k[1],"mail");
  if(rec.a)h+=card("الإبركسيس",rec.a[0],rec.a[1],"scroll");
  if(rec.z){var m=rec.z.match(/^مزمور\s*([^"]*)"(.*)"\s*$/);h+=card("المزمور",m?m[1].trim():"",m?m[2].trim():rec.z,"star")}
  if(rec.g)h+=card("الإنجيل",rec.g[0],rec.g[1],"cross");
 }else{
  h+='<div class="note">القراءات غير متاحة بعد</div><p class="sub">هذا اليوم من الأيام التي لم تصل قراءاتها بعد. لن تُملأ من مصدر آخر.</p>';
 }
 h+='<p class="rdnote78">النصوص من قطمارس الرعية. الأيام التي لا قراءات لها تظهر برسالة صريحة، ولا تُملأ من مصدر آخر.</p>';
 el(h,"rd");
};
})();
