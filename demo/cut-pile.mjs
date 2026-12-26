// The same finishing pass on a sphere and on the flat. A round shear
// leaves a small dome. Unshorn plies open out into separate curling locks.
import {pileOf,strandsOf} from '../src/yarn-spec.mjs';

export const roundGrid={dome:.7,full:1.5,even:.8};
export function cutPile({yarn,stitch,mm,strands=1,fine,dome,full,light=1},ball=0,exposure=1){
 const made=strandsOf(pileOf({yarn,stitch,mm,strands}));
 const lock={deep:7,turn:1.1,wide:1.42,stray:.05,fill:1.2,foot:.33,pale:.55};
 return {...made,...fine||dome?{clump:0,vary:.01,girth:dome?.2:.05,lean:.03}:{},
  form:{light:exposure*light,...made.form,tip:full??(fine?1.12:1.7),
   gpu:{...made.form.gpu,ball,every:!!fine,splay:dome?0:fine?.35:1,dome:dome??0,
    soft:fine?.3:1,split:.95,groove:.45,uneven:fine?.08:.3,...fine||dome?{}:{lock}}}};
}
