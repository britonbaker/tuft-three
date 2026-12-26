// Wall to wall: a whole floor of strands in one call. One patch is grown, then laid again and again, dyed anew for
// each place and cut to the floor's outline.
import * as THREE from 'three';
import {addStrands} from './gpu/strands.mjs';
import {grownElsewhere} from './strand-groom.mjs';
import {pileOf,strandsOf} from './yarn-spec.mjs';

// The outline of everything on a mesh that faces up, as edges on the ground in the world: x and -z, in metres.
function outline(surface,unit){
 surface.updateWorldMatrix(true,false);
 const g=surface.geometry,P=g.attributes.position,I=g.index,n=I?I.count:P.count,edges=new Map(),a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3(),u=new THREE.Vector3(),v=new THREE.Vector3();
 const name=p=>Math.round(p.x/unit*2e3)+','+Math.round(p.z/unit*2e3);let low=Infinity,high=-Infinity;const flat=[];
 for(let i=0;i+2<n;i+=3){
  [a,b,c].forEach((p,k)=>p.fromBufferAttribute(P,I?I.getX(i+k):i+k).applyMatrix4(surface.matrixWorld));
  const up=u.subVectors(b,a).cross(v.subVectors(c,a));if(!(up.length()>1e-12)||up.normalize().y<.999)continue;
  flat.push([a.clone(),b.clone(),c.clone()]);
  for(const p of [a,b,c]){low=Math.min(low,p.y);high=Math.max(high,p.y)}
 }
 if(!flat.length)throw RangeError('Nothing on this mesh faces up. Pass the floor as surface');
 if((high-low)/unit>.01)throw RangeError('This floor is not level. Pass one storey at a time, or use addStrands');
 // An edge two triangles share is inside. What is left is the outline.
 for(const t of flat)for(let k=0;k<3;k++){const p=t[k],q=t[(k+1)%3],there=name(p)+' '+name(q),back=name(q)+' '+name(p);
  if(edges.has(back))edges.delete(back);else edges.set(there,[p.x/unit,-p.z/unit,q.x/unit,-q.z/unit])}
 return {edges:[...edges.values()],height:high};
}
const inside=(edges,x,y)=>{let i=false;for(const [ax,ay,bx,by] of edges)if(ay>y!==by>y&&x<(bx-ax)*(y-ay)/(by-ay)+ax)i=!i;return i};
// Whether an edge comes into a square.
function meets([ax,ay,bx,by],x0,y0,x1,y1){
 let from=0,to=1;const dx=bx-ax,dy=by-ay;
 for(const [d,lo,hi] of [[dx,x0-ax,x1-ax],[dy,y0-ay,y1-ay]]){
  if(Math.abs(d)<1e-12){if(lo>0||hi<0)return false;continue}
  const p=lo/d,q=hi/d;from=Math.max(from,Math.min(p,q));to=Math.min(to,Math.max(p,q));
 }
 return from<=to;
}
const hash=(i,j,k)=>{let h=Math.imul(i,374761393)+Math.imul(j,668265263)+Math.imul(k,2147483629)|0;h=Math.imul(h^h>>>13,1274126177);return ((h^h>>>16)>>>0)/4294967296};
const drift=(x,y,k)=>{const i=Math.floor(x),j=Math.floor(y),e=t=>t*t*(3-2*t),u=e(x-i),v=e(y-j);return 2*((hash(i,j,k)*(1-u)+hash(i+1,j,k)*u)*(1-v)+(hash(i,j+1,k)*(1-u)+hash(i+1,j+1,k)*u)*v)-1};

// surface: the floor. Any flat mesh, any outline. It stays where it is.
// yarn, stitch, mm: as for pileOf. Or a preset, and any option of addStrands.
// color: one, or a function of a place on the floor, x to the right and y away, in metres from its middle.
// most: strands in all. A floor that needs more gets a wider stitch of thicker yarn, and carpet.notes says so.
// uneven: how much one tuft's dye differs from the next. under: the colour of the backing.
export function addCarpet(scene,options={}){
 const {surface,yarn='reflect-wool',stitch=.0032,mm=13,color='#b9ab94',most=2e6,uneven=1,under='#2b2623',...rest}=options;
 if(!surface?.isMesh)throw TypeError('Pass the floor mesh as surface');
 const unit=rest.unit??1,{edges,height}=outline(surface,unit),notes=[];
 const xs=edges.flatMap(e=>[e[0],e[2]]),ys=edges.flatMap(e=>[e[1],e[3]]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),mx=(x0+x1)/2,my=(y0+y1)/2;
 const area=Math.abs(edges.reduce((s,[ax,ay,bx,by])=>s+ax*by-bx*ay,0))/2;
 const pile={segments:4,shadows:false,inertia:0,touch:false,rod:false,seed:3,...rest.preset?{}:strandsOf(pileOf({yarn,stitch,mm})),...rest};
 if(rest.preset)pile.spacing??=rest.preset==='shag'?.0047:rest.preset==='plush'?.0031:.006;
 const need=area/pile.spacing/(pile.across??pile.spacing)*(pile.legs??(rest.preset==='shag'?2:1)),wider=Math.max(1,Math.sqrt(need/most));
 if(wider>1){pile.radius=(pile.radius??.0015)*wider;pile.spacing*=wider;if(pile.across)pile.across*=wider;const n=v=>(Math.round(v/1e3)*1e3).toLocaleString('en-US');notes.push(`${n(need)} strands would cover this floor. The stitch is ${wider.toFixed(2)} times as wide to stay under ${n(most)}`)}
 // A patch is a whole number of stitches both ways, so the next one carries on its rows.
 const across=pile.across??pile.spacing,wide=Math.max(1,Math.round(.9*wider/pile.spacing))*pile.spacing,tall=Math.max(1,Math.round(.9*wider/across))*across;
 const patch=new THREE.Mesh(new THREE.PlaneGeometry(wide*unit,tall*unit));patch.rotation.x=-Math.PI/2;
 const tiles=[],todo=[];
 for(let i=Math.floor((x0-mx)/wide-.5);i<=(x1-mx)/wide+.5;i++)for(let j=Math.floor((y0-my)/tall-.5);j<=(y1-my)/tall+.5;j++){
  const x=mx+i*wide,y=my+j*tall,box=[x-wide/2,y-tall/2,x+wide/2,y+tall/2],cut=edges.filter(e=>meets(e,...box)).length>0;
  if(cut||inside(edges,x,y))todo.push({x,y,cut});
 }
 todo.sort((a,b)=>Math.hypot(a.x-mx,a.y-my)-Math.hypot(b.x-mx,b.y-my));
 // The backing, a hair above the floor.
 const cloth=new THREE.Mesh(surface.geometry,new THREE.MeshStandardMaterial({color:under,roughness:1}));cloth.name='Tuft • backing';cloth.receiveShadow=true;cloth.matrixAutoUpdate=false;
 scene.updateMatrixWorld();cloth.matrix.copy(scene.matrixWorld).invert().multiply(new THREE.Matrix4().makeTranslation(0,.0008*unit,0)).multiply(surface.matrixWorld);cloth.visible=false;scene.add(cloth);
 let grown=null,gone=false,shown=true,strands=0;const dye=new THREE.Color(),pack=c=>[c.r,c.g,c.b].reduce((a,v,k)=>a+Math.round(255*Math.sqrt(Math.min(1,Math.max(0,v))))*256**k,0);
 function lay({x,y,cut}){
  grown??=grownElsewhere({...pile,surface:patch,colliders:[],maxStrands:1e6,color:'#fff'});
  const P=pile.segments+1,R=grown.roots,keep=[];
  for(let i=0;i<grown.N;i++)if(!cut||inside(edges,x+R[3*i],y+R[3*i+1]))keep.push(i);
  if(!keep.length)return;
  const N=keep.length,all=N===grown.N,take=(from,n)=>{if(all)return from.slice();const out=new from.constructor(N*n);keep.forEach((i,k)=>out.set(from.subarray(i*n,(i+1)*n),k*n));return out};
  const g={...grown,N,rest:take(grown.rest,4*P),aux:take(grown.aux,4*P),widths:take(grown.widths,1),roots:take(R,3),from:take(grown.from,1)};
  for(let k=0;k<N;k++){
   const u=x-mx+g.roots[3*k],v=y-my+g.roots[3*k+1],a=Math.round(u*2e4),b=Math.round(v*2e4);dye.set(typeof color==='function'?color(u,v):color);
   if(uneven)dye.multiplyScalar(Math.exp(uneven*(.2*(hash(a,b,1)-.5)+.09*drift(u/.012,v/.012,2)+.05*drift(u/.16,v/.16,3))));
   g.rest[4*P*k+3]=pack(dye);
  }
  const spot=new THREE.Mesh(patch.geometry);spot.rotation.x=-Math.PI/2;spot.position.set(x*unit,height+.0008*unit,-y*unit);
  const tile=addStrands(scene,{...pile,surface:spot,grown:g,maxStrands:1e6});tile.visible=shown;tiles.push(tile);strands+=N;
 }
 // A patch at a time, so the page never stops for long.
 const ready=(async()=>{for(const t of todo){if(gone)return carpet;lay(t);await new Promise(r=>setTimeout(r))}cloth.visible=shown;return carpet})();
 const carpet={tiles,cloth,notes,ready,area,get strands(){return strands},
  get visible(){return shown},set visible(v){shown=v;cloth.visible=v;for(const t of tiles)t.visible=v},
  dispose(){gone=true;for(const t of tiles.splice(0))t.dispose();cloth.removeFromParent();cloth.material.dispose();patch.geometry.dispose()}};
 return carpet;
}
