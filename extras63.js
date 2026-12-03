/* زرار الرجوع جوه الكتاب المقدس: يرجع مستوى واحد فوق (إصحاح -> قايمة إصحاحات السفر -> قايمة الأسفار -> اللي قبل الكتاب) من غير ما يعيد الصفحات اللي اتفتحت. شغال مع الخطافات في extras10.js */
(function(){
if(typeof books!=="function"||typeof chs!=="function"||typeof rd!=="function")return;
var _b=window.books,_c=window.chs,_r=window.rd;
window.__bibBT=null;
window.books=function(t){try{if(typeof cur!=="undefined"&&cur==="bible")window.__bibRep=1;window.__bibBT={lvl:0}}catch(e){}return _b.apply(this,arguments)};
window.chs=function(i){try{if(typeof cur!=="undefined"&&cur==="bible")window.__bibRep=1;window.__bibBT={lvl:1,i:i}}catch(e){}return _c.apply(this,arguments)};
window.rd=function(i,c){try{if(typeof cur!=="undefined"&&cur==="bible")window.__bibRep=1;window.__bibBT={lvl:2,i:i,c:c}}catch(e){}return _r.apply(this,arguments)};
})();
