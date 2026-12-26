import * as THREE from 'three';
import { T, W, H, CY, PK, VI, RED, GR, YE, clamp, ease, out, rr, drawScreen } from './ui.js';
const lang = new URLSearchParams(location.search).get('lang') || 'fr', L = T[lang], G = L.tag;
const tm = await (await fetch(`audio/timing_${lang}.json`)).json();
const VW = 1080, VH = 1920;
for (const w of [500, 600, 700, 800]) await document.fonts.load(`${w} 40px Inter`);

// ---------- scène 3D ----------
const R = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); R.setSize(VW, VH, false);
R.toneMapping = THREE.NoToneMapping;
const S = new THREE.Scene(); S.background = new THREE.Color('#041233');
const cam = new THREE.PerspectiveCamera(30, VW / VH, 1, 400);
{ // reflets du châssis métallique
  const e = new THREE.Scene(); e.background = new THREE.Color('#a9bbdd');
  const add = (x, y, z, w, h, k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(k, k, k * 1.05), side: 2 })); m.position.set(x, y, z); m.lookAt(0, 0, 0); e.add(m); };
  add(0, -10, 5, 14, 5, 3.2); add(10, 4, 6, 5, 9, 2.2); add(-10, 0, 6, 4, 10, 1.6); add(0, 6, 12, 10, 4, 1.5);
  S.environment = new THREE.PMREMGenerator(R).fromScene(e, .03).texture;
}
const canv = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });
const tex = (c, srgb = true) => { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
{ // plateau bleu veiné
  const N = 1400, c = canv(N, N), x = c.getContext('2d'), d = x.createImageData(N, N), q = [];
  let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 65536; i++) q.push(rnd());
  const vn = (a, b) => { const i = Math.floor(a), j = Math.floor(b), f = ease(a - i), g = ease(b - j), h = (m, n) => q[((m & 255) + (n & 255) * 256)]; return (h(i, j) * (1 - f) + h(i + 1, j) * f) * (1 - g) + (h(i, j + 1) * (1 - f) + h(i + 1, j + 1) * f) * g; };
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const a = i / N * 14, b = j / N * 22, n = vn(a * .8 + 3, b * .8) + .45 * vn(a * 2, b * 2 + 9), v = n * 9 + b * .5, f = Math.abs((v % 1) - .5) * 2;
    const line = Math.pow(1 - f, 2.2), gr = .5 + .5 * vn(a * 40, b * 5), m = (.80 + .28 * vn(a * .5, b * .5 + 40)) * (1 - .32 * line) * (.95 + .07 * gr), o = (j * N + i) * 4;
    d.data[o] = 34 * m; d.data[o + 1] = 112 * m; d.data[o + 2] = 236 * m; d.data[o + 3] = 255;
  }
  x.putImageData(d, 0, 0);
  const lg = x.createRadialGradient(N / 2, N * .53, 60, N / 2, N * .53, N * .5); lg.addColorStop(0, 'rgba(120,190,255,.16)'); lg.addColorStop(.35, 'rgba(0,20,70,0)'); lg.addColorStop(1, 'rgba(1,8,36,.93)'); x.fillStyle = lg; x.fillRect(0, 0, N, N);
  S.add(new THREE.Mesh(new THREE.PlaneGeometry(110, 110), new THREE.MeshBasicMaterial({ map: tex(c) })));
}
const blob = (rgb, add) => { const c = canv(256, 256), x = c.getContext('2d'), g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, `rgba(${rgb},1)`); g.addColorStop(.45, `rgba(${rgb},.42)`); g.addColorStop(1, `rgba(${rgb},0)`); x.fillStyle = g; x.fillRect(0, 0, 256, 256); return new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending }); };
const shine = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), blob('85,105,235', 1)); shine.position.z = .02; S.add(shine);
const shape = (w, h, r) => { const s = new THREE.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2); s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5); return s; };
function mkPhone(k) {
  const g = new THREE.Group(), pink = false;
  const metal = new THREE.MeshStandardMaterial({ color: pink ? '#ff6fb1' : '#e9edf4', metalness: pink ? .35 : 1, roughness: .28, emissive: pink ? '#ff4f9c' : '#000', emissiveIntensity: pink ? .45 : 0 });
  const body = new THREE.Mesh(new THREE.ExtrudeGeometry(shape(5.62, 11.92, .74), { depth: .5, bevelEnabled: true, bevelSize: .07, bevelThickness: .07, bevelSegments: 3, curveSegments: 14 }), metal); body.position.z = .1; g.add(body);
  const dk = new THREE.MeshBasicMaterial({ color: '#0a0c12' });
  [[-1.75, -6.035], [1.9, -6.035]].forEach(([x, y]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(.07, .02, .62), dk); m.position.set(x, y, .35); g.add(m); });
  [[-2.92, 2.6, 1.1], [-2.92, 1.2, 1.1], [2.92, 1.9, 1.5]].forEach(([x, y, h]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(.12, h, .2), metal); m.position.set(x, y, .4); g.add(m); });
  const glass = new THREE.Mesh(new THREE.ShapeGeometry(shape(5.6, 11.9, .73), 14), new THREE.MeshBasicMaterial({ color: '#06070b' })); glass.position.z = .678; g.add(glass);
  const c = canv(W * 1.6, H * 1.6), x = c.getContext('2d'); x.scale(1.6, 1.6); const t = tex(c); t.generateMipmaps = true;
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 11.7), new THREE.MeshBasicMaterial({ map: t, transparent: true })); scr.position.z = .69; g.add(scr);
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(9.2, 15.4), shadowMat()); sh.position.set(.55, -.35, .03); g.add(sh);
  { const gl = new THREE.Mesh(new THREE.PlaneGeometry(17, 24), blob('255,255,255', 1)); gl.position.z = .025; gl.material.opacity = .62; g.add(gl); g.glow = gl; }
  g.metal = metal; g.cx = x; g.tex = t; S.add(g); return g;
}
let shm; function shadowMat() { if (shm) return shm; const c = canv(230, 385), x = c.getContext('2d'); x.filter = 'blur(20px)'; x.fillStyle = 'rgba(0,4,24,.95)'; rr(x, 45, 45, 140, 295, 20); x.fill(); return shm = new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false }); }
const P = { 1: mkPhone(1), 2: mkPhone(2) };
const wallM = new THREE.Mesh(new THREE.BoxGeometry(.16, 15, 4.2), new THREE.MeshBasicMaterial({ color: '#a9ecff', transparent: true, opacity: .42, depthWrite: false })); const edge = new THREE.LineSegments(new THREE.EdgesGeometry(wallM.geometry), new THREE.LineBasicMaterial({ color: '#eafcff' })); wallM.add(edge); S.add(wallM);

// ---------- montage ----------
const bt = Object.fromEntries(tm.beats), order = tm.beats.map(b => b[0]);
const nrm = s => s.toLowerCase().replace(/[^\p{L}]/gu, '');
const wt = (li, s) => (tm.words.find(w => w.l === li - 1 && nrm(w.w).startsWith(s)) || { t: 0 }).t;
const C = (x, y, d, az, pol, roll = 0) => ({ x, y, d, az, pol, roll });
const ph = (k, f, x = 0, y = 0) => ({ k, f, x, y });
const two = (a, b, dx = 3.55) => [ph(1, a, -dx), ph(2, b, dx)];
const tag = (s, col, at = .15, x = 540, y = 1700, size = 44) => ({ s, col, at, x, y, size });
const WHT = '#ffffff', BL = '#58c4ff';
const at = (id, li, w) => Math.max(.05, wt(li, w) - bt[id]);
const pk = (u, c, w = 5) => clamp(1 - Math.abs(u - c) * w); // appui du doigt centré sur c
const X = [C(0, 0, 34, -6, 25, -2), C(0, -.1, 32, 0, 22)], Y = [C(0, 0, 34, 7, 25, 2), C(0, -.1, 32, 2, 22)];
const big = (s, y = 1720) => tag(s, YE, .1, 540, y, 76), K1 = [C(0, 0, 33, -5, 24, -2), C(0, .2, 31, 0, 21)], K2 = [C(0, .3, 30, 0, 20), C(0, .2, 31, 4, 22)];
const blink = l => Math.max(0, Math.sin((l - .2) * Math.PI * 2.8)) ** 1.5; // moins de 2 éclats par seconde
const shots = {
  '1.1': { c: [C(0, -.8, 47, -7, 32), C(0, -.8, 43, 4, 25)], p: two(() => ['home', { k: 0 }], () => ['home', { k: 5, round: 1 }]), g: [tag(G.ip, WHT, .05, 300, 1690, 52), tag(G.an, GR, .55, 780, 1690, 52)] },
  '1.2': { c: [C(0, .2, 36, -14, 34, -2), C(0, 0, 31, 2, 22)], p: [ph(1, u => ['three', { p: u }])], rgb: '#5080ff', g: [tag(G.three, YE, .9, 540, 1730, 52)], tick: 3 },
  '2.1': { c: [C(0, .2, 36, 22, 46), C(0, .1, 33, 12, 34)], p: [ph(1, (u, l) => ['msg', { n: 0 }])], hal: 0, g: [big(G.a1)] },
  '2.2': { c: K1, p: [ph(1, u => ['msg', { n: Math.ceil(clamp(u / .6) * 20) }])], hal: 0, g: [tag(G.err, RED, 1.05, 540, 930, 54)], keys: 12, kspan: .55, buzz: .65 },
  '2.3': { c: [C(0, .2, 31, -4, 22, -2), C(0, .3, 30, 0, 20)], p: [ph(1, (u, l) => ['msg', { hold: l > .55, glow: 1, tap: clamp((l - .3) * 5) }])], hal: 0, g: [tag(G.hold, YE, .6, 540, 920, 54)], tapFrac: .27 },
  '2.4': { c: K2, p: [ph(1, u => ['msg', { hold: 1, glow: 1, p: ease(u * 1.05), tap: 1 }])], hal: 0, g: [tag(G.slide, YE, .1, 540, 920, 54)], tick: 6 },
  '2.5': { c: [C(0, .2, 31, 4, 22), C(0, 0, 33, 0, 22)], p: [ph(1, (u, l) => ['msg', l < .55 ? { hold: 1, p: 1, tap: 1 } : l < 1.4 ? { fix: 1 } : { sent: clamp(l - 1.4) }])], hal: 0, g: [tag(G.ok, GR, .6, 540, 1700, 60)], ding: .6 },
  '3.1': { c: [C(0, .2, 36, -20, 44), C(0, .1, 33, -10, 32)], p: [ph(1, () => ['cam', {}])], rgb: '#d08040', g: [big(G.a2)] },
  '3.2': { c: X, p: [ph(1, u => ['note', { p: .02 + u * .17, slow: u > .35 }])], hal: 0, g: [tag(G.hand, RED, .9, 540, 1720, 54)], keys: 14, kspan: .9 },
  '3.3': { c: Y, p: [ph(1, u => ['cam', { tap: pk(u, .45, 4), fl: u > .5 ? clamp(1 - (u - .5) * 4) * .85 : 0 }])], rgb: '#d08040', g: [tag(G.pic, YE, .1, 540, 1720, 52)], tapFrac: .48 },
  '3.4': { c: [C(0, .2, 33, -5, 25, -2), C(0, .3, 30, 0, 21)], p: [ph(1, (u, l) => ['ios', { sel: ease((l - .9) / .9), tap: clamp((l - .4) * 5), menu: clamp((l - 1.8) * 5), cp: l > 2.3 }])], rgb: '#d08040', g: [tag(G.ip, WHT, .05, 540, 1740, 60)], tapFrac: .8 },
  '3.5': { c: [C(0, .2, 33, 5, 25, 2), C(0, 0, 31, 0, 21)], p: [ph(1, (u, l) => ['lens', { scan: (l - .6) / .8, sel: ease((l - .7) / .8), sheet: clamp((l - 1.5) * 3), tap: clamp(1 - Math.abs(l - 2.4) * 4), cp: l > 2.4 }])], rgb: '#30ff90', g: [tag(G.an, GR, .05, 540, 1740, 60)], tapFrac: .78 },
  '3.6': { c: [C(0, .6, 31, -5, 24, -2), C(0, .4, 30, 0, 21)], p: [ph(1, u => ['note', { p: u > .2 ? 1 : 0, hl: clamp(1.4 - u) }])], rgb: '#30ff90', g: [tag(G.cop, GR, .3, 540, 1700, 64)], ding: .3 },
  '4.1': { c: [C(0, .2, 36, 20, 44), C(0, .1, 33, 10, 32)], p: [ph(1, u => ['call', {}])], rgb: '#5080ff', g: [big(G.a3)], buzz: .3 },
  '4.2': { c: X, p: [ph(1, u => ['miss', { p: u * 1.3 }])], g: [tag('3 ' + G.miss, RED, .55, 540, 1730, 54)] },
  '4.3': { c: Y, p: [ph(1, u => ['set', { sel: 0 }])], hal: 0, g: [tag(G.r, YE, .15)] },
  '4.4': { c: X, p: [ph(1, u => ['set', { sel: ease((u - .2) * 6), tap: pk(u, .55, 4) }])], hal: 0, g: [tag(G.ac, YE, .25)], tapFrac: .55 },
  '4.5': { c: [C(0, .8, 31, 5, 24, 2), C(0, .7, 28, 0, 20)], p: [ph(1, u => ['acc', { sel: u > .3, on: clamp((u - .6) * 7), tap: pk(u, .56, 5) }])], hal: 0, g: [tag(G.fl, YE, .4, 540, 1720, 46)], tapFrac: .56 },
  '4.6': { c: [C(0, 0, 38, -12, 34, -2), C(0, 0, 35, 0, 24)], p: [ph(1, () => ['call', {}])], rgb: '#ffffff', hal: (u, l) => 2.1 * blink(l), g: [tag(G.blink, GR, 1.3, 540, 1750, 54)], buzz: .1 },
  '5.1': { c: [C(0, 0, 35, 7, 27, 2), C(0, 0, 33, 0, 22)], p: [ph(1, u => ['pick', { p: u }])], rgb: '#5080ff', g: [tag(G.q, YE, .7, 540, 1730, 60)], tick: 6 },
  '5.2': { c: [C(0, -.4, 33, -6, 24, -2), C(0, -.5, 31, 0, 21)], p: [ph(1, u => ['com', { p: u }])], g: [tag(G.com, WHT, .3, 540, 1740, 56)], keys: 8, kspan: .8 },
  '5.3': { c: [C(.4, .2, 33, 7, 24, 2), C(.5, .2, 31, 3, 22)], p: [ph(1, u => ['video', { mine: 1, k: 0, fav: clamp((u - .4) * 2), at: [486, 836], tap: pk(u, .38, 6), toast: clamp((u - .5) * 1.7) }])], g: [tag(G.save, YE, .5, 540, 1720, 52)], tapFrac: .38 },
  '5.4': { c: X, p: [ph(1, u => ['share', { p: u * 3 }])], g: [tag(G.share, BL, .3, 540, 1740, 56)] },
  '5.5': { c: [C(0, .7, 30, -7, 25, -2), C(0, .4, 30, 0, 21)], p: [ph(1, u => ['prof', { on: clamp((u - .4) * 1.4), tap: pk(u, .38, 6) }])], hal: 0, g: [tag(G.sub, RED, .5, 540, 1720, 60)], tapFrac: .38, ding: 1.2 }
};
const tl = order.map((id, i) => ({ id, t0: i ? bt[id] - .06 : 0, t1: i < order.length - 1 ? bt[order[i + 1]] - .06 : tm.dur, ...shots[id] }));
// ---------- sous-titres mot à mot ----------
const groups = []; { let g = null; tm.words.forEach((w, i) => { const first = !i || tm.words[i - 1].l !== w.l; let s = w.w.replace(/[.,:!?»«„“]/g, '').trim(); if ((first || /[?!]/.test(tm.words[i - 1].w)) && !/^(Bilder|Achtung)$/.test(s)) s = s[0].toLowerCase() + s.slice(1); const len = g ? g.w.reduce((a, b) => a + b.s.length + 1, 0) : 0; if (!g || first || g.brk || g.w.length >= 4 || len + s.length > 24) groups.push(g = { w: [], t: w.t }); g.w.push({ s, t: w.t }); g.brk = /[.,:!?»“]$/.test(w.w); }); }
const O = canv(VW, VH), o2 = O.getContext('2d'); document.body.append(O);
function caption(t) {
  let i = groups.findIndex((g, j) => t < (groups[j + 1]?.t ?? 1e9) - .04); const g = groups[i]; if (!g || t < g.t - .04) return;
  const n = g.w.filter(w => w.t - .04 <= t).length - 1; let fs = 66; const f = (b) => `${b ? 700 : 500} ${fs}px Inter`, ms = (s, b) => (o2.font = f(b), o2.measureText(s).width);
  const tot = () => g.w.reduce((a, w) => a + ms(w.s, 1) + 22, 0); if (tot() > 960) fs *= 960 / tot(); let x = (VW - tot()) / 2; const y = 306; o2.textAlign = 'left'; o2.textBaseline = 'alphabetic';
  g.w.forEach((w, j) => {
    if (j > n) return; if (j < n) { o2.shadowColor = 'rgba(0,8,40,.8)'; o2.shadowBlur = 14; o2.font = f(0); o2.fillStyle = 'rgba(200,218,250,.72)'; o2.fillText(w.s, x, y); o2.shadowBlur = 0; x += ms(w.s, 0) + 18; return; }
    const a = out((t - w.t + .04) / .13), wd = ms(w.s, 1); o2.save(); o2.globalAlpha = a; o2.translate(0, (1 - a) * 14); const bx = x - 10, by = y - fs * .93, bw = wd + 20, bh = fs * 1.28;
    o2.fillStyle = 'rgba(2,10,40,.45)'; o2.fillRect(bx, by, bw, bh); o2.strokeStyle = '#ffb53a'; o2.lineWidth = 3; o2.strokeRect(bx, by, bw, bh); [[bx, by], [bx + bw, by], [bx, by + bh], [bx + bw, by + bh]].forEach(([p, q]) => { o2.fillStyle = '#0a1430'; o2.fillRect(p - 6, q - 6, 12, 12); o2.strokeRect(p - 6, q - 6, 12, 12); });
    o2.fillStyle = '#fff'; o2.font = f(1); o2.fillText(w.s, x, y); o2.restore();
  });
}
function pill(s, col, cx, y, size, a, wt = 800) { o2.save(); o2.globalAlpha = clamp(a * 1.3); const sc = 1 + (1 - out(a)) * .35; o2.translate(cx, y); o2.scale(sc, sc); o2.font = `${wt} ${size}px Inter`; o2.letterSpacing = '1px'; const w = o2.measureText(s).width + size * 1.1, h = size * 1.75; o2.fillStyle = 'rgba(5,9,22,.93)'; o2.strokeStyle = col; o2.lineWidth = 4; rr(o2, -w / 2, -h / 2, w, h, 13); o2.fill(); o2.stroke(); o2.fillStyle = col; o2.textAlign = 'center'; o2.textBaseline = 'alphabetic'; o2.fillText(s, 0, size * .36); o2.restore(); }
function tags(sh, lt) {
  for (const g of sh.g || []) {
    if (g.crumb) { // fil d'Ariane : le dernier élément apparaît à cat
      const n = g.crumb.length, size = 36; o2.font = `700 ${size}px Inter`; const ws = g.crumb.map(s => o2.measureText(s).width + s.length + size * 1.1 + 8), rows = [[]]; let acc = 0;
      ws.forEach((w, i) => { if (acc + w > 1000) { rows.push([]); acc = 0; } rows.at(-1).push(i); acc += w + 44; });
      rows.forEach((r, ri) => { let x = (VW - r.reduce((a, i) => a + ws[i], 0) - 44 * (r.length - 1)) / 2; r.forEach((i, j) => { const last = i === n - 1, a = last ? clamp((lt - (sh.cat ?? .1)) / .2) : 1; if (a > 0) { pill(g.crumb[i], last ? (sh.id[0] === '1' ? GR : YE) : WHT, x + ws[i] / 2, g.y + ri * 84, size, a, 700); if (j) { o2.save(); o2.globalAlpha = a; o2.fillStyle = '#fff'; o2.font = '700 40px Inter'; o2.textAlign = 'center'; o2.fillText('›', x - 22, g.y + ri * 84 + 12); o2.restore(); } } x += ws[i] + 44; }); });
    } else if (g.mark) {
      if (lt < g.at || lt > (g.end ?? 99)) continue; const a = clamp((lt - g.at) / .25), s = .6 + .4 * out(a) + .12 * Math.sin(a * Math.PI); o2.save(); o2.globalAlpha = a; o2.translate(g.x, g.y + (g.bob ? Math.sin(lt * 9) * 16 : 0)); o2.scale(s, s); o2.fillStyle = g.col; o2.textAlign = 'center'; o2.shadowColor = 'rgba(0,5,30,.8)'; o2.shadowBlur = 18;
      if (g.mark === '!') { o2.lineJoin = 'round'; o2.lineWidth = 18; o2.strokeStyle = g.col; o2.beginPath(); o2.moveTo(0, -75); o2.lineTo(72, 50); o2.lineTo(-72, 50); o2.closePath(); o2.stroke(); o2.fill(); o2.shadowBlur = 0; o2.fillStyle = '#1a1200'; o2.fillRect(-7, -38, 14, 48); o2.beginPath(); o2.arc(0, 30, 9, 0, 7); o2.fill(); }
      else if (g.mark === '↓') { o2.strokeStyle = g.col; o2.lineWidth = 20; o2.lineCap = o2.lineJoin = 'round'; o2.beginPath(); o2.moveTo(0, -60); o2.lineTo(0, 50); o2.moveTo(-44, 8); o2.lineTo(0, 52); o2.lineTo(44, 8); o2.stroke(); }
      else { o2.font = '900 190px Inter'; o2.fillText(g.mark, 0, 60); } o2.restore();
    } else { const a = clamp((lt - g.at) / .22); if (a > 0) pill(g.s, g.col, g.x, g.y, g.size, a); }
  }
}
const rad = Math.PI / 180;
function draw(t) {
  const sh = tl.find(s => t < s.t1) || tl.at(-1), lt = t - sh.t0, D = sh.t1 - sh.t0, u = clamp(lt / D);
  // élan rapide à l'entrée du plan, puis dérive lente
  const k = sh.q ? ease(Math.min(1, u * 1.6)) : .55 * out(lt / .7) + .45 * u, m = q => sh.c[0][q] + (sh.c[1][q] - sh.c[0][q]) * k;
  const az = m('az') * rad, pol = m('pol') * rad, duo = sh.p.length > 1 && true, d = m('d') * (duo ? 1.16 : 1.05), x = m('x'), y = m('y') + (duo ? .5 : .95);
  cam.position.set(x + Math.sin(az) * Math.sin(pol) * d, y - Math.cos(az) * Math.sin(pol) * d, Math.cos(pol) * d); const ro = az + m('roll') * rad; cam.up.set(-Math.sin(ro), Math.cos(ro), 0); cam.lookAt(x, y, 0);
  P[1].visible = P[2].visible = false; const red = sh.red ? sh.red(u) : 0;
  for (const p of sh.p) { const g = P[p.k]; g.visible = true; g.position.set(p.x, p.y, 0); { const [n, o] = p.f(u, lt); drawScreen(g.cx, L, n, o, t); }; g.tex.needsUpdate = true; }
  [1, 2].forEach(k => { const h = Array.isArray(sh.hal) ? sh.hal[k - 1] : typeof sh.hal === 'function' ? sh.hal(u, lt) : sh.hal ?? 1; P[k].glow.material.color.set(sh.rgb || '#d050ff').multiplyScalar(h * (.62 + .1 * Math.sin(t * 2.2))); });
  shine.visible = !!sh.sh; if (sh.sh) { shine.position.x = sh.sh[0] - u * 3; shine.position.y = sh.sh[1]; }
  wallM.visible = !!sh.wall; if (sh.wall) { const w = sh.wall(u); wallM.scale.z = Math.max(.01, w); wallM.position.set(0, 0, 2.1 * w); }
  R.render(S, cam); o2.setTransform(1, 0, 0, 1, 0, 0); o2.globalAlpha = 1; o2.drawImage(R.domElement, 0, 0);
  let g = o2.createLinearGradient(0, 0, 0, 640); g.addColorStop(0, 'rgba(1,8,38,.88)'); g.addColorStop(.5, 'rgba(1,8,38,.5)'); g.addColorStop(1, 'rgba(1,8,38,0)'); o2.fillStyle = g; o2.fillRect(0, 0, VW, 640);
  tags(sh, lt); caption(t);
}
window.frame = (t) => { draw(t); return O.toDataURL('image/jpeg', .95).slice(23); };
window.info = { dur: tm.dur, shots: tl.map(s => [s.id, s.t0, s.t1]) };
window.sfx = tl.flatMap((s, i) => { const e = [], D = s.t1 - s.t0, a = (k, t) => e.push([k, +(s.t0 + t).toFixed(3)]); if (i && (s.id.endsWith('.1') || s.q)) a('whoosh', 0); (s.g || []).forEach(g => { if (g.crumb) a('pop', s.cat ?? .1); else if (g.at >= 0 && g.at < D) a('pop', g.at); }); if (s.tapFrac) a('tap', s.tapFrac * D); for (let j = 0; j < (s.tick || 0); j++) a('tick', D * (.08 + .75 * j / s.tick)); for (let j = 0; j < (s.keys || 0); j++) a('key', D * (.02 + (s.kspan || .42) * j / s.keys)); if (s.ding) a('ding', s.ding); if (s.buzz) a('buzz', s.buzz * D); return e; });
window.ready = true;
