// Small seamless material samples, in metres. Their mipmaps do the filtering
// as the camera moves between a room view and individual threads.
import * as THREE from 'three/webgpu';
import {opening} from './furniture.mjs';
import {positionLocal,positionWorld,cameraPosition,uv,
        texture,vec2,vec3,abs,mix,normalize,smoothstep,fract,fwidth,max,min,bumpMap,materialColor} from 'three/tsl';

import {samples} from './samples.mjs';

// The near branches are 1.5 m past the window. View rays see the tree,
// sunlight sees its silhouette. Broader mip levels soften the cast shadow.
function garden(){
 const canvas=document.createElement('canvas');canvas.width=2048;canvas.height=1024;
 const pen=canvas.getContext('2d');pen.setTransform(256,0,0,-256,1024,896);
 pen.lineCap='round';pen.strokeStyle=pen.fillStyle='#fff';
 let seed=213;
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
 function branch(z,y,a,len,n){
  const u=z+len*Math.cos(a),v=y+len*Math.sin(a);
  pen.lineWidth=.003+.085*len*len;pen.beginPath();pen.moveTo(z,y);
  pen.quadraticCurveTo((z+u)/2+.09*len,(y+v)/2-.035*len,u,v);pen.stroke();
  if(n<=2)for(let i=0;i<9;i++){
   const b=rnd()*Math.PI*2,r=.036+.094*rnd();
   pen.beginPath();pen.ellipse(u+r*Math.sin(b),v+r*Math.cos(b),.025+.037*rnd(),.012+.016*rnd(),b+rnd(),0,Math.PI*2);pen.fill();
  }
  if(!n)return;
  branch(u,v,a+.19+.48*rnd(),len*(.62+.15*rnd()),n-1);
  branch(u,v,a-.14-.57*rnd(),len*(.64+.16*rnd()),n-1);
 }
 branch(-2.74,-.55,1.48,1.06,7);branch(-2.72,.33,.65,.705,6);branch(-2.65,1.49,.25,.58,6);
 branch(1.7,2.89,3.98,.6,6);branch(.91,3.36,4.24,.46,6);
 const mask=new THREE.CanvasTexture(canvas);mask.flipY=false;
 return (point,ray,level)=>{
  const d=point.x.sub(opening.x-1.5).div(ray.x.negate().max(.01));
  const at=point.zy.add(ray.zy.mul(d)).mul(vec2(.125,-.25)).add(vec2(.5,.875));
  return texture(mask,at).level(level).a;
 };
}

export function finishRoom({paints,glass}){
 const map=samples(),p=positionLocal,w=positionWorld;
 const sample=q=>texture(map,q);
 const surface=(name,grain,amount,bump,roughness)=>{
  const m=paints.get(name);
  m.colorNode=materialColor.mul(grain.sub(.5).mul(amount).add(1));
  m.normalNode=bumpMap(grain,bump);
  m.roughnessNode=grain.sub(.5).mul(-.15).add(roughness??m.roughness).clamp(.12,1);
  return m;
 };
 // An oblique projection keeps the threads continuous over the rolled edges.
 const cloth=vec2(p.x.add(p.z.mul(.58)),p.y.add(p.z.mul(.86)));
 const linen=(name,repeat)=>{
  const t=sample(cloth.div(repeat)),fleck=sample(cloth.div(.31).add(.32));
  const yarn=t.r.mul(.78).add(t.g.mul(.22));
  const m=surface(name,yarn,.84,.46);
  m.colorNode=m.colorNode.mul(fleck.b.sub(.5).mul(.37).add(1));
 };
 linen('Linen',.087);linen('Twill',.114);linen('Cord',.05);
 const vertical=vec2(w.x.add(w.z),w.y);
 const plaster=sample(vertical.mul(4.3)),wash=sample(vertical.mul(.51));
 const wall=surface('Plaster',plaster.g,.18,.115);
 wall.colorNode=wall.colorNode.mul(wash.b.sub(.5).mul(.095).add(1));
 surface('Joinery',sample(vertical.mul(3)).g,.065,.045,.47);

 const wide=vec2(w.x.add(w.z.mul(.36)),w.z.sub(w.x.mul(.36)).add(w.y.mul(.39)));
 const top=sample(wide.mul(vec2(.95,2.75))),leg=sample(vec2(w.y,w.x.add(w.z)).mul(vec2(1.4,5)));
 const grain=mix(leg.a,top.a,smoothstep(.317,.335,w.y));
 const walnut=surface('Walnut',grain,1.64,.21,.42);
 walnut.colorNode=walnut.colorNode.mul(top.b.mul(.23).add(.81));
 const lines=fract(w.z.mul(6.5)),edge=min(lines,lines.oneMinus());
 const board=sample(w.xz.mul(vec2(.46,1.62)));
 const oak=surface('Oak',board.a,1.23,.175);
 oak.colorNode=oak.colorNode.mul(smoothstep(0,max(.009,fwidth(w.z).mul(6.5)),edge).mul(.56).add(.44));

 const speck=sample(uv().mul(vec2(2,1)));
 const clay=surface('Stoneware',speck.g,.19,.068,.26);
 const foot=smoothstep(.387,.3885,w.y.add(speck.b.mul(.002)));
 clay.colorNode=clay.colorNode.mul(smoothstep(.93,.995,speck.g).mul(-.72).add(1))
  .mul(mix(vec3(.59,.39,.27),vec3(1),foot));
 clay.roughnessNode=clay.roughnessNode.add(foot.oneMinus().mul(.38));
 const ball=surface('Ball',speck.g,.088,.122,.42);
 // A mould seam that turns with the ball, with a fine sanded surface.
 const seam=abs(p.y.add(p.x.mul(.54)).add(p.z.mul(.29)));
 const line=smoothstep(.00014,max(.00064,fwidth(seam)),seam);
 ball.colorNode=ball.colorNode.mul(line.mul(.125).add(.875)).mul(speck.b.mul(.07).add(.966));
 ball.roughnessNode=ball.roughnessNode.add(line.oneMinus().mul(.16));
 paints.get('Bronze').metalness=.64;paints.get('Brass').metalness=.77;

 const shade=paints.get('Shade'),woven=sample(uv().mul(vec2(10,2.66))).r;
 shade.normalNode=bumpMap(woven,.24);
 shade.emissiveNode=vec3(1,.644,.345).mul(woven.mul(.42).add(.86))
  .mul(smoothstep(0,.165,abs(p.y.sub(.024))).mul(-.46).add(1.35));
 // Hazy trees beyond the sash. Project the sky by viewing direction so it
 // stays in the distance when the camera moves past the window.
 const ray=normalize(w.sub(cameraPosition)),q=ray.zy.mul(vec2(1.06,.71)).add(.35);
 const tree=sample(q).b.mul(.78).add(sample(q.mul(3.9)).b.mul(.22));
 const gaps=smoothstep(.433,.69,tree.add(ray.y.mul(.85)));
 const sky=mix(vec3(6.5,6.14,4.64),vec3(3.88,5.78,8.2),smoothstep(-.2,.43,ray.y));
 const leaves=mix(vec3(.24,.33,.23),vec3(1.16,1.32,.84),tree);
 const cover=garden(),outside=mix(leaves,sky,gaps);
 glass.material.colorNode=mix(outside,leaves.mul(.45),cover(w,ray,2.7).mul(.83));
 return {cover};
}
