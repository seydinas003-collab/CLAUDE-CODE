// Distribution de « Et si tu étais payé 10 000 € par jour pour ne rien faire ? » : personnages et objets tenus
import{CAST,PROPS,INK,OUT,F,line,txt,curl,solid,noeud,gel,star,draw,REST}from'./puppet.js';
export{CAST};
const T=p=>(p.sweatT||0)/1.4;
const costume=(col,cr,che='#fff')=>(c,w,h,p)=>{const l=p.look*4;if(p.back)return;c.beginPath();c.moveTo(l-15,h+3);c.lineTo(l,h-36);c.lineTo(l+15,h+3);c.closePath();F(c,che,2);if(cr==='noeud'){noeud(c,l,h-8,'#fff',.95);}else if(cr){c.beginPath();c.moveTo(l-3,h-5);c.lineTo(l+3,h-5);c.lineTo(l+5,h-28);c.lineTo(l,h-35);c.lineTo(l-5,h-28);c.closePath();F(c,cr,1.8);}for(const s of[-1,1]){c.beginPath();c.moveTo(l+s*13,h+3);c.lineTo(l+s*22,h-14);c.lineTo(l+s*15,h-18);c.lineTo(l,h-38);c.lineTo(l+s*12,h-6);c.closePath();F(c,col,1.8);}line(c,[[l,h-37],[l,0]],1.8);for(let i=0;i<2;i++){c.beginPath();c.arc(l+5,h-44-i*11,2.2,0,7);F(c,'#ffd23e',1.2);}};
// ---- Toi : tete nue, trois cheveux, pull turquoise, echarpe jaune
CAST.toi={body:['#2ec4b6','#14857b','#9af5ea'],w:44,h:66,hatY:44,
 cloth(c,w,h,p){c.fillStyle='rgba(255,255,255,.28)';for(let i=0;i<2;i++)c.fillRect(-w,h*.2+i*14,w*2,6);c.fillStyle='#0f6b63';c.fillRect(-w,-4,w*2,8);},
 col(c,p){const t=T(p),v=p.vent||0,s=p.look>0?-1:1,A=Math.sin(t*3.1)*4,B=Math.sin(t*3.1-1)*6;
  const X=s*13,q=v,ex=X+s*(8+46*q)+A,ey=-44+40*q+B*q;
  const P=()=>{c.beginPath();c.moveTo(X-7,-6);c.bezierCurveTo(X-7+s*14*q,-20+8*q,ex-9,ey+22-10*q,ex-9*(1-q),ey-9*q);c.lineTo(ex+(1-q)*0+s*7*q,ey+4*(1-q));c.lineTo(ex+9*(1-q),ey-1+9*q);c.bezierCurveTo(ex+9,ey+24-2*q,X+9+s*14*q,-16+12*q,X+8,-4);c.closePath();};
  solid(c,P,'#ffd21f',Math.min(X,ex)-8,ey-8,Math.max(X,ex)+8,-4,0,.55);
  const Q=()=>{c.beginPath();c.moveTo(-26,6);c.bezierCurveTo(-30,-14,-12,-20,0,-20);c.bezierCurveTo(12,-20,30,-14,26,6);c.closePath();};solid(c,Q,'#ffd21f',-28,-20,28,6,p.look*.4,.8);line(c,[[-17,-12],[-6,-15.5]],1.5,'#b98d00');line(c,[[5,-15.5],[16,-12.5]],1.5,'#b98d00');},
 hair(c,p){const k=p.look*5,t=T(p);if(p.back){return;}for(const[a,b]of[[-7,-9],[0,0],[7,9]])line(c,[[a*.6+k,32],[a*.8+k*1.1+Math.sin(t*4+a)*1,40],[b*1.25+k*1.2+Math.sin(t*4+a)*2,46]],2.6);}};
// ---- Madame Quartz : chignon en sablier, tailleur prune, perles
CAST.quartz={body:['#6d2f7f','#431a52','#c98adb'],w:40,h:74,hatY:19,cloth:costume('#5a2569',null,'#fff4f9'),
 col(c,p){for(let i=0;i<7;i++){const a=3.45+i*.46;c.beginPath();c.arc(Math.cos(a)*17,2+Math.sin(a)*12,3,0,7);F(c,'#fffaf0',1.3);}},
 hair(c,p){const k=p.look*4,H='#2d2148',r=p.renv||0;
  c.save();c.translate(k*.7,36);c.rotate(-r*1.35);c.translate(r*2,0);
  const S=()=>{c.beginPath();c.moveTo(-21,0);c.bezierCurveTo(-23,17,-5,20,-4,26);c.bezierCurveTo(-5,32,-22,36,-20,52);c.lineTo(20,52);c.bezierCurveTo(22,36,5,32,4,26);c.bezierCurveTo(5,20,23,17,21,0);c.closePath();};solid(c,S,H,-22,0,22,52,p.look*.4,.85);
  c.save();S();c.clip();c.fillStyle='#ffcf4a';c.fillRect(-24,36,48,7-3*r);c.beginPath();c.moveTo(-14,3);c.quadraticCurveTo(0,14,14,3);c.closePath();c.fill();c.fillRect(-1,8,2,30);c.restore();
  for(const y of[-1,53]){c.beginPath();c.roundRect(-25,y-3.4,50,7,3);F(c,'#f2c14a',2.2);}c.restore();
  if(r)for(const[a,b,x,y]of[[-30,24,-52,34],[28,26,50,40],[-20,34,-34,52],[34,14,54,16]])line(c,[[a,b],[(a+x)/2,(b+y)/2+4],[x,y]],2.4);
  solid(c,()=>{c.beginPath();c.moveTo(-38,p.back?-14:0);c.bezierCurveTo(-46,34,-24,43,0,43);c.bezierCurveTo(24,43,46,34,38,p.back?-14:0);if(p.back)c.quadraticCurveTo(0,-26,-38,-14);else{c.bezierCurveTo(35,14,26+k,23,8+k,25);c.quadraticCurveTo(-2+k,26,-8+k,30);c.bezierCurveTo(-20+k,24,-34,16,-38,0);}c.closePath();},H,-42,0,42,43,p.look*.3,.7);
  if(p.back)return;for(const s of[-1,1]){c.beginPath();c.arc(s*37+k*.4,-15,4.2,0,7);F(c,'#fffaf0',1.8);}},
 face(c,x,y,p){for(const s of[-1,1]){line(c,[[x+s*19,y+3],[x+s*24,y+7]],2.2);}if(!(p.mo>.08)){const X=x-p.look*3+p.look*4,Y=y-15;c.beginPath();c.ellipse(X+1,Y-.5,6.4,2.6,0,0,7);c.fillStyle='#d3264f';c.fill();}}};
// ---- Ines : grosse tignasse bouclee, ruban jaune, salopette corail
CAST.ines={body:['#ff7f5c','#c94f30','#ffc3ae'],w:41,h:60,hatY:22,cloth(c,w,h,p){const l=p.look*4;c.fillStyle='#fff3e2';c.fillRect(-w,h-22,w*2,30);for(let i=0;i<4;i++){c.fillStyle='#7ad0e6';c.fillRect(-w,h-20+i*6.4,w*2,2.4);}for(const q of[-1,1])line(c,[[l+q*11,h-24],[l+q*15,h+4]],6,'#e2603e');if(p.back)return;for(const q of[-1,1]){c.beginPath();c.arc(l+q*11,h-25,3,0,7);F(c,'#ffd23e',1.5);}c.beginPath();c.roundRect(l-9,11,18,14,3);F(c,'#e2603e',1.8);},
 mane(c,p){for(const[x,y,r]of[[-36,-8,14],[-42,10,15],[36,-8,14],[42,10,15],[-34,28,15],[34,28,15]])curl(c,x,y,r,'#7a3e22',0,.45);},
 hair(c,p){const k=p.look*3;if(p.back)for(const[x,y,r]of[[-20,-14,16],[20,-14,16],[0,-18,16],[-24,8,18],[24,8,18],[0,6,19]])curl(c,x,y,r,'#7a3e22',0,.45);for(const[x,y,r]of[[-30,30,14],[30,30,14],[-16,41,15],[16,41,15],[0,46,16],[-20,25,9],[-7,27,9],[7,27,9],[20,25,9]])curl(c,x+k,y,r,'#7a3e22',0,.6);noeud(c,20+k,48,'#ffd21f',1.25);},
 face(c,x,y){for(const q of[-1,1])for(const[a,b]of[[17,-7],[21,-4],[22,-9]]){c.beginPath();c.arc(x+q*a,y+b,1.25,0,7);c.fillStyle='#d98658';c.fill();}}};
// ---- Basile : chapeau trop grand, noeud papillon, moustache blanche, gilet a carreaux
CAST.basile={body:['#b98a4a','#7d5a28','#ecca92'],w:43,h:60,hatY:11,md:21,cloth(c,w,h,p){const l=p.look*4;c.globalAlpha=.4;for(let i=-3;i<4;i++)line(c,[[i*11,0],[i*11,h]],2,'#6b4a1c');for(let i=0;i<6;i++)line(c,[[-w,i*12+4],[w,i*12+4]],2,'#6b4a1c');c.globalAlpha=1;if(p.back)return;c.beginPath();c.moveTo(l-12,h+3);c.lineTo(l,h-22);c.lineTo(l+12,h+3);c.closePath();F(c,'#fffaf0',2);noeud(c,l,h-8,'#c8283c',.9);for(let i=0;i<2;i++){c.beginPath();c.arc(l,h-30-i*12,2.4,0,7);F(c,'#ffd23e',1.2);}},
 stache(c,x,y){c.beginPath();c.moveTo(x,y+5);c.bezierCurveTo(x+8,y+9,x+17,y+3,x+21,y-7);c.bezierCurveTo(x+13,y-4,x+6,y-6,x,y-1);c.bezierCurveTo(x-6,y-6,x-13,y-4,x-21,y-7);c.bezierCurveTo(x-17,y+3,x-8,y+9,x,y+5);c.closePath();F(c,'#fbf8ff',2.2);},
 hair(c,p){const k=p.look*4,q=p.chap||0;for(const s of[-1,1]){curl(c,s*36,-4,8,'#f4f0fa',0,.4);curl(c,s*38,6,7,'#f4f0fa',0,.4);}if(q>.98)return;c.save();c.translate(k*.6,5+q*60);c.rotate(-.1+q*.6);
  solid(c,()=>{c.beginPath();c.moveTo(-36,11);c.bezierCurveTo(-40,54,-26,64,-8,59);c.quadraticCurveTo(0,54,8,59);c.bezierCurveTo(28,65,42,52,36,11);c.closePath();},'#4f6b3a',-38,11,38,62,.2,.7);c.beginPath();c.moveTo(-37,13);c.quadraticCurveTo(0,6,37,13);c.lineTo(38,24);c.quadraticCurveTo(0,17,-38,24);c.closePath();F(c,'#c8283c',2);
  solid(c,()=>{c.beginPath();c.ellipse(0,11,62,8,0,0,7);},'#4f6b3a',-62,3,62,19,.2,.5);c.restore();}};
// ---- le ministre
CAST.ministre={body:['#2f4a86','#1a2b55','#8aa6e6'],w:52,h:68,hatY:26,cloth(c,w,h,p){costume('#26407a','#c8283c')(c,w,h,p);if(!p.back)for(let i=0;i<3;i++){c.fillStyle=['#2b55b4','#fff','#d8324a'][i];c.fillRect(-20+i*3+p.look*4,h-24,3,7);}},
 hair(c,p){const k=p.look*4;solid(c,()=>{c.beginPath();c.moveTo(-38,-4);c.bezierCurveTo(-48,30,-26,46,4,44);c.bezierCurveTo(34,42,44,24,38,-4);c.bezierCurveTo(36,14,30,22,24+k,24);c.bezierCurveTo(6+k,34,-8+k,31,-18+k,24);c.bezierCurveTo(-30,20,-36,10,-38,-4);c.closePath();},'#b9bccb',-42,-4,42,45,p.look*.3,.6);if(p.back)return;const x=p.look*11,y=p.lookY*5-2;for(const s of[-1,1]){c.beginPath();c.roundRect(x+s*12.5-10.5,y-8,21,17,4);c.fillStyle='rgba(190,225,255,.25)';c.fill();c.lineWidth=2.8;c.strokeStyle='#22283f';c.stroke();}line(c,[[x-2,y+2],[x+2,y+2]],2.6);}};
// ---- le chef d'orchestre : tignasse blanche, queue-de-pie
CAST.chef={body:['#2c2a38','#15141d','#8d8aa6'],w:46,h:70,hatY:24,cloth:costume('#1b1a25','noeud'),
 mane(c,p){for(const[x,y,r]of[[-40,-6,13],[-47,12,14],[-42,30,13],[40,-6,13],[47,12,14],[42,30,13]])curl(c,x,y,r,'#eef0f8',0,.3);},
 hair(c,p){const k=p.look*3;for(const[x,y,r]of[[-32,36,12],[32,36,12],[-16,42,11],[16,43,11],[0,40,9]])curl(c,x+k,y,r,'#eef0f8',0,.4);if(p.back)for(const[x,y]of[[-18,0],[18,0],[0,-8],[0,18]])curl(c,x,y,18,'#eef0f8',0,.3);}};
// ---- le banquier : rayures, raie laquee, fine moustache
CAST.banquier={body:['#4a5468','#2a3140','#a5b2cc'],w:50,h:68,hatY:22,cloth(c,w,h,p){for(let i=-4;i<5;i++)line(c,[[i*8,0],[i*8,h]],1.3,'#a5b2cc');costume('#39425a','#1f9e5a')(c,w,h,p);},
 stache(c,x,y){line(c,[[x-13,y+2],[x-3,y+4.4]],2.6);line(c,[[x+13,y+2],[x+3,y+4.4]],2.6);},
 hair(c,p){const k=p.look*4;solid(c,()=>{c.beginPath();c.moveTo(-38,0);c.bezierCurveTo(-46,38,-18,45,2,44);c.bezierCurveTo(30,44,44,30,38,0);c.bezierCurveTo(35,14,30,20,20+k,23);c.lineTo(-10+k,30);c.bezierCurveTo(-24+k,22,-35,14,-38,0);c.closePath();},'#1d1a26',-42,0,42,45,p.look*.3,.9);line(c,[[-10+k,30],[-6+k,43]],1.6,'#8d8aa6');}};
// ---- policier
CAST.agent={body:['#3d6fd0','#234690','#9abcff'],w:48,h:66,hatY:16,cloth(c,w,h,p){const l=p.look*4;c.fillStyle='#1c2540';c.fillRect(-w,8,w*2,9);if(p.back)return;line(c,[[l,h],[l,0]],1.8);star(c,l+13,h-20,6.5);F(c,'#ffd23e',1.8);c.beginPath();c.roundRect(l-6,7,12,11,2);F(c,'#ffd23e',1.6);},
 stache(c,x,y){c.beginPath();c.moveTo(x-14,y+2);c.quadraticCurveTo(x,y+11,x+14,y+2);c.quadraticCurveTo(x,y-1,x-14,y+2);c.closePath();F(c,'#6b3a1c',2);},
 hair(c,p){const k=p.look*4;solid(c,()=>{c.beginPath();c.moveTo(-35,14);c.lineTo(-37,42);c.quadraticCurveTo(0,54,37,42);c.lineTo(35,14);c.closePath();},'#2b4fa0',-36,14,36,48,.2,.7);c.beginPath();c.rect(-35,15,70,7);F(c,'#ffd23e',2);if(p.back)return;solid(c,()=>{c.beginPath();c.moveTo(-26+k*2,17);c.bezierCurveTo(-24+k*3,4,24+k*3,4,26+k*2,17);c.closePath();},'#1c2540',-26+k*2,6,26+k*2,17,.2,.5);star(c,k,34,7);F(c,'#ffd23e',1.8);}};
// ---- figurants : musiciens, conseil d'administration, professeur, voisine
const court=(col)=>(c,p)=>{const k=p.look*4;solid(c,()=>{c.beginPath();c.moveTo(-37,2);c.bezierCurveTo(-44,36,-22,45,0,45);c.bezierCurveTo(22,45,44,36,37,2);c.bezierCurveTo(34,16,28,22,22+k,24);c.quadraticCurveTo(k,17,-22+k,24);c.bezierCurveTo(-28,22,-34,16,-37,2);c.closePath();},col,-42,2,42,45,p.look*.3,.6);};
const carre=(col)=>({mane(c,p){solid(c,()=>{c.beginPath();c.moveTo(-34,22);c.bezierCurveTo(-52,0,-46,-22,-42,-26);c.lineTo(42,-26);c.bezierCurveTo(46,-22,52,0,34,22);c.closePath();},col,-46,-26,46,22,0,.35);},hair:court(col)});
const chignon=(col)=>(c,p)=>{curl(c,p.look*2,50,14,col,0,.5);court(col)(c,p);};
const chauve=(col)=>(c,p)=>{for(const s of[-1,1]){curl(c,s*37,2,9,col,0,.4);curl(c,s*39,12,7,col,0,.4);}};
const nb=['#2c2a38','#15141d','#8d8aa6'];
CAST.mus1={body:nb,w:46,h:64,hatY:22,cloth:costume('#1b1a25','noeud'),hair:court('#c96a2a')};
CAST.mus2={body:nb,w:44,h:62,hatY:22,cloth:costume('#1b1a25','noeud'),hair:chignon('#e8b83a')};
CAST.mus3={body:nb,w:50,h:64,hatY:40,cloth:costume('#1b1a25','noeud'),hair:chauve('#6d6a72')};
CAST.pat1={body:['#c8453c','#8a2620','#f0a59e'],w:48,h:66,hatY:22,cloth:costume('#a8352d',null),...carre('#2b1d18')};
CAST.pat2={body:['#3f7d5c','#24513a','#9ad6b6'],w:56,h:66,hatY:40,cloth:costume('#326a4c','#ffb52a'),hair:chauve('#e8e4ee')};
CAST.pat3={body:['#d99a2f','#9a6510','#ffd98f'],w:46,h:68,hatY:22,cloth:costume('#c2851f','#24508f'),hair:court('#5a3a22')};
CAST.voisine={body:['#ff8fc0','#c4557f','#ffd0e4'],w:44,h:62,hatY:22,cloth(c,w,h,p){c.fillStyle='#fff';for(let j=0;j<4;j++)for(let i=-2;i<3;i++){c.beginPath();c.arc(i*13+(j%2)*6,8+j*14,2.6,0,7);c.fill();}},hair:chignon('#c9573a')};
CAST.prof={body:['#7a8f4a','#4f5f28','#cfe09a'],w:46,h:68,hatY:40,cloth:costume('#66793a','#7a2fb0'),hair:chauve('#a86a3a')};
// ---- le chien qui demande pardon
CAST.chien={w:40,h:40,body:nb,custom(c,p){const t=T(p),o=Math.max(0,p.mo),B='#c98a4a';c.save();c.translate(0,Math.sin(t*4)*1);
 line(c,[[34,40],[58,62+Math.sin(t*14)*8]],9);line(c,[[34,40],[57,61+Math.sin(t*14)*8]],5,B);
 solid(c,()=>{c.beginPath();c.moveTo(-34,0);c.bezierCurveTo(-44,40,-30,72,0,72);c.bezierCurveTo(30,72,48,40,40,0);c.closePath();},B,-40,0,42,72,.1,.6);
 for(const x of[-22,16]){c.beginPath();c.ellipse(x,4,13,8,0,0,7);F(c,'#f6e2c4',3);}
 if(p.prie)for(const s of[-1,1]){c.save();c.translate(s*6,48);c.rotate(-s*.35);c.beginPath();c.roundRect(-6,-22,12,34,6);F(c,B,3);c.restore();}
 c.translate(0,84);c.rotate(-p.head);
 solid(c,()=>{c.beginPath();c.ellipse(0,0,36,31,0,0,7);},B,-36,-31,36,31,.1,.7);
 for(const s of[-1,1])solid(c,()=>{c.beginPath();c.moveTo(s*22,24);c.bezierCurveTo(s*50,30,s*52,-14,s*40,-24);c.bezierCurveTo(s*30,-20,s*30,6,s*22,24);c.closePath();},'#8a5426',Math.min(s*22,s*50),-24,Math.max(s*22,s*50),28,0,.5);
 c.beginPath();c.ellipse(0,-10,19,14,0,0,7);F(c,'#f6e2c4',2.4);c.beginPath();c.ellipse(0,-3,7,5,0,0,7);c.fillStyle=INK;c.fill();
 if(o>.1){c.beginPath();c.ellipse(0,-16,7,3+o*6,0,0,7);F(c,'#d9576a',2.2);}else line(c,[[-7,-15],[0,-12],[7,-15]],2.2);
 for(const s of[-1,1]){c.beginPath();c.ellipse(s*14,8,7,8,0,0,7);F(c,'#fff',2.2);c.beginPath();c.arc(s*14+p.look*2,9+p.lookY*3,3.6,0,7);c.fillStyle=INK;c.fill();line(c,[[s*8,20+4],[s*22,17]],3);}c.restore();}};
// ================= objets tenus =================
const verre=(c,P,x0,y0,x1,y1)=>{P();c.fillStyle='rgba(205,238,255,.16)';c.fill();gel(c,P,x0,y0,x1,y1,0,.38,{lw:1.6,nodot:1});P();c.lineWidth=2.8;c.strokeStyle=INK;c.stroke();};
const bocal=k=>c=>{c.save();c.translate(0,6);const P=()=>{c.beginPath();c.moveTo(-15,40);c.lineTo(-15,36);c.bezierCurveTo(-24,32,-23,20,-23,4);c.quadraticCurveTo(-23,-6,-14,-6);c.lineTo(14,-6);c.quadraticCurveTo(23,-6,23,4);c.bezierCurveTo(23,20,24,32,15,36);c.lineTo(15,40);c.closePath();};if(k>0){c.save();P();c.clip();const g=c.createLinearGradient(-22,0,22,0);g.addColorStop(0,'#e89a10');g.addColorStop(.4,'#ffe06a');g.addColorStop(1,'#e8a21a');c.fillStyle=g;c.fillRect(-26,-8,52,8+36*k);c.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<14;i++)c.fillRect(-20+(i*37%40),-3+(i*23%(34*k)),2,2);c.restore();}verre(c,P,-23,-6,23,40);c.beginPath();c.roundRect(-17,38,34,9,3);F(c,'#b9793c',2.6);c.restore();};
Object.assign(PROPS,{bocal0:bocal(0),bocal1:bocal(1),
 tel(c){c.save();c.beginPath();c.roundRect(-11,-8,22,42,5);F(c,'#2c2a38',2.8);c.beginPath();c.roundRect(-8,-4,16,34,2);c.fillStyle='#8fdcff';c.fill();c.fillStyle='rgba(255,255,255,.6)';c.beginPath();c.moveTo(-8,30);c.lineTo(2,30);c.lineTo(-8,10);c.fill();c.restore();},
 teldos(c){c.save();c.beginPath();c.roundRect(-11,-8,22,42,5);F(c,'#ff7f5c',2.8);c.beginPath();c.arc(-4,27,3.4,0,7);F(c,'#2c2a38',1.4);c.restore();},
 stylo(c){c.save();c.rotate(-.5);c.beginPath();c.roundRect(-2.8,-16,5.6,36,2);F(c,'#2b55b4',2.2);c.beginPath();c.moveTo(-2.8,-16);c.lineTo(0,-25);c.lineTo(2.8,-16);c.closePath();F(c,'#ffd23e',1.8);c.restore();},
 contrat(c){c.save();c.translate(0,17);c.beginPath();c.rect(-19,-25,38,50);F(c,'#fffdf4',2.6);txt(c,'CONTRAT',0,17,7,'#6d2f7f','Archivo Black');line(c,[[-13,7],[13,7]],1.6,'#8b8494');line(c,[[-13,-17],[4,-17]],1.6,'#c8283c');c.restore();},
 annonce(c){c.save();c.translate(0,15);c.beginPath();c.rect(-22,-22,44,44);F(c,'#fff3c4',2.6);txt(c,'10 000 €',0,9,8.5,'#c8283c','Archivo Black');for(let i=0;i<4;i++)line(c,[[-15,0-i*5],[15-(i%2)*7,0-i*5]],1.6,'#8b8494');c.restore();},
 trombone(c){c.save();c.rotate(-1.15);const tube=(P,w)=>{c.lineCap='round';c.lineJoin='round';P();c.lineWidth=w+4.4;c.strokeStyle=INK;c.stroke();P();c.lineWidth=w;c.strokeStyle='#f2bd3a';c.stroke();P();c.lineWidth=w*.3;c.strokeStyle='#fff2b8';c.stroke();};tube(()=>{c.beginPath();c.moveTo(-40,0);c.lineTo(66,0);c.arc(66,-7,7,1.57,-1.57,true);c.lineTo(-18,-14);c.arc(-18,-20,6,1.57,4.7);c.lineTo(20,-26);},4.4);const B=()=>{c.beginPath();c.moveTo(18,-29);c.bezierCurveTo(38,-30,46,-36,54,-48);c.lineTo(54,-4);c.bezierCurveTo(46,-16,38,-22,18,-23);c.closePath();};B();F(c,'#f2bd3a',0);gel(c,B,18,-48,54,-4,0,.7,{lw:1.6,nodot:1});B();c.lineWidth=3;c.strokeStyle=INK;c.stroke();c.beginPath();c.ellipse(54,-26,5,22,0,0,7);F(c,'#c98a1a',2.6);c.beginPath();c.ellipse(-42,0,4,6,0,0,7);F(c,'#fff2b8',2);c.restore();},
 fourchette(c){c.save();c.rotate(-.35);line(c,[[0,-12],[0,18]],6);line(c,[[0,-12],[0,18]],2.8,'#dfe5f0');for(const x of[-5,0,5]){line(c,[[x,22],[x,34]],4.6);line(c,[[x,22],[x,34]],2,'#dfe5f0');}line(c,[[-5,21],[5,21]],5);line(c,[[-5,21],[5,21]],2.4,'#dfe5f0');c.restore();},
 tasse(c){c.save();c.translate(0,6);c.beginPath();c.arc(14,6,7,-1.6,1.6);c.lineWidth=6;c.strokeStyle=INK;c.stroke();c.lineWidth=2.6;c.strokeStyle='#fff';c.stroke();c.beginPath();c.moveTo(-14,16);c.lineTo(-10,-6);c.quadraticCurveTo(0,-10,10,-6);c.lineTo(14,16);c.closePath();F(c,'#fff',2.6);c.beginPath();c.ellipse(0,16,14,3.6,0,0,7);F(c,'#8a4f22',2);c.beginPath();c.ellipse(0,-9,19,3.6,0,0,7);F(c,'#fff',2.2);c.restore();},
 baguette(c){line(c,[[0,-4],[-16,44]],4.4);line(c,[[0,-4],[-16,44]],2,'#fff');},
 pagaie(c){line(c,[[0,54],[0,-52]],8.5);line(c,[[0,54],[0,-52]],4.4,'#c98a4a');for(const s of[1])[0].forEach(()=>{c.beginPath();c.moveTo(-3,-48);c.bezierCurveTo(-15,-62,-13,-88,0,-92);c.bezierCurveTo(13,-88,15,-62,3,-48);c.closePath();F(c,'#e8443c',2.8);});line(c,[[-7,54],[7,54]],7);line(c,[[-7,54],[7,54]],3.4,'#ffd23e');},
 micro(c){c.save();c.rotate(.25);c.beginPath();c.roundRect(-4,-14,8,30,3);F(c,'#2c2a38',2.4);c.beginPath();c.arc(0,22,9,0,7);F(c,'#aab2c2',2.6);for(let i=-1;i<2;i++)line(c,[[-7,22+i*4],[7,22+i*4]],1);c.beginPath();c.rect(-9,8,18,8);F(c,'#e8443c',1.8);txt(c,'TV',0,12,6.4,'#fff','Archivo Black');c.restore();},
 loupe(c){c.save();c.rotate(-.5);line(c,[[0,-8],[0,16]],7);line(c,[[0,-8],[0,16]],3.4,'#8a4f22');c.beginPath();c.arc(0,32,16,0,7);c.fillStyle='rgba(200,235,255,.5)';c.fill();c.lineWidth=7;c.strokeStyle=INK;c.stroke();c.lineWidth=3.4;c.strokeStyle='#f2c14a';c.stroke();c.restore();},
 combine(c){PROPS.handset(c);},
 photo(c){c.save();c.beginPath();c.roundRect(-15,-10,30,52,5);F(c,'#2c2a38',2.8);c.save();c.beginPath();c.rect(-12,-6,24,43);c.clip();c.fillStyle='#8a2340';c.fillRect(-12,-6,24,43);c.fillStyle='#c98a4a';c.fillRect(-12,-6,24,8);c.translate(0,-1);c.scale(.19,.19);draw(c,'ines',{...REST,eyes:'happy',mouth:'grin',mo:.6,pR:'trombone',aR:[18,96],aL:[-20,96]});c.restore();c.restore();},
 paquet(c){for(let i=3;i>=0;i--){c.save();c.translate(0,4+i*5);c.beginPath();c.rect(-19,-9,38,18);F(c,'#7fc98a',2);c.beginPath();c.arc(0,0,5,0,7);F(c,'#d6edcb',1.4);c.restore();}},
 moutarde(c){c.save();c.beginPath();c.roundRect(-15,-6,30,34,6);F(c,'#f0b51f',2.8);c.beginPath();c.roundRect(-16,27,32,9,3);F(c,'#c8283c',2.4);c.beginPath();c.rect(-15,4,30,14);F(c,'#fffaf0',1.8);txt(c,'MOUT.',0,11,7,'#7d5a28','Archivo Black');c.restore();},
 bras(c){},stop(c){}});

// ---- le canard qui mange les cles
CAST.canard={w:40,h:40,body:nb,custom(c,p){const t=T(p),J='#ffd93a',o=Math.max(0,p.mo);c.save();c.translate(0,Math.abs(Math.sin(t*5))*3);for(const x of[-10,12]){line(c,[[x,16],[x,2]],6);line(c,[[x,16],[x,2]],3,'#ff8a2a');c.beginPath();c.ellipse(x+5,1,11,4.5,0,0,7);F(c,'#ff8a2a',2.6);}
 solid(c,()=>{c.beginPath();c.moveTo(-44,48);c.bezierCurveTo(-54,58,-58,60,-60,66);c.bezierCurveTo(-34,66,-20,58,0,58);c.bezierCurveTo(40,58,44,12,4,10);c.bezierCurveTo(-30,8,-46,24,-44,48);c.closePath();},J,-60,10,36,64,.1,.7);c.save();c.translate(-6,40);c.rotate(.25*Math.sin(t*9));c.beginPath();c.moveTo(8,6);c.bezierCurveTo(-10,12,-32,4,-34,-6);c.bezierCurveTo(-20,-18,6,-16,8,6);c.closePath();F(c,'#ffc21a',2.8);c.restore();
 c.translate(14,78);c.rotate(-p.head);solid(c,()=>{c.beginPath();c.arc(0,0,25,0,7);},J,-25,-25,25,25,.1,.8);c.beginPath();c.moveTo(17,4+o*3);c.quadraticCurveTo(44,6+o*8,48,-1+o*7);c.quadraticCurveTo(34,-3,17,-3);c.closePath();F(c,'#ff8a2a',2.6);c.beginPath();c.moveTo(16,-4);c.quadraticCurveTo(36,-5-o*4,42,-9-o*10);c.quadraticCurveTo(26,-16-o*6,14,-11);c.closePath();F(c,'#ff7414',2.6);c.beginPath();c.arc(8,8,6,0,7);F(c,'#fff',2.2);c.beginPath();c.arc(10,8,2.6,0,7);c.fillStyle=INK;c.fill();for(const a of[-.3,.1,.5])line(c,[[0,24],[Math.sin(a)*12-3,36]],2.4);if(p.pR==='cles'){c.save();c.translate(38,-12);PROPS.keys(c);c.restore();}c.restore();}};
Object.assign(PROPS,{cles(){},
 violon(c){c.save();c.rotate(.9);const P=()=>{c.beginPath();c.moveTo(0,30);c.bezierCurveTo(16,30,15,15,9,11);c.bezierCurveTo(9,7,18,4,16,-8);c.bezierCurveTo(14,-20,-14,-20,-16,-8);c.bezierCurveTo(-18,4,-9,7,-9,11);c.bezierCurveTo(-15,15,-16,30,0,30);c.closePath();};line(c,[[0,30],[0,62]],8);line(c,[[0,30],[0,62]],4,'#4a2a18');P();F(c,'#c4672a',0);gel(c,P,-16,-18,16,30,0,.7,{lw:1.5,nodot:1});P();c.lineWidth=3;c.strokeStyle=INK;c.stroke();line(c,[[-1.5,-10],[-1.5,56]],.9);line(c,[[1.5,-10],[1.5,56]],.9);c.restore();},
 archet(c){c.save();c.rotate(1.15);line(c,[[0,-14],[0,66]],4.4);line(c,[[0,-14],[0,66]],1.8,'#c98a4a');c.restore();},
 fleurs(c){c.save();for(const[x,y,k]of[[-10,30,'#ff5f7a'],[8,34,'#ffd23e'],[0,44,'#fff']]){line(c,[[0,-6],[x,y]],2.6,'#3f9a48');for(let i=0;i<6;i++){c.beginPath();c.arc(x+Math.cos(i*1.047)*6,y+Math.sin(i*1.047)*6,4.6,0,7);F(c,k,1.6);}c.beginPath();c.arc(x,y,4,0,7);F(c,'#ffb52a',1.4);}c.beginPath();c.moveTo(-9,14);c.lineTo(9,14);c.lineTo(3,-10);c.lineTo(-3,-10);c.closePath();F(c,'#8fe0ff',2.4);c.restore();},
 livre(c){c.save();c.translate(0,8);c.beginPath();c.roundRect(-17,-12,34,40,3);F(c,'#c8283c',2.8);c.fillStyle='#fff';c.fillRect(-14,-10,28,3);txt(c,'LIVRE',0,12,8,'#ffd23e','Archivo Black');c.restore();},
 casque(c){}});
