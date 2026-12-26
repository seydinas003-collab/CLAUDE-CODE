# Il signale le vol de la voiture qu'il conduit (style rix-clip, anglais)

Short vertical 1080x1920, 46 s. Histoire originale, voix Fish Audio (« Energetic Male »), sans musique.

- `script.txt` : texte lu ; `audio/voix.wav` + `audio/mots.json` : voix et minutage de chaque mot
- `src/story.js` : mise en scène ; `src/mirror.js` (rétroviseur) et `src/station.js` (façade du poste) : décors ajoutés
- `sons.py` : bruitages fabriqués par calcul ; `sons/fs_*` : Freesound CC0. Aucun son CapCut.
- `mix.py` : bande-son

## Refaire la vidéo finale (24 échantillons)

    npm ci
    python3 mix.py
    node export.mjs 8161 export 0 1380 24
    ffmpeg -framerate 30 -i export/%05d.png -i audio/mix.wav -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -preset slow -crf 10 -profile:v high -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 320k -shortest -movflags +faststart final.mp4

L'export reprend où il s'est arrêté. Plusieurs copies peuvent tourner en parallèle sur des tranches d'images différentes (changer le port).
Mise au point : `node atelier.mjs` puis `curl "127.0.0.1:8150/?ts=1,2,3&out=planche.jpg"`.
