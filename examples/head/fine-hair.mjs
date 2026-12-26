// The fine short hair of a hairline, and of the scalp between braids or locs, laid the way the style goes.
const rnd=(s,k)=>{const x=Math.sin(s*127.1+k*311.7+9.3)*43758.5453;return x-Math.floor(x)};
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
// A stable number for a root, whoever asks.
const own=(r,k)=>rnd(Math.round(r.p[0]*4000)+Math.round(r.p[2]*4000)*.37+Math.round(r.p[1]*4000)*.11,k);
// out: how far strands stand from the head. back: how much the front is
// swept back. part: how far it falls to both sides. wild: every loc its own way.
const fall=(bust,{out=0,back=2.6,part=1.5,wild=0,up=0})=>r=>{
 const f=bust.frontOf(r),x=bust.sideOf(r);
 return [(x>=0?1:-1)*(.35+part*f)+out*r.n[0]+wild*(own(r,1)-.5)*2,-1+1.2*f*Math.min(1,back/2.6)+out*r.n[1]+up+wild*(own(r,2)-.5),-.5-back*f+out*r.n[2]+wild*(own(r,3)-.5)*2];
};
export const fineHair=(bust,{color='#1a110c',back=2.6,part=1.5}={})=>{
 const way=fall(bust,{back,part}),plan=bust.plan,at=new WeakMap(),near=r=>{let f=at.get(r);if(!f)at.set(r,f=plan.find(r));return f};
 // The outermost are the shortest.
 const ease=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)},front=r=>Math.exp(-(((bust.edgeOf(r)-.004)/.007)**2));
 return {preset:'fur',length:.016,density:9e5,radius:.00004,specular:.12,through:0,segments:7,stiffness:.72,lift:.1,clump:plan?.2:.55,clumpSize:.004,vary:.35,color,
  // Close together at the line, where each one shows; half as many behind it.
  where:r=>(!plan||near(r).seam>0&&own(r,12)<ease(-.0005,.0075,bust.edgeOf(r)))&&own(r,12)<(plan?1:.42+.58*front(r)),
  comb:plan?r=>{const f=near(r),w=way(r),l=Math.hypot(...w)||1,k=.75*front(r);return w.map((v,i)=>k*v/l+(1-k)*(f.to[i]-r.p[i])/(f.far||1))}:way,
  shape:r=>{const k=front(r);return {length:(plan?Math.max(.12,Math.min(1.2,near(r).far/.016)):.34)*(1-k)+k*(.3+.5*own(r,13)*Math.min(1,.4+bust.edgeOf(r)/.005)),lay:plan?.75:.35}}};
};
