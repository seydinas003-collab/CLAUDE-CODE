# Deux téléphones dans un seul (FR + DE)
Vidéo verticale 1080x1920, 30 i/s, entièrement rendue par code (three.js), fond bleu.

- `script.json` : textes de la voix off, `|` = changement de plan
- `voice_fish.py fr|de <voix.mp3> <modèles>` : cale la voix Fish Audio (FR « Voix Mâle Dynamique », DE « BEN CASUAL », modèle s3-pro) mot à mot
- `voice.py fr|de <modèles>` : variante locale gratuite (Supertonic 3)
- `ui.js` : écrans du téléphone et textes traduits ; `scene.js` : 3D, montage, sous-titres
- `render.mjs fr|de <dossier>` : images JPEG ; `mix.py fr|de` : voix + bruitages + nappe
- assemblage : `ffmpeg -framerate 30 -i <dossier>/%05d.jpg -i audio/mix_fr.wav -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest video-fr.mp4`
