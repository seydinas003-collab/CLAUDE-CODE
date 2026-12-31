// Petits outils de mise en scene partages par les neuf parties
export const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),sm=k=>{k=cl(k);return k*k*(3-2*k);};
export const EASE={lin:k=>k,s:sm,out:k=>1-Math.pow(1-cl(k),3),in:k=>k*k*k,go:k=>{k=cl(k);return 1-Math.pow(1-Math.pow(k,1.8),2.4);}};
export const O=EASE.out;export const va=(t,a,b)=>cl((t-a)/(b-a));
// bouche calee sur les mots, entre a et b
export const parle=(mots,a,b)=>t=>{if(t<a||t>b)return 0;for(const[,x,y]of mots)if(t>=x-.02&&t<=y+.03){const k=(t-x)/(y-x+.001);return .18+.75*Math.abs(Math.sin(k*3.1416*Math.max(1,Math.round((y-x)/.16))));}return 0;};
export const HAUT={aL:[-52,146],aR:[52,146],bL:-1,bR:-1},TETE={aL:[-36,146],aR:[36,146],bL:-1,bR:-1},JOIE={...HAUT,eyes:'happy',mouth:'grin',mo:1},HOR={eyes:'tiny',browH:5,mouth:'O',mo:1},BAS={aL:[-31,72],aR:[31,72],bL:1,bR:1};
// assis sur une chaise : bassin a la hauteur du siege, mains sur les genoux
export const ASSIS={hip:-36,sit:1,fL:[-15,0],fR:[15,0],aL:[-21,38],aR:[21,38],bL:1,bR:1};
// camera : [t, visee x,y,z, distance, angle(deg, 0 = face, + = droite), hauteur relative, fov, roulis, courbe]
export const plans=()=>{const sh=[];const add=(t0,sc,cam,o={})=>{sh.push({t0,sc,tr:['push'],cam:cam.map(([t,x,y,z,d,a,h,f,r,e])=>{const q=(a??0)*.017453;return{t:t0+t,l:[x,y,z],p:[x+Math.sin(q)*d,y+(h??0),z+Math.cos(q)*d],fov:f??36,r:r??0,e:e??'lin'};}),...o});};return{sh,add};};
export const pp=(who,pos,keys,o={})=>({who,pos,keys:keys.map(([t,p,d,e])=>({t,p,...(d!=null?{d}:{}),...(e?{e}:{})})),...o});
// poses courantes
export const NEU={...BAS,eyes:'flat',mouth:'flat',brow:0,browH:0,browAsym:0,look:0,lookY:0,lean:0,head:0,sweat:0,shake:0};
export const BR={g:{aL:[-34,84]},d:{aR:[34,84]}};
export const HAUSSE={aL:[-50,104],aR:[50,104],bL:-1,bR:-1,browH:3,mouth:'smirk'};
export const MONTRE={aR:[56,112],bR:-1};
export const SOL={hip:-74,sit:1,fL:[-34,0],fR:[34,0],aL:[-20,96],aR:[20,96]};   // assis par terre
export const vib=(t,t0,d=.8)=>t>t0&&t<t0+d?1:0;
