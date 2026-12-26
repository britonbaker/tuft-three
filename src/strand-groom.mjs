// Presets, where strands grow, their
// groomed shape and dye, and the colliders around them. Nothing here draws.
import * as THREE from 'three';
import {yarnFibres} from './fibres.mjs';
import {ropeStyles} from './rope-styles.mjs';
import {resolvePasses,surveyRoots,passAt,ageDye} from './passes.mjs';

export const SPHERES=16,BOXES=32,CONTACTS=1024;
const TAU=2*Math.PI;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

// Lengths and spacing in metres. density is strands per square metre.
export const strandPresets=Object.freeze({
 // Cut pile, two legs a stitch in rows, short, dense and upright, sheared flat.
 plush:{look:'rope',style:'pile',layout:'rows',length:.013,spacing:.0031,legs:1,radius:.0016,segments:6,stiffness:.9,lift:1,clump:.05,fibre:'acrylic',damping:.08,vary:.03,girth:.2},
 // Long pile that falls over on itself.
 shag:{look:'rope',style:'yarn',layout:'rows',length:.04,spacing:.0047,legs:2,radius:.00145,segments:8,stiffness:.8,lift:.76,clump:.5,fibre:'wool',damping:.05,friction:.9,pressure:.2,contact:0,vary:.12,curl:.0016,curlLength:.02,girth:.14},
 // Locs: matted, each with its own lumps, turns and wraps. They touch.
 locs:{look:'rope',style:'loc',layout:'scatter',length:.25,density:7000,radius:.0046,segments:20,stiffness:.25,lift:.42,clump:0,damping:.012,rate:240,steps:8,vary:.2,root:.014,curl:.004,curlLength:.12,girth:.24,color:'#3b2d26'},
 // Box braids. For parted hair give one root per scalp section.
 braids:{look:'rope',style:'braid',layout:'scatter',length:.26,density:3900,radius:.0056,segments:24,stiffness:.21,lift:.38,clump:0,damping:.012,rate:240,steps:8,vary:.12,root:.012,curl:.002,curlLength:.12,girth:.08,color:'#40261c'},
 // Two-strand twists.
 twists:{look:'rope',style:'twist',layout:'scatter',length:.21,density:7600,radius:.0044,segments:20,stiffness:.18,lift:.38,clump:0,damping:.012,rate:240,steps:8,vary:.14,root:.012,curl:.003,curlLength:.1,girth:.12,color:'#2b1d17'},
 // Big sculpted locs, for a drawn character.
 chunky:{look:'rope',style:'chunky',layout:'scatter',length:.25,density:2100,radius:.0098,segments:18,stiffness:.28,lift:.55,clump:0,damping:.012,rate:240,steps:8,vary:.2,root:.02,curl:.008,curlLength:.16,girth:.2,color:'#8a1f3a'},
 fur:{look:'hair',layout:'scatter',length:.022,density:2.2e5,radius:.00009,segments:8,stiffness:.55,lift:.45,clump:.35,damping:.04,vary:.12,root:.004},
 hair:{look:'hair',layout:'scatter',length:.2,density:4.5e5,radius:.00008,segments:16,stiffness:.14,lift:.3,clump:.4,damping:.025,vary:.1,root:.012,crowd:2.5,pressure:.6,contact:4,memory:0}
});

function mulberry(seed){
 return ()=>{
  seed=seed+0x6D2B79F5|0;
  let t=Math.imul(seed^seed>>>15,1|seed);
  t=t+Math.imul(t^t>>>7,61|t)^t;
  return ((t^t>>>14)>>>0)/4294967296;
 };
}
const hashOf=(i,j,k)=>{let h=Math.imul(i,73856093)^Math.imul(j,19349663)^Math.imul(k,83492791);h=Math.imul(h^h>>>13,0x5bd1e995);return ((h^h>>>15)>>>0)/4294967296};
const hash2=hashOf;

// ---------------------------------------------------------------- growing
// Triangles of the surface in groom space: the surface's own frame without
// its scale, so a scaled mesh still gets strands at the asked spacing.
function triangles(geometry,toGroom){
 const g=geometry.index?geometry.toNonIndexed():geometry.clone();
 if(!g.attributes.normal)g.computeVertexNormals();
 const P=g.attributes.position,N=g.attributes.normal,U=g.attributes.uv;
 const nm=new THREE.Matrix3().getNormalMatrix(toGroom),tris=[],v=new THREE.Vector3();
 for(let i=0;i+2<P.count;i+=3){
  const t={p:[],n:[],uv:U?[]:null};
  for(let k=0;k<3;k++){
   t.p.push(v.fromBufferAttribute(P,i+k).applyMatrix4(toGroom).toArray());
   t.n.push(v.fromBufferAttribute(N,i+k).applyMatrix3(nm).normalize().toArray());
   if(U)t.uv.push([U.getX(i+k),U.getY(i+k)]);
  }
  const [a,b,c]=t.p,e1=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],e2=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];
  const cr=[e1[1]*e2[2]-e1[2]*e2[1],e1[2]*e2[0]-e1[0]*e2[2],e1[0]*e2[1]-e1[1]*e2[0]];
  t.area=.5*Math.hypot(...cr);
  if(!(t.area>1e-14))continue;
  t.e1=e1;t.e2=e2;
  if(U){
   const [u0,u1,u2]=t.uv,du1=u1[0]-u0[0],dv1=u1[1]-u0[1],du2=u2[0]-u0[0],dv2=u2[1]-u0[1],det=du1*dv2-du2*dv1;
   if(Math.abs(det)>1e-14){
    t.det=det;t.du=[0,1,2].map(k=>(e1[k]*dv2-e2[k]*dv1)/det);t.dv=[0,1,2].map(k=>(e2[k]*du1-e1[k]*du2)/det);
   }
  }
  tris.push(t);
 }
 g.dispose();
 return tris;
}
// A point of a triangle from barycentric weights.
function blend([a,b,c],l1,l2){const l0=1-l1-l2;return [l0*a[0]+l1*b[0]+l2*c[0],l0*a[1]+l1*b[1]+l2*c[1],l0*a[2]+l1*b[2]+l2*c[2]]}
function at(t,l1,l2){
 const l0=1-l1-l2,n=blend(t.n,l1,l2),nl=Math.hypot(n[0],n[1],n[2])||1;
 return {p:blend(t.p,l1,l2),n:[n[0]/nl,n[1]/nl,n[2]/nl],uv:t.uv?[l0*t.uv[0][0]+l1*t.uv[1][0]+l2*t.uv[2][0],l0*t.uv[0][1]+l1*t.uv[1][1]+l2*t.uv[2][1]]:null,
  tan:t.du?t.du.slice():t.e1.slice()};
}
// Stitches in rows along u, as a tufting gun leaves them. Needs uv in
// proportion to length; its scale is measured from the mesh.
// across: metres between rows, where it is not the stitch length. wander: how far rows weave, in rows.
// abreast: tufts a stitch makes, side by side in the row and askew, a little closer to each other than to the next row's.
function rowRoots(tris,spacing,legs,rnd,across=spacing,wander=0,abreast=1,lot=0){
 // lot: another rug of the same design, tufted by the same hands on another day.
 const hash2=lot?(i,j,k)=>hashOf(i+1009*lot,j-613*lot,k):hashOf;
 let su=0,sv=0,w=0;
 for(const t of tris)if(t.du){su+=Math.hypot(...t.du)*t.area;sv+=Math.hypot(...t.dv)*t.area;w+=t.area}
 if(!w)throw RangeError('Rows need a surface with uv coordinates. Use layout scatter');
 su/=w;sv/=w;
 const ease=t=>t*t*(3-2*t),weave=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=ease(x-i),v=ease(y-j);return 2*((hash2(i,j,3)*(1-u)+hash2(i+1,j,3)*u)*(1-v)+(hash2(i,j+1,3)*(1-u)+hash2(i+1,j+1,3)*u)*v)-1};
 const Du=spacing/su,Dv=across/sv,roots=[],seen=new Set();
 for(const t of tris){
  if(!t.du)continue;
  const us=t.uv.map(q=>q[0]),vs=t.uv.map(q=>q[1]);
  const i0=Math.ceil(Math.min(...us)/Du-1),i1=Math.floor(Math.max(...us)/Du),j0=Math.ceil(Math.min(...vs)/Dv-1),j1=Math.floor(Math.max(...vs)/Dv);
  const [u0,v0]=t.uv[0],du1=t.uv[1][0]-u0,dv1=t.uv[1][1]-v0,du2=t.uv[2][0]-u0,dv2=t.uv[2][1]-v0;
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){
   const key=i+','+j;
   if(seen.has(key))continue;
   // The gun wanders a little along and across its line.
   const u=(i+.5+.22*(hash2(i,j,1)-.5))*Du,v=(j+.5+.3*spacing/across*(hash2(i,j,2)-.5)+(wander?wander*(weave(i/6,j/2.2)+.5*weave(i/2.6+40,j*.7)):0))*Dv;
   const a=u-u0,b=v-v0,l1=(a*dv2-du2*b)/t.det,l2=(du1*b-a*dv1)/t.det;
   if(l1<-1e-9||l2<-1e-9||l1+l2>1+1e-9)continue;
   seen.add(key);
   const r=at(t,l1,l2);
   if(legs===2)for(const side of [-1,1]){
    const tl=Math.hypot(...r.tan)||1;
    roots.push({...r,p:r.p.map((x,k)=>x+side*.24*spacing*r.tan[k]/tl),side,stitch:[i,j]});
   }else if(abreast>1){
    const tl=Math.hypot(...r.tan)||1,T=r.tan.map(x=>x/tl),B=[r.n[1]*T[2]-r.n[2]*T[1],r.n[2]*T[0]-r.n[0]*T[2],r.n[0]*T[1]-r.n[1]*T[0]],a=1.3+1.3*(hash2(i,j,5)-.5),c=Math.cos(a),s=Math.sin(a);
    for(let q=0;q<abreast;q++){const o=((q+.5)/abreast-.5)*across*(.88+.14*hash2(i,j,6+q)),g=.24*spacing*(hash2(i,j,16+q)-.5);roots.push({...r,p:r.p.map((x,k)=>x+(o*c+g)*T[k]+o*s*B[k]),uv:[r.uv[0]+(o*c+g)/su,r.uv[1]+o*s/sv],side:0,stitch:[i*abreast+q,j]})}
   }else roots.push({...r,side:0,stitch:[i,j]});
  }
 }
 return roots;
}
// Lines the gun ran before it filled in: these stitches come first and rows give way to them.
function linedRoots(tris,places,rows,spacing){
 const cell=spacing,kept=new Map(),key=(x,y,z)=>((x+65536)*131072+y+65536)*131072+z+65536,out=[];
 const near=(p,r)=>{const c=p.map(x=>Math.floor(x/cell));for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++)for(const q of kept.get(key(c[0]+x,c[1]+y,c[2]+z))??[])if((q[0]-p[0])**2+(q[1]-p[1])**2+(q[2]-p[2])**2<r*r)return true;return false};
 const keep=r=>{const k=key(...r.p.map(x=>Math.floor(x/cell)));if(!kept.has(k))kept.set(k,[]);kept.get(k).push(r.p);out.push(r)};
 for(const r of givenRoots(tris,places))if(!near(r.p,.72*spacing)){r.stitch=[Math.round(r.p[0]/spacing),Math.round(r.p[1]/spacing)];r.side=0;keep(r)}
 return out.concat(rows.filter(r=>!near(r.p,.66*spacing)));
}
// Even scatter by dart throwing: no two roots closer than most of the
// average spacing, so fur and hair have no bald patches or clots.
function scatterRoots(tris,count,rnd){
 let total=0;
 const cum=tris.map(t=>total+=t.area);
 const r=.72*Math.sqrt(total/count),cell=r,roots=[];
 // Kept roots by cell, each chained to the one before it in the same slot.
 const mask=(1<<Math.min(22,Math.max(8,Math.ceil(Math.log2(count))+1)))-1,head=new Int32Array(mask+1).fill(-1),next=[],placed=[];
 const slot=(x,y,z)=>{const h=Math.imul(x,73856093)^Math.imul(y,19349663)^Math.imul(z,83492791);return (h^h>>>15)&mask};
 const near=p=>{
  const cx=Math.floor(p[0]/cell),cy=Math.floor(p[1]/cell),cz=Math.floor(p[2]/cell);
  for(let x=cx-1;x<=cx+1;x++)for(let y=cy-1;y<=cy+1;y++)for(let z=cz-1;z<=cz+1;z++){
   for(let e=head[slot(x,y,z)];e>=0;e=next[e]){const a=placed[3*e]-p[0],b=placed[3*e+1]-p[1],c=placed[3*e+2]-p[2];if(a**2+b**2+c**2<r*r)return true}
  }
  return false;
 };
 const dart=count<=4e5;
 for(let tries=0;roots.length<count&&tries<30*count;tries++){
  const x=rnd()*total;
  let lo=0,hi=cum.length-1;
  while(lo<hi){const m=lo+hi>>1;if(cum[m]<x)lo=m+1;else hi=m}
  const t=tris[lo];
  let a=rnd(),b=rnd();
  if(a+b>1){a=1-a;b=1-b}
  // Most darts miss late on: find the place first, the rest only if it stays.
  const w=blend(t.p,a,b);
  if(dart&&near(w))continue;
  const q=at(t,a,b),k=slot(Math.floor(w[0]/cell),Math.floor(w[1]/cell),Math.floor(w[2]/cell));
  next.push(head[k]);head[k]=roots.length;placed.push(w[0],w[1],w[2]);
  roots.push({...q,side:0});
 }
 return roots;
}

const V=(a)=>new THREE.Vector3(...a);
// Roots at places the caller chose, each put on the nearest triangle. Places that say which way is out (p and n, tan too if it
// matters) are taken as they are: a caller who knows the shape spares the search, which is long for hundreds of thousands.
function givenRoots(tris,places){
 if(places[0]?.n)return places.map((r,from)=>({uv:null,tan:[r.n[1],r.n[2],r.n[0]],...r,side:0,from}));
 const T=new THREE.Triangle(),q=new THREE.Vector3(),w=new THREE.Vector3(),ball=tris.map(t=>{const c=[0,1,2].map(k=>(t.p[0][k]+t.p[1][k]+t.p[2][k])/3);return [c,Math.max(...t.p.map(p=>Math.hypot(p[0]-c[0],p[1]-c[1],p[2]-c[2])))]});
 return places.map((place,from)=>{
  const p=place.toArray?place.clone():V(place);let far=Infinity,best=null;
  tris.forEach((t,i)=>{
   const [c,r]=ball[i];if(Math.hypot(p.x-c[0],p.y-c[1],p.z-c[2])-r>far)return;
   T.set(V(t.p[0]),V(t.p[1]),V(t.p[2]));T.closestPointToPoint(p,q);const d=q.distanceTo(p);
   if(d<far){far=d;T.getBarycoord(q,w);best=[t,w.y,w.z]}
  });
  return {...at(...best),side:0,from};
 });
}
// The groomed shape of one strand: out along the normal, laid toward the
// comb as lift falls, leaning, curling and gathered into clumps.
function groomStrand(root,o,down,rnd,clumpAt,change){
 const n=V(root.n),S=o.segments,lift=o.lift*(1-change.lay),clump=Math.min(1,o.clump+change.clump);
 let t=V(root.tan);t.addScaledVector(n,-t.dot(n));
 if(t.lengthSq()<1e-12)t.set(n.y,n.z,n.x).addScaledVector(n,-(n.y*n.x+n.z*n.y+n.x*n.z));
 t.normalize();
 const b=new THREE.Vector3().crossVectors(n,t);
 let comb;
 if(typeof o.comb==='function'){comb=V(o.comb(root));comb.addScaledVector(n,-comb.dot(n))}
 else if(o.comb==='down'||(o.comb===undefined&&o.look!=='yarn'&&o.layout!=='rows'))comb=down.clone().addScaledVector(n,-down.dot(n));
 else if(o.comb&&o.comb!=='random')comb=V(Array.isArray(o.comb)?o.comb:[o.comb.x,o.comb.y,o.comb.z]).addScaledVector(n,-V(Array.isArray(o.comb)?o.comb:[o.comb.x,o.comb.y,o.comb.z]).dot(n));
 if(!comb||comb.lengthSq()<.04){const a=TAU*rnd();comb=t.clone().multiplyScalar(Math.cos(a)).addScaledVector(b,Math.sin(a))}
 comb.normalize();
 // What has combed it since: a vacuum, feet, age.
 if(change.comb){const by=change.comb.clone().addScaledVector(n,-change.comb.dot(n)),k=Math.min(1,by.length()*1.6);if(k>1e-4)comb.lerp(by.normalize(),k).normalize()}
 const len=o.length*(1+o.vary*(2*rnd()-1))*change.length,L=len/S;
 // Each leg of a stitch opens away from its pair; any strand leans a little.
 const a=TAU*rnd(),wander=t.clone().multiplyScalar(Math.cos(a)).addScaledVector(b,Math.sin(a));
 const lean=root.side?t.clone().multiplyScalar(root.side*(.02+.1*rnd())*o.spacing/len).addScaledVector(b,(root.side*.25+(rnd()-.5)*.24)*o.spacing/len)
  :wander.multiplyScalar((o.lean??.12)*rnd());
 const pts=[V(root.p)],dir=new THREE.Vector3(),held=new Float32Array(S+1);
 const curlPhase=TAU*rnd(),curlTurns=o.curl>0?o.curlTurns??len/(o.curlLength??.03):0;
 for(let k=1;k<=S;k++){
  // Dressed along a way of its own, and held there: tied, pinned, tucked.
  const way=change.path?.(pts[k-1],(k-1)*L,L);
  if(way){dir.set(way[0],way[1],way[2]).normalize();held[k]=way[3]??1;pts.push(pts[k-1].clone().addScaledVector(dir,L));continue}
  const u=(k-.5)/S,th=(1-lift)*.5*Math.PI*(.28+.72*Math.sqrt(u));
  dir.copy(n).multiplyScalar(Math.cos(th)).addScaledVector(comb,Math.sin(th)).addScaledVector(lean,1.5*Math.sqrt(u)).normalize();
  pts.push(pts[k-1].clone().addScaledVector(dir,L));
 }
 // Curls and clumps move points sideways. Then every segment is put back to
 // its length from the root out.
 if(curlTurns>0||clump>0){
  const cc=clump>0?clumpAt(root.p):null;
  for(let k=1;k<=S;k++){
   const u=k/S,p=pts[k];
   if(curlTurns>0){
    const ph=curlPhase+TAU*curlTurns*u,r=o.curl*Math.min(1,4*u)*(1-.75*held[k]);
    const e1=t,e2=b;
    p.addScaledVector(e1,r*Math.cos(ph)).addScaledVector(e2,r*Math.sin(ph));
   }
   if(cc){
    const toward=cc.clone().sub(V(root.p));toward.addScaledVector(n,-toward.dot(n));
    p.addScaledVector(toward,.8*clump*u**1.5);
   }
  }
  for(let k=1;k<=S;k++){const d=pts[k].clone().sub(pts[k-1]).normalize();pts[k].copy(pts[k-1]).addScaledVector(d,L)}
 }
 return {pts,L,len,tan:t,held};
}
function clumps(size,seed){
 return p=>{
  const cx=Math.floor(p[0]/size),cy=Math.floor(p[1]/size),cz=Math.floor(p[2]/size);
  let best=null,bd=Infinity;
  for(let x=cx-1;x<=cx+1;x++)for(let y=cy-1;y<=cy+1;y++)for(let z=cz-1;z<=cz+1;z++){
   const c=[(x+.1+.8*hash2(x,y,z+seed))*size,(y+.1+.8*hash2(x+seed,y,z))*size,(z+.1+.8*hash2(x,y+seed,z))*size];
   const d=(c[0]-p[0])**2+(c[1]-p[1])**2+(c[2]-p[2])**2;
   if(d<bd){bd=d;best=c}
  }
  return V(best);
 };
}

// ---------------------------------------------------------------- module
let empty;
const noField=()=>{
 if(!empty){empty=new THREE.Data3DTexture(new Float32Array([1]),1,1,1);empty.format=THREE.RedFormat;empty.type=THREE.FloatType;empty.needsUpdate=true}
 return empty;
};
// Bake a shape for strands to collide with. distance(x,y,z) is below 0
// inside, in the object's own frame; box holds the shape with some room.
export function strandField(object,distance,box,cells=64){
 const size=box.getSize(new THREE.Vector3()),data=new Uint16Array(cells**3),e=5e-4,at=(k,a)=>box.min[a]+(k+.5)/cells*size[a];
 for(let k=0,n=0;k<cells;k++)for(let j=0;j<cells;j++)for(let i=0;i<cells;i++,n++){
  const x=at(i,'x'),y=at(j,'y'),z=at(k,'z'),d=distance(x,y,z);
  // Any formula with the right zero will do: its slope gives the scale.
  const g=Math.hypot(distance(x+e,y,z)-distance(x-e,y,z),distance(x,y+e,z)-distance(x,y-e,z),distance(x,y,z+e)-distance(x,y,z-e))/(2*e);
  data[n]=THREE.DataUtils.toHalfFloat(clamp(d/clamp(g,.3,3),-1,1));
 }
 const texture=new THREE.Data3DTexture(data,cells,cells,cells);
 texture.format=THREE.RedFormat;texture.type=THREE.HalfFloatType;texture.minFilter=texture.magFilter=THREE.LinearFilter;texture.needsUpdate=true;
 const unit=new THREE.Matrix4().makeScale(1/size.x,1/size.y,1/size.z).multiply(new THREE.Matrix4().makeTranslation(-box.min.x,-box.min.y,-box.min.z));
 return {type:'field',object,texture,unit,dispose(){texture.dispose()}};
}
// Everything known about a groom before a shader runs. rest: place and segment
// length of every point, dye at the root. aux: how far it turns back, how
// firmly it is held, thickness. wide: points in a row of a texture, 0 for one
// long list, strand after strand.
// grown: what a worker made of the same options with grownElsewhere() below. Then nothing is grown here.
export function prepare(options={},wide=0){
 const preset=strandPresets[options.preset??'plush'];
 if(!preset)throw RangeError('Unknown preset. Use '+Object.keys(strandPresets).join(', '));
 const o={collide:true,gravity:9.81,rate:120,steps:4,colliders:[],floor:null,seed:1,inertia:1,pressure:.3,memory:.9,drag:.06,contact:1,sleep:3,ftl:.9,friction:.55,
  clumpSize:.0085,unit:1,auto:true,shadows:true,maxStrands:4e5,...preset,...options};
 const surface=o.surface;
 if(!surface?.isMesh||!surface.geometry?.attributes?.position)throw TypeError('Pass the mesh to grow strands on as surface');
 for(const k of ['length','radius','segments','stiffness','lift'])if(!Number.isFinite(o[k]))throw RangeError('Expected a finite '+k);
 if(o.length<=0||o.radius<=0||!Number.isInteger(o.segments)||o.segments<2||o.segments>48)throw RangeError('Use a positive length and radius and 2 to 48 segments');
 if(!['yarn','rope','hair'].includes(o.look))throw RangeError('Use the yarn, rope or hair look');
 if(o.look==='rope'&&!ropeStyles[o.style??='loc'])throw RangeError('Unknown style. Use '+Object.keys(ropeStyles).join(', '));
 if((o.fibre||o.look==='yarn')&&!yarnFibres[o.fibre])throw RangeError('Unknown fibre');
 if(!(o.unit>0))throw RangeError('unit is how many scene units a metre is');
 if(o.unit!==1&&o.look==='yarn')throw RangeError('The yarn look needs a scene in metres. Use the rope look');
 const U1=o.unit,rnd=mulberry(o.seed*7919+13);

 // Groom space follows the surface: its position and turn, not its scale.
 // It is always in metres; unit takes it to the scene's own units.
 surface.updateWorldMatrix(true,false);
 const pos0=new THREE.Vector3(),quat0=new THREE.Quaternion(),scl0=new THREE.Vector3();
 surface.matrixWorld.decompose(pos0,quat0,scl0);
 const frame=new THREE.Matrix4().compose(pos0,quat0,new THREE.Vector3(U1,U1,U1));
 const toGroom=frame.clone().invert().multiply(surface.matrixWorld);
 if(o.grown)return lay(o.grown);
 const tris=triangles(surface.geometry,toGroom);
 const area=tris.reduce((a,t)=>a+t.area,0);
 let roots;
 if(o.layout==='rows'){
  if(!(o.spacing>0))throw RangeError('Rows need a positive spacing');
  roots=rowRoots(tris,o.spacing,o.legs===2?2:1,rnd,o.across,o.wander,o.abreast,o.lot);
  const lines=typeof o.lines==='function'?o.lines():o.lines;if(lines?.length)roots=linedRoots(tris,lines,roots,o.spacing);
 }else if(o.roots){
  roots=givenRoots(tris,o.roots);
  o.spacing=o.spacing??Math.sqrt(area/Math.max(1,roots.length));
 }else{
  const count=Math.round(o.count??(o.density??1e5)*area);
  if(!(count>=1))throw RangeError('Expected at least one strand');
  o.spacing=o.spacing??Math.sqrt(area/count);
  roots=scatterRoots(tris,Math.min(count,o.maxStrands),rnd);
 }
 if(o.where)roots=roots.filter(o.where);
 if(!roots.length)throw RangeError('No strands fit on this surface');
 if(roots.length>o.maxStrands)throw RangeError(roots.length+' strands is over maxStrands ('+o.maxStrands+'). Widen the spacing or raise maxStrands');
 // Random order: any first part of the strands is an even sample of all.
 for(let i=roots.length-1;i>0;i--){const k=Math.floor(rnd()*(i+1));[roots[i],roots[k]]=[roots[k],roots[i]]}

 const N=roots.length,S=o.segments,P=S+1,K=wide?Math.floor(wide/P):N,W=K*P,H=Math.ceil(N/K);
 if(wide&&H>16384)throw RangeError('Too many strands for one texture');
 const down=new THREE.Vector3(0,-1,0).applyQuaternion(quat0.clone().invert());
 const clumpAt=clumps(o.clumpSize,o.seed);
 // Few and thick: strands touch each other themselves, not through the grid,
 // and move as elastic rods.
 const touch=o.look==='rope'&&N<=CONTACTS&&o.touch!==false,rod=o.rod??touch;
 const rest=new Float32Array(W*H*4),aux=new Float32Array(W*H*4),tint=new THREE.Color();
 const shapes=[],widths=new Float32Array(N),bound=new THREE.Box3();
 // stiffness 1 droops 0.05 rad when held level, 0 droops 30 rad (hangs).
 const sag=L=>Math.max(1e-6,o.gravity)/(o.rate*o.rate)/L,dyeOf=typeof o.color==='function'?o.color:null;
 const survey=surveyRoots(roots,down),groomSeed=o.seed*104729+7;
 let passes=resolvePasses(o),longest=0;
 // Groom and dye every strand. The same seed gives each its own lean and
 // curl again, so a pass can be dialled without the rest of the pile moving.
 function comb(){
  const rnd=mulberry(groomSeed),pack=x=>Math.round(255*Math.sqrt(clamp(x,0,1)));
  for(let s=0;s<N;s++){
   const r=roots[s],change=passAt(survey,passes,r,s,o.seed);
   // The caller's own cut and styling, root by root.
   const own=o.shape?.(r,s);
   if(own){change.length*=own.length??1;change.stiffness*=own.stiffness??1;change.lay=1-(1-change.lay)*(1-clamp(own.lay??0,0,1));change.path=own.path;change.bare=own.bare}
   const g=groomStrand(r,o,down,rnd,clumpAt,change),base=4*((Math.floor(s/K))*W+(s%K)*P);
   const droop=.05*600**(1-clamp(o.stiffness*change.stiffness,0,1));
   longest=Math.max(longest,g.len/change.length);
   tint.set(dyeOf?dyeOf(r,s):o.color??(o.fibre?yarnFibres[o.fibre].color:'#4a3426'));
   ageDye(tint,change);
   for(let k=0;k<P;k++){
    const p=g.pts[k],i=base+4*k,u=k/S;
    rest[i]=p.x;rest[i+1]=p.y;rest[i+2]=p.z;
    rest[i+3]=k?g.L:pack(tint.r)+256*pack(tint.g)+65536*pack(tint.b);
    bound.expandByPoint(p);
    if(k===0){aux[i]=g.tan.x;aux[i+1]=g.tan.y;aux[i+2]=g.tan.z;aux[i+3]=1+(o.girth?o.girth*(rnd()+rnd()+rnd()-1.5)/.75:0);widths[s]=o.radius*aux[i+3];continue}
    // How far each segment turns toward its groomed direction in one step.
    // Gravity tips a segment by sag of its length a step; held out level the
    // strand would droop by droop radians, most of it near the root where
    // the most weight hangs.
    const give=droop/(S*sag(g.L))*3*(1-u+.5/S)**2;
    // Near a hair's root the follicle holds it at its angle.
    aux[i]=Math.max(.97*g.held[k],k*g.L<=(o.root??0)+1e-9?Math.max(.92,1/(1+give)):1/(1+give));
    aux[i+1]=clamp(.2*o.stiffness**2*(1-u)**2,0,.5);
    // A rod's bend instead: the weight beyond a joint against that droop.
    if(rod){
     const bend=droop/S*(3*(1-u+.5/S)**2+(o.limp??.4)),load=(S-k+1)*Math.max(1e-6,o.gravity)/(o.rate*o.rate);
     aux[i]=load/g.L/Math.max(1e-4,bend)*Math.max(1+40*g.held[k],k*g.L<=(o.root??0)+1e-9?12:1);if(touch)aux[i+1]=0;
    }
    // Worn, and in 31 steps above that how bare its side is: WebGPU draws the fibres there.
    if(k===3)aux[i+3]=Math.min(1,change.wear)+(wide?0:2*Math.round(31*clamp(change.bare??0,0,1)));
   }
   shapes[s]=g.pts.map(p=>[p.x,p.y,p.z]);
  }
 }
 comb();
 const reach=longest+o.radius*2;
 const rootSphere=new THREE.Box3().setFromPoints(roots.map(r=>V(r.p))).getBoundingSphere(new THREE.Sphere());
 bound.expandByScalar(reach);
 return {o,U1,surface,frame,roots,N,S,P,K,W,H,touch,rod,rest,aux,shapes,widths,bound,reach,rootSphere,...cells(bound),
  get longest(){return longest},get passes(){return passes},
  dial(change={}){
   for(const k in change)if(!(k in passes))throw RangeError('Unknown pass '+k+'. Use '+Object.keys(passes).join(', '));
   const next={...passes};
   for(const k in change)next[k]=typeof change[k]==='object'&&change[k]?{...passes[k],...change[k]}:{...passes[k],amount:+change[k]};
   passes=resolvePasses(next);comb();
  }};
 // Grown already. Only when it is groomed anew does this side need to know how, and then it grows its own.
 function lay(g){
  const {N,rest,aux,widths,longest,reach}=g,S=o.segments,P=S+1,bound=new THREE.Box3(V(g.bound.slice(0,3)),V(g.bound.slice(3))),roots=Array.from({length:N},(_,i)=>({p:[g.roots[3*i],g.roots[3*i+1],g.roots[3*i+2]],from:g.from[i]}));let own=null;
  return {o,U1,surface,frame,roots,N,S,P,K:N,W:N*P,H:1,touch:false,rod:false,rest,aux,shapes:[],widths,bound,reach,longest,level:g.level,rootSphere:new THREE.Sphere(V(g.sphere),g.sphere[3]),...cells(bound),
   get passes(){return own?.passes??resolvePasses(o)},
   dial(change={}){const fresh=!own;own??=prepare({...options,grown:null},wide);if(!fresh||Object.keys(change).length)own.dial(change);rest.set(own.rest);aux.set(own.aux)}};
 }

 // The density grid covers everything any strand can reach.
 function cells(bound){
 const size=bound.getSize(new THREE.Vector3()),budget=o.voxels??(1<<21);
 // Hair: a voxel about a fourteenth of the length, but no coarser than 15 mm,
 // or long hair packs into lumps a voxel wide.
 const voxel=Math.max(o.voxel??(o.look==='yarn'?1.2*o.radius:o.look==='rope'?Math.max(1.6*o.radius,.9*o.length/o.segments):Math.max(.0025,Math.min(o.length/14,.015))),Math.cbrt(size.x*size.y*size.z/budget));
 const dim=new THREE.Vector3(Math.max(2,Math.ceil(size.x/voxel)),Math.max(2,Math.ceil(size.y/voxel)),Math.max(2,Math.ceil(size.z/voxel)));
 const origin=bound.min.clone().sub(dim.clone().multiplyScalar(voxel).sub(size).multiplyScalar(.5));
 return {voxel,dim,origin};
 }
}
// The crowd at every free point: the same sum the shader makes.
export function crowdOf({N,P,dim,origin,voxel},points,stride=4){
 const cells=dim.x*dim.y*dim.z,g=new Float32Array(cells),X=dim.x,XY=dim.x*dim.y,inv=1/voxel,out=new Float32Array(N*P);
 const visit=(i,f)=>{
  const x=(points[i*stride]-origin.x)*inv-.5,y=(points[i*stride+1]-origin.y)*inv-.5,z=(points[i*stride+2]-origin.z)*inv-.5,bx=Math.floor(x),by=Math.floor(y),bz=Math.floor(z);
  for(let k=0;k<8;k++){
   const a=k&1,b=k>>1&1,c=k>>2,ix=bx+a,iy=by+b,iz=bz+c;
   f(ix,iy,iz,(a?x-bx:1-x+bx)*(b?y-by:1-y+by)*(c?z-bz:1-z+bz));
  }
 };
 for(let i=0;i<N*P;i++)if(i%P)visit(i,(x,y,z,w)=>{if(x>=0&&y>=0&&z>=0&&x<dim.x&&y<dim.y&&z<dim.z)g[x+X*y+XY*z]+=w});
 for(let i=0;i<N*P;i++){let d=0;if(i%P)visit(i,(x,y,z,w)=>{d+=w*g[clamp(x,0,dim.x-1)+X*clamp(y,0,dim.y-1)+XY*clamp(z,0,dim.z-1)]});out[i]=i%P?d:-1}
 return out;
}
export const crowdLevel=G=>{const d=crowdOf(G,G.rest).filter(v=>v>0).sort();return Math.max(.05,d[Math.floor(.7*(d.length-1))]??1)};
// Growing a big pile takes seconds. A worker can do it: this is all the page needs to know of what it grew, in
// arrays that can be handed over. The same options with grown set to it then make the same strands at once.
export function grownElsewhere(options){
 const G=prepare(options,0);if(G.touch||G.rod)throw RangeError('Only piles can be grown elsewhere');
 const roots=new Float32Array(3*G.N),from=new Int32Array(G.N);G.roots.forEach((r,i)=>{roots.set(r.p,3*i);from[i]=r.from??-1});
 return {N:G.N,rest:G.rest,aux:G.aux,widths:G.widths,roots,from,longest:G.longest,reach:G.reach,bound:[...G.bound.min.toArray(),...G.bound.max.toArray()],sphere:[...G.rootSphere.center.toArray(),G.rootSphere.radius],level:crowdLevel(G)};
}
// Keep bounds for plain static collider geometry without writing into the
// caller's geometry. Respect an authored bounding box if it has one.
const localBounds=new WeakMap();
function colliderBounds(g){
 if(g.boundingBox)return g.boundingBox;
 const p=g.attributes.position,version=p.isInterleavedBufferAttribute?p.data.version:p.version;
 const saved=localBounds.get(g);
 if(saved?.p===p&&saved.version===version)return saved.box;
 const box=new THREE.Box3().setFromBufferAttribute(p);
 localBounds.set(g,{box,p,version});return box;
}
// Read the same world-space shapes for the simulation and the carpet lighting.
export function worldColliders(colliders){
 const tmpP=new THREE.Vector3(),tmpQ=new THREE.Quaternion(),tmpS=new THREE.Vector3(),scale=new THREE.Vector3();
 const sp=[],bx=[],fields=[];
 for(const c of colliders){
  if(c.isObject3D){
   let parent=c;while(parent?.visible)parent=parent.parent;
   if(parent)continue;
   c.updateWorldMatrix(true,false);c.matrixWorld.decompose(tmpP,tmpQ,tmpS);
   scale.set(Math.abs(tmpS.x),Math.abs(tmpS.y),Math.abs(tmpS.z));
   const g=c.geometry,p=g?.parameters??{};
   if(g?.type==='SphereGeometry')sp.push({object:c,c:tmpP.clone(),q:tmpQ.clone(),r:p.radius*Math.max(scale.x,scale.y,scale.z)});
   else if(g?.type==='BoxGeometry'||g?.type==='RoundedBoxGeometry')bx.push({object:c,c:tmpP.clone(),q:tmpQ.clone(),h:new THREE.Vector3(p.width*scale.x/2,p.height*scale.y/2,p.depth*scale.z/2),
    round:c.userData.round??(p.radius??0)*Math.min(scale.x,scale.y,scale.z)});
   else if(g?.attributes.position){
    const b=colliderBounds(g),ctr=b.getCenter(new THREE.Vector3()).multiply(tmpS).applyQuaternion(tmpQ).add(tmpP);
    bx.push({object:c,c:ctr,q:tmpQ.clone(),h:b.getSize(new THREE.Vector3()).multiply(scale).multiplyScalar(.5),round:c.userData.round??0});
   }
  }else if(c.type==='field'){
   c.object.updateWorldMatrix(true,false);
   fields.push({texture:c.texture,unit:c.unit,to:c.object.matrixWorld.clone()});
  }else if(c.type==='sphere')sp.push({c:V(c.center.toArray?c.center.toArray():c.center),q:c.quaternion?.clone(),r:c.radius});
  else if(c.type==='box')bx.push({c:V(c.center.toArray?c.center.toArray():c.center),q:c.quaternion?.clone?.()??new THREE.Quaternion(),
   h:c.half?V(c.half.toArray?c.half.toArray():c.half):V((c.size.toArray?c.size.toArray():c.size)).multiplyScalar(.5),round:c.round??0});
 }
 if(sp.length>SPHERES||bx.length>BOXES)throw RangeError('Use at most '+SPHERES+' spheres and '+BOXES+' boxes');
 if(fields.length>2)throw RangeError('Use at most 2 fields');
 return {sp,bx,fields};
}
// U holds uniforms the way three's materials do; the caller hands them on.
export function surroundings(scene,{o,U1,surface,frame,bound},group){
 const U={uSphere:{value:Array.from({length:SPHERES},()=>new THREE.Vector4())},uSphereVel:{value:Array.from({length:SPHERES},()=>new THREE.Vector3())},uSpheres:{value:0},
  uSphereSpin:{value:Array.from({length:SPHERES},()=>new THREE.Vector3())},
  uBoxC:{value:Array.from({length:BOXES},()=>new THREE.Vector3())},uBoxVel:{value:Array.from({length:BOXES},()=>new THREE.Vector3())},
  uBoxR:{value:Array.from({length:BOXES},()=>new THREE.Matrix3())},uBoxH:{value:Array.from({length:BOXES},()=>new THREE.Vector4())},uBoxes:{value:0},
  uFields:{value:0},tFieldA:{value:noField()},tFieldB:{value:noField()},uFieldIn:{value:[new THREE.Matrix4(),new THREE.Matrix4()]},uFieldWas:{value:[new THREE.Matrix4(),new THREE.Matrix4()]},
  uPlane:{value:new THREE.Vector4()},uThick:{value:o.thick??(o.look==='yarn'?.7*o.radius:o.look==='rope'?.85*o.radius:Math.max(3*o.radius,.0004))}};
 // Colliders: spheres, boxes (rounded with userData.round) and a floor.
 const now={spheres:[],boxes:[],fields:[]},then={spheres:[],boxes:[],fields:[]};
 const tmpP=new THREE.Vector3(),tmpQ=new THREE.Quaternion(),tmpS=new THREE.Vector3(),inv=new THREE.Matrix4(),invQ=new THREE.Quaternion();
 const groomFrame=new THREE.Matrix4(),lastFrame=new THREE.Matrix4().copy(frame),delta=new THREE.Matrix4();
 function gather(){
  const {sp,bx,fields}=worldColliders(o.colliders);
  for(const f of fields)f.to.premultiply(inv);
  // Into groom space.
  for(const s of sp){s.c.applyMatrix4(inv);s.q?.premultiply(invQ);s.r/=U1}
  for(const b of bx){b.c.applyMatrix4(inv);b.q.premultiply(invQ);b.h.divideScalar(U1);b.round/=U1}
  return {spheres:sp,boxes:bx,fields};
 }
 const m3=new THREE.Matrix3(),m4=new THREE.Matrix4();
 function setColliders(f,n){
  U.uSpheres.value=now.spheres.length;U.uBoxes.value=now.boxes.length;
  now.spheres.forEach((s,i)=>{
   const prior=then.spheres[i],was=prior&&prior.object===s.object?prior:s,c=tmpP.copy(was.c).lerp(s.c,f);
   U.uSphere.value[i].set(c.x,c.y,c.z,s.r);U.uSphereVel.value[i].copy(s.c).sub(was.c).multiplyScalar(1/n);
   // Arc length per step around the shortest rotation axis, in groom
   // space. At the bottom of a rolling sphere this cancels translation.
   const spin=U.uSphereSpin.value[i].set(0,0,0);
   if(was.q&&s.q&&was!==s){
    const dq=tmpQ.copy(was.q).invert().premultiply(s.q).normalize();
    spin.set(dq.x,dq.y,dq.z);
    const sn=spin.length();
    if(sn>1e-9)spin.multiplyScalar((dq.w<0?-2:2)*Math.atan2(sn,Math.abs(dq.w))*s.r/(sn*n));
    else spin.set(0,0,0);
   }
  });
  now.boxes.forEach((b,i)=>{
   const was=then.boxes[i]??b;
   U.uBoxC.value[i].copy(was.c).lerp(b.c,f);U.uBoxVel.value[i].copy(b.c).sub(was.c).multiplyScalar(1/n);
   U.uBoxR.value[i].setFromMatrix4(m4.makeRotationFromQuaternion(tmpQ.copy(was.q).slerp(b.q,f)));
   U.uBoxH.value[i].set(b.h.x,b.h.y,b.h.z,Math.min(b.round,b.h.x,b.h.y,b.h.z));
  });
  U.uFields.value=now.fields.length;
  now.fields.forEach((v,i)=>{
   const was=then.fields[i]??v,mid=a=>{const x=was.to.elements,y=v.to.elements,m=new THREE.Matrix4();for(let k=0;k<16;k++)m.elements[k]=x[k]+(y[k]-x[k])*a;return m};
   const here=mid(f),out=here.clone().invert();
   U[i?'tFieldB':'tFieldA'].value=v.texture;
   U.uFieldIn.value[i].multiplyMatrices(v.unit,out);
   U.uFieldWas.value[i].multiplyMatrices(mid(f-1/n),out);
  });
  const fl=o.floor;
  if(fl===null||fl===undefined)U.uPlane.value.set(0,0,0,0);
  else{const nrm=new THREE.Vector3(0,1,0).applyQuaternion(invQ),pt=new THREE.Vector3(0,fl,0).applyMatrix4(inv);U.uPlane.value.set(nrm.x,nrm.y,nrm.z,-nrm.dot(pt))}
 }

 // With inertia 0 strands go with their surface as one piece, so its moving wakes nobody.
 // Whether everything that could move the strands is where it was: the
 // surface, the pull of gravity and any collider within reach.
 let idle=0,scene_='';
 const near_=bound.clone().expandByScalar(.01),ballAt=new THREE.Sphere();
 function calm(f){
  const at=[...(o.inertia===0?[]:groomFrame.elements),o.gravity,o.floor??'',o.collide,o.colliders.length],r4=v=>Math.round(v*2e4);
  for(const s of f.spheres)if(near_.intersectsSphere(ballAt.set(s.c,s.r))){
   at.push(s.c.x,s.c.y,s.c.z,s.r);
   if(s.q)at.push(s.q.x,s.q.y,s.q.z,s.q.w);
  }
  for(const b of f.boxes)if(near_.intersectsSphere(ballAt.set(b.c,b.h.length())))at.push(b.c.x,b.c.y,b.c.z,b.q.x,b.q.y,b.q.z,b.q.w,b.h.x,b.h.y,b.h.z);
  for(const v of f.fields)at.push(...v.to.elements);
  const key=at.map(v=>typeof v==='number'?r4(v):v).join();
  const same=key===scene_;scene_=key;return same;
 }
 let acc=0;
 return {U,delta,invQ,setColliders,wake(){idle=0},
  // Move on by dt. How many steps to take, and whether the strands sleep.
  advance(dt){
  // The surface's frame now; strands keep their place in the world when it moves.
  surface.updateWorldMatrix(true,false);
  surface.matrixWorld.decompose(tmpP,tmpQ,tmpS);
  groomFrame.compose(tmpP,tmpQ,new THREE.Vector3(U1,U1,U1));
  inv.copy(groomFrame).invert();invQ.copy(tmpQ).invert();
  delta.copy(inv).multiply(lastFrame);
  if(o.inertia<1){const e=delta.elements,id=new THREE.Matrix4().elements;for(let i=0;i<16;i++)e[i]=id[i]+(e[i]-id[i])*o.inertia}
  group.matrix.copy(scene.matrixWorld).invert().multiply(groomFrame);group.updateMatrixWorld(true);
  // Nothing near has moved for a while: the strands sleep, still and free.
  const fresh=gather(),still=calm(fresh);
  idle=still?idle+dt:0;const asleep=o.sleep>0&&idle>o.sleep;
  acc+=dt;
  let n=asleep?0:Math.min(o.steps,Math.floor(acc*o.rate+1e-6));
  acc=asleep?0:n<o.steps?acc-n/o.rate:0;
  // What moved in a frame without a step is felt in the next one.
  if(n>0){
   then.spheres=now.spheres;then.boxes=now.boxes;then.fields=now.fields;
   // Colliders of the last frame, moved into this frame's groom space.
   const back=lastFrame.clone().premultiply(inv);
   const turn=new THREE.Quaternion().setFromRotationMatrix(back);
   then.spheres=then.spheres.map(s=>({...s,c:s.c.clone().applyMatrix4(back),q:s.q?.clone().premultiply(turn)}));
   then.boxes=then.boxes.map(b=>({...b,c:b.c.clone().applyMatrix4(back),q:b.q.clone().premultiply(turn)}));
   then.fields=then.fields.map(v=>({...v,to:v.to.clone().premultiply(back)}));
   now.spheres=fresh.spheres;now.boxes=fresh.boxes;now.fields=fresh.fields;
   lastFrame.copy(groomFrame);
  }
  return {n,asleep};
  }};
}
