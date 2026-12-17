/* pts75.js v3: keeps quiz points (wq_pts) when the browser drops localStorage, restores the server's stored value when the phone has none, and repaints the home points chip (skeleton + header) so it never shows a stale 0. */
(function(){try{
var K="wq_pts",C="sk74v",mem=null,S=Storage.prototype,g=S.getItem,s=S.setItem,r=S.removeItem;
function ck(){try{var m=document.cookie.match(/(?:^|; )wq_pts=(-?\d{1,6})/);return m?m[1]:null}catch(e){return null}}
function wc(v){try{document.cookie="wq_pts="+v+";path=/;max-age=31536000;SameSite=Lax"}catch(e){}}
function isLS(o){try{return o===window.localStorage}catch(e){return false}}
function cur(){var v=null;try{v=mem!==null?mem:ck()}catch(e){}return v}
function val(){var v=null;try{v=g.call(window.localStorage,K)}catch(e){}if(v===null||v===undefined)v=cur();var n=parseInt(v==null?"":String(v),10);if(!isFinite(n))n=0;return String(n)}
function paint(){try{
var v=val();
["sk-hnm10pv","hnm10pv"].forEach(function(id){try{var el=document.getElementById(id);if(el&&el.textContent!==v)el.textContent=v}catch(e){}});
try{var c=JSON.parse(g.call(window.localStorage,C)||"{}")||{};if(String(c.p==null?"":c.p)!==v){c.p=v;s.call(window.localStorage,C,JSON.stringify(c))}}catch(e){}
try{if(window.v44upd)v44upd()}catch(e){}
}catch(e){}}
window.pts75upd=paint;
S.getItem=function(k){if(k===K&&isLS(this)){var v=null;try{v=g.call(this,k)}catch(e){}if(v===null||v===undefined){v=mem!==null?mem:ck()}return v===undefined?null:v}return g.call(this,k)};
S.setItem=function(k,v){if(k===K&&isLS(this)){mem=String(v);wc(mem);try{var q=s.call(this,k,v)}catch(e){paint();return}setTimeout(paint,0);return q}return s.call(this,k,v)};
S.removeItem=function(k){if(k===K&&isLS(this)){mem=null;try{document.cookie="wq_pts=;path=/;max-age=0"}catch(e){}}var q=r.call(this,k);setTimeout(paint,0);return q};
var F=window.fetch;
if(F)window.fetch=function(){var p=F.apply(this,arguments);try{var u=String((arguments[0]&&arguments[0].url)||arguments[0]||"");if(/\/dev\/ping/.test(u)){p.then(function(res){try{res.clone().json().then(function(j){try{var has=localStorage.getItem(K);var srv=(j&&typeof j.pt==="number"&&isFinite(j.pt)&&Math.abs(j.pt)<1e6)?Math.trunc(j.pt):null;if(srv!==null){if(has===null||parseInt(has,10)<srv){try{window.__ptq_off=1}catch(e){}try{localStorage.setItem(K,String(srv))}catch(e){}try{window.__ptq_off=0}catch(e){}}paint()}}catch(e){}}).catch(function(){})}catch(e){}}).catch(function(){})}}catch(e){}return p};
[0,600,1200,2000,3000,4500,7000,11000].forEach(function(t){setTimeout(paint,t)});
try{window.addEventListener("pageshow",paint);document.addEventListener("visibilitychange",paint)}catch(e){}
try{paint()}catch(e){}
}catch(e){}})();
