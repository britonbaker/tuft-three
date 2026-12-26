// Tuft a rug by hand: drag over the cloth and the tufts go in one by one.
import * as THREE from 'three/webgpu';
import {addStrands,pileOf,strandsOf} from 'tuft-three';
import {makeStage} from './stage.mjs';

const {scene,run,controls,under,renderer}=await makeStage({eye:[0,.72,.5],at:[0,0,.01]});
// The left button and one finger tuft. The right button and two fingers move the camera.
controls.mouseButtons={RIGHT:THREE.MOUSE.ROTATE,MIDDLE:THREE.MOUSE.PAN};controls.touches={TWO:THREE.TOUCH.DOLLY_ROTATE};

const cloth=new THREE.Mesh(new THREE.PlaneGeometry(.6,.44),new THREE.MeshStandardMaterial({color:'#8f897f',roughness:1}));
cloth.rotation.x=-Math.PI/2;cloth.position.y=.002;cloth.receiveShadow=true;scene.add(cloth);

// Every tuft the cloth has room for is there from the start, cut to nothing.
const rug=addStrands(scene,{...strandsOf(pileOf({yarn:'reflect-wool',stitch:.0034,mm:14})),surface:cloth,cuts:'none',color:'#f3e9d8'});

let dye=new THREE.Color('#c8452e'),from=null;
const width=.013;
function tuft(at){
 const p=cloth.worldToLocal(at.clone()),a=from??p,dx=p.x-a.x,dy=p.y-a.y,long=dx*dx+dy*dy;from=p;
 rug.roots.forEach(({p:[x,y]},i)=>{
  // How far this tuft is from the line the gun has just gone along.
  const f=long?Math.max(0,Math.min(1,((x-a.x)*dx+(y-a.y)*dy)/long)):0;
  if(Math.hypot(x-a.x-f*dx,y-a.y-f*dy)<width){rug.tint(i,dye);rug.keep(i,1)}
 });
}
const view=renderer.domElement;view.style.touchAction='none';view.style.cursor='crosshair';
let down=false;
view.addEventListener('pointerdown',e=>{if(e.button||!e.isPrimary)return;down=true;from=null;const at=under(e,cloth);if(at)tuft(at)});
view.addEventListener('pointermove',e=>{if(!down||!e.isPrimary)return;const at=under(e,cloth);if(at)tuft(at);else from=null});
for(const k of ['pointerup','pointercancel'])addEventListener(k,()=>{down=false;from=null});

// Yarns to pick from, and a start so the cloth is not bare.
const yarns=document.getElementById('yarns');
for(const [name,c] of [['Red','#c8452e'],['Gold','#e0a33a'],['Green','#4f7048'],['Blue','#2c5a86'],['Cream','#f3e9d8']]){
 const b=document.createElement('button');b.type='button';b.style.background=c;b.ariaLabel=name;b.ariaPressed=name==='Red';
 b.onclick=()=>{dye=new THREE.Color(c);for(const o of yarns.children)o.ariaPressed=o===b};yarns.append(b);
}
for(let k=0;k<=60;k++){const a=k/60*2*Math.PI;tuft(cloth.localToWorld(new THREE.Vector3(.11*Math.sin(a)**3*1.1,.085*Math.cos(a)-.033*Math.cos(2*a)-.013*Math.cos(3*a),0)))}
from=null;
run();
globalThis.example={rug};
