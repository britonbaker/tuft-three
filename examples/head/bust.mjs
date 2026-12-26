// A plain bust to grow locs on: real human proportions from Google's GNM Body
// (Apache 2.0, see bust-mesh.mjs), left as unpainted clay. The head turns on
// its own joint and the neck follows; the scalp is its own surface, and both
// halves carry distance fields for strands to collide with. Metres, the
// head's middle at the origin.
import * as THREE from 'three';
import {strandField,partScalp} from 'tuft-three';
import data from './bust-mesh.mjs';

const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer;
// Distance to the sculpted surface, below 0 inside, from a baked volume.
function sampler({min,max,n,d}){
 const v=new Int16Array(bytes(d)),[x0,y0,z0]=min,w=max[0]-x0,l=max[1]-y0,t=max[2]-z0,top=n-1.001,N=n*n;
 // Called millions of times for a head, so no arrays or inner functions.
 return (x,y,z)=>{
  const X=Math.max(0,Math.min(top,(x-x0)/w*n-.5)),Y=Math.max(0,Math.min(top,(y-y0)/l*n-.5)),Z=Math.max(0,Math.min(top,(z-z0)/t*n-.5));
  const i=Math.floor(X),j=Math.floor(Y),k=Math.floor(Z),f=X-i,g=Y-j,h=Z-k,a=(k*n+j)*n+i,b=a+N;
  const p=(v[a]*(1-f)+v[a+1]*f)*(1-g)+(v[a+n]*(1-f)+v[a+n+1]*f)*g,q=(v[b]*(1-f)+v[b+1]*f)*(1-g)+(v[b+n]*(1-f)+v[b+n+1]*f)*g;
  return (p*(1-h)+q*h)/1e5;
 };
}
const within=({min,max},p)=>['x','y','z'].every((a,i)=>p[a]>=min[i]&&p[a]<=max[i]);

// The middle of the skull, in the mesh's own space.
const CROWN=[0,.01,.005];
// hairline: metres the hair starts further out (or, below 0, further back) at
// the front, the peak in its middle, the temples, the sides and the nape;
// rough: how far the line wanders. part: a parting, side metres from the
// middle (or false), running back over the head for back radians, wide metres.
// sections: how the scalp is parted between locs: size metres, kind 'brick'
// or 'free', line the width of the bare lines.
export function makeBust({color='#a89a8c',hairline={},part=false,sections=false}={}){
 const J=V(...data.joint),count=new Uint8Array(bytes(data.turn)).length;
 const P=Float32Array.from(new Int16Array(bytes(data.position)),v=>v/5e4),turn=new Uint8Array(bytes(data.turn)),hair=new Int8Array(bytes(data.hair)),index=new Uint16Array(bytes(data.index));
 const g=new THREE.BufferGeometry();
 g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setIndex(new THREE.BufferAttribute(index,1));g.computeVertexNormals();
 // Two bones: the chest stays, the skull turns, the neck lies between them.
 const which=new Uint16Array(4*count),much=new Float32Array(4*count);
 for(let i=0;i<count;i++){which[4*i+1]=1;much[4*i]=1-turn[i]/255;much[4*i+1]=turn[i]/255}
 g.setAttribute('skinIndex',new THREE.BufferAttribute(which,4));g.setAttribute('skinWeight',new THREE.BufferAttribute(much,4));
 const skin=new THREE.MeshStandardMaterial({color,roughness:.78});
 const root=new THREE.Group(),still=new THREE.Bone(),skull=new THREE.Bone();skull.position.copy(J);
 const mesh=new THREE.SkinnedMesh(g,skin);mesh.add(still,skull);root.add(mesh);root.updateMatrixWorld(true);
 mesh.bind(new THREE.Skeleton([still,skull]));mesh.frustumCulled=false;mesh.castShadow=mesh.receiveShadow=true;
 const hl={front:0,peak:0,temples:0,sides:0,nape:0,rough:.0012,...hairline},near=(a,b,w)=>Math.exp(-(((a-b)/w)**2));
 const wander=(x,y,z)=>Math.sin(x*310+1.3*Math.sin(z*420+y*150))*.5+Math.sin(x*730+z*610+2)*.3+Math.sin(y*890-x*520)*.2;
 // How much further the hair reaches at a point, from which way it faces.
 const grows=(x,y,z)=>{const a=Math.abs(Math.atan2(x+J.x,z+J.z));
  return hl.front*near(a,0,.55)+hl.peak*near(a,0,.13)+hl.temples*near(a,.85,.28)+hl.sides*near(a,1.5,.4)+hl.nape*near(a,3.14,.8)+hl.rough*wander(x,y,z)};
 // The scalp: the head's triangles cut along the hairline.
 const cp=[],cn=[],cc=[],cu=[],bare=new THREE.Color(color),dark=new THREE.Color('#1a100b'),N=g.attributes.normal.array;
 for(let t=0;t<index.length;t+=3){
  const tri=[0,1,2].map(k=>{const v=index[t+k],p=[0,1,2].map(a=>P[3*v+a]-data.joint[a]);return {h:hair[v]<-126?-127:hair[v]+6500*grows(...p),p,n:[0,1,2].map(a=>N[3*v+a])}}),poly=[];
  tri.forEach((a,k)=>{
   const b=tri[(k+1)%3];if(a.h>0)poly.push(a);
   if(a.h>0!==b.h>0){const s=a.h/(a.h-b.h),mix=q=>a[q].map((v,i)=>v+(b[q][i]-v)*s);poly.push({h:0,p:mix('p'),n:mix('n')})}
  });
  for(let k=1;k+1<poly.length;k++)for(const q of [poly[0],poly[k],poly[k+1]]){cp.push(...q.p);cn.push(...q.n);cu.push(q.h/6500,0);
   // Hair thins out toward its line.
   cc.push(...bare.clone().lerp(dark,Math.min(1,q.h/70)))}
 }
 const cap=new THREE.BufferGeometry();
 cap.setAttribute('position',new THREE.Float32BufferAttribute(cp,3));cap.setAttribute('normal',new THREE.Float32BufferAttribute(cn,3));cap.setAttribute('uv',new THREE.Float32BufferAttribute(cu,2));cap.setAttribute('color',new THREE.Float32BufferAttribute(cc,3));
 const scalp=new THREE.Mesh(cap,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.9,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));
 scalp.receiveShadow=true;skull.add(scalp);
 // What strands collide with: the sculpted shape itself, in two parts.
 const head=sampler(data.head),chest=sampler(data.chest),room=(f,o)=>new THREE.Box3(V(...f.min).sub(o),V(...f.max).sub(o));
 const colliders=[strandField(skull,(x,y,z)=>head(x+J.x,y+J.y,z+J.z),room(data.head,J)),strandField(root,chest,room(data.chest,V(0,0,0)))];
 // The parting, and which side of it a place is on.
 const px=part?part.side??0:0,back=part?part.back??1.5:0,round=p=>Math.atan2(p[1]+J.y-CROWN[1],p[2]+J.z-CROWN[2]);
 const sideOf=p=>p[0]+J.x-px,parted=p=>{if(!part)return 1;const t=round(p);return t>-.6&&t<.55+back?Math.abs(sideOf(p)):Math.hypot(sideOf(p),.1*(t-.55-back))};
 const plan=sections?partScalp({size:.017,kind:'brick',line:.0011,...sections,part,position:cp,normal:cn,edge:cu.filter((_,i)=>i%2===0),centre:CROWN.map((v,k)=>v-data.joint[k])}):null;
 if(plan){
  plan.spots=plan.roots.map(r=>r.at);plan.find=r=>{const f=plan.at(r.p);return {...f,to:plan.spots[f.root]??r.p}};
  // Skin as dark as the hairs lying on it make it.
  const {data:d,size:n}=plan.picture(1024),c=new THREE.Color();
  for(let i=0;i<n*n;i++){c.copy(bare).lerp(dark,.95*d[4*i+1]/255).convertLinearToSRGB();d[4*i]=255*c.r;d[4*i+1]=255*c.g;d[4*i+2]=255*c.b}
  const m=new THREE.DataTexture(d,n,n);Object.assign(m,{colorSpace:THREE.SRGBColorSpace,minFilter:THREE.LinearMipmapLinearFilter,magFilter:THREE.LinearFilter,generateMipmaps:true,anisotropy:8,needsUpdate:true,channel:1});
  cap.setAttribute('uv1',new THREE.BufferAttribute(plan.uv(cp),2));scalp.material.map=m;scalp.material.vertexColors=false;scalp.material.needsUpdate=true;
 }
 // Distance from a point in the world to the surface, below 0 inside.
 const q=V(0,0,0),depth=(x,y,z)=>{
  let d=1;skull.worldToLocal(q.set(x,y,z)).add(J);if(within(data.head,q))d=head(q.x,q.y,q.z);
  root.worldToLocal(q.set(x,y,z));return within(data.chest,q)?Math.min(d,chest(q.x,q.y,q.z)):d;
 };
 const frontOf=r=>Math.max(0,Math.min(1,(r.p[2]+J.z-.0)/.05));
 // Drawn back over the skull to a place behind it, a little clear of it,
 // and held as far as there; then it falls. to: that place, from the head's
 // middle; wide: how much of its own side each keeps; off: how clear.
 const away=(x,y,z)=>{const e=.002,d=head(x,y,z);return [d,(head(x+e,y,z)-d)/e,(head(x,y+e,z)-d)/e,(head(x,y,z+e)-d)/e]};
 const swept=(r,{to=[0,.04,-.09],wide=.6,off=.012,hang=[0,-1,-.25]}={})=>{
  const x0=r.p[0]+J.x,goal=[to[0]+wide*x0,to[1],to[2]];let free=false;
  return (p,d,L)=>{
   const x=p.x+J.x,y=p.y+J.y,z=p.z+J.z,g=[goal[0]-x,goal[1]-y,goal[2]-z];
   if(free||z<goal[2]+.012||Math.hypot(...g)<.02){free=true;return [hang[0]+Math.sign(x0)*.12,hang[1],hang[2],0]}
   const [far,...n]=away(x,y,z),q=Math.hypot(...n)||1,m=n.map(v=>v/q),s=g[0]*m[0]+g[1]*m[1]+g[2]*m[2],t=g.map((v,i)=>v-s*m[i]),l=Math.hypot(...t)||1;
   const rise=Math.max(-.6,Math.min(1.1,(off*Math.min(1,.4+d/.03)-far)/L));
   return [t[0]/l+rise*m[0],t[1]/l+rise*m[1],t[2]/l+rise*m[2],1];
  };
 };
 return {root,skull,swept,frontOf,edgeOf:r=>r.uv[0],sideOf:r=>sideOf(r.p),parted:r=>parted(r.p),plan,scalp,depth,colliders,skin,
  // Hair falls away from the face to both sides and straight down behind.
  comb(r){
   const x=r.p[0]+J.x,front=frontOf(r),s=x>=.004?1:-1;
   return [s*(.35+1.5*front),-1+1.2*front,-.5-2.6*front];
  },
  // Swept back off the face: the front lies close to the head, cut shorter.
  shape(r,stiffness){const f=frontOf(r);return {lay:.9*f,length:1-.15*f,stiffness:1+(.36/stiffness-1)*f}},
  dispose(){g.dispose();cap.dispose();mesh.skeleton.dispose();skin.dispose();scalp.material.map?.dispose();scalp.material.dispose();for(const c of colliders)c.dispose()}};
}
