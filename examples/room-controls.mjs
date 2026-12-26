// Orbit freely between three places to inspect the material. Keep the focus
// on the control target, and move in stops so the last 10 cm get time too.
import * as THREE from 'three/webgpu';

export function roomControls({camera,controls,renderer,under},{ball,sun,statics},query){
 const canvas=renderer.domElement,roll=document.getElementById('roll'),buttons=document.querySelectorAll('[data-view]');
 const Vec=THREE.Vector3,R=ball.geometry.parameters.radius;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const active=(buttons,name)=>{for(const b of buttons)b.ariaPressed=b.dataset.view===name};
 let selected,flight,rolling=null,grab=null,shag=false;
 controls.maxPolarAngle=1.53;controls.maxDistance=5;controls.minDistance=.045;
 canvas.setAttribute('aria-describedby','help');
 canvas.setAttribute('aria-label','A furnished room with wall-to-wall carpet');
 const shot=name=>{
  const {x,y,z}=ball.position,portrait=camera.aspect<1.18;
  if(name==='ball'){
   const distance=Math.max(.49,.53/camera.aspect);
   return {eye:new Vec(x+.19,y+.062,z+distance),at:new Vec(x,.064,z),fov:34};
  }
  if(name==='yarn'){
   const height=shag?.036:.013;
   return {eye:new Vec(.367,height+.039,.875),at:new Vec(.299,height,.818),fov:32};
  }
  return portrait?{eye:new Vec(2.94,2.65,2.33),at:new Vec(-.34,.245,.071),fov:39}
   :{eye:new Vec(.88,1.82,3.35),at:new Vec(-.32,.584,-.175),fov:37};
 };
 const frame=(eye,at,fov)=>{
  camera.position.copy(eye);controls.target.copy(at);
  camera.fov=fov;camera.updateProjectionMatrix();controls.update();
 };
 function view(name,instant=false){
  selected=name;active(buttons,name);
  const {eye,at,fov}=shot(name);
  flight=null;
  const damp=controls.enableDamping;controls.enableDamping=false;controls.update();controls.enableDamping=damp;
  if(instant||reduced.matches){frame(eye,at,fov);return}
  const from=controls.target.clone(),a=camera.position.clone().sub(from),b=eye.sub(at);
  const d0=a.length(),d1=b.length(),f0=camera.fov;
  a.normalize();b.normalize();
  flight={time:0,tick(t){
   const d=d0*(d1/d0)**t,target=from.clone().lerp(at,t);
   const direction=a.clone().lerp(b,t).normalize();
   frame(direction.multiplyScalar(d).add(target),target,f0+(fov-f0)*t);
  }};
 }
 for(const b of buttons)b.onclick=()=>view(b.dataset.view);
 controls.addEventListener('start',()=>{flight=null;selected=null;active(buttons,null)});
 addEventListener('resize',()=>{if(selected)view(selected,true)});

 // Roll around the axis perpendicular to travel. From a low camera a
 // floor-ray through the pointer would jump metres on the first move.
 const axis=new Vec(),limits=statics.filter(m=>m.position.y<.31).map(m=>new THREE.Box3().setFromObject(m));
 const test=new THREE.Sphere(ball.position.clone(),R);
 const move=(x,z)=>{
  x=THREE.MathUtils.clamp(x,-2.25+R,2.25-R);
  z=THREE.MathUtils.clamp(z,(x<1.1+R?-1.15:-1.8)+R,1.8-R);
  test.center.set(x,ball.position.y,z);
  if(limits.some(box=>box.intersectsSphere(test)))return;
  const dx=x-ball.position.x,dz=z-ball.position.z,d=Math.hypot(dx,dz);if(!d)return;
  ball.rotateOnWorldAxis(axis.set(dz,0,-dx).normalize(),d/R);ball.position.copy(test.center);
 };
 const stop=()=>{rolling=null;roll.ariaPressed=false;roll.textContent='Roll ball'};
 roll.onclick=()=>{
  if(rolling)return stop();
  if(selected!=='room')view('ball');
  rolling={time:0,at:ball.position.clone()};roll.ariaPressed=true;roll.textContent='Stop ball';
 };
 canvas.addEventListener('pointerdown',e=>{
  if(grab||!under(e,ball))return;
  stop();flight=null;controls.enabled=false;canvas.setPointerCapture(e.pointerId);
  const f=camera.getWorldDirection(new Vec());
  const scale=2*camera.position.distanceTo(ball.position)*Math.tan(camera.fov*Math.PI/360)/canvas.clientHeight;
  const down=scale/Math.max(.26,-f.y);
  grab={id:e.pointerId,x:e.clientX,y:e.clientY,at:ball.position.clone(),
   right:new Vec().setFromMatrixColumn(camera.matrixWorld,0).multiplyScalar(scale),
   back:f.setY(0).normalize().multiplyScalar(-down)};
 },true);
 canvas.addEventListener('pointermove',e=>{
  if(e.pointerId!==grab?.id)return;
  const p=grab.at.clone().addScaledVector(grab.right,e.clientX-grab.x).addScaledVector(grab.back,e.clientY-grab.y);
  move(p.x,p.z);
 });
 for(const event of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(event,e=>{
  if(e.pointerId!==grab?.id)return;grab=null;controls.enabled=true;
 });
 view(['yarn','ball'].includes(query.get('view'))?query.get('view'):'room',true);

 // Only the ball changes the furniture shadow map. Occlusion within the
 // pile, the fibre response and the view are evaluated on every draw.
 const last=new Vec(Infinity,Infinity,Infinity);sun.shadow.autoUpdate=false;
 return {
  view,
  pile(name){
   const next=name==='shag';
   if(next!==shag){shag=next;if(selected==='yarn')view('yarn',true)}
  },
  update(dt){
   if(flight){
    const t=Math.min(1,(flight.time+=dt)/.94);flight.tick(t*t*(3-2*t));if(t===1)flight=null;
   }
   if(rolling){
    const t=Math.min(1,(rolling.time+=dt)/4.25),a=Math.PI*2*t;
    const shift=t===1?0:Math.sin(a)*Math.sin(a/2);
    const {x,z}=rolling.at,travel=selected==='ball'?Math.min(.325,Math.max(.086,.20*camera.aspect-.11)):.325;
    move(x-travel*shift,z+.28*travel*shift);
    if(t===1)stop();
   }
   if(!last.equals(ball.position)){sun.shadow.needsUpdate=true;last.copy(ball.position)}
  }
 };
}
