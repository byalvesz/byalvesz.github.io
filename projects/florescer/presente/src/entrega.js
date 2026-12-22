// Distribuição estática e compartilhamento por iniciativa de quem usa.
const studio=$('#studio'),edit=$('#edit'),notice=$('#notice'),delivery=$('#delivery'),form=$('#fields');
const hosted=['https:','http:'].includes(location.protocol);
function compose(){
 closeMenu();studioOpen=true;studio.hidden=false;edit.hidden=true;document.body.classList.add('compose');
 document.body.classList.remove('hide');studio.scrollTop=0;notice.textContent='';live=false;$('#mode').setAttribute('aria-pressed','false');$('#mark').textContent='C'
}
function showGift(values,preview){
 closeMenu();document.body.classList.remove('compose','hide');studio.hidden=true;studioOpen=false;edit.hidden=!preview;
 card=values;reset();transition=-1;screenCanvas.style.opacity='';t=last=0
}
function route(){
 const packed=document.querySelector('meta[name=cartao]').content;
 try{
  if(location.hash||packed){
   if(location.hash.length>1851||packed.length>2472)throw Error();
   showGift(parseCard(location.hash?location.hash.slice(1):atob(packed)),false)
  }else compose()
 }catch{
  back();compose();notice.textContent='O link parece incompleto ou inválido. Peça a quem enviou para gerar outro.'
 }
}
onhashchange=()=>{back();route()};
$('#preview').onclick=()=>showGift(currentCard(),true);
edit.onclick=compose;
$('#personalize').onclick=()=>{
 if(!edit.hidden){compose();return}
 fields.forEach(e=>e.value='');$('#count').textContent='0 / 140';back();compose()
};
fields.forEach((field,i)=>field.oninput=()=>{
 field.value=field.value.slice(0,limits[i]);$('#count').textContent=fields[1].value.length+' / 140';notice.textContent=''
});
function back(){
 form.hidden=false;delivery.hidden=true;notice.textContent='';$('#whats').removeAttribute('href');$('#url').value=''
}
$('#back').onclick=back;
let shareURL='';
$('#generate').onclick=()=>{
 notice.textContent='';form.hidden=true;delivery.hidden=false;
 let raw=encodeGift(currentCard());
 shareURL=hosted?location.origin+location.pathname+'#'+raw:'';
 const available=hosted&&shareURL.length<=2000;
 $('#url').value=available?shareURL:'';
 $('#url').hidden=$('#copy').hidden=$('#whats').hidden=!available;
 $('#offline').classList.toggle('primary',!available);
 $('#native').hidden=!available||!navigator.share;
 if(available){
  $('#hint').textContent='Quem tiver o link poderá ler a mensagem. Evite dados sensíveis.';
  $('#whats').href='https://wa.me/?text='+encodeURIComponent(shareURL);
 }else{
  $('#hint').textContent=hosted?'O link passaria de 2.000 caracteres. Encurte a dedicatória ou baixe o presente.':'Um link para outra pessoa exige hospedagem. Por enquanto, baixe o HTML e envie o arquivo. Ele abre offline com a dedicatória.';
 }
};
$('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(shareURL);notice.textContent='Link copiado.'}
 catch{$('#url').select();notice.textContent='Link selecionado. Use a opção Copiar do navegador.'}
};
$('#native').onclick=async()=>{
 try{await navigator.share({title:'Florescer',url:shareURL})}
 catch(e){if(e.name!=='AbortError')notice.textContent='Não foi possível compartilhar aqui. Copie o link.'}
};
$('#video').onclick=record;
$('#photo').onclick=()=>{
 if(recording){notice.textContent='Espere a exportação do vídeo terminar.';return}
 try{
  const out=document.createElement('canvas');out.width=1080;out.height=1920;
  exportLive=false;exportCard=currentCard();renderReel(out.getContext('2d',{alpha:false}),17.5);
  out.toBlob(blob=>{if(blob)download(blob,'png');else notice.textContent='Não foi possível salvar a imagem.'})
 }catch(e){notice.textContent=e.message}
};
// O pacote contém somente os fontes limpos, nunca uma cópia do DOM editado.
function packageData(){
 const packed=$('#kit').textContent;
 const {files,hash}=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(packed),c=>c.charCodeAt(0))));
 const html=files['pagina.html'].replace(/\{\{([a-z0-9]+\.(?:js|css))\}\}/g,(_,key)=>files[key])
  .replace('HASH_SCRIPT',hash).replace('PACOTE_FONTES',packed);
 return {files,html}
}
function saveFile(blob,name){
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
$('#offline').onclick=()=>{
 const payload=btoa(encodeGift(currentCard()));
 const html=packageData().html.replace('CARTAO_BASE64',()=>payload);
 saveFile(new Blob([html],{type:'text/html;charset=utf-8'}),'Florescer.html')
};
// ZIP sem compressão. Entradas e nomes são definidos durante a montagem.
function sourceZip(){
 const {files,html}=packageData();
 const entries={'index.html':html.replace('CARTAO_BASE64','')};
 for(let [name,value] of Object.entries(files))entries[name==='README.md'?name:'src/'+name]=value;
 const utf8=new TextEncoder(),local=[],directory=[];
 const u16=n=>Uint8Array.of(n,n>>8),u32=n=>Uint8Array.of(n,n>>8,n>>16,n>>24);
 let offset=0,bytes=0,count=0;
 for(let [path,value] of Object.entries(entries)){
  const name=utf8.encode(path),data=utf8.encode(value);let crc=-1;
  for(let n of data){crc^=n;for(let j=0;j<8;j++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)}
  const info=[u16(20),u16(2048),u16(0),u16(0),u16(33),u32(~crc),u32(data.length),u32(data.length),u16(name.length),u16(0)];
  local.push(u32(0x04034b50),...info,name,data);
  directory.push(u32(0x02014b50),u16(20),...info,u16(0),u16(0),u16(0),u32(0),u32(offset),name);
  offset+=30+name.length+data.length;bytes+=46+name.length;count++
 }
 return new Blob([...local,...directory,u32(0x06054b50),u32(0),u16(count),u16(count),u32(bytes),u32(offset),u16(0)],{type:'application/zip'})
}
$('#source').onclick=()=>saveFile(sourceZip(),'Florescer.zip');
route()


