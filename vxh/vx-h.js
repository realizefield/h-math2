/* 高校GAMBA：例題の「音声で解説（ポップ解説）」  VOICEVOX:四国めたん
   <unit>.js が window.VXH={u:単元,ex:{番号:{t:題,q:問題文,a:答え,sc:[[板書,字幕,図の番号]…],fs:[図…],k:[段,問い,選択肢,正解,ヒント]}}} を入れる。 */
(function(){
var css=`
.vxb{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:8px 0 10px;padding:8px 12px;border:2px solid #f5a3c7;border-radius:14px;background:linear-gradient(135deg,#fff0f6,#fff9db)}
.vxb .ava,.vxp .ava{width:38px;height:38px;border-radius:50%;background:#e64980;color:#fff;font-weight:700;display:flex;align-items:center;justify-content:center;font-size:11px;letter-spacing:-.05em;flex:0 0 auto;box-shadow:0 2px 0 #a61e4d}
.vxb .t{font-weight:700;color:#a61e4d;font-size:.95em}
.vxb button,.vxp button{font-family:inherit;font-size:.92em;font-weight:700;border:none;border-radius:999px;padding:7px 14px;cursor:pointer;background:#e64980;color:#fff;box-shadow:0 2px 0 #a61e4d;margin:0}
.vxb button:active,.vxp button:active{transform:translateY(2px);box-shadow:none}
.vxb .cr{font-size:10.5px;color:#868e96;margin-left:auto}
@media(max-width:480px){.vxp .bd table{width:100%;min-width:0!important}.vxp .bd table th,.vxp .bd table td{padding:6px 1px!important;min-width:0!important;font-size:.84em!important;text-align:center}}
.vxo,.vxo *,.vxb,.vxb *,.vxf{box-sizing:border-box}
.vxo{position:fixed;inset:0;background:rgba(30,41,59,.55);z-index:9998;display:flex;align-items:center;justify-content:center;padding:8px;animation:vxfade .2s}
@keyframes vxfade{from{opacity:0}to{opacity:1}}
.vxp{background:#fff;border-radius:20px;width:min(880px,100%);max-height:97vh;overflow:auto;box-shadow:0 20px 60px rgba(0,0,0,.35);border:3px solid #f5a3c7;animation:vxin .35s cubic-bezier(.3,1.5,.6,1);color:#1e293b;line-height:1.8}
@keyframes vxin{from{transform:scale(.8);opacity:0}to{transform:scale(1);opacity:1}}
.vxp .hd{display:flex;align-items:center;gap:10px;padding:9px 14px;background:linear-gradient(135deg,#fff0f6,#fff9db);border-bottom:1px solid #fcc2d7;position:sticky;top:0;z-index:2}
.vxp .hd .tt{font-weight:700;color:#a61e4d;flex:1;line-height:1.35}
.vxp .hd .x{background:#fff;color:#a61e4d;border:1.5px solid #f5a3c7;box-shadow:none;padding:4px 11px}
.vxp.play .hd .ava{animation:vxbob .5s ease-in-out infinite alternate}
@keyframes vxbob{from{transform:translateY(0)}to{transform:translateY(-4px)}}
.vxp .qq{margin:10px 14px 0;padding:8px 14px;border-radius:12px;background:#e8f3ef;color:#14503f;font-weight:700;line-height:1.85;max-height:24vh;overflow:auto}
.vxp .qq table.t{font-weight:400;background:#fff}
.vxp .wk{display:flex;gap:12px;margin:10px 14px 0;align-items:flex-start}
.vxp .bd{flex:1 1 55%;min-width:0;min-height:120px;max-height:44vh;overflow:auto;position:relative;padding:8px 10px;border-radius:12px;background:#fffdf6;border:2px solid #e9d8a6}
.vxp .fg{flex:0 0 330px;max-width:330px;text-align:center}
.vxp .fg svg{display:block;width:100%;height:auto;max-width:330px;max-height:42vh;margin:0 auto}
.vxp .fg:empty{display:none}.vxp .fg .tw{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}.vxp .fg .tw svg{width:auto;flex:0 1 160px;max-width:160px;max-height:22vh;margin:0}
.vxp .bd .st{border-left:5px solid #e07a1f;background:#fffaf0;margin:6px 0;padding:4px 10px;border-radius:0 8px 8px 0;opacity:.5;transition:opacity .3s}
.vxp .bd .st.now{opacity:1;background:#fff3bf;box-shadow:0 0 0 2px #ffd43b inset;animation:vxpop .45s cubic-bezier(.3,1.7,.6,1)}
.vxp .bd .st .badge{font-weight:700;color:#e07a1f;margin-right:6px}
@keyframes vxpop{0%{transform:scale(.85);opacity:0}100%{transform:scale(1);opacity:1}}
.vxp .bub{margin:10px 14px 0;background:#fff;border:1.5px solid #fcc2d7;border-radius:14px;padding:8px 13px;font-size:1.02em;line-height:1.85;min-height:3.6em;position:relative}
.vxp .bub:before{content:'';position:absolute;top:-9px;left:22px;border:8px solid transparent;border-bottom-color:#fcc2d7;border-top:0}
.vxp .vf{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.15;margin:0 2px;font-size:.88em}.vxp .vf i{font-style:normal;padding:0 3px}.vxp .vf i:first-child{border-bottom:1.5px solid currentColor}
.vxp .vv{display:inline-block;position:relative;padding-top:.32em;line-height:1.05}.vxp .vv b{position:absolute;left:0;right:0;top:-.42em;text-align:center;font-size:.72em;font-weight:400;line-height:1.3}.vxp .vo{display:inline-block;border-top:1.5px solid currentColor;line-height:1.05}
.vxp .bub .rest{color:#c9ced6}
.vxp .qz{margin:8px 14px 0;display:none;gap:8px;flex-wrap:wrap;align-items:center;padding:8px 10px;border:2px dashed #ffa94d;border-radius:12px;background:#fff9f0}
.vxp .qz.on{display:flex;animation:vxpop .4s cubic-bezier(.3,1.7,.6,1)}
.vxp .qz .k{font-weight:700;color:#d9480f;width:100%;font-size:.98em}
.vxp .qz button{background:#fff;color:#1a56a0;border:2px solid #74c0fc;box-shadow:0 2px 0 #74c0fc;font-size:1.02em}
.vxp .qz button.ok{background:#d3f9d8;border-color:#40c057;color:#2b8a3e}
.vxp .qz button.ng{background:#ffe3e3;border-color:#fa5252;color:#c92a2a;animation:vxshake .35s}
@keyframes vxshake{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
.vxp .qz .hint{width:100%;color:#c92a2a;font-size:.92em}
.vxp .ctl{display:flex;align-items:center;gap:7px;flex-wrap:wrap;padding:10px 14px 4px}
.vxp .ctl .g{background:#fff;color:#a61e4d;border:1.5px solid #f5a3c7;box-shadow:none}
.vxp .dots{display:flex;gap:5px;margin-left:auto;flex-wrap:wrap}
.vxp .dots i{width:10px;height:10px;border-radius:50%;background:#fcc2d7;cursor:pointer}
.vxp .dots i.on{background:#e64980;transform:scale(1.3)}
.vxp .bar{height:4px;background:#fcc2d7;border-radius:2px;margin:6px 14px 0;overflow:hidden}
.vxp .bar b{display:block;height:100%;width:0;background:#e64980}
.vxp .ft{display:flex;align-items:center;gap:8px;padding:8px 14px 12px}
.vxp .ft .cr{font-size:10.5px;color:#868e96;margin-left:auto}
.vxp .try{display:none;background:#16a34a;box-shadow:0 2px 0 #0f7a36}
.vxp .try.on{display:inline-block;animation:vxpop .45s cubic-bezier(.3,1.7,.6,1)}
.vxp .bd .ansb{margin:8px 0 4px;padding:6px 12px;border-radius:10px;background:#d3f9d8;border:2px solid #40c057;color:#14532d;font-weight:700;animation:vxpop .45s cubic-bezier(.3,1.7,.6,1)}
.vxp .bd .warn{background:#ffe3e3;border:1.5px solid #fa5252;border-radius:10px;padding:4px 10px;margin:4px 0}
.vxp .bd .point{background:#e7f5ff;border:1.5px solid #74c0fc;border-radius:10px;padding:4px 10px;margin:4px 0}
.vxp .katex{font-size:1.08em}.vxp .katex-display{margin:.35em 0}.vxp .bd{overflow-x:auto}
.vxp table{border-collapse:collapse;margin:6px auto;font-size:.9em}.vxp th,.vxp td{border:1px solid #74c0fc;padding:2px 8px;text-align:center}
.vxp svg .nw{stroke-dasharray:1;stroke-dashoffset:1;animation:vxdraw 1.1s .15s ease-out forwards}
.vxp svg .np{opacity:0;animation:vxshow .5s .7s forwards}
@keyframes vxdraw{to{stroke-dashoffset:0}}@keyframes vxshow{to{opacity:1}}
@media(max-width:700px){.vxp .bd .st:not(.now){display:none}.vxp .bd{min-height:0}.vxp .qq{font-size:.95em;max-height:18vh}.vxp .wk{flex-direction:column-reverse}.vxp .fg{flex:none;max-width:100%;width:100%}.vxp .fg svg{max-width:270px;max-height:32vh}.vxp .bd{width:100%;flex:none}}
`;
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var LIB=((document.currentScript&&document.currentScript.src)||'').replace(/[^\/]*$/,'');
function esc(t){return t.replace(/&/g,'&amp;').replace(/</g,'&lt;');}
function K(t,d){try{return katex.renderToString(t.replace(/&gt;/g,'>').replace(/&lt;/g,'<'),{displayMode:!!d,throwOnError:false});}catch(e){return esc(t);}}
function T(s){return String(s).replace(/\$\$([^$]+)\$\$/g,function(m,t){return K(t,1);}).replace(/\$([^$]+)\$/g,function(m,t){return K(t);});}
// 字幕：{分子/分母} は縦型の分数にする
function C(t){return (t.match(/\{[^{}]*\}|→[A-Z]{1,2}|→[a-z]|[^\s]\u0304|[\s\S]/g)||[]).map(function(c){var m=/^\{([^\/]*)\/(.*)\}$/.exec(c);
  if(m)return '<span class="vf"><i>'+C(m[1]).join('')+'</i><i>'+C(m[2]).join('')+'</i></span>';
  if(c.length>1&&c[0]==='→')return '<span class="vv"><b>→</b>'+c.slice(1)+'</span>';
  if(c.length>1&&c[1]==='\u0304')return '<span class="vo">'+c[0]+'</span>';
  return esc(c);});}
function open(d,no,box){
  var S=d.sc,n=S.length,Q=d.k,V=window.VXH.u;
  var ov=document.createElement('div');ov.className='vxo';
  ov.innerHTML='<div class="vxp" role="dialog"><div class="hd"><div class="ava">めたん</div><div class="tt">🔊 '+T(d.t)+'</div><button class="x" data-x>✕ とじる</button></div>'+
  '<div class="qq">'+T(d.q)+'</div><div class="wk"><div class="bd"></div><div class="fg"></div></div><div class="bub">▶ を押すと、めたんが一つずつ説明します。</div>'+
  '<div class="qz"></div><div class="bar"><b></b></div>'+
  '<div class="ctl"><button data-p>▶ 解説スタート</button><button class="g" data-b>◀ 前</button><button class="g" data-n>次 ▶</button>'+
  '<span class="dots">'+S.map(function(_,i){return '<i data-i="'+i+'"></i>';}).join('')+'</span></div>'+
  '<div class="ft"><button class="try" data-t>✏️ 自分で解いてみる</button><span class="cr">VOICEVOX:四国めたん</span></div></div>';
  document.body.appendChild(ov);document.body.style.overflow='hidden';
  var P=ov.querySelector('.vxp'),bd=P.querySelector('.bd'),fg=P.querySelector('.fg'),bub=P.querySelector('.bub'),qz=P.querySelector('.qz'),bar=P.querySelector('.bar b'),pb=P.querySelector('[data-p]');
  var dots=[].slice.call(P.querySelectorAll('.dots i'));
  var au=new Audio(),fx=new Audio();au.preload='none';
  var cur=-1,playing=false,waitQ=false,lastG=-9;
  function board(k){
    var h='',j=0;for(var i=0;i<=k;i++){if(S[i][0]===null)continue;j++;h+='<div class="st'+(i===k?' now':'')+'"><span class="badge">STEP '+j+'</span>'+T(S[i][0])+'</div>';}
    if(k===n-1)h+='<div class="ansb">答え　'+T(d.a)+'</div>';
    bd.innerHTML=h;var nw=bd.querySelector('.now')||bd.querySelector('.ansb');if(nw)requestAnimationFrame(function(){bd.scrollTop=Math.max(0,nw.offsetTop-8);});
    var g=S[k][2];if(g!==lastG){lastG=g;fg.innerHTML=g<0?'':d.fs[g];}
  }
  function A(k){return LIB+V+'/'+no+'-'+k+'.mp3';}
  function show(k,p){var t=C(S[k][1]),m=Math.round(t.length*p);bub.innerHTML=t.slice(0,m).join('')+'<span class="rest">'+t.slice(m).join('')+'</span>';}
  function setPlay(on){playing=on;P.classList.toggle('play',on);pb.textContent=on?'⏸ 一時停止':(cur>=n-1&&au.ended?'↻ もう一度':'▶ つづき');}
  function quiz(k){waitQ=true;
    qz.innerHTML='<div class="k">🤔 '+T(Q[1])+'</div>'+Q[2].map(function(o,i){return '<button data-o="'+i+'">'+T(o)+'</button>';}).join('')+'<div class="hint"></div>';
    qz.classList.add('on');
    [].forEach.call(qz.querySelectorAll('[data-o]'),function(b){b.onclick=function(){
      if(!waitQ)return;var i=+b.dataset.o;
      if(i===Q[3]){b.classList.add('ok');waitQ=false;fx.src=LIB+'ok.mp3';fx.play().catch(function(){});
        qz.querySelector('.hint').innerHTML='<span style="color:#2b8a3e">⭕ 正解です！</span>';
        setTimeout(function(){qz.classList.remove('on');go(k+1,true);},1500);}
      else{b.classList.remove('ng');void b.offsetWidth;b.classList.add('ng');fx.src=LIB+'ng.mp3';fx.play().catch(function(){});
        qz.querySelector('.hint').innerHTML='💡 '+T(Q[4]||'もう一度考えてみましょう。');}
    };});
  }
  function hasQ(k){return Q&&Q[0]===k;}
  /* せまい画面で長い式がはみ出すときは、その式だけ小さくして全部見えるようにする */
  function fit(){P.querySelectorAll('.bd .st.now .katex,.qq .katex').forEach(function(e){var b=e.closest('.st,.qq'),w=0;e.style.fontSize='';
    var B=e.querySelectorAll('.base,.katex-base');B.forEach(function(x){w=Math.max(w,x.offsetWidth);});
    var a=b.clientWidth-26,r=a/w;if(!(w>a&&a>0))return;
    if(r<.7)B.forEach(function(x){if(x.offsetWidth>a){x.style.whiteSpace='normal';x.style.width='auto';}});
    else e.style.fontSize=(parseFloat(getComputedStyle(e).fontSize)*r*.98).toFixed(1)+'px';});}
  function go(k,auto){
    if(k<0||k>=n)return;cur=k;waitQ=false;qz.classList.remove('on');
    dots.forEach(function(e,i){e.classList.toggle('on',i===k);});board(k);fit();show(k,0);bar.style.width='0';
    P.querySelector('.try').classList.toggle('on',k===n-1);
    au.src=A(k);if(k+1<n){var pre=new Audio();pre.preload='auto';pre.src=A(k+1);}
    if(auto){au.play().then(function(){if(cur===k)setPlay(true);}).catch(function(){if(cur!==k)return;show(k,1);setPlay(false);if(hasQ(k))quiz(k);});}
    else{au.pause();show(k,1);setPlay(false);if(hasQ(k))quiz(k);}
  }
  au.addEventListener('timeupdate',function(){if(!au.duration)return;var r=au.currentTime/au.duration;bar.style.width=(r*100)+'%';show(cur,Math.min(1,r*1.08));});
  au.addEventListener('ended',function(){show(cur,1);bar.style.width='100%';
    if(hasQ(cur)){setPlay(false);pb.textContent='▶ つづき';quiz(cur);return;}
    if(cur<n-1)setTimeout(function(){if(playing)go(cur+1,true);},650);else setPlay(false);});
  pb.onclick=function(){if(playing){au.pause();setPlay(false);return;}
    if(cur<0||(cur===n-1&&au.ended)){go(0,true);return;}
    if(waitQ)return;if(au.ended){go(cur+1,true);return;}
    au.play().then(function(){setPlay(true);}).catch(function(){});};
  P.querySelector('[data-b]').onclick=function(){go(Math.max(0,cur-1),playing);};
  P.querySelector('[data-n]').onclick=function(){if(waitQ)return;go(Math.min(n-1,cur+1),playing);};
  dots.forEach(function(e){e.onclick=function(){go(+e.dataset.i,playing);};});
  function close(){au.pause();fx.pause();ov.remove();document.body.style.overflow='';document.removeEventListener('keydown',kd);}
  function kd(e){if(e.key==='Escape')close();}
  document.addEventListener('keydown',kd);
  P.querySelector('[data-x]').onclick=close;ov.addEventListener('click',function(e){if(e.target===ov)close();});
  P.querySelector('[data-t]').onclick=function(){close();box.scrollIntoView({behavior:'smooth',block:'start'});};
  go(0,true);
}
window.VXH_btn=function(box,no,at,lb){
  var d=window.VXH&&window.VXH.ex[no];if(!d)return;
  var b=document.createElement('div');b.className='vxb';
  b.innerHTML='<div class="ava">めたん</div><span class="t">'+(lb?T(lb)+'　':'')+'音声で解説</span><button type="button">▶ ポップ解説をひらく</button><span class="cr">VOICEVOX:四国めたん</span>';
  b.querySelector('button').onclick=function(){open(d,no,box);};
  if(at)at.before(b);else box.appendChild(b);
};
// 目次型GAMBA（DATA.EX）用：問題が解説データと同じときだけボタンを出す
window.VXH_ex=function(card,e,i){
  var d=window.VXH&&window.VXH.ex[i];if(!d)return;
  if(d.q!==e.stem.replace(/<svg[\s\S]*?<\/svg>/g,'')||d.a0!==e.ans){console.warn('vx: 例題が変わっています',i);return;}
  VXH_btn(card,i);
};
// 数学B 数列（EX3-*.html）用
window.VXH_page=function(){
  [].forEach.call(document.querySelectorAll('.ex-step-btn'),function(b,i){
    var d=window.VXH.ex[i];if(!d)return;
    var c=b.closest('.card'),x=null;[].forEach.call(c.querySelectorAll('.ex-box'),function(e){if(e.compareDocumentPosition(b)&4)x=e;});
    if(d.chk!==null&&(!x||x.textContent.replace(/\s+/g,'')!==d.chk)){console.warn('vx: 例題が変わっています',i);return;}
    VXH_btn(c,i,b);
  });
};
// 作りのちがうページ用：差しこみ先 s（build.py の makep を参照）
window.VXH_sel=function(){
  if(!window.katex&&document.readyState!=='complete'){window.addEventListener('load',function(){VXH_sel();});return;}
  var ex=window.VXH.ex,ks=Object.keys(ex);
  var cs=document.createElement('style');cs.textContent='.vxf{border:1.5px solid #cbd5e1;border-radius:14px;padding:10px 14px;margin:12px 0;background:#fff;line-height:1.9}.vxf .h{font-weight:700;color:#a61e4d}.vxf .q{font-weight:700;margin:4px 0}.vxf details{margin-top:6px}.vxf summary{cursor:pointer;font-weight:700;color:#1a56a0}.vxf .s{border-left:4px solid #f5a3c7;padding:4px 10px;margin:8px 0;overflow-x:auto}.vxf .c{font-size:.96em;color:#334155}.vxf .a{font-weight:700;background:#d3f9d8;border-radius:8px;padding:4px 10px}.vxf svg{display:block;width:100%;max-width:320px;height:auto;margin:6px auto}.vxf .katex svg{max-width:none;height:inherit;margin:0}.vxf .vf{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.15;margin:0 2px;font-size:.88em}.vxf .vf i{font-style:normal;padding:0 3px}.vxf .vf i:first-child{border-bottom:1.5px solid currentColor}';document.head.appendChild(cs);
  [].forEach.call(document.querySelectorAll('[data-vx]'),function(e){var k=e.dataset.vx,d=ex[k];if(!d)return;var g=-1;
    e.className='vxf';e.innerHTML='<div class="h">✏️ '+T(d.t)+'</div><div class="q">'+T(d.q)+'</div><div class="b"></div><details><summary>解き方を文字で読む</summary>'+d.sc.map(function(s,i){var f=s[2]>=0&&s[2]!==g?d.fs[s[2]]:'';g=s[2];
      return '<div class="s">'+(s[0]?'<div>'+T(s[0])+'</div>':'')+f+'<div class="c">'+C(s[1]).join('')+'</div></div>';}).join('')+'<div class="a">答え　'+T(d.a)+'</div></details>';
    VXH_btn(e,k,e.querySelector('details'));});
  var tc={};function tx(e){return e.textContent.replace(/[\s\u200b]+/g,'');}function tk(t){var d=document.createElement('div');d.innerHTML=katex.renderToString(t,{throwOnError:false});return tx(d.querySelector('.katex-html')||d);}
  function find(s){
    if(s[0]==='+')return null;
    if(s[0]==='@'){var n=s.slice(1).split('#'),n1=n[1]||'',z=n1,r=null;n=n[0];[].some.call(document.querySelectorAll('.card h2'),function(h){if(h.textContent.replace(/\s+/g,'').indexOf(n.replace(/\s+/g,''))===0){var c=h.closest('.card');if(z){var e=c.querySelector('.katex .katex-html');if(!e||tx(e)!==(tc[z]||(tc[z]=tk(n1))))return false;}r=c;return true;}});return r&&[r,r.querySelector('.hints,.hbar')||null];}
    var p=s.split(';'),b=document.querySelectorAll(p[0])[+p[1]||0];if(!b)return null;
    return [b,p[2]?b.querySelectorAll(p[2])[+p[3]||0]||null:null];}
  function scan(){ks.forEach(function(k){var f=find(ex[k].s);if(!f)return;var b=f[0];b._vx=b._vx||{};if(b._vx[k])return;b._vx[k]=1;VXH_btn(b,k,f[1],ex[k].t);});}
  scan();var w=0;new MutationObserver(function(){if(w)return;w=1;setTimeout(function(){w=0;scan();},30);}).observe(document.body,{childList:true,subtree:true});
};
})();
