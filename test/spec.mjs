// node test/spec.mjs: the firmness law against 19 measured hand-tufted carpets from two labs.
import {pileOf,K,yarns,yarnOf,fibres,dtexOf} from '../src/yarn-spec.mjs';
// Daulta and Varshney, IJFTR 44 (2019) 51-55, tables 2 and 3. 80/20 wool and nylon, 4 Nm.
// Tufts (thousands a m2), pile mm, how much thinner from 2 to 200 kPa, %.
const one=[[145,10,55.4],[145,12,57.1],[145,14,58.6],[170,10,53.3],[170,12,55.7],[170,14,56.4],[195,10,51.9],[195,12,53.5],[195,14,54.7]].map(([t,mm,seen])=>({lab:1,f:'wool',tufts:t*1000,mm,seen,yarn:'lab-wool-4nm'}));
// Choubisa et al., IJFTR 45 (2020) 305-311, 2 Nm, 2 to 83 kPa, first press. Tufts a dm2, pile mm,
// whole thickness mm (table 1), compression % read off figures 4 and 5, good to about 1.
const two=(f,um,rows)=>rows.map(([t,mm,whole,seen])=>({lab:2,f,tufts:t*100,mm,whole,seen,yarn:{fibre:{...fibres[f],um},tex:500,plies:2,tpi:3,pack:.3}}));
const wool2=two('wool',38,[[387,7.5,14.46,41.3],[465,7.5,14.16,40.7],[558,7.5,14.76,40.2],[465,6,12.36,38],[465,9,15.06,44.7]]);
const acrylic2=two('acrylic',30,[[387,7.5,11.69,40.4],[465,7.5,11.82,39],[558,7.5,11.85,38.7],[465,6,12.15,38.4],[465,9,13.52,43.4]]);
const guess=r=>{const p=pileOf(r);return r.lab===1?100*(1-p.thickness(200)/p.thickness(2)):100*(p.height(2)-p.height(83))/r.whole};
const rms=rows=>Math.sqrt(rows.reduce((s,r)=>s+(guess(r)-r.seen)**2,0)/rows.length);
function fit(rows){let best=[1e9];for(let k=.0008;k<.3;k*=1.06)for(let c=0;c<6;c+=.1)for(let b=0;b<8;b+=.25){K.value=k;K.column=c;K.backing=b;const e=rms(rows);if(e<best[0])best=[e,k,c,b]}[,K.value,K.column,K.backing]=best;return best.map(v=>+v.toFixed(4))}
const say=(name,rows)=>console.log(name.padEnd(34),'rms',rms(rows).toFixed(1),'points, average',(rows.reduce((s,r)=>s+guess(r)-r.seen,0)/rows.length).toFixed(1));
const shipped={...K};
say('shipped, all 19',[...one,...wool2,...acrylic2]);
if(process.argv.includes('--fit')){
 console.log('fitted to wool in both labs [rms, K, column, backing]',fit([...one,...wool2]));
 say(' lab 1 wool',one);say(' lab 2 wool',wool2);say(' lab 2 acrylic, never seen',acrylic2);
 for(const r of [...one,...wool2,...acrylic2])console.log('  lab',r.lab,r.f,r.tufts,r.mm+' mm holds',pileOf(r).hold.toFixed(1),'kPa | measured',r.seen,'ours',guess(r).toFixed(1));
 console.log('fitted to lab 1 only',fit(one));say(' lab 2 wool, never seen',wool2);say(' lab 2 acrylic, never seen',acrylic2);
 Object.assign(K,shipped);
}
for(const id in yarns){const y=yarnOf(id);console.log(id.padEnd(24),Math.round(y.tex)+' tex',y.fibres+' fibres',y.mm.toFixed(2)+' mm across',dtexOf(y.fibre).toFixed(1)+' dtex a fibre')}
