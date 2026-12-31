// Habillage dessine : bulles, papiers, sms, pensees, cartes (repere 1920 x 1080)
import{PROPS,draw,REST}from'./puppet.js';
export function habille(H,cam){const c=H.c,ent=(t,a,b=1e9,d=.2)=>{if(t<a||t>b)return 0;return Math.max(.01,H.pop((t-a)/d)*Math.min(1,(b-t)/.12));};H.ent=ent;
 const boite=(w,h,r,f='#fffdf6',s='#2b1a26',lw=8)=>{c.shadowColor='rgba(0,0,0,.38)';c.shadowBlur=26;c.shadowOffsetY=11;c.beginPath();c.roundRect(-w/2,-h/2,w,h,r);c.fillStyle=f;c.fill();c.shadowColor='transparent';c.lineWidth=lw;c.strokeStyle=s;c.stroke();};
 const ecr=(s,x,y,z,col,W=1e9,al='center')=>{c.font=`400 ${z}px "Archivo Black"`;c.textAlign=al;c.textBaseline='middle';const w=c.measureText(s).width,k=Math.min(1,W/w);c.save();c.translate(x,y);c.scale(k,k);c.fillStyle=col;c.fillText(s,0,0);c.restore();};H.ecr=ecr;H.boite=boite;
 H.pose=(k,x,y,r,f)=>{if(k<=0)return;c.save();c.translate(x,y);c.rotate(r||0);c.scale(k,k);f(c);c.restore();};
 H.objet=(n,x,y,k,r=0)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(k,-k);PROPS[n](c);c.restore();};
 H.tete=(who,x,y,k,p={})=>{c.save();c.translate(x,y);c.scale(k,-k);draw(c,who,{...REST,legs:0,aL:[-24,80],aR:[24,80],...p});c.restore();};
 // bulle de parole : pointe vers (px,py)
 H.bulle=(t,a,b,s,x,y,px,py,z=52)=>{const k=ent(t,a,b);if(!k)return;c.font=`400 ${z}px "Archivo Black"`;const w=c.measureText(s).width+z*1.3,h=z*1.8;c.save();c.translate(x,y);c.scale(k,k);c.beginPath();c.moveTo(-26,h/2-10);c.lineTo((px-x)*.62,(py-y)*.62);c.lineTo(30,h/2-10);c.closePath();c.fillStyle='#fffdf6';c.strokeStyle='#2b1a26';c.lineWidth=8;c.lineJoin='round';c.stroke();boite(w,h,h/2);c.beginPath();c.moveTo(-22,h/2-14);c.lineTo((px-x)*.6,(py-y)*.6);c.lineTo(26,h/2-14);c.closePath();c.fill();ecr(s,0,4,z,'#2b1a26');c.restore();};
 // pensee : nuage avec un dessin
 H.pensee=(t,a,b,x,y,px,py,f,R=150)=>{const k=ent(t,a,b,.28);if(!k)return;c.save();for(let i=1;i<4;i++){const u=i/4;c.beginPath();c.arc(px+(x-px)*u*.72,py+(y-py)*u*.72,9+i*6,0,7);c.fillStyle='#fffdf6';c.fill();c.lineWidth=7;c.strokeStyle='#2b1a26';c.stroke();}c.translate(x,y);c.scale(k,k);const N=9;for(const e of[1,0]){for(let i=0;i<N;i++){const q=i*6.283/N+.08*Math.sin(t*2+i);c.beginPath();c.ellipse(Math.cos(q)*R*1.02,Math.sin(q)*R*.62,R*.46,R*.42,0,0,7);if(e){c.lineWidth=15;c.strokeStyle='#2b1a26';c.stroke();}else{c.fillStyle='#fffdf6';c.fill();}}}c.beginPath();c.ellipse(0,0,R*1.1,R*.75,0,0,7);c.fillStyle='#fffdf6';c.fill();f(c,t-a);c.restore();};
 H.canoe=(x,y,k,r=0)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(k,k);c.beginPath();c.moveTo(-100,-26);c.quadraticCurveTo(0,12,100,-26);c.quadraticCurveTo(82,34,40,34);c.lineTo(-40,34);c.quadraticCurveTo(-82,34,-100,-26);c.closePath();c.fillStyle='#e5322d';c.fill();c.lineWidth=8;c.lineJoin='round';c.strokeStyle='#2b1a26';c.stroke();c.lineWidth=5;c.strokeStyle='#fff';c.beginPath();c.moveTo(-72,2);c.quadraticCurveTo(0,22,72,2);c.stroke();c.restore();};
 H.croix=(k,x,y,R=80)=>{if(k<=0)return;c.save();c.translate(x,y);c.scale(k,k);c.lineCap='round';for(const[w,s]of[[34,'#2b1a26'],[20,'#ff2b3a']]){c.lineWidth=w;c.strokeStyle=s;c.beginPath();c.moveTo(-R,-R);c.lineTo(R,R);c.moveTo(R,-R);c.lineTo(-R,R);c.stroke();}c.restore();};
 // sms
 H.sms=(t,a,b,s,x,y,moi=1,z=50)=>{const k=ent(t,a,b);if(!k)return;c.font=`400 ${z}px "Archivo Black"`;const w=c.measureText(s).width+z*1.3,h=z*1.8;c.save();c.translate(x,y);c.scale(k,k);boite(w,h,34,moi?'#2f8fff':'#ffffff','#fff',5);ecr(s,0,3,z,moi?'#fff':'#2b1a26');c.restore();};
 H.bandes=k=>{c.fillStyle='#07040a';c.fillRect(0,0,1920,118*k);c.fillRect(0,1080-118*k,1920,118*k);};
 H.voile=(col,a)=>{if(a<=0)return;c.save();c.globalAlpha=a;c.fillStyle=col;c.fillRect(0,0,1920,1080);c.restore();};
 // compteur d'euros
 H.compte=(v,y=150,z=96,col='#ffd23e')=>{const s=Math.round(v).toLocaleString('fr-FR').replace(/\u202f/g,' ')+' €';H.txt(s,960,y,z,col,1,0,'#2b1a08');};}
