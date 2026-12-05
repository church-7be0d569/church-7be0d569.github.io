/* ركن المسابقات + مسابقة العقيدة (شكل من سيربح المليون). مقترح، مش منشور. */
(function(){
if(window.__doq1)return;window.__doq1=1;
function E(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}
var CSS='#doq{background:radial-gradient(120% 90% at 50% 0%,#1b3570 0%,#0d1b3d 45%,#070d1f 100%);min-height:100vh;height:auto;max-height:none;overflow:visible;box-sizing:border-box;display:flex;flex-direction:column;padding:4px 14px 110px;color:#fff;margin:-12px;direction:rtl;font-family:inherit}'
+'#doq .dtop{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}'
+'#doq .dback{background:rgba(255,255,255,.08);border:1px solid rgba(212,175,55,.45);color:#f3e3b3;border-radius:12px;padding:7px 12px;font-size:14px}'
+'#doq .dttl{font-size:14px;color:#d4af37;font-weight:700}'
+'#doq .dq{background:linear-gradient(180deg,#12224d,#0b1734);border:2px solid #d4af37;border-radius:18px;padding:16px;box-shadow:0 0 24px rgba(212,175,55,.18);display:flex;flex-direction:column;flex:0 0 auto;min-height:190px;height:auto}'
+'#doq .dnum{font-size:11.5px;color:#9fb2d8;margin-bottom:6px}'
+'#doq .dtx{font-size:20px;line-height:1.55;font-weight:700;margin:auto 0}'
+'#doq .dtm{display:flex;align-items:center;gap:8px;padding-top:12px}'
+'#doq .dtr{flex:1;height:7px;border-radius:6px;background:rgba(255,255,255,.12);overflow:hidden}'
+'#doq .df{height:100%;width:100%;background:linear-gradient(90deg,#d4af37,#f0d68a);border-radius:6px;transition:width .1s linear}'
+'#doq .dn{flex:0 0 26px;height:26px;border-radius:50%;border:1.5px solid rgba(212,175,55,.75);color:#ffe9a8;font-size:13px;display:flex;align-items:center;justify-content:center;font-weight:700}'+'#doq .dn.red{border-color:#ff5a52;color:#ffd7d3;background:rgba(255,90,82,.22);box-shadow:0 0 10px rgba(255,90,82,.45)}'
+'#doq .dl{font-size:12px;color:#9fb2d8}'
+'#doq .dops{display:flex;flex-direction:column;justify-content:space-between;gap:10px;margin-top:12px;flex:1 1 auto;min-height:0}'
+'#doq .dop{display:flex;align-items:center;gap:8px;background:linear-gradient(180deg,#16295c,#0e1c3f);border:1.5px solid #3a5590;border-radius:14px;padding:11px 10px;font-size:14px;line-height:1.4;min-height:58px;flex:0 0 auto;color:#fff;text-align:right}'
+'#doq .dop b{flex:0 0 25px;height:25px;border-radius:50%;background:#d4af37;color:#0a1024;display:flex;align-items:center;justify-content:center;font-size:13px}'
+'#doq .dop.ok{border-color:#2fa85a;background:linear-gradient(180deg,#12502c,#0b3a1f)}'
+'#doq .dop.bad{border-color:#b8433f;background:linear-gradient(180deg,#5a1a18,#3a0f0e)}'
+'#doq .dop.off{opacity:.25}'
+'#doq .dpct{font-size:12px;color:#ffe9a8;margin-right:auto}'
+'#doq .dstrip{display:flex;gap:6px;margin-top:12px}'
+'#doq .dseg{flex:1;height:36px;border-radius:9px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);display:flex;align-items:center;justify-content:center;font-size:12px;color:#8fa1c7}'
+'#doq .dseg.done{background:linear-gradient(180deg,#1d6b3a,#0f4a28);border-color:#2fa85a;color:#c9f5d6}'
+'#doq .dseg.bad{background:linear-gradient(180deg,#a8283a,#6d1420);border:1.5px solid #ff9b9b;color:#fff0f0;font-weight:800}'
+'#doq .dseg.cur{background:linear-gradient(180deg,#d4af37,#a8842a);border-color:#ffe9a8;color:#1a1206;font-weight:800}'
+'#doq .dinfo{margin-top:8px;font-size:12px;color:#9fb2d8;text-align:center}'
+'#doq .dsrc{margin-top:10px;background:rgba(212,175,55,.1);border:1px dashed rgba(212,175,55,.6);border-radius:14px;padding:11px 12px;font-size:13.5px;line-height:1.6;color:#ffeec2}'
+'#doq .dsrc b{color:#ffd66b}'
+'#doq .dnext{margin-top:10px;width:100%;padding:14px;border-radius:14px;border:1px solid #d4af37;background:linear-gradient(180deg,#d4af37,#a8842a);color:#1a1206;font-weight:800;font-size:17px}'
+'#doq .dll{display:flex;gap:8px;margin-top:10px}'
+'#doq .dll button{flex:1;padding:11px 6px;border-radius:12px;border:1.5px solid rgba(212,175,55,.9);background:rgba(212,175,55,.18);color:#ffe9a8;font-size:14px;font-weight:800;letter-spacing:.2px}'
+'#doq .dll button:disabled{opacity:1;background:rgba(255,255,255,.08);border:1.5px dashed rgba(212,220,240,.55);color:#cfd9ee;text-decoration:line-through;text-decoration-thickness:1.5px;text-decoration-color:rgba(207,217,238,.85)}'
+'#doq .dfr{margin-top:10px;background:rgba(255,255,255,.06);border:1px solid rgba(212,175,55,.35);border-radius:14px;padding:11px;font-size:13.5px;line-height:1.6;color:#e8eefb}'
+'#doq .dfr b{color:#ffd66b}'
+'@media (max-height:820px){#doq{padding-bottom:145px}#doq .dtop{margin-bottom:6px}#doq .dq{min-height:170px}#doq .dtx{font-size:16px;line-height:1.45}#doq .dops{gap:7px;margin-top:8px}#doq .dop{font-size:13.5px;min-height:52px}#doq .dll{margin-top:7px}#doq .dll button{padding:9px 5px;font-size:13px;font-weight:800}#doq .dstrip{margin-top:7px}#doq .dseg{height:24px;font-size:10.5px}#doq .dinfo{font-size:11px;margin-top:5px}#doq .dsrc{font-size:11.5px;padding:7px 9px;margin-top:7px;line-height:1.5}#doq .dnext{padding:10px;font-size:14px;margin-top:7px}}'
+'@media (max-height:730px){#doq{padding-bottom:145px}#doq .dq{min-height:150px}#doq .dtx{font-size:15px}#doq .dops{gap:6px}#doq .dop{min-height:48px;font-size:13px}#doq .dinfo{display:none}#doq .dsrc{font-size:11px;padding:6px 8px}#doq .dnext{padding:9px;font-size:13.5px}}'
+'#corner{min-height:calc(100vh - 140px);background:#fff;padding-bottom:8px;display:flex;flex-direction:column;box-sizing:border-box}'
+'#corner .ct{display:flex;align-items:center;gap:14px;width:100%;text-align:right;background:#fff;border:1px solid #e6dcc8;border-radius:18px;padding:20px 16px;margin-bottom:14px}'
+'#corner .ct .ic{flex:0 0 46px;height:46px;border-radius:14px;display:flex;align-items:center;justify-content:center;color:#fff;font-size:20px}'
+'#corner .ct b{display:block;font-size:19px;margin-bottom:3px}'
+'#corner .ct small{color:#7a6a64;font-size:13.5px}';
var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);

var POOL=[
 {q:"كم عدد أسرار الكنيسة الكاثوليكية؟",o:["خمسة أسرار","ستة أسرار","سبعة أسرار","اثنا عشر سرًا"],a:2,s:"تعليم الكنيسة الكاثوليكية، فقرة ١٢١٠"},
 {q:"إيه هو باب الأسرار كلها؟",o:["المعمودية","الميرون","التوبة","الكهنوت"],a:0,s:"تعليم الكنيسة الكاثوليكية، فقرة ١٢١٣"},
 {q:"المعمودية بتعمل إيه في الإنسان؟",o:["بتديه اسم جديد","بتخلّصه من الخطية وبتولده ابنًا لله","بتمنحه حق الزواج","بتخليه خادم في الكنيسة"],a:1,s:"تعليم الكنيسة الكاثوليكية، فقرة ١٢١٣"},
 {q:"في سر التوبة، مين مصدر الغفران؟",o:["الكاهن","المجتمع","الله أبو الرحمة والكاهن خادم الكنيسة","الإنسان نفسه"],a:2,s:"تعليم الكنيسة الكاثوليكية، فقرة ١٤٤٩"},
 {q:"في القربان المقدس، إيه اللي بيستقبله المؤمن؟",o:["رمز للخبز والخمر","جسد المسيح ودمه مع نفسه ولاهوته","خبز مبارك فقط","ذكرى رمزية"],a:1,s:"تعليم الكنيسة الكاثوليكية، فقرة ١٣٧٤"},
 {q:"يوم الأحد حل محل إيه في العبادة؟",o:["السبت","عيد الفصح","يوم الجمعة","مافيش يوم معين"],a:0,s:"تعليم الكنيسة الكاثوليكية، فقرة ٢١٧٥"},
 {q:"ليه مريم بتتسمى أم الله؟",o:["لأنها قديسة عظيمة","لأن اللي اتولد منها بالجسد هو ابن الله","لأنها أم الكنيسة فقط","لأنها عاشت بلا خطية"],a:1,s:"تعليم الكنيسة الكاثوليكية، فقرة ٤٩٥"},
 {q:"القديسون في السما بيعملوا إيه لأجلنا؟",o:["بيشفعوا فينا عند الآب","بيسمعوا اعترافاتنا","بيدوا الغفران","مايعملوش حاجة"],a:0,s:"تعليم الكنيسة الكاثوليكية، فقرة ٩٥٦"},
 {q:"سر مسحة المرضى لمين؟",o:["لكل المسيحيين كل يوم","للمرضى لتقويتهم وربطهم بآلام المسيح","للمتزوجين","للكهنة بس"],a:1,s:"تعليم الكنيسة الكاثوليكية، فقرة ١٤٩٩"},
 {q:"لما الشاب سأل يسوع إيه العمل اللي يعمله ليرث الحياة الأبدية، إيه اللي قاله له؟",o:["اصمت وصلِّ","إن أردت أن تدخل الحياة فاحفظ الوصايا","اتبعني حالًا وسيب كل حاجة","تصدّق بكل مالك"],a:1,s:"تعليم الكنيسة الكاثوليكية، فقرة ٢٠٥٢"},
 {q:"المسيحي بيتعمّد باسم مين؟",o:["باسم الآب والابن والروح القدس","باسم يسوع لوحده","باسم الآب بس","باسم الكنيسة وراعيها"],a:0,s:"تعليم الكنيسة الكاثوليكية، فقرة ٢٣٢"},
 {q:"الثالوث القدوس إيه؟",o:["تلات آلهة","إله واحد في تلاتة أقانيم","إله واحد بلا أقانيم","أقنوم واحد في تلات آلهة"],a:1,s:"تعليم الكنيسة الكاثوليكية، فقرة ٢٥٣"},
 {q:"ليه الله أرسل ابنه مولود من امرأة وتحت الشريعة؟",o:["عشان يفدي اللي تحت الشريعة وناخد التبنّي","عشان يتعلّم الشريعة","عشان يبني هيكل جديد","عشان يبقى ملك أرضي"],a:0,s:"تعليم الكنيسة الكاثوليكية، فقرة ٤٢٢"},
 {q:"المسيح بيحبنا بقلب إيه؟",o:["قلب رمزي","قلب بشري","قلب ملائكي","قلب خيالي"],a:1,s:"تعليم الكنيسة الكاثوليكية، فقرة ٤٧٨"},
 {q:"موت المسيح على الصليب هو إيه؟",o:["موت نبي عادي","رمز للفداء بس","ذبيحة الفصح وذبيحة العهد الجديد","عقوبة من الله عليه"],a:2,s:"تعليم الكنيسة الكاثوليكية، فقرة ٦١٣"},
 {q:"إيه تاج الحقائق في إيماننا بالمسيح؟",o:["معجزاته","قيامة المسيح","تعاليمه","ميلاده"],a:1,s:"تعليم الكنيسة الكاثوليكية، فقرة ٦٣٨"},
 {q:"قيامة المسيح بتأكد إيه؟",o:["نبوة بس","سلطته على المرض بس","كل أعماله وتعليمه","مافيش حاجة"],a:2,s:"تعليم الكنيسة الكاثوليكية، فقرة ٦٥١"},
 {q:"الكنيسة واحدة بسبب إيه؟",o:["لأن مصدرها الثالوث ومؤسسها المسيح","لأن كل الناس واحد","لأن اللغة واحدة","لأنها في بلد واحد"],a:0,s:"تعليم الكنيسة الكاثوليكية، فقرة ٨١٣"},
 {q:"بعد «الكنيسة الجامعة المقدسة» الإيمان الرسولي بيضيف إيه؟",o:["القيامة","المعمودية","شركة القديسين","الأسرار"],a:2,s:"تعليم الكنيسة الكاثوليكية، فقرة ٩٤٦"},
 {q:"الموت في تعليم الكنيسة إيه؟",o:["نهاية رحلة الإنسان على الأرض ووقت الرحمة","نهاية كل حاجة","عقوبة من غير رحمة","بداية حياة تانية على الأرض"],a:0,s:"تعليم الكنيسة الكاثوليكية، فقرة ١٠١٣"},
 {q:"الحساب الخاص بيحصل إمتى؟",o:["يوم القيامة بس","في لحظة الموت","بعد أربعين يوم","آخر السنة"],a:1,s:"تعليم الكنيسة الكاثوليكية، فقرة ١٠٢٢"},
 {q:"اللي بيموت في نعمة الله ولسه ما اتطهرش كامل، بيحصل له إيه؟",o:["مافيش أمل له","يرجع يعيش تاني","تطهير بعد الموت","يتحسب شهيد"],a:2,s:"تعليم الكنيسة الكاثوليكية، فقرة ١٠٣٠"},
 {q:"الأسرار السبعة إيه؟",o:["المعمودية والميرون والقربان والتوبة ومسحة المرضى والكهنوت والزواج","المعمودية والقربان والتوبة بس","المعمودية والميرون والكهنوت والزواج بس","سبعة أسرار كلها للشفاء"],a:0,s:"تعليم الكنيسة الكاثوليكية، فقرة ١١١٣"},
 {q:"الغرض من الأسرار إيه؟",o:["تعليم الناس بس","تقديس الناس وبناء جسد المسيح وتمجيد الله","تسجيل الأسماء","جمع التبرعات"],a:1,s:"تعليم الكنيسة الكاثوليكية، فقرة ١١٢٣"},
 {q:"المعمودية ضرورية لإيه؟",o:["للدخول الكنيسة بس","للزواج","للخلاص","للكهنوت"],a:2,s:"تعليم الكنيسة الكاثوليكية، فقرة ١٢٥٧"},
 {q:"المعمودية بتغفر إيه؟",o:["الخطايا الشخصية بس","الخطية الأصلية والخطايا الشخصية وكل عقوبة الخطية","الخطية الأصلية بس","مافيش خطايا بتتغفر"],a:1,s:"تعليم الكنيسة الكاثوليكية، فقرة ١٢٦٣"},
 {q:"الأسرار اللي بتبدأ بيها الحياة المسيحية إيه؟",o:["المعمودية والتوبة","القربان والزواج","الميرون والكهنوت","المعمودية والميرون والقربان"],a:3,s:"تعليم الكنيسة الكاثوليكية، فقرة ١٢٨٥"},
 {q:"المسيح حاضر في الكنيسة إزاي؟",o:["في القربان بس","في الكلام بس","بطرق كتير وأعظمها حضوره في القربان","حضور روحي بلا أسرار"],a:2,s:"تعليم الكنيسة الكاثوليكية، فقرة ١٣٧٣"},
 {q:"الشركة في جسد المسيح القائم بتعمل إيه في حياة النعمة؟",o:["بتوقفها","بتحفظها وبتنمّيها وبتجدّدها","رمز ليها بس","مافيش علاقة بينهم"],a:1,s:"تعليم الكنيسة الكاثوليكية، فقرة ١٣٩٢"},
 {q:"سر التوبة بيدّي إيه؟",o:["راحة نفسية بس","مغفرة من غير مصالحة","مافيش مغفرة","مغفرة من رحمة الله ومصالحة مع الكنيسة"],a:3,s:"تعليم الكنيسة الكاثوليكية، فقرة ١٤٢٢"},
 {q:"مين بيكمّل خدمة المصالحة اللي سلّمها المسيح للرسل؟",o:["الأساقفة والكهنة","الشمامسة بس","الشعب كله","القديسين في السما"],a:0,s:"تعليم الكنيسة الكاثوليكية، فقرة ١٤٦١"},
 {q:"سر الكهنوت بيكمّل إيه؟",o:["عمل الشمامسة بس","رسالة المسيح اللي سلّمها للرسل","الوعظ بس","إدارة الكنيسة"],a:1,s:"تعليم الكنيسة الكاثوليكية، فقرة ١٥٣٦"},
 {q:"درجات الكهنوت إيه؟",o:["قس وشماس بس","أسقف بس","أسقف وقس وشماس","راهب وراهبة"],a:2,s:"تعليم الكنيسة الكاثوليكية، فقرة ١٥٥٤"},
 {q:"الزواج المسيحي موجّه لإيه؟",o:["المصلحة المادية بس","خير الزوجين وإنجاب الأولاد وتربيتهم","القرابة بس","مافيش هدف محدد"],a:1,s:"تعليم الكنيسة الكاثوليكية، فقرة ١٦٠١"},
 {q:"مين المسؤول الأول عن تربية الأولاد؟",o:["الوالدين","المدرسة","الأصدقاء","الإعلام"],a:0,s:"تعليم الكنيسة الكاثوليكية، فقرة ٢٢٢٣"},
 {q:"أول حاجة في عبادة الله إيه؟",o:["الصوم","الصدقة","السجود لله","الحج"],a:2,s:"تعليم الكنيسة الكاثوليكية، فقرة ٢٠٩٦"},
 {q:"الوثنية معناها إيه؟",o:["عبادة الأصنام بس","تأليه اللي مش إله","عدم الصلاة","الشك في الإيمان"],a:1,s:"تعليم الكنيسة الكاثوليكية، فقرة ٢١١٣"},
 {q:"تكريم الأيقونات بيعارض الوصية الأولى؟",o:["أيوه بيعارضها","الأيقونات بتتعبد","لا، لأن الكرامة اللي للصورة بترجع لأصلها","مافيش تكريم في الكنيسة"],a:2,s:"تعليم الكنيسة الكاثوليكية، فقرة ٢١٣٢"},
 {q:"المؤمن ملزم بإيه يوم الأحد وأيام الواجب؟",o:["الصوم الكبير","زيارة المقابر","مافيش التزام","المشاركة في القربان"],a:3,s:"تعليم الكنيسة الكاثوليكية، فقرة ٢١٨١"},
 {q:"الخلية الأولى للحياة الاجتماعية إيه؟",o:["الأسرة","المدرسة","الدولة","الكنيسة"],a:0,s:"تعليم الكنيسة الكاثوليكية، فقرة ٢٢٠٧"},
 {q:"الخصوبة في الزواج إيه؟",o:["حاجة ثانوية","عطية وهدف للزواج","مافيش علاقة بالزواج","اختيار بلا معنى"],a:1,s:"تعليم الكنيسة الكاثوليكية، فقرة ٢٣٦٦"},
 {q:"الوصية السابعة بتأمر بإيه؟",o:["الصمت","الزهد بس","العدل والمحبة في التعامل مع أملاك الآخرين","مافيش حكم فيها"],a:2,s:"تعليم الكنيسة الكاثوليكية، فقرة ٢٤٠١"},
 {q:"محبة الكنيسة للفقراء إيه؟",o:["حاجة جديدة","عمل اجتماعي بس","مافيش وصية بيها","جزء من تقليدها الدائم"],a:3,s:"تعليم الكنيسة الكاثوليكية، فقرة ٢٤٤٤"},
 {q:"الوصية الثامنة بتمنع إيه؟",o:["تشويه الحق في التعامل مع الناس","الغضب بس","الشهوة","السرقة"],a:0,s:"تعليم الكنيسة الكاثوليكية، فقرة ٢٤٦٤"},
 {q:"الصلاة إيه؟",o:["كلام محفوظ بس","رفع العقل والقلب لله أو طلب الخيرات","واجب في الكنيسة بس","طلب بس"],a:1,s:"تعليم الكنيسة الكاثوليكية، فقرة ٢٥٥٩"},
 {q:"مين النموذج الكامل للصلاة في العهد الجديد؟",o:["صلاة الرسل","صلاة القديسين","صلاة المسيح للآب","صلاة الشعب"],a:2,s:"تعليم الكنيسة الكاثوليكية، فقرة ٢٦٢٠"},
 {q:"الشفاعة إيه؟",o:["صلاة شكر","صلاة تسبيح","صلاة صمت","صلاة طلب بتخلينا نصلي زي المسيح لأجل الآخرين"],a:3,s:"تعليم الكنيسة الكاثوليكية، فقرة ٢٦٣٤"},
 {q:"مصادر الصلاة إيه؟",o:["كلمة الله وصلوات الكنيسة وفضائل الإيمان والرجاء والمحبة","الكتاب بس","صلوات الكنيسة بس","الوجدان بس"],a:0,s:"تعليم الكنيسة الكاثوليكية، فقرة ٢٦٦٢"},
 {q:"الصلاة عطية نعمة واستجابة منّا، وبتفترض إيه؟",o:["مافيش جهد","فلوس","جهد","معرفة كبيرة"],a:2,s:"تعليم الكنيسة الكاثوليكية، فقرة ٢٧٢٥"},
 {q:"الصلاة الربانية إيه؟",o:["صلاة للرهبان بس","صلاة للأطفال","صلاة الصوم","صلاة الكنيسة بامتياز"],a:3,s:"تعليم الكنيسة الكاثوليكية، فقرة ٢٧٧٦"},
 {q:"الكنيسة القبطية الكاثوليكية بتستخدم طقس إيه؟",o:["الطقس اللاتيني","الطقس البيزنطي","الطقس القبطي","الطقس الماروني"],a:2,s:"تعليم الكنيسة الكاثوليكية، فقرة ١٢٠٣"},
  {q:"الكنائس الكاثوليكية الشرقية متحدة اتحاد كامل مع مين؟",o:["مع كنيسة القسطنطينية","مع كنيسة روما والبابا","مع الكنيسة القبطية الأرثوذكسية","مستقلة تمامًا"],a:1,s:"مرسوم الكنائس الشرقية الكاثوليكية، فقرة ٣"},
 {q:"الكنائس الشرقية والغربية في الكنيسة الكاثوليكية إيه؟",o:["الشرقية أعلى","الغربية أعلى","متساوية في الكرامة","مافيش شركة بينهم"],a:2,s:"مرسوم الكنائس الشرقية الكاثوليكية، فقرة ٣"},
 {q:"الكنائس اللي ليها طقوس مختلفة بتحتفظ بإيه؟",o:["بتقاليدها كاملة","بلا حاجة","بالطقس اللاتيني بس","بلغة واحدة"],a:0,s:"مرسوم الكنائس الشرقية الكاثوليكية، فقرة ٢"},
  {q:"علامات الكنيسة الأربعة إيه؟",o:["واحدة ومقدسة وجامعة ورسولية","كبيرة وقديمة وجميلة وقوية","واحدة وطنية وشعبية ورسولية","مقدسة وصامتة وفقيرة ومتواضعة"],a:0,s:"تعليم الكنيسة الكاثوليكية، فقرة ٨١١"},
 {q:"كلمة «كاثوليكي» معناها إيه؟",o:["روماني","جامعي شامل","قديم","شرقي"],a:1,s:"تعليم الكنيسة الكاثوليكية، فقرة ٨٣٠"},
 {q:"الإيبارشية (الأبرشية) إيه؟",o:["المؤمنين في منطقة معينة مع أسقفهم","مبنى الكنيسة","لجنة إدارة","مجموعة رهبان"],a:0,s:"تعليم الكنيسة الكاثوليكية، فقرة ٨٣٣"},
 {q:"البابا إيه في الكنيسة؟",o:["أسقف روما وخليفة بطرس وأساس وحدة الأساقفة والمؤمنين","رئيس دولة بس","أكبر كاهن في العالم","منصب إداري بلا سلطة روحية"],a:0,s:"تعليم الكنيسة الكاثوليكية، فقرة ٨٨٢"},
 {q:"الأسقف في أبرشيته إيه؟",o:["اللي بيحافظ على وحدتها","نائب البابا بس","مدير مالي","معلم بس"],a:0,s:"تعليم الكنيسة الكاثوليكية، فقرة ٨٨٦"},
 {q:"مين العلمانيين في الكنيسة؟",o:["الرهبان بس","كل المؤمنين ما عدا اللي في الكهنوت والرهبنة","الكهنة بس","الشمامسة بس"],a:1,s:"تعليم الكنيسة الكاثوليكية، فقرة ٨٩٧"},
 {q:"شركة القديسين بتضم مين؟",o:["القديسين في السما بس","المؤمنين على الأرض بس","المؤمنين على الأرض واللي بيتطهروا بعد الموت واللي في المجد","الكهنة بس"],a:2,s:"تعليم الكنيسة الكاثوليكية، فقرة ٩٦٢"},
 {q:"أول وصية من وصايا الكنيسة بتطلب إيه؟",o:["حضور القداس الأحد وأيام الواجب والراحة من الأعمال","الصوم الكبير","زيارة الأماكن المقدسة","الصدقة كل أسبوع"],a:0,s:"تعليم الكنيسة الكاثوليكية، فقرة ٢٠٤٢"},
 {q:"الوصية الرابعة من وصايا الكنيسة بتطلب إيه؟",o:["الصمت في الكنيسة","الصوم والانقطاع في الأيام اللي بتعينها الكنيسة","الحج كل سنة","قراءة الكتاب كله"],a:1,s:"تعليم الكنيسة الكاثوليكية، فقرة ٢٠٤٣"},
 {q:"مين رأس اجتماع القداس؟",o:["المسيح نفسه","الكاهن لوحده","الشعب","المرتل"],a:0,s:"تعليم الكنيسة الكاثوليكية، فقرة ١٣٤٨"},
 {q:"القداس بيتكون من كام قسم كبير؟",o:["قسمين: جزء الكلمة وجزء القربان","تلاتة: صلاة وعظة وتوزيع","قسم واحد بس","أربعة أقسام"],a:0,s:"تعليم الكنيسة الكاثوليكية، فقرة ١٣٤٦"},
 {q:"قلب القداس وذروته إيه؟",o:["القراءة الأولى","صلاة الشكر والتقديس","التوزيع","الترنيمة الأخيرة"],a:1,s:"تعليم الكنيسة الكاثوليكية، فقرة ١٣٥٢"},
 {q:"في القداس، الجزء اللي بنفتكر فيه آلام المسيح وقيامته ومجيئه التاني إيه؟",o:["التذكار","القراءة الأولى","الوعظة","صلاة السلام"],a:0,s:"تعليم الكنيسة الكاثوليكية، فقرة ١٣٥٤"},
 {q:"إيه «عيد الأعياد» في الكنيسة؟",o:["عيد الميلاد","عيد القيامة","عيد الغطاس","عيد مارجرجس"],a:1,s:"تعليم الكنيسة الكاثوليكية، فقرة ١١٦٩"},
 {q:"سنة الكنيسة بتبدأ منين وبتدور حول إيه؟",o:["من عيد الميلاد وحول ميلاده","من أيام الآلام والقيامة وحول قيامة المسيح","من الصوم الكبير وحول التوبة","من عيد الغطاس وحول المعمودية"],a:1,s:"تعليم الكنيسة الكاثوليكية، فقرة ١١٦٨"},
 {q:"لما الكنيسة بتعمل تذكار للقديسين، بتعلن إيه؟",o:["إن قيامة المسيح بتظهر في القديسين اللي اتألموا واتمجدوا معاه","بتغيّر موضوع الصلاة","بيأجل الأعياد","مافيش معنى له"],a:0,s:"تعليم الكنيسة الكاثوليكية، فقرة ١١٧٣"},
 {q:"يوم الأحد إيه؟",o:["يوم الراحة بس","يوم الرب وأهم يوم لاجتماع الكنيسة","يوم الصوم","يوم العظة بس"],a:1,s:"تعليم الكنيسة الكاثوليكية، فقرة ١١٩٣"},
 {q:"تعدّد الطقوس في الكنيسة بيعبّر عن إيه؟",o:["تفرّق","غنى سر المسيح في ثقافات مختلفة","ضعف الإيمان","رغبة الناس بس"],a:1,s:"تعليم الكنيسة الكاثوليكية، فقرة ١٢٠١"},
 {q:"الطقوس الموجودة في الكنيسة الكاثوليكية إيه؟",o:["اللاتيني وطقوس الكنايس الشرقية زي القبطي","القبطي بس","اللاتيني بس","اليوناني بس"],a:0,s:"تعليم الكنيسة الكاثوليكية، فقرة ١٢٠٣"},
 {q:"كل الكنائس في العالم بتحتفل بإيه في صلواتها؟",o:["نفس قيامة المسيح في كل مكان","طقوس مختلفة تمامًا","ذكريات محلية بس","مافيش حاجة مشتركة"],a:0,s:"تعليم الكنيسة الكاثوليكية، فقرة ١٢٠٠"},
 {q:"يوم الأحد وأيام الواجب المفروض نبعد عن إيه؟",o:["عن الشغل والأنشطة اللي تمنعنا من العبادة وفرح يوم الرب","عن الأكل","عن الكلام","عن زيارة الأهل"],a:0,s:"تعليم الكنيسة الكاثوليكية، فقرة ٢١٨٥"}
];
var Q=[];
/* draw 10 at random from the pool; a question is not repeated until the pool runs out */
function used(){try{var u=JSON.parse(localStorage.getItem('doq_used_v1')||'[]');return Array.isArray(u)?u:[]}catch(e){return []}}
function saveUsed(u){try{localStorage.setItem('doq_used_v1',JSON.stringify(u))}catch(e){}}
function draw(){
 var u=used(),idx=[],i;
 for(i=0;i<POOL.length;i++)if(u.indexOf(i)<0)idx.push(i);
 if(idx.length<10){u=[];idx=[];for(i=0;i<POOL.length;i++)idx.push(i)}
 for(i=idx.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=idx[i];idx[i]=idx[j];idx[j]=t}
 var pick=idx.slice(0,10);
 saveUsed(u.concat(pick));
 var out=[];
 for(i=0;i<pick.length;i++){
  var q0=POOL[pick[i]],ord=[0,1,2,3],j,t2,k;
  for(j=3;j>0;j--){k=Math.floor(Math.random()*(j+1));t2=ord[j];ord[j]=ord[k];ord[k]=t2}
  var o2=[],a2=0;
  for(j=0;j<4;j++){o2.push(q0.o[ord[j]]);if(ord[j]===q0.a)a2=j}
  out.push({q:q0.q,o:o2,a:a2,s:q0.s});
 }
 return out;
}
var LET=["أ","ب","ج","د"];
var FRD={0:"frd_a",1:"frd_b",2:"frd_j",3:"frd_d",u:"frd_u"};var FA=null;
function frSrc(n){var ok=false;try{var t=document.createElement("audio");ok=!!(t.canPlayType&&t.canPlayType('audio/ogg; codecs="opus"'))}catch(e){}return n+(ok?".ogg":".m4a")}
var S={i:0,score:0,wrong:0,answered:false,chosen:-1,left:[true,true,true],pct:null,friend:"",res:[]};
var T=null,left_ms=0,LIM_MS=15000,lastSec=-1;
function ar(n){return String(n).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})}
function paint(h){el('<div id="doq">'+h+'</div>',"more");window.scrollTo(0,0)}
function strip(){var h='<div class="dstrip">';for(var k=0;k<10;k++){var c=k<S.i?(S.res[k]===1?'done':'bad'):(k===S.i?'cur':'');h+='<div class="dseg '+c+'">'+ar(k+1)+'</div>'}return h+'</div>'}
function opts(){
var x=Q[S.i],h='<div class="dops">';
for(var k=0;k<4;k++){
 var cls='dop',tag='';
 if(S.answered){if(k===x.a){cls+=' ok';tag=' ✓'}else if(k===S.chosen){cls+=' bad'}}
 if(S.off&&S.off.indexOf(k)>=0)cls+=' off';
 var pct=S.pct?'<span class="dpct">'+ar(S.pct[k])+'٪</span>':'';
 h+='<button type="button" class="'+cls+'" onclick="doqPick('+k+')" '+(S.answered?'disabled':'')+'><b>'+LET[k]+'</b><span>'+E(x.o[k])+tag+'</span>'+pct+'</button>';
}
return h+'</div>'}
function llbar(){var h='<div class="dll">';
h+='<button type="button" onclick="doqLL(0)" '+(S.left[0]&&!S.answered?'':'disabled')+'>٥٠:٥٠</button>';
h+='<button type="button" onclick="doqLL(1)" '+(S.left[1]&&!S.answered?'':'disabled')+'>الجمهور</button>';
h+='<button type="button" onclick="doqLL(2)" '+(S.left[2]&&!S.answered?'':'disabled')+'>صديق</button>';
return h+'</div>'}
function qscreen(){
var x=Q[S.i];
var h='<div class="dtop"><button class="dback" onclick="go(\'home\')">← الرئيسية</button><span class="dttl">مسابقة العقيدة</span></div>';
h+='<div class="dq"><div class="dnum">السؤال '+ar(S.i+1)+' من ١٠</div><div class="dtx">'+E(x.q)+'</div>';
var _sec=S.answered?Math.max(0,Math.ceil(left_ms/1000)):15;var _pct=S.answered?Math.max(0,Math.min(100,(left_ms/LIM_MS)*100)):100;
h+='<div class="dtm"><div class="dtr"><div class="df" id="dfill" style="width:'+_pct+'%"></div></div><div class="dn" id="dsec">'+ar(_sec)+'</div><div class="dl">ثانية</div></div></div>';
h+=opts()+llbar()+strip();
h+='<div class="dinfo">'+(S.answered?(S.chosen===x.a?'صح':'غلط'):'لسه ما جاوبتش')+' · المستوى '+ar(S.i+1)+' من ١٠</div>';
if(S.answered){h+='<div class="dsrc"><b>الإجابة الصح:</b> '+E(x.o[x.a])+'<br><b>المصدر:</b> '+E(x.s)+'</div>';
 h+='<button type="button" class="dnext" onclick="doqNext()">'+(S.i<9?'السؤال اللي بعده':'خلصت المسابقة')+'</button>'}
if(S.friend)h+='<div class="dfr"><b>الصديق:</b> '+E(S.friend)+'</div>';
if(!S.answered){left_ms=LIM_MS;lastSec=-1;}
paint(h);
if(!S.answered)startTimer()}
var AC=null;
function actx(){try{if(!AC){var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;AC=new C()}if(AC.state==='suspended'){try{AC.resume()}catch(e){}}return AC}catch(e){return null}}
function tick(sec){try{var a=actx();if(!a)return;var loud=sec<=5;var o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.value=loud?1040:740;o.connect(g);g.connect(a.destination);var t=a.currentTime,v=loud?0.085:0.028;g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(v,t+0.012);g.gain.exponentialRampToValueAtTime(0.0001,t+0.1);o.start(t);o.stop(t+0.13)}catch(e){}}
function startTimer(){
 stopTimer();
 T=setInterval(function(){
  left_ms-=100;
  if(left_ms<=0){stopTimer();doqTimeout();return}
  var f=document.getElementById('dfill'),n=document.getElementById('dsec');
  if(f)f.style.width=Math.max(0,(left_ms/LIM_MS)*100)+'%';
  var sec=Math.ceil(left_ms/1000);if(sec<1)sec=1;
  if(n){n.textContent=ar(sec);var cl=sec<=5?'dn red':'dn';if(n.className!==cl)n.className=cl}
  if(sec!==lastSec){lastSec=sec;tick(sec)}
 },100)}
function stopTimer(){if(T){clearInterval(T);T=null}}
function addPts(d){try{var v=(parseInt(localStorage.getItem("wq_pts")||"0",10)||0)+d;localStorage.setItem("wq_pts",String(v))}catch(e){}try{if(window.v44upd)v44upd()}catch(e){}}
function frPlay(k){
 var src=frSrc(FRD[k]||FRD.u);if(!src)return;
 try{
  stopTimer();
  var a=new Audio(src);FA=a;
  var done=function(){if(FA===a)FA=null;if(!S.answered)startTimer()};
  a.onended=done;a.onerror=done;
  var pr=a.play();
  if(pr&&pr.catch)pr.catch(function(){done()});
 }catch(e){if(!S.answered)startTimer()}
}
window.doqStart=function(){Q=draw();S={i:0,score:0,wrong:0,net:0,answered:false,chosen:-1,left:[true,true,true],pct:null,friend:"",off:null,res:[]};qscreen()};
window.doqPick=function(k){if(S.answered)return;stopTimer();S.answered=true;S.chosen=k;
 var bn=(S.i>=9),pp=bn?5:1,pm=bn?2:1;
 S.res[S.i]=(k===Q[S.i].a)?1:0;
 if(k===Q[S.i].a){S.score++;S.net+=pp;addPts(pp)}else{S.wrong++;S.net-=pm;addPts(-pm)}qscreen()};
function doqTimeout(){if(S.answered)return;S.answered=true;S.chosen=-1;S.res[S.i]=0;S.wrong++;var pm=(S.i>=9)?2:1;S.net-=pm;addPts(-pm);qscreen()}
window.doqNext=function(){stopTimer();if(S.i>=9){var h='<div class="dtop"><button class="dback" onclick="go(\'home\')">← الرئيسية</button><span class="dttl">مسابقة العقيدة</span></div>';
 h+='<div class="dq"><div class="dtx">خلصت المسابقة</div><div class="dinfo" style="margin-top:10px">صح: '+ar(S.score)+' · غلط: '+ar(S.wrong)+'</div><div class="dinfo" style="margin-top:6px;font-size:14px;color:#ffe9a8">نقاط المسابقة: '+ar(S.net>0?'+'+S.net:String(S.net))+'</div></div>';
 h+='<button type="button" class="dnext" onclick="doqStart()">ابدأ من جديد</button>';
 paint(h);return}
 S.i++;S.answered=false;S.chosen=-1;S.pct=null;S.friend="";S.off=null;qscreen()};
window.doqLL=function(n){if(S.answered||!S.left[n])return;
 if(n===0){var wrongs=[0,1,2,3].filter(function(k){return k!==Q[S.i].a});var drop=[];while(drop.length<2){var k=wrongs[Math.floor(Math.random()*wrongs.length)];if(drop.indexOf(k)<0)drop.push(k)}S.off=drop;S.left[0]=false;qscreen();return}
 if(n===1){var a=Q[S.i].a,p=[0,0,0,0],rest=[0,1,2,3].filter(function(k){return k!==a});var ra=55+Math.floor(Math.random()*25);p[a]=ra;var leftp=100-ra;var r1=Math.floor(leftp*(0.4+Math.random()*0.4));p[rest[0]]=r1;p[rest[1]]=leftp-r1;p[rest[2]]=0;S.pct=p;S.left[1]=false;qscreen();return}
 var lean=Math.random()<0.65?Q[S.i].a:[0,1,2,3].filter(function(k){return k!==Q[S.i].a})[Math.floor(Math.random()*3)];
 S.friend='أنا ميال ناحية ('+LET[lean]+'). شوف انت بقه.';S.left[2]=false;qscreen();frPlay(lean)};
window.quizcorner=function(){
 var h='<div id="corner"><button class="back" onclick="go(\'home\')">← الرئيسية</button><h2>ركن المسابقات</h2><p class="sub">اختار المسابقة اللي عايزها. كل واحدة لوحدها.</p>';
 h+='<button class="ct" onclick="quiz()"><div class="ic" style="background:linear-gradient(180deg,#c9a227,#9d7d1c)">🏆</div><div><b>مسابقة الكتاب المقدس</b><small>أسئلة من الكتاب المقدس بمستويات</small></div></button>';
 h+='<button class="ct" onclick="doqStart()"><div class="ic" style="background:linear-gradient(180deg,#2f57a8,#16306b);font-size:17px">✦</div><div><b>مسابقة العقيدة</b><small>أسئلة من تعليم الكنيسة الكاثوليكية</small></div></button>';
 h+='<div class="sub" style="margin-top:6px;background:#fff8e6;border:1px dashed #e0c98a;border-radius:14px;padding:12px;color:#7a5f22">كل سؤال في مسابقة العقيدة بيظهر معاه الإجابة الصح والمصدر، حتى لو الإجابة غلط.</div></div>';
 el(h,"more");window.scrollTo(0,0)};
function cornerTile(){
try{
 if(typeof cur!=="undefined"&&cur!=="home")return;
 var b=document.getElementById('body');if(!b)return;
 var t=b.querySelector('button[onclick="quiz()"]');if(!t)return;
 if(t.getAttribute('data-cnr')==="1")return;
 t.setAttribute('data-cnr','1');t.setAttribute('onclick','quizcorner()');
}catch(e){}}
window.cornerTile=cornerTile;
try{var _h=home;home=function(){_h.apply(this,arguments);try{cornerTile()}catch(e){}}}catch(e){}
try{var _t=0;new MutationObserver(function(){clearTimeout(_t);_t=setTimeout(function(){try{cornerTile()}catch(e){}},150)}).observe(document.getElementById('app')||document.body,{childList:true,subtree:true})}catch(e){}
try{document.addEventListener('DOMContentLoaded',function(){setTimeout(cornerTile,900)})}catch(e){}

/* v2: the home "المسابقة" tile and the menu item go through go('quiz'); route them to the corner too. */
try{var _go2=(typeof go==="function")?go:window.go;
if(typeof _go2==="function"){window.go=function(k){if(k==="quiz"){try{quizcorner();return}catch(e){}}return _go2.apply(this,arguments)};try{go=window.go}catch(e){}}
}catch(e){}

})();
