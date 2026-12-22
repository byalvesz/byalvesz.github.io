// A experiência não tem duração fixa. O limite de 18 s vale só para o MP4.
if(!gl){
 document.body.textContent='Ative a aceleração gráfica no Edge ou Chrome para usar WebGL 2.';
 throw Error('WebGL 2 indisponível')
}
function resize(){
 const d=min(devicePixelRatio,2,Math.sqrt(2400000/(innerWidth*innerHeight)));
 screenCanvas.width=innerWidth*d;screenCanvas.height=innerHeight*d
}
onresize=resize;resize();
const menu=$('#menu'),more=$('#more'),full=$('#full');
function closeMenu(){
 menu.hidden=true;more.setAttribute('aria-expanded','false')
}
more.onclick=()=>{
 if(!menu.hidden)return closeMenu();
 menu.hidden=false;more.setAttribute('aria-expanded','true')
};
document.addEventListener('pointerdown',e=>{
 if(!menu.contains(e.target)&&!more.contains(e.target))closeMenu()
});
document.addEventListener('focusin',e=>{
 if(!menu.contains(e.target)&&e.target!==more)closeMenu()
});
document.onpointermove=e=>{
 for(let el of [full,more]){
  const b=el.getBoundingClientRect();
  el.classList.toggle('near',Math.hypot(e.clientX-b.x-22,e.clientY-b.y-22)<92)
 }
};
document.documentElement.onpointerleave=()=>[more,full].forEach(e=>e.classList.remove('near'));
full.onclick=async()=>{
 closeMenu();
 if(document.fullscreenElement)await document.exitFullscreen();
 else await document.documentElement.requestFullscreen()
};
document.onfullscreenchange=()=>{
 const active=!!document.fullscreenElement;
 full.title=active?'Sair da tela cheia (F)':'Tela cheia (F)';
 full.ariaLabel=full.title;
 $('#full path').setAttribute('d',active?'M9 3V9H3M15 3V9H21M3 15H9V21M15 21V15H21':'M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15')
};
$('#mode').onclick=()=>{
 closeMenu();live=!live;$('#mode').setAttribute('aria-pressed',live);
 $('#mark').textContent=live?'✓':'C'
};
let drag=null,viewHeight=4.28,kick=0,transition=-1,last=0;
function reset(){drag=null;spin=panX=panY=gust=kick=0;zoom=1}
$('#restart').onclick=()=>{closeMenu();if(transition<0)transition=0};
function magnify(f){
 zoom=clamp(zoom*f,.65,8);
 if(zoom<=1.01)panX=panY=0
}
screenCanvas.onwheel=e=>{
 e.preventDefault();magnify(Math.exp(-e.deltaY*(e.deltaMode?.04:.0014)))
};
screenCanvas.onpointerdown=e=>{
 if(!e.isPrimary)return;
 screenCanvas.setPointerCapture(e.pointerId);
 drag={x:e.clientX,y:e.clientY,at:e.timeStamp,pan:zoom>1.1&&!e.shiftKey}
};
screenCanvas.onpointermove=e=>{
 if(!drag||!e.isPrimary)return;
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
 if(drag.pan){
  panX=clamp(panX-dx*viewHeight/innerHeight,-1.12,1.12);
  panY=clamp(panY+dy*viewHeight/innerHeight,-1.35,1.5)
 }else{
  const angle=dx*4/innerWidth;
  spin+=angle;panY=clamp(panY+dy/innerHeight,-.5,.5);
  const speed=abs(angle)*1000/max(10,e.timeStamp-drag.at);
  kick=clamp(kick+abs(angle)*ease(3.8,9,speed)*1.55)
 }
 drag.x=e.clientX;drag.y=e.clientY;drag.at=e.timeStamp
};
screenCanvas.onlostpointercapture=()=>drag=null;
onkeydown=e=>{
 if(studioOpen||e.ctrlKey||e.altKey||e.metaKey||e.repeat)return;
 const key=e.key.toLowerCase();
 if(key==='escape'){closeMenu();return}
 if(key==='h'){closeMenu();document.body.classList.toggle('hide')}
 if(key==='r')$('#restart').click();
 if(key==='c')$('#mode').click();
 if(key==='f')full.click();
 if(key==='0')reset();
 if(key==='+'||key==='=')magnify(1.25);
 if(key==='-')magnify(.8)
};
document.onvisibilitychange=()=>{last=0};
function frame(now){
 requestAnimationFrame(frame);
 if(recording&&now-last<50)return;
 const dt=last?min(.25,(now-last)/1000):0;last=now;t+=dt;
 if(transition>=0){
  const before=transition;transition+=dt;
  if(before<.38&&transition>=.38){t=0;reset()}
  screenCanvas.style.opacity=transition<.38?1-ease(0,.38,transition):ease(.38,.95,transition);
  if(transition>=.95){transition=-1;screenCanvas.style.opacity=''}
 }
 gust+=(kick-gust)*(1-Math.exp(-dt*10));
 kick*=Math.exp(-dt*2.6);
 if(gust<.0001&&kick<.0001)kick=gust=0;
 if(studioOpen)drawStudio(ctx,now/1000);else render(ctx,t,true)
}
requestAnimationFrame(frame)

