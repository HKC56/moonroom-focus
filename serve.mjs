import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
const port=Number(process.env.PORT)||4173;
const allowed=new Map([['/','index.html'],['/index.html','index.html'],['/src/styles.css','src/styles.css'],['/src/app.js','src/app.js'],['/src/engine.js','src/engine.js'],['/src/scene.js','src/scene.js'],['/dist/moonroom.html','dist/moonroom.html']]);
createServer(async(req,res)=>{try{const p=new URL(req.url,'http://localhost').pathname,file=allowed.get(p);if(!file){res.writeHead(404).end('Not found');return;}let mime=file.endsWith('.html')?'text/html':file.endsWith('.js')?'text/javascript':'text/css';res.writeHead(200,{'Content-Type':mime+'; charset=utf-8'}).end(await readFile(new URL(file,import.meta.url)));}catch{res.writeHead(500).end('Unable to read file');}}).listen(port,'127.0.0.1',()=>console.log('Moonroom: http://127.0.0.1:'+port));
