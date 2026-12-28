// Einblendungen als transparentes Bild je Frame: Titel, Punktestand, Tempo-Schilder, Untertitel
const W=1080,H=1920,Y='#ffc23d',R='#ff4a3d',cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),pop=u=>u<0?0:u<.12?.8+u/.12*.26:u<.2?1.06-(u-.12)/.08*.06:1;let g,cv;
window.init2=async()=>{cv=document.getElementById('c');cv.width=W;cv.height=H;g=cv.getContext('2d');await document.fonts.load('700 80px IB')};
function txt(s,x,y,z,col='#fff',o={}){g.save();g.translate(x,y);g.scale(o.k??1,o.k??1);g.globalAlpha=o.a??1;g.font=`700 ${z}px IB`;g.letterSpacing=(o.ls??-z*.03)+'px';g.textAlign='center';g.textBaseline='middle';let w=g.measureText(s).width;if(w>(o.mw||900)){const q=(o.mw||900)/w;g.scale(q,q)}if(o.st!==0){g.lineJoin='round';g.lineWidth=o.st||z*.17;g.strokeStyle='rgba(8,9,12,.95)';g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=18;g.shadowOffsetY=5;g.strokeText(s,0,0);g.shadowColor='transparent'}g.fillStyle=col;g.fillText(s,0,0);g.restore();return Math.min(w,o.mw||900)}
const box=(x,y,w,h,r,c)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
function schild(s,x,y,c,o={}){const k=o.k??1,z=o.z||54;g.save();g.translate(cl(x,150,930),y);g.scale(k,k);g.globalAlpha=o.a??1;g.font=`700 ${z}px IB`;g.letterSpacing='-1px';const w=g.measureText(s).width+z*.9,h=z*1.55;g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=16;box(-w/2,-h/2,w,h,h*.24,'rgba(10,11,15,.9)');g.shadowColor='transparent';g.lineWidth=5;g.strokeStyle=c;g.stroke();g.fillStyle=c;g.beginPath();g.moveTo(-14,h/2+2);g.lineTo(14,h/2+2);g.lineTo(0,h/2+22);g.fill();g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(s,0,3);g.restore()}
const RUN=[[9.72,11.55,'RUNDE 1','ZEIT'],[17.32,19.25,'RUNDE 2','REAKTION'],[30.47,32.3,'RUNDE 3','VOLLBREMSUNG']];
const MARKE=!/ohne/.test(location.search); // k.html?ohne = ohne Kontoname
window.karte=(t,P,CAP)=>{g.clearRect(0,0,W,H);const[c1,c2]=P,A=100/3.6,B=130/3.6,tp=(v,u)=>u<1?v:Math.max(0,v-8*(u-1));
 // dunkler Verlauf oben für Lesbarkeit
 let q=g.createLinearGradient(0,0,0,520);q.addColorStop(0,'rgba(5,6,10,.5)');q.addColorStop(1,'rgba(5,6,10,0)');g.fillStyle=q;g.fillRect(0,0,W,520);
 // Titel (dauerhaft)
 {const k=pop(t+.15);g.save();g.translate(540,268);g.scale(k,k);box(-385,-76,770,152,30,'rgba(255,255,255,.97)');g.restore();txt('100 gegen 130 km/h',540,238,64,'#101216',{st:0});txt('Wer gewinnt?',540,304,52,'#c8281c',{st:0})}
 // Punktestand
 if(t>9.72&&t<60.8){const a=t<29.2?0:t<43.42?1:2,b=t<15.65?0:1,k=pop(t-9.72);g.save();g.translate(540,412);g.scale(k,k);box(-215,-44,430,88,22,'rgba(10,11,15,.88)');box(-215,-44,120,88,22,R);box(95,-44,120,88,22,'#e9edf2');g.restore();txt('100',384,414,46,'#fff',{st:0});txt('130',696,414,46,'#101216',{st:0});const hit=Math.max(...[15.65,29.2,43.42].map(z=>t>=z&&t<z+.5?1-(t-z)/.5:0));txt(`${a} : ${b}`,540,414,56,hit?Y:'#fff',{st:0,k:1+hit*.5})}
 // Rundenkarten
 for(const[a,b,o,m]of RUN)if(t>=a&&t<b){const e=cl((b-t)/.15);txt(o,540,640,84,Y,{k:pop(t-a),a:e,ls:8});if(t>a+.55)txt(m,540,775,168,'#fff',{k:pop(t-a-.55)*(1+(t-a)*.02),a:e,mw:940})}
 const at=(a,b)=>t>=a&&t<b;
 if(at(0,1.9)||at(4.3,5.65)){const u=t<2?t:t-4.3;schild('100 km/h',c1[0],c1[1]-70,R,{k:pop(u-.02)});if(t>.55)schild('130 km/h',c2[0],c2[1]-70,'#fff',{k:pop(t<2?t-.72:u-.15)})}
 if(at(6.9,9.65))txt('? km/h',540,700,200,Y,{k:pop(t-6.95)*(1+.03*Math.sin(t*9))});
 // Runde 1: Strecke 100 km
 if(at(11.6,15.5)){const u=cl((t-11.75)/2.6),m=u*60;g.save();g.globalAlpha=cl((t-11.6)/.2);box(110,560,860,250,28,'rgba(10,11,15,.8)');g.restore();txt('100 km Autobahn',540,606,42,'#cfd4dc',{st:0});[[130,60*100/130,'#e9edf2',680],[100,60,R,760]].forEach(([v,z,c,y])=>{const f=cl(m/z);box(250,y-13,520,26,13,'rgba(255,255,255,.16)');box(250,y-13,26+494*f,26,13,c);txt(''+v,186,y,46,'#fff',{st:0});txt(`${Math.round(Math.min(m,z))} min`,868,y,46,f>=1?Y:'#fff',{st:0})})}
 if(at(14.32,16.9))txt('−14 min',540,t<15.5?930:640,170,Y,{k:pop(t-14.32),a:cl((16.9-t)/.15)});
 if(at(20.5,22.9)){const u=cl((t-20.6)/2.15);g.save();g.lineWidth=26;g.strokeStyle='rgba(10,11,15,.75)';g.beginPath();g.arc(540,700,140,0,7);g.stroke();g.strokeStyle=Y;g.beginPath();g.arc(540,700,140,-Math.PI/2,-Math.PI/2+6.2832*u);g.stroke();g.restore();txt(u.toFixed(1).replace('.',',')+' s',540,704,86)}
 if(at(23.3,28)){const s1=Math.min(27.8,cl((t-23.25)/1.95)*27.8),s2=Math.min(36.1,cl((t-25.8)/1.95)*36.1);schild(Math.round(s1)+' m',c1[0]-(t>25.8?70:0),c1[1]-50,R,{z:62});if(t>25.75)schild(Math.round(s2)+' m',c2[0]+90,c2[1]-50,Y,{z:62})}
 if(at(32.35,35.85)){const u=(t-32.3)*1.45;const f=(v,c,p,x)=>p[2]&&p[0]>-60&&p[0]<1140&&schild(Math.round(tp(v,u)*3.6)+' km/h',p[0]+x,p[1]-64,c);f(B,'#fff',c2,60);f(A,R,c1,0)}
 if(at(35.95,39.5)||at(40.25,42.6)){schild('0 km/h',c1[0],c1[1]-64,R,{z:46});schild('? km/h',c2[0],c2[1]-64,Y,{z:t<39.5?50:62,k:1+.04*Math.sin(t*10)})}
 if(at(35.4,39.5))txt('Hier steht Auto 1',540,1180,54,Y,{k:pop(t-35.4)});
 if(at(37.87,39.5)){txt('30?',330,680,170,'#fff',{k:pop(t-37.87)});if(t>38.6)txt('50?',750,680,170,'#fff',{k:pop(t-38.6)})}
 if(at(39.55,40.25))txt('NEIN.',540,700,230,R,{k:pop(t-39.55)});
 if(at(42.6,43.45)){const u=t-42.6;txt('≈ 90',540,650,330,Y,{k:pop(u)*(1+.25*Math.exp(-u*9))});txt('km/h',540,1130,110,'#fff',{k:pop(u)})}
 if(at(44.4,46.45)){schild('48 m',c1[0]-60,c1[1]-44,R);schild('82 m',c2[0]+60,c2[1]-44,Y)}
 if(at(46.6,49.05)){schild('50 km/h: 12 m',c1[0]-90,c1[1]-60,R,{z:46,k:pop(t-46.6)});if(t>47.6)schild('100 km/h: 48 m',c2[0]+60,c2[1]-50,Y,{z:46,k:pop(t-47.6)})}
 if(at(43.6,49.05))txt('Rechenbeispiel: trockene Straße, Vollbremsung 8 m/s², 1 s Reaktion',540,1545,29,'#dfe3ea',{ls:0,st:6});
 if(at(50.9,54.45)){txt(t<52.1?'130':'130 : 2 = 65',540,600,120,'#fff',{k:pop(t-50.9)});if(t>53.1)schild('65 m Abstand',540,770,Y,{z:64,k:pop(t-53.1)})}
 if(at(58.5,60.8)){schild('TEAM 100',c1[0],c1[1]-80,R,{k:pop(t-58.54),z:56});if(t>59.55)schild('TEAM 130',c2[0],c2[1]-80,'#fff',{k:pop(t-59.58),z:56})}
 if(t>60.9){if(MARKE)txt('@psklartext',540,640,130,'#fff',{k:pop(t-61)});if(t>62.2){const k=pop(t-62.35)*(1+.025*Math.sin(t*8));g.save();g.translate(540,790);g.scale(k,k);box(-210,-58,420,116,58,R);g.restore();txt('Folgen',540,793,66,'#fff',{st:0,k})}}
 else if(MARKE)txt('@psklartext',540,1462,46,'#fff',{a:.62,ls:1,st:5});
 // Untertitel
 for(const[a,b,s,h]of CAP)if(t>=a&&t<b)txt(s.toUpperCase(),540,1340,h?124:104,h?Y:'#fff',{k:pop(t-a),mw:880});
 // Blitz
 for(const z of[9.65,17.25,30.4,42.6])if(t>=z&&t<z+.2){g.fillStyle=`rgba(255,255,255,${.85*(1-(t-z)/.2)})`;g.fillRect(0,0,W,H)}
 return cv.toDataURL('image/png')};
