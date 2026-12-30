import * as THREE from 'three';import{label}from'./world.js';import{PENTE}from'./magasin.js';import{TX}from'./lang.js';
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),sm=k=>{k=cl(k);return k*k*(3-2*k);};
export const EASE={lin:k=>k,s:sm,out:k=>1-Math.pow(1-cl(k),3),expo:k=>k<=0?0:k>=1?1:1-Math.pow(2,-9*k),in:k=>k*k*k,go:k=>{k=cl(k);return 1-Math.pow(1-Math.pow(k,1.8),2.4);}};
export const END=30.4; // fin, en temps de reference (voix anglaise)
export const AMP=1;
// la quittance : une grande feuille « loyer 900 $ » ou « 0 $ », toujours face camera
export function carte(){const g=new THREE.Group(),f=(big,col)=>label(700,900,c=>{c.fillStyle='#fffdf6';c.fillRect(0,0,700,900);c.strokeStyle='#2b1a26';c.lineWidth=20;c.strokeRect(10,10,680,880);c.fillStyle=col;c.fillRect(20,20,660,190);const t=(s,y,z,w,q)=>{c.font=`900 ${z}px "Archivo Black"`;c.textAlign='center';const k=Math.min(1,w/c.measureText(s).width);c.save();c.translate(350,y);c.scale(k,k);c.fillStyle=q;c.fillText(s,0,0);c.restore();};t(TX.loyer,160,140,600,'#fff');t(big,520,270,610,col);t(TX.mois,650,84,560,'#2b1a26');c.fillStyle='#c9c2d2';for(let i=0;i<3;i++)c.fillRect(80,725+i*44,540-i*120,16);});
 const m=[f(TX.d.join(''),'#e33b3b'),f(TX.zero,'#23a05a')].map(map=>new THREE.MeshStandardMaterial({map,roughness:.7,side:2}));const q=new THREE.Mesh(new THREE.PlaneGeometry(.7,.9),m[0]);q.castShadow=true;g.add(q);g.visible=false;
 return{g,set(cam,x,y,z,k=1,n=0,rz=0){g.visible=k>.01;g.position.set(x,y,z);g.scale.setScalar(Math.max(.01,k));g.rotation.set(0,Math.atan2(cam.position.x-x,cam.position.z-z),0);g.rotateZ(rz);q.material=m[n];}};}
const talk=(w,t)=>{for(const[,a,b]of w)if(t>=a-.02&&t<=b+.03){const k=(t-a)/(b-a+.001);return .18+.75*Math.abs(Math.sin(k*3.1416*Math.max(1,Math.round((b-a)/.16))));}return 0;};
export function build(S,mots){const{A,C}=S,say=(t,a,b)=>t>a&&t<b?talk(mots,S.tr):0;const sh=[],add=(t0,t1,o)=>sh.push({t0,t1,sc:A,...o});
 const P2=Math.PI/2,pp=(who,pos,keys,o={})=>({who,...(typeof pos==='function'?{at:pos}:{pos}),px:3072,keys,...o});
 const nino=(pos,keys,o={})=>pp('nino',pos,keys,{seed:1,...o}),mam=(pos,keys,o={})=>pp('ginette',pos,keys,{seed:4,scale:()=>.78,...o}),cos=(pos,keys,o={})=>pp('costaud',pos,keys,{seed:3,scale:()=>.92,...o}),pet=(pos,keys,o={})=>pp('petit',pos,keys,{seed:6,scale:()=>.76,...o});
 const pas={walk:()=>({x:0})},gele={fige:()=>true,noblink:()=>1};
 // pose de mannequin
 const MAN={aL:[-52,112],bL:-1,aR:[52,142],bR:-1,eyes:'wide',mouth:'grin',mo:.12,look:0,head:.08,lean:0};
 const saut=(t,a,d,h)=>h*4*cl((t-a)/d)*(1-cl((t-a)/d));
 const LY=.62; // dessus du lit
 // 1 — accroche : il arrive avec sa valise et saute dans le lit du magasin
 const X1=t=>-1.5+1.3*cl(t/1.0),HZ=-1.1;
 const N1=t=>t<1.0?[X1(t),0,.35]:t<1.5?[-.2+.2*cl((t-1)/.5),saut(t,1,.5,.75)+LY*cl((t-1)/.35),.35-1.45*sm((t-1)/.5)]:[0,LY-.05*Math.exp(-(t-1.5)*6)*Math.cos((t-1.5)*26)+(t<2.45?Math.abs(Math.sin((t-1.5)*6.6))*.42*cl((2.45-t)/.5):0),HZ];
 add(0,2.76,{f:[0,1,-.5],ext:9,imp:[1.5],cam:[{t:0,p:[-.55,1.3,3.3],l:[-1.15,1.25,0],fov:50,r:-3},{t:.8,p:[.1,1.35,3.5],l:[-.35,1.3,0],fov:50,e:'lin',r:-1},{t:1.35,p:[.35,1.5,5.0],l:[0,2.25,-1.6],fov:55,e:'go',r:2},{t:2.76,p:[.2,1.5,4.7],l:[0,2.25,-1.6],fov:55,e:'lin',r:0}],
  ch:[nino(N1,[{t:0,d:0,p:{pL:'valise',sL:1.15,aL:[-36,64],aR:[30,84],lockL:1,eyes:'happy',mouth:'grin',mo:.6,look:.4,lean:.08}},{t:.92,d:.1,p:{sq:.9}},{t:1.04,d:.12,p:{pL:null,sq:1.07,aL:[-52,146],aR:[52,146],bL:-1,bR:-1,mo:1,look:0,lean:0}},{t:2.3,d:.16,p:{aL:[-38,120],aR:[38,120],mo:.6}}],{run:t=>t<1?2.6:0})]});
 // 2 — expres
 add(2.76,3.8,{f:[0,1,-1],ext:7,tr:['push'],dis:.05,cam:[{t:2.76,p:[.25,2.15,1.9],l:[0,2.05,HZ],fov:47,r:-3},{t:3.8,p:[.12,2.12,1.45],l:[0,2.08,HZ],fov:46,e:'s',r:2}],
  ch:[nino([0,LY,HZ],[{t:2.6,d:0,p:{aL:[-30,84],aR:[30,84],eyes:'flat',mouth:'smirk',look:0}},{t:2.95,d:.12,p:{aL:[-20,72],aR:[26,142],bR:-1,browAsym:5,head:.1}},{t:3.35,d:.1,p:{eyes:'happy',mouth:'grin',mo:.5}}])]});
 // 3 — le loyer : porte 16
 add(3.8,5.88,{f:[60,1,0],ext:7,tr:['whip',1],dis:.06,imp:[4.32],cam:[{t:3.8,p:[60.3,1.5,4.3],l:[60.05,1.35,0],fov:50,r:2},{t:4.2,p:[60.25,1.5,4.1],l:[60.05,1.35,0],fov:49,e:'lin',r:1},{t:4.62,p:[59.75,1.5,2.75],l:[59.72,1.45,0],fov:49,e:'go',r:-3},{t:5.2,p:[59.78,1.5,2.6],l:[59.75,1.45,0],fov:49,e:'lin',r:-1},{t:5.55,p:[60.5,1.6,2.3],l:[60.5,1.55,.4],fov:47,e:'go',r:2},{t:5.88,p:[60.5,1.6,2.2],l:[60.5,1.55,.4],fov:47,e:'lin',r:1}],
  ch:[nino([60.52,0,.4],[{t:3.7,d:0,p:{aL:[-30,84],aR:[30,84],eyes:'flat',mouth:'flat',look:-.4}},{t:4.3,d:.1,p:{eyes:'tiny',browH:4,mouth:'O',mo:.9,look:-.6,aL:[-40,146],aR:[40,146],bL:-1,bR:-1,sq:1.07}},{t:5.0,d:.14,p:{mouth:'frown',mo:0,sweat:1,sq:.96,aL:[-14,144],aR:[14,144]}},{t:5.5,d:.12,p:{eyes:'flat',look:0,aL:[-34,136],aR:[34,136]}}])],
  up(t,cam){C.set(cam,59.62,1.55-.9*(1-EASE.out(cl((t-4.1)/.25))),.75,1.25*EASE.out(cl((t-4.1)/.22)),0,.08*Math.sin(t*5));}});
 // 4 — mais au magasin ?
 add(5.88,6.92,{f:[0,1,0],ext:10,tr:['whip',-1],dis:.06,cam:[{t:5.88,p:[.3,1.2,3.4],l:[0,2.2,-1.4],fov:55,r:3},{t:6.92,p:[-.1,1.35,4.2],l:[0,2.1,-1.4],fov:55,e:'s',r:-1}],
  ch:[nino([0,0,.55],[{t:5.8,d:0,p:{aL:[-30,84],aR:[30,84],eyes:'happy',mouth:'grin',mo:.5}},{t:6.02,d:.16,p:{aL:[-64,132],aR:[64,132],bL:-1,bR:-1,sq:1.06,mo:1}}])]});
 // 5 — lit gratuit
 const auLit=(x,y,z,keys,o={})=>nino(t=>[x,y-.24,z-.42],keys,o);
 add(6.92,7.8,{f:[0,1,-1],ext:7,tr:['push'],dis:.05,imp:[7.1],cam:[{t:6.92,p:[.45,1.7,2.3],l:[0,1.05,-1.4],fov:49,r:-3},{t:7.8,p:[.2,1.6,1.7],l:[0,1.1,-1.4],fov:48,e:'s',r:1}],
  ch:[nino(t=>[0,-.24+.9*(1-EASE.in(cl((t-6.9)/.2))),-1.62],[{t:6.8,d:0,p:{legs:0,aL:[-52,146],aR:[52,146],bL:-1,bR:-1,eyes:'happy',mouth:'grin',mo:1}},{t:7.1,d:.1,p:{aL:[-46,150],aR:[46,150],sq:.94,mo:.6}},{t:7.35,d:.14,p:{sq:1,eyes:'closed',mouth:'smirk'}}],{noblink:()=>1})]});
 // 6 — canape gratuit
 add(7.8,8.68,{f:[5,1,0],ext:7,tr:['whip',1],dis:.05,imp:[7.98],cam:[{t:7.8,p:[4.7,1.5,3.6],l:[5,.95,-.4],fov:49,r:3},{t:8.68,p:[5.1,1.45,3.1],l:[5,.98,-.4],fov:48,e:'s',r:-1}],
  ch:[nino(t=>[5.92,.92+.8*(1-EASE.in(cl((t-7.78)/.2))),-.02],[{t:7.7,d:0,p:{aL:[-52,146],aR:[52,146],bL:-1,bR:-1,eyes:'happy',mouth:'grin',mo:1}},{t:8.02,d:.14,p:{aL:[-22,140],aR:[30,60],bR:1,fR:[16,18],eyes:'flat',mouth:'smirk',look:.2}}],{rz:()=>P2-.06})]});
 // 7 — un client arrive : il fait le mannequin
 const PX=-5.4,PZ=-.7,KY=x=>.22*sm((x+7.15)/.2),KL=t=>{const x=-8.2+1.85*EASE.out(cl((t-8.72)/1.5));return[x,KY(x),.55];};
 const vit=()=>[pp('mann',[PX-1.12,.22,PZ-.55],[{t:0,d:0,p:{aL:[-40,84],aR:[50,128],bR:-1,eyes:'closed',mouth:'flat',mo:0}}],{...gele,px:2048}),pp('mann',[PX+1.12,.22,PZ-.55],[{t:0,d:0,p:{aL:[-56,120],bL:-1,aR:[34,80],eyes:'closed',mouth:'flat',mo:0,flip:-1}}],{...gele,px:2048})];
 const et=(x,y,z)=>{A.em.visible=true;A.em.position.set(x,y,z);};
 add(8.68,11.16,{f:[PX,1,0],ext:9,tr:['whip',-1],dis:.06,imp:[9.94],cam:[{t:8.68,p:[PX+.1,1.5,5.2],l:[PX-.6,1.45,-.3],fov:50,r:2},{t:9.55,p:[PX,1.5,5.0],l:[PX-.6,1.45,-.3],fov:50,e:'lin',r:1},{t:10.0,p:[PX+.12,1.72,2.6],l:[PX,1.68,-.6],fov:48,e:'go',r:-2},{t:10.45,p:[PX+.1,1.72,2.5],l:[PX,1.68,-.6],fov:48,e:'lin',r:-1},{t:10.8,p:[PX-.5,1.6,4.3],l:[PX-.52,1.5,-.2],fov:49,e:'go',r:2},{t:11.16,p:[PX-.5,1.6,4.2],l:[PX-.52,1.5,-.2],fov:49,e:'lin',r:1}],
  ch:[...vit(),nino(t=>[PX,.22+saut(t,9.6,.32,.3),PZ],[{t:8.6,d:0,p:{aL:[-30,84],aR:[30,84],eyes:'happy',mouth:'grin',mo:.4,look:.2}},{t:9.05,d:.12,p:{eyes:'tiny',browH:4,mouth:'O',mo:.6,look:-.7,sq:1.06}},{t:9.62,d:.1,p:{aL:[-52,146],aR:[52,146],bL:-1,bR:-1}},{t:9.92,d:.07,p:{...MAN,browH:0,mouth:'grin',mo:.12,sq:1}},{t:10.95,d:.1,p:{look:-.4}}],{fige:t=>t>10.02,noblink:()=>1}),
   pp('client',KL,[{t:8.6,d:0,p:{aL:[-30,84],aR:[30,84],eyes:'flat',mouth:'flat',look:.5}},{t:10.3,d:.14,p:{aR:[44,146],bR:-1,lean:.14,browAsym:5,look:.7}},{t:10.85,d:.12,p:{eyes:'wide',head:.1}}],{seed:5,run:t=>t<10.1?2:0})],up(t){if(t>9.92)et(PX+.04,1.52,PZ+.12);}});
 // 8 — ca marche a merveille : le client accroche son chapeau… et s'en va, content
 add(11.16,12.5,{f:[PX,1,0],ext:8,tr:['push'],dis:.06,cam:[{t:11.16,p:[PX-.5,1.6,4.2],l:[PX-.52,1.5,-.2],fov:49,r:-2},{t:11.65,p:[PX-.5,1.6,4.0],l:[PX-.52,1.5,-.2],fov:49,e:'lin',r:-1},{t:12.0,p:[PX+.1,1.72,2.3],l:[PX,1.7,-.6],fov:47,e:'go',r:2},{t:12.5,p:[PX+.1,1.72,2.15],l:[PX,1.7,-.6],fov:47,e:'lin',r:1}],
  ch:[...vit(),nino([PX,.22,PZ],[{t:11,d:0,p:{...MAN,look:-.2}},{t:11.92,d:.12,p:{look:-.8}},{t:12.1,d:.1,p:{look:0,eyes:'happy',mouth:'grin',mo:.9,aR:[34,148],aL:[-26,80],bL:1,sq:1.05}}],{fige:t=>t<11.9}),
   pp('client',t=>{const x=-6.35-2.6*EASE.in(cl((t-11.55)/.9));return[x,KY(x),.55];},[{t:11,d:0,p:{aR:[34,110],bR:-1,aL:[-28,80],eyes:'happy',mouth:'grin',mo:.6,look:.4}},{t:11.3,d:.1,p:{head:.14}},{t:11.42,d:.1,p:{head:-.04}},{t:11.55,d:.1,p:{look:-.8,aR:[30,84]}}],{seed:5,run:t=>t>11.55?2.4:0})],up(t){et(PX+.04,1.52,PZ+.12);}});
 // 9 — une mamie montre le lit avec sa canne
 const BX=.55,surLit=(keys,o={})=>nino([BX+.05,LY,-1.35],keys,{noblink:()=>1,...o}),litV=()=>{A.pose(BX,0,-1.2);et(BX+.08,1.92,-1.2);};
 const CN={pR:'canne',sR:1,aR:[34,68],rR:.08,aL:[-28,78]};
 add(12.5,14.24,{f:[0,1,-.3],ext:8,tr:['whip',1],dis:.06,imp:[13.32],cam:[{t:12.5,p:[-1.5,1.35,3.1],l:[-1.15,1.15,.2],fov:48,r:3},{t:13.0,p:[-1.35,1.35,2.95],l:[-1.05,1.15,.2],fov:48,e:'lin',r:1},{t:13.4,p:[-.1,1.6,5.0],l:[-.05,1.45,-.6],fov:50,e:'go',r:-2},{t:14.24,p:[-.05,1.6,4.7],l:[0,1.45,-.6],fov:50,e:'lin',r:-1}],
  ch:[surLit([{t:12,d:0,p:MAN},{t:13.5,d:.1,p:{look:-.5,eyes:'wide'}},{t:13.8,d:.12,p:{sweat:1}}],gele),mam(t=>[-2.1+1.1*EASE.out(cl((t-12.5)/.75)),0,.2],[{t:12.4,d:0,p:{...CN,lockR:1,eyes:'flat',mouth:'smirk',look:.4}},{t:13.24,d:.1,p:{aR:[56,104],bR:-1,rR:1.45,eyes:'wide',mouth:'grin',mo:.8,look:.7,lean:.1}}],{run:t=>t<13.15?1.8:0})],up:litV});
 // 10 — « je le prends ! »
 add(14.24,14.98,{f:[-1,1,0],ext:6,tr:['push'],dis:.04,cam:[{t:14.24,p:[-.85,1.5,2.3],l:[-1,1.42,.2],fov:47,r:-3},{t:14.98,p:[-.9,1.5,1.85],l:[-1,1.45,.2],fov:46,e:'s',r:2}],
  ch:[mam([-1,0,.2],[{t:14.2,d:0,p:{aL:[-30,84],aR:[30,84],eyes:'wide',mouth:'open',look:.2}},{t:14.34,d:.1,p:{aL:[-48,142],aR:[48,142],bL:-1,bR:-1,sq:1.07,eyes:'happy'}}],{talk:t=>say(t,14.25,14.95)}),surLit([{t:12,d:0,p:{...MAN,look:-.5}}],gele)],up:litV});
 // 11 — « avec le mannequin ! »
 add(14.98,16.2,{f:[.4,1,-1],ext:7,tr:['whip',1],dis:.05,imp:[15.62],cam:[{t:14.98,p:[.2,1.75,3.9],l:[.05,1.6,-.8],fov:50,r:2},{t:15.2,p:[.2,1.75,3.8],l:[.05,1.6,-.8],fov:50,e:'lin',r:1},{t:15.55,p:[.75,2.15,1.35],l:[BX+.02,2.08,-1.3],fov:47,e:'go',r:-3},{t:16.2,p:[.68,2.15,1.15],l:[BX+.02,2.08,-1.3],fov:46,e:'lin',r:-1}],
  ch:[mam([-.85,0,.1],[{t:14.9,d:0,p:{...CN,aR:[52,146],bR:-1,rR:2.0,eyes:'happy',mouth:'open',look:.7}}],{talk:t=>say(t,14.98,15.9)}),surLit([{t:14.5,d:0,p:{...MAN,look:-.4}},{t:15.36,d:.09,p:{look:0,eyes:'tiny',browH:5,mouth:'teeth',sweat:1,shake:.7}}],{fige:t=>t<15.3})],up(t){litV();if(t>15.55){A.ve.visible=true;A.ve.position.y=1.42+.8*(1-EASE.in(cl((t-15.55)/.1)));}}});
 // 12 — seize etages
 const TH=Math.atan(PENTE),XE=t=>t<17?-1.6+(t-16.2)*1.1:-.72+10.1*sm((t-17)/1.38),YE=x=>x*PENTE+.78;
 const porte=(o={})=>{const f=(q,dx)=>t=>{const x=XE(t)+dx;return[100+x,x*PENTE+.12+.05*Math.abs(Math.sin(t*15+dx)),.45];};
  return[cos(f(0,-1.32),[{t:16,d:0,p:{aR:[52,96],aL:[34,88],bL:1,lockL:1,lockR:1,eyes:'squint',mouth:'teeth',look:.4,lean:.14,sweat:1}}],{run:t=>t<17?2.4:4.4}),pet(f(0,1.36),[{t:16,d:0,p:{aL:[-52,108],aR:[-34,98],lockL:1,lockR:1,eyes:'tiny',mouth:'O',mo:.8,look:-.2,lean:.1,sweat:1}}],{run:t=>t<17?2.6:4.7})];};
 const litE=t=>{const x=XE(t);A.pose(100+x,YE(x)+.03*Math.sin(t*16),-.1,TH+.03*Math.sin(t*13),P2);A.ve.visible=false;A.et.visible=false;};
 const nE=(keys,o={})=>nino(t=>{const x=XE(t);return[100+x-Math.sin(TH)*.6,YE(x)+Math.cos(TH)*.6+.03*Math.sin(t*16),-.1];},keys,{rz:t=>TH*.55+.05*Math.sin(t*13),...gele,...o});
 // la camera suit : positions relatives au lit
 const suiv=(t0,t1,n,f)=>[...Array(n+1)].map((_,i)=>{const t=t0+(t1-t0)*i/n,x=XE(t),y=YE(x),q=f((t-t0)/(t1-t0));return{t,e:'lin',p:[100+x+q[0],y+q[1],q[2]],l:[100+x+q[3],y+q[4],-.1],fov:q[5],r:q[6]};});
 add(16.2,18.36,{f:[100,1,0],ext:9,rel:1,tr:['whip',1],dis:.06,cam:suiv(16.2,18.36,40,k=>[.7-.6*k,.55+.25*k,7.9-.5*k,-.05,.95,52,4-5*k]),ch:[nE([{t:16,d:0,p:MAN}]),...porte()],up(t){litE(t);A.L.ext(9);}});
 sh.at(-1).f=null;
 // 13 — il ne bouge pas
 add(18.36,19.3,{f:null,ext:7,rel:1,tr:['push'],dis:.05,cam:suiv(18.36,19.3,4,k=>[-.55,1.75+.05*k,2.9-.5*k,-.72,1.95,47,3-4*k]),ch:[nE([{t:16,d:0,p:{...MAN,sweat:1}},{t:18.6,d:.1,p:{look:-.7}},{t:18.86,d:.1,p:{look:.7}},{t:19.08,d:.1,p:{look:0,mouth:'teeth'}}]),...porte()],up:litE});
 // 14 — la porte s'ouvre
 add(19.3,20.28,{f:[60,1,.3],ext:7,tr:['whip',-1],dis:.06,cam:[{t:19.3,p:[60.1,1.5,4.9],l:[60.05,1.4,0],fov:50,r:-2},{t:20.28,p:[60.02,1.5,4.5],l:[60.02,1.42,0],fov:49,e:'s',r:1}],
  ch:[cos([59.22,0,.5],[{t:19,d:0,p:{aL:[-30,84],aR:[30,84],eyes:'flat',mouth:'smirk',look:.4}},{t:19.7,d:.12,p:{aR:[50,130],bR:-1,eyes:'happy',mouth:'grin',mo:.6}}]),nino([60.74,.02,.42],[{t:19,d:0,p:{...MAN,look:-.3}},{t:19.9,d:.08,p:{look:-.7,eyes:'tiny',browH:4}}],{rz:()=>-.1,...gele})],up(t){A.p16.b.rotation.y=1.7*EASE.out(cl((t-19.62)/.4));et(60.86,1.3,.55);}});
 // 15 — son ancien appartement ! le portrait au mur
 const Q=160,LX=Q+.55,LZ=-1.3,litA=()=>{A.pose(LX,0,LZ);A.et.visible=false;};
 add(20.28,21.7,{mode:1,f:[Q,1,-1],ext:8,tr:['push'],dis:.06,imp:[20.75],cam:[{t:20.28,p:[Q+.5,2.05,1.9],l:[LX,2.0,-1.4],fov:48,r:-2},{t:20.6,p:[Q+.5,2.05,1.8],l:[LX,2.0,-1.4],fov:48,e:'lin',r:-1},{t:20.98,p:[Q-1.2,2.2,.1],l:[Q-1.5,2.33,-2.46],fov:47,e:'go',r:3},{t:21.3,p:[Q-1.22,2.2,0],l:[Q-1.5,2.33,-2.46],fov:46,e:'lin',r:1},{t:21.7,p:[Q-.1,1.85,3.1],l:[Q-.35,1.75,-1.6],fov:50,e:'go',r:-1}],
  ch:[nino([LX,LY,-1.35],[{t:20.2,d:0,p:{...MAN,look:0}},{t:20.4,d:.09,p:{eyes:'tiny',browH:5,look:-.8,mouth:'O',mo:.7}},{t:21.3,d:.1,p:{aL:[-30,148],aR:[30,148],mo:1,shake:.8}}],{fige:t=>t<20.36,noblink:()=>1})],up:litA});
 // 16 — la nouvelle locataire, c'est mamie
 add(21.7,23.3,{mode:1,f:[Q,1,-.6],ext:8,tr:['whip',-1],dis:.06,cam:[{t:21.7,p:[Q-1.2,1.4,2.5],l:[Q-.95,1.25,-.2],fov:48,r:3},{t:22.2,p:[Q-1.1,1.4,2.4],l:[Q-.9,1.27,-.2],fov:48,e:'lin',r:1},{t:22.6,p:[Q-.1,1.65,4.2],l:[Q-.1,1.45,-.8],fov:50,e:'go',r:-2},{t:23.3,p:[Q-.08,1.65,4.0],l:[Q-.1,1.45,-.8],fov:50,e:'lin',r:0}],
  ch:[mam([Q-.95,0,-.1],[{t:21.6,d:0,p:{...CN,eyes:'happy',mouth:'grin',mo:.6,look:0}},{t:21.9,d:.14,p:{aL:[-56,140],bL:-1,sq:1.05}},{t:22.75,d:.14,p:{look:.7,eyes:'flat',mouth:'smirk',aL:[-28,78],bL:1}}]),nino([LX,LY,-1.35],[{t:21,d:0,p:{...MAN,look:-.5}},{t:22.9,d:.1,p:{look:0,browAsym:5,mouth:'smirk',mo:0}}],{fige:t=>t<22.86,noblink:()=>1})],up:litA});
 // 17 — lit gratuit
 const borde=(keys,o={})=>nino([LX,-.24,LZ-.42],keys,{...o});
 const B0={legs:0,aL:[-28,116],aR:[28,116],bL:1.4,bR:1.4};
 add(23.3,24.12,{mode:1,f:[Q+.5,1,-1],ext:7,tr:['push'],dis:.05,cam:[{t:23.3,p:[LX+.35,1.7,2.0],l:[LX,1.08,LZ-.2],fov:49,r:-3},{t:24.12,p:[LX+.1,1.6,1.4],l:[LX,1.12,LZ-.2],fov:48,e:'s',r:1}],
  ch:[borde([{t:23,d:0,p:{...B0,eyes:'happy',mouth:'grin',mo:.7,sq:1.05}},{t:23.55,d:.16,p:{eyes:'closed',mouth:'smirk',mo:0,sq:.97,zzz:1,zr:.2}}],{noblink:()=>1})],up:litA});
 // 18 — petit-dejeuner gratuit
 add(24.12,25.0,{mode:1,f:[Q,1,-1],ext:7,tr:['whip',-1],dis:.05,cam:[{t:24.12,p:[LX-.7,1.6,2.9],l:[LX-.6,1.25,-1],fov:50,r:3},{t:25.0,p:[LX-.55,1.55,2.4],l:[LX-.55,1.25,-1],fov:49,e:'s',r:-1}],
  ch:[borde([{t:24,d:0,p:{...B0,eyes:'closed',mouth:'smirk',look:-.3}},{t:24.36,d:.1,p:{eyes:'wide',look:-.7,mouth:'grin',mo:.9,aL:[-44,138],aR:[36,130],bL:-1,bR:-1}}],{noblink:()=>1}),mam(t=>[LX-1.95+.72*EASE.out(cl((t-24.1)/.3)),0,-.55],[{t:24,d:0,p:{pR:'tray',sR:1.25,aR:[62,96],aL:[-26,80],lockR:1,eyes:'happy',mouth:'grin',mo:.6,look:.6}}],{run:t=>t<24.4?2.4:0})],up:litA});
 // 19 — et zero loyer !
 add(25.0,26.2,{mode:1,f:[Q+.5,1,-1],ext:7,tr:['push'],dis:.05,imp:[25.12],cam:[{t:25.0,p:[LX-.2,1.75,3.2],l:[LX-.05,1.95,-1.3],fov:50,r:-3},{t:25.5,p:[LX-.1,1.75,3.0],l:[LX-.05,1.95,-1.3],fov:50,e:'lin',r:0},{t:25.8,p:[LX,1.85,2.7],l:[LX-.05,1.98,-1.3],fov:50,e:'go',r:3},{t:26.2,p:[LX,1.85,2.6],l:[LX-.05,1.98,-1.3],fov:50,e:'lin',r:1}],
  ch:[nino(t=>[LX+.34,LY+.3*Math.abs(Math.sin((t-25)*7.4)),-1.35],[{t:24.9,d:0,p:{aL:[-60,122],bL:-1,aR:[50,146],bR:-1,eyes:'happy',mouth:'grin',mo:1}}])],up(t,cam){litA();const k=EASE.out(cl((t-25.0)/.16));C.set(cam,LX-.48,1.92+.2*Math.abs(Math.sin((t-25)*7.4)),-1.2,1.05*k,1,.12*Math.sin(t*9));}});
 // 20 — chut… abonne-toi
 const dort=(o={})=>mam([Q+1.72,.1,-1.02],[{t:26,d:0,p:{legs:0,hip:-14,aL:[-22,62],aR:[22,62],eyes:'closed',mouth:'smirk',head:.22,zzz:1,zr:-.2}},{t:27.55,d:.12,p:{eyes:'flat',zzz:0,head:.05,look:-.8,mouth:'smirk'}},{t:28.2,d:.12,p:{eyes:'closed',zzz:1,head:.22,look:0}}],{noblink:()=>1,...o});
 add(26.2,29.0,{mode:1,btn:26.95,f:[Q+.8,1,-1],ext:7,tr:['whip',1],dis:.06,cam:[{t:26.2,p:[LX+.5,1.5,2.1],l:[LX+.56,1.42,-1.4],fov:52,r:-2},{t:26.75,p:[LX+.5,1.5,2.0],l:[LX+.56,1.42,-1.4],fov:52,e:'lin',r:-1},{t:27.2,p:[LX+.5,1.48,1.7],l:[LX+.54,1.44,-1.4],fov:52,e:'go',r:2},{t:29.0,p:[LX+.5,1.48,1.55],l:[LX+.54,1.44,-1.4],fov:51,e:'lin',r:1}],
  ch:[dort(),borde([{t:26,d:0,p:{...B0,eyes:'wide',mouth:'open',look:.5}},{t:26.28,d:.1,p:{aR:[6,146],bR:1,look:0,lean:.05}},{t:26.85,d:.12,p:{aL:[-44,130],bL:-1,eyes:'happy'}},{t:27.3,d:.12,p:{eyes:'wide',look:.7}},{t:27.75,d:.12,p:{look:0,aR:[34,128],bR:-1,browH:3}},{t:28.5,d:.12,p:{eyes:'happy',aL:[-30,122]}}],{talk:t=>say(t,26.2,28.95),noblink:()=>1})],up:litA});
 // 21 — la chute : mamie savait… loyer, neuf cents dollars
 add(29.0,END,{mode:1,f:[Q+.5,1,-1],ext:7,tr:['push'],dis:0,imp:[29.32],cam:[{t:29.0,p:[LX+.1,1.5,2.2],l:[LX+.05,1.42,-1.2],fov:51,r:1},{t:29.3,p:[LX+.0,1.5,2.2],l:[LX-.05,1.42,-1.2],fov:51,e:'lin',r:0},{t:29.65,p:[LX-.5,1.5,2.4],l:[LX-.5,1.36,-1.2],fov:51,e:'go',r:-2},{t:END,p:[LX-.5,1.5,2.25],l:[LX-.5,1.36,-1.2],fov:51,e:'lin',r:-1}],
  ch:[borde([{t:28.9,d:0,p:{...B0,eyes:'happy',mouth:'grin',mo:.5,look:0}},{t:29.42,d:.1,p:{eyes:'wide',look:-.8,mouth:'flat',mo:0}},{t:29.75,d:.08,p:{eyes:'tiny',browH:5,mouth:'O',mo:1,aL:[-38,146],aR:[38,146],bL:-1,bR:-1,shake:1.4}}],{noblink:()=>1}),mam(t=>[LX-1.05,-.9+.9*EASE.out(cl((t-29.2)/.25)),-.55],[{t:29,d:0,p:{aR:[46,104],bR:-1,aL:[-28,80],eyes:'flat',mouth:'smirk',look:.5,brow:.2}},{t:29.75,d:.12,p:{look:0,browAsym:5,eyes:'happy',mouth:'grin',mo:.7}}])],
  up(t,cam){litA();C.set(cam,LX-.5,.3+.62*EASE.out(cl((t-29.22)/.25)),-.4,.62,0,-.06+.03*Math.sin(t*8));}});
 return sh;}
