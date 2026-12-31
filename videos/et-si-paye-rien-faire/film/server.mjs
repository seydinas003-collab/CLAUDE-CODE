import http from 'http';import fs from 'fs';import path from 'path';
export const M={'.html':'text/html','.js':'text/javascript','.woff2':'font/woff2','.json':'application/json','.wav':'audio/wav','.jpg':'image/jpeg','.mp3':'audio/mpeg','.png':'image/png'};
export function serve(root,port,out){return new Promise(r=>{const s=http.createServer((q,a)=>{const u=decodeURIComponent(q.url.split('?')[0]);
 if(q.method==='POST'){const n=path.basename(u);const b=[];q.on('data',d=>b.push(d));q.on('end',()=>{fs.writeFileSync(path.join(out,n),Buffer.concat(b));a.end('ok');});return;}
 const f=path.join(root,u==='/'?'index.html':u);if(!f.startsWith(root)||!fs.existsSync(f)){a.statusCode=404;return a.end();}a.setHeader('Content-Type',M[path.extname(f)]||'application/octet-stream');fs.createReadStream(f).pipe(a);}).listen(port,'127.0.0.1',()=>r(s));});}
