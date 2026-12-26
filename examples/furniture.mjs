// Geometry in metres. The same scene is used to trace daylight and to draw the live example.
import * as THREE from 'three/webgpu';

export const opening={x:-2.25,z0:-.975,z1:1.435,sill:.54,head:2.28,rail:1.525,bar:.23};
export const toSun=new THREE.Vector3(-1,.425,-.145).normalize();
export const sunlight=new THREE.Color('#ffdfb9').multiplyScalar(6.8);

// Round the edges but keep enough points across the flats to hold soft bounce light.
// A small crown and slight draw at the edge take the straightness out of upholstery.
function cushion(w,h,d,r,puff=0){
 const g=new THREE.BoxGeometry(w,h,d,...[w,h,d].map(a=>Math.max(14,Math.ceil(a/.021))));
 const p=g.attributes.position,v=new THREE.Vector3(),q=v.clone(),half=new THREE.Vector3(w,h,d).multiplyScalar(.5);
 const b=half.clone().subScalar(r),lo=b.clone().negate();
 for(let i=0;i<p.count;i++){
  v.fromBufferAttribute(p,i);q.copy(v).clamp(lo,b);const {x,y,z}=v.clone().divide(half);
  const centre=(1-x*x)*(1-z*z),edge=Math.min(1-x*x,1-z*z);
  v.sub(q).normalize();
  q.addScaledVector(v,r);
  q.y+=puff*y*(centre-.07*Math.exp(-((edge-.27)**2)/.007));
  q.z+=puff*z*(1-x*x)*(1-y*y)*.56;
  if(puff>.03){
   // A few folds running in from the seam of the back cushion.
   const crease=Math.sin(23*x+2*y)+.35*Math.sin(41*x+6*y);
   q.z+=puff*z*(.07*crease*Math.pow(y,6)+.05*Math.sin(22*y+4*x)*x**6);
  }
  q.x+=puff*x*(1-z*z)*(1-y*y)*.37;
  p.setXYZ(i,q.x,q.y,q.z);
 }
 return joinPanels(g);
}

// Two stuffed panels pulled taut at a narrow cord. The side seams curve
// inwards, with a little more slack where the pillow rests on the seat.
function pillow(){
 const g=new THREE.BoxGeometry(2,2,2,48,48,4),p=g.attributes.position;
 const shape=(x,y,z)=>{
  const u=1-x*x,v=1-y*y,t=u*v;
  const fold=Math.sin(14*x+4*y+3*t)+.36*Math.sin(37*x-8*y);
  const gather=Math.sin(18*y+6*x+6*t)*x**6+fold*y**6;
  const fill=.005+.106*Math.pow(t,.49)+.011*gather*Math.pow(t,.32);
  return new THREE.Vector3(.216*x*(1-.076*v)+.001*fold*x**4,
    .206*y*(1-.057*u)+.0014*gather,.002*fold*y*y+.0014*gather+z*fill);
 };
 for(let i=0;i<p.count;i++){
  const v=shape(p.getX(i),p.getY(i),p.getZ(i));p.setXYZ(i,v.x,v.y,v.z);
 }
 const rim=[];
 for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
  for(let i=0;i<48;i++)rim.push(shape(a-(a+b)*i/48,b+(a-b)*i/48,0));
 }
 const seam=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rim,true),200,.0024,6,true);
 return [joinPanels(g),seam];
}
function joinPanels(g){
 // Share normals at the panel boundaries even though each has its own UVs.
 g.computeVertexNormals();const sums=new Map(),keys=[],v=new THREE.Vector3(),{position:p,normal:n}=g.attributes;
 for(let i=0;i<p.count;i++){
  const key=v.fromBufferAttribute(p,i).multiplyScalar(1e5).round().toArray().join();
  if(!sums.has(key))sums.set(key,new THREE.Vector3());
  sums.get(key).add(v.fromBufferAttribute(n,i));keys.push(key);
 }
 for(let i=0;i<p.count;i++){
  const a=sums.get(keys[i]).normalize();n.setXYZ(i,a.x,a.y,a.z);
 }
 return g;
}

export function furnish(scene){
 const furniture=[],statics=[],paints=new Map();
 const paint=(name,color,roughness=.86)=>{
  if(!paints.has(name)){
   const mat=new THREE.MeshStandardNodeMaterial({color,roughness});mat.name=name;paints.set(name,mat);
  }
  return paints.get(name);
 };
 function add(g,mat,x,y,z,foot=false){
  const m=new THREE.Mesh(g,mat);m.name=mat.name;m.position.set(x,y,z);
  m.castShadow=m.receiveShadow=true;scene.add(m);statics.push(m);
  if(foot){furniture.push(m);m.userData.round=.012}
  return m;
 }
 function box(w,h,d,...a){return add(new THREE.BoxGeometry(w,h,d,...[w,h,d].map(v=>Math.ceil(v/.049))),...a)}
 const lathe=(pairs,steps,...a)=>add(new THREE.LatheGeometry(pairs.map(p=>new THREE.Vector2(...p)),steps),...a);
 const wood=paint('Walnut','#8c5936',.43),oak=paint('Oak','#b08761',.63),wall=paint('Plaster','#d8d2c3'),trim=paint('Joinery','#eee8d9',.52);
 const cloth=paint('Linen','#bcb4a1'),rust=paint('Twill','#b54c2a'),welt=paint('Cord','#998e78');
 const black=paint('Bronze','#493a2a',.4),brass=paint('Brass','#dfab61',.34),pot=paint('Stoneware','#e3dcce',.25);

 // This is the only geometry addCarpet needs.
 const L=new THREE.Shape([[-2.25,-1.8],[2.25,-1.8],[2.25,1.8],[1.1,1.8],[1.1,1.15],[-2.25,1.15]].map(p=>new THREE.Vector2(...p)));
 const floor=new THREE.Mesh(new THREE.ShapeGeometry(L).rotateX(-Math.PI/2),oak);floor.receiveShadow=true;scene.add(floor);

 const H=2.62;
 box(3.55,H,.1,wall,-.575,H/2,-1.2);box(.1,H,.65,wall,1.15,H/2,-1.525);box(1.15,H,.1,wall,1.725,H/2,-1.85);
 // The reverse views look into the same enclosed room used for the light
 // transport. From outside the room these single-sided walls are invisible.
 const panel=(w,h,mat,x,y,z,rx,ry)=>{
  const m=add(new THREE.PlaneGeometry(w,h,Math.ceil(w/.06),Math.ceil(h/.06)),mat,x,y,z);
  m.rotation.set(rx,ry,0);m.castShadow=false;
 };
 panel(4.5,3.6,wall,0,H,0,Math.PI/2,0);
 panel(4.5,H,wall,0,H/2,1.8,0,Math.PI);
 panel(3.6,H,wall,2.25,H/2,0,0,-Math.PI/2);
 panel(4.5,.12,trim,0,.06,1.792,0,Math.PI);
 panel(3.6,.12,trim,2.242,.06,0,0,-Math.PI/2);
 const {x,z0,z1,sill,head,rail,bar}=opening,span=z1-z0,high=head-sill;
 const jamb=(w,y0,y1,a,b,mat=wall,xc=x-.05)=>{
  const side=box(w,y1-y0,b-a,mat,xc,(y0+y1)/2,(a+b)/2);
  // This opening is projected analytically, including its penumbra.
  side.castShadow=false;return side;
 };
 jamb(.1,0,sill,-1.2,1.8);jamb(.1,head,H,-1.2,1.8);
 jamb(.1,sill,head,-1.2,z0);jamb(.1,sill,head,z1,1.8);
 for(const z of [z0,bar,z1]){
  jamb(.078,sill,head,z-.024,z+.024,trim,x-.029);
  jamb(.022,sill,head,z-.014,z+.014,trim,x+.014);
 }
 for(const y of [sill,rail,head])jamb(.08,y-.023,y+.023,z0,z1,trim,x-.028);
 jamb(.215,sill-.039,sill+.021,z0-.075,z1+.075,trim,x-.002);
 jamb(.04,sill-.10,sill-.035,z0-.045,z1+.045,trim,x+.017);
 for(const z of [z0-.04,z1+.04])jamb(.038,sill+.022,head+.068,z-.037,z+.037,trim,x+.018);
 jamb(.04,head,head+.073,z0-.08,z1+.08,trim,x+.018);
 const glass=new THREE.Mesh(new THREE.PlaneGeometry(span,high),new THREE.MeshBasicNodeMaterial());
 glass.rotation.y=Math.PI/2;glass.position.set(x-.092,(sill+head)/2,bar);scene.add(glass);
 for(const [h,t,y] of [[.108,.021,.054],[.014,.024,.11],[.006,.018,.12]]){
  box(3.45,h,t,trim,-.525,y,-1.15+t/2);box(t,h,2.95,trim,-2.25+t/2,y,.325);
  box(t,h,.65,trim,1.1+t/2,y,-1.475);box(1.15,h,t,trim,1.725,y,-1.8+t/2);
 }

 // An upholstered sofa, including a welt around the seat cushions.
 const soft=(w,h,d,r,p,...args)=>add(cushion(w,h,d,r,p),...args);
 soft(1.72,.19,.79,.044,.004,cloth,-.75,.255,-.7);
 soft(1.73,.51,.175,.054,.014,cloth,-.75,.536,-1.036);
 for(const a of [-1.625,.125])soft(.182,.416,.80,.07,.018,cloth,a,.373,-.70);
 for(const a of [-1.137,-.363]){
  soft(.764,.148,.63,.049,.016,cloth,a,.409,-.605);
  const loop=new THREE.Shape(),u=.381,v=.314,r=.05;
  loop.moveTo(-u+r,-v);loop.lineTo(u-r,-v);loop.absarc(u-r,-v+r,r,-Math.PI/2,0);
  loop.lineTo(u,v-r);loop.absarc(u-r,v-r,r,0,Math.PI/2);
  loop.lineTo(-u+r,v);loop.absarc(-u+r,v-r,r,Math.PI/2,Math.PI);
  loop.lineTo(-u,-v+r);loop.absarc(-u+r,-v+r,r,Math.PI,Math.PI*1.5);
  const rail=new THREE.CatmullRomCurve3(loop.getSpacedPoints(128).slice(0,-1).map(({x,y:z})=>
   new THREE.Vector3(x+x/u*.0059*(1-(z/v)**2),0,z+z/v*.009*(1-(x/u)**2))),true);
  add(new THREE.TubeGeometry(rail,160,.0029,6,true),welt,a,.428,-.605);
  soft(.767,.357,.152,.07,.036,cloth,a,.62,-.878).rotation.x=-.116;
 }
 for(const g of pillow())add(g,rust,-1.302,.66,-.642).rotation.set(-.39,.328,.057);
 for(const a of [-1.51,.01])for(const z of [-.98,-.405])add(new THREE.CylinderGeometry(.029,.019,.172,20,6),wood,a,.086,z,true);

 // A turned edge and an inset apron keep the tabletop from reading as a flat disc.
 const top=[[0,-.023],[.18,-.023],[.305,-.023],[.341,-.021],[.355,-.014],[.359,-.009],[.36,-.005],[.36,.01],[.359,.013],[.356,.015]];
 for(let i=16;i>=0;--i)top.push([.352*i/16,.0155]);
 lathe(top,96,wood,-.7,.36,.28);
 add(new THREE.CylinderGeometry(.264,.259,.04,72),wood,-.7,.32,.28);
 for(let k=0;k<3;k++){
  const a=k*Math.PI*2/3+.5;
  add(new THREE.CylinderGeometry(.022,.014,.332,24,8),wood,-.7+.25*Math.cos(a),.166,.28+.25*Math.sin(a),true);
 }
 lathe([[.025,0],[.032,0],[.033,.004],[.036,.006],[.039,.014],[.042,.049],[.042,.082],[.041,.086],[.039,.087],[.037,.085],[.037,.022],[.032,.013],[0,.013]],56,pot,-.63,.376,.224);
 add(new THREE.TorusGeometry(.028,.0055,10,36),pot,-.59,.421,.224).scale.x=.84;
 add(new THREE.CircleGeometry(.037,56),paint('Coffee','#30180f',.19),-.63,.447,.224).rotation.x=-Math.PI/2;

 lathe([[0,0],[.138,0],[.139,.018],[.133,.025],[.115,.03],[.03,.037],[.02,.046],[0,.046]],64,black,.62,0,-.85,true);
 add(new THREE.CylinderGeometry(.008,.009,1.459,24,24),black,.62,.756,-.85);
 add(new THREE.CylinderGeometry(.013,.013,.11,24),brass,.62,1.35,-.85);
 const shade=paint('Shade','#f8ebd4',.9);shade.side=THREE.DoubleSide;
 add(new THREE.CylinderGeometry(.127,.202,.277,80,16,true),shade,.62,1.5,-.85).castShadow=false;
 for(const [y,radius] of [[1.3615,.202],[1.6385,.127]])add(new THREE.TorusGeometry(radius,.0028,5,80),trim,.62,y,-.85).rotation.x=Math.PI/2;

 // The ball is free to move, so it stays out of the static daylight map.
 const ball=new THREE.Mesh(new THREE.SphereGeometry(.09,160,112),paint('Ball','#efe9dd',.51));
 ball.position.set(.55,.096,.45);ball.castShadow=ball.receiveShadow=true;scene.add(ball);
 const sun=new THREE.DirectionalLight(sunlight,1);sun.name='LGT_Key_Window';sun.target.position.set(0,.45,0);
 sun.position.copy(sun.target.position).addScaledVector(toSun,5);
 sun.castShadow=true;sun.shadow.mapSize.set(3072,3072);sun.shadow.radius=1.8;
 Object.assign(sun.shadow.camera,{left:-2.62,right:2.62,top:3.15,bottom:-2.35,near:.15,far:10});sun.shadow.bias=-.00006;sun.shadow.normalBias=.00068;
 const lamp=new THREE.PointLight('#ffbc79',.21,3.15,2);lamp.name='LGT_Fill_Shade';lamp.position.set(.62,1.47,-.85);
 scene.add(sun,sun.target,lamp);scene.updateMatrixWorld();
 return {floor,ball,furniture,statics,glass,sun,lamp,paints};
}
