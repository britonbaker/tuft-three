// Grows balls off the page's own thread, so nothing on it stops while it happens.
import {growBall} from './orb.mjs';
import {styles} from './styles.mjs';
const made=new Map();
onmessage=async({data:{id,R,ticket}})=>{
 try{if(!made.has(id))made.set(id,styles.find(s=>s.id===id).make());const grown=growBall(await made.get(id),R);
  postMessage({ticket,grown},[...new Set(grown.flatMap(g=>Object.values(g).filter(ArrayBuffer.isView).map(a=>a.buffer)))])}catch(e){postMessage({ticket,error:String(e.stack??e)})}
};
