/* cross77: درب الصليب — أربع عشرة محطة مع آية وتأمل وصلاة قصيرة، ومحطة القيامة اختيارية. */
(function(){
if(window.__cross77)return;window.__cross77=1;
function A(n){return String(n).replace(/\d/g,function(c){return"٠١٢٣٤٥٦٧٨٩"[c]})}
function E(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}
var RESP="نحن نسجد لك أيها المسيح ونباركك، لأنك بصليبك المقدس افتديت العالم.";
/* [العنوان، السفر، الإصحاح، من، إلى، تأمل، صلاة] */
var ST=[
["يسوع يُحكم عليه بالموت",39,27,22,26,"بيلاطس يغسل يديه أمام الشعب، والماء لا يغسل قلبًا. حكم على البريء بالموت، وصار حكمه علينا براءة.","يا يسوع، عندما أتهرب من مسؤوليتي وأغسل يدي، ذكّرني أن السكوت أمام الظلم ليس براءة."],
["يسوع يحمل صليبه",42,19,17,"خرج حاملًا صليبه إلى المكان الذي يُسمى الجلجلة. حمل ما لم يصنعه، لأننا لا نستطيع أن نحمل ما صنعناه.","يا يسوع، علّمني أن أحمل صليبي اليومي دون تذمر، وأن أعرف أنك تحمله معي."],
["يسوع يسقط للمرة الأولى",22,53,4,6,"سقط تحت الحمل، ونحن حسبناه مضروبًا من الله. هو الذي حمل أحزاننا، ونحن ظننا أن الضربة كانت له وحده.","يا يسوع، حين أسقط تحت ثقل ضعفي، لا تدعني أستسلم، بل أعطني أن أنهض كما نهضت."],
["يسوع يلتقي بأمه",41,2,34,35,"في الطريق التقت به أمه، وسمعان قال لها يومًا إن سيفًا سيجوز في نفسها. الأم التي قالت «نعم» بقيت واقفة إلى النهاية.","يا مريم، علّميني أن أبقى واقفًا بقرب من أحب حين يتألمون، وأن أصمت حين لا تنفع الكلمات."],
["سمعان القيرواني يساعد يسوع",40,15,21,"أجبروه على حمل الصليب، فحمله. ما بدأ إجبارًا صار شركة. كثيرون يعينون دون أن يعرفوا من يعينون.","يا يسوع، اجعلني سمعانًا في طريق الآخرين، واجعلني أعرف أن خدمة صغيرة قد تكون صليبًا محمولًا عن أحد."],
["فيرونيكا تمسح وجه يسوع",18,27,8,"في وسط الزحام تقدمت امرأة بخرقة صغيرة، وفي وجهه المتعب رأت وجهًا آخر. المحبة لا تنتظر أن يكون العطاء كبيرًا.","يا يسوع، أعطني قلبًا يرى وجهك في وجه المتعبين، ويدين لا تتوانى عن عمل صغير."],
["يسوع يسقط للمرة الثانية",22,53,7,"سقط مرة أخرى، وكان كحمل سيق إلى الذبح ولم يفتح فاه. السقوط المتكرر لا يعني النهاية، بل يعني أن أحدًا كان ينهض كل مرة.","يا يسوع، حين أسقط مرة أخرى في نفس الخطية، لا تتركني في التراب، بل أعطني أن أنهض وأرجع إليك."],
["يسوع يواسي بنات أورشليم",41,23,27,31,"تتبعه نساء يبكين، فيلتفت إليهن ويسلّيهن. في أشد آلامه كان يعزي غيره. المحبة لا تنشغل بنفسها.","يا يسوع، حين أكون متعبًا، أعطني أن أرى تعب غيري، وألا أصير أسيرًا لجرحي وحدي."],
["يسوع يسقط للمرة الثالثة",18,145,14,"السقطة الثالثة قريبة من القمة. الرب يقيم كل المنحنين، حتى الذين تعبوا من كثرة السقوط.","يا يسوع، لا تدعني أصدق أن سقوطي الأخير هو نهايتي، فأنت تقيم المنحني ولو كان على بعد خطوات."],
["يسوع يُجرَّد من ثيابه",42,19,23,24,"اقتسموا ثيابه وألقوا قرعة عليها. جُرّد من كل شيء حتى يعطينا كل شيء.","يا يسوع، علّمني أن أتخلى عن كل ما أتعلق به أكثر منك، وأن أعرف أن كرامتي فيك لا في مالي."],
["يسوع يُسمَّر على الصليب",41,23,33,34,"سمّروه وقال: «يا أبتاه، اغفر لهم». أول كلمة من على الصليب كانت مغفرة.","يا يسوع، حين يجرحني أحد، أعطني أن أصلي من أجل مغفرته قبل أن أطلب حقي."],
["يسوع يموت على الصليب",42,19,28,30,"قال: «قد أُكمل»، وأسلم روحه. تمّ كل شيء: النبوءات والوعد والطريق. موته فتح الباب الذي أغلقه آدم.","يا يسوع، في ساعة موتي أعطني أن أقول معك: قد أُكمل، وأن أسلم روحي بين يدي الآب."],
["يسوع يُنزل من الصليب",40,15,42,46,"يوسف الرامي طلب الجسد وأنزله، ووضعه في حضن أمه. الكنيسة تضع في هذه المحطة كل من يحمل ألم الآخرين.","يا مريم، حين يصل ألمي إلى النهاية، أعطني أن أقبل ما لا أفهمه، وأنتظر ما يفعله الله."],
["يسوع يُدفن",42,19,41,42,"وُضع في قبر جديد في بستان. القبر الذي ظنوه نهاية صار مكان الانتظار الذي انطلق منه الحياة.","يا يسوع، حين أدفن أحلامي وأحبائي، ذكّرني أنك تفتح من القبور أبوابًا."],
["القيامة",39,28,5,6,"القبر فارغ والملاك يقول: «ليس هو ههنا». درب الصليب لا ينتهي عند القبر، بل عند الصباح.","يا يسوع القائم من بين الأموات، أعطني إيمانًا يرى الفجر قبل أن تطلع الشمس."]
];
function verse(s){try{return '<div class="txt">'+vs(s[1],s[2],s[3],s[4])+'</div><p class="sub">'+refTxt(s[1],s[2],s[3],s[4])+'</p>'}catch(e){return ''}}
function wayImg(i){return "mimg/way/"+("0"+(i+1)).slice(-2)+".jpg"}
function wayPos(){try{var v=parseInt(localStorage.getItem("way_pos"),10);return (v>=0&&v<ST.length)?v:0}catch(e){return 0}}
function waySet(n){try{localStorage.setItem("way_pos",String(n))}catch(e){}}
function wcss(){if(document.getElementById("cross77css"))return;var st=document.createElement("style");st.id="cross77css";
st.textContent=".ccgrid.v-way.has-img{gap:14px}"
+".ccgrid.v-way.has-img .ccard{flex-direction:column;align-items:stretch;gap:0;padding:0;overflow:hidden;background:#fffdf8;border:1px solid rgba(120,60,50,.14);border-inline-start:0;border-radius:16px;box-shadow:0 1px 5px rgba(60,30,25,.08)}"
+".ccgrid.v-way.has-img .cimg{display:block;width:100%;height:190px;overflow:hidden;background:#efe7d6;line-height:0}"
+".ccgrid.v-way.has-img .cimg img{width:100%;height:100%;object-fit:cover;display:block}"
+".ccgrid.v-way.has-img .cin{display:flex;align-items:center;gap:10px;width:100%;padding:11px 14px 12px;text-align:right}"
+".ccgrid.v-way.has-img .ci{width:30px;height:30px;font-size:13px}"
+".ccgrid.v-way.has-img .ctxt{display:block;min-width:0}"
+".ccgrid.v-way.has-img .ccard b{font-size:17px;line-height:1.4;display:block}"
+".ccgrid.v-way.has-img .ccard small{font-size:13px;color:#8a6a60;margin-top:2px;min-height:0;display:block}"
+".ccgrid.v-way.has-img .ccard.here{border-color:#5a3b6b;box-shadow:0 0 0 2px rgba(90,59,107,.22)}"
+".ccgrid.v-way.has-img .cher{display:block;padding:0 14px 11px;font-size:12.5px;font-weight:700;color:#5a3b6b}"
+".whero{margin:-14px -16px 12px;overflow:hidden;background:#1d1714;line-height:0}"
+".whero img{display:block;width:100%;height:auto;border:0}"
+".wjump{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 0}"
+".wjump button{flex:0 0 auto;min-width:42px;height:42px;padding:0 6px;border-radius:12px;border:1px solid rgba(120,60,50,.2);background:#fff;font:inherit;font-weight:700;font-size:15px;color:var(--ink,#3b2a26);cursor:pointer}"
+".wjump button.on{background:#5a3b6b;color:#fff;border-color:#5a3b6b}"
+".wjump p{margin:0 0 6px}";
document.head.appendChild(st)}

function hub(){wcss();
var p=wayPos();
var h=back("home()","الرئيسية")+'<h2>دَرْبُ الصَّلِيب</h2>';
h+='<div class="note">درب الصليب أربع عشرة محطة نتتبع فيها طريق الرب من الحكم عليه إلى دفنه، وتُختم بمحطة القيامة. في كل محطة نقول: «'+RESP+'».</div>';
h+='<div class="tile"><span class="tag">البداية</span><b>كيف نصلي درب الصليب</b><span>نتقدم من محطة إلى محطة (أو نتخيلها)، وفي كل واحدة نقرأ الآية والتأمل والصلاة، ونقول في آخرها: نحن نسجد لك أيها المسيح ونباركك.</span></div>';
h+='<button class="tile" onclick="wayL()"><b>درب الصليب الطويل</b><span>النص الكامل: أربع عشرة محطة بتأمل وصلاة، وترنيمة ختامية</span></button>';
h+=cathCards.__v('way',ST.map(function(s,i){return {n:A(i+1),t:s[0],s:(i===14?"اختيارية":"محطة "+A(i+1))+" · "+refTxt(s[1],s[2],s[3],s[4]),img:wayImg(i),on:'waySt('+i+')',here:(i===p)}}));
h+='<div class="tile"><b>صلاة الختام</b><span>أيها الرب يسوع المسيح، نسجد لصليبك المقدس ونتبارك بآلامك. اجعلنا نحمل صليبنا كل يوم بفرح، ونتبعك في طريق المحبة والغفران، إلى أن نصل إلى مجد قيامتك. آمين.</span></div>';
el(h,"way");
setTimeout(function(){var c=document.querySelector(".ccard.here");if(c&&c.scrollIntoView){try{c.scrollIntoView({block:"center"})}catch(e){}}},90)}

function st(n){wcss();waySet(n);
var s=ST[n];
var h=back("way()","درب الصليب");
h+='<div class="whero"><img src="'+wayImg(n)+'" alt=""></div>';
h+='<h2>المحطة '+A(n+1)+': '+s[0]+'</h2>';
h+='<div class="note">'+RESP+'</div>'+verse(s);
h+='<div class="tile"><b>تأمل</b><span>'+E(s[5])+'</span></div>';
h+='<div class="tile"><b>صلاة</b><span>'+E(s[6])+'</span></div>';
h+='<div class="nav"><button '+(n===0?"disabled":"")+' onclick="waySt('+(n-1)+')">المحطة السابقة</button><button '+(n===ST.length-1?"disabled":"")+' onclick="waySt('+(n+1)+')">المحطة التالية</button></div>';
h+='<div class="wjump"><p class="sub">اختار محطة</p>'+ST.map(function(_,k){return '<button class="'+(k===n?'on':'')+'" onclick="waySt('+k+')">'+A(k+1)+'</button>'}).join("")+'</div>';
el(h,"way")}

window.way=hub;window.waySt=st;
})();
