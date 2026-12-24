// node thumb.js sortie.png [variante] : miniature YouTube 1280x720 (dessinée en 1920x1080)
const {chromium}=require('playwright'),path=require('path');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:720}});p.on('pageerror',e=>console.log(e.message));await p.goto('file://'+path.join(__dirname,'index.html'));await p.evaluate(v=>init().then(()=>{T=3;boil=2;c.setTransform(1,0,0,1,0,0);
const glow=(x,y,r,a)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,a);g.addColorStop(1,a.slice(0,7)+'00');c.fillStyle=g;c.fillRect(0,0,1920,1080)};
if(v=='A'){rays(1180,520,'#ff8a1f','#ff7a0a',18,0);glow(1180,560,900,'#ffe14dcc');
 // petit et faible, à gauche
 iffy({x:290,y:700,s:.85,hl:[-40,70],hr:[40,70],lean:.16},{mouth:'sad',brow:-.9,pr:.3});
 at(1210,415,2.05,-.07,()=>carriage(0,0,0,1,{m:'shout'}));
 for(const[x,y,q]of[[930,468,-1],[1492,432,1]]){line([[1210,730],[1210+q*190,690],[x,y]],40);ell(x,y,30,26,INK,0)}
 iffy({x:1210,y:975,s:1.62,hl:null,hr:null,fl:[-90,150],fr:[90,150],r:96,w:24},ex(11,{mouth:'shout',mo:.9,brow:1.1,lid:.12,bags:1,red:1}));
 big('NIGHT 1',300,960,210,'#fff',1,-.03);big('NIGHT 11',1560,880,270,'#ffe14d',1,-.04,640);
 at(600,600,1.35,-.05,()=>{poly([[-90,-34],[40,-34],[40,-86],[150,0],[40,86],[40,34],[-90,34]],'#ff2a3c',16)})}
else{c.fillStyle='#1d1740';c.fillRect(0,0,1920,1080);skyline(1080,'#352b68','#ffd66b',5);glow(620,520,900,'#7a5cff88');
 at(660,640,1,-.04,()=>head(0,0,410,ex(11,{mouth:'wave',brow:-.9,lid:.42,bags:1,red:1,px:.5,py:.4})));
 c.save();c.beginPath();c.ellipse(500,610,128,150,-.04,0,7);c.clip();c.fillStyle='#d9c6e4';c.fillRect(300,400,400,400);c.restore();line([[372,742],[628,732]],26);
 at(1560,150,1,0,()=>{line([[0,-200],[0,120]],26);carriage(60,250,1.25,1.05,{});carriage(60+cos(1.25)*700,250+sin(1.25)*700,1.25,1.05,{f:'#5b8def'})});
 big('DON’T SLEEP',960,950,270,'#ffe14d',1,-.03,1500)}
}),process.argv[3]||'A');const u=await p.evaluate(()=>{const o=document.createElement('canvas');o.width=1280;o.height=720;const x=o.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(document.querySelector('canvas'),0,0,1280,720);return o.toDataURL('image/png')});require('fs').writeFileSync(process.argv[2],Buffer.from(u.split(',')[1],'base64'));await b.close()})();
