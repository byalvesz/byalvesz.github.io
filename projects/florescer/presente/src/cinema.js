// ─── cinema ───
let t=0,spin=0,zoom=1,panX=0,panY=0,recording=false,live=false,gust=0,exportLive=false;
const cues=[
 [0,'órbita','float angle=seed',3],
 [3.1,'crescimento','float growth=',4],
 [6.4,'formação','float settle=',3],
 [9.2,'desabrochar','float start=',4],
 [12.4,'ondulação','float wave=',3],
 [15.1,'retorno','float cycle=',3]
].map(([at,label,match,n])=>{
 let lines=vertex.split('\n'),first=lines.findIndex(s=>s.includes(match));
 return {at,label,first,code:lines.slice(first,first+n).map(s=>s.trim()).join('\n')}
});
function editor(c,time,w,h,manual){
 if(time>18)time=12.4+(time-18)%5.6;
 const index=cues.findLastIndex(q=>time>=q.at),cue=cues[index];
 let next=cues[index+1]?.at||18;
 let typed=cue.code.slice(0,Math.ceil(cue.code.length*clamp((time-cue.at)/((next-cue.at)*.74))));
 let width=min(w*.88,h*.82),x=(w-width)/2,y=h*(manual?.675:.714);
 let size=min(h*.022,width/35),line=size*1.42;
 c.save();
 let bg=c.createLinearGradient(0,y-h*.043,0,y+h*.18);
 bg.addColorStop(0,'#09050d00');bg.addColorStop(.23,'#09050de0');bg.addColorStop(1,'#09050d50');
 c.fillStyle=bg;c.fillRect(0,y-h*.043,w,h*.38);
 c.translate(x,y);
 c.fillStyle='#f8d2ac66';c.fillRect(0,0,width,1);
 c.font='bold '+size*.84+'px Consolas,monospace';
 c.fillStyle='#ffbc91';c.fillText('✦  rosa.vert',0,line*1.05);
 c.textAlign='right';c.fillStyle='#bda8bc';c.fillText('0'+(index+1)+' / '+cue.label,width,line*1.05);
 c.textAlign='left';c.font=size+'px Consolas,monospace';
 let rows=typed.split('\n');
 rows.forEach((row,i)=>{
  let y=(2.55+i)*line,x=size*2.2;
  c.fillStyle='#856775';c.fillText(String(cue.first+i+1),0,y);
  for(let token of row.match(/[a-zA-Z_][\w]*|\d+\.?\d*|\.\d+|./g)||[]){
   c.fillStyle=/^(float|vec3|return)$/.test(token)?'#ff85a5':/^(cos|sin|pow|mix|fract|smoothstep)$/.test(token)?'#8ddfcc':/^[\d.]/.test(token)?'#ffbd7f':'#f0dce6';
   c.fillText(token,x,y);x+=c.measureText(token).width
  }
  if(i===rows.length-1&&time%1<.66){c.fillStyle='#ffc891';c.fillRect(x+1,y-size*.77,2,size)}
 });
 c.restore()
}
const halo=document.createElement('canvas'),hc=halo.getContext('2d');
function render(c,time,manual=false){
 const gift=manual?card:exportCard,personal=hasCard(gift);
 const coding=(manual?live:exportLive)&&!(personal&&time>=13.3);
 const reveal=personal?ease(10.6,13.3,time):0;
 const w=c.canvas.width,h=c.canvas.height,unit=min(w,h),wide=w/h>1.07;
 let offset=mix(coding?h*(manual?.121:.102):0,wide?0:h*.177,reveal);
 const scale=mix(min(w/2.63,h/(coding?5.18:4.12)),wide?min(w*.195,h*.255):min(w*.39,h*.173),reveal)*(manual?zoom:1)*(1.115-.115*ease(4,14,time));
 if(manual)viewHeight=h/scale;
 const x=manual?panX:0,y=-.095+(manual?panY:0);
 let bg=c.createRadialGradient(w*.48,h*.38-offset,0,w*.5,h*.43-offset,max(h,w*.8)*.69);
 bg.addColorStop(0,'#290918');bg.addColorStop(.45,'#0f0612');bg.addColorStop(1,'#030309');
 c.fillStyle=bg;c.fillRect(0,0,w,h);
 for(let [u,v,s,a,b] of dust){
  let x=(u+.026*sin(a+time*.31)+1)%1*w,y=((v-time*(.005+s*.008))%1+1)%1*h,r=(.0006+.0015*s*s)*unit;
  c.globalAlpha=(.51+.36*sin(time*1.45+a))*s;c.fillStyle=a<3?'#ff9c93':'#ffd39b';
  if(s>.935){
   let glow=c.createRadialGradient(x,y,0,x,y,9*r);glow.addColorStop(0,'#ff904196');glow.addColorStop(1,'#ff612000');
   c.fillStyle=glow;c.fillRect(x-r*9,y-r*9,r*18,r*18);c.fillStyle='#ffe1b8'
  }
  c.beginPath();c.arc(x,y,r,0,tau);c.fill();
  if(s>.983){c.fillRect(x-r*4,y-r*.2,r*8,r*.4);c.fillRect(x-r*.2,y-r*5,r*.4,r*10)}
 }
 c.globalAlpha=1;
 drawCloud(w,h,time,scale,x,y,offset,manual?spin:0,manual?gust:0);
 c.save();c.translate(wide?-w*.205*reveal:0,0);c.drawImage(surface,0,0);
 if(halo.width!==Math.ceil(w/8)||halo.height!==Math.ceil(h/8)){
  halo.width=Math.ceil(w/8);halo.height=Math.ceil(h/8)
 }
 hc.clearRect(0,0,halo.width,halo.height);
 hc.drawImage(surface,0,0,halo.width,halo.height);
 c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.39;
 c.drawImage(halo,0,0,w,h);c.restore();c.restore();
 c.save();c.textAlign='center';c.translate(w*.5,h*.5-offset);
 if(time<6.5){
  for(let i=12;i>=0;i--){
   let p=ease((i===0?1.54:2.35)+i*.062,3.87+i*.17,time);
   let a=(i-1)*PI/6+.062*time+1.54*p;
   let r=i===0?0:unit*.337*(1-p);
   let xx=cos(a)*r,yy=sin(a)*r*(w<h?1.12:.84)+p*(.35*scale);
   c.globalAlpha=(1-p)*(i===0?1:.72*ease(i*.033-.89,i*.033+.19,time));
   c.font='italic '+unit*(i===0?.092:.029+.003*(i%4))*(1-.74*p)+'px Georgia,serif';
   c.fillStyle=i===0?'#ffecd4':i%2?'#ff9a9f':'#ffce9c';c.shadowColor='#ff4763';c.shadowBlur=unit*.015;
   c.fillText(words[i][1],xx,yy,unit*(i===0?.51:.244))
  }
 }
 if(!personal&&!coding&&time>13.3&&(!manual||time<20.5)){
  c.globalAlpha=ease(13.3,15.2,time)*(manual?(1-ease(1,1.13,zoom))*(1-ease(.015,.13,abs(panY)))*(1-ease(17.4,20.5,time)):1);
  c.fillStyle='#ffe0c4';c.shadowColor='#ff4f69';c.shadowBlur=unit*.022;
  c.font='italic '+unit*.057+'px Georgia,serif';c.fillText('Eu te amo',0,h*(manual?.415:.342));
  c.font='500 '+unit*.017+'px Segoe UI,sans-serif';c.letterSpacing=unit*.006+'px';
  c.fillStyle='#ffa795';c.fillText('EM 100 IDIOMAS',0,h*(manual?.457:.38))
 }
 c.restore();
 if(coding)editor(c,time,w,h,manual);
 if(personal&&time>13.3)writeCard(c,gift,ease(13.3,14.5,time)*(manual?1-ease(1.03,1.28,zoom):1),wide)
}








