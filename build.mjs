import {readFile,writeFile,mkdir} from 'node:fs/promises';
const [html,css,engine,scene,app]=await Promise.all(['index.html','src/styles.css','src/engine.js','src/scene.js','src/app.js'].map(x=>readFile(new URL(x,import.meta.url),'utf8')));
const script=[engine,scene,app].map(s=>s.replace(/^import .*;\s*$/gm,'').replace(/^export\s+/gm,'')).join('\n');
const bundled=html.replace('<link rel="stylesheet" href="src/styles.css">','<style>\n'+css+'\n</style>').replace('<script type="module" src="src/app.js"></script>','<script>\n(()=>{'+script+'\n})();\n</script>');
await mkdir(new URL('dist/',import.meta.url),{recursive:true});await writeFile(new URL('dist/moonroom.html',import.meta.url),bundled);console.log('Built dist/moonroom.html');
