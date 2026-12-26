// Carpet a whole room. The floor can be any flat mesh. This one is an L.
import {addCarpet,naturalPile} from 'tuft-three';
import {makeStage} from './stage.mjs';
import {ballLoad} from './ball-load.mjs';
import {furnish} from './furniture.mjs';
import {lightRoom} from './daylight.mjs';
import {finishRoom} from './room-surfaces.mjs';
import {tuftCamera} from 'tuft-three/camera';
import {roomControls} from './room-controls.mjs';
import {grid,squares} from '../demo/designs.mjs';
import {cutPile} from '../demo/cut-pile.mjs';

const status=document.getElementById('status'),query=new URLSearchParams(location.search);
const stage=await makeStage({bare:true}).catch(error=>{status.textContent=error.message;throw error});
const {scene,camera,controls,renderer,run}=stage;
const model=furnish(scene),{floor,ball,furniture}=model;
const {cover}=finishRoom(model);
const {room,tint,amount}=await lightRoom(scene,renderer,model,cover).catch(error=>{status.textContent=error.message;throw error});
const {render:drawRoom}=tuftCamera(renderer,scene,camera,{target:controls.target,vignette:.13});
const acrylic='red-heart-super-saver',wool='reflect-wool';
const specs={
 grid:{yarn:acrylic,stitch:.003,mm:15},
 squares:{yarn:acrylic,stitch:.0032,mm:13},
 steel:{yarn:wool,stitch:.0032,mm:14},
 plain:{yarn:wool,stitch:.0032,mm:13},
 // The loose 40 mm strands settle about 35 mm above the cloth.
 shag:{yarn:wool,stitch:.0047,mm:35}
};
const setPile=ballLoad(ball,specs.grid),ui=roomControls(stage,model,query);

const looks={
 grid:{color:grid,...naturalPile(specs.grid),uneven:1.09},
 squares:{color:squares(.6),...cutPile(specs.squares)},
 steel:{color:'#799bbb',...cutPile({...specs.steel,light:1.58}),clump:.15,lean:.19,vary:.065,uneven:1.35},
 plain:{color:'#8f9a80',...cutPile(specs.plain)},
 shag:{preset:'shag',length:.04,color:'#d8c7a6',shade:1}
};
let carpet,current;
const bounce=document.getElementById('bounce'),normalBounce=amount.value;
function setBounce(enabled){
 bounce.ariaPressed=enabled;
 amount.value=enabled?normalBounce:0;
 if(carpet.lighting)carpet.lighting.bounce=amount.value;
}
bounce.onclick=()=>setBounce(bounce.ariaPressed!=='true');
function lay(name){
 if(!Object.hasOwn(looks,name))name='grid';
 if(name===current)return carpet.ready;
 current=name;carpet?.dispose();
 setPile(specs[name]);
 // Use ?lighting=auto to compare the portable carpet against the custom
 // floor bake, keeping the same furnishings, light sources and camera.
 const light=(query.get('lighting')??document.body.dataset.lighting)==='auto'?{lighting:'auto'}:{room};
 carpet=addCarpet(scene,{surface:floor,colliders:[ball,...furniture],...light,...looks[name]});
 setBounce(bounce.ariaPressed==='true');
 bounce.title=carpet.lighting?'Light reflected from nearby objects onto the carpet':'Light reflected from the moving ball onto the carpet';
 tint(looks[name].color,looks[name].length);ui.pile(name);
 for(const b of document.querySelectorAll('[data-look]'))b.ariaPressed=b.dataset.look===name;
 status.textContent='Growing the carpet…';
 carpet.ready.then(made=>{if(made===carpet)status.textContent=''},e=>{status.textContent=e.message});
 return carpet.ready;
}
lay(query.get('look'));
for(const b of document.querySelectorAll('[data-look]'))b.onclick=()=>lay(b.dataset.look);
run(ui.update,drawRoom);
globalThis.example={get carpet(){return carpet},get ready(){return carpet.ready},camera,controls,ball,lay,view:ui.view};
