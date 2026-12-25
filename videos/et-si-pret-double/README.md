# Et si tu remboursais chaque prêt avec un prêt deux fois plus gros ? (FR + EN + DE)
Shorts 1080x1920, 30 i/s, stickman 2D dessiné par code (canvas), compte @iffystix. Format « jour par jour » des vidéos précédentes, avec en plus des répliques de personnages (banquier, femme, juge). La fin retombe sur la première phrase.

Voix Fish Audio (s3-pro), narrateur / banquier / femme : FR « Voix Mâle Dynamique » / « Unique » / « voix femme FR » ; EN « Ethan » / « Wisdom » / « Women KatKat » ; DE « Leon » / « Vorlesen Stimlagen » / « Christa deutsch ».

Refaire une version : `python3 src/timing.py`, `python3 src/audio.py fr son.wav`, `node src/render.js fr image.mp4`, puis assembler avec ffmpeg.
Textes à l'écran : `TXT` dans `src/scenes.js` ; sous-titres et repères : `src/timing.py`.

## Chiffres (1 000 x 2 puissance jour)
- Jour 5 : 32 000 ; 10 : 1 024 000 ; 20 : 1 048 576 000 ; 30 : 1 073 741 824 000 ; 37 : 137 438 953 472 000.
- « Plus que ce que la planète gagne en un an » : PIB mondial nominal d'environ 118 000 milliards de dollars en 2025 (chiffre du FMI lu dans une source secondaire, non vérifié dans la base du FMI).

Police Bangers : licence OFL (`src/fonts`).
