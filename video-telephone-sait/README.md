# « Ton téléphone sait où tu dors » (Labogenietuto, français)

Vidéo verticale 1080x1920, 60 images/s, 44,6 s, sans filigrane. Mascotte : panda en blouse de labo (`panda/`, 6 poses détourées, réutilisables).

- `script.json` : texte, `|` = changement de plan. Voix Fish Audio « Voix Mâle Dynamique », s3-pro, ton `[excited]`.
- `voice_fish.py fr <voix.mp3> <modèles> 1.08` : cale les mots. `mix.py fr` : voix, bruitages et musique synthétisés.
- `scene.js` : plans, écrans et transitions. Filé de 0,3 s quand le fond change de couleur, fondu de 0,11 s sinon.
- `plan/` (non versionné) : images 60 i/s du plan d'ouverture, Mixkit 11463, à partir de 0,5 s.
- Rendu : `node render.mjs fr <dossier> --part i/4`, puis ffmpeg à 60 images/s avec `audio/mix_fr.wav`.
