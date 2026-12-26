// Habillage transparent posé sur les plans filmés : sous-titres, démonstrations, appel à l'action
const tm = await (await fetch('audio/timing_fr.json')).json(), W = 1080, H = 1920, YE = '#ffc23d', GR = '#45e08a', BL = '#2f7bff';
for (const w of [500, 600, 700, 800]) await document.fonts.load(`${w} 40px Inter`);
const O = Object.assign(document.createElement('canvas'), { width: W, height: H }), c = O.getContext('2d'); document.body.append(O);
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), out = x => 1 - (1 - cl(x)) ** 3, ease = x => { x = cl(x); return x * x * (3 - 2 * x); };
const F = (w, s) => `${w} ${s}px Inter`, rr = (x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
const T = (s, x, y, f, q, al = 'left') => { c.font = f; c.fillStyle = q; c.textAlign = al; c.fillText(s, x, y); };
const order = tm.beats.map(b => b[0]), bt = Object.fromEntries(tm.beats), st = id => id === '1.1' ? 0 : bt[id] - .06, en = id => { const i = order.indexOf(id); return i < order.length - 1 ? st(order[i + 1]) : tm.dur; };
// sous-titres
const G = []; { let g; tm.words.forEach((w, i) => { const p = tm.words[i - 1], first = !i || p.l !== w.l; let s = w.w.replace(/[.,:!?]/g, '').trim(); if (first && !/^iPhone/.test(s)) s = s[0].toLowerCase() + s.slice(1); const len = g ? g.w.reduce((a, b) => a + b.s.length + 1, 0) : 0; if (!g || first || g.brk || g.w.length >= 4 || len + s.length > 22) G.push(g = { w: [], t: w.t }); g.w.push({ s, t: w.t }); g.brk = /[.,:!?]$/.test(w.w); }); }
function caption(t) {
  const i = G.findIndex((g, j) => t < (G[j + 1]?.t ?? 1e9) - .04), g = G[i]; if (!g || t < g.t - .04) return; const n = g.w.filter(w => w.t - .04 <= t).length - 1;
  let fs = 78; const ms = s => (c.font = F(800, fs), c.measureText(s).width), tot = () => g.w.reduce((a, w) => a + ms(w.s) + 24, -24); if (tot() > 940) fs *= 940 / tot(); let x = (W - tot()) / 2; const y = 1390;
  g.w.forEach((w, j) => { if (j > n) return; const a = j < n ? 1 : out((t - w.t + .04) / .12), wd = ms(w.s); c.save(); c.globalAlpha = a; c.translate(0, (1 - a) * 16); if (j === n) { c.fillStyle = YE; rr(x - 14, y - fs * .92, wd + 28, fs * 1.24, 16); c.fill(); T(w.s, x, y, F(800, fs), '#10131a'); } else { c.lineJoin = 'round'; c.lineWidth = 14; c.strokeStyle = 'rgba(0,0,0,.75)'; c.font = F(800, fs); c.textAlign = 'left'; c.strokeText(w.s, x, y); T(w.s, x, y, F(800, fs), '#fff'); } c.restore(); x += wd + 24; });
}
const pop = (a, x, y, f) => { if (a <= 0) return; const s = .75 + .25 * out(a) + .06 * Math.sin(cl(a) * Math.PI); c.save(); c.globalAlpha = cl(a * 1.6); c.translate(x, y); c.scale(s, s); f(); c.restore(); };
const pill = (s, x, y, size, bg, fg, a) => pop(a, x, y, () => { c.font = F(800, size); const w = c.measureText(s).width + size * 1.3; c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 24; c.fillStyle = bg; rr(-w / 2, -size * .95, w, size * 1.9, size * .95); c.fill(); c.shadowBlur = 0; T(s, 0, size * .36, F(800, size), fg, 'center'); });
const card = (a, h, f, x = 540, y = 210) => pop(a, x, y + h / 2, () => { c.translate(-440, -h / 2); c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 40; c.fillStyle = 'rgba(17,20,28,.95)'; rr(0, 0, 880, h, 44); c.fill(); c.shadowBlur = 0; c.save(); f(); c.restore(); });
const finger = (x, y, a = 1) => { c.save(); c.globalAlpha *= a; c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.arc(x, y, 52, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, 27, 0, 7); c.fill(); c.restore(); };
const os = (n, a) => pill(n, 540, 160, 42, n === 'iPhone' ? '#fff' : '#3ddc84', '#10131a', a);
function space(t) { // curseur qui glisse avec la barre d'espace
  const a = (t - st('2.3')) / .25, g = st('2.4') + .1, e = en('2.5'), p = ease((t - g) / 1.3), fix = t > g + 1.7; if (t > e) return;
  card(a, 470, () => {
    c.fillStyle = '#262b38'; rr(40, 40, 800, 110, 55); c.fill(); const s = fix ? 'On se voit demain ?' : 'On se voit demin ?', x0 = 90; T(s, x0, 112, F(600, 50), '#fff'); c.font = F(600, 50); const k = s.length + (13 - s.length) * p, i = Math.floor(k), mw = q => c.measureText(s.slice(0, q)).width, cx = x0 + (fix ? mw(15) : mw(i) + (mw(i + 1) - mw(i)) * (k - i)); if (!fix) { c.fillStyle = 'rgba(255,90,95,.9)'; c.fillRect(x0 + mw(11), 126, mw(16) - mw(11), 5); } c.fillStyle = YE; c.fillRect(cx - 3, 58, 6, 74);
    ['azertyuiop', 'qsdfghjklm'].forEach((r, j) => [...r].forEach((q, i) => { c.fillStyle = '#2b3040'; rr(42 + i * 80, 180 + j * 82, 72, 70, 12); c.fill(); if (t < st('2.3') + .5) T(q, 78 + i * 80, 228 + j * 82, F(600, 36), '#fff', 'center'); }));
    c.fillStyle = BL; rr(170, 346, 540, 86, 16); c.fill(); T(t < g ? 'espace' : '‹   glisse   ›', 440, 402, F(700, 38), '#fff', 'center'); finger(600 - 260 * p, 390, cl((t - st('2.3') - .4) * 5));
  });
  if (fix) pill('corrigé ✓', 540, 760, 50, GR, '#10131a', (t - g - 1.7) / .25);
}
function photo(t) { // texte sélectionné dans une photo
  const a = (t - st('3.4')) / .25, s5 = st('3.5'), s6 = st('3.6'), p = ease((t - st('3.4') - .7) / 1.2), lens = t >= s5 && t < s6; if (t > en('3.6')) return; if (t < s6) os(t < s5 ? 'iPhone' : 'Android', (t - (t < s5 ? st('3.4') : s5)) / .22);
  card(a, 430, () => {
    c.fillStyle = '#efe9dc'; rr(40, 36, 800, 300, 24); c.fill(); const L = ['RECETTE DU GÂTEAU', '200 g de farine, 3 œufs,', '100 g de sucre, 80 g de beurre,', '30 minutes au four à 180 °C'], q = t < s5 ? p : lens ? ease((t - s5 - .9) / 1.2) : 1;
    L.forEach((s, i) => { const y = 100 + i * 64, f = F(i ? 600 : 800, i ? 42 : 46); c.font = f; const w = c.measureText(s).width, r = cl(q * 4 - i); if (r) { c.fillStyle = lens ? 'rgba(61,220,132,.55)' : 'rgba(47,123,255,.42)'; c.fillRect(66, y - 44, (w + 12) * r, 58); } T(s, 72, y, f, '#23262e'); });
    T(t < s5 ? 'Reste appuyé sur le texte' : lens ? 'Google Lens  ›  Texte' : 'Texte copié', 440, 394, F(700, 38), '#fff', 'center'); if (t < s5) finger(180 + 400 * p, 90 + 200 * p, cl((t - st('3.4') - .3) * 5)); else if (lens) { const u = ease((t - s5 - .3) / 1); if (u < 1) { c.fillStyle = GR; c.fillRect(40, 40 + 290 * u, 800, 6); } }
  }, 540, 250);
  if (t >= s6) pill('Copié ✓', 540, 790, 56, GR, '#10131a', (t - s6) / .25);
}
function flash(t) {
  const s3 = st('4.3'), s4 = st('4.4'), s5 = st('4.5'), s6 = st('4.6'); if (t < s3) return;
  if (t < s6) card((t - s3) / .25, 430, () => { [['Réglages', s3], ['Accessibilité', s4], ['Alertes par flash', s5]].forEach(([s, at], i) => { const y = 36 + i * 124, on = t >= at, r = out((t - at) / .3); c.globalAlpha = on ? 1 : .35; c.fillStyle = '#262b38'; rr(40, y, 800, 108, 30); c.fill(); if (on) { c.save(); c.globalAlpha = r * (i === 2 || t < [s4, s5][i] ? 1 : .35); c.fillStyle = '#1f5fe0'; c.fill(); c.restore(); } T(`${i + 1}`, 92, y + 70, F(800, 42), YE, 'center'); T(s, 150, y + 70, F(700, 44), '#fff'); if (i < 2) T('›', 790, y + 72, F(600, 52), '#c4ccda', 'center'); else { const k = ease((t - s5 - .9) / .25); c.fillStyle = k > .5 ? GR : '#515a6b'; rr(690, y + 26, 112, 58, 29); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(719 + 54 * k, y + 55, 23, 0, 7); c.fill(); } c.globalAlpha = 1; }); });
  else { // éclats doux, moins de 2 par seconde
    const q = t - s6 - .25, u = q < 0 ? 0 : Math.max(0, Math.sin(q * Math.PI * 2 * 1.4)) ** 1.5, [x, y] = window.LED(t - s6); if (u > 0) { c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(x, y, 0, x, y, 420); g.addColorStop(0, `rgba(255,255,255,${u})`); g.addColorStop(.12, `rgba(255,250,225,${.8 * u})`); g.addColorStop(1, 'rgba(255,240,200,0)'); c.fillStyle = g; c.fillRect(x - 420, y - 420, 840, 840); c.restore(); } pill('Appel entrant', 540, 250, 54, '#fff', '#10131a', (t - s6 - .15) / .25);
  }
}
// position relevée du flash dans le plan 41174, tous les tiers de seconde
const LK = [[528, 730], [512, 728], [520, 728], [512, 732], [400, 748], [448, 824], [456, 848], [456, 832], [456, 832], [456, 832]];
window.LED = l => { const k = cl(l * 3, 0, 8.99), i = Math.floor(k), f = k - i; return [0, 1].map(j => LK[i][j] * (1 - f) + LK[i + 1][j] * f); };
const bubble = (s, x, y, a, me) => pop(a, x, y, () => { c.font = F(700, 42); const w = c.measureText(s).width + 70; c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 24; c.fillStyle = me ? BL : '#fff'; rr(-w / 2, -46, w, 92, 46); c.fill(); c.shadowBlur = 0; T(s, 0, 15, F(700, 42), me ? '#fff' : '#10131a', 'center'); });
const heart = (s, q) => { c.save(); c.scale(s, s); c.fillStyle = q; c.beginPath(); c.moveTo(-15, -20); c.lineTo(15, -20); c.lineTo(15, 22); c.lineTo(0, 9); c.lineTo(-15, 22); c.closePath(); c.fill(); c.restore(); };
function cta(t) {
  const [a, b, d, e, f] = ['5.1', '5.2', '5.3', '5.4', '5.5'].map(st); if (t < a) return; const V = [['1', 'Curseur'], ['2', 'Copier un texte'], ['3', 'Alertes flash']];
  if (t < b) V.forEach(([n, s], i) => pill(`${n} · ${s}`, 540, 240 + i * 122, 50, i === 1 ? YE : '#fff', '#10131a', (t - a - .1 - i * .22) / .22));
  else if (t < d) { bubble('Je connaissais la 1 !', 380, 250, (t - b) / .2); bubble('La 3 est incroyable', 670, 370, (t - b - .3) / .2, 1); bubble('Et toi ?', 300, 490, (t - b - .65) / .2); }
  else if (t < f) { const two = t >= e; pop((t - d) / .22, 390, 300, () => { c.fillStyle = 'rgba(17,20,28,.92)'; c.beginPath(); c.arc(0, 0, 105, 0, 7); c.fill(); heart(2.3, t > d + .45 ? YE : '#fff'); T('Enregistrer', 0, 158, F(800, 42), '#fff', 'center'); }); pop((t - d - .15) / .22, 690, 300, () => { c.fillStyle = two ? BL : 'rgba(17,20,28,.92)'; c.beginPath(); c.arc(0, 0, 105, 0, 7); c.fill(); c.fillStyle = '#fff'; c.scale(2.3, 2.3); c.beginPath(); c.moveTo(26, -2); c.lineTo(3, -22); c.lineTo(3, -10); c.quadraticCurveTo(-20, -8, -23, 18); c.quadraticCurveTo(-13, 5, 3, 6); c.lineTo(3, 18); c.closePath(); c.fill(); c.scale(1 / 2.3, 1 / 2.3); T('Partager', 0, 158, F(800, 42), '#fff', 'center'); }); }
  else card((t - f) / .25, 300, () => { const g = c.createLinearGradient(50, 50, 210, 250); g.addColorStop(0, '#5f8dff'); g.addColorStop(1, '#ff6fb5'); c.fillStyle = g; c.beginPath(); c.arc(130, 150, 82, 0, 7); c.fill(); T('L', 130, 180, F(800, 84), '#fff', 'center'); T('Labogenietuto', 240, 112, F(800, 54), '#fff'); const on = t > f + 1.1, s = 1 + .04 * Math.sin((t - f) * 9) * !on; c.translate(520, 200); c.scale(s, s); c.fillStyle = on ? '#3a4152' : '#fe2c55'; rr(-280, -48, 560, 96, 26); c.fill(); T(on ? 'Abonné(e) ✓' : 'S\'abonner', 0, 17, F(800, 46), '#fff', 'center'); if (!on) finger(150, 12, cl((t - f - .7) * 5)); }, 540, 210);
}
function head(t) {
  if (t < st('2.1')) { const b = st('1.2'); if (t < b) { pill('iPhone', 330, 260, 60, '#fff', '#10131a', (t + .1) / .2); pill('Android', 750, 260, 60, '#3ddc84', '#10131a', (t - .35) / .2); } else pill('3 ASTUCES', 540, 270, 96, YE, '#10131a', (t - b - .5) / .25); }
  [['2.1', 'ASTUCE 1'], ['3.1', 'ASTUCE 2'], ['4.1', 'ASTUCE 3']].forEach(([i, s]) => { if (t >= st(i) && t < en(i)) pill(s, 540, 270, 96, YE, '#10131a', (t - st(i) - .05) / .22); });
  if (t >= st('2.2') && t < st('2.3')) pill('demin → demain', 540, 260, 58, '#fff', '#10131a', (t - st('2.2') - .3) / .22);
  if (t >= st('4.2') && t < st('4.3')) pill('3 appels manqués', 540, 260, 58, '#fe2c55', '#fff', (t - st('4.2') - .2) / .22);
  if (t >= st('3.3') && t < st('3.4')) { const u = t - st('3.3') - .35; if (u > 0 && u < .35) { c.fillStyle = `rgba(255,255,255,${.75 * (1 - u / .35)})`; c.fillRect(0, 0, W, H); } }
}
window.frame = t => { c.clearRect(0, 0, W, H); const g = c.createLinearGradient(0, 1150, 0, 1920); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.6)'); c.fillStyle = g; c.fillRect(0, 1150, W, 770); head(t); if (t >= st('2.3')) space(t); if (t >= st('3.4')) photo(t); if (t < st('5.1')) flash(t); cta(t); caption(t); return O.toDataURL('image/png').slice(22); };
window.info = { dur: tm.dur };
const S = [], ad = (k, id, d = 0) => S.push([k, +(st(id) + d).toFixed(3)]); order.slice(1).forEach(i => i.endsWith('.1') && ad('whoosh', i)); ['2.1', '3.1', '4.1', '1.2', '2.3', '3.4', '3.5', '4.3', '4.4', '4.5', '5.1', '5.2', '5.3', '5.4', '5.5'].forEach(i => ad('pop', i, i === '1.2' ? .5 : .05)); ad('ding', '3.6', .05); ad('ding', '2.4', 1.8); ad('tap', '3.3', .35); ad('tap', '4.5', .9); ad('tap', '5.5', 1.1); ad('buzz', '4.1', .3); ad('buzz', '4.6', .2); ad('buzz', '4.6', 1.6); for (let i = 0; i < 6; i++) ad('tick', '2.4', .2 + i * .2);
window.sfx = S; window.ready = true;
