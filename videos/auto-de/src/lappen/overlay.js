// node overlay.js probe <t,t,…> | node overlay.js <teil> <teile> [ohne]   (braucht bild.mp4, Inter.woff2)
const {chromium}=require('playwright'),fs=require('fs'),{spawn,execFileSync}=require('child_process'),http=require('http');
(async()=>{const sv=http.createServer((q,r)=>fs.readFile(process.cwd()+q.url.split('?')[0],(e,d)=>r.end(d)));await new Promise(r=>sv.listen(0,r));const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));const X=process.argv[4]==='ohne';await p.goto(`http://localhost:${sv.address().port}/karte.html${X?'?ohne':''}`);await p.evaluate(()=>init2());
const cap=JSON.parse(fs.readFileSync('cap.json')),N=1890,im=async t=>Buffer.from((await p.evaluate(([t,c])=>karte(t,c),[t,cap])).split(',')[1],'base64');
if(process.argv[2]==='probe'){fs.mkdirSync('probe',{recursive:true});let i=0;for(const t of process.argv[3].split(',')){const o=`probe/${String(i++).padStart(2,0)}`;fs.writeFileSync(o+'.png',await im(+t));execFileSync('ffmpeg',['-v','error','-y','-ss',t,'-i','bild.mp4','-i',o+'.png','-filter_complex','overlay,scale=270:-2','-frames:v','1',o+'.jpg'])}}
else{const k=+process.argv[2],n=+process.argv[3],a=Math.round(N*k/n),e=Math.round(N*(k+1)/n);
const f=spawn('ffmpeg',['-v','error','-y','-ss',(a/30).toFixed(4),'-i','bild.mp4','-f','image2pipe','-framerate','30','-c:v','png','-i','-','-filter_complex','[0:v]setpts=PTS-STARTPTS[v];[v][1:v]overlay=shortest=1,format=yuv420p','-frames:v',''+(e-a),'-c:v','libx264','-preset','veryfast','-crf','13','-threads','2',`fin${X?'o':'m'}${k}.mp4`],{stdio:['pipe','inherit','inherit']});f.stdin.on('error',()=>{});
for(let i=a;i<e;i++)if(!f.stdin.write(await im(i/30)))await new Promise(r=>f.stdin.once('drain',r));
f.stdin.end();await new Promise(r=>f.on('close',r));console.log('teil',k,'ok')}
await b.close();sv.close()})();
