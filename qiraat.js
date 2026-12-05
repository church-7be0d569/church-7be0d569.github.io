/* قراءات اليوم — screen built from the app's own katameros.js (references) and bible.js (text) */
(function(){try{
if(window.__qr)return;window.__qr=1;
var CMN=["توت","بابة","هاتور","كيهك","طوبة","أمشير","برمهات","برمودة","بشنس","بؤونة","أبيب","مسرى","النسئ"];
function _lp(y){return (y%4===0&&y%100!==0)||y%400===0}
function _cny(gy){return Date.UTC(gy,8,_lp(gy+1)?12:11)}
function copticToday(){var s=new Date().toLocaleString('en-US',{timeZone:'Africa/Cairo'}),d=new Date(s);var t=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate(),12);var gy=new Date(t).getUTCFullYear(),st=_cny(gy),cy=gy-283;if(t<st){st=_cny(gy-1);cy=gy-284}var n=Math.floor((t-st)/864e5);return {y:cy,m:Math.floor(n/30)+1,d:n%30+1}}
var SLOT={0:"المزمور",1:"الإنجيل",2:"البولس",3:"الكاثوليكون",4:"الإبركسيس"};
var SVC={0:"عشية",1:"باكر",2:"القداس"};
var ORDER={2:[2,3,4,0,1],0:[0,1],1:[0,1]};
function ar(n){return String(n).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})}
function cairoKey(){try{var p=new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Cairo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());return p}catch(e){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}}
function bib(){try{if(typeof BIBLE!=='undefined'&&BIBLE)return BIBLE}catch(e){}return window.BIBLE||{}}
function kat(){try{if(typeof KAT!=='undefined'&&KAT)return KAT}catch(e){}return window.KAT||{}}
function verses(book,c1,v1,c2,v2){var BB=bib(),b=BB[book];if(!b)return null;var out=[];
 for(var c=c1;c<=c2;c++){var arr=(b.ch||[])[c-1];if(!arr)return null;var s=(c===c1?v1:1),e=(c===c2?v2:arr.length);
  for(var v=s;v<=e;v++)if(arr[v-1])out.push({n:v,t:arr[v-1]});}return out.length?out:null}
function esc(s){return String(s).replace(/[&<>]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
function build(){
 var K=kat(),key=cairoKey(),day=K[key];
 var cp=copticToday();
 var head='<div class="qhead"><h1>قراءات النهاردة</h1><div class="qsub">'+ar(cp.d)+' '+CMN[cp.m-1]+' '+ar(cp.y)+'</div></div>';
 if(!day)return head+'<div class="qempty">القراءات غير متاحة بعد</div>';
 var html='';
 for(var si=0;si<3;si++){var svc=[2,0,1][si];
  var rows=(day||[]).filter(function(r){return r[0]===svc});if(!rows.length)continue;
  var inner='',ord=ORDER[svc]||[0,1,2,3,4];
  for(var oi=0;oi<ord.length;oi++){var slot=ord[oi];
   var row=rows.filter(function(r){return r[1]===slot})[0];if(!row)continue;
   for(var ri=0;ri<row[2].length;ri++){var ref=row[2][ri];
    var book=ref[0],c1=ref[1],v1=ref[2],c2=ref[3],v2=ref[4],lxx=ref[5];
    var vs=verses(book,c1,v1,c2,v2);if(!vs)continue;
    var name=(bib()[book]&&bib()[book].n)||('سفر '+book);
    var label,cite;
    if(book===18){label='مزمور';cite='مزمور '+ar(lxx||c1)+' · '+ar(v1)+'-'+ar(v2)}
    else{label=SLOT[slot];cite=name+' '+ar(c1)+(c2!==c1?(':'+ar(v1)+'-'+ar(c2)+':'+ar(v2)):(':'+ar(v1)+'-'+ar(v2)))}
    inner+='<div class="qcard"><div class="qct"><span class="qlbl">'+label+'</span><span class="qcite">'+cite+'</span></div>';
    for(var vi=0;vi<vs.length;vi++)inner+='<div class="qv"><span class="qvn">'+ar(vs[vi].n)+'</span><span class="qvt">'+esc(vs[vi].t)+'</span></div>';
    inner+='</div>';
   }
  }
  html+='<section class="qsec"><h2>'+SVC[svc]+'</h2>'+inner+'</section>';
 }
 return head+(html||'<div class="qempty">القراءات غير متاحة بعد</div>');
}
window.openQiraat=function(){
 var old=document.getElementById('qwrap');if(old)old.parentNode.removeChild(old);
 var d=document.createElement('div');d.id='qwrap';
 d.innerHTML='<div class="qbar"><button type="button" onclick="closeQiraat()">رجوع</button><span>قراءات النهاردة</span></div><div class="qbody" id="qbody">'+build()+'</div>';
 document.body.appendChild(d);document.documentElement.style.overflow='hidden';
};
window.closeQiraat=function(){var d=document.getElementById('qwrap');if(d)d.parentNode.removeChild(d);document.documentElement.style.overflow=''};
function css(){if(document.getElementById('qcss'))return;
 var s=document.createElement('style');s.id='qcss';s.textContent=
 '#qwrap{position:fixed;inset:0;z-index:99999;background:#0f1115;color:#e8e6e1;overflow:auto;font-family:-apple-system,"Segoe UI",Tahoma,Arial,sans-serif}'
 +'#qwrap .qbar{position:sticky;top:0;display:flex;align-items:center;gap:10px;padding:10px 14px;background:#151821;border-bottom:1px solid #23262e;font-weight:700}'
 +'#qwrap .qbar button{background:#242a36;color:#e8e6e1;border:1px solid #333c4d;border-radius:10px;padding:6px 14px;font-size:14px;font-family:inherit}'
 +'#qwrap .qbody{padding:0 0 40px;line-height:1.9}'
 +'#qwrap .qhead{padding:16px 16px 6px;border-bottom:1px solid #23262e}'
 +'#qwrap .qhead h1{font-size:20px;margin:0 0 4px}'
 +'#qwrap .qsub{color:#9aa0aa;font-size:13px}'
 +'#qwrap .qsec{padding:12px 16px 2px}'
 +'#qwrap .qsec h2{font-size:15px;color:#c9a227;margin:8px 0 8px}'
 +'#qwrap .qcard{background:#171a21;border:1px solid #23262e;border-radius:14px;padding:12px 14px;margin:0 0 10px}'
 +'#qwrap .qct{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:6px}'
 +'#qwrap .qlbl{color:#c9a227;font-weight:700;font-size:14px}'
 +'#qwrap .qcite{color:#9aa0aa;font-size:12px}'
 +'#qwrap .qv{display:flex;gap:8px;font-size:15px;margin:2px 0}'
 +'#qwrap .qvn{color:#c9a227;font-size:11px;min-width:16px;padding-top:6px}'
 +'#qwrap .qvt{flex:1}'
 +'#qwrap .qempty{padding:40px 16px;text-align:center;color:#9aa0aa}';
 document.head.appendChild(s);
}
function tile(){
 try{
  if(typeof cur!=='undefined'&&cur!=='home'){var o=document.getElementById('qtile');if(o)o.remove();return}
  var b=document.getElementById('body');if(!b)return;
  if(document.getElementById('qtile'))return;
  var d=document.createElement('button');d.id='qtile';d.className='tile';d.type='button';
  d.innerHTML='<b>قراءات النهاردة</b><span>القراءات اللي بتتقرا النهاردة من الكتاب المقدس</span>';
  d.onclick=function(){css();window.openQiraat()};
  b.insertBefore(d,b.firstChild);
 }catch(e){}
}
css();setInterval(tile,900);document.addEventListener('DOMContentLoaded',tile);
}catch(e){}})();
