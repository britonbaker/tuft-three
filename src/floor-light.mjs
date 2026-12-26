// Visibility at the tips of a level carpet. Orthographic projections of the
// scene along a cosine-weighted hemisphere give both the amount of local
// shade and which side of each tuft is open. All distances here are metres.
import {Box3,Vector3} from 'three';
import {diffuseOf,opaque} from './reflectance.mjs';

const limit=200000,contactRange=.78,localRange=.32;
const threshold=1/(1+(localRange/contactRange)**2);

function obstacles(scene,{surface,unit,y,colliders},notes){
 const moving=new Set(colliders.map(c=>c.type==='field'?c.object:c)),meshes=[];
 const box=new Box3();
 let count=0,skipped=0;
 scene.traverseVisible(m=>{
  if(!m.isMesh||m===surface||moving.has(m)||m.isInstancedMesh||m.isSkinnedMesh||m.isBatchedMesh||
    m.morphTargetInfluences||!m.layers.test(surface.layers))return;
  const {position:p}=m.geometry.attributes,{index,drawRange,groups,boundingBox}=m.geometry;
  if(!p||p.itemSize<3||p.isGLBufferAttribute)return;
  if(!Array.isArray(m.material)&&!opaque(m.material))return;
  // A ceiling can block sky without casting contact shade.
  if(boundingBox)box.copy(boundingBox);else box.setFromBufferAttribute(p);
  const flat=Math.min(box.max.x-box.min.x,box.max.y-box.min.y,box.max.z-box.min.z)<1e-6;
  box.applyMatrix4(m.matrixWorld);
  if(box.max.y<=y*unit||box.min.y>(y+6)*unit)return;
  const overhead=box.max.y>(y+.35)*unit&&Math.max(box.max.x-box.min.x,box.max.y-box.min.y,box.max.z-box.min.z)>.45*unit;
  const add=(start,n,material)=>{
   const first=Math.max(drawRange.start,start),end=Math.min(start+n,drawRange.start+drawRange.count,(index??p).count);
   if(end-first<3)return;
   if(count+(end-first)/3>limit){skipped++;return}
   const sky=overhead&&!(flat&&material.isMeshBasicMaterial&&!m.castShadow);
   meshes.push({m,p,index,first,end,sky,dye:diffuseOf(material)});count+=Math.floor((end-first)/3);
  };
  if(Array.isArray(m.material)){
   for(const g of groups)if(opaque(m.material[g.materialIndex]))add(g.start,g.count,m.material[g.materialIndex]);
  }else add(0,Infinity,m.material);
 });
 const note='Automatic lighting skipped dense meshes above its '+limit+' triangle budget.';
 if(skipped&&!notes.includes(note))notes.push(note);
 const tris=new Float32Array(9*count),a=new Vector3(),b=new Vector3(),c=new Vector3();
 const faces=new Float32Array(6*count),normal=new Vector3(),edge=new Vector3();
 const upper=new Float32Array(9*meshes.reduce((n,m)=>n+(m.sky?Math.floor((m.end-m.first)/3):0),0));
 let n=0,k=0;
 for(const {m,p,index,first,end,sky,dye} of meshes){
  const read=(v,i)=>{
   v.fromBufferAttribute(p,index?index.getX(i):i).applyMatrix4(m.matrixWorld).divideScalar(unit);v.y-=y;
  };
  for(let i=first;i+2<end;i+=3){
   read(a,i);read(b,i+1);read(c,i+2);
   if(Math.max(a.y,b.y,c.y)<=0)continue;
   if(Math.min(a.y,b.y,c.y)<1.6){
    const at=n/9*6;
    dye.toArray(faces,at);
    normal.subVectors(b,a).cross(edge.subVectors(c,a)).normalize().toArray(faces,at+3);
    a.toArray(tris,n);b.toArray(tris,n+3);c.toArray(tris,n+6);n+=9;
   }
   if(sky){a.toArray(upper,k);b.toArray(upper,k+3);c.toArray(upper,k+6);k+=9}
  }
 }
 return {near:tris.subarray(0,n),faces,upper:upper.subarray(0,k)};
}

// Project each triangle onto the carpet. Interpolating its height also
// clips a leg where it passes through the pile. A ceiling metres away
// must not black out an interior already lit by its own environment.
function project(grid,dx,dz,mode){
 const {tris,depth,w,h,x0,z0,sx,sz,hit}=grid;
 depth.fill(0);
 const falloff=(1+dx*dx+dz*dz)/(contactRange*contactRange);
 for(let i=0;i<tris.length;i+=9){
  const y=tris[i+1],y1=tris[i+4],y2=tris[i+7];
  const x=(tris[i]-x0-dx*y)*sx,z=(tris[i+2]-z0-dz*y)*sz;
  const b=(tris[i+3]-x0-dx*y1)*sx,d=(tris[i+5]-z0-dz*y1)*sz;
  const c=(tris[i+6]-x0-dx*y2)*sx,e=(tris[i+8]-z0-dz*y2)*sz;
  const l=Math.max(0,Math.ceil(Math.min(x,b,c))),r=Math.min(w-1,Math.floor(Math.max(x,b,c)));
  const t=Math.max(0,Math.ceil(Math.min(z,d,e))),u=Math.min(h-1,Math.floor(Math.max(z,d,e)));
  if(l>r||t>u)continue;
  const det=(b-x)*(e-z)-(c-x)*(d-z);if(Math.abs(det)<1e-8)continue;
  const du=(e-z)/det,dv=(z-d)/det,eu=(x-c)/det,ev=(b-x)/det;
  for(let j=t;j<=u;j++){
   let s=(l-x)*du+(j-z)*eu,v=(l-x)*dv+(j-z)*ev;
   for(let k=j*w+l,end=j*w+r;k<=end;k++,s+=du,v+=dv){
    if(s<-.000001||v<-.000001||s+v>1.000001)continue;
    const height=y+(y1-y)*s+(y2-y)*v;
    if(height<0)continue;
    const weight=mode==='sky'?1:Math.min(1,(1.6-height)/.8);
    const a=mode==='contact'?weight/(1+height*height*falloff):weight;
    // In contact mode a decreases with distance. Retain only the first
    // surface on this ray, even if several objects share its projection.
    if(depth[k]<a){depth[k]=a;if(mode==='contact')hit[k]=i/9*6}
   }
  }
 }
}

// Look through openings from the floor. A room with an overhead surface
// can have very different amounts of daylight at the sill and at the back.
// A coarse grid is enough for this broad gradient. No ceiling means the
// ordinary outdoor estimate is left alone. 85 represents a gain of one.
const skySize=49;
function daylight(bounds,tris,gain){
 gain.fill(85);
 if(!tris.length)return;
 const {x0,x1,z0,z1}=bounds,w=skySize,h=w,n=w*h,depth=new Float32Array(n);
 const grid={w,h,x0,z0,sx:(w-1)/(x1-x0),sz:(h-1)/(z1-z0),depth,tris};
 project(grid,0,0,'sky');
 if(depth.reduce((a,b)=>a+b,0)<.65*n)return;
 const seen=new Float32Array(n),samples=128;
 for(let i=0;i<samples;i++){
  const a=i*2.39996323,q=(i+.5)/samples,slope=Math.sqrt(q/(1-q));
  project(grid,slope*Math.cos(a),slope*Math.sin(a),'sky');
  for(let k=0;k<n;k++)seen[k]+=(1-depth[k])/samples;
 }
 // Do not treat an outdoor canopy as a dark interior.
 const mean=seen.reduce((a,b)=>a+b,0)/n;
 const mix=Math.min(1,Math.max(0,(.32-mean)/.15));
 for(let i=0;i<5;i++)soften(seen,w,h);
 for(let i=0;i<n;i++)gain[i]=Math.round(85*(1+mix*(Math.min(3,.55+15*seen[i])-1)));
}

function soften(values,w,h,tmp=new Float32Array(values.length)){
 for(let i=0;i<values.length;i++){
  tmp[i]=i%w===0||i%w===w-1?values[i]:(values[i-1]+2*values[i]+values[i+1])*.25;
 }
 for(let i=0;i<values.length;i++){
  values[i]=i<w||i>=values.length-w?tmp[i]:(tmp[i-w]+2*tmp[i]+tmp[i+w])*.25;
 }
}

export function floorLight(scene,bounds,notes){
 const {x0,x1,z0,z1}=bounds,width=x1-x0,length=z1-z0;
 const pitch=Math.max(.004,Math.max(width,length)/288);
 const w=Math.ceil(width/pitch)+1,h=Math.ceil(length/pitch)+1,n=w*h;
 const depth=new Float32Array(n),pixels=new Uint8Array(n*4),gain=new Uint8Array(skySize**2);
 const returned=new Uint8Array(n*4),facing=new Uint8Array(n*4);
 const grid={w,h,x0,z0,sx:(w-1)/width,sz:(h-1)/length,depth,pixels};
 function refresh(){
  scene.updateMatrixWorld();
  const {near,upper,faces}=obstacles(scene,bounds,notes);
  grid.tris=near;daylight(bounds,upper,gain);
  if(!near.length){
   // No fixed objects near the floor. The moving props are still live.
   pixels.fill(128);returned.fill(0);facing.fill(128);
   for(let i=0;i<n;i++)pixels[i*4]=pixels[i*4+3]=255;
   return;
  }
  const blocked=new Float32Array(n),bx=new Float32Array(n),bz=new Float32Array(n);
  const [red,green,blue,nx,ny,nz,weight]=Array.from({length:7},()=>new Float32Array(n));
  grid.hit=new Int32Array(n);
  const pairs=16;
  for(let i=0;i<pairs;i++){
   const a=i*2.39996323,q=(i+.5)/pairs,x=Math.sqrt(q)*Math.cos(a),z=Math.sqrt(q)*Math.sin(a);
   for(const sign of [-1,1]){
    const slope=sign/Math.sqrt(1-q);
    project(grid,x*slope,z*slope,'contact');
    for(let j=0;j<n;j++){
     const f=depth[j]/(2*pairs);
     blocked[j]+=f;bx[j]-=sign*x*f;bz[j]-=sign*z*f;
     // Reuse the cosine samples. Over the first 32 cm the contact
     // kernel is 1/(1+(distance/.78)^2). The short range keeps the
     // local return separate from the scene's broad ambient light.
     if(depth[j]<threshold)continue;
     const d2=contactRange**2*(1/depth[j]-1),t=1-d2/(localRange**2);
     const a=t*t/(2*pairs*(1+d2/(.15*.15))),k=grid.hit[j];
     const r=faces[k],g=faces[k+1],b=faces[k+2];
     red[j]+=a*r;green[j]+=a*g;blue[j]+=a*b;
     // A reversed winding or a negative scale must still face the floor.
     const u=faces[k+3],v=faces[k+4],wz=faces[k+5];
     const power=a*Math.max(r,g,b),s=x*slope*u+v+z*slope*wz>0?-power:power;
     nx[j]+=s*u;ny[j]+=s*v;nz[j]+=s*wz;weight[j]+=power;
    }
   }
  }
  grid.hit=null;
  for(const v of [blocked,bx,bz,red,green,blue,nx,ny,nz,weight]){soften(v,w,h,depth);soften(v,w,h,depth)}
  for(let i=0;i<n;i++){
   pixels[4*i]=Math.round(255*(1-blocked[i]));
   pixels[4*i+1]=128+Math.round(240*bx[i]);pixels[4*i+2]=128+Math.round(240*bz[i]);pixels[4*i+3]=255;
   // Square-root encoding keeps dark paint smooth. Leave the mean
   // normal unnormalised so opposing faces do not pick a random light.
   const k=4*i,scale=127/Math.max(1e-6,weight[i]);
   returned[k]=Math.round(255*Math.sqrt(red[i]));returned[k+1]=Math.round(255*Math.sqrt(green[i]));
   returned[k+2]=Math.round(255*Math.sqrt(blue[i]));returned[k+3]=255;
   facing[k]=128+Math.round(scale*nx[i]);facing[k+1]=128+Math.round(scale*ny[i]);
   facing[k+2]=128+Math.round(scale*nz[i]);facing[k+3]=255;
  }
 }
 // Only when a sun has no shadow map of its own. A moving key needs
 // one new projection, not a new hemisphere.
 function sunlight(dir){
  if(dir&&dir.y>.04){
   project(grid,dir.x/dir.y,dir.z/dir.y,'sun');soften(depth,w,h);
  }else depth.fill(0);
  for(let i=0;i<n;i++)pixels[4*i+3]=Math.round(255*(1-depth[i]));
 }
 refresh();
 return {w,h,pixels,gain,returned,facing,skySize,refresh,sunlight};
}
