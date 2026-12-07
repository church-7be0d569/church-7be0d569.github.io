/* cath77: مدخل «الإيمان الكاثوليكي» — يجمع الوردية ودرب الصليب والأسرار السبعة وقول القديس وتعليم الكنيسة والتراتيل، ويضيف مربّعًا في الرئيسية وقسمًا في القائمة. */
(function(){
if(window.__cath77)return;window.__cath77=1;
var SECS=[
["الوردية","المسبحة كاملة: الصلوات والأسرار العشرين مع التأمل","ros()","star"],
["درب الصليب","أربع عشرة محطة مع آية وتأمل وصلاة","way()","cross"],
["الأسرار السبعة","المعمودية والميرون والإفخارستيا والتوبة والمسحة والكهنوت والزواج","sacrList()","book"],
["قول قديس كل يوم","قول منسوب لصاحبه يتغير كل يوم","sqToday()","star"],
["تعليم الكنيسة","أسئلة وأجوبة من التعليم المسيحي بمراجع الفقرات","tchTopics()","compass"],
["تراتيل وألحان","تسجيلات للتسابيح وتراتيل التقليد وألحان الكنيسة","hymnHub()","hy"]
];
var IC={
star:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L3.3 9.3l6.1-.7z"/></svg>',
cross:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3v18M6 8h12"/></svg>',
book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 5h7v15H4zM13 5h7v15h-7z"/></svg>',
compass:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg>',
hy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/></svg>'
};
function hub(){
var h=back("home()","الرئيسية")+'<h2>الإيمان الكاثوليكي</h2>';
h+='<div class="note">ستة أقسام جديدة: الصلوات الكاثوليكية والتعليم وأقوال القديسين والتراتيل. كلها تعمل بدون إنترنت.</div>';
h+=SECS.map(function(s){return '<button data-katc="1" class="tile" onclick="'+s[2]+'"><b>'+s[0]+'</b><span>'+s[1]+'</span></button>'}).join("");
el(h,"cath")}
window.cathHub=hub;
function addTile(){
var g=document.querySelector("#h61 .grid");
if(!g||g.querySelector(".cath77t"))return;
var b=document.createElement("button");b.className="gt cath77t";
b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3v18M6.5 8.5h11"/><circle cx="12" cy="12" r="9.2"/></svg><span>الإيمان الكاثوليكي</span>';
b.onclick=function(){hub()};
g.appendChild(b)}
function addDrawer(){
var d=document.getElementById("dr61");if(!d||d.querySelector(".cath77g"))return;
var pn=d.querySelector(".pn");if(!pn)return;
var anchor=null;
[].forEach.call(pn.querySelectorAll(".gp"),function(x){if(x.textContent.trim()==="الحساب")anchor=x});
var gp=document.createElement("div");gp.className="gp cath77g";gp.textContent="المحتوى الكاثوليكي";
var frag=document.createDocumentFragment();frag.appendChild(gp);
SECS.forEach(function(s){
 var b=document.createElement("button");b.className="it cath77g";b.innerHTML=(IC[s[3]]||"")+"<span>"+s[0]+"</span>";
 b.onclick=function(){try{var dd=document.getElementById("dr61");if(dd)dd.classList.remove("open")}catch(e){};try{eval(s[2])}catch(e){}};
 frag.appendChild(b)});
if(anchor&&anchor.parentNode===pn)pn.insertBefore(frag,anchor);else pn.appendChild(frag)}
function ensure(){try{addTile();addDrawer()}catch(e){}}
setInterval(ensure,1200);
if(document.readyState!=="loading")setTimeout(ensure,600);else document.addEventListener("DOMContentLoaded",function(){setTimeout(ensure,600)});
})();
