// Einblendungen als transparentes Bild je Frame. karte.html?ohne = ohne Kontoname
const W=1080,H=1920,Y='#ffd21f',R='#e8352b',GR='#37c871',D='#14161b',cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),es=u=>1-Math.pow(1-cl(u),3),pop=u=>u<0?0:u<.12?.8+u/.12*.26:u<.2?1.06-(u-.12)/.08*.06:1;let g,cv;
window.init2=async()=>{cv=document.getElementById('c');cv.width=W;cv.height=H;g=cv.getContext('2d');await document.fonts.load('700 80px IB')};
function txt(s,x,y,z,col='#fff',o={}){g.save();g.translate(x,y);g.rotate(o.r||0);g.scale(o.k??1,o.k??1);g.globalAlpha=o.a??1;g.font=`700 ${z}px IB`;g.letterSpacing=(o.ls??-z*.03)+'px';g.textAlign=o.al||'center';g.textBaseline='middle';const w=g.measureText(s).width;if(w>(o.mw||900)){const q=(o.mw||900)/w;g.scale(q,q)}if(o.st!==0){g.lineJoin='round';g.lineWidth=z*.17;g.strokeStyle='rgba(8,9,12,.95)';g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=18;g.shadowOffsetY=5;g.strokeText(s,0,0);g.shadowColor='transparent'}g.fillStyle=col;g.fillText(s,0,0);g.restore()}
const box=(x,y,w,h,r,c)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const tafel=(s,y,z,c=Y,f=D,k=1)=>{g.save();g.translate(540,y);g.scale(k,k);g.font=`700 ${z}px IB`;g.letterSpacing=-z*.03+'px';const w=Math.min(940,g.measureText(s).width+z*.8);g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=22;box(-w/2,-z*.75,w,z*1.5,z*.22,c);g.restore();txt(s,540,y+z*.04,z,f,{st:0,k,mw:890})};
// Schemazeichnung, bewusst kein Abbild eines echten Dokuments
function ausweis(cx,cy,k,o={}){g.save();g.translate(cx,cy);g.rotate(o.r||0);g.scale(k,k);g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=50;g.shadowOffsetY=20;box(-430,-272,860,544,40,'#f3c9d3');g.shadowColor='transparent';
 const q=g.createLinearGradient(-430,-272,430,272);q.addColorStop(0,'rgba(255,255,255,.5)');q.addColorStop(.5,'rgba(255,255,255,0)');q.addColorStop(1,'rgba(210,110,140,.35)');box(-430,-272,860,544,40,q);
 txt('FÜHRERSCHEIN',60,-212,58,'#7d2f48',{st:0,ls:4});box(-392,-238,120,54,10,'#2b4fa8');txt('MUSTER',-332,-210,25,'#fff',{st:0,ls:1});
 box(-392,-150,220,280,18,'#dfa5b5');g.fillStyle='#a8657a';g.beginPath();g.arc(-282,-50,54,0,7);g.fill();g.beginPath();g.ellipse(-282,120,88,92,0,Math.PI,0);g.fill();
 const z=(n,s,x,y,c)=>{txt(n,x,y,32,'#7d2f48',{st:0,al:'left',ls:0});txt(s,x+62,y,40,c||'#2a1a20',{st:0,al:'left',ls:0})};
 z('1.','Mustermann',-130,-128);z('2.','Max',-130,-68);z('3.','01.01.1980',-130,-8);
 const h4a=o.a,h4b=o.b;if(h4a){box(-146,20,400,78,14,Y);g.lineWidth=7;g.strokeStyle=R;g.beginPath();g.roundRect(-146,20,400,78,14);g.stroke()}
 z('4a.',o.j?'':'15.06.2003',-130,60);if(o.j)txt('15.06.'+o.j,-68,60,44,'#c01f16',{st:0,al:'left',ls:0});
 if(h4b){box(-146,108,400,78,14,'#fff');g.lineWidth=7;g.strokeStyle=R;g.beginPath();g.roundRect(-146,108,400,78,14);g.stroke()}z('4b.','———',-130,146);z('9.','B',-130,222);
 g.restore()}
const stempel=(s,x,y,z,u,c=R)=>{if(u<0)return;const k=1+1.6*Math.pow(1-cl(u/.14),2);g.save();g.translate(x,y);g.rotate(-.2);g.scale(k,k);g.globalAlpha=cl(u/.08);g.font=`700 ${z}px IB`;g.letterSpacing='2px';const w=g.measureText(s).width+z*.7;box(-w/2,-z*.72,w,z*1.44,16,'rgba(255,255,255,.93)');g.lineWidth=z*.1;g.strokeStyle=c;g.beginPath();g.roundRect(-w/2,-z*.72,w,z*1.44,16);g.stroke();g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';g.fillText(s,0,z*.05);g.restore()};
const haken=(x,y,s,u,c=GR)=>{g.save();g.lineCap=g.lineJoin='round';g.lineWidth=s*.22;g.strokeStyle=c;const v=es(u/.3);g.setLineDash([s*2.1*v,999]);g.beginPath();g.moveTo(x-s*.5,y);g.lineTo(x-s*.12,y+s*.4);g.lineTo(x+s*.6,y-s*.45);g.stroke();g.restore()};
const dunkel=a=>{g.fillStyle=`rgba(8,10,16,${a})`;g.fillRect(0,0,W,H)};
const MARKE=!/ohne/.test(location.search);
window.karte=(t,CAP)=>{g.clearRect(0,0,W,H);const at=(a,b)=>t>=a&&t<b;
 // Verläufe: oben und hinter den Untertiteln
 for(const[a,b,c]of[[0,480,.5]]){const q=g.createLinearGradient(0,a,0,b);q.addColorStop(0,`rgba(5,6,10,${c})`);q.addColorStop(1,'rgba(5,6,10,0)');g.fillStyle=q;g.fillRect(0,a,W,b-a)}
 // Haken: STOPP
 if(at(0,.8)){dunkel(.25);g.save();g.translate(540,700);const k=.96+.04*pop(t+.12);g.scale(k,k);const p=(r,c)=>{g.fillStyle=c;g.beginPath();for(let i=0;i<8;i++){const w=Math.PI/8+i*Math.PI/4;g.lineTo(r*Math.cos(w),r*Math.sin(w))}g.fill()};p(360,'#fff');p(335,R);g.restore();txt('STOPP',540,706,190,'#fff',{st:0,ls:2,mw:600})}
 if(at(.8,2.6))ausweis(540,700+900*(1-es((t-1.2)/.35)),.86,{r:-.07});
 if(at(2.6,4.72)){ausweis(540,700,.86+.03*(t-2.6),{r:-.07+.02*(t-2.6)});stempel('UNGÜLTIG?',540,730,130,t-3.92)}
 // Karte erklären
 if(at(6.2,14.05)){dunkel(.42*cl((t-6.2)/.2));const z=es((t-7.84)/.45),jj=t<9.68?0:t<11.12?2002:t<12.56?2003:2004;ausweis(540-20*z,680-40*z,(.86+.32*z)*(.9+.1*pop(t-6.2)),{a:t>7.84,j:jj});
  if(t>9.68){[[2002,9.68,215],[2003,11.12,540],[2004,12.56,865]].forEach(([j,a,x])=>{if(t>a)txt(''+j,x,1100,104,Y,{k:pop(t-a)})})}}
 if(at(14.05,15.68)){ausweis(540,680,.86,{r:.05});stempel('LÄUFT AB',540,700,130,t-14.5)}
 // Datum
 if(at(15.68,19.3)){const k=pop(t-15.8);g.save();g.translate(540,690);g.scale(k,k);g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=50;box(-330,-350,660,700,44,'#fff');g.shadowColor='transparent';g.fillStyle=R;g.beginPath();g.roundRect(-330,-350,660,180,[44,44,0,0]);g.fill();g.restore();txt('JANUAR',540,432,100,'#fff',{st:0,k,ls:4});txt('19',540,680,330,D,{st:0,k});if(t>17.04)txt('2027',540,930,130,R,{st:0,k:pop(t-17.04)})}
 if(at(19.3,22.85)){dunkel(.42);const z=es((t-20.4)/.4);ausweis(540-20*z,680-60*z,.86+.32*z,{b:t>20.5});if(t>22.18)txt('kein Ablaufdatum',540,1090,92,Y,{k:pop(t-22.18)})}
 if(at(24.34,26)){tafel('Fahrerlaubnis',560,92,'#fff',D,pop(t-24.5));if(t>25.22){g.save();g.fillStyle=GR;g.beginPath();g.arc(540,810,130*pop(t-25.22),0,7);g.fill();g.restore();haken(530,815,130,t-25.25,'#fff')}}
 if(at(27.86,29.1)){txt('10 €',540,700,360,Y,{k:pop(t-27.86)*(1+.2*Math.exp(-(t-27.86)*9))});txt('Verwarnungsgeld',540,930,72,'#fff',{k:pop(t-28)})}
 if(at(29.3,31.65)){tafel('AUSLAND',600,120,'#1d4fa3','#fff',pop(t-29.3));if(t>30.82)txt('!',540,850,300,Y,{k:pop(t-30.82)*(1+.05*Math.sin(t*22))})}
 if(at(32.02,34.9)){tafel('MIETWAGEN',600,112,'#fff',D,pop(t-32.02));stempel('KEIN AUTO?',540,820,112,t-33.54)}
 // Liste
 if(at(36.18,38.2)){[['Prüfung',36.18,560],['Sehtest',37.14,790]].forEach(([s,a,y])=>{if(t>a){const k=pop(t-a);tafel(s,y,130,'#fff',D,k);g.save();g.lineWidth=20;g.lineCap='round';g.strokeStyle=R;g.beginPath();const v=es((t-a-.2)/.25);if(v>0){g.moveTo(250,y+10);g.lineTo(250+580*v,y+10-20*v);g.stroke()}g.restore()}});txt('gilt für Pkw- und Motorradklassen',540,960,42,'#fff',{ls:0})}
 if(at(38.2,40.95)){g.save();const k=pop(t-38.2);g.translate(540,700);g.scale(k,k);box(-400,-270,800,540,40,'rgba(255,255,255,.96)');g.restore();[['Ausweis',38.26,540],['Passfoto',38.98,700],['Alter Führerschein',39.78,860]].forEach(([s,a,y])=>{if(t>a){haken(230,y,64,t-a);txt(s,310,y,74,D,{st:0,al:'left',mw:590})}})}
 if(at(41.14,43.4)){txt('≈ 25 €',540,670,300,GR,{k:pop(t-41.14)});txt('Gebühr je nach Behörde',540,880,54,'#fff',{ls:0,k:pop(t-41.4)})}
 // Ausnahmen
 if(at(44,50.15)){tafel('AUSNAHME 1',420,66,R,'#fff',pop(t-44));if(t>45.36)txt('vor 1953',540,600,170,'#fff',{k:pop(t-45.36)});if(t>46.48)txt('geboren',540,740,90,'#fff',{k:pop(t-46.48)});if(t>48.4)tafel('Frist: 19.01.2033',930,96,Y,D,pop(t-48.4))}
 if(at(50.24,55.55)){tafel('AUSNAHME 2',420,66,R,'#fff',pop(t-50.24));[[2005,50.96,215],[2006,52.16,540],[2007,52.88,865]].forEach(([j,a,x])=>{if(t>a)txt(''+j,x,640,104,'#fff',{k:pop(t-a),mw:250})});if(t>54.32)tafel('Frist: 19.01.2028',870,96,Y,D,pop(t-54.32))}
 if(at(55.76,59.35)){const k=pop(t-55.76)*(1+.03*Math.sin(t*9));g.save();g.translate(540,720);g.scale(k,k);g.fillStyle=Y;g.beginPath();g.arc(0,0,190,0,7);g.fill();g.fillStyle=D;g.beginPath();g.moveTo(115,-10);g.lineTo(15,-105);g.lineTo(15,-50);g.quadraticCurveTo(-105,-40,-120,95);g.quadraticCurveTo(-60,25,15,28);g.lineTo(15,85);g.closePath();g.fill();g.restore()}
 if(t>59.44){const k=pop(t-59.5);ausweis(540,560,.72*k,{a:1,j:Math.floor(t*6)%2?'20??':'19??',r:-.04});if(t>61.12){const q=pop(t-61.12);g.save();g.translate(540,960);g.scale(q,q);box(-400,-62,800,124,62,'#fff');g.restore();txt('Bei mir steht …',200,962,56,'#7a7f88',{st:0,al:'left',ls:0,k:q})}}
 if(MARKE)txt('@psklartext',540,1478,46,'#fff',{a:.62,ls:1});
 for(const[a,b,s,h]of CAP)if(t>=a&&t<b&&t>=.8)txt(s.toUpperCase(),540,1320,h?124:104,h?Y:'#fff',{k:pop(t-a),mw:880});
 for(const z of[2.6,15.68,27.7,43.4])if(t>=z&&t<z+.2)(g.fillStyle=`rgba(255,255,255,${.8*(1-(t-z)/.2)})`,g.fillRect(0,0,W,H));
 return cv.toDataURL('image/png')};
