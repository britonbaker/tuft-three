// What has happened to a pile since it was made. Three passes, each a share
// from 0 to 1 or an object, change how every strand is groomed and dyed:
//
//  vacuum   {amount,width,angle,wander}: stripes. Each pass of the head lays
//           the pile the other way, so one stripe shows its sides and the
//           next its tips. Only where the surface is level.
//  traffic  {amount,width,across,map}: walked on. Level ground a shoe can
//           reach is pressed flat, most over the nose of a step, least in the
//           crease behind it. Which way people walk is read from the surface.
//  wear     {amount,scale,dirt,fade}: age. Patches lose length, mat, fade and
//           hold dirt; strands grow fuzzier.
//
// Stripes are the shop rug's vacuumPass and patches its wearField, in metres.
import * as THREE from 'three';

const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const ease=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
const mix=(a,b,t)=>a+(b-a)*t;
const V=a=>new THREE.Vector3(...a);

export const passDefaults=Object.freeze({
 vacuum:Object.freeze({amount:0,width:.16,angle:90,wander:1}),
 traffic:Object.freeze({amount:0,width:.42,across:0,map:null}),
 wear:Object.freeze({amount:0,scale:.28,dirt:.5,fade:.5})
});
export function resolvePasses(o={}){
 const out={};
 for(const k in passDefaults){
  const v=o[k]??0,given=typeof v==='number'?{amount:v}:v===true?{amount:1}:v||{};
  if(typeof given!=='object')throw TypeError('Give '+k+' a share from 0 to 1 or an object');
  for(const n in given)if(!(n in passDefaults[k]))throw RangeError('Unknown '+k+' setting '+n+'. Use '+Object.keys(passDefaults[k]).join(', '));
  out[k]={...passDefaults[k],...(Object.keys(given).length&&given.amount===undefined?{amount:1}:{}),...given};
  for(const n in out[k])if(n!=='map'&&!Number.isFinite(out[k][n]))throw RangeError('Expected a finite '+k+' '+n);
  out[k].amount=clamp(out[k].amount);
  for(const n of ['width','scale'])if(out[k][n]!==undefined&&!(out[k][n]>0))throw RangeError('Expected a positive '+k+' '+n);
 }
 return out;
}

const hash=(i,j,k)=>{let h=Math.imul(i,73856093)^Math.imul(j,19349663)^Math.imul(k,83492791);h=Math.imul(h^h>>>13,0x5bd1e995);return ((h^h>>>15)>>>0)/4294967296};
function noise(x,y,seed){
 const i=Math.floor(x),j=Math.floor(y);let u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);
 return mix(mix(hash(i,j,seed),hash(i+1,j,seed),u),mix(hash(i,j+1,seed),hash(i+1,j+1,seed),u),v);
}
// Worn patches: four octaves, cut so that much of the pile stays whole.
const patches=(x,y,seed)=>clamp((.45*noise(x,y,seed)+.32*noise(2*x,2*y,seed+1)+.16*noise(4*x,4*y,seed+2)+.07*noise(16*x,16*y,seed+3)-.29)*2.3);

// Where every strand stands on its surface: how level, how far a shoe can
// reach, and the way people walk. Found once from the roots.
export function surveyRoots(roots,down){
 const up=down.clone().negate().normalize(),n=roots.length;
 // People walk toward what the surface faces sideways (the risers of stairs),
 // or along a level surface's longer side.
 const e1=Math.abs(up.x)<.9?new THREE.Vector3(1,0,0):new THREE.Vector3(0,0,1);e1.addScaledVector(up,-e1.dot(up)).normalize();
 const e2=new THREE.Vector3().crossVectors(e1,up).normalize();
 let aa=0,bb=0,ab=0;const lo=[1e9,1e9],hi=[-1e9,-1e9],P=roots.map(r=>V(r.p)),N=roots.map(r=>V(r.n));
 for(let i=0;i<n;i++){
  const a=N[i].dot(e1),b=N[i].dot(e2),x=P[i].dot(e1),y=P[i].dot(e2);aa+=a*a;bb+=b*b;ab+=a*b;
  lo[0]=Math.min(lo[0],x);hi[0]=Math.max(hi[0],x);lo[1]=Math.min(lo[1],y);hi[1]=Math.max(hi[1],y);
 }
 let walk;
 if((aa+bb)/n>.02){const t=.5*Math.atan2(2*ab,aa-bb);walk=e1.clone().multiplyScalar(Math.cos(t)).addScaledVector(e2,Math.sin(t))}
 else walk=(hi[0]-lo[0]>=hi[1]-lo[1]?e1:e2).clone();
 const side=new THREE.Vector3().crossVectors(up,walk).normalize();
 let s0=1e9,s1=-1e9;for(const p of P){const s=p.dot(side);s0=Math.min(s0,s);s1=Math.max(s1,s)}
 // A step's rise in front of a root keeps the shoe off it: look for surface
 // that stands above the root's own level within a shoe's thickness.
 const cell=.03,cells=new Map(),key=(x,y,z)=>x+','+y+','+z;
 const steps=(aa+bb)/n>.02;
 if(steps)for(let i=0;i<n;i++){
  if(N[i].dot(up)>.5)continue;
  const k=key(...P[i].toArray().map(v=>Math.floor(v/cell)));
  if(!cells.has(k))cells.set(k,[]);
  const c=cells.get(k);if(c.length<6)c.push(P[i]);
 }
 const crease=i=>{
  if(!steps)return 1;
  const c=P[i].toArray().map(v=>Math.floor(v/cell));let near=.06;
  for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)for(let z=-2;z<=2;z++){
   const l=cells.get(key(c[0]+x,c[1]+y,c[2]+z));
   if(l)for(const q of l)if((q.x-P[i].x)*up.x+(q.y-P[i].y)*up.y+(q.z-P[i].z)*up.z>.004)near=Math.min(near,q.distanceTo(P[i]));
  }
  return ease(.012,.055,near);
 };
 const at=roots.map((r,i)=>{
  const level=N[i].dot(up);
  return {x:P[i].dot(e1),y:P[i].dot(e2),s:P[i].dot(side)-(s0+s1)/2,w:P[i].dot(walk),h:P[i].dot(up),level,
   // The rounded nose of a step takes the whole weight on its edge.
   nose:steps&&level>.12&&level<.985?1:0,crease:level>.12?crease(i):0};
 });
 return {at,e1,e2,walk,side,up,steps,half:(s1-s0)/2};
}

// The change to one strand: comb and how far it lies toward it, length and
// stiffness as shares, clumping, and how its dye has aged.
export function passAt(survey,passes,root,i,seed){
 const {vacuum:v,traffic:t,wear:w}=passes,a=survey.at[i];
 const out={comb:null,lay:0,length:1,stiffness:1,clump:0,press:0,wear:0,dirt:0,fade:0};
 const push=(dir,by)=>{(out.comb??=new THREE.Vector3()).addScaledVector(dir,by)};
 if(v.amount>0){
  const r=v.angle*Math.PI/180,c=Math.cos(r),s=Math.sin(r),x=(a.x*-s+a.y*c)/v.width,y=(a.x*c+a.y*s)/v.width;
  // Soft seams, a little steering error, uneven pressure along each pass.
  const row=x+v.wander*(.055*Math.sin(y*.9+1)+.035*Math.sin(y*2.3+x*.4)),seam=Math.sin(row*Math.PI);
  const even=1-v.wander*(.16-.1*Math.sin(y*.87+row)-.06*Math.sin(x*4.2-y*2.1));
  const by=v.amount*ease(.6,.95,a.level)*ease(0,.3,Math.abs(seam))*even;
  push(survey.e1.clone().multiplyScalar(c).addScaledVector(survey.e2,s),Math.sign(seam)*by);
  out.lay=by*.52;
 }
 if(t.amount>0){
  let f;
  if(t.map)f=clamp(+t.map(root,i)||0);
  else{
   // Left and right feet, on ground a shoe can reach.
   const s=a.s-t.across,half=Math.min(t.width/2,survey.half*.7),foot=half*.42;
   const lane=Math.max(Math.exp(-(((s-foot)/(half*.62))**2)),Math.exp(-(((s+foot)/(half*.62))**2)));
   const falls=.72+.6*noise(a.w/.11+7,s/.09,seed+31)-.24*noise(a.w/.035,s/.035,seed+37);
   f=clamp(lane*falls*ease(.1,.6,a.level)*a.crease*(1+.45*a.nose));
  }
  f*=t.amount;
  // Feet push the pile along the walk, mostly down the stairs, and scuff it.
  const h=6.2832*noise(a.w/.07,a.s/.07,seed+41);
  if(out.comb)out.comb.multiplyScalar(1-f);
  push(survey.walk,(survey.steps?1:.55)*f);push(survey.walk,.6*f*Math.cos(h));push(survey.side,.7*f*Math.sin(h));
  out.lay=mix(out.lay,.97,f);out.length*=1-.4*f;out.stiffness*=1-.35*f;out.clump=.5*f;out.press=f;out.wear=.7*f;out.dirt=.32*f;out.fade=.62*f;
 }
 if(w.amount>0){
  const g=a.level*.5+.5,x=a.x/w.scale+3.1,y=(a.y+a.h)/w.scale+1.7;
  const f=w.amount*clamp(patches(x,y,seed+51)*.85*(.6+.4*g)+.15+.5*out.press),own=hash(i,seed,59);
  out.length*=1-.61*f*(.55+.6*own);out.stiffness*=1-.4*f;out.clump=Math.max(out.clump,.5*f);
  const h=6.2832*own;push(survey.walk,.35*f*Math.cos(h));push(survey.side,.35*f*Math.sin(h));
  out.lay=Math.max(out.lay,.42*f*own);
  out.wear=Math.max(out.wear,f);out.fade=Math.max(out.fade,w.fade*f);
  out.dirt=Math.max(out.dirt,w.dirt*w.amount*ease(.25,.75,patches(x*.8+9,y*.8,seed+61)));
 }
 return out;
}
const DIRT=new THREE.Color('#5a4a3a');
export function ageDye(dye,change){
 if(change.fade>0){
  // Sun takes the strong colour first and leaves it paler.
  const g=.3*dye.r+.55*dye.g+.15*dye.b,k=.6*change.fade;
  dye.setRGB(mix(dye.r,g*1.12+.03,k),mix(dye.g,g*1.08+.028,k),mix(dye.b,g+.02,k));
 }
 if(change.dirt>0){
  const k=.95*change.dirt;
  dye.setRGB(dye.r*mix(1,.35+DIRT.r,k),dye.g*mix(1,.35+DIRT.g,k),dye.b*mix(1,.3+DIRT.b,k)).lerp(DIRT,.34*change.dirt);
 }
 return dye;
}
