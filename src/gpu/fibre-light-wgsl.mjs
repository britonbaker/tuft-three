// fibre-light.mjs in WGSL. The fitted network itself is read from a table.
import {lookWGSL} from './fibre-table.mjs';
export const fibreWGSL=lookWGSL+/*wgsl*/`
// Unit directions in one common space, pointing out from the surface.
// The projected width goes to zero for light along the fibre.
fn fibreLight(axis:vec3f,L:vec3f,V:vec3f,packedDepth:f32,t:texture_3d<f32>,s:sampler)->vec3f{
 let p=dot(axis,L);let q=dot(axis,V);
 let width2=max(0.,1.-p*p);
 let cosPhi=(dot(L,V)-p*q)*inverseSqrt(width2*max(0.,1.-q*q)+.0005);
 let az=sqrt(clamp(.5+.5*cosPhi,0.,1.));
 return sqrt(width2)*fibreFlux(abs(p+q),az,clamp(packedDepth,0.,1.),t,s);
}

fn diffuseYarn(dye:vec3f,flux:vec3f,facing:f32,rim:f32,exposed:f32)->vec3f{
 let pigment=max(vec3f(0.),dye);
 let wrap=1.-smoothstep(-.85,.95,facing);
 let escape=mix(.31,1.,clamp(exposed,0.,1.));
 let path=mix(.17,.69,wrap)+.15*rim;
 // Saturate the forward lobe. Power stays dye filtered in the shadows.
 let through=flux.g/(1.+.8*flux.g);
 let shortPath=mix(pigment,sqrt(pigment),vec3f(.21+.31*rim));
 return pigment*(.32*flux.b+.066*wrap)
       +shortPath*escape*(path*(.105+.84*through)+.105*rim);
}
`;
