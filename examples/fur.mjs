// Thin hair on something that moves. Drag the ball and its fur trails behind.
import * as THREE from 'three/webgpu';
import {addStrands} from 'tuft-three';
import {makeStage} from './stage.mjs';

const {scene,run,controls,camera,under,renderer}=await makeStage({eye:[0,.16,.72],at:[0,.09,0]});
const ball=new THREE.Mesh(new THREE.SphereGeometry(.07,64,48),new THREE.MeshStandardMaterial({color:'#7a4a24',roughness:.9}));
ball.position.y=.11;ball.castShadow=true;scene.add(ball);
const fur=addStrands(scene,{preset:'fur',surface:ball,colliders:[ball],floor:0,length:.03,density:6.5e5,
 color:({p:[x,y,z]})=>Math.sin(x*70+2.2*Math.sin(y*50+z*24))>.45?'#4a2a16':'#c98a4b'});

// A spring takes it to the pointer.
const board=new THREE.Mesh(new THREE.PlaneGeometry(9,9),new THREE.MeshBasicMaterial());board.updateMatrixWorld();
const goal=ball.position.clone(),speed=new THREE.Vector3(),view=renderer.domElement;let held=false;
view.addEventListener('pointerdown',e=>{if(under(e,ball)){held=true;controls.enabled=false}},true);
addEventListener('pointermove',e=>{if(!held)return;board.quaternion.copy(camera.quaternion);board.updateMatrixWorld();const at=under(e,board);if(at)goal.copy(at).setY(Math.max(.105,at.y))});
for(const k of ['pointerup','pointercancel'])addEventListener(k,()=>{held=false;controls.enabled=true});
run((dt,t)=>{
 if(!held&&t>1)goal.set(.13*Math.sin(t*1.6),.12+.02*Math.sin(t*3.2),0);
 for(let i=0;i<4;i++){speed.addScaledVector(goal.clone().sub(ball.position),90*dt/4).multiplyScalar(Math.exp(-9*dt/4));ball.position.addScaledVector(speed,dt/4)}
 ball.rotation.z=-speed.x*.25;
});
globalThis.example={fur};
