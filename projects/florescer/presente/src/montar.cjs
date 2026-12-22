// Opcional. Compila o HTML limpo e inclui os fontes para download offline.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const read=name=>fs.readFileSync(path.join(__dirname,name),'utf8').replace(/\r\n/g,'\n');
const files={};
for(const file of fs.readdirSync(__dirname).sort()){
 if(/^[a-z0-9]+\.(js|css|html|cjs)$/.test(file))files[file]=read(file)
}
files['README.md']=read('../README.md');
const fill=(k)=>files[k];
let html=files['pagina.html'].replace(/\{\{([a-z0-9]+\.(?:js|css))\}\}/g,(_,key)=>fill(key));
const hash=crypto.createHash('sha256').update(html.split('<script>')[1].split('</script>')[0]).digest('base64');
const packed=Buffer.from(JSON.stringify({files,hash})).toString('base64');
html=html.replace('HASH_SCRIPT',hash).replace('PACOTE_FONTES',packed).replace('CARTAO_BASE64','');
fs.writeFileSync(path.join(__dirname,'..','index.html'),html);
