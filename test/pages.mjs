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
 for(const name of (process.env.PAGES??'index,examples/room,examples/lighting,examples/rug,examples/tuft,examples/fur,examples/braids').split(',')){
  const page=await browser.newPage({viewport:{width:1280,height:800}}),errors=[];
  page.on('pageerror',e=>errors.push(String(e.stack??e).slice(0,600)));page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,600))});page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
  const t=Date.now();await page.goto(`http://localhost:${server.address().port}/${name}.html`);
  const going=()=>page.evaluate(()=>globalThis.orbWall?.frames>30||globalThis.frames>40);
  while(!errors.length&&!await going()){if(Date.now()-t>40000)errors.push('It never got going');await new Promise(r=>setTimeout(r,50))}
  const ready=Date.now()-t,fps=errors.length?0:await page.evaluate(async()=>{const n=()=>globalThis.orbWall?.frames??globalThis.frames,a=n(),t=performance.now();await new Promise(r=>setTimeout(r,1500));return Math.round((n()-a)/(performance.now()-t)*1000)});
  if(out)await page.screenshot({path:path.join(out,name.replace('/','-')+'.png')});
  if(name==='examples/lighting'&&!errors.length){
   const message=await page.evaluate(async()=>{
    const {scene,renderer,camera,carpet,ball,sun,lens}=example;
    const snapshot=()=>JSON.stringify([scene.environment?.uuid,scene.background,renderer.getPixelRatio(),renderer.toneMapping,renderer.toneMappingExposure,
     renderer.shadowMap.enabled,camera.fov,camera.projectionMatrix.elements,ball.material.uuid,ball.material.color,sun.position,sun.intensity]);
    const before=snapshot();
    const click=id=>document.getElementById(id).click();
    const draw=async n=>{for(let i=0;i<n;i++)await new Promise(requestAnimationFrame)};
    // Sample the same settled yarn just below the projected ball. A change
    // in paint should follow the ball without also colouring the ball itself.
    const canvas=renderer.domElement,{width:w,height:h}=canvas;
    const crop=document.createElement('canvas');crop.width=w;crop.height=h;
    const ctx=crop.getContext('2d',{willReadFrequently:true});
    const at=ball.position.clone().project(camera);
    const x=Math.round((1+at.x)*w/2),y=Math.round((1-at.y)*h/2);
    const r=Math.round(ball.geometry.parameters.radius*camera.projectionMatrix.elements[5]*h/(2*camera.position.distanceTo(ball.position)));
    const frame=()=>{
     renderer.render(scene,camera);ctx.drawImage(canvas,0,0);
     const yarn=ctx.getImageData(x-r,y+r,2*r,Math.ceil(r*.35)).data;
     const prop=ctx.getImageData(x-r/2,y-r/2,r,r).data;
     return {yarn,prop};
    };
    const measure=()=>{
     click('bounce');const a=frame();click('bounce');const b=frame();
     if(a.prop.some((v,i)=>v!==b.prop[i]))throw Error('Bounce tinted the object');
     const delta=[0,0,0];
     for(let i=0;i<a.yarn.length;i+=4)for(let k=0;k<3;k++)delta[k]+=b.yarn[i+k]-a.yarn[i+k];
     return delta.map(v=>4*v/a.yarn.length);
    };
    for(const t of carpet.tiles)t.dt=0;
    const original=ball.material.color.clone(),red=measure();
    ball.material.color.set('#12ce43');const green=measure();
    ball.material.color.copy(original);
    for(const t of carpet.tiles)t.dt=null;
    if(red[0]-red[1]<.35||green[1]-green[0]<.35)return 'Wrong colour return '+JSON.stringify({red,green});
    if(carpet.lighting.bounce!==.6||snapshot()!==before)return 'Bounce did not restore the scene';
    click('off');await draw(2);if(carpet.lighting.strength!==0)return 'Lighting stayed on';
    click('on');click('lens');await draw(12);
    if(carpet.lighting.strength!==1||snapshot()!==before)return 'Changed the host scene';
    click('lens');click('sun');await draw(2);
    if(sun.position.x<=0)return 'Light did not move';
    // Read actual GPU points in the playroom. Cross the same patch at
    // 18 cm/s, with and without the rotation of a rolling ball.
    const mass=document.getElementById('mass');
    const load=g=>{mass.value=g;mass.dispatchEvent(new Event('input'));return ball.position.y};
    const light=load(50),heavy=load(2500),normal=load(240);
    if(!(light>normal&&normal>heavy))return 'Ball height did not follow weight';
    for(const t of carpet.tiles)t.dt=0;
    const tile=carpet.tiles.find(t=>{const p=t.group.worldToLocal(ball.position.clone());return Math.abs(p.x)<.3&&Math.abs(p.y)<.3});
    const step=n=>{for(let i=0;i<n;i++)tile.update(renderer,camera,1/30)};
    const radius=ball.geometry.parameters.radius,home=ball.position.clone(),angle=ball.rotation.z;
    const run=async roll=>{
     ball.position.x=home.x-.06;ball.rotation.z=angle;step(20);
     const rest=await tile.read();
     for(let i=1;i<=10;i++){
      ball.position.x=home.x-.06+.006*i;
      if(roll)ball.rotation.z=angle-.006*i/radius;
      step(1);
     }
     const contact=await tile.read(),p=tile.group.worldToLocal(home.clone());
     ball.position.x=home.x+.06;step(20);
     const up=await tile.read();
     let dx=0,dent=0,rebound=0,n=0;
     const end=4*tile.stats.segments;
     for(let j=0;j<contact.length;j+=end+4){
      if(Math.hypot(rest[j]-p.x,rest[j+1]-p.y)>.008)continue;
      const k=j+end;
      if(Math.hypot(contact[k]-p.x,contact[k+1]-p.y,contact[k+2]-p.z)<radius-.00001)throw Error('Tip inside the sphere');
      dx+=contact[k]-rest[k];dent+=rest[k+2]-contact[k+2];rebound+=up[k+2]-rest[k+2];n++;
     }
     return {n,dx:dx*1000/n,dent:dent*1000/n,rebound:rebound*1000/n};
    };
    const rolling=await run(true),sliding=await run(false);
    if(!(rolling.n>=12&&rolling.dent>.3&&rolling.dent<2&&Math.abs(rolling.rebound)<.12&&
     Math.abs(rolling.dx)<.65&&sliding.dx>Math.abs(rolling.dx)+1))return 'Unexpected pile motion '+JSON.stringify({rolling,sliding});
    ball.position.copy(home);ball.rotation.z=angle;
    carpet.dispose();lens.dispose();await draw(2);
    if(Object.hasOwn(scene,'onBeforeRender'))return 'Scene callback was left attached';
   });
   if(message)errors.push(message);
  }
  console.log(errors.length?'FAIL':'ok  ',name.padEnd(18),(ready/1000).toFixed(1)+' s to get going,',fps+' frames a second',...errors.map(e=>'\n   '+e));bad+=errors.length;await page.close();
 }
}finally{await browser.close();server.close()}
process.exitCode=bad?1:0;
