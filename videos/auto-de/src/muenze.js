// Nur die Münz-Grafik (Skript 2): node muenze.js <ausgabe.mp4>
const {chromium}=require('playwright'),{spawn}=require('child_process'),path=require('path');
(async()=>{const b=await chromium.launch(),p=await b.newPage();await p.goto('file://'+path.join(__dirname,'scene.html'));await p.evaluate(()=>init(2));
const f=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-crf','14','-pix_fmt','yuv420p',process.argv[2]],{stdio:['pipe','inherit','inherit']});
for(let i=0;i<230;i++)if(!f.stdin.write(Buffer.from((await p.evaluate(t=>muenze(t),3.5+i/30)).split(',')[1],'base64')))await new Promise(r=>f.stdin.once('drain',r));
f.stdin.end();await new Promise(r=>f.on('close',r));await b.close()})();
