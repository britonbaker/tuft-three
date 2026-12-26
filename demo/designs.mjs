// Two rugs as patterns that never end: x to the right, y up, in metres from the middle. Each gives a dye.
import GRID from './grid.json';
const YARNS=['#10143c','#0b3ea8','#371c62','#671261','#ac3a45'];
// Every block of the Grid rug as it was tufted, wobble and all, cut down the middle of its lines and put in order from
// the purplest to the bluest. The pattern is laid from these, so it never repeats, and the blue comes and goes in
// patches as it does on the rug.
const X=[100.5,120.5,143.5,166.5,189,212.5,236,256.5],Y=[52.5,74.5,96.5,119,142,165],SIDE=.0605;
const dyeAt=(i,j)=>+GRID.rows[Math.min(GRID.H-1,Math.floor(j))][Math.min(GRID.W-1,Math.floor(i))];
const blocks=[];for(let a=0;a+1<X.length;a++)for(let b=0;b+1<Y.length;b++){let blue=0;for(let j=Y[b];j<Y[b+1];j++)for(let i=X[a];i<X[a+1];i++)blue+=dyeAt(i,j)===1;blocks.push({x:X[a],y:Y[b],w:X[a+1]-X[a],h:Y[b+1]-Y[b],blue})}
blocks.sort((p,q)=>p.blue-q.blue);
const rnd=(i,j,k)=>{let h=Math.imul(i,374761393)+Math.imul(j,668265263)+Math.imul(k,2147483629)|0;h=Math.imul(h^h>>>13,1274126177);return ((h^h>>>16)>>>0)/4294967296};
const patch=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),e=t=>t*t*(3-2*t),u=e(x-i),v=e(y-j);return (rnd(i,j,1)*(1-u)+rnd(i+1,j,1)*u)*(1-v)+(rnd(i,j+1,1)*(1-u)+rnd(i+1,j+1,1)*u)*v};
export const grid=(x,y)=>{
 const u=x/SIDE+.5,v=-y/SIDE+.5,i=Math.floor(u),j=Math.floor(v),q=Math.max(0,Math.min(.999,1.5*patch(i/4.3+.37,j/3.7+.61)-.42+.3*rnd(i,j,2))),b=blocks[Math.floor(q*blocks.length)];
 return YARNS[dyeAt(b.x+(u-i)*b.w,b.y+(v-j)*b.h)];
};
const SQUARES=[[.4,'#e8202a'],[.329,'#4a1a33'],[.274,'#8e69c8'],[.214,'#2c4569'],[.152,'#0b3ea8'],[.06,'#4eabd3']];
// Squares, one beside the other. size: metres across one.
export const squares=(size=.4)=>(x,y)=>{
 const near=v=>Math.abs(v-size*Math.round(v/size)),r=2*Math.max(near(x),near(y))*.4/size;let c=SQUARES[0][1];
 for(const [s,q] of SQUARES)if(r<s)c=q;return c;
};
