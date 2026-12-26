// Light arriving back at a strand after a single diffuse reflection.
// All source colours, light inputs and yarn dyes here are linear.
import {cameraViewMatrix,diffuseColor,dot,float,smoothstep,vec3,vec4} from 'three/tsl';

// The projected solid angle of a sphere over a horizontal receiver is
// (r/d)^2 cos(theta). Keep the pinched centre dark. In the outer part of
// the footprint the yarn can see the side of the ball as well as its base.
export function sphereReturn(offset,distance,radius){
 const dir=offset.div(distance),gap=distance.sub(radius);
 const share=float(radius).div(distance).pow2().mul(dir.y.clamp())
  .mul(smoothstep(.0005,.012,gap)).mul(smoothstep(.10,.32,gap).oneMinus());
 return {normal:dir.negate(),share};
}

// Each source stores its colour times its share of the visible hemisphere,
// and a mean surface normal facing the carpet. Use the real, shadowed
// incident lights and the scene's existing diffuse fill. No emissive term.
export function objectBounce(strand,amount,sources){
 const receive=diffuseColor.rgb.clamp().mul(strand.open.clamp()).mul(strand.light).mul(amount).mul(1/Math.PI);
 const terms=sources.map(({color,normal})=>{
  const n=cameraViewMatrix.mul(vec4(normal,0)).xyz;
  // Fibres on the side facing the object receive more than the far side.
  const turn=strand.face?dot(strand.face,n).clamp(-1,1).mul(-.32).add(.76):float(.76);
  const response=color.mul(receive).mul(turn);
  return {response,n,sky:normal.y.mul(.35).add(.55).clamp()};
 });
 return {
  direct:L=>terms.reduce((sum,t)=>sum.add(t.response.mul(dot(t.n,L).clamp())),vec3(0)),
  indirect:irradiance=>terms.reduce((sum,t)=>sum.add(t.response.mul(t.sky)),vec3(0)).mul(irradiance)
 };
}
