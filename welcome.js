/* welcome.js - رسالة ترحيب صوتية في كل مرة يُفتح فيها التطبيق (بدون أزرار أو كتابة على الشاشة).
   التطبيق الحالي (v28) يمنع التشغيل التلقائي للصوت لحد أول لمسة، فنجهّز الصوت فورًا عند بداية تحميل الصفحة
   ونشغّله في أول لمسة (عند رفع الإصبع / الضغطة) بدون أي تأخير. لا تُحفظ أي علامة على الجهاز. */
(function(){
  var SRC=window.__WELCOME_SRC||"audio/welcome.mp3";
  var EV=["touchstart","touchend","pointerdown","pointerup","mousedown","mouseup","click","keydown"];
  var A=null,armed=false,done=false;
  try{A=new Audio(SRC);A.preload="auto";A.addEventListener("playing",mark);try{A.load()}catch(e){};window.__wl=A}catch(e){return}
  function mark(){if(done)return;done=true;disarm()}
  function disarm(){armed=false;EV.forEach(function(e){window.removeEventListener(e,first,true)})}
  function first(){if(done)return;try{var p=A.play();if(p&&p.then)p.then(null,function(){})}catch(e){}}
  function arm(){if(armed||done)return;armed=true;EV.forEach(function(e){window.addEventListener(e,first,true)})}
  arm();
  try{var p0=A.play();if(p0&&p0.then)p0.then(null,function(){})}catch(e){}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){if(!done)first()});
})();
