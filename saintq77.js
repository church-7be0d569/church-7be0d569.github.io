/* saintq77: قول قديس كل يوم — أقوال قديسين وآباء الكنيسة، كل قول منسوب لصاحبه مع مصدره. */
(function(){
if(window.__saintq77)return;window.__saintq77=1;
function A(n){return String(n).replace(/\d/g,function(c){return"٠١٢٣٤٥٦٧٨٩"[c]})}
function E(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}
/* [القول، القديس، السنوات، المصدر] */
var Q=[
["المحبة تبدأ في البيت: ابحثوا أولًا عن الفقراء في بيوتكم، وابدأوا المحبة هناك.","الأم تريزا الكلكوتية","١٩١٠-١٩٩٧","من أقوالها المأثورة"],
["في كل شيء، أن نحب ونخدم.","القديس إغناطيوس دي لويولا","١٤٩١-١٥٥٦","من أقواله"],
["حيث يكون بطرس، هناك تكون الكنيسة.","القديس أمبروسيوس أسقف ميلانو","٣٤٠-٣٩٧","من كتاباته"],
["خلقتنا لك يا رب، وقلبنا قلق حتى يستريح فيك.","القديس أوغسطينوس أسقف هيبو","٣٥٤-٤٣٠","الاعترافات ١:١"],
["جهل الكتب المقدسة جهل للمسيح.","القديس إيرونيموس","٣٤٧-٤٢٠","من رسائله"],
["قد جاهدت الجهاد الحسن، أكملت السعي، حفظت الإيمان.","القديس بولس الرسول","القرن الأول","٢ تيموثاوس ٤:٧"],
["امنحني يا رب قلبًا ساهرًا لا يُبعده عنك أي فكر فضولي.","القديس توما الأكويني","١٢٢٥-١٢٧٤","من صلواته"],
["كن مُسبَّحًا يا ربّي، مع جميع خلائقك.","القديس فرنسيس الأسيزي","١١٨٢-١٢٢٦","نشيد المخلوقات"],
["المجد لله على كل شيء.","القديس يوحنا الذهبي الفم","٣٤٧-٤٠٧","من صيغة التسبيح في نهاية صلواته"],
["في مساء الحياة سنُمتحَن في المحبة.","القديس يوحنا الصليب","١٥٤٢-١٥٩١","من أقواله"],
["لا تخافوا! افتحوا، افتحوا على مصاريعها الأبواب للمسيح.","القديس يوحنا بولس الثاني","١٩٢٠-٢٠٠٥","عظة بدء خدمته، ٢٢ أكتوبر ١٩٧٨"],
["لا يضطربنّك شيء، لا يفزعنّك شيء؛ كل شيء يزول، والله لا يتغيّر؛ الصبر يبلغ كل شيء؛ من كان له الله لا يعوزه شيء: الله وحده يكفي.","القديسة تريزا الأفيلية","١٥١٥-١٥٨٢","نشيد «لا شيء يزعجك»"],
["سماواتي أن أصنع الخير على الأرض.","القديسة تريزا الطفل يسوع","١٨٧٣-١٨٩٧","من أقوالها"],
["إن كنتم ما يجب أن تكونوا، فستُضرمون النار في إيطاليا كلّها.","القديسة كاترينا السيينية","١٣٤٧-١٣٨٠","من رسائلها"],
["ما من شيء بعيد عن الله.","القديسة مونيكا","٣٣١-٣٨٧","من أقوالها"],
["احذر اليأس من نفسك، فقد أُوصيت أن تتوكل على الله لا على ذاتك.","القديس أوغسطينوس","٣٥٤-٤٣٠","من كتاباته"],
["نجد دائمًا أن الذين ساروا أقرب إلى المسيح هم الذين يحققون أعظم انتصارات.","القديسة تريزا الطفل يسوع","١٨٧٣-١٨٩٧","من أقوالها"],
["عند المغيب سوف تُمتحن على الحب، فتعلَّم أن تحب الله على النحو الذي يرضيه، وتتخلّى عن ذاتك.","القديس يوحنا الصليب","١٥٤٢-١٥٩١","من أقواله"],
["مكانة يسوع لا بد أن تكون في مركز كل قلب، ومن هذا المركز الذي يمثل الشمس تشع كل النعم على كل فرد منا.","القديس أنطونيوس البدواني","١١٩٥-١٢٣١","من عظاته"],
["المحبة هي التي تحيي الإيمان، بدون المحبة يموت الإيمان.","القديس أنطونيوس البدواني","١١٩٥-١٢٣١","من عظاته"],
["كثيرون يملكون كل شيء لكنهم حزانى، لأنهم ينقصهم المسيح.","القديس باييسيوس الآسيوي","١٩٢٤-١٩٩٤","من أقواله"],
["صلّوا المسبحة، وصلّوها دائمًا، صلّوها بقدر ما تستطيعون.","القديس بيو","١٨٨٧-١٩٦٨","من أقواله"],
["لا يوجد على الأرض حزن لا تستطيع مريم العذراء شفاءه.","القديس توما الأكويني","١٢٢٥-١٢٧٤","من كتاباته"],
["الله صار إنسانًا لكي يصير الإنسان إلهًا.","القديس أثناسيوس الرسولي","٢٩٦-٣٧٣","الرسالة ٦٠ إلى أدلفيوس"],
["مجد الله هو الإنسان الحي، وحياة الإنسان هي رؤية الله.","القديس إيريناوس","١٣٠-٢٠٢","ضد الهرطقات ٤:٢٠:٧"],
["ما لم يُؤخذ لم يُشفَ، وما لم يتّحد بالله لم يخلص.","القديس غريغوريوس النزينزي","٣٢٩-٣٩٠","الرسالة ١٠١"],
["لا يمكن أن يكون الله أبًا لمن ليست الكنيسة أُمه.","القديس كبريانوس","٢٠٠-٢٥٨","وحدة الكنيسة ٦"],
["دم الشهداء بذار.","ترتليان","١٦٠-٢٢٠","الدفاع ٥٠"],
["أنا قمح الله، وأُطحن بأسنان الوحوش لكي أصير خبزًا نقيًا للمسيح.","القديس أغناطيوس الأنطاكي","٣٥-١٠٧","إلى الرومانيين ٤"],
["أتعبّد لك بخشوع، أيها الإله المخفي، الذي تحت هذه الأشكال يحجب نفسه حقًا.","القديس توما الأكويني","١٢٢٥-١٢٧٤","نشيد «أتعبّد لك بخشوع»"],
["من يصلّي يخلص، ومن لا يصلّي يهلك.","القديس ألفونس دي ليكوري","١٦٩٦-١٧٨٧","من كتاباته عن الصلاة"],
];
function idx(){var d=Math.floor((Date.now()-new Date(new Date().getFullYear(),0,0))/864e5);return d%Q.length}
function card(i){
return '<div class="tile" style="background:#fff8e6;border-color:#e3c777"><span class="tag">قول قديس اليوم</span><p style="margin:6px 0 4px;font-size:18px;line-height:1.9;color:#6b1f2a;font-weight:700">«'+E(Q[i][0])+'»</p><span>'+E(Q[i][1])+' · <bdi dir="ltr">'+Q[i][2]+'</bdi></span><span style="font-size:12.5px;color:#8a7a72">'+E(Q[i][3])+'</span><div style="margin-top:10px"><button class="tkb" onclick="sqShare('+i+')">مشاركة القول</button></div></div>'}
function today(){
var i=idx();
var h=back("home()","الرئيسية")+'<h2>قَوْلُ قِدِّيسٍ كُلَّ يَوْمٍ</h2>'+card(i);
h+='<div class="note">قول واحد كل يوم من أقوال القديسين وآباء الكنيسة، منسوب لصاحبه. القول يتغير تلقائيًا كل يوم.</div>';
h+='<button data-katc="1" class="tile" onclick="sqRand()"><b>قول تاني</b><span>اقرأ قولًا آخر الآن</span></button>';
h+='<button data-katc="1" class="tile" onclick="sqAll()"><b>كل الأقوال</b><span>'+A(Q.length)+' قولًا</span></button>';
el(h,"sq")}
function rand(){var i=Math.floor(Math.random()*Q.length);var h=back("sqToday()","قول قديس")+card(i)+'<div class="nav"><button onclick="sqRand()">قول تاني</button><button onclick="sqAll()">كل الأقوال</button></div>';el(h,"sq")}
function all(){
var h=back("sqToday()","قول قديس")+'<h2>كُلُّ الأَقْوَال</h2><p class="sub">'+A(Q.length)+' قولًا</p>';
h+=(window.cathCards?cathCards.__v('quote',Q.map(function(q,i){return {n:A(i+1),t:E(q[1]),s:E(q[0].slice(0,42))+(q[0].length>42?'…':''),on:'sqOne('+i+')'}})):'<ul class="list">'+Q.map(function(q,i){return '<li class="lk" onclick="sqOne('+i+')"><span class="n">'+A(i+1)+'</span><div><strong>'+E(q[1])+'</strong><small>'+E(q[0].slice(0,60))+(q[0].length>60?'…':'')+'</small></div></li>'}).join("")+'</ul>');
el(h,"sq")}
function one(i){
var h=back("sqAll()","كل الأقوال")+card(i)+'<div class="nav"><button '+(i===0?"disabled":"")+' onclick="sqOne('+(i-1)+')">السابق</button><button '+(i===Q.length-1?"disabled":"")+' onclick="sqOne('+(i+1)+')">التالي</button></div>';
el(h,"sq")}
function sqNote(m){try{var d=document.createElement("div");d.textContent=m;d.style.cssText="position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:999;background:#3B2A20;color:#fff;padding:11px 18px;border-radius:999px;font-size:14px;font-family:inherit;direction:rtl";document.body.appendChild(d);setTimeout(function(){try{d.remove()}catch(e){}},3000)}catch(e){}}
function sqCopy(t){var ok=false;try{var ta=document.createElement("textarea");ta.value=t;ta.style.cssText="position:fixed;top:0;left:0;opacity:0";document.body.appendChild(ta);ta.focus();ta.select();ok=document.execCommand("copy");ta.remove()}catch(e){}
if(ok){sqNote("اتنسخ، الصقه في واتساب");return}
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(function(){sqNote("اتنسخ، الصقه في واتساب")},function(){sqNote("المشاركة مش متاحة هنا")});return}
sqNote("المشاركة مش متاحة هنا")}
function sqRaw(t){var N=window.Native;if(N&&typeof N.shareText!=="undefined"){try{N.shareText(t);return}catch(e){}}
if(navigator.share){try{navigator.share({text:t}).catch(function(){});return}catch(e){}}
sqCopy(t)}
function sqQuoteText(i){var q=Q[i]||Q[0];return "«"+q[0]+"»\n"+q[1]+(q[2]?" · "+q[2]:"")+"\nكنيسة مارجرجس للأقباط الكاثوليك بجهينة\nhttps://church-7be0d569.github.io/"}
function sqShare(i){sqRaw(sqQuoteText(i))}
window.sqRaw=sqRaw;window.sqShare=sqShare;window.sqQuoteText=sqQuoteText;
window.sqToday=today;window.sqAll=all;window.sqOne=one;window.sqRand=rand;
})();
