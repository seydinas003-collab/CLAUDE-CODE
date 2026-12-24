// node render.mjs fr|de sortie/ [--at 1.2,3.4] [--part i/n]   → images JPEG 1080x1920
import { createRequire } from 'module'; import http from 'http'; import fs from 'fs'; import path from 'path';
const { chromium } = createRequire('/opt/node22/lib/node_modules/')('playwright');
const [lang, out, ...a] = process.argv.slice(2), opt = k => { const i = a.indexOf(k); return i < 0 ? null : a[i + 1]; };
const root = import.meta.dirname, mt = { '.js': 'text/javascript', '.html': 'text/html', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': mt[path.extname(f)] || 'application/octet-stream' }); r.end(b); }); }).listen(0, '127.0.0.1'); await new Promise(r => srv.on('listening', r));
fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const p = await b.newPage({ viewport: { width: 300, height: 500 } });
p.on('pageerror', e => { console.error('ERR', e.stack); process.exit(1); }); p.on('console', m => m.type() === 'error' && !/favicon|404/.test(m.text()) && console.error(m.text()));
await p.goto(`http://127.0.0.1:${srv.address().port}/index.html?lang=${lang}`); await p.waitForFunction('window.ready', null, { timeout: 60000 });
const info = await p.evaluate('window.info'), n = Math.round(info.dur * 30); let L;
if (opt('--at')) L = opt('--at') === 'shots' ? info.shots.map(([id, x, y]) => [id, x + (y - x) * .8]) : opt('--at').split(',').map(t => [t, +t]);
else { const [i, k] = (opt('--part') || '0/1').split('/').map(Number); L = []; for (let f = i; f < n; f += k) L.push([String(f).padStart(5, '0'), f / 30]); fs.writeFileSync(path.join(root, `audio/sfx_${lang}.json`), JSON.stringify(await p.evaluate('window.sfx'))); }
const t0 = Date.now(); for (const [nm, t] of L) fs.writeFileSync(path.join(out, nm + '.jpg'), Buffer.from(await p.evaluate(t => window.frame(t), t), 'base64'));
console.log(lang, L.length, 'images', ((Date.now() - t0) / L.length).toFixed(0), 'ms/image'); await b.close(); srv.close();
