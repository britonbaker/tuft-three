// addStrands for three's WebGPU renderer. Compute shaders move the strands, so
// read(), crowd() and crowding() answer with a promise.
import * as THREE from 'three/webgpu';
import {prepare,surroundings,strandPresets,strandField} from '../strand-groom.mjs';
import {strandSim} from './strand-sim.mjs';
import {ropeDraw} from './strand-draw.mjs';
import {hairDraw} from './hair-draw.mjs';
export {strandPresets,strandField};

const watchers=new WeakMap();
// Call back before the scene is drawn for a camera, but not for its shadows.
export function attach(scene,fn){
 let list=watchers.get(scene);
 if(!list){
  const own=Object.hasOwn(scene,'onBeforeRender'),before=scene.onBeforeRender;
  list=new Set();watchers.set(scene,list);
  const render=function(renderer,s,camera,...rest){before.call(this,renderer,s,camera,...rest);if(!scene.overrideMaterial)for(const f of list)f(renderer,camera)};
  scene.onBeforeRender=render;
  list.restore=()=>{
   watchers.delete(scene);
   if(scene.onBeforeRender!==render)return;
   if(own)scene.onBeforeRender=before;else delete scene.onBeforeRender;
  };
 }
 list.add(fn);return ()=>{if(list.delete(fn)&&!list.size)list.restore()};
}
export function addStrands(scene,options={}){
 if(!scene?.isScene)throw TypeError('Expected a Three.js Scene');
 const G=prepare(options,0),{o,U1,N,S,P,touch,bound,roots,rootSphere,voxel,dim,shapes,widths}=G;
 if(o.look==='yarn')throw RangeError('Use the rope look');
 const group=new THREE.Group();group.name='Tuft • strands';group.matrixAutoUpdate=false;group.userData.tuft=false;
 scene.add(group);scene.updateMatrixWorld();group.matrix.copy(scene.matrixWorld).invert().multiply(G.frame);group.updateMatrixWorld(true);
 const around=surroundings(scene,G,group),sim=strandSim(G,around);
 const stats={strands:N,points:N*P,segments:S,voxel,grid:dim.toArray(),triangles:0,get gpuMs(){return sim.stats.gpuMs},get steps(){return sim.stats.steps},get rho0(){return sim.stats.rho0},get rest(){return sim.stats.rest},get asleep(){return sim.stats.asleep}};
 let press=null,rope=null,hair=null,then=performance.now(),fixed=null,disposed=false;
 // How much of each strand is left, for shears and for strands that are not there yet.
 const kept=o.cuts?new Float32Array(N).fill(o.cuts==='none'?0:1):null;
 // Strands dyed anew since they were grown: 8 bits a channel, as the square root, like the dye at a root.
 const tints=kept?new Float32Array(N).fill(-2):null,packed=c=>[c.r,c.g,c.b].reduce((a,v,k)=>a+Math.round(255*Math.sqrt(Math.min(1,Math.max(0,v))))*256**k,0);
 if(kept&&o.look!=='rope')throw RangeError('Only rope strands can be cut');
 // Drawn once the renderer is known: thin hair is covered by samples where
 // the picture has them, and by noise for temporal smoothing where not.
 function dress(renderer){
  const coverage=o.coverage??(renderer.samples>0?'samples':'noise'),k=(o.shade??1)/sim.stats.rest;
  if(o.look==='rope'){rope=ropeDraw({G,sim,style:o.style,form:o.form,thread:o.thread,beads:o.beads,seed:o.seed,shadows:o.shadows,coverage,cuts:kept,tints});rope.shade(k*.62);group.add(rope.group);groom.rope=rope}
  else{hair=hairDraw({G,sim,specular:o.specular,through:o.through,coverage});hair.shade.set(k*.4,k*.25,o.rootShade??.55);group.add(hair.mesh);groom.hair=hair.mesh}
  // The scene has worked out where everything is by now: place these for their first frame.
  group.updateMatrixWorld(true);
  // Hair thinner than a pixel, on a layer of its own, so a pass that only
  // wants depth, normals or motion can leave it out.
  if(o.thinLayer!=null)group.traverse(m=>{if(m.isMesh&&(m===groom.hair||/fuzz|shell/.test(m.name)))m.layers.set(o.thinLayer)});
  // Close by, cut ends are fibres and nothing else. Left out of the depth pass they were shaded, by whatever works from
  // depth, as the yarn's body behind them: every tuft turned into a ball of felt.
  if(o.thinLayer!=null&&rope)for(const m of rope.meshes)if(m.userData.dense)m.layers.enable(0);
  // A scene with light of its own tells each material how it arrives.
  if(o.room)group.traverse(m=>{if(m.material?.strand)m.material.strand.room=o.room(m.material)});
 }
 const spot=new THREE.Vector3(),size=new THREE.Vector2();
 function update(renderer,camera,dt){
  if(disposed||!group.visible)return;
  if(!renderer?.backend?.isWebGPUBackend)throw Error('These strands need THREE.WebGPURenderer on a browser with WebGPU');
  const t=performance.now();dt=dt??fixed??Math.min(.1,(t-then)/1000);then=t;
  // Strands that have been stepped on are laid down after every move of their own.
  sim.step(renderer,dt);
  if(!rope&&!hair)dress(renderer);
  if(press){if(rope&&!rope.floor){rope.floor=true;rope.up(press.up??[0,0,1])}sim.tread(press.time??dt,press);press.time=0}
  if(rope){rope.view(camera,renderer);stats.triangles=rope.stats.triangles}
  if(hair){
   hair.view(camera,renderer);
   const c=rootSphere.center.clone().applyMatrix4(group.matrixWorld),far=Math.max(camera.near,spot.setFromMatrixPosition(camera.matrixWorld).distanceTo(c)-rootSphere.radius*U1);
   const target=renderer.getRenderTarget(),h=target?target.height:renderer.getDrawingBufferSize(size).y;
   hair.lod(o.lod===false?1:2*o.radius*U1*camera.projectionMatrix.elements[5]*h/(2*far)/.9);stats.drawn=hair.mesh.geometry.instanceCount;
  }
 }
 const groom={group,stats,options:o,bounds:bound,roots,rest:shapes,widths,touching:touch,sim,rope:null,hair:null,engine:'webgpu',
  dial(change={}){G.dial(change);around.wake();sim.regroom();return groom},
  get passes(){return G.passes},
  // Manual scheduling: call before rendering when auto is off.
  update,
  // Cut strand i, leaving this share of it from the root: 1 all of it, 0 none. Needs the option cuts.
  keep(i,share){if(!kept)throw Error('Make the strands with cuts: true to cut them');share=Math.min(1,Math.max(0,share));if(kept[i]!==share){kept[i]=share;rope?.keep(i,share)}},get kept(){return kept},
  // Dye strand i another colour, or with null give it back its own. A number is taken as already packed: the square
  // root of each channel in 8 bits, red lowest. Needs the option cuts.
  tint(i,color){if(!tints)throw Error('Make the strands with cuts: true to dye them');const v=typeof color==='number'?color:color?packed(color):-2;if(tints[i]!==v){tints[i]=v;rope?.tint(i,v)}},
  // All of them at once, for pictures that move: shares and packed dyes, one of each a strand.
  dress(shares,dyes){if(!kept)throw Error('Make the strands with cuts: true to dress them');kept.set(shares);tints.set(dyes);rope?.dress(kept,tints)},
  // Things that stand on the pile: feet, for one. {presses, soles, ...}, see sim.tread; time: seconds since the last one. Say so before every update.
  tread(p){p.time=(press?.time??0)+(p.time??0);press=p},
  // Jolts of static, over whatever the strands are doing, asleep or not. See strand-sim.mjs.
  jolt(t,hits,stay){return sim.jolt(t,hits,stay)},
  get dt(){return fixed},set dt(v){fixed=v??null},
  // Run without drawing, e.g. to let strands settle.
  settle(renderer,seconds=1){around.wake();const frame=1/60;for(let t=0;t<seconds-1e-9;t+=frame)sim.step(renderer,frame);sim.still()},
  read:()=>sim.read(),
  async crowd(){return sim.densities(await sim.read()).map(v=>v/sim.stats.rho0)},
  async crowding(){const d=(await groom.crowd()).filter(v=>v>0).sort(),q=f=>+d[Math.floor(f*(d.length-1))].toFixed(3);return {p50:q(.5),p90:q(.9),p99:q(.99),p999:q(.999),max:q(1)}},
  dispose(){if(disposed)return;disposed=true;detach();rope?.dispose();hair?.dispose();group.removeFromParent();sim.dispose()}};
 Object.defineProperties(groom,{
  collide:{get:()=>o.collide,set(v){o.collide=!!v;sim.settings();around.wake()}},
  visible:{get:()=>group.visible,set(v){group.visible=!!v}},
  gravity:{get:()=>o.gravity,set(v){o.gravity=+v||0}}
 });
 const detach=o.auto?attach(scene,(r,c)=>update(r,c)):()=>{};
 return groom;
}
