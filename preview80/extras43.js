/* v76 (staged): lighter home. Moves rarely used tiles to the side menu under "المزيد". No new text. */
(function(){
var G=[
["الكتاب والإيمان","اسأل الكتاب والكتاب في سنة والقطمارس وغيرها",["اسأل الكتاب","askBook('')","اكتب سؤالك عن الكتاب المقدس"],["الكتاب في سنة","yp()","خطة للقراءة"],["القطمارس","readings()","قراءات القداس"],["أسئلة عن الإيمان","qa()","إجابات قصيرة"],["معجم الكنيسة","gloss()","شرح الكلمات"]],
["الكنيسة والمواسم","المواعيد والأعياد والأصوام وسير القديسين",["الكنيسة والمواعيد","church()","مواعيد وتواصل"],["السنة والأعياد","lst('year')","السنة الكنسية"],["الأعياد والأصوام","cal()","تقويم الأعياد"],["سير القديسين","saint()","قديس كل يوم"]],
["للأطفال","قصص واختبار اليوم",["قصص الأطفال","kids()","قصص قصيرة"],["اختبار اليوم","dq()","أسئلة سريعة"]],
["مسابقتي ونقاطي","المسابقة وإحصائيات القراءة",["مسابقة الكتاب المقدس","quiz()","اختبر معلوماتك"],["إحصائيات قراءتي","stats()","ما قرأته"]],
["أدواتي","رفيق كبار السن والإعدادات ومشاركة التطبيق وتنبيه الآية",["رفيق كبار السن","elder30()","أزرار كبيرة"],["الإعدادات","settings()","الوضع والخط"],["شارك التطبيق","shareApp()","رمز QR"],["تنبيه آية اليوم","PUSH","تفعيل التنبيه"]]
];
var KEEP=["prayers()","times30()","books()","asst30()","nws()","bms()"];
function t(b,s,on){return '<button class="tile" onclick="'+on+'"><b>'+b+'</b><span>'+s+'</span></button>'}
window.mo43=function(i){var x=G[i][2+0]&&G[i];el('<button class="back" onclick="more43all()">← المزيد</button><h2>'+x[0]+'</h2>'+x.slice(2).map(function(y,j){return t(y[0],y[2],'mi43('+i+','+(j+2)+')')}).join(""),"more")};
window.mi43=function(i,j){var f=G[i][j][1];if(f==="PUSH"){window.__sp=1;go("home");return}new Function(f)()};
window.more43all=function(){el('<h2>المزيد</h2><p class="sub">اختر القسم الذي تريده.</p>'+G.map(function(g,i){return t(g[0],g[1],'mo43('+i+')')}).join(""),"more")};
if(typeof TABS!=="undefined")TABS.push(["more","المزيد"]);
var _g=(typeof go!=="undefined"&&go)?go:function(){};go=function(k){k==="more"?more43all():_g(k)};
function fix(){var b=document.getElementById("body");if(!b||cur!=="home")return;
[].forEach.call(b.children,function(k){var o=k.getAttribute&&k.getAttribute("onclick")||"";var cl=k.className||"";
if(k.id==="pushc"){k.style.display=window.__sp?"":"none";return}
if(/^\s*تجريبي/.test(k.textContent)){k.style.display="none";return}if(/\btile\b/.test(cl)){if(KEEP.indexOf(o)>=0||/\b(vod|p42|m43|a43)\b/.test(cl))return;k.style.display="none"}});
var g=b.querySelector(".v71g"),pt=b.querySelector(".v44c");if(g&&pt&&g.nextElementSibling!==pt&&(g.compareDocumentPosition(pt)&4)===0||g&&pt&&g.nextElementSibling!==pt){pt.parentNode.insertBefore(g,pt)}if(!b.querySelector(".a43")){var q=document.createElement("div");q.className="tile a43";q.style.cursor="default";q.innerHTML='<b>اسأل الكتاب</b><input id="aq43" type="text" dir="rtl" placeholder="مثال: أنا خايف" style="width:100%;box-sizing:border-box;font:inherit;font-size:18px;padding:12px;margin:10px 0;border-radius:12px;border:1px solid #d9cfc8;background:#fff;color:#222" onkeydown="if(event.key===\'Enter\')askBook(this.value)"><button class="tkb" onclick="askBook(document.getElementById(\'aq43\').value)">اعرض الآيات</button>';var nt=b.querySelector(".note");if(nt)b.insertBefore(q,nt);else b.appendChild(q)}
if(!b.querySelector(".m43")){var d=document.createElement("div");d.innerHTML='<button class="tile m43" onclick="more43all()"><b>المزيد</b><span>الكتاب والإيمان والأطفال والمسابقة وأدوات أخرى</span></button>';var n=d.firstChild,k=[].slice.call(b.children).filter(function(e){return KEEP.indexOf(e.getAttribute("onclick")||"")==9})[0];b.appendChild(n)}
if(window.__sp){var p=document.getElementById("pushc");if(p){window.__sp=0;p.scrollIntoView()}}}
if(typeof home==="function"){var _h=home;home=function(){_h();try{fix()}catch(x){}}}
var tm=0;new MutationObserver(function(){clearTimeout(tm);tm=setTimeout(function(){try{fix()}catch(x){}},120)}).observe(document.getElementById("app")||document.body,{childList:true,subtree:true});
var ACC=["تعلّم وافهم","القراءات والمسابقة","الصلاة والطقوس","المواسم والقديسون","المزيد"];window.__ao=window.__ao||{};
var st=document.createElement("style");st.textContent="#drw h4.ah{cursor:pointer;display:flex;justify-content:space-between;align-items:center}#drw h4.ah:after{content:'\\25BE';font-size:.9em;transition:transform .15s}#drw h4.ah.o:after{transform:rotate(180deg)}#askq,#aq43,#v71i{color:#1a1a1a!important;-webkit-text-fill-color:#1a1a1a!important;caret-color:#1a1a1a}#askq::placeholder,#aq43::placeholder,#v71i::placeholder{color:#6b6b6b!important;-webkit-text-fill-color:#6b6b6b!important;opacity:1}#drw .acc{display:none}#drw h4.ah:not(.o)~.d30{display:none}#drw h4.ah.o~.d30{display:block}#drw .acc.o{display:block}";document.head.appendChild(st);
window.acc43=function(h){var a=h.nextElementSibling;while(a&&!a.classList.contains("acc"))a=a.nextElementSibling;var o=!a.classList.contains("o");a.classList.toggle("o",o);h.classList.toggle("o",o);window.__ao[h.textContent.trim()]=o};
function accord(s){return s.replace(/<h4>([^<]*)<\/h4>((?:<button class="di[^"]*" onclick="[^"]*">[^<]*<\/button>\s*)+)/g,function(m,h,items){if(ACC.indexOf(h)<0)return m;var o=window.__ao[h]?" o":"";return '<h4 class="ah'+o+'" onclick="acc43(this)">'+h+'</h4><div class="acc'+o+'">'+items+'</div>'})}
if(typeof bar==="function"){var _b=bar;bar=function(){var s=_b.apply(this,arguments);return accord(s.replace("</aside>",'<h4>المزيد</h4>'+G.map(function(g,i){return '<button class="di" onclick="dr(0);mo43('+i+');scrollTo(0,0)">'+g[0]+'</button>'}).join("")+"</aside>"))}}
function mv43(){try{var w=document.getElementById("drw");if(!w)return;var hs=[].slice.call(w.querySelectorAll("h4.ah")).filter(function(x){return x.textContent.indexOf("تعلّم")>=0})[0];if(!hs)return;var a=hs.nextElementSibling;while(a&&!a.classList.contains("acc"))a=a.nextElementSibling;[].slice.call(w.querySelectorAll(".d30")).reverse().forEach(function(b){if(b.parentNode!==a)a.insertBefore(b,a.firstChild)})}catch(e){}}
{var _d=window.dr;window.dr=function(o){var r=typeof _d==="function"?_d.apply(this,arguments):0;if(o){mv43();setTimeout(mv43,60);setTimeout(mv43,400)}return r}}
})();
