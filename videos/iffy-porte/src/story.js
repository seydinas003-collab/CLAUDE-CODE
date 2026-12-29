import * as THREE from 'three';import{REST,bill}from'./puppet.js';import{rng}from'./engine.js';import{sol}from'./desert.js';
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),sm=k=>{k=cl(k);return k*k*(3-2*k);};
export const EASE={lin:k=>k,s:sm,out:k=>1-Math.pow(1-cl(k),3),expo:k=>k<=0?0:k>=1?1:1-Math.pow(2,-9*k),in:k=>k*k*k,go:k=>{k=cl(k);return 1-Math.pow(1-Math.pow(k,1.8),2.4);}};
export const END=25.0; // fin, en temps de reference (voix anglaise)
export const AMP=1;
// pluie de billets
export function pluie(n){const el=document.createElement('canvas');el.width=512;el.height=256;const c=el.getContext('2d');c.translate(256,128);c.scale(5.12,-5.12);bill(c,100,50,3);const t=new THREE.CanvasTexture(el);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;const g=new THREE.PlaneGeometry(.26,.13,10,1),P=g.attributes.position;for(let i=0;i<P.count;i++)P.setZ(i,Math.sin(P.getX(i)*22)*.016);g.computeVertexNormals();const m=new THREE.MeshStandardMaterial({map:t,side:2,roughness:.7});return[...Array(n)].map((_,i)=>{const q=new THREE.Mesh(g,m);q.castShadow=true;q.visible=false;return q;});}
const talk=(w,t)=>{for(const[,a,b]of w)if(t>=a-.02&&t<=b+.03){const k=(t-a)/(b-a+.001);return .18+.75*Math.abs(Math.sin(k*3.1416*Math.max(1,Math.round((b-a)/.16))));}return 0;};
export function build(S,mots){const{A,rain}=S,say=(t,a,b)=>t>a&&t<b?talk(mots,S.tr):0;const sh=[],add=(t0,t1,o)=>sh.push({t0,t1,sc:A,...o});
 const P2=Math.PI/2,PX=3072,G=.86;
 const pp=(who,pos,keys,o={})=>({who,...(typeof pos==='function'?{at:pos}:{pos}),px:2560,keys,...o});
 const sam=(pos,keys,o={})=>pp('sam',pos,keys,{px:PX,seed:1,...o}),samR=(pos,keys,o={})=>pp('samR',pos,keys,{px:PX,seed:1,...o}),lion=(pos,keys,o={})=>pp('lion',pos,keys,{px:PX,seed:4,scale:()=>.98,...o});
 const pas={walk:()=>({x:0})};
 // la porte est portee sur le dos : elle suit la marche
 const dos=(t,x,z,r=.12)=>A.porte.set(x-.1+.02*Math.sin(t*13),.34+.045*Math.abs(Math.sin(t*13.2)),z-.36,0,0,r+.05*Math.sin(t*13.2));
 // 1 — accroche : un type marche dans le desert avec une porte sur le dos
 const X1=t=>-1.0+t*.92;
 add(0,2.1,{f:[0,1,0],ext:12,cam:[{t:0,p:[-.35,1.05,2.75],l:[-.85,1.32,0],fov:50,r:-3},{t:.7,p:[.35,1.1,2.8],l:[-.25,1.3,0],fov:50,e:'lin',r:-1},{t:1.2,p:[1.5,1.5,5.4],l:[.35,1.45,-.5],fov:50,e:'go',r:2},{t:2.1,p:[1.9,1.6,5.7],l:[.9,1.5,-.5],fov:50,e:'lin',r:1}],
  ch:[sam(t=>[X1(t),0,0],[{t:0,d:0,p:{aL:[-46,122],bL:-1,aR:[46,122],bR:-1,lockL:1,lockR:1,eyes:'flat',mouth:'smirk',look:.45,lean:.08}},{t:.9,d:.14,p:{eyes:'happy',mouth:'grin',mo:.5,look:.2}},{t:1.6,d:.14,p:{eyes:'flat',mouth:'smirk',look:.6}}],pas)],up(t){dos(t,X1(t),0);}});
 // 2 — les touristes sont pliés de rire
 const X2=t=>-.75+(t-2.1)*.95;
 const rire=(k,o={})=>[{t:2,d:0,p:{eyes:'happy',mouth:'open',mo:.8,look:k,...o}}];
 add(2.1,3.44,{f:[0,1,-1],ext:9,tr:['whip',1],dis:.06,cam:[{t:2.1,p:[-.2,1.45,2.8],l:[.0,1.42,-1.5],fov:50,r:3},{t:2.55,p:[-.1,1.45,2.65],l:[.0,1.42,-1.5],fov:50,e:'lin',r:1},{t:2.95,p:[.1,1.5,1.9],l:[.02,1.45,-1.5],fov:49,e:'go',r:-2},{t:3.44,p:[.12,1.5,1.75],l:[.02,1.45,-1.5],fov:48,e:'lin',r:-1}],
  ch:[pp('explo',[-.7,0,-1.6],rire(.3,{aL:[-22,70],aR:[56,126],bR:-1}),{laugh:()=>1,seed:2}),pp('capel',[.02,.0,-1.95],rire(-.1,{aL:[-14,64],aR:[12,66],lean:.06}),{laugh:()=>1,seed:5}),pp('sport',[.74,0,-1.55],rire(-.35,{aL:[-56,130],bL:-1,aR:[24,60]}),{laugh:()=>1,seed:7}),
   sam(t=>[X2(t)*2.1,0,.35],[{t:2,d:0,p:{aL:[-46,122],bL:-1,aR:[46,122],bR:-1,lockL:1,lockR:1,eyes:'flat',mouth:'flat',look:.4}}],{...pas,on:t=>t<2.8})],up(t){if(t<2.8)dos(t,X2(t)*2.1,.35);}});
 // 3 — un lion surgit de la dune
 const LZ=t=>-13.4+EASE.out(cl((t-3.5)/.55))*1.3;
 add(3.44,4.8,{f:[0,2,-11],ext:12,tr:['push'],dis:.06,jit:t=>t>4.06&&t<4.7?.006:0,imp:[4.06],cam:[{t:3.44,p:[.4,1.5,-2.4],l:[.1,3.6,-13],fov:50,r:-2},{t:3.8,p:[.35,1.5,-3.2],l:[0,3.9,-13],fov:48,e:'lin',r:-1},{t:4.1,p:[.15,2.9,-8.2],l:[0,4.25,-12.2],fov:48,e:'go',r:3},{t:4.8,p:[.12,2.95,-8.5],l:[0,4.3,-12.2],fov:47,e:'lin',r:1}],
  ch:[lion(t=>[0,sol(0,LZ(t))-1.9*(1-EASE.out(cl((t-3.5)/.42))),LZ(t)],[{t:3.4,d:0,p:{aL:[-30,80],aR:[30,80],eyes:'flat',mouth:'smirk',brow:.4}},{t:3.86,d:.12,p:{eyes:'angry',brow:.5,aL:[-52,120],aR:[52,120],bL:-1,bR:-1,sq:.94,head:.08}},{t:4.06,d:.09,p:{mouth:'open',mo:1.25,sq:1.07,aL:[-62,140],aR:[62,140],head:-.06,shake:1.2}},{t:4.62,d:.12,p:{mouth:'grin',mo:.5,shake:0}}],{noblink:()=>1})]});
 // 4 — tout le monde s'enfuit
 const F4=(x,z,v,d)=>t=>[x+d*(t-4.8),0,z+v*(t-4.8)],peur={eyes:'tiny',mouth:'O',mo:1,aL:[-44,152],aR:[44,152],bL:-1,bR:-1,lockL:1,lockR:1};
 add(4.8,5.8,{f:[0,1,0],ext:10,tr:['whip',-1],dis:.05,jit:.004,cam:[{t:4.8,p:[.1,1.1,3.6],l:[0,1.45,-1],fov:52,r:3},{t:5.8,p:[.1,1.15,4.4],l:[0,1.45,-1],fov:52,e:'lin',r:-2}],
  ch:[pp('explo',F4(-.55,-1.4,2.0,-.75),[{t:4,d:0,p:peur}],{run:()=>3.3,seed:2}),pp('capel',F4(.12,-1.0,2.3,.1),[{t:4,d:0,p:peur}],{run:()=>3.5,seed:5}),pp('sport',F4(.75,-1.7,2.7,.7),[{t:4,d:0,p:peur}],{run:()=>3.8,seed:7}),lion(F4(.1,-5.2,2.2,0),[{t:4,d:0,p:{eyes:'angry',brow:.5,mouth:'grin',mo:1,aL:[-50,136],aR:[50,136],bL:-1,bR:-1,lockL:1,lockR:1}}],{run:()=>2.7})]});
 // 5 — lui, il ferme sa porte
 const ouv=t=>-1.75*(1-EASE.in(cl((t-6.38)/.26)))-.05*Math.exp(-Math.max(0,t-6.64)*9)*(t>6.64?Math.abs(Math.sin((t-6.64)*30)):0);
 add(5.8,7.18,{f:[0,1,0],ext:8,tr:['push'],dis:.06,imp:[5.92,6.64],cam:[{t:5.8,p:[-.35,1.4,3.3],l:[0,1.25,0],fov:49,r:-2},{t:6.3,p:[-.3,1.4,3.1],l:[0,1.25,0],fov:49,e:'lin',r:-1},{t:6.7,p:[-.12,1.42,2.6],l:[0,1.28,0],fov:48,e:'go',r:2},{t:7.18,p:[-.1,1.42,2.5],l:[0,1.28,0],fov:48,e:'lin',r:1}],
  ch:[sam([.04,.02,-.42],[{t:5.7,d:0,p:{aL:[-30,84],aR:[30,84],eyes:'flat',mouth:'smirk',look:-.2}},{t:6.12,d:.12,p:{aR:[20,142],bR:-1,eyes:'happy',mouth:'grin',mo:.5}},{t:6.34,d:.1,p:{aR:[30,100],eyes:'flat',mouth:'smirk',mo:0}}])],up(t){const k=cl((t-5.8)/.12);A.porte.set(0,.35*(1-k*k),0,.1,ouv(t));}});
 // 6 — le lion toque
 const pc=(k=0,h=0)=>A.porte.set(0,0,0,-P2,k,0,h);
 const LX=[-.78,0,.1],SX=[.72,0,.1];
 add(7.18,8.3,{f:[-.3,1,0],ext:8,tr:['whip',-1],dis:.08,imp:[7.7,7.88,8.06],cam:[{t:7.18,p:[-1.5,1.5,4.3],l:[-.1,1.3,0],fov:50,r:-2},{t:7.55,p:[-1.45,1.5,4.1],l:[-.12,1.3,0],fov:49,e:'lin',r:-1},{t:7.85,p:[-1.3,1.6,2.7],l:[-.5,1.55,0],fov:49,e:'go',r:2},{t:8.3,p:[-1.28,1.6,2.55],l:[-.5,1.56,0],fov:48,e:'lin',r:1}],
  ch:[lion(LX,[{t:7,d:0,p:{aL:[-30,82],aR:[34,110],eyes:'flat',mouth:'flat',look:.55}},...[7.62,7.8,7.98].flatMap(q=>[{t:q,d:.07,p:{aR:[52,128],bR:-1,lean:.06}},{t:q+.09,d:.07,p:{aR:[38,122],lean:0}}])]),sam(SX,[{t:7,d:0,p:{aL:[-30,84],aR:[30,84],eyes:'wide',mouth:'flat',look:-.5}}])],up(t){pc();}});
 // 7 — « c'est qui ? »
 add(8.3,9.76,{f:[.6,1,0],ext:7,tr:['whip',1],dis:.06,cam:[{t:8.3,p:[1.15,1.55,2.9],l:[.55,1.48,0],fov:47,r:2},{t:8.8,p:[1.1,1.55,2.7],l:[.55,1.5,0],fov:47,e:'lin',r:1},{t:9.15,p:[.95,1.62,1.95],l:[.58,1.62,0],fov:46,e:'go',r:-2},{t:9.76,p:[.93,1.62,1.85],l:[.58,1.62,0],fov:45,e:'lin',r:-1}],
  ch:[sam(SX,[{t:8,d:0,p:{aL:[-30,84],aR:[30,84],eyes:'wide',mouth:'flat',look:-.6}},{t:8.45,d:.14,p:{aL:[-44,146],bL:-1,lean:-.1,eyes:'flat',browAsym:4}},{t:9.08,d:.1,p:{eyes:'wide',mouth:'open',browH:2}},{t:9.6,d:.12,p:{mouth:'flat',eyes:'flat'}}],{talk:t=>say(t,9.05,9.72)})],up(){pc();}});
 // 8 — « le lion ! »
 add(9.76,10.62,{f:[-.6,1,0],ext:7,tr:['whip',-1],dis:.05,cam:[{t:9.76,p:[-1.05,1.72,2.6],l:[-.72,1.72,0],fov:47,r:-3},{t:10.2,p:[-1.0,1.72,2.3],l:[-.74,1.75,0],fov:46,e:'s',r:1},{t:10.62,p:[-.98,1.72,2.2],l:[-.74,1.75,0],fov:46,e:'lin',r:2}],
  ch:[lion(LX,[{t:9.7,d:0,p:{aL:[-30,82],aR:[30,82],eyes:'flat',mouth:'smirk',look:.5}},{t:9.88,d:.1,p:{aR:[16,112],bR:1,eyes:'happy',mouth:'open',sq:1.05,head:-.08}},{t:10.4,d:.12,p:{mouth:'grin',mo:.6}}],{talk:t=>say(t,9.8,10.52)})],up(){pc();}});
 // 9 — « desole, il n'y a personne » : la porte est seule au milieu de rien
 add(10.62,11.92,{f:[0,1,0],ext:9,tr:['whip',1],dis:.05,cam:[{t:10.62,p:[1.0,1.6,2.0],l:[.6,1.6,0],fov:47,r:2},{t:11.0,p:[.98,1.6,1.95],l:[.6,1.6,0],fov:47,e:'lin',r:1},{t:11.45,p:[-.35,1.55,4.7],l:[0,1.42,0],fov:50,e:'go',r:-1},{t:11.92,p:[-.42,1.55,4.9],l:[0,1.42,0],fov:50,e:'lin',r:0}],
  ch:[sam(SX,[{t:10.5,d:0,p:{aL:[-30,84],aR:[30,84],eyes:'flat',mouth:'open',look:-.5}},{t:10.74,d:.12,p:{aL:[-42,132],bL:-1,aR:[52,120],bR:-1,eyes:'closed',browH:3,head:.1}},{t:11.4,d:.12,p:{eyes:'flat',mouth:'smirk',look:-.3}}],{talk:t=>say(t,10.6,11.84)}),lion(LX,[{t:10.5,d:0,p:{aL:[-30,82],aR:[30,82],eyes:'wide',mouth:'flat',look:.5}},{t:11.5,d:.12,p:{eyes:'flat',browH:3,mouth:'O',mo:.2}}])],up(){pc();}});
 // 10 — le lion s'excuse, et s'en va
 const XL=t=>{const k=EASE.s(cl((t-13.1)/1.3));return[-.72-1.5*k,sol(-.72-1.5*k,.1-3.4*k),.1-3.4*k];};
 add(11.92,13.92,{f:[-.4,1,-.5],ext:9,tr:['push'],dis:.08,cam:[{t:11.92,p:[-1.1,1.6,2.7],l:[-.66,1.55,0],fov:47,r:-2},{t:12.55,p:[-1.08,1.6,2.45],l:[-.66,1.52,0],fov:46,e:'lin',r:-1},{t:13.15,p:[-.1,1.6,4.6],l:[-.12,1.35,-.4],fov:49,e:'go',r:1},{t:13.92,p:[-.05,1.6,4.4],l:[-.12,1.35,-.5],fov:48,e:'lin',r:1}],
  ch:[lion(XL,[{t:11.8,d:0,p:{aL:[-30,82],aR:[30,82],eyes:'wide',mouth:'O',mo:.2,look:.5}},{t:12.1,d:.14,p:{aR:[2,86],bR:1,aL:[-26,72],eyes:'closed',mouth:'frown',brow:-.5,blush:1,look:.3}},{t:12.42,d:.16,p:{lean:.3,head:.16}},{t:12.95,d:.14,p:{lean:0,head:0,eyes:'flat'}},{t:13.1,d:.12,p:{back:1,look:0,aL:[-34,140],bL:-1}},{t:13.3,d:.12,p:{aL:[-44,150]}},{t:13.45,d:.12,p:{aL:[-32,140]}},{t:13.6,d:.12,p:{aL:[-44,150]}}],{walk:t=>t>13.1?{x:0}:0}),sam([.74,0,.1],[{t:11.8,d:0,p:{aL:[-30,84],aR:[30,84],eyes:'wide',mouth:'flat',look:-.5}},{t:13.25,d:.14,p:{lean:-.16,look:-.7}},{t:13.5,d:.12,p:{eyes:'happy',mouth:'grin',mo:.8,aR:[46,150],bR:-1}}])],up(){pc();}});
 // 11 — il vend des portes
 const foule=[{t:13,d:0,p:{aL:[-40,140],aR:[40,140],bL:-1,bR:-1,eyes:'wide',mouth:'grin',mo:.8,back:1}},...[0,1,2,3].flatMap(i=>[{t:14.1+i*.32,d:.12,p:{aL:[-34,128],aR:[34,152],y:5}},{t:14.26+i*.32,d:.12,p:{aL:[-34,152],aR:[34,128],y:0}}])];
 add(13.92,15.44,{f:[60,1,-1],ext:9,tr:['whip',1],dis:.1,cam:[{t:13.92,p:[59.8,1.7,3.6],l:[60,2.45,-1.4],fov:50,r:2},{t:14.4,p:[59.85,1.7,3.8],l:[60,2.2,-1.4],fov:51,e:'lin',r:1},{t:14.85,p:[60.05,1.75,5.7],l:[60,1.75,-1],fov:51,e:'go',r:-2},{t:15.44,p:[60.08,1.75,5.9],l:[60,1.75,-1],fov:51,e:'lin',r:-1}],
  ch:[sam([60,0,-1.15],[{t:13.8,d:0,p:{aL:[-30,84],aR:[30,84],eyes:'happy',mouth:'grin',mo:.7,look:0}},{t:14.1,d:.14,p:{aL:[-60,138],aR:[60,138],bL:-1,bR:-1,sq:1.05}},{t:14.7,d:.14,p:{aL:[-34,90],bL:1,aR:[62,124],look:.4}},{t:15.05,d:.14,p:{aR:[34,90],bR:1,aL:[-62,124],bL:-1,look:-.4}}]),pp('explo',[59.0,0,.9],foule,{seed:2,px:2048}),pp('capel',[61.0,0,.95],foule.map(k=>({...k,t:k.t+.08})),{seed:5,px:2048})]});
 // 12 — mille dollars la porte
 const bl=t=>{A.bleue.set(60,0,-.05,.12);A.et.visible=true;const q=A.et;q.position.set(60.31,1.0,.16);q.rotation.set(0,.12,.22*Math.sin((t-15.4)*7)*Math.exp(-(t-15.4)*1.3));};
 add(15.44,16.98,{f:[60,1,0],ext:7,tr:['push'],dis:.06,cam:[{t:15.44,p:[60.27,.62,1.35],l:[60.27,.58,.1],fov:46,r:-4},{t:15.95,p:[60.28,.62,1.2],l:[60.28,.58,.1],fov:45,e:'lin',r:-2},{t:16.35,p:[60.0,1.5,4.5],l:[60.0,1.4,.2],fov:49,e:'go',r:2},{t:16.98,p:[60.0,1.5,4.35],l:[60.0,1.4,.2],fov:49,e:'lin',r:1}],
  ch:[sam([60.64,0,.4],[{t:15,d:0,p:{aL:[-52,104],bL:-1,aR:[30,84],eyes:'happy',mouth:'grin',mo:.5,look:-.4}},{t:16.5,d:.1,p:{pR:'bills',sR:1.15,aR:[42,146],bR:-1,mo:.9,sq:1.05}}],{on:t=>t>16.05}),pp('capel',[59.33,0,.4],[{t:15,d:0,p:{pR:'bills',sR:1.1,aR:[56,108],bR:-1,aL:[-28,82],eyes:'wide',mouth:'grin',mo:.5,look:.5}},{t:16.46,d:.1,p:{pR:null,aR:[36,146],aL:[-36,146],bL:-1,eyes:'happy',mo:.9,y:6}},{t:16.7,d:.1,p:{y:0}}],{seed:5,on:t=>t>16.05})],up:bl});
 // 13 — il devient riche
 const O=-60,argent=(t,n=70)=>rain.forEach((q,i)=>{if(i>=n)return;const r=rng(i*17+3),a=r(),b=r(),v=.8+r()*.5,h=4.6,y=h-((t*v+r()*h)%h);q.visible=true;q.position.set(O+(a-.5)*3.6+.16*Math.sin(t*2+i),y,-1.6+b*3.4);q.rotation.set(t*(1.2+a)+i,t*(1+b)+i*2,Math.sin(t*2+i)*.6);});
 add(16.98,18.0,{f:[O,1,0],ext:8,tr:['whip',-1],dis:.08,cam:[{t:16.98,p:[O-.1,1.75,2.7],l:[O,1.9,0],fov:49,r:-2},{t:17.3,p:[O-.08,1.75,2.85],l:[O,1.85,0],fov:49,e:'lin',r:-1},{t:17.65,p:[O+.15,1.75,5.3],l:[O,1.62,0],fov:50,e:'go',r:2},{t:18.0,p:[O+.17,1.75,5.45],l:[O,1.62,0],fov:50,e:'lin',r:1}],
  ch:[samR([O,.52,-.1],[{t:16.9,d:0,p:{aL:[-60,136],bL:-1,aR:[36,122],bR:-1,pR:'verre',sR:1.15,mouth:'grin',mo:.9,look:0,brow:.2}},{t:17.3,d:.14,p:{aL:[-52,150],sq:1.05}},{t:17.6,d:.14,p:{aL:[-62,136],head:.12,sq:1}}])],up(t){A.dor.set(O-1.25,0,-.9,.35);argent(t);}});
 // 14 — le lendemain : le desert est plein de portes
 const W=-60;
 add(18.0,18.92,{mode:1,f:[O,1,W-6],ext:16,tr:['pull'],dis:.16,cam:[{t:18.0,p:[O-.6,3.0,W+1.0],l:[O,1.2,W-8],fov:50,r:-2},{t:18.92,p:[O+.2,2.4,W+.1],l:[O,1.4,W-8],fov:49,e:'s',r:1}],ch:[pp('sport',[O-1.75,0,W-2.7],[{t:18,d:0,p:{eyes:'happy',mouth:'smirk',look:.3}}],{seed:7,px:2048}),pp('capel',[O+1.75,0,W-2.5],[{t:18,d:0,p:{aR:[46,146],bR:-1,eyes:'happy',mouth:'grin',mo:.6,look:-.3}}],{seed:5,px:2048})]});
 // 15 — le lion revient
 const L15=t=>{const z=W-7.6+(t-18.92)*2.7;return[O,sol(0,-40)*0,z];};
 add(18.92,20.04,{mode:1,f:[O,1,W-5],ext:10,tr:['push'],dis:.08,cam:[{t:18.92,p:[O+.25,.75,W+.8],l:[O,1.5,W-7],fov:46,r:2},{t:19.35,p:[O+.22,.75,W+.4],l:[O,1.5,W-6.5],fov:45,e:'lin',r:1},{t:19.7,p:[O+.1,1.35,W-2.3],l:[O,1.72,W-5.4],fov:46,e:'go',r:-2},{t:20.04,p:[O+.08,1.4,W-2.0],l:[O,1.74,W-4.8],fov:46,e:'lin',r:-1}],
  ch:[lion(L15,[{t:18.8,d:0,p:{aL:[-34,84],aR:[34,84],lockL:1,lockR:1,eyes:'angry',brow:.45,mouth:'smirk',look:0}},{t:19.6,d:.14,p:{mouth:'grin',mo:.7,aL:[-20,82],aR:[40,140],bR:-1}}],pas)]});
 // 16 — avec un serrurier
 add(20.04,21.12,{mode:1,f:[O,1,W-4],ext:8,tr:['whip',1],dis:.05,imp:[20.3],cam:[{t:20.04,p:[O+.1,1.5,W-1.1],l:[O+.05,1.5,W-4.4],fov:48,r:3},{t:20.4,p:[O+.12,1.5,W-1.3],l:[O+.1,1.48,W-4.4],fov:48,e:'lin',r:1},{t:20.75,p:[O+.52,1.42,W-1.85],l:[O+.52,1.45,W-4.3],fov:48,e:'go',r:-2},{t:21.12,p:[O+.53,1.42,W-1.95],l:[O+.53,1.45,W-4.3],fov:47,e:'lin',r:-1}],
  ch:[lion([O-.42,0,W-4.5],[{t:20,d:0,p:{aL:[-34,84],aR:[34,84],eyes:'angry',brow:.45,mouth:'grin',mo:.6,look:.1}},{t:20.2,d:.12,p:{aR:[60,112],bR:-1,look:.5,eyes:'happy',mo:.9}}]),pp('singe',t=>[O-.2+.72*EASE.out(cl((t-20.06)/.3)),.5*Math.sin(3.1416*cl((t-20.06)/.3)),W-4.25],[{t:20,d:0,p:{aL:[-30,64],pL:'boite',sL:1.1,aR:[34,90],eyes:'flat',mouth:'smirk',look:0}},{t:20.42,d:.12,p:{pR:'perceuse',sR:1.25,aR:[36,138],bR:-1,eyes:'happy',mouth:'grin',mo:.8,sq:1.05}}],{px:PX,seed:6,scale:()=>.88})]});
 // 17 — appel : vite, abonne-toi
 const trem=t=>.012*Math.sin(t*70)*(Math.sin(t*9)>0?1:.25);
 const derr=(k=0)=>lion(t=>[O-.4,.5+.05*Math.sin(t*5),-.62],[{t:21,d:0,p:{eyes:'wide',mouth:'grin',mo:.6,look:.25,lookY:-.6,aL:[-26,120],aR:[26,120]}},{t:22.1,d:.12,p:{eyes:'happy',lookY:0}},{t:22.9,d:.12,p:{eyes:'angry',brow:.4,look:.3,lookY:-.4}}],{noblink:()=>1});
 add(21.12,23.62,{mode:1,btn:21.62,f:[O,1,.2],ext:7,tr:['whip',-1],dis:.08,jit:.0022,cam:[{t:21.12,p:[O+.05,1.95,3.75],l:[O,1.62,0],fov:48,r:-2},{t:21.75,p:[O+.05,1.95,3.6],l:[O,1.62,0],fov:48,e:'lin',r:-1},{t:22.2,p:[O+.1,1.93,3.0],l:[O+.03,1.72,0],fov:48,e:'go',r:2},{t:23.62,p:[O+.1,1.93,2.85],l:[O+.03,1.73,0],fov:47,e:'lin',r:1}],
  ch:[derr(),samR([O+.16,0,.62],[{t:21,d:0,p:{sansL:1,aL:[-54,110],aR:[54,110],bL:-1,bR:-1,eyes:'wide',mouth:'open',browH:3,look:0,sweat:1,shake:.7}},{t:21.62,d:.1,p:{aL:[-28,146],aR:[28,146]}},{t:21.95,d:.1,p:{aL:[-20,128],aR:[20,128]}},{t:22.24,d:.12,p:{aR:[46,120],aL:[-46,110],look:-.5,eyes:'tiny'}},{t:22.75,d:.12,p:{look:0,eyes:'wide',aL:[-28,140],aR:[28,140]}}],{talk:t=>say(t,21.2,23.36),noblink:()=>1})],
  up(t){A.dor.set(O+trem(t),0,trem(t+.3)*.4,0,0,0,.35*Math.max(0,Math.sin(t*11)));}});
 // 18 — clic… la porte s'ouvre
 add(23.62,END,{mode:1,f:[O,1,-.2],ext:7,tr:['push'],dis:0,imp:[24.74],cam:[{t:23.62,p:[O+.1,1.62,3.1],l:[O+.02,1.45,0],fov:48,r:1},{t:24.15,p:[O+.08,1.6,2.8],l:[O,1.45,0],fov:48,e:'lin',r:0},{t:24.45,p:[O+.12,1.6,2.75],l:[O+.1,1.45,-.3],fov:47,e:'go',r:-2},{t:END,p:[O+.12,1.6,2.68],l:[O+.1,1.45,-.3],fov:47,e:'lin',r:-1}],
  ch:[lion([O-.06,-.02,-.62],[{t:23.6,d:0,p:{eyes:'happy',mouth:'grin',mo:.5,look:.1,aL:[-20,84],aR:[20,84]}},{t:24.18,d:.12,p:{mo:1,aR:[22,142],bR:-1}},{t:24.34,d:.1,p:{aR:[34,152]}},{t:24.48,d:.1,p:{aR:[22,142]}},{t:24.6,d:.1,p:{aR:[34,152]}}],{scale:()=>.88}),pp('singe',[O+.24,0,-.42],[{t:23.6,d:0,p:{pL:'perceuse',sL:1.2,aL:[-30,120],bL:-1,eyes:'happy',mouth:'grin',mo:.8,look:-.1}}],{px:2048,seed:6,scale:()=>.54}),
   samR(t=>[O+.16+.5*EASE.out(cl((t-23.8)/.3)),0,.62-.25*cl((t-23.8)/.3)],[{t:23.6,d:0,p:{sansL:1,eyes:'wide',mouth:'flat',look:0,sweat:1,aL:[-28,96],aR:[28,96]}},{t:23.84,d:.12,p:{look:-.7,eyes:'tiny',browH:3}},{t:24.2,d:.1,p:{mouth:'O',mo:.9,shake:1.5,aL:[-46,140],aR:[46,140],bL:-1,bR:-1}}],{noblink:()=>1})],
  up(t){const k=1.75*EASE.s(cl((t-23.86)/.3))*(1-EASE.in(cl((t-24.6)/.15)));A.dor.set(O,0,0,0,k,0,-.7*sm((t-23.66)/.12));}});
 return sh;}
