// What can be checked without a graphics card.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three/webgpu';
import {strandPresets,pileOf,strandsOf,yarns,grownElsewhere,naturalPile,addCarpet} from '../src/index.mjs';
import {floorLight} from '../src/floor-light.mjs';
import {diffuseOf} from '../src/reflectance.mjs';
import {keyLight} from '../src/gpu/carpet-light.mjs';
import {prepare,surroundings,worldColliders} from '../src/strand-groom.mjs';
import {dyeMap} from '../src/gpu/floor-bounce.mjs';
import {tuftCamera} from '../src/camera.mjs';

test('every yarn makes a pile',()=>{
 for(const yarn in yarns){const o=strandsOf(pileOf({yarn,stitch:.0032,mm:13}));assert.ok(o.length>.01&&o.length<=.013,yarn);assert.ok(o.radius>0)}
});
test('a sphere settles until the pressure over its circular footprint supports its weight',()=>{
 const pile=pileOf({yarn:'red-heart-super-saver',stitch:.003,mm:15});
 const sink=(kg,radius=.09)=>pile.sphereSink({kg,radius});
 assert.equal(sink(0),0);
 assert.ok(sink(.05)<sink(.42)&&sink(.42)<sink(2.5));
 assert.ok(sink(.42,.045)>sink(.42)&&sink(.42)>sink(.42,.18));
 assert.ok(sink(500,.003)<=3);
 for(const bad of [-1,NaN,Infinity])assert.throws(()=>sink(bad),RangeError);
 for(const bad of [-1,0,NaN,Infinity])assert.throws(()=>sink(1,bad),RangeError);
 // Independent check: sample equal-area rings and invert the flat
 // plate curve on each ring instead of using the analytic integral.
 for(const kg of [.05,.42,2.5]){
  const d=sink(kg)/1000,r=.09,n=256,area=Math.PI*d*(2*r-d);
  let load=0;
  for(let k=0;k<n;k++){
   const r2=area*(k+.5)/(Math.PI*n),depth=(Math.sqrt(r*r-r2)-r+d)*1000;
   let a=0,b=1000;
   for(let i=0;i<36;i++){
    const m=(a+b)/2;
    if(pile.sink(m)<depth)a=m;else b=m;
   }
   load+=1000*(a+b)/2*area/n;
  }
  assert.ok(Math.abs(load/9.81-kg)<.00001,kg+' kg');
 }
});
test('rolling contact cancels translation at the bottom, including substeps and a rotated centimetre floor',()=>{
 const scene=new THREE.Scene(),surface=new THREE.Mesh(new THREE.PlaneGeometry(24,24));
 surface.rotation.x=-Math.PI/2;
 const ball=new THREE.Mesh(new THREE.SphereGeometry(9));
 ball.position.y=10;scene.add(surface,ball);scene.updateMatrixWorld();
 const g=prepare({surface,unit:100,...naturalPile(),colliders:[ball],sleep:.1});
 const around=surroundings(scene,g,new THREE.Group());
 const step=()=>{const {n}=around.advance(1/30);assert.equal(n,4);around.setColliders(1,n)};
 const vel=()=>around.U.uSphereVel.value[0],spin=()=>around.U.uSphereSpin.value[0];
 step();assert.equal(spin().length(),0);
 for(const sign of [1,-1]){
  ball.position.x+=sign*1.2;
  ball.rotateOnWorldAxis(new THREE.Vector3(0,0,1),-sign*1.2/9);
  step();
  const contact=vel().clone().add(spin().clone().cross(new THREE.Vector3(0,0,-1)));
  assert.ok(Math.abs(vel().x-sign*.003)<1e-8);
  assert.ok(contact.length()<1e-8);
 }
 ball.position.x+=1.2;step();
 assert.ok(vel().x>.0029&&spin().length()<1e-8);
 assert.equal(around.advance(.2).asleep,true);
 ball.rotation.z+=.1;step();
 assert.ok(spin().length()>.002&&vel().length()<1e-8);
});
test('the presets named in the README are there',()=>{
 for(const k of ['plush','shag','braids','twists','locs','chunky','fur','hair'])assert.ok(strandPresets[k],k);
});
test('a rug grows one tuft a stitch, and the same one each time',()=>{
 const surface=new THREE.Mesh(new THREE.PlaneGeometry(.1,.1)),o={...strandsOf(pileOf({yarn:'reflect-wool',stitch:.0034,mm:14})),surface};
 const a=grownElsewhere(o),b=grownElsewhere(o),tufts=a.roots.length/3/(o.legs??1);
 assert.ok(Math.abs(tufts-(.1/.0034)**2)<70,'tufts: '+tufts);assert.deepEqual(a.rest,b.rest);
});
test('a wrong preset says which there are',()=>{
 assert.throws(()=>grownElsewhere({preset:'carpet',surface:new THREE.Mesh(new THREE.PlaneGeometry(.1,.1))}),/plush/);
});
test('the endless Grid and Squares give a dye everywhere, and Squares meets itself',async()=>{
 const {build}=await import('esbuild'),out=await build({entryPoints:[new URL('../demo/designs.mjs',import.meta.url).pathname.replace(/^\/(\w:)/,'$1')],bundle:true,format:'esm',write:false});
 const {grid,squares}=await import('data:text/javascript;base64,'+Buffer.from(out.outputFiles[0].text).toString('base64')),s=squares(.6);
 for(let i=0;i<4000;i++){const x=(i*.0137)%9-4.5,y=(i*.0211)%7-3.5;assert.match(grid(x,y),/^#[0-9a-f]{6}$/);assert.equal(s(x,y),s(x+.6,y-1.2))}
});
test('a carpet says what is wrong with a floor',async()=>{
 const {addCarpet}=await import('../src/index.mjs'),scene=new THREE.Scene(),wall=new THREE.Mesh(new THREE.PlaneGeometry(1,1));
 assert.throws(()=>addCarpet(scene,{surface:wall}),/faces up/);
 const steps=new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute([0,0,0,0,0,1,1,0,0, 0,1,0,0,1,1,1,1,0],3));
 assert.throws(()=>addCarpet(scene,{surface:new THREE.Mesh(steps)}),/not level/);
});

test('the round shear is still available separately for the spheres',async()=>{
 const {cutPile,roundGrid}=await import('../demo/cut-pile.mjs');
 const spec={yarn:'red-heart-super-saver',stitch:.0032,mm:11};
 const flat=cutPile({...spec,...roundGrid}),sphere=cutPile({...spec,...roundGrid},.12);
 assert.equal(flat.form.gpu.ball,0);assert.equal(sphere.form.gpu.ball,.12);
 assert.deepEqual(flat.form.gpu,{...sphere.form.gpu,ball:0});
 assert.equal(flat.form.gpu.dome,.7);assert.equal(flat.form.tip,1.5);
 assert.equal(flat.form.gpu.lock,undefined);assert.ok(cutPile(spec).form.gpu.lock);
});

test('the natural cut grows varied, leaning, four-ply tufts at the requested spacing',()=>{
 const o=naturalPile(),surface=new THREE.Mesh(new THREE.PlaneGeometry(.09,.09));
 const a=grownElsewhere({...o,surface}),b=grownElsewhere({...o,surface});
 assert.equal(o.form.gpu.lock.plies,4);assert.equal(o.form.gpu.bunches,8);
 assert.equal(o.length,.015);assert.equal(o.spacing,.003);assert.equal(o.legs,1);
 assert.equal(a.N,900);assert.deepEqual(a.rest,b.rest);
 const n=a.rest.length/a.N,tips=[],offsets=[];
 for(let i=0;i<a.rest.length;i+=n){
  tips.push(a.rest[i+n-2]);
  offsets.push(Math.hypot(a.rest[i+n-4]-a.rest[i],a.rest[i+n-3]-a.rest[i+1]));
 }
 assert.ok(Math.max(...tips)-Math.min(...tips)>.0015);
 assert.ok(offsets.filter(d=>d>.001).length>a.N*.6);
 const wool=naturalPile({yarn:'reflect-wool',mm:17,stitch:.0035});
 assert.equal(wool.form.gpu.lock.plies,3);assert.equal(wool.length,.017);
 const thin=naturalPile({yarn:'maysville-8-4',stitch:.006});
 assert.equal(thin.legs,2);assert.equal(thin.form.gpu.bunches,thin.form.gpu.lock.plies);
 assert.throws(()=>naturalPile({mm:Infinity}),/height/);
 assert.throws(()=>naturalPile({stitch:0}),/stitch/);
});

function fixture(unit=1){
 const scene=new THREE.Scene(),surface=new THREE.Mesh(new THREE.PlaneGeometry(.6*unit,.4*unit).rotateX(-Math.PI/2));
 const group=new THREE.Group(),box=new THREE.Mesh(new THREE.BoxGeometry(.1*unit,.06*unit,.1*unit));
 scene.add(surface,group);group.add(box);
 group.position.set(.01*unit,.02*unit,0);box.position.set(-.01*unit,.08*unit,0);
 return {scene,surface,box,group,bounds:{surface,unit,x0:-.3,x1:.3,z0:-.2,z1:.2,y:.015,colliders:[]}};
}
test('local shading respects transforms, world units, moving props and a moving sun',()=>{
 const {scene,box,group,bounds}=fixture(100);
 const field=floorLight(scene,bounds,[]),{w,h,pixels}=field;
 const at=(x,channel)=>pixels[4*(Math.round((x+.3)/.6*(w-1))+w*Math.floor(h/2))+channel];
 assert.ok(at(0,0)<at(.26,0)-60);
 field.sunlight(new THREE.Vector3(1,1,0));assert.equal(at(-.09,3),0);assert.equal(at(.09,3),255);
 field.sunlight(new THREE.Vector3(-1,1,0));assert.equal(at(.09,3),0);assert.equal(at(-.09,3),255);
 field.sunlight(null);assert.equal(at(.09,3),255);
 const open=()=>{field.refresh();field.sunlight(new THREE.Vector3(0,1,0));assert.equal(at(0,0),255);assert.equal(at(0,3),255)};
 group.visible=false;open();group.visible=true;
 box.material.transparent=true;open();box.material.transparent=false;
 box.layers.set(3);open();box.layers.set(0);
 bounds.colliders.push(box);open();bounds.colliders.pop();
 group.position.y=260;open();group.position.y=2;
 group.position.x=17;field.refresh();assert.ok(at(.16,0)<at(-.16,0));
 box.material=Array(6).fill(box.material);field.refresh();assert.ok(at(.16,0)<at(-.16,0));
 box.geometry.setDrawRange(0,0);field.refresh();assert.equal(at(.16,0),255);
});

test('diffuse return reads linear paint and CPU texture data without changing either',()=>{
 const color=new THREE.Color(.8,.6,.4);
 const raw=new Uint8Array([255,128,0,255,0,128,255,255]),map=new THREE.DataTexture(raw,2,1);
 map.colorSpace=THREE.SRGBColorSpace;
 const m=new THREE.MeshStandardMaterial({color,metalness:.25,map});
 const sample=diffuseOf(m);
 assert.ok(Math.abs(sample.r-.3)<1e-6&&Math.abs(sample.g-.09714)<.0001&&Math.abs(sample.b-.15)<1e-6);
 assert.ok(m.color.equals(color));assert.deepEqual([...raw],[255,128,0,255,0,128,255,255]);
 raw.fill(255);map.needsUpdate=true;
 assert.ok(diffuseOf(m).equals(color.clone().multiplyScalar(.75)));
 for(const [key,value] of [['visible',false],['transparent',true],['colorWrite',false],['metalness',1]]){
  const previous=m[key];m[key]=value;assert.equal(diffuseOf(m).getHex(),0,key);m[key]=previous;
 }
 assert.equal(diffuseOf(undefined).getHex(),0);
 assert.equal(diffuseOf(new THREE.MeshBasicMaterial()).getHex(),0);
 map.dispose();m.dispose();
});

test('fixed surfaces return the nearest visible paint and preserve its facing in centimetres',()=>{
 const {scene,box,group,bounds}=fixture(100);
 box.material=new THREE.MeshStandardMaterial({color:0xff0000});
 group.position.y=-3;
 const field=floorLight(scene,bounds,[]),{w,h,returned,facing}=field;
 const at=(a,x)=>{const k=4*(Math.round((x+.3)/.6*(w-1))+w*Math.floor(h/2));return [...a.slice(k,k+3)]};
 const near=at(returned,.065);
 assert.ok(near[0]>70&&near[1]===0&&near[2]===0);
 assert.ok(at(returned,.20)[0]<near[0]/3);
 assert.ok(at(facing,.065)[0]>210&&at(facing,-.065)[0]<46);
 group.scale.x=-1;group.position.x=-1;field.refresh();
 assert.deepEqual(at(returned,.065),near);assert.ok(at(facing,.065)[0]>210);
 box.material.color.set(0x0000ff);field.refresh();
 assert.deepEqual(at(returned,.065),[0,0,near[0]]);
 // A mesh registered for live pressure must never also leave a baked tint.
 bounds.colliders.push(box);field.refresh();
 assert.deepEqual(at(returned,.065),[0,0,0]);
 bounds.colliders.pop();box.position.y=45;field.refresh();
 assert.deepEqual(at(returned,.065),[0,0,0]);
});

test('an opaque screen blocks colour behind it even when it is a black surface',()=>{
 const {scene,surface,bounds}=fixture();
 const wall=(color,x)=>{
  const m=new THREE.Mesh(new THREE.BoxGeometry(.01,.25,.6),new THREE.MeshStandardMaterial({color}));
  m.position.set(x,.125,0);scene.add(m);return m;
 };
 const far=wall(0xff0000,.068),front=wall(0x000000,.026);
 const a=floorLight(scene,{...bounds,surface},[]),centre=4*(Math.floor(a.h/2)*a.w+Math.floor(a.w/2));
 const read=()=>Array.from(a.returned.slice(centre,centre+3));
 assert.deepEqual(read(),[0,0,0]);
 front.visible=false;a.refresh();assert.ok(read()[0]>60);
 front.visible=true;front.material.color.set(0x00ff00);a.refresh();
 assert.equal(read()[0],0);assert.ok(read()[1]>90);
 front.material.metalness=1;a.refresh();assert.deepEqual(read(),[0,0,0]);
 front.visible=false;far.visible=false;a.refresh();assert.deepEqual(read(),[0,0,0]);
});

test('the dominant light is read in world space and obeys layers, cone, distance and visibility',()=>{
 const {scene,group}=fixture(),camera=new THREE.PerspectiveCamera(),centre=new THREE.Vector3();
 const a=new THREE.DirectionalLight('white',1),b=new THREE.SpotLight('white',20,4,.11);
 scene.add(a,b.target);group.add(b);group.position.set(0,0,0);group.rotation.y=Math.PI/2;
 b.position.set(0,1,1);
 const active=()=>keyLight(scene,centre,camera);
 assert.equal(active().key,b);assert.ok(active().direction.x>.7);
 b.target.position.x=3;assert.equal(active().key,a);b.target.position.x=0;
 b.distance=.1;assert.equal(active().key,a);b.distance=4;
 group.visible=false;assert.equal(active().key,a);group.visible=true;
 b.layers.set(1);a.intensity=0;assert.equal(active().key,null);
});

test('sunlight can return to shaded yarn without doubling existing fill or lighting a dark scene',()=>{
 const {scene}=fixture(),sun=new THREE.DirectionalLight('#ffe1b8',4),fill=new THREE.AmbientLight('white',2);
 const read=()=>keyLight(scene,new THREE.Vector3()).bounce;
 assert.equal(read().r,0);
 scene.add(sun);const warm=read();assert.ok(warm.r>warm.b&&warm.b>0);
 sun.intensity=2;assert.ok(Math.abs(warm.r*.5-read().r)<1e-7);
 scene.add(fill);assert.equal(read().r,0);fill.intensity=.05;assert.ok(read().r>0&&read().r<warm.r*.5);
 scene.environment=new THREE.Texture();assert.equal(read().r,0);
 scene.environmentIntensity=0;assert.ok(read().r>0);
 sun.visible=false;assert.equal(read().r,0);
 scene.environment.dispose();
});

test('the daylight estimate follows the open side of a room when the walls move',()=>{
 const scene=new THREE.Scene(),surface=new THREE.Mesh(new THREE.PlaneGeometry(4,4).rotateX(-Math.PI/2));
 const walls=new THREE.Group();scene.add(surface,walls);
 const panel=(size,at)=>{
  const m=new THREE.Mesh(new THREE.BoxGeometry(...size));
  m.position.set(...at);walls.add(m);
 };
 panel([4,.1,4],[0,2.4,0]);panel([.1,2.4,4],[2,1.2,0]);
 for(const z of [-2,2])panel([4,2.4,.1],[0,1.2,z]);
 panel([.1,.6,4],[-2,.3,0]);panel([.1,.4,4],[-2,2.2,0]);
 const field=floorLight(scene,{surface,unit:1,x0:-2,x1:2,z0:-2,z1:2,y:.015,colliders:[]},[]);
 const at=x=>field.gain[Math.floor(field.skySize/2)*field.skySize+x];
 assert.ok(at(10)>at(38)+35);
 walls.rotation.y=Math.PI;field.refresh();assert.ok(at(38)>at(10)+35);
 walls.visible=false;field.refresh();assert.ok(field.gain.every(v=>v===85));
});

test('collider bounds follow hidden parents and transforms without writing to geometry',()=>{
 const {group,box}=fixture();
 group.rotation.y=.45;box.scale.x=-2;
 const g=new THREE.CylinderGeometry(.08,.08,.14),prop=new THREE.Mesh(g);group.add(prop);
 const {bx}=worldColliders([box,prop]);assert.equal(bx.length,2);
 assert.ok(Math.abs(bx[0].h.x-.1)<1e-6);assert.ok(Math.abs(bx[1].h.y-.07)<1e-6);
 assert.equal(g.boundingBox,null);
 group.visible=false;assert.equal(worldColliders([box,prop]).bx.length,0);
});

test('lighting is opt-in, reversible and independent for carpets sharing an existing scene hook',async()=>{
 const {scene,surface,box}=fixture(),old=scene.onBeforeRender=function(){};
 const {material,geometry}=surface,before=[...scene.children];
 const options={surface,stitch:.012,unit:1};
 assert.throws(()=>addCarpet(scene,{...options,lighting:true}),/scene.*auto/);
 assert.throws(()=>addCarpet(scene,{...options,lighting:'auto',room:()=>{}}),/callback/);
 assert.throws(()=>addCarpet(scene,{...options,most:0}),/budget/);
 assert.equal(scene.onBeforeRender,old);
 const stock=addCarpet(scene,options),auto=addCarpet(scene,{...options,lighting:'auto'});
 await Promise.all([stock.ready,auto.ready]);
 assert.equal(stock.lighting,undefined);assert.equal(stock.tiles[0].options.room,undefined);
 assert.equal(auto.lighting.strength,1);auto.lighting.strength=0;assert.equal(auto.lighting.strength,0);
 assert.equal(auto.lighting.bounce,.6);
 for(const v of [NaN,1.1,-.1,Infinity,'1'])assert.throws(()=>{auto.lighting.bounce=v},/bounce/);
 auto.lighting.bounce=0;assert.equal(auto.lighting.bounce,0);
 auto.lighting.bounce=.45;
 assert.throws(()=>{auto.lighting.strength=NaN},/strength/);
 assert.throws(()=>{auto.lighting.strength=1.1},/strength/);
 auto.lighting.strength=.7;box.position.x+=.15;auto.lighting.refresh();
 assert.equal(auto.lighting.strength,.7);assert.equal(auto.lighting.bounce,.45);assert.equal(auto.strands,stock.strands);
 auto.dispose();auto.dispose();assert.notEqual(scene.onBeforeRender,old);
 stock.dispose();assert.equal(scene.onBeforeRender,old);
 assert.deepEqual(scene.children,before);assert.equal(surface.material,material);assert.equal(surface.geometry,geometry);
});

test('a failed dye callback or early disposal removes all temporary meshes and callbacks',async()=>{
 const {scene,surface}=fixture(),before=[...scene.children];
 const opts={surface,stitch:.012,lighting:'auto'};
 const failed=addCarpet(scene,{...opts,color:()=>{throw Error('test dye')}});
 await assert.rejects(failed.ready,/test dye/);
 const cancelled=addCarpet(scene,opts);cancelled.dispose();await cancelled.ready;
 assert.deepEqual(scene.children,before);assert.ok(!Object.hasOwn(scene,'onBeforeRender'));
});

test('the optional lens reads the actual yarn colours once and keeps cutouts empty',async()=>{
 const scene=new THREE.Scene(),shape=new THREE.Shape();
 shape.moveTo(-.25,-.16);shape.lineTo(.25,-.16);shape.lineTo(.25,.16);shape.lineTo(-.25,.16);shape.closePath();
 const hole=new THREE.Path();hole.absarc(0,0,.066,0,Math.PI*2,true);shape.holes.push(hole);
 const surface=new THREE.Mesh(new THREE.ShapeGeometry(shape).rotateX(-Math.PI/2));surface.position.set(2,.7,-1);scene.add(surface);
 let calls=0;
 const c=addCarpet(scene,{surface,stitch:.008,mm:16,uneven:0,color:x=>{calls++;return x<0?'#ff0000':'#0000ff'}});
 assert.throws(()=>dyeMap(c),/ready/);
 await c.ready;assert.equal(calls,c.strands);
 const {map,top}=dyeMap(c),{data,width:w,height:h}=map.image;
 const pixel=x=>{const k=(w*Math.floor(h/2)+x)*4;return Array.from(data.slice(k,k+4))};
 assert.deepEqual(pixel(2),[255,0,0,255]);assert.deepEqual(pixel(w-3),[0,0,255,255]);
 assert.equal(pixel(Math.floor(w/2))[3],0);assert.ok(Math.abs(top-.7168)<1e-6);
 assert.equal(calls,c.strands);map.dispose();c.dispose();assert.throws(()=>dyeMap(c),/ready/);
 const camera=new THREE.PerspectiveCamera();
 assert.throws(()=>tuftCamera({},scene,new THREE.OrthographicCamera()),/perspective/);
 assert.throws(()=>tuftCamera({reversedDepthBuffer:true},scene,camera),/standard depth/);
 assert.throws(()=>tuftCamera({},scene,camera,{target:[0,0,0]}),/Vector3/);
});

test('the daylight map fits every vertex and preserves shade beneath the sofa',async()=>{
 const {readFileSync}=await import('node:fs'),{gunzipSync}=await import('node:zlib');
 const {furnish}=await import('../examples/furniture.mjs'),{statics,ball}=furnish(new THREE.Scene());
 const map=gunzipSync(readFileSync(new URL('../examples/daylight.bin',import.meta.url)));
 const w=map.readUInt16LE(0),h=map.readUInt16LE(2),count=map.readUInt32LE(4);
 assert.ok(!statics.includes(ball),'the moving ball must stay out of the bake');
 assert.equal(count,statics.reduce((n,m)=>n+m.geometry.attributes.position.count,0));
 assert.equal(map.length,8+4*(w*h+count));
 const light=(x,z)=>{
  const i=Math.round((x/4.5+.5)*(w-1)),j=Math.round((z/3.6+.5)*(h-1)),p=8+4*(i+j*w);
  return {bounce:map[p],sky:map[p+3]};
 };
 const open=light(-.75,.8),under=light(-.75,-.7);
 assert.ok(under.sky<open.sky/2);assert.ok(under.bounce<open.bounce/2);
});
