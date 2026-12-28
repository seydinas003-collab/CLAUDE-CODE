import * as T from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {EffectComposer} from 'three/examples/jsm/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/examples/jsm/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/examples/jsm/postprocessing/OutputPass.js';
// Fahrtrichtung -z, Einheit Meter. Spur 1 (100): x=-1.9 rot | Spur 2 (130): x=+1.9 weiss
const rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(77);
let R,S,C,K,cars=[],W=1080,H=1920,dash,posts,lamps,deko,stau;
const tex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
const HIM=[[[0,'#0a1230'],[.3,'#1d2f63'],[.42,'#5a4a80'],[.475,'#d8693f'],[.5,'#ffbe6a'],[.52,'#7a4c48'],[.6,'#1a1a22'],[1,'#08090c']],[[0,'#02040b'],[.3,'#050b1c'],[.44,'#0c1a38'],[.49,'#1c3358'],[.5,'#27446b'],[.52,'#0f1a2c'],[.6,'#0b0d12'],[1,'#040506']],[[0,'#1c4a86'],[.3,'#4d86bd'],[.43,'#a9c4d6'],[.48,'#f3d3b4'],[.5,'#ffe9c8'],[.52,'#c9c0b4'],[.6,'#3a3b3d'],[1,'#101113']]];
function himmel(k){
 return tex(2048,1024,(g,w,h)=>{let q=g.createLinearGradient(0,0,0,h);HIM[k].forEach(a=>q.addColorStop(...a));g.fillStyle=q;g.fillRect(0,0,w,h);
 for(let i=0;i<26;i++){const x=rnd()*w,y=h*(.3+rnd()*.17),r=120+rnd()*320;g.save();g.translate(x,y);g.scale(1,.07);const c=g.createRadialGradient(0,0,0,0,0,r);c.addColorStop(0,['rgba(255,150,110,.38)','rgba(70,100,150,.22)','rgba(255,240,225,.5)'][k]);c.addColorStop(1,['rgba(255,120,110,0)','rgba(70,100,150,0)','rgba(255,240,225,0)'][k]);g.fillStyle=c;g.fillRect(-r,-r,2*r,2*r);g.restore()}
 for(let i=0;i<[120,500,0][k];i++){g.fillStyle=`rgba(255,255,255,${rnd()*.7})`;g.fillRect(rnd()*w,rnd()*h*.3,1.5,1.5)}})}
window.init=async(w,h,url)=>{W=w;H=h;const cv=document.getElementById('c');R=new T.WebGLRenderer({canvas:cv,antialias:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});R.setPixelRatio(1);R.setSize(W,H,false);
 R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.05;S=new T.Scene();C=new T.PerspectiveCamera(50,W/H,.1,900);
 // je Stimmung: Himmel + Spiegelung (Lichtbänder nur in der Spiegelung)
 const pm=new T.PMREMGenerator(R);S.fog=new T.Fog('#4a3d52',70,420);window.ST=[0,1,2].map(k=>{const sky=himmel(k);sky.mapping=T.EquirectangularReflectionMapping;const e=new T.Scene();e.background=sky;const bar=(x,y,z,sx,sy,c,i)=>{const m=new T.Mesh(new T.PlaneGeometry(sx,sy),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)};
  const q=[1,.55,.8][k];bar(3,9,0,1.6,16,'#dfe8ff',6*q);bar(-10,4,2,1.6,12,'#ffd2a0',4*q);bar(10,4,-2,1.6,12,'#a0c0ff',4*q);return{sky,env:pm.fromScene(e,.01).texture,fog:['#7a4c48','#0f1a2c','#c9c0b4'][k],sun:[1.5,.15,2.2][k],top:[.55,.35,1.2][k],hl:[.6,1,.25][k]}});S.environmentIntensity=.8;
 const sun=window.sun=new T.DirectionalLight('#ffb27a',1.6);sun.position.set(-30,14,-60);S.add(sun);const top=window.topl=new T.DirectionalLight('#9db8ff',1.1);top.position.set(10,30,25);S.add(top);
 // Strasse
 const asp=tex(512,512,(g,a,b)=>{g.fillStyle='#24262b';g.fillRect(0,0,a,b);for(let i=0;i<26000;i++){const v=20+rnd()*50|0;g.fillStyle=`rgba(${v},${v},${v+4},.5)`;g.fillRect(rnd()*a,rnd()*b,1.6,1.6)}});asp.wrapS=asp.wrapT=T.RepeatWrapping;asp.repeat.set(3,225);
 const pl=(w,x,y,m,l=900)=>{const p=new T.Mesh(new T.PlaneGeometry(w,l),m);p.rotation.x=-Math.PI/2;p.position.set(x,y,0);S.add(p);return p};
 window.strasse=pl(12.4,0,0,new T.MeshStandardMaterial({map:asp,roughness:.62,metalness:0,envMapIntensity:.55}));window.asp=asp;
 const gr=tex(256,256,(g,a,b)=>{g.fillStyle='#16210f';g.fillRect(0,0,a,b);for(let i=0;i<9000;i++){g.fillStyle=`rgba(${30+rnd()*30|0},${45+rnd()*40|0},${15+rnd()*20|0},.5)`;g.fillRect(rnd()*a,rnd()*b,1.5,3)}});gr.wrapS=gr.wrapT=T.RepeatWrapping;gr.repeat.set(60,150);window.gr=gr;pl(360,0,-.06,new T.MeshStandardMaterial({map:gr,roughness:1}));
 const ws=new T.MeshStandardMaterial({color:'#f2f2ee',roughness:.8,envMapIntensity:.5,emissive:'#fff',emissiveIntensity:.02});pl(.3,-5.6,.012,ws);pl(.3,5.6,.012,ws);
 dash=new T.InstancedMesh(new T.BoxGeometry(.16,.01,6),ws,50);S.add(dash); // 6 m Strich, 12 m Lücke
 // Leitplanke rechts/links
 const st=new T.MeshStandardMaterial({color:'#aab2bd',metalness:.85,roughness:.38});for(const x of[-7.6,7.6])for(const[y,h2]of[[.72,.16],[.52,.12]]){const b=new T.Mesh(new T.BoxGeometry(.07,h2,900),st);b.position.set(x,y,0);S.add(b)}
 posts=new T.InstancedMesh(new T.BoxGeometry(.1,.75,.12),st,450);S.add(posts);
 // Leitpfosten alle 50 m
 lamps=new T.Group();for(let i=0;i<18;i++)for(const x of[-6.7,6.7]){const g=new T.Group(),b=new T.Mesh(new T.BoxGeometry(.13,1.05,.1),new T.MeshStandardMaterial({color:'#fff',roughness:.5,emissive:'#fff',emissiveIntensity:.12}));b.position.y=.52;const k=new T.Mesh(new T.BoxGeometry(.135,.2,.105),new T.MeshStandardMaterial({color:'#111'}));k.position.y=.86;const r=new T.Mesh(new T.PlaneGeometry(.07,.13),new T.MeshBasicMaterial({color:new T.Color('#ffd9a0').multiplyScalar(2)}));r.position.set(0,.86,.056);g.add(b,k,r);g.position.x=x;g.userData.i=i;lamps.add(g)}S.add(lamps);
 // Bäume
 deko=new T.Group();const tg=[new T.ConeGeometry(2.3,8,7),new T.ConeGeometry(1.8,6,7)],tm=new T.MeshStandardMaterial({color:'#0d1a12',roughness:1});for(let i=0;i<150;i++){const m=new T.Mesh(tg[i%2],tm);const s=.7+rnd()*1.1;m.scale.set(s,s,s);m.position.set((i%2?1:-1)*(13+rnd()*30),4*s-1,0);m.userData.z=rnd()*600;deko.add(m)}S.add(deko);
 // Schilderbrücke
 // Stauende (Rücklichter)
 stau=new T.Group();
 const L=new GLTFLoader(),d=await L.loadAsync(url);const V=d.parser;
 const mk=async(v,x)=>{const root=d.scene.clone(true),wr=new T.Group(),br=[],wh=[],var_=d.userData.gltfExtensions.KHR_materials_variants.variants.findIndex(q=>q.name.startsWith(v));
  const jobs=[];root.traverse(o=>{if(o.isMesh){const e=o.userData.gltfExtensions?.KHR_materials_variants?.mappings.find(m=>m.variants.includes(var_));jobs.push((async()=>{let m=e?await V.getDependency('material',e.material):o.material;V.assignFinalMaterial&&0;const n=m.clone();
    if(o.geometry.attributes.uv1===undefined&&n.aoMap&&n.aoMap.channel==1)n.aoMap=null;
    if(m.name=='Glass'){n.transmission=0;n.transparent=true;n.opacity=.45;n.color.set('#0a0d12');n.roughness=.03;n.metalness=.2;n.envMapIntensity=1.5}
    if(m.name=='Brakelight')br.push(n);if(m.name=='Tireside'){n.map=null;n.normalMap=null;n.color.set('#0d0d0e');n.roughness=.8}if(m.name=='License'){n.map=null;n.color.set('#e8e8e8')}
    if(m.name=='Headlight'){n.emissive=new T.Color('#fff');n.emissiveIntensity=4}
    if(/^Paint/.test(m.name)&&v=='Pearly'){n.iridescence=.25}
    o.material=n})())}if(/^Wheel(Front|Rear)[LR]$/.test(o.name))wh.push(o)});await Promise.all(jobs);
  wr.add(root);root.rotation.y=Math.PI;const bb=new T.Box3().setFromObject(root),sz=bb.getSize(new T.Vector3());root.position.y-=bb.min.y;wr.position.x=x;
  const sh=new T.Mesh(new T.PlaneGeometry(sz.x*1.5,sz.z*1.25),new T.MeshBasicMaterial({transparent:true,depthWrite:false,map:tex(256,256,(g)=>{const q=g.createRadialGradient(128,128,40,128,128,128);q.addColorStop(0,'rgba(0,0,0,.92)');q.addColorStop(.6,'rgba(0,0,0,.6)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,0,256,256)})}));sh.rotation.x=-Math.PI/2;sh.position.y=.02;wr.add(sh);
  const kg=new T.Mesh(new T.PlaneGeometry(5,22),window.KM??=new T.MeshBasicMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,color:'#ffeccc',map:tex(128,512,g=>{const q=g.createLinearGradient(0,512,0,0);q.addColorStop(0,'rgba(255,255,255,.0)');q.addColorStop(.12,'rgba(255,255,255,.55)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.beginPath();g.moveTo(40,512);g.lineTo(88,512);g.lineTo(128,0);g.lineTo(0,0);g.fill();g.globalCompositeOperation='destination-in';const z=g.createLinearGradient(0,0,128,0);z.addColorStop(0,'rgba(0,0,0,0)');z.addColorStop(.5,'#000');z.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=z;g.fillRect(0,0,128,512)})}));kg.rotation.x=-Math.PI/2;kg.position.set(0,.03,-13);wr.add(kg);
  const gl=new T.PointLight('#ff2010',0,14,1.6);wr.add(gl);gl.position.set(0,.7,sz.z/2+.8);
  S.add(wr);wr.updateMatrixWorld(true);const cs=wh.map(o=>{const b=new T.Box3().setFromObject(o);const c=b.getCenter(new T.Vector3());o.updateWorldMatrix(true,false);return c.applyMatrix4(o.matrixWorld.clone().invert())});
  // Räder um Achse drehen
  const piv=wh.map((o,i)=>{const p=new T.Group();p.position.copy(cs[i]);const ch=[...o.children];o.add(p);ch.forEach(c=>{if(!/BrakePad/.test(c.name)){p.add(c);c.position.sub(cs[i])}});return p});
  return{g:wr,br,piv,gl,sz}};
 cars=[await mk('Carmine',-1.9),await mk('Pearly',1.9)];
 for(let i=0;i<4;i++){const c=await mk('Torched',i%2?1.9:-1.9);c.g.position.z=-7*(i>>1);c.br.forEach(m=>{m.emissive.set('#ff1a0a');m.emissiveIntensity=9});c.gl.intensity=i<2?9:0;stau.add(c.g)}S.add(stau);
 window.ST2=[0,1].map(i=>{const m=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({transparent:true,opacity:.78,depthWrite:false}));m.rotation.x=-Math.PI/2;S.add(m);return m});window.LI=new T.Mesh(new T.PlaneGeometry(11.2,.5),new T.MeshBasicMaterial({color:new T.Color('#ffc23d').multiplyScalar(1.5)}));LI.rotation.x=-Math.PI/2;S.add(LI);
 K=new EffectComposer(R,new T.WebGLRenderTarget(W,H,{type:T.HalfFloatType,samples:2}));K.addPass(new RenderPass(S,C));K.addPass(new UnrealBloomPass(new T.Vector2(W/2,H/2),.26,.45,1.1));K.addPass(new OutputPass());
 return cars.map(c=>c.sz.toArray())};
const mod=(a,n)=>((a%n)+n)%n;
// p: {s1,s2 Strecke m, b1,b2 Bremse 0..1, pos,look (relativ zu ref), ref: Strecke, fov, an:[1,1]}
window.bild=p=>{const s=p.ref??p.s1,M=new T.Matrix4(),z=ST[p.sky||0];S.background=z.sky;S.environment=z.env;S.fog.color.set(z.fog);sun.intensity=z.sun;topl.intensity=z.top;KM.opacity=z.hl;R.toneMappingExposure=p.exp||1;
 stau.visible=p.stau!=null;if(p.stau!=null)stau.position.z=s-p.stau;LI.visible=p.linie!=null;if(LI.visible)LI.position.set(0,.03,s-p.linie);
 ST2.forEach((m,i)=>{const q=(p.str||[])[i];m.visible=!!q&&q[2]>q[1];if(m.visible){m.material.color.set(q[3]);m.scale.set(q[4]||2.5,q[2]-q[1],1);m.position.set(q[0],.022+i*.002,s-(q[1]+q[2])/2)}});
 for(let i=0;i<50;i++)dash.setMatrixAt(i,M.makeTranslation(0,.015,mod(s,18)+(8-i)*18));dash.instanceMatrix.needsUpdate=true;
 for(let i=0;i<450;i++)posts.setMatrixAt(i,M.makeTranslation(i%2?7.65:-7.65,.37,mod(s,4)+(35-(i>>1))*4));posts.instanceMatrix.needsUpdate=true;
 lamps.children.forEach(g=>g.position.z=mod(s,50)+(3-g.userData.i)*50);deko.children.forEach(m=>m.position.z=mod(m.userData.z+s,600)-480);
 asp.offset.y=mod(s/4,1);gr.offset.y=mod(s/6,1);
 [[p.s1,p.b1],[p.s2,p.b2]].forEach(([q,b],i)=>{const c=cars[i];c.g.visible=!p.an||!!p.an[i];c.g.position.z=s-q;c.g.position.x=p.x?.[i]??[-1.75,1.75][i];c.g.children[0].rotation.x=0;c.g.rotation.x=(b||0)*-.012;c.piv.forEach(w=>w.rotation.x=(window.AX??1)*-q/.36);c.br.forEach(m=>{m.emissive.set('#ff1a0a');m.emissiveIntensity=.8+(b||0)*9});c.gl.intensity=2+(b||0)*9});
 C.fov=p.fov||50;C.position.set(...p.pos);C.lookAt(...p.look);if(p.roll)C.rotateZ(p.roll);C.updateProjectionMatrix();K.render();window.PR=cars.map(c=>{const v=new T.Vector3(c.g.position.x,1.55,c.g.position.z).project(C);return[+((v.x+1)*540).toFixed(1),+((1-v.y)*960).toFixed(1),v.z<1?1:0]});return document.getElementById('c').toDataURL('image/jpeg',.95)};
