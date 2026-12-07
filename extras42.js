/* v73: الصلوات hub + نصوص الطقوس. Groups existing prayer pages under one tile. No new text. */
(function(){
var CATS=[
["نصوص الطقوس","كتاب الجنازير، سر الزواج، المعمودية والميرون",["كتاب الجنازير — جناز الرجل الكبير","libOpen(6,'pray')","نصوص الجناز"],["النصوص المنقّحة لرتبة سر الزواج","libOpen(7,'pray')","رسالة البطريركية — فبراير ١٩٩٤"],["كتاب طقوس سرّي المعمودية والميرون","libOpen(8,'pray')","النصوص المنقّحة"]],
["القداس والخولاجي","مراحل القداس وأقسام الخولاجي",["القداس","lst('lit')","مراحل القداس"],["الخولاجي","lst('khu')","أقسام الكتاب الطقسي"]],
["الأجبية","مزامير وإنجيل كل ساعة","agl()"],
["تسبحة كيهك","أجزاء التسبحة لكل يوم من أيام الأسبوع","lst('kiahk')"],
["البصخة المقدسة","أسبوع الآلام: ليلة ويوم لكل يوم","location.assign('bascha.html')"],
["الأسرار والطقوس","المعمودية والإكليل والجنازات وغيرها","lst('rites')"],
["المسبحة ودرب الصليب","المسبحة وعدادها ومحطات درب الصليب",["المسبحة","ros()","أسرار الفرح والحزن والمجد والنور"],["عداد المسبحة","rosCount()","اضغط عند كل «السلام لك يا مريم»"],["درب الصليب","way()","أربع عشرة محطة"]],
["ترانيم","ترانيم الكنيسة","hyl()"],
["صلوات من الكتاب المقدس","تسابيح ومزامير وصلوات قصيرة",["صلوات عامة","pr()","تسابيح ومزامير من نص فان دايك"],["صلّي معايا","pry29()","صلوات قصيرة مقروءة ومسموعة"]],
["تعلّم الصلاة","كيف أصلي، ومفكرة الصلاة، وفحص الضمير",["كيف أصلي؟","guide()","دليل المبتدئين وصلاة الأطفال"],["مفكرة الصلاة","jr()","اكتب صلواتك وشكرك"],["فحص الضمير","exm()","استعداد للاعتراف بأسئلة قصيرة"]]
];
function tile(b,s,on){return '<button class="tile" onclick="'+on+'"><b>'+b+'</b><span>'+s+'</span></button>'}
window.prayers=function(){el('<h2>الصلوات</h2><p class="sub">اختر القسم الذي تريده.</p>'+CATS.map(function(c,i){return tile(c[0],c[1],c.length>3?'pry42('+i+')':c[2])}).join(""),"prayers")};
window.pry42=function(i){var c=CATS[i];el('<button class="back" onclick="prayers()">← الصلوات</button><h2>'+c[0]+'</h2>'+c.slice(2).map(function(x){return tile(x[0],x[2],x[1])}).join(""),"prayers")};
if(typeof TABS!=="undefined")TABS.push(["prayers","الصلوات"]);
var _g=(typeof go!=="undefined"&&go)?go:function(){};go=function(k){k==="prayers"?prayers():_g(k)};
/* home: hide the tiles that now live under الصلوات, add one tile */
var HID=["pry29()","jr()","exm()","rosCount()","guide()","pr()","agl()","lst('khu')","lst('lit')","lst('rites')","lst('pascha')","lst('kiahk')"];
function fix(){var b=document.getElementById("body");if(!b||cur!=="home")return;var first=null;[].forEach.call(b.querySelectorAll(".tile"),function(t){var o=t.getAttribute("onclick")||"";if(HID.indexOf(o)>=0){if(!first)first=t;t.style.display="none"}});if(b.querySelector(".p42"))return;var d=document.createElement("div");d.innerHTML='<button class="tile p42" onclick="prayers()"><b>الصلوات</b><span>القداس والأجبية وكيهك والمسبحة وغيرها</span></button>';var n=d.firstChild,k=[].slice.call(b.querySelectorAll(".tile")).find(function(t){return(t.getAttribute("onclick")||"")==="times30()"});if(k)b.insertBefore(n,k);else if(first)b.insertBefore(n,first);else b.appendChild(n)}
if(typeof home==="function"){var _h=home;home=function(){_h();try{fix()}catch(x){}}}
var tm=0;new MutationObserver(function(){clearTimeout(tm);tm=setTimeout(function(){try{fix()}catch(x){}},120)}).observe(document.getElementById("app")||document.body,{childList:true,subtree:true});
/* drawer: one entry instead of the prayer group */
var DR=["khu","rites","ag","ros","way","hym","pascha","kiahk"];
if(typeof bar==="function"){var _b=bar;bar=function(){var s=_b.apply(this,arguments),f=0;DR.forEach(function(k){var re=new RegExp('<button class="di[^"]*" onclick="dgo\\(\''+k+'\'\\)">[^<]*</button>');if(re.test(s)){s=s.replace(re,f?"":'<button class="di'+(cur=="prayers"?" on":"")+'" onclick="dgo(\'prayers\')">الصلوات</button>');f=1}});return s}}
})();
