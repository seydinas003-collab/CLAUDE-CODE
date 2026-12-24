// node render.js <id> <ausgabe.mp4>            -> stummes Video
// node render.js <id> <ordner> --stills 0,2,5  -> Einzelbilder
const {chromium}=require('playwright'),{spawn}=require('child_process'),fs=require('fs'),path=require('path');
(async()=>{const[id,out,m,ts]=process.argv.slice(2);const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>{console.error(e);process.exit(1)});
await p.goto('file://'+path.join(__dirname,'scene.html'));await p.evaluate(i=>init(i),+id);const D=await p.evaluate(()=>dur());
const shot=async t=>Buffer.from((await p.evaluate(t=>frame(t),t)).split(',')[1],'base64');
if(m){for(const t of ts.split(','))fs.writeFileSync(`${out}/v${id}_${(+t).toFixed(1).padStart(4,'0')}.jpg`,await shot(+t))}
else{const f=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p',out],{stdio:['pipe','inherit','inherit']});
for(let i=0;i<Math.round(D*30);i++)if(!f.stdin.write(await shot(i/30)))await new Promise(r=>f.stdin.once('drain',r));f.stdin.end();await new Promise(r=>f.on('close',r))}
await b.close()})();
