// Contêiner ISO BMFF para uma faixa AVC sem reordenação de quadros.
function mp4(chunks,config,keys){
 const bytes=(...a)=>new Uint8Array(a),u16=n=>bytes(n>>8,n),u32=n=>bytes(n>>>24,n>>>16,n>>>8,n),zero=n=>new Uint8Array(n),str=s=>new TextEncoder().encode(s);
 function join(...a){let data=zero(a.reduce((s,v)=>s+v.length,0)),p=0;for(let v of a){data.set(v,p);p+=v.length}return data}
 function box(type,...a){let data=join(...a);return join(u32(data.length+8),str(type),data)}
 const full=(type,...a)=>box(type,zero(4),...a);
 const n=chunks.length,dur=u32(n*1000),matrix=join(u32(65536),zero(12),u32(65536),zero(12),u32(1073741824));
 const ftyp=box('ftyp',str('isom'),u32(512),str('isomiso2avc1mp41'));
 const mvhd=full('mvhd',zero(8),u32(30000),dur,u32(65536),u16(256),zero(10),matrix,zero(24),u32(2));
 const tkhd=box('tkhd',u32(7),zero(8),u32(1),zero(4),dur,zero(16),matrix,u32(1080<<16),u32(1920<<16));
 const mdhd=full('mdhd',zero(8),u32(30000),dur,u16(21956),zero(2));
 const hdlr=full('hdlr',zero(4),str('vide'),zero(12),str('Florescer'),zero(1));
 const avc1=box('avc1',zero(6),u16(1),zero(16),u16(1080),u16(1920),u32(72<<16),u32(72<<16),zero(4),u16(1),zero(32),u16(24),u16(65535),box('avcC',config));
 function movie(offset){
 let stbl=box('stbl',full('stsd',u32(1),avc1),full('stts',u32(1),u32(n),u32(1000)),full('stss',u32(keys.length),...keys.map(u32)),full('stsc',u32(1),u32(1),u32(n),u32(1)),full('stsz',zero(4),u32(n),...chunks.map(v=>u32(v.length))),full('stco',u32(1),u32(offset)));
 let minf=box('minf',box('vmhd',u32(1),zero(8)),box('dinf',full('dref',u32(1),box('url ',u32(1)))),stbl);
 return box('moov',mvhd,box('trak',tkhd,box('mdia',mdhd,hdlr,minf)))
 }
 return new Blob([ftyp,movie(ftyp.length+movie(0).length+8),u32(chunks.reduce((s,v)=>s+v.length,8)),str('mdat'),...chunks],{type:'video/mp4'})
}
const panel=$('#panel'),cancel=$('#cancel');
let stop=false;
function download(blob,ext){let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='Florescer-'+(exportLive?'Live':'Arte')+'.'+ext;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}
cancel.onclick=()=>{if(recording)stop=true;else panel.hidden=true};
const wait=ms=>new Promise(done=>setTimeout(done,ms));
async function record(){
 if(recording||!gl)return;
 let out=document.createElement('canvas');out.width=1080;out.height=1920;
 let c=out.getContext('2d',{alpha:false}),enc,err,config,chunks=[],keys=[];
 exportCard=currentCard();exportLive=!studioOpen&&live;recording=true;stop=false;panel.hidden=false;cancel.textContent='Cancelar';
$('#panel p').textContent='1080 × 1920 · 18 segundos · 30 fps';
 try{
 let options={codec:'avc1.420028',width:1080,height:1920,framerate:30,bitrate:16500000,latencyMode:'realtime',avc:{format:'avc'}};
 if(!window.VideoEncoder||!(await VideoEncoder.isConfigSupported(options)).supported)throw Error('Para exportar MP4, abra o arquivo diretamente no Microsoft Edge ou Chrome atualizado com H.264 disponível.');
 enc=new VideoEncoder({output(chunk,meta){
 if(meta.decoderConfig?.description)config=new Uint8Array(meta.decoderConfig.description);
 let data=new Uint8Array(chunk.byteLength);chunk.copyTo(data);chunks.push(data);if(chunk.type==='key')keys.push(chunks.length)
 },error(e){err=e}});
 enc.configure(options);
 for(let i=0;i<540&&!stop;i++){
 while(enc.encodeQueueSize>5&&!stop&&!err)await wait(8);
 if(err)throw err;
 renderReel(c,i/30);let frame=new VideoFrame(out,{timestamp:Math.round(i*1e6/30),duration:33333});
 enc.encode(frame,{keyFrame:i%60===0});frame.close();
 if(i%3===0){$('#panel p').textContent='MP4  ·  1080 × 1920  ·  '+Math.floor(i/5.4)+'%';await wait(1)}
 }
 if(!stop){await enc.flush();if(!config||chunks.length!==540)throw Error('A gravação ficou incompleta. Tente novamente no Edge.');
 download(mp4(chunks,config,keys),'mp4')}
 panel.hidden=true
 }catch(e){console.error(e);$('#panel p').textContent=e.message;cancel.textContent='Voltar'}
 finally{if(enc&&enc.state!=='closed')enc.close();recording=false;}
}
$('#save').onclick=()=>{closeMenu();record()};
