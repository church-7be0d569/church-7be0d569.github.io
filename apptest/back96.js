/* back96 (13 Dec 2026): سهم الرجوع يرجّع للمكان اللي قبله، زي زرار رجوع الموبايل.
   بيسجّل كل شاشة بتتغيّر، ولما تدوس على السهم بيرجّع الشاشة اللي قبلها بنفس مكان الوقوف.
   لو مفيش شاشة سابقة، بيسيب السهم يعمل اللي هو متبرمج عليه زي الأول. */
(function(){
  if(window.__back96)return;window.__back96=1;
  var ST=[],MAX=16,TOT=1500000,lock=0;
  window.__b96=function(h,y){
    try{
      if(lock||typeof h!=='string'||h.length<80)return;
      var top=ST[ST.length-1];
      if(top&&top.h===h){top.y=y||0;return}
      ST.push({h:h,y:y||0});
      while(ST.length>MAX)ST.shift();
      var t=0,i;for(i=0;i<ST.length;i++)t+=ST[i].h.length;
      while(ST.length>2&&t>TOT){t-=ST[0].h.length;ST.shift()}
    }catch(e){}
  };
  function back(){
    try{
      if(!ST.length)return false;
      var app=document.getElementById('app');if(!app)return false;
      var p=ST.pop();if(!p)return false;
      try{if(window.bStop)window.bStop()}catch(e){}
      lock=1;
      app.innerHTML=p.h;
      try{window.gsMount&&window.gsMount()}catch(e){}
      try{window.scrollTo(0,p.y||0)}catch(e){}
      setTimeout(function(){try{window.scrollTo(0,p.y||0)}catch(e){}lock=0},60);
      return true;
    }catch(e){lock=0;return false}
  }
  window.__back96go=back;
  document.addEventListener('click',function(ev){
    var b=null;
    try{b=ev.target&&ev.target.closest?ev.target.closest('button.back,.back'):null}catch(e){}
    if(!b)return;
    if(back()){try{ev.preventDefault();ev.stopPropagation()}catch(e){}}
  },true);
})();
