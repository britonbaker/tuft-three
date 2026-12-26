import * as THREE from 'three/webgpu'
import * as base from 'three'
import {addCarpet, addStrands, naturalPile, strandsOf, pileOf, yarnOf, grownElsewhere,
  yarns, fibres, strandField, strandPresets, partScalp, type CarpetOptions} from 'tuft-three'
import {tuftCamera} from 'tuft-three/camera'

// Compile these calls against the package exports. No GPU is required.
async function useTuft(){
  const scene = new THREE.Scene()
  const floor = new base.Mesh(new base.PlaneGeometry(1,2).rotateX(-Math.PI/2))
  const ball = new THREE.Mesh(new THREE.SphereGeometry(.05),new THREE.MeshStandardMaterial({color:'#d56b43'}))
  scene.add(floor, ball)
  const carpet = addCarpet(scene, {surface: floor, ...naturalPile(), color:'#eae2cb', lighting:'auto', colliders:[ball]})
  await carpet.ready
  carpet.lighting.bounce = .34
  carpet.lighting.strength = 1
  carpet.lighting.refresh()
  const options: CarpetOptions = {surface:floor, lighting:'auto', color:(x,y)=>x+y>0?'#79bdaa':0xa03412}
  const second = addCarpet(scene, options)
  second.lighting.bounce = .4
  const stock = addCarpet(scene, {surface:floor, color:(x,y)=>x*y>0?0:1})
  const field = strandField(ball, (x,y,z)=>x+y-z, new THREE.Box3())
  field.dispose()
  const pile = pileOf({yarn:'reflect-wool',stitch:.003, mm:15})
  const packed = grownElsewhere({surface:floor, ...strandsOf(pile)})
  const rug = addStrands(scene, {surface:floor,...strandsOf(pile),grown:packed,color:root=>root.p[0]>0?0xaabbcc:0xff6600})
  rug.dial({wear:.1})
  const hair = addStrands(scene, {preset:'braids',surface:ball,roots:[[0,0,0]],shape:r=>({length:Math.abs(r.p[1])})})
  const r = new THREE.WebGPURenderer()
  const cam = new THREE.PerspectiveCamera()
  const lens=tuftCamera(r,scene,cam,{target:ball.position,carpet})
  lens.render()
  lens.dispose()
  const height: number = pile.under({kg:1,cm2:5})
  const dent: number = pile.sphereSink({kg:.42,radius:.09})
  const millimetres: number = yarnOf(yarns['reflect-wool']).mm
  const tex: number = yarnOf({fibre:fibres.acrylic,tex:500,tpi:2.3,pack:.3,plies:3}).tex
  const scalp=partScalp({position:new Float32Array(9),normal:new Float32Array(9)})
  const coords:number = scalp.roots[0].dir[0]
  const s = strandPresets.fur
  for(const item of [rug, hair, stock, second, carpet]) item.dispose()

  // @ts-expect-error Auto is an explicit choice.
  stock.lighting.bounce = 1
  // @ts-expect-error A boolean is not a lighting mode.
  addCarpet(scene,{surface:floor,lighting:true})
  // @ts-expect-error A carpet needs a surface.
  addCarpet(scene,{lighting:'auto'})
  // @ts-expect-error A collider must be a mesh or a shape.
  addCarpet(scene,{surface:floor,colliders:[false]})
  // @ts-expect-error Auto and a custom room cannot be combined.
  addCarpet(scene,{surface:floor,lighting:'auto',room:()=>({})})
  // @ts-expect-error Use a known yarn or describe the fibre.
  naturalPile({yarn:'absent'})
  // @ts-expect-error The surface needs to be a mesh.
  addCarpet(scene,{surface:cam})
  // @ts-expect-error The optional lens expects a perspective camera.
  tuftCamera(r,scene,new THREE.OrthographicCamera())
}
