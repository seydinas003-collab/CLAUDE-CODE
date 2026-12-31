const m=require('./moteur');const {W,H,K,C,clamp,lerp,seg,pop,rnd,G,st,shape,line,rr,circ,ell,poly,txt,cam,man,face,chair,jar,star,mustard,phone,burst,shadow}=m;
const euro=n=>Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g,' ')+' €';
// ---- Piece blanche
function piece(c,t,o={}){c.fillStyle='#dfe8f0';c.fillRect(-900,-600,3800,2400);
 poly(c,[[-500,-520],[2420,-520],[1560,110],[360,110]],'#f8fbfd',0);poly(c,[[-500,1500],[2420,1500],[1560,765],[360,765]],'#c3d2de',0);rr(c,360,110,1200,655,0,'#eef4f8',0);
 for(const p of[[[360,110],[360,765],[1560,765],[1560,110],[360,110]],[[360,110],[-500,-520]],[[1560,110],[2420,-520]],[[360,765],[-500,1500]],[[1560,765],[2420,1500]]])line(c,p,7,'#a9bccb');
 // porte a vitre depolie
 rr(c,440,310,190,455,6,'#d3dfe8',9,'#7d93a5');circ(c,604,560,10,'#7d93a5',0);const lum=o.ombre!=null?1:0;c.save();c.beginPath();c.roundRect(470,340,130,190,8);c.fillStyle=lum?'#ffe9a8':'#bccbd7';c.fill();
 if(lum){c.clip();const x=lerp(380,535,seg(o.ombre,0,.45))+Math.sin(t*1.5)*3;c.fillStyle='#2c3350';c.beginPath();c.moveTo(x-62,540);c.quadraticCurveTo(x-58,496,x-14,488);c.lineTo(x-12,470);c.lineTo(x+12,470);c.lineTo(x+14,488);c.quadraticCurveTo(x+58,496,x+62,540);c.fill();c.beginPath();c.ellipse(x,444,29,34,0,0,7);c.fill();c.beginPath();c.moveTo(x-19,356);c.lineTo(x+19,356);c.quadraticCurveTo(x+19,376,x+4,384);c.quadraticCurveTo(x+19,392,x+19,414);c.lineTo(x-19,414);c.quadraticCurveTo(x-19,392,x-4,384);c.quadraticCurveTo(x-19,376,x-19,356);c.fill()}
 c.restore();c.beginPath();c.roundRect(470,340,130,190,8);shape(c,null,8,'#7d93a5');
 // horloge sans aiguilles
 circ(c,536,215,62,'#fff',11,'#5f7486');for(let i=0;i<12;i++){const a=i*Math.PI/6;line(c,[[536+Math.cos(a)*46,215+Math.sin(a)*46],[536+Math.cos(a)*38,215+Math.sin(a)*38]],5,'#5f7486')}circ(c,536,215,6,'#5f7486',0);
 // etagere
 rr(c,1230,475,270,24,6,'#b9763f',8);line(c,[[1262,499],[1262,540],[1300,499]],8,'#7a4a26');line(c,[[1468,499],[1468,540],[1430,499]],8,'#7a4a26');
 jar(c,1365,474,.92,o.jar??.4,t,{pour:o.pour,spark:o.spark});
 shadow(c,960,872,170);chair(c,960,700);
 const sw=Math.sin(t*2.6);if(o.perso!==false)man(c,{x:960,y:690,t,hands:[[-62,118],[62,118]],elb:[1,-1],feet:[[-34+sw*10,168],[38-sw*10,168]],knee:[1,-1],mouth:'flat',...o.perso});}
function piles(c,x,y,n){for(let i=0;i<n;i++)ell(c,x,y-i*13,34,11,C.gold,6)}
// 1. 0-5.1
function s1(c,t){const w=seg(t,3.4,4.0),gain=t>3.95;cam(c,960,lerp(545,520,seg(t,0,5)),lerp(1,1.17,seg(t,0,5)),()=>{
 piece(c,t,{jar:lerp(.12,.5,clamp(t/5)),pour:1,perso:{mouth:gain?'grin':t<1.5?'flat':'smirk',look:gain?[0,-1]:[Math.sin(t*1.3)*.8,0],browUp:gain?14:0,blink:gain?false:undefined,hands:gain?[[-98,-112-Math.sin(t*14)*10],[98,-112+Math.sin(t*14)*10]]:[[-62,118],[62,118]]}});
 const v=t<3.4?t*640:lerp(2176,10000,w);const p=gain?1+.25*Math.exp(-(t-3.95)*6):1;
 G(c,960,285,p,0,()=>txt(c,'+ '+euro(v),0,0,96,gain?C.grn:'#7fbf93',{st:gain?'#fff':'#fff',w:20}));burst(c,960,300,(t-3.95)/1.0,18)})}
// 2. 5.1-8.35 : quatre jours identiques
function s2(c,t){c.fillStyle=C.teal;c.fillRect(0,0,W,H);const T=[5.15,5.7,6.7,7.5];T.forEach((a,i)=>{const p=pop(t,a,.3);if(!p)return;const x=[500,1420][i%2],y=[250,705][i>>1];G(c,x,y,p*.98,(i%2?1:-1)*.012,()=>{c.save();c.beginPath();c.roundRect(-400,-210,800,420,26);c.clip();c.save();c.translate(-960*.56,-500*.56);c.scale(.56,.56);piece(c,t+0*i,{jar:.5,perso:{mouth:'smirk',look:[0,0]}});c.restore();c.restore();c.beginPath();c.roundRect(-400,-210,800,420,26);shape(c,null,13);
 rr(c,-372,-186,196,66,16,C.yel,8);txt(c,'JOUR '+(i+1),-274,-150,46);const q=pop(t,a+.22,.25);if(q)G(c,220,-130,q,.07,()=>txt(c,'+ 10 000 €',0,0,64,C.grn,{st:'#fff',w:15}))})})}
// 3. 8.35-10.55 : employe du mois
function s3(c,t){c.fillStyle='#245a73';c.fillRect(0,0,W,H);for(let i=0;i<14;i++){c.fillStyle=i%2?'#26607a':'#22556d';c.fillRect(i*140,0,140,H)}
 const z=lerp(1.02,1.1,seg(t,8.35,10.6));cam(c,960,540,z,()=>{const cadre=(x,y,s,lab,a)=>{const p=pop(t,a,.3);if(p)G(c,x,y,s*p,Math.sin(x)*.03,()=>{rr(c,-190,-230,380,460,12,C.gold,12);rr(c,-158,-198,316,330,6,'#bfeee8',9);c.save();c.beginPath();c.rect(-154,-194,308,322);c.clip();man(c,{x:0,y:250,t,s:1.25,mouth:'grin',hands:[[-60,120],[60,120]],browUp:6});c.restore();txt(c,lab,0,182,44)})};
 cadre(300,350,.62,'JANVIER',8.35);cadre(1620,350,.62,'FÉVRIER',8.5);cadre(300,730,.62,'MARS',8.65);cadre(1620,730,.62,'AVRIL',8.8);
 const p=pop(t,9.0,.35);if(p)G(c,960,470,1.35*p,0,()=>{for(let i=0;i<12;i++){c.save();c.rotate(i*Math.PI/6+t*.25);c.fillStyle='rgba(255,226,120,.25)';c.beginPath();c.moveTo(0,0);c.lineTo(-90,-560);c.lineTo(90,-560);c.fill();c.restore()}rr(c,-200,-240,400,480,12,C.gold,12);rr(c,-168,-208,336,340,6,'#bfeee8',9);c.save();c.beginPath();c.rect(-164,-204,328,332);c.clip();man(c,{x:0,y:250,t,s:1.3,mouth:'grin',browUp:8,hands:[[-60,120],[60,120]]});c.restore();txt(c,'EMPLOYÉ DU MOIS',0,166,40);txt(c,'(ne fait rien)',0,206,30,'#7a4a00',{f:'B7'})});
 burst(c,960,420,(t-9.25)/1.1,26,[C.yel,C.red,C.teal2,'#fff'],760)})}
// 4. 10.55-14.6 : l'ombre derriere la porte
function s4(c,t){const o=t>12.25?t-12.25:null,s=seg(t,12.4,12.7);cam(c,lerp(960,770,seg(t,12.1,12.9)),lerp(520,500,seg(t,10.5,14.5)),lerp(1.35,1.62,seg(t,10.5,14.6)),()=>piece(c,t,{jar:.6,pour:1,ombre:o,perso:{mouth:s>.5?'wave':t>11.4?'flat':'smile',look:[-s,-.1*s],tilt:-.1*s,brow:[-.5*s,-.5*s],browUp:10*s,squint:t>11.3&&t<12.3?.5:0}}));
 const v=seg(t,12.1,13);const g=c.createRadialGradient(960,540,350,960,540,1150);g.addColorStop(0,'rgba(20,24,50,0)');g.addColorStop(1,`rgba(20,24,50,${.72*v})`);c.fillStyle=g;c.fillRect(0,0,W,H)}
// 5. 14.6-16.7 : le bocal
function s5(c,t){const p=seg(t,14.6,15.5);cam(c,lerp(960,1365,p),lerp(500,400,p),lerp(1.3,2.7,p),()=>piece(c,t,{jar:.72,pour:1,spark:p>.6,perso:{mouth:'flat',look:[-1,0]}}));
 const g=c.createRadialGradient(960,560,300,960,560,1150);g.addColorStop(0,'rgba(20,24,50,0)');g.addColorStop(1,'rgba(20,24,50,.6)');c.fillStyle=g;c.fillRect(0,0,W,H);
 const q=pop(t,15.55,.35);if(q)for(const [x,y,r,s] of[[560,360,-.25,1],[1380,320,.2,1.2]])G(c,x,y+Math.sin(t*4+x)*10,q*s,r,()=>txt(c,'?',0,0,250,C.yel,{st:K,w:34}))}
// rembobinage 16.7-17.75
function rew(c,t){const p=(t-16.7)/1.05,u=lerp(16.4,.3,p*p*(3-2*p));scene(c,u,true);const f=Math.floor(t*30);c.fillStyle='rgba(20,60,120,.22)';c.fillRect(0,0,W,H);for(let i=0;i<9;i++){const y=((rnd(i+f*.37)*H)+f*41)%H;c.fillStyle=`rgba(255,255,255,${.12+rnd(i+f)*.35})`;c.fillRect(0,y,W,6+rnd(i*3+f)*26)}
 for(let y=0;y<H;y+=6){c.fillStyle='rgba(0,0,0,.10)';c.fillRect(0,y,W,2)}const b=f%8<5;if(b){for(const x of[150,240])poly(c,[[x,170],[x+82,115],[x+82,225]],'#fff',8)}txt(c,'- 3 JOURS',370,172,84,'#fff',{a:'left',st:K,w:18})}
// ---- Appartement
function appart(c,t,o={}){c.fillStyle='#f0c08e';c.fillRect(-300,-300,2600,1100);for(let i=0;i<16;i++){c.fillStyle='rgba(200,130,80,.16)';c.fillRect(-250+i*160,-300,58,1080)}c.fillStyle='#b8794a';c.fillRect(-300,780,2600,700);line(c,[[-300,780],[2300,780]],12);for(const y of[850,935,1040])line(c,[[-300,y],[2300,y]],5,'#9c6238');
 line(c,[[1180,40],[1210,120],[1190,180],[1230,250]],6,'#a56a42');
 // fenetre + pluie
 rr(c,250,170,330,330,8,'#6d8aa5',14);c.save();c.beginPath();c.rect(257,177,316,316);c.clip();for(let i=0;i<26;i++){const x=250+rnd(i)*340,y=170+((rnd(i+7)+t*1.5)%1)*340;line(c,[[x,y],[x-8,y+30]],5,'#c6dcee')}c.restore();line(c,[[415,170],[415,500]],10);line(c,[[250,335],[580,335]],10);
 // ampoule
 const sw=Math.sin(t*1.7)*.07;G(c,960,-60,1,sw,()=>{line(c,[[0,0],[0,200]],7);circ(c,0,238,34,'#fff0a0',9);rr(c,-17,190,34,28,5,'#777',7)});
 // seau et goutte
 const d=(t*1.1)%1;poly(c,[[1190,700],[1300,700],[1284,800],[1206,800]],'#9fb3c0',9);if(d<.9)ell(c,1245,-40+d*820,7,12,'#4aa3df',4);
 // frigo
 rr(c,1430,330,300,470,20,'#e8f1f4',13);line(c,[[1430,490],[1730,490]],9);line(c,[[1470,390],[1470,450]],12);line(c,[[1470,540],[1470,660]],12);G(c,1630,415,1,-.08,()=>{rr(c,-55,-36,110,72,3,C.yel,6);txt(c,'LOYER !',0,3,27,C.red)});
 // canape rapiece
 shadow(c,800,815,360);rr(c,480,520,640,210,40,'#7c9a6b',13);rr(c,440,590,110,215,34,'#8bab79',13);rr(c,1050,590,110,215,34,'#8bab79',13);rr(c,540,660,520,120,24,'#8bab79',12);G(c,960,590,1,.12,()=>{rr(c,-42,-36,84,72,4,'#d98f6a',7);for(let i=-1;i<2;i++){line(c,[[i*24,-46],[i*24,-28]],5);line(c,[[i*24,28],[i*24,46]],5)}});
 line(c,[[620,662],[600,628],[640,614],[606,592],[640,574]],6,'#666');
 man(c,{x:800,y:668,t,feet:[[-46,150],[46,150]],knee:[1,-1],...o.perso})}
// 6. 17.75-21.6
function s6(c,t){const z=seg(t,17.75,19.4);cam(c,lerp(960,860,z),lerp(540,520,z),lerp(1,1.22,z),()=>appart(c,t,{perso:{mouth:'sad',look:[.5,.7],brow:[-.6,-.6],hands:[[-50,90],[58,60]],top:sh=>G(c,sh[0]+74,sh[1]+62,.26,.15,()=>phone(c,0,0,1,0,()=>{}))}}));
 const a=pop(t,17.8,.35)*(1-seg(t,18.95,19.15));if(a>0)G(c,960,250,a,-.02,()=>{rr(c,-430,-80,860,160,26,C.yel,14);txt(c,'3 JOURS PLUS TÔT',0,6,96)});
 const p=pop(t,19.2,.4);if(p){c.fillStyle=`rgba(20,24,50,${.45*Math.min(p,1)})`;c.fillRect(0,0,W,H);G(c,960,lerp(1300,470,Math.min(p,1.1)),1.72,-.05,()=>phone(c,0,0,1,0,()=>{txt(c,'MA BANQUE',0,-172,30,C.deep);line(c,[[-90,-146],[90,-146]],4,'#b9d5da');txt(c,'Solde',0,-96,30,'#6b7f8a',{f:'B7'});const s=t>19.8?1+.2*Math.exp(-(t-19.8)*7):1;G(c,0,-38,s,0,()=>txt(c,t>19.78?'11,00 €':'· · ·',0,0,66,C.red));rr(c,-86,30,172,48,12,'#dcebee',0);txt(c,'Virement',0,56,27,'#8aa0a8',{f:'B7'});rr(c,-86,90,172,48,12,'#dcebee',0);txt(c,'Pleurer',0,116,27,'#8aa0a8',{f:'B7'})}));
 // mite
 const u=t-20.2;if(u>0)G(c,960+u*260+Math.sin(u*9)*40,420-u*190+Math.cos(u*7)*34,1.5,Math.sin(u*8)*.3,()=>{const f=Math.abs(Math.sin(t*26));for(const s of[-1,1])ell(c,s*20,-8,24*(.35+f*.65),19,'#c9b08a',6);ell(c,0,0,8,17,'#8a6f4d',5)})}}
// 7. 21.6-26.75 : le frigo
function s7(c,t){c.fillStyle='#e0a873';c.fillRect(0,0,W,H);const foc=seg(t,23.5,23.95);cam(c,960,lerp(500,610,foc),lerp(1,1.42,foc)+.04*seg(t,24,26.7),()=>{
 rr(c,500,40,920,1300,40,'#e8f1f4',16);rr(c,560,100,800,1180,20,'#d9f3ff',12);const g=c.createRadialGradient(960,140,30,960,300,760);g.addColorStop(0,'rgba(255,255,220,.95)');g.addColorStop(1,'rgba(255,255,220,0)');c.fillStyle=g;c.fillRect(566,106,788,1160);
 rr(c,562,430,796,18,0,'#a5cbdc',7);rr(c,562,800,796,18,0,'#a5cbdc',7);
 c.globalAlpha=.8;line(c,[[1290,430],[1355,430],[1355,360]],3,'#8aa');line(c,[[1355,385],[1330,430]],3,'#8aa');line(c,[[1355,405],[1310,430]],3,'#8aa');c.globalAlpha=1;
 const p=pop(t,22.6,.35);G(c,960,430,1.35*(p||1)*(t<22.6?1:1),0,()=>mustard(c,0,0,1));if(t>22.6)for(let i=0;i<5;i++)star(c,960+Math.cos(i*1.3)*190,270+Math.sin(i*1.3)*120,26*Math.abs(Math.sin(t*4+i)),'#fff');
 // citron installe
 const q=t<23.6?1:.6+.4*pop(t,23.6,.35);
 rr(c,1130,560,16,238,4,'#8a5a35',6);poly(c,[[1080,560],[1196,560],[1172,480],[1104,480]],'#ffb0a0',8);const gl=c.createRadialGradient(1138,580,10,1138,620,230);gl.addColorStop(0,'rgba(255,220,130,.55)');gl.addColorStop(1,'rgba(255,220,130,0)');c.fillStyle=gl;c.fillRect(900,540,450,258);
 rr(c,800,640,260,158,34,'#a8443c',10);rr(c,770,700,60,100,20,'#c4554c',9);rr(c,1030,700,60,100,20,'#c4554c',9);
 G(c,930,690,q*1.05,Math.sin(t*2)*.03,()=>{ell(c,0,0,92,66,'#ffe23d',11);ell(c,-94,0,13,10,'#ffe23d',9);ell(c,94,0,13,10,'#ffe23d',9);const lo=t>24.35&&t<26;for(const e of[-20,26]){if(t>24.9&&t<25.02)line(c,[[e-9,-14],[e+9,-14]],7);else ell(c,e,-14,8,lo?11:5,K)}line(c,[[-34,-32],[-8,-29]],6);line(c,[[12,-29],[40,-32]],6);
  c.beginPath();c.moveTo(3,12);c.quadraticCurveTo(-18,2,-40,16);c.quadraticCurveTo(-18,28,3,16);c.quadraticCurveTo(24,28,46,16);c.quadraticCurveTo(24,2,3,12);shape(c,K,4)});
 const nj=seg(t,24.3,24.6);G(c,930,lerp(728,768,nj),1,0,()=>{poly(c,[[-88,-44],[0,-34],[88,-44],[88,34],[0,44],[-88,34]],'#fff',8);line(c,[[0,-34],[0,44]],5);txt(c,'LE ZESTE',-43,-14,18);for(let i=0;i<3;i++){line(c,[[-74,4+i*11],[-14,8+i*11]],4,'#aaa');line(c,[[14,-12+i*16],[74,-18+i*16]],4,'#aaa')}});
 ell(c,880,798,30,12,'#5c7cc4',7);ell(c,980,798,30,12,'#5c7cc4',7);
 const h=pop(t,25.45,.3);if(h)G(c,690,640,h,-.06,()=>{rr(c,-92,-46,184,92,8,'#fff6dd',8);txt(c,'M. CITRON',0,-14,32);txt(c,'depuis 1987',0,20,24,'#7a4a26',{f:'B7'})})});
 // porte qui s'ouvre
 const op=seg(t,21.62,22.15);if(op<1){const w=lerp(920,0,op);c.beginPath();c.moveTo(1420,40);c.lineTo(1420-w,40-op*90);c.lineTo(1420-w,1340+op*90);c.lineTo(1420,1340);c.closePath();shape(c,'#e8f1f4',16);if(w>200)line(c,[[1420-w+70,430],[1420-w+70,700]],24)}}
// 8. 26.75-33 : les annonces
function s8(c,t){c.fillStyle='#3b4a78';c.fillRect(0,0,W,H);for(let i=0;i<30;i++)star(c,rnd(i)*W,rnd(i+40)*H,7,'rgba(255,255,255,.22)');
 rr(c,190,50,1540,1000,28,'#fff',14);c.save();c.beginPath();c.roundRect(197,57,1526,986,22);c.clip();c.fillStyle='#dfe6ee';c.fillRect(190,50,1540,84);for(const [i,k] of[C.red,C.yel,C.grn].entries())circ(c,244+i*46,92,14,k,5);rr(c,400,68,1000,50,25,'#fff',5);const q='travail facile bien payé svp'.slice(0,Math.floor(clamp((t-26.9)/1.15)*28));txt(c,q+(Math.floor(t*4)%2?'|':''),430,95,34,'#445',{a:'left',f:'B7'});
 const sl=seg(t,30.35,30.75);const card=(x,a,ti,su,f)=>{const p=pop(t,a,.32);if(p)G(c,x,470,p,0,()=>{rr(c,-560,-270,1120,560,26,'#f4f7fb',11);c.save();c.beginPath();c.roundRect(-532,-242,430,504,18);c.clip();f();c.restore();c.beginPath();c.roundRect(-532,-242,430,504,18);shape(c,null,9);txt(c,ti,-68,-120,53,K,{a:'left'});txt(c,su,-64,-40,42,'#556',{a:'left',f:'B7'})})};
 if(sl<1)G(c,-sl*1700,0,1,0,()=>card(960,28.35,'Vendeur de parapluies','Sahara · en extérieur',()=>{c.fillStyle='#ffd98a';c.fillRect(-540,-250,450,520);circ(c,-190,-160,46,'#ff9f2e',8);c.beginPath();c.moveTo(-540,130);c.quadraticCurveTo(-400,40,-260,130);c.quadraticCurveTo(-180,170,-90,110);c.lineTo(-90,270);c.lineTo(-540,270);c.closePath();shape(c,'#e9b04f',8);
   man(c,{x:-330,y:110,s:.62,t,scarf:null,mouth:'flat',look:[Math.sin(t*3),0],hands:[[-50,110],[56,-20]],top:sh=>{const x=sh[0]+58;line(c,[[x,sh[1]+20],[x,-330]],10,'#7a4a26');c.beginPath();c.moveTo(x-150,-310);c.quadraticCurveTo(x,-460,x+150,-310);c.quadraticCurveTo(x+75,-345,x,-310);c.quadraticCurveTo(x-75,-345,x-150,-310);shape(c,'#4aa3df',11)}});for(let i=0;i<3;i++){const p=(t*.8+i*.33)%1;ell(c,-300+i*14,-90+p*90,4,7,'#4aa3df',0)}}));
 if(sl<1&&t>29.3)G(c,-sl*1700,0,1,0,()=>{rr(c,900,520,330,74,37,'#d9f0ff',7);txt(c,'0 client / jour',1065,560,40,'#246')});
 if(sl>0)G(c,(1-sl)*1700,0,1,0,()=>{card(960,30.2,'Stagiaire','15 ans d’expérience min.',()=>{c.fillStyle='#cfe5d6';c.fillRect(-540,-250,450,520);c.fillStyle='#a8c7b2';c.fillRect(-540,190,450,90);
   man(c,{x:-330,y:80,s:.72,t,scarf:null,lean:.18,mouth:'flat',squint:.5,brow:[-.4,-.4],feet:[[-28,168],[34,168]],hands:[[-40,110],[92,96]],held:sh=>line(c,[[sh[0]+92,sh[1]+110],[sh[0]+96,168]],12,'#7a4a26'),top:(sh,hd)=>{c.beginPath();c.moveTo(hd[0]-46,hd[1]+58);c.quadraticCurveTo(hd[0]-34,hd[1]+190,hd[0]+14,hd[1]+206);c.quadraticCurveTo(hd[0]+64,hd[1]+170,hd[0]+58,hd[1]+52);c.quadraticCurveTo(hd[0]+4,hd[1]+92,hd[0]-46,hd[1]+58);shape(c,'#e6e9ee',9)}});G(c,-190,-190,1,.1,()=>{rr(c,-74,-30,148,60,8,C.yel,7);txt(c,'STAGE',0,3,34)})});if(t>31.9){const p=pop(t,31.9,.3);G(c,1080,560,p,0,()=>{rr(c,-170,-37,340,74,37,'#ffe0dc',7);txt(c,'non rémunéré',0,3,40,C.red)})}});
 c.restore();man(c,{x:1640,y:1010,s:1.25,t,mouth:t>28.4?'wave':'flat',look:[-1,-.4],brow:[-.3,-.6],browUp:t>28.4?8:0,feet:[[-30,170],[30,170]],hands:[[-90,60],[50,120]]})}
// 9. 33-38.3 : l'annonce
function s9(c,t){c.fillStyle='#1c2447';c.fillRect(0,0,W,H);for(let i=0;i<16;i++){c.save();c.translate(960,460);c.rotate(i*Math.PI/8+t*.12);c.fillStyle='rgba(255,210,31,.13)';c.beginPath();c.moveTo(0,0);c.lineTo(-120,-1300);c.lineTo(120,-1300);c.fill();c.restore()}
 const p=seg(t,33.0,33.5),b=t>33.5?1+.05*Math.exp(-(t-33.5)*8)*Math.cos((t-33.5)*30):1;cam(c,960,540,lerp(1,1.09,seg(t,33.5,38.3)),()=>G(c,960,lerp(-600,470,p),b,lerp(-.5,-.025,p),()=>{rr(c,-590,-350,1180,700,10,'#fffbe9',14);line(c,[[-540,-300],[540,-300]],5,'#cdbf95');line(c,[[-540,300],[540,300]],5,'#cdbf95');circ(c,0,-338,20,C.red,8);
 const L=(s,y,z,col,times)=>{const ws=s.split(' ');c.font=z+'px B8';const sp=z*.27,w=ws.map(x=>c.measureText(x).width),tot=w.reduce((a,b)=>a+b)+sp*(ws.length-1);let x=-tot/2;ws.forEach((v,i)=>{const q=pop(t,times[i]-.05,.22);if(q)G(c,x+w[i]/2,y,q,0,()=>txt(c,v,0,0,z,col));x+=w[i]+sp})};
 L('CHERCHE PERSONNE',-205,112,K,[34.36,34.76]);L('pour ne rien faire',-85,92,K,[35.18,35.44,35.56,35.8]);L('10 000 € / jour',85,150,C.grn,[36.5,36.8,36.98,37.16,37.36]);const q=seg(t,37.5,37.8);c.globalAlpha=q;txt(c,'Sérieux s’abstenir de bouger.',0,235,46,'#8a7b52',{f:'B7'});c.globalAlpha=1}))}
// 10. 38.3-41.2 : relire, chercher le piege
function s10(c,t){c.fillStyle='#f0c08e';c.fillRect(0,0,W,H);for(let i=0;i<13;i++){c.fillStyle='rgba(200,130,80,.16)';c.fillRect(i*160,0,58,H)}
 const lo=t>39.85,sc=lo?Math.sin(t*3)*.4:((t*3.6)%1)*2-1;man(c,{x:960,y:1010,s:2.5,t,mouth:lo?'flat':'o',look:[sc,.55],brow:lo?[.5,.5]:[-.2,-.2],browUp:lo?-2:8,squint:lo?.35:0,blink:false,hands:[[-110,70],[110,70]]});
 G(c,960,lerp(880,860,Math.sin(t*2)*.5+.5),1,-.02,()=>{rr(c,-420,-110,840,420,8,'#fffbe9',14);txt(c,'10 000 € / jour',0,-40,84,C.grn)});
 [38.6,38.93,39.2].forEach((a,i)=>{const p=pop(t,a,.25)*(1-seg(t,39.75,39.95));if(p>0)G(c,[380,1540,420][i],[300,360,600][i],p,[-.15,.12,.08][i],()=>txt(c,(i+1)+' fois',0,0,120,C.yel,{st:K,w:26}))});
 const m_=pop(t,39.9,.35);if(m_)G(c,960+78+Math.sin(t*3)*26,430+Math.cos(t*2.3)*12,m_,0,()=>{line(c,[[130,130],[290,300]],44);line(c,[[140,140],[285,295]],22,'#b9763f');circ(c,0,0,180,'#eafaff',26);ell(c,Math.sin(t*5)*40,14,62,66,K);circ(c,Math.sin(t*5)*40+22,-10,18,'#fff',0);line(c,[[-92,-96],[92,-74]],20);c.globalAlpha=.6;c.beginPath();c.arc(0,0,140,3.6,4.4);st(c,14,'#fff');c.stroke();c.globalAlpha=1})}
// 11. 41.2-44.45 : duel
function desert(c,t){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#ff8a3c');g.addColorStop(.6,'#ffc95e');g.addColorStop(1,'#e8903f');c.fillStyle=g;c.fillRect(0,0,W,H);circ(c,960,500,210,'#ffe9a0',0)}
function s11(c,t){if(t<42.7){desert(c,t);cam(c,960,540,lerp(1,1.1,seg(t,41.2,42.7)),()=>{G(c,960,560,3.7,0,()=>{circ(c,0,0,80,'#fff',10);face(c,{t,mouth:'flat',look:[.25,0],squint:lerp(.2,.75,seg(t,41.4,42.3)),brow:[.75,.75],browUp:-10,blink:false})})})}
 else if(t<43.55){desert(c,t);cam(c,960,540,lerp(1,1.12,seg(t,42.7,43.55)),()=>mustard(c,960,985,4.1,{eyes:1,squint:lerp(.1,.8,seg(t,42.8,43.4)),lx:-2}))}
 else{desert(c,t);c.fillStyle='#c97a35';c.fillRect(0,720,W,400);line(c,[[0,720],[W,720]],10);shadow(c,420,872,130);shadow(c,1500,872,120);man(c,{x:420,y:700,t,mouth:'flat',squint:.6,look:[1,0],brow:[.7,.7],browUp:-8,wind:1.4,hands:[[-70,80],[72,88]],blink:false});mustard(c,1500,872,1.45,{eyes:1,squint:.6,lx:-6});
  const u=(t-43.5)/1.05;G(c,lerp(-80,2000,u),810-Math.abs(Math.sin(u*9))*90,1,u*14,()=>{for(let i=0;i<6;i++){c.save();c.rotate(i);ell(c,0,0,56,30,null,7,'#8a5a2b');c.restore()}})}
 const b=seg(t,41.2,41.45)*130;c.fillStyle='#111';c.fillRect(0,0,W,b);c.fillRect(0,H-b,W,b)}
// 12. 44.45-46.84 : l'appel
function s12(c,t){const z=seg(t,44.45,46.6);cam(c,lerp(900,850,z),lerp(520,430,z),lerp(1.15,1.6,z),()=>{appart(c,t,{perso:{mouth:t>45.35?'smile':'flat',look:[-.3,-.2],browUp:8,tilt:.08,hands:[[-50,110],[94,-52]],elb:[1,-1],top:(sh,hd)=>G(c,hd[0]+92,hd[1]+16,.27,.12,()=>phone(c,0,0,1,0))}});
 for(let i=0;i<3;i++){const p=((t-44.9)*1.1+i/3)%1;if(t>44.9){c.globalAlpha=1-p;c.beginPath();c.arc(905,430,50+p*110,-.9,.9);st(c,11,C.red);c.stroke();c.globalAlpha=1}}});
 const f=seg(t,46.2,46.75);if(f>0){c.beginPath();c.rect(0,0,W,H);{const R=lerp(1250,0,f);c.moveTo(1010+R,480);c.arc(1010,480,R,0,Math.PI*2);c.closePath()};c.fillStyle=K;c.fill('evenodd')}}
const S=[[0,s1],[5.1,s2],[8.35,s3],[10.55,s4],[14.6,s5],[16.7,rew],[17.75,s6],[21.6,s7],[26.75,s8],[33,s9],[38.3,s10],[41.2,s11],[44.45,s12]];
function scene(c,t,raw){let k=0;S.forEach((s,i)=>{if(t>=s[0])k=i});c.save();S[k][1](c,t);c.restore();
 if(raw)return;// rideau couleur aux changements de lieu
 for(const [a,col] of[[5.1,C.yel],[8.35,C.red],[26.75,C.yel],[33,C.teal]]){const p=(t-a+.16)/.36;if(p>0&&p<1){const x=lerp(-2700,2700,p);poly(c,[[x-300,-20],[x+2150,-20],[x+1850,1100],[x-600,1100]],col,18)}}}
module.exports={scene,fin:46.836};
