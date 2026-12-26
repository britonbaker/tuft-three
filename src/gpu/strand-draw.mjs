// Thick strands drawn from the WebGPU simulation. A compute pass looks at
// every strand on its own and picks how finely to draw it; the graphics card
// then draws exactly what was picked, so the CPU never counts strands.
import * as THREE from 'three/webgpu';
import {Fn,uniformArray,uniform,storage,wgsl,wgslFn,texture3D,sampler,positionGeometry,positionPrevious,attribute,instanceIndex,varying,transformNormalToView,normalize,length,floor,fwidth,max,float,uint,select,vec2,vec3,vec4,int,interleavedGradientNoise,screenCoordinate,positionViewDirection,normalGeometry,abs,mix,smoothstep,dot} from 'three/tsl';
import {ropeStyles} from '../rope-styles.mjs';
import {StrandMaterial,coverSamples} from './strand-material.mjs';
import {fibreTable} from './fibre-table.mjs';
import {once} from './once.mjs';
import {SET,SEG,bodyWGSL,looseWGSL,hairsWGSL,litWGSL,beadWGSL,cullWGSL,FEW} from './rope-wgsl.mjs';

const TAU=2*Math.PI,SHELLS=[.1,.22,.38],TOPS=[.06,.12,.19,.27,.36,.46],BUNDLE=4;

export function ropeDraw({G,sim,style,form={},thread='#b5452e',beads=0,seed=1,shadows=true,coverage,cuts=null,tints=null}){
 const {N,P,reach,voxel,dim,origin}=G,{radius,length:len}=G.o,base=ropeStyles[style],f={...base,...form,...form.gpu},short=len/radius<40;
 if(f.tpi!==undefined&&form.twist===undefined)f.twist=TAU*radius*f.tpi/.0254;
 // Enough rings to follow every turn of the plies.
 const bumps=f.cut?f.plies*f.twist*len/radius/TAU:0,FUZZ=Math.max(1,Math.round(f.fuzz)),FULL=f.full??(short?17:15);
 // Layers of hair standing off a strand. A cut end is mostly these.
 const layers=f.cut&&f.brush?TOPS:SHELLS,nearest=f.cut&&f.brush?[5,5,5,5,15,15]:[3.2,4.5,5];
 const group=new THREE.Group();group.name='Tuft ropes';

 const set=Array.from({length:SET.total},()=>new THREE.Vector4()),put=(k,...v)=>set[SET[k]].set(...v);
 put('braid',...(f.braid??[0,0,0,0]));put('sewn',f.repeats??0,0,0,0);
 put('form',f.plies,f.twist,f.lump,f.kink);put('ends',f.root,f.tip,f.wrap,f.loft);
 put('grown',...new THREE.Color(f.natural??'#1a110c').toArray(),f.grown??0);
 put('look',f.relief,f.gloss,f.bleach,f.comb);put('hair',...f.hairs,f.shells);
 put('body',radius,0,f.slope,f.light??1);put('kind',f.cut,short?1:0,P,beads>0?1:0);
 put('origin',origin.x,origin.y,origin.z,1/voxel);put('dim',dim.x,dim.y,dim.z,N);
 put('eye',0,0,1,720);put('thread',...new THREE.Color(thread).toArray(),f.frizz);put('loose',0,FUZZ,FULL,f.splay??1);
 // Cut ends drawn as ends: how much, half a fibre's width, and how many ends lie along a radius.
 put('brush',f.cut?f.brush??0:0,(f.fibre??0)/2,Math.min(48,f.ends??24),f.cut&&f.brush?f.wisps??0:0);
 // dome: how far the shears round a tuft off, in its own radii. 0 is sheared flat.
 // soft: short loose hairs all over the yarn. They send light back before the dye has had much of it, so the tufts
 // take a pale bloom, and let light down between them, so the dips stay the colour of the yarn.
 // lie: the strand lies along a surface instead of standing in a crowd, so all of it is as open as its neighbours leave it.
 put('nub',f.cut&&f.brush?f.dome??0:0,cuts?1:0,f.lie?1:0,f.soft??0);

 // Cut ends as the plies they are made of: how many, how far apart they stay, how dark between them, how unlevel.
 put('ply',f.cut&&f.brush&&f.bunches||0,f.split??1.1,f.groove??.8,f.uneven??.5);
 // Cut ends as locks of long fibres that turn over together: how far down they start, how far they turn, how wide they end.
 put('lock',f.cut&&f.brush&&f.lock?1:0,f.lock?.deep??5,f.lock?.turn??1.1,f.lock?.wide??1.05);
 // every: draw all strands however small. In a knotted pattern each is a colour of its own, and a third of them is noise.
 // pass.z is reserved for job capacity. pass.w is the number of plies per cut leg.
 put('pass',f.lock?.pass??0,f.every?1:0,0,f.lock?.plies??0);put('tress',f.lock?.stray??.08,f.lock?.fill??2.4,f.lock?.foot??.3,f.lock?.pale??.35);

 // Trinkets first: where a strand is held no hair may grow.
 const rnd=(i,k)=>{const x=Math.sin(i*127.1+k*311.7+seed*17.3)*43758.5453;return x-Math.floor(x)};
 const kinds=[
  // A wooden bead, a brass cuff, a glazed bead.
  {pts:[[.98,-.75],[1.22,-.74],[1.5,-.45],[1.62,0],[1.5,.45],[1.22,.74],[.98,.75]],mat:{color:'#8a5a33',roughness:.42,clearcoat:.5,clearcoatRoughness:.3}},
  {pts:[[1.02,-.8],[1.2,-.82],[1.25,-.7],[1.17,-.6],[1.17,.6],[1.25,.7],[1.2,.82],[1.02,.8]],mat:{color:'#e0ac55',roughness:.24,metalness:1}},
  {pts:[[.98,-.5],[1.3,-.5],[1.44,-.3],[1.48,0],[1.44,.3],[1.3,.5],[.98,.5]],mat:{color:'#1f7f86',roughness:.12,clearcoat:1}}],strung=kinds.map(()=>[]);
 const held=new Float32Array(beads>0||cuts||f.repeats?N*4:4).fill(-2),half=1.1*radius/len;
 // Roots are shuffled for drawing. Recover sewing order for the next dye.
 if(f.repeats){
  const dyes=new Float32Array(N);
  G.roots.forEach((r,i)=>dyes[r.from]=G.rest[4*i*P+3]);
  G.roots.forEach((r,i)=>{held[4*i+2]=r.from;held[4*i+3]=dyes[Math.min(N-1,r.from+1)]});
 }
 if(cuts)for(let s=0;s<N;s++){held[4*s+2]=cuts[s];held[4*s+3]=tints?.[s]??-2}
 for(let s=0;beads>0&&s<N;s++)if(rnd(s,1)<beads){
  const n=1+Math.floor(rnd(s,2)*2.4),kind=Math.floor(rnd(s,3)*3),at=.5+.38*rnd(s,4);
  for(let k=0;k<n;k++){
   const p=at+k*1.75*radius/len;strung[(kind+(rnd(s,9+k)<.25?1:0))%3].push([s,p]);
   held[4*s]=held[4*s]<-1?p-half:Math.min(held[4*s],p-half);held[4*s+1]=Math.max(held[4*s+1],p+half);
  }
 }

 // Bodies: sides and rings at each level, by radius in pixels. From 3.2 up
 // a strand also carries shells of standing hair.
 const tubes=(short?[[16,24],[11,14],[7,8],f.brush?[5,4]:[4,5],[3,3]]:[[30,190],[22,130],[14,80],[7,28]]).map(([sides,rings],i)=>[sides,Math.min(120,Math.max(rings,Math.ceil(bumps*[4.5,2.6,1.6,0,0][i])))]);
 // Keep the crossings even when the fibres are too small to see.
 if(f.braid){
  const turns=f.repeats??len*f.twist/radius/TAU;
  tubes.forEach((_,i)=>tubes[i]=[[12,9,7,5,4][i],Math.min(1500,Math.ceil(turns*[36,28,20,16,12][i]))]);
 }
 const LEVELS=(short?[[0,45],[1,15],[2,5],[3,3.2],[3,1.1],[4,0]]:[[0,45],[1,15],[2,5],[3,3.2],[3,0]]).map(([shape,from])=>({shape,from}));
 const LOOSE=Math.min(1<<20,Math.max(1024,N*Math.ceil(FUZZ/BUNDLE))),records=[],copies=[];
 // Sizes are settings, not numbers in the code, so strands of any thickness and count share their shaders.
 set[SET.pass].z=LOOSE;
 // With few rings a cut end needs two of them at its rim, or it comes to a point.
 const blunt=f.cut&&f.brush;
 const tube=([sides,rings],list,shell)=>{
  const count=f.braid?3:1,stride=(sides+1)*(rings+1);
  const p=new Float32Array(count*(sides+1)*(rings+1)*3),ix=[];
  // The angle has room between a full turn and eight for a ply index.
  for(let j=0;j<count;j++){
  for(let r=0,n=j*stride*3;r<=rings;r++)for(let s=0;s<=sides;s++){p[n++]=8*j+TAU*s/sides;p[n++]=list+16*shell;p[n++]=!blunt||rings>14?r/rings:r===rings?1:r===rings-1?.955:.9*r/(rings-2)}
  for(let r=0;r<rings;r++)for(let s=0;s<sides;s++){const v=j*stride+r*(sides+1)+s;ix.push(v,v+1,v+sides+1,v+1,v+sides+2,v+sides+1)}
  }
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setIndex(new THREE.BufferAttribute(new Uint16Array(ix),1));return g;
 };
 const parts=LEVELS.map((l,i)=>({geometry:tube(tubes[l.shape],i,0),kind:'body'}));
 // Loose hairs, in full, with fewer bends, and as wisps of two.
 for(const [far,seg] of (f.cut&&f.brush?[f.lock?20:13,f.lock?6:4,2]:[SEG(f.cut),SEG(f.cut)>>1,1]).entries()){
  const fp=[],fi=[];
  for(let h=0;h<BUNDLE;h++){const b=fp.length/3;for(let k=0;k<=seg;k++)fp.push(-1,k/seg,h+BUNDLE*far,1,k/seg,h+BUNDLE*far);for(let k=0;k<seg;k++){const v=b+2*k;fi.push(v,v+1,v+2,v+2,v+1,v+3)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(fp,3));g.setIndex(new THREE.BufferAttribute(new Uint16Array(fi),1));parts.push({geometry:g,kind:'loose',dense:f.cut&&f.brush&&far<2});
 }
 if(f.shells>0)layers.forEach((shell,k)=>LEVELS.forEach((l,i)=>{
  if(l.from<nearest[k])return;
  copies.push([parts.length,i]);parts.push({geometry:tube(tubes[Math.min(3,Math.max(l.shape+1,short?1:2))],i,k+1),kind:'shell',k});
 }));
 for(const p of parts)records.push(p.geometry.index.count,0,0,0,0);
 const template=new Uint32Array(records),args=new THREE.IndirectStorageBufferAttribute(template.slice(),1);
 parts.forEach((p,i)=>p.geometry.setIndirect(args,20*i));
 const lists=new THREE.StorageBufferAttribute(new Uint32Array(N*LEVELS.length),1),jobs=new THREE.StorageBufferAttribute(new Uint32Array(3*LOOSE),1);

 const heldAt=new THREE.StorageBufferAttribute(held,4);let lo=N,hi=-1;
 // ---- nodes. Buffers have names of their own, which the shaders use.
 const ropeSet=uniformArray(set,'vec4').setName('ropeSet');
 const own=[ropeSet,storage(sim.shared.path,'vec4',N*P*2).toReadOnly().setName('ropePath'),storage(sim.shared.last,'vec4',N*P).toReadOnly().setName('ropeLast'),
  storage(heldAt,'vec4',held.length/4).toReadOnly().setName('ropeBeads')];
 const crowd=texture3D(sim.grid),crowdS=sampler(crowd),tick=uniform(0),setting=k=>ropeSet.element(int(SET[k]));
 const list$=storage(lists,'uint',lists.count).toReadOnly(),job$=storage(jobs,'uint',3*LOOSE).toReadOnly();
 const bodyCode=wgsl(bodyWGSL,own),looseCode=wgsl(looseWGSL,own),beadCode=wgsl(beadWGSL,own),litCode=wgsl(litWGSL),hairsCode=wgsl(hairsWGSL,[ropeSet]);
 const ofBody=once(bodyCode,'rope','p:vec3f,id:u32,shell:f32,g:texture_3d<f32>,s:sampler','ropeRun(p,id,shell,g,s);');
 const ofLoose=once(looseCode,'fuzz','p:vec3f,id:u32,g:texture_3d<f32>,s:sampler','looseRun(p,id,g,s);');
 const ofBead=once(beadCode,'bead','p:vec3f,n:vec3f,id:u32,t:f32','beadRun(p,n,id,t);');
 const fibre=texture3D(fibreTable()),fibreS=sampler(fibre);
 const light_=name=>{const run=wgslFn(`fn ${name}(N:vec3f,T:vec3f,V:vec3f,L:vec3f,dye:vec3f,open:f32,gloss:f32,t:texture_3d<f32>,s:sampler)->vec3f{return rLit(N,T,V,L,dye,open,gloss,t,s)*mix(.3,1.,open)*.31831;}`,[litCode]);
  // Among tall locks a lamp or the sun lights the tops and the sides turned to it. The rest is in a neighbour's shade.
  // Pale yarn standing up into the sun would flare: it nears a limit instead.
  const rein=c=>c.div(dot(c,vec3(.3,.59,.11)).div(.075).pow(2).mul(setting('lock').x).add(1).sqrt());
  return o=>rein(run({...o,t:fibre,s:fibreS}).mul(mix(float(1),smoothstep(.12,.95,o.open).mul(.94).add(.06).mul(smoothstep(-.35,.75,dot(normalize(o.N),o.L)).mul(.8).add(.2)).mul(1.5),setting('lock').x)))};
 // Loose hair over the tuft, lit by itself. It is the yarn's own dye seen through
 // one fibre, so paler, but black yarn does not go white.
 const halo=(V,N,dye,open,much,stray)=>{
  const rim=abs(dot(normalize(N),V)).oneMinus(),m=max(dye.x,max(dye.y,dye.z)),pale=mix(dye,vec3(m.mul(.8).add(smoothstep(.01,.1,m).mul(.15)).add(.05)),smoothstep(.02,.6,m).mul(-.64).add(.8));
  return pale.mul(rim.mul(rim).mul(.25).add(.1)).mul(open.mul(open).mul(open).mul(1.3)).mul(setting('nub').w).mul(much).mul(stray?.45:1);
 };
 const bloom=(L,V,N,...o)=>halo(V,N,...o).mul(smoothstep(-.1,1,dot(normalize(N),L)).pow(1.6));
 const place=(at,was)=>Fn(()=>{const q=at.toVar();positionPrevious.assign(was);return q})();
 // Hair thinner than a pixel: a share of the samples, or of the frames.
 const cover=(m,alpha)=>{
  if(coverage==='samples')coverSamples(m,alpha);
  else m.maskNode=alpha.greaterThan(interleavedGradientNoise(screenCoordinate.xy.add(tick.mul(5.588238))).mul(.98).add(.01));
 };

 const surfaceOf=k=>{
  const m=new StrandMaterial({roughness:.95,metalness:0}),list=k?positionGeometry.y.sub(16*k):positionGeometry.y,shell=float(k?layers[k-1]:0);
  // How many strands is a setting, not a number in the code: rugs of any size then share their shaders.
  const id=list$.element(instanceIndex.add(uint(list.add(.5)).mul(uint(setting('dim').w.add(.5))))),a={p:positionGeometry,id,shell,g:crowd,s:crowdS};
  m.name=k?'Tuft rope shell':'Tuft rope';
  const at=ofBody('oP','vec3f')(a);
  m.positionNode=place(at,ofBody('oWas','vec3f')(a));m.castShadowPositionNode=at;
  const px=setting('body').x.mul(.5).mul(setting('eye').w).div(length(setting('eye').xyz.sub(at)));
  const N_=varying(transformNormalToView(ofBody('oN','vec3f')(a))),X=varying(transformNormalToView(ofBody('oX','vec3f')(a))),Lat=varying(transformNormalToView(ofBody('oLat','vec3f')(a)));
  // A strand thinner than a pixel has its middle outside the triangle, and what is read there runs past
  // the ends of its range: a dye below zero has no square root, and one such pixel glows. Hence the clamps.
  const dye=varying(ofBody('oDye','vec3f')(a)).clamp(0,1),where=varying(ofBody('oAt','vec4f')(a)),light=varying(ofBody('oLight','vec4f')(a)),who=varying(vec4(float(id).mul(select(setting('sewn').x.greaterThan(0),0,1)),px,ofBody('oFlat','vec2f')(a)));
  const foot=max(fwidth(where.x),fwidth(where.y)),q={N:N_,X,Lat,dye0:dye,at:where,light,seedPx:who,V:positionViewDirection,foot,shell};
  const ofHairs=once(hairsCode,'hairs','N:vec3f,X:vec3f,Lat:vec3f,dye0:vec3f,at:vec4f,light:vec4f,seedPx:vec4f,V:vec3f,foot:f32,shell:f32','hairsRun(N,X,Lat,dye0,at,light,seedPx,V,foot,shell);');
  const n=ofHairs('hN','vec3f')(q),T=ofHairs('hT','vec3f')(q),open=ofHairs('hOpen','f32')(q),tint=ofHairs('hDye','vec3f')(q);
  m.colorNode=tint;m.normalNode=n;
  const much=varying(ofBody('oFuzz','f32')(a)),lit=light_('ropeLit'),gloss=setting('look').y,shine=setting('body').w;
  m.strand={face:n,along:T,lit:(L,V)=>lit({N:n,T,V,L,dye:tint,open,gloss}).add(bloom(L,V,N_,tint,open,much)).mul(shine),halo:halo(positionViewDirection,N_,tint,open,much),open,gloss,light:shine,bounce:true,hands:setting('pass').x,pile:setting('brush').x,out:normalize(mix(n,normalize(X),setting('brush').x.mul(.8)))};
  m.strand.mean=varying(ofBody('sMean','vec4f')(a));
  if(k)cover(m,ofHairs('hAlpha','f32')(q));
  return m;
 };
 const body=surfaceOf(0),shells=f.shells>0?layers.map((_,k)=>surfaceOf(k+1)):[];
 const loose=new StrandMaterial({roughness:1,metalness:0,side:THREE.DoubleSide});
 {
  loose.name='Tuft rope fuzz';
  const far=floor(positionGeometry.z.add(.5).div(BUNDLE)),a={p:vec3(positionGeometry.xy,positionGeometry.z.sub(far.mul(BUNDLE))),id:job$.element(instanceIndex.add(uint(far.add(.5)).mul(uint(setting('pass').z.add(.5))))),g:crowd,s:crowdS},X=ofLoose('oX','vec3f')(a);
  loose.positionNode=place(ofLoose('oP','vec3f')(a),ofLoose('oWas','vec3f')(a));
  const N_=varying(transformNormalToView(ofLoose('oN','vec3f')(a))),T=normalize(varying(transformNormalToView(ofLoose('oS','vec3f')(a)))),bow=varying(transformNormalToView(X.add(vec3(1e-7,0,0))).mul(length(X)));
  const cov=varying(ofLoose('oCover','vec2f')(a)).clamp(0,1),n=normalize(normalize(N_).add(bow)),dye=varying(ofLoose('oDye','vec3f')(a)).clamp(0,1).mul(bow.dot(bow).mul(.45).min(1).mul(-.55).add(1));
  loose.colorNode=dye;loose.normalNode=n;
  const much=varying(ofLoose('oFuzz','f32')(a)),lit=light_('fuzzLit'),gloss=setting('look').y,shine=setting('body').w;
  loose.strand={face:n,along:T,lit:(L,V)=>lit({N:n,T,V,L,dye,open:cov.y,gloss}).add(bloom(L,V,N_,dye,cov.y,much,true)).mul(shine),open:cov.y,gloss:float(0),halo:halo(positionViewDirection,N_,dye,cov.y,much,true),light:shine,bounce:false,hands:setting('pass').x,pile:setting('brush').x};
  loose.strand.mean=varying(ofLoose('sMean','vec4f')(a));
  cover(loose,cov.x);
 }
 const meshes=parts.map(p=>{
  const m=new THREE.Mesh(p.geometry,p.kind==='body'?body:p.kind==='loose'?loose:shells[p.k]);
  m.frustumCulled=false;m.castShadow=shadows&&p.kind==='body';m.receiveShadow=true;m.userData.dense=!!(p.dense&&f.bunches);m.renderOrder=p.kind==='shell'?1+p.k:0;m.name=m.material.name;group.add(m);return m;
 });
 const trinkets=strung.map((l,i)=>{
  if(!l.length)return null;
  const g=new THREE.InstancedBufferGeometry(),lathe=new THREE.LatheGeometry(kinds[i].pts.map(p=>new THREE.Vector2(...p)),36);
  g.setIndex(lathe.index);g.setAttribute('position',lathe.attributes.position);g.setAttribute('normal',lathe.attributes.normal);
  g.setAttribute('bead',new THREE.InstancedBufferAttribute(Float32Array.from(l.flat()),2));g.instanceCount=l.length;
  const m=new THREE.MeshPhysicalNodeMaterial({...kinds[i].mat,side:THREE.DoubleSide}),b=attribute('bead','vec2'),a={p:positionGeometry,n:normalGeometry,id:uint(b.x.add(.5)),t:b.y};
  m.positionNode=place(ofBead('bP','vec3f')(a),ofBead('bWas','vec3f')(a));m.normalNode=normalize(varying(transformNormalToView(ofBead('bN','vec3f')(a))));
  const mesh=new THREE.Mesh(g,m);mesh.frustumCulled=false;mesh.castShadow=shadows;mesh.receiveShadow=true;mesh.name='Tuft beads';group.add(mesh);return mesh;
 }).filter(Boolean);

 // ---- picking
 const view=new Float32Array(36),inv=new THREE.Matrix4(),m4=new THREE.Matrix4(),eye=new THREE.Vector3(),size=new THREE.Vector2(),stats={triangles:0,counts:[]};
 let gpu=null,read=null,looks=0;
 function open(renderer){
  const backend=renderer.backend,device=backend.device,share=a=>backend.get(a).buffer;
  backend.createStorageAttribute(lists);backend.createStorageAttribute(jobs);if(cuts)backend.createStorageAttribute(heldAt);backend.createIndirectStorageAttribute(args);
  const settings=device.createBuffer({size:view.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),module=device.createShaderModule({code:cullWGSL(P,LEVELS,copies,!!cuts),label:'strand picking'});
  const make=(entryPoint,use)=>{const pipe=device.createComputePipeline({layout:'auto',compute:{module,entryPoint}});return [pipe,device.createBindGroup({layout:pipe.getBindGroupLayout(0),entries:use.map(([binding,buffer])=>({binding,resource:{buffer}}))})]};
  gpu={device,settings,args:share(args),pick:make('pick',[[0,settings],[1,share(sim.shared.path)],[2,share(lists)],[3,share(args)],[4,share(jobs)],...(cuts?[[5,share(heldAt)]]:[])]),held:cuts?share(heldAt):null,share:make('share',[[0,settings],[3,share(args)]])};
 }
 return {group,stats,meshes,body,levels:LEVELS,set,
  shade(v){set[SET.body].y=v},
  // Which way is up for strands that can be trodden on.
  up(v){put('up',...v,1)},
  // Keep this share of strand s, from the root. 0 takes it away.
  keep(s,v){held[4*s+2]=v;lo=Math.min(lo,s);hi=Math.max(hi,s)},
  // Another dye for strand s, packed; below 0 its own again.
  // Every strand at once: how much of each is left, and its dye already packed.
  dress(z,w){for(let s=0,k=2;s<N;s++,k+=4){held[k]=z[s];held[k+1]=w[s]}lo=0;hi=N-1},
  tint(s,v){held[4*s+3]=v;lo=Math.min(lo,s);hi=Math.max(hi,s)},
  view(camera,renderer){
   if(!gpu)open(renderer);
   group.updateWorldMatrix(true,false);
   const world=group.matrixWorld,scale=world.getMaxScaleOnAxis(),target=renderer.getRenderTarget(),h=target?target.height:renderer.getDrawingBufferSize(size).y,lens=h*camera.projectionMatrix.elements[5];
   eye.setFromMatrixPosition(camera.matrixWorld).applyMatrix4(inv.copy(world).invert());put('eye',eye.x,eye.y,eye.z,lens);tick.value=(tick.value+1)%64;
   view.set(m4.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(world).elements,0);
   view.set([eye.x,eye.y,eye.z,lens,radius,N,reach*scale,camera.near/scale,f.lie?0:f.cut&&f.brush?2:f.cut,FULL,reach*scale*camera.projectionMatrix.elements[5],FUZZ/BUNDLE,shadows?0:1,set[SET.brush].w/FUZZ,f.every?1:FEW,f.ball??0,LOOSE,0,0,0],16);
   const {device}=gpu;device.queue.writeBuffer(gpu.settings,0,view);if(hi>=lo){device.queue.writeBuffer(gpu.held,16*lo,held,4*lo,4*(hi-lo+1));lo=N;hi=-1}device.queue.writeBuffer(gpu.args,0,template);
   const e=device.createCommandEncoder(),pass=e.beginComputePass(),n=Math.ceil(N/64);
   pass.setPipeline(gpu.pick[0]);pass.setBindGroup(0,gpu.pick[1]);pass.dispatchWorkgroups(Math.min(65535,n),Math.ceil(n/65535));
   pass.setPipeline(gpu.share[0]);pass.setBindGroup(0,gpu.share[1]);pass.dispatchWorkgroups(1);pass.end();device.queue.submit([e.finish()]);
   // Now and then, what was drawn, for the numbers on screen.
   if(!read&&looks++%30===0){
    const to=read=device.createBuffer({size:template.byteLength,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),c=device.createCommandEncoder();
    c.copyBufferToBuffer(gpu.args,0,to,0,template.byteLength);device.queue.submit([c.finish()]);
    to.mapAsync(GPUMapMode.READ).then(()=>{const a=new Uint32Array(to.getMappedRange());stats.triangles=0;stats.counts=[];for(let i=0;i<a.length;i+=5){stats.triangles+=a[i]/3*a[i+1];stats.counts.push(a[i+1])}to.destroy();read=null},()=>{read=null});
   }
  },
  dispose(){group.removeFromParent();for(const p of parts)p.geometry.dispose();for(const m of [body,loose,...shells])m.dispose();for(const m of trinkets){m.geometry.dispose();m.material.dispose()}gpu?.settings.destroy()}};
}
