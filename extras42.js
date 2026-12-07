/* v72: الصلوات hub. Groups existing prayer pages under one tile. No new text. */
(function(){
var CATS=[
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
/* رفّ الكتب: شبكة عمودين بأغلفة من إنتاجنا وبألوان التطبيق */
var BOOKS=[[0,"مش آسف على الإزعاج","الأنبا بطرس فهيم","#7a1f2b"],[1,"توجيه رعويّ: الحقّ يحرّركم","البطريرك إبراهيم إسحق","#2f6b73"],[2,"الرّجاء نور في اللّيل","قداسة البابا فرنسيس","#a8812a"],[3,"النبيّ والنبوءة والعرافة","الأب فادي فاروق","#3b2a26"],[4,"في الرُّوح والعروس","قداسة البابا فرنسيس","#8c1f24"],[5,"دليل الخادم","بطريركية الأقباط الكاثوليك","#4a5d3a"],[6,"كتاب الجنازير","جناز الرجل الكبير","#4f3a2f"],[7,"النصوص المنقّحة لرتبة سر الزواج","رسالة البطريركية — فبراير ١٩٩٤","#5b2a4a"],[8,"كتاب طقوس سرّي المعمودية والميرون","النصوص المنقّحة","#3d4a5c"]];
var CC=["#7a1f2b","#2f6b73","#a8812a","#4a5d3a","#5b2a4a","#3d4a5c","#8c1f24","#4f3a2f"];
function cov(t,s,col,on){return '<button class="bk" onclick="'+on+'"><span class="cv" style="background:linear-gradient(155deg,'+col+' 0%,'+col+' 55%,#241a17 140%)"><b>'+t+'</b><u></u></span><small>'+s+'</small></button>'}
(function(){var st=document.createElement("style");st.textContent='.g2{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:6px 0 4px}.bk{display:flex;flex-direction:column;gap:6px;background:none;border:0;padding:0;font:inherit;text-align:right;cursor:pointer}.bk .cv{position:relative;width:100%;aspect-ratio:3/4;border-radius:14px;display:flex;align-items:flex-start;justify-content:flex-start;padding:18px 15px 22px;box-shadow:0 3px 12px rgba(59,42,38,.22);overflow:hidden}.bk .cv::before{content:"";position:absolute;top:0;bottom:0;right:0;width:9px;background:linear-gradient(90deg,rgba(0,0,0,.28),rgba(0,0,0,0))}.bk .cv::after{content:"";position:absolute;left:14px;right:23px;top:14px;height:1px;background:rgba(255,255,255,.35)}.bk .cv b{color:#fff;font-weight:800;font-size:17px;line-height:1.5;text-align:right;text-shadow:0 1px 3px rgba(0,0,0,.4);z-index:1;width:100%}.bk .cv u{position:absolute;left:15px;right:24px;bottom:15px;height:2px;background:rgba(255,255,255,.4);text-decoration:none}.bk small{font-size:11.5px;color:#8a7b73;line-height:1.35;min-height:2.7em}';document.head.appendChild(st)})();
window.prayers=function(){var g=CATS.map(function(c,i){return cov(c[0],c[1],CC[i%CC.length],c.length>3?'pry42('+i+')':c[2])}).join("");var b=BOOKS.map(function(x){return cov(x[1],x[2],x[3],"libOpen("+x[0]+",'pray')")}).join("");el('<h2>الصلوات</h2><p class="sub">اختر الكتاب أو القسم الذي تريده.</p><div class="g2">'+b+g+'</div>',"prayers")};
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
