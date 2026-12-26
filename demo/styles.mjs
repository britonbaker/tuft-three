// The carpets on the wall. Each says how it is made, in life: yarn, stitch, height. at(x,y,i): dye of tuft i at a place, metres from the middle.
import {parkMap,LOOKS,KINDS,STEP} from './park-rug.mjs';
import GRID from './grid.json';
import {rnd,drift} from './orb.mjs';
const WOOL='reflect-wool',ACRYLIC='red-heart-super-saver',get=async f=>new Uint8Array(await new Response((await fetch(f)).body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
const mixed=(...c)=>(x,y,i)=>{let u=rnd(i,2,71),k=0;while(k<c.length-1&&u>c[k][1])u-=c[k++][1];return c[k][0]};
const step=(v,n)=>((v%n)+n)%n;
// An old carpet from its knot chart, its whole width across the front of the ball. A knot takes the mean of the
// chart where it stands, then the nearest of the carpet's own wools, so a small ball shows fewer knots and not more noise.
const knots=(file,{R,stitch,...L})=>async()=>{const raw=await get('assets/carpet-'+file+'.bin'),n=k=>raw[k]|raw[k+1]<<8,w=n(0),h=n(2),d=n(4),dye=raw.subarray(6,6+3*d),at=raw.subarray(6+3*d);
 const size=2*82/180*Math.PI*R/h,v=[0,0,0];
 return {R,fit:true,layers:[{fine:true,stitch,...L,at:(x,y,_,zoom=1)=>{const half=Math.max(0,stitch*zoom/size/2-.25);let a=x/size+w/2,b=h/2-y/size;const e=h*.016;
  // Past its edge the ball goes on in the wool of the carpet's outermost band.
  a=Math.min(w-e,Math.max(e,a));b=Math.min(h-e,Math.max(e,b));let m=0;v.fill(0);
  for(let j=Math.floor(b-half);j<=Math.floor(b+half);j++)for(let i=Math.floor(a-half);i<=Math.floor(a+half);i++)if(i>=0&&j>=0&&i<w&&j<h){const q=at[j*w+i];for(let k=0;k<3;k++)v[k]+=dye[3*q+k]**2;m++}
  return '#'+v.map(q=>Math.round(Math.sqrt(q/m)).toString(16).padStart(2,'0')).join('')}}]}};
const perInch=k=>.0254/Math.sqrt(k);
const SQUARES=[[.4,'#e8202a'],[.329,'#4a1a33'],[.274,'#8e69c8'],[.214,'#2c4569'],[.152,'#0b3ea8'],[.06,'#4eabd3']];
const heart=(x,y)=>{x/=.085;y=y/.085+.12;const a=x*x+y*y-1;return a*a*a-x*x*y*y*y};
// The order tufts go in: round the heart just inside its line, then down in rows, there and back, the pink a little behind the red.
const sew=(x,y,s)=>{const red=heart(x,y)<0,row=Math.floor((s+.0022*drift(x/.03,y/.09,41))/.0032),along=(row%2?1:-1)*x*.004;if(red&&(heart(x*1.05,y*1.05+.0005)>=0))return -9+Math.atan2(x,y+.01)/10;return -(row*.0032)+along+(red?0:.022)};
const diamond=(x,y)=>{const s=.088,u=Math.abs(step(x+s/2,s)-s/2),v=Math.abs(step(y+s/2,s)-s/2);return u+v<.031};
const wave=(x,y)=>{const r=y+.016*Math.sin(x*42);return .5+.5*Math.cos(r*2*Math.PI/.034)};
export const styles=[
 {id:'loop',name:'Loop pile',about:'Wool, 5 mm loops',make:async()=>({R:.1,layers:[{kind:'loop',yarn:WOOL,stitch:.0046,row:.0031,loop:.0145,fat:1.95,at:mixed(['#d9cdb6',.62],['#c0ae90',.22],['#8b7760',.11],['#5d5148',.05])}]})},
 {id:'chunky',name:'Chunky loop',about:'Four-strand wool, 13 mm loops',make:async()=>({R:.12,layers:[{kind:'loop',yarn:WOOL,stitch:.0112,row:.0064,loop:.034,fat:4.5,at:()=>'#2b7591'}]})},
 {id:'squares',name:'Cut pile',about:'Squares, acrylic, 13 mm',make:async()=>({R:.12,layers:[{yarn:ACRYLIC,stitch:.0031,mm:13,at:(x,y)=>{const r=2*Math.max(Math.abs(x),Math.abs(y));let c=SQUARES[0][1];for(const [s,q] of SQUARES)if(r<s)c=q;return c}}]})},
 {id:'grid',name:'Shorn round',about:'Grid, acrylic, 11 mm',make:async()=>{const m=GRID,Y=['#10143c','#0b3ea8','#371c62','#671261','#ac3a45'],W=.934,H=.574;return {R:.12,layers:[{yarn:ACRYLIC,stitch:.0031,mm:11,dome:.7,full:1.5,even:.8,at:(x,y)=>Y[+m.rows[Math.max(0,Math.min(m.H-1,Math.floor((.5-y/H)*m.H)))][Math.max(0,Math.min(m.W-1,Math.floor((x/W+.5)*m.W)))]]}]}}},
 {id:'cutloop',name:'Cut and loop',about:'Wool, 13 mm tufts over 5 mm loops',make:async()=>({R:.12,layers:[{yarn:WOOL,stitch:.0032,mm:13,where:diamond,at:()=>'#c8502e'},{kind:'loop',yarn:WOOL,stitch:.0046,row:.0031,loop:.0145,fat:1.95,where:(x,y)=>!diamond(x,y),light:.92,at:()=>'#eadfca'}]})},
 {id:'carved',name:'Carved',about:'Wool, shorn from 20 to 9 mm',make:async()=>({R:.12,layers:[{yarn:WOOL,stitch:.0032,mm:20,at:()=>'#f1e6d2',cut:(x,y)=>.45+.55*wave(x,y)**.7}]})},
 {id:'shag',name:'Shag',about:'Wool, 45 mm, loose enough to swing',make:async()=>({R:.12,under:.42,layers:[{kind:'shag',stitch:.0035,mm:45,at:mixed(['#c4452a',.6],['#d9683a',.25],['#9c2d22',.15])}]})},
 {id:'heart',name:'Half tufted',about:'Heart, acrylic, 18 mm, going in through the cloth',make:async()=>({R:.12,layers:[{yarn:ACRYLIC,stitch:.0032,mm:18,at:(x,y)=>heart(x,y)<0?'#d9273b':'#f3a3bf',edge:heart,sew}]})},
 {id:'park',name:'Many heights',about:'Central Park, wool, 7 to 14 mm',make:async()=>{const {w,h,at}=await parkMap(await (await fetch('assets/park-2.bin')).arrayBuffer()),S=STEP/10*.62,// A bigger ball is looked at nearer the middle of the rug, so the whole of it comes into view.
 kind=(x,y,R)=>{const f=Math.min(1,(.16/R)**1.5);return at[Math.max(0,Math.min(h-1,Math.floor((y+1.784*f)/S+h/2)))*w+Math.max(0,Math.min(w-1,Math.floor((x+.215*f)/S+w/2)))]};return {R:.16,layers:[{yarn:WOOL,stitch:.0031,mm:14,at:(x,y,i,z,R=.16)=>LOOKS.fall.dyes[kind(x,y,R)],cut:(x,y,R)=>KINDS[kind(x,y,R)][1]}]}}},
 {id:'landscapes',name:'Hand knotted, Louvre, 1680',about:'90 knots a square inch',make:knots('landscapes',{R:.24,stitch:perInch(90),mm:5.5,yarn:{fibre:'wool',tex:450,plies:2,tpi:5,pack:.32},light:2})},
 {id:'fame',name:'Hand knotted, Louvre, 1668–77',about:'90 knots a square inch',make:knots('fame',{R:.24,stitch:perInch(90),mm:5.5,yarn:{fibre:'wool',tex:450,plies:2,tpi:5,pack:.32},light:2.7})},
 {id:'ardabil',name:'Hand knotted, Ardabil, 1539–40',about:'340 knots a square inch',make:knots('ardabil',{R:.15,stitch:perInch(340),mm:2.4,yarn:{fibre:'wool',tex:120,plies:2,tpi:7,pack:.32},light:1.6})},
 {id:'braided',name:'Braided',about:'Hand braided wool, 12 mm',make:async()=>({R:.105,layers:[{kind:'braid',stitch:.012,mm:7,at:()=>'#694736',wool:['#a44831','#c57043','#e5c798','#537577','#284758','#71908a','#d4a66e','#843a30']}]})}
];
