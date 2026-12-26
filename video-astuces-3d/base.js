// Écrans du téléphone, dessinés en canvas 2D (repère 540 x 1170)
export const W = 540, H = 1170;
export const CY = '#7fd0ea', PK = '#ff86bd', RED = '#ff5a5f', GR = '#45e08a', YE = '#ffc23d';
export const F = (w, s) => `${w} ${s}px Inter`;
export const T = {
  fr: {
    date: 'lundi 21 décembre', draw: 'Dessinez votre schéma', ok: 'Déverrouillé', bad: 'Schéma incorrect',
    s1: 'Espace principal', s2: 'Deuxième espace', newp: 'Nouveau schéma pour le 2e système',
    apps1: ['Mail', 'Agenda', 'Docs', 'Tableur', 'Visio', 'Notes', 'Travail', 'Photos', 'Messages', 'Cartes', 'Appareil', 'Réglages'],
    apps2: ['Musique', 'Jeux', 'Vidéos', 'Photos', 'Messages', 'Favoris', 'Météo', 'Sport', 'Notes', 'Cartes', 'Appareil', 'Réglages'],
    photos: 'Photos', comptes: 'Comptes',
    acc1: [['P', 'Compte pro', 'messagerie du travail'], ['É', 'Équipe', 'discussions de groupe'], ['A', 'Agenda pro', 'réunions']],
    acc2: [['M', 'Compte perso', 'ta messagerie'], ['J', 'Jeux', 'profil joueur'], ['F', 'Famille', 'photos partagées']],
    set: 'Paramètres',
    setX: ['Wi-Fi', 'Bluetooth', 'Réseau mobile', 'Écran', 'Son et vibration', 'Notifications', "Fond d'écran", 'Batterie', 'Mots de passe et sécurité', 'Paramètres supplémentaires', 'Comptes'],
    add: 'Paramètres supplémentaires', addS: 'Param. supplémentaires', addL: ['Date et heure', 'Langues et saisie', 'Accessibilité', 'Fonctionnalités spéciales', 'Sauvegarde', 'Options pour les développeurs'],
    spec: 'Fonctionnalités spéciales', specL: [['Applications doubles'], ['Deuxième espace', 'Un autre téléphone dans le tien'], ['Mode une main'], ['Bouton flottant']],
    esp: 'Un espace séparé : applis, photos, comptes et code de déverrouillage différents.', act: 'Activer le deuxième espace',
    find: 'Rechercher', res: 'RÉSULTATS', qt: ['clone', 'deuxième espace', 'espace privé'], q: ['clone', 'deuxième espace', 'espace privé'],
    resL: [['Deuxième espace', 'Fonctionnalités spéciales'], ['Espace privé', 'Sécurité et confidentialité'], ['Applications clonées', 'Applications']],
    setO: ['Wi-Fi', 'Bluetooth', 'Affichage et luminosité', 'Son et vibration', 'Notifications', 'Batterie', 'Sécurité et confidentialité', 'Applications'],
    sec: 'Sécurité et confidentialité', secL: [['Mot de passe'], ['Empreinte digitale'], ["Gestionnaire d'autorisations"], ["Verrouillage d'applications"], ['Dossier caché'], ['Localisation'], ['Coffre-fort'], ['Urgence SOS'], ['Cloneur de système', 'Créer un 2e système']],
    clo: 'Cloneur de système', cloT: 'Crée un deuxième système avec ses propres applis, données et code.', prog: 'Création en cours…', done: 'Le deuxième système est prêt. Dessine le schéma 2 pour y entrer.',
    espL: ['Déverrouillage', 'Transférer des fichiers', 'Supprimer le deuxième espace'], del: 'Supprimer ?', delT: 'Toutes les données du deuxième espace seront effacées. Tu pourras en recréer un.', delB: 'Supprimer', deling: 'Suppression…',
    send: 'Envoyer à', vid: 'Astuce téléphone', vidS: 'Deux téléphones dans un seul', ppl: ['Meilleur ami', 'Famille', 'Groupe', 'Plus'],
    com: 'Commentaires', coms: ['Trop utile, merci', 'Je savais pas du tout', 'Ça marche sur le mien'], who: 'membre', now: "toi · à l'instant", want: "j'en veux plus", addc: 'Ajouter un commentaire…',
    tag: { m1: 'schéma 1', p1: 'téléphone 1', m2: 'schéma 2', p2: 'téléphone 2', a: ['autres applis', 'autres photos', 'autres comptes'], w: 'travail', v: 'vie perso', me1: 'MÉTHODE 1', me2: 'MÉTHODE 2', nom: 'le nom change ?', sy: ['système 1', 'système 2'], co: ['code 1', 'code 2'], diff: 'schéma différent', pret: 'prêt ✓', oub: 'code oublié ?', sup: 'supprimer → recréer', eff: 'données effacées', two: '2 téléphones', one: '1 seul appareil' }
  },
  de: {
    date: 'Montag, 21. Dezember', draw: 'Muster zeichnen', ok: 'Entsperrt', bad: 'Falsches Muster',
    s1: 'Hauptbereich', s2: 'Second Space', newp: 'Neues Muster für System 2',
    apps1: ['Mail', 'Kalender', 'Docs', 'Tabellen', 'Meeting', 'Notizen', 'Arbeit', 'Fotos', 'Chats', 'Karten', 'Kamera', 'Einstell.'],
    apps2: ['Musik', 'Spiele', 'Videos', 'Fotos', 'Chats', 'Favoriten', 'Wetter', 'Sport', 'Notizen', 'Karten', 'Kamera', 'Einstell.'],
    photos: 'Fotos', comptes: 'Konten',
    acc1: [['A', 'Arbeitskonto', 'berufliche Mails'], ['T', 'Team', 'Gruppenchats'], ['K', 'Kalender', 'Meetings']],
    acc2: [['P', 'Privatkonto', 'deine Nachrichten'], ['S', 'Spiele', 'Spielerprofil'], ['F', 'Familie', 'geteilte Fotos']],
    set: 'Einstellungen',
    setX: ['WLAN', 'Bluetooth', 'Mobiles Netz', 'Display', 'Ton und Vibration', 'Benachrichtigungen', 'Hintergrund', 'Akku', 'Passwörter & Sicherheit', 'Weitere Einstellungen', 'Konten'],
    add: 'Weitere Einstellungen', addS: 'Weitere Einstellungen', addL: ['Datum und Uhrzeit', 'Sprachen und Eingabe', 'Bedienungshilfen', 'Besondere Funktionen', 'Sicherung', 'Entwickleroptionen'],
    spec: 'Besondere Funktionen', specL: [['Duale Apps'], ['Second Space', 'Ein zweites Handy in deinem'], ['Einhandmodus'], ['Schwebende Taste']],
    esp: 'Ein getrennter Bereich: eigene Apps, Fotos, Konten und eigener Entsperrcode.', act: 'Second Space aktivieren',
    find: 'Suchen', res: 'ERGEBNISSE', qt: ['Klon', 'Second Space', 'Privater Bereich'], q: ['klon', 'second space', 'privater bereich'],
    resL: [['Second Space', 'Besondere Funktionen'], ['Privater Bereich', 'Sicherheit und Datenschutz'], ['Geklonte Apps', 'Apps']],
    setO: ['WLAN', 'Bluetooth', 'Anzeige und Helligkeit', 'Ton und Vibration', 'Benachrichtigungen', 'Akku', 'Sicherheit und Datenschutz', 'Apps'],
    sec: 'Sicherheit und Datenschutz', secL: [['Passwort'], ['Fingerabdruck'], ['Berechtigungen'], ['App-Sperre'], ['Versteckter Ordner'], ['Standort'], ['Privater Safe'], ['Notfall-SOS'], ['Systemkloner', 'Zweites System erstellen']],
    clo: 'Systemkloner', cloT: 'Erstellt ein zweites System mit eigenen Apps, Daten und Code.', prog: 'Wird erstellt…', done: 'Das zweite System ist bereit. Zeichne Muster 2, um es zu öffnen.',
    espL: ['Entsperrung', 'Dateien übertragen', 'Second Space löschen'], del: 'Löschen?', delT: 'Alle Daten im Second Space werden gelöscht. Du kannst danach einen neuen erstellen.', delB: 'Löschen', deling: 'Wird gelöscht…',
    send: 'Senden an', vid: 'Handy-Trick', vidS: 'Zwei Handys in einem', ppl: ['Bester Freund', 'Familie', 'Gruppe', 'Mehr'],
    com: 'Kommentare', coms: ['Mega nützlich, danke', 'Wusste ich gar nicht', 'Klappt bei mir'], who: 'Mitglied', now: 'du · gerade eben', want: 'will mehr', addc: 'Kommentar hinzufügen…',
    tag: { m1: 'Muster 1', p1: 'Handy 1', m2: 'Muster 2', p2: 'Handy 2', a: ['andere Apps', 'andere Fotos', 'andere Konten'], w: 'Arbeit', v: 'Privatleben', me1: 'METHODE 1', me2: 'METHODE 2', nom: 'anderer Name?', sy: ['System 1', 'System 2'], co: ['Code 1', 'Code 2'], diff: 'anderes Muster', pret: 'fertig ✓', oub: 'Code vergessen?', sup: 'löschen → neu erstellen', eff: 'Daten gelöscht', two: '2 Handys', one: '1 Gerät' }
  }
};
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const ease = x => { x = clamp(x); return x * x * (3 - 2 * x); };
export const out = x => 1 - Math.pow(1 - clamp(x), 3);
export const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
export const txt = (c, s, x, y, f, col, al = 'left') => { c.font = f; c.fillStyle = col; c.textAlign = al; c.fillText(s, x, y); };
export const fitTxt = (c, s, x, y, w, size, col, max, al) => { c.font = F(w, size); const m = c.measureText(s).width; txt(c, s, x, y, F(w, m > max ? size * max / m : size), col, al); };
export const wrap = (c, s, x, y, max, lh) => { let l = ''; for (const w of s.split(' ')) { if (c.measureText(l + w).width > max) { c.fillText(l, x, y); y += lh; l = ''; } l += w + ' '; } c.fillText(l, x, y); return y; };

export const COL = { b: '#1f78d8', r: '#ea4335', b2: '#3b82d6', g: '#1faa53', v: '#6a55d6', y: '#e2b12c', br: '#7a4a35', t: '#1fb5ab', g2: '#3cb14c', gr: '#23a26d', d: '#454b57', s: '#6b7280', p: '#f0145f', v2: '#8250d0', r2: '#f5524c', o: '#f3a06a', m: '#b13cc4', p2: '#ee3377', y2: '#f0ad1a', p3: '#ee5c97', br2: '#9b7b63', o2: '#f47b45' };
// Icônes vectorielles, centrées dans un carré de 48
const I = {
  mail(c) { rr(c, 8, 13, 32, 22, 3); c.stroke(); c.beginPath(); c.moveTo(9, 15); c.lineTo(24, 26); c.lineTo(39, 15); c.stroke(); },
  cal(c) { rr(c, 10, 11, 28, 27, 3); c.stroke(); c.fillRect(10, 11, 28, 8); c.beginPath(); c.moveTo(17, 7); c.lineTo(17, 13); c.moveTo(31, 7); c.lineTo(31, 13); c.stroke(); for (let i = 0; i < 6; i++)c.fillRect(15 + (i % 3) * 7.5, 23 + (i / 3 | 0) * 7, 4, 4); },
  doc(c) { rr(c, 13, 8, 22, 32, 3); c.stroke(); for (let i = 0; i < 3; i++)c.fillRect(18, 18 + i * 6, 12, 2.6); },
  bars(c) { [[12, 14], [20, 22], [28, 17], [36, 28]].forEach(([x, h]) => c.fillRect(x - 3, 38 - h, 6, h)); },
  cam(c) { rr(c, 7, 14, 23, 20, 4); c.stroke(); c.beginPath(); c.moveTo(31, 22); c.lineTo(41, 15); c.lineTo(41, 33); c.lineTo(31, 26); c.fill(); },
  bag(c) { rr(c, 8, 16, 32, 22, 3); c.stroke(); c.strokeRect(18, 10, 12, 6); c.fillRect(8, 25, 32, 3); },
  pic(c) { rr(c, 8, 11, 32, 26, 3); c.stroke(); c.beginPath(); c.moveTo(12, 34); c.lineTo(20, 23); c.lineTo(26, 30); c.lineTo(31, 25); c.lineTo(37, 34); c.fill(); c.beginPath(); c.arc(31, 18, 2.8, 0, 7); c.fill(); },
  chat(c) { c.beginPath(); c.moveTo(9, 11); c.lineTo(39, 11); c.lineTo(39, 32); c.lineTo(21, 32); c.lineTo(13, 39); c.lineTo(13, 32); c.lineTo(9, 32); c.closePath(); c.stroke(); },
  pin(c) { c.beginPath(); c.arc(24, 19, 10.5, Math.PI * .85, Math.PI * .15); c.lineTo(24, 41); c.closePath(); c.stroke(); c.beginPath(); c.arc(24, 19, 3.6, 0, 7); c.fill(); },
  photo(c) { rr(c, 8, 15, 32, 23, 4); c.stroke(); c.fillRect(18, 10, 12, 6); c.beginPath(); c.arc(24, 26, 6, 0, 7); c.stroke(); },
  gear(c) { c.beginPath(); c.arc(24, 24, 9.5, 0, 7); c.stroke(); for (let i = 0; i < 8; i++) { c.save(); c.translate(24, 24); c.rotate(i * Math.PI / 4); c.fillRect(-2.6, -16, 5.2, 6); c.restore(); } c.beginPath(); c.arc(24, 24, 3.5, 0, 7); c.fill(); },
  music(c) { c.beginPath(); c.moveTo(18, 34); c.lineTo(18, 12); c.lineTo(35, 9); c.lineTo(35, 30); c.stroke(); c.beginPath(); c.arc(14.5, 34, 4.5, 0, 7); c.arc(31.5, 30, 4.5, 0, 7); c.fill(); },
  game(c) { rr(c, 6, 15, 36, 19, 9.5); c.stroke(); c.fillRect(13, 23.2, 9, 2.8); c.fillRect(16.1, 20, 2.8, 9); c.beginPath(); c.arc(30, 22, 2, 0, 7); c.arc(34, 27, 2, 0, 7); c.fill(); },
  play(c) { c.beginPath(); c.moveTo(17, 11); c.lineTo(38, 24); c.lineTo(17, 37); c.closePath(); c.fill(); },
  heart(c) { c.beginPath(); c.moveTo(24, 39); c.bezierCurveTo(-2, 21, 14, 4, 24, 16); c.bezierCurveTo(34, 4, 50, 21, 24, 39); c.fill(); },
  sun(c) { c.beginPath(); c.arc(24, 24, 7, 0, 7); c.fill(); for (let i = 0; i < 8; i++) { c.save(); c.translate(24, 24); c.rotate(i * Math.PI / 4); c.fillRect(-1.5, -17, 3, 6); c.restore(); } },
  star(c) { c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 6.5 : 16; c.lineTo(24 + r * Math.cos(a), 25 + r * Math.sin(a)); } c.fill(); },
  phone(c) { c.save(); c.lineWidth = 8; c.lineCap = 'butt'; c.beginPath(); c.moveTo(14, 11); c.bezierCurveTo(13, 25, 23, 35, 37, 34); c.stroke(); c.restore(); c.save(); c.translate(15, 12); c.rotate(-.15); rr(c, -6, -4, 11, 10, 3); c.fill(); c.restore(); c.save(); c.translate(36, 33); c.rotate(.1); rr(c, -5, -6, 10, 11, 3); c.fill(); c.restore(); },
  wifi(c) { for (let i = 1; i < 4; i++) { c.beginPath(); c.arc(24, 35, i * 8, -Math.PI * .75, -Math.PI * .25); c.stroke(); } c.beginPath(); c.arc(24, 34, 3, 0, 7); c.fill(); },
  bt(c) { c.beginPath(); c.moveTo(15, 17); c.lineTo(33, 31); c.lineTo(24, 39); c.lineTo(24, 9); c.lineTo(33, 17); c.lineTo(15, 31); c.stroke(); },
  snd(c) { c.beginPath(); c.moveTo(9, 19); c.lineTo(16, 19); c.lineTo(25, 11); c.lineTo(25, 37); c.lineTo(16, 29); c.lineTo(9, 29); c.fill(); c.beginPath(); c.arc(26, 24, 9, -.9, .9); c.stroke(); },
  bell(c) { c.beginPath(); c.moveTo(11, 33); c.lineTo(37, 33); c.lineTo(33, 27); c.lineTo(33, 20); c.arc(24, 20, 9, 0, Math.PI, true); c.lineTo(15, 27); c.closePath(); c.stroke(); c.beginPath(); c.arc(24, 38, 3, 0, 7); c.fill(); },
  lock(c) { rr(c, 12, 22, 24, 17, 3); c.fill(); c.beginPath(); c.arc(24, 21, 7.5, Math.PI, 0); c.stroke(); },
  dots(c) { [14, 24, 34].forEach(x => { c.beginPath(); c.arc(x, 24, 3, 0, 7); c.fill(); }); },
  two(c) { rr(c, 11, 10, 16, 24, 3); c.stroke(); rr(c, 21, 16, 16, 24, 3); c.fill(); },
  shield(c) { c.beginPath(); c.moveTo(24, 8); c.lineTo(37, 13); c.quadraticCurveTo(37, 33, 24, 40); c.quadraticCurveTo(11, 33, 11, 13); c.closePath(); c.stroke(); }
};
export function icon(c, name, x, y, s, bg, r = .27) {
  c.save(); if (bg) { const g = c.createLinearGradient(x, y, x, y + s); g.addColorStop(0, bg); g.addColorStop(1, bg); c.fillStyle = g; rr(c, x, y, s, s, s * r); c.fill(); }
  c.translate(x + s * .1, y + s * .1); c.scale(s * .8 / 48, s * .8 / 48); c.strokeStyle = c.fillStyle = '#fff'; c.lineWidth = 3.4; c.lineJoin = c.lineCap = 'round'; I[name](c); c.restore();
}
export function status(c) {
  txt(c, '21:40', 36, 46, F(700, 20), '#fff');
  for (let i = 0; i < 4; i++) { c.fillStyle = '#fff'; c.fillRect(402 + i * 9, 45 - 5 - i * 3.6, 6, 5 + i * 3.6); }
  c.strokeStyle = '#fff'; c.lineWidth = 2; rr(c, 452, 29, 36, 17, 5); c.stroke(); c.fillStyle = '#fff'; rr(c, 455, 32, 25, 11, 2.5); c.fill(); c.fillRect(490, 34, 3, 7);
}
function wall(c, k) {
  const g = c.createLinearGradient(0, 0, 0, H);
  (k === 2 ? [[0, '#1c0014'], [.3, '#6e0048'], [.6, '#8d005c'], [1, '#12000d']] : [[0, '#04122f'], [.3, '#003a95'], [.62, '#0042b0'], [1, '#020b22']]).forEach(s => g.addColorStop(...s));
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  const r = c.createRadialGradient(420, 190, 10, 420, 190, 330); r.addColorStop(0, k === 2 ? 'rgba(255,90,170,.65)' : 'rgba(60,170,255,.6)'); r.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = r; c.fillRect(0, 0, W, 560);
}
const A1 = [['mail', 'b'], ['cal', 'r'], ['doc', 'b2'], ['bars', 'g'], ['cam', 'v'], ['doc', 'y'], ['bag', 'br'], ['pic', 't'], ['chat', 'g2'], ['pin', 'gr'], ['photo', 'd'], ['gear', 's']];
const A2 = [['music', 'p'], ['game', 'v2'], ['play', 'r2'], ['pic', 'o'], ['chat', 'm'], ['heart', 'p2'], ['sun', 'y2'], ['star', 't'], ['doc', 'p3'], ['pin', 'br2'], ['photo', 'd'], ['gear', 's']];
function home(c, L, k) {
  wall(c, k); status(c); const p = k === 2 ? '#ff9ccb' : '#8fdcf2';
  c.fillStyle = 'rgba(255,255,255,.13)'; c.strokeStyle = 'rgba(255,255,255,.28)'; c.lineWidth = 1.5; rr(c, 34, 92, 472, 236, 26); c.fill(); c.stroke();
  txt(c, '21:40', 72, 196, F(600, 84), '#fff'); txt(c, L.date, 74, 236, F(600, 24), '#fff');
  const s = k === 2 ? L.s2 : L.s1; c.font = F(700, 21); const w = c.measureText(s).width + 48; c.fillStyle = p; rr(c, 72, 258, w, 40, 20); c.fill(); txt(c, s, 96, 286, F(700, 21), '#0b1a2c');
  (k === 2 ? A2 : A1).forEach(([n, col], i) => { const x = 50 + (i % 4) * 121, y = 456 + (i / 4 | 0) * 152; icon(c, n, x, y, 82, COL[col]); txt(c, (k === 2 ? L.apps2 : L.apps1)[i], x + 41, y + 109, F(600, 19), '#fff', 'center'); });
  c.fillStyle = 'rgba(255,255,255,.17)'; rr(c, 26, 936, 488, 134, 42); c.fill();
  [['phone', 'g2'], ['chat', 'b'], ['pic', 'o2'], ['photo', 'd']].forEach(([n, col], i) => icon(c, n, 48 + i * 121, 961, 84, COL[col]));
}
const NODE = i => [120 + (i % 3) * 150, 640 + (i / 3 | 0) * 150];
const PAT = { L: [0, 3, 6, 7, 8], Z: [0, 1, 2, 4, 6, 7, 8], X: [6, 4, 2, 5] };
function lock(c, L, o) {
  c.fillStyle = '#03040a'; c.fillRect(0, 0, W, H); const g = c.createRadialGradient(330, 1080, 0, 330, 1080, 420); g.addColorStop(0, 'rgba(10,50,110,.45)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  status(c); const p = o.p || 0, done = p >= 1, bad = o.pat === 'X' && done, col = bad ? RED : o.pat === 'L' ? CY : PK;
  c.save(); c.translate(270, 0); c.fillStyle = c.strokeStyle = '#e8eaee'; rr(c, -25, 148, 50, 38, 7); c.fill(); c.lineWidth = 6; c.beginPath(); const ox = done && !bad ? 26 : 0; c.arc(ox, 138 - (ox ? 8 : 0), 15, Math.PI, 0); c.lineTo(ox + 15, ox ? 138 : 150); c.moveTo(ox - 15, 138 - (ox ? 8 : 0)); c.lineTo(ox - 15, 150); c.stroke(); c.restore();
  txt(c, '21:40', 270, 312, F(600, 118), '#fff', 'center'); txt(c, o.sub || L.date, 270, 360, F(500, 30), '#e6e8ee', 'center');
  fitTxt(c, bad ? L.bad : done ? L.ok : o.head || L.draw, 270, 530, 600, 32, bad ? RED : '#fff', 480, 'center');
  const P = PAT[o.pat], n = P.length - 1, f = clamp(p / .94) * n, k = Math.floor(f), jit = bad ? 0 : 0;
  c.save(); c.translate(jit, 0); c.lineCap = c.lineJoin = 'round';
  for (let i = 0; i < 9; i++) { const [x, y] = NODE(i); c.fillStyle = '#e8e8ea'; c.beginPath(); c.arc(x, y, 9, 0, 7); c.fill(); }
  if (p > 0) {
    const pts = P.slice(0, k + 1).map(NODE); let cur = pts[pts.length - 1]; if (k < n) { const a = NODE(P[k]), b = NODE(P[k + 1]), u = ease(f - k); cur = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; }
    c.strokeStyle = col; c.lineWidth = 13; c.beginPath(); pts.concat([cur]).forEach((q, i) => i ? c.lineTo(...q) : c.moveTo(...q)); c.stroke();
    pts.forEach(q => { c.fillStyle = col; c.beginPath(); c.arc(...q, 15, 0, 7); c.fill(); c.lineWidth = 3.5; c.beginPath(); c.arc(...q, 36, 0, 7); c.stroke(); });
    if (!done || p < 1.25) finger(c, ...cur, 1);
  } else finger(c, ...NODE(P[0]), .8);
  c.restore();
}
export function finger(c, x, y, a = 1) { c.save(); c.globalAlpha *= a; const g = c.createRadialGradient(x, y, 0, x, y, 46); g.addColorStop(0, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, 46, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.9)'; c.beginPath(); c.arc(x, y, 19, 0, 7); c.fill(); c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 3; c.beginPath(); c.arc(x, y, 30, 0, 7); c.stroke(); c.restore(); }
const dark = c => { c.fillStyle = '#050608'; c.fillRect(0, 0, W, H); status(c); };
const LI = [['wifi', 'b2'], ['bt', 'b'], ['bars', 'g'], ['doc', 'y'], ['snd', 'r2'], ['bell', 'v'], ['pic', 't'], ['bars', 'g2'], ['lock', 's'], ['dots', 's'], ['mail', 'b']];
const LA = [['cal', 'r'], ['doc', 'b2'], ['star', 'v'], ['star', 'y'], ['doc', 'g'], ['gear', 's']];
const LS = [['two', 'g'], ['two', 'p'], ['doc', 'b'], ['dots', 's']];
const LO = [['wifi', 'b2'], ['bt', 'b'], ['sun', 'y2'], ['snd', 'r2'], ['bell', 'v'], ['bars', 'g2'], ['shield', 'g'], ['dots', 's']];
const LC = [['lock', 's'], ['star', 'r2'], ['shield', 'g'], ['lock', 'v'], ['doc', 'y'], ['pin', 'b2'], ['shield', 'v2'], ['bell', 'r'], ['two', 'p3']];
const LR = [['two', 'p'], ['lock', 'v'], ['two', 'g']];
// liste générique : o = {title, back, items, ic, scroll, sel, tap, y0, col}
function list(c, o) {
  const y0 = o.y0 || 210, rh = o.rh || 86; c.save(); c.beginPath(); c.rect(0, y0 - 18, W, H); c.clip();
  o.items.forEach((it, i) => {
    it = [].concat(it); const y = y0 + i * rh - (o.scroll || 0); if (y < y0 - 100 || y > H) return;
    const on = o.sel === i ? clamp(o.sa ?? 1) : 0;
    c.fillStyle = '#101216'; rr(c, 26, y, 488, rh - 8, 18); c.fill();
    if (on) { c.save(); c.globalAlpha = on; c.fillStyle = '#0c2c63'; c.strokeStyle = o.col || '#3f8cff'; c.lineWidth = 3; rr(c, 26, y, 488, rh - 8, 18); c.fill(); c.stroke(); c.restore(); }
    const [n, col] = o.ic[i]; icon(c, n, 42, y + (rh - 8 - 46) / 2, 46, COL[col]);
    fitTxt(c, it[0], 106, y + (it[1] ? 36 : (rh + 8) / 2), 600, 25, '#fff', 370); if (it[1]) fitTxt(c, it[1], 106, y + 60, 500, 17, '#9aa3b2', 370);
    txt(c, '›', 490, y + (rh + 8) / 2, F(500, 28), '#7b8494', 'center');
    if (on && o.tap) finger(c, 330, y + rh / 2, o.tap);
  });
  c.restore();
}
function head(c, t, back, bc = '#4c97ff') { if (back) txt(c, '‹ ' + back, 34, 104, F(600, 20), bc); fitTxt(c, t, 34, 156, 800, 38, '#fff', 472); }
function cards(c, y, a = 1) { c.fillStyle = '#0f1216'; rr(c, 34, y, 472, 270, 26); c.fill(); [[150, '1', CY], [282, '2', PK]].forEach(([x, n, col]) => { c.save(); c.globalAlpha = a; c.strokeStyle = col; c.lineWidth = 4; c.fillStyle = '#0a0d14'; rr(c, x, y + 38, 112, 194, 14); c.fill(); c.stroke(); txt(c, n, x + 56, y + 155, F(800, 58), col, 'center'); c.restore(); }); }
const SCR = {
  home1: (c, L) => home(c, L, 1), home2: (c, L) => home(c, L, 2), lock,
  unlock(c, L, o) { home(c, L, o.k); const e = ease(o.p); if (e < 1) { c.save(); c.beginPath(); c.rect(0, 0, W, H * (1 - e)); c.clip(); lock(c, L, { pat: o.k === 2 ? 'Z' : 'L', p: 2 }); c.restore(); } },
  photos(c, L, o) {
    dark(c); txt(c, L.photos, 34, 136, F(800, 42), '#fff'); txt(c, o.k === 2 ? L.s2 : L.s1, 34, 170, F(600, 21), o.k === 2 ? PK : CY);
    for (let i = 0; i < 24; i++) {
      const fall = o.fall ? clamp(o.fall * 2.2 - ((i * 7) % 24) / 24 * 1.1) : 0; if (fall >= 1) continue; const x = 18 + (i % 3) * 170, y = 196 + (i / 3 | 0) * 170 - (o.scroll || 0); if (y > H || y < 30) continue;
      c.save(); if (y < 196) { c.beginPath(); c.rect(0, 186, W, H); c.clip(); } c.translate(x + 82, y + 82 + fall * fall * 700); c.rotate(fall * (i % 2 ? 1.2 : -1)); c.globalAlpha = 1 - fall; c.beginPath(); c.roundRect(-80, -80, 160, 160, 8); c.clip();
      if (o.k === 2) { const g = c.createLinearGradient(0, -80, 0, 80); const s = i % 4; g.addColorStop(0, ['#ff9a5a', '#6cc6ff', '#ffb36b', '#8fd6ff'][s]); g.addColorStop(1, ['#e0457b', '#1d6fc0', '#c94b8a', '#2b88c9'][s]); c.fillStyle = g; c.fillRect(-80, -80, 160, 160); c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.arc(25 - (i % 3) * 22, -22, 15, 0, 7); c.fill(); c.fillStyle = '#12335f'; c.beginPath(); c.moveTo(-80, 80); c.lineTo(-80, 35); c.quadraticCurveTo(-30, -5 + (i % 3) * 14, 10, 40); c.quadraticCurveTo(45, 5, 80, 30); c.lineTo(80, 80); c.fill(); }
      else { c.fillStyle = '#eef1f5'; c.fillRect(-80, -80, 160, 160); c.fillStyle = '#9fb0c4'; c.fillRect(-62, -62, 80, 9); c.fillRect(-62, -46, 50, 7); ['#f2a33c', '#3c8df2', '#36b37e', '#8a4fd0', '#ea4b4b'].forEach((q, j) => { const h = 22 + ((i * 13 + j * 29) % 60); c.fillStyle = q; c.fillRect(-60 + j * 25, 62 - h, 17, h); }); }
      c.restore();
    }
  },
  acc(c, L, o) { dark(c); txt(c, L.comptes, 34, 136, F(800, 42), '#fff'); txt(c, o.k === 2 ? L.s2 : L.s1, 34, 170, F(600, 21), o.k === 2 ? PK : CY); (o.k === 2 ? L.acc2 : L.acc1).forEach(([a, b, d], i) => { const u = out(o.p * 4 - i * .6); c.save(); c.globalAlpha = u; c.translate(0, (1 - u) * 40); const y = 214 + i * 118; c.fillStyle = '#12151b'; rr(c, 26, y, 488, 102, 22); c.fill(); c.fillStyle = (o.k === 2 ? ['#ee145f', '#8250d0', '#f3a06a'] : ['#1f78d8', '#6a55d6', '#ea4335'])[i]; c.beginPath(); c.arc(82, y + 51, 30, 0, 7); c.fill(); txt(c, a, 82, y + 61, F(800, 28), '#fff', 'center'); txt(c, b, 132, y + 46, F(700, 27), '#fff'); txt(c, d, 132, y + 76, F(500, 20), '#9aa3b2'); c.restore(); }); },
  set(c, L, o) { dark(c); head(c, L.set); list(c, { items: L.setX, ic: LI, ...o }); },
  setO(c, L, o) { dark(c); head(c, L.set); list(c, { items: L.setO, ic: LO, rh: 96, col: GR, ...o }); },
  add(c, L, o) { dark(c); head(c, L.add, L.set); list(c, { items: L.addL, ic: LA, rh: 92, ...o }); },
  spec(c, L, o) { dark(c); head(c, L.spec, L.addS); list(c, { items: L.specL, ic: LS, rh: 92, ...o }); },
  sec(c, L, o) { dark(c); head(c, L.sec, L.set, GR); list(c, { items: L.secL, ic: LC, rh: 100, col: GR, ...o }); },
  esp(c, L, o) { dark(c); head(c, L.s2, L.spec, PK); cards(c, 196); c.font = F(500, 25); c.textAlign = 'left'; c.fillStyle = '#dfe3ea'; wrap(c, L.esp, 36, 520, 460, 38); c.fillStyle = '#f0246f'; rr(c, 36, 940, 468, 84, 42); c.fill(); fitTxt(c, L.act, 270, 992, 700, 28, '#fff', 420, 'center'); if (o.tap) finger(c, 330, 982, o.tap); },
  find(c, L, o) {
    dark(c); head(c, L.set); c.fillStyle = '#12161d'; c.strokeStyle = '#3f8cff'; c.lineWidth = 3; rr(c, 30, 190, 480, 66, 33); c.fill(); c.stroke(); c.strokeStyle = '#cfd6e2'; c.lineWidth = 3.5; c.beginPath(); c.arc(64, 221, 10, 0, 7); c.moveTo(72, 229); c.lineTo(80, 237); c.stroke();
    txt(c, (o.text || '') + (o.cur ? '|' : ''), 98, 232, F(600, 27), '#fff'); if (!o.text && !o.cur) txt(c, L.find, 98, 232, F(500, 27), '#7b8494');
    if (o.res) { c.save(); c.globalAlpha = o.res; txt(c, L.res, 36, 306, F(700, 19), '#9aa3b2'); list(c, { items: L.resL, ic: LR, y0: 334, rh: 98, sel: o.sel }); c.restore(); } if (o.res < 1) { c.save(); c.globalAlpha = 1 - o.res; list(c, { items: L.setX, ic: LI, y0: 290 }); c.restore(); }
  },
  clone(c, L, o) { dark(c); head(c, L.clo, L.sec, GR); cards(c, 196); c.font = F(500, 25); c.textAlign = 'left'; c.fillStyle = '#dfe3ea'; if (o.done) { wrap(c, L.done, 36, 520, 460, 38); const s = out(o.done * 3); c.save(); c.translate(270, 760); c.scale(s, s); c.fillStyle = GR; c.beginPath(); c.arc(0, 0, 58, 0, 7); c.fill(); c.strokeStyle = '#06251a'; c.lineWidth = 13; c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(-25, 2); c.lineTo(-7, 20); c.lineTo(27, -17); c.stroke(); c.restore(); } else { wrap(c, L.cloT, 36, 520, 460, 38); const p = clamp(o.p); c.fillStyle = '#23272f'; rr(c, 36, 690, 468, 16, 8); c.fill(); c.fillStyle = GR; rr(c, 36, 690, Math.max(16, 468 * p), 16, 8); c.fill(); txt(c, L.prog + ' ' + Math.round(p * 100) + ' %', 270, 744, F(500, 22), '#aab2bf', 'center'); } },
  del(c, L, o) {
    dark(c); head(c, L.s2, L.spec); if (o.gone) { c.fillStyle = '#12151b'; rr(c, 26, 210, 488, 74, 18); c.fill(); txt(c, L.deling, 50, 256, F(600, 25), '#fff'); return; }
    L.espL.forEach((s, i) => { c.fillStyle = i === 2 ? '#2a0d12' : '#12151b'; rr(c, 26, 206 + i * 88, 488, 78, 18); c.fill(); if (i === 2) { c.strokeStyle = RED; c.lineWidth = 2.5; c.stroke(); } fitTxt(c, s, 50, 254 + i * 88, 600, 25, i === 2 ? RED : '#fff', 440); });
    const u = out(o.p * 3); if (u) { c.fillStyle = `rgba(0,0,0,${.6 * u})`; c.fillRect(0, 0, W, H); c.save(); c.translate(0, (1 - u) * 560); c.fillStyle = '#1a1d23'; rr(c, 14, 640, 512, 506, 40); c.fill(); txt(c, L.del, 48, 722, F(800, 38), '#fff'); c.font = F(500, 26); c.fillStyle = '#d6dae2'; wrap(c, L.delT, 48, 778, 440, 40); c.fillStyle = RED; rr(c, 44, 1000, 452, 92, 46); c.fill(); txt(c, L.delB, 270, 1057, F(700, 31), '#fff', 'center'); if (o.tap) finger(c, 340, 1046, o.tap); c.restore(); }
  },
  share(c, L, o) {
    wall(c, 1); c.fillStyle = 'rgba(0,8,30,.55)'; c.fillRect(0, 0, W, H); status(c); icon(c, 'play', 215, 250, 110, 'rgba(255,255,255,.14)', .5);
    const u = out(o.p * 2.5); c.save(); c.translate(0, (1 - u) * 640); c.fillStyle = '#111318'; rr(c, 0, 520, W, 700, 44); c.fill(); c.fillStyle = '#555c68'; rr(c, 235, 540, 70, 7, 4); c.fill(); txt(c, L.send, 38, 620, F(800, 38), '#fff'); c.fillStyle = '#1a1d24'; rr(c, 30, 650, 480, 140, 26); c.fill(); icon(c, 'play', 50, 670, 100, '#2f7bdc', .2); fitTxt(c, L.vid, 172, 714, 700, 28, '#fff', 320); fitTxt(c, L.vidS, 172, 750, 500, 21, '#9aa3b2', 320);
    ['#f3a24a', '#45b98a', '#8a5bd0', '#5a616e'].forEach((q, i) => { const x = 85 + i * 123, on = o.sel === i ? out(o.sa * 3) : 0; c.fillStyle = q; c.beginPath(); c.arc(x, 880, 43 + on * 3, 0, 7); c.fill(); if (on) { c.strokeStyle = '#fff'; c.globalAlpha = on; c.lineWidth = 5; c.beginPath(); c.arc(x, 880, 53, 0, 7); c.stroke(); c.globalAlpha = 1; } txt(c, i === 3 ? '+' : L.ppl[i][0], x, 893, F(800, 36), '#fff', 'center'); fitTxt(c, L.ppl[i], x, 964, 600, 20, '#fff', 118, 'center'); }); c.restore();
  },
  com(c, L, o) {
    dark(c); txt(c, L.com, 270, 128, F(800, 32), '#fff', 'center'); const u = o.sent ? out(o.sent * 3) : 0; const row = (a, col, w, s, y, al) => { c.save(); c.globalAlpha = al; c.fillStyle = col; c.beginPath(); c.arc(64, y, 29, 0, 7); c.fill(); txt(c, a, 64, y + 9, F(800, 25), '#fff', 'center'); txt(c, w, 110, y - 9, F(500, 19), '#9aa3b2'); txt(c, s, 110, y + 21, F(600, 26), '#fff'); c.restore(); };
    if (u) row(L.now[0].toUpperCase(), '#ee3377', L.now, L.want, 205, u); [['A', '#2f8fdc'], ['S', '#45a84a'], ['K', '#f0a02c']].forEach(([a, q], i) => row(a, q, L.who, L.coms[i], 205 + u * 100 + i * 100, 1));
    const typed = o.text && !o.sent; c.fillStyle = '#14171d'; c.strokeStyle = typed ? PK : '#30353f'; c.lineWidth = 3; rr(c, 28, 1010, 484, 88, 44); c.fill(); c.stroke(); txt(c, typed ? o.text + '|' : L.addc, 62, 1064, F(typed ? 600 : 500, 27), typed ? '#fff' : '#7b8494'); c.fillStyle = typed ? '#ff5fa2' : '#262a33'; c.beginPath(); c.arc(464, 1054, 32, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(453, 1039); c.lineTo(480, 1054); c.lineTo(453, 1069); c.fill(); if (o.tap) finger(c, 464, 1054, o.tap);
  }
};
export function drawScreen(c, L, name, o = {}) { c.save(); c.clearRect(0, 0, W, H); rr(c, 0, 0, W, H, 62); c.clip(); c.textBaseline = 'alphabetic'; SCR[name](c, L, o); c.fillStyle = '#000'; if (!/find|share/.test(name)) { c.beginPath(); c.arc(270, 38, 9, 0, 7); c.fill(); } c.restore(); }
