// node render.js fr|en|de sortie.mp4  |  node render.js fr|en|de dossier --stills 0,2,5
const {chromium}=require('playwright'),{spawn,execFileSync}=require('child_process'),fs=require('fs'),path=require('path');
(async()=>{const[l,out,m,ts]=process.argv.slice(2),b=await chromium.launch();
const open=async()=>{const p=await b.newPage();p.on('pageerror',e=>{console.error(e);process.exit(1)});await p.goto('file://'+path.join(__dirname,'index.html'));const D=await p.evaluate(l=>init(l),l);return[p,D]};
const shot=async(p,t)=>Buffer.from((await p.evaluate(t=>jpg(t),t)).split(',')[1],'base64');
if(m){const[p]=await open();for(const t of ts.split(','))fs.writeFileSync(`${out}/${l}_${(+t).toFixed(1).padStart(4,'0')}.jpg`,await shot(p,+t))}
else{const P=await Promise.all([0,1,2,3].map(open)),N=Math.round(P[0][1]*30);
const f=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','fast','-crf','21','-maxrate','9M','-bufsize','18M','-pix_fmt','yuv420p','-vf','hqdn3d=3:3:4:4,scale=out_range=tv',out],{stdio:['pipe','inherit','inherit']});
for(let i=0;i<N;i+=4){const q=await Promise.all(P.map(([p],j)=>i+j<N?shot(p,(i+j)/30):null));for(const x of q)if(x&&!f.stdin.write(x))await new Promise(r=>f.stdin.once('drain',r))}
f.stdin.end();await new Promise(r=>f.on('close',r))}await b.close()})();
