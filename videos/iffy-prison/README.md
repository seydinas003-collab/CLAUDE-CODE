# Il loue sa maison et s'installe en prison (style rix-clip, EN + FR + DE, compte @iffystix)

Shorts verticaux 1080x1920 avec Iffy (bonnet bleu) et le sherif. Histoire originale, voix Fish Audio s3-pro : « Energetic Male » (EN), « Voix Mâle Dynamique » (FR), « BEN CASUAL » (DE).

- `script-xx.txt` : textes, `|` = repere de mise en scene (memes 39 reperes dans chaque langue)
- `voix.py` : voix et minutage de Fish -> `audio/xx/voix.wav`, `mots.json`, `temps.json`
- `src/story.js` : mise en scene ecrite sur la voix anglaise ; `main.js` l'etire sur les autres langues grace aux reperes
- `src/cell.js` (cellule), `src/sign.js` (panneau), `src/lang.js` (textes du decor)
- `mix.py xx`, `sons.py` : bruitages fabriques par calcul + `sons/fs_*` Freesound CC0. Aucun son CapCut.
- `rendu.sh dossier` : rend les trois videos (1 echantillon) ; pour la qualite finale, remplacer le dernier argument d'export.mjs par 24
- Allemand : `video-de.mp4` (avec @iffystix) et `video-de-sans-filigrane.mp4`.
