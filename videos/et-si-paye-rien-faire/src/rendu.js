// node rendu.js image <t...>  |  node rendu.js seg <debut> <fin> <sortie>
const fs=require('fs'),{spawn}=require('child_process');const m=require('./moteur');const {scene,fin}=require('./partie1');
const G_=m.groupes(JSON.parse(fs.readFileSync('build/mots.json')).mots[0]);const cv=m.createCanvas(m.W,m.H),c=cv.getContext('2d');
function img(t){c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.fillStyle='#fff';c.fillRect(0,0,m.W,m.H);scene(c,t);if(!(t>33.95&&t<38.25))m.soustitre(c,G_,t);c.globalAlpha=.6;m.txt(c,'@etsibizarre',m.W-34,38,34,'#fff',{a:'right',st:m.K,w:8});c.globalAlpha=1}
const [,,mode,...a]=process.argv;
if(mode=='image'){for(const t of a){img(+t);fs.writeFileSync(`build/i-${(+t).toFixed(2).padStart(6,'0')}.jpg`,cv.toBuffer('image/jpeg',85))}}
else(async()=>{const [f0,f1,o]=[+a[0],+a[1],a[2]];const p=spawn('ffmpeg',['-v','error','-y','-f','rawvideo','-pix_fmt','rgba','-s','1920x1080','-r','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p','-threads','1',o],{stdio:['pipe','inherit','inherit']});
 for(let f=f0;f<f1;f++){img(f/30);if(!p.stdin.write(Buffer.from(c.getImageData(0,0,m.W,m.H).data.buffer)))await new Promise(r=>p.stdin.once('drain',r))}p.stdin.end();await new Promise(r=>p.on('close',r))})();
