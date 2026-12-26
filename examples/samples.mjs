import * as THREE from 'three/webgpu';

export function samples(){
 const n=512,bytes=new Uint8Array(n*n*4),tau=2*Math.PI;
 const random=(a,b)=>{
  let i=Math.imul(a,35791397)^Math.imul(b,1664525);
  i=Math.imul(i^(i>>>16),0x7feb352d);i=Math.imul(i^(i>>>15),0x846ca68b);
  return ((i^(i>>>16))>>>0)/4294967296;
 };
 const ease=t=>t*t*(3-2*t);
 function noise(u,v,nx,ny=nx){
  const x=u*nx,y=v*ny,i=Math.floor(x),j=Math.floor(y),a=ease(x-i),b=ease(y-j);
  const at=(k,l)=>random(k&(nx-1),l&(ny-1));
  return (at(i,j)*(1-a)+at(i+1,j)*a)*(1-b)+(at(i,j+1)*(1-a)+at(i+1,j+1)*a)*b;
 }
 const put=x=>Math.min(255,Math.max(0,Math.round(x*255)));
 for(let j=0,k=0;j<n;j++)for(let i=0;i<n;i++){
  const u=(i+.5)/n,v=(j+.5)/n,h=random(i,j);
  // R: slubby linen with alternating warp and weft. G: pores. B: mottling.
  const x=64*u+.21*noise(u,v,16),y=64*v+.27*noise(u+.23,v,16);
  const first=(Math.floor(x)+Math.floor(y))%2;
  const a=first?x:y,b=first?y:x;
  const yarn=Math.sin(Math.PI*(a%1))**.5*(.8+.2*Math.sin(Math.PI*(b%1)));
  bytes[k++]=put(.54*yarn+.24*h+.18*noise(u,v,128,8));
  bytes[k++]=put(h);
  bytes[k++]=put(.48*noise(u,v,4)+.23*noise(u,v,16)+.18*noise(u,v,64)+.11*noise(u,v,256));
  // A: a longitudinal cut through irregular growth rings.
  const q=v+.033*noise(u,v,4)+.008*noise(u,v,8,16)+.0018*noise(u,v,16,64);
  const ring=.5+.5*Math.sin(tau*(q*38+.44*noise(u,q,4,32)));
  bytes[k++]=put(.17+.33*noise(u,q,4,32)+.27*noise(u,q,16,256)+.11*h+.1*ring-.16*ring**8);
 }
 const map=new THREE.DataTexture(bytes,n,n);map.wrapS=map.wrapT=THREE.RepeatWrapping;
 map.generateMipmaps=true;map.magFilter=THREE.LinearFilter;map.minFilter=THREE.LinearMipmapLinearFilter;
 map.anisotropy=4;map.needsUpdate=true;return map;
}
