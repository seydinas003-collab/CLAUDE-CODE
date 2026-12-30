// MISE EN SCENE — « Dans ma ville, ton ombre coute dix euros le metre ». Temps de reference : src/temps-ref.json.
import{TX}from'./lang.js';
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),sm=k=>{k=cl(k);return k*k*(3-2*k);};
export const EASE={lin:k=>k,s:sm,out:k=>1-Math.pow(1-cl(k),3),expo:k=>k<=0?0:k>=1?1:1-Math.pow(2,-9*k),in:k=>k*k*k,go:k=>{k=cl(k);return 1-Math.pow(1-Math.pow(k,1.8),2.4);}};
export const END=61.5;
export const AMP=1;
const O=EASE.out,I=EASE.in;
const talk=(w,t)=>{for(const[,a,b]of w)if(t>=a-.02&&t<=b+.03){const k=(t-a)/(b-a+.001);return .18+.75*Math.abs(Math.sin(k*3.1416*Math.max(1,Math.round((b-a)/.16))));}return 0;};
export function build(S,mots){const{A,cam}=S,say=(t,a,b)=>t>a&&t<b?talk(mots,S.tr):0;const sh=[];
 const R=TX.m(-10);
 // k : [t, px,py,pz, lx,ly,lz, fov, roulis, courbe]
 const add=(t0,t1,k,o)=>sh.push({t0,t1,sc:A,f:[k[0][4],1,k[0][6]],ext:8,tr:['push'],dis:.05,cam:k.map(([t,a,b,c,d,e,f,fov,r,q])=>({t,p:[a,b,c],l:[d,e,f],fov:fov??50,r:r??0,e:q??'s'})),...o,up(t,c){A.rue(o.rue??0);o.up&&o.up(t,c);}});
 const pp=(who,pos,keys,o={})=>({who,...(typeof pos==='function'?{at:pos}:{pos}),px:2048,keys,...o});
 const leo=(pos,keys,o={})=>pp('leo',pos,keys,{seed:1,px:3072,...o}),maire=(pos,keys,o={})=>pp('maire',pos,keys,{seed:3,px:3072,scale:()=>.9,...o}),rose=(pos,keys,o={})=>pp('rose',pos,keys,{seed:4,px:3072,scale:()=>.8,...o});
 const vo=(pos,keys,o={})=>pp('voisin',pos,keys,{seed:5,scale:()=>.88,...o}),fac=(pos,keys,o={})=>pp('facteur',pos,keys,{seed:6,...o}),lola=(pos,keys,o={})=>pp('lola',pos,keys,{seed:7,scale:()=>.82,...o}),max=(pos,keys,o={})=>pp('max',pos,keys,{seed:8,scale:()=>.88,...o}),zoe=(pos,keys,o={})=>pp('zoe',pos,keys,{seed:9,scale:()=>.68,...o});
 const HAUT={aL:[-52,146],aR:[52,146],bL:-1,bR:-1},TETE={aL:[-36,146],aR:[36,146],bL:-1,bR:-1},JOIE={...HAUT,eyes:'happy',mouth:'grin',mo:1},HOR={eyes:'tiny',browH:5,mouth:'O',mo:1};
 const run=r=>({run:()=>r});
 // ===== 1 — accroche : son ombre est facturee a chaque metre =====
 const PAS=[.12,.5,.88,1.26,1.64],xs=t=>-1.75+t*1.32,rouge=(t,Q,d=.3)=>Math.max(0,...Q.map(q=>t<q?0:1-(t-q)/d));
 add(0,2.0,[[0,.4,2.1,4.4,-.9,.75,.3,54,-4],[2.0,1.7,2.1,4.7,1.25,.8,.3,52,2,'lin']],{f:[0,1,0],dis:0,
  ch:[leo(t=>[xs(t),0,.0],[{t:0,d:0,p:{...HOR,look:.7,lookY:-1,mo:.8,aL:[-46,120],aR:[46,120],bL:-1,bR:-1,lockL:1,lockR:1,sweat:1}}],{...run(1.32),ombre:t=>[.95,1.02,.35+.65*rouge(t,PAS)]})],
  up(t){PAS.forEach((q,i)=>A.dalle(i,xs(q)+1.3,1,t<q?0:cl(1.5-(t-q)*1.5)));},
  hud(t,H){PAS.forEach((q,i)=>{const[x,y]=H.at(xs(q)+1.4,.25+.3*(i%2),.8);H.prix(t,q,R,cl(x,190,890),y,150);});}});
 // 2 — la mairie encaisse
 const BAL=y=>[40,3.98,-3.35];
 add(2.0,3.15,[[2.0,41.3,1.6,6.2,41.2,4.0,-2,52,3],[3.15,41.2,1.7,4.9,41.15,4.0,-2,51,0]],{f:[41,2,-1],ext:10,tr:['whip',1],
  ch:[maire([40.2,3.92,-3.4],[{t:0,d:0,p:{eyes:'happy',mouth:'grin',mo:1,aL:[-50,140],aR:[50,140],bL:-1,bR:-1}}],{laugh:()=>true,scale:()=>1.05})],
  hud(t,H){for(let i=0;i<7;i++){const q=2.05+i*.15;H.prix(t,q,TX.m(10).replace('-',''),190+((i*367)%700),1180-((i*211)%330),112,'#4dff8a',.7);}}});
 // 3 — chaque jour : il s'ecarte, elle le suit
 const X3=t=>-.55+1.0*sm((t-3.5)/.16);
 add(3.15,4.32,[[3.15,.4,2.5,3.9,.15,.8,.3,50,-3],[4.32,.1,2.3,3.5,.3,.85,.3,49,2]],{f:[0,1,0],tr:['whip',-1],imp:[3.66],
  ch:[leo(t=>[X3(t),.3*Math.sin(3.1416*cl((t-3.5)/.16)),0],[{t:3,d:0,p:{aL:[-34,110],aR:[34,110],bL:-1,bR:-1,eyes:'wide',mouth:'teeth',look:.6,lookY:-1}},{t:3.48,d:.08,p:{...HAUT,sq:1.05}},{t:3.68,d:.12,p:{...HOR,...TETE,sweat:1,look:.4,lookY:-1}}],{ombre:t=>[.95,1.02,t>3.68?.9:.15],solO:t=>[X3(t-.05),0,0]})],
  up(t){if(t>3.66){A.dalle(0,1.2,1,.9);}},hud(t,H){H.prix(t,3.68,R,730,1010,190,undefined,.62);}});
 // ===== 4 — a midi : une toute petite ombre =====
 add(4.32,5.36,[[4.32,.5,2.9,4.2,.05,1.0,0,50,3],[5.36,.2,2.7,3.6,.0,1.0,0,49,0]],{mode:7,f:[0,1,0],ext:6,tr:['push'],
  ch:[leo([0,0,0],[{t:4,d:0,p:{aR:[26,150],bR:1,aL:[-28,82],eyes:'squint',mouth:'teeth',lookY:1}},{t:4.8,d:.14,p:{aR:[34,84],eyes:'wide',lookY:-1,look:.2,mouth:'flat'}},{t:5.12,d:.12,p:{eyes:'happy',mouth:'grin',mo:.7}}],{ombre:()=>[.26,.25,0]})]});
 // 5 — dix euros
 add(5.36,6.5,[[5.36,-.4,1.5,3.6,.05,.95,0,52,-4],[6.5,-.15,1.5,3.1,.05,1.0,0,50,1]],{mode:7,f:[0,1,0],ext:6,imp:[5.6],
  ch:[leo([0,0,0],[{t:5.3,d:0,p:{eyes:'happy',mouth:'grin',mo:.6,aL:[-34,84],aR:[34,84]}},{t:5.62,d:.1,p:{eyes:'flat',mouth:'frown',aL:[-34,80],aR:[34,80],lookY:-.7}},{t:6.1,d:.14,p:{aL:[-46,112],aR:[46,112],bL:-1,bR:-1,lookY:0,mouth:'smirk',browAsym:4}}],{ombre:t=>[.26,.25,t>5.58?1:0]})],
  up(t){if(t>5.6)A.dalle(0,.2,.4,1);},hud(t,H){H.prix(t,5.62,R,540,1130,240,undefined,.85);}});
 // 6 — au coucher du soleil : elle s'allonge, s'allonge...
 const LO=t=>.9+3.3*Math.pow(cl((t-6.55)/1.0),1.6),QX=[6.75,6.98,7.2,7.42];
 add(6.5,7.62,[[6.5,1.1,1.8,5.6,.6,1.1,.2,52,3],[7.62,3.6,2.6,8.6,2.6,.95,.2,53,-2]],{mode:5,f:[2.4,1,0],ext:10,tr:['whip',1],
  ch:[leo(t=>[-.5+.25*(t-6.5),0,-.2],[{t:6,d:0,p:{aL:[-30,84],aR:[30,84],eyes:'flat',mouth:'smirk',look:.4}},{t:6.85,d:.14,p:{eyes:'wide',look:.8,lookY:-.8,mouth:'flat'}},{t:7.15,d:.14,p:{...HOR,look:.8,aL:[-48,124],aR:[48,124],bL:-1,bR:-1,sweat:1}}],{run:t=>t<6.8?1.6:0,ombre:t=>[LO(t),1.4,.2+.8*cl((t-6.7)*2)]})],
  hud(t,H){QX.forEach((q,i)=>{const[X,Y]=H.at(.8+i*1.9,.5,.4);H.prix(t,q,R,cl(X,190,900),Y-40*i,120,undefined,.6);});}});
 // 7 — quatre cents
 add(7.62,8.32,[[7.62,.6,3.6,7.4,.1,.75,1.6,48,-3],[8.32,.25,3.0,6.0,.05,.95,1.2,48,1]],{mode:5,f:[0,1,1.5],ext:8,tr:['push'],imp:[7.76],
  ch:[leo([0,0,-.6],[{t:7,d:0,p:{...HOR,...TETE,sweat:1,shake:.8}}],{ombre:()=>[2.4,.12,1]})],
  hud(t,H){H.prix(t,7.72,TX.m(-400),540,390,230,undefined,.9);}});
 // ===== 8 — alors les gens trichent =====
 const GEN=-.56,gen=(x,z,keys={},o={})=>vo(t=>[(typeof x==='function'?x(t):x),GEN+.03*Math.abs(Math.sin(t*13)),z],[{t:0,d:0,p:{eyes:'happy',mouth:'smirk',look:.5,aL:[-30,92],aR:[30,92],lockL:1,lockR:1,...keys}}],{run:()=>2.2,ombre:()=>[.45,1.0,0],...o});
 add(8.32,9.66,[[8.32,.2,2.5,8.2,-.1,1.0,0,54,2],[9.66,-.1,2.2,7.6,-.1,1.0,0,52,-1]],{rue:-4,f:[0,1,0],ext:10,tr:['push'],
  ch:[gen(t=>-1.8+(t-8.32)*.7,.9),lola(t=>[1.5,.05+.16*Math.abs(Math.sin(t*9)),.7],[{t:0,d:0,p:{fL:[-4,42],fR:[6,0],aL:[-52,122],aR:[52,122],bL:-1,bR:-1,eyes:'wide',mouth:'teeth',lookY:-1}}]),max(t=>[.35,-.62,-.7],[{t:0,d:0,p:{aL:[-30,170],aR:[30,170],bL:-1,bR:-1,eyes:'squint',mouth:'teeth',shake:.6}}]),fac(t=>[-2.1+.1*Math.sin(t*7),0,-1.3],[{t:0,d:0,p:{lean:.5,eyes:'wide',mouth:'flat',look:.6,aL:[-20,70],aR:[40,70]}}]),zoe(t=>[2.0-(t-8.32)*.7,-.2,1.6],[{t:0,d:0,p:{...JOIE,look:-.5}}],run(2.4))]});
 // 9 — le voisin marche a genoux
 const VX=t=>-1.7+(t-9.66)*1.35;
 add(9.66,11.56,[[9.66,-.9,1.35,4.0,-1.35,.95,.2,51,-4],[10.7,.3,1.0,3.2,-.1,.9,.2,49,1,'lin'],[11.56,1.2,1.1,3.0,.85,.95,.2,48,3]],{rue:5,f:[0,1,.2],tr:['whip',1],
  ch:[gen(VX,.2,{},{px:3072}),zoe(t=>[1.75,0,-1.2],[{t:9,d:0,p:{eyes:'wide',mouth:'O',mo:.5,look:-.7}},{t:10.8,d:.14,p:{eyes:'happy',mouth:'grin',mo:.8}}],{laugh:t=>t>10.8})],
  hud(t,H){H.pilule(t,9.95,TX.m(-4),330,'#ffb52a');}});
 // 10 — mamie se cache dans l'ombre d'un autre
 const MXX=t=>-.4+(t-11.56)*.95-(t>12.75?(t-12.75)*.95:0);
 add(11.56,13.34,[[11.56,-.7,1.9,5.6,-.8,1.05,.3,51,4],[12.6,.4,1.7,5.2,.25,1.1,.2,50,0,'lin'],[13.34,.5,1.7,4.9,.4,1.1,.2,49,-3]],{rue:9,f:[0,1,.3],tr:['whip',-1],
  ch:[max(t=>[MXX(t)+.2,0,-.3],[{t:11,d:0,p:{aL:[-34,84],aR:[34,84],eyes:'happy',mouth:'smirk',look:.6}},{t:12.75,d:.1,p:{eyes:'wide',look:0,mouth:'flat'}},{t:12.95,d:.12,p:{look:-.9,browAsym:5}}],{run:t=>t<12.75?1.7:0,scale:()=>1.0,ombre:()=>[1.0,-1.0,.0]}),
   rose(t=>[MXX(t)-1.0,-.1,.45],[{t:11,d:0,p:{aL:[-14,104],aR:[16,104],bL:-1,bR:-1,lockL:1,lockR:1,eyes:'squint',mouth:'smirk',look:.6,lean:.2}},{t:12.8,d:.08,p:{...HOR,mo:.4,look:.4,lean:0}},{t:13.05,d:.12,p:{eyes:'happy',mouth:'grin',mo:.7,look:0,aL:[-30,84],aR:[30,84]}}],{run:t=>t<12.75?1.9:0,sans:1,px:3072})],
  hud(t,H){H.pilule(t,11.85,TX.m(0),330,'#4dff8a');}});
 // 11 — le facteur ne travaille que la nuit
 const FT=14.62,FAX=t=>-2.05+2.75*cl((t-13.34)/1.28);
 add(13.34,15.48,[[13.34,-1.3,1.4,2.6,-1.6,1.2,-2.0,50,-2],[14.5,.2,1.4,2.0,.2,1.25,-2.1,50,0,'lin'],[15.48,.5,1.5,2.4,.55,1.3,-2.1,52,3]],{mode:6,rue:-2.2,f:[0,1,-2],ext:7,tr:['whip',1],imp:[FT,FT+.02],
  ch:[fac(t=>[FAX(t)-.25*O(cl((t-FT)/.3)),0,-2.2],[{t:13,d:0,p:{aL:[4,116],aR:[52,118],lockL:1,lockR:1,eyes:'squint',mouth:'teeth',look:.7}},{t:FT-.02,d:.05,p:{sq:.9,eyes:'squint',mouth:'teeth',aL:[-40,100],aR:[30,100]}},{t:FT+.2,d:.12,p:{...HOR,...TETE,look:0,sq:1.04,shake:1}}],{px:3072,run:t=>t<FT?2:0,rz:t=>t>FT?.12*Math.sin((t-FT)*16)*Math.exp(-(t-FT)*3):0})],
  up(t){const u=t-FT;if(u>0)for(let i=0;i<14;i++){const a=.5+((i*53)%10)*.24,v=1.6+((i*37)%10)*.2;A.lettre(i,FAX(t)+Math.cos(a)*v*u*.9,Math.max(.05,1.3+Math.sin(a)*v*u-2.2*u*u),-1.9+((i*29)%10-3)*.16*u,u*9+i,u*7+i*2);}},
  hud(t,H){H.prix(t,FT,'BONK!',620,560,190,'#ffe27a',.75);}});
 // ===== 12 — il me reste vingt =====
 const SUR=[0,0,0],OMB={ombre:()=>[.95,1.02,0]};
 add(15.48,17.56,[[15.48,.5,1.15,3.8,.1,1.15,0,50,3],[16.3,.4,1.2,3.5,.05,1.2,0,50,0,'lin'],[16.7,.1,1.4,2.3,0,1.45,0,48,-2,'go'],[17.56,.05,1.4,2.1,0,1.45,0,47,0,'lin']],{rue:5,f:[0,1,0],tr:['push'],
  ch:[leo(SUR,[{t:15,d:0,p:{aL:[-22,66],aR:[22,66],eyes:'flat',mouth:'frown'}},{t:16.05,d:.14,p:{pR:'dix',sR:.95,aR:[36,116],bR:-1,look:.5}},{t:16.5,d:.14,p:{aL:[-36,116],bL:-1,pL:'dix',sL:.95,look:-.4}},{t:17.0,d:.12,p:{look:0,sweat:1,mouth:'frown'}}],OMB)],
  hud(t,H){H.pilule(t,16.1,TX.solde+'  '+TX.m(20),330,'#ff4a3a');}});
 // 13 — deux metres : son ombre couvre pile deux dalles
 add(17.56,18.6,[[17.56,.7,3.6,3.7,.5,.75,.3,54,0],[18.6,.5,3.2,3.4,.45,.8,.3,52,4]],{rue:5,f:[0,.5,.3],ext:6,tr:['push'],
  ch:[leo(SUR,[{t:17,d:0,p:{...HOR,mo:.6,aL:[-50,120],aR:[50,120],bL:-1,bR:-1,look:.4,lookY:-1,sweat:1,shake:.8}}],{ombre:t=>[.95,1.02,.55+.45*Math.sin(t*16)]})],
  up(t){const b=.6+.4*Math.sin(t*16);if(t>17.7)A.dalle(0,.5,1,b);if(t>18)A.dalle(1,1.5,1,b);},
  hud(t,H){H.prix(t,17.72,R,470,1090,130);H.prix(t,18.02,R,800,960,130);}});
 // 14 — une idee
 add(18.6,19.8,[[18.6,-.3,1.35,2.7,0,1.4,0,49,-4],[19.15,-.2,1.35,2.5,0,1.4,0,49,-1,'lin'],[19.5,-.1,1.45,2.5,-.13,1.55,0,49,3,'go'],[19.8,-.1,1.45,2.4,-.13,1.55,0,49,2,'lin']],{rue:5,f:[0,1,0],tr:['whip',-1],
  ch:[leo(SUR,[{t:18,d:0,p:{aR:[14,122],bR:1,aL:[-26,76],eyes:'flat',mouth:'flat',look:-.6,lookY:.7}},{t:19.22,d:.1,p:{pL:'ampoule',sL:1.05,aL:[-46,148],bL:-1,aR:[40,140],bR:-1,eyes:'wide',browH:5,mouth:'grin',mo:1,look:0,lookY:0,sq:1.07}}],OMB)],
  hud(t,H){if(t>19.2)H.rayons(t,250,560,'rgba(255,220,90,.22)');}});
 // 15 — un parasol !
 const TIENT={aL:[-44,112],bL:-.8,lockL:1},PX=-.42,ouvre=(t,q)=>{const k=cl((t-q)/.2);return k<=0?.06:Math.min(1.12,.06+1.06*O(k))-.12*cl((k-.7)/.3);};
 add(19.8,20.8,[[19.8,.2,1.2,5.6,-.1,1.6,0,51,2],[20.8,.0,1.25,4.9,-.1,1.65,0,50,-1]],{mode:7,rue:5,f:[0,1,0],tr:['push'],imp:[20.02],
  ch:[leo(SUR,[{t:19.7,d:0,p:{...TIENT,aR:[30,84],mouth:'grin',mo:.6,eyes:'happy'}},{t:19.98,d:.1,p:{...JOIE,...TIENT,sq:1.06,eyes:'wide'}}],{sans:1})],
  up(t){A.para(0,PX,0,.06,{o:ouvre(t,19.94),ry:t*.6});},hud(t,H){if(t>19.95)H.rayons(t,520,600,'rgba(255,220,90,.2)');}});
 // 16 — si je reste dans son ombre
 const HX=t=>-1.9+2.9*cl((t-20.8)/1.36);
 add(20.8,22.16,[[20.8,-1.0,1.7,5.4,-1.7,1.35,0,52,4],[22.16,1.1,1.6,4.9,.8,1.35,0,50,-1]],{mode:7,rue:5,f:[0,1,0],ext:7,tr:['whip',1],
  ch:[leo(t=>[HX(t),0,0],[{t:20,d:0,p:{...TIENT,aR:[30,84],eyes:'happy',mouth:'grin',mo:.8,look:.5}}],{run:()=>2,sans:1})],up(t){A.para(0,HX(t)+PX,0,.06,{ry:t*.6,rz:.03*Math.sin(t*12)});}});
 // 17 — je n'en ai plus : la sienne disparait dans celle du parasol
 add(22.16,23.6,[[22.16,.5,2.05,4.3,.1,.55,.2,52,-4],[22.8,.35,2.0,3.9,.05,.6,.2,51,-2,'lin'],[23.2,-.1,1.4,4.0,0,1.35,.1,50,2,'go'],[23.6,-.1,1.4,3.9,0,1.35,.1,50,1,'lin']],{mode:7,rue:5,f:[0,1,0],ext:7,tr:['push'],
  ch:[leo(t=>[.0,.12*Math.abs(Math.sin(t*10))*(t>23.1?1:0),0],[{t:22,d:0,p:{...TIENT,aR:[44,76],eyes:'wide',lookY:-1,look:.3,mouth:'O',mo:.4}},{t:22.75,d:.12,p:{eyes:'happy',mouth:'grin',mo:.8}},{t:23.15,d:.12,p:{...JOIE,...TIENT,look:0,lookY:0}}],{ombre:t=>[.55,.35,0,1-cl((t-22.35)/.3)],solO:()=>[0,0,0],noblink:()=>1})],
  up(t){A.para(0,PX,0,.06,{ry:t*.6});if(t>22.6)A.vert(1);},hud(t,H){const u=t-22.62;if(u>0&&u<.4)H.txt('POOF!',640,1090,120*Math.min(1,u*9),'#fff',1-cl((u-.25)/.15),-.1);}});
 // 18 — zero
 add(23.6,25.0,[[23.6,.15,1.45,2.6,0,1.45,.0,49,-3],[25.0,.0,1.5,1.95,0,1.5,.0,47,2]],{mode:7,rue:5,f:[0,1,.2],tr:['push'],imp:[23.72],
  ch:[leo([0,0,0],[{t:23,d:0,p:{...TIENT,aR:[34,80],eyes:'happy',mouth:'grin',mo:.8}},{t:23.72,d:.1,p:{aR:[50,132],bR:-1,sq:1.06}},{t:24.3,d:.14,p:{aR:[26,136],eyes:'flat',mouth:'smirk',browAsym:5}}],{sans:1})],
  up(t){A.para(0,PX,0,.06,{ry:t*.6});A.vert(1);},hud(t,H){H.prix(t,23.7,TX.m(0),540,1150,280,'#4dff8a',1.25);}});
 // ===== 19 — toute la ville sous des parasols =====
 const PT=[[.1,1.5],[-1.75,.2],[1.75,.3],[-3.3,-1.0],[3.3,-1.0],[-.1,-1.5]],G=[leo,vo,lola,max,fac,zoe];
 const bal=(i,t)=>{const[x,z]=PT[i];return[x+.22*Math.sin(t*1.7+i*1.3),.1*Math.abs(Math.sin(t*8+i)),z];};
 add(25.0,27.0,[[25.0,.8,7.6,6.2,.1,.6,-.2,56,5],[25.9,.5,6.4,7.4,0,1.0,-.2,55,2,'lin'],[27.0,0,1.9,8.6,0,1.5,-.6,53,-1]],{mode:7,rue:-4,f:[0,.5,0],ext:10,tr:['whip',-1],
  ch:G.map((f,i)=>f(t=>bal(i,t),[{t:0,d:0,p:{...TIENT,aR:[48,132],bR:-1,eyes:'happy',mouth:'grin',mo:.8,look:PT[i][0]>1?-.3:.3}}],{run:()=>1.9,px:2048})),
  up(t){G.forEach((_,i)=>{const[x,,z]=bal(i,t);A.para(i,x+PX*(i==5?.8:.98),0,z+.06,{ry:t*(1+.2*i),s:i==5?.8:.97});});A.vert(1);}});
 // mamie fait tourner le sien
 const RS=t=>-1.2+(t-27)*1.3;
 add(27.0,28.34,[[27.0,-1.2,1.3,4.6,-1.3,1.45,.3,51,-4],[28.34,.6,1.3,4.2,.5,1.45,.3,49,2]],{mode:7,rue:-11,f:[0,1,.3],tr:['whip',1],
  ch:[rose(t=>[RS(t),0,.4],[{t:26,d:0,p:{...TIENT,aR:[40,130],bR:-1,lockR:1,eyes:'happy',mouth:'grin',mo:.9,look:.4}}],{...run(2),px:3072}),zoe(t=>[RS(t)-1.35,0,-.2],[{t:0,d:0,p:{...JOIE,lockL:1,lockR:1}}],run(2.4)),max([1.9,0,-1.1],[{t:0,d:0,p:{...JOIE,...TIENT}}],{laugh:()=>true})],
  up(t){A.para(4,RS(t)+PX*.94,0,.46,{ry:t*9,s:.93});A.para(1,1.9+PX,0,-1.04,{ry:t});A.vert(1);}});
 // 20 — la mairie ne gagne plus rien
 add(28.34,30.0,[[28.34,42.2,1.9,3.4,42.3,2.05,-1,50,2],[28.95,42.2,1.95,3.1,42.3,2.05,-1,49,1,'lin'],[29.35,40.6,3.6,2.6,40.2,5.15,-3.3,48,-3,'go'],[30.0,40.4,3.9,1.6,40.2,5.2,-3.3,46,0,'lin']],{f:[41,3,-1],ext:9,tr:['whip',1],imp:[28.5],
  ch:[maire([40.2,3.92,-3.4],[{t:28,d:0,p:{eyes:'wide',mouth:'flat',look:.7}},{t:29.15,d:.1,p:{...HOR,...TETE,look:0,shake:1.6,sq:1.05,blush:1}},{t:29.75,d:.1,p:{eyes:'angry',brow:-.9,mouth:'teeth'}}],{scale:()=>1.05})],up(){A.zero();}});
 // ===== 21 — le maire allume le ventilateur geant =====
 const tour=(t,q)=>{const u=Math.max(0,t-q);return 26*(u-.35*(1-Math.exp(-u/.35)));};
 add(30.0,31.02,[[30.0,40.7,4.7,2.6,40.3,5.0,-3.3,52,3],[31.02,40.5,4.8,1.9,40.3,5.05,-3.3,51,-1]],{f:[40,4,-3],ext:6,tr:['push'],imp:[30.45],
  ch:[maire([39.45,3.92,-3.4],[{t:29.9,d:0,p:{aL:[-26,76],aR:[30,120],eyes:'angry',brow:-.8,mouth:'smirk',look:.6}},{t:30.42,d:.08,p:{aR:[56,104],bR:-.6}},{t:30.62,d:.12,p:{aR:[52,132],bR:-1,mouth:'grin',mo:.8}}],{sans:1})],
  up(t){A.zero();A.vento(41.05,5.2,-3.2,.82,tour(t,30.45),-.35);}});
 // il souffle sur nous
 add(31.02,32.66,[[31.02,40.3,3.7,6.4,40.3,5.0,-2.8,54,-3],[32.66,40.35,3.6,4.2,40.35,4.9,-2.8,56,3]],{f:[40,3,0],ext:10,tr:['push'],jit:t=>.004+.012*cl((t-31.5)/.6),
  ch:[maire([38.75,3.92,-3.4],[{t:31,d:0,p:{...HAUT,eyes:'happy',mouth:'grin',mo:1}}],{laugh:()=>true,sans:1})],
  up(t){A.zero();A.vento(40.75,5.75,-2.9,1.25,30+30*(t-31.02),-.02);for(let i=0;i<16;i++){const u=((t-31.02)*(.8+.05*(i%5))+i*.173)%1,a=i*2.4;A.lettre(i,40.7+Math.cos(a)*(.4+u*1.7),5.4+Math.sin(a)*(.4+u*1.2)-u*1.2,-2.6+u*7.5,t*8+i,t*6+i*2);}}});
 // 22 — les parasols s'envolent : le sien l'emporte, puis lache
 const LV=33.5,PY=t=>{const u=Math.max(0,t-32.95);return Math.min(1.1,u*u*3.2);},vol=t=>Math.max(0,t-LV),LX=t=>-.7+.55*PY(t);
 add(32.66,34.02,[[32.66,.2,1.2,5.4,-.5,1.5,0,53,4],[34.02,.6,1.0,6.2,.1,2.0,0,56,-3]],{rue:5,f:[0,1,0],ext:7,tr:['push'],jit:t=>.006,
  ch:[leo(t=>[LX(Math.min(t,LV+.02))+.15*vol(t),t<LV?PY(t):Math.max(0,PY(LV)-4.5*vol(t)*vol(t)),0],[{t:32.5,d:0,p:{...TIENT,aR:[-34,116],bR:1,lockR:1,eyes:'wide',mouth:'teeth',air:1}},{t:33.0,d:.12,p:{...HOR,...TIENT,aL:[-26,150],aR:[-14,146],fL:[-34,20],fR:[4,26],sweat:1}},{t:LV,d:.1,p:{...HOR,...HAUT,lockL:0,lockR:0,fL:[-20,10],fR:[20,10]}}],{rz:t=>-.3*cl(PY(t))*(t<LV?1:Math.max(0,1-vol(t)*3)),sans:1})],
  up(t){const v=vol(t);A.para(0,LX(Math.min(t,LV))+PX+.1+v*4.5,PY(Math.min(t,LV))+v*5.5,.06-v*1.5,{rz:-.12-.35*cl(PY(t))-v*2,ry:t*2});for(let i=1;i<6;i++){const u=t-32.75-i*.12;if(u>0)A.para(i,-3.4+i*.5+u*(4+i*.3),.6+(i%3)*.9+u*(1.6+i*.3),-1.6-(i%2)*.8,{rz:-.6-u*3,rx:u*2,ry:t*3,s:.8});}for(let i=0;i<12;i++){const u=((t-32.66)*1.1+i*.13)%1;A.lettre(i,-3.5+u*8,.4+(i*37%10)*.33+.2*Math.sin(u*9+i),-.8+(i%4)*.4,t*9+i,t*7+i);}}});
 // ===== 23 — toutes les ombres reviennent =====
 const CH=[34.62,34.84,35.02,35.18,35.32,35.44];
 add(34.02,36.1,[[34.02,.2,2.6,7.6,0,1.7,0,54,-2],[34.5,.1,3.2,8.4,.2,1.05,.2,54,0,'go'],[36.1,.2,3.0,7.4,.25,.95,.3,53,2]],{rue:-4,f:[0,1,0],ext:10,tr:['whip',1],imp:[34.64],
  ch:G.map((f,i)=>f([PT[i][0]-.3,0,PT[i][1]],[{t:34,d:0,p:{...HAUT,eyes:'wide',mouth:'O',mo:.7,lookY:1}},{t:CH[i]+.05,d:.1,p:{...HOR,...TETE,look:.4,lookY:-1,sweat:1}}],{px:2048,ombre:t=>[.95*O(cl((t-CH[i])/.22))+.02,1.02,1,cl((t-CH[i])*20)]})),
  up(t){for(let i=0;i<8;i++){const u=t-33.9+i*.03;A.para(i,-3+i*.9+u*(2.2+(i%3)),2.2+(i%4)*.5+u*(2.6+(i%3)*.6),-.6-(i%3),{rz:-.5-u*2.4,rx:u*1.6,ry:t*3,s:.9});}PT.forEach(([x,z],i)=>{if(t>CH[i]+.1)A.dalle(i,x+.8,z+.6,.9);});},
  hud(t,H){PT.forEach(([x,z],i)=>{const[X,Y]=H.at(x+.6,.5,z+.5);H.prix(t,CH[i]+.1,R,cl(X,170,910),Y,125,undefined,.9);});}});
 // 24 — facture !
 add(36.1,37.14,[[36.1,.15,1.35,2.6,0,1.3,.2,50,2],[37.14,.05,1.35,2.15,0,1.35,.2,49,-1]],{rue:-4,f:[0,1,.2],ext:6,tr:['push'],imp:[36.3],
  ch:[leo([-.05,0,.0],[{t:36,d:0,p:{...HOR,aL:[-30,84],aR:[30,84],mo:.7}},{t:36.4,d:.1,p:{aL:[-40,132],aR:[40,132],bL:-1,bR:-1,eyes:'tiny',mouth:'frown',mo:0,sweat:1}}])],
  up(t){const k=O(cl((t-36.18)/.14));A.feuille(0,cam,.0,1.05+.9*(1-k),.62,.62*(2-k)*(t>36.16?1:0),-.08+.02*Math.sin(t*9));A.dalle(0,0,.2,1);}});
 // ===== 25 — mais le maire, lui, n'a pas d'ombre =====
 const MX=t=>-1.6+(t-37.14)*1.5;
 add(37.14,38.92,[[37.14,-.9,2.0,4.9,-1.6,1.05,.3,52,-4],[37.7,-.2,1.9,4.7,-.7,1.05,.3,51,-1,'lin'],[38.1,.5,2.5,4.3,.15,.8,.3,50,2,'go'],[38.92,1.0,2.4,4.2,.85,.8,.3,50,3,'lin']],{rue:12,f:[0,1,.3],tr:['whip',-1],
  ch:[maire(t=>[MX(t),0,.2],[{t:37,d:0,p:{aL:[-32,84],aR:[32,84],eyes:'closed',mouth:'smirk',head:-.08,look:.4,lean:-.06}}],{run:t=>1.5,noblink:()=>1,sans:1}),zoe(t=>[MX(t)-1.35,0,.35],[{t:37,d:0,p:{eyes:'wide',mouth:'O',mo:.4,look:.7,lookY:-.7,aR:[48,108],bR:-1,lockR:1}}],{run:()=>2.1,ombre:()=>[.95,1.0,.9]})],
  hud(t,H){const u=t-38.15;if(u>0){const[X,Y]=H.at(MX(t)+.1,.0,.45);H.txt('?',cl(X+130,150,930),Y+10,230*Math.min(1,u*7),'#ffe27a',1,.12*Math.sin(t*9));}}});
 // 26 — pas du tout ! Leo l'espionne
 add(38.92,40.0,[[38.92,-2.2,1.3,3.0,-1.75,1.25,-1.2,49,3],[39.3,-2.1,1.3,2.8,-1.72,1.3,-1.2,49,1,'lin'],[39.62,-1.7,1.42,.9,-1.6,1.45,-1.6,47,-3,'go'],[40.0,-1.68,1.42,.8,-1.6,1.45,-1.6,46,-2,'lin']],{f:[-1.7,1,-1.2],ext:6,tr:['whip',1],
  ch:[leo(t=>[-1.75+.42*O(cl((t-39.05)/.3)),0,-2.62],[{t:38,d:0,p:{eyes:'flat',mouth:'flat',look:.7,aL:[-24,80],aR:[24,80]}},{t:39.1,d:.12,p:{eyes:'wide',browAsym:5}},{t:39.6,d:.1,p:{eyes:'angry',brow:-.7,mouth:'smirk',look:.5}}])],hud(t,H){H.prix(t,39.0,'?!',620,420,260,'#ffe27a',.65);}});
 // ===== 27 — la nuit, le coffre =====
 const cof=(k)=>{A.cp.rotation.y=-2.0*k;};
 add(40.0,42.24,[[40.0,139.3,1.35,4.0,139.6,1.3,-.8,50,-3],[41.1,139.9,1.35,3.5,140.1,1.25,-.8,49,0,'lin'],[41.6,140.0,1.35,3.7,140.12,1.25,-1.0,50,3,'go'],[42.24,140.0,1.35,3.5,140.12,1.25,-1.0,50,2,'lin']],{mode:3,f:[140,1,-.8],ext:6,tr:['push'],
  ch:[leo(t=>[138.6+.95*sm((t-40)/.8),0,.05],[{t:39.9,d:0,p:{pR:'torche',sR:.95,aR:[44,104],lockR:1,bR:-1,aL:[-26,84],eyes:'flat',mouth:'flat',look:.6,lean:.1}},{t:40.95,d:.14,p:{pR:'torche',aR:[50,92],eyes:'squint',mouth:'teeth'}},{t:41.5,d:.1,p:{...HOR,mouth:'grin',mo:1,eyes:'wide',browH:5,look:.6,aL:[-42,142],bL:-1}}],{run:t=>t<40.8?1.5:0})],
  up(t){cof(O(cl((t-41.38)/.45)));}});
 // 28 — le vrai contrat
 add(42.24,44.08,[[42.24,138.7,1.6,2.4,138.6,1.55,0,49,2],[43.0,138.65,1.6,2.2,138.6,1.55,0,48,0,'lin'],[43.3,138.65,1.55,1.75,138.6,1.42,.3,50,-2,'go'],[44.08,138.6,1.5,1.55,138.6,1.4,.3,50,1,'lin']],{mode:3,f:[138.6,1,0],ext:5,tr:['push'],
  ch:[leo([138.6,0,.05],[{t:42,d:0,p:{pR:'papier',sR:1.15,aR:[34,112],bR:-1,aL:[-28,84],eyes:'flat',mouth:'flat',look:.5}},{t:42.75,d:.12,p:{eyes:'wide',browH:4,mouth:'O',mo:.6}},{t:43.1,d:.1,p:{pR:null,aR:[38,118],aL:[-38,118],bL:-1}}])],
  up(t){cof(1);const k=O(cl((t-43.05)/.2));A.feuille(1,cam,138.6,.85+.5*k,.75,.62*k,.05*Math.sin(t*3)-.03);}});
 // 29 — toutes les ombres, perdues au bingo
 add(44.08,45.54,[[44.08,138.6,1.35,2.2,138.6,1.42,.7,46,-2],[44.75,138.6,1.35,2.05,138.6,1.42,.7,46,0,'lin'],[45.54,138.55,1.35,1.85,138.6,1.42,.7,46,2]],{mode:3,f:[138.6,1,0],ext:5,tr:['push'],imp:[45.0],
  ch:[leo([138.6,0,.05],[{t:44,d:0,p:{...HOR,aL:[-40,118],aR:[40,118],bL:-1,bR:-1}}])],
  up(t){cof(1);const k=O(cl((t-44.86)/.16));A.feuille(1,cam,138.6-.9*k,1.35,.72,.66,-.02+.3*k);if(k>0)A.feuille(3,cam,138.6+.8*(1-k),1.42,.78,.47*(1.5-.5*k),.06*Math.sin(t*5));}});
 // 30 — il est a...
 add(45.54,46.66,[[45.54,138.8,1.55,1.9,138.6,1.55,0,48,3],[46.66,138.62,1.6,.95,138.6,1.6,0,44,-2,'lin']],{mode:3,f:[138.6,1,0],ext:5,tr:['push'],
  ch:[leo([138.6,0,.05],[{t:45,d:0,p:{aL:[-36,116],aR:[36,116],bL:-1,bR:-1,eyes:'flat',mouth:'flat',lookY:-1}},{t:45.95,d:.12,p:{eyes:'wide',lookY:-.6}},{t:46.35,d:.1,p:{eyes:'tiny',browH:6,mouth:'O',mo:.8,lookY:0,shake:1}}],{noblink:()=>1})],up(){cof(1);}});
 // 31 — mamie !
 add(46.66,47.8,[[46.66,-.2,.9,3.5,0,1.2,.4,54,-4],[47.8,.05,1.1,2.8,0,1.25,.4,51,2]],{mode:2,rue:9,f:[0,1,.4],tr:['push'],imp:[46.8],
  ch:[rose([-.05,0,.4],[{t:46,d:0,p:{aL:[-30,84],aR:[30,84],eyes:'flat',mouth:'smirk'}},{t:46.76,d:.12,p:{pR:'bingo',sR:1.15,aR:[50,136],bR:-1,aL:[-42,92],eyes:'happy',mouth:'grin',mo:1,sq:1.06}}])],
  hud(t,H){H.rayons(t,540,760,'rgba(255,214,110,.24)');}});
 // ===== 32 — le maire est vire =====
 const VR=t=>.05+1.35*cl((t-47.8)/1.5);
 add(47.8,49.3,[[47.8,-.2,1.4,5.6,-.4,1.3,.3,50,3],[49.3,.4,1.4,5.4,.3,1.3,.3,50,-2]],{mode:2,rue:-8,f:[0,1,.3],tr:['whip',1],
  ch:[maire(t=>[VR(t),0,.2],[{t:47,d:0,p:{pR:'carton',sR:1.05,aR:[34,104],aL:[-6,104],lockL:1,lockR:1,eyes:'flat',mouth:'frown',look:.5,sweat:1,lean:.08}},{t:48.7,d:.12,p:{eyes:'squint',mouth:'teeth'}}],{scale:()=>.88,run:()=>1.6,sans:1}),rose(t=>[-1.1+.45*cl((t-47.8)/1.5),0,.35],[{t:47,d:0,p:{aL:[-40,84],aR:[50,140],bR:-1,eyes:'happy',mouth:'grin',mo:.9,look:.6}},...[0,1,2,3,4,5].map(i=>({t:47.95+i*.22,d:.18,p:{aR:i%2?[54,132]:[34,150]}}))])],
  hud(t,H){H.prix(t,48.45,TX.vire,540,480,190,'#ff2b3a',.85);}});
 // ===== 33 — tout le monde danse au soleil =====
 const dan=(f,x,z,i,o={})=>f(t=>[x+.2*Math.sin(t*4+i),.38*Math.abs(Math.sin(t*6.6+i*.8)),z],[{t:0,d:0,p:{...JOIE,look:x>0?-.4:.4}}],{run:()=>1.6,px:2048,noblink:()=>1,ombre:()=>[.8,1.02,0],...o});
 add(49.3,51.0,[[49.3,-.7,1.9,7.6,0,1.5,-.5,54,-4],[51.0,.3,1.9,5.9,.1,1.25,-.3,52,3]],{rue:-4,f:[0,1,0],ext:10,tr:['push'],
  ch:[dan(leo,0,1.0,0),dan(rose,1.05,.55,1),dan(vo,-1.25,.4,2),dan(lola,2.4,-.5,3),dan(fac,-2.6,-.6,4),dan(max,.6,-1.2,5),dan(zoe,-.65,1.9,6)],
  up(t){A.conf(t,0,0,49);A.vert(1);},hud(t,H){H.prix(t,49.95,TX.m(0),540,430,210,'#4dff8a',1.0);}});
 // 34 — plus de factures : il les jette en l'air
 add(51.0,52.04,[[51.0,.3,1.1,3.8,0,1.35,0,52,2],[52.04,-.1,1.1,3.2,0,1.45,0,51,-1]],{rue:-4,f:[0,1,0],ext:6,tr:['whip',-1],
  ch:[leo(t=>[0,.25*Math.abs(Math.sin((t-51)*7)),0],[{t:50,d:0,p:{aL:[-20,90],aR:[20,90],eyes:'happy',mouth:'grin',mo:.8}},{t:51.15,d:.1,p:{...JOIE,sq:1.05}}],OMB)],
  up(t){A.vert(1);const u=Math.max(0,t-51.12);for(let i=0;i<16;i++){const a=.6+((i*53)%10)*.2,v=2.6+((i*37)%10)*.22;A.lettre(i,Math.cos(a)*v*u*.8,1.6+Math.sin(a)*v*u-1.7*u*u,.3+((i*29)%10-5)*.14*u*2,u*8+i,u*6+i*2);}}});
 // ===== 35 — mais mamie... =====
 add(52.04,53.06,[[52.04,.3,1.4,3.6,.1,1.35,.2,50,-3],[53.06,.25,1.45,3.0,.25,1.4,.2,49,1]],{mode:2,f:[0,1,.2],tr:['push'],
  ch:[leo([-.35,0,.2],[{t:52,d:0,p:{...JOIE}},{t:52.72,d:.1,p:{eyes:'wide',look:.8,mouth:'flat',mo:0,aL:[-34,84],aR:[34,84]}}]),rose(t=>[1.95-1.2*O(cl((t-52.3)/.35)),0,-.1],[{t:52,d:0,p:{aL:[-50,124],bL:-1,aR:[30,84],eyes:'flat',mouth:'smirk',browAsym:5,look:-.6}}])]});
 // 36 — mamie affiche la nouvelle taxe
 add(53.06,55.06,[[53.06,.1,1.3,4.6,.1,1.3,0,50,3],[53.65,.05,1.35,4.3,.1,1.35,0,50,1,'lin'],[54.1,.1,1.45,4.25,.1,1.42,0,50,-2,'go'],[55.06,.1,1.45,4.05,.1,1.42,0,50,0,'lin']],{mode:2,f:[0,1,0],tr:['whip',1],imp:[53.5],
  ch:[rose([-.6,0,.15],[{t:53,d:0,p:{aR:[50,112],aL:[-28,80],bR:-1,eyes:'happy',mouth:'grin',mo:.7,look:.5}},{t:53.9,d:.12,p:{aR:[52,136],look:.2,eyes:'flat',mouth:'smirk',browAsym:5}}])],
  up(t){const k=O(cl((t-53.25)/.24));A.feuille(2,cam,.6,1.5+.3*(1-k),.1,1.0*Math.max(.02,k),.03*Math.sin(t*2.5));}});
 // 37 — un bisou par pas !
 const FX=t=>-1.0+(t-55.06)*1.35,BI=[55.3,55.62,55.94,56.26,56.58];
 add(55.06,56.84,[[55.06,-.2,1.25,4.3,-.9,1.2,.2,50,-3],[56.84,1.6,1.3,3.9,.9,1.25,.2,49,2]],{mode:2,rue:9,f:[0,1,.2],tr:['whip',-1],
  ch:[leo(t=>[FX(t)+.45,0,.1],[{t:55,d:0,p:{...HOR,aL:[-46,130],aR:[46,130],bL:-1,bR:-1,lockL:1,lockR:1,look:-.4,marks:1}},...BI.map((q,i)=>({t:q,d:.05,p:{marks:i+2,eyes:i%2?'squint':'tiny',mouth:i%2?'teeth':'O'}}))],{...run(2.2),ombre:()=>[.8,1.02,0]}),rose(t=>[FX(t)-.62+.24*Math.max(0,Math.cos((t-55.3)/.32*6.283)),.18,.3],[{t:55,d:0,p:{aL:[-10,120],aR:[52,124],bL:-1,bR:-1,lockL:1,lockR:1,eyes:'closed',kiss:1,look:.8,lean:.24}}],{...run(2.5),noblink:()=>1})],
  hud(t,H){BI.forEach((q,i)=>{if(t-q<.5){const[X,Y]=H.at(FX(q)+.45,1.9,.2);H.bisou(t,q,X+(i%2?130:-130),Y-10-(t-q)*160,1.0,i%2?.3:-.3);}});}});
 // ===== 38 — abonne-toi =====
 add(56.84,59.3,[[56.84,.1,1.4,2.7,0,1.42,.2,50,2],[57.4,.05,1.42,2.45,0,1.45,.2,50,0,'lin'],[57.8,.05,1.42,2.1,.05,1.47,.2,50,-2,'go'],[59.3,.05,1.42,1.95,.05,1.47,.2,50,0,'lin']],{mode:2,btn:57.2,f:[0,1,.2],tr:['push'],
  ch:[leo([0,0,.2],[{t:56,d:0,p:{marks:6,aL:[-34,84],aR:[34,84],eyes:'wide',mouth:'open'}},{t:56.95,d:.12,p:{aR:[50,146],bR:-1,eyes:'happy'}},{t:57.75,d:.12,p:{aR:[34,110],aL:[-46,130],bL:-1,eyes:'wide',browH:3}},{t:58.75,d:.12,p:{eyes:'flat',look:.7}},{t:59.0,d:.1,p:{...HOR,look:.7}}],{talk:t=>say(t,56.84,58.95),noblink:()=>1}),rose(t=>[1.6-.85*O(cl((t-58.75)/.35)),0,-.1],[{t:58,d:0,p:{aL:[-40,126],aR:[40,126],bL:-1,bR:-1,eyes:'happy',mouth:'grin',mo:.8,look:-.5}}],{on:t=>t>58.7})]});
 // 39 — chute muette : c'est ton tour
 add(59.3,END,[[59.3,.25,1.35,3.4,.2,1.35,.2,50,0],[59.75,.2,1.35,3.2,.2,1.35,.2,50,0,'lin'],[60.75,.05,1.45,1.35,.0,1.42,.1,50,-3,'s'],[END,.05,1.45,1.35,.0,1.42,.1,50,-3,'lin']],{mode:2,f:[0,1,.2],dis:0,tr:null,imp:[60.85],
  ch:[rose(t=>[.35-.35*sm((t-59.7)/.6),0,.0+.25*sm((t-59.7)/.8)],[{t:59,d:0,p:{aL:[-28,80],aR:[28,80],eyes:'happy',mouth:'grin',mo:.6,look:-.7}},{t:59.55,d:.12,p:{look:0,eyes:'wide',browAsym:6}},{t:59.95,d:.14,p:{kiss:1,eyes:'closed',aL:[-52,122],aR:[52,122],bL:-1,bR:-1,lean:.0,head:.1}}],{noblink:()=>1}),leo([-.95,0,-.35],[{t:59,d:0,p:{marks:6,...HOR,look:.6,aL:[-34,96],aR:[34,96]}},{t:59.6,d:.12,p:{eyes:'happy',mouth:'grin',mo:.9,aR:[50,120],bR:-1}}])],
  hud(t,H){H.bisou(t,60.8,540,800,8.2,-.12);}});
 return sh;}
