// node render.js sortie.mp4 [début fin]  |  node render.js dossier --stills (2 images par plan) [ids]
const {chromium}=require('playwright'),{spawn}=require('child_process'),fs=require('fs'),path=require('path');const FPS=24;
(async()=>{const[out,m,z]=process.argv.slice(2),b=await chromium.launch();
const open=async()=>{const p=await b.newPage();p.on('pageerror',e=>{console.error(e.message,e.stack.split('\n')[1]);process.exitCode=1});await p.goto('file://'+path.join(__dirname,'index.html'));return[p,await p.evaluate(()=>init())]};
const shot=async(p,t)=>Buffer.from((await p.evaluate(t=>jpg(t),t)).split(',')[1],'base64');
if(m=='--stills'){const P=await Promise.all([0,1,2].map(open));const L=await P[0][0].evaluate(()=>SH.map((s,i)=>[s.id,s.t,(i+1<SH.length?SH[i+1].t:TL.dur),Object.values(s.c)]));const J=[];const ids=z&&z.split(',');
 for(const[id,a,e,cs]of L){if(ids&&!ids.includes(id))continue;const T=new Set([a+Math.min(1.9,(e-a)*.55),...cs.map((x,i)=>Math.min(e-.05,(cs[i+1]||e)-.12,x+1.5))]);let n=0;for(const t of T)J.push([`${String(Math.round(a*10)).padStart(5,'0')}_${id}_${n++}`,t])}
 let k=0;await Promise.all(P.map(async([p])=>{while(k<J.length){const[n,t]=J[k++];try{fs.writeFileSync(`${out}/${n}.jpg`,await shot(p,t))}catch(e){console.log('ERR',n,e.message.split('\n')[0])}}}))}
else{const n=2,P=await Promise.all([0,1].map(open)),A=m?Math.round(+m*FPS):0,Z=z?Math.round(+z*FPS):Math.round(P[0][1]*FPS);
const f=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',FPS,'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','20','-threads','1','-pix_fmt','yuv420p','-vf','scale=out_range=tv',out],{stdio:['pipe','inherit','inherit']});
for(let i=A;i<Z;i+=n){const q=await Promise.all(P.map(([p],j)=>i+j<Z?shot(p,(i+j)/FPS):null));for(const x of q)if(x&&!f.stdin.write(x))await new Promise(r=>f.stdin.once('drain',r))}f.stdin.end();await new Promise(r=>f.on('close',r))}await b.close()})();
