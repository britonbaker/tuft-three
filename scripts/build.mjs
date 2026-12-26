// node scripts/build.mjs            the demo and the examples, ready to host, in site/
// node scripts/build.mjs --serve    the same, at http://localhost:8080, built again as you edit
import fs from 'node:fs';
import path from 'node:path';
import {build,context} from 'esbuild';

const root=path.resolve(import.meta.dirname,'..'),at=f=>path.join(root,f),serve=process.argv.includes('--serve');
const examples=fs.readdirSync(at('examples')).filter(f=>f.endsWith('.html')).map(f=>f.slice(0,-5));
const copy=()=>{
 fs.mkdirSync(at('site/examples'),{recursive:true});fs.cpSync(at('demo/assets'),at('site/assets'),{recursive:true});
 fs.copyFileSync(at('demo/index.html'),at('site/index.html'));fs.copyFileSync(at('examples/examples.css'),at('site/examples/examples.css'));
 fs.copyFileSync(at('examples/daylight.bin'),at('site/examples/daylight.bin'));
 for(const f of examples)fs.copyFileSync(at(`examples/${f}.html`),at(`site/examples/${f}.html`));
};
const options={bundle:true,format:'esm',target:'es2022',minify:!serve,sourcemap:serve,outdir:at('site'),alias:{'tuft-three/camera':at('src/camera.mjs'),'tuft-three':at('src/index.mjs')},logLevel:'info',
 plugins:[{name:'pages',setup:b=>b.onEnd(copy)}],
 entryPoints:{orbs:at('demo/wall.mjs'),...Object.fromEntries(examples.map(f=>['examples/'+f,at(`examples/${f}.mjs`)]))}};
// The worker is a plain script.
const worker={...options,format:'iife',plugins:[],entryPoints:{grower:at('demo/grower.mjs')}};
if(serve){
 const [pages,grower]=await Promise.all([context(options),context(worker)]);
 await Promise.all([pages.watch(),grower.watch()]);await pages.serve({servedir:at('site'),port:8080});
}else await Promise.all([build(options),build(worker)]);
