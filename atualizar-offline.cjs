// Apenas na finalização. Recria o conteúdo dos downloads locais da coleção.
const fs=require('node:fs'),path=require('node:path'),zlib=require('node:zlib');
const read=file=>fs.readFileSync(path.join(__dirname,file),'utf8');
const files={};
for(const [,name,file] of read('index.html').matchAll(/download="([^"]+\.html)" href="([^"]+\.html)"/g)){
 files[name]=zlib.gzipSync(fs.readFileSync(path.join(__dirname,file))).toString('base64');
}
if(!Object.keys(files).length)throw Error('Nenhum download HTML encontrado.');
const output=read('offline.js').replace(/const files=.*?;/,'const files='+JSON.stringify(files)+';');
fs.writeFileSync(path.join(__dirname,'offline.js'),output);
