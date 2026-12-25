let B,TM,TX,DUR,grain;const GOLD='#ffcf3f',NAVY='#33457f';
const TXT={fr:{day:'JOUR',m:n=>num(n,' ')+' €',bank:'BANQUE',mine:'IFFY BANQUE',court:'TRIBUNAL',loan:'PRÊT',due:'À PAYER',bub:'LOGIQUE !',big:'x2',boss:'PATRON',sub:"S'ABONNER",subd:'ABONNÉ ✓',free:'0 €',empty:'VIDE'},
en:{day:'DAY',m:n=>'$'+num(n,','),bank:'BANK',mine:'IFFY BANK',court:'COURT',loan:'LOAN',due:'PAY NOW',bub:'DEAL!',big:'x2',boss:'BOSS',sub:'SUBSCRIBE',subd:'SUBSCRIBED ✓',free:'$0',empty:'EMPTY'},
de:{day:'TAG',m:n=>num(n,'.')+' €',bank:'BANK',mine:'IFFY BANK',court:'GERICHT',loan:'KREDIT',due:'MAHNUNG',bub:'LOGISCH!',big:'x2',boss:'CHEF',sub:'ABONNIEREN',subd:'ABONNIERT ✓',free:'0 €',empty:'LEER'}};
const num=(n,s)=>String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,s);
// dette réelle : 1 000 x 2^jour
const DAYS=[['d1',1,'#7bc96f'],['d5',5,'#ffcf3f'],['d10',10,'#ffb52e'],['d20',20,'#ff7a4d'],['d30',30,'#e0453f'],['d37',37,'#7a3fd0']];
const pop_=(t,a,d=.3)=>back(p01(t,a,d)),lab=(s,x,y,sz,mx,f,t0,t,o=INK)=>{const k=pop_(t,t0);if(k)at(x,y,k*(1+.025*sin(t*9)),-.04,()=>fit(s,0,0,sz,mx,f,o))};
const talk=(on,b='flat')=>on?{mouth:sin(T*26)>-.3?'shout':'flat',mo:.35+.4*sin(T*26)}:{mouth:b,mo:.7};
// ---- costumes
const suit=(f,tie)=>sh=>{const[x,y]=sh;blob([[x-58,y+4],[x,y-14],[x+58,y+4],[56,-8],[0,4],[-56,-8]],f,10);if(tie){poly([[x-24,y-6],[x+24,y-6],[x*.55,y*.5]],'#fff',6);poly([[x-10,y+2],[x+10,y+2],[x*.6+12,y*.55],[x*.55,y*.4],[x*.6-12,y*.55]],tie,5)}};
const crown=()=>{poly([[-70,-104],[-88,-196],[-40,-150],[0,-214],[40,-150],[88,-196],[70,-104]],GOLD,9);for(const[x,y]of[[-88,-198],[0,-216],[88,-198]])ell(x,y,13,13,'#ff5470',6)};
const shades=()=>{for(const s of[-1,1])rbox(s*42-40,-36,80,54,20,INK,6);line([[-6,-22],[6,-22]],10);line([[-62,-26],[-44,-6]],7,'#8fa3d9',0);line([[22,-26],[40,-6]],7,'#8fa3d9',0)};
const helmet=()=>{blob([[-116,-30],[-112,-96],[-64,-150],[0,-166],[64,-150],[112,-96],[116,-30],[0,-52]],'#ff5470',11);line([[-60,-140],[-72,-54]],9,'#fff');line([[60,-140],[72,-54]],9,'#fff');line([[0,-160],[0,-58]],9,'#fff');line([[-104,-30],[-70,70],[0,100],[70,70],[104,-30]],8)};
function banker(P,e={}){const ruin=P.ruin;man({torso:suit(ruin?'#7c7f92':NAVY,ruin?'#8a5a36':'#e0304a'),sleeve:ruin?'#7c7f92':NAVY,...P},{cap:0,glasses:1,brow:-.1,pr:.32,...e,extra(){for(const s of[-1,1])blob([[s*98,-34],[s*118,-10],[s*112,34],[s*92,22]],'#6b5a4e',7);line([[-24,-94],[-6,-118],[14,-96]],7,'#6b5a4e');if(ruin){rbox(-80,-70,46,26,4,'#e9c48a',5);line([[-40,72],[-30,82]],4)}if(e.top)e.top()}})}
function wife(P,e={}){man({torso:sh=>{blob([[-50,-60],[50,-60],[86,40],[0,54],[-86,40]],'#3a3350',9);suit('#ff8fb8')(sh)},sleeve:'#ff8fb8',...P},{cap:0,brow:.9,...e,back(){ell(10,-128,52,46,'#5a3423',9);blob([[-112,-40],[-90,-104],[0,-130],[90,-104],[114,-30],[122,60],[84,96],[-84,96],[-122,60]],'#5a3423',9)},extra(){blob([[-100,-14],[-96,-70],[-40,-108],[40,-108],[96,-70],[100,-14],[60,-60],[10,-74],[-30,-52]],'#5a3423',8);line([[-22,-140],[42,-138]],9,'#ff5470');for(const s of[-1,1])ell(s*98,30,9,14,GOLD,5)}})}
function judge(P,e={}){man({torso:suit('#2a2733'),sleeve:'#2a2733',...P},{cap:0,brow:.7,...e,extra(){for(const s of[-1,1])for(let i=0;i<4;i++)ell(s*(98+i%2*8),-40+i*38,27,23,'#f1ece0',7);blob([[-104,-40],[-88,-104],[0,-128],[88,-104],[104,-40],[40,-74],[-40,-74]],'#f1ece0',8);for(let i=0;i<3;i++)line([[-50+i*50,-112],[-46+i*46,-84]],5,'#b8b0a0')}})}
// ---- accessoires
function paper(x,y,s,r,n,f='#fff',h=TX.loan){at(x,y,s,r,()=>{box(-105,-140,210,280,f,10);fit(h,0,-94,58,180,'#e0304a',null);for(let i=0;i<3;i++)line([[-76,-44+i*30],[76-i*22,-44+i*30]],7,'#b9b2a0');fit(n,0,88,64,190,INK,null)})}
function envl(x,y,s,r){at(x,y,s,r,()=>{box(-80,-52,160,104,'#fff',8);line([[-78,-50],[0,14],[78,-50]],7);rbox(-66,14,62,26,4,'#e0304a',0)})}
function cash(x,y,s,n=3){at(x,y,s,0,()=>{for(let i=0;i<n;i++){rbox(-90,-i*34,180,40,6,'#7bc96f',8);rbox(-20,-i*34,40,40,2,'#fff6d6',5)}})}
const coin=(x,y,s,k)=>at(x,y,s,0,()=>{ell(0,0,34*Math.abs(cos(k))+4,34,GOLD,7)});
function hall(sign,wall='#f3dfb8',fl='#b98a5c',gold){bg(wall,fl);for(const x of[60,1020]){rbox(x-62,360,124,60,8,'#fff6e2',9);box(x-46,420,92,730,'#fff6e2',9);for(const q of[-18,14])line([[x+q,440],[x+q,1130]],6,'#d9c7a0');rbox(x-62,1140,124,50,8,'#fff6e2',9)}
 rbox(200,455,680,130,16,gold?INK:NAVY,11);fit(sign,540,524,104,620,gold?GOLD:'#fff',null)}
function desk(x,w,f='#a5643c'){rbox(x,1000,w,200,10,f,11);rbox(x-22,972,w+44,44,10,'#c07a4e',10);rbox(x+30,1050,w-60,110,6,'#c07a4e',7)}
const hipY=s=>1195-198*s;
// ---- scènes
const S=[
['hook',t=>{hall(TX.bank);const s=.98;banker({x:800,y:1010,s:.86,hl:[-90,-30],hr:[80,-20]},{mouth:t>B.l2?'o':'flat',mo:.8,px:-.7,open:t>B.l2?1.3:1,pr:t>B.l2?.18:.32,brow:t>B.l2?-.9:0});desk(600,560);
 shadow(270,1206,130);man({x:270,y:hipY(s),s,hl:[-110,-60],hr:[150,-150+sin(t*7)*14]},{...talk(1,'smile'),px:.7,pr:.4,brow:-.4});
 const a=pop_(t,B.l1-.05),b=pop_(t,B.l2-.02,.35);if(a)paper(500,800,.62*a,-.08,TX.m(1000));if(b)at(720+(1-b)*300,770,b,0,()=>{paper(0,0,1.28,.07,TX.m(2000),'#fff3c4');at(150,-190,1,.15,()=>text(TX.big,0,0,150,'#ff4040','#fff'))})}],
['d1',t=>{hall(TX.bank);const sy=t>B.say1;banker({x:760,y:1010,s:.92,hl:[-150,mix(-70,-90,p01(t,B.borrow,.3))],hr:sy?[90,-250]:[90,-20]},{...talk(sy,'grin'),px:-.6,brow:-.4});desk(560,620);
 const g=io(p01(t,B.borrow+.2,.6));shadow(260,1206,130);man({x:260,y:hipY(.98),s:.98,hl:g>.6?[-120,-240]:[-95,-40],hr:[mix(100,160,p01(t,B.borrow,.3)),-90]},{mouth:t>B.borrow?'smile':'sad',mo:1,px:.7,brow:t>B.borrow?-.4:-.8,pr:.4});
 if(t<B.borrow+.2)paper(470,840,.6,-.1,TX.m(1000),'#ffd9d9',TX.due);cash(mix(720,420,g),mix(960,900,sin(g*PI))-(g>=1?60:0),.95,2+(g>.9?2:0));
 if(sy)at(640,540,pop_(t,B.say1,.25),-.03,()=>{bubble(0,0,440,170,110,150);fit(TX.bub,0,4,104,360,'#167a36',null)})}],
['d5',t=>{const sy=t>B.say2,sh=sy?sin(t*48)*7:0;bg(sy?'#ff9f8a':'#a9dcd2',sy?'#c25a48':'#c99a6c');rbox(90,440,230,270,12,'#fff');at(205,585,.75,0,()=>head(0,0,90,{mouth:'smile'}));rbox(60,850,420,250,60,'#5b8def');rbox(30,980,480,220,50,'#7aa5f5');
 man({x:240,y:1010,s:.78,hl:[-60,-190],hr:[60,-190],fl:[-70,150],fr:[90,150]},{px:.8,open:1.25,pr:sy?.12:.22,mouth:sy?'wave':'flat',brow:-1,sway:sy?sin(t*40)*.4:0});if(sy){rbox(130,800,230,150,30,'#ffcf3f')}
 const wx=mix(1350,770,out(p01(t,B.letters-.35,.5)));shadow(wx,1206,130);wife({x:wx+sh,y:hipY(1.04),s:1.04,hl:sy?[-150,-190]:[-110,-90],hr:sy?[140,-230]:[80,-90]},{...talk(sy,'sad'),px:-.7,pr:sy?.16:.3,open:sy?1.25:.8,skin:sy?'#ffb3a3':'#fffaf0'});
 const n=Math.floor(clamp((t-B.sum5)/1.6)*14)+(sy?10:0);for(let i=0;i<n;i++){const k=clamp((t-B.sum5-i*.1)/.7);envl(60+rnd(i)*960,mix(-120,i%3?1640+rnd(i+9)*200:1225+rnd(i+9)*55,k*k),.95,(rnd(i+3)-.5)*1.6+(1-k)*3)}
 if(sy)for(let i=0;i<9;i++){const k=((t-B.say2)*1.3+i/9)%1,a=i*.7;if(k<.38)continue;envl(wx+cos(a)*k*620,820+sin(a)*k*480,.8*(1-k*.4),k*6+i)}}],
['d10',t=>{const sy=t>B.say3,cf=t>B.coffee;rays(540,900,'#7fd0c8','#74c5bd',14,.15);c.fillStyle='#8a4a6e';c.fillRect(-300,1190,1700,1000);line([[-300,1190],[1400,1190]],10);
 for(let i=0;i<8;i++){const k=(t*.5+rnd(i))%1;coin(rnd(i+4)*1080,-60+k*1250,.9,t*5+i)}
 for(let i=0;i<4;i++)cash(90+i*110,1170-(i%2)*8,.7,3+(i%3)*2);rbox(140,760,330,430,70,'#d9a520',12);rbox(180,820,250,300,50,'#ffcf3f',9);
 man({x:305,y:1030,s:.88,hl:[-130,-40],hr:cf?[150,-110]:[130,-40],fl:[-30,170],fr:[120,130]},{mouth:'grin',extra:shades,brow:null,sway:sin(t*3)*.3});rbox(110,985,70,205,24,'#d9a520',11);
 const bx=mix(1350,800,out(p01(t,B.coffee-.25,.5)));shadow(bx,1206,120);banker({x:bx,y:hipY(.95),s:.95,lean:-.22,hl:[-190,-150],hr:[70,-60]},{...talk(sy,'smile'),px:-.7,brow:-.7,open:.9});
 if(bx<1200){const X=bx-180,Y=hipY(.95)-150;rbox(X-100,Y-6,200,20,8,'#cfd6e6',8);rbox(X-50,Y-84,86,78,14,'#fff',8);line([[X+34,Y-66],[X+62,Y-48],[X+34,Y-24]],8);for(let i=0;i<2;i++){const k=(t*.8+i*.5)%1;c.globalAlpha=1-k;line([[X-28+i*34,Y-100-k*70],[X-14+i*34,Y-124-k*70],[X-30+i*34,Y-150-k*70]],7,'#fff');c.globalAlpha=1}if(sy){const q=p01(t,B.say3+.2,.5);if(q<1)at(X-8,Y-260+q*190,1,q*4,()=>box(-20,-20,40,40,'#fff',7))}}}],
['d20',t=>{const w=sin(t*3.4),fl=t>B.fall,sy=t>B.say4,hm=p01(t,B.say4+.65,.35);bg('#8fd0ff',null);for(let i=0;i<4;i++){const x=((i*330+t*30)%1400)-150;blob([[x-90,470+i%2*150],[x-50,425+i%2*150],[x+20,410+i%2*150],[x+80,440+i%2*150],[x+100,480+i%2*150]],'#fff',8)}
 blob([[-300,1190],[660,1190],[690,1240],[640,1420],[670,1700],[600,2100],[-300,2100]],'#8a5a36',12);c.fillStyle='#7bc96f';c.fillRect(-300,1180,950,46);line([[-300,1180],[655,1180]],10);
 // la banque attachée à Iffy
 const tl=fl?w*.05+.03:w*.012;at(150,1180,1,tl,()=>{poly([[-230,-420],[0,-560],[230,-420]],'#fff6e2',12);rbox(-210,-420,420,420,6,'#f3dfb8',12);fit(TX.bank,0,-448,74,220,NAVY,null);for(const x of[-150,-50,50,150])rbox(x-20,-370,40,370,4,'#fff6e2',8);if(fl)for(const s of[-1,1]){ell(s*50,-250,34,38,'#fff',8);ell(s*50+10,-244,12,14,INK,0)}if(fl)ell(0,-160,26,34,'#7a1f36',8)});
 const ix=590+w*26,le=fl?w*.28+.1:w*.12;line([[330,930],[450,1010+w*10],[ix-10,985]],15,'#c08a48');
 man({x:ix,y:hipY(.86)-14,s:.86,lean:le,hl:[-150,-130-w*60],hr:[150,-130+w*60],fl:[-30,190],fr:[40+w*20,185-Math.max(0,w)*50]},{mouth:hm>=1?'grin':fl?'wave':'smile',px:.6,py:.6,pr:fl?.18:.4,open:fl?1.2:1,brow:fl?-1:-.2,cap:hm<1,extra:hm>=1?helmet:null});
 if(sy){const bx=mix(1300,890,out(p01(t,B.say4-.05,.35)));at(bx,1060,1,0,()=>{for(const s of[-1,1])line([[s*60,-120],[s*190,-420]],8,'#7a5233');rbox(-90,60,180,110,18,'#c08a48',10);blob([[-230,-430],[-160,-640],[0,-710],[160,-640],[230,-430],[0,-390]],'#ff8fb8',12)});banker({x:bx,y:1140,s:.72,hl:hm<1?[-190,-190]:[-120,-240],hr:[110,-240]},{...talk(1),px:-.8,brow:-1,open:1.25,pr:.16});rbox(bx-100,1120,200,120,18,'#c08a48',11);if(hm<1)at(mix(bx-170,ix+20,hm),mix(930,690,out(hm)),.8,0,helmet)}}],
['d30',t=>{const sy=t>B.say5,im=t>B.judge;bg('#d9b98c','#8f8b84');for(const x of[90,990])rbox(x-50,350,100,850,6,'#8a4f2c',10);rbox(270,430,540,110,14,'#6b3a1e',10);fit(TX.court,540,490,88,480,GOLD,null);
 const hit=im&&!sy?Math.max(0,sin((t-B.judge)*11)):0;judge({x:540,y:870,s:.82,hl:[-120,-30],hr:im?[150,-240+hit*200]:[120,-60]},{...talk(im&&!sy,'sad'),px:sy?0:-.4,open:sy?1.3:.9,pr:sy?.14:.3,brow:sy?-.7:1});
 if(im){const X=540+150*.82,Y=870+(-240+hit*200)*.82;at(X,Y,1,-.5+hit*.9,()=>{line([[0,20],[0,-70]],14,'#7a4a2c');rbox(-56,-120,112,58,12,'#a5643c',9)})}
 rbox(250,850,580,350,10,'#8a4f2c',12);rbox(222,822,636,46,10,'#a5643c',10);rbox(310,910,460,230,6,'#a5643c',8);
 if(hit>.9)star(680,820,60,'#ffe14d',t);
 const sk=sy?sin(t*30)*5:0;shadow(270,1300,120);man({x:270+sk,y:1100,s:.92,hl:[-60,-20],hr:[70,-20]},{mouth:sy?'o':'sad',mo:.4,px:sy?.6:.3,py:sy?.6:-.5,brow:-.8,pr:.3});ell(238,1086,0,0,null,0);line([[215,1082],[334,1082]],12,'#8a90b0');for(const q of[215,334])ell(270+(q-275)+sk,1082,24,24,null,10,'#8a90b0');
 if(sy){const k=out(p01(t,B.say5-.05,.4)),X=mix(1300,610,k);banker({x:X,y:1205,s:.86,lean:-.42,hl:[-200,-90],hr:[-180,-20],fl:[60,70],fr:[150,60]},{...talk(1),open:.8,brow:-1,px:-.7});for(let i=0;i<6;i++){const q=(t*1.6+i/6)%1,s=i%2?1:-1;ell(X-110+s*(70+q*130),930-sin(q*PI)*70+q*120,11,17,'#6fc6ff',6)}}}],
['d37',t=>{ // balance : la Terre contre la dette
 rays(540,900,'#3b2a78','#352570',16,.12);const k=io(p01(t,B.world+.2,1))*1,a=mix(-.2,.24,k)+sin(t*3)*.012,L=330;rbox(505,760,70,480,10,GOLD,11);rbox(370,1220,340,60,16,GOLD,11);
 const lx=540-cos(a)*L,ly=760-sin(a)*L,rx=540+cos(a)*L,ry=760+sin(a)*L;line([[lx,ly],[540,760],[rx,ry]],30);line([[lx,ly],[540,760],[rx,ry]],14,GOLD);ell(540,760,38,38,GOLD,10);
 for(const[x,y]of[[lx,ly],[rx,ry]]){line([[x-130,y+260],[x,y],[x+130,y+260]],7);blob([[x-160,y+258],[x+160,y+258],[x+90,y+320],[x-90,y+320]],GOLD,10)}
 at(lx,ly+140,1,0,()=>{ell(0,0,118,118,'#3f8fe0',10);blob([[-100,-30],[-60,-90],[10,-100],[0,-40],[-50,0]],'#7bc96f',7);blob([[20,20],[90,-10],[100,50],[50,95],[10,70]],'#7bc96f',7);for(const s of[-1,1]){ell(s*36,0,22,26,'#fff',6);ell(s*36,8,8,9,INK,0)}line([[-24,56],[0,k>.5?42:58],[24,56]],7)});
 paper(rx,ry+120,1.05,.05,TX.m(137438953472000),'#ffd9d9',TX.due);man({x:rx,y:ry-112,s:.42,hl:[-120,-210+sin(t*9)*30],hr:[120,-210-sin(t*9)*30]},{mouth:'smile',mo:1,extra:shades,brow:null},'#f4efff')}],
['empty',t=>{const ex=t>B.except,bo=t>B.boss,k=pop_(t,B.boss+.65,.4);bg('#59617a','#3e4458',1190);rbox(120,430,840,770,30,'#2a2f40',14);for(let i=0;i<4;i++)line([[150,600+i*150],[930,600+i*150]],8,'#454c63');at(1000,820,1,0,()=>{ell(0,0,150,330,'#9aa3bd',12);ell(0,0,70,70,'#cfd6e6',9);for(let i=0;i<4;i++){const a=i*PI/4+t*.4;line([[cos(a)*-66,sin(a)*-66],[cos(a)*66,sin(a)*66]],10)}});
 if(!ex){text(TX.empty,540,840,190,'#7a849f');const sx=300+sin(t*2)*20,sy2=640+sin(t*3)*60;line([[sx,430],[sx,sy2]],4,'#cfd6e6',1);ell(sx,sy2+26,30,26,INK,0);for(const s of[-1,1])for(let i=0;i<3;i++)line([[sx,sy2+26],[sx+s*46,sy2+6+i*20],[sx+s*58,sy2+34+i*18]],6);for(const s of[-1,1])ell(sx+s*10,sy2+24,7,8,'#fff',0)}
 else{c.globalAlpha=.4;poly([[440,-200],[640,-200],[860,1260],[220,1260]],'#fff3a8',0);c.globalAlpha=1;if(bo&&k)for(let i=0;i<16;i++){const q=(t*.7+rnd(i))%1;coin(rnd(i+4)*1080,250+q*1000,.8,t*6+i)}
  shadow(540,1210,150);man({x:540,y:hipY(1.05),s:1.05,torso:k?suit('#2b2440',GOLD):null,sleeve:k?'#2b2440':null,hl:k?[-130,-260]:[-90,-40],hr:k?[130,-260]:[90,-40]},{mouth:k?'smile':'flat',mo:1,brow:-.5,pr:.38,px:k?0:sin(t*6)*.8,cap:k?0:1,extra:k?crown:null});if(k)lab(TX.boss,540,350,210,760,GOLD,B.boss+.7,t)}}],
['cta',t=>{const ck=B.sub+.6,cl=t>ck+.08,pr=1-.12*sin(p01(t,ck,.2)*PI),k=pop_(t,B.cta);rays(540,880,'#ffb52e','#ffa81f',16,.35);
 rbox(330,900,420,330,60,'#7a1f36',12);man({x:540,y:1120,s:.95,torso:suit('#2b2440',GOLD),sleeve:'#2b2440',hl:cl?[-140,-250]:[-130,-60],hr:cl?[140,-250]:[70,-335],fl:[-60,120],fr:[60,120]},{mouth:'smile',mo:1,cap:0,extra:crown,py:-.8,pr:.4,brow:-.4});
 at(540,520,k*pr,-.03,()=>{rbox(-362,-108,740,240,60,INK,0);rbox(-370,-122,740,240,60,cl?'#7bc96f':'#ff3b5c',13);fit(cl?TX.subd:TX.sub,0,4,170,660)});const p=pop_(t,B.sub+.95);if(p)at(900,700,p,.18,()=>{star(0,0,150,'#fff',t*.4,9,10);fit(TX.free,0,4,96,180,'#e0304a',null)});
 if(cl)for(let i=0;i<12;i++){const q=p01(t,ck+.08,.8),g=i*PI/6;if(q<1)star(540+cos(g)*(260+280*out(q)),520+sin(g)*(110+260*out(q)),34*(1-q)+4,['#ffe14d','#ff5470','#fff'][i%3],q*4+i,5,6)}}],
['client',t=>{const rv=t>B.reveal,lp=t>B.loop;hall(TX.mine,'#ffe9a8','#a5643c',1);man({x:800,y:1010,s:.86,torso:suit('#2b2440',GOLD),sleeve:'#2b2440',hl:[-90,-30],hr:[80,-20]},{cap:0,extra:crown,mouth:rv?'o':'grin',mo:.8,px:-.7,open:rv?1.25:1,pr:rv?.18:.36,brow:rv?-.9:0});desk(600,560);
 const wx=mix(-220,270,io(p01(t,B.client-.1,Math.max(.6,B.reveal-B.client-.1)))),wk=wx<268?sin(t*14)*50:0;shadow(wx,1206,130);
 const P={x:wx,y:hipY(.98)-Math.abs(wk)*.15,s:.98,ruin:1,fl:[-40+wk,190],fr:[40-wk,190],hl:[-110,-60],hr:lp?[150,-150+sin(t*7)*14]:[90,-40]};if(rv)banker(P,{...talk(lp,'sad'),px:.7,brow:-.9,pr:.4});else man({...P,torso:suit(INK),sleeve:INK},{cap:0,skin:INK,open:.05,brow:null,mouth:'flat'});
 if(!rv){text('?',wx,740,170,'#fff')}else{const q=p01(t,B.reveal,.35);if(q<1)for(let i=0;i<10;i++){const a=i*PI/5;line([[270+cos(a)*(190+120*q),850+sin(a)*(240+120*q)],[270+cos(a)*(230+170*q),850+sin(a)*(280+170*q)]],12*(1-q)+2,'#fff')}}}]];
function badge(t){if(t<B.d1||t>=B.empty)return;const i=DAYS.findLastIndex(d=>t>=B[d[0]]),D=DAYS[i],q=t-B[D[0]],k=q<.75?mix(1.9,1,io(p01(q,.45,.3)))*back(p01(q,0,.22)):1,y=q<.75?mix(620,230,io(p01(q,.45,.3))):230;
 at(540,y,k,-.04,()=>{const s=TX.day+' '+D[1];c.font='112px Bangers';const w=c.measureText(s).width+90;rbox(-w/2+8,-62,w,138,30,INK,0);rbox(-w/2,-72,w,138,30,D[2],10);text(s,0,0,112,'#fff')});
 const m=pop_(q,.7);if(m){const v0=i?1000*2**DAYS[i-1][1]:1000,v=1000*2**D[1],kk=i?p01(q,.75,.8):p01(t,B.b2,.3),n=kk>=1?v:kk<=0?v0:v0*Math.pow(v/v0,kk);at(540,362,m*(1+.12*sin(p01(kk,.6,.4)*PI)),0,()=>{const s=TX.m(n);c.font='82px Bangers';let sz=82,w=c.measureText(s).width;if(w>800){sz*=800/w;w=800}rbox(-w/2-40,-54,w+80,108,54,'#2b2440',9);text(s,0,4,sz,kk>=1?'#ff6b6b':'#fff',null)})}}
// couleur des sous-titres selon qui parle : narrateur, banquier, femme
const WHO=['#ffe14d','#7ad0ff','#ff8fb8'];
function captions(t){const C=TM.caps;for(let i=0;i<C.length;i++){const g=C[i],a=g[0][1],z=i+1<C.length?Math.min(g.at(-1)[2]+.25,C[i+1][0][1]):99;if(t<a||t>=z)continue;const ws=g.map(w=>w[0].toUpperCase()),f=WHO[g[0][3]];let sz=132,sp=30;const m=()=>{c.font=sz+'px Bangers';return ws.reduce((s,w)=>s+c.measureText(w).width,0)+sp*(ws.length-1)};let tw=m();if(tw>840){sz*=840/tw;sp*=840/tw;tw=m()}
 const k=back(p01(t,a-.02,.14));at(520,1430,.8+.2*k,0,()=>{let x=-tw/2;g.forEach((w,j)=>{const on=t>=w[1]&&(j+1==g.length||t<g[j+1][1]);c.font=sz+'px Bangers';const m=c.measureText(ws[j]).width;text(ws[j],x+m/2,0,sz,on||g[0][3]?f:'#fff',INK,.2);x+=m+sp})});break}}
function frame(t){T=t;boil=Math.floor(t*8);c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;let i=0;while(i+1<S.length&&t>=B[S[i+1][0]])i++;const n=S[i][0],k=t-B[n],calm=n=='hook'||n=='client';
 const z=calm?1:1.02+.07*(1-out(clamp(k/.35)))+k*.006;c.save();c.translate(540,900);c.scale(z,z);c.translate(-540,-900);S[i][1](t,k);c.restore();
 if(i&&k<.1){c.globalAlpha=.55*(1-k/.1);c.fillStyle='#fff';c.fillRect(0,0,W,Hh);c.globalAlpha=1}
 c.globalAlpha=.07;c.drawImage(grain,(boil%4)*-60,(boil%3)*-50);c.globalAlpha=1;badge(t);captions(t);c.globalAlpha=.75;text('@iffystix',520,1545,50,'#fff',INK,.14);c.globalAlpha=1}
async function init(l){TM=TIMING[l];TX=TXT[l];B=TM.b;DUR=TM.dur;const v=document.querySelector('canvas');v.width=W;v.height=Hh;c=v.getContext('2d');await document.fonts.load('80px Bangers');grain=document.createElement('canvas');grain.width=1400;grain.height=2200;const g=grain.getContext('2d');for(let i=0;i<26000;i++){g.fillStyle=rnd(i)>.5?'#000':'#fff';g.fillRect(rnd(i+.3)*1400,rnd(i+.7)*2200,2+rnd(i+.1)*5,2)}return DUR}
function jpg(t,q=.93){frame(t);return document.querySelector('canvas').toDataURL('image/jpeg',q)}
