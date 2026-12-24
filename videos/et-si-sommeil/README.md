# Et si tu ne dormais plus pendant 11 jours ? (EN + DE)
Vidéos verticales 1080x1920, 30 i/s, animation 2D stickman entièrement dessinée par code (canvas).

- `video-en.mp4` (voix Fish Audio « Ethan »), `video-de.mp4` (voix Fish Audio « Leon »), modèle s3-pro
- CTA (commentaire + abonnement) inséré avant la fin : `audio/cta-*.mp3`, scène `cta`
- Compte : filigrane @iffystix, personnage « Iffy »
- `src/timing.py` : textes et minutage mot à mot -> `timing.js`
- `src/draw.js` : trait, personnage articulé, visage ; `src/scenes.js` : scènes, sous-titres, filigrane
- `src/audio.py en|de sortie.wav` : musique et bruitages synthétiques + mixage
- `src/render.js en|de sortie.mp4` : image seule (Playwright + ffmpeg), à assembler avec le wav

## Sources des faits
- Randy Gardner, 17 ans, 264 h, 14 h de sommeil ensuite, insomnie des décennies plus tard : NPR https://www.npr.org/2017/12/27/573739653/the-haunting-effects-of-going-days-without-sleep
- 24 h éveillé ≈ 0,10 % d'alcoolémie : NIOSH/CDC https://www.cdc.gov/niosh/motor-vehicle/driver-fatigue
- Amygdale +60 % (étude à 35 h d'éveil) : UC Berkeley https://newsarchive.berkeley.edu/news/media/releases/2007/10/22_sleeploss.shtml
- Record plus suivi : Guinness https://www.guinnessworldrecords.com/news/2023/1/whats-the-limit-to-how-long-a-human-can-stay-awake-733188
- Le découpage jour par jour est une mise en scène : les sources divergent sur le jour exact des hallucinations. Les micro-sommeils (jour 8) relèvent des connaissances générales.

Police Bangers : licence OFL (`src/fonts`).
