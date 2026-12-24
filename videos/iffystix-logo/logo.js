// node logo.js : logos IFFYSTIX (dessin de Iffy + nom), dossier courant du script
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log(e.message));await p.goto('file://'+path.join(__dirname,'../stronger-no-sleep/src/index.html'));await p.evaluate(()=>init());
for(const[n,w,h]of[['logo-rond-1024',1024,1024],['logo-complet-transparent',2000,900],['logo-complet-fond',2000,900],['filigrane-150',150,150]]){const u=await p.evaluate(([n,w,h])=>{const v=document.querySelector('canvas');v.width=w;v.height=h;c=v.getContext('2d');T=3;boil=2;
const face=(x,y,r)=>head(x,y,r,{mouth:'grin',mo:.6,brow:.75,lid:.3,bags:.7,pr:.36,px:.25,rot:-.06});
const burst=(x,y,R)=>{c.fillStyle='#ffb52e';c.fillRect(0,0,w,h);c.fillStyle='#ff9a1a';for(let i=0;i<14;i++){const a=i*Math.PI/7;c.beginPath();c.moveTo(x,y);c.arc(x,y,R,a,a+Math.PI/14);c.fill()}};
// X fait de deux bâtons du bonhomme
const word=(x,y,s)=>{c.save();c.translate(x,y);c.rotate(-.04);text('IFFY',0,-s*.46,s,'#fff',INK,.2);text('STIX',s*.06,s*.46,s,'#ffe14d',INK,.2);c.restore()};
if(n=='logo-rond-1024'){burst(512,560,900);face(490,600,268)}
if(n=='filigrane-150'){c.scale(150/1024,150/1024);face(480,620,300)}
if(n.startsWith('logo-complet')){if(n.endsWith('fond'))burst(560,480,2400);face(520,540,235);word(1330,460,380)}
return v.toDataURL('image/png')},[n,w,h]);fs.writeFileSync(path.join(__dirname,n+'.png'),Buffer.from(u.split(',')[1],'base64'))}await b.close()})();
