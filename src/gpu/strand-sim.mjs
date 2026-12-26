// Runs the strand simulation (sim-wgsl.mjs) on the renderer's own WebGPU
// device. The buffers it leaves behind are three.js storage attributes, so
// the drawing reads them where they lie and nothing comes back to the CPU.
import * as THREE from 'three/webgpu';
import {crowdOf,crowdLevel} from '../strand-groom.mjs';
import {LAYOUT,simWGSL,CHUNK,PRESSES} from './sim-wgsl.mjs';

const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
// What each step reads and writes, by binding. 0 is always the settings.
const USES={start:[1,3,4],splat:[3,4,7],settle:[7,8,11],predict:[1,2,3,4,5,6,9,10,12,13],spheres:[5,14],neighbours:[2,14,15],contact:[2,5,6,14,15,16],
 chain:[1,2,3,4,5,6,10,12,13],rod:[1,2,3,4,5,6,10,12,13,16],frames:[1,2,3,4,17,18,19],tread:[1,2,3,17,18,20,21,22]};

export function strandSim(G,around){
 const {o,N,S,P,rest,aux,touch,rod,voxel,dim,origin,reach}=G,longest=G.longest,cells=dim.x*dim.y*dim.z,U=around.U;
 const chunks=Math.ceil(S/CHUNK),words=Math.ceil(N*chunks/32);
 const attr=(array,name)=>{const a=new THREE.StorageBufferAttribute(array,4);a.name=name;return a};
 // Shared with the drawing: groomed rest, and the path as it is and was.
 const shared={rest:attr(rest,'strand rest'),path:attr(new Float32Array(N*P*8),'strand path'),last:attr(new Float32Array(N*P*4),'strand path before')};
 const grid=new THREE.Storage3DTexture(dim.x,dim.y,dim.z);
 grid.type=THREE.HalfFloatType;grid.format=THREE.RGBAFormat;grid.minFilter=grid.magFilter=THREE.LinearFilter;grid.generateMipmaps=false;grid.name='strand crowd';

 const densities=(points,stride=4)=>crowdOf(G,points,stride),level=()=>crowdLevel(G);
 const stats={rest:G.level??level(),rho0:1,steps:0,gpuMs:0};stats.rho0=stats.rest*(o.crowd??1);

 let spark=0,sparks=false,stays=0;
 const f32=new Float32Array(LAYOUT.total*4),u32=new Uint32Array(f32.buffer);
 const put=(at,...v)=>f32.set(v,at*4);
 function settings(){
  u32.set([N,P,chunks,words],LAYOUT.size*4);
  put(LAYOUT.origin,origin.x,origin.y,origin.z,1/voxel);
  put(LAYOUT.crowd,stats.rho0,o.pressure,o.drag,o.contact);
  put(LAYOUT.hold,o.ftl,o.friction,U.uThick.value,touch&&o.collide?1:0);
  put(LAYOUT.rod,o.firm??1500,(o.inner??1.2)*o.rate/120,(o.push??1.5)*(120/o.rate)**2,(o.rubs??.06)*o.rate/120);
  put(LAYOUT.wear,(o.brake??.3)*o.rate/120,(o.still??.02)/o.rate,(o.contactWidth??.92)*o.radius,1.1*longest*(1+o.vary)/S+.008);
  put(LAYOUT.misc,o.rate,spark,sparks?1:0,stays);
 }
 const g=new THREE.Vector3(),I=new THREE.Matrix4();
 function surroundings(first,keep){
  u32.set([U.uSpheres.value,U.uBoxes.value,U.uFields.value,o.collide&&!touch?1:0],LAYOUT.count*4);
  g.set(0,-1,0).applyQuaternion(around.invQ).multiplyScalar(o.gravity/(o.rate*o.rate));
  put(LAYOUT.gravity,g.x,g.y,g.z,1-(1-o.damping)**(120/o.rate));
  put(LAYOUT.dim,dim.x,dim.y,dim.z,keep);
  put(LAYOUT.plane,...U.uPlane.value.toArray());
  f32.set((first?around.delta:I).elements,LAYOUT.delta*4);
  for(let i=0;i<U.uSpheres.value;i++){
   put(LAYOUT.sphere+i,...U.uSphere.value[i].toArray());
   put(LAYOUT.sphereVel+i,...U.uSphereVel.value[i].toArray());
   // A sheared tuft has a soft flat end. Only a small part of its width
   // extends beyond the last point. Keep the shaft and explicit margins.
   const tip=U.uThick.value*(o.style==='pile' && o.thick==null ? .30 : 1);
   put(LAYOUT.sphereSpin+i,...U.uSphereSpin.value[i].toArray(),tip);
  }
  for(let i=0;i<U.uBoxes.value;i++){
   put(LAYOUT.boxC+i,...U.uBoxC.value[i].toArray());put(LAYOUT.boxVel+i,...U.uBoxVel.value[i].toArray());put(LAYOUT.boxH+i,...U.uBoxH.value[i].toArray());
   const e=U.uBoxR.value[i].elements;for(let c=0;c<3;c++)put(LAYOUT.boxR+3*i+c,e[3*c],e[3*c+1],e[3*c+2]);
  }
  for(let i=0;i<U.uFields.value;i++){f32.set(U.uFieldIn.value[i].elements,(LAYOUT.fieldIn+4*i)*4);f32.set(U.uFieldWas.value[i].elements,(LAYOUT.fieldWas+4*i)*4)}
 }

 // What stands on the strands: see tread().
 const feet=new Float32Array(8+PRESSES*32);let module=null,trodden=null,relaid=false;
 let device=null,pipes=null,buffers=null,views=null,groups={},fieldKey='',felt=false,ready=false,disposed=false,moving=0,clock=null,encoder=null;
 function open(renderer){
  const backend=renderer.backend;
  if(!backend?.device)throw Error('Call await renderer.init() first. The WebGPU strands need a WebGPU renderer');
  device=backend.device;
  const own=(size,extra=0)=>device.createBuffer({size:Math.max(16,size),usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST|extra});
  const share=a=>{backend.createStorageAttribute(a);return backend.get(a).buffer},pts=N*P*16;
  buffers=[device.createBuffer({size:f32.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),share(shared.rest),own(pts),own(pts),own(pts),own(pts),own(pts),own(cells*16),own(cells*16)];
  buffers[14]=own(touch?N*chunks*16:16);buffers[15]=own(touch?N*chunks*words*4:16);buffers[16]=own(touch?pts*2:16);buffers[17]=share(shared.path);buffers[18]=share(shared.last);buffers[19]=own(16);
  device.queue.writeBuffer(buffers[2],0,aux);
  renderer.initTexture(grid);const texture=backend.get(grid).texture;
  const none=device.createTexture({size:[1,1,1],dimension:'3d',format:'r16float',usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST});
  device.queue.writeTexture({texture:none},new Uint16Array([0x3c00]),{bytesPerRow:2},[1,1,1]);
  views={grid:texture.createView({dimension:'3d'}),none:none.createView({dimension:'3d'}),smooth:device.createSampler({magFilter:'linear',minFilter:'linear'}),
   field(t){if(!t||t.image.width===1)return views.none;renderer.initTexture(t);return backend.get(t).texture.createView({dimension:'3d'})}};
  module=device.createShaderModule({code:simWGSL(P,touch?3:o.solves??2),label:'strand simulation'});
  const wanted=['start','splat','settle','predict',...(touch?['spheres','neighbours','contact']:[]),rod?'rod':'chain','frames'];
  pipes=Object.fromEntries(wanted.map(k=>[k,device.createComputePipeline({label:'strands '+k,layout:'auto',compute:{module,entryPoint:k}})]));
  if(device.features.has('timestamp-query')){
   clock={set:device.createQuerySet({type:'timestamp',count:2}),out:device.createBuffer({size:16,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC}),read:device.createBuffer({size:16,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),busy:false,ms:[]};
  }
  settings();
 }
 function bind(name){
  const key=U.tFieldA.value.uuid+U.tFieldB.value.uuid;
  if(key!==fieldKey){fieldKey=key;groups={};views.a=views.field(U.tFieldA.value);views.b=views.field(U.tFieldB.value)}
  return groups[name]??=device.createBindGroup({layout:pipes[name].getBindGroupLayout(0),entries:[0,...USES[name]].map(b=>({binding:b,
   resource:b===9||b===11?views.grid:b===10?views.smooth:b===12?views.a:b===13?views.b:{buffer:buffers[b]}}))});
 }
 function run(pass,name,count,size=64){
  const n=Math.ceil(count/size);
  pass.setPipeline(pipes[name]);pass.setBindGroup(0,bind(name));pass.dispatchWorkgroups(Math.min(65535,n),Math.ceil(n/65535));
 }
 // One submit: the settings as they stand now, then these steps.
 function submit(jobs,times){
  device.queue.writeBuffer(buffers[0],0,f32);
  encoder=device.createCommandEncoder();
  const pass=encoder.beginComputePass(times?{timestampWrites:{querySet:clock.set,...times}}:undefined);
  for(const j of jobs)run(pass,...j);
  pass.end();
  return ()=>{device.queue.submit([encoder.finish()])};
 }
 const crowd=()=>[['splat',N*P],['settle',cells]];
 function step(renderer,dt){
  if(disposed)return 0;
  if(!device)open(renderer);
  if(!ready){surroundings(true,0);submit([['start',N*P]])();dt=Math.max(dt,1/o.rate)}
  const {n,asleep}=around.advance(dt);stats.asleep=asleep;
  // Between two steps nothing moves, and the drawing must hear so once.
  if(!n&&ready){if(moving||sparks){moving=sparks?2:moving-1;submit([['frames',N]])();relaid=true}return 0}
  moving=sparks?2:1;
  const timing=clock&&!clock.busy&&n>0;
  for(let i=0;i<n;i++){
   around.setColliders((i+1)/n,n);
   const averaged=o.collide&&!touch&&i===0;
   surroundings(i===0,averaged&&felt?o.memory:0);
   const jobs=[];
   // The crowd moves slowly: one grid a frame serves all its substeps.
   if(averaged){jobs.push(...crowd());felt=true}
   jobs.push(['predict',N*P]);
   // Neighbours once a frame, with room for a frame's movement.
   if(touch&&o.collide){jobs.push(['spheres',N*chunks]);if(i===0)jobs.push(['neighbours',N*chunks*words]);jobs.push(['contact',N*P])}
   jobs.push(rod?['rod',N,16]:['chain',N]);
   submit(jobs,timing&&i===0?{beginningOfPassWriteIndex:0}:undefined)();stats.steps++;
  }
  // Shade comes from the crowd even where strands do not push each other.
  const shade=!o.collide||touch||!felt;
  surroundings(false,0);
  const send=submit([...(shade?crowd():[]),['frames',N]],timing?{endOfPassWriteIndex:1}:undefined);
  if(timing){encoder.resolveQuerySet(clock.set,0,2,clock.out,0);encoder.copyBufferToBuffer(clock.out,0,clock.read,0,16)}
  send();relaid=true;
  if(timing){
   clock.busy=true;
   clock.read.mapAsync(GPUMapMode.READ).then(()=>{
    const t=new BigInt64Array(clock.read.getMappedRange()),ms=Number(t[1]-t[0])/1e6;clock.read.unmap();clock.busy=false;
    if(ms>=0){clock.ms.push(ms);if(clock.ms.length>30)clock.ms.shift();stats.gpuMs=[...clock.ms].sort((a,b)=>a-b)[clock.ms.length>>1]}
   },()=>{});
  }
  // The first path has no path before it.
  if(!ready){ready=true;submit([['frames',N]])()}
  return n;
 }
 async function copy(b,bytes){
  const to=device.createBuffer({size:bytes,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),e=device.createCommandEncoder();
  e.copyBufferToBuffer(buffers[b],0,to,0,bytes);device.queue.submit([e.finish()]);
  await to.mapAsync(GPUMapMode.READ);const out=new Float32Array(to.getMappedRange().slice(0));to.destroy();return out;
 }
 return {shared,grid,stats,densities,step,settings,
  get device(){return device},get buffers(){return buffers},
  // Static. t: the time now, by any clock; hits: four numbers a strand, how hard (0 to 1), when by that clock, which way
  // (an angle) and how many swings a second. Hits are only sent when they change. null ends it.
  // stay: the share of a jolt that is kept, as a pose, until the next one.
  jolt(t,hits,stay=0){
   if(!device)return false;
   if(hits){if(buffers[19].size<N*16){buffers[19].destroy();buffers[19]=device.createBuffer({size:N*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});delete groups.frames}device.queue.writeBuffer(buffers[19],0,hits)}
   sparks=t!=null&&buffers[19].size>=N*16;if(sparks)spark=t;stays=stay;put(LAYOUT.misc,o.rate,spark,sparks?1:0,stays);return sparks;
  },
  // Something stands on the pile, or stood on it. presses: up to eight of {into: Matrix4 from the pile's own space to that of
  // the thing, metres, y up; ball: Vector3 in the pile's space and radius r; way: where it is going, up to 1 long; load: 1 if it bears weight, 0 if it only brushes by; map: {x, z,
  // per: cells a metre, w, h, at}: its underside as heights, a grid that starts at cell `at` of soles, 9 where there is none}.
  // soles: Float32Array, the same one every time. spring: seconds to come up again; stay: share that lasts; fade: seconds of that. weight: how much further down than the underside the strands go, metres.
  tread(dt,{presses=[],soles,up=[0,0,1],spring=.28,stay=.7,fade=75,least=.16,weight=.004}){
   if(!ready||disposed)return false;const t=trodden??={soles:null,rest:1e9,due:0,still:0,key:''};if(!presses.length&&t.rest>6*fade)return false;
   t.due+=dt;if(presses.length)t.rest=0;else t.rest+=dt;
   // Nothing to do while whoever stands there stands still. What is left of old prints fades slowly: a look twice a second will do.
   const key=presses.map(p=>p.into.elements.map(v=>v.toFixed(4)).join()).join('|');t.still=key===t.key&&key?t.still+dt:0;t.key=key;
   const busy=presses.length?t.still<1.5:t.rest<8*spring;if(!busy&&t.due<.5&&!relaid)return false;relaid=false;
   if(t.soles!==soles){t.soles=soles;pipes.tread??=device.createComputePipeline({label:'strands tread',layout:'auto',compute:{module,entryPoint:'tread'}});buffers[20]??=device.createBuffer({size:N*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC});buffers[21]??=device.createBuffer({size:feet.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});buffers[22]?.destroy();buffers[22]=device.createBuffer({size:soles.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});device.queue.writeBuffer(buffers[22],0,soles);delete groups.tread}
   const m=Math.min(PRESSES,presses.length);feet.set([...up,m,Math.exp(-t.due/spring),Math.exp(-t.due/fade),stay,least]);t.due=0;
   for(let i=0;i<m;i++){const p=presses[i],o=8+32*i,q=p.map;feet.set(p.into.elements,o);feet.set([p.ball.x,p.ball.y,p.ball.z,p.r,p.way.x,p.way.y,p.way.z,weight*(p.load??1),q.x,q.z,q.per,q.at,q.w,q.h,p.load??1,0],o+16)}
   device.queue.writeBuffer(buffers[21],0,feet);submit([['tread',N]])();return true;
  },
  // The strands stand still in their paths: nothing has moved since the last frame.
  still(){if(ready)submit([['frames',N]])()},
  regroom(){if(device){device.queue.writeBuffer(buffers[1],0,rest);device.queue.writeBuffer(buffers[2],0,aux)}},
  relevel(){stats.rest=level();stats.rho0=stats.rest*(o.crowd??1);settings()},
  read:()=>copy(3,N*P*16),copy,
  dispose(){disposed=true;if(buffers)buffers.forEach((b,i)=>{if(![1,17,18].includes(i))b?.destroy()});grid.dispose();clock?.set.destroy()}};
}
