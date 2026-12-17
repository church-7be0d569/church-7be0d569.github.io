/* gsearch: بحث شامل في التطبيق — الكتاب المقدس، مكتبة الكنيسة، القديسون، الأعياد */
(function(){
if(window.__gs)return;window.__gs=1;
var AR='٠١٢٣٤٥٦٧٨٩';
function arNum(n){return String(n).replace(/[0-9]/g,function(c){return AR[+c]})}
function nz(t){return String(t==null?'':t).toLowerCase()
 .replace(/[\u064B-\u0652\u0670\u0640\u06D6-\u06ED\u200c\u200d]/g,'')
 .replace(/[\u0623\u0625\u0622\u0671]/g,'\u0627')
 .replace(/\u0649/g,'\u064A')
 .replace(/\u0629/g,'\u0647')
 .replace(/\u0624/g,'\u0648')
 .replace(/\u0626/g,'\u064A')
 .replace(/[\u0660-\u0669]/g,function(c){return String(c.charCodeAt(0)-0x0660)})
 .replace(/[\u06F0-\u06F9]/g,function(c){return String(c.charCodeAt(0)-0x06F0)})
 .replace(/[^\u0600-\u06FF0-9a-zA-Z ]/g,' ')
 .replace(/\s+/g,' ').trim()}
var IDX=null;
function loadIdx(cb){
 if(window.SIDX){IDX=window.SIDX;return cb()}
 var s=document.createElement('script');s.src='search_idx.js?v=1';s.async=true;
 s.onload=function(){IDX=window.SIDX||null;cb()};s.onerror=function(){cb()};
 document.head.appendChild(s)}
function esc(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

function rows(q){
 if(!IDX)return [];
 var nq=nz(q);if(!nq)return [];
 var out=[];
 var i,x;
 for(i=0;i<IDX.b.length;i++){x=IDX.b[i];if(nz(x[1]).indexOf(nq)>=0)out.push({g:'b',t:x[1],s:arNum(x[2])+' إصحاح',n:x[0]})}
 for(i=0;i<IDX.l.length;i++){x=IDX.l[i];if(nz(x[1]).indexOf(nq)>=0||nz(x[2]).indexOf(nq)>=0)out.push({g:'l',t:x[1],s:x[2]||'مكتبة الكنيسة',n:x[0]})}
 for(i=0;i<IDX.s.length;i++){x=IDX.s[i];if(nz(x[0]).indexOf(nq)>=0)out.push({g:'s',t:x[0],s:dt(x[1],x[2]),n:i})}
 for(i=0;i<IDX.f.length;i++){x=IDX.f[i];if(nz(x[0]).indexOf(nq)>=0)out.push({g:'f',t:x[0],s:dt(x[1],x[2]),n:i})}
 return out}

var GROUPS={b:'الكتاب المقدس',l:'مكتبة الكنيسة',s:'القديسون',f:'الأعياد'};
var MO=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
function dt(m,d){m=+m||0;d=+d||0;if(!m||!d)return 'تذكار متغيّر';return arNum(d)+' '+MO[m-1]}
function paint(q){
 var box=document.getElementById('gsr');if(!box)return;
 var r=rows(q);
 if(!nz(q)){box.innerHTML='<p class="gsh">اكتب اسم سفر، أو كتاب، أو قديس، أو عيد.</p>';return}
 if(!r.length){box.innerHTML='<p class="gsh">مفيش نتايج لـ«'+esc(q)+'».</p>';return}
 var h='',last='',k=0,shown=0;
 for(var i=0;i<r.length&&shown<60;i++){
  var x=r[i];
  if(x.g!==last){h+='<h3 class="gsg">'+GROUPS[x.g]+'</h3>';last=x.g}
  h+='<div class="gsi" onclick="gsOpen('+i+')" data-k="'+i+'"><b>'+esc(x.t)+'</b><span>'+esc(x.s)+'</span></div>';
  shown++}
 window.__gsr=r;
 box.innerHTML=h}
function open(){
 var d=document.getElementById('gs');
 if(!d){
  d=document.createElement('div');d.id='gs';
  d.innerHTML='<div class="gsw"><div class="gsb"><input id="gsq" placeholder="ابحث… سفر، كتاب، قديس، عيد" autocomplete="off"><button class="gsx" onclick="gsClose()">إلغاء</button></div><div id="gsr" class="gsres"></div></div>';
  document.body.appendChild(d);
  document.getElementById('gsq').addEventListener('input',function(){paint(this.value)});
 }
 d.style.display='block';
 loadIdx(function(){paint(document.getElementById('gsq').value||'')});
 setTimeout(function(){try{document.getElementById('gsq').focus()}catch(e){}},120)}
function close(){var d=document.getElementById('gs');if(d)d.style.display='none'}
function go(k){
 var r=(window.__gsr||[])[k];if(!r)return;
 close();
 try{
  if(r.g==='b'){chs(r.n-1);return}
  if(r.g==='l'){libLoad(function(){var i=-1;for(var z=0;z<(window.LIB||[]).length;z++){if(LIB[z].id===r.n){i=z;break}}if(i>=0){libOpen(i,'lib')}else{var b=document.getElementById('gsr');if(b)b.innerHTML='<p class="gsh">الكتاب مش موجود في النسخة دي.</p>';var d=document.getElementById('gs');if(d)d.style.display='block'}});return}
  if(r.g==='s'){saintOne(r.n);return}
  if(r.g==='f'){cal();return}
 }catch(e){}
}
var css=document.createElement('style');
css.textContent='.gs-hb{position:absolute!important;top:14px!important;left:76px!important;right:auto!important;width:46px!important;height:46px!important;border-radius:14px;border:1px solid #e9dfd3;background:#fff!important;box-shadow:0 1px 4px rgba(0,0,0,.06);display:flex;align-items:center;justify-content:center;padding:0;color:#b3192b;font-size:0!important}'
+'#gs{display:none;position:fixed;inset:0;z-index:9999;background:#fff}'
+'#gs .gsw{height:100%;display:flex;flex-direction:column}'
+'#gs .gsb{display:flex;gap:8px;padding:10px;border-bottom:1px solid #e5e5e5;background:#14532d}'
+'#gs input{flex:1;font:16px Tahoma,Arial,sans-serif;padding:10px 12px;border-radius:10px;border:0;outline:0;direction:rtl}'
+'#gs .gsx{background:#fff;color:#14532d;border:0;border-radius:10px;padding:0 12px;font:14px Tahoma,Arial,sans-serif;font-weight:700}'
+'#gs .gsres{flex:1;overflow:auto;padding:6px 12px 40px;direction:rtl;font-family:Tahoma,Arial,sans-serif}'
+'#gs .gsg{margin:14px 0 6px;font-size:14px;color:#14532d;border-bottom:1px solid #e8e8e8;padding-bottom:4px}'
+'#gs .gsi{display:flex;justify-content:space-between;gap:10px;padding:11px 4px;border-bottom:1px solid #f0f0f0;font-size:15px;cursor:pointer}'
+'#gs .gsi b{font-weight:600;color:#222}'
+'#gs .gsi span{color:#777;font-size:12.5px;white-space:nowrap}'
+'#gs .gsh{padding:24px 6px;color:#777;text-align:center;font-size:14px}';
document.head.appendChild(css);
window.gsOpen=go;window.gsClose=close;window.gsearch=open;
function mount(n){
 n=n||0;
 try{
  if(document.querySelector('.gs-hb'))return;
  var bells=[].slice.call(document.querySelectorAll('.nt-bell'));var bell=null;
  for(var i=0;i<bells.length;i++){if(bells[i].offsetParent!==null){bell=bells[i];break}}
  if(!bell)bell=bells[0]||document.querySelector('body>header button');
  if(!bell){if(n<25)setTimeout(function(){mount(n+1)},600);return}
  var b=document.createElement('button');
  b.className='gs-hb';b.type='button';b.tabIndex=-1;b.setAttribute('aria-label','بحث');
  b.setAttribute('style','position:absolute!important;top:14px!important;left:76px!important;right:auto!important;width:46px!important;height:46px!important;border-radius:14px;border:1px solid #e9dfd3;background:#fff!important;box-shadow:0 1px 4px rgba(0,0,0,.06);display:flex;align-items:center;justify-content:center;padding:0;color:#b3192b;font-size:0!important;z-index:5');
  b.innerHTML='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"></circle><path d="M15.6 15.6 21 21"></path></svg>';
  b.onclick=open;
  bell.parentNode.insertBefore(b,bell.nextSibling);
 }catch(e){}
}
var _mt=0;function tick(){mount(0);if(++_mt<25)setTimeout(tick,800)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',tick);else tick();
try{var _mo=new MutationObserver(function(){if(!document.querySelector('.gs-hb'))mount(0)});
function _ob(){if(document.body){_mo.observe(document.body,{childList:true,subtree:true});var ap=document.getElementById('app');if(ap){try{_mo.observe(ap,{childList:true,subtree:true})}catch(e){}}mount(0)}else setTimeout(_ob,500)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',_ob);else _ob();}catch(e){}


})();
