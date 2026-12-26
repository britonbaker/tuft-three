// The sky and diffuse return are traced once against the actual furniture.
// The sun, ball, lamp, fibre lighting and pressure still run every frame.
import * as THREE from 'three/webgpu';
import {Fn,PCFShadowFilter,positionWorld,normalWorld,attribute,uniform,texture,vec2,vec3,vec4,
        abs,min,max,dot,normalize,length,mix,smoothstep} from 'three/tsl';
import {opening,toSun} from './furniture.mjs';
import {objectBounce,sphereReturn} from '../src/gpu/object-bounce.mjs';

// Project each pane at the actual shading point. Penumbra widens away
// from the window while the furniture keeps its own small shadow kernel.
const panes=Fn(([ray,spread])=>{
 const {x,z0,z1,sill,head,bar,rail}=opening,d=max(0,positionWorld.x.sub(x)).div(ray.x.negate().max(.001)).toVar();
 const z=positionWorld.z.add(d.mul(ray.z)),y=positionWorld.y.add(d.mul(ray.y));
 const blur=d.mul(spread).add(.004).toVar();
 const edge=min(min(z.sub(z0),z.negate().add(z1)),min(y.sub(sill),y.negate().add(head))).sub(.022);
 const gap=min(abs(z.sub(bar)),abs(y.sub(rail)));
 // Narrow muntins fade out as a reflection broadens.
 const barShadow=smoothstep(blur.negate(),blur,gap.sub(.024)).oneMinus().mul(blur.reciprocal().mul(.045).min(1));
 return smoothstep(blur.negate(),blur,edge).mul(barShadow.oneMinus()).mul(smoothstep(.04,.2,ray.x.negate()));
});

// A reflection ray sees the same opening from the cup, the wood, the
// moving ball and the metal. Diffuse irradiance already lives in the bake.
const reflection=Fn(builder=>{
 const ray=builder.context.getUV(),rough=builder.context.getTextureLevel();
 const room=mix(vec3(.074,.042,.048),vec3(.23,.196,.17),smoothstep(-.55,.1,ray.y));
 const sky=panes(ray,rough.mul(rough).mul(.82)).mul(vec3(2.4,2.71,3.03));
 return room.add(sky).mul(rough.mul(rough).oneMinus());
});

// Average the dye within one radius of the moving ball. A solid colour
// needs no sampling. Pattern coordinates run towards the back of the room.
function underside(ball){
 const dye=uniform(new THREE.Color()),last=new THREE.Vector3(),sample=new THREE.Color();
 let pattern;
 dye.onFrameUpdate(()=>{
  if(!pattern||last.distanceToSquared(ball.position)<.000002)return;
  last.copy(ball.position);dye.value.set(0);
  for(let i=0;i<64;i++){
   const d=ball.geometry.parameters.radius*Math.sqrt((i+.5)/64),a=i*2.39996323;
   dye.value.add(sample.set(pattern(last.x+d*Math.cos(a),-last.z+d*Math.sin(a))));
  }
  dye.value.multiplyScalar(1/64);
 });
 const tint=color=>{
  pattern=typeof color==='function'?color:null;
  if(pattern)last.setScalar(Infinity);else dye.value.set(color);
 };
 const grey=vec3(dot(dye,vec3(.2126,.7152,.0722)));
 const carpet=mix(dye,grey,.55).mul(1.28).add(vec3(.04,.037,.034));
 return {tint,carpet};
}

async function unpack(statics){
 const response=await fetch(new URL('./daylight.bin',import.meta.url));
 if(!response.ok)throw Error('The room needs daylight.bin alongside room.js. Run npm run build.');
 const stream=response.body.pipeThrough(new DecompressionStream('gzip'));
 const bytes=await new Response(stream).arrayBuffer(),h=new DataView(bytes);
 const w=h.getUint16(0,true),height=h.getUint16(2,true);
 const count=statics.reduce((n,m)=>n+m.geometry.attributes.position.count,0);
 if(h.getUint32(4,true)!==count||bytes.byteLength!==8+4*(w*height+count))
  throw Error('The room geometry changed. Run node scripts/bake-room.mjs and rebuild.');
 const map=new THREE.DataTexture(new Uint8Array(bytes,8,4*w*height),w,height);
 map.magFilter=map.minFilter=THREE.LinearFilter;map.needsUpdate=true;
 let offset=8+4*w*height;
 for(const {geometry:g} of statics){
  const n=4*g.attributes.position.count;
  g.setAttribute('daylight',new THREE.BufferAttribute(new Uint8Array(bytes,offset,n),4,true));
  offset+=n;
 }
 return map;
}

export async function lightRoom(scene,renderer,{statics,floor,sun,ball,paints},cover){
 const map=await unpack(statics);
 renderer.toneMapping=THREE.AgXToneMapping;renderer.toneMappingExposure=1.57;
 for(const name of ['Stoneware','Coffee','Ball','Walnut','Oak','Bronze','Brass'])paints.get(name).envNode=reflection();
 const leaf=cover(positionWorld,vec3(toSun),positionWorld.x.mul(.25).add(3.25));
 sun.shadow.filterNode=Fn(({depthTexture,shadowCoord,shadow,depthLayer})=>
  PCFShadowFilter({depthTexture,shadowCoord,shadow,depthLayer}).mul(panes(vec3(toSun),.008)).mul(leaf.mul(-.62).add(1)));
 const sky=vec3(1.6,1.98,2.55),bounced=vec3(.92,1.01,1.26);
 const decode=sample=>{
  const f=sample.mul(sample);
  return f.rgb.mul(bounced).add(sky.mul(f.a)).mul(Math.PI);
 };
 // Vertex lighting follows the static surfaces. On the floor sample in
 // world space, so there are no UV resets at the edges of carpet patches.
 const vertices=attribute('daylight','vec4');
 for(const m of statics)m.material.lightMapNode=decode(vertices);
 const {width:w,height:h}=map.image;
 const at=pos=>texture(map,pos.xz.mul(vec2((w-1)/(w*4.5),(h-1)/(h*3.6))).add(.5));
 const field=at(positionWorld),window=vec3(opening.x,1.55,opening.bar);
 const toward=normalize(window.sub(positionWorld)),centre=uniform(ball.position),R=ball.geometry.parameters.radius;
 // Fraction of the upward hemisphere blocked by a sphere. Window light
 // is also blocked to the far side of it. Evaluate this per tuft, not in UV.
 const shade=Fn(()=>{
  const v=centre.sub(positionWorld),dist=max(R,length(v)).toVar(),rad=dist.reciprocal().mul(R);
  const ceiling=rad.mul(rad).mul(v.y.div(dist).clamp()).clamp();
  const cover=smoothstep(.84,1,dot(normalize(v),toward)).mul(rad).mul(.7);
  const contact=smoothstep(R,R+.021,dist).oneMinus().mul(.86);
  return max(max(ceiling,cover),contact).mul(-.98).add(1);
 })();
 const ground=decode(field).mul(shade);
 floor.material.lightMapNode=ground;
 // The four-bounce map already contains the sofa, table and trim. Only
 // the free ball is missing from that trace. Share Auto's live response.
 const amount=uniform(.6),v=centre.sub(positionWorld);
 const {normal,share}=sphereReturn(v,max(R,length(v)),R);
 const returned={normal,color:uniform(ball.material.color).mul(share)};
 // The underside of the ball sees the rug, the top sees the room.
 const up=smoothstep(-.96,.12,normalWorld.y),{tint,carpet}=underside(ball),height=uniform(.011);
 const ballSky=decode(at(centre)).mul(dot(normalWorld,toward).mul(.75).add(.9).max(.25));
 const visible=smoothstep(height.sub(.005),height.add(.025),positionWorld.y).mul(.91).add(.09);
 ball.material.lightMapNode=mix(carpet,ballSky,up).mul(visible);
 ball.material.aoNode=visible;
 function room(material){
  material.lightMapNode=ground.mul(1.23);
  return {
   toward:vec4(toward,field.a.mul(2.4).add(.25).min(.96)),
   objects:objectBounce(material.strand,amount,[returned]),
   light({lightNode,lightColor}){
    return lightNode.light===sun?lightColor.mul(1.19):lightColor.mul(shade);
   },
   lift:()=>shade.mul(.24).add(.76)
  };
 }
 return {room,amount,tint(color,length){height.value=length;tint(color)}};
}
