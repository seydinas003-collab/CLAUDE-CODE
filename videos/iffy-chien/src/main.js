import * as THREE from 'three';import{Engine,Puppet,W,H}from'./engine.js';import{alive,poseAt,run,laugh}from'./puppet.js';import{envFrom}from'./lights.js';import{wind}from'./world.js';import{tribunal}from'./tribunal.js';import{bureau}from'./bureau.js';import{build,cards,money,EASE,END,AMP}from'./story.js';import{LG}from'./lang.js';
await Promise.all(['Work Sans','Archivo Black'].map(f=>document.fonts.load('900 20px "'+f+'"')));const J=async f=>(await fetch('audio/'+f)).json();const mots=await J(LG+'/mots.json'),TR=await J(LG+'/temps.json'),TM=await J('en/temps.json');
// la mise en scene est ecrite sur la voix anglaise ; WP passe du temps reel de chaque langue a ce temps de reference
const WP=t=>{const n=TR.length;if(t<=TR[0])return t/TR[0]*TM[0];if(t>=TR[n-1])return TM[n-1]+t-TR[n-1];let i=0;while(t>=TR[i+1])i++;return TM[i]+(t-TR[i])/(TR[i+1]-TR[i])*(TM[i+1]-TM[i]);};const DUR=END-TM.at(-1)+TR.at(-1);
const eng=new Engine(document.getElementById('gl')),outC=document.getElementById('out'),out=outC.getContext('2d');const env=envFrom(eng.r),A=tribunal(eng,env),B=bureau(eng,env);
const cam=new THREE.PerspectiveCamera(50,W/H,.05,2000),P={},pup=(w,s)=>P[w+s]??=new Puppet(w,s);
const rain=money(34);rain.forEach(b=>A.scene.add(b));const C=cards();const S={A,B,C,rain,cam,tr:0};let shots=build(S,mots);
const prep=shots=>{
// departs etales : l'acceleration commence 0,1 s plus tot et l'arrivee freine 0,07 s de plus
for(const s of shots)s.cam.forEach((k,i,K)=>{if(k.e!=='go')return;const a=K[i-1],z=K[i-2]?.t??s.t0-1,n=K[i+1]?.t??s.t1;if(i>1)a.t=Math.max(z+.05,a.t-.19);k.t=Math.min(n-.03,k.t+.17);});
// amplitude des recadrages ramenee aux zooms mesures
for(const s of shots){const K=s.cam;if(s.rel||K.length<4||K.some(k=>k.e==='in'))continue;const m=q=>K[0][q].map((_,j)=>K.reduce((a,k)=>a+k[q][j],0)/K.length),mp=m('p'),ml=m('l'),f=AMP;for(const k of K){k.p=k.p.map((v,j)=>mp[j]+(v-mp[j])*f);k.l=k.l.map((v,j)=>ml[j]+(v-ml[j])*f);}}
return shots;};prep(shots);
// mise au point : recharge story.js sans reconstruire le decor
window.hot=async()=>{const m=await import('./story.js?v='+Date.now());shots=prep(m.build(S,mots));};
// ---- sous-titres : 1 a 3 petits mots, coupe franche, comme les references ----
const caps=[];{let cur=null;mots.forEach(([w,a,b],i)=>{const n=mots[i+1];const small=cur&&(cur.w.length+w.length<=9)&&!/[.,!?:]$/.test(cur.w)&&(cur.w.length<=3||w.length<=2)&&a-cur.b<.12;if(small){cur.w+=' '+w;cur.b=b;}else{cur={w,a,b};caps.push(cur);}});caps.forEach((c,i)=>c.e=caps[i+1]?Math.min(caps[i+1].a,c.b+.45):c.b+.35);}
function caption(t){const c=caps.find(c=>t>=c.a-.01&&t<c.e-.01);if(!c)return;out.save();out.font='400 68px "Archivo Black"';out.textAlign='center';out.textBaseline='alphabetic';out.lineJoin='round';out.shadowColor='rgba(0,0,0,.55)';out.shadowBlur=10;out.shadowOffsetY=5;out.strokeStyle='#000';out.lineWidth=17;out.strokeText(c.w,540,1376);out.shadowColor='transparent';out.fillStyle='#fff';out.fillText(c.w,540,1376);out.restore();}
function mark(){if(LG=='de')return;out.save();out.globalAlpha=.6;out.font='400 34px "Archivo Black"';out.textAlign='center';out.lineJoin='round';out.lineWidth=7;out.strokeStyle='rgba(0,0,0,.6)';out.strokeText('@iffystix',540,1452);out.fillStyle='#fff';out.fillText('@iffystix',540,1452);out.restore();}
const N=16,SHUT=.32/30,tv=new THREE.Vector3(),tv2=new THREE.Vector3();
const TI=.3,TO=.42,_v=new THREE.Vector3();
// vitesse au raccord : le plan sortant accelere, l'entrant arrive vite puis freine (signature mesuree sur les references)
function join(p,l,k,d,a,inn){const v=[p[0]-l[0],p[1]-l[1],p[2]-l[2]];let s=1,y=0,z=0;if(k==='whip')y=(inn?1:-1)*d*a*.5;else if(k==='push')s=inn?1+a*.55:1-a*.42;else if(k==='pull')s=inn?1-a*.34:1+a*.5;
 if(y){const c=Math.cos(y),q=Math.sin(y),w=[l[0]-p[0],l[2]-p[2]];l[0]=p[0]+w[0]*c-w[1]*q;l[2]=p[2]+w[0]*q+w[1]*c;}else{p[0]=l[0]+v[0]*s;p[1]=Math.max(.3,l[1]+v[1]*s);p[2]=l[2]+v[2]*s;}}
function camAt(sh,t){const K=sh.cam;let i=0;while(i<K.length-1&&t>=K[i+1].t)i++;const a=K[i],b=K[Math.min(i+1,K.length-1)],k=b===a?0:EASE[b.e||'s'](Math.max(0,Math.min(1,(t-a.t)/(b.t-a.t))));const g=(p,q)=>p.map((v,j)=>v+(q[j]-v)*k);const p=g(a.p,b.p),l=g(a.l,b.l);const D=.012,j=typeof sh.jit==='function'?sh.jit(t):sh.jit??0;const d=Math.hypot(p[0]-l[0],p[1]-l[1],p[2]-l[2])*.35;
 p[0]+=d*D*(Math.sin(t*1.9)+.5*Math.sin(t*3.7+1));p[1]+=d*D*(Math.sin(t*2.3+2)+.4*Math.sin(t*4.1));l[0]+=d*D*Math.sin(t*1.6+4);l[1]+=d*D*.8*Math.sin(t*2.1+1);
 if(sh.imp)for(const q of sh.imp)if(t>q){const u=t-q;p[1]-=.02*Math.exp(-u*16)*Math.cos(u*70);l[1]-=.012*Math.exp(-u*16)*Math.cos(u*70);}
 const nx=shots[shots.indexOf(sh)+1];if(sh.tr&&t<sh.t0+TO)join(p,l,sh.tr[0],sh.tr[1]??1,Math.pow(1-(t-sh.t0)/TO,2.4)*(sh.tr[2]??1),true);if(nx?.tr&&K.at(-1).e!=='in'&&t>sh.t1-TI)join(p,l,nx.tr[0],nx.tr[1]??1,Math.min(1.5,Math.pow(1-(sh.t1-t)/TI,2.2))*(nx.tr[2]??1),false);
 if(j){p[0]+=j*(Math.sin(t*61)+Math.sin(t*43));p[1]+=j*(Math.sin(t*57+1)+Math.sin(t*39+2));l[1]+=j*Math.sin(t*51);}
 cam.position.set(...p);cam.up.set(0,1,0);cam.lookAt(...l);cam.rotateZ(((a.r??0)+((b.r??0)-(a.r??0))*k)*.01745+Math.sin(t*1.3)*.006);const f=a.fov+(b.fov-a.fov)*k;if(cam.fov!==f){cam.fov=f;cam.updateProjectionMatrix();}cam.updateMatrixWorld();return l;}
function place(pu,ch,t){const m=pu.m;let s=typeof ch.scale==='function'?ch.scale(t):.86;if(ch.at)m.position.set(...ch.at(t));else{m.position.set(...ch.pos);const w=ch.walk&&ch.walk(t);if(w)tv.setFromMatrixColumn(cam.matrixWorld,0),tv.y=0,tv.normalize(),m.position.addScaledVector(tv,w.x);}
 m.scale.setScalar(s);m.rotation.set(0,Math.atan2(cam.position.x-m.position.x,cam.position.z-m.position.z),0);if(ch.rz){m.rotation.y=0;m.rotateZ(ch.rz);}m.updateMatrixWorld();}
export function frame(tr,o={}){const t=o.raw?tr:WP(tr);S.tr=o.raw?-9:tr;const sh=shots.find(s=>t>=s.t0-1e-6&&t<s.t1-1e-6)??shots.at(-1);out.globalAlpha=1;if(sh.dis&&t<sh.t0+sh.dis&&!o.raw){one(shots[shots.indexOf(sh)-1],t,o);out.globalAlpha=(t-sh.t0+.034)/(sh.dis+.034);}one(sh,t,o);out.globalAlpha=1;if(o.raw)return;caption(tr);mark();}
function one(sh,t,o){const sc=sh.sc;Object.values(P).forEach(p=>p&&(p.m.visible=false));Object.values(C).forEach(c=>{c.g.visible=false;if(c.g.parent!==sc.scene)sc.scene.add(c.g);});rain.forEach(b=>{b.visible=false;if(b.parent!==sc.scene)sc.scene.add(b);});A.gavel(0);A.public(false);B.lid(0);
 const act=sh.ch.filter(c=>!c.on||c.on(t)).map(ch=>{const pu=pup(ch.who,ch.px??2048);if(pu.m.parent!==sc.scene)sc.scene.add(pu.m);pu.m.visible=true;let p=poseAt(ch.keys,t);if(ch.talk){const m=ch.talk(t);if(m>0)p.mo=m;else if(p.mouth==='open')p.mo=0;}const rr=ch.run?ch.run(t):0,w=ch.walk&&ch.walk(t);if(rr)p=run(p,t,rr);else if(w&&!ch.run)p=run(p,t,w.skip?2.6:2.1,w.skip?.95:.7);if(ch.laugh&&ch.laugh(t))p=laugh(p,t);p.sweatT=t*1.4;p=alive(p,t,ch.seed??ch.who.length,{noblink:ch.noblink?ch.noblink(t):t<.7?1:0,amp:1});pu.paint(p);const T=sc.L.tint??[1,.99,.97];pu.tint.value.setRGB(...T);pu.sunDir.value.copy(sc.L.dir);pu.shade.value.setRGB(.82,.76,.78);return[pu,ch];});
 const nx=shots[shots.indexOf(sh)+1],fast=(sh.tr&&t<sh.t0+.14||nx?.tr&&t>sh.t1-.1)?.62/30:SHUT;let foc=new THREE.Vector3();const n=(o.n??N)*(fast>SHUT&&!o.raw&&(o.n??N)>3?2.5:1)|0;const step=(i,u)=>{const q=Math.max(sh.t0,Math.min(sh.t1+(t>sh.t1?.3:-1e-4),t+(u-.5)*fast));wind.value=q;sh.up&&sh.up(q,cam);const l=camAt(sh,q);sh.up&&sh.up(q,cam);sc.dust(q);act.forEach(([pu,ch])=>place(pu,ch,q));if(Array.isArray(sh.f))foc.set(...sh.f);else foc.set(0,1,0);if(sh.ext)sc.L.ext(sh.ext);sc.L.sample(i,n,foc,sc.L.dir);};
 const fx={exposure:sc.exp,bloom:.5,sat:1.14,lift:[.012,.01,.022],gain:[1.03,1,.97],...(sh.fx?sh.fx(t):{})};eng.render(sc.scene,cam,n,step,fx);out.drawImage(eng.r.domElement,0,0);}
for(const c of Object.values(C)){c.m.emissive.set(0xffffff);c.m.emissiveMap=c.m.map;c.m.emissiveIntensity=.1;}
window.frameAt=(t,n)=>{const a=performance.now();frame(t,{n});return Math.round(performance.now()-a);};window.DUR=DUR;window.WP=WP;window.shots=shots.map(s=>[s.t0,s.t1]);
window.post=async(i,o={})=>{frame(i/30,o);const b=await new Promise(r=>o.n===1?outC.toBlob(r,'image/jpeg',.9):outC.toBlob(r,'image/png'));await fetch('/'+String(i).padStart(5,'0')+'.png',{method:'POST',body:b});};
if(location.hash==='#live'){const a=new Audio('audio/voix.wav');document.body.onclick=()=>a.play();const l=()=>{frame(a.currentTime,{n:2});requestAnimationFrame(l);};l();}
document.title='ready';
