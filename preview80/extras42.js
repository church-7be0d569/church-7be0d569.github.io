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
/* رفّ الكتب: أغلفة صور من إنتاجنا (covers/01..18.jpg) */
var COV=[];for(var _i=1;_i<=20;_i++)COV.push("covers/"+(_i<10?"0":"")+_i+".jpg");
var LIB6=[[2,"الرّجاء نور في اللّيل","قداسة البابا فرنسيس",3],[4,"في الرُّوح والعروس","قداسة البابا فرنسيس",5],[0,"مش آسف على الإزعاج","الأنبا بطرس فهيم",1],[1,"توجيه رعويّ: الحقّ يحرّركم","البطريرك إبراهيم إسحق",2],[3,"النبيّ والنبوءة والعرافة","الأب فادي فاروق",4],[5,"دليل الخادم","بطريركية الأقباط الكاثوليك",6],[9,"وكان صباحٌ وكان مساءٌ","الأب جوزيف منير",19],[10,"من الخلق إلى الخلاص","الأنبا بطرس فهيم",20]];
var PRAY3=[[6,"كتاب الجنانيز","نصوص الجناز",7],[7,"النصوص المنقّحة لرتبة سر الزواج","رسالة البطريركية — فبراير ١٩٩٤",8],[8,"كتاب طقوس سرّي المعمودية والميرون","النصوص المنقّحة",9]];
function cov(s,img,on){return '<button class="bk" onclick="'+on+'"><img class="cvi" src="'+img+'" alt="" loading="lazy"><small>'+s+'</small></button>'}
(function(){var st=document.createElement("style");st.textContent='.g2{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:6px 0 4px}.bk{display:flex;flex-direction:column;gap:6px;background:none;border:0;padding:0;font:inherit;text-align:right;cursor:pointer}.bk .cvi{width:100%;height:auto;display:block;border-radius:6px}.bk{overflow:visible}.bk small{font-size:17px;color:var(--ink,#3b2a26);font-weight:600;line-height:1.4;min-height:2.8em;display:block;width:100%;white-space:normal;overflow-wrap:anywhere;word-break:break-word;text-align:center;overflow:visible;-webkit-text-size-adjust:100%;text-size-adjust:100%}';document.head.appendChild(st)})();
window.libList=function(sec){var b=LIB6.map(function(x){return cov(x[2],COV[x[3]-1],"libOpen("+x[0]+",'lib')")}).join("");el('<h2>مَكْتَبَةُ الكَنِيسَة</h2><p class="sub">كتب ووثائق كاثوليكية للقراءة داخل التطبيق.</p><div class="g2">'+b+'</div>',"lib")};
window.prayers=function(){var g=CATS.map(function(c,i){return cov(c[1],COV[9+i],c.length>3?'pry42('+i+')':c[2])}).join("");var b=PRAY3.map(function(x){return cov(x[2],COV[x[3]-1],"libOpen("+x[0]+",'pray')")}).join("");el('<h2>الصلوات</h2><p class="sub">اختر الكتاب أو القسم الذي تريده.</p><h3 class="gh">نصوص الطقوس</h3><div class="g2">'+b+'</div><h3 class="gh">أقسام الصلوات</h3><div class="g2">'+g+'</div>',"prayers")};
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

/* مكتبة: قالب واحد لكل الكتب — نفس الكارت ونفس الفهرس ونفس صفحة القراءة */
(function(){
  var orig=(typeof libList==="function")?libList:null;
  function esc(s){try{return window.libEsc?window.libEsc(s):String(s)}catch(e){return String(s)}}
  function card(i,d){
    var on="libOpen("+i+",'lib')";
    return '<button class="bk" onclick="'+on+'"><span class="bkn"><b>'+esc(d.t)+'</b><i>'+esc(d.a||'')+'</i></span></button>';
  }
  window.libList=function(sec){
    sec=(sec==="pray")?"pray":"lib";
    if(sec==="pray"){return orig?orig("pray"):null}
    libLoad(function(){
      var L=window.LIB||[],cards=[];
      L.forEach(function(d,i){if((d.s||"lib")!=="lib")return;cards.push(card(i,d))});
      el('<style>.bkn{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;aspect-ratio:3/4;border-radius:6px;background:linear-gradient(160deg,#f4ebe2,#e7d7c7);border:1px solid #d9c6b4;box-shadow:inset 0 0 0 5px #fbf6f0;padding:14px}.bkn b{font-size:16px;font-weight:700;color:#3b2a26;text-align:center;line-height:1.55}.bkn i{font-style:normal;font-size:12.5px;color:#6b5245;text-align:center;line-height:1.5}</style><h2>مَكْتَبَةُ الكَنِيسَة</h2><p class="sub">كتب ووثائق كاثوليكية للقراءة داخل التطبيق.</p><div class="g2">'+cards.join("")+'</div>',"lib");
    });
  };
})();

/* المكتبة: أغلفة زي الأصل + ترتيب بيتر: الرجاء، في الروح، التعليم المسيحي، ثم الباقي */
(function(){
  var orig=(typeof libList==="function")?libList:null;
  var CV={lib49:56,lib50:57,lib51:58,lib48:55,lib47:54,lib3:3,lib46:53,lib45:52,lib5:5,lib1:1,lib2:2,lib4:4,lib6:6,lib12:19,lib13:20,lib16:21,lib14:22,lib15:23,lib17:24,lib18:25,lib19:26,lib20:27,lib21:28,lib22:29,lib23:30,lib24:31,lib25:32,lib26:33,lib27:34,lib28:35,lib29:36,lib30:37,lib31:38,lib32:39,lib33:40,lib34:41,lib35:42,lib36:43,lib37:44,lib38:45,lib39:46,lib40:47,lib41:48,lib42:49,lib43:50,lib44:51};
  var FIRST=["lib3","lib5","lib16"];
  function esc(s){try{return window.libEsc?window.libEsc(s):String(s)}catch(e){return String(s)}}
  function card(i,d){
    var on="libOpen("+i+",'lib')";
    var n=CV[d.id],cv=n?("covers/"+(n<10?"0":"")+n+".jpg"):null;
    if(cv)return '<button class="bk" onclick="'+on+'"><img class="cvi" src="'+cv+'" alt="" loading="lazy"><small>'+esc(d.t)+'</small></button>';
    return '<button class="bk" onclick="'+on+'"><span class="bkn"><i>'+esc(d.a||'')+'</i></span><small>'+esc(d.t)+'</small></button>';
  }
  window.libList=function(sec){
    sec=(sec==="pray")?"pray":"lib";
    if(sec==="pray"){return orig?orig("pray"):null}
    libLoad(function(){
      var L=window.LIB||[],cards=[],used={};
      FIRST.forEach(function(id){for(var i=0;i<L.length;i++){if(L[i].id===id&&!used[i]){used[i]=1;cards.push(card(i,L[i]));break}}});
      for(var i=0;i<L.length;i++){if(used[i])continue;if((L[i].s||"lib")!=="lib")continue;cards.push(card(i,L[i]))}
      el('<style>.bkn{display:flex;align-items:center;justify-content:center;aspect-ratio:3/4;border-radius:6px;background:linear-gradient(160deg,#f4ebe2,#e7d7c7);border:1px solid #d9c6b4;box-shadow:inset 0 0 0 5px #fbf6f0;padding:12px}.bkn i{font-style:normal;font-size:14px;font-weight:700;color:#5c4033;text-align:center;line-height:1.6}</style><h2>مَكْتَبَةُ الكَنِيسَة</h2><p class="sub">كتب ووثائق كاثوليكية للقراءة داخل التطبيق.</p><div class="g2">'+cards.join("")+'</div>',"lib");
    });
  };
})();
