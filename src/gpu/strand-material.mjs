// A standard material whose direct light is worked out by a hair model. Light
// from all round stays three's own, dimmed by how buried the hair is.
import * as THREE from 'three/webgpu';
import {positionViewDirection,vec3,vec4,mix,pow,clamp,dot,diffuseColor,uniform,cameraViewMatrix,smoothstep,normalize,sqrt,float} from 'three/tsl';

// How much shape the light from all round gives a tuft, where a scene says which side most of it comes from
// (context.strandToward: that way in the world, and its share). 0: the same light on every side.
export const relief=uniform(.4);

class StrandLighting extends THREE.PhysicalLightingModel{
 constructor(strand){super();this.strand=strand}
 direct({lightDirection,lightColor,lightNode,reflectedLight}){
  const {room}=this.strand;
  const lit=this.strand.lit(lightDirection,positionViewDirection);
  const flux=room?.resolve?room.resolve.direct(lit,lightDirection):lit;
  const incoming=room?room.light({lightNode,lightColor}):lightColor;
  reflectedLight.directDiffuse.addAssign(incoming.mul(room?.objects?flux.add(room.objects.direct(lightDirection)):flux));
 }
 indirect(builder){
  // The shade a picture finds in corners is measured as if everything were black. Between pale tufts light is handed on.
  const c=builder.context,found=c.indirectDiffuse,{hands}=this.strand;
  if(found&&hands){const f=found.toVar(),seen=pow(clamp(f.a.oneMinus(),.001,1),hands.mul(dot(clamp(diffuseColor.rgb,0,1),vec3(.21,.72,.07))).add(1).reciprocal());c.indirectDiffuse=vec4(f.rgb,seen.oneMinus())}
  super.indirect(builder);if(found)c.indirectDiffuse=found;
  const {reflectedLight}=builder.context,{open,gloss,light,bounce,halo}=this.strand;
  if(bounce){
   // Light that has bounced between hairs keeps their colour.
   const lets=clamp(open,.001,1).toVar();
   reflectedLight.indirectDiffuse.mulAssign(mix(vec3(lets),pow(vec3(lets),clamp(diffuseColor.rgb,0,1).mul(-.55).add(1)),.7).mul(light));
   reflectedLight.indirectSpecular.mulAssign(lets.mul(lets).mul(.5).mul(gloss).mul(light));
  }else{reflectedLight.indirectDiffuse.mulAssign(open.mul(light));reflectedLight.indirectSpecular.mulAssign(gloss)}
  const toward=builder.context.strandToward??this.strand.room?.toward,{face,along}=this.strand;
  if(toward&&face){
   const L=cameraViewMatrix.transformDirection(toward.xyz).toVar(),part=toward.w.mul(relief).mul(1.5).min(1).toVar(),turn=smoothstep(-.75,1,dot(normalize(face),L));
   reflectedLight.indirectDiffuse.mulAssign(mix(float(1),turn.mul(1.2).add(.3),part));
   // A window's worth of light also runs along the fibres as a soft shine.
   const h=dot(normalize(along),normalize(L.add(positionViewDirection))),shine=pow(sqrt(h.mul(h).oneMinus().max(0)),18).mul(turn).mul(clamp(open,0,1)).mul(part);
   reflectedLight.indirectDiffuse.addAssign(builder.context.irradiance.mul(mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.3,.59,.11)).add(.03)),.3)).mul(shine).mul(light).mul(.08));
  }
  // Loose hair on the outside catches light from all round as well as the sun's, so yarn looks woolly in the shade too.
  if(halo)reflectedLight.indirectDiffuse.addAssign(builder.context.irradiance.mul(halo).mul(light).mul(.25));
  // Cut pile hands light on from tuft to tuft and out again: pale pile most of it, dark pile little.
  const {room,pile}=this.strand,lift=room?.lift?.()??(pile&&room?.pile?mix(vec3(1),room.pile(clamp(diffuseColor.rgb,0,1)),pile):null);
  if(room?.resolve)reflectedLight.indirectDiffuse.assign(room.resolve.indirect(reflectedLight.indirectDiffuse,c.irradiance));
  if(room?.ambient){
   reflectedLight.indirectDiffuse.mulAssign(room.ambient);
   reflectedLight.indirectSpecular.mulAssign(room.ambient);
  }
  // The object replaces part of the blocked sky. Do not attenuate its
  // return by the very same sky occlusion again. Contact still applies.
  if(room?.objects)reflectedLight.indirectDiffuse.addAssign(room.objects.indirect(c.irradiance));
  if(lift){reflectedLight.directDiffuse.mulAssign(lift);reflectedLight.indirectDiffuse.mulAssign(lift)}
 }
}
// Cover a share of each pixel's samples, and leave the picture's own alpha
// alone, or a page behind the canvas shows through the hair.
export function coverSamples(m,alpha){
 Object.assign(m,{alphaToCoverage:true,opacityNode:alpha,maskNode:alpha.greaterThan(.002),blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.ZeroFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneFactor});
}
// strand: {lit(L,V) -> light sent to the eye, open, gloss, light, bounce, halo}.
// pile: 1 for cut pile standing up, out: the way it opens, for light from all round.
// hands: how much of the light that gets down between them pale tufts hand on, 0 for none.
// halo: share of light from all round that loose hair sends back, if it has any.
// room, if a scene has light of its own: light({lightNode,lightColor}) gives the
// colour a light arrives with, lift() what all diffuse light is raised by.
// Optional toward: vec4(direction to the main opening in world space, share of the fill).
export class StrandMaterial extends THREE.MeshStandardNodeMaterial{
 static get type(){return 'StrandMaterial'}
 constructor(options){super(options);this.strand=null}
 setupLightingModel(){return new StrandLighting(this.strand)}
}
