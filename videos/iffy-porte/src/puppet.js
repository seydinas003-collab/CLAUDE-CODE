import{TX}from'./lang.js';
// Pantin 2D vectoriel : dessine dans un canvas, image par image. Unites : ~cm, pieds a y=0, y vers le haut.
export const INK='#2b1a26';
const OUT=3.8, LIMB=5.7, LEG=28;  // LEG : allonge des jambes mesuree sur les references
export const REST={x:0,y:0,lean:0,head:0,hx:0,hy:0,sq:1,look:0,lookY:0,eyes:'flat',brow:0,browH:0,browAsym:0,mouth:'smirk',mo:0,
  aL:[-31,72],aR:[31,72],bL:1,bR:1,fL:[-10,0],fR:[11,0],hip:0,sweat:0,back:0,pL:null,pR:null,rL:0,rR:0,sL:1,sR:1,flip:1,blush:0,shake:0,legs:1,tie:0,zzz:0,zr:0,kiss:0};
const lerp=(a,b,k)=>a+(b-a)*k;
export function mix(a,b,k){const o={...a};for(const n in b){const x=a[n],y=b[n];
  if(typeof y==='number'&&typeof x==='number')o[n]=lerp(x,y,k);
  else if(Array.isArray(y)&&Array.isArray(x))o[n]=y.map((v,i)=>lerp(x[i],v,k));
  else o[n]=k>.12?y:x;}return o;}
export const backOut=(k,s=1.5)=>{k=Math.min(1,Math.max(0,k));const u=k-1;return 1+(s+1)*u*u*u+s*u*u;};
export function poseAt(keys,t){let s={...REST};for(const k of keys){if(t<k.t)break;const d=k.d??.24;s=mix(s,k.p,d===0?1:(k.e==='lin'?Math.min(1,(t-k.t)/d):backOut((t-k.t)/d,k.o??1.5)));}return s;}
const h1=n=>{const x=Math.sin(n*127.1)*43758.5453;return x-Math.floor(x);};
// Couche vivante : rien n'est jamais immobile
export function alive(p,t,seed,o={}){const q={...p},a=o.amp??1,w=t*6.283;
  q.sq=p.sq*(1+.016*a*Math.sin(w*1.05+seed));
  q.lean=p.lean+.022*a*Math.sin(w*.43+seed*2)+.01*a*Math.sin(w*.91+seed);
  q.head=p.head+.045*a*Math.sin(w*.52+seed*3+.8)+.02*a*Math.sin(w*1.3+seed);
  q.hx=p.hx+1.2*a*Math.sin(w*.43+seed*2-.6);q.hy=p.hy+1.1*a*Math.sin(w*1.05+seed-.5);
  q.aL=[p.aL[0]+1.6*a*Math.sin(w*.7+seed),p.aL[1]+1.8*a*Math.sin(w*.95+seed+1)];
  q.aR=[p.aR[0]+1.6*a*Math.sin(w*.66+seed+2),p.aR[1]+1.8*a*Math.sin(w*1.02+seed+3)];
  const c=Math.floor(t/1.7+seed*.37),bt=(c+.25+.5*h1(c+seed*9)-seed*.37)*1.7;
  if(!o.noblink&&t>bt&&t<bt+.13&&(p.eyes==='flat'||p.eyes==='wide'||p.eyes==='angry'))q.eyes='closed';
  if(p.shake){const n=Math.floor(t*30);q.x+=(h1(n+seed)-.5)*p.shake;q.hx+=(h1(n+7+seed)-.5)*p.shake*1.4;q.head+=(h1(n+3)-.5)*p.shake*.02;}
  return q;}
export function run(p,t,rate=3.1,amp=1){const f=t*rate*6.283,q={...p};
  q.fL=[Math.sin(f)*34*amp,Math.max(0,Math.cos(f))*28*amp];q.fR=[Math.sin(f+3.1416)*34*amp,Math.max(0,Math.cos(f+3.1416))*28*amp];
  q.y=p.y+Math.abs(Math.sin(f))*6*amp;q.head=p.head+Math.sin(f*2)*.07;q.hy=p.hy-Math.abs(Math.cos(f))*3;
  if(!p.lockL)q.aL=[-20-Math.sin(f)*20,86+Math.cos(f)*10];if(!p.lockR)q.aR=[22+Math.sin(f)*20,86-Math.cos(f)*10];return q;}
export function laugh(p,t){const f=t*5.6*6.283,q={...p};q.hy=p.hy+Math.sin(f)*2.6;q.sq=p.sq*(1+.022*Math.sin(f+1));q.mo=.72+.28*Math.sin(f);q.lean=p.lean+Math.sin(f*.5)*.03;return q;}

function limb(c,x0,y0,x1,y1,len,bend,w=LIMB){let dx=x1-x0,dy=y1-y0,d=Math.hypot(dx,dy)||1;const L=Math.max(len,d*1.004),h=Math.sqrt(Math.max(0,L*L-d*d))*-.62*bend;
  const mx=(x0+x1)/2-dy/d*h,my=(y0+y1)/2+dx/d*h;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.strokeStyle=INK;
  c.beginPath();c.moveTo(x0,y0);const a=.62;c.bezierCurveTo(lerp(x0,mx,a)+(mx-x0)*.22,lerp(y0,my,a)+(my-y0)*.22,lerp(x1,mx,a)+(mx-x1)*.22,lerp(y1,my,a)+(my-y1)*.22,x1,y1);c.stroke();return[mx,my];}
function hand(c,x,y){c.fillStyle=INK;c.beginPath();c.arc(x,y,4.9,0,7);c.fill();c.strokeStyle='rgba(150,120,140,.55)';c.lineWidth=.8;c.beginPath();c.arc(x-.3,y+.4,1.5,0,7);c.stroke();}
function bodyPath(c,w,h){const b=w/2,t=b*.8;c.beginPath();c.moveTo(-t+3,h);c.bezierCurveTo(-t-3,h-2,-b,h*.55,-b,h*.27);c.bezierCurveTo(-b,-h*.05,-b*.62,0,0,0);c.bezierCurveTo(b*.62,0,b,-h*.05,b,h*.27);c.bezierCurveTo(b,h*.55,t+3,h-2,t-3,h);c.closePath();}
function headPath(c){c.beginPath();c.moveTo(0,33);c.bezierCurveTo(21,33.5,37.5,22,37,4);c.bezierCurveTo(36.4,-15,20,-34,0,-34);c.bezierCurveTo(-20,-34,-36.4,-15,-37,4);c.bezierCurveTo(-37.5,22,-21,33.5,0,33);c.closePath();}
const F=(c,f,lw=2.6)=>{c.fillStyle=f;c.fill();if(lw){c.lineWidth=lw;c.strokeStyle=INK;c.stroke();}};
const line=(c,pts,w,col=INK)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke();};
const txt=(c,s,x,y,sz,col,font='Work Sans',al='center')=>{c.save();c.translate(x,y);c.scale(1,-1);c.fillStyle=col;c.font=`900 ${sz}px "${font}"`;c.textAlign=al;c.textBaseline='middle';c.fillText(s,0,0);c.restore();};

function eye(c,x,y,type,p,s){const lx=p.look*2.2,ly=p.lookY*2.4;c.lineCap='round';
  if(type==='wide'||type==='tiny'){c.beginPath();c.ellipse(x,y+1,8*s,8.4,0,0,7);c.fillStyle='#fff';c.fill();c.lineWidth=2.1;c.strokeStyle=INK;c.stroke();c.beginPath();c.arc(x+lx*1.5,y+1+ly*1.3,type==='tiny'?1.7:3,0,7);c.fillStyle=INK;c.fill();return;}
  if(type==='happy'){c.lineWidth=2.4;c.strokeStyle=INK;c.beginPath();c.arc(x,y-2.5,6*s,.35,2.79);c.stroke();return;}
  if(type==='closed'){line(c,[[x-6.2*s,y],[x+6.2*s,y]],2.4);return;}
  if(type==='squint'){const d=x<0?1:-1;line(c,[[x-5*d*s,y+5],[x+4*d*s,y],[x-5*d*s,y-5]],3);return;}
  const ang=type==='angry'?(x<p._cx?-1:1)*2.6:0;                     // 'flat' : paupiere lourde + pupille ovale dessous
  c.save();c.beginPath();c.moveTo(x-12,y+2-ang);c.lineTo(x+12,y+2+ang);c.lineTo(x+12,y-16);c.lineTo(x-12,y-16);c.closePath();c.clip();
  c.beginPath();c.ellipse(x+lx,y-1.6+ly,3.3*s,5,0,0,7);c.fillStyle=INK;c.fill();c.restore();line(c,[[x-6.4*s,y+2-ang*.7],[x+6.4*s,y+2+ang*.7]],2.3);}
function mouth(c,x,y,p){const m=p.mouth,o=Math.max(0,p.mo);c.lineCap='round';c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=2.4;
  if(o>.08&&m!=='teeth'&&m!=='grin'){const w=m==='O'?6+o*2.5:9.5-o*1.2,h=2+o*(m==='O'?13:9.5),P=()=>{c.beginPath();if(m==='O')c.ellipse(x,y-h*.3,w,h,0,0,7);else{c.moveTo(x-w,y+1.5);c.quadraticCurveTo(x,y+3.2,x+w,y+1.5);c.bezierCurveTo(x+w,y-h*1.35,x-w,y-h*1.35,x-w,y+1.5);}c.closePath();};
    c.save();P();c.fillStyle='#4a1420';c.fill();c.clip();c.fillStyle='#d9576a';c.beginPath();c.ellipse(x,y-h*(m==='O'?1.2:.95),w*.75,h*.42,0,0,7);c.fill();if(m!=='O'&&o>.3){c.fillStyle='#fff';c.fillRect(x-w,y-.6,w*2,5);}c.restore();P();c.stroke();return;}
  c.beginPath();
  if(m==='smirk'){c.moveTo(x-5,y-1);c.quadraticCurveTo(x+2,y-4,x+8,y+2.4);c.stroke();}
  else if(m==='flat'){c.moveTo(x-5,y);c.lineTo(x+5,y);c.stroke();}
  else if(m==='frown'){c.moveTo(x-7,y-3);c.quadraticCurveTo(x,y+4,x+7,y-3);c.stroke();}
  else if(m==='O'){c.ellipse(x,y,3.4,3,0,0,7);c.fillStyle=INK;c.fill();}
  else if(m==='open'){c.ellipse(x,y,5,2.6,0,0,7);c.fillStyle=INK;c.fill();}
  else{const g=m==='grin',w=12+o*2.5,h=g?7+o*9:5+o*3,P=()=>{c.beginPath();if(g){c.moveTo(x-w,y+4);c.quadraticCurveTo(x,y+.5,x+w,y+4);c.bezierCurveTo(x+w*.9,y-h*1.2,x-w*.9,y-h*1.2,x-w,y+4);c.closePath();}else c.roundRect(x-w*.85,y-h,w*1.7,h*2,4);};
    c.save();P();c.fillStyle=o>.25&&g?'#4a1420':'#fff';c.fill();c.clip();
    if(o>.25&&g){c.fillStyle='#fff';c.fillRect(x-w,y-.5,w*2,6);c.fillStyle='#d9576a';c.beginPath();c.ellipse(x,y-h*.8,w*.55,h*.36,0,0,7);c.fill();}
    else{c.lineWidth=1.5;c.beginPath();for(let i=-2;i<=2;i++){c.moveTo(x+i*4.4,y-20);c.lineTo(x+i*4.4,y+20);}c.moveTo(x-20,y);c.lineTo(x+20,y);c.stroke();}
    c.restore();P();c.lineWidth=2.3;c.stroke();}}

// ---------- Costumes ----------
// Reflet « gelatine » : lueur interieure floue + filet net qui longe le contour + point brillant ; k = glissement de la lumiere
export function gel(c,P,x0,y0,x1,y1,k=0,a=1,o={}){const S=Math.abs(c.getTransform().d)||1,w=x1-x0,h=y1-y0,cx=(x0+x1)/2,cy=(y0+y1)/2;c.save();P();c.clip();
 c.globalCompositeOperation='source-atop';
 c.save();c.filter=`blur(${(2.6*S).toFixed(1)}px)`;const g=c.createLinearGradient(x0,0,x1,0),L=.62-.3*k,R=.42+.3*k;g.addColorStop(0,`rgba(255,255,255,${L*a})`);g.addColorStop(.3,'rgba(255,255,255,0)');g.addColorStop(.7,'rgba(255,255,255,0)');g.addColorStop(1,`rgba(255,244,225,${R*a})`);c.strokeStyle=g;c.lineWidth=w*.3;P();c.stroke();
 const b=c.createRadialGradient(cx-w*(.17-.1*k),cy+h*.14,0,cx-w*(.17-.1*k),cy+h*.14,w*.42);b.addColorStop(0,`rgba(255,255,255,${.42*a})`);b.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=b;c.fillRect(x0,y0,w,h);c.restore();
 const q=o.in??.8,qy=o.iny??.86;c.save();c.translate(cx,cy);c.scale(q,qy);c.translate(-cx,-cy);const e=c.createLinearGradient(x0,y1,x1,y0);e.addColorStop(0,'rgba(255,255,255,0)');e.addColorStop(.2,`rgba(255,255,255,${(.95-.35*k)*a})`);e.addColorStop(.36,`rgba(255,255,255,${.9*a})`);e.addColorStop(.47,'rgba(255,255,255,0)');e.addColorStop(.56,'rgba(255,255,255,0)');e.addColorStop(.74,`rgba(255,246,228,${(.6+.35*k)*a})`);e.addColorStop(.9,'rgba(255,255,255,0)');
 c.strokeStyle=e;c.lineWidth=o.lw??2;c.lineCap='round';P();c.stroke();c.restore();
 if(!o.nodot){c.fillStyle=`rgba(255,255,255,${.95*a})`;c.beginPath();c.ellipse(x0+w*(.24+.1*k),y1-h*.17,w*.05,h*.035,.5,0,7);c.fill();}
 c.restore();}
const dot=(c,x,y,r)=>{c.fillStyle='rgba(255,255,255,.95)';c.beginPath();c.arc(x-r*.35,y+r*.4,r*.36,0,7);c.fill();};
const shine=(c,w,h,a=.5)=>{c.save();c.globalAlpha=a;c.strokeStyle='#fff';c.lineWidth=2;c.lineCap='round';c.beginPath();c.moveTo(-w*.36,h*.3);c.quadraticCurveTo(-w*.38,h*.6,-w*.28,h*.85);c.stroke();c.restore();};
export const CAST={
 guy:{body:['#f2a03a','#d9771e','#ffbe5c'],w:45,h:66,
  cloth(c,w,h,p){c.strokeStyle='#b85a12';c.lineWidth=1.6;for(let i=0;i<4;i++){c.beginPath();c.moveTo(-w,h*.2+i*10);c.quadraticCurveTo(0,h*.12+i*10,w,h*.2+i*10);c.globalAlpha=.35;c.stroke();}c.globalAlpha=1;
   if(p.back)return;const l=p.look*4;c.fillStyle='#fff6e6';c.beginPath();c.moveTo(l-11,h+3);c.lineTo(l,h-13);c.lineTo(l+11,h+3);c.closePath();F(c,'#fff6e6',2);
   c.beginPath();c.moveTo(l-3.4,h-8);c.lineTo(l+3.4,h-8);c.lineTo(l+2.6,h-14);c.lineTo(l+5.5+p.tie*8,h-37);c.lineTo(l+p.tie*10,h-43);c.lineTo(l-5.5+p.tie*8,h-37);c.lineTo(l-2.6,h-14);c.closePath();F(c,'#c8283c',2);
   c.strokeStyle='#ffd9dd';c.lineWidth=1.6;for(let i=0;i<3;i++){c.beginPath();c.moveTo(l-4+p.tie*i*2,h-21-i*7);c.lineTo(l+4+p.tie*i*2,h-18-i*7);c.stroke();}
   c.beginPath();c.roundRect(l+11,h-31,11,12,2);F(c,'#e58a2a',1.7);line(c,[[l+14,h-18],[l+14,h-25]],1.8,'#2b62b8');line(c,[[l+18,h-18],[l+18,h-25]],1.8,'#c8283c');},
  hair(c,p){const k=p.look*5;if(p.back){c.beginPath();c.moveTo(-36,-8);c.bezierCurveTo(-44,20,-26,42,2,41);c.bezierCurveTo(28,42,44,20,36,-8);c.bezierCurveTo(20,-17,-20,-17,-36,-8);c.closePath();F(c,hg(c),OUT);return;}
   const HP=()=>{c.beginPath();c.moveTo(-37,2);c.bezierCurveTo(-43,20,-33,38,-13,41);c.lineTo(-9+k*.4,47);c.lineTo(-1+k*.4,42);c.lineTo(7+k*.4,48);c.lineTo(12+k*.4,41);c.bezierCurveTo(34,37,43,20,37,3);c.bezierCurveTo(35,10,32,14,27+k*.6,22);
   c.quadraticCurveTo(22+k,17,16+k,23);c.quadraticCurveTo(8+k,17,1+k,24);c.quadraticCurveTo(-8+k,17,-15+k,23);c.quadraticCurveTo(-23+k,18,-28+k*.6,21);c.bezierCurveTo(-33,14,-35,8,-37,2);c.closePath();};HP();F(c,hg(c),0);gel(c,HP,-40,2,40,46,k*.08,.62,{in:.88,iny:.8,lw:1.7,nodot:1});HP();c.lineWidth=OUT*.85;c.strokeStyle=INK;c.lineJoin='round';c.stroke();
   c.save();c.globalAlpha=.55;line(c,[[-24,31],[-14,36.5],[-6,37.5]],2.6,'#e9a57b');line(c,[[14,36],[22,32]],2.2,'#e9a57b');c.restore();line(c,[[-6+k*.5,38],[-9+k*.7,25]],1.5,'#5a2412');line(c,[[12+k*.5,37],[13+k*.7,25]],1.5,'#5a2412');}},
 sheriff:{hatY:15,body:['#c9b07a','#a48a52','#e3cd98'],w:50,h:67,
  cloth(c,w,h,p){if(p.back)return;const l=p.look*4;line(c,[[l,h],[l,0]],1.8,'#6f5a30');for(let i=0;i<4;i++){c.beginPath();c.arc(l+3.5,h-15-i*12,2.3,0,7);c.fillStyle='#4b3a1c';c.fill();dot(c,l+3.5,h-15-i*12,2.3);}
   for(const s of[-1,1]){c.beginPath();c.roundRect(l+s*15-7.5,h-35,15,14,2);F(c,'#b99e66',1.8);line(c,[[l+s*15-7,h-25],[l+s*15,h-28],[l+s*15+7,h-25]],1.6);}
   c.beginPath();c.moveTo(l-12,h+2);c.lineTo(l-1,h-10);c.lineTo(l-13,h-13);c.closePath();F(c,'#ddc68c',1.8);c.beginPath();c.moveTo(l+12,h+2);c.lineTo(l+1,h-10);c.lineTo(l+13,h-13);c.closePath();F(c,'#ddc68c',1.8);
   c.beginPath();c.moveTo(l-2.8,h-9);c.lineTo(l+2.8,h-9);c.lineTo(l+4,h-34);c.lineTo(l,h-38);c.lineTo(l-4,h-34);c.closePath();F(c,'#3a2a20',1.6);star(c,l+16,h-16,6.4);F(c,'#ffd23e',1.8);
   c.beginPath();c.rect(-w,9,w*2,9);F(c,'#4a2f1c',1.8);c.beginPath();c.roundRect(l-6,7.5,12,12,2);F(c,'#f4c542',1.8);},
  hair(c,p){const k=p.look*4;for(const s of[-1,1]){c.beginPath();c.moveTo(s*37,3);c.bezierCurveTo(s*40,14,s*35,22,s*28,24);c.lineTo(s*27+k*.5,14);c.lineTo(s*33,2);c.closePath();F(c,'#6d6a72',2.6);}
   if(p.back){c.beginPath();c.moveTo(-36,-6);c.lineTo(-34,24);c.lineTo(34,24);c.lineTo(36,-6);c.quadraticCurveTo(0,-18,-36,-6);c.closePath();F(c,'#6d6a72',3);}
   c.save();c.translate(0,4);
   const CP=()=>{c.beginPath();c.moveTo(-26,24);c.bezierCurveTo(-27,44,-24,60,-13,60);c.bezierCurveTo(-6,60,-5,54,0,54);c.bezierCurveTo(5,54,6,60,13,60);c.bezierCurveTo(24,60,27,44,26,24);c.closePath();};CP();const g=c.createLinearGradient(-26,0,26,0);g.addColorStop(0,'#5a3519');g.addColorStop(.35,'#a4693a');g.addColorStop(1,'#5a3519');F(c,g,0);gel(c,CP,-27,24,27,60,p.look*.5,.75,{lw:1.8});CP();c.lineWidth=OUT*.85;c.strokeStyle=INK;c.lineJoin='round';c.stroke();
   c.beginPath();c.moveTo(-26.5,27);c.quadraticCurveTo(0,20,26.5,27);c.lineTo(26,35);c.quadraticCurveTo(0,28,-26,35);c.closePath();F(c,'#2d1a10',1.8);star(c,k,29,5);F(c,'#ffd23e',1.6);
   const BP=()=>{c.beginPath();c.moveTo(-57,31);c.bezierCurveTo(-50,20,-28,17,0,17);c.bezierCurveTo(28,17,50,20,57,31);c.bezierCurveTo(46,30,30,25,0,25);c.bezierCurveTo(-30,25,-46,30,-57,31);c.closePath();};BP();F(c,'#85502a',0);gel(c,BP,-57,17,57,31,p.look*.5,.7,{in:.9,iny:.45,lw:1.6,nodot:1});BP();c.lineWidth=OUT*.8;c.strokeStyle=INK;c.stroke();c.save();c.globalAlpha=.6;line(c,[[-15,53],[-18,42]],2.6,'#e2a872');line(c,[[-44,25.5],[-30,22]],1.8,'#e2a872');c.restore();c.restore();},
  stache(c,x,y){c.beginPath();c.moveTo(x,y+5);c.bezierCurveTo(x+7,y+9,x+15,y+4,x+18,y-4);c.bezierCurveTo(x+12,y-1,x+5,y-3,x,y);c.bezierCurveTo(x-5,y-3,x-12,y-1,x-18,y-4);c.bezierCurveTo(x-15,y+4,x-7,y+9,x,y+5);c.closePath();F(c,'#6d6a72',2);}}
};

// bonnet bleu d'Iffy (memes formes que le logo)
const smooth=(c,P,k=0)=>{const n=P.length,g=i=>[P[(i+n)%n][0]*.385+k,-P[(i+n)%n][1]*.37];c.beginPath();c.moveTo(...g(0));for(let i=0;i<n;i++){const a=g(i-1),b=g(i),d=g(i+1),e=g(i+2);c.bezierCurveTo(b[0]+(d[0]-a[0])/6,b[1]+(d[1]-a[1])/6,d[0]-(e[0]-b[0])/6,d[1]-(e[1]-b[1])/6,d[0],d[1]);}c.closePath();};
export function nightcap(c,p){const k=p.look*2.5,w=(p.head+p.lean)*30;c.save();
 const HP=()=>smooth(c,[[-92,-42],[-62,-98],[-4,-146],[66,-156],[124-w,-110],[144-w,-46],[112-w,-56],[88,-90],[94,-40],[0,-62]],k*.3);HP();const g=c.createLinearGradient(-34,0,46,0);g.addColorStop(0,'#2b55b4');g.addColorStop(.35,'#4f82ee');g.addColorStop(1,'#2c56b6');F(c,g,0);gel(c,HP,-36,16,54,58,p.look*.4,.75,{in:.86,iny:.8,lw:1.9});HP();c.lineWidth=OUT*.9;c.strokeStyle=INK;c.lineJoin='round';c.stroke();
 const BP=()=>smooth(c,[[-103,-40],[-54,-72],[0,-82],[54,-72],[103,-40],[96,-18],[50,-46],[0,-54],[-50,-46],[-96,-18]],k*.3);BP();F(c,'#f6f3fb',0);gel(c,BP,-40,7,40,31,p.look*.4,.6,{in:.92,iny:.6,lw:1.4,nodot:1});BP();c.lineWidth=OUT*.85;c.strokeStyle=INK;c.stroke();
 const px=(144-w)*.385,py=12;const PP=()=>{c.beginPath();c.arc(px,py,9.6,0,7);};PP();F(c,'#f6f3fb',0);gel(c,PP,px-10,py-10,px+10,py+10,0,.7,{lw:1.4});PP();c.lineWidth=OUT*.85;c.strokeStyle=INK;c.stroke();c.restore();}
const pj=(c,w,h,p,a,b)=>{c.fillStyle=a;c.fillRect(-w,-5,w*2,h+12);c.fillStyle=b;for(let i=-4;i<5;i++)c.fillRect(i*10-2.4+p.look*2,-5,4.8,h+12);if(p.back)return;const l=p.look*4;line(c,[[l,h],[l,0]],1.8,'#5d6fa8');for(let i=0;i<3;i++){c.beginPath();c.arc(l+4,h-18-i*15,2.8,0,7);F(c,'#fff',1.6);}for(const s of[-1,1]){c.beginPath();c.moveTo(l+s*13,h+2);c.lineTo(l+s,h-12);c.lineTo(l+s*14,h-15);c.closePath();F(c,'#fff',1.8);}c.beginPath();c.roundRect(l-20,h-37,13,13,2);F(c,a,1.8);star(c,l-13.5,h-30.5,5);F(c,'#ffd23e',1.5);};
Object.assign(CAST,{
 iffy:{...CAST.guy,bags:1,hatY:14,hair:nightcap},
 pyjama:{...CAST.sheriff,body:['#a9c4f0','#7d9bd4','#cfe0fb'],cloth:(c,w,h,p)=>pj(c,w,h,p,'#bcd2f7','#7fa0e0')},
 dodo:{...CAST.sheriff,hatY:14,body:['#a9c4f0','#7d9bd4','#cfe0fb'],cloth:(c,w,h,p)=>pj(c,w,h,p,'#bcd2f7','#7fa0e0'),hair(c,p){for(const s of[-1,1]){c.beginPath();c.moveTo(s*37,-3);c.bezierCurveTo(s*41,8,s*37,17,s*30,19);c.lineTo(s*29,9);c.lineTo(s*33,-3);c.closePath();F(c,'#6d6a72',2.6);}nightcap(c,p);}}});
// conducteurs : homme en vert, mamie a lunettes
CAST.vert={...CAST.guy,body:['#3fae6a','#237a45','#7ad79a'],cloth(c,w,h,p){const l=p.look*4;c.fillStyle='#fff';for(const y of[.28,.56])c.fillRect(-w,h*y,w*2,8);c.beginPath();c.moveTo(l-9,h+3);c.lineTo(l,h-10);c.lineTo(l+9,h+3);c.closePath();F(c,'#fcf8fb',2);},
 hair(c,p){const k=p.look*4;const Q=()=>{c.beginPath();c.moveTo(-38,8);c.bezierCurveTo(-40,34,-22,46,2,46);c.bezierCurveTo(26,46,41,32,38,8);c.bezierCurveTo(34,16,30,18,24+k,19);c.lineTo(-24+k,19);c.bezierCurveTo(-30,18,-34,16,-38,8);c.closePath();};Q();F(c,'#d9342e',0);gel(c,Q,-38,8,38,46,p.look*.4,.7,{in:.88,iny:.8,lw:1.8});Q();c.lineWidth=OUT*.85;c.strokeStyle=INK;c.stroke();c.beginPath();c.moveTo(-30+k,20);c.bezierCurveTo(-20+k*2,9,20+k*2,9,30+k,20);c.bezierCurveTo(18+k,15,-18+k,15,-30+k,20);c.closePath();F(c,'#a8211d',2.6);txt(c,'GO',k,31,12,'#fff','Archivo Black');}};
CAST.mamie={...CAST.guy,body:['#b98ad8','#8a5bb0','#dcb9f2'],hatY:22,cloth(c,w,h,p){const l=p.look*4;line(c,[[l,h],[l,0]],1.8,'#6a3f8e');for(let i=0;i<9;i++){const a=3.4+i*.32;c.beginPath();c.arc(l+Math.cos(a)*17,h+3+Math.sin(a)*15,3,0,7);F(c,'#fffaf0',1.4);}for(let i=0;i<3;i++){c.beginPath();c.arc(l+4,h-26-i*12,2.4,0,7);F(c,'#ffd23e',1.3);}},
 hair(c,p){const k=p.look*4,B=[[-34,8,10],[-37,22,11],[-27,34,12],[-12,41,12],[5,43,12],[21,38,12],[34,27,11],[37,11,10]],Q=(x,y,r)=>()=>{c.beginPath();c.arc(x,y,r,0,7);};
  for(const[x,y,r]of[[0,57,15],...B]){const P=Q(x,y,r);P();F(c,'#d5d8e6',0);gel(c,P,x-r,y-r,x+r,y+r,p.look*.3,.8,{lw:1.5,nodot:1});P();c.lineWidth=OUT*.75;c.strokeStyle=INK;c.stroke();}
  if(p.back)return;const lx=p.look*11,ly=p.lookY*5-2;for(const s of[-1,1]){c.beginPath();c.arc(lx+s*12.5,ly,11.5,0,7);c.fillStyle='rgba(170,215,255,.22)';c.fill();c.lineWidth=2.8;c.strokeStyle='#c8283c';c.stroke();}line(c,[[lx-2,ly+1],[lx+2,ly+1]],2.8,'#c8283c');}};
const curl=(c,x,y,r,col,k=0,a=.8)=>{const P=()=>{c.beginPath();c.arc(x,y,r,0,7);};P();F(c,col,0);gel(c,P,x-r,y-r,x+r,y+r,k,a,{lw:1.4,nodot:1});P();c.lineWidth=OUT*.72;c.strokeStyle=INK;c.stroke();};
const solid=(c,P,col,x0,y0,x1,y1,k=0,a=.75,q={})=>{P();F(c,col,0);gel(c,P,x0,y0,x1,y1,k,a,{lw:1.7,nodot:1,...q});P();c.lineWidth=OUT*.85;c.strokeStyle=INK;c.lineJoin='round';c.stroke();};
const noeud=(c,x,y,col,r=1)=>{for(const s of[-1,1]){c.beginPath();c.moveTo(x,y);c.lineTo(x+s*12*r,y+7*r);c.lineTo(x+s*12*r,y-7*r);c.closePath();F(c,col,2);}c.beginPath();c.arc(x,y,3.2*r,0,7);F(c,col,1.8);};
// ---------- Distribution du desert ----------
const feston=(c,n,R,r,cy=0,sy=1)=>{c.beginPath();for(let i=0;i<=n;i++){const a=i/n*6.2832-1.5708,b=(i-.5)/n*6.2832-1.5708,x=Math.cos(a)*R,y=cy+Math.sin(a)*R*sy;if(!i)c.moveTo(x,y);else c.quadraticCurveTo(Math.cos(b)*(R+r*2),cy+Math.sin(b)*(R+r*2)*sy,x,y);}c.closePath();};
// Sam : grosse touffe frisee, tee-shirt turquoise a palmier, lunettes jaunes sur la tete
const touffe=(c,p)=>solid(c,()=>feston(c,13,43,8,10,.96),'#3b2436',-52,-40,52,62,p.look*.3,.55,{in:.9,iny:.9});
const frisure=(c,p)=>{if(p.back)return touffe(c,p);const k=p.look*4;for(const[x,y,r]of[[-29,24,10],[-16,31,10.5],[-1,34,11],[14,32,10.5],[28,25,10]])curl(c,x+k,y,r,'#3b2436',0,.6);};
const palme=(c,w,h,p,a)=>{c.fillStyle=a;c.fillRect(-w,-5,w*2,h+12);if(p.back)return;const l=p.look*4;c.beginPath();c.moveTo(l-12,h+3);c.quadraticCurveTo(l,h-13,l+12,h+3);c.closePath();F(c,'#fcf8fb',2);c.beginPath();c.arc(l,h-36,14,0,7);F(c,'#ffd84a',1.8);line(c,[[l-1,h-49],[l+1,h-40],[l,h-33]],3.2,'#8a5a30');for(const a of[.1,.75,2.4,3.05]){c.beginPath();c.moveTo(l,h-33);c.quadraticCurveTo(l+Math.cos(a)*7,h-27+Math.sin(a)*4,l+Math.cos(a)*13,h-36+Math.sin(a)*5);c.lineWidth=3;c.strokeStyle='#23803f';c.stroke();}};
CAST.sam={body:['#22b8b0','#0f7f7c','#7fe6de'],w:45,h:66,hatY:19,cloth:(c,w,h,p)=>palme(c,w,h,p,'#22b8b0'),mane:touffe,hair(c,p){frisure(c,p);if(p.back)return;const x=p.look*7;for(const q of[-1,1])solid(c,()=>{c.beginPath();c.roundRect(x+q*13.5-11.5,29,23,14,6);},'#ffc21f',x+q*13.5-12,29,x+q*13.5+12,43,.2,.8);line(c,[[x-3,37],[x+3,37]],3.4,'#ffc21f');}};
// Sam riche : lunettes noires, veste violette, chaine en or
CAST.samR={...CAST.sam,body:['#8b46d6','#5b2796','#c08cf5'],cloth(c,w,h,p){c.fillStyle='#8b46d6';c.fillRect(-w,-5,w*2,h+12);const l=p.look*4;c.beginPath();c.moveTo(l-15,h+3);c.lineTo(l,h-40);c.lineTo(l+15,h+3);c.closePath();F(c,'#fff',2);line(c,[[l,h-40],[l,0]],2,'#3d1768');for(let i=0;i<11;i++){const a=3.35+i*.31;c.beginPath();c.arc(l+Math.cos(a)*15,h+2+Math.sin(a)*22,3.4,0,7);F(c,'#ffd23e',1.3);}star(c,l,h-26,7.5);F(c,'#ffd23e',1.6);},hair(c,p){frisure(c,p);if(p.back||p.sansL)return;const x=p.look*11,y=p.lookY*5-2;line(c,[[-37,y+5],[37,y+5]],4);for(const q of[-1,1])solid(c,()=>{c.beginPath();c.moveTo(x+q*2,y+8);c.lineTo(x+q*25,y+8);c.quadraticCurveTo(x+q*25,y-10,x+q*13,y-10);c.quadraticCurveTo(x+q*3,y-9,x+q*2,y+8);c.closePath();},'#231a2e',x+q*13-12,y-10,x+q*13+12,y+8,.2,.75);}};
// touristes : capeline rouge, casque d'explorateur, casquette bleue
CAST.capel={body:['#ff8fb4','#cc5580','#ffc4d8'],w:44,h:66,hatY:14,cloth(c,w,h,p){c.fillStyle='#fff';for(let i=0;i<3;i++)for(let j=0;j<4;j++){c.beginPath();c.arc(-15+j*11+(i%2)*5,10+i*17,3,0,7);c.fill();}c.beginPath();c.rect(-w,h*.36,w*2,6);F(c,'#d5312f',1.6);},mane(c,p){solid(c,()=>{c.beginPath();c.moveTo(-34,20);c.bezierCurveTo(-52,0,-46,-34,-34,-48);c.lineTo(34,-48);c.bezierCurveTo(46,-34,52,0,34,20);c.closePath();},'#e08a2c',-46,-48,46,20,0,.5);},hair(c,p){const k=p.look*4;if(p.back)solid(c,()=>{c.beginPath();c.moveTo(-37,22);c.bezierCurveTo(-44,-10,-38,-36,-28,-42);c.lineTo(28,-42);c.bezierCurveTo(38,-36,44,-10,37,22);c.closePath();},'#e08a2c',-42,-42,42,22,0,.5);solid(c,()=>{c.beginPath();c.moveTo(-24+k,24);c.bezierCurveTo(-24,54,24,54,24+k,24);c.closePath();},'#e8443c',-24,24,24,50,.2,.7);c.beginPath();c.moveTo(-26+k,24);c.quadraticCurveTo(k,18,26+k,24);c.lineTo(25+k,32);c.quadraticCurveTo(k,27,-25+k,32);c.closePath();F(c,'#fff',1.8);solid(c,()=>{c.beginPath();c.ellipse(k,22,60,8.5,0,0,7);},'#e8443c',-60+k,14,60+k,30,.2,.6);}};
CAST.explo={body:['#cdb079','#9c7f49','#ecd6a4'],w:49,h:66,hatY:15,md:21,cloth(c,w,h,p){const l=p.look*4;line(c,[[l,h],[l,0]],1.8,'#7a6234');for(const q of[-1,1]){c.beginPath();c.roundRect(l+q*14-7,h-34,14,13,2);F(c,'#b89a62',1.7);}line(c,[[-24,h],[20,6]],5,'#6b4423');c.beginPath();c.moveTo(l-12,h+3);c.lineTo(l,h-12);c.lineTo(l+12,h+3);c.closePath();F(c,'#e8483f',2);},stache(c,x,y){c.beginPath();c.moveTo(x,y+4);c.bezierCurveTo(x+8,y+8,x+16,y+4,x+22,y+7);c.bezierCurveTo(x+18,y-4,x+6,y-4,x,y-1);c.bezierCurveTo(x-6,y-4,x-18,y-4,x-22,y+7);c.bezierCurveTo(x-16,y+4,x-8,y+8,x,y+4);c.closePath();F(c,'#8a8794',2);},hair(c,p){const k=p.look*4;if(p.back){c.beginPath();c.moveTo(-35,18);c.quadraticCurveTo(-38,-14,-24,-24);c.quadraticCurveTo(0,-32,24,-24);c.quadraticCurveTo(38,-14,35,18);c.closePath();F(c,'#8a8794',2.6);}solid(c,()=>{c.beginPath();c.moveTo(-34+k,22);c.bezierCurveTo(-36,60,36,60,34+k,22);c.closePath();},'#f1e2bb',-34,22,34,52,.2,.6);curl(c,k,52,4.5,'#d8c391');c.beginPath();c.moveTo(-34+k,23);c.quadraticCurveTo(k,16,34+k,23);c.lineTo(33+k,31);c.quadraticCurveTo(k,24,-33+k,31);c.closePath();F(c,'#8a6a3c',1.8);solid(c,()=>{c.beginPath();c.moveTo(-50+k,18);c.bezierCurveTo(-30,28,30,28,50+k,18);c.bezierCurveTo(34,12,-34,12,-50+k,18);c.closePath();},'#f1e2bb',-50,12,50,26,.2,.5);}};
CAST.sport={body:['#ff8a2f','#cf5f10','#ffbd80'],w:43,h:66,hatY:16,cloth(c,w,h,p){c.fillStyle='#fff';c.fillRect(-w,h*.5,w*2,9);txt(c,'7',p.look*4,h*.26,17,'#fff','Archivo Black');c.beginPath();c.moveTo(p.look*4-10,h+3);c.quadraticCurveTo(p.look*4,h-12,p.look*4+10,h+3);c.closePath();F(c,'#fcf8fb',2);},hair(c,p){const k=p.look*5;if(p.back){c.beginPath();c.moveTo(-36,14);c.quadraticCurveTo(-38,-16,-22,-24);c.quadraticCurveTo(0,-30,22,-24);c.quadraticCurveTo(38,-16,36,14);c.closePath();F(c,'#7a4a24',2.6);solid(c,()=>{c.beginPath();c.moveTo(-37,8);c.bezierCurveTo(-37,50,37,50,37,8);c.closePath();},'#3a7de0',-37,8,37,42,0,.7);curl(c,0,41,4,'#ffd84a');return;}solid(c,()=>{c.beginPath();c.moveTo(-37,13);c.bezierCurveTo(-37,50,37,50,37,13);c.closePath();},'#3a7de0',-37,13,37,42,.2,.7);curl(c,0,41,4,'#ffd84a');solid(c,()=>{c.beginPath();c.moveTo(-28+k*2,18);c.bezierCurveTo(-26+k*3,6,26+k*3,6,28+k*2,18);c.closePath();},'#2659ad',-28+k*2,8,28+k*2,18,.2,.5);}};
// le lion : criniere, museau, moustaches, queue a pompon
CAST.lion={skin:['#ffe3a0','#fbcf78','#e6a748','#bd7a2a'],shade:'rgba(160,90,30,.55)',body:['#f3bb5c','#c4832f','#ffe0a0'],w:56,h:70,hatY:40,md:26,
 tail(c,p,hy){const w=Math.sin((p.sweatT||0)*2.6)*9;const q=()=>{c.beginPath();c.moveTo(16,hy+8);c.bezierCurveTo(60,hy-26,78+w,hy+4,66+w,hy+44);};q();c.lineCap='round';c.lineWidth=11;c.strokeStyle=INK;c.stroke();q();c.lineWidth=6;c.strokeStyle='#eeb04c';c.stroke();solid(c,()=>{c.beginPath();c.moveTo(66+w,hy+38);c.bezierCurveTo(50+w,hy+48,56+w,hy+66,70+w,hy+72);c.bezierCurveTo(82+w,hy+62,82+w,hy+46,66+w,hy+38);c.closePath();},'#a3491d',52+w,hy+38,82+w,hy+72,.2,.6);},
 cloth(c,w,h,p){c.beginPath();c.ellipse(p.look*4,h*.36,17,24,0,0,7);c.fillStyle='#fff0cc';c.fill();},
 mane(c,p){solid(c,()=>feston(c,15,54,10,1,1),'#a3491d',-66,-64,66,66,p.look*.3,.5,{in:.92,iny:.92});solid(c,()=>feston(c,13,45,7,1,1),'#cf6a26',-54,-52,54,54,p.look*.3,.35,{in:.92,iny:.92});for(const s of[-1,1]){curl(c,s*30,33,12.5,'#f3bb5c',0,.6);c.beginPath();c.arc(s*30,32,6,0,7);c.fillStyle='#e58a7a';c.fill();}},
 pre(c,p){const x=p.look*13,y=p.lookY*5-17;for(const s of[-1,1]){c.beginPath();c.ellipse(x+s*8.5,y,11.5,9,0,0,7);c.fillStyle='#fff6e2';c.fill();}},
 face(c,x,y,p){const X=p.look*13,Y=p.lookY*5-17;for(const s of[-1,1]){c.fillStyle='#8a4a1c';for(const[a,b]of[[9,1],[13,-3],[14,3]]){c.beginPath();c.arc(X+s*a,Y+b,1.1,0,7);c.fill();}for(const a of[-.12,.1,.32])line(c,[[X+s*17,Y+1-a*8],[X+s*36,Y+2-a*26]],1.5,'#5a3a24');}c.beginPath();c.moveTo(X-8,Y+9);c.quadraticCurveTo(X,Y+12,X+8,Y+9);c.quadraticCurveTo(X+4,Y+1,X,Y+.5);c.quadraticCurveTo(X-4,Y+1,X-8,Y+9);c.closePath();F(c,'#4a2420',2);c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.ellipse(X-2.5,Y+8,2.2,1.1,.2,0,7);c.fill();line(c,[[X,Y+1],[X,Y-6]],1.9);},
 hair(c,p){if(p.back){solid(c,()=>feston(c,15,50,9,1,1),'#a3491d',-60,-60,60,60,0,.5,{in:.92,iny:.92});solid(c,()=>feston(c,11,30,6,3,1),'#cf6a26',-38,-36,38,42,0,.35,{in:.9,iny:.9});return;}const k=p.look*4;solid(c,()=>{c.beginPath();c.moveTo(-19+k,29);c.quadraticCurveTo(-18,46,-6+k,52);c.quadraticCurveTo(-4,44,2+k,54);c.quadraticCurveTo(8,45,13+k,49);c.quadraticCurveTo(20,40,19+k,29);c.quadraticCurveTo(10+k,22,6+k,17);c.quadraticCurveTo(2+k,26,-4+k,16);c.quadraticCurveTo(-8+k,25,-19+k,29);c.closePath();},'#cf6a26',-19,18,19,52,.1,.5);}};
// le singe serrurier : salopette bleue, casquette a cle
CAST.singe={skin:['#b37a4a','#94603a','#6f4426','#4f2e18'],shade:'rgba(60,30,20,.5)',body:['#2f6fd6','#1c4690','#84aef0'],w:42,h:60,hatY:17,md:20,
 tail(c,p,hy){const w=Math.sin((p.sweatT||0)*3)*8;const q=()=>{c.beginPath();c.moveTo(-12,hy+6);c.bezierCurveTo(-60,hy-20,-84+w,hy+30,-58+w,hy+46);c.bezierCurveTo(-44+w,hy+52,-42+w,hy+32,-56+w,hy+32);};c.lineCap='round';q();c.lineWidth=10;c.strokeStyle=INK;c.stroke();q();c.lineWidth=5.4;c.strokeStyle='#94603a';c.stroke();},
 cloth(c,w,h,p){const l=p.look*4;c.fillStyle='#fff3da';c.fillRect(-w,h-18,w*2,24);for(const s of[-1,1])line(c,[[l+s*11,h-20],[l+s*15,h+4]],6,'#2f6fd6');for(const s of[-1,1]){c.beginPath();c.arc(l+s*11,h-22,2.8,0,7);F(c,'#ffd23e',1.4);}c.beginPath();c.roundRect(l-10,12,20,15,3);F(c,'#245ab4',1.8);},
 mane(c,p){for(const s of[-1,1]){curl(c,s*39,3,13,'#94603a',0,.5);c.beginPath();c.arc(s*39,3,7,0,7);c.fillStyle='#f0c49a';c.fill();}},
 pre(c,p){const x=p.look*10,y=p.lookY*4;c.beginPath();c.moveTo(x,y+12);c.bezierCurveTo(x+10,y+22,x+31,y+14,x+25,y-6);c.bezierCurveTo(x+34,y-24,x+14,y-31,x,y-31);c.bezierCurveTo(x-14,y-31,x-34,y-24,x-25,y-6);c.bezierCurveTo(x-31,y+14,x-10,y+22,x,y+12);c.closePath();c.fillStyle='#f6cfa4';c.fill();},
 face(c,x,y,p){for(const s of[-1,1]){c.beginPath();c.ellipse(x+s*3,y-8,1.5,2,0,0,7);c.fillStyle='#5a3420';c.fill();}},
 hair(c,p){const k=p.look*5;solid(c,()=>{c.beginPath();c.moveTo(-34,17);c.bezierCurveTo(-34,50,34,50,34,17);c.closePath();},'#ffc533',-34,17,34,42,.2,.7);solid(c,()=>{c.beginPath();c.moveTo(-26+k*2,21);c.bezierCurveTo(-22+k*3,9,22+k*3,9,26+k*2,21);c.closePath();},'#e0951a',-26+k*2,11,26+k*2,21,.2,.5);c.save();c.translate(k,28);c.rotate(1.57);c.scale(.62,.62);c.translate(0,-9);c.lineWidth=5;c.strokeStyle=INK;line(c,[[0,-3],[0,14]],5,INK);line(c,[[0,-2],[6,-2]],5,INK);c.beginPath();c.arc(0,19,6,0,7);c.lineWidth=5;c.strokeStyle=INK;c.stroke();c.restore();}};
function hg(c){const g=c.createLinearGradient(-36,0,36,40);g.addColorStop(0,'#7d3418');g.addColorStop(.5,'#b5562b');g.addColorStop(1,'#8c3d1c');return g;}
export function star(c,x,y,r){c.beginPath();for(let i=0;i<10;i++){const a=Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;c[i?'lineTo':'moveTo'](x+Math.cos(a)*q,y+Math.sin(a)*q);}c.closePath();}

// ---------- Objets tenus ----------
export function bill(c,w,h,lw=2){c.beginPath();c.rect(-w/2,-h/2,w,h);F(c,'#8fc58a',lw);c.strokeStyle='#3f7d49';c.lineWidth=lw*.6;c.strokeRect(-w/2+w*.05,-h/2+h*.1,w*.9,h*.8);c.beginPath();c.ellipse(0,0,h*.27,h*.33,0,0,7);c.fillStyle='#cfe8c4';c.fill();c.stroke();txt(c,'20',0,0,h*.36,'#2f6b3b');for(const[a,b]of[[-1,1],[1,1],[-1,-1],[1,-1]])txt(c,'20',a*w*.37,b*h*.25,h*.24,'#2f6b3b');}
export const IMG={};
const sandwich=c=>{c.save();c.translate(0,9);for(const[y,h,col,r]of[[-11,8,'#d99a4e',4],[-5,4,'#f7d23e',1],[-2,5,'#e2574a',2],[2,4.5,'#5cb946',2],[5,10,'#e3a85c',6]]){c.beginPath();c.roundRect(-19,y,38,h,r);F(c,col,2.2);}c.fillStyle='#fff3d0';for(const[x,y]of[[-9,11],[0,12.4],[9,11]]){c.beginPath();c.ellipse(x,y,1.7,1,.3,0,7);c.fill();}c.restore();};
export const PROPS={
 boite(c){c.save();c.translate(0,-16);c.beginPath();c.arc(0,9,8,0,3.15);c.lineWidth=4;c.strokeStyle=INK;c.stroke();c.beginPath();c.roundRect(-23,-18,46,28,4);F(c,'#e33b3b',2.6);c.fillStyle='rgba(255,255,255,.4)';c.fillRect(-19,4,38,2.6);c.beginPath();c.rect(-23,-6,46,4);F(c,'#b3201f',1.4);c.beginPath();c.roundRect(-5,-9,10,9,2);F(c,'#ffd23e',1.6);c.restore();},
 perceuse(c){c.save();c.translate(0,4);c.beginPath();c.roundRect(-6,-16,12,22,3);F(c,'#2f2a3d',2.4);c.beginPath();c.roundRect(-16,3,34,17,6);F(c,'#ffc21f',2.6);c.beginPath();c.rect(18,7,7,9);F(c,'#8c93a4',2);line(c,[[25,11.5],[43,11.5]],4.4);line(c,[[26,11.5],[42,11.5]],1.8,'#e4e9f2');c.fillStyle='rgba(255,255,255,.6)';c.fillRect(-10,14.5,20,2.6);c.restore();},
 verre(c){c.save();c.translate(0,4);line(c,[[0,-12],[0,3]],3.4);line(c,[[-8,-12],[8,-12]],3.4);c.beginPath();c.moveTo(-12,24);c.bezierCurveTo(-13,2,13,2,12,24);c.closePath();F(c,'#e9f4ff',2.2);c.beginPath();c.moveTo(-11,18);c.bezierCurveTo(-10,4,10,4,11,18);c.closePath();F(c,'#ff9a2f',1.2);line(c,[[3,8],[11,34]],2.8,'#e33b3b');c.beginPath();c.arc(-10,25,6,0,7);F(c,'#ffd84a',1.8);c.restore();},
 sandwich,
 gavel(c){c.save();c.rotate(-.2);c.beginPath();c.roundRect(-2.8,-8,5.6,42,2);F(c,'#a8642c',2.3);c.translate(0,36);c.beginPath();c.roundRect(-17,-8.5,34,17,4);F(c,'#7a4119',2.6);for(const x of[-11,8]){c.beginPath();c.rect(x,-8.5,3.4,17);F(c,'#f0c04a',1.3);}c.fillStyle='rgba(255,255,255,.45)';c.fillRect(-13,3,24,2.2);c.restore();},
 tirage(c){c.save();c.translate(0,17);c.rotate(.06);c.beginPath();c.rect(-20,-22,40,46);F(c,'#fff',2.6);c.fillStyle='#8fd0f0';c.fillRect(-16,-10,32,30);c.fillStyle='#6fbf4a';c.fillRect(-16,-10,32,9);c.beginPath();c.arc(0,4,9,0,7);F(c,'#e0a152',1.7);for(const s of[-1,1]){c.beginPath();c.ellipse(s*9,3,3.2,7,s*.2,0,7);F(c,'#8a4f22',1.4);}c.beginPath();c.arc(0,2,2,0,7);c.fillStyle=INK;c.fill();c.restore();},
 papier(c){c.save();c.translate(0,17);c.beginPath();c.rect(-17,-22,34,45);F(c,'#fffdf4',2.4);for(let i=0;i<6;i++)line(c,[[-11,15-i*6],[11-(i%3)*4,15-i*6]],1.5,'#8b8494');c.restore();},
 tray(c){c.save();c.translate(-22,3);c.beginPath();c.roundRect(-34,-4,68,7,3);F(c,'#b9c0cc',2.4);c.beginPath();c.ellipse(-8,5,18,4.5,0,0,7);F(c,'#fff',2);c.beginPath();c.ellipse(-12,8,9,3.4,0,0,7);F(c,'#fffdf4',1.6);c.beginPath();c.arc(-12,10,3.6,0,7);F(c,'#ffb52a',1.5);c.save();c.translate(3,14);c.rotate(-.3);PROPS.toast(c);c.restore();c.beginPath();c.roundRect(17,3,12,15,2);F(c,'#d8362c',2.2);c.beginPath();c.arc(30,10,4,-1.5,1.5);c.lineWidth=2.4;c.strokeStyle=INK;c.stroke();c.restore();},
 keys(c){c.beginPath();c.arc(0,-8,9,0,7);c.lineWidth=5;c.strokeStyle=INK;c.stroke();c.lineWidth=2.4;c.strokeStyle='#d9ae3a';c.stroke();for(const a of[-.5,0,.5]){c.save();c.translate(0,-16);c.rotate(a+3.1416);PROPS.key(c);c.restore();}},
 phone(c){c.save();c.rotate(-.12);c.beginPath();c.roundRect(-7.5,-15,15,33,4);F(c,'#34323f',2.6);c.beginPath();c.roundRect(-5,-11,10,25,2);c.fillStyle='#6fb7ff';c.fill();c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.moveTo(-5,14);c.lineTo(1,14);c.lineTo(-5,2);c.fill();c.restore();},
 handset(c){c.save();c.lineCap='round';c.lineWidth=11;c.strokeStyle=INK;c.beginPath();c.moveTo(-1,-15);c.quadraticCurveTo(12,1,-1,18);c.stroke();c.lineWidth=6.4;c.strokeStyle='#d8362c';c.stroke();for(const y of[-15,18]){c.beginPath();c.ellipse(-4,y,6.5,8,0,0,7);F(c,'#d8362c',2.4);c.beginPath();c.ellipse(-5.5,y+2.5,1.5,2.4,0,0,7);c.fillStyle='rgba(255,255,255,.8)';c.fill();}c.restore();},
 donut(c){c.save();c.translate(0,9);c.beginPath();c.arc(0,0,12,0,7);F(c,'#d99a4e',2.6);c.beginPath();c.arc(0,.8,10.2,0,7);c.fillStyle='#f27aa8';c.fill();c.beginPath();c.arc(0,0,4,0,7);F(c,'#fcf8fb',2);for(let i=0;i<8;i++){c.fillStyle=['#fff','#ffd23e','#6fb7ff'][i%3];c.fillRect(Math.cos(i*.8)*7-1,Math.sin(i*.8)*7-1,2.6,1.5);}c.restore();},
 poster(c){c.save();c.translate(0,20);c.beginPath();c.rect(-23,-31,46,62);F(c,'#f4e2b6',2.6);txt(c,'WANTED',0,23,9.6,'#3a2414','Archivo Black');c.fillStyle='#3a2414';c.fillRect(-15,-13,30,29);c.fillStyle='#8ec6e6';c.fillRect(-13.6,-11.6,27.2,26.2);c.beginPath();c.arc(0,0,10,0,7);F(c,'#fff',1.6);c.beginPath();c.arc(0,2.4,10,0,3.1416);F(c,'#b5562b',1.6);c.fillStyle=INK;c.beginPath();c.arc(-3.6,-1,1.4,0,7);c.arc(3.6,-1,1.4,0,7);c.fill();c.beginPath();c.ellipse(0,-6,2.2,1.8,0,0,7);c.fill();txt(c,'$900',0,-22,11,'#c62828','Archivo Black');c.restore();},
 cuffed(c){c.save();c.translate(-13,3);cuffs(c,.72);c.restore();},
 cuffsHeld(c){c.save();c.translate(0,-20);c.rotate(1.35);cuffs(c,.62);c.restore();},
 bills(c){for(let i=3;i>=0;i--){c.save();c.rotate((i-1.5)*.24);c.translate(0,19);c.rotate(1.57);bill(c,38,18);c.restore();}},
 bill1(c){c.save();c.translate(0,8);bill(c,36,17);c.restore();},
 photoCash(c){photo(c,()=>{c.fillStyle='#9a6236';c.fillRect(-20,-16,40,32);for(let i=0;i<4;i++){c.save();c.translate((i%2?8.5:-8.5),(i<2?7:-6));c.rotate((i%2?1:-1)*.09);bill(c,17,9,1);c.restore();}});},
 photoBack(c){c.save();c.translate(0,16);c.beginPath();c.roundRect(-24,-25,48,50,2);F(c,'#f4eee0',2.6);c.beginPath();c.roundRect(-19,-12,38,32,1.5);c.fillStyle='#4a4450';c.fill();const g=c.createLinearGradient(-19,20,19,-12);g.addColorStop(0,'rgba(255,255,255,.22)');g.addColorStop(.5,'rgba(255,255,255,.02)');g.addColorStop(1,'rgba(0,0,0,.18)');c.fillStyle=g;c.fill();c.fillStyle='rgba(255,255,255,.3)';for(let i=0;i<3;i++)c.fillRect(-14,2+i*4.5,[20,26,14][i],1.4);c.fillStyle='rgba(90,70,60,.45)';c.fillRect(-15,-19,22,1.3);c.restore();},
 photoCuffs(c){photo(c,()=>{c.fillStyle='#7b5a3c';c.fillRect(-20,-16,40,32);cuffs(c,.62);});},
 ticket(c){c.save();c.translate(0,20);c.beginPath();c.rect(-19,-27,38,54);F(c,'#fff7d8',2.6);c.fillStyle='#d5312f';c.fillRect(-18,15,36,11);txt(c,TX.ticket,0,20.3,TX.ticket.length>8?4.7:TX.ticket.length>6?6.4:8,'#fff');txt(c,'$80',0,-14,15,'#d5312f');for(let i=0;i<3;i++)line(c,[[-13,8-i*5],[13-i*4,8-i*5]],1.6,'#8b8494');c.restore();},
 envelope(c){env(c);},
 envelopeOpen(c){c.save();c.translate(0,13);c.beginPath();c.moveTo(-27,17);c.lineTo(-14,31);c.lineTo(-6,25);c.lineTo(3,33);c.lineTo(12,26);c.lineTo(27,17);c.closePath();F(c,'#d8cdb4',2.4);c.restore();env(c);},
 camera(c){c.save();c.translate(0,14);c.beginPath();c.roundRect(-10,13,17,9,2);F(c,'#3c3a46',2.4);c.beginPath();c.roundRect(-26,-16,52,32,5);F(c,'#4d4a59',2.8);c.fillStyle='#d8d4dc';c.fillRect(-24.5,6,49,5);c.beginPath();c.arc(0,-3,12.5,0,7);F(c,'#d8d4dc',2.4);c.beginPath();c.arc(0,-3,8.8,0,7);F(c,'#20283f',2);c.beginPath();c.arc(-3,0,2.6,0,7);c.fillStyle='#9fd4ff';c.fill();c.beginPath();c.roundRect(13,9,10,6,1.5);F(c,'#fff4b8',1.8);c.restore();},
 toast(c){c.beginPath();c.roundRect(-11,-9,22,18,4);F(c,'#e0a45c',2.4);c.beginPath();c.roundRect(-7.5,-6,15,12,3);c.fillStyle='#f6d08d';c.fill();},
 key(c){line(c,[[0,0],[0,16]],3.4,'#d9ae3a');c.beginPath();c.arc(0,20,5,0,7);c.lineWidth=3;c.strokeStyle='#d9ae3a';c.stroke();}
};
function env(c){c.save();c.translate(0,13);c.beginPath();c.rect(-27,-17,54,34);F(c,'#fbf4e2',2.6);line(c,[[-26,16],[0,-3],[26,16]],1.8,'#b7a98c');c.fillStyle='#d5312f';c.fillRect(17,7,7,8);c.restore();}
function photo(c,f){c.save();c.translate(0,18);c.beginPath();c.roundRect(-25,-27,50,52,2);F(c,'#fffdf6',2.6);c.translate(0,4);c.save();c.beginPath();c.rect(-20,-16,40,32);c.clip();f();c.restore();c.lineWidth=1.4;c.strokeStyle=INK;c.strokeRect(-20,-16,40,32);c.restore();}
export function cuffs(c,s){c.save();c.scale(s,s);c.lineCap='round';for(let i=-2;i<=2;i++){c.beginPath();c.ellipse(i*4.2,4+Math.abs(i)*-1.2,3.4,2.2,i*.4,0,7);c.lineWidth=2.8;c.strokeStyle=INK;c.stroke();c.lineWidth=1.3;c.strokeStyle='#c9ced8';c.stroke();}
 for(const d of[-1,1]){c.beginPath();c.arc(d*18,-4,10.5,0,7);c.lineWidth=7.4;c.strokeStyle=INK;c.stroke();c.lineWidth=4.4;c.strokeStyle='#c4cad6';c.stroke();c.lineWidth=1.3;c.strokeStyle='#fff';c.beginPath();c.arc(d*18,-4,11,1.8,3);c.stroke();c.beginPath();c.roundRect(d*10-4.5,-2,9,9,2);F(c,'#aab2c2',1.8);}c.restore();}

// ---------- Dessin complet ----------
export function draw(c,who,p){const K=CAST[who],w=K.w,h=K.h,hipY=(68+LEG+p.hip);c.save();c.translate(p.x,p.y);c.scale(p.flip,1);
 const cs=Math.cos(p.lean),sn=Math.sin(p.lean),B=(x,y)=>[x*cs+y*sn,hipY-2+(-x*sn+y*cs)*1];
 if(K.tail)K.tail(c,p,hipY);
 // corps
 c.save();c.translate(0,hipY-2);c.rotate(-p.lean);c.scale(2-p.sq,p.sq);bodyPath(c,w,h);const g=c.createLinearGradient(-w/2,0,w/2,0);g.addColorStop(0,K.body[1]);g.addColorStop(.26,K.body[2]);g.addColorStop(.5,K.body[0]);g.addColorStop(1,K.body[1]);c.fillStyle=g;c.fill();
 c.save();bodyPath(c,w,h);c.clip();K.cloth(c,w,h,p);const sh=c.createLinearGradient(0,0,0,h);sh.addColorStop(0,'rgba(43,16,50,.28)');sh.addColorStop(.35,'rgba(43,16,50,0)');sh.addColorStop(.86,'rgba(43,16,50,0)');sh.addColorStop(1,'rgba(43,16,50,.45)');c.fillStyle=sh;c.fillRect(-60,-5,120,90);c.restore();gel(c,()=>bodyPath(c,w,h),-w/2,0,w/2,h,Math.max(-1,Math.min(1,p.look*.5+p.lean*2.2)),K.gel??1);
 bodyPath(c,w,h);c.lineWidth=OUT;c.strokeStyle=INK;c.lineJoin='round';c.stroke();c.restore();
 const top=h*p.sq,sL=B(-w*.36,top-15),sR=B(w*.36,top-15),toW=a=>[a[0]+top*sn*.6,a[1]+(hipY-68)];
 const doArm=(s,a,b,pr,r,sc)=>{a=toW(a);limb(c,s[0],s[1],a[0],a[1],60,b);if(pr){c.save();c.translate(a[0],a[1]);c.rotate(r);c.scale(sc*p.flip,sc);PROPS[pr](c);c.restore();}hand(c,a[0],a[1]);};
 {const M=c.getTransform(),S=Math.abs(M.d);c.save();c.translate(0,hipY-2);c.rotate(-p.lean);c.scale(2-p.sq,p.sq);bodyPath(c,w-OUT,h-OUT*.5);c.clip();c.setTransform(M);c.filter=`blur(${(1.3*S).toFixed(1)}px)`;c.globalAlpha=.36;for(const[s0,a0,b0,pr]of[[sL,p.aL,p.bL,p.pL],[sR,p.aR,-p.bR,p.pR]]){const a=toW(a0);limb(c,s0[0]+4.5,s0[1]-5,a[0]+4.5,a[1]-5,60,b0,LIMB*1.25);if(pr){c.fillStyle=INK;c.fillRect(a[0]-20,a[1]-14,48,50);}}c.filter='none';c.globalAlpha=1;c.restore();}
 // jambes : partent de l'interieur du corps, comme dans les references
 if(p.legs)for(const[f,sd]of[[p.fL,-1],[p.fR,1]]){const[a,b]=B(sd*w*.23,7),fx=f[0]*1.1,fy=f[1]*1.2+4.5-p.y*(p.air?0:1);limb(c,a,b,fx,fy,b-3,-sd*.5*(p.knee??1));const d=(p.look<-.3?-1:p.look>.3?1:sd);line(c,[[fx,fy],[fx+d*10.5,fy-3.4]],LIMB);}
 const behind=p.armsBehind;if(behind){doArm(sL,p.aL,p.bL,p.pL,p.rL,p.sL);doArm(sR,p.aR,-p.bR,p.pR,p.rR,p.sR);}
 // tete
 const N=B(0,top+26);c.save();c.translate(N[0]+p.hx,N[1]+p.hy);c.rotate(-p.lean*.45-p.head);
 if(K.mane)K.mane(c,p);headPath(c);const hgr=c.createRadialGradient(8,8,8,2,2,44);const SK=K.skin??['#fffefb','#fcf8fb','#e6dcf0','#c9b8dc'];SK.forEach((v,i)=>hgr.addColorStop([0,.62,.86,1][i],v));c.fillStyle=hgr;c.fill();{const k=p.look*.5;c.save();headPath(c);c.clip();const S=Math.abs(c.getTransform().d)||1;c.filter=`blur(${(3.2*S).toFixed(1)}px)`;c.strokeStyle=K.shade??'rgba(172,146,205,.8)';c.lineWidth=9;c.translate(1.5-k*3,3);headPath(c);c.stroke();c.filter='none';c.translate(-1.5+k*3,-3);const e=c.createLinearGradient(-37,-20,37,20);e.addColorStop(0,'rgba(255,255,255,.95)');e.addColorStop(.2,'rgba(255,255,255,.9)');e.addColorStop(.32,'rgba(255,255,255,0)');e.addColorStop(.8,'rgba(255,255,255,0)');e.addColorStop(.95,'rgba(255,248,235,.9)');c.save();c.scale(.875,.875);c.strokeStyle=e;c.lineWidth=2.2;headPath(c);c.stroke();c.restore();c.restore();}headPath(c);c.lineWidth=OUT;c.strokeStyle=INK;c.stroke();
 if(K.pre&&!p.back)K.pre(c,p);
 if(!p.back){const fx=p.look*11,fy=p.lookY*5-3,cx=fx,sp=12.2*(1-.12*Math.abs(p.look)),far=1-.22*Math.abs(p.look);
  if(p.blush){c.save();c.globalAlpha=p.blush;for(const s of[-1,1]){const bg=c.createRadialGradient(cx+s*20,fy-9,0,cx+s*20,fy-9,8);bg.addColorStop(0,'rgba(255,120,120,.8)');bg.addColorStop(1,'rgba(255,120,120,0)');c.fillStyle=bg;c.fillRect(cx+s*20-9,fy-18,18,18);}c.restore();}
  if(K.bags)for(const s of[-1,1]){const x=cx+s*sp,y=fy-5.5;c.beginPath();c.moveTo(x-9,y+3);c.quadraticCurveTo(x,y-9.5,x+9,y+3);c.quadraticCurveTo(x,y-3.5,x-9,y+3);c.fillStyle='rgba(134,96,172,.62)';c.fill();}
  const q={...p,_cx:cx};for(const s of[-1,1])eye(c,cx+s*sp,fy+1,p.eyes,q,(s*p.look>0)?far:1);
  const by=fy+13.5+p.browH+(p.eyes==='wide'||p.eyes==='tiny'?3.5:0);for(const s of[-1,1]){const asy=s>0?p.browAsym:0,x=cx+s*(sp+.5);const a=p.brow*s;c.fillStyle=INK;c.beginPath();c.moveTo(x-s*6.6,by+asy-s*a*4.6-1.3);c.quadraticCurveTo(x-s*1,by+asy+4.6,x+s*7,by+asy+s*a*4.6-.4);c.quadraticCurveTo(x-s*.5,by+asy+.9,x-s*6,by+asy-s*a*4.6-3.6);c.closePath();c.fill();c.lineJoin='round';c.lineWidth=1.5;c.strokeStyle=INK;c.stroke();}
  if(K.face)K.face(c,cx+p.look*3,fy,p);mouth(c,cx+p.look*(K.face?4:2),fy-(K.md??(K.stache?18:15)),p);if(K.stache)K.stache(c,cx+p.look*2,fy-11.5);
 }
 if(!p.back){const S=Math.abs(c.getTransform().d);c.save();headPath(c);c.clip();c.filter=`blur(${(1.5*S).toFixed(1)}px)`;c.fillStyle='rgba(88,52,110,.34)';c.beginPath();c.moveTo(-42,40);c.lineTo(-42,K.hatY??16);c.quadraticCurveTo(0,(K.hatY??16)+1,42,(K.hatY??16)-3);c.lineTo(42,40);c.closePath();c.fill();c.restore();}
 K.hair(c,p);
 if(p.sweat>.05){c.save();c.globalAlpha=Math.min(1,p.sweat*1.5);c.translate(-27*(p.look>0?1:-1),14-((p.sweatT||0)%1)*12);c.beginPath();c.moveTo(0,10);c.bezierCurveTo(6,1,7,-6,0,-6.5);c.bezierCurveTo(-7,-6,-6,1,0,10);c.closePath();F(c,'#a9dcf7',2.2);c.fillStyle='#fff';c.beginPath();c.ellipse(-2,-1,1.2,2.4,0,0,7);c.fill();c.restore();}
 if(p.zzz>.02)for(let i=0;i<3;i++){const u=((p.sweatT||0)*.32+i/3)%1;c.save();c.rotate(p.lean*.45+p.head+p.zr);c.globalAlpha=Math.min(1,p.zzz)*Math.min(1,u*5)*Math.min(1,(1-u)*4);c.translate(34+u*34+Math.sin(u*7+i)*4,24+u*52);c.scale(1,-1);c.font='900 '+(13+u*17)+'px "Archivo Black"';c.textAlign='center';c.lineJoin='round';c.lineWidth=6;c.strokeStyle=INK;c.strokeText('Z',0,0);c.fillStyle='#fff';c.fillText('Z',0,0);c.restore();}
 c.restore();
 if(!behind){doArm(sL,p.aL,p.bL,p.pL,p.rL,p.sL);doArm(sR,p.aR,-p.bR,p.pR,p.rR,p.sR);}
 c.restore();}
