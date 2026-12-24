import * as THREE from 'three';
import { T, W, H, CY, PK, RED, GR, YE, clamp, ease, out, rr, drawScreen } from './ui.js';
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
  const g = new THREE.Group(), pink = k === 2;
  const metal = new THREE.MeshStandardMaterial({ color: pink ? '#ff6fb1' : '#e9edf4', metalness: pink ? .35 : 1, roughness: .28, emissive: pink ? '#ff4f9c' : '#000', emissiveIntensity: pink ? .45 : 0 });
  const body = new THREE.Mesh(new THREE.ExtrudeGeometry(shape(5.62, 11.92, .74), { depth: .5, bevelEnabled: true, bevelSize: .07, bevelThickness: .07, bevelSegments: 3, curveSegments: 14 }), metal); body.position.z = .1; g.add(body);
  const dk = new THREE.MeshBasicMaterial({ color: '#0a0c12' });
  [[-1.75, -6.035], [1.9, -6.035]].forEach(([x, y]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(.07, .02, .62), dk); m.position.set(x, y, .35); g.add(m); });
  [[-2.92, 2.6, 1.1], [-2.92, 1.2, 1.1], [2.92, 1.9, 1.5]].forEach(([x, y, h]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(.12, h, .2), metal); m.position.set(x, y, .4); g.add(m); });
  const glass = new THREE.Mesh(new THREE.ShapeGeometry(shape(5.6, 11.9, .73), 14), new THREE.MeshBasicMaterial({ color: '#06070b' })); glass.position.z = .678; g.add(glass);
  const c = canv(W * 1.6, H * 1.6), x = c.getContext('2d'); x.scale(1.6, 1.6); const t = tex(c); t.generateMipmaps = true;
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 11.7), new THREE.MeshBasicMaterial({ map: t, transparent: true })); scr.position.z = .69; g.add(scr);
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(9.2, 15.4), shadowMat()); sh.position.set(.55, -.35, .03); g.add(sh);
  if (pink) { const gl = new THREE.Mesh(new THREE.PlaneGeometry(17, 24), blob('255,60,150', 1)); gl.position.z = .025; gl.material.opacity = .62; g.add(gl); g.glow = gl; }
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
const ph = (k, f, x = 0, y = 0, rz = 0, z = 0) => ({ k, f, x, y, rz, z });
const two = (a, b, dx = 3.55) => [ph(1, a, -dx), ph(2, b, dx)];
const h1 = () => ['home1'], h2 = () => ['home2'];
const tag = (s, col, at = .15, x = 540, y = 1700, size = 44) => ({ s, col, at, x, y, size });
const WHT = '#ffffff', BL = '#58c4ff';
const at = (id, li, w) => Math.max(.05, wt(li, w) - bt[id]);
const lk = (pat, a, b, x) => u => ['lock', { pat, p: a + (b - a) * u, ...x }];
const crumb = (items, y = 1690) => ({ crumb: items, y });
// sel/tap : surbrillance puis appui dans la 2e moitié du plan
const pick = (name, sel, o = {}, w = .45) => u => [name, { sel, sa: ease((u - w) * 6), tap: u > w + .12 ? clamp(1 - Math.abs(u - w - .3) * 5) : 0, ...(typeof o === 'function' ? o(u) : o) }];
const shots = {
  '1.1': { c: [C(0, 1, 37, 24, 50), C(0, .6, 33, 20, 46)], p: [ph(1, lk('L', .02, .45))], tick: 2 },
  '1.2': { c: [C(.2, 1.4, 27, 14, 30, 4), C(.1, .2, 25, 10, 26, 3)], p: [ph(1, u => ['lock', { pat: 'L', p: .45 + 1.1 * u }])], g: [tag(G.m1, BL, .75)], tick: 3 },
  '1.3': { c: [C(0, -.6, 40, 0, 26), C(0, -1, 35, -3, 24)], p: [ph(1, u => ['unlock', { k: 1, p: (u - .05) * 3.5 }])], g: [tag(G.p1, BL, .9)] },
  '2.1': { c: [C(0, .4, 36, -30, 46), C(0, .6, 32, -24, 42)], p: [ph(1, lk('Z', .02, .42))], sh: [7, 9], tick: 2 },
  '2.2': { c: [C(-.1, 1.2, 27, -13, 28, -3), C(0, .2, 25, -9, 25, -3)], p: [ph(1, u => ['lock', { pat: 'Z', p: .42 + 1.1 * u }])], g: [tag(G.m2, PK, .6)], tick: 4 },
  '2.3': { c: [C(0, -.6, 40, 0, 28), C(0, -1, 34, 4, 25)], p: [ph(2, u => ['unlock', { k: 2, p: (u - .05) * 3.5 }])], g: [tag(G.p2, PK, .9)] },
  '3.1': { c: [C(0, -.8, 50, -5, 30), C(0, -.8, 46, 4, 26)], p: two(h1, h2), g: [tag('1', BL, .1, 310, 1690, 62), tag('2', PK, .3, 775, 1690, 62)] },
  '4.1': { c: [C(0, -.8, 47, -3, 26), C(0, -.8, 45, 0, 25)], p: two(h1, h2), g: [tag(G.a[0], WHT)] },
  '4.2': { c: [C(0, -.8, 45, 2, 25), C(0, -.8, 43, 4, 24)], p: two(u => ['photos', { k: 1, scroll: u * 160 }], u => ['photos', { k: 2, scroll: u * 160 }]), g: [tag(G.a[1], WHT)] },
  '4.3': { c: [C(0, -.8, 45, -3, 25), C(0, -.8, 43, -5, 24)], p: two(u => ['acc', { k: 1, p: u }], u => ['acc', { k: 2, p: u }]), g: [tag(G.a[2], WHT)] },
  '5.1': { c: [C(-2.4, -.6, 35, 9, 26, 2), C(-3, -.6, 31, 3, 22)], p: two(h1, h2, 3.7), g: [tag(G.w, BL, .5)] },
  '5.2': { c: [C(-1, -.6, 32, 0, 22), C(3.2, -.6, 31, -7, 24, -2)], q: 1, p: two(h1, h2, 3.7), g: [tag(G.v, PK, .6)] },
  '6.1': { c: [C(0, -.6, 50, 5, 26), C(0, -.6, 47, -2, 26)], p: two(h1, h2) },
  '6.2': { c: [C(0, -.4, 40, -7, 25), C(0, -.4, 33, -3, 22)], p: [ph(1, h1)] },
  '7.1': { c: [C(.6, 1.6, 38, 32, 62), C(-.3, 1.2, 36, 22, 60)], p: [ph(1, h1)], g: [tag(G.me1, YE, .1, 540, 1440, 46), tag('Xiaomi', YE, at('7.1', 7, 'xiaomi'), 250, 1600, 42), tag('Redmi', YE, at('7.1', 7, 'redmi'), 540, 1600, 42), tag('Poco', YE, at('7.1', 7, 'poco'), 820, 1600, 42)] },
  '7.2': { c: [C(0, -.5, 38, 3, 24), C(0, -.5, 34, 0, 22)], p: [ph(1, () => ['set', {}])], g: [crumb([L.set])] },
  '8.1': { c: [C(0, -.5, 34, 0, 22), C(0, -.7, 32, 0, 20)], p: [ph(1, pick('set', 9, u => ({ scroll: 330 * ease(u * 2) }), .62))], g: [crumb([L.set, L.addS])], cat: 1.2, tapAt: .8 },
  '8.2': { c: [C(.1, .3, 31, -12, 26, -3), C(0, -.2, 28, -7, 24, -3)], p: [ph(1, pick('add', 3, {}, .35))], g: [crumb([L.set, L.addS, L.spec])], cat: .3, tapAt: .65 },
  '9.1': { c: [C(0, -.4, 35, 0, 22), C(0, -.3, 33, 0, 21)], p: [ph(1, () => ['spec', {}])] },
  '9.2': { c: [C(0, -.3, 33, 1, 21), C(0, -.6, 31, 3, 23)], p: [ph(1, u => u < .5 ? pick('spec', 1, {}, .02)(u) : ['esp', { tap: clamp(1 - Math.abs(u - .85) * 6) }])], g: [tag(L.s2 + ' ✓', PK)], tapAt: .3 },
  '10.1': { c: [C(0, .3, 36, 26, 46), C(.2, .4, 33, 18, 42)], p: [ph(1, u => ['set', { scroll: 160 * ease(u) }])], g: [tag(G.nom, YE, .4, 470, 1640), { mark: '?', col: YE, x: 870, y: 1560, at: .7 }] },
  '10.2': { c: [C(0, 1.4, 27, 0, 20), C(0, 1.8, 25, 0, 18)], p: [ph(1, (u, t) => ['find', { text: '', cur: (t * 2.5 | 0) % 2 === 0, res: 0 }])] },
  '10.3': { c: [C(0, 1.6, 26, 0, 18), C(0, 1.2, 26, 0, 18)], p: [ph(1, (u, t) => ['find', { text: L.q[0].slice(0, Math.ceil(t * 16)), cur: 1, res: clamp(t * 5 - .8) }])], g: [tag(L.qt[0], WHT, .1, 540, 1540, 42)], keys: 4 },
  '10.4': { c: [C(0, -.5, 34, -4, 22), C(0, -.5, 33, -2, 22)], p: [ph(1, () => ['find', { text: L.q[1], res: 1, sel: 0 }])], g: [tag(L.qt[0], WHT, -1, 540, 1540, 42), tag(L.qt[1], PK, .1, 540, 1632, 42)] },
  '10.5': { c: [C(0, -.5, 33, -2, 22), C(0, -.5, 32, 2, 22)], p: [ph(1, () => ['find', { text: L.q[2], res: 1, sel: 1 }])], g: [tag(L.qt[0], WHT, -1, 540, 1540, 42), tag(L.qt[1], PK, -1, 540, 1632, 42), tag(L.qt[2], '#a99bff', .25, 540, 1724, 42)] },
  '11.1': { c: [C(.4, .8, 36, 20, 52), C(0, .8, 34, 12, 48)], p: [ph(1, () => ['setO', {}])], g: [tag(G.me2, GR, .1, 540, 1620, 46), tag('Oppo', GR, at('11.1', 11, 'oppo'), 390, 1740, 42), tag('realme', GR, at('11.1', 11, 'realme'), 690, 1740, 42)] },
  '11.2': { c: [C(0, 0, 33, 12, 25, 2), C(0, -.3, 30, 7, 22, 2)], p: [ph(1, pick('setO', 6, {}, .45))], g: [crumb([L.set, L.sec])], cat: .7, tapAt: .75 },
  '11.3': { c: [C(0, -.5, 34, 0, 20), C(0, -.8, 32, 0, 20)], p: [ph(1, u => ['sec', { scroll: 230 * ease(u * 1.2) }])], g: [{ mark: '↓', col: GR, x: 880, y: 1690, at: .2, bob: 1 }] },
  '11.4': { c: [C(.1, -.2, 31, -10, 24, -3), C(0, -.6, 28, -6, 22, -2)], p: [ph(1, pick('sec', 8, { scroll: 230 }, .3))], g: [tag(L.clo + ' ✓', PK, .7)], tapAt: .6 },
  '12.1': { c: [C(0, -.4, 36, -3, 22), C(0, -.4, 33, 0, 21)], p: [ph(1, u => ['clone', { p: ease(u * 1.05) }])] },
  '12.2': { c: [C(.1, 1, 28, 12, 28, 3), C(0, .2, 26, 8, 25, 3)], p: [ph(1, u => ['lock', { pat: 'Z', p: 1.35 * u, sub: L.clo, head: L.newp }])], g: [tag(G.diff, PK, .7)], tick: 6 },
  '12.3': { c: [C(0, -.4, 36, 0, 24), C(0, -.4, 34, -2, 22)], p: [ph(1, u => ['clone', { done: u + .05 }])], g: [tag(G.pret, GR, .25)], ding: .1 },
  '13.1': { c: [C(0, 0, 50, 26, 44), C(0, 0, 48, 12, 40)], p: two(h1, h2, 3.8), wall: u => out(u * 2.2), g: [tag(G.sy[0], BL, .5, 300, 1700), tag(G.sy[1], PK, .75, 780, 1700)] },
  '13.2': { c: [C(0, -.6, 48, 3, 26), C(0, -.6, 46, 0, 24)], p: two(lk('L', 0, 1.6), lk('Z', -.25, 1.4), 3.8), wall: () => 1, g: [tag(G.co[0], BL, .8, 300, 1700), tag(G.co[1], PK, 1.05, 780, 1700)], tick: 5 },
  '14.1': { c: [C(2.4, .6, 32, -4, 26), C(3.4, -.2, 31, -16, 34)], p: two(h1, u => ['lock', { pat: 'X', p: u * 1.9 }], 3.8), red: u => u > .53 ? 1 : 0, sh: [13, 8], g: [{ mark: '!', col: YE, x: 540, y: 1560, at: .05, end: .95 }, tag(G.oub, RED, 1.7)], tick: 3, buzz: .53 },
  '14.2': { c: [C(-2.6, -.2, 34, 4, 26), C(-3, -.8, 31, 0, 22)], p: two((u) => ['del', { p: u * 1.4 - .1, tap: clamp(1 - Math.abs(u - .85) * 8) }], lk('X', 2, 2), 3.8), red: () => 1, g: [tag(G.sup, RED, .9, 540, 1730)], tapAt: .85 },
  '14.3': { c: [C(0, -.6, 49, 0, 26), C(0, -.6, 45, 3, 25)], p: two(() => ['del', { gone: 1 }], u => ['photos', { k: 2, fall: u + .02 }], 3.6), red: () => 1, g: [tag(G.eff, RED, .5)] },
  '15.1': { c: [C(.1, .2, 33, 14, 26, 3), C(0, -.8, 29, 9, 23, 2)], p: [ph(1, u => ['share', { p: u * 1.6, sel: 0, sa: u - .45 }])], tapAt: .55 },
  '15.2': { c: [C(-.1, -.6, 30, 11, 24, 3), C(0, -1.4, 27, 7, 22, 2)], p: [ph(1, u => ['share', { p: 1, sel: 1, sa: u - .15 }])], tapAt: .3 },
  '16.1': { c: [C(0, -.8, 46, -6, 28), C(0, -.8, 43, 4, 26)], p: two(h1, h2), g: [tag(G.two, WHT, .5, 540, 1700, 54)] },
  '16.2': { c: [C(0, -.4, 37, 14, 40), C(0, -.4, 34, 8, 36)], p: [ph(1, h1)], merge: 1, g: [tag(G.one, GR, .5, 540, 1700, 50)], ding: .45 },
  '17.1': { c: [C(.1, .4, 32, 10, 24, 2), C(0, -.5, 30, 0, 20)], p: [ph(1, (u) => ['com', u < .62 ? { text: L.want.slice(0, Math.ceil(clamp((u - .05) / .42) * L.want.length)), tap: clamp(1 - Math.abs(u - .58) * 14) } : { sent: (u - .62) * 1.6 }])], keys: 9, tapAt: .6 },
  '17.2': { c: [C(0, 0, 35, 16, 40), C(0, 1.2, 46, 30, 60)], p: [ph(1, () => ['com', { sent: 1 }])] }
};
const tl = order.map((id, i) => ({ id, t0: i ? bt[id] - .06 : 0, t1: i < order.length - 1 ? bt[order[i + 1]] - .06 : tm.dur, ...shots[id] }));
// ---------- sous-titres mot à mot ----------
const groups = []; { let g = null; tm.words.forEach((w, i) => { const first = !i || tm.words[i - 1].l !== w.l; let s = w.w.replace(/[.,:!?»«„“]/g, '').trim(); if ((first || /[?!]/.test(tm.words[i - 1].w)) && s !== 'Achtung') s = s[0].toLowerCase() + s.slice(1); const len = g ? g.w.reduce((a, b) => a + b.s.length + 1, 0) : 0; if (!g || first || g.brk || g.w.length >= 4 || len + s.length > 24) groups.push(g = { w: [], t: w.t }); g.w.push({ s, t: w.t }); g.brk = /[.,:!?»“]$/.test(w.w); }); }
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
  const az = m('az') * rad, pol = m('pol') * rad, duo = sh.p.length > 1 && !/^(5|14\.[12])/.test(sh.id), d = m('d') * (duo ? 1.16 : 1.05), x = m('x'), y = m('y') + (duo ? .5 : .95);
  cam.position.set(x + Math.sin(az) * Math.sin(pol) * d, y - Math.cos(az) * Math.sin(pol) * d, Math.cos(pol) * d); const ro = az + m('roll') * rad; cam.up.set(-Math.sin(ro), Math.cos(ro), 0); cam.lookAt(x, y, 0);
  P[1].visible = P[2].visible = false; const red = sh.red ? sh.red(u) : 0;
  for (const p of sh.p) { const g = P[p.k]; g.visible = true; g.position.set(p.x, p.y, 0); drawScreen(g.cx, L, ...p.f(u, lt)); g.tex.needsUpdate = true; }
  if (sh.merge) { const e = ease(lt / .45); if (e < 1) { P[2].visible = true; P[2].position.set(6.6 * (1 - e), 0, .7 * Math.sin(e * Math.PI) - e * .9); drawScreen(P[2].cx, L, 'home2'); P[2].tex.needsUpdate = true; } }
  P[2].metal.color.set(red ? '#ff5b60' : '#ff6fb1'); P[2].metal.emissive.set(red ? '#ff2a30' : '#ff4f9c'); P[2].glow.material.color.set(red ? '#ff7a55' : '#fff');
  shine.visible = !!sh.sh; if (sh.sh) { shine.position.x = sh.sh[0] - u * 3; shine.position.y = sh.sh[1]; }
  wallM.visible = !!sh.wall; if (sh.wall) { const w = sh.wall(u); wallM.scale.z = Math.max(.01, w); wallM.position.set(0, 0, 2.1 * w); }
  R.render(S, cam); o2.setTransform(1, 0, 0, 1, 0, 0); o2.globalAlpha = 1; o2.drawImage(R.domElement, 0, 0);
  let g = o2.createLinearGradient(0, 0, 0, 640); g.addColorStop(0, 'rgba(1,8,38,.88)'); g.addColorStop(.5, 'rgba(1,8,38,.5)'); g.addColorStop(1, 'rgba(1,8,38,0)'); o2.fillStyle = g; o2.fillRect(0, 0, VW, 640);
  tags(sh, lt); caption(t);
}
window.frame = (t) => { draw(t); return O.toDataURL('image/jpeg', .95).slice(23); };
window.info = { dur: tm.dur, shots: tl.map(s => [s.id, s.t0, s.t1]) };
window.sfx = tl.flatMap((s, i) => { const e = [], D = s.t1 - s.t0, a = (k, t) => e.push([k, +(s.t0 + t).toFixed(3)]); if (i && (s.id.endsWith('.1') || s.q)) a('whoosh', 0); (s.g || []).forEach(g => { if (g.crumb) a('pop', s.cat ?? .1); else if (g.at >= 0 && g.at < D) a('pop', g.at); }); if (s.tapAt) a('tap', s.tapAt * D); for (let j = 0; j < (s.tick || 0); j++) a('tick', D * (.08 + .75 * j / s.tick)); for (let j = 0; j < (s.keys || 0); j++) a('key', D * (.06 + .42 * j / s.keys)); if (s.ding) a('ding', s.ding); if (s.buzz) a('buzz', s.buzz * D); return e; });
window.ready = true;
