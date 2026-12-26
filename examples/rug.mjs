// A rug from a real yarn. The pile recovers behind a rolling ball.
import * as THREE from 'three/webgpu';
import {addStrands,pileOf,strandsOf} from 'tuft-three';
import {makeStage} from './stage.mjs';

const {scene,run}=await makeStage({eye:[.55,.95,1.35],at:[0,0,.02]});

// The cloth the tufts go into, in metres.
const cloth=new THREE.Mesh(new THREE.PlaneGeometry(.9,.6),new THREE.MeshStandardMaterial({color:'#3c3532',roughness:1}));
cloth.rotation.x=-Math.PI/2;cloth.position.y=.002;cloth.receiveShadow=true;scene.add(cloth);

const ball=new THREE.Mesh(new THREE.SphereGeometry(.05,48,32),new THREE.MeshStandardMaterial({color:'#f4efe6',roughness:.35}));
ball.castShadow=true;scene.add(ball);

// Any picture can be a rug: say what colour the tuft at each place is.
function design(x,y){
 const edge=Math.min(.45-Math.abs(x),.3-Math.abs(y));
 if(edge<.035)return '#20304a';
 if(edge<.05)return '#e9dcc0';
 const u=Math.abs((x/.15%1+1.5)%1-.5),v=Math.abs((y/.15%1+1.5)%1-.5),d=u+v;
 return d<.16?'#e9dcc0':d<.3?'#20304a':d<.36?'#d9973f':'#a8392c';
}

// The yarn on the label, a stitch every 3.2 mm, cut 13 mm tall.
const pile=pileOf({yarn:'red-heart-super-saver',stitch:.0032,mm:13});
const rug=addStrands(scene,{...strandsOf(pile),surface:cloth,colliders:[ball],color:tuft=>design(tuft.p[0],tuft.p[1])});

const radius=ball.geometry.parameters.radius,axis=new THREE.Vector3();
const y=cloth.position.y+radius+(pile.mm-pile.sphereSink({kg:.18,radius}))/1000;
let placed=false;
run((dt,t)=>{
 const a=t*.7,x=.24*Math.cos(a),z=.13*Math.sin(2*a);
 const dx=x-ball.position.x,dz=z-ball.position.z;
 if(placed&&(dx||dz))ball.rotateOnWorldAxis(axis.set(dz,0,-dx).normalize(),Math.hypot(dx,dz)/radius);
 ball.position.set(x,y,z);
 placed=true;
});
globalThis.example={rug,pile,ball};
