/* welcome.js v2 - welcome sound only on first install, first registration, or after logout+login. The audio itself is unchanged. */
(function(){
  var SRC="audio/welcome.ogg";
  var EV=["touchstart","touchend","pointerdown","pointerup","mousedown","mouseup","click","keydown"];
  var A=null,armed=false,done=false,played=false;
  var KI="w52_install",KA="w52_acct",KO="w52_out";
  function g(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function s(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  function d(k){try{localStorage.removeItem(k)}catch(e){}}
  function acct(){try{return localStorage.getItem("sg_acct_v1")||""}catch(e){return ""}}
  try{A=new Audio(SRC);A.preload="auto";A.addEventListener("playing",mark);try{A.load()}catch(e){};window.__wl=A}catch(e){return}
  function mark(){if(done)return;done=true;disarm()}
  function disarm(){armed=false;EV.forEach(function(e){window.removeEventListener(e,first,true)})}
  function first(){if(done)return;try{var p=A.play();if(p&&p.then)p.then(null,function(){})}catch(e){}}
  function arm(){if(armed||done)return;armed=true;EV.forEach(function(e){window.addEventListener(e,first,true)})}
  function play(){if(played)return;played=true;arm();try{var p0=A.play();if(p0&&p0.then)p0.then(null,function(){})}catch(e){}}
  var justInstalled=false;
  var a0=acct(), installed=g(KI);
  if(!installed){
    s(KI,"1"); s(KA,a0); justInstalled=true; play();
  }else{
    var last=g(KA)||"";
    if(!a0 && last){ s(KO,"1"); s(KA,""); }
    else if(a0 && !last){ play(); s(KA,a0); d(KO); }
  }
  setInterval(function(){
    try{
      var a=acct(), last=g(KA)||"";
      if(!a && last){ s(KO,"1"); s(KA,""); return; }
      if(a && !last){
        if(justInstalled && !g(KO)){ s(KA,a); return; }
        play(); s(KA,a); d(KO);
      }
    }catch(e){}
  },1500);
})();
