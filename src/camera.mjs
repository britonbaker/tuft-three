// One draw of the strands supplies colour, depth and motion. This lets the
// camera resolve subpixel yarn without stepping the simulation a second time.
import * as THREE from 'three/webgpu';
import {Fn,If,pass,mrt,output,velocity,velocityViewZ,vec4,uniform,screenUV,length,smoothstep,
        getViewPosition,getScreenPosition,perspectiveDepthToViewZ,float,max,abs,interleavedGradientNoise,screenCoordinate} from 'three/tsl';
import {traa} from 'three/addons/tsl/display/TRAANode.js';
import {dof} from 'three/addons/tsl/display/DepthOfFieldNode.js';
import {keyLight,temporalTargets} from './gpu/carpet-light.mjs';
import {floorBounce} from './gpu/floor-bounce.mjs';

// A room-sized shadow map cannot see the gap between two plies. From
// the visible pile, test the first few millimetres toward the key light in
// the camera depth buffer. Keep this local and fade out well before the
// scale of a tuft drops below a pixel. The shadow map still does the room.
function contacts(color,depth,pile,camera,light,unit,near,far,bounce){
 const projection=uniform(camera.projectionMatrix),inverse=uniform(camera.projectionMatrixInverse);
 const view=uniform(camera.matrixWorldInverse);
 return Fn(()=>{
  const p=getViewPosition(screenUV,depth.r,inverse).toVar();
  const strength=smoothstep(.22,.89,p.z.negate().div(unit)).oneMinus().mul(pile).mul(light.w).toVar();
  const occlusion=float(0).toVar();
  If(strength.greaterThan(0),()=>{
   const ray=view.transformDirection(light.xyz).toVar();
   const jitter=interleavedGradientNoise(screenCoordinate.xy).toVar();
   const bias=p.z.mul(-.00051).add(unit.mul(.000074)).toVar();
   for(let i=0;i<7;i++){
    const t=jitter.add(i+.75).pow2().mul(.00013).mul(unit);
    const q=p.add(ray.mul(t)).toVar(),uv=getScreenPosition(q,projection).toVar();
    const z=perspectiveDepthToViewZ(depth.sample(uv).level(0).r,near,far);
    const gap=z.sub(q.z).toVar();
    const hit=smoothstep(bias,bias.mul(3.5),gap).mul(smoothstep(.003,.009,gap.div(unit)).oneMinus());
    const edge=max(abs(uv.x.sub(.5)),abs(uv.y.sub(.5)));
    occlusion.assign(max(occlusion,hit.mul(smoothstep(.493,.5,edge).oneMinus()).mul(1-i*.08)));
   }
  });
  const resolved=color.rgb.mul(occlusion.mul(strength).mul(-.45).add(1));
  return vec4(bounce?resolved.mul(bounce.tint(p,pile)):resolved,color.a);
 })();
}

// An optional whole-frame pass. No changes to the application's render
// loop, lights, exposure or camera settings. A target opts into lens blur.
export function tuftCamera(renderer,scene,camera,{target,carpet,unit=carpet?.tiles?.[0]?.options.unit??1,vignette=0}={}){
 if(!camera?.isPerspectiveCamera||renderer.logarithmicDepthBuffer||renderer.reversedDepthBuffer)
  throw TypeError('Use a perspective camera with standard depth for tuftCamera');
 if(!Number.isFinite(unit)||unit<=0)throw RangeError('unit is how many scene units a metre is');
 if(target!=null&&!target.isVector3)throw TypeError('Pass a world-space Vector3 as target, or omit it for sharp focus');
 if(!Number.isFinite(vignette)||vignette<0||vignette>1)throw RangeError('Use a vignette from 0 to 1');
 const bounce=carpet?floorBounce(carpet,camera):null;
 const image=pass(scene,camera,{samples:0});
 // The spare channel of the motion buffer tells carpet from furniture.
 const pile=uniform(0).onObjectUpdate(({material})=>material?.strand?1:0);
 const attachments=mrt({output,velocity:vec4(velocity,velocityViewZ,pile)});
 temporalTargets.add(attachments);image.setMRT(attachments);
 const color=image.getTextureNode(),depth=image.getTextureNode('depth'),speed=image.getTextureNode('velocity');
 const light=uniform(new THREE.Vector4(0,1,0,0)),near=uniform(camera.near),far=uniform(camera.far);
 const detail=contacts(color,depth,speed.w,camera,light,uniform(unit),near,far,bounce);
 const smooth=traa(detail,depth,speed,camera);
 const focus=uniform(2),reach=uniform(2),size=uniform(1);
 const lens=target?dof(smooth,image.getViewZNode(),focus,reach,size):smooth;
 const pipeline=new THREE.RenderPipeline(renderer);
 const edge=smoothstep(.24,.76,length(screenUV.sub(.5)));
 pipeline.outputNode=vignette?vec4(lens.rgb.mul(edge.mul(-vignette).add(1)),lens.a):lens;
 const here=new THREE.Vector3(),buffer=new THREE.Vector2();
 let disposed=false;
 function render(){
  if(disposed)throw Error('This tuftCamera was disposed');
  camera.getWorldPosition(here);
  const {key,direction}=keyLight(scene,target??here,camera);
  light.value.set(direction.x,direction.y,direction.z,key?1:0);
  near.value=camera.near;far.value=camera.far;
  if(target){
   const d=Math.max(camera.near,here.distanceTo(target));
   focus.value=d;reach.value=Math.max(.045*unit,1.25*d);
   size.value=renderer.getDrawingBufferSize(buffer).y*Math.min(.008,.0021/Math.max(.19,d/unit));
  }
  pipeline.render();
 }
 function dispose(){
  if(disposed)return;
  disposed=true;pipeline.dispose();
  if(lens!==smooth)lens.dispose();
  smooth.beautyNode.dispose();smooth.dispose();image.dispose();bounce?.dispose();
 }
 return {render,dispose};
}
