/* rdopen-inject: كارت «القراءات» الواحد + منطق فتح النهاردة + تصحيح مزمور الأحد الثالث من كيهك.
   يتلزق آخر content.js وقت النشر. لا يغيّر أي نص ليتورجي غير المزمور المعتمد. */
(function(){
if(window.__rdOpenInject)return;window.__rdOpenInject=1;

/* 0) مكان الكارت: بعد صورة الهيرو مباشرة (تحت الهيدر ومايتغطاش) */
function _rdPlace(d,host){
  try{
    if(!d||!host)return;
    if(d.parentNode!==host)host.appendChild(d);
    var im=host.querySelector("img"),hero=null;
    if(im){var n=im;while(n&&n.parentNode!==host)n=n.parentNode;if(n&&n.parentNode===host)hero=n;}
    if(hero){var ref=hero.nextSibling||null;if(ref!==d)host.insertBefore(d,ref);}
  }catch(e){}
}

/* 1) تصحيح مزمور الأحد الثالث من كيهك: 85:9-10 (بدري آيتين) -> 85:11-12 */
var MAP=[[18,85,9,85,10,84]];
function fixX(x){
  try{
    if(!x||typeof x!=="object")return x;
    for(var i=0;i<MAP.length;i++){var m=MAP[i];
      if(x[0]===m[0]&&x[1]===m[1]&&x[2]===m[2]&&x[3]===m[3]&&x[4]===m[4])return [m[0],m[1],m[2]+2,m[3],m[4]+2,x[5]]}
  }catch(e){}
  return x;
}
var wrapped=false;
function wrapK(){
  if(wrapped||typeof window.kTxt!=="function"||typeof window.kRef!=="function")return;
  var _t=window.kTxt,_r=window.kRef;
  window.kTxt=function(x){return _t(fixX(x))};
  window.kRef=function(x){return _r(fixX(x))};
  wrapped=true;
}
wrapK();var _w=setInterval(function(){wrapK();if(wrapped)clearInterval(_w)},400);setTimeout(function(){clearInterval(_w)},20000);

/* 2) منطق فتح النهاردة: أحد أو عيد له قراءة أحد -> طقم الأحد/العيد، غير كده -> طقم اليوم */
function copMD(n){try{var c=copDate(n);return [c.m,c.d]}catch(e){return [-1,-1]}}
var FIX=[[3,29],[4,10],[4,11],[10,5],[11,13]]; /* الميلاد، ١٠ طوبة، الغطاس، الرسل، التجلي */
window.rdToday=function(){
  var n=TODAY(),md=copMD(n),sun=false;
  try{sun=(dowOf(n)===0)}catch(e){}
  if(!sun){for(var i=0;i<FIX.length;i++){if(md[0]===FIX[i][0]&&md[1]===FIX[i][1]){sun=true;break}}}
  if(sun&&typeof window.sunRd==="function"){window.sunRd(n);backHome();return}
  if(typeof window.rdt==="function"){window.rdt();backHome();return}
  if(typeof window.sunRd==="function")window.sunRd(n);
};
/* رجوع الشاشة للرئيسية بدل قائمة الآحاد */
function backHome(){
  var f=function(){try{var b=document.querySelector("#body .back");
    if(b&&b.textContent.indexOf("الرئيسية")<0){b.setAttribute("onclick","window.go&&go(\"home\")");b.textContent="\u2190 الرئيسية"}}catch(e){}};
  f();setTimeout(f,300);setTimeout(f,1200);
}

/* 2ب) قفل احتياطي: أي جلسة قراءة لازم تكون سفر من أسفار الكتاب المقدس.
   صفحة القراءات/القطمارس مش بتفتح جلسة أصلاً، والقفل ده يمنع أي جلسة مش كتابية من الأساس. */
(function(){
  var iv=setInterval(function(){
    try{
      if(typeof window.__rdSess==="function"&&!window.__rdSess.__gb){
        var o=window.__rdSess;
        var g=function(b,c){
          try{ if(!window.NAMES||window.NAMES.indexOf(String(b))<0) return; }catch(e){ return }
          return o.apply(this,arguments);
        };
        g.__gb=1; window.__rdSess=g; clearInterval(iv);
      }
    }catch(e){}
  },500);
  setTimeout(function(){clearInterval(iv)},30000);
})();

/* 2ج) كارت العدّاد (قراءات اليوم لسه): يعيد نفسه لو اتمسح من الشاشة.
   نفس الشكل والسلوك بتاع readcd6، ومحصور في العدّاد — مفيش أي لمس للنقاط أو السلسلة. */
(function(){
  function cairoH(){try{var p=new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Cairo',hour:'2-digit',hour12:false}).formatToParts(new Date());for(var i=0;i<p.length;i++)if(p[i].type==='hour')return parseInt(p[i].value,10)%24}catch(e){return new Date().getHours()}}
  function key(){var d=new Date();return 'rd_'+d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
  function mins(){var h=cairoH(),mi=new Date().getMinutes();return Math.max(0,(24-h)*60-mi)}
  function ar(n){return String(n).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})}
  function txt(m){var h=Math.floor(m/60),mm=m%60;return (h?ar(h)+(h>=3&&h<=10?' ساعات ':' ساعة '):'')+(mm?ar(mm)+' دقيقة':'')+(h||mm?'':'أقل من دقيقة')}
  function keep(){
    try{
      if(typeof cur==='undefined'||cur!=='home')return;
      if(localStorage.getItem(key())==='1')return;
      if(cairoH()<19)return;
      if(document.querySelector('.qq,.qo,#doq,.dop'))return;
      var host=document.getElementById('b79'); if(!host)return;
      document.querySelectorAll('#rcd').forEach(function(e){try{if(!host.contains(e))e.remove()}catch(_){}});
      var d=host.querySelector('#rcd');
      if(!d){
        d=document.createElement('div'); d.id='rcd';
        d.style.cssText='margin:10px 0 4px;padding:12px 14px;border-radius:16px;background:#fff8e6;border:1px solid #e6d9bf;display:flex;color:#3b2a26;align-items:center;gap:10px;font-family:inherit';
        d.innerHTML='<div style="flex:1"><b style="display:block;font-size:15px;color:#6b1f2a">قراءات اليوم لسه</b><span id="rcdt" style="font-size:13px;color:#7a6a64"></span></div><button type="button" id="rcdb" style="border:0;border-radius:12px;background:#6b1f2a;color:#fff;font:700 14px/1 inherit;padding:11px 14px">افتح الكتاب المقدس</button>';
        d.style.flex='0 0 auto'; d.style.width='100%'; d.style.boxSizing='border-box'; d.style.margin='0 0 12px';
        _rdPlace(d,host);
        d.querySelector('#rcdb').onclick=function(){try{window.go&&go('bible')}catch(e){};setTimeout(keep,600)};
      }
      _rdPlace(d,host);
      var t=d.querySelector('#rcdt'); if(t)t.textContent='فاضل '+txt(mins())+' على آخر اليوم';
    }catch(e){}
  }
  setInterval(keep,5000); setTimeout(keep,1500); setTimeout(keep,4000); setTimeout(keep,9000);
})();

/* 3) كارت الرئيسية: «القراءات» + وصف «قراءات النهاردة»، ووصف «القطمارس» */
function stripT(s){return (s||"").replace(/[\u064B-\u0652\u0670]/g,"")}
function patchHome(){
  try{
    var root=document.getElementById("b79");if(!root)return;
    var btns=root.querySelectorAll("button");
    for(var i=0;i<btns.length;i++){var b=btns[i];var t=stripT(b.textContent);
      if(t.indexOf("قراءات اليوم")>=0&&t.indexOf("مزامير باكر")<0&&t.indexOf("بداية اليوم")<0&&!b.dataset.rdk){
        var c=b.cloneNode(true);c.dataset.rdk="1";
        var els=c.querySelectorAll("*"),ttl=null,dsc=null;
        for(var j=0;j<els.length;j++){var e=els[j];if(e.children.length)continue;var s=stripT(e.textContent);
          if(!ttl&&s==="قراءات اليوم"){ttl=e;continue}
          if(!dsc&&s.indexOf("البولس والكاثوليكون")>=0){dsc=e}}
        if(ttl)ttl.textContent="الْقَرَّاءَاتُ";
        if(dsc)dsc.textContent="قراءات النهاردة";
        c.onclick=function(){window.rdToday&&window.rdToday()};
        b.parentNode.replaceChild(c,b);
      }
      if(t.indexOf("القطمارس")>=0&&t.indexOf("قراءات القداس واليوم")>=0&&!b.dataset.katk){
        /* تغيير الوصف في نفس العنصر — من غير clone، عشان onclick (property) ميضيعش */
        var ke=b.querySelectorAll("*");
        for(var q=0;q<ke.length;q++){var x=ke[q];if(x.children.length)continue;
          if(stripT(x.textContent).indexOf("قراءات القداس واليوم")>=0){x.textContent="القطمارس — تصفح أي يوم";b.dataset.katk="1";break}}
      }
    }
  }catch(e){}
}
try{new MutationObserver(function(){patchHome()}).observe(document.body,{childList:true,subtree:true})}catch(e){}
setTimeout(patchHome,300);setTimeout(patchHome,1200);setTimeout(patchHome,3000);
try{var _g=window.go;if(typeof _g==="function")window.go=function(){var r=_g.apply(this,arguments);setTimeout(patchHome,120);return r}}catch(e){}
try{var _h=window.home;if(typeof _h==="function")window.home=function(){var r=_h.apply(this,arguments);setTimeout(patchHome,120);return r}}catch(e){}
})();
