// The fitted fibre network, worked out once into a small table. Every hair asks
// it for every lamp at every pixel, and one look-up costs a fraction of the
// network. It is smooth, so 32 steps a side stay within about a hundredth.
import * as THREE from 'three/webgpu';
const A=[[[0.6239578,-0.0466973,0.0908104,-0.5824277],[0.0533282,-0.4003268,-1.9842436,0.4271701],[0.7795888,-0.6161730,0.1804656,0.9627748],[1.2964034,-0.2986278,1.2912540,0.7431719]],
 [[-1.9691954,-0.2663802,-1.5429352,2.3880580],[-0.1525605,0.6866495,0.8525189,-0.1465730],[-0.0751530,-0.4553477,0.0197255,0.0397753],[-0.0290971,0.5923193,-0.6646243,-0.9235281]],
 [[0.9027480,1.0842186,-1.7455196,-0.4393232],[-0.5003219,0.6518271,-0.3412625,-0.8318378],[0.5319563,0.5179703,1.1622475,0.5083273],[-0.8888650,-0.2603319,0.2458447,-0.2322318]],
 [[-0.5034857,-1.0997461,0.8014243,-1.7137415],[-0.5047454,0.3454505,-2.5083383,-0.2698487],[3.6582756,-2.3665311,-0.0080351,-0.2466192],[-2.1258933,-3.1630803,3.0277261,1.1056204]]];
const B=[[[0.5051452,1.0741510,-0.1080026,0.4214798],[0.6725339,1.4495499,-0.0942254,0.2741196],[1.1368718,0.3043256,0.1340642,0.2179099],[-0.0149735,-0.1718628,-0.1592835,0.3414082]],
 [[0.6549112,1.3993062,0.0018113,0.4549075],[0.2518775,1.3120277,-0.2032326,-0.3077476],[0.5876819,0.3749723,0.0373542,0.7121562],[-0.0133649,-0.0006092,-0.1817324,-0.3924135]],
 [[1.4025867,0.9413159,0.1139312,0.4328801],[-0.1142182,0.2251524,0.1019865,-0.3685553],[-0.1909733,0.0213491,0.1373575,0.3060552],[-0.2265249,0.2349312,-0.3598279,-0.5531003]]];
const C=[-0.0354110,-0.0709758,-0.1844269];
export function fibreFlux(m,az,d){
 const x=2*m/(m+.38)-1,y=2*az-1,z=2*d/(d+.39)-1;
 const f=A.map(([a,b,c,e])=>a.map((v,i)=>{const k=v*x+b[i]*y+c[i]*z+e[i];return k/Math.sqrt(1+k*k)}));
 return B.map((rows,k)=>{const o=Math.min(1,Math.max(0,rows.reduce((s,w,i)=>s+w.reduce((t,v,j)=>t+v*f[i][j],0),C[k])));return [.18,2.9,.93][k]*o*o});
}
const N=32;let table=null;
export function fibreTable(){
 if(table)return table;
 const data=new Uint16Array(4*N**3),half=THREE.DataUtils.toHalfFloat,back=(u,k)=>{const v=u/(1+k);return k*v/(1-v)};
 for(let c=0,n=0;c<N;c++)for(let b=0;b<N;b++)for(let a=0;a<N;a++){
  const f=fibreFlux(back(a/(N-1),.38),b/(N-1),back(c/(N-1),.39));
  for(const v of f)data[n++]=half(v);data[n++]=half(1);
 }
 table=new THREE.Data3DTexture(data,N,N,N);table.type=THREE.HalfFloatType;table.format=THREE.RGBAFormat;
 table.minFilter=table.magFilter=THREE.LinearFilter;table.unpackAlignment=1;table.needsUpdate=true;table.name='Fibre light';
 return table;
}
// Where in the table: every side runs from the middle of the first cell to the last.
export const lookWGSL=/*wgsl*/`
fn fibreFlux(m:f32,az:f32,d:f32,q:texture_3d<f32>,s:sampler)->vec3f{
 let u=vec3f(1.38*m/(m+.38),az,1.39*d/(d+.39));
 return textureSampleLevel(q,s,(u*${N-1}.+.5)/${N}.,0.).rgb;
}
`;
