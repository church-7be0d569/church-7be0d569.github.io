// Extras 6: share saint of the day as an image, reading stats.
const esc6=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
/* 3. share saint as image */
function saintImg(){const b=saintFor(),s=b.s,W=1080,H=1350,cv=document.createElement("canvas");cv.width=W;cv.height=H;const x=cv.getContext("2d");
const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,"#3b2a26");g.addColorStop(1,"#6b4a40");x.fillStyle=g;x.fillRect(0,0,W,H);
x.strokeStyle="#e3cf9a";x.lineWidth=6;x.strokeRect(40,40,W-80,H-80);x.lineWidth=2;x.strokeRect(58,58,W-116,H-116);
const F='"Noto Naskh Arabic","Droid Arabic Naskh","Traditional Arabic",Tahoma,Arial,sans-serif';x.direction="rtl";x.textAlign="center";
x.fillStyle="#e3cf9a";x.font="bold 100px "+F;x.fillText("✝",W/2,190);
x.font="34px "+F;x.fillText("قديس اليوم · "+FD(b.n),W/2,260);
x.fillStyle="#fbf4e0";x.font="bold 70px "+F;x.fillText(s[2],W/2,360);
let fs=52,lines;const maxW=W-260,maxH=620;
for(;fs>=28;fs-=2){x.font=fs+"px "+F;lines=[];let c="";for(const w of s[3].split(/\s+/)){const tt=c?c+" "+w:w;if(x.measureText(tt).width>maxW&&c){lines.push(c);c=w}else c=tt}lines.push(c);if(lines.length*fs*1.7<=maxH)break}
x.fillStyle="#fbf4e0";x.font=fs+"px "+F;const lh=fs*1.7,top=430+(maxH-lines.length*lh)/2+fs;lines.forEach((l,n)=>x.fillText(l,W/2,top+n*lh));
x.fillStyle="#cdbfb7";x.font="30px "+F;x.fillText("كنيسة مارجرجس للأقباط الكاثوليك بجهينة",W/2,1210);x.font="24px "+F;x.fillText("سيرة مختصرة، يراجع مع كاهن الرعية",W/2,1255);
const url=cv.toDataURL("image/png");
if(window.Native&&Native.shareImage){Native.shareImage(url.split(",")[1],s[2]);return}
cv.toBlob(async bl=>{const f=new File([bl],"saint.png",{type:"image/png"});
try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});return}}catch(e){if(e&&e.name==="AbortError")return}
showImg(url)},"image/png")}
{const _s=saint;saint=function(){_s();const st=[...document.querySelectorAll("#body .step")].find(e=>e.querySelector("b")&&e.querySelector("p"));if(!st)return;const d=document.createElement("div");d.innerHTML=`<button class="tkb" onclick="saintImg()">شارك قديس اليوم كصورة</button>`;st.after(d.firstChild)}}
/* 5. reading stats */
function longStreak(){const l=[...new Set(sDays())].sort((a,b)=>a-b);let m=0,c=0,p=null;l.forEach(d=>{c=p!=null&&d===p+1?c+1:1;if(c>m)m=c;p=d});return m}
function ypChapters(){const s=SG("yp",null);if(!s||!s.d)return[0,0];let c=0,n=0;Object.keys(s.d).forEach(k=>{if(s.d[k]&&+k>=0&&+k<365){const r=ypRange(+k);c+=r[1]-r[0];n++}});return[c,n]}
function stats(){const t=TODAY(),days=sDays(),ch=ypChapters(),w=days.filter(d=>d>t-7&&d<=t).length;
let dots="";for(let i=6;i>=0;i--){const d=t-i,on=days.includes(d);dots+=`<span style="display:inline-block;width:34px;height:34px;line-height:34px;border-radius:50%;margin:3px;text-align:center;font-size:14px;${on?"background:#3b2a26;color:#fff":"border:1px solid #d9cfc8"}">${on?"✓":AR(new Date(d*864e5).getUTCDate())}</span>`}
const row=(a,b)=>`<div class="step"><span>${a}</span><b style="font-size:24px">${b}</b></div>`;
el(`${back("home()","الرئيسية")}<h2>إحصائيات قراءتي</h2><div class="note">كل الأرقام محسوبة من علاماتك على هذا الموبايل فقط.</div><div style="text-align:center">${dots}</div><p class="sub" style="text-align:center">آخر ٧ أيام</p>`+row("أيام متتالية الآن",AR(sStreak()))+row("أطول سلسلة أيام",AR(longStreak()))+row("أيام صليت أو قرأت فيها هذا الأسبوع",AR(w)+" من ٧")+row("كل الأيام المسجلة",AR(days.length))+row("فصول أنجزتها في خطة الكتاب في سنة",AR(ch[0])+" من "+AR(ALLC.length))+row("أيام أنجزتها في الخطة",AR(ch[1])+" من ٣٦٥"),"st")}
/* home */
{const _h=home;home=function(){_h();const b=document.getElementById("body");if(!b)return;
const d=document.createElement("div");d.innerHTML=`<button class="tile" onclick="stats()"><b>إحصائيات قراءتي</b><span>أيام متتالية وفصول أنجزتها</span><span class="tag">محفوظة على موبايلك فقط</span></button>`;
const g=[...b.querySelectorAll(".tile")].find(x=>(x.getAttribute("onclick")||"")==="gloss()");g?g.after(d.firstChild):b.appendChild(d.firstChild)}}
