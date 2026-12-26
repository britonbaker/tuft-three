// Real yarn in, strands out. The physical model starts with a yarn's fibre, its
// weight a metre and its plies; a pile is that yarn at so many tufts, so tall. How
// many fibres, how thick, how full and how firm all follow.
// Every number says where it came from. 'assumed' ones are the ones to go and measure.

// ---- fibres. um: diameter. dtex: grams in 10 km. density: g/cm3. modulus: N/tex, how
// hard it is to stretch or bend. shape: the cut across it. open: how full of fibre a cut end is
// once it has untwisted (assumed; a photo of one tuft would settle it). springs: share of a first
// 83 kPa press that comes back, IJFTR 45 (2020), about 465 tufts a dm2; null is not measured yet.
export const fibres=Object.freeze({
 cotton:{name:'Cotton',um:16,dtex:1.65,density:1.54,modulus:5,shape:'flat twisted ribbon',crimp:.25,open:.2,springs:null,
  range:{um:[12,20],modulus:[3.9,7.3]},from:{um:'Wikipedia, Cotton',dtex:'micronaire 4.2, middling upland, handbook. Lighter than its width says: it is a collapsed tube',density:'Wikipedia, Cotton',modulus:'published range, middle'}},
 wool:{name:'Carpet wool',um:38,density:1.31,modulus:2.3,shape:'round, scaled',crimp:.6,open:.11,springs:.71,
  range:{um:[35,45],modulus:[2.1,3]},from:{um:'IJFTR 45 (2020) 305: 13.3 denier',density:'handbook, not re-checked',modulus:'published range, low middle'}},
 acrylic:{name:'Acrylic, hand-knitting',um:19,density:1.17,modulus:6.2,shape:'round to bean',crimp:.5,open:.12,springs:.6,
  range:{um:[19,30]},from:{um:'Aksa 3.3 dtex grade; which grade a brand uses is assumed',density:'MiniFibers data sheet',modulus:'Morton & Hearle, quoted'}},
 nylon:{name:'Carpet nylon',um:48,density:1.14,modulus:2.6,shape:'three-lobed',crimp:.4,open:.14,springs:null,
  range:{um:[45,62],modulus:[.6,2.6]},from:{um:'15 to 28 denier a filament, patent range',density:'handbook, not re-checked',modulus:'published range, top'}},
 polyester:{name:'Carpet polyester',um:39,density:1.38,modulus:10.6,shape:'three-lobed',crimp:.4,open:.14,springs:null,
  range:{modulus:[10.6,11]},from:{um:'assumed 15 denier',density:'handbook, not re-checked',modulus:'published'}}
});
export const dtexOf=f=>f.dtex??Math.PI/4*f.um**2*f.density/100;      // um2 x g/cm3 -> g/10 km
export const roundOf=f=>20*Math.sqrt(dtexOf(f)/f.density/Math.PI); // um, if the same fibre were a solid rod
export const gpaOf=f=>f.modulus*f.density;                   // N/tex -> GPa

// ---- yarns you can buy. tex: grams in 1 km. pack: how much of the yarn is fibre, not air.
const cone=(g,m)=>1000*g/m;
export const yarns=Object.freeze({
 'red-heart-super-saver':{name:'Red Heart Super Saver',fibre:'acrylic',tex:cone(198,333),plies:4,tpi:2.5,pack:.3,from:'maker: 198 g, 333 m. twist and pack assumed'},
 'tuft-supplies-acrylic':{name:'Tuft Supplies acrylic 400 g',fibre:'acrylic',tex:cone(400,400),plies:4,tpi:2.5,pack:.3,from:'maker: about 400 g, 400 m. plies, twist and pack assumed'},
 'reflect-wool':{name:'Tuft the World Reflect Wool',fibre:'wool',tex:cone(453.6,594),plies:3,tpi:3,pack:.3,from:'maker: 1 lb, 650 yd, 3 ply (the same page also says 31 yd/oz, which would be 31% heavier). twist and pack assumed'},
 'reflect-eco-cotton':{name:'Tuft the World Eco-Cotton',fibre:'cotton',tex:1000/.8,plies:6,tpi:3,pack:.42,from:'maker: 0.8 m/g, 6 ply. twist and pack assumed'},
 'maysville-8-4':{name:'Maysville 8/4 cotton warp',fibre:'cotton',tex:cone(226.8,731.5),plies:4,tpi:6,pack:.55,from:'maker: 8 oz, 800 yd, 4 ply. twist and pack assumed'},
 'lab-wool-4nm':{name:'Lab carpet yarn, 80/20 wool and nylon',fibre:'wool',tex:250,plies:2,tpi:2.4,pack:.3,from:'IJFTR 44 (2019) 51: 4 Nm, 95 turns a metre'}
});
export const yarnOf=y=>{
 const it=typeof y==='string'?yarns[y]:y;if(!it)throw RangeError('Unknown yarn. Use '+Object.keys(yarns).join(', '));
 const f=typeof it.fibre==='string'?fibres[it.fibre]:it.fibre,solid=it.tex/1000/f.density;           // mm2 of fibre
 return {...it,fibre:f,fibres:Math.round(it.tex*10/dtexOf(f)),solid,mm:2*Math.sqrt(solid/it.pack/Math.PI)};
};

// ---- firmness, in two parts. Standing fibres are columns: they carry load until they
// buckle (Euler), which is what holds thin pile up. Past that, packed fibres push back with
// the cube of how full of fibre the space is (van Wyk, 1946):
//   p = C n pi^2 E I / L^2 + K E (v^3 - v0^3)
// K and C are two numbers for every carpet, fitted to wool in two labs by test/spec.mjs,
// which also says how far off they are on carpets they never saw.
export const K={value:.0052,column:1.6,backing:3.5};
const full=(p,v0,E,hold)=>Math.cbrt(Math.max(0,p-hold)*1000/(K.value*E*1e9)+v0**3);

// tufts: stitches a square metre. Each stitch is two cut legs of every strand in the needle.
// Or say how the gun ran: stitch, metres from one to the next along a row, and row, metres between rows.
// apart: true if each strand in the needle opens into a tuft of its own instead of all into one.
// wear: 0 new. Fibre is lost and what is left no longer stands up all the way.
export function pileOf({yarn,stitch,row=stitch,tufts=1/(stitch*row),mm,strands=1,cut=true,wear=0,apart=false}){
 if(!(tufts>=0)||!(mm>0)||!(strands>=1)||!(wear>=0&&wear<=1))throw RangeError('Expected tufts a square metre, a pile height in mm, one strand or more and wear from 0 to 1');
 const y=yarnOf(yarn),legs=2*tufts*strands,E=gpaOf(y.fibre),grams=legs*mm/1000*y.tex/1000,v0=legs*y.solid*1e-6;
 const hold=K.column*legs*y.fibres*Math.PI**2*E*1e9*Math.PI/64*(roundOf(y.fibre)*1e-6)**4/(mm/1000)**2/1000; // kPa
 const height=p=>v0?mm*v0/Math.max(v0,full(p,v0,E,hold)):0;                      // mm of pile left under p kPa
 // Static indentation under a rigid ball. Its footprint grows under load.
 // Invert height() on each ring, then integrate p over projected area.
 // At depth h*u within a dent h*x, dA = 2*pi*h*(radius-h*x+h*u) du.
 // Factor the integral to keep very shallow contacts well conditioned.
 function sphereSink({kg,radius}){
  if(!Number.isFinite(kg)||kg<0||!Number.isFinite(radius)||radius<=0)throw RangeError('Use a nonnegative mass in kg and a positive radius in metres');
  if(!kg)return 0;
  const h=mm/1000,bulk=K.value*E*1e9*v0**3;
  let lo=0,hi=Math.min(1,radius/h);
  if(!legs)return mm*hi;
  for(let i=0;i<40;i++){
   const x=(lo+hi)/2,gap=1-x;
   const column=hold*1000*x*(radius-h*x/2);
   const crush=bulk*x*x*(radius*(3-2*x)-h*x*gap)/(2*gap*gap);
   if(2*Math.PI*h*(column+crush)<kg*9.81)lo=x;else hi=x;
  }
  return mm*(lo+hi)/2;
 }
 return {yarn:y,tufts,stitch,row,apart,mm,strands,cut,wear,legs,grams,
  filled:v0,                                                              // share that is fibre
  covered:Math.min(1,legs*Math.PI/4*(y.mm/1000)**2),                      // share of the backing under yarn
  fibresPerCm2:Math.round(legs*y.fibres/1e4),
  hold,height,sink:p=>mm-height(p),
  thickness:p=>height(p)+K.backing,
  // Force on a footprint, in kg and cm2: what lands on the pile sinks this far.
  under:({kg,cm2})=>mm-height(kg*9.81/(cm2/1e4)/1000),
  sphereSink,
  // How firm this is beside a middling wool rug, for the simulation's crowd.
  firmness:v0?(E*v0**3)/(gpaOf(fibres.wool)*.06**3):0};
}

// How tall one fibre stands before its own weight bends it over, in mm (Greenhill, 1881). A 19 um
// acrylic fibre manages 48, so a 14 mm rug barely feels gravity and a long shag lies down.
export const standsTo=f=>1000*Math.cbrt(7.84*gpaOf(f)*1e9*(roundOf(f)*1e-6)**2/16/(1000*f.density*9.81));

// ---- the same pile as options for addStrands. Lengths in metres. One strand is one cut leg.
// What is still set by eye: sheen, loose fuzz, and how far thin pile leans over.
const looks={cotton:{gloss:.16,fuzz:70,loft:.35,frizz:.35,comb:.85},wool:{gloss:.22,fuzz:190,loft:.8,frizz:.8,comb:.7},acrylic:{gloss:.36,fuzz:130,loft:.6,frizz:.5,comb:.8},nylon:{gloss:.6,fuzz:60,loft:.4,frizz:.4,comb:.88},polyester:{gloss:.66,fuzz:60,loft:.4,frizz:.4,comb:.88}};
export function strandsOf(pile){
 const {yarn:y,legs,mm,covered,wear,stitch,row}=pile,strands=pile.apart?1:pile.strands;if(!legs)throw RangeError('No tufts, no strands: draw the backing alone');
 const id=Object.keys(fibres).find(k=>fibres[k]===y.fibre)??'acrylic',apart=1000*Math.sqrt(2*strands/legs);
 // A cut end untwists until it is as open as its fibre goes. Where the two ends of a
 // stitch then reach each other they are one tuft, as the photos show; short of that, two.
 const opened=2*Math.sqrt(y.solid/y.fibre.open/Math.PI),one=opened>.48*apart,wide=(one?opened*Math.SQRT2:y.mm)*Math.sqrt(strands);
 // Fibre ends along a radius, at the fullness the fibre opens to.
 const ends=wide/2/(y.fibre.um/1000*Math.sqrt(Math.PI/4/y.fibre.open));
 const tip=one?1.16:Math.max(1,Math.min(opened/y.mm,Math.sqrt(.9/covered))),round=Math.PI*wide*1000/y.fibre.um;
 return {preset:'plush',length:mm/1000*(1-.12*wear),spacing:stitch??apart/1000,...(row>0&&row!==stitch?{across:row}:null),...(pile.apart&&pile.strands>1?{abreast:pile.strands}:null),legs:one?1:2,radius:Math.min(wide,1.06*apart)/2000,touch:false,
  pressure:Math.max(.02,Math.min(.8,.3*Math.cbrt(pile.firmness))),shade:one?1:Math.min(1.25,covered/.42),
  gravity:9.81*Math.min(1,(mm/standsTo(y.fibre))**3), // the weight left over once the fibres have held up their share
  lift:Math.min(1,.8+.5*covered),clump:.05+.2*wear,vary:.03+.1*wear,
  // hairs: the finest layer has as many side by side round the tuft as there are fibres that
  // wide, or 120, the most a close-up can tell apart. Loose fibres are their real width.
  form:{plies:y.plies,tpi:y.tpi,root:one?.8:.85,tip,hairs:[8,Math.min(26,round/5),round],...looks[id],
   // WebGPU only: the cut end drawn as fibre ends, then as every fibre in it (at most 1600, which hides the rest).
   // bunches: the plies that open side by side in one tuft. Nubs shorn round and apart are one brush each: none.
   gpu:{hairs:[9,Math.min(42,round/4),Math.min(120,round)],comb:looks[id].comb*.45,relief:1.4,gloss:looks[id].gloss*.5,shells:0,bunches:pile.apart?0:Math.min(24,y.plies*strands*(one?2:1)),fuzz:Math.min(1600,y.fibres*strands*(one?2:1)),full:110,brush:1,wisps:20,fibre:y.fibre.um*1e-6,ends}}};
}

// A hand-tufted cut, in metres apart and millimetres tall. As with any
// finish, the amount of bloom and the cut variation are visual choices.
// The stitch still determines the roots. Only the free ends fan out.
export function naturalPile({yarn='red-heart-super-saver',stitch=.003,mm=15}={}){
 if(!Number.isFinite(stitch)||stitch<=0||!Number.isFinite(mm)||mm<=0)throw RangeError('Use positive stitch spacing in metres and a height in millimetres');
 const o=strandsOf(pileOf({yarn,stitch,mm})),{form,radius}=o;
 const lock={plies:form.plies,deep:6.6,turn:.82,wide:1.47,stray:.05,fill:1.6,foot:.37,pale:.23};
 return {...o,radius:radius*1.11,lean:.15,clump:.115,vary:.069,wander:.22,
  curl:Math.min(radius*.39,o.length*.045),curlLength:o.length*1.27,girth:.112,
  form:{...form,light:1.115,tip:1.52,gpu:{...form.gpu,soft:1,split:.95,groove:.45,uneven:.3,lock}}};
}
