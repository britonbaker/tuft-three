// A white page of carpet balls. Drag one to turn it, click it to come close, scroll for more, slide to change how big they are.
// A ball is drawn strand by strand into a picture of its own, a ball or so a frame. Between times that picture, laid on a
// sphere, turns and floats with it, so the page moves smoothly however much carpet is on it.
import * as THREE from 'three/webgpu';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {Fn,uniform,texture,positionWorld,wgslFn,vec2,vec4} from 'three/tsl';
import {orb,sizeOf} from './orb.mjs';
import {styles} from './styles.mjs';
const ask=new URLSearchParams(location.search),only=ask.get('show')?.split(','),list=styles.filter(s=>!only||only.includes(s.id)),grid=document.getElementById('wall');
const renderer=new THREE.WebGPURenderer({antialias:true,samples:4});await renderer.init();
// Colours go to the page as they are lit: white stays the page's own white.
renderer.toneMapping=THREE.NoToneMapping;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;document.getElementById('stage').append(renderer.domElement);
const scene=new THREE.Scene();scene.background=new THREE.Color('#fff');
const camera=new THREE.PerspectiveCamera(9,1,1,400),pm=new THREE.PMREMGenerator(renderer);scene.environment=pm.fromScene(new RoomEnvironment(),.06).texture;scene.environmentIntensity=+(ask.get('env')??.5);
const key=new THREE.DirectionalLight('#fff6ea',+(ask.get('key')??3.5));key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.radius=5;key.shadow.bias=-.0004;key.shadow.normalBias=.03;scene.add(key,key.target);
// The page under them throws its white back up.
const page=new THREE.HemisphereLight('#ffffff','#fff4e8',+(ask.get('fill')??.6));scene.add(page);
// Each cell of the page is SPAN across; a ball in it has radius 1.
const SPAN=3.05,cells=list.map((s,i)=>{const el=document.createElement('button');el.className='cell';el.innerHTML='<i></i><b></b><span></span>';el.children[1].textContent=s.name;el.children[2].textContent=s.about;el.setAttribute('aria-label',`${s.name}. ${s.about}. Look closer`);grid.append(el);return {s,i,el,turn:0,spin:0,held:false,at:new THREE.Vector3(),want:0,show:0,went:0,face:null}});
let k=.01,W=1,H=1,near=0,chosen=null;
function lay(){
 W=innerWidth;H=innerHeight;renderer.setPixelRatio(ratio());renderer.setSize(W,H);camera.aspect=W/H;
 const r=cells[0].el.getBoundingClientRect();k=SPAN/r.width;for(const c of cells){const q=c.el.getBoundingClientRect();c.at.set((q.left+q.width/2-W/2)*k,-(q.top+scrollY+q.width*.46)*k,0)}
}
Object.assign(key.shadow.camera,{left:-1.6,right:1.6,top:1.6,bottom:-1.6,near:14,far:24});key.shadow.camera.updateProjectionMatrix();
// Four points to a pixel or more: what is finer than a pixel is averaged and does not flicker.
// ease: how much of that a slow card is spared.
let ease=1;const ratio=()=>+(ask.get('dpr')??ease*Math.min(Math.max(2,1.5*devicePixelRatio),Math.sqrt(9.2e6/(innerWidth*innerHeight))));
addEventListener('resize',lay);lay();
const wide=()=>Math.max(1,.75*H/W*1.3);
const look=new THREE.Vector3(),from=new THREE.Vector3(),want=new THREE.Vector3(),aim=new THREE.Vector3();
function see(dt,at){
 const far=H*k/2/Math.tan(camera.fov*Math.PI/360);
 if(chosen){const room=H/(H-104);aim.copy(chosen.at);aim.y-=1.36*room*wide()*52*2/H;want.set(aim.x,aim.y,room*1.36/Math.tan(camera.fov*Math.PI/360)*(ask.has('macro')?.42:1)*wide())}else{aim.set(0,-(scrollY+H/2)*k,0);want.set(0,aim.y,far)}
 const e=at?1:1-Math.exp(-dt*7);if(!chosen&&near<.001){look.copy(aim);from.copy(want)}else{look.lerp(aim,e);from.lerp(want,e)}
 near+=((chosen?1:0)-near)*e;camera.position.copy(from);camera.lookAt(look);camera.updateMatrixWorld();document.body.style.setProperty('--near',near.toFixed(3));
}
function choose(c){chosen=c;document.body.classList.toggle('close',!!c);for(const o of cells)o.el.classList.toggle('on',o===c);tell()}
let drag=null;
for(const c of cells){
 c.el.addEventListener('pointerdown',e=>{drag={c,x:e.clientX,far:0,t:performance.now()};c.el.setPointerCapture(e.pointerId);c.held=true});
 c.el.addEventListener('pointermove',e=>{if(drag?.c!==c)return;const dx=e.clientX-drag.x,t=performance.now();drag.x=e.clientX;drag.far+=Math.abs(dx);const a=dx*k*(chosen?.35:1);c.turn+=a;c.spin=.6*c.spin+.4*a/Math.max(.004,(t-drag.t)/1000);drag.t=t});
 const up=()=>{if(drag?.c===c){c.held=false;c.dragged=drag.far>5;drag=null}};c.el.addEventListener('pointerup',up);c.el.addEventListener('pointercancel',up);
 c.el.addEventListener('click',()=>{if(c.dragged){c.dragged=false;return}choose(chosen===c?null:c)});
}
addEventListener('keydown',e=>{if(e.key==='Escape')choose(null)});document.getElementById('back').onclick=()=>choose(null);
// ---- a ball's picture
const EDGE=1.44,lens=new THREE.PerspectiveCamera(9,1,1,400),stage=new THREE.Scene(),card=new THREE.PlaneGeometry(2*EDGE,2*EDGE),up=new THREE.Vector3(0,1,0);stage.background=new THREE.Color('#fff');
// Where the eye's ray meets the ball now, that spot's place on the ball, and where the ball had it when the picture was taken.
// now, then: how far it was turned. zoom: how much bigger the ball has become since, in life, which draws its carpet together.
const spot=wgslFn(`fn orbSpot(p:vec3f,eye:vec3f,c:vec3f,was:vec3f,turn:vec4f,size:vec2f,clip:mat4x4f)->vec4f{
 let d=normalize(p-eye);let o=eye-c;let m=o-dot(o,d)*d;let r=length(m);var q=m;if(r<turn.w){q=m-d*sqrt(turn.w*turn.w-r*r);}
 q*=size.x;let a=-turn.x;q=vec3f(cos(a)*q.x+sin(a)*q.z,q.y,cos(a)*q.z-sin(a)*q.x);
 let on=r<turn.w;
 if(on&&abs(turn.z-1.)>.002){let l=length(q);let e=q/l;let f=min(3.1,acos(clamp(e.z,-1.,1.))*turn.z);let s=length(e.xy);let w=select(vec2f(0.),e.xy/s,s>1e-5);q=l*vec3f(w*sin(f),cos(f));}
 let b=turn.y;q=vec3f(cos(b)*q.x+sin(b)*q.z,q.y,cos(b)*q.z-sin(b)*q.x);
 // What the picture does not show, round the far side, takes the look of the last that it does.
 if(on){let l=length(q);let z=q.z/l;let low=select(.02,.2,abs(turn.z-1.)>.002);if(z<low){q=l*vec3f(q.xy/max(length(q.xy),1e-5)*sqrt(1.-low*low),low);}}
 return clip*vec4f(was+q,1.);}`);
function makeFace(){
 const u={eye:uniform(new THREE.Vector3()),c:uniform(new THREE.Vector3()),was:uniform(new THREE.Vector3()),turn:uniform(new THREE.Vector4()),size:uniform(new THREE.Vector2(1,1)),clip:uniform(new THREE.Matrix4())},m=new THREE.MeshBasicNodeMaterial({depthTest:false,depthWrite:false}),tex=texture(new THREE.Texture());
 m.colorNode=Fn(()=>{const q=spot(positionWorld,u.eye,u.c,u.was,u.turn,u.size,u.clip).toVar();const at=q.xy.div(q.w);return vec4(tex.sample(vec2(at.x.mul(.5).add(.5),at.y.mul(-.5).add(.5))).rgb,1)})();
 const mesh=new THREE.Mesh(card,m);mesh.frustumCulled=false;mesh.visible=false;stage.add(mesh);return {u,mesh,tex,rt:null,turn:0,R:1,size:1,taken:0};
}
let time=0,shots=0;
// Points across a ball's picture: as many as it covers on the screen.
const points=c=>{const full=2*EDGE/k*renderer.getPixelRatio();if(chosen!==c)return Math.min(2048,Math.ceil(full/64)*64);return Math.min(2560,Math.ceil(EDGE/1.36*(H-104)/wide()*renderer.getPixelRatio()/64)*64)};
function shoot(c,dt){
 const f=c.face??=makeFace(),n=points(c),g=c.orb.group;
 if(f.rt?.width!==n){f.rt?.dispose();f.rt=new THREE.RenderTarget(n,n,{samples:4,type:THREE.HalfFloatType,colorSpace:THREE.LinearSRGBColorSpace});f.tex.value=f.rt.texture}
 for(const o of cells)if(o.orb){const on=o===c;o.orb.group.visible=on;for(const s of o.orb.grooms)s.visible=on}
 lens.position.copy(camera.position);lens.up.copy(up);lens.lookAt(g.position);lens.fov=2*Math.atan(EDGE/Math.sqrt(lens.position.distanceToSquared(g.position)-EDGE*EDGE))*180/Math.PI;lens.updateProjectionMatrix();lens.updateMatrixWorld();
 key.target.position.copy(g.position);key.position.set(g.position.x-7,g.position.y+13,g.position.z+11);key.target.updateMatrixWorld();
 if(c.orb.sew)c.orb.sew.to(c.sewn);
 const t0=performance.now();renderer.setRenderTarget(f.rt);for(const s of c.orb.grooms)s.update(renderer,lens,Math.min(.1,time-f.taken));renderer.render(scene,lens);renderer.setRenderTarget(null);
 f.taken=time;f.turn=g.rotation.y;f.u.was.value.copy(g.position);f.u.clip.value.multiplyMatrices(lens.projectionMatrix,lens.matrixWorldInverse);f.R=c.orb.R;f.size=c.orb.size;f.rim=c.orb.pile;c.fresh=false;shots++;if(ask.has('log')&&performance.now()-t0>40)console.warn('picture',c.s.id,Math.round(performance.now()-t0),'ms, at',Math.round(performance.now()-start));
}
const seen=c=>c.orb&&(chosen?chosen===c||(near<.98&&c.face):Math.abs(c.at.y+(scrollY+H/2)*k)<H*k/2+1.5);
function step(dt){
 time+=dt;
 for(const c of cells){
  if(c.show&&c.show!==c.want){const e=Math.log(c.want/c.show);c.show=Math.abs(e)<.002?c.want:c.show*Math.exp(e*(1-Math.exp(-dt*14)))}
  if(!c.orb)continue;const g=c.orb.group,was=g.rotation.y;
  // Afloat: each rides up and down in its own time and sways round to both sides.
  if(!c.held){c.turn+=c.spin*dt;c.spin*=Math.exp(-dt*1.8)}
  g.position.set(c.at.x,c.at.y+.035*Math.sin(time*.9+c.i*1.7),0);g.rotation.y=c.turn+.42*Math.sin(time*.32+c.i*.9);
  // Being tufted: a minute from bare cloth to done, a rest, and again.
  if(c.orb.sew){c.sewing=(c.sewing??27)+dt;if(c.sewing>66)c.sewing=0;c.sewn=still??Math.min(1,c.sewing/60)}
  // The one that has waited longest goes first, and the more so the more it has moved.
  const off=c.face?Math.abs(g.rotation.y-c.face.turn):9,close=chosen===c,loose=c.orb.grooms.some(s=>s.options.inertia!==0);
  c.due=!seen(c)?0:c.fresh||!c.face?1e6-c.i:(time-(c.face.taken??0))*(1+(loose?90:30)*off+(c.orb.sew?1:0)+(loose&&(c.held||Math.abs(c.spin)>.05)?20:0))*(close?50:1);
 }
}
let still=null;
const each=+(ask.get('each')??1);
function frame(dt){
 see(dt);step(dt);
 for(let n=0;n<each;n++){let best=null;for(const c of cells)if((c.due??0)>(best?.due??0))best=c;if(!best)break;shoot(best,dt);best.due=0}
 for(const c of cells){const f=c.face;if(!f?.rt)continue;const g=c.orb.group,R=Math.max(f.R/1.7,Math.min(f.R*1.05,c.show)),now=sizeOf(c.carpet,R);f.mesh.visible=!!seen(c);
  f.mesh.position.copy(g.position);f.mesh.quaternion.copy(camera.quaternion);f.u.eye.value.copy(camera.position);f.u.c.value.copy(g.position);f.u.turn.value.set(g.rotation.y,f.turn,R/f.R,now.size*(1+.8*(now.pile-1)));f.u.size.value.x=f.size*(1+.8*(f.rim-1))/f.u.turn.value.w}
 renderer.render(stage,camera);
}
let last=performance.now(),frames=0,paused=false,slow=0,grown=false;
// Under about 30 frames a second for two seconds: fewer points to a pixel, in two steps, and never back up, or it would hunt.
const spare=dt=>{slow=grown&&!busy&&!document.hidden&&dt>.034?slow+dt:Math.max(0,slow-2*dt);if(slow>2&&ease>.75){ease-=.15;slow=0;renderer.setPixelRatio(ratio());for(const c of cells)c.fresh=true}};
// ---- growing, in workers
const hands=Array.from({length:Math.max(1,Math.min(6,Math.floor((navigator.hardwareConcurrency??4)/3)))},()=>{const w=new Worker("grower.js");w.free=true;return w});
let busy=0;
function grow(){
 for(const w of hands){if(!w.free)continue;
  const wait=cells.filter(c=>c.carpet&&!c.growing&&c.want!==(c.orb?.R??0)).sort((a,b)=>(b===chosen)-(a===chosen)||!!seen(b)-!!seen(a)||!!a.orb-!!b.orb||a.i-b.i)[0];if(!wait)return;
  const c=wait,R=c.want;c.growing=true;w.free=false;busy++;
  w.onmessage=({data})=>{w.free=true;busy--;c.growing=false;if(data.error){console.error(data.error);return}
   const t=performance.now(),old=c.orb,o=orb(scene,c.carpet,{R,grown:data.grown,light:+(ask.get('light')??1)});if(old){o.group.position.copy(old.group.position);o.group.rotation.copy(old.group.rotation)}else o.group.position.copy(c.at);
   c.orb=o;c.fresh=true;old?.dispose();c.el.classList.add('ready');if(ask.has('log'))console.warn(c.s.id,o.strands,'strands, at',Math.round(performance.now()-start),'ms, laid in',Math.round(performance.now()-t));grow()};
  w.postMessage({id:c.s.id,R});
 }
}
// ---- how big the balls are
const bar=document.getElementById('size'),range=bar.querySelector('input'),out=bar.querySelector('output'),reset=bar.querySelector('button'),LOW=.06,HIGH=2,cm=D=>D<.995?Math.round(D*100)+' cm':(D<9.95?D.toFixed(1):Math.round(D))+' m';
let all=.24;
const shownFrom=c=>{const px=chosen?(H-104)/1.36/wide():2/k;return D=>D/(px*.0254/96)*.6};
function tell(){
 const c=chosen,D=c?2*c.want:all;range.value=Math.log(D/LOW)/Math.log(HIGH/LOW);const mixed=!c&&cells.some(q=>Math.abs(2*q.want-all)>.001);
 out.textContent=mixed?'Mixed sizes':cm(D)+' ball, as if from '+cm(shownFrom(c)(D))+' away';range.setAttribute('aria-valuetext',out.textContent);
 reset.hidden=!(c?[c]:cells).some(q=>q.want!==q.own);
}
function resize(list,R){for(const c of list){c.want=R??c.own}grow();tell()}
range.addEventListener('input',()=>{const D=LOW*(HIGH/LOW)**+range.value;if(!chosen)all=D;resize(chosen?[chosen]:cells,D/2)});
reset.onclick=()=>{if(!chosen)all=.24;resize(chosen?[chosen]:cells,null)};
renderer.setAnimationLoop(t=>{if(paused)return;const dt=Math.min(.05,Math.max(0,(t-last)/1000));last=t;spare(dt);frame(dt);frames++});
const start=performance.now();
for(const c of cells){c.carpet=await c.s.make();c.own=c.want=c.show=c.carpet.R;grow()}
tell();
await new Promise(r=>{const q=()=>cells.every(c=>c.orb&&(c.face||!seen(c)))?r():setTimeout(q,20);q()});
setTimeout(()=>{grown=true},3000);
globalThis.orbWall={get ease(){return ease},cells,choose,camera,scene,renderer,frame,see,key,resize,get busy(){return busy},get frames(){return frames},get shots(){return shots},pause(v){paused=v},sew(v){still=v},ms:performance.now()-start,strands:cells.reduce((a,c)=>a+c.orb.strands,0),turn(id,a){cells.find(c=>c.s.id===id).turn=a}};
