// Panneau A LOUER plante dans la pelouse, avec bandeau LOUE qui se colle dessus
import * as THREE from 'three';import{mesh,rbox,label}from'./world.js';import{std}from'./tex.js';import{TX}from'./lang.js';
const fit=(c,s,x,y,z,m)=>{c.font=`900 ${z}px "Archivo Black"`;const w=c.measureText(s).width;if(w>m)c.font=`900 ${z*m/w}px "Archivo Black"`;c.fillText(s,x,y);};
export function rentSign(parent,x,z){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=-Math.PI/2;parent.add(g);const w=std({color:0xf7f1e2,roughness:.5});
 mesh(rbox(.1,1.75,.1,.02),w,-.5,.87,0,g);mesh(rbox(.17,.06,.17,.02),w,-.5,1.77,0,g);mesh(rbox(1.15,.08,.08,.02),w,-.02,1.62,0,g);
 const P=new THREE.Group();P.position.set(.04,1.58,0);g.add(P);for(const X of[-.32,.32])mesh(new THREE.CylinderGeometry(.008,.008,.1,8),std({color:0x8b919c,metalness:.9,roughness:.3}),X,-.05,0,P);
 mesh(rbox(.98,.72,.04,.02),std({color:0xc62828,roughness:.4}),0,-.46,0,P);
 const t=label(1024,740,c=>{c.fillStyle='#d9322e';c.fillRect(0,0,1024,740);c.fillStyle='#fff8e8';c.fillRect(34,300,956,406);c.textAlign='center';c.fillStyle='#fff8e8';fit(c,TX.rent,512,222,190,930);c.fillStyle='#2b1a26';fit(c,'$900',512,540,250,900);fit(c,TX.per,512,660,96,860);});
 mesh(new THREE.PlaneGeometry(.94,.68),std({map:t,roughness:.45}),0,-.46,.023,P,{cast:false});
 const b=new THREE.Group();b.position.set(0,-.46,.06);b.rotation.z=.2;P.add(b);mesh(rbox(1.12,.3,.015,.006),[1,1,1,1,1,1].map((_,i)=>std(i===4?{map:label(1024,274,c=>{c.fillStyle='#ffd23e';c.fillRect(0,0,1024,274);c.strokeStyle='#2b1a26';c.lineWidth=16;c.strokeRect(14,14,996,246);c.fillStyle='#2b1a26';c.textAlign='center';fit(c,TX.rented,512,206,205,920);}),roughness:.5}:{color:0xffd23e})),0,0,0,b);
 return{g,set(k,sw){b.visible=k>.01;b.scale.setScalar(1+(1-k)*1.6);P.rotation.x=sw;}};}
