/* v102: تنظيم الخدمة (جدول الخدمة، الحضور، الفريق). Data stays on the device only. */
(function(){
var KEY="marGirgisServiceV1";
var DEF={services:[{id:1,name:"قداس الأحد ٨ صباحًا",slots:[{role:"إعداد المذبح",who:"مينا"},{role:"ترتيل",who:"مريم"},{role:"استقبال وتنظيم",who:"بيشوي"}]},{id:2,name:"اجتماع مدارس الأحد (الجمعة)",slots:[{role:"خادم فصل أولى",who:"مارينا"},{role:"خادم فصل تالتة",who:"كيرلس"}]}],team:[{id:3,name:"مينا",role:"شماس"},{id:4,name:"مريم",role:"مرتل"},{id:5,name:"بيشوي",role:"أمين خدمة"},{id:6,name:"مارينا",role:"مدارس أحد"},{id:7,name:"كيرلس",role:"خادم"}],attendance:[]};
var db;
try{db=JSON.parse(localStorage.getItem(KEY)||"null")}catch(e){db=null}
if(!db||!db.services||!db.team)db=JSON.parse(JSON.stringify(DEF));
if(!db.attendance)db.attendance=[];
var tab=1,att={},pend=null,svSel="",svDate="";
function nid(){var m=0;db.services.concat(db.team).forEach(function(x){if(x.id>m)m=x.id});return m+1}
function save(){try{localStorage.setItem(KEY,JSON.stringify(db))}catch(e){}}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function g(i){return document.getElementById(i)}
function v(i){var e=g(i);return e?e.value.trim():""}
var st=document.createElement("style");
st.textContent=".sv-tabs{display:flex;gap:6px;margin:8px 0 12px}.sv-tabs button{flex:1;padding:11px 4px;border:1px solid var(--line);border-radius:10px;background:transparent;color:var(--ink);font:inherit;font-size:16px;font-weight:700;min-height:44px}.sv-tabs button.on{background:var(--ink);color:var(--bg)}.sv-card{border:1px solid var(--line);border-radius:14px;padding:12px 14px;margin:0 0 12px}.sv-card h3{margin:0 0 8px;font-size:17px}.sv-row{display:flex;align-items:center;gap:8px;padding:8px 0;border-top:1px dashed var(--line)}.sv-row:first-of-type{border-top:0}.sv-nm{flex:1}.sv-tag{border:1px solid var(--line);border-radius:20px;padding:2px 10px;font-size:13px;white-space:nowrap}.sv-b{border:0;border-radius:10px;background:var(--ink);color:var(--bg);font:inherit;font-size:15px;font-weight:700;padding:9px 14px;min-height:44px}.sv-g{background:transparent;color:var(--ink);border:1px solid var(--line)}.sv-x{border:0;background:transparent;color:#b3342e;font-size:20px;min-width:44px;min-height:44px}.sv-bar{display:flex;gap:8px;margin:8px 0}.sv-bar input,.sv-bar select,.sv-card input,.sv-card select{min-width:0;border:1px solid var(--line);border-radius:10px;padding:10px;font:inherit;font-size:16px;background:#fff;color:#1a1a1a;-webkit-text-fill-color:#1a1a1a}.sv-bar input{flex:1}.sv-p{width:44px;height:44px;border-radius:50%;border:2px solid var(--line);background:transparent;color:#fff;font-size:18px;flex:none}.sv-p.y{background:#1e7d46;border-color:#1e7d46}.sv-p.n{background:#b3342e;border-color:#b3342e}.sv-cnt{text-align:center;font-weight:700;padding:10px;border:1px solid var(--line);border-radius:10px;margin:10px 0}.sv-hint{font-size:14px;color:var(--ink2);margin:2px 0 10px}.sv-conf{display:flex;align-items:center;gap:6px}.sv-conf b{color:#b3342e;font-size:15px}.sv-hi{display:flex;justify-content:space-between;gap:8px;padding:7px 0;border-top:1px dashed var(--line);font-size:15px}";
document.head.appendChild(st);
function del(kind,a,b){var id=kind+":"+a+":"+(b===undefined?"":b);return pend===id?'<span class="sv-conf"><b>متأكد؟</b><button class="sv-b" onclick="svYes()">نعم، امسح</button><button class="sv-b sv-g" onclick="svNo()">لا</button></span>':'<button class="sv-x" aria-label="مسح" onclick="svAsk(\''+kind+"',"+a+(b===undefined?"":","+b)+')">✕</button>'}
function sched(){var h='<p class="sv-hint">قسّم الخدام على الخدمات والقداسات. الأسماء الموجودة أمثلة للتجربة، امسحها وضيف فريقك. علامة ✕ معناها مسح.</p>';
if(!db.services.length)h+='<div class="sv-card"><p class="sv-hint">مفيش خدمات لسه. ضيف أول خدمة تحت.</p></div>';
db.services.forEach(function(s){h+='<div class="sv-card"><div class="sv-row" style="border:0"><h3 class="sv-nm" style="margin:0">'+esc(s.name)+'</h3>'+del("svc",s.id)+'</div>'+s.slots.map(function(sl,i){return '<div class="sv-row"><span class="sv-tag">'+esc(sl.role)+'</span><span class="sv-nm">'+esc(sl.who)+'</span>'+del("slot",s.id,i)+'</div>'}).join("")+'<div class="sv-bar"><input id="svr'+s.id+'" placeholder="الدور (مثال: ترتيل)"><input id="svw'+s.id+'" placeholder="الاسم"><button class="sv-b sv-g" onclick="svAddSlot('+s.id+')">ضيف</button></div></div>'});
return h+'<div class="sv-card"><h3>إضافة خدمة جديدة</h3><div class="sv-bar"><input id="svn" placeholder="مثال: قداس الأحد ٨ صباحًا"><button class="sv-b" onclick="svAddSvc()">إضافة</button></div></div>'}
function attv(){var y=Object.keys(att).filter(function(k){return att[k]==="y"}).length;
var h='<div class="sv-card"><h3>تسجيل الحضور</h3><div class="sv-bar"><select id="svs" style="flex:1" onchange="svSel=this.value">'+(db.services.map(function(s){return '<option value="'+s.id+'"'+(String(s.id)===String(svSel)?" selected":"")+'>'+esc(s.name)+'</option>'}).join("")||'<option value="">(ضيف خدمة الأول)</option>')+'</select><input id="svd" type="date" value="'+(svDate||new Date().toISOString().slice(0,10))+'" onchange="svDate=this.value"></div><p class="sv-hint">دوس على الدائرة جنب كل اسم: ✓ حاضر، ✕ غائب.</p>';
h+=db.team.length?db.team.map(function(m){var s=att[m.id];return '<div class="sv-row"><button class="sv-p '+(s||"")+'" onclick="svTog('+m.id+')">'+(s==="y"?"✓":s==="n"?"✕":"")+'</button><span class="sv-nm">'+esc(m.name)+'</span><span class="sv-tag">'+esc(m.role)+'</span></div>'}).join(""):'<p class="sv-hint">ضيف أعضاء الفريق من تبويب "الفريق" الأول.</p>';
h+='<div class="sv-cnt">حاضر '+y+' من '+db.team.length+'</div><button class="sv-b" style="width:100%" onclick="svSave()">حفظ الحضور</button></div><div class="sv-card"><h3>آخر التسجيلات</h3>'+(db.attendance.length?db.attendance.map(function(a){return '<div class="sv-hi"><span>'+esc(a.svc)+'</span><span>'+esc(a.date)+' · '+a.present+'/'+a.total+' ✓</span></div>'}).join(""):'<p class="sv-hint">لسه مفيش تسجيلات محفوظة.</p>')+'</div>';return h}
function team(){var o=["خادم","شماس","مرتل","أمين خدمة","مدارس أحد"].map(function(r){return '<option>'+r+'</option>'}).join("");
return '<div class="sv-bar"><input id="svm" placeholder="اسم المتطوع"><select id="svo">'+o+'</select><button class="sv-b" onclick="svAddM()">ضيف</button></div><div class="sv-card"><h3>فريق الخدمة</h3>'+(db.team.length?db.team.map(function(m){return '<div class="sv-row"><span class="sv-nm">'+esc(m.name)+'</span><span class="sv-tag">'+esc(m.role)+'</span>'+del("mem",m.id)+'</div>'}).join(""):'<p class="sv-hint">مفيش أعضاء لسه.</p>')+'</div>'}
window.svc=function(){var b=tab==1?sched():tab==2?attv():team();
el('<h2>تَنْظِيمُ الخِدْمَة</h2><div class="sv-tabs">'+[[1,"جدول الخدمة"],[2,"الحضور"],[3,"الفريق"]].map(function(t){return '<button class="'+(tab==t[0]?"on":"")+'" onclick="svTab('+t[0]+')">'+t[1]+'</button>'}).join("")+'</div>'+b+'<p class="sv-hint">🔒 كل البيانات بتتحفظ على جهازك بس. مفيش إنترنت ولا حسابات ولا أرقام تليفونات.</p>',"svc")};
window.svTab=function(n){tab=n;pend=null;svc()};
window.svAsk=function(k,a,b){pend=k+":"+a+":"+(b===undefined?"":b);svc()};
window.svNo=function(){pend=null;svc()};
window.svYes=function(){var p=(pend||"").split(":"),k=p[0],a=+p[1],b=p[2]===""?undefined:+p[2];pend=null;
if(k==="svc")db.services=db.services.filter(function(s){return s.id!==a});
else if(k==="slot"){var s=db.services.filter(function(s){return s.id===a})[0];if(s)s.slots.splice(b,1)}
else if(k==="mem"){db.team=db.team.filter(function(m){return m.id!==a});delete att[a]}
save();svc()};
window.svAddSvc=function(){var n=v("svn");if(!n)return;db.services.push({id:nid(),name:n,slots:[]});save();svc()};
window.svAddSlot=function(id){var r=v("svr"+id),w=v("svw"+id);if(!r||!w)return;db.services.filter(function(s){return s.id===id})[0].slots.push({role:r,who:w});save();svc()};
window.svAddM=function(){var n=v("svm");if(!n)return;db.team.push({id:nid(),name:n,role:g("svo").value});save();svc()};
window.svTog=function(id){att[id]=att[id]==="y"?"n":att[id]==="n"?undefined:"y";svc()};
window.svSave=function(){var sid=g("svs")?g("svs").value:"",s=db.services.filter(function(x){return String(x.id)===String(sid)})[0],y=Object.keys(att).filter(function(k){return att[k]==="y"}).length;
db.attendance.unshift({date:g("svd").value,svc:s?s.name:"-",present:y,total:db.team.length});if(db.attendance.length>30)db.attendance.length=30;att={};save();svc()};
if(typeof TABS!=="undefined")TABS.push(["svc","تنظيم الخدمة"]);
var _g=(typeof go!=="undefined"&&go)?go:function(){};go=function(k){k==="svc"?svc():_g(k)};
var _b=(typeof bar!=="undefined"&&bar)?bar:function(){return ""};bar=function(){var s=_b.apply(this,arguments);return s.replace("</aside>",'<h4>خدمة الكنيسة</h4><button class="di'+(cur=="svc"?" on":"")+'" onclick="dgo(\'svc\')">تنظيم الخدمة</button></aside>')};
})();
