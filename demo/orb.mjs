// A carpet on a ball. A carpet is one or more layers of strands: cut pile, loops, or long loose shag.
// Cut pile and loops are firm: they turn with the ball as one piece. Only long loose strands swing.
import * as THREE from 'three/webgpu';
import {positionGeometry,attribute,uv,texture,vec2,vec3,atan,asin,acos,length,max,mix,step,smoothstep} from 'three/tsl';
import {addStrands} from '../src/gpu/strands.mjs';
import {grownElsewhere} from '../src/strand-groom.mjs';
import {pileOf,strandsOf,yarnOf} from '../src/yarn-spec.mjs';

export const rnd=(i,j,k)=>{let h=Math.imul(i,374761393)+Math.imul(j,668265263)+Math.imul(k,2147483629)|0;h=Math.imul(h^h>>>13,1274126177);return ((h^h>>>16)>>>0)/4294967296};
export const drift=(x,y,k)=>{const i=Math.floor(x),j=Math.floor(y),e=t=>t*t*(3-2*t),u=e(x-i),v=e(y-j),q=(a,b)=>rnd(a,b,k);return 2*((q(i,j)*(1-u)+q(i+1,j)*u)*(1-v)+(q(i,j+1)*(1-u)+q(i+1,j+1)*u)*v)-1};
const spread=(R,gap,loose)=>{const n=Math.round(4*Math.PI*R*R/(gap*gap)),turn=Math.PI*(3-Math.sqrt(5)),g=loose*gap/R;return Array.from({length:n},(_,i)=>{const y=1-2*(i+.5)/n,r=Math.sqrt(1-y*y),a=i*turn,q=[r*Math.cos(a)+g*(rnd(i,1,91)-.5),y+g*(rnd(i,2,91)-.5),r*Math.sin(a)+g*(rnd(i,3,91)-.5)],l=Math.hypot(...q);return q.map(v=>v/l)})};
// Rows of loops, as a machine sews them: round the ball, level by level. gap along a row, row between rows.
const rows=(R,gap,row)=>{const out=[],m=Math.round(Math.PI*R/row);for(let j=0;j<m;j++){const t=(j+.5)/m*Math.PI,r=Math.sin(t),n=Math.max(1,Math.round(2*Math.PI*R*r/gap)),o=rnd(j,1,5);for(let i=0;i<n;i++){const a=(i+o+.18*(rnd(i,j,6)-.5))/n*2*Math.PI;out.push([r*Math.cos(a),Math.cos(t),r*Math.sin(a)])}}return out};
// Where on the flat carpet a spot on the ball is, in metres: wrapped from the front.
const flat=([x,y,z],R)=>{const a=Math.acos(Math.max(-1,Math.min(1,z))),l=Math.hypot(x,y)||1;return [x/l*a*R,y/l*a*R]};
const color=new THREE.Color();

// More tufts than this on a ball are finer than the picture. Then each drawn one stands for a few: the ball is grown smaller,
// its pile shorter and its design closer, by the same amount.
const MOST=L=>L.fine?150000:L.kind==='loop'?45000:L.kind==='shag'?50000:70000;
const lump=(L,R)=>Math.max(1,Math.sqrt(4*Math.PI*R*R/(L.stitch*(L.row??L.stitch))/MOST(L)));
// zoom: metres of design to a metre of this ball. Real carpets are life size; one that is fitted to its ball always shows whole.
// One pole-to-pole spiral. Take equal chords so every pinned segment is at
// rest. A point before and after each piece gives both sides the same tangent.
function braided(L,R,light,grown){
 const radius=L.stitch/1.79,r=R+.48*radius,turn=2*Math.PI*r/L.stitch;
 const repeats=3,n=36,step=radius*6*repeats/n,roots=[],points=[],colors=[];
 const point=a=>[Math.sin(a)*Math.cos(turn*a),Math.cos(a),Math.sin(a)*Math.sin(turn*a)].map(x=>x*r);
 if(!grown){
  let a=0,p=point(a);points.push(p);
  while(a<Math.PI){
   let da=step/r/Math.hypot(1,turn*Math.sin(a));
   for(let k=0;k<6;k++){
    const q=point(a+da);
    da*=step/Math.hypot(q[0]-p[0],q[1]-p[1],q[2]-p[2]);
   }
   a+=da;p=point(a);points.push(p);
  }
  // Distribute the last few stitches over the entire coil.
  const count=Math.round((points.length-1)/n),scale=(points.length-1)/(count*n);
  const raw=points.splice(0);
  for(let i=0;i<=count*n;i++){
   const u=i*scale,j=Math.min(raw.length-2,Math.floor(u));
   points.push(raw[j].map((v,k)=>v+(raw[j+1][k]-v)*(u-j)));
  }
  points.unshift(points[0].map((v,k)=>2*v-points[1][k]));
  points.push(points.at(-1).map((v,k)=>2*v-points.at(-2)[k]));
  for(let i=0;i<count;i++){
   const p=points[i*n];roots.push({p,n:p.map(v=>v/r)});
   const band=Math.acos(Math.max(-1,Math.min(1,points[i*n+n/2][1]/r)))*r/L.stitch;
   colors.push(L.wool[Math.floor(band*.8)%L.wool.length]);
  }
 }
 const pitch=points.length?points.slice(2,-1).reduce((sum,p,i)=>sum+Math.hypot(...p.map((v,k)=>v-points[i+1][k])),0)/(points.length-3):step;
 return [R,{preset:'braids',layout:'given',roots,segments:n+2,length:pitch*(n+2),radius,girth:0,vary:0,curl:0,stiffness:1,gravity:0,inertia:0,collide:false,touch:false,rod:false,auto:false,shadows:false,sleep:.2,shade:.28,
  color:r=>colors[r.from],shape:r=>({path:(p,d,h)=>{const q=points[n*r.from+Math.round(d/h)+1];return [q[0]-p.x,q[1]-p.y,q[2]-p.z,1]}}),
  form:{repeats,kink:0,lie:true,gloss:.09,comb:.68,bleach:0,fuzz:220,loft:.46,soft:.5,light,ball:R>5*step*(n+2)?R:0}}];
}
function plan(L0,real,fit,light,grown){
 if(L0.kind==='braid')return braided(L0,real,light,grown);
 const m=lump(L0,real),R=real/m,zoom=fit?fit/R:m,short=v=>Math.max(1.4*L0.stitch*1000,v/m);
 const L={...L0,mm:L0.mm&&short(L0.mm),at:(x,y,i)=>L0.at(x*zoom,y*zoom,i,zoom,real),where:L0.where&&((x,y)=>L0.where(x*zoom,y*zoom)),cut:L0.cut&&((x,y)=>L0.cut(x*zoom,y*zoom,real))};
 const loop=L.kind==='loop',long=L.kind==='shag',gap=L.stitch;
 let dots=grown?[]:loop?rows(R,gap,L.row??gap):spread(R,gap,L.fine?.2:.42),at=dots.map(p=>flat(p,R));
 if(L.where){const keep=dots.map((_,i)=>L.where(...at[i]));dots=dots.filter((_,i)=>keep[i]);at=at.filter((_,i)=>keep[i])}
 const V=(L.fine?.35:L.even??1)/m,dye=r=>{const i=r.from,[x,y]=at[i];return color.set(L.at(x,y,i)).clone().multiplyScalar(Math.exp(V*(.13*(rnd(i,3,1)-.5)+.11*(rnd(i,5,33)-.5)+.12*drift(x/gap/3.3,y/gap/3.3,34)+.08*drift(x/gap/9,y/gap/9,35))))};
 const base={layout:'given',roots:dots.map(p=>({p:p.map(v=>v*R),n:p})),colliders:[],shadows:!!L.sew,touch:false,rod:false,...L.sew?{cuts:'none'}:{},maxStrands:4e5,seed:3,color:dye,auto:false};
 if(loop){
  const y=yarnOf(L.yarn),fat=(L.fat??1.1)*y.mm/1000,len=L.loop;
  // Up out of the cloth, over, and back down into it, along the row.
  const wide=.39*len,ways=dots.map(p=>{const l=Math.hypot(p[0],p[2])||1,tw=(rnd(Math.round(p[0]*9e3),Math.round(p[1]*9e3),8)-.5)*1.9,e=[-p[2]/l,0,p[0]/l],n=p,b=[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]];return e.map((v,k)=>v*Math.cos(tw)+b[k]*Math.sin(tw))});
  return [R,{...base,preset:'plush',style:'yarn',roots:dots.map((p,i)=>({p:p.map((v,k)=>v*R-.5*wide*ways[i][k]),n:p,tan:ways[i]})),length:len,spacing:gap,radius:fat/2,segments:10,vary:0,girth:.1,lean:0,clump:0,curl:0,stiffness:1,gravity:0,lift:1,touch:false,collide:false,inertia:0,sleep:.2,shade:.9,
   form:{plies:y.plies,tpi:y.tpi,root:1,tip:1,cut:0,lump:.12,kink:.08,hairs:[9,26,64],comb:.72,relief:1.1,gloss:.07,fuzz:110,loft:.5,frizz:.6,shells:.55,light:light*(L.light??1),gpu:{ball:R}},
   shape:r=>{const i=r.from,n=dots[i],e=ways[i],tall=1+.12*(rnd(i,4,77)-.5);return {length:tall,path:(p,along)=>{const t=along/(len*tall)+.05,a=1.42*(t<.3?1:t>.7?-1:1-(t-.3)/.2);return [0,1,2].map(k=>e[k]*Math.cos(a)+n[k]*Math.sin(a)).concat(1)}}}}];
 }
 if(long)return [R,{...base,shadows:true,preset:'shag',length:L.mm/1000,spacing:gap,radius:L.fat??.00145,lift:.62,clump:.35,shade:1,sleep:4,form:{light:light*(L.light??1),gpu:{ball:R}}}];
 const made=strandsOf(pileOf({yarn:L.yarn,stitch:gap,mm:L.mm,strands:L.strands??1}));
 return [R,{...base,...made,layout:'given',roots:base.roots,shadows:base.shadows,touch:false,rod:false,inertia:0,sleep:.4,...L.fine||L.dome?{clump:0,vary:.01,girth:L.dome?.2:.05,lean:.03}:{},
  form:{light:light*(L.light??1),...made.form,tip:L.full??(L.fine?1.12:1.7),gpu:{...made.form.gpu,ball:R,every:!!L.fine,splay:L.dome?0:L.fine?.35:1,dome:L.dome??0,soft:L.fine?.3:1,split:.95,groove:.45,uneven:L.fine?.08:.3,...L.fine||L.dome?{}:{lock:{deep:7,turn:1.1,wide:1.42,stray:.05,fill:1.2,foot:.33,pale:.55}}}},
  shape:r=>{const i=r.from,[x,y]=at[i],u=x/gap,v=y/gap;return {lay:(L.fine?.18+.08*drift(u/9,v/7,61):.012)+(L.fine?.02:.1)*rnd(i,9,22)**6,length:(L.cut?.(x,y)??1)*(1+(L.fine?.2:1)*(.06*drift(u/2.1,v/2.1,23)+.05*drift(u/3.9,v/3.4,24)+.035*(rnd(i,7,24)-.7)))}}}];
}
// Eight threads by eight of off-white cloth, over one and under the next.
let woven=null;
function weave(){
 if(woven)return woven;const n=256,k=n/8,make=f=>{const c=document.createElement('canvas');c.width=c.height=n;const g=c.getContext('2d'),im=g.createImageData(n,n);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=Math.floor(x/k),j=Math.floor(y/k),u=(x+.5)/k-i-.5,v=(y+.5)/k-j-.5,up=(i+j)%2,[across,along]=up?[u,v]:[v,u],edge=Math.max(0,1-(across/.47)**2),high=Math.sqrt(edge)*(.55+.45*Math.cos(along*Math.PI)),id=up?i:j+31,tone=.93+.1*rnd(id,up,3)+.07*(rnd(Math.floor((along+4)*9+across*5),id,4)-.5);im.data.set(f(high,tone),4*(y*n+x))}
  g.putImageData(im,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;return t};
 const map=make((h,t)=>{const v=Math.min(1,(.3+.7*h)*t)*255;return [v,v*.985,v*.95,255]});map.colorSpace=THREE.SRGBColorSpace;
 return woven={map,bumpMap:make(h=>[255*h,255*h,255*h,255])};
}
// A ball the cloth lies evenly on: a cube blown up round, so no thread is pinched at a pole. Threads are 1.1 mm apart.
function cloth(size,R,carpet){
 const g=new THREE.BoxGeometry(2,2,2,28,28,28),P=g.attributes.position,U=g.attributes.uv,N=g.attributes.normal,tint=new Float32Array(3*P.count),turns=Math.PI/2*R/.0011/8,v=new THREE.Vector3(),q=new THREE.Color(),even=x=>Math.tan(x*Math.PI/4),zoom=carpet.fit?carpet.R/R:1;
 for(let i=0;i<P.count;i++){
  // Even steps of angle along each face.
  v.fromBufferAttribute(P,i);const n=[N.getX(i),N.getY(i),N.getZ(i)];v.set(n[0]?v.x:even(v.x),n[1]?v.y:even(v.y),n[2]?v.z:even(v.z)).normalize();
  P.setXYZ(i,v.x*size,v.y*size,v.z*size);N.setXYZ(i,v.x,v.y,v.z);U.setXY(i,U.getX(i)*turns,U.getY(i)*turns);
  const at=flat(v.toArray(),R).map(q=>q*zoom),L=carpet.layers.find(l=>!l.where||l.where(...at))??carpet.layers[0];q.set(L.at(...at,0,zoom,R));
  // Little light gets down to it, and what does has been through the pile: least between fine knots, more between loops.
  const dim=carpet.under??(L.fine?.06:L.kind==='loop'?.55:.2),bare=L.kind==='loop'||L.kind==='shag'?.2:0;
  tint.set([q.r,q.g,q.b].map(c=>dim*(bare+(1-bare)*c)+.004),3*i);
 }
 g.setAttribute('color',new THREE.BufferAttribute(tint,3));return g;
}
// ---- a ball that is still being tufted
const WIDE=512,TALL=256;
// Cloth nobody has tufted yet is pale and has the design drawn on it. Where a tuft goes in, it falls into that tuft's shade.
function bareCloth(material,L,R){
 const done=new THREE.DataTexture(new Uint8Array(WIDE*TALL),WIDE,TALL,THREE.RedFormat);done.wrapS=THREE.RepeatWrapping;done.minFilter=done.magFilter=THREE.LinearFilter;done.needsUpdate=true;
 // The marker's line, on the front half: a soft dark line a few millimetres wide.
 const n=512,ink=new Uint8Array(n*n),far=.5*Math.PI*R,px=2*far/n;
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x=(i+.5)*px-far,y=(j+.5)*px-far,e=px,v=L.edge(x,y),g=Math.hypot(L.edge(x+e,y)-v,L.edge(x,y+e)-v)/e||1,d=Math.abs(v)/g,w=.0011*(1+.25*drift(x/.006,y/.006,12));ink[j*n+i]=255*Math.max(0,Math.min(1,(w-d)/px+.5))*(.86+.14*drift(x/.0011,y/.0011,13))}
 const line=new THREE.DataTexture(ink,n,n,THREE.RedFormat);line.minFilter=line.magFilter=THREE.LinearFilter;line.needsUpdate=true;
 const p=positionGeometry.normalize(),round=vec2(atan(p.x,p.z).div(2*Math.PI).add(.5),asin(p.y.clamp(-1,1)).div(Math.PI).add(.5)),a=acos(p.z.clamp(-1,1)),across=p.xy.div(max(length(p.xy),1e-4)).mul(a.div(Math.PI)).add(.5);
 const sewn=smoothstep(.25,.75,texture(done,round).r),pen=texture(line,across).r.mul(step(0,p.z));
 // Vertex colour is what the cloth is under pile; bare it is its own.
 material.vertexColors=false;material.envMapIntensity=.8;material.colorNode=texture(material.map,uv()).rgb.mul(mix(mix(vec3(.86,.85,.82),vec3(.035,.035,.05),pen),attribute('color','vec3'),sewn));
 return {done,dispose(){done.dispose();line.dispose()}};
}
function sewing(groom,material,L,R){
 const cloth=bareCloth(material,L,R),spot=groom.roots.map(r=>r.p.map(v=>v/R)),key=spot.map(p=>L.sew(...flat(p,R),Math.asin(Math.max(-1,Math.min(1,p[1])))*R)),order=key.map((_,i)=>i).sort((a,b)=>key[a]-key[b]),data=cloth.done.image.data;let at=0;
 const mark=(i,v)=>{const [x,y,z]=spot[i],u=(Math.atan2(x,z)/2/Math.PI+.5)*WIDE,w=(Math.asin(Math.max(-1,Math.min(1,y)))/Math.PI+.5)*TALL,r=Math.max(2.2,1.35*L.stitch*TALL/Math.PI/R),flat_=Math.max(.02,Math.sqrt(1-y*y)),wide=Math.min(WIDE/2,r/flat_);
  for(let b=Math.max(0,Math.ceil(w-r-.5));b<=Math.min(TALL-1,Math.floor(w+r-.5));b++)for(let a=Math.ceil(u-wide-.5);a<=Math.floor(u+wide-.5);a++){const k=b*WIDE+(a+WIDE)%WIDE,d=Math.hypot((a+.5-u)*flat_,b+.5-w)/r;data[k]=Math.max(data[k],v*Math.min(1,Math.max(0,3.2*(1-d))))}};
 return {get at(){return at},get of(){return order.length},
  // This share of the tufts is in.
  to(share){const n=Math.round(order.length*Math.max(0,Math.min(1,share)));if(n===at)return;if(n<at){data.fill(0);for(let k=n;k<at;k++)groom.keep(order[k],0);for(let k=0;k<n;k++)mark(order[k],255)}else for(let k=at;k<n;k++){groom.keep(order[k],1);mark(order[k],255)}at=n;cloth.done.needsUpdate=true},dispose:cloth.dispose};
}
// How big the ball is drawn: 1, or less where long pile on a small ball would leave its place on the page.
const tallest=(carpet,R)=>Math.max(...carpet.layers.map(L=>L.kind==='braid'?L.mm/1000:L.kind==='loop'?.62*L.loop:Math.max(1.4*L.stitch,(L.mm/1000)/lump(L,R)*(L.kind==='shag'?.95:1.05))));
export const sizeOf=(carpet,R)=>{const h=1+tallest(carpet,R)/R;return {size:Math.min(1,1.36/h),pile:h}};
// In a worker: every strand of a carpet on a ball of radius R, as arrays that can be handed over.
export function growBall(carpet,R){const surface=new THREE.Mesh(new THREE.SphereGeometry(1,8,6));return carpet.layers.map(L=>{const [r,o]=plan(L,R,carpet.fit&&carpet.R,1);return grownElsewhere({...o,surface,unit:1/r})})}
// R: the ball's radius in life, metres. However big it is, it is drawn the same size; what changes is how much carpet is on it.
export function orb(scene,carpet,{R=carpet.R??.12,light=1,grown}={}){
 const {size,pile}=sizeOf(carpet,R),group=new THREE.Group();scene.add(group);
 // Under the tufts: the cloth they are sewn through, plain weave, a little of their own colour thrown back on it.
 const ball=new THREE.Mesh(cloth(size,R,carpet),new THREE.MeshStandardNodeMaterial({...weave(),bumpScale:2.5,vertexColors:true,roughness:.95,envMapIntensity:.45}));ball.castShadow=ball.receiveShadow=true;group.add(ball);
 // What loose strands rest on. The cloth itself is a cube by birth and would be taken for a box.
 const solid=new THREE.Mesh(new THREE.SphereGeometry(size,16,12));solid.visible=false;ball.add(solid);group.updateMatrixWorld(true);
 const grooms=carpet.layers.map((L,i)=>{const [r,o]=plan(L,R,carpet.fit&&carpet.R,light,!!grown);return addStrands(scene,{...o,surface:ball,unit:size/r,colliders:L.kind==='shag'?[solid]:[],grown:grown?.[i]})});
 const L=carpet.layers[0],sew=L.sew&&sewing(grooms[0],ball.material,L,R/lump(L,R));
 return {group,ball,grooms,carpet,R,size,pile,sew,strands:grooms.reduce((a,g)=>a+g.stats.strands,0),dispose(){for(const g of grooms)g.dispose();sew?.dispose();ball.geometry.dispose();ball.material.dispose();solid.geometry.dispose();group.removeFromParent()}};
}
