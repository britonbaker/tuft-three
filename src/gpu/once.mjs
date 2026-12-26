// A shader function that works out many values at once and leaves them in
// private variables. It is called exactly once a stage, by name: called again
// for each value, even behind a check, the compiler copies its whole body every
// time and the card may run them all.
import {wgslFn} from 'three/tsl';
export function once(code,name,head,run){
 const start=wgslFn(`fn ${name}_run(${head})->f32{${run}return 1.;}`,[code]),ran=new WeakMap();
 return (out,type)=>a=>{
  if(!ran.has(a))ran.set(a,start(a).toVar());
  return wgslFn(`fn ${name}_${out}(ran:f32)->${type}{return ${out};}`,[code])({ran:ran.get(a)});
 };
}
