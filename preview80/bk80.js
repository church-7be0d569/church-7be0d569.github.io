/* bk80: زرار الرجوع اللي جوه الشاشة يمشي زي زرار الرجوع بتاع الموبايل بالظبط:
   يرجع خطوة واحدة لآخر شاشة كان فيها، ولو مفيش شاشة قبلها يرجع للهدف القديم اللي على الزرار */
(function(){
if(window.__bk80)return;window.__bk80=1;
window.__bk=function(){
 try{
  var s=history.state||{};
  if(typeof s.n==="number"&&s.n>0&&!s.g&&!s.d){history.back();return true}
 }catch(e){}
 return false;
};
try{
 document.addEventListener("click",function(e){
  try{
   var t=e.target;
   if(!t||!t.closest)return;
   if(!t.closest(".back"))return;
   if(window.__bk()){e.preventDefault();e.stopPropagation()}
  }catch(e2){}
 },true);
}catch(e){}
})();
