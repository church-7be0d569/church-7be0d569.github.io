/* welcome.js - رسالة ترحيب صوتية في كل مرة يُفتح فيها التطبيق (بدون أزرار أو كتابة على الشاشة).
   تحاول التشغيل تلقائيًا بعد تحميل الصفحة. لو أندرويد منع التشغيل التلقائي، تشتغل عند أول لمسة للشاشة.
   مرة واحدة لكل فتح (لكل تحميل للصفحة). لا تُحفظ أي علامة على الجهاز. */
(function(){
  var SRC=window.__WELCOME_SRC||"audio/welcome.mp3";
  var A=null,armed=false,done=false;
  function mark(){if(done)return;done=true;disarm()}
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
