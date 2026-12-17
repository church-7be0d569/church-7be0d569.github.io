// Extras 36: daily reading plan gets the same verse actions as the Bible reader (tap a verse: color, copy, explain, favorite, share image).
if(typeof plan==="function"){const _p36=plan;plan=function(){_p36();try{const p=PLAN[planI()],b=p[0],c=p[1]-1,h=HL(),box=document.querySelector("#body .txt");if(!box)return;sel=null;
const ps=[...box.querySelectorAll(":scope > p")];ps.forEach((e,k)=>{if(e.classList.contains("v"))return;const key=hk(b,c,k),col=h[key];e.className="v";e.id="v"+k;if(col)e.style.background=COL[col][0];e.setAttribute("onclick","pick("+b+","+c+","+k+")");const d=document.createElement("div");d.className="pal";d.id="p"+k;d.hidden=true;e.after(d)});
const sb=[...document.querySelectorAll("#body .sub")].find(x=>x.textContent.indexOf("اليوم")===0);if(sb){const n=document.createElement("p");n.className="sub";n.textContent="اضغط على آية لتلوينها أو نسخها أو شرحها أو مشاركتها";sb.after(n)}
if(typeof mark==="function")mark(b,c)}catch(e){}}}
