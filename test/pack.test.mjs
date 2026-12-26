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
