// node render.js <teil> <teile>: rendert Bilder [a,b) nach teil<k>.mp4 und Bildpositionen nach pr<k>.json
const {spawn}=require('child_process'),fs=require('fs'),[,,k,n]=process.argv.map(Number),N=1932;
(async()=>{const a=Math.round(N*k/n),b=Math.round(N*(k+1)/n),{p,zu}=await require('./browser.js')(1080,1920),PR=[];
const f=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','11','-threads','1','-pix_fmt','yuv420p',`teil${k}.mp4`],{stdio:['pipe','inherit','inherit']});
for(let i=a;i<b;i++){const[d,r]=await p.evaluate(t=>[bild(regie(t)),PR],i/30);PR.push(r);if(!f.stdin.write(Buffer.from(d.split(',')[1],'base64')))await new Promise(r=>f.stdin.once('drain',r));if(i%20==0)fs.writeFileSync(`st${k}.txt`,`${i-a}/${b-a}`)}
f.stdin.end();await new Promise(r=>f.on('close',r));fs.writeFileSync(`pr${k}.json`,JSON.stringify(PR));fs.writeFileSync(`st${k}.txt`,'FERTIG');await zu()})();
