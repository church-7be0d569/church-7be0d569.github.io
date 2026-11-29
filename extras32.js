(function(){
var TT="مواعيد قداسات الأحد والاجتماعات";
function real(){try{return !!(PJ&&Array.isArray(PJ.sched)&&PJ.sched.length)}catch(e){return false}}
var GV={"قداس الصباح":["٧:٣٠ صباحًا",7,30],"قداس المساء":["٥:٣٠ مساءً",17,30]};
var GD={"الأحد|قداس الصباح":"٧:٣٠ صباحًا","الأحد|قداس المساء":"٥:٣٠ مساءً","الاثنين|اجتماع ثانوي":"الساعة ٥","الثلاثاء|اجتماع السيدات":"الساعة ٨:٣٠","الثلاثاء|اجتماع الخدام (كل ١٥ يومًا)":"كل ١٥ يومًا، الساعة ٥","الأربعاء|اجتماع إعدادي":"الساعة ٥","الخميس|اجتماع الشباب":"الساعة ٥","الجمعة|قداس الصباح":"٨:٣٠ صباحًا","الجمعة|مدارس الأحد":"الساعة ٣"};
function gt(c,x){return GD[c.t+"|"+x[0]]}
window.schedCards=function(){return ""};
window.times30=function(){var r=real(),h=back("home()","الرئيسية")+"<h2>"+TT+"</h2><div class=\"note\">المواعيد كما أفاد بها القائم على التطبيق، وتراجع مع كاهن الرعية.</div>",M=[],G=[];
try{SCHED.forEach(function(c){if(!c.rows||c.t==="ملاحظة")return;c.rows.forEach(function(x){var t=r?x[1]:(gt(c,x)||"بانتظار الكاهن"),it={d:c.t,n:x[0],t:t};(/قداس/.test(x[0])?M:G).push(it)})})}catch(e){}
function row(it,mass){return "<div style=\"display:flex;align-items:center;justify-content:space-between;gap:10px;padding:13px 4px;border-bottom:1px solid #eadfc8\"><div style=\"flex:1\"><div style=\"font-weight:700;font-size:18px\">"+it.n.replace(/\s*\([^)]*\)/,"")+"</div><div style=\"font-size:14px;color:#7a5a2a\">يوم "+it.d+"</div></div><div style=\"background:"+(mass?"#6b1f2a":"#f6e7c4")+";color:"+(mass?"#fff":"#4a1620")+";border-radius:999px;padding:8px 14px;font-weight:700;font-size:16px;white-space:nowrap\">"+it.t+"</div></div>"}
function box(ic,t,L,mass){return "<div class=\"tile\" style=\"padding:6px 14px\"><h3 style=\"margin:12px 0 4px;color:#6b1f2a\">"+ic+" "+t+"</h3>"+L.map(function(i){return row(i,mass)}).join("")+"</div>"}
h+=box("✝","القداسات",M,true)+box("✦","الاجتماعات والخدمات",G,false)+"<div class=\"note\">يراجع مع كاهن الرعية.</div>";el(h,"church")};
window.church=function(){times30()};
var h0=home;home=function(){h0.apply(this,arguments);try{var b=document.getElementById("body");if(!b||b.querySelector(".t32"))return;var t=document.createElement("button");t.className="tile t32";t.setAttribute("onclick","times30()");t.innerHTML="<b>"+TT+"</b><span>"+(real()?"المواعيد المعتمدة":"الأحد ٧:٣٠ صباحًا و٥:٣٠ مساءً، واجتماعات الأسبوع")+"</span><span class=\"tag\">يراجع مع كاهن الرعية</span>";var nt=[].slice.call(b.querySelectorAll(".note")).filter(function(x){return x.innerText.indexOf("غدًا")>=0})[0];var f=nt?nt.nextSibling:b.querySelector("button.tile");if(f&&f.parentNode)f.parentNode.insertBefore(t,f)}catch(e){}};
window.massTimes=function(){try{if(real()){var o=[];SCHED.forEach(function(c){if(!(c.t in DAYI)||!c.rows)return;c.rows.forEach(function(r){if(!/قداس/.test(r[0]))return;var m=String(r[1]).replace(/[٠-٩]/g,function(d){return AD[d]}).match(/(\d+):(\d+)\s*(\S+)?/);if(!m)return;var h=+m[1];if(/مساء/.test(m[3]||"")&&h<12)h+=12;o.push({dow:DAYI[c.t],h:h,mi:+m[2],n:r[0]})})});return o}return Object.keys(GV).map(function(k){return {dow:DAYI["الأحد"],h:GV[k][1],mi:GV[k][2],n:k}}).concat([{dow:DAYI["الجمعة"],h:8,mi:30,n:"قداس الصباح"}])}catch(e){return[]}};
})();
