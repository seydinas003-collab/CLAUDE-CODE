# 3 astuces iPhone et Android (FR, vraies images)
Vidéo verticale 1080x1920, 30 i/s, sans filigrane, avec appel à l'action final.

- `script.json` : voix off, `|` = changement de plan ; voix Fish Audio « Voix Mâle Dynamique » (s3-pro)
- `shots.json` : plan → identifiant de la vidéo Mixkit (`https://assets.mixkit.co/videos/<id>/<id>-1080.mp4`, ou `-720`), début, cadrage
- `voice_fish.py fr <voix.mp3> <modèles>` puis `fond.py <vidéos> fond.mp4`, `render.mjs fond.mp4 sortie.mp4 [i/n]`, `mix.py fr`
