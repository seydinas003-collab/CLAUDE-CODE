import * as THREE from 'three';import{Engine,Puppet}from'./engine.js';import*as W0 from'./world.js';import{tree,flowers,falling}from'./plants.js';import{house}from'./house.js';import{car as mkCar}from'./car.js';import{capture}from'./env.js';import{station}from'./station.js';import{mirror}from'./mirror.js';import{rentSign}from'./sign.js';
const W={...W0,tree,house,car:mkCar};
export function lights(scene,o={}){const sun=new THREE.DirectionalLight(o.sunCol??0xfff0d2,o.sun??5.4),sk=new THREE.DirectionalLight(o.skyCol??0xbfd6ff,o.sky??1.6);for(const[l,s,m]of[[sun,o.sz??4096,o.ext??26],[sk,o.sz2??2048,o.ext??26]]){l.castShadow=true;l.shadow.mapSize.set(s,s);const c=l.shadow.camera;c.left=c.bottom=-m;c.right=c.top=m;c.near=.5;c.far=160;l.shadow.bias=-.0006;l.shadow.normalBias=.035;scene.add(l,l.target);}
 const he=new THREE.HemisphereLight(o.hs??0xcfe0ff,o.hg??0xb8a382,o.hemi??.75);scene.add(he);
 const T=new THREE.Vector3(),B=new THREE.Vector3(),D=new THREE.Vector3();
 return{sun,sk,he,ext(m){for(const l of[sun,sk]){const c=l.shadow.camera;if(c.right!==m){c.left=c.bottom=-m;c.right=c.top=m;c.updateProjectionMatrix();}}},
  // soleil a disque, ciel echantillonne sur l'hemisphere : ombres douces + occlusion ambiante reelles
  sample(i,N,f,dir=W.SUN){const a=i*2.39996,r=Math.sqrt((i+.5)/N)*(o.soft??.016);T.crossVectors(dir,new THREE.Vector3(0,1,0)).normalize();B.crossVectors(dir,T);D.copy(dir).addScaledVector(T,Math.cos(a)*r).addScaledVector(B,Math.sin(a)*r);sun.target.position.copy(f);sun.position.copy(f).addScaledVector(D,70);const y=1-(i+.5)/N*.93,q=Math.sqrt(1-y*y),b=i*2.39996*1.7+.4;D.set(Math.cos(b)*q,y,Math.sin(b)*q);sk.target.position.copy(f);sk.position.copy(f).addScaledVector(D,70);sun.updateMatrixWorld();sun.target.updateMatrixWorld();sk.target.updateMatrixWorld();}};}
export function envFrom(r,scene){const s=new THREE.Scene();const S=W.sky(s);const g=new THREE.Mesh(new THREE.CircleGeometry(300,32),new THREE.MeshBasicMaterial({color:0x4a5a24}));g.rotation.x=-1.57;g.position.y=-3;s.add(g);const p=new THREE.PMREMGenerator(r),t=p.fromScene(s,0,.1,2000).texture;return t;}
export function exterior(eng){const s=new THREE.Scene();s.fog=new THREE.FogExp2(0xe2ecf4,.0019);const L=lights(s),K=W.sky(s);s.environment=envFrom(eng.r);s.environmentIntensity=.42;
 W.road(s);const vb=(x,z,r)=>true;
 const yard=(x,z)=>!(x>12.2&&x<24.6&&z>-6.3&&z<6.3)&&!(x>5.2&&x<12.4&&Math.abs(z)<.75)&&!(x>5.2&&x<17&&z>7.6&&z<11);
 W.grass(s,5.3,12.3,-19,17,115,.12,.46,1,yard);W.grass(s,12.3,27,-19,17,26,.16,.6,2,yard);W.grass(s,-9.7,-5.3,-30,28,70,.16,.75,3);
 W.grass(s,5.3,9.8,-46,-19,42,.18,.75,4);W.grass(s,5.3,9.8,-158,-120,95,.18,.85,5);W.grass(s,-9.7,-5.3,-158,-120,60,.2,.8,6);W.grass(s,5.3,9.8,-120,-46,16,.3,.85,7,(x,z)=>z<-81.5||z>-68.5);W.grass(s,-9.7,-5.3,-120,-30,16,.3,.85,8);W.grass(s,5.3,9.8,-300,-158,8,.35,.9,9);W.grass(s,-9.7,-5.3,-300,-158,8,.35,.9,10);
 // allee dallee + allee de gravier
 const pm=W.house(s,18.6,0);const sign=rentSign(s,5.55,-.62);const slab=new THREE.MeshStandardMaterial({color:0xb9b0a4,roughness:.95});for(let i=0;i<8;i++)W.mesh(W.rbox(.74,.09,1.15,.04),slab,5.85+i*.86,.02,Math.sin(i*2.1)*.07,s).rotation.y=Math.sin(i*5)*.06;
 const gv=W.mesh(new THREE.PlaneGeometry(12,3.1),new THREE.MeshStandardMaterial({color:0xb7a68f,roughness:1}),11.2,.005,9.3,s,undefined,{cast:false});gv.rotation.x=-1.5708;
 W.tree(s,10.4,-9.2,1.05,3,{fine:1,leaves:26000});W.tree(s,27,13,1.25,8,{leaves:6000,big:1.5});W.tree(s,-34,-62,1.3,12,{leaves:4000,big:1.8});W.tree(s,30,-96,1.4,15,{leaves:4000,big:1.8});W.tree(s,12.5,-146,1.0,19,{leaves:15000});W.tree(s,-46,-170,1.5,23,{leaves:3000,big:2});
 flowers(s,5.4,12,-19,17,330,3,yard);flowers(s,-9.6,-5.4,-30,28,220,4);flowers(s,5.4,9.6,-158,-122,150,5);const fall=falling(s,10.4,-9.2);
 const mb=W.mailbox(s,6.15,2.6);const rd=W.radar(s,5.95,-138);rd.g.rotation.y=.12;const car=W.car(s,0x1f9fb0);const du=W.dust(s,70);
 car.setEnv(capture(eng.r,s,[1.85,1.05,-60],[car.g]));station(s,10.6,-75);const mir=mirror(car.body);mir.g.position.set(.02,1.55,-.07);mir.g.visible=false;return{scene:s,L,K,mb,rd,car,du,fall,mir,sign,door:pm.userData.door};}
