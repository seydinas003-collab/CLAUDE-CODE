// Moteur de dessin : personnages, objets, camera, sous-titres
const {createCanvas,GlobalFonts}=require('@napi-rs/canvas');const path=require('path');
const F=w=>path.join(path.dirname(require.resolve('@fontsource/baloo-2/package.json')),`files/baloo-2-latin-${w}-normal.woff2`);
GlobalFonts.registerFromPath(F(700),'B7');GlobalFonts.registerFromPath(F(800),'B8');
const W=1920,H=1080,K='#1b1b2b',C={teal:'#2ec4b6',teal2:'#5fe0d3',deep:'#13808a',yel:'#ffd21f',red:'#e5322d',gold:'#ffb81c',grn:'#22b14c',white:'#fff'};
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,p)=>a+(b-a)*p;
const seg=(t,a,b)=>{const p=clamp((t-a)/(b-a));return p*p*(3-2*p)};
const pop=(t,a,d=.35)=>{const p=clamp((t-a)/d);if(p<=0)return 0;const q=p-1;return 1+2.7*q*q*q+1.7*q*q};
const rnd=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)};
function G(c,x,y,s,r,f){c.save();c.translate(x,y);if(r)c.rotate(r);if(Array.isArray(s))c.scale(s[0],s[1]);else c.scale(s,s);f();c.restore()}
function st(c,w=12,col=K){c.lineWidth=w;c.strokeStyle=col;c.lineCap='round';c.lineJoin='round'}
function shape(c,fill,w=10,col=K){if(fill){c.fillStyle=fill;c.fill()}if(w){st(c,w,col);c.stroke()}}
function line(c,p,w=12,col=K){c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));st(c,w,col);c.stroke()}
function rr(c,x,y,w,h,r,fill,lw=10,col=K){c.beginPath();c.roundRect(x,y,w,h,r);shape(c,fill,lw,col)}
function circ(c,x,y,r,fill,lw=10,col=K){c.beginPath();c.arc(x,y,Math.max(r,0),0,7);shape(c,fill,lw,col)}
function ell(c,x,y,a,b,fill,lw=0,col=K){c.beginPath();c.ellipse(x,y,Math.max(a,0),Math.max(b,0),0,0,7);shape(c,fill,lw,col)}
function poly(c,p,fill,lw=10,col=K){c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();shape(c,fill,lw,col)}
function txt(c,s,x,y,z,fill=K,o={}){c.font=`${z}px ${o.f||'B8'}`;c.textAlign=o.a||'center';c.textBaseline='middle';if(o.st){st(c,o.w||z*.18,o.st);c.strokeText(s,x,y)}c.fillStyle=fill;c.fillText(s,x,y)}
function cam(c,x,y,z,f,r=0){c.save();c.translate(W/2,H/2);c.rotate(r);c.scale(z,z);c.translate(-x,-y);f();c.restore()}
function limb(c,a,b,l1,l2,bend,w=14){let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy),m=l1+l2-.5;if(d>m){dx*=m/d;dy*=m/d;d=m}
 const k=Math.acos(clamp((l1*l1+d*d-l2*l2)/(2*l1*Math.max(d,1)),-1,1)),g=Math.atan2(dy,dx)+bend*k;const j=[a[0]+l1*Math.cos(g),a[1]+l1*Math.sin(g)],e=[a[0]+dx,a[1]+dy];line(c,[a,j,e],w);return e}
// Visage centre en 0,0, rayon 80
function face(c,o={}){const t=o.t||0,lx=(o.look||[0,0])[0]*13,ly=(o.look||[0,0])[1]*11;
 const bl=o.blink??((t*1.0)%3.1<.12);const sq=o.squint||0,big=o.big||1;
 for(const [x,r,i] of [[-26,11,0],[28,15,1]]){if(bl)line(c,[[x-13+lx,-4+ly],[x+13+lx,-4+ly]],8);else ell(c,x+lx,-6+ly,r*big,r*big*(1-sq*.65),K)}
 if(o.brow!==null){const b=o.brow||[0,.0],h=o.browUp||0;line(c,[[-44+lx,-38-h-b[0]*14+ly],[-12+lx,-38-h+b[0]*14+ly]],8);line(c,[[12+lx,-42-h+b[1]*14+ly],[48+lx,-42-h-b[1]*14+ly]],8)}
 const m=o.mouth||'smile';c.save();c.translate(lx*.7+3,ly*.6);c.beginPath();
 if(m=='smile'){c.moveTo(-24,30);c.quadraticCurveTo(4,54,30,26);shape(c,null,8)}
 if(m=='smirk'){c.moveTo(-14,40);c.quadraticCurveTo(12,44,30,26);shape(c,null,8)}
 if(m=='flat'){c.moveTo(-18,38);c.lineTo(24,38);shape(c,null,8)}
 if(m=='sad'){c.moveTo(-22,46);c.quadraticCurveTo(3,24,28,46);shape(c,null,8)}
 if(m=='o'){c.ellipse(4,40,11,15,0,0,7);shape(c,'#7a1f2b',7)}
 if(m=='grin'){c.moveTo(-32,22);c.quadraticCurveTo(4,34,38,20);c.quadraticCurveTo(34,66,2,64);c.quadraticCurveTo(-30,62,-32,22);shape(c,'#7a1f2b',8);c.beginPath();c.moveTo(-26,27);c.quadraticCurveTo(4,38,32,25);c.lineTo(30,35);c.quadraticCurveTo(4,46,-24,37);c.fillStyle='#fff';c.fill()}
 if(m=='wave'){c.moveTo(-26,38);c.quadraticCurveTo(-16,28,-6,38);c.quadraticCurveTo(4,48,14,38);c.quadraticCurveTo(22,30,32,38);shape(c,null,8)}
 c.restore()}
// Stickman : hanche en x,y. mains/pieds relatifs a l'epaule/hanche
function man(c,o){const t=o.t||0,s=o.s||1;G(c,o.x,o.y,[s*(o.flip?-1:1),s],0,()=>{
 const br=Math.sin(t*2.4)*2.5,le=o.lean||0,sh=[Math.sin(le)*135,-Math.cos(le)*135-br],hd=[sh[0]+Math.sin(le+(o.tilt||0)*.6)*92,sh[1]-Math.cos(le)*92];
 const fl=o.feet||[[-32,170],[32,170]];for(const [i,f] of fl.entries()){const a=limb(c,[0,0],f,88,88,o.knee?o.knee[i]:(i?-1:1));line(c,[a,[a[0]+(o.toe??(i?1:-1))*24,a[1]]],14)}
 if(o.armBack!==false){const h=(o.hands||[[-50,120],[50,120]])[0];limb(c,[sh[0],sh[1]+18],[sh[0]+h[0],sh[1]+18+h[1]],74,74,o.elb?o.elb[0]:1)}
 line(c,[[0,0],[sh[0],sh[1]]],14);
 if(o.held)o.held(sh);
 {const h=(o.hands||[[-50,120],[50,120]])[1];limb(c,[sh[0],sh[1]+18],[sh[0]+h[0],sh[1]+18+h[1]],74,74,o.elb?o.elb[1]:-1)}
 if(o.scarf!==null){const w=o.wind||.25,a=i=>Math.sin(t*5-i*1.1)*(6+i*7)*(.4+w),d=o.wind>1?1:.35;
  const p=i=>[sh[0]-34-i*30*d,sh[1]-2+i*30*(1-d)*1.3+a(i)*d+i*4];c.beginPath();c.moveTo(p(0)[0],p(0)[1]-14);for(let i=1;i<4;i++)c.lineTo(p(i)[0],p(i)[1]-15);c.lineTo(p(3)[0]+16,p(3)[1]+4);c.lineTo(p(3)[0]-(d<1?-26:0),p(3)[1]+22);for(let i=2;i>=0;i--)c.lineTo(p(i)[0]+(1-d)*34,p(i)[1]+17);c.closePath();shape(c,o.scarfCol||C.yel,9)}
 G(c,hd[0],hd[1],1,o.tilt||0,()=>{circ(c,0,0,80,'#fff',13);if(o.head)o.head();face(c,{...o,t})});
 if(o.scarf!==null){G(c,sh[0],sh[1]-2,1,le,()=>{c.beginPath();c.moveTo(-50,-19);c.quadraticCurveTo(0,10,50,-19);c.lineTo(52,9);c.quadraticCurveTo(0,40,-50,11);c.closePath();shape(c,o.scarfCol||C.yel,9)})}
 if(o.top)o.top(sh,hd)})}
// Objets
function chair(c,x,y,s=1){G(c,x,y,s,0,()=>{line(c,[[-72,0],[-80,165]],15,'#7a4a26');line(c,[[72,0],[80,165]],15,'#7a4a26');rr(c,-88,-190,24,200,10,'#b9763f',8);rr(c,-92,-8,184,26,12,'#d08a4c',8)})}
function jar(c,x,y,s,fill,t,o={}){G(c,x,y,s,0,()=>{const g=c.createRadialGradient(0,-70,10,0,-70,190);g.addColorStop(0,`rgba(255,205,60,${.55*fill})`);g.addColorStop(1,'rgba(255,205,60,0)');c.fillStyle=g;c.fillRect(-200,-270,400,400);
 rr(c,-58,-140,116,140,24,'rgba(225,244,252,.75)',0);c.save();c.beginPath();c.roundRect(-56,-138,112,136,22);c.clip();const h=122*fill;
 c.beginPath();c.moveTo(-60,0);c.lineTo(-60,-h);c.quadraticCurveTo(0,-h-26*Math.min(1,fill*3),60,-h);c.lineTo(60,0);c.closePath();c.fillStyle=C.gold;c.fill();
 for(let i=0;i<26;i++){const px=-50+rnd(i)*100,py=-rnd(i+50)*h;c.fillStyle=i%2?'#ffe07a':'#e89a00';c.beginPath();c.arc(px,py,3.2,0,7);c.fill()}
 if(o.pour)for(let i=0;i<10;i++){const p=((t*1.6+i/10)%1);c.fillStyle='#ffd34d';c.beginPath();c.arc(Math.sin(i*9)*4,-138+p*(136-h),4,0,7);c.fill()}
 c.restore();c.beginPath();c.roundRect(-58,-140,116,140,24);shape(c,null,9);rr(c,-46,-164,92,26,8,'#9c6b3f',8);line(c,[[-38,-112],[-38,-50]],7,'rgba(255,255,255,.9)');
 if(o.spark)for(let i=0;i<6;i++){const p=(t*.7+i/6)%1,a=i*1.05;star(c,Math.cos(a)*105,-80+Math.sin(a)*95-p*20,13*Math.sin(p*3.14),'#fff3b0')}})}
function star(c,x,y,r,col){if(r<=0)return;c.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,q=i%2?r*.3:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.closePath();c.fillStyle=col;c.fill()}
function mustard(c,x,y,s,o={}){G(c,x,y,s,o.r||0,()=>{rr(c,-62,-170,124,170,26,'#f2c21a',10);rr(c,-50,-200,100,36,10,C.red,9);rr(c,-62,-92,124,60,2,'#fff6d6',8);txt(c,'MOUTARDE',0,-60,22);
 line(c,[[-42,-150],[-42,-112]],7,'rgba(255,255,255,.75)');
 if(o.eyes){const q=o.squint||0;for(const e of[-22,24]){ell(c,e,-122,15,15*(1-q*.6),'#fff',6);ell(c,e+(o.lx||0),-122,6,6*(1-q*.4),K)}line(c,[[-40,-146+q*8],[-10,-142+q*12]],7);line(c,[[42,-146+q*8],[12,-142+q*12]],7)}})}
function phone(c,x,y,s,r,f){G(c,x,y,s,r,()=>{rr(c,-130,-240,260,480,38,'#2b2b40',10);rr(c,-110,-212,220,424,18,'#f4fbff',0);f&&f()})}
function burst(c,x,y,t,n=14,col=[C.gold,'#fff3b0',C.grn],R=260){if(t<0||t>1)return;for(let i=0;i<n;i++){const a=i/n*6.28+rnd(i),d=R*(1-Math.pow(1-t,3))*(.6+rnd(i+9)*.5);c.globalAlpha=1-t;circ(c,x+Math.cos(a)*d,y+Math.sin(a)*d+t*t*160,13*(1-t*.5),col[i%col.length],5);c.globalAlpha=1}}
function shadow(c,x,y,a){ell(c,x,y,a,a*.13,'rgba(27,27,43,.16)')}
// Sous-titres
function groupes(m){m=m.map(w=>[w[0].replace(/'/g,'’'),w[1],w[2]]);const L=a=>a.map(x=>x[0]).join(' ').length,g=[];let cur=[];const pousse=()=>{if(!cur.length)return;const n=Math.ceil(L(cur)/38);let r=cur;for(let k=n;k>1;k--){const but=L(r)/k;let best=1,d=1e9;for(let i=1;i<r.length;i++){const e=Math.abs(L(r.slice(0,i))-but)+(/[,:;»]$/.test(r[i-1][0])?-9:0)+(r[i-1][0].length<4?6:0);if(e<d){d=e;best=i}}g.push(r.slice(0,best));r=r.slice(best)}g.push(r);cur=[]};
 m.forEach((w,i)=>{cur.push(w);const n=m[i+1];if(!n||/[.!?…]( »)?$/.test(w[0])||n[1]-w[2]>.6||(/[,:;]$/.test(w[0])&&L(cur)>30))pousse()});return g}
function soustitre(c,G_,t){let k=-1;for(let i=0;i<G_.length;i++)if(t>=G_[i][0][1]-.06)k=i;if(k<0)return;const g=G_[k],end=g[g.length-1][2]+.45;if(t>end)return;
 c.font='62px B8';const sp=17,ws=g.map(w=>c.measureText(w[0]).width),tot=ws.reduce((a,b)=>a+b,0)+sp*(g.length-1);const p=pop(t,g[0][1]-.06,.18);G(c,W/2,985,.9+.1*p,0,()=>{let x=-tot/2;g.forEach((w,i)=>{const on=t>=w[1]-.03&&t<(g[i+1]?g[i+1][1]-.03:end);txt(c,w[0],x,0,62,on?C.yel:'#fff',{a:'left',st:K,w:17});x+=ws[i]+sp})})}
module.exports={createCanvas,W,H,K,C,clamp,lerp,seg,pop,rnd,G,st,shape,line,rr,circ,ell,poly,txt,cam,limb,face,man,chair,jar,star,mustard,phone,burst,shadow,groupes,soustitre};
