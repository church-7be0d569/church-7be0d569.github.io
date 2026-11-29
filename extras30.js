(function(){
var S30=document.createElement("style");S30.textContent=".a30in{width:100%;box-sizing:border-box;font:inherit;font-size:17px;padding:12px;border:2px solid #b08d57;border-radius:12px;margin:8px 0}.a30b{display:block;width:100%;box-sizing:border-box;font:inherit;font-weight:700;font-size:17px;padding:13px;border:0;border-radius:12px;background:#6b1f2a;color:#fff;margin:8px 0}.a30w{border:2px solid #c0392b;background:#fdecea;border-radius:12px;padding:12px;margin:10px 0;line-height:1.8}.a30s{font-size:13px;color:#7a6a55;margin-top:6px}.e30b{display:block;width:100%;box-sizing:border-box;font:inherit;font-weight:800;font-size:26px;padding:22px 12px;border:3px solid #3b1219;border-radius:18px;background:#fff7e0;color:#000;margin:14px 0;text-align:center}.e30b.r{background:#6b1f2a;color:#fff}body.eld30 #body{zoom:1.25}body.eld30,body.eld30 .tile{background:#fff!important;color:#000!important}body.eld30 .tile{border:2px solid #000!important}body.eld30 .sub,body.eld30 .tag,body.eld30 span{color:#222!important}";document.head.appendChild(S30);
var ST="ما,من,هو,هي,في,عن,هل,لماذا,كيف,ماذا,على,الى,إلى,ان,أن,او,أو,مع,هذا,هذه,يعني,ايه,إيه,انا,أنا,لي,لو,كل,بعد,قبل,يا,و,ب,ل,ك,بتاع,عايز,عاوز,اعرف,أعرف,اشرح,شرح,قولي".split(",");
function N(s){return _nz(s||"").replace(/[أإآ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/[؟?!،,.:؛()«»"]/g," ").replace(/\s+/g," ").trim()}
function T(s){return N(s).split(" ").map(function(w){return w.replace(/^(وال|بال|فال|لل|ال)/,"")}).filter(function(w){return w.length>1&&ST.indexOf(w)<0})}
var IDX=null;
function build(){IDX=[];var i;
try{WHY.forEach(function(c){c[1].forEach(function(x){IDX.push({q:x[0],a:x[1],s:"التعليم المسيحي للكنيسة الكاثوليكية، "+x[2]+" (إعادة صياغة)",x:x[3]||"",k:c[0]})})})}catch(e){}
try{ACAD.forEach(function(c){c[1].forEach(function(x){var m=(x[1]||"").match(/\(([^)]*التعليم[^)]*)\)/);IDX.push({q:x[0],a:(x[1]||"").replace(/\s*\([^)]*التعليم[^)]*\)/,""),s:m?m[1]:"موسوعة التطبيق المبسطة",x:"",k:c[0]})})})}catch(e){}
try{QA.forEach(function(x){IDX.push({q:x[0],a:x[1],s:"أسئلة وأجوبة التطبيق",x:"",k:"أساسيات"})})}catch(e){}
try{GLOS.forEach(function(x){IDX.push({q:"ما معنى "+x[0]+"؟",a:x[1],s:"قاموس التطبيق",x:"",k:"قاموس"})})}catch(e){}
try{FAITH.forEach(function(c){c[2].forEach(function(x){IDX.push({q:x[0],a:x[1],s:"اكتشف إيمانك (التطبيق)",x:"",k:c[0]})})})}catch(e){}
try{SAINTS.forEach(function(x){IDX.push({q:"القديس "+x[2],a:x[3],s:"سير القديسين (التطبيق)",x:"",k:"قديسون"})})}catch(e){}
try{ASK.forEach(function(x){IDX.push({q:x[0],a:x[3],s:"آيات من فان دايك",x:"",k:"مشاعر",kw:x[1],v:x[2]})})}catch(e){}
IDX.forEach(function(e){e.tq=T(e.q+" "+(e.kw||[]).join(" "));e.ta=T(e.a)})}
var SENS="طلاق,زواج ثان,اجهاض,انتحار,خطيه جسيمه,حرام,حلال,مغفره,اعتراف,بطلان,ميراث,تناول,ملحد,هرطق,زنا,مثليه,شذوذ,تحديد النسل,منع الحمل,الحاد,سحر,حسد,تحضير,وفاه,كاهن ضد,انشقاق,رسامه,زواج المطلق".split(",");
function sens(q){var n=N(q);return SENS.some(function(w){return n.indexOf(w)>=0})}
function search(q){if(!IDX)build();var tk=T(q);if(!tk.length)return[];var r=[];
IDX.forEach(function(e){var s=0;tk.forEach(function(w){var hq=e.tq.some(function(z){return z===w||(w.length>2&&(z.indexOf(w)===0||w.indexOf(z)===0&&z.length>2))});var ha=e.ta.some(function(z){return z===w||(w.length>3&&z.indexOf(w)===0)});if(hq)s+=3;else if(ha)s+=1});if(s>0)r.push({e:e,s:s/ (tk.length*3)+s/100})});
r.sort(function(a,b){return b.s-a.s});return r.filter(function(x){return x.s>=0.3}).slice(0,3)}
function verses(q){var tk=T(q).filter(function(w){return w.length>2});if(!tk.length)return[];var out=[];
try{for(var b=0;b<BIBLE.length&&out.length<6;b++){var ch=BIBLE[b].ch;for(var c=0;c<ch.length&&out.length<6;c++){var vv=BC(b,c);for(var v=0;v<vv.length;v++){var n=N(vv[v]);if(tk.every(function(w){return n.indexOf(w)>=0})){out.push([b,c,v]);if(out.length>=6)break}}}}}catch(e){}
return out}
function V(b,c,v){return "<div class=\"tile\"><p style=\"line-height:2\">"+BC(b,c)[v]+"</p><span>"+NAMES[b]+" "+(c+1)+": "+(v+1)+" · فان دايك، ملك عام</span></div>"}
window.asst30=function(){var h=back("home()","الرئيسية")+"<h2>المساعد الكاثوليكي</h2><div class=\"note\">اكتب سؤالك عن الكتاب المقدس أو الإيمان أو القداس. الإجابات مختارة من محتوى التطبيق نفسه (إعادة صياغة التعليم المسيحي للكنيسة الكاثوليكية)، وليست ذكاءً اصطناعيًا، وبدون إنترنت. يراجع مع كاهن الرعية.</div><input id=\"a30q\" class=\"a30in\" placeholder=\"مثال: ليه بنصلي قانون الإيمان؟\" onkeydown=\"if(event.key==='Enter')asst30r()\"><button class=\"a30b\" onclick=\"asst30r()\">اسأل</button><div id=\"a30o\"></div><h3>جرّب تسأل</h3>"+["ما معنى كاثوليك؟","لماذا نؤمن بإله واحد في ثلاثة أقانيم؟","ما هي الأسرار السبعة؟","ما معنى الإفخارستيا؟","أنا خايف"].map(function(q){return "<button class=\"tile\" onclick=\"document.getElementById('a30q').value='"+q+"';asst30r()\"><b>"+q+"</b></button>"}).join("");el(h,"home")};
window.asst30r=function(){var q=document.getElementById("a30q").value.trim(),o=document.getElementById("a30o");if(!q)return;var r=search(q),h="";
if(sens(q))h+="<div class=\"a30w\"><b>سؤال يحتاج كاهنًا</b><br>هذا الموضوع يخص الضمير أو التعليم أو حالتك الشخصية. ما نقدرش نجاوب عليه بشكل نهائي من التطبيق. من فضلك اسأل كاهن الرعية أو الأب المعرّف.<button class=\"a30b\" onclick=\"ask()\">اسأل كاهنًا</button></div>";
if(r.length){r.forEach(function(x){var e=x.e;h+="<div class=\"tile\"><b>"+e.q+"</b><p style=\"line-height:1.9\">"+e.a+"</p>"+(e.x?"<p class=\"sub\">"+e.x+"</p>":"")+"<div class=\"a30s\">المصدر: "+e.s+" · القسم: "+e.k+"</div>"+(e.v?e.v.map(function(z){return "<p style=\"line-height:1.9\">"+vs(z[0],z[1],z[2],z[3])+"</p><div class=\"a30s\">"+NAMES[z[0]]+" "+z[1]+": "+z[2]+(z[3]!==z[2]?"-"+z[3]:"")+"</div>"}).join(""):"")+"</div>"})}
var vv=verses(q);if(vv.length){h+="<h3>آيات فيها كلماتك (فان دايك)</h3>"+vv.map(function(z){return V(z[0],z[1],z[2])}).join("")}
if(!r.length&&!vv.length)h+="<div class=\"a30w\">ما لقيتش إجابة مناسبة في محتوى التطبيق. جرّب كلمات أبسط، أو اسأل كاهن الرعية.<button class=\"a30b\" onclick=\"ask()\">اسأل كاهنًا</button></div>";
h+="<div class=\"a30s\">هذه ليست فتوى ولا بديلًا عن الكاهن. للمسائل العقائدية والشخصية ارجع لكاهن الرعية.</div>";o.innerHTML=h};
/* elder */
function cons(){return SG("cont30",[])}
function vtxt(){try{var vi=dayN()%VOD.length,x=VOD[vi];return _nz((window.VODTK&&VODTK[vi])||BC(x[0],x[1]-1)[x[2]-1])+". "+NAMES[x[0]]+" "+x[1]+" "+x[2]}catch(e){return ""}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
window.elder30=function(){var on=SG("eld30",false),ph=(INFO&&INFO.phone)||"",c=cons();var h=back("home()","الرئيسية")+"<h2>رفيق كبار السن</h2>"+
"<button class=\"e30b r\" onclick=\"eldV30()\">اسمع آية اليوم</button>"+
"<button class=\"e30b\" onclick=\"pry29()\">صلّي معايا (صلوات بالصوت)</button>"+
"<button class=\"e30b\" onclick=\"asst30()\">اسأل المساعد</button>"+
(ph?"<a class=\"e30b\" style=\"text-decoration:none\" href=\"tel:"+ph+"\">اتصل بالكنيسة</a>":"<div class=\"note\" style=\"font-size:20px\">رقم الكنيسة لم يُضف بعد (بانتظار الكاهن). يمكنك حفظه بنفسك بالأسفل.</div>")+
c.map(function(x,i){return "<a class=\"e30b\" style=\"text-decoration:none\" href=\"tel:"+x[1]+"\">اتصل: "+x[0]+"</a><button class=\"a30b\" onclick=\"eldD30("+i+")\">حذف "+x[0]+"</button>"}).join("")+
"<h3>أضف رقمًا للاتصال السريع</h3><input id=\"e30n\" class=\"a30in\" placeholder=\"الاسم (مثال: ابني مينا، الكنيسة)\"><input id=\"e30p\" class=\"a30in\" type=\"tel\" placeholder=\"رقم التليفون\"><label style=\"display:block;font-size:18px;margin:8px 0\"><input type=\"checkbox\" id=\"e30c\"> أوافق على حفظ هذا الرقم على هذا الجهاز فقط (لا يُرسل لأي جهة)</label><button class=\"a30b\" onclick=\"eldA30()\">حفظ</button>"+
"<button class=\"e30b\" onclick=\"eldT30()\">"+(on?"إلغاء الخط الكبير":"تفعيل الخط الكبير والتباين العالي")+"</button>";el(h,"home")};
window.eldT30=function(){var on=!SG("eld30",false);save("eld30",on);document.body.classList.toggle("eld30",on);elder30()};
window.eldA30=function(){var n=document.getElementById("e30n").value.trim(),p=document.getElementById("e30p").value.replace(/[^\d+]/g,"");if(!document.getElementById("e30c").checked||!n||p.length<5){alert("اكتب الاسم والرقم ووافق على الحفظ");return}var c=cons();c.push([n,p]);save("cont30",c);elder30()};
window.eldD30=function(i){var c=cons();c.splice(i,1);save("cont30",c);elder30()};
window.eldV30=function(){try{var u=new SpeechSynthesisUtterance(vtxt());u.lang="ar";u.rate=0.85;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){alert("صوت الهاتف غير متاح")}};
try{if(SG("eld30",false))document.body.classList.add("eld30")}catch(e){}
var h0=home;home=function(){h0.apply(this,arguments);try{var b=document.querySelector("#body")||document.body;var nt=[].slice.call(b.querySelectorAll(".note")).filter(function(x){return x.innerText.indexOf("غدًا")>=0})[0];var f=nt?nt.nextSibling:b.querySelector("button.tile");if(f&&f.parentNode){[["asst30","المساعد الكاثوليكي","اسأل عن الكتاب المقدس والإيمان والقداس واحصل على إجابة بمصدرها"],["elder30","رفيق كبار السن","أزرار كبيرة، صوت، واتصال سريع"]].forEach(function(x){var t=document.createElement("button");t.className="tile";t.setAttribute("onclick",x[0]+"()");t.innerHTML="<b>"+x[1]+"</b><span>"+x[2]+"</span><span class=\"tag\">يراجع مع كاهن الرعية</span>";f.parentNode.insertBefore(t,f)})}}catch(e){}};
})();
