// node overlay.js probe | node overlay.js <teil> <teile>
const {chromium}=require('playwright'),fs=require('fs'),{spawn}=require('child_process'),http=require('http');
(async()=>{const sv=http.createServer((q,r)=>fs.readFile(__dirname+q.url.split('?')[0],(e,d)=>r.end(d)));await new Promise(r=>sv.listen(0,r));const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.goto(`http://localhost:${sv.address().port}/k.html${process.argv[4]?'?ohne':''}`);await p.evaluate(()=>init2());
const cap=JSON.parse(fs.readFileSync('cap.json')),k=+process.argv[2],n=+process.argv[3];await p.evaluate(c=>{window.CAP=c},cap);
const pr=JSON.parse(fs.readFileSync(`pr${k}.json`)),a=Math.round(1932*k/n);
const f=spawn('ffmpeg',['-v','error','-y','-i',`teil${k}.mp4`,'-f','image2pipe','-framerate','30','-c:v','png','-i','-','-filter_complex','[0:v][1:v]overlay=shortest=1,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','12','-threads','2',`fin${k}.mp4`],{stdio:['pipe','inherit','inherit']});
for(let i=0;i<pr.length;i++){const d=await p.evaluate(([t,P])=>karte(t,P,CAP),[(a+i)/30,pr[i]]);if(!f.stdin.write(Buffer.from(d.split(',')[1],'base64')))await new Promise(r=>f.stdin.once('drain',r))}
f.stdin.end();await new Promise(r=>f.on('close',r));console.log('teil',k,'ok');await b.close();sv.close()})();
