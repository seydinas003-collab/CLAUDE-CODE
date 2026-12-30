# Il vit dans un magasin de meubles (style rix-clip, EN + FR + DE, compte @iffystix)

Shorts verticaux 1440x2560 (~30 s). Meme genre que « Il loue sa maison et s'installe en prison » : un plan absurde fait expres, qui marche, puis un retournement qui ramene au debut. Nino quitte son loyer de 900 $ pour vivre dans un magasin de meubles, fait le mannequin, est achete avec le lit par une mamie… et livre dans son ancien appartement. Chute muette : la mamie savait, elle lui tend la quittance.

- `script-xx.txt` : textes, `|` = repere de mise en scene ; `voix.py` : minutage Fish Audio -> `audio/xx/mots.json`, `temps.json`
- `src/magasin.js` : magasin, couloir de la porte 16, cage d'escalier, appartement ; `src/puppet.js` : Nino, mamie Ginette, livreurs, client, mannequin
- `src/story.js` : 21 plans, ecrits sur la voix anglaise ; `src/lang.js` : textes du decor
- `sons.py` : bruitages calcules ; `sons/fs_*` : Freesound CC0. `mix.py xx`, `rendu.sh dossier [langues]`
