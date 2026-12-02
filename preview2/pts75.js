/* pts75.js v1: keeps quiz points (wq_pts) even when the browser drops localStorage, and restores the server's stored value when the phone has none. */
(function(){try{
var K="wq_pts",mem=null,S=Storage.prototype,g=S.getItem,s=S.setItem,r=S.removeItem;
function ck(){try{var m=document.cookie.match(/(?:^|; )wq_pts=(-?\d{1,6})/);return m?m[1]:null}catch(e){return null}}
function wc(v){try{document.cookie="wq_pts="+v+";path=/;max-age=31536000;SameSite=Lax"}catch(e){}}
function isLS(o){try{return o===window.localStorage}catch(e){return false}}
S.getItem=function(k){if(k===K&&isLS(this)){var v=null;try{v=g.call(this,k)}catch(e){}if(v===null||v===undefined){v=mem!==null?mem:ck()}return v===undefined?null:v}return g.call(this,k)};
S.setItem=function(k,v){if(k===K&&isLS(this)){mem=String(v);wc(mem);try{return s.call(this,k,v)}catch(e){return}}return s.call(this,k,v)};
S.removeItem=function(k){if(k===K&&isLS(this)){mem=null;try{document.cookie="wq_pts=;path=/;max-age=0"}catch(e){}}return r.call(this,k)};
var F=window.fetch;
if(F)window.fetch=function(){var p=F.apply(this,arguments);try{var u=String(arguments[0]&&arguments[0].url||arguments[0]||"");if(/\/dev\/ping/.test(u)){p.then(function(res){try{res.clone().json().then(function(j){try{if(j&&typeof j.pt==="number"&&isFinite(j.pt)&&Math.abs(j.pt)<1e6&&localStorage.getItem(K)===null){localStorage.setItem(K,String(Math.trunc(j.pt)));if(window.v44upd)v44upd()}}catch(e){}}).catch(function(){})}catch(e){}}).catch(function(){})}}catch(e){}return p};
}catch(e){}})();
