// Miniatures de "Et si on te payait pour ne rien faire" : trois plans fixes (t = 5, 15, 25), rendus avec le moteur du film
import{plans,pp,ASSIS,HAUT,NEU}from'./outils.js';
export function build(){const{sh,add}=plans();
 const sable=(H,a,b,h,n=150)=>{const c=H.c;c.save();for(let i=0;i<n;i++){const r=k=>{const v=Math.sin(i*127.1+k*311.7)*43758.5;return v-Math.floor(v);};const u=(i+r(1))/n,q=Math.sin(u*3.1416),x=a[0]+(b[0]-a[0])*u+(r(2)-.5)*(70*q+30),y=a[1]+(b[1]-a[1])*u-h*q+(r(3)-.5)*(90*q+24),z=5+r(4)*13;c.shadowColor='#ffae00';c.shadowBlur=26;c.fillStyle=r(5)>.6?'#fff0a0':r(5)>.3?'#ffd23e':'#ffa81e';c.beginPath();c.arc(x,y,z,0,7);c.fill();}c.restore();};
 const T=(H,s,x,y,z,col,r=0)=>H.txt(s,x,y,z,col,1,r,'#160812');
 // A : tu souris, on se sert de toi
 add(0,'blanche',[[0,.12,1.42,0,2.95,0,.0,37,0],[9.9,.12,1.42,0,2.95,0,.0,37,0]],{tr:null,mode:1,fx:()=>({vig:.62,sat:1.25}),ch:[pp('toi',[-.68,.25],[[0,{...NEU,pL:'bills',pR:'bills',aL:[-50,118],aR:[42,118],bL:-1,bR:-1,eyes:'happy',mouth:'grin',mo:.9,browH:4}]],{noblink:()=>1}),pp('quartz',[1.0,-.1],[[0,{...NEU,pL:'bocal1',aL:[-46,96],bL:-1,aR:[30,60],look:-.9,eyes:'half',mouth:'smirk',brow:.7}]],{noblink:()=>1,s:.84})],up(t,c,A){A.ch1.visible=false;A.bo.visible=false;},hud(t,H){sable(H,[505,215],[1185,560],190,210);T(H,'10 000 €',560,850,235,'#ffd23e',-.03);T(H,'PAR JOUR',470,1005,105,'#ffffff',-.03);}});
 // B : la cave, ton nom sur le bocal
 add(10,'cave',[[0,.12,1.5,.7,2.45,0,.0,37,0],[9.9,.12,1.5,.7,2.45,0,.0,37,0]],{tr:null,ch:[pp('toi',[-.42,.75],[[10,{...NEU,pR:'bocal1',aR:[58,104],bR:-1,aL:[-50,140],bL:-1,eyes:'tiny',browH:6,mouth:'O',mo:1,sweat:1,look:.4}]],{noblink:()=>1})],hud(t,H){T(H,'QUI A',1490,250,170,'#ffffff',.03);T(H,'ACHETÉ',1490,430,170,'#ffd23e',.03);T(H,'ÇA ?',1490,640,230,'#ff4a3a',.03);}});
 // C : jour 1 / jour 31
 const v=(who)=>({sc:'blanche',cam:[{t:20,p:[0,1.6,2.8],l:[0,1.52,0],fov:36,r:0,e:'lin'}],...who});
 add(20,'blanche',[[0,0,1.3,0,2.7,0,.1,36]],{tr:null,dis:0,volets:[v({ch:[pp('toi',[0,.24],[[20,{...NEU,pL:'bills',pR:'bills',aL:[-44,112],aR:[44,112],bL:-1,bR:-1,eyes:'happy',mouth:'grin',mo:.9}]],{noblink:()=>1})],up(t,c,A){A.ch1.visible=false;}}),v({mode:1,ch:[pp('toi',[0,.24],[[20,{...NEU,aL:[-22,20],aR:[22,20],eyes:'half',mouth:'frown',brow:-.8,sweat:0,lean:.05}]],{noblink:()=>1,gris:.75})],up(t,c,A){A.niv(1);A.ch1.visible=false;}})],hud(t,H){T(H,'JOUR 1',480,900,175,'#5dff8a');T(H,'JOUR 31',1430,900,175,'#ff4a3a');H.pose(1,960,115,0,()=>T(H,'10 000 € / JOUR',0,0,160,'#ffd23e'));}});
 return sh;}
