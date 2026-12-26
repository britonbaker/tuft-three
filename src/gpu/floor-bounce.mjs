// Optional camera effect for props above a carpet. Average the dye that
// was actually laid. Empty cells (including floor cutouts) have zero alpha.
// No second evaluation of a user's colour callback and no GPU readback.
import * as THREE from 'three/webgpu';
import {texture,uniform,vec2,vec3,vec4,mix,step,smoothstep,cross,dFdx,dFdy,normalize,dot} from 'three/tsl';

export function dyeMap(carpet){
 const {tiles,cloth}=carpet;
 if(!carpet.complete||!tiles?.length||!cloth?.isMesh)throw Error('Await carpet.ready before passing the carpet to tuftCamera');
 const {unit,length,spacing}=tiles[0].options;
 const box=new THREE.Box3().setFromObject(cloth,true),{min,max}=box;
 const dx=max.x-min.x,dz=max.z-min.z,pitch=Math.max(.018*unit,spacing*unit*5,Math.max(dx,dz)/192);
 const w=Math.ceil(dx/pitch),h=Math.ceil(dz/pitch);
 const sums=new Float32Array(w*h*4),bytes=new Uint8Array(w*h*4);
 for(const tile of tiles){
  const data=tile.sim.shared.rest.array,origin=tile.options.surface.position;
  const stride=4*(tile.stats.segments+1);
  for(let i=0;i<data.length;i+=stride){
   const x=Math.floor((origin.x+data[i]*unit-min.x)/dx*w);
   const z=Math.floor((origin.z-data[i+1]*unit-min.z)/dz*h);
   if(x<0||x>=w||z<0||z>=h)continue;
   const k=(z*w+x)*4,dye=data[i+3];
   for(let c=0;c<3;c++)sums[k+c]+=((dye>>>(8*c))&255)**2;
   sums[k+3]++;
  }
 }
 for(let i=0;i<bytes.length;i+=4){
  const n=sums[i+3];if(!n)continue;
  for(let c=0;c<3;c++)bytes[i+c]=Math.round(Math.sqrt(sums[i+c]/n));
  bytes[i+3]=255;
 }
 const map=new THREE.DataTexture(bytes,w,h);map.magFilter=map.minFilter=THREE.LinearFilter;map.needsUpdate=true;
 return {map,min,dx,dz,top:max.y+length*unit,unit};
}

export function floorBounce(carpet,camera){
 const {map,min,dx,dz,top,unit}=dyeMap(carpet),world=uniform(camera.matrixWorld);
 const amount=uniform(1).onRenderUpdate(()=>carpet.visible&&carpet.tiles.length?1:0);
 function tint(p,pile){
  const point=world.mul(vec4(p,1)).xyz.toVar(),above=point.y.sub(top).div(unit);
  const uv=point.xz.sub(vec2(min.x,min.z)).div(vec2(dx,dz));
  const inside=step(0,uv).mul(step(uv,1));
  const sample=texture(map,uv);
  const mask=inside.x.mul(inside.y).mul(sample.a).mul(amount).mul(pile.oneMinus());
  const n=normalize(cross(dFdy(p),dFdx(p)).add(vec3(1e-10)));
  const facing=n.mul(dot(n,p).sign().negate()),down=world.transformDirection(facing).y.negate().clamp();
  const near=smoothstep(-.026,-.012,above).mul(smoothstep(-.004,.027,above).oneMinus());
  const shade=near.mul(.55).add(down.mul(smoothstep(0,.092,above.abs()).oneMinus()).mul(.41)).min(.85);
  // At a contact, sky gives way to dim light reflected from the floor.
  const reflected=sample.rgb.mul(.67).add(.15);
  return mix(vec3(1),reflected,shade.mul(mask));
 }
 return {tint,dispose:()=>map.dispose()};
}
