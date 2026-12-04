/* تعديل الصورة قبل الحفظ: تحريك بإصبع، تكبير بإصبعين أو بالشريط، والمحفوظ هو اللي بيتقص فعلا */
(function(){try{if(window.__padj)return;window.__padj=1;
var OUT=512;                     /* حجم الصورة المحفوظة */
function E(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function mk(){var d=document.createElement('div');d.id='padj';
 d.style.cssText='position:fixed;inset:0;z-index:900;background:#141010;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:18px;direction:rtl;font-family:inherit;color:#f1e8e2';
 d.innerHTML='<div style="font-size:19px;font-weight:800">عدّل صورتك</div>'
  +'<div id="padjBox" style="position:relative;overflow:hidden;border-radius:18px;background:#000;touch-action:none;box-shadow:0 10px 40px rgba(0,0,0,.5)">'
  +'<img id="padjImg" alt="" style="position:absolute;left:50%;top:50%;transform-origin:50% 50%;will-change:transform;pointer-events:none">'
  +'<div style="position:absolute;inset:0;pointer-events:none;box-shadow:0 0 0 1px rgba(255,255,255,.25) inset;border-radius:18px"></div></div>'
  +'<div style="font-size:13px;color:#b9aaa2;text-align:center;max-width:320px;line-height:1.6">حرّك الصورة بإصبعك، وكبّرها بإصبعين أو بالشريط</div>'
  +'<input id="padjZ" type="range" min="100" max="400" value="100" style="width:min(320px,80vw);accent-color:#c9a24b">'
  +'<div style="display:flex;gap:10px;width:min(320px,80vw)">'
  +'<button type="button" id="padjOk" style="flex:1;padding:14px;border:0;border-radius:14px;background:#c9a24b;color:#241a10;font:800 16px/1 inherit">تمّ</button>'
  +'<button type="button" id="padjNo" style="flex:1;padding:14px;border:1px solid #4a3a35;border-radius:14px;background:transparent;color:#f1e8e2;font:700 16px/1 inherit">إلغاء</button>'
  +'</div>';
 return d}
var ov=null,img=null,box=null,st=null,done=null;
function clamp(){if(!st||!img)return;var C=st.C,dw=img.naturalWidth*st.k,dh=img.naturalHeight*st.k;
 var mx=Math.max(0,(dw-C)/2),my=Math.max(0,(dh-C)/2);
 st.tx=Math.max(-mx,Math.min(mx,st.tx));st.ty=Math.max(-my,Math.min(my,st.ty))}
function paint(){if(!st||!img)return;img.style.width=(img.naturalWidth*st.k)+'px';img.style.height=(img.naturalHeight*st.k)+'px';
 img.style.transform='translate(-50%,-50%) translate('+st.tx+'px,'+st.ty+'px)'}
function open(src,onDone){close();done=onDone;ov=mk();document.body.appendChild(ov);
 box=ov.querySelector('#padjBox');img=ov.querySelector('#padjImg');
 var C=Math.min(340,Math.round(Math.min(window.innerWidth,window.innerHeight)*0.55));
 st={C:C,k:1,tx:0,ty:0,zoom:1};
 box.style.width=C+'px';box.style.height=C+'px';
 img.onload=function(){var k0=Math.max(C/img.naturalWidth,C/img.naturalHeight);st.k0=k0;st.k=k0;st.tx=0;st.ty=0;paint()};
 img.src=src;
 var z=ov.querySelector('#padjZ');
 z.oninput=function(){if(!st)return;st.zoom=Number(this.value)/100;st.k=st.k0*st.zoom;clamp();paint()};
 ov.querySelector('#padjNo').onclick=function(){close()};
 ov.querySelector('#padjOk').onclick=function(){apply()};
 bind()}
function bind(){if(!box)return;var pts={},start=null,pinch=null;
 function pos(e){var r=box.getBoundingClientRect();return{x:e.clientX-r.left-C0()/2,y:e.clientY-r.top-C0()/2}}
 function C0(){return st?st.C:0}
 box.addEventListener('pointerdown',function(e){try{box.setPointerCapture(e.pointerId)}catch(_){}pts[e.pointerId]=1;last[e.pointerId]={x:e.clientX,y:e.clientY};
  if(Object.keys(pts).length===1){start={x:e.clientX,y:e.clientY,tx:st.tx,ty:st.ty}}else if(Object.keys(pts).length===2){pinch={d:dist(),k:st.k}}});
 box.addEventListener('pointermove',function(e){if(!(e.pointerId in pts)||!st)return;
  if(Object.keys(pts).length===1&&start){st.tx=start.tx+(e.clientX-start.x);st.ty=start.ty+(e.clientY-start.y);clamp();paint()}
  else if(Object.keys(pts).length===2&&pinch){var r=dist()/(pinch.d||1);st.k=Math.max(st.k0,Math.min(st.k0*4,pinch.k*r));clamp();paint()}});
 function up(e){delete pts[e.pointerId];if(Object.keys(pts).length===0){start=null;pinch=null}else if(Object.keys(pts).length===1){pinch=null;var k=Object.keys(pts)[0];start={x:last[k].x,y:last[k].y,tx:st.tx,ty:st.ty}}}
 box.addEventListener('pointerup',up);box.addEventListener('pointercancel',up);
 var last={};
 box.addEventListener('pointermove',function(e){last[e.pointerId]={x:e.clientX,y:e.clientY}});
 function dist(){var k=Object.keys(pts);if(k.length<2)return 0;var a=last[k[0]],b=last[k[1]];if(!a||!b)return 0;return Math.hypot(a.x-b.x,a.y-b.y)}}
function apply(){try{if(!st||!img||!img.naturalWidth)return;var C=st.C;
 var sw=C/st.k,sh=C/st.k;var sx=img.naturalWidth/2-st.tx/st.k, sy=img.naturalHeight/2-st.ty/st.k;
 var c=document.createElement('canvas');c.width=c.height=OUT;
 c.getContext('2d').drawImage(img,sx,sy,sw,sh,0,0,OUT,OUT);
 var d=c.toDataURL('image/jpeg',0.9);var f=done;close();window.__padjBusy=1;try{if(f)f(d)}finally{window.__padjBusy=0}}catch(e){close()}}
function close(){if(ov&&ov.parentNode)ov.parentNode.removeChild(ov);ov=null;img=null;box=null;st=null;done=null}
/* file picker: take over before the app saves the raw photo */
document.addEventListener('change',function(e){var t=e.target;
 if(!t||t.tagName!=='INPUT'||t.type!=='file'||t.id!=='bdPhotoInput')return;
 var f=t.files&&t.files[0];if(!f)return;
 e.stopPropagation();e.preventDefault();
 var rd=new FileReader();rd.onload=function(){open(String(rd.result),function(d){try{if(typeof window.bdNativePhoto==='function')window.bdNativePhoto(d);else{var st2=JSON.parse(localStorage.getItem('church_birthday_v2')||'{}');st2.photo=d;localStorage.setItem('church_birthday_v2',JSON.stringify(st2))}}catch(x){}});t.value=''};
 rd.readAsDataURL(f)},true);
/* a photo coming from the phone camera sheet goes through the same step */
try{var nb=window.bdNativePhoto;if(typeof nb==='function')window.bdNativePhoto=function(d){if(window.__padjBusy||!d||String(d).indexOf('data:image')!==0)return nb.apply(this,arguments);open(String(d),function(x){window.__padjBusy=1;try{nb.call(window,x)}finally{window.__padjBusy=0}})}}catch(e){}
window.__padjOpen=open;
}catch(e){}})();
