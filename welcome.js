/* welcome.js - رسالة ترحيب صوتية مرة واحدة لكل جهاز: أول فتح بعد هذا التحديث (للجميع)، ومرة أخرى فقط بعد تسجيل الخروج أو إعادة التثبيت.
   تحاول التشغيل تلقائيًا. لو أندرويد منع التشغيل التلقائي، تشتغل عند أول لمسة للشاشة.
   تُسجَّل كمسموعة فقط لما يبدأ الصوت فعلًا. مسح بيانات التطبيق أو إعادة التثبيت يعيدها مرة. */
(function(){
  var KEY="wl_done_v1",SRC=window.__WELCOME_SRC||"audio/welcome.mp3";
  /* تسجيل الخروج من التطبيق (حذف مفتاح الحساب) يمسح العلامة، فتُسمع الرسالة مرة أخرى بعد إعادة التحميل */
  try{var ro=Storage.prototype.removeItem;Storage.prototype.removeItem=function(k){try{if(this===window.localStorage&&String(k)==="sg_acct_v1")ro.call(this,KEY)}catch(e){}return ro.apply(this,arguments)}}catch(e){}
  try{if(localStorage.getItem(KEY))return}catch(e){return}
  var A=null,armed=false,done=false;
  function mark(){if(done)return;done=true;try{localStorage.setItem(KEY,String(Date.now()))}catch(e){}disarm()}
  function disarm(){armed=false;["pointerdown","touchstart","keydown"].forEach(function(e){document.removeEventListener(e,first,true)})}
  function first(){disarm();play()}
  function arm(){
    if(armed||done)return;armed=true;
    ["pointerdown","touchstart","keydown"].forEach(function(e){document.addEventListener(e,first,true)});
  }
  function play(){
    if(done)return;
    try{
      if(!A){A=new Audio(SRC);A.preload="auto";A.addEventListener("playing",mark)}
      var p=A.play();
      if(p&&p.then)p.then(null,function(){arm()});
    }catch(e){arm()}
  }
  function start(){setTimeout(play,600)}
  if(document.readyState==="complete")start();else window.addEventListener("load",start);
})();
