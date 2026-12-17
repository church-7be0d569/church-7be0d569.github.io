/* Extras 51: feast greeting cards - one tap makes a shareable image for the next feast */
(function(){
var AR='"Noto Naskh Arabic","Noto Sans Arabic",Tahoma,Arial,sans-serif';
var FEASTS=[
["الحبل بلا دنس لمريم العذراء",[12,8],[3,29],"w"],
["رأس السنة القبطية (النيروز)",0,[1,1],"e"],
["عيد الصليب",[9,14],[1,17],"w"],
["عيد الميلاد المجيد",[12,25],[4,29],"w"],
["ختان السيد المسيح",[1,1],[5,6],"w"],
["عيد الغطاس",[1,6],[5,11],"w"],
["عرس قانا الجليل",0,[5,13],"e"],
["دخول السيد المسيح الهيكل",[2,2],[6,8],"w"],
["البشارة",[3,25],[7,29],"w"],
["استشهاد مارجرجس (شفيع الكنيسة)",[4,23],[8,23],"e"],
["دخول العائلة المقدسة أرض مصر",0,[9,24],"e"],
["عيد الرسل بطرس وبولس",[6,29],[11,5],"w"],
["عيد التجلي",[8,6],[12,13],"w"],
["انتقال السيدة العذراء",[8,15],[12,16],"w"]
];
function startOfDay(d){var x=new Date(d.getTime());x.setHours(0,0,0,0);return x;}
function nextDate(m,day){var t=startOfDay(new Date()),y=t.getFullYear(),d=new Date(y,m-1,day);d=startOfDay(d);if(d<t){d=new Date(y+1,m-1,day);d=startOfDay(d);}return d;}
function copticJD(y,m,d){return 1824665+365*(y-1)+Math.floor((y-1)/4)+30*(m-1)+d-1;}
function jdToDate(jd){var l=jd+68569,n=Math.floor(4*l/146097);l=l-Math.floor((146097*n+3)/4);var i=Math.floor(4000*(l+1)/1461001);l=l-Math.floor(1461*i/4)+31;var j=Math.floor(80*l/2447);var day=l-Math.floor(2447*j/80);l=Math.floor(j/11);var month=j+2-12*l,year=100*(n-49)+i+l;return new Date(year,month-1,day);}
function copticDate(cy,cm,cd){return jdToDate(copticJD(cy,cm,cd));}
function copticNext(cm,cd){var t=startOfDay(new Date()),base=t.getFullYear()-284;for(var k=-1;k<4;k++){var g=copticDate(base+k,cm,cd);if(g>=t)return g;}return copticDate(base+4,cm,cd);}
function daysTo(d){return Math.round((d-startOfDay(new Date()))/86400000);}
var WD=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];var MO=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];function fmt(d){return WD[d.getDay()]+' '+d.getDate()+' '+MO[d.getMonth()]+' '+d.getFullYear();}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function rr(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
function loadImg(src){return new Promise(function(res){var i=new Image();i.crossOrigin='anonymous';i.onload=function(){res(i)};i.onerror=function(){res(null)};i.src=src;});}
function wrap(ctx,text,maxW){var words=String(text).split(' '),lines=[],cur='';for(var i=0;i<words.length;i++){var t=cur?cur+' '+words[i]:words[i];if(ctx.measureText(t).width>maxW&&cur){lines.push(cur);cur=words[i];}else{cur=t;}}if(cur)lines.push(cur);return lines;}
function buildCard(name,w,e,same,main,md,od){
  var W=1080,H=1400,c=document.createElement('canvas');c.width=W;c.height=H;var ctx=c.getContext('2d');
  return loadImg('logo-mark.png').then(function(logo){
    ctx.fillStyle='#F6EBDD';ctx.fillRect(0,0,W,H);
    rr(ctx,60,60,W-120,H-120,54);ctx.fillStyle='#FFFFFF';ctx.fill();
    ctx.lineWidth=6;ctx.strokeStyle='#F0E2C6';ctx.stroke();
    ctx.textAlign='right';ctx.direction='rtl';ctx.fillStyle='#B08A4C';ctx.font='700 25px '+AR;
    ctx.fillText('كنيسة مارجرجس',W-112,138);ctx.fillText('للأقباط الكاثوليك بجهينة',W-112,170);
    ctx.textAlign='center';ctx.fillStyle='#C9A227';ctx.font='700 34px '+AR;
    ctx.fillText('كل عام وأنتم بخير',W/2,252);
    var size=78;ctx.font='700 '+size+'px '+AR;
    var lines=wrap(ctx,name,900);
    while(lines.length>3&&size>44){size-=4;ctx.font='700 '+size+'px '+AR;lines=wrap(ctx,name,900);}
    ctx.fillStyle='#7A2E2E';var y=372;
    lines.forEach(function(l){ctx.fillText(l,W/2,y);y+=size+12;});
    var ringY=y+150;
    ctx.beginPath();ctx.arc(W/2,ringY,190,0,Math.PI*2);ctx.fillStyle='#FBF4E6';ctx.fill();
    ctx.lineWidth=8;ctx.strokeStyle='#C9A227';ctx.stroke();
    if(logo){var s=Math.min(300,320),lw=s, lh=s*logo.height/logo.width; if(lh>s){lh=s;lw=s*logo.width/logo.height;}ctx.save();ctx.beginPath();ctx.arc(W/2,ringY,Math.min(lw,lh)/2+6,0,Math.PI*2);ctx.closePath();ctx.clip();ctx.fillStyle='#FFFFFF';ctx.fillRect(W/2-lw/2,ringY-lh/2,lw,lh);ctx.drawImage(logo,W/2-lw/2,ringY-lh/2,lw,lh);ctx.restore();}
    else{ctx.fillStyle='#C9A227';ctx.font='700 90px '+AR;ctx.fillText('✝',W/2,ringY+32);}
    ctx.fillStyle='#3B2A26';ctx.font='700 38px '+AR;
    if(same){ctx.fillText('غربي وشرقي: '+fmt(e),W/2,ringY+320);}
    else{
      ctx.fillText((main==='w'?'غربي':'شرقي')+': '+fmt(md),W/2,ringY+312);
      ctx.fillStyle='#8A6D1F';ctx.font='600 30px '+AR;
      if(od)ctx.fillText((main==='w'?'شرقي':'غربي')+': '+fmt(od),W/2,ringY+372);
    }
    ctx.fillStyle='#8A6D1F';ctx.font='600 34px '+AR;
    ctx.fillText('بركة العيد تكون مع الجميع',W/2,ringY+456);
    ctx.strokeStyle='#E6D3A3';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(W/2-150,ringY+506);ctx.lineTo(W/2+150,ringY+506);ctx.stroke();
    ctx.fillStyle='#B08A4C';ctx.font='600 26px '+AR;
    ctx.fillText('كنيسة مارجرجس للأقباط الكاثوليك بجهينة',W/2,H-96);
    return c;
  });
}
function shareCanvas(c,name){
  return new Promise(function(res){
    var done=false;
    function fin(v){if(done)return;done=true;res(v);}
    setTimeout(function(){fin('timeout')},2500);
    try{
      var url=c.toDataURL('image/png');
      var br=null;
      try{br=(window.Native&&Native.shareImage)?Native:null;}catch(e){br=null;}
      if(br){
        try{br.shareImage(url.split(',')[1],name||'بطاقة معايدة');fin('shared');return;}catch(e){}
      }
    }catch(e){fin('no');return;}
    try{
      c.toBlob(function(bl){
        if(!bl){fin('no');return;}
        var f=null;try{f=new File([bl],'feast.png',{type:'image/png'});}catch(e){}
        if(f&&navigator.share&&navigator.canShare&&navigator.canShare({files:[f]})){
          navigator.share({files:[f],title:name,text:'كل عام وأنتم بخير'}).then(function(){fin('shared')}).catch(function(e){fin(e&&e.name==='AbortError'?'cancel':'no')});
          return;
        }
        fin('no');
      },'image/png');
    }catch(e){fin('no');}
  });
}
window.__fcShareVer='v3';
function css(){if(document.getElementById('fc-css'))return;var s=document.createElement('style');s.id='fc-css';
s.textContent='.fc-ov{position:fixed;inset:0;background:rgba(30,20,16,.82);z-index:99990;display:flex;align-items:flex-start;justify-content:center;padding:14px;overflow:auto;direction:rtl}'
+'.fc-box{background:#fdf8f0;color:#3b2a26;width:100%;max-width:520px;border-radius:20px;padding:16px 14px 18px;margin-top:8px}'
+'.fc-h{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}.fc-h b{font-size:18px}'
+'.fc-x{border:0;background:#eee5d6;border-radius:10px;padding:8px 12px;font-family:inherit;font-size:15px}'
+'.fc-i{display:flex;justify-content:space-between;align-items:center;gap:8px;border:1px solid #e2d5c2;background:#fff;border-radius:14px;padding:11px 12px;margin-bottom:8px;font-family:inherit;font-size:15px;width:100%;text-align:right}'
+'.fc-i small{opacity:.65;font-size:12px}.fc-badge{background:#c9a22722;color:#8a6d1f;border-radius:9px;padding:2px 8px;font-size:12px;font-weight:700;white-space:nowrap}'
+'.fc-img{width:100%;border-radius:14px;display:block;margin-top:6px}'
+'.fc-sh{width:100%;border:0;background:#c9a24b;color:#2b1a12;border-radius:14px;padding:13px;font-family:inherit;font-size:16px;font-weight:700;margin-top:10px}'
+'.fc-back{width:100%;border:0;background:#eee5d6;border-radius:14px;padding:11px;font-family:inherit;font-size:15px;margin-top:8px}';
document.head.appendChild(s);}
function feastDates(f){var w=f[1]?nextDate(f[1][0],f[1][1]):null;var e=copticNext(f[2][0],f[2][1]);if(f[0].indexOf('الميلاد')>=0){e=nextDate(1,7);}var same=!!(w&&e&&w.getTime()===e.getTime());var main=(f[3]==='e'||!w)?'e':'w';var md=main==='e'?e:w,od=main==='e'?w:e;return{w:w,e:e,same:same,main:main,md:md,od:od,best:md};}
function openList(){
  css();
  var rows=FEASTS.map(function(f,i){var x=feastDates(f);return{i:i,n:f[0],x:x,k:daysTo(x.best)};}).sort(function(a,b){return a.k-b.k;});
  var html='<div class="fc-ov" id="fc-ov"><div class="fc-box"><div class="fc-h"><b>بطاقات الأعياد</b><button class="fc-x" id="fc-x">إغلاق</button></div>';
  rows.slice(0,6).forEach(function(r){
    var when=r.k===0?'النهاردة':(r.k===1?'بكرة':'بعد '+r.k+' يوم');
    var sub='';
    if(r.x.same){sub='<small>غربي وشرقي: '+esc(fmt(r.x.e))+'</small>';}
    else{
      sub+='<small><b>'+(r.x.main==='w'?'غربي':'شرقي')+': '+esc(fmt(r.x.md))+'</b></small>';
      if(r.x.od)sub+='<small>'+(r.x.main==='w'?'شرقي':'غربي')+': '+esc(fmt(r.x.od))+'</small>';
    }
    html+='<button class="fc-i" data-i="'+r.i+'"><span>'+esc(r.n)+'<br>'+sub+'</span><span class="fc-badge">'+when+'</span></button>';
  });
  html+='<div style="font-size:12.5px;opacity:.7;margin-top:6px">غربي = تاريخ الكنيسة الكاثوليكية، شرقي = تاريخ الكنيسة القبطية. اضغط على العيد لعمل بطاقة معايدة جاهزة للمشاركة.</div></div></div>';
  var d=document.createElement('div');d.innerHTML=html.trim();var ov=d.firstChild;document.body.appendChild(ov);
  ov.querySelector('#fc-x').onclick=function(){ov.remove()};
  Array.prototype.forEach.call(ov.querySelectorAll('.fc-i'),function(b){b.onclick=function(){var i=+b.getAttribute('data-i');ov.remove();openCard(i);}});
}
function openCard(i){
  if(typeof i==='string'){for(var k=0;k<FEASTS.length;k++){if(FEASTS[k][0]===i){i=k;break;}}}
  var f=FEASTS[i];if(!f)return;
  var x=feastDates(f);
  css();
  var ov=document.createElement('div');ov.className='fc-ov';ov.id='fc-ov';
  ov.innerHTML='<div class="fc-box"><div class="fc-h"><b>'+esc(f[0])+'</b><button class="fc-x" id="fc-x">إغلاق</button></div><div id="fc-prev" style="text-align:center;font-size:13px;opacity:.7">جاري تجهيز البطاقة…</div></div>';
  document.body.appendChild(ov);
  ov.querySelector('#fc-x').onclick=function(){ov.remove()};
  buildCard(f[0],x.w,x.e,x.same,x.main,x.md,x.od).then(function(c){
    var prev=ov.querySelector('#fc-prev');prev.innerHTML='';
    var img=document.createElement('img');img.className='fc-img';img.src=c.toDataURL('image/png');prev.appendChild(img);
    var sh=document.createElement('button');sh.className='fc-sh';sh.textContent='مشاركة كصورة';
    var bk=document.createElement('button');bk.className='fc-back';bk.textContent='عيد تاني';bk.onclick=function(){ov.remove();openList();};
    prev.appendChild(sh);prev.appendChild(bk);
    sh.onclick=function(){sh.disabled=true;sh.textContent='جاري المشاركة…';var fin=function(r){sh.disabled=false;sh.textContent=(r==='shared'?'تمت المشاركة ✓':(r==='cancel'?'مشاركة كصورة':(r==='timeout'?'المشاركة اتأخرت، جرّب تاني':'المشاركة مش متاحة على الجهاز ده')))};shareCanvas(c,f[0]).then(fin).catch(function(){fin('no')});};
  });
}
window.feastCards=openList;
window.feastCard=openCard;
/* home tile */
(function(){function add(){if(typeof cur!=="undefined"&&cur!=="home")return;if(document.getElementById("fc51tile"))return;var y=document.getElementById("body");if(!y)return;
var b=document.createElement("button");b.id="fc51tile";b.className="tile";b.type="button";
b.innerHTML="<b>بطاقات الأعياد</b><span>بطاقة معايدة جاهزة للمشاركة، بالتاريخ الغربي والشرقي</span>";
b.onclick=function(){openList()};
var t=y.querySelector(".tile");if(t&&t.parentNode)t.parentNode.insertBefore(b,t);else y.appendChild(b);}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",add);else add();
setTimeout(add,800);setTimeout(add,2500);})();
})();
