// Opt-in receiver shading. Read the scene, write only the carpet materials.
import * as THREE from 'three/webgpu';
import {Fn,If,Loop,struct,uniform,uniformArray,texture,vec2,vec3,vec4,positionWorld,cameraViewMatrix,
 abs,dot,float,length,max,min,mix,normalize,smoothstep,step} from 'three/tsl';
import {worldColliders,SPHERES,BOXES} from '../strand-groom.mjs';
import {floorLight} from '../floor-light.mjs';
import {diffuseOf} from '../reflectance.mjs';
import {objectBounce,sphereReturn} from './object-bounce.mjs';

// The optional lens already integrates fine detail over several frames.
// Track its render targets without adding any state to the host renderer.
export const temporalTargets=new WeakSet();

// The floor map never sees a movable object. Test the actual shading
// point against the same spheres and oriented boxes that bend the yarn.
const contactResult=struct({visible:'vec2',color:'vec3',normal:'vec3'});
function contacts(scene,colliders,unit,ray){
 const paint=SPHERES+4*BOXES;
 const entries=Array.from({length:paint+SPHERES+BOXES},()=>new THREE.Vector4());
 const data=uniformArray(entries,'vec4'),spheres=uniform(0,'int'),boxes=uniform(0,'int');
 const matrix=new THREE.Matrix4(),dye=new THREE.Color();
 function sample(object,i,camera){
  const entry=entries[paint+i];
  // A collision proxy may have no visible surface. Never let it shine.
  let parent=object;
  while(parent&&parent!==scene)parent=parent.parent;
  if(!parent||!object.layers.test(camera.layers)){entry.set(0,0,0,0);return}
  diffuseOf(object.material,dye);
  entry.set(dye.r,dye.g,dye.b,Math.max(dye.r,dye.g,dye.b));
 }
 function update(camera){
  const {sp,bx}=worldColliders(colliders);
  spheres.value=sp.length;boxes.value=bx.length;
  sp.forEach(({c,r,object},i)=>{
   entries[i].set(c.x,c.y,c.z,r).divideScalar(unit);
   sample(object,i,camera);
  });
  bx.forEach(({c,q,h,round,object},i)=>{
   const j=SPHERES+4*i,m=matrix.makeRotationFromQuaternion(q).elements;
   entries[j].set(c.x,c.y,c.z,Math.min(round,h.x,h.y,h.z)).divideScalar(unit);
   for(let k=0;k<3;k++)entries[j+1+k].set(m[4*k],m[4*k+1],m[4*k+2],h.getComponent(k)/unit);
   sample(object,SPHERES+i,camera);
  });
 }
 const value=Fn(()=>{
  const p=positionWorld.div(unit).toVar(),ao=float(0).toVar(),cast=float(0).toVar();
  const rgb=vec3(0).toVar(),moment=vec4(0).toVar();
  const collect=(i,share,n)=>{
   const color=data.element(i.add(paint)).mul(share).toVar();
   rgb.addAssign(color.rgb);
   moment.addAssign(vec4(n,1).mul(color.a));
  };
  Loop(spheres,({i})=>{
   const s=data.element(i),v=s.xyz.sub(p).toVar(),r=s.w.max(.0001),d=max(length(v),r).toVar();
   const blocked=r.div(d).pow2().mul(v.y.div(d).clamp());
   const contact=smoothstep(0,.023,d.sub(r)).oneMinus().mul(.89);
   ao.assign(max(ao,max(contact,blocked)));
   const along=max(0,dot(v,ray)),edge=length(v.sub(ray.mul(along))).sub(r);
   cast.assign(max(cast,smoothstep(-.002,along.mul(.035).add(.002),edge).oneMinus()));
   If(d.lessThan(r.add(.32)),()=>{
    const {share,normal}=sphereReturn(v,d,r);
    collect(i,share,normal);
   });
  });
  Loop(boxes,({i})=>{
   const j=i.mul(4).add(SPHERES),b=data.element(j);
   const x=data.element(j.add(1)),y=data.element(j.add(2)),z=data.element(j.add(3));
   const local=v=>vec3(dot(x.xyz,v),dot(y.xyz,v),dot(z.xyz,v));
   const v=local(b.xyz.sub(p)).toVar(),half=vec3(x.w,y.w,z.w);
   const edge=max(abs(v).sub(half).add(b.w),vec3(0)).toVar();
   const d=max(0,length(edge).sub(b.w)).toVar();
   const span=min(.55,max(.026,length(half).mul(.77)));
   ao.assign(max(ao,span.div(span.add(d)).pow2().mul(.94)));
   // A slab intersection along the sun ray. Keep parallel rays finite.
   const dir=local(ray),inv=step(0,dir).mul(2).sub(1).div(max(abs(dir),vec3(.00001)));
   const a=v.sub(half).mul(inv),c=v.add(half).mul(inv),near=min(a,c),far=max(a,c);
   const enter=max(0,max(near.x,max(near.y,near.z))),exit=min(far.x,min(far.y,far.z));
   cast.assign(max(cast,smoothstep(-.003,enter.mul(.035).add(.003),exit.sub(enter))));
   // Closest point on the rounded box. Its projected width depends on
   // the two sides of the visible face, not the length of a thin leg.
   If(d.lessThan(.32),()=>{
    const n=edge.mul(v.sign().negate()).div(length(edge).max(.00001)).toVar();
    const normal=x.xyz.mul(n.x).add(y.xyz.mul(n.y)).add(z.xyz.mul(n.z));
    const aN=abs(n),sides=vec3(aN.y.add(aN.z),aN.z.add(aN.x),aN.x.add(aN.y));
    const radius=float(2).div(dot(sides,max(half,vec3(.0001)).reciprocal()).max(2));
    const height=b.y.sub(p.y).add(dot(half,abs(vec3(x.y,y.y,z.y))));
    const share=d.div(length(vec2(d,radius))).oneMinus().mul(.46)
     .mul(smoothstep(.0005,.007,d)).mul(smoothstep(.10,.32,d).oneMinus())
     .mul(height.div(d.add(.006)).clamp());
    collect(i.add(SPHERES),share,normal);
   });
  });
  return contactResult(vec2(ao,cast).clamp().oneMinus(),rgb.div(moment.w.max(1)),moment.xyz.div(moment.w.max(.0001)));
 })();
 return {update,value:value.get('visible'),color:value.get('color'),normal:value.get('normal')};
}

// Pick a direction for the soft sheen. Three still evaluates the colour,
// falloff and shadow of every existing light. No substitute sun in the dark.
const luminance=c=>.2126*c.r+.7152*c.g+.0722*c.b;
export function keyLight(scene,centre,camera){
 let key=null,best=0,fill=0;
 const v=new THREE.Vector3(),target=new THREE.Vector3(),direction=new THREE.Vector3(0,1,0);
 scene.traverseVisible(l=>{
  if(!l.isLight||camera&&!l.layers.test(camera.layers))return;
  if(l.isAmbientLight||l.isHemisphereLight){fill+=l.intensity*luminance(l.color);return}
  if(l.isLightProbe&&l.intensity>0){fill=Infinity;return}
  if(!(l.isDirectionalLight||l.isPointLight||l.isSpotLight))return;
  l.getWorldPosition(v);
  let power=l.intensity*luminance(l.color);
  if(l.isDirectionalLight)v.sub(l.target.getWorldPosition(target));
  else{
   if(l.isSpotLight)l.target.getWorldPosition(target).sub(v).normalize();
   v.sub(centre);
   if(l.distance&&l.distance<v.length())return;
   if(l.isSpotLight&&-v.dot(target)<Math.cos(l.angle)*v.length())return;
   power/=Math.max(.01,v.length()**l.decay);
  }
  if(v.y>0&&power>best){best=power;key=l;direction.copy(v).normalize()}
 });
 // A light map baked into a floor shader is usually in that mesh's UVs.
 // Reusing it on every patch would stamp the whole room onto each tile.
 // Estimate diffuse return from the sun when no other fill supplies it.
 // The material attenuates this by local sky visibility and live contact.
 const bounce=new THREE.Color(0);
 if(key?.isDirectionalLight&&!scene.environmentNode&&!(scene.environment&&scene.environmentIntensity>0)){
  const missing=Math.max(0,best*(.1+.12*direction.y)-fill);
  bounce.copy(key.color).multiplyScalar(key.intensity/best).lerp(new THREE.Color(1,1,1),.73).multiplyScalar(missing);
 }
 return {key,direction,bounce};
}

export function carpetLight(scene,bounds,notes){
 const {x0,x1,z0,z1,y,unit,colliders}=bounds,field=floorLight(scene,bounds,notes);
 const centre=new THREE.Vector3((x0+x1)/2,y,(z0+z1)/2).multiplyScalar(unit);
 const {w,h,pixels,skySize,gain,returned,facing}=field,tex=new THREE.DataTexture(pixels,w,h);
 const lightMap=new THREE.DataTexture(gain,skySize,skySize,THREE.RedFormat);
 const dyeMap=new THREE.DataTexture(returned,w,h),normalMap=new THREE.DataTexture(facing,w,h);
 const maps=[tex,lightMap,dyeMap,normalMap];
 for(const map of maps){map.magFilter=map.minFilter=THREE.LinearFilter;map.needsUpdate=true}
 const uv=(nx,nz)=>positionWorld.xz.div(unit).sub(vec2(x0,z0))
  .mul(vec2((nx-1)/(nx*(x1-x0)),(nz-1)/(nz*(z1-z0)))).add(vec2(.5/nx,.5/nz));
 const sky=texture(tex,uv(w,h)),strength=uniform(1),ray=uniform(new THREE.Vector3(0,1,0)),weight=uniform(0),bounce=uniform(new THREE.Color(0));
 const daylight=texture(lightMap,uv(skySize,skySize)).r.mul(3);
 const filter=uniform(.8),live=contacts(scene,colliders,unit,ray),open=live.value.x.mul(sky.r);
 const amount=uniform(.6),fixed={color:texture(dyeMap,uv(w,h)).rgb.pow2().mul(live.value.x),
  normal:texture(normalMap,uv(w,h)).rgb.sub(128/255).mul(255/127)};
 const moving={color:live.color.mul(sky.r),normal:live.normal};
 const bent=sky.gb.sub(128/255).mul(2.75);
 const toward=normalize(vec3(bent.x,.5,bent.y).add(ray.mul(weight)));
 const share=weight.add(.38).add(length(bent)).min(1).mul(strength);
 const visibility=sky.a.mul(live.value.y);
 const shadow=mix(float(1),visibility.mul(.89).add(.11),strength);
 const last=new THREE.Vector3();
 let fallback=null,dirty=true,disposed=false;
 function update(renderer,camera){
  if(!strength.value)return;
  const {key,direction,bounce:fill}=keyLight(scene,centre,camera);
  filter.value=temporalTargets.has(renderer.getMRT()) ? .17 : .8;
  bounce.value.copy(fill);
  ray.value.copy(direction);weight.value=key?.isDirectionalLight ? .8 : key ? .45 : 0;
  // Never darken a shadow Three already draws. The fallback is confined
  // to the strongest directional light and to Tuft's own draw calls.
  const sun=key?.isDirectionalLight&&!(key.castShadow&&renderer.shadowMap.enabled)?key:null;
  if(dirty||sun!==fallback||sun&&last.distanceToSquared(direction)>1e-8){
   field.sunlight(sun?direction:null);tex.needsUpdate=true;last.copy(direction);fallback=sun;dirty=false;
  }
  live.update(camera);
 }
 function room(material){
  material.lightMapNode=bounce.mul(daylight).mul(strength);
  // At a distance one pixel spans several fibres. Blend their response
  // towards the whole tuft's dye without filtering across pattern edges.
  const {mean,light}=material.strand;
  const far=mean?smoothstep(.6,4.35,mean.w).oneMinus().mul(strength).mul(filter):float(0);
  const depth=mix(material.strand.open.clamp(),float(.72),far);
  const ambient=mix(float(1),open.mul(.85).add(.15).mul(depth.mul(.29).add(.55)),strength);
  const up=cameraViewMatrix.transformDirection(vec3(0,1,0));
  const base=mean?.rgb.clamp().mul(light).mul(.62/Math.PI);
  const resolve=mean?{
   direct:(value,L)=>mix(value,base.mul(dot(up,L).mul(.61).add(.096).max(0)),far),
   indirect:(value,sky)=>mix(value,sky.mul(base).mul(.78),far.mul(.78))
  }:null;
  return {toward:vec4(toward,share),ambient,resolve,
   objects:objectBounce(material.strand,amount.mul(strength),[fixed,moving]),
   light({lightNode,lightColor}){
    const l=lightNode.light;
    if(!l?.isDirectionalLight)return lightColor;
    const use=uniform(0).onRenderUpdate(()=>l===fallback?1:0);
    return lightColor.mul(mix(float(1),shadow,use));
   },
   lift:()=>mix(float(1),live.value.x.mul(.44).add(.56),strength)
  };
 }
 const controls={
  get strength(){return strength.value},
  set strength(v){
   if(!Number.isFinite(v)||v<0||v>1)throw RangeError('Use a lighting strength from 0 to 1');
   strength.value=v;
  },
  get bounce(){return amount.value},
  set bounce(v){
   if(!Number.isFinite(v)||v<0||v>1)throw RangeError('Use a bounce from 0 to 1');
   amount.value=v;
  },
  refresh(){if(!disposed){field.refresh();for(const map of maps)map.needsUpdate=true;dirty=true}}
 };
 return {room,controls,update,dispose(){disposed=true;for(const map of maps)map.dispose()}};
}
