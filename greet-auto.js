/* معايدات الأعياد: تظهر لوحدها يوم العيد مرة واحدة في اليوم */
(function(){
  "use strict";
  try{
    if(/greetings\.html/.test(location.pathname))return;
    function easterSunday(y){
      var a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,
          f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),
          h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,
          l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),
          mo=Math.floor((h+l-7*m+114)/31),da=((h+l-7*m+114)%31)+1;
      return new Date(y,mo-1,da);
    }
    var now=new Date(),y=now.getFullYear(),m=now.getMonth(),d=now.getDate(),feast=null;
    if(m===11&&d===25)feast="xmas";
    else if(m===0&&d===1)feast="newyear";
    else{var e=easterSunday(y);if(m===e.getMonth()&&d===e.getDate())feast="easter";}
    if(!feast)return;
    var key="greet_shown_"+y+"-"+(m+1)+"-"+d+"_"+feast;
    if(localStorage.getItem(key))return;
    localStorage.setItem(key,"1");
    setTimeout(function(){location.href="greetings.html?feast="+feast+"&auto=1";},700);
  }catch(err){}
})();
