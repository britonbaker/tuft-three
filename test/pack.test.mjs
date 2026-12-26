// What can be checked without a graphics card.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three/webgpu';
import {strandPresets,pileOf,strandsOf,yarns,grownElsewhere} from '../src/index.mjs';

test('every yarn makes a pile',()=>{
 for(const yarn in yarns){const o=strandsOf(pileOf({yarn,stitch:.0032,mm:13}));assert.ok(o.length>.01&&o.length<=.013,yarn);assert.ok(o.radius>0)}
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
