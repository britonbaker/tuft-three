// A second scene built from ordinary three.js objects. No room-specific
// textures, baked light or shadow maps. The slider only changes the carpet.
import * as THREE from 'three/webgpu';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {addCarpet,naturalPile} from 'tuft-three';
import {tuftCamera} from 'tuft-three/camera';
import {makeStage} from './stage.mjs';
import {ballLoad} from './ball-load.mjs';
import {samples} from './samples.mjs';

const el=id=>document.getElementById(id),status=el('status');
const stage=await makeStage({bare:true}).catch(e=>{status.textContent=e.message;throw e});
const {scene,camera,controls,renderer,run}=stage;
renderer.shadowMap.enabled=false;
const sun=new THREE.DirectionalLight('#ffe5c1',3.6);
sun.position.set(-1,.69,.48);
scene.add(sun,new THREE.HemisphereLight('#fff8ef','#53677c',1.7));
// Scuffed paint on the wooden blocks and a mould line on the rubber ball.
// These are ordinary standard materials shared by both views.
function paint(rubber){
 const map=samples(),{data,width}=map.image;
 for(let i=0;i<data.length;i+=4){
  const seam=rubber?Math.abs((i/4)%width-width/2):Infinity;
  const v=rubber?226+data[i+1]*.11-(seam<1?55:seam===1?17:0)
    :174+data[i+3]*.42+data[i+1]*.045;
  data[i]=data[i+1]=data[i+2]=Math.min(255,v);data[i+3]=255;
 }
 return map;
}
const wood=paint(false),rubber=paint(true);
function place(shape,color,x,y,z,rotation=0,roughness=.55){
 const round=shape.type==='SphereGeometry',map=round?rubber:wood;
 const mesh=new THREE.Mesh(shape,new THREE.MeshStandardMaterial({color,roughness,map,bumpMap:map,bumpScale:round?.00034:.00017}));
 mesh.position.set(x,y,z);mesh.rotation.y=rotation;scene.add(mesh);return mesh;
}
const floor=place(new THREE.PlaneGeometry(2.7,2.7).rotateX(-Math.PI/2),'#526579',0,0,0);
const arch=new THREE.Shape();
arch.moveTo(-.139,0);arch.lineTo(-.139,.155);arch.lineTo(.139,.155);arch.lineTo(.139,0);
arch.lineTo(.081,0);arch.absarc(0,.018,.081,0,Math.PI,false);arch.lineTo(-.081,0);arch.closePath();
const bridge=new THREE.ExtrudeGeometry(arch,{depth:.078,bevelSegments:6,bevelSize:.004,bevelThickness:.004,curveSegments:32});
const uv=bridge.attributes.uv;
for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*3.3,uv.getY(i)*3.3);
place(bridge,'#f2b451',-.183,.009,-.091,.17,.48);
const block=(x,z,size,height,color,a)=>place(new RoundedBoxGeometry(size,height,size,4,.004),color,x,height/2+.006,z,a);
block(.098,-.153,.119,.23,'#337463',-.24);
block(.267,-.058,.105,.105,'#fae6ba',.56);
const home=.088,ball=place(new THREE.SphereGeometry(.068,96,64),'#c53b27',home,0,.157,1.36,.41);
ball.rotation.order='ZXY';ball.rotation.x=.27;
const spec={yarn:'reflect-wool',mm:15,stitch:.003};
ballLoad(ball,spec);

// This is all the carpet needs. Leave out lighting to keep stock shading.
const carpet=addCarpet(scene,{
 surface:floor,...naturalPile(spec),color:'#7795b2',under:'#465d71',
 colliders:[ball],lighting:'auto'
});
await carpet.ready.catch(e=>{status.textContent=e.message;throw e});
status.textContent='';
const lens=tuftCamera(renderer,scene,camera,{target:controls.target,carpet});
let framed,rolling=false,phase=0,travel=0,useLens=false;
const range=document.querySelector('.bar input'),bounce=el('bounce'),normalBounce=carpet.lighting.bounce;
bounce.onclick=()=>{
 carpet.lighting.bounce=carpet.lighting.bounce?0:normalBounce;
 bounce.ariaPressed=carpet.lighting.bounce>0;
};
function setLight(n){
 range.value=String(n);carpet.lighting.strength=n/100;
 bounce.disabled=n===0;
 el('off').ariaPressed=n===0;el('on').ariaPressed=n===100;
}
range.oninput=()=>setLight(range.valueAsNumber);
el('off').onclick=()=>setLight(0);el('on').onclick=()=>setLight(100);setLight(100);
el('lens').onclick=()=>{useLens=!useLens;el('lens').ariaPressed=useLens};
el('sun').onclick=()=>{
 sun.position.x*=-1;
 el('sun').ariaPressed=sun.position.x>0;
};
controls.maxPolarAngle=1.53;controls.minDistance=.052;controls.maxDistance=4;
function frame(view){
 const ratio=camera.aspect,dist=Math.max(.98,1.36/ratio);
 const tilt=THREE.MathUtils.clamp(.61+(.99-ratio)*.83,.61,1.12);
 const wide=dist*Math.cos(tilt),close=Math.max(.363,.323/ratio);
 const [eye,target]=view==='yarn'?[[.004,.056,.358],[-.024,.015,.276]]:
  view==='ball'?[[home+.21*close,.064+.415*close,.157+.89*close],[home,.062,.157]]:
  [[.016+.29*wide,.065+dist*Math.sin(tilt),.016+.957*wide],[.016,.065,.016]];
 controls.enableDamping=false;controls.update();controls.enableDamping=true;
 camera.position.set(...eye);controls.target.set(...target);controls.update();
 framed=view;for(const b of document.querySelectorAll('[data-view]'))b.ariaPressed=b.dataset.view===view;
}
for(const b of document.querySelectorAll('[data-view]'))b.onclick=()=>frame(b.dataset.view);
controls.addEventListener('start',()=>{framed=null;for(const b of document.querySelectorAll('[data-view]'))b.ariaPressed=false});
addEventListener('resize',()=>{if(framed)frame(framed)});
frame('setup');
function roll(start){
 if(!phase)travel=framed==='ball'?.095:.235;
 rolling=start;el('roll').textContent=start?'Stop ball':phase?'Resume':'Roll ball';el('roll').ariaPressed=start;
}
el('roll').onclick=()=>{if(framed==='yarn')frame('ball');roll(!rolling)};
run(dt=>{
 if(!rolling)return;
 phase=Math.min(1,phase+dt/4);
 const dx=Math.sin(Math.PI*2*phase)*Math.sin(Math.PI*phase)*travel;
 ball.position.x=home-dx;ball.rotation.z=dx/ball.geometry.parameters.radius;
 if(phase===1){phase=0;roll(false)}
},()=>useLens?lens.render():renderer.render(scene,camera));
globalThis.example={scene,camera,renderer,controls,carpet,floor,sun,ball,lens};
