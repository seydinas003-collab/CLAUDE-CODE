# Fond d'écran animé avec TikTok (FR + DE)
Vidéo verticale 1080x1920, 30 i/s, rendue par code (three.js). Sans filigrane.

- `script.json` : voix off, `|` = changement de plan
- `voice_fish.py fr|de <voix.mp3> <modèles>` : cale la voix Fish Audio (FR « Voix Mâle Dynamique », DE « BEN CASUAL », s3-pro)
- `ui.js` : écrans, traductions et fonds animés ; `base.js` : icônes et outils ; `scene.js` : 3D, montage, sous-titres
- `render.mjs fr|de <dossier>` puis `mix.py fr|de`, assemblage ffmpeg comme dans `video-deux-telephones`
