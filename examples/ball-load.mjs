import {pileOf} from 'tuft-three';

// These examples own the ball. Tuft never changes a host object's pose.
// The floor is at zero and addCarpet lays the backing 0.8 mm above it.
export function ballLoad(ball,initial){
 const input=document.getElementById('mass'),out=document.getElementById('grams');
 const radius=ball.geometry.parameters.radius;
 let pile;
 function update(){
  const g=input.valueAsNumber;
  const sink=pile.sphereSink({kg:g/1000,radius});
  ball.position.y=radius+.0008+(pile.mm-sink)/1000;
  out.value=g<1000?g+' g':(g/1000).toFixed(2)+' kg';
  input.setAttribute('aria-valuetext',out.value);
 }
 function setPile(spec){pile=pileOf(spec);update()}
 input.addEventListener('input',update);
 setPile(initial);
 return setPile;
}
