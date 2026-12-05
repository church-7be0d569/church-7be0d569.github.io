/* once-per-install look at the reading reminder card, for the app only (v58+).
   fires Native.rdPrev(); the card removes itself after 90 seconds. */
(function(){try{
  var K='rdprev2';
  try{ if(localStorage.getItem(K)==='1') return; }catch(e){ return; }
  var v=0;
  try{ v=(window.Native&&typeof window.Native.version==='function')?parseInt(window.Native.version(),10):0 }catch(e){ v=0; }
  if(!(v>=58)) return;
  var t=0;
  function fire(){
    t++;
    try{
      if(window.Native&&typeof window.Native.rdPrev==='function'){ window.Native.rdPrev(); try{localStorage.setItem(K,'1')}catch(e){}; return; }
    }catch(e){}
    if(t<40) setTimeout(fire,500);
  }
  setTimeout(fire,1200);
}catch(e){}})();
