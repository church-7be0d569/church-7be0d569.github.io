/* extras50.js - offline verse search (search every verse of the local Bible) */
(function(){
  var IDX=null, building=false, q50="", all50=[], page50=0, PER=20;

  function norm(s){
    return String(s||"").replace(/[\u064B-\u0652\u0670\u0640]/g,"")
      .replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه")
      .replace(/[^\u0621-\u064A0-9\s]/g," ").replace(/\s+/g," ").trim();
  }
  function toks(q){
    var t=norm(q).split(" ").filter(function(w){return w.length>1});
    var out=[];for(var i=0;i<t.length;i++){if(out.indexOf(t[i])<0)out.push(t[i])}
    return out;
  }

  /* build the index once: one entry per verse */
  function buildIdx(){
    if(IDX||building)return;building=true;
    var idx=[];
    for(var b=0;b<BIBLE.length;b++){
      var chs=BIBLE[b].ch||[];
      for(var c=0;c<chs.length;c++){
        var vv=(typeof BC==="function")?BC(b,c):chs[c];
        for(var v=0;v<vv.length;v++){
          idx.push({b:b,c:c,v:v,n:norm(vv[v]),raw:String(vv[v]||"")});
        }
      }
    }
    IDX=idx;building=false;
  }

  function run(){
    buildIdx();
    var q=document.getElementById("s50q");
    var box=document.getElementById("s50r");
    if(!q||!box)return;
    q50=q.value;var tk=toks(q50);
    if(!tk.length){box.innerHTML="<div class=\"note\">اكتب كلمة أو أكتر للبحث في كل آيات الكتاب المقدس.</div>";return}
    all50=[];
    for(var i=0;i<IDX.length;i++){
      var e=IDX[i],ok=true;
      for(var k=0;k<tk.length;k++){if(e.n.indexOf(tk[k])<0){ok=false;break}}
      if(ok)all50.push(e);
    }
    page50=0;
    if(!all50.length){box.innerHTML="<div class=\"note\">مفيش آية فيها الكلمات دي. جرّب كلمة أقصر أو صيغة تانية.</div>";return}
    draw();
  }

  function draw(){
    var box=document.getElementById("s50r");if(!box)return;
    var from=page50*PER,to=Math.min(from+PER,all50.length);
    var h="<div class=\"note\">"+all50.length+" آية"+(all50.length>PER?" - بنعرض "+(from+1)+" إلى "+to:"")+"</div>";
    for(var i=from;i<to;i++){
      var e=all50[i];
      h+="<div class=\"tile\" style=\"cursor:pointer\" onclick=\"vs50ch("+e.b+","+e.c+")\">"+
         "<p style=\"line-height:2\">"+hl(e.raw,toks(q50))+"</p>"+
         "<span>"+NAMES[e.b]+" "+(e.c+1)+": "+(e.v+1)+"</span></div>";
    }
    if(all50.length>PER){
      h+="<div style=\"display:flex;gap:8px;margin:10px 0\">";
      if(page50>0)h+="<button class=\"tile\" style=\"flex:1\" onclick=\"vs50pg(-1)\">السابق</button>";
      if(to<all50.length)h+="<button class=\"tile\" style=\"flex:1\" onclick=\"vs50pg(1)\">التالي</button>";
      h+="</div>";
    }
    box.innerHTML=h;
  }

  function pat(w){
    var p=w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
    p=p.replace(/ا/g,"[اأإآٱ]").replace(/ي/g,"[يى]").replace(/ه/g,"[هة]");
    return p;
  }
  function hl(txt,tk){
    var out=String(txt||"");
    tk.forEach(function(w){
      if(w.length<2)return;
      var re=new RegExp("("+pat(w)+")","g");
      out=out.replace(re,'<b style="background:#f6efd9;color:#3b2a26">$1</b>');
    });
    return out;
  }

  window.vs50=function(){
    var h=back("home()","الرئيسية")+"<h2>بَحْثٌ فِي الآيَات</h2>"+
      "<div class=\"note\">البحث شغّال من غير إنترنت. اكتب كلمة أو أكتر، وهيدور في كل آيات الكتاب المقدس.</div>"+
      "<input id=\"s50q\" class=\"a30in\" placeholder=\"مثال: النعمة والحق\" oninput=\"vs50in()\" style=\"width:100%;font-size:18px;padding:10px;border-radius:12px;border:1px solid #c9ced6\">"+
      "<div id=\"s50r\" style=\"margin-top:10px\"><div class=\"note\">اكتب كلمة أو أكتر للبحث في كل آيات الكتاب المقدس.</div></div>";
    el(h,"home");
    var i=document.getElementById("s50q");if(i)try{i.focus()}catch(e){}
  };

  var tmr=null;
  window.vs50in=function(){if(tmr)clearTimeout(tmr);tmr=setTimeout(run,350)};
  window.vs50go=run;
  window.vs50pg=function(d){page50=Math.max(0,page50+d);draw()};

  window.vs50ch=function(b,c){
    var vv=(typeof BC==="function")?BC(b,c):BIBLE[b].ch[c];
    var h=back("vs50()","بحث في الآيات")+"<h2>"+NAMES[b]+" "+(c+1)+"</h2>";
    for(var v=0;v<vv.length;v++)h+="<div class=\"tile\"><p style=\"line-height:2\">"+vv[v]+"</p><span>"+(v+1)+"</span></div>";
    el(h,"home");
  };
})();

/* home tile */
(function(){function add(){if(typeof cur!=="undefined"&&cur!=="home")return;if(document.getElementById("vs50tile"))return;var y=document.getElementById("body");if(!y)return;
var b=document.createElement("button");b.id="vs50tile";b.className="tile";b.type="button";
b.innerHTML="<b>بحث في الآيات</b><span>دوّر على أي آية في الكتاب المقدس من غير إنترنت</span>";
b.onclick=function(){window.vs50()};
var t=y.querySelector(".tile");if(t&&t.parentNode)t.parentNode.insertBefore(b,t);else y.appendChild(b);}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",add);else add();
setTimeout(add,800);setTimeout(add,2500);})();
