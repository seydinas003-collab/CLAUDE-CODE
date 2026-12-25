let B,TM,TX,DUR,grain;const LT='#f4efff';
const TXT={fr:{day:'JOUR',dec:',',cute:'TROP MIGNON !',ko:'PERDU !',trap:'PIÈGE',hair:'1 CHEVEU',no:'NON !',hello:'ALLÔ ?',sub:"S'ABONNER",subd:'ABONNÉ ✓'},
en:{day:'DAY',dec:'.',cute:'SO CUTE!',ko:'YOU LOSE',trap:'DEATH TRAP',hair:'1 HAIR',no:'NOPE!',hello:'HELLO?',sub:'SUBSCRIBE',subd:'SUBSCRIBED ✓'},
de:{day:'TAG',dec:',',cute:'SO SÜSS!',ko:'VERLOREN',trap:'TODESFALLE',hair:'1 HAAR',no:'NEIN!',hello:'HALLO?',sub:'ABONNIEREN',subd:'ABONNIERT ✓'}};
// taille réelle : 1,80 m divisé par 2 chaque jour
const DAYS=[['d1',1,'90 CM','#ffcf3f'],['d4',4,'11 CM','#ffb52e'],['d7',7,'1.4 CM','#ff9a3c'],['d10',10,'1.8 MM','#ff7a4d'],['d14',14,'0.1 MM','#ff5f5f'],['d21',21,'0.0009 MM','#e0453f'],['d24',24,'0.0001 MM','#b81f3a'],['d34',34,'0.0000001 MM','#7a3fd0']];
const pop_=(t,a,d=.3)=>back(p01(t,a,d)),lab=(s,x,y,sz,mx,f='#fff',t0,t,o=INK)=>{const k=pop_(t,t0);if(k)at(x,y,k*(1+.025*sin(t*9)),-.04,()=>fit(s,0,0,sz,mx,f,o))};
// chambre à l'échelle normale ; h = taille d'Iffy (image de départ = image de fin)
function room(h,e={},hop=0){bg('#8fd0c4','#d99b6c');rbox(90,420,250,300,14,'#bfe6f7');line([[215,420],[215,720]],8);line([[90,570],[340,570]],8);
 rbox(760,470,250,720,10,'#a5643c');rbox(790,510,190,270,8,'#c07a4e',7);rbox(790,820,190,320,8,'#c07a4e',7);ell(800,800,16,16,'#ffcf3f',6);
 c.fillStyle='#fff6d6';rbox(395,430,60,760,6,'#fff6d6',8);for(let i=1;i<16;i++)line([[395,430+i*47],[395+(i%4?22:42),430+i*47]],6);
 shadow(590,1200,170*h+10);man({x:590,y:1195-200*1.18*h-hop,s:1.18*h,hl:[-110,-70+sin(T*8)*14],hr:[110,-70-sin(T*8)*14]},{mouth:'shout',mo:.6,brow:-.8,bup:-8,pr:.28,open:1.15,...e})}
function toddler(x,y,s){shadow(x,y+200*s,130*s,.2);man({x,y,s,hl:[-110,-60+sin(T*7)*30],hr:[110,-60-sin(T*7)*30],fl:[-50,185],fr:[50,185],r:122},{cap:0,skin:'#ffe0cf',mouth:'smile',mo:.8,pr:.5,brow:null});
 at(x,y-s*290,s,0,()=>{line([[0,-108],[14,-140],[-12,-150],[4,-170]],11,'#a8552e');ell(0,58,36,24,'#7ad0ff',7);ell(0,58,13,13,'#fff',6)})}
function cat(x,y,s,lick){at(x,y,s,sin(T*1.7)*.03,()=>{for(const q of[-1,1]){poly([[q*90,-215],[q*275,-370],[q*285,-110]],'#ff9a3c',13);poly([[q*150,-225],[q*245,-300],[q*250,-160]],'#ffc9d4',0)}
 ell(0,0,320,275,'#ff9a3c',13);for(const q of[-60,0,60])line([[q,-262],[q*.8,-175]],16,'#c2682a');
 for(const q of[-1,1]){ell(q*130,-35,82,88,'#d8f26a',11);ell(q*130+sin(T*2)*10,-15,lick?44:15,62,INK,0);ell(q*130-14,-50,13,18,'#fff',0);for(const w of[-1,0,1])line([[q*165,85+w*20],[q*390,70+w*52]],7)}
 ell(0,150,150,80,'#fff3e2',9);poly([[-30,88],[30,88],[0,120]],'#ff8fa8',8);line([[-70,158],[-30,176],[0,150],[30,176],[70,158]],10);
 if(lick){const u=sin(T*6)*60;blob([[-34+u*.2,170],[34+u*.2,170],[42+u,232],[u,262],[-42+u,232]],'#ff6f91',9);line([[u*.3,180],[u*.9,235]],6,'#c74b6b')}})}
function ant(x,y,s,o={}){at(x,y,s,o.rot||0,()=>{const w=sin(T*22)*14;for(const q of[-60,0,60])for(const v of[-1,1])line([[q*.5,20],[q*1.4+v*20,60+v*8],[q*1.7+v*34+w*v,150]],11,'#3a1d1d');
 ell(150,-10,105,78,'#8a2f2f',11);ell(20,5,66,50,'#a83a3a',11);ell(-100,-40,84,76,'#a83a3a',11);for(const q of[-1,1]){line([[-120+q*20,-108],[-150+q*34,-175],[-196+q*34,-190+sin(T*9+q)*12]],9,'#3a1d1d')}
 for(const q of[-1,1]){ell(-118+q*30,-52,23,27,'#fff',7);ell(-126+q*30,-48,9,11,INK,0)}line([[-160,-88],[-122,-72]],10);line([[-62,-88],[-100,-72]],10);line([[-172,-6],[-206,10],[-190,30]],11,'#3a1d1d');line([[-150,10],[-176,36],[-156,46]],11,'#3a1d1d')})}
const crumb=(x,y,s,r=0)=>at(x,y,s,r,()=>{blob([[-95,20],[-70,-60],[0,-88],[75,-62],[100,10],[60,70],[-50,74]],'#e9b872',11);for(let i=0;i<6;i++)ell(-50+i*21,-20+((i*37)%60)-20,8,6,'#c08a48',0)});
function mite(x,y,s){at(x,y,s,sin(T*2)*.03,()=>{for(const q of[-1,1])for(let i=0;i<4;i++){const w=sin(T*10+i*1.6+q)*20;line([[q*150,-40+i*70],[q*290,-110+i*80+w],[q*350,20+i*90+w]],26,'#8a6a4c');line([[q*150,-40+i*70],[q*290,-110+i*80+w],[q*350,20+i*90+w]],12,'#e6c9a0')}
 blob([[0,-260],[150,-200],[235,-40],[220,160],[100,270],[-100,270],[-220,160],[-235,-40],[-150,-200]],'#f0d6ae',14);for(const[a,b]of[[-120,40],[130,20],[-60,150],[70,160]])line([[a,b],[a*1.25,b-90]],7,'#8a6a4c');
 for(const q of[-1,1]){ell(q*70,-95,48,54,'#fff',9);ell(q*70,-75,15,18,INK,0);line([[q*120,-170],[q*38,-140]],13)}
 blob([[-110,5],[0,-15],[110,5],[80,95],[0,115],[-80,95]],'#5a1626',11);for(const q of[-1,0,1])poly([[q*55-22,2],[q*55+22,2],[q*55,46]],'#fff',5)})}
function bact(x,y,s,r,f,px,py){at(x,y,s,r,()=>{for(const q of[-1,1])line([[0,q*150],[24*sin(T*9+q),q*200],[-24*sin(T*9+q),q*250],[20*sin(T*9+q),q*300]],10,INK);rbox(-85,-165,170,330,85,f,12);for(let i=0;i<5;i++)ell(-45+((i*53)%90),80+((i*31)%60),8,8,'#ffffff88',0);
 at(0,-40,1,-r,()=>{ell(0,0,64,66,'#fff',10);ell(px*26,py*26,27,29,INK,0);ell(px*26+9,py*26-10,8,8,'#fff',0)});at(0,50,1,-r,()=>line([[-26,0],[0,8],[26,0]],8))})}
function virus(x,y,s,m){at(x,y,s,sin(T*2)*.06,()=>{for(let i=0;i<14;i++){const k=i*PI/7+.1;line([[cos(k)*170,sin(k)*170],[cos(k)*225,sin(k)*225]],14);ell(cos(k)*238,sin(k)*238,27,27,'#ff5470',8)}ell(0,0,185,185,'#a6d84a',13);for(const[a,b]of[[-90,95],[100,85],[10,-130]])ell(a,b,20,16,'#7fb02c',0);
 for(const q of[-1,1]){ell(q*62,-30,42,46,'#fff',8);ell(q*62-14,-24,15,17,INK,0);line([[q*105,-100],[q*28,-78]],11)}if(m)blob([[-80,45],[0,35],[80,45],[50,105],[0,118],[-50,105]],'#5a1626',9);else line([[-60,60],[0,88],[62,52]],10)})}
function atomBg(){c.fillStyle='#160f2e';c.fillRect(-300,-300,1700,2600);for(let i=0;i<34;i++){c.globalAlpha=.25+.45*Math.abs(sin(T*2+i));ell(rnd(i)*1080+sin(T+i)*12,rnd(i+50)*1920,3+rnd(i+7)*6,3+rnd(i+7)*6,'#a593ff',0)}c.globalAlpha=1}
function atom(x,y,s){at(x,y,s,0,()=>{for(let i=0;i<3;i++){const r=i*PI/3+T*.2;ell(0,0,270,95,null,8,'#7ad0ff',r);const k=T*(4+i)+i*2,u=cos(k)*270,v=sin(k)*95;ell(u*cos(r)-v*sin(r),u*sin(r)+v*cos(r),23,23,'#ffe14d',8)}
 for(const[a,b,f]of[[-26,-18,'#ff5470'],[26,-20,'#5b8def'],[0,26,'#ff5470'],[-32,20,'#5b8def'],[32,20,'#ff5470'],[0,-4,'#5b8def']])ell(a,b,31,31,f,8)})}
const S=[
['hook',t=>{let h=1;for(const k of['h1','h2','h3'])h*=1-.42*back(p01(t,B[k],.22));room(h,{sway:sin(t*3)*.4});
 for(const k of['h1','h2','h3']){const q=p01(t,B[k],.45);if(q>0&&q<1)for(let i=0;i<10;i++){const a=i*PI/5;line([[590+cos(a)*(120+200*q),930+sin(a)*(150+220*q)],[590+cos(a)*(150+250*q),930+sin(a)*(180+270*q)]],10*(1-q)+2,'#fff')}}}],
['d1',(t,G)=>{bg('#ffd98a','#e8a95c');rbox(640,330,560,860,10,'#a5643c');rbox(690,380,460,330,8,'#c07a4e',8);ell(705,790,34,34,'#ffcf3f',9);
 for(let i=0;i<3;i++)rbox(70+i*88,1100-(i%2)*80,80,90,8,['#ff6b6b','#7ad0ff','#7bc96f'][i],8);
 const j=Math.abs(sin(t*6))*34,cu=t>B.cute;toddler(760,1090,.62);shadow(420,1212,90);man({x:420,y:1090-(cu?0:j),s:.62,hl:[-100,-40],hr:cu?[100,-30]:[140,-250],fl:[-48,190],fr:[48,190]},cu?{mouth:'flat',px:.9,brow:.7,lid:.35}:{mouth:'o',mo:.6,py:-.5,px:.4,brow:-.5});
 lab(TX.cute,540,640,130,620,'#ff5470',B.cute,t,'#fff');if(cu)for(let i=0;i<6;i++){const k=(t*.8+i/6)%1;c.globalAlpha=1-k;at(760+(rnd(i)-.5)*260,880-k*260,.5+k*.4,0,()=>blob([[0,46],[-52,-6],[-40,-46],[0,-24],[40,-46],[52,-6]],'#ff5470',8));c.globalAlpha=1}}],
['d4',(t,G)=>{const ct=t>B.cat;bg('#b9a6e8','#c98d5e');for(let i=0;i<5;i++)line([[-100+i*280,1190],[-250+i*330,1920]],7,'#9c6a42');
 const k=out(p01(t,B.cat-.05,.5));if(k>0)cat(mix(1500,720,k),830+(1-k)*60,1.12,t>B.hungry);
 const px=mix(690,1500,io(p01(t,B.cat-.1,.35)));at(px,900,1,.07,()=>{rbox(-150,-320,300,640,40,'#2b2440',12);rbox(-125,-275,250,530,12,'#7ad0ff',7);for(let i=0;i<8;i++)rbox(-100+(i%3)*75,-240+Math.floor(i/3)*90,56,56,14,['#ff5470','#ffcf3f','#7bc96f','#fff'][i%4],6);ell(0,286,16,16,'#fff',0)});
 const sh=ct?sin(t*46)*5:0;const cx=mix(290,190,k);shadow(cx,1200,110);man({x:cx+sh,y:1050,s:.76,hl:ct?[-40,-250]:[-90,-40],hr:ct?[70,-250]:[110,-230+sin(t*7)*16],fl:[-45,190],fr:[45,190]},ct?{mouth:'shout',mo:sin(t*24)*.4+.6,px:.8,py:-.5,open:1.35,pr:.13,brow:-1,bup:-12}:{mouth:'o',mo:.4,px:.8,py:-.5,brow:-.4})}],
['d7',(t,G)=>{const lo=t>B.lose,q=t-B.lose;rays(540,1050,'#9ad46a','#8bc95b',14,.25);c.fillStyle='#c98d5e';c.fillRect(-300,1200,1700,1000);line([[-300,1200],[1400,1200]],10);const u=lo?0:sin(t*7)*46;
 if(t<B.fight){crumb(540,1115,1.05);man({x:220,y:1050,s:.76,hl:[-90,-50],hr:[150,-130],lean:.12},{mouth:'smile',mo:1,px:.8,py:.3,pr:.42});ant(mix(1500,880,out(p01(G,.1,.6))),1075,.82)}
 else if(!lo){man({x:285+u,y:1055,s:.8,lean:-.35,hl:[150,-60],hr:[165,-100],fl:[60,185],fr:[130,170]},{mouth:'shout',mo:.2,brow:.9,px:.9,pr:.25,red:.4});crumb(520+u,1010,1,u*.002);ant(800+u,1055,.95,{rot:.06+u*.001});for(let i=0;i<3;i++){const k=(t*2.5+i/3)%1;ell(230+u-k*90,800-k*110,9,14,'#6fc6ff',6)}for(let i=0;i<4;i++)line([[470+i*48+u,860-(i%2)*28],[460+i*52+u,815-(i%2)*34]],9,'#fff')}
 else{const y=mix(1000,640,out(clamp(q*1.6)))+q*q*380;man({x:mix(280,150,clamp(q)),y,s:.8,rot:-q*7,hl:[-150,-200],hr:[150,-200],fl:[-90,150],fr:[90,150]},{mouth:'o',mo:1,open:1.3,cross:.8,pr:.18});ant(720,1055,1.05);crumb(560,870+sin(t*9)*8,1,-.2);const k=1-q*1.6;if(k>0)star(330,900,230*k+30,'#ffe14d',q*3,9);lab(TX.ko,540,600,210,880,'#ff4040',B.lose,t,'#fff')}}],
['d10',(t,G)=>{bg('#7cc36a','#4c9a4a',1240);blob([[-200,1240],[100,1130],[540,1100],[980,1130],[1300,1240],[1300,1360],[-200,1360]],'#5fb04f',11);line([[-100,1290],[540,1190],[1200,1290]],8,'#3d7f3b');
 const hit=B.drop+.35,f=clamp((t-B.d10-.3)/(hit-B.d10-.3)),inn=t>hit,q=t-hit;const y=mix(-500,860,f*f),w=inn?sin(q*11)*.09*Math.exp(-q*1.4):0;
 if(!inn){shadow(540,1180,130+f*150);man({x:540,y:1040,s:.68,hl:[-80,-200*f-40],hr:[80,-200*f-40]},{mouth:f>.4?'shout':'flat',mo:.8,py:-1,open:1+f*.4,pr:mix(.36,.14,f),brow:-f});blob([[540,y-520],[640,y-300],[800,y-60],[760,y+190],[540,y+290],[320,y+190],[280,y-60],[440,y-300]],'#6fc6ffdd',13)}
 else{const a=350*(1+w),b=340*(1-w);ell(540,850,a,b,'#6fc6ff',14);
  man({x:540+sin(t*2.4)*26,y:930+sin(t*3)*16,s:.82,rot:sin(t*2)*.35,hl:[-150+sin(t*15)*26,-150],hr:[150-sin(t*15)*26,-150],fl:[-70+sin(t*13)*35,165],fr:[70-sin(t*13)*35,165]},{mouth:'puff',open:1.25,pr:.18,brow:-1,skin:'#d9ecff',sway:sin(t*3)});c.globalAlpha=.28;ell(540,850,a-8,b-8,'#5ab8ff',0);c.globalAlpha=.9;blob([[320,700],[380,610],[460,560],[430,620],[360,730]],'#fff',0);c.globalAlpha=1;
  for(let i=0;i<7;i++){const k=(t*.7+i/7)%1;ell(400+rnd(i)*280+sin(t*4+i)*12,1080-k*430,(8+rnd(i+3)*16)*(1-k*.4),(8+rnd(i+3)*16)*(1-k*.4),'#dff3ff',6)}
  if(q<.6)for(let i=0;i<9;i++){const g=-PI+i*PI/8;ell(540+cos(g)*(360+q*500),1080+sin(g)*q*620+q*q*900,20*(1-q),26*(1-q),'#6fc6ff',7)}}}],
['d14',(t,G)=>{const mo=t>B.monster;if(!mo){bg('#ffc9b8','#e59f8c',1200);const g=out(p01(G,0,.5));at(mix(900,0,g),0,1,0,()=>{rbox(500,790,1200,410,30,'#7a4a2c',13);for(let i=0;i<9;i++)line([[560+i*78,800],[590+i*78,870],[565+i*78,960],[595+i*78,1060],[570+i*78,1190]],8,'#5c361e');line([[530,850],[1300,850]],14,'#a86f48')});
  shadow(270,1212,100);man({x:270,y:1068,s:.7,hl:[-90,-40],hr:[130,-180+sin(t*5)*12]},{mouth:'o',mo:.5,px:.8,brow:-.6});
  const k=pop_(t,B.hair+.4);if(k){line([[430,800],[430,1190]],10,'#e0304a');for(const[y,s]of[[800,1],[1190,-1]])line([[408,y+s*28],[430,y],[452,y+s*28]],10,'#e0304a');at(800,680,k,-.03,()=>text(TX.hair,0,0,150,'#fff'))}}
 else{const mi=t>B.mite,k=out(p01(t,B.monster,1.1));rays(540,800,mi?'#c5304a':'#5a3f7a',mi?'#b22640':'#4d3569',14,.2);c.fillStyle='#dfe6ff';blob([[-200,1230],[200,1170],[540,1200],[880,1160],[1300,1230],[1300,2100],[-200,2100]],'#dfe6ff',12);for(let i=0;i<5;i++)line([[-60+i*260,1300],[60+i*260,1370],[-20+i*270,1480]],7,'#a9b4da');
  at(0,0,1,0,()=>mite(640,mix(1500,800,k)+sin(t*12)*5,mix(.7,1.06,k)));if(!mi){c.globalAlpha=.6*(1-p01(t,B.mite-.1,.1));c.fillStyle='#1b1030';c.fillRect(-300,-300,1700,2600);c.globalAlpha=1;for(const q of[-1,1])ell(640+q*74,mix(1400,700,k),42,48,'#ff4040',9)}
  man({x:190+sin(t*45)*4,y:1090,s:.5,hl:[-40,-260],hr:[60,-260]},{mouth:'shout',mo:.8,px:.7,py:-.7,open:1.35,pr:.13,brow:-1},mi?INK:LT);}}],
['d21',(t,G)=>{c.fillStyle='#1f8f8a';c.fillRect(-300,-300,1700,2600);for(let i=0;i<22;i++)ell(rnd(i)*1080+sin(t+i)*20,rnd(i+40)*1920,14+rnd(i+3)*40,14+rnd(i+3)*40,'#2aa39d',0);const l=io(p01(t,B.look-.1,.45));
 [[180,760,.8,.5,'#ff9fb8'],[900,820,.86,-.45,'#ffcf3f'],[230,1240,.82,2.4,'#a593ff'],[870,1270,.78,-2.3,'#ff8a5c'],[560,640,.7,1.5,'#9be06a']].forEach(([x,y,s,r,f],i)=>{const X=mix(x,540+(x-540)*.8,l),Y=mix(y,1000+(y-1000)*.86,l),d=Math.hypot(540-X,960-Y);bact(X+sin(t*2+i)*8,Y+cos(t*2.3+i)*8,s*(1+.12*l),r+sin(t*1.6+i)*.12,f,l?(540-X)/d:sin(t*3+i),l?(960-Y)/d:cos(t*2+i))});
 man({x:540+l*sin(t*44)*4,y:1080,s:.62,hl:[-60,-60-l*180],hr:[60,-60-l*180]},{mouth:l>.5?'wave':'smile',px:sin(t*7)*.9,open:1+.3*l,pr:mix(.36,.14,l),brow:-l})}],
['d24',(t,G)=>{const no=t>B.dont,sk=t>B.shake;rays(620,900,no?'#7b1f3a':'#3c5fb0',no?'#6c1831':'#3555a2',14,.25);const w=sk?sin(t*20)*26:0,hx=442,hy=1000+w;
 shadow(260,1300,120);virus(760,930,1.02,no);line([[600,1010],[560,1040+w*.5],[hx,hy]],24);line([[600,1010],[560,1040+w*.5],[hx,hy]],11,'#a6d84a');ell(hx,hy,25,22,'#a6d84a',9);
 const s=.92,X=270,Y=1120,sy=Y-165*s+18*s;man({x:X,y:Y,s,hl:[-100,-40],hr:sk?[(hx-6-X)/s,(hy-Y)/s]:[120,-60]},no?{mouth:'sad',skin:'#b7e07a',px:.6,open:1.2,pr:.15,brow:-1,sway:sin(t*20)*.3}:{mouth:sk?'grin':'flat',px:.8,brow:-.4});
 if(no)for(let i=0;i<8;i++)ell(X-60+rnd(i)*120,760+rnd(i+9)*120,9,9,'#e0304a',5);lab(TX.no,540,610,200,820,'#ff4040',B.dont+.1,t,'#fff')}],
['d34',(t,G)=>{atomBg();const nb=t>B.nobody,z=nb?mix(1,.3,io(p01(t,B.nobody,1.1))):1;c.save();c.translate(540,950);c.scale(z,z);c.translate(-540,-950);atom(760,930,.98);man({x:260,y:1010+sin(t*2)*16,s:.86,rot:sin(t*1.5)*.1,hl:nb?[-70,-215]:[-110,-60],hr:nb?[70,-215]:[130,-120]},{mouth:nb?'shout':'o',mo:sin(t*18)*.4+.5,px:nb?0:.8,brow:-.8,pr:.3},LT);c.restore();
 if(nb)lab(TX.hello,460,700,150,500,'#cfc8e6',B.nobody+.45,t)}],
['cta',(t,G)=>{atomBg();const ck=B.sub+.75,cl=t>ck+.08,pr=1-.12*sin(p01(t,ck,.2)*PI),k=pop_(t,B.cta+.02);const j=t<ck?out(p01(t,ck-.32,.32)):1-io(p01(t,ck+.05,.4)),y=mix(1290,1120,j);
 at(540,640,k*pr,-.03,()=>{rbox(-362,-108,740,240,60,'#0b0720',0);rbox(-370,-122,740,240,60,cl?'#7bc96f':'#ff3b5c',13);fit(cl?TX.subd:TX.sub,0,4,170,660)});
 man({x:540,y,s:.78,hl:cl?[-110,-300]:[-90,-60],hr:[20+(cl?90:0),-342],fl:[-50,190-j*30],fr:[50,190-j*60]},{mouth:cl?'smile':'shout',mo:.8,py:cl?0:-1,brow:-.5,pr:.34},LT);
 if(cl)for(let i=0;i<12;i++){const q=p01(t,ck+.08,.8),g=i*PI/6;if(q<1)star(540+cos(g)*(260+280*out(q)),640+sin(g)*(110+260*out(q)),34*(1-q)+4,['#ffe14d','#ff5470','#fff'][i%3],q*4+i,5,6)}}],
['deep',(t,G)=>{const L=DUR-B.deep,k=G/L,z=Math.pow(11,io(clamp(k*1.25)));atomBg(); // zoom dans le noyau : la chambre du début est dedans
 const R=mix(80,1300,clamp((z-1)/10));at(540,930,1,0,()=>{c.globalAlpha=clamp(1.6-z*.12);atom(0,0,1.25*z);c.globalAlpha=1});
 const o=p01(k,.12,.2);if(o>0){c.save();c.globalAlpha=o;c.beginPath();c.arc(540,930,R,0,7);c.clip();const s=clamp(R/1150,.07,1);const fy=930+260*s;c.fillStyle='#8fd0c4';c.fillRect(-900,-900,2900,3800);c.fillStyle='#d99b6c';c.fillRect(-900,fy,2900,3000);c.fillStyle=INK;c.fillRect(-900,fy-4.5*s,2900,9*s);c.translate(540,930);c.scale(s,s);c.translate(-540,-930);room(1,{sway:sin(t*3)*.4});c.restore();if(R<1290){c.globalAlpha=o;c.beginPath();c.arc(540,930,R,0,7);c.lineWidth=16;c.strokeStyle='#ffe14d';c.stroke();c.globalAlpha=1}}}]];
function badge(t){if(t<B.d1||t>=B.cta)return;const D=DAYS.filter(d=>t>=B[d[0]]).at(-1),q=t-B[D[0]],k=q<.75?mix(1.9,1,io(p01(q,.45,.3)))*back(p01(q,0,.22)):1,y=q<.75?mix(620,270,io(p01(q,.45,.3))):270;
 at(540,y,k,-.04,()=>{const s=TX.day+' '+D[1];c.font='122px Bangers';const w=c.measureText(s).width+90;rbox(-w/2+8,-68,w,150,30,INK,0);rbox(-w/2,-78,w,150,30,D[3],10);text(s,0,2,122)});
 const m=pop_(q,.7);if(m)at(540,405,m,0,()=>{const s=D[2].replace('.',TX.dec);c.font='74px Bangers';const w=c.measureText(s).width+110;rbox(-w/2,-50,w,100,50,'#2b2440',9);text(s,14,4,74,'#fff',null);const x=-w/2+34;line([[x,-26],[x,26]],7,'#ffe14d',0);for(const v of[-1,1])line([[x-9,v*15],[x,v*27],[x+9,v*15]],7,'#ffe14d',0)})}
function captions(t){const C=TM.caps;for(let i=0;i<C.length;i++){const g=C[i],a=g[0][1],z=i+1<C.length?Math.min(g.at(-1)[2]+.25,C[i+1][0][1]):99;if(t<a||t>=z)continue;const ws=g.map(w=>w[0].toUpperCase());let sz=132,sp=30;const m=()=>{c.font=sz+'px Bangers';return ws.reduce((s,w)=>s+c.measureText(w).width,0)+sp*(ws.length-1)};let tw=m();if(tw>840){sz*=840/tw;sp*=840/tw;tw=m()}
 const k=back(p01(t,a-.02,.14));at(520,1430,.8+.2*k,0,()=>{let x=-tw/2;g.forEach((w,j)=>{const on=t>=w[1]&&(j+1==g.length||t<g[j+1][1]);c.font=sz+'px Bangers';const m=c.measureText(ws[j]).width;text(ws[j],x+m/2,0,sz,on?'#ffe14d':'#fff',INK,.2);x+=m+sp})});break}}
function frame(t){T=t;boil=Math.floor(t*8);c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;let i=0;while(i+1<S.length&&t>=B[S[i+1][0]])i++;const n=S[i][0],k=t-B[n],calm=n=='hook'||n=='deep';
 const z=calm?1:1.02+.07*(1-out(clamp(k/.35)))+k*.006;c.save();c.translate(540,900);c.scale(z,z);c.translate(-540,-900);S[i][1](t,k);c.restore();
 if(i&&!calm&&k<.1){c.globalAlpha=.55*(1-k/.1);c.fillStyle='#fff';c.fillRect(0,0,W,Hh);c.globalAlpha=1}
 c.globalAlpha=.07;c.drawImage(grain,(boil%4)*-60,(boil%3)*-50);c.globalAlpha=1;badge(t);captions(t);c.globalAlpha=.75;text('@iffystix',520,1545,50,'#fff',INK,.14);c.globalAlpha=1}
async function init(l){TM=TIMING[l];TX=TXT[l];B=TM.b;DUR=TM.dur;const v=document.querySelector('canvas');v.width=W;v.height=Hh;c=v.getContext('2d');await document.fonts.load('80px Bangers');grain=document.createElement('canvas');grain.width=1400;grain.height=2200;const g=grain.getContext('2d');for(let i=0;i<26000;i++){g.fillStyle=rnd(i)>.5?'#000':'#fff';g.fillRect(rnd(i+.3)*1400,rnd(i+.7)*2200,2+rnd(i+.1)*5,2)}return DUR}
function jpg(t,q=.93){frame(t);return document.querySelector('canvas').toDataURL('image/jpeg',q)}
