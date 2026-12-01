/* أخبار من السيرفر: بتتضاف فوق الأخبار المدمجة في التطبيق. لو مفيش أخبار جديدة، مفيش أي تغيير. */
(function(){
  var W="https://church-push.parish-7be0d569.workers.dev";
  try{
    fetch(W+"/news.json",{cache:"no-store"}).then(function(r){return r.json()}).then(function(j){
      if(!j||!j.ok||!j.news||!j.news.length)return;
      if(typeof NEWS==="undefined"||!NEWS||typeof NEWS.unshift!=="function")return;
      var added=0;
      for(var i=j.news.length-1;i>=0;i--){
        var x=j.news[i]; if(!x||!x.t)continue;
        var dup=false;
        for(var k=0;k<NEWS.length;k++){ if(String(NEWS[k].t)===String(x.t)&&String(NEWS[k].d)===String(x.d)){dup=true;break} }
        if(dup)continue;
        NEWS.unshift({d:x.d||"",t:x.t,b:x.b||"",img:x.img?(W+x.img):""});
        added++;
      }
      if(added){
        try{ if(typeof nws==="function"&&document.getElementById("body")&&document.getElementById("body").innerHTML.indexOf("أخبار الكنيسة")>=0) nws(); }catch(e){}
      }
    }).catch(function(){});
  }catch(e){}
})();
