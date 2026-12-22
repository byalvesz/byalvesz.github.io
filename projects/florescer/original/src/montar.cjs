// Opcional para desenvolvimento. Não é necessário para abrir index.html.
const fs=require('node:fs'),path=require('node:path');
const read=name=>fs.readFileSync(path.join(__dirname,name),'utf8');
const page=read('pagina.html').replace(/\{\{([a-z0-9]+\.(?:js|css))\}\}/g,(_,name)=>read(name));
fs.writeFileSync(path.join(__dirname,'..','index.html'),page);
