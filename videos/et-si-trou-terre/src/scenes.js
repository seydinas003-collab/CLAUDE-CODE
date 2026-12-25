let B,TM,TX,DUR,grain;
// v = vitesses affichées : départ, 10 s, 1 min, 5 min, avant le centre, centre
const TXT={fr:{sep:' ',u:'KM/H',v:[0,350,2100,10300,27000,28000],s10:'10 SECONDES',s60:'1 MINUTE',s5:'5 MINUTES',s21:'21 MINUTES',s42:'42 MINUTES',air:'SANS AIR',rec:'RECORD HUMAIN',dep:'12 262 M',core:'CENTRE DE LA TERRE',g:'GRAVITÉ : ',end:"L'AUTRE BOUT DU MONDE",miss:'RATÉ !',lap:'PASSAGE N° ',ever:'POUR TOUJOURS',sub:"S'ABONNER",subd:'ABONNÉ ✓'},
en:{sep:',',u:'MPH',v:[0,220,1300,6400,16800,17000],s10:'10 SECONDS',s60:'1 MINUTE',s5:'5 MINUTES',s21:'21 MINUTES',s42:'42 MINUTES',air:'NO AIR',rec:'HUMAN RECORD',dep:'7.6 MILES',core:'CENTER OF THE EARTH',g:'GRAVITY: ',end:'OTHER SIDE OF THE WORLD',miss:'MISSED!',lap:'LAP ',ever:'FOREVER',sub:'SUBSCRIBE',subd:'SUBSCRIBED ✓'},
de:{sep:'.',u:'KM/H',v:[0,350,2100,10300,27000,28000],s10:'10 SEKUNDEN',s60:'1 MINUTE',s5:'5 MINUTEN',s21:'21 MINUTEN',s42:'42 MINUTEN',air:'OHNE LUFT',rec:'MENSCHLICHER REKORD',dep:'12.262 M',core:'MITTELPUNKT DER ERDE',g:'SCHWERKRAFT: ',end:'AM ANDEREN ENDE DER WELT',miss:'DANEBEN!',lap:'RUNDE ',ever:'FÜR IMMER',sub:'ABONNIEREN',subd:'ABONNIERT ✓'}};
const num=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,TX.sep);const SOL='#7bc96f',LT='#f4efff';
// Iffy en chute : p = panique 0..1
function faller(x,y,s,rot,e={},p=1,o={},col){const f=k=>sin(T*17+k)*28*p;
 man({x,y,s,rot,lean:sin(T*3)*.08,hl:[-140,-235+f(0)],hr:[140,-235+f(2)],fl:[-85+f(1)*.7,150+f(3)*.6],fr:[85+f(4)*.7,150+f(5)*.6],...o},{mouth:'shout',mo:.5+.5*sin(T*20)*p,brow:-.9,bup:-10,pr:.2,open:1.2,sway:sin(T*14)*p,...e},col)}
// puits vu en coupe : off = défilement (px, croissant = on descend)
function tunnel(off,air,w1,w2,dec,sp=0){c.fillStyle=air;c.fillRect(-300,-300,1700,2600);
 if(sp)for(let i=0;i<16;i++){const x=230+rnd(i)*620,y=((rnd(i+9)*2600-off*1.6)%2600+2600)%2600-300;c.globalAlpha=.35*sp;line([[x,y],[x,y+170+260*sp]],7,'#fff',0);c.globalAlpha=1}
 const st=150,i0=Math.floor((off-300)/st),n=18;
 for(const s of[-1,1]){const X=i=>s<0?95+rnd(i*1.7)*85:985-rnd(i*2.3+5)*85,E=s<0?-300:1400;
  const p=[];for(let i=i0;i<=i0+n;i++)p.push([X(i),i*st-off]);
  c.beginPath();c.moveTo(E,p[0][1]);p.forEach(q=>c.lineTo(...q));c.lineTo(E,p.at(-1)[1]);c.closePath();c.fillStyle=w1;c.fill();line(p,11,INK,1.5);
  for(let i=i0;i<i0+n;i++){const y=i*st-off+70,x=s<0?10+rnd(i*3.1)*60:1070-rnd(i*4.1)*60;if(dec&&i%4==0)dec(x,y,i,s);else ell(x,y,20+rnd(i)*22,14+rnd(i+2)*14,w2,6)}}}
// planète en coupe
function earth(x,y,r){ell(x,y,r*1.09,r*1.09,'#7fd0ff33',0);ell(x,y,r,r,'#3f8fe0',11);
 blob([[x-r*.95,y-r*.1],[x-r*.75,y-r*.62],[x-r*.3,y-r*.93],[x-r*.42,y-r*.4],[x-r*.72,y+r*.02]],SOL,8);blob([[x+r*.93,y+r*.12],[x+r*.72,y+r*.62],[x+r*.32,y+r*.9],[x+r*.5,y+r*.35]],SOL,8);
 ell(x,y,r*.8,r*.8,'#d9583b',8);ell(x,y,r*.54,r*.54,'#ff9a3c',8);ell(x,y,r*.27,r*.27,'#ffe98a',8);
 const w=r*.17;c.fillStyle='#241a38';c.fillRect(x-w,y-r*1.02,w*2,r*2.04);for(const s of[-1,1])line([[x+s*w,y-r],[x+s*w,y],[x+s*w,y+r]],8)}
function space(){c.fillStyle='#1b1838';c.fillRect(-300,-300,1700,2600);for(let i=0;i<46;i++){c.globalAlpha=.4+.6*Math.abs(sin(T*1.5+i));ell(rnd(i)*1080,rnd(i+50)*1920,3+rnd(i+7)*5,3+rnd(i+7)*5,'#fff6d6',0)}c.globalAlpha=1}
const PX=540,PY=950,PR=385;
// compteur de vitesse + mini-Terre avec la position dans le trou (q : 0 = départ, 1 = arrivée)
function hud(q,v,col='#fff'){at(905,590,1,0,()=>{ell(0,0,112,112,'#1b1838',10);earth(0,0,88);ell(0,mix(-92,92,q),17+3*sin(T*12),17+3*sin(T*12),'#ff2a5c',7)});
 at(290,590,1,-.03,()=>{rbox(-190,-68,380,136,30,'#2b2440',10);text(num(v),0,-12,88,col,null);text(TX.u,0,45,36,'#cfc8e6',null)})}
const deg=(s,x,y,t0,t)=>{const k=back(p01(t,t0,.3));if(k)at(x,y,k*(1+.03*sin(t*18)),-.05,()=>text(s,0,0,170,'#ffe14d'))};
const sheep=(x,y,s,e=0)=>at(x,y,s,0,()=>{for(const q of[-45,-18,22,48])line([[q,30],[q,88]],11);blob([[-85,0],[-72,-48],[-25,-66],[25,-66],[72,-44],[86,5],[52,46],[0,52],[-52,46]],'#fff',9);const h=sin(T*5)*3;ell(-92,-18+h,38,33,'#3a2d52',8);for(const u of[-1,1]){ell(-96+u*15,-26+h,10+e*3,12+e*4,'#fff',4);ell(-100+u*15,-20+h,4,5,INK,0)}});
const finger=(x,y,s)=>at(x,y,s,-.25,()=>poly([[0,0],[0,92],[24,72],[42,108],[62,98],[45,64],[76,62]],'#fff',8));
function hookPose(k){ // k = 0 : apogée au-dessus du trou
 const y=mix(400,2300,k*k);space();earth(PX,PY,PR);if(y<1650){c.save();if(y>560){c.beginPath();c.rect(PX-PR*.17+5,0,PR*.34-10,1920);c.clip()}faller(PX,y,mix(.86,.4,clamp((y-400)/230)),0,{},1,{},LT);c.restore()}}
const S=[
['hook',t=>{const z=1+.55*io(p01(t,0,2.9));c.save();c.translate(540,820);c.scale(z,z);c.translate(-540,-820);hookPose(p01(t,.12,3.1));c.restore()}],
['s10',(t,G)=>{const off=245*G*G;tunnel(off,'#e9c48f','#8a5a36','#a87446',(x,y,i,s)=>{if(i%8==0){const X=x+(s<0?35:-35);ell(X,y,48,40,'#4a2f1c',8);ell(X,y+6,28,26,'#6d6480',7);for(const u of[-1,1])ell(X+u*10,y,7,9,'#fff',3);ell(X,y+14,7,5,'#ff8fa8',0)}else line([[x-26,y],[x-8,y-14],[x+10,y+8],[x+28,y-6]],13,'#ff9fb0')},.3+.5*p01(G,0,4));
 faller(540+sin(t*2.3)*40,1090,.95,sin(t*2)*.2);const k=p01(t,B.s10,B.v350+.5-B.s10);hud(.004,TX.v[1]*k,k>=1?'#ffe14d':'#fff');
 const a=back(p01(t,B.air+.1,.3));if(a&&t<B.files+.3)at(270,960,a,-.08,()=>{rbox(-150,-55,300,110,26,'#ff5470',9);fit(TX.air,0,4,78,270)})}],
['s60',(t,G)=>{tunnel(G*1500,'#aeb4c8','#5d6480','#7b83a3',null,.6);
 // le forage de Kola, dépassé
 const k=(t-B.kola-.15)/1.9,y=mix(2300,-900,k);if(k>0&&k<1.2){box(790,y-2400,64,2400,'#d8d2c2',9);poly([[765,y],[879,y],[822,y+120]],'#ffcf3f',10);line([[775,y+22],[866,y+42]],8)}
 const q=back(p01(t,B.kola+.4,.3));
 faller(540,1090,.95,-.15+sin(t*2)*.15,{px:k>0&&k<1?.7:0,mouth:k>.2&&k<1?'o':'shout'});hud(.006,mix(TX.v[1],TX.v[2],p01(G,0,3)));
 if(q)at(540,345,q,-.04,()=>{rbox(-330,-100,660,200,20,'#fff6d6',10);fit(TX.rec,0,-45,82,600,'#e0304a',null);fit(TX.dep,0,42,112,600,INK,null)})}],
['s5',(t,G)=>{const r=t>B.roche;tunnel(G*1700,r?'#ffb066':'#ffc58a',r?'#d1432a':'#c2543a','#ff8a3c',(x,y)=>ell(x,y,46+6*sin(t*8+x),36,'#ffe14d',8),.8);
 for(let i=0;i<7;i++){const k=(t*.9+i/7)%1;c.globalAlpha=1-k;ell(180+rnd(i)*720,1500-k*1200,13*(1-k)+4,20*(1-k)+4,'#ffe98a',5);c.globalAlpha=1}
 faller(540+sin(t*31)*4,1090,.95,sin(t*2.4)*.2,{skin:r?'#ff9d8a':'#ffd9c8',red:r?.7:0});
 for(let i=0;i<4;i++){const k=(t*2+i/4)%1;ell(540+(i%2?1:-1)*(130+k*70),850-k*230,11,17,'#6fc6ff',6)}
 hud(.035,mix(TX.v[2],TX.v[3],p01(G,0,3)));deg(num(1500)+' °C',540,340,B.temp,t)}],
['centre',(t,G)=>{if(t<B.zero){rays(540,1000,'#ffd23f','#ffe98a',18,1.6);streaks(G*1900);faller(540,1090,.95,sin(t*3)*.25,{skin:'#ff9d8a',red:.8,open:1.3,pr:.15});hud(mix(.42,.5,p01(G,0,1.5)),mix(TX.v[4],TX.v[5],p01(G,0,3)));if(t>B.core&&t<B.deg5)at(540,330,back(p01(t,B.core,.3)),-.03,()=>fit(TX.core,0,0,130,900,'#fff'));deg(num(5000)+' °C',540,330,B.deg5,t)}
 else{const q=t-B.zero,d=q*22;rays(540,900,'#8f7bff','#a593ff',14,.12); // ralenti, tout flotte
  man({x:540,y:1080-d*.6,s:1,rot:.25+q*.16,hl:[-165,-150+sin(t*2)*12],hr:[165,-150-sin(t*2)*12],fl:[-95,150],fr:[95,150]},{cap:0,mouth:'smile',mo:.7,brow:-.5,bup:-8,pr:.4});
  for(const[x,y,r,f]of[[210,800,1,()=>{rbox(-30,-50,60,100,14,'#444a63',7);rbox(-21,-38,42,64,4,'#8fd3ff',4)}],[880,980,-1,()=>blob([[-40,24],[0,-40],[42,22],[0,16]],'#ffb52e',7)],[220,1220,.7,()=>{ell(0,0,36,36,'#ff8fa8',8);ell(0,0,12,12,'#8f7bff',7)}],[840,1230,-.6,()=>star(0,0,38,'#ffe14d')]])at(x+sin(t+x)*14,y-d,1.15,q*r,f);
  at(760,620-d*1.6,.9,.3+q*.5,()=>{blob([[-92,46],[-60,-6],[-4,-58],[70,-68],[128,-20],[146,40],[112,30],[86,0],[94,48],[0,22]],'#3f6fd8',10);ell(146,54,24,24,'#fff',8);blob([[-100,40],[-50,12],[0,4],[50,12],[100,40],[96,62],[0,28],[-96,62]],'#fff',9)});
  const g=back(p01(t,B.zero+.72,.3));if(g)at(540,345,g,-.04,()=>fit(TX.g+(t>B.nul?'0':'...'),0,0,170,900,t>B.nul?'#ffe14d':'#fff'))}}],
['sauf',(t,G)=>{tunnel(G*3130,'#ffdf7a','#ff9a3c','#ffd23f',null,1);const h=sin(t*50)*7;
 for(let i=0;i<7;i++)line([[300+i*80,1330-Math.abs(i-3)*55],[290+i*82,1060-Math.abs(i-3)*70]],9,'#fff',4);
 faller(540+h,1110,1,.05+sin(t*40)*.03,{open:1.35,pr:.12});
 hud(mix(.5,.56,p01(G,0,4)),mix(TX.v[4],TX.v[5],p01(t,B.vite,1)),'#ffe14d');const k=back(p01(t,B.v28,.25));if(k)at(540+h,330,k,-.05,()=>fit(num(TX.v[5])+' '+TX.u,0,0,185,900,'#ff4040','#fff'))}],
['monte',(t,G)=>{const k=clamp(G/(B.s42-B.monte)),off=-3600*(k-k*k*.46),f=k<.45;tunnel(off,f?'#ffc58a':'#aeb4c8',f?'#c2543a':'#5d6480',f?'#ff8a3c':'#7b83a3',null,.8*(1-k));
 const r=io(p01(G,.15,.8));for(let i=0;i<3;i++){const y=1200-((t*(1.6-k)+i/3)%1)*330;c.globalAlpha=.8;for(const X of[270,810])line([[X-45,y+40],[X,y],[X+45,y+40]],16,'#fff');c.globalAlpha=1}
 faller(540,mix(860,1090,r),.95,PI*(1-r),{mouth:k>.6?'flat':'o',mo:.5,py:-.6,brow:-.5},1-k*.8);hud(mix(.62,.985,out(k)),mix(TX.v[4],TX.v[1],k))}],
['s42',t=>{const fall=t>B.rate,q=t-B.rate;c.fillStyle='#2f3a86';c.fillRect(-300,-300,1700,2600);for(let i=0;i<16;i++)star(rnd(i)*1080,330+rnd(i+30)*380,10+rnd(i+4)*9,'#fff2a8',i,5,0);ell(160,520,75,75,'#fff6d6',9);
 blob([[-200,1010],[-100,860],[120,790],[330,880],[500,1010]],'#4c9a57',9);blob([[600,1010],[800,850],[1000,800],[1300,1010]],'#4c9a57',9);
 c.fillStyle='#8a5a36';c.fillRect(-300,1000,1700,1400);c.fillStyle='#4a2f1c';c.fillRect(330,985,420,1400);for(let i=0;i<14;i++)ell(i%2?60+rnd(i)*200:830+rnd(i)*200,1100+i*62,26,18,'#a87446',6);
 for(const[a,b,e]of[[-300,330,330],[750,1400,750]]){c.fillStyle=SOL;c.fillRect(a,990,b-a,60);line([[a,990],[(a+b)/2,988],[b,990]],10);line([[e,990],[e,1500],[e,2300]],11)}
 const reach=io(p01(t,B.main+.1,.9));let y=mix(1900,1175,out(p01(t,B.s42,1.9)))+sin(t*3)*4-reach*8;if(fall)y+=q*q*2600;
 sheep(925,905,1.15,reach);const ex=fall?{mouth:'shout',mo:1,brow:-1,open:1.3,pr:.13}:reach>.1?{mouth:'grin',px:.8,py:.3,pr:.3,brow:.5}:{mouth:'smile',mo:1,px:sin(t*3)*.6,pr:.4,brow:-.5};
 man({x:mix(540,556,reach),y,s:1,lean:fall?0:reach*.12,hl:fall?[-140,-270]:[-90,-60],hr:fall?[130,-280+sin(t*30)*20]:[mix(90,185,reach),mix(-40,-172+sin(t*24)*5,reach)],fl:[-50,185],fr:[50,185]},ex,LT);
 if(t<B.main){at(540,330,back(p01(t,B.s42,.25)),-.04,()=>text(TX.s42,0,0,175,'#ffe14d'));const k=back(p01(t,B.tete+1.5,.3));if(k)at(540,560,k,-.04,()=>{rbox(-290,-70,580,140,26,'#fff',10);fit(TX.end,0,4,90,520,INK,null)})}
 if(!fall&&reach>.6)for(let i=0;i<4;i++){const a=i*PI/4+PI*1.1;line([[748+cos(a)*50,975+sin(a)*50],[748+cos(a)*85,975+sin(a)*85]],10,'#ffe14d')}
 if(fall)at(540,520,back(p01(t,B.rate,.2)),-.1+sin(t*40)*.02,()=>fit(TX.miss,0,0,300,900,'#ff4040','#fff'))}],
['retombe',t=>{space();earth(PX,PY,PR);const ts=[B.retombe,B.enc1,B.enc2,B.touj,B.cta];let i=0;while(i<3&&t>=ts[i+1])i++;
 let ph=0;for(let j=0;j<=i;j++)ph+=(Math.min(t,ts[j+1])-ts[j])*[1.05,1.6,2,2.6][j];const Y=p=>PY-cos(p*PI)*430;
 for(let j=4;j>0;j--){c.globalAlpha=.4-j*.08;faller(PX,Y(ph-j*.035),.36,0,{},1,{},LT)}c.globalAlpha=1;faller(PX,Y(ph),.4,0,{},1,{},LT);
 at(540,350,1+.35*(1-out(p01(t,ts[i],.25))),-.04,()=>text(i==3?TX.ever:TX.lap+(i+2),0,0,150,'#ffe14d'))}],
['cta',t=>{hookPose((1-p01(t,B.cta,DUR-B.cta))*.72); // remonte jusqu'à l'apogée = 1re image de la boucle
 const ck=B.sub+.63,cl=t>ck+.1,a=back(p01(t,B.cta+.2,.3))*(1-p01(t,B.loop-.03,.25)),pr=1-.12*sin(p01(t,ck,.2)*PI);if(a>0)at(540,1010,a*pr,-.03,()=>{rbox(-262,-78,540,180,50,INK,0);rbox(-270,-90,540,180,50,cl?SOL:'#ff3b5c',11);fit(cl?TX.subd:TX.sub,0,4,125,470);
  const m=out(p01(t,B.sub+.08,.45));finger(mix(620,170,m),mix(520,35,m)-(t>ck&&!cl?14:0),1.35)});
 if(cl)for(let i=0;i<10;i++){const q=p01(t,ck+.1,.8),g=i*PI/5;if(q<1)star(540+cos(g)*(180+280*out(q)),1010+sin(g)*(80+240*out(q)),32*(1-q)+4,['#ffe14d','#ff5470','#fff'][i%3],q*4+i,5,6)}}]];
function streaks(off){for(let i=0;i<14;i++){const x=rnd(i)*1080,y=((rnd(i+9)*2600-off)%2600+2600)%2600-300;c.globalAlpha=.7;line([[x,y],[x,y+300]],9,'#fff',0);c.globalAlpha=1}}
function badge(t){for(const[k,s,e]of[['s10',TX.s10,B.s60],['s60',TX.s60,B.kola+.35],['s5',TX.s5,B.temp-.08],['centre',TX.s21,B.core]])if(t>=B[k]&&t<e){const q=t-B[k];at(540,340,back(p01(q,0,.22))*mix(1.35,1,io(p01(q,.5,.3))),-.04,()=>{c.font='132px Bangers';const w=c.measureText(s).width+90;rbox(-w/2+8,-74,w,164,30,INK,0);rbox(-w/2,-84,w,164,30,'#ffcf3f',10);text(s,0,2,132)})}}
function captions(t){const C=TM.caps;for(let i=0;i<C.length;i++){const g=C[i],a=g[0][1],z=i+1<C.length?Math.min(g.at(-1)[2]+.25,C[i+1][0][1]):99;if(t<a||t>=z)continue;const ws=g.map(w=>w[0].toUpperCase());let sz=132,sp=30;const m=()=>{c.font=sz+'px Bangers';return ws.reduce((s,w)=>s+c.measureText(w).width,0)+sp*(ws.length-1)};let tw=m();if(tw>840){sz*=840/tw;sp*=840/tw;tw=m()}
 const k=back(p01(t,a-.02,.14));at(520,1430,.8+.2*k,0,()=>{let x=-tw/2;g.forEach((w,j)=>{const on=t>=w[1]&&(j+1==g.length||t<g[j+1][1]);c.font=sz+'px Bangers';const m=c.measureText(ws[j]).width;text(ws[j],x+m/2,0,sz,on?'#ffe14d':'#fff',INK,.2);x+=m+sp})});break}}
function frame(t){T=t;boil=Math.floor(t*8);c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;let i=0;while(i+1<S.length&&t>=B[S[i+1][0]])i++;const n=S[i][0],k=t-B[n],calm=n=='hook'||n=='cta';
 const z=calm?1:1.02+.07*(1-out(clamp(k/.35)))+k*.006,sh=n=='sauf'?8:n=='s5'?3:0;c.save();c.translate(540+sin(t*61)*sh,900+cos(t*53)*sh);c.scale(z,z);c.translate(-540,-900);S[i][1](t,k);c.restore();
 if(i&&!calm&&k<.1){c.globalAlpha=.55*(1-k/.1);c.fillStyle='#fff';c.fillRect(0,0,W,Hh);c.globalAlpha=1}
 c.globalAlpha=.07;c.drawImage(grain,(boil%4)*-60,(boil%3)*-50);c.globalAlpha=1;badge(t);captions(t);c.globalAlpha=.75;text('@iffystix',520,1545,50,'#fff',INK,.14);c.globalAlpha=1}
async function init(l){TM=TIMING[l];TX=TXT[l];B=TM.b;DUR=TM.dur;const v=document.querySelector('canvas');v.width=W;v.height=Hh;c=v.getContext('2d');await document.fonts.load('80px Bangers');grain=document.createElement('canvas');grain.width=1400;grain.height=2200;const g=grain.getContext('2d');for(let i=0;i<26000;i++){g.fillStyle=rnd(i)>.5?'#000':'#fff';g.fillRect(rnd(i+.3)*1400,rnd(i+.7)*2200,2+rnd(i+.1)*5,2)}return DUR}
function jpg(t,q=.93){frame(t);return document.querySelector('canvas').toDataURL('image/jpeg',q)}
