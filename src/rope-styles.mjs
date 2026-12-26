// What a strand is made of. Lengths are in strand radii.
// plies 0 is one matted body. twist: radians a radius, or tpi: turns an inch,
// as yarn is sold (carpet yarn has 2.5 to 6). lump: how uneven.
// kink: wander of the middle. root, tip: width at the ends. comb: 0 is felt,
// hairs in every direction; 1 is combed along the winding. hairs: how many
// lie side by side round the strand, coarse to fine. relief: how deep they
// lie over each other. shells: share of the surface with hair standing off it.
// fuzz: loose hairs a strand; loft: how far they stand off; frizz: how
// crimped they are. gloss: strength of the highlight. wrap: share of strands
// bound with thread. bleach: lighter tips. slope: how steeply hairs are wound.
// cut: ends are cut yarn that opens into a brush. light: brightens or dims a
// strand against the rest of a scene that has its own exposure.
export const ropeStyles=Object.freeze({
 loc:{plies:0,twist:.2,lump:.2,kink:.3,root:.74,tip:.5,comb:.34,hairs:[7,30,92],relief:.85,shells:.42,fuzz:640,loft:.7,frizz:1,gloss:.62,wrap:.08,bleach:.55,slope:.3,cut:0},
 // braid: lateral travel, rise, half width and half depth of a ply, in radii.
 braid:{braid:[.66,.315,.458,.32],plies:3,twist:1.04,lump:0,kink:.04,root:.72,tip:.23,comb:.92,hairs:[6,18,48],relief:.85,shells:0,fuzz:360,loft:.31,frizz:.55,gloss:.55,wrap:0,bleach:.22,slope:.025,cut:0},
 twist:{plies:2,twist:1.02,lump:.09,kink:.12,root:.8,tip:.62,comb:.5,hairs:[10,30,80],relief:.8,shells:.45,fuzz:300,loft:.5,frizz:.8,gloss:.55,wrap:.05,bleach:.3,slope:.3,cut:0},
 chunky:{plies:0,twist:.3,lump:.12,kink:.12,root:.6,tip:.3,comb:.82,hairs:[5,17,60],relief:1.25,shells:.2,fuzz:120,loft:.35,frizz:.5,gloss:.7,wrap:.16,bleach:.75,slope:.75,cut:0},
 yarn:{plies:2,tpi:3,lump:.13,kink:.3,root:.86,tip:.24,comb:.66,hairs:[8,24,56],relief:1,shells:.6,fuzz:230,loft:.75,frizz:.7,gloss:.3,wrap:0,bleach:0,slope:-.4,cut:1},
 pile:{plies:2,tpi:3.8,lump:.12,kink:.04,root:.8,tip:1.1,comb:.8,hairs:[8,22,44],relief:1,shells:.55,fuzz:130,loft:.6,frizz:.45,gloss:.34,wrap:0,bleach:0,slope:-.4,cut:1}
});

