// Average diffuse reflectance in the same linear space as the lights.
// Only read CPU data already supplied by the host. Never draw an image to
// a canvas, request a URL or read back the renderer's textures.
import {Color,RGBAFormat,UnsignedByteType,SRGBColorSpace} from 'three';

const averages=new WeakMap();
function swatch(map){
 const {data,width,height}=map.image??{};
 if(!map.isDataTexture||map.type!==UnsignedByteType||map.format!==RGBAFormat||
   !data||!width||!height||data.length!==4*width*height)return null;
 const prior=averages.get(map);
 if(prior?.version===map.version&&prior.space===map.colorSpace)return prior.value;
 const value=new Color(0),c=new Color(),nx=Math.min(width,12),ny=Math.min(height,12);
 for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){
  const i=4*(Math.floor((y+.5)*height/ny)*width+Math.floor((x+.5)*width/nx));
  c.setRGB(data[i]/255,data[i+1]/255,data[i+2]/255);
  if(map.colorSpace===SRGBColorSpace)c.convertSRGBToLinear();
  value.add(c);
 }
 value.multiplyScalar(1/(nx*ny));
 averages.set(map,{version:map.version,space:map.colorSpace,value});
 return value;
}

export const opaque=m=>m?.visible&&m.colorWrite&&!m.isShadowMaterial&&!m.strand&&!m.transparent&&!m.transmission&&!m.alphaTest;
const saturate=x=>Number.isFinite(x)?Math.min(1,Math.max(0,x)):0;
export function diffuseOf(m,out=new Color()){
 if(!opaque(m)||!m.color?.isColor||m.isMeshBasicMaterial||m.isMeshBasicNodeMaterial)return out.setRGB(0,0,0);
 const {r,g,b}=m.color;
 out.setRGB(saturate(r),saturate(g),saturate(b)).multiplyScalar(1-saturate(m.metalness??0));
 const sample=m.map&&swatch(m.map);
 return sample?out.multiply(sample):out;
}
