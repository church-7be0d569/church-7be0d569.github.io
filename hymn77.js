/* hymn77: تراتيل وألحان — تسجيلات صوتية للتسابيح مع نصوصها، وتراتيل التقليد، ومداخل ألحان الكنيسة. */
(function(){
if(window.__hymn77)return;window.__hymn77=1;
function A(n){return String(n).replace(/\d/g,function(c){return"٠١٢٣٤٥٦٧٨٩"[c]})}
function E(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}
/* [الاسم، الملف الصوتي أو "", السفر، الإصحاح، من، إلى، الوصف] */
var REC=[
["تسبحة العذراء (ماجنيفيكات)","audio/mag.mp3",41,1,46,55,"تسبحة مريم حين زارت إليصابات"],
["الصلاة الربية","audio/our.mp3",39,6,9,13,"الصلاة التي علّمها يسوع"],
["تسبحة سمعان الشيخ","audio/sim.mp3",41,2,29,32,"«الآن تطلق عبدك يا سيد»"],
["مزمور ٢٣","audio/ps23.mp3",18,23,1,6,"الرب راعيَّ فلا يعوزني شيء"],
["مزمور ٥١","audio/ps51.mp3",18,51,1,19,"ارحمني يا الله حسب رحمتك"],
["مزمور ٩١","audio/ps91.mp3",18,91,1,16,"الساكن في ستر العلي"],
["مزمور ١٢١","audio/ps121.mp3",18,121,1,8,"أرفع عينيَّ إلى الجبال"],
["مزمور ١٣٠","audio/ps130.mp3",18,130,1,8,"من الأعماق صرخت إليك يا رب"]
];
var PRAY=[
["السلام أيتها الملكة","السلام عليك أيتها الملكة، يا أم الرحمة، يا حياتنا وعذوبتنا ورجاؤنا، السلام عليك. إليك نصرخ نحن المنفيين أبناء حواء، وإليك نتنهد نائحين وباكين في وادي الدموع هذا. فحولي إلينا، يا شفيعتنا، عينيك الرحيمتين، وأرنا بعد المنفى يسوع، ثمرة بطنك المباركة. يا رؤوفة، يا شفيعة، يا حلوة، يا عذراء مريم."],
["تحت حمايتك","تحت حمايتك نلتجئ يا والدة الله، لا ترفضي طلباتنا في شدائدنا، بل نجّينا من كل الأخطار، يا عذراء المجيدة والباركة."],
["تذكار الرحمة","اذكر يا رب أنك أنت الرحوم والرؤوف، وأنك أنت الحنان والوفاء. اذكر مراحمك التي هي منذ الأزل، ولا تنسَ عهدك معنا."]
];
function hub(){
var h=back("home()","الرئيسية")+'<h2>تراتيل وألحان</h2>';
h+='<div class="note">تسجيلات صوتية للتسابيح مع نصّها من الكتاب المقدس، وتراتيل من تقليد الكنيسة، ومداخل إلى ألحان كيهك والبصخة والخولاجي داخل التطبيق.</div>';
h+='<h3>تسجيلات للتسابيح</h3><ul class="list">';
h+=REC.map(function(r,i){return '<li class="lk" onclick="hymnOne('+i+')"><span class="n">'+(r[1]?"♪":"")+'</span><div><strong>'+r[0]+'</strong><small>'+r[6]+'</small></div></li>'}).join("");
h+='</ul>';
h+='<h3>تراتيل التقليد</h3><ul class="list">';
h+=PRAY.map(function(p,i){return '<li class="lk" onclick="hymnPray('+i+')"><div><strong>'+p[0]+'</strong><small>'+p[1].slice(0,50)+'…</small></div></li>'}).join("");
h+='</ul>';
h+='<h3>ألحان الكنيسة</h3>';
h+='<button data-katc="1" class="tile" onclick="go(\'kiahk\')"><b>تسبحة كيهك</b><span>كل أيام كيهك وألحانها</span></button>';
h+='<button data-katc="1" class="tile" onclick="location.href=\'bascha.html\'"><b>البصخة المقدسة</b><span>ألحان أسبوع الآلام</span></button>';
h+='<button data-katc="1" class="tile" onclick="location.href=\'kholagy.html\'"><b>الخولاجي</b><span>صلوات الكنيسة وألحانها</span></button>';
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
var h=back("hymnHub()","تراتيل وألحان")+'<h2>'+p[0]+'</h2><div class="tile"><b>'+p[0]+'</b><span>'+E(p[1])+'</span></div>';
el(h,"hymn")}
window.hymnHub=hub;window.hymnOne=one;window.hymnPray=pray;
})();
