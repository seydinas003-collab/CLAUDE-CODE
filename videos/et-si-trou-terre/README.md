# Et si tu tombais dans un trou qui traverse toute la Terre ? (EN + DE + FR)
Shorts 1080x1920, 30 i/s, stickman 2D dessiné par code (canvas), compte @iffystix. La fin s'enchaîne avec le début.

Voix Fish Audio (s3-pro) : EN « Ethan », DE « Leon », FR « Voix Mâle Dynamique ».

Refaire une version : `python3 src/timing.py`, `python3 src/audio.py en son.wav`, `node src/render.js en image.mp4`, puis assembler avec ffmpeg.
Textes à l'écran : `TXT` dans `src/scenes.js` ; sous-titres et repères : `src/timing.py`.

## Faits
- 42 min de chute, environ 28 000 km/h au centre : modèle d'une Terre de densité uniforme, sans air. Avec un modèle réaliste : environ 38 min (Klotz 2015, https://arxiv.org/abs/1308.1342).
- 350 km/h à 10 s, et plus de 12 km parcourus en 1 min : chute libre sans air (calcul).
- Forage de Kola 12 262 m, manteau vers 1 500 °C, centre vers 5 000 °C : connaissances générales, valeurs arrondies.

Police Bangers : licence OFL (`src/fonts`).
