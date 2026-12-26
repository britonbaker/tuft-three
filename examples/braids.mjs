// Box braids on a head: a parted scalp, one braid a section, and they swing and touch as it turns.
import * as THREE from 'three/webgpu';
import {addStrands} from 'tuft-three';
import {makeStage} from './stage.mjs';
import {makeBust} from './head/bust.mjs';
import {fineHair} from './head/fine-hair.mjs';

const {scene,run}=await makeStage({eye:[.46,.12,.72],at:[0,-.075,0],floor:-.46,wide:.5});
// partScalp, inside, cuts the scalp into bricks 18 mm wide with 1 mm lines between them.
const head=makeBust({sections:{size:.018,line:.001},part:{side:0,back:1.5,width:.002}});
scene.add(head.root);scene.updateMatrixWorld();

// The short hair pulled flat from the lines into every braid.
const flat=addStrands(scene,{...fineHair(head,{color:'#462a1b'}),radius:.000075,surface:head.scalp,gravity:0,inertia:0,touch:false,colliders:[],shadows:false});
let braids;
function wear(preset){
 braids?.dispose();
 braids=addStrands(scene,{preset,surface:head.scalp,roots:head.plan.spots,colliders:head.colliders,color:'#643d29',shade:.45,comb:head.comb,shape:r=>head.shape(r,.21)});
}
wear('braids');
for(const b of document.querySelectorAll('[data-style]'))b.onclick=()=>{wear(b.dataset.style);for(const o of document.querySelectorAll('[data-style]'))o.ariaPressed=o===b};
run((dt,t)=>{head.skull.rotation.y=.5*Math.sin(t*1.1)*Math.min(1,t/3)});
globalThis.example={get braids(){return braids},flat};
