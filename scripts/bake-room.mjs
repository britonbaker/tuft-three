// Bake the static part of the example's daylight. No renderer or external assets.
// node scripts/bake-room.mjs [samples per point] [workers]
// Rays leave a surface with cosine density. Save where each lands so the same
// transport can carry light several bounces. Direct sunlight stays live.
import {Worker,isMainThread,workerData} from 'node:worker_threads';
import {availableParallelism} from 'node:os';
import {writeFileSync} from 'node:fs';
import {gzipSync} from 'node:zlib';
import * as T from 'three/webgpu';
import {furnish,toSun,sunlight,opening} from '../examples/furniture.mjs';

const W=385,H=309,grid=W*H,sky=[1.6,1.98,2.55],shared=(type,n)=>new type(new SharedArrayBuffer(type.BYTES_PER_ELEMENT*n));
if(isMainThread)await bake();else trace(workerData);

async function bake(){
 const {statics}=furnish(new T.Scene()),sampleCount=Number(process.argv[2]??384),threads=Number(process.argv[3]??Math.min(6,availableParallelism()));
 if(![sampleCount,threads].every(n=>Number.isSafeInteger(n)&&n>0))throw Error('Use positive whole numbers for samples and workers.');
 const count=grid+statics.reduce((n,m)=>n+m.geometry.attributes.position.count,0);
 const points=shared(Float32Array,count*6),albedo=new Float32Array(count*3),faces=[];
 // One horizontal sample for each texel at the tips. The full floor is a
 // single flat occluder. A hit there looks up a point on this same grid.
 for(let i=0;i<grid;i++){
  points.set([4.5*((i%W)/(W-1)-.5),.012,3.6*(Math.floor(i/W)/(H-1)-.5),0,1,0],i*6);
  albedo.set([.135,.092,.139],i*3);
 }
 const v=new T.Vector3();
 let offset=grid;
 for(const m of statics){
  const {position:p,normal:n}=m.geometry.attributes,I=m.geometry.index;
  for(let i=0;i<p.count;i++){
   v.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld).toArray(points,6*(offset+i));
   v.fromBufferAttribute(n,i).transformDirection(m.matrixWorld).toArray(points,6*(offset+i)+3);
   m.material.color.toArray(albedo,3*(offset+i));
  }
  const idx=i=>offset+(I?I.getX(i):i);
  for(let j=0;j<(I?I.count:p.count);j+=3)faces.push([idx(j),idx(j+1),idx(j+2)]);
  offset+=p.count;
 }
 const {tree,tri}=hierarchy(points,faces),first=shared(Float32Array,count*2),links=shared(Int32Array,count*sampleCount);
 console.log('Tracing',count,'points,',faces.length,'triangles,',sampleCount,'samples with',threads,'workers');
 const start=performance.now();
 await Promise.all(Array.from({length:threads},(_,id)=>new Promise((resolve,reject)=>{
  const w=new Worker(new URL(import.meta.url),{workerData:{points,tree,tri,links,first,sampleCount,id,threads}});
  w.on('error',reject);w.on('exit',code=>code?reject(Error('Worker '+code)):resolve());
 })));
 console.log('Visibility',((performance.now()-start)/1000).toFixed(1),'s');
 // Interpolate by selecting one of a hit triangle's vertices with its
 // barycentric probability. One index per ray is enough at every bounce.
 const direct=new Float32Array(count*3),sun=sunlight.toArray();
 for(let i=0;i<count;i++)for(let c=0;c<3;c++)direct[3*i+c]=albedo[3*i+c]*(first[2*i]*sun[c]/Math.PI+first[2*i+1]*sky[c]);
 let outgoing=direct,bounce=new Float32Array(count*3);
 for(let pass=0;pass<4;pass++){
  const next=new Float32Array(count*3);
  for(let i=0;i<count;i++){
   let r=0,g=0,b=0;
   for(let j=i*sampleCount,end=j+sampleCount;j<end;j++){
    const k=links[j]*3;if(k<0)continue;r+=outgoing[k];g+=outgoing[k+1];b+=outgoing[k+2];
   }
   const k=i*3;bounce[k]=r/sampleCount;bounce[k+1]=g/sampleCount;bounce[k+2]=b/sampleCount;
   for(let c=k;c<k+3;c++)next[c]=direct[c]+albedo[c]*bounce[c];
  }
  outgoing=next;
 }
 // RGB = diffuse return, A = sky visibility. Filter only neighbouring
 // points on the same surface, never across the corner of a wall.
 let field=new Float32Array(4*count);
 for(let i=0;i<count;i++)field.set([bounce[i*3],bounce[i*3+1],bounce[i*3+2],first[i*2+1]],4*i);
 for(let pass=0;pass<4;pass++){
  const sum=field.slice(),weight=new Float32Array(count).fill(1);
  const edge=(i,j,k=1)=>{
   const a=4*i,b=4*j,w=k/(1+Math.abs(field[a+3]-field[b+3])*15+Math.abs(field[a]-field[b])*9);
   for(let c=0;c<4;c++){sum[a+c]+=w*field[b+c];sum[b+c]+=w*field[a+c]}
   weight[i]+=w;weight[j]+=w;
  };
  for(let i=0;i<grid;i++){if(i%W)edge(i,i-1);if(i>=W)edge(i,i-W)}
  for(const [a,b,c] of faces){edge(a,b,.26);edge(b,c,.26);edge(c,a,.26)}
  for(let i=0;i<sum.length;i++)sum[i]/=weight[i>>2];field=sum;
 }
 const bytes=Buffer.alloc(8+count*4);bytes.writeUInt16LE(W,0);bytes.writeUInt16LE(H,2);bytes.writeUInt32LE(count-grid,4);
 for(let i=0;i<4*count;i++)bytes[i+8]=Math.round(255*Math.sqrt(Math.min(1,field[i])));
 const packed=gzipSync(bytes,{level:9});
 writeFileSync(new URL('../examples/daylight.bin',import.meta.url),packed);
 console.log('Wrote',packed.length,'bytes in',((performance.now()-start)/1000).toFixed(1),'s');
}

// Median-split bounds. Flat arrays keep workers from duplicating the room.
function hierarchy(p,faces){
 const tree=[],tri=shared(Float32Array,faces.length*12);
 function block(start,end){
  const lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity];
  for(let i=start;i<end;i++)for(const t of faces[i])for(let a=0;a<3;a++){
   const v=p[t*6+a];if(v<lo[a])lo[a]=v;if(v>hi[a])hi[a]=v;
  }
  const index=tree.length;tree.push(...lo,...hi,start,end);
  if(end-start>6){
   const axes=[0,1,2].sort((a,b)=>hi[b]-lo[b]-hi[a]+lo[a]),a=axes[0];
   const coord=f=>p[6*f[0]+a]+p[6*f[1]+a]+p[6*f[2]+a];
   const list=faces.slice(start,end).sort((u,v)=>coord(u)-coord(v));
   for(let i=0;i<list.length;i++)faces[start+i]=list[i];
   const m=(start+end)>>1;tree[index+6]=-block(start,m);tree[index+7]=block(m,end);
  }else for(let i=start;i<end;i++){
   const [a,b,c]=faces[i],t=12*i;
   for(let j=0;j<3;j++){const v=p[a*6+j];tri[t+j]=v;tri[t+j+3]=p[b*6+j]-v;tri[t+j+6]=p[c*6+j]-v}
   tri.set([a,b,c],t+9);
  }
  return index;
 }
 block(0,faces.length);
 const nodes=shared(Float32Array,tree.length);nodes.set(tree);return {tree:nodes,tri};
}

function trace({points:p,tree:b,tri:t,links,first,sampleCount:N,id,threads}){
 const stack=new Int32Array(64),count=p.length/6;
 let x,y,z;
 function shoot(u,v,w,dice){
  let best=1e4,hit=-1;
  if(v<0&&y>0){
   best=-y/v;
   const a=Math.max(0,Math.min(W-1,Math.round((.5+(x+best*u)/4.5)*(W-1))));
   const c=Math.max(0,Math.min(H-1,Math.round((.5+(z+best*w)/3.6)*(H-1))));
   hit=c*W+a;
  }
  const ix=1/(u||1e-15),iy=1/(v||1e-15),iz=1/(w||1e-15);
  let n=1;stack[0]=0;
  while(n){
   const k=stack[--n],xa=(b[k]-x)*ix,xb=(b[k+3]-x)*ix,ya=(b[k+1]-y)*iy,yb=(b[k+4]-y)*iy,za=(b[k+2]-z)*iz,zb=(b[k+5]-z)*iz;
   if(Math.max(0,Math.min(xa,xb),Math.min(ya,yb),Math.min(za,zb))>Math.min(best,Math.max(xa,xb),Math.max(ya,yb),Math.max(za,zb)))continue;
   if(b[k+6]<0){stack[n++]=-b[k+6];stack[n++]=b[k+7];continue}
   for(let j=12*b[k+6],end=12*b[k+7];j<end;j+=12){
    const a=t[j+3],d=t[j+4],e=t[j+5],f=t[j+6],g=t[j+7],h=t[j+8];
    const px=v*h-w*g,py=w*f-u*h,pz=u*g-v*f,det=a*px+d*py+e*pz;
    if(Math.abs(det)<1e-11)continue;
    const rx=x-t[j],ry=y-t[j+1],rz=z-t[j+2],s=(rx*px+ry*py+rz*pz)/det;
    if(s<0||s>1)continue;
    const qx=ry*e-rz*d,qy=rz*a-rx*e,qz=rx*d-ry*a,l=(u*qx+v*qy+w*qz)/det;
    if(l<0||s+l>1)continue;
    const dist=(f*qx+g*qy+h*qz)/det;
    if(dist<.0002||dist>=best)continue;
    best=dist;hit=t[j+(dice<s?10:dice<s+l?11:9)];
   }
  }
  return hit;
 }
 const dir=toSun;
 for(let i=id;i<count;i+=threads){
  const j=i*6,nx=p[j+3],ny=p[j+4],nz=p[j+5];x=p[j]+nx*.0008;y=Math.max(.0001,p[j+1]+ny*.0008);z=p[j+2]+nz*.0008;
  const sun=nx*dir.x+ny*dir.y+nz*dir.z;
  if(sun>0&&shoot(dir.x,dir.y,dir.z,0)<0)first[2*i]=sun;
  // Orthogonal basis about the normal and a Fibonacci disc.
  const k=Math.abs(ny)>.99?Math.hypot(nx,ny):Math.hypot(nx,nz);
  const ax=(Math.abs(ny)>.99?ny:nz)/k,ay=Math.abs(ny)>.99?-nx/k:0,az=Math.abs(ny)>.99?0:-nx/k;
  const bx=ny*az-nz*ay,by=nz*ax-nx*az,bz=nx*ay-ny*ax;
  const phi=(Math.sin(x*79+z*129+y*87)*1627)%6.28;let open=0;
  for(let m=0;m<N;m++){
   const q=(m+.5)/N,a=phi+m*2.39996323,U=Math.sqrt(q)*Math.cos(a),V=Math.sqrt(q)*Math.sin(a),D=Math.sqrt(1-q);
   const u=nx*D+ax*U+bx*V,v=ny*D+ay*U+by*V,w=nz*D+az*U+bz*V;
   const h=shoot(u,v,w,(i*.438113+m*.75487766)%1);links[i*N+m]=h;
   if(h<0&&u<0&&x>opening.x-.1)open+=.8+.4*Math.max(0,v);
  }
  first[i*2+1]=open/N;
 }
}
