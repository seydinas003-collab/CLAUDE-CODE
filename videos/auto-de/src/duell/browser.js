const {chromium}=require('playwright'),fs=require('fs'),http=require('http');
module.exports=async(w,h)=>{const sv=http.createServer((q,r)=>{fs.readFile(__dirname+q.url.split('?')[0],(e,d)=>{r.end(d)})});await new Promise(r=>sv.listen(0,r));
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}),p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(m.type()=='error'&&!/404/.test(m.text()))console.log(m.text().slice(0,300))});
await p.goto(`http://localhost:${sv.address().port}/i.html`);await p.evaluate(([w,h])=>init(w,h,'CarConcept.glb'),[w,h]);return{p,zu:async()=>{await b.close();sv.close()}}};
