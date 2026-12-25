// Profilbild und Banner: Auto (Zeichnung aus scene.html) vor wehender Deutschlandflagge
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.error(e));await p.goto('file://'+path.join(__dirname,'scene.html'));await p.evaluate(()=>init(2));
for(const[k,f]of[['bild','profilbild.png'],['banner','banner-youtube.png']])fs.writeFileSync(path.join(__dirname,'../profil',f),Buffer.from((await p.evaluate(k=>{
 const[w,h]=k=='bild'?[1080,1080]:[2560,1440];c.width=w;c.height=h;
 V[2].paint=[150,158,172];V[2].plate='PS';hx=540;hy=800;
 // Flagge: Streifen mit Wellen, y0..y1
 const flag=(y0,y1,amp,len)=>{const H=(y1-y0)/3;for(let x=0;x<w;x+=2){const ph=x/len*6.283,dy=amp*Math.sin(ph)+amp*.35*Math.sin(ph*2.1+1),s=Math.cos(ph)*.5+.35*Math.cos(ph*2.1+1);
  [['16','16','18'],['221','10','20'],['255','204','0']].forEach((q,i)=>{const m=1-.2*s-.08,a=i==0?14*(1-s):0;g.fillStyle=`rgb(${q.map(v=>Math.max(0,Math.min(255,v*m+a))|0)})`;const t=i==0?-50:y0+i*H+dy,e=i==2?h+50:y0+(i+1)*H+dy+1;g.fillRect(x,t,2,e-t)})}};
 const auto=(X,Y,B)=>{const t=0,z=5.1+.45*Math.sin(1),[cx,by]=pr(.35,0,z),u=F/z/100,s=B/(200*u);g.save();g.translate(X,Y);g.scale(s,s);g.translate(-cx,-by);car(t);g.restore()};
 const vig=(x,y,r0,r1,a)=>{const q=g.createRadialGradient(x,y,r0,x,y,r1);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,`rgba(0,0,0,${a})`);g.fillStyle=q;g.fillRect(0,0,w,h)};
 const txt=(s,x,y,z,col,al)=>{g.save();g.translate(x,y);g.transform(1,0,-.14,1,0,0);g.font=`700 ${z}px IB`;g.letterSpacing=(-z*.04)+'px';g.textAlign=al;g.textBaseline='alphabetic';g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=20;g.fillStyle=col;g.fillText(s,0,0);const m=g.measureText(s).width;g.restore();return m};
 if(k=='bild'){flag(0,1080,20,900);vig(540,540,380,800,.6);txt('PS',540,312,262,'#fff','center');auto(540,880,770)}
 else{flag(400,1040,26,1500);vig(1280,720,700,1650,.65);
  const q=g.createLinearGradient(0,508,0,932);/* sichere Mitte 1546x423 */
  auto(840,905,560);g.fillStyle='rgba(8,9,12,.82)';g.beginPath();g.roundRect(1180,560,850,322,28);g.fill();
  const m=txt('PS ',1235,735,142,'#fff','left');txt('Klartext',1235+m,735,142,'#ffc23d','left');
  g.shadowBlur=0;g.fillStyle='#e4e6ea';g.font='700 45px IB';g.letterSpacing='0px';g.textAlign='left';g.textBaseline='alphabetic';g.fillText('Autowissen. Kurz. Klar. Ehrlich.',1236,822)}
 return c.toDataURL('image/png')},k)).split(',')[1],'base64'));await b.close()})();
