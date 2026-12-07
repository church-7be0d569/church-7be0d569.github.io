/* hymn77: تراتيل وألحان — تسجيلات صوتية للتسابيح مع نصوصها، وتراتيل التقليد، ومداخل ألحان الكنيسة. */
(function(){
if(window.__hymn77)return;window.__hymn77=1;
function A(n){return String(n).replace(/\d/g,function(c){return"٠١٢٣٤٥٦٧٨٩"[c]})}
function E(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}
/* [الاسم، الملف الصوتي أو "", السفر، الإصحاح، من، إلى، الوصف] */
var REC=[];
var PRAY=[
["تحت حمايتك","تحت ظل حمايتك نلتجأ يا والدة الله القديسة، فلا تغفلي عن طلباتنا عند احتياجاتنا إليك، لكن نجنا من جميع المخاطر أيتها العذراء المجيدة المباركة. تضرعي لأجلنا يا والدة الله القديسة لكي نستحق مواعيد المسيح.","المصدر: الليتورجيا المارونية — ترنيمة «تحت ظل حمايتك» (ترانيم عربية)"]
];
function hub(){
var h=back("home()","الرئيسية")+'<h2>تَرَاتِيلُ وَأَلْحَان</h2>';
h+='<div class="note">تراتيل من تقليد الكنيسة، ومداخل إلى ألحان كيهك والبصخة والخولاجي داخل التطبيق. تسجيلات المزامير والتسابيح موجودة في مكانها داخل التطبيق، فلم نكرّرها هنا.</div>';
if(REC.length){h+='<h3>تسجيلات للتسابيح</h3><ul class="list">';
h+=REC.map(function(r,i){return '<li class="lk" onclick="hymnOne('+i+')"><span class="n">'+(r[1]?"♪":"")+'</span><div><strong>'+r[0]+'</strong><small>'+r[6]+'</small></div></li>'}).join("");
h+='</ul>';}
h+='<h3>تراتيل التقليد</h3>';
h+=(window.cathCards?cathCards.__v('hymn',PRAY.map(function(p,i){return {n:A(i+1),t:p[0],s:p[1].slice(0,38)+'…',on:'hymnPray('+i+')'}})):'<ul class="list">'+PRAY.map(function(p,i){return '<li class="lk" onclick="hymnPray('+i+')"><div><strong>'+p[0]+'</strong><small>'+p[1].slice(0,50)+'…</small></div></li>'}).join("")+'</ul>');
h+='<h3>ألحان الكنيسة</h3>';
var EN=[{t:'تسبحة كيهك',s:'كل أيام كيهك وألحانها',on:"go(\'kiahk\')"},{t:'البصخة المقدسة',s:'ألحان أسبوع الآلام',on:"location.href=\'bascha.html\'"},{t:'الخولاجي',s:'صلوات الكنيسة وألحانها',on:"location.href=\'kholagy.html\'"}];
h+=(window.cathCards?cathCards.__v('hymn',EN):EN.map(function(x){return '<button data-katc="1" class="tile" onclick="'+x.on+'"><b>'+x.t+'</b><span>'+x.s+'</span></button>'}).join(""));
h+='<div class="note">كلمات الترانيم الحديثة محفوظة الحقوق، فلا نضعها هنا إلا بإذن. الموجود هنا نصوص كتابية وتسجيلات وتراتيل تقليدية.</div>';
el(h,"hymn")}
function one(i){
var r=REC[i],v='';
try{v='<div class="txt">'+vs(r[2],r[3],r[4],r[5])+'</div><p class="sub">'+refTxt(r[2],r[3],r[4],r[5])+'</p>'}catch(e){}
var h=back("hymnHub()","تراتيل وألحان")+'<h2>'+r[0]+'</h2><p class="sub">'+r[6]+'</p>';
if(r[1])h+='<div class="tile"><b>السماع</b><audio controls preload="none" style="width:100%;margin-top:6px" src="'+r[1]+'"></audio></div>';
h+=v;
el(h,"hymn")}
function pray(i){
var p=PRAY[i];
var h=back("hymnHub()","تراتيل وألحان")+'<h2>'+p[0]+'</h2><div class="tile"><b>'+p[0]+'</b><span>'+E(p[1])+'</span></div>'+(p[2]?'<p class="sub" style="font-size:12.5px;margin-top:8px">'+E(p[2])+'</p>':"");
el(h,"hymn")}
window.hymnHub=hub;window.hymnOne=one;window.hymnPray=pray;
})();
