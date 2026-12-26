// A room to carpet: walls, a window, a sofa, a table and a lamp. Nothing here knows about the carpet.
import * as THREE from 'three/webgpu';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export function furnish(scene){
 const paint=(color,roughness=.9)=>new THREE.MeshStandardMaterial({color,roughness}),furniture=[];
 const add=(geometry,material,x,y,z,stands=false)=>{const m=new THREE.Mesh(geometry,material);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;scene.add(m);if(stands)furniture.push(m);return m};
 const box=(w,h,d,...a)=>add(new THREE.BoxGeometry(w,h,d),...a),soft=(w,h,d,r,...a)=>add(new RoundedBoxGeometry(w,h,d,5,r),...a);

 // The floor, 4.5 by 3.6 m with a corner out of it. The shape is drawn flat, then laid down.
 const L=new THREE.Shape([[-2.25,-1.8],[2.25,-1.8],[2.25,1.8],[1.1,1.8],[1.1,1.15],[-2.25,1.15]].map(p=>new THREE.Vector2(...p)));
 const floor=add(new THREE.ShapeGeometry(L).rotateX(-Math.PI/2),paint('#a97c50',.6),0,0,0);floor.castShadow=false;

 const wall=paint('#cfc7b8'),trim=paint('#ddd6c9',.6),H=2.5;
 box(3.55,H,.1,wall,-.575,H/2,-1.2);box(.1,H,.65,wall,1.15,H/2,-1.525);box(1.15,H,.1,wall,1.725,H/2,-1.85);
 // The left wall, with a window in it.
 box(.1,.85,3,wall,-2.3,.425,.3);box(.1,.35,3,wall,-2.3,H-.175,.3);box(.1,1.3,.55,wall,-2.3,1.5,-.925);box(.1,1.3,.75,wall,-2.3,1.5,1.425);
 for(const z of [-.65,.2,1.05])box(.05,1.3,.05,trim,-2.3,1.5,z);for(const y of [.85,1.5,2.15])box(.07,.05,1.75,trim,-2.3,y,.2);
 box(3.45,.09,.02,trim,-.525,.055,-1.14);box(.02,.09,2.95,trim,-2.24,.055,.3);

 const cloth=paint('#a9a08c'),wood=paint('#6d4527',.55);
 soft(1.7,.2,.78,.05,cloth,-.75,.27,-.7);soft(1.7,.5,.2,.08,cloth,-.75,.55,-1.0);
 for(const x of [-1.62,.12])soft(.18,.42,.78,.07,cloth,x,.37,-.7);
 for(const x of [-1.15,-.35])soft(.77,.15,.6,.06,cloth,x,.43,-.62);
 soft(.36,.36,.13,.06,paint('#b5552f'),-1.3,.64,-.8).rotation.set(-.3,.25,.06);
 for(const x of [-1.5,0])for(const z of [-1,-.4])add(new THREE.CylinderGeometry(.022,.018,.17,16),wood,x,.095,z,true);
 add(new THREE.CylinderGeometry(.36,.36,.03,64),wood,-.7,.36,.28);
 for(let k=0;k<3;k++){const a=k*2.094+.5;add(new THREE.CylinderGeometry(.018,.014,.34,16),wood,-.7+.25*Math.cos(a),.18,.28+.25*Math.sin(a),true)}
 add(new THREE.CylinderGeometry(.04,.032,.09,32),paint('#f2ece0',.4),-.62,.42,.22);
 add(new THREE.CylinderGeometry(.13,.14,.02,48),paint('#2b2927',.5),.62,.02,-.85,true);add(new THREE.CylinderGeometry(.009,.009,1.45,12),paint('#2b2927',.5),.62,.74,-.85);
 const shade=new THREE.MeshStandardMaterial({color:'#f6ead2',emissive:'#ffcf8a',emissiveIntensity:.55,side:THREE.DoubleSide});add(new THREE.CylinderGeometry(.12,.19,.26,48,1,true),shade,.62,1.5,-.85).castShadow=false;
 const ball=add(new THREE.SphereGeometry(.09,48,32),paint('#f2efe8',.4),.55,.096,.45);

 const sun=new THREE.DirectionalLight('#ffe9c9',4.2);sun.position.set(-3.6,3.1,1.5);sun.target.position.set(-.3,0,.1);sun.castShadow=true;
 sun.shadow.mapSize.set(4096,4096);Object.assign(sun.shadow.camera,{left:-2.9,right:2.9,top:2.4,bottom:-2.4,near:.2,far:9});sun.shadow.bias=-.0004;sun.shadow.normalBias=.004;sun.shadow.radius=3;scene.add(sun,sun.target);
 const lamp=new THREE.PointLight('#ffc98a',.7,4,2);lamp.position.set(.62,1.42,-.85);scene.add(lamp);
 return {floor,ball,furniture};
}
