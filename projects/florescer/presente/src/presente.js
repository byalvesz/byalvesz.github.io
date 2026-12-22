// Conteúdo não confiável só entra no canvas como texto.
const fields=[$('#to'),$('#note'),$('#from')],keys=['para','mensagem','de'],limits=[28,140,28];
let studioOpen=true,card=['','',''],exportCard=card;
const hasCard=values=>values.some(Boolean);
function clean(value,i){
 return String(value).slice(0,limits[i]).replace(/[\uD800-\uDFFF]/gu,'')
  .replace(/[\u0000-\u001f\u007f-\u009f\u2028-\u202e\u2066-\u2069\u200b\uFEFF]/gu,' ')
  .replace(/\s+/gu,' ').trim().normalize('NFC').slice(0,limits[i]).replace(/[\uD800-\uDFFF]/gu,'')
}
function currentCard(){return studioOpen?fields.map((e,i)=>clean(e.value,i)):card.slice()}
function encodeGift(values){
 const params=new URLSearchParams();
 values.forEach((s,i)=>{if(s)params.set(keys[i],s)});
 return params.toString()||'flor'
}
function parseCard(raw){
 if(raw==='flor')return ['','',''];
 if(!raw||raw.length>1850||raw.includes('\uFFFD'))throw Error('Formato inválido');
 decodeURIComponent(raw);
 const params=new URLSearchParams(raw);
 for(const [k,v] of params){
  if(!keys.includes(k)||params.getAll(k).length!==1||v.length>limits[keys.indexOf(k)]||v.includes('\uFFFD'))throw Error('Campo inválido')
 }
 if(!params.size)throw Error('Sem campos');
 return keys.map((k,i)=>clean(params.get(k)||'',i))
}
function drawStudio(c,seconds){
 const w=c.canvas.width,h=c.canvas.height,small=innerWidth<=770;
 const bg=c.createRadialGradient(w*.69,h*.38,0,w*.59,h*.55,max(w,h)*.8);
 bg.addColorStop(0,'#300c1e');bg.addColorStop(.52,'#120712');bg.addColorStop(1,'#08040d');
 c.fillStyle=bg;c.fillRect(0,0,w,h);
 c.save();c.translate(small?0:w*.22,small?-h*.353:-h*.04);
 for(let [u,v,s,a] of dust){
  const x=(u-.15)*w,y=(v+.018*sin(a+seconds*.41))*h;
  c.globalAlpha=(.49+.39*sin(a+seconds))*s;c.fillStyle='#ffbc9a';
  c.beginPath();c.arc(x,y,.4+s*min(w,h)*.0015,0,tau);c.fill()
 }
 c.globalAlpha=1;
 const scale=small?min(w*.31,h*.083):min(w*.212,h*.254);
 drawCloud(w,h,22+seconds,scale,0,-.08,0,0,0);
 c.drawImage(surface,0,0);
 c.globalCompositeOperation='lighter';c.globalAlpha=.2;c.drawImage(surface,0,0);
 c.restore()
}
function linesFor(c,str,width){
 let lines=[],line='';
 const parts=typeof Intl.Segmenter==='function'?Array.from(new Intl.Segmenter('pt',{granularity:'grapheme'}).segment(str),u=>u.segment):Array.from(str);
 for(const ch of parts){
  if(line&&c.measureText(line+ch).width>width){
   let at=line.lastIndexOf(' ');
   if(at>line.length*.42){lines.push(line.slice(0,at));line=line.slice(at+1)}
   else{lines.push(line);line=''}
  }
  line+=ch;if(!line.trim())line=''
 }
 if(line)lines.push(line);return lines
}
function writeCard(c,[to,note,from],alpha,wide){
 const w=c.canvas.width,h=c.canvas.height;
 const width=wide?w*.38:w*.88,block=wide?h*.76:h*.335;
 const unit=wide?min(h,width*1.4):min(w,h*.7);
 c.save();c.translate(wide?w*.754:w*.5,wide?h*.5:h*.785);c.globalAlpha=alpha;c.textAlign='center';c.textBaseline='middle';
 let font=unit*.041,rows,total;
 do{
  c.font=font+'px Georgia,serif';rows=linesFor(c,note,width);
  total=unit*(.165+(to?.08:0)+(from?.079:0))+(rows.length?rows.length*font*1.34+unit*.026:0);
  if(total<=block)break;
  font*=.94
 }while(font>unit*.013)
 let y=-total/2;
 const put=(s,f,color,d)=>{c.font=f;c.fillStyle=color;c.fillText(s,0,y+d/2,width);y+=d};
 if(to)put(to,'italic '+unit*.049+'px Georgia,serif','#ffc1a6',unit*.08);
 c.shadowColor='#ff5e70';c.shadowBlur=unit*.017;
 put('Eu te amo','italic '+unit*.092+'px Georgia,serif','#ffe6d1',unit*.115);
 c.shadowBlur=0;c.letterSpacing=unit*.006+'px';
 put('EM 100 IDIOMAS','500 '+unit*.019+'px Segoe UI,sans-serif','#ffa68f',unit*.05);c.letterSpacing='0px';
 if(rows.length)y+=unit*.026;
 for(let row of rows)put(row,font+'px Georgia,serif','#f9dbd3',font*1.34);
 if(from)put('— '+from,'italic '+unit*.043+'px Georgia,serif','#ffc0a4',unit*.079);
 c.restore()
}


