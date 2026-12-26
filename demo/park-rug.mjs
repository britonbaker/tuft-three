// Central Park as a runner for the living room, in undyed and softly dyed wool: tones close together, and the ground
// told apart by how high it is cut as much as by its colour. Drawn from the map beforehand.
// Map data © OpenStreetMap contributors, ODbL.
// Each kind of ground: its yarn, and how much of the pile the shears leave.
export const KINDS=[
 ['#cfc3aa',.86],// border
 ['#8d9277',.86],// open ground
 ['#5b6650',.98],// wood
 ['#aeb094',.74],// lawn
 ['#e9e1cf',.76],// path
 ['#e2d6bd',.78],// drive
 ['#647d94',.52],// water
 ['#9c958a',1],  // rock
 ['#c9bb9f',.68],// sand
 ['#f1ebdf',.94],// building
 ['#a88a72',.86],// garden
 ['#5b6650',.86],// line in the border
 ['#6c7760',1]   // a tree by itself
];
export const STEP=.021;
// The same park in other yarns, kind by kind as above. summer: full greens and a deep blue lake, by day. fall: madder,
// rust and gold. night: the paths lit, the woods dark. squares: the yarns of the Squares rug.
export const LOOKS={
 natural:{name:'Central Park',dyes:KINDS.map(k=>k[0])},
 summer:{name:'Central Park, summer',dyes:['#1d3a4c','#6f8a45','#24523a','#a3b368','#f3e4c2','#e6b56c','#1f6a9c','#8b7f8f','#e6b777','#f7efdf','#d8523f','#e6b56c','#3a6e45']},
 fall:{name:'Central Park, fall',dyes:['#6a1f27','#cf9132','#a53a1c','#dfb64c','#f3e5c8','#efd3a0','#24607a','#75625c','#e3b988','#f6ecd8','#7d2648','#efd3a0','#dd651d']},
 night:{name:'Central Park, night',dyes:['#141a33','#20406f','#152750','#2f679c','#f2c56f','#f28f35','#0c8090','#4a4a6e','#c98a5a','#ffe9b8','#b2447a','#f28f35','#1c3a5e']},
 squares:{name:'Central Park, Squares yarns',dyes:['#4a1a33','#0b3ea8','#2c4569','#4eabd3','#f4e8dc','#e8202a','#8e69c8','#5f3a5a','#f0a13c','#f4e8dc','#e8202a','#e8202a','#1c2f63']}
};
export async function parkMap(bytes){
 const raw=new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()),w=raw[0]|raw[1]<<8,h=raw[2]|raw[3]<<8,at=new Uint8Array(w*h);
 // The file runs from the top down, cells from the bottom up.
 for(let y=0;y<h;y++)at.set(raw.subarray(4+(h-1-y)*w,4+(h-y)*w),y*w);
 // After the cells, the paths as lines: kind, width in .001, how many points, and those in 1/300 dm.
 const rest=new Int16Array(raw.slice(4+w*h,4+w*h+((raw.length-4-w*h)&~1)).buffer),runs=[];for(let i=0;i<rest.length;){const n=rest[i+2];runs.push({kind:rest[i],wide:rest[i+1]/1000,points:Float32Array.from(rest.subarray(i+3,i+3+2*n),v=>v/300)});i+=3+2*n}
 return {w,h,at,runs};
}
