// Carpet a whole room. The floor is any flat mesh you already have: here an L, in the wood it was sold with.
import * as THREE from 'three/webgpu';
import {addCarpet} from 'tuft-three';
import {makeStage} from './stage.mjs';
import {furnish} from './furniture.mjs';
import {grid,squares} from '../demo/designs.mjs';

const {scene,camera,controls,renderer,under,run}=await makeStage({eye:[2.0,1.75,2.75],at:[-.3,.3,-.3],bare:true});
const {floor,ball,furniture}=furnish(scene);

const looks={
 grid:{color:grid,yarn:'red-heart-super-saver',mm:11},
 squares:{color:squares(.6),yarn:'red-heart-super-saver'},
 plain:{color:'#8f9a80'},
 shag:{preset:'shag',color:'#d8c7a6',shade:1}
};
let carpet;
async function lay(name){
 carpet?.dispose();
 // This is all of it.
 carpet=addCarpet(scene,{surface:floor,colliders:[ball,...furniture],...looks[name]});
 for(const b of document.querySelectorAll('[data-look]'))b.ariaPressed=b.dataset.look===name;
 await carpet.ready;
}
const ready=lay(new URLSearchParams(location.search).get('look')??'grid');
for(const b of document.querySelectorAll('[data-look]'))b.onclick=()=>lay(b.dataset.look);

// Roll the ball: it presses the pile down and leaves a track.
const view=renderer.domElement;let held=false;
view.addEventListener('pointerdown',e=>{if(under(e,ball)){held=true;controls.enabled=false}},true);
addEventListener('pointermove',e=>{const at=held&&under(e,floor);if(!at)return;
 const dx=at.x-ball.position.x,dz=at.z-ball.position.z;ball.position.x=at.x;ball.position.z=at.z;
 ball.rotateOnWorldAxis(new THREE.Vector3(dz,0,-dx).normalize(),Math.hypot(dx,dz)/.09)});
for(const k of ['pointerup','pointercancel'])addEventListener(k,()=>{held=false;controls.enabled=true});
controls.maxPolarAngle=1.5;controls.maxDistance=5;
run();
globalThis.example={get carpet(){return carpet},ready,camera,controls,ball,lay};
