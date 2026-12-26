// Parts a scalp into sections, one for every loc, braid or twist, on any head:
// where each is rooted, how far any place is from the nearest part line, the
// short hairs pulled flat from the lines into each root, and how dark they
// make the skin. Metres inside; y up, the face toward +z. Nothing here draws.
const TAU=2*Math.PI,WIDE=2.7;
const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v,ease=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
const gap=(a,b)=>{const x=a[0]-b[0],y=a[1]-b[1],z=a[2]-b[2];return Math.sqrt(x*x+y*y+z*z)};
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=v=>{const l=Math.hypot(v[0],v[1],v[2])||1;return [v[0]/l,v[1]/l,v[2]/l]};
const seeded=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296};
const hash=(i,k)=>{let h=Math.imul(i+7,73856093)^Math.imul(k+3,19349663);h=Math.imul(h^h>>>13,0x5bd1e995);return ((h^h>>>15)>>>0)/4294967296};
const noise=(x,k)=>{const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return hash(i,k)*(1-u)+hash(i+1,k)*u};
// Things in space by cells: every one within reach of a point, and some more.
function near(list,at,cell){
 const key=(x,y,z)=>((x+999)*2000+y+999)*2000+z+999,m=new Map(),seen=new Map(),none=[];
 list.forEach((v,i)=>{const p=at(v),k=key(Math.floor(p[0]/cell),Math.floor(p[1]/cell),Math.floor(p[2]/cell)),l=m.get(k);l?l.push(i):m.set(k,[i])});
 return p=>{
  const X=Math.floor(p[0]/cell),Y=Math.floor(p[1]/cell),Z=Math.floor(p[2]/cell),k=key(X,Y,Z);let out=seen.get(k);
  if(!out){out=[];for(let x=-1;x<2;x++)for(let y=-1;y<2;y++)for(let z=-1;z<2;z++){const l=m.get(key(X+x,Y+y,Z+z));if(l)out.push(...l)}if(!out.length)out=none;seen.set(k,out)}
  return out;
 };
}
// The middle of the sphere that fits a set of points best.
function ball(dots){
 const m=[0,1,2].map(k=>dots.reduce((s,d)=>s+d.p[k],0)/dots.length),A=[0,1,2,3].map(()=>[0,0,0,0,0]);
 for(const {p} of dots){const v=[p[0]-m[0],p[1]-m[1],p[2]-m[2],1],q=v[0]**2+v[1]**2+v[2]**2;for(let i=0;i<4;i++){for(let j=0;j<4;j++)A[i][j]+=v[i]*v[j];A[i][4]+=v[i]*q}}
 for(let i=0;i<4;i++){let b=i;for(let r=i;r<4;r++)if(Math.abs(A[r][i])>Math.abs(A[b][i]))b=r;[A[i],A[b]]=[A[b],A[i]];if(Math.abs(A[i][i])<1e-18)return null;for(let r=0;r<4;r++)if(r!==i){const f=A[r][i]/A[i][i];for(let c=i;c<5;c++)A[r][c]-=f*A[i][c]}}
 return [0,1,2].map(k=>m[k]+A[k][4]/A[k][k]/2);
}

// position, normal, index: the head's triangles, or only the scalp's. hair: 0..1 a point, hair grows above level;
// leave it out if every triangle given is scalp. edge: metres from the hairline a point, if known already.
// size: metres across a section, or count: how many. kind: 'brick', rows from ear to ear, or 'free'.
// line: metres of bare skin a part line is combed to. wobble: how far lines stray from straight, 1 is a careful hand.
// part: {side, back, wide}, a parting: metres from the middle, radians over the head, metres wide.
// perCm: hairs a square centimetre. metres: how long one of the head's units is.
export function partScalp({position,index,normal,hair,level=.5,edge,size,count,kind='brick',line=.0009,wobble=1,part=false,seed=5,metres=1,centre,perCm=150}){
 const rnd=seeded(seed*7919),N=position.length/3,ix=index??Uint32Array.from({length:N},(_,i)=>i),P=i=>[position[3*i]*metres,position[3*i+1]*metres,position[3*i+2]*metres];
 if(!normal){normal=new Float32Array(3*N);for(let t=0;t<ix.length;t+=3){const a=P(ix[t]),b=P(ix[t+1]),c=P(ix[t+2]),n=cross(b.map((v,k)=>v-a[k]),c.map((v,k)=>v-a[k]));for(let q=0;q<3;q++)for(let k=0;k<3;k++)normal[3*ix[t+q]+k]+=n[k]}}
 // ---- the scalp's own triangles, cut along the hairline
 const tris=[],rim=[],open=new Map(),name=p=>p.map(v=>Math.round(v*2e4)).join();
 for(let t=0;t<ix.length;t+=3){
  const v=[0,1,2].map(k=>{const i=ix[t+k];return {h:hair?hair[i]-level:1,p:P(i),n:[normal[3*i],normal[3*i+1],normal[3*i+2]],e:edge?edge[i]*metres:0,w:[0,1,2].map(q=>+(q===k))}}),out=[],cut=[];
  v.forEach((a,k)=>{
   const b=v[(k+1)%3];if(a.h>0)out.push(a);
   if(a.h>0!==b.h>0){const s=a.h/(a.h-b.h),mix=q=>a[q].map((x,i)=>x+(b[q][i]-x)*s),c={h:0,p:mix('p'),n:mix('n'),w:mix('w'),e:a.e+(b.e-a.e)*s};out.push(c);cut.push(c.p)}
   if(!edge&&(a.h>0||b.h>0)){const A=name(a.p),B=name(b.p),k=A<B?A+B:B+A;if(A!==B)open.has(k)?open.set(k,null):open.set(k,[a,b])}
  });
  if(cut.length===2)rim.push(cut);
  for(let k=1;k+1<out.length;k++){const q=[out[0],out[k],out[k+1]],u=q[1].p.map((x,i)=>x-q[0].p[i]),w=q[2].p.map((x,i)=>x-q[0].p[i]),c=cross(u,w),area=.5*Math.hypot(...c);if(area>1e-12)tris.push({v:q,area,from:[ix[t],ix[t+1],ix[t+2]]})}
 }
 if(!tris.length)throw RangeError('No scalp: no triangle has hair above level');
 // An edge only one triangle has is where the mesh given ends.
 for(const e of open.values())if(e){let [a,b]=e;if(a.h<=0)[a,b]=[b,a];rim.push([a.p,b.h>0?b.p:a.p.map((x,i)=>x+(b.p[i]-x)*a.h/(a.h-b.h))])}
 const total=tris.reduce((s,t)=>s+t.area,0);
 size??=count?Math.sqrt(total/count):.017;
 if(!(size>.002&&size<.1))throw RangeError('Expected sections of 2 mm to 10 cm: check metres');
 if(!edge&&rim.length){
  const dots=[];for(const [a,b] of rim){const n=Math.max(1,Math.ceil(gap(a,b)/.0015));for(let i=0;i<=n;i++)dots.push(a.map((x,k)=>x+(b[k]-x)*i/n))}
  // Nobody asks how far beyond 3 cm.
  const find=near(dots,p=>p,.03),memo=new Map();
  for(const t of tris)for(const v of t.v){if(v.h===0){v.e=0;continue}const k=name(v.p);let e=memo.get(k);if(e===undefined){e=.03;for(const i of find(v.p))e=Math.min(e,gap(v.p,dots[i]));memo.set(k,e)}v.e=e}
 }else if(!edge)for(const t of tris)for(const v of t.v)v.e=.03;
 // ---- even samples of it
 const mix=(t,a,b)=>{const [x,y,z]=t.v,c=1-a-b,m=q=>[0,1,2].map(k=>c*x[q][k]+a*y[q][k]+b*z[q][k]);return {p:m('p'),n:unit(m('n')),e:c*x.e+a*y.e+b*z.e,w:m('w'),from:t.from}};
 const sum=[];let s=0;for(const t of tris)sum.push(s+=t.area);
 const pick=r=>{const x=r()*total;let lo=0,hi=sum.length-1;while(lo<hi){const m=lo+hi>>1;if(sum[m]<x)lo=m+1;else hi=m}let a=r(),b=r();if(a+b>1){a=1-a;b=1-b}return mix(tris[lo],a,b)};
 const dots=Array.from({length:Math.min(4e4,Math.max(9000,Math.round(45*total/size**2)))},()=>pick(rnd)),byDot=near(dots,d=>d.p,.007);
 const nearest=p=>{let b=null,d=Infinity;for(const i of byDot(p)){const q=gap(p,dots[i].p);if(q<d){d=q;b=dots[i]}}if(!b)for(const o of dots){const q=gap(p,o.p);if(q<d){d=q;b=o}}return b};
 const C=centre?centre.map(v=>v*metres):ball(dots)??[0,0,0],R=dots.reduce((a,d)=>a+gap(d.p,C),0)/dots.length;
 // ---- the scalp laid out flat round its top: a place to 0..1
 const flat=p=>{const x=p[0]-C[0],y=p[1]-C[1],z=p[2]-C[2],l=Math.hypot(x,y,z)||1,q=Math.hypot(x,z)||1e-9,a=Math.acos(clamp(y/l,-1,1))/WIDE/2;return [.5+a*x/q,.5+a*z/q]};
 const flats=tris.map(t=>t.v.map(v=>flat(v.p)));
 // Every texel of a square picture that lies on the scalp, with its place.
 const raster=(n,put)=>tris.forEach((t,k)=>{
  const [a,b,c]=flats[k].map(q=>[q[0]*n-.5,q[1]*n-.5]),d=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);if(Math.abs(d)<1e-9)return;
  const x0=Math.max(0,Math.ceil(Math.min(a[0],b[0],c[0])-1e-6)),x1=Math.min(n-1,Math.floor(Math.max(a[0],b[0],c[0])+1e-6)),y0=Math.max(0,Math.ceil(Math.min(a[1],b[1],c[1])-1e-6)),y1=Math.min(n-1,Math.floor(Math.max(a[1],b[1],c[1])+1e-6));
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const u=((x-a[0])*(c[1]-a[1])-(y-a[1])*(c[0]-a[0]))/d,v=((b[0]-a[0])*(y-a[1])-(b[1]-a[1])*(x-a[0]))/d;if(u>=-1e-6&&v>=-1e-6&&u+v<=1+1e-6)put(y*n+x,t,u,v)}
 });
 // How far out the skin is, any way you look from the middle.
 const F=192,far_=new Float32Array(F*F);raster(F,(k,t,u,v)=>{const [a,b,c]=t.v,w=1-u-v;far_[k]=gap([0,1,2].map(i=>w*a.p[i]+u*b.p[i]+v*c.p[i]),C)});
 for(let k=0;k<4;k++){const q=far_.slice();for(let y=1;y<F-1;y++)for(let x=1;x<F-1;x++){const i=y*F+x;if(!q[i]){let s=0,n=0;for(const j of [i-1,i+1,i-F,i+F])if(q[j]){s+=q[j];n++}if(n)far_[i]=s/n}}}
 const skin=(p,off=0)=>{const [u,v]=flat(p),x=clamp(u*F-.5,0,F-1.001),y=clamp(v*F-.5,0,F-1.001),i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,k=j*F+i,a=far_[k],b=far_[k+1],c=far_[k+F],d=far_[k+F+1],r=a&&b&&c&&d?(a*(1-f)+b*f)*(1-g)+(c*(1-f)+d*f)*g:0;
  if(!r)return null;const l=gap(p,C)||1;return [0,1,2].map(q=>C[q]+(p[q]-C[q])/l*(r+off))};
 // ---- the parting, and which side of it a place is on
 const px=part?part.side??0:0,back=part?part.back??1.5:0,wide=part?part.wide??.0016:0,sideOf=p=>p[0]-C[0]-px;
 const parted=p=>{if(!part)return 1;const t=Math.atan2(p[1]-C[1],p[2]-C[2]);return t>-.6&&t<.55+back?Math.abs(sideOf(p)):Math.hypot(sideOf(p),.1*(t-.55-back))};
 // ---- where the roots go
 let spots=[];
 if(kind==='brick'){
  // Rows round the ears' axis, the bricks of each laid from the parting out.
  const rows=Math.ceil(4.6*R/size),most=Math.ceil(1.5*R/size)+1;
  for(let j=0;j<rows;j++){
   const t=-.2+(j+.5)*size/R,tied=part&&t<.55+back,shift=tied||j%2?.5:0;
   for(const e of [-1,1])for(let i=0;i<most;i++){
    if(e<0&&i===0&&!shift)continue;
    const f=((i+shift)*size*e+px)/R+.09*wobble*size/R*(rnd()-.5)*2,g=t+.07*wobble*size/R*(rnd()-.5)*2;if(Math.abs(f)>1.5)continue;
    const p=skin([C[0]+Math.sin(f),C[1]+Math.cos(f)*Math.sin(g),C[2]+Math.cos(f)*Math.cos(g)]);if(!p)continue;
    if(byDot(p).some(q=>gap(p,dots[q].p)<.004&&dots[q].e>.18*size)&&!spots.some(q=>gap(p,q)<.74*size))spots.push(p);
   }
  }
 }else{const n=Math.round(total/size**2);for(let k=0;spots.length<n&&k<n*60;k++){const q=dots[Math.floor(rnd()*dots.length)].p;if(!spots.some(p=>gap(p,q)<.7*size))spots.push(q.slice())}}
 // Even them out; a brick only settles a little. A corner left empty gets one more.
 const settle=(times,pull)=>{for(let k=0;k<times;k++){
  const sums=spots.map(()=>[0,0,0,0]),by=near(spots,p=>p,1.6*size);
  for(const {p} of dots){let b=-1,d=Infinity;for(const i of by(p)){if(part&&sideOf(spots[i])*sideOf(p)<0&&parted(p)<size)continue;const q=gap(p,spots[i]);if(q<d){d=q;b=i}}if(b>=0){const m=sums[b];m[0]+=p[0];m[1]+=p[1];m[2]+=p[2];m[3]++}}
  // At the hairline a section is only partly there: its root goes to the middle of what is.
  spots=spots.map((p,i)=>{if(!sums[i][3])return p;const by=nearest(p).e<.6*size?1:pull;return p.map((v,q)=>v+(sums[i][q]/sums[i][3]-v)*by)}).filter((p,i)=>sums[i][3]>3);
 }};
 settle(kind==='brick'?2:10,kind==='brick'?.45:1);
 for(const {p} of dots)if(!spots.some(q=>gap(p,q)<1.02*size))spots.push(p.slice());
 settle(1,.6);
 const roots=spots.map(p=>{const d=nearest(p);return {p:d.p,n:d.n,e:d.e,from:d.from,w:d.w}}),bySpot=near(roots,r=>r.p,1.6*size);
 // Two ways across the skin at each root, to tell which way round it a hair lies.
 for(const r of roots){r.a=unit(cross(r.n,Math.abs(r.n[1])<.9?[0,1,0]:[1,0,0]));r.b=cross(r.n,r.a)}
 // ---- what is where
 const A=wobble*Math.min(.0011,.075*size),bend=(x,y,z,k)=>A*(Math.sin(x*330+1.7*Math.sin(y*210+k)+k*2.1)*.55+Math.sin(z*390+y*290+k*4.7)*.45+.38*Math.sin(x*1270+z*980+k)+.3*Math.sin(y*1510-x*760+k*3.1));
 const place=p=>{
  // Lines are drawn by hand: bend the place, not the sections.
  const q=[p[0]+bend(p[0],p[1],p[2],seed),p[1]+bend(p[1],p[2],p[0],seed+1.3),p[2]+bend(p[2],p[0],p[1],seed+2.9)],side=part?sideOf(q):0,over=part?2*Math.max(0,.7*size-parted(q)):0; // hair does not cross the parting, less and less so past its end
  let a=-1,b=-1,da=Infinity,db=Infinity;
  for(const i of bySpot(q)){const r=roots[i],d=gap(r.p,q)+(sideOf(r.p)*side<0?over:0);if(d<da){b=a;db=da;a=i;da=d}else if(d<db){b=i;db=d}}
  if(a<0)return {i:-1,seam:0,far:1};
  const thin=.55+.9*noise((p[0]*1.1+p[1]*.7+p[2])*170,seed),cut=line*thin,seam=b<0?size/2:(db*db-da*da)/(2*gap(roots[a].p,roots[b].p));
  return {i:a,seam:Math.max(0,Math.min(.75*size,seam-cut/2,parted(q)-wide*thin/2)),far:gap(roots[a].p,p)};
 };
 // How much of the skin hair hides. Every hair rooted further out crosses here on its way in,
 // over a circle that keeps shrinking: thin at the line, black at the root.
 const wideHair=.00008,every=perCm*1e4;
 const cover=(f,e,p)=>{
  if(f.i<0)return 0;const r=Math.max(f.far,.0008),o=r+f.seam;let c=every*wideHair*(o*o-r*r)/(2*r);
  if(p){const {a,b,p:m}=roots[f.i],x=p[0]-m[0],y=p[1]-m[1],z=p[2]-m[2],t=Math.atan2(x*b[0]+y*b[1]+z*b[2],x*a[0]+y*a[1]+z*a[2])/TAU+.5;c*=.35+.75*noise(t*46,f.i*2+1)+.55*noise(t*131,f.i*2+2)}
  // The stubs at the line itself, and fewer hairs toward the face.
  return (1-Math.exp(-c-.09*ease(0,.0009,f.seam)))*ease(-.0005,.0075,e);
 };
 const at=p=>{const m=p.map(v=>v*metres),f=place(m),d=nearest(m);return {root:f.i,seam:f.seam/metres,far:f.far/metres,edge:d.e/metres,cover:cover(f,d.e)}};
 return {
  // One a section, in the head's own units. from, w: the triangle it lies on and its weights, to follow a head that changes shape.
  roots:roots.map(r=>({at:r.p.map(v=>v/metres),dir:r.n,edge:r.e/metres,from:r.from,w:r.w})),size:size/metres,area:total/metres**2,centre:C.map(v=>v/metres),metres,
  // For any place on the scalp: its root, the distance to the nearest part line, to the root and to the hairline, and how much hair hides there.
  at,
  // The same for every point of the mesh given: seam in the head's units (-1 off the scalp), root, cover.
  points(){const seam=new Float32Array(N).fill(-1),root=new Int32Array(N).fill(-1),dark=new Float32Array(N),done=new Uint8Array(N);
   for(const t of tris)t.from.forEach((i,k)=>{if(done[i]||(hair&&hair[i]<=level))return;const v=t.v.find(q=>q.w[k]===1);if(!v)return;done[i]=1;const f=place(v.p);seam[i]=f.seam/metres;root[i]=f.i;dark[i]=cover(f,v.e)});
   return {seam,root,cover:dark}},
  // A picture of the scalp laid flat: [seam up to 4 mm, cover, 1 on the scalp, 255]. uv() gives each point its place on it.
  picture(n=1024){const data=new Uint8Array(4*n*n);for(let i=3;i<data.length;i+=4)data[i]=255;
   raster(n,(k,t,u,v)=>{const [a,b,c]=t.v,w=1-u-v,p=[0,1,2].map(i=>w*a.p[i]+u*b.p[i]+v*c.p[i]),f=place(p);data[4*k]=255*clamp(f.seam/.004);data[4*k+1]=255*cover(f,w*a.e+u*b.e+v*c.e,p);data[4*k+2]=255});return {data,size:n}},
  uv(points=position){const out=new Float32Array(points.length/3*2);for(let i=0;i<points.length/3;i++)out.set(flat([points[3*i]*metres,points[3*i+1]*metres,points[3*i+2]*metres]),2*i);return out},
  // The scalp alone, cut along the hairline.
  patch(){const p=[],n=[],e=[],uv=[];tris.forEach((t,k)=>t.v.forEach((v,q)=>{p.push(...v.p.map(x=>x/metres));n.push(...unit(v.n));e.push(v.e/metres);uv.push(...flats[k][q])}));return {position:new Float32Array(p),normal:new Float32Array(n),edge:new Float32Array(e),uv:new Float32Array(uv)}},
  // The pulled hairs as lines, for a renderer of your own: points is count x (segments+1) x 3, in the head's units.
  // thick: how wide the braid is where they enter it, share: how many of the real number.
  hairs({segments=6,share=.35,thick=.004,frizz=1,seed:own=11}={}){
   const r=seeded(own*104729),want=Math.round(total*every*share),m=segments+1,out=new Float32Array(want*m*3),to=new Int32Array(want);let n=0;
   for(let k=0;k<want;k++){
    const q=pick(r),f=place(q.p);if(f.i<0||f.seam<=.0016*r()**2.5||r()>ease(-.0005,.0075,q.e)||f.far<.3*thick)continue;
    const o=roots[f.i],x=q.p.map((v,i)=>v-o.p[i]),turn=Math.atan2(x[0]*o.b[0]+x[1]*o.b[1]+x[2]*o.b[2],x[0]*o.a[0]+x[1]*o.a[1]+x[2]*o.a[2])+.5*(r()-.5),h=.36*thick*Math.sqrt(r()),stop=r()<.12?.45+.4*r():1,sway=(r()-.5)*.22*f.far,up=.0002+.0007*r()*r()*frizz,ph=TAU*r();
    const end=o.p.map((v,i)=>v+h*(Math.cos(turn)*o.a[i]+Math.sin(turn)*o.b[i])),way=end.map((v,i)=>v-q.p[i]),across=unit(cross(o.n,way));
    for(let j=0;j<m;j++){const u=stop*j/segments,c=sway*Math.sin(Math.PI*u)+.00022*frizz*Math.sin(ph+u*11)*u,g=q.p.map((v,i)=>v+way[i]*u+across[i]*c),lift=up*Math.sin(Math.PI*Math.min(1,u*1.1))+.45*thick*ease(1-1.2*thick/Math.max(f.far,1.3*thick),1.1,u)*(stop===1),s=skin(g,lift)??g;for(let i=0;i<3;i++)out[3*(n*m+j)+i]=s[i]/metres}
    to[n++]=f.i;
   }
   return {points:out.slice(0,n*m*3),root:to.slice(0,n),count:n,segments};
  }
 };
}
