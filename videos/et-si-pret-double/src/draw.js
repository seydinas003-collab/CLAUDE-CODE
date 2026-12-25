// Boîte à outils : trait "encre" qui tremble (8 i/s), personnage articulé (IK), visage.
const W=1080,Hh=1920,INK='#1b1722';let c,T=0,boil=0;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,k)=>a+(b-a)*k,sin=Math.sin,cos=Math.cos,PI=Math.PI;
const p01=(t,a,d)=>clamp((t-a)/d),io=x=>x*x*(3-2*x),out=x=>1-(1-x)**3,back=x=>x<=0?0:x>=1?1:1+2.7*(x-1)**3+1.7*(x-1)**2;
const rnd=s=>{const x=sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const J=(s,a=2.2)=>(rnd(s+boil*17.3)-.5)*2*a;
function path(pts,close,j=2.2){c.beginPath();const q=pts.map(([x,y],i)=>[x+J(x*.13+y*.07+i,j),y+J(x*.05+y*.11+i*3+9,j)]);const n=q.length;
 const g=i=>close?q[(i+n)%n]:q[clamp(i,0,n-1)];c.moveTo(...q[0]);for(let i=0;i<(close?n:n-1);i++){const a=g(i-1),b=g(i),d=g(i+1),e=g(i+2);
 c.bezierCurveTo(b[0]+(d[0]-a[0])/6,b[1]+(d[1]-a[1])/6,d[0]-(e[0]-b[0])/6,d[1]-(e[1]-b[1])/6,d[0],d[1])}if(close)c.closePath()}
function paint(fill,w=9,st=INK){if(fill){c.fillStyle=fill;c.fill()}if(w){c.lineWidth=w;c.strokeStyle=st;c.lineCap=c.lineJoin='round';c.stroke()}}
const blob=(pts,f,w,st,j)=>{path(pts,true,j);paint(f,w,st)},line=(pts,w=9,st=INK,j)=>{path(pts,false,j);paint(null,w,st)};
function poly(pts,f,w=9,st=INK){c.beginPath();pts.forEach(([x,y],i)=>c.lineTo(x+J(x+y+i,1.8),y+J(x-y+i*2,1.8)));c.closePath();paint(f,w,st)}
const box=(x,y,w,h,f,lw=9,st)=>poly([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],f,lw,st);
function rbox(x,y,w,h,r,f,lw=9,st){c.beginPath();c.roundRect(x+J(x,1.5),y+J(y,1.5),w,h,r);paint(f,lw,st)}
function ell(x,y,a,b,f,w=9,st,rot=0){const p=[];for(let i=0;i<12;i++){const k=i/12*2*PI,u=cos(k)*a,v=sin(k)*b;p.push([x+u*cos(rot)-v*sin(rot),y+u*sin(rot)+v*cos(rot)])}blob(p,f,w,st,Math.min(2.2,a*.05))}
function at(x,y,s,r,f){c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);f();c.restore()}
function text(s,x,y,size,f='#fff',o=INK,ow=.16,al='center'){c.font=`${size}px Bangers`;c.textAlign=al;c.textBaseline='middle';c.lineJoin='round';if(o){c.strokeStyle=o;c.lineWidth=size*ow;c.strokeText(s,x,y)}c.fillStyle=f;c.fillText(s,x,y)}
function fit(s,x,y,size,max,...r){c.font=`${size}px Bangers`;const w=c.measureText(s).width;text(s,x,y,w>max?size*max/w:size,...r)}
function ik(a,b,l1,l2,s){let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,m=l1+l2-1;if(d>m){dx*=m/d;dy*=m/d;d=m}const k=Math.acos(clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1)),q=Math.atan2(dy,dx)+k*s;return[[a[0]+cos(q)*l1,a[1]+sin(q)*l1],[a[0]+dx,a[1]+dy]]}
// visage : e={open,px,py,pr,bags,red,brow,mouth,mo,skin,cap,hair,sweat,lid}
function head(x,y,r,e={}){e={open:1,px:0,py:0,pr:.3,bags:0,red:0,brow:0,mouth:'flat',mo:.5,skin:'#fffaf0',cap:1,...e};at(x,y,r/100,e.rot||0,()=>{
 if(e.back)e.back();ell(0,0,100,97,e.skin,10);
 for(const s of[-1,1]){const ex=s*39,ey=-6,h=36*Math.max(.05,e.open);
  if(e.bags){c.globalAlpha=e.bags;blob([[ex-30,ey+22],[ex,ey+46],[ex+30,ey+22],[ex,ey+33]],'#9a7bb0',0);line([[ex-28,ey+31],[ex,ey+47],[ex+28,ey+31]],5,'#6a4a86');c.globalAlpha=1}
  if(e.open<.12)line([[ex-28,ey],[ex,ey+10],[ex+28,ey]],8);else{
  ell(ex,ey,31,h,'#fff',7);c.save();c.beginPath();c.ellipse(ex,ey,29,h-2,0,0,7);c.clip();
  if(e.red)for(let i=0;i<6;i++){const k=i*1.05+s,a=e.red;c.globalAlpha=a;line([[ex+cos(k)*30,ey+sin(k)*h],[ex+cos(k+.2)*21,ey+sin(k+.2)*h*.7],[ex+cos(k)*14,ey+sin(k)*h*.5]],3.5,'#e0304a',1);c.globalAlpha=1}
  c.beginPath();c.arc(ex+e.px*16+(e.cross||0)*-s*14,ey+e.py*16,31*e.pr,0,7);c.fillStyle=INK;c.fill();
  if(e.pr>.2){c.beginPath();c.arc(ex+e.px*16+5,ey+e.py*16-5,31*e.pr*.32,0,7);c.fillStyle='#fff';c.fill()}
  c.restore();if(e.lid){c.save();c.beginPath();c.ellipse(ex,ey,31,h,0,0,7);c.clip();c.fillStyle='#d9c6e4';c.fillRect(ex-40,ey-h-4,80,h*2*e.lid);c.restore();line([[ex-31,ey-h+h*2*e.lid],[ex+31,ey-h+h*2*e.lid]],7)}}
  if(e.brow!==null)line([[ex-s*26,-54+e.brow*20+(e.bup||0)],[ex+s*28,-54-e.brow*16+(e.bup||0)]],9)}
 const m=e.mouth,o=e.mo;
 if(m=='flat')line([[-22,48],[0,50],[24,47]],8);if(m=='smile'){blob([[-38,38],[0,46],[38,38],[24,38+34*o],[0,46+42*o],[-24,38+34*o]],'#7a1f36',8)}
 if(m=='grin')line([[-34,40],[-16,54],[0,57],[18,54],[36,38]],8);if(m=='sad')line([[-28,60],[0,44],[28,60]],8);
 if(m=='o'){ell(0,54,12+10*o,10+20*o,'#7a1f36',8)}if(m=='wave')line([[-36,52],[-18,42],[0,54],[18,42],[36,52]],8);
 if(m=='shout'){blob([[-44,34],[0,26],[44,34],[38,72+14*o],[0,82+14*o],[-38,72+14*o]],'#7a1f36',9);poly([[-34,36],[34,36],[30,46],[-30,46]],'#fff',0);ell(0,74+10*o,20,9,'#f07c8c',0)}
 if(m=='puff'){ell(-66,42,26,24,e.skin,6);ell(66,42,26,24,e.skin,6);line([[-14,52],[0,46],[14,52]],8)}
 if(m=='drool'){blob([[-20,46],[0,42],[24,46],[18,62],[0,66],[-14,60]],'#7a1f36',7);blob([[16,58],[24,58],[27,86+20*o],[19,94+20*o],[13,84+20*o]],'#9fdcff',5)}
 if(e.cap){const w=e.sway||0;blob([[-92,-46],[-60,-98],[-4,-150],[70,-160],[128+w*20,-112+w*10],[146+w*26,-52+w*14],[112+w*18,-62+w*8],[86,-92],[94,-44],[0,-70]],'#3f6fd8',10);line([[-30,-118],[-8,-76]],8,'#a9c5ff');line([[36,-152],[44,-78]],8,'#a9c5ff');
  blob([[-100,-52],[-50,-80],[0,-88],[50,-80],[100,-52],[96,-30],[48,-58],[0,-64],[-48,-58],[-96,-30]],'#fff',9);ell(146+w*26,-38+w*14,24,24,'#fff',8)}
 if(e.hair){blob([[-98,-20],[-104,-74],[-52,-122],[20,-126],[88,-96],[104,-30],[80,-60],[30,-74],[-20,-62],[-60,-74],[-84,-44]],e.hair,9)}
 if(e.glasses)for(const s of[-1,1])ell(s*39,-6,42,42,null,7);if(e.extra)e.extra();
})}
// corps : P={x,y(hanche),lean,hl,hr,fl,fr (relatifs à la hanche),s}
function man(P,e={},col=INK){P={x:540,y:1040,s:1,lean:0,hl:[-95,-40],hr:[95,-40],fl:[-45,190],fr:[45,190],bl:1,br:-1,kl:-1,kr:-1,w:17,r:100,...P};at(P.x,P.y,P.s,P.rot||0,()=>{
 const sh=[sin(P.lean)*165,-cos(P.lean)*165],nk=[sin(P.lean)*180,-cos(P.lean)*180],w=P.w;
 for(const[f,k]of[[P.fl,P.kl],[P.fr,P.kr]]){const[n,q]=ik([0,0],f,100,100,k);line([[0,0],n,q],w,col,1.4);if(!P.nofeet)line([q,[q[0]+(f==P.fl&&!P.side?-26:26),q[1]+2]],w,col,1)}
 line([[0,0],[sh[0]*.5+(P.bend||0),sh[1]*.5],nk],w,col,1.4);
 if(P.torso)P.torso(sh);
 const hd=()=>head(nk[0]+sin(P.lean)*92+(P.hx||0),nk[1]-cos(P.lean)*88+(P.hy||0),P.r,e);
 if(P.behind)hd();
 for(const[f,k]of[[P.hl,P.bl],[P.hr,P.br]]){if(!f)continue;const[n,q]=ik([sh[0],sh[1]+18],f,88,88,k);line([[sh[0],sh[1]+18],n,q],w,col,1.4);if(P.sleeve){line([[sh[0],sh[1]+22],n],42,INK,1);line([[sh[0],sh[1]+22],n],26,P.sleeve,1)}ell(q[0],q[1],13,13,col,0)}
 if(!P.behind)hd();if(P.front)P.front()})}
function bg(a,b,floor=1190,line_=1){c.fillStyle=a;c.fillRect(-300,-300,W+600,Hh+600);if(b){c.fillStyle=b;c.fillRect(-300,floor,W+600,1200);if(line_)line([[-300,floor],[200,floor+2],[700,floor-2],[1400,floor]],9)}}
function shadow(x,y,w,a=.2){c.globalAlpha=a;ell(x,y,w,w*.14,'#000',0);c.globalAlpha=1}
function rays(x,y,a,b,n=14,sp=.15){c.fillStyle=a;c.fillRect(-300,-300,1700,2500);c.fillStyle=b;for(let i=0;i<n;i++){const k=i/n*2*PI+T*sp;c.beginPath();c.moveTo(x,y);c.lineTo(x+cos(k)*2200,y+sin(k)*2200);c.lineTo(x+cos(k+PI/n)*2200,y+sin(k+PI/n)*2200);c.fill()}}
function star(x,y,r,f,rot=0,n=5,w=7){const p=[];for(let i=0;i<n*2;i++){const k=i*PI/n-PI/2+rot,q=i%2?r*.45:r;p.push([x+cos(k)*q,y+sin(k)*q])}poly(p,f,w)}
function bubble(x,y,w,h,tx,ty,f='#fff'){path([[x-w*.42,y+h*.3],[tx,ty],[x-w*.18,y+h*.44]],false,1);ell(x,y,w/2,h/2,f,9);poly([[x-w*.2,y+h*.4],[tx,ty],[x+w*.02,y+h*.44]],f,9);ell(x,y-4,w/2-9,h/2-8,f,0)}
