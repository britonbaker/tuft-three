// node test/pages.mjs [folder for pictures]   Opens every built page in a real browser with WebGPU and looks for errors.
// CHROME: path of the browser, if Playwright has not installed one.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import {chromium} from 'playwright-core';

const site=path.resolve(import.meta.dirname,'../site'),out=process.argv[2],types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.woff2':'font/woff2'};
const server=http.createServer((q,s)=>{
 const f=path.join(site,decodeURIComponent(new URL(q.url,'http://x').pathname).replace(/\/$/,'/index.html'));
 if(!f.startsWith(site)||!fs.existsSync(f)){s.statusCode=q.url==='/favicon.ico'?204:404;return s.end()}
 s.setHeader('content-type',types[path.extname(f)]??'application/octet-stream');fs.createReadStream(f).pipe(s);
}).listen(0);
await new Promise(r=>server.on('listening',r));
const browser=await chromium.launch({executablePath:process.env.CHROME,channel:process.env.CHROME?undefined:'chrome',headless:true,args:['--ignore-gpu-blocklist','--enable-unsafe-webgpu']});
let bad=0;
try{
 if(out)fs.mkdirSync(out,{recursive:true});
 for(const name of (process.env.PAGES??'index,examples/room,examples/rug,examples/tuft,examples/fur,examples/braids').split(',')){
  const page=await browser.newPage({viewport:{width:1280,height:800}}),errors=[];
  page.on('pageerror',e=>errors.push(String(e.stack??e).slice(0,600)));page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,600))});page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
  const t=Date.now();await page.goto(`http://localhost:${server.address().port}/${name}.html`);
  const going=()=>page.evaluate(()=>globalThis.orbWall?.frames>30||globalThis.frames>40);
  while(!errors.length&&!await going()){if(Date.now()-t>40000)errors.push('It never got going');await new Promise(r=>setTimeout(r,50))}
  const ready=Date.now()-t,fps=errors.length?0:await page.evaluate(async()=>{const n=()=>globalThis.orbWall?.frames??globalThis.frames,a=n(),t=performance.now();await new Promise(r=>setTimeout(r,1500));return Math.round((n()-a)/(performance.now()-t)*1000)});
  if(out)await page.screenshot({path:path.join(out,name.replace('/','-')+'.png')});
  console.log(errors.length?'FAIL':'ok  ',name.padEnd(18),(ready/1000).toFixed(1)+' s to get going,',fps+' frames a second',...errors.map(e=>'\n   '+e));bad+=errors.length;await page.close();
 }
}finally{await browser.close();server.close()}
process.exitCode=bad?1:0;
