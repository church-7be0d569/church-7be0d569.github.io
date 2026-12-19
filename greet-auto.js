/* معايدات الأعياد: تظهر لوحدها يوم العيد مرة واحدة في اليوم،
   وليلة العيد (لو التطبيق مفتوح) إشعار ومعايدة الساعة ١٢ بالليل.
   ملحوظة: إشعار والتطبيق مقفول تماماً مش مضمون من موقع ثابت؛
   ده محتاج إشعار Firebase يتبعت الساعة ١٢. الكارت نفسه بيظهر
   أول ما التطبيق يتفتح يوم العيد. */
(function(){
  "use strict";
  try{
    if(/greetings\.html/.test(location.pathname))return;
    function easterSunday(y){ /* Eastern (Orthodox/Coptic) computus: Julian date + 13 days */
      var a=y%4,b=y%7,c=y%19,d=(19*c+15)%30,e=(2*a+4*b-d+34)%7,
          mo=Math.floor((d+e+114)/31),da=((d+e+114)%31)+1;
      return new Date(y,mo-1,da+13);
    }
    function feastOn(date){
      var y=date.getFullYear(),m=date.getMonth(),d=date.getDate();
      if(m===0&&d===7)return "xmas"; /* عيد الميلاد ٧ يناير (شرقي) */
      if(m===0&&d===1)return "newyear";
      var e=easterSunday(y);
      if(m===e.getMonth()&&d===e.getDate())return "easter";
      return null;
    }
    var TITLES={xmas:"ميلاد مجيد 🎉",newyear:"كل سنة وانت طيب 🎉",easter:"المسيح قام، حقاً قام 🎉"};
    function shownKey(date,feast){
      return "greet_shown_"+date.getFullYear()+"-"+(date.getMonth()+1)+"-"+date.getDate()+"_"+feast;
    }
    function notify(feast){
      try{
        if(!("Notification" in window)||Notification.permission!=="granted")return;
        var title=TITLES[feast]||"معايدة من الكنيسة";
        var opts={body:"كنيسة مارجرجس بجهينة بتعيّد عليك، افتح التطبيق وشوف معايدتك باسمك",
                  icon:"icon-192.png",badge:"icon-192.png",tag:"greet-"+feast,lang:"ar",dir:"rtl"};
        if("serviceWorker" in navigator&&navigator.serviceWorker.ready){
          navigator.serviceWorker.ready.then(function(reg){
            if(reg&&reg.showNotification)reg.showNotification(title,opts);
            else new Notification(title,opts);
          }).catch(function(){try{new Notification(title,opts)}catch(e){}});
        }else{
          new Notification(title,opts);
        }
      }catch(e){}
    }
    function showCard(feast,date){
      var key=shownKey(date,feast);
      if(localStorage.getItem(key))return false;
      localStorage.setItem(key,"1");
      location.href="greetings.html?feast="+feast+"&auto=1";
      return true;
    }
    function check(){
      var now=new Date(),feast=feastOn(now);
      if(feast)showCard(feast,now);
    }
    var now=new Date(),today=feastOn(now);
    if(today){
      setTimeout(check,700);
      return;
    }
    /* ليلة العيد: لو بكرة عيد، استنى لحد ١٢ بالليل */
    var midnight=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1,0,0,0);
    var tomorrowFeast=feastOn(midnight);
    if(!tomorrowFeast)return;
    var ms=midnight-now;
    setTimeout(function(){
      notify(tomorrowFeast);
      showCard(tomorrowFeast,new Date());
    },ms+500);
    /* لو الموبايل علّق التايمر والتطبيق في الخلفية، راجع أول ما يرجع */
    document.addEventListener("visibilitychange",function(){
      if(!document.hidden&&new Date()>=midnight){
        notify(tomorrowFeast);
        check();
      }
    });
  }catch(err){}
})();
