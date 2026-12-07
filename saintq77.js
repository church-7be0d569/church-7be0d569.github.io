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
["من يصلّي يخلص، ومن لا يصلّي يهلك.","القديس ألفونس دي ليكوري","١٦٩٦-١٧٨٧","من كتاباته عن الصلاة"],,
["النفس الفاضلة التي تبقى وحدها بلا مرشد كالجمرة المنفردة: تبرد ولا تزداد توقّدًا.","القديس يوحنا الصليب","١٥٤٢-١٥٩١","أقوال النور والمحبة ٧"],
["إن كنت لا تخاف أن تسقط وحدك، فكيف تظن أنك تقوم وحدك؟","القديس يوحنا الصليب","١٥٤٢-١٥٩١","أقوال النور والمحبة ٩"],
["من يسقط وهو يحمل حمله، يصعب عليه أن يقوم تحته.","القديس يوحنا الصليب","١٥٤٢-١٥٩١","أقوال النور والمحبة ١٠"],
["الأعمى إذا سقط لا يقدر أن يقوم وحده، وإن قام وحده مشى في الطريق الخطأ.","القديس يوحنا الصليب","١٥٤٢-١٥٩١","أقوال النور والمحبة ١١"],
["أصغر درجة من نقاء الضمير يريدها الله فيك، أكثر من كل الأعمال التي تقدر أن تعملها.","القديس يوحنا الصليب","١٥٤٢-١٥٩١","أقوال النور والمحبة ١٢"],
["أصغر درجة من الطاعة والخضوع يريدها الله منك، أكثر من كل الخدمات التي تفكر أن تقدمها له.","القديس يوحنا الصليب","١٥٤٢-١٥٩١","أقوال النور والمحبة ١٣"],
["أنكر شهواتك تجد ما يشتاق إليه قلبك.","القديس يوحنا الصليب","١٥٤٢-١٥٩١","أقوال النور والمحبة ١٥"],
["يا أحلى محبة الله، القليلة المعرفة: من وجد هذا المعدن الغني استراح.","القديس يوحنا الصليب","١٥٤٢-١٥٩١","أقوال النور والمحبة ١٦"],
["عمل واحد صغير يُعمل في الخفاء، بلا رغبة أن يعرفه أحد، يرضي الله أكثر من ألف عمل يُراد به أن يراه الناس.","القديس يوحنا الصليب","١٥٤٢-١٥٩١","أقوال النور والمحبة ٢٠"],
["العمل النقي الكامل الذي يُعمل لله في قلب نقي، يستحق لصاحبه ملكوتًا كاملًا.","القديس يوحنا الصليب","١٥٤٢-١٥٩١","أقوال النور والمحبة ٢١"],
["من لا يدع شهواته تحمله، يطير بروحه كالطائر الذي لا ينقصه ريش.","القديس يوحنا الصليب","١٥٤٢-١٥٩١","أقوال النور والمحبة ٢٣"],
["الذبابة التي تلتصق بالعسل تمنع طيرانها، والنفس المتعلقة بالحلاوة الروحية تمنع حريتها.","القديس يوحنا الصليب","١٥٤٢-١٥٩١","أقوال النور والمحبة ٢٤"],
["اعتزل المخلوقات إن أردت أن تحفظ في نفسك صورة الله نقية بسيطة.","القديس يوحنا الصليب","١٥٤٢-١٥٩١","أقوال النور والمحبة ٢٥"],
["الأرض غير المحروثة، مهما كانت خصبة، تُنبت الشوك؛ وكذلك عقل الإنسان.","القديسة تريزا الأفيلية","١٥١٥-١٥٨٢","أقوالها ١"],
["لتكن كلماتك قليلة وأنت بين الكثيرين.","القديسة تريزا الأفيلية","١٥١٥-١٥٨٢","أقوالها ٣"],
["لا تكن عنيدًا، خصوصًا في الأمور التي لا قيمة لها.","القديسة تريزا الأفيلية","١٥١٥-١٥٨٢","أقوالها ٥"],
["لا تجعل شيئًا من الأمور موضع سخرية.","القديسة تريزا الأفيلية","١٥١٥-١٥٨٢","أقوالها ٧"],
["لا تدافع عن نفسك إلا إذا كان هناك سبب وجيه جدًا.","القديسة تريزا الأفيلية","١٥١٥-١٥٨٢","أقوالها ١١"],
["لا تُبالغ في الكلام، بل قُل ما في نفسك ببساطة.","القديسة تريزا الأفيلية","١٥١٥-١٥٨٢","أقوالها ١٣"],
["لا تُقرّر شيئًا قبل أن تتأكد منه.","القديسة تريزا الأفيلية","١٥١٥-١٥٨٢","أقوالها ١٥"],
["اعمل كل ما تعمله كأنك ترى جلال الله بعينك.","القديسة تريزا الأفيلية","١٥١٥-١٥٨٢","أقوالها ٢١"],
["قدّم كل ما تعمله لله، وصلِّ أن يكون لمجده وكرامته.","القديسة تريزا الأفيلية","١٥١٥-١٥٨٢","أقوالها ٢٣"],
["اجعل نفسك خادمًا للجميع، وانظر إلى كل واحد كأنه المسيح نفسه.","القديسة تريزا الأفيلية","١٥١٥-١٥٨٢","أقوالها ٢٥"],
["في كل أعمالك وفي كل ساعة افحص ضميرك، وبعد أن تعرف أخطاءك اسعَ في إصلاحها.","القديسة تريزا الأفيلية","١٥١٥-١٥٨٢","أقوالها ٢٧"],
["كل ما نعمله في هذا العالم خارج الله هو وقت ضائع.","القديس يوحنا فانييه","١٧٨٦-١٨٥٩","تعليمه المسيحي: في الخلاص"],
["القديسون ما بدأوا كلهم بداية حسنة، لكنهم كلهم انتهوا نهاية حسنة.","القديس يوحنا فانييه","١٧٨٦-١٨٥٩","تعليمه المسيحي: في الخلاص"],
["بدأنا بداية سيئة؛ فلننتهِ نهاية حسنة، ونلتقي بهم يومًا في السماء.","القديس يوحنا فانييه","١٧٨٦-١٨٥٩","تعليمه المسيحي: في الخلاص"],
["الإنسان المخلوق بالمحبة لا يقدر أن يعيش بلا محبة: إما أن يحب الله، وإما أن يحب نفسه ويحب العالم.","القديس يوحنا فانييه","١٧٨٦-١٨٥٩","تعليمه المسيحي: في محبة الله"],
["ما يجعلنا تعساء أننا لا نحب الله.","القديس يوحنا فانييه","١٧٨٦-١٨٥٩","تعليمه المسيحي: في محبة الله"],
["الإنسان في ذاته لا شيء، لكنه بالروح القدس عظيم جدًا.","القديس يوحنا فانييه","١٧٨٦-١٨٥٩","تعليمه المسيحي: في الروح القدس"],
["لماذا كان القديسون منفصلين عن الأرض؟ لأنهم تركوا الروح القدس يقودهم.","القديس يوحنا فانييه","١٧٨٦-١٨٥٩","تعليمه المسيحي: في الروح القدس"],
["قاعدة حسنة في الحياة: لا تعمل شيئًا إلا ما تقدر أن تقدمه لله.","القديس يوحنا فانييه","١٧٨٦-١٨٥٩","تعليمه المسيحي: في الخلاص"],
["إلا الله فلا شيء ثابت، لا شيء، لا شيء!","القديس يوحنا فانييه","١٧٨٦-١٨٥٩","تعليمه المسيحي: في الخلاص"],
["العالم وأمواله وملذّاته وكراماته تزول.","القديس يوحنا فانييه","١٧٨٦-١٨٥٩","تعليمه المسيحي: في الخلاص"],
["كل شيء يمضي بسرعة، وكل شيء إلى الزوال.","القديس يوحنا فانييه","١٧٨٦-١٨٥٩","تعليمه المسيحي: في الخلاص"],
["الإيمان والرجاء والمحبة: في هذه الثلاثة كل سعادة الإنسان على الأرض.","القديس يوحنا فانييه","١٧٨٦-١٨٥٩","تعليمه المسيحي: في الخلاص"],
["الله لا يطلب منك إلا حسن النية.","القديسة تريزا الطفل يسوع","١٨٧٣-١٨٩٧","أقوالها وتذكاراتها"],
["الطريق الوحيد للتقدّم سريعًا في المحبة أن تبقى دائمًا صغيرًا.","القديسة تريزا الطفل يسوع","١٨٧٣-١٨٩٧","أقوالها وتذكاراتها"],
["لا تحاول أن تعلو فوق العاصفة، بل اعبر من تحتها؛ الشمس تجفّفك بعد المطر.","القديسة تريزا الطفل يسوع","١٨٧٣-١٨٩٧","أقوالها وتذكاراتها"],
["أنا صغير جدًا؛ والأطفال الصغار لا يهلكون.","القديسة تريزا الطفل يسوع","١٨٧٣-١٨٩٧","أقوالها وتذكاراتها"],
["سأصرِف سمائي في فعل الخير على الأرض.","القديسة تريزا الطفل يسوع","١٨٧٣-١٨٩٧","حكاية نفس، الفصل الأخير"],
["المحبة وحدها هي التي تجذبني.","القديسة تريزا الطفل يسوع","١٨٧٣-١٨٩٧","حكاية نفس، الفصل الحادي عشر"],
["المحبة تُكافأ بالمحبة وحدها.","القديسة تريزا الطفل يسوع","١٨٧٣-١٨٩٧","حكاية نفس، الفصل الحادي عشر"],
["هو لا يدعو المستحقين، بل من يريد هو.","القديسة تريزا الطفل يسوع","١٨٧٣-١٨٩٧","حكاية نفس، الفصل الخامس"],
["مهمتي أن أُحبّ الله كما أحبّه، وأن أعلّم النفوس طريقي الصغير.","القديسة تريزا الطفل يسوع","١٨٧٣-١٨٩٧","حكاية نفس، الفصل الأخير"],
["متأخرًا أحببتك، يا جمالًا قديمًا وحديثًا في آن.","القديس أوغسطينوس أسقف هيبو","٣٥٤-٤٣٠","الاعترافات ١٠:٢٧"],
["كنتَ في داخلي وأنا في الخارج، وهناك كنت أطلبك.","القديس أوغسطينوس أسقف هيبو","٣٥٤-٤٣٠","الاعترافات ١٠:٢٧"],
["كنتَ معي وأنا لم أكن معك.","القديس أوغسطينوس أسقف هيبو","٣٥٤-٤٣٠","الاعترافات ١٠:٢٧"],
["عرّفني بك، يا من تعرفني؛ عرّفني بك كما أُعرف.","القديس أوغسطينوس أسقف هيبو","٣٥٤-٤٣٠","الاعترافات ١٠:١"],
["ضربتَ قلبي بكلمتك، فأحببتك.","القديس أوغسطينوس أسقف هيبو","٣٥٤-٤٣٠","الاعترافات ١٠:٦"],
["سألتُ الأرض فأجابت: لستُ هو.","القديس أوغسطينوس أسقف هيبو","٣٥٤-٤٣٠","الاعترافات ١٠:٦"],
["لتحلّ محبتك في عظامي، ولتقُل: من مثلك يا رب؟","القديس أوغسطينوس أسقف هيبو","٣٥٤-٤٣٠","الاعترافات ٨:١"],
["حكيمٌ من يعرف كيف يسكت.","القديس أمبروسيوس أسقف ميلانو","٣٤٠-٣٩٧","واجبات رجال الدين، الكتاب الأول"],
["قلّما يسكت أحد حتى وهو يتكلم بما لا ينفعه.","القديس أمبروسيوس أسقف ميلانو","٣٤٠-٣٩٧","واجبات رجال الدين، الكتاب الأول"],
["شرٌّ عظيم أن يُدان الإنسان من فمه.","القديس أمبروسيوس أسقف ميلانو","٣٤٠-٣٩٧","واجبات رجال الدين، الكتاب الأول"],
["الكلمات المتعجّلة أسوأ من الكلام الباطل.","القديس أمبروسيوس أسقف ميلانو","٣٤٠-٣٩٧","واجبات رجال الدين، الكتاب الأول"],
["لنحفظ قلوبنا، ولنحفظ أفواهنا.","القديس أمبروسيوس أسقف ميلانو","٣٤٠-٣٩٧","واجبات رجال الدين، الكتاب الأول"],
["من يبني أعلى يسقط أعظم؛ وبلا حماية الإيمان لا تقوم الأعمال الصالحة.","القديس أمبروسيوس أسقف ميلانو","٣٤٠-٣٩٧","واجبات رجال الدين، الكتاب الثاني"],
["خير أن تكون غنيًا للآخرين لا لنفسك.","القديس أمبروسيوس أسقف ميلانو","٣٤٠-٣٩٧","واجبات رجال الدين، الكتاب الثاني"]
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
var SQF='system-ui,-apple-system,"Segoe UI",Tahoma,Arial,sans-serif';
function sqWrap(g,t,maxW){var w=String(t).split(" "),out=[],cur="";for(var i=0;i<w.length;i++){var test=cur?cur+" "+w[i]:w[i];if(g.measureText(test).width>maxW&&cur){out.push(cur);cur=w[i]}else cur=test}if(cur)out.push(cur);return out}
function sqCardCanvas(i){
var q=Q[i]||Q[0],W=1080,H=1350,c=document.createElement("canvas");c.width=W;c.height=H;
var g=c.getContext("2d");
g.fillStyle="#FFF8E6";g.fillRect(0,0,W,H);
g.fillStyle="#6b1f2a";g.fillRect(0,0,W,160);
g.fillStyle="#e3c777";g.fillRect(0,160,W,7);
g.textAlign="center";g.textBaseline="middle";try{g.direction="rtl"}catch(e){}
g.fillStyle="#FFFFFF";g.font="700 40px "+SQF;
g.fillText("كنيسة مارجرجس للأقباط الكاثوليك بجهينة",W/2,80);
g.fillStyle="#8a6a2f";g.font="600 34px "+SQF;
g.fillText("قَوْلُ قِدِّيسِ اليَوْم",W/2,258);
var txt="«"+q[0]+"»",size=66,lines=[];
while(size>=34){g.font="700 "+size+"px "+SQF;lines=sqWrap(g,txt,W-150);if(lines.length*size*1.75<=640)break;size-=4}
var lh=size*1.75,blockH=lines.length*lh,y0=350+(640-blockH)/2+size*0.55;
g.fillStyle="#6b1f2a";for(var k=0;k<lines.length;k++)g.fillText(lines[k],W/2,y0+k*lh);
g.fillStyle="#6b1f2a";g.font="700 50px "+SQF;g.fillText(q[1],W/2,1042);
if(q[2]){g.fillStyle="#8a6a2f";g.font="600 34px "+SQF;try{g.direction="ltr"}catch(e){};g.fillText(q[2],W/2,1102);try{g.direction="rtl"}catch(e){}}

g.fillStyle="#e3c777";g.fillRect(120,1212,W-240,3);
g.fillStyle="#8a7a72";g.font="600 30px "+SQF;
g.fillText("تطبيق كنيسة مارجرجس للأقباط الكاثوليك بجهينة",W/2,1264);
return c}
function sqBtn(t,bg,fg){return '<button style="background:'+bg+';color:'+fg+';border:0;border-radius:999px;padding:13px 22px;font-size:16px;font-weight:700;font-family:inherit">'+t+'</button>'}
function sqPreview(i){
var c=sqCardCanvas(i),url=sqBlobURL(i);
var old=document.getElementById("sqPrev");if(old){try{old.remove()}catch(e){}}
var d=document.createElement("div");d.id="sqPrev";
d.style.cssText="position:fixed;inset:0;z-index:1200;background:rgba(24,14,10,.86);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:16px;direction:rtl";
d.innerHTML='<img id="sqImg" src="'+url+'" style="max-width:100%;max-height:64vh;border-radius:14px;box-shadow:0 12px 34px rgba(0,0,0,.5);-webkit-touch-callout:default">'+
'<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">'+
sqBtn("مشاركة الصورة","#e3c777","#4a2118")+sqBtn("حفظ الصورة","#fff8e6","#6b1f2a")+sqBtn("إغلاق","#6b1f2a","#fff8e6")+'</div>'+
'<div style="color:#f6ead2;font-size:13px;font-family:inherit;max-width:520px;text-align:center;line-height:1.7">لو جهازك مش بيدعم مشاركة الصور، اضغط «حفظ الصورة» وهتلاقيها في الاستوديو.</div>';
document.body.appendChild(d);
var b=d.getElementsByTagName("button");
b[0].onclick=function(){sqShareImg(i)};
b[1].onclick=function(){sqSaveImg(i)};
b[2].onclick=function(){try{d.remove()}catch(e){}};
return d}
function sqBlob(i){
var d=sqCardCanvas(i).toDataURL("image/png").split(",")[1],bin=atob(d),arr=new Uint8Array(bin.length);
for(var k=0;k<bin.length;k++)arr[k]=bin.charCodeAt(k);
return new Blob([arr],{type:"image/png"})}
function sqBlobURL(i){try{return URL.createObjectURL(sqBlob(i))}catch(e){return sqCardCanvas(i).toDataURL("image/png")}}
function sqSaveHelp(){
var d=document.getElementById("sqPrev");if(!d)return;
var n=document.getElementById("sqHelp");if(n){try{n.remove()}catch(e){}}
var h=document.createElement("div");h.id="sqHelp";
h.style.cssText="position:fixed;left:12px;right:12px;bottom:14px;z-index:1300;background:#fff8e6;color:#4a2118;border-radius:16px;padding:14px 16px;font-family:inherit;font-size:14px;line-height:1.8;direction:rtl;box-shadow:0 8px 26px rgba(0,0,0,.4)";
h.innerHTML='<b>لو الصورة مش في الاستوديو:</b> اضغط مطوّل بإصبعك على الصورة فوق، واختار «تنزيل الصورة» أو «حفظ الصورة».<br><button id="sqHelpOk" style="margin-top:8px;background:#6b1f2a;color:#fff8e6;border:0;border-radius:999px;padding:9px 18px;font-size:14px;font-weight:700;font-family:inherit">تمام</button>';
document.body.appendChild(h);
document.getElementById("sqHelpOk").onclick=function(){try{h.remove()}catch(e){}}}
function sqSaveImg(i){
var N=window.Native,tried=false;
if(N){try{if(typeof N.saveImage==="function"){N.saveImage(sqCardCanvas(i).toDataURL("image/png"));tried=true}
else if(typeof N.savePhoto==="function"){N.savePhoto(sqCardCanvas(i).toDataURL("image/png"));tried=true}}catch(e){}}
try{
var url=sqBlobURL(i),a=document.createElement("a");
a.href=url;a.download="saint-quote.png";a.rel="noopener";a.style.cssText="position:fixed;left:-9999px";
document.body.appendChild(a);
try{a.click()}catch(e){}
setTimeout(function(){try{a.remove()}catch(e){}},6000);
if(!tried)sqNote("الصورة اتنزّلت — لو مش لاقيها في الاستوديو اتبع التعليمات");
sqSaveHelp()
}catch(e){sqSaveHelp()}}
function sqShareImg(i){
var c=sqCardCanvas(i),txt=sqQuoteText(i),N=window.Native;
if(N&&typeof N.shareImage==="function"){try{N.shareImage(c.toDataURL("image/png"),txt);return}catch(e){}}
function fallback(){sqSaveImg(i);sqCopy(txt);sqNote("جهازك مش بيدعم مشاركة الصور — الصورة اتحفظت والكلام اتنسخ")}
try{
var b=sqBlob(i),f=null;
try{f=new File([b],"saint-quote.png",{type:"image/png"})}catch(e){f=null}
if(f&&navigator.canShare&&navigator.share){
var ok=false;try{ok=navigator.canShare({files:[f]})}catch(e){ok=false}
if(ok){navigator.share({files:[f],text:txt}).catch(function(){});return}}
fallback()}
catch(e){fallback()}}
function sqShare(i){sqPreview(i)}
window.sqRaw=sqRaw;window.sqShare=sqShare;window.sqQuoteText=sqQuoteText;window.sqPreview=sqPreview;window.sqCardCanvas=sqCardCanvas;window.sqShareImg=sqShareImg;window.sqSaveImg=sqSaveImg;
window.sqToday=today;window.sqAll=all;window.sqOne=one;window.sqRand=rand;
})();
