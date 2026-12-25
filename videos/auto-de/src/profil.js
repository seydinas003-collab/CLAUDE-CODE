// Profilbild und Banner: echtes Auto (Foto, freigestellt) vor wehender Deutschlandflagge
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.error(e));await p.goto('file://'+path.join(__dirname,'scene.html'));await p.evaluate(()=>init(2));
await p.evaluate(async u=>{const i=new Image();i.src=u;await i.decode();const k=document.createElement('canvas');k.width=i.width;k.height=i.height;const q=k.getContext('2d');q.drawImage(i,0,0);
 // echtes Kennzeichen durch "PS" ersetzen
 q.save();q.transform(1.02,-.40,-.1,1.017,1678,747);q.fillStyle='#e9ebee';q.beginPath();q.roundRect(-1,-1,102,63,4);q.fill();q.fillStyle='#1d4fb8';q.beginPath();q.roundRect(-1,-1,15,63,[4,0,0,4]);q.fill();q.fillStyle='#15171b';q.font='700 50px IB';q.textAlign='center';q.textBaseline='middle';q.fillText('PS',57,33);q.restore();window.foto=k},'data:image/png;base64,'+fs.readFileSync(path.join(__dirname,'../profil/auto-freigestellt.png'),'base64'));
for(const[k,f]of[['bild','profilbild.png'],['banner','banner-youtube.png']])fs.writeFileSync(path.join(__dirname,'../profil',f),Buffer.from((await p.evaluate(k=>{
 const[w,h]=k=='bild'?[1080,1080]:[2560,1440];c.width=w;c.height=h;
 V[2].paint=[150,158,172];V[2].plate='PS';hx=540;hy=800;
 // Flagge: Streifen mit Wellen, y0..y1
 const flag=(y0,y1,amp,len)=>{const H=(y1-y0)/3;for(let x=0;x<w;x+=2){const ph=x/len*6.283,dy=amp*Math.sin(ph)+amp*.35*Math.sin(ph*2.1+1),s=Math.cos(ph)*.5+.35*Math.cos(ph*2.1+1);
  [['16','16','18'],['221','10','20'],['255','204','0']].forEach((q,i)=>{const m=1-.2*s-.08,a=i==0?14*(1-s):0;g.fillStyle=`rgb(${q.map(v=>Math.max(0,Math.min(255,v*m+a))|0)})`;const t=i==0?-50:y0+i*H+dy,e=i==2?h+50:y0+(i+1)*H+dy+1;g.fillRect(x,t,2,e-t)})}};
 // B = Breite des Autos, X = Mitte, Y = Unterkante (Auto im Foto: x 90..1855, y 105..958)
 const auto=(X,Y,B)=>{const k=B/1765;g.save();g.translate(X-B/2,Y-853*k);g.scale(k,k);
  for(const[x,y,r,sy,al]of[[900,800,980,.2,.75],[1180,850,700,.13,.9],[200,470,260,.18,.7]]){g.save();g.translate(x,y);g.scale(1,sy);const q=g.createRadialGradient(0,0,0,0,0,r);q.addColorStop(0,`rgba(0,0,0,${al})`);q.addColorStop(.6,`rgba(0,0,0,${al*.6})`);q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(-r,-r,2*r,2*r);g.restore()}
  g.filter='contrast(1.12) brightness(1.08)';g.imageSmoothingQuality='high';g.drawImage(foto,-90,-105);g.filter='none';g.restore()};
 const vig=(x,y,r0,r1,a)=>{const q=g.createRadialGradient(x,y,r0,x,y,r1);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,`rgba(0,0,0,${a})`);g.fillStyle=q;g.fillRect(0,0,w,h)};
 const txt=(s,x,y,z,col,al)=>{g.save();g.translate(x,y);g.transform(1,0,-.14,1,0,0);g.font=`700 ${z}px IB`;g.letterSpacing=(-z*.04)+'px';g.textAlign=al;g.textBaseline='alphabetic';g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=20;g.fillStyle=col;g.fillText(s,0,0);const m=g.measureText(s).width;g.restore();return m};
 if(k=='bild'){flag(0,1080,20,900);vig(540,540,380,800,.6);txt('PS',540,300,255,'#fff','center');auto(540,862,930)}
 else{flag(400,1040,26,1500);vig(1280,720,700,1650,.65);
  const q=g.createLinearGradient(0,508,0,932);/* sichere Mitte 1546x423 */
  auto(845,905,650);g.fillStyle='rgba(8,9,12,.82)';g.beginPath();g.roundRect(1190,560,845,322,28);g.fill();
  const m=txt('PS ',1240,735,142,'#fff','left');txt('Klartext',1240+m,735,142,'#ffc23d','left');
  g.shadowBlur=0;g.fillStyle='#e4e6ea';g.font='700 45px IB';g.letterSpacing='0px';g.textAlign='left';g.textBaseline='alphabetic';g.fillText('Autowissen. Kurz. Klar. Ehrlich.',1241,822)}
 return c.toDataURL('image/png')},k)).split(',')[1],'base64'));await b.close()})();
