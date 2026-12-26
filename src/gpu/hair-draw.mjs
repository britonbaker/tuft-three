// Single hairs from the WebGPU simulation.
import * as THREE from 'three/webgpu';
import {Fn,uniform,storage,wgsl,wgslFn,texture3D,sampler,positionGeometry,positionPrevious,instanceIndex,varying,transformNormalToView,normalize,float,interleavedGradientNoise,screenCoordinate} from 'three/tsl';
import {once} from './once.mjs';
import {StrandMaterial,coverSamples} from './strand-material.mjs';

const SUB=2;
const HAIR=P=>/*wgsl*/`
var<private> hDone:bool;var<private> hP:vec3f;var<private> hWas:vec3f;var<private> hN:vec3f;var<private> hT:vec3f;var<private> hDye:vec3f;var<private> hKnown:vec3f;
fn hAt(s:i32,k:i32)->vec3f{return hairPath.value[2*(s*${P}+clamp(k,0,${P-1}))].xyz;}
fn hDensity(g:texture_3d<f32>,s:sampler,o:vec4f,d:vec3f,p:vec3f)->f32{
 let q=(p-o.xyz)*o.w;if(any(q<vec3f(0.))||any(q>d)){return 0.;}return textureSampleLevel(g,s,q/d,0.).w;
}
// eye.w: pixels a radian; shape: radius, widening; shade: sun, all round, roots.
fn hairRun(p:vec3f,id:u32,g:texture_3d<f32>,s:sampler,origin:vec4f,dim:vec3f,eye:vec4f,sun:vec3f,shade:vec3f,shape:vec2f){
 if(hDone){return;}hDone=true;
 let S=i32(id);let t=p.y*${(P-1).toFixed(1)};let i=min(i32(t),${P-2});let f=t-f32(i);
 let b=hAt(S,i);let c=hAt(S,i+1);var a=2.*b-c;if(i>0){a=hAt(S,i-1);}var d=2.*c-b;if(i+2<${P}){d=hAt(S,i+2);}
 let at=.5*(2.*b+(c-a)*f+(2.*a-5.*b+4.*c-d)*f*f+(3.*b-a-3.*c+d)*f*f*f);
 hT=normalize(.5*((c-a)+2.*(2.*a-5.*b+4.*c-d)*f+3.*(3.*b-a-3.*c+d)*f*f)+vec3f(1.e-9));
 var E=eye.xyz-at;let far=max(length(E),1.e-6);E/=far;let side=normalize(cross(hT,E)+vec3f(1.e-9,0.,0.));
 let w=shape.x*shape.y*(1.-.8*p.y*p.y);let half_=max(w,.62*far/eye.w);
 hN=normalize(E-hT*dot(E,hT));let step_=1./origin.w;var depth=0.;
 // Light reaching this point through the hair between it and the sun, and
 // how buried it is for light from everywhere.
 for(var k=0;k<6;k++){depth+=hDensity(g,s,origin,dim,at+sun*step_*(f32(k)+.5));}
 hKnown=vec3f(w/half_,exp(-shade.x*depth),exp(-shade.y*hDensity(g,s,origin,dim,at+hN*step_*.5)));
 let own=fract(sin(f32(S)*12.9898)*43758.5453);let v=hairPath.value[2*S*${P}+1].w;
 let dye=vec3f(v-256.*floor(v/256.),floor(v/256.)-256.*floor(v/65536.),floor(v/65536.))/255.;
 hDye=dye*dye*(.86+.28*own)*mix(vec3f(shade.z),vec3f(1.),smoothstep(0.,.35,p.y));
 hP=at+side*p.x*half_;let k=S*${P}+i;hWas=hP-mix(b-hairLast.value[k].xyz,c-hairLast.value[k+1].xyz,f);
}
`;
const LOBES=/*wgsl*/`
fn hGauss(b:f32,x:f32)->f32{return exp(-.5*x*x/(b*b))/(2.5066283*b);}
fn hFresnel(c:f32)->f32{return .0465+(1.-.0465)*pow(1.-clamp(c,0.,1.),5.);}
// Reflection, transmission and the second reflection of one hair.
fn hLobes(T:vec3f,V:vec3f,L:vec3f,base:vec3f,spec:f32,through:f32)->vec3f{
 let sinL=clamp(dot(T,L),-1.,1.);let sinV=clamp(dot(T,V),-1.,1.);let cosD=cos(.5*abs(asin(sinV)-asin(sinL)));
 let Lp=L-sinL*T;let Vp=V-sinV*T;let cosPhi=dot(Lp,Vp)*inverseSqrt(dot(Lp,Lp)*dot(Vp,Vp)+1.e-4);let cosHalf=sqrt(clamp(.5+.5*cosPhi,0.,1.));
 let rough=.32;let shift=.035;let bR=rough*rough+.02;var S=vec3f(0.);
 S+=vec3f(hGauss(bR,sinL+sinV+2.*shift)*.25*cosHalf*hFresnel(sqrt(clamp(.5+.5*dot(L,V),0.,1.))))*spec;
 let a=1./(1.19/cosD+.36*cosD);let h=cosHalf*(1.+a*(.6-.8*cosPhi));var f=hFresnel(cosD*sqrt(clamp(1.-h*h,0.,1.)));
 S+=through*hGauss(.5*bR,sinL+sinV-shift)*exp(-3.65*cosPhi-3.98)*(1.-f)*(1.-f)*pow(base,vec3f(.5*sqrt(clamp(1.-h*h*a*a,0.,1.))/cosD));
 f=hFresnel(.5*cosD);
 S+=hGauss(2.*bR,sinL+sinV-4.*shift)*exp(17.*cosPhi-16.78)*(1.-f)*(1.-f)*f*pow(base,vec3f(.8/cosD));
 // Light scattered through many hairs, softly wrapped.
 let N=normalize(V-T*sinV);
 return S+sqrt(base)*base*.318*mix(clamp((dot(N,L)+1.)*.25,0.,1.),1.-abs(sinL),.33);
}
`;
export function hairDraw({G,sim,specular=1,through=1,root=.55,coverage}){
 const {N,P,voxel,dim,origin}=G,rings=(P-1)*SUB+1,position=[],index=[];
 for(let r=0;r<rings;r++)for(const e of [-1,1])position.push(e,r/(rings-1),0);
 for(let r=0;r<rings-1;r++){const v=2*r;index.push(v,v+1,v+2,v+2,v+1,v+3)}
 const geometry=new THREE.InstancedBufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(position,3));geometry.setIndex(index);geometry.instanceCount=N;
 const eye=uniform(new THREE.Vector4(0,0,1,720)),sun=uniform(new THREE.Vector3(0,1,0)),shade=uniform(new THREE.Vector3(1,1,root)),shape=uniform(new THREE.Vector2(G.o.radius,1)),tick=uniform(0);
 const crowd=texture3D(sim.grid),code=wgsl(HAIR(P),[storage(sim.shared.path,'vec4',N*P*2).toReadOnly().setName('hairPath'),storage(sim.shared.last,'vec4',N*P).toReadOnly().setName('hairLast')]);
 const a={p:positionGeometry,id:instanceIndex,g:crowd,s:sampler(crowd),origin:uniform(new THREE.Vector4(origin.x,origin.y,origin.z,1/voxel)),dim:uniform(dim),eye,sun,shade,shape};
 const hair=once(code,'hair','p:vec3f,id:u32,g:texture_3d<f32>,s:sampler,origin:vec4f,dim:vec3f,eye:vec4f,sun:vec3f,shade:vec3f,shape:vec2f','hairRun(p,id,g,s,origin,dim,eye,sun,shade,shape);'),get=(out,type)=>hair(out,type)(a);
 const m=new StrandMaterial({roughness:1,metalness:0,side:THREE.DoubleSide});m.name='Tuft hair';
 m.positionNode=Fn(()=>{const q=get('hP','vec3f').toVar();positionPrevious.assign(get('hWas','vec3f'));return q})();
 const T=normalize(varying(transformNormalToView(get('hT','vec3f')))),known=varying(get('hKnown','vec3f')),dye=varying(get('hDye','vec3f'));
 m.colorNode=dye;m.normalNode=normalize(varying(transformNormalToView(get('hN','vec3f'))));
 const lobes=wgslFn('fn hairLit(T:vec3f,V:vec3f,L:vec3f,base:vec3f,spec:f32,through:f32)->vec3f{return hLobes(T,V,L,base,spec,through)*3.14159;}',[wgsl(LOBES)]);
 m.strand={lit:(L,V)=>lobes({T,V,L,base:dye,spec:float(specular),through:float(through)}).mul(known.y),open:known.z,gloss:float(1),light:float(1),bounce:false};
 if(coverage==='samples')coverSamples(m,known.x.clamp(0,1));
 else m.maskNode=known.x.greaterThan(interleavedGradientNoise(screenCoordinate.xy.add(tick.mul(5.588238))).mul(.98).add(.01));
 const mesh=new THREE.Mesh(geometry,m);mesh.frustumCulled=false;mesh.receiveShadow=true;mesh.name='Tuft hair';
 const at=new THREE.Vector3(),to=new THREE.Vector3(),inv=new THREE.Matrix4(),size=new THREE.Vector2();let light=null,scene=null;
 return {mesh,shade:shade.value,
  view(camera,renderer){
   mesh.updateWorldMatrix(true,false);inv.copy(mesh.matrixWorld).invert();tick.value=(tick.value+1)%64;
   const target=renderer.getRenderTarget(),h=target?target.height:renderer.getDrawingBufferSize(size).y;
   at.setFromMatrixPosition(camera.matrixWorld).applyMatrix4(inv);eye.value.set(at.x,at.y,at.z,h*camera.projectionMatrix.elements[5]);
   // The brightest sun in the scene throws the hair's shade.
   let top=mesh;while(top.parent)top=top.parent;if(top!==scene){scene=top;light=null}
   if(!light?.parent){let best=0;scene.traverse(o=>{if(o.isDirectionalLight&&o.intensity>best){best=o.intensity;light=o}})}
   if(light){light.updateWorldMatrix(true,false);light.target.updateWorldMatrix(true,false);sun.value.copy(at.setFromMatrixPosition(light.matrixWorld).sub(to.setFromMatrixPosition(light.target.matrixWorld)).normalize()).transformDirection(inv)}
  },
  // Draw part of the strands, wider, when each is far under a pixel.
  lod(fraction){const k=Math.min(1,Math.max(.05,fraction));geometry.instanceCount=Math.ceil(N*k);shape.value.y=1/k},
  dispose(){mesh.removeFromParent();geometry.dispose();m.dispose()}};
}
