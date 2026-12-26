// The same small room for every example: renderer, daylight, a floor that only shows shadows, a camera you can turn.
import * as THREE from 'three/webgpu';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';

// A bare stage leaves the sun, environment and floor to the example.
export async function makeStage({eye=[.5,.6,.8],at=[0,0,0],floor=0,wide=.7,bare=false}={}){
 if(!await navigator.gpu?.requestAdapter()){document.body.append('This page needs a browser with WebGPU.');throw Error('No WebGPU')}
 const renderer=new THREE.WebGPURenderer({antialias:true});await renderer.init();
 renderer.toneMapping=THREE.NeutralToneMapping;renderer.toneMappingExposure=1.15;
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;
 document.body.append(renderer.domElement);
 const scene=new THREE.Scene();scene.background=new THREE.Color('#c9c2b8');
 if(!bare){
  scene.environment=new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(),.04).texture;scene.environmentIntensity=.5;
 }
 // Strands are millimetres across, so the shadow box is kept tight round them.
 const sun=new THREE.DirectionalLight('#fff1dc',3.1);sun.position.set(-1.4,2.2,1.3);sun.castShadow=true;
 sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0003;sun.shadow.normalBias=.0012;sun.shadow.radius=4;
 Object.assign(sun.shadow.camera,{left:-wide,right:wide,top:wide,bottom:-wide,near:.2,far:6});if(!bare)scene.add(sun);
 const ground=new THREE.Mesh(new THREE.CircleGeometry(6,64).rotateX(-Math.PI/2),new THREE.ShadowMaterial({opacity:.38}));
 ground.position.y=floor;ground.receiveShadow=true;if(!bare)scene.add(ground);
 const camera=new THREE.PerspectiveCamera(32,1,.005,40);camera.position.set(...eye);
 const controls=new OrbitControls(camera,renderer.domElement);controls.target.set(...at);controls.enableDamping=true;controls.minDistance=.06;controls.maxDistance=4;
 const fit=()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setPixelRatio(Math.min(2,devicePixelRatio));renderer.setSize(innerWidth,innerHeight)};
 addEventListener('resize',fit);fit();
 const ray=new THREE.Raycaster(),spot=new THREE.Vector2();
 return {renderer,scene,camera,controls,
  // Where the pointer is on a mesh, in the world.
  under(e,mesh){spot.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);ray.setFromCamera(spot,camera);return ray.intersectObject(mesh)[0]?.point??null},
  run(each=()=>{},draw=()=>renderer.render(scene,camera)){let last=performance.now();globalThis.frames=0;
   renderer.setAnimationLoop(t=>{const dt=Math.min(.05,Math.max(0,(t-last)/1000));last=t;controls.update();each(dt,t/1000);draw();globalThis.frames++})}};
}
