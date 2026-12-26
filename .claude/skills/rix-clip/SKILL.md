---
name: rix-clip
description: Produit de A à Z des vidéos verticales 1080x1920 façon chaîne Rix Clip - personnages 2D bâtons très brillants (effet gélatine) dans un monde entièrement 3D ultra-détaillé (voiture, maison, arbres, cuisine, bureau de shérif), le tout codé en Three.js, caméra qui ne s'arrête jamais, histoire absurde racontée en anglais par une voix OpenSpeaker, petits sous-titres blancs, bruitages calés, export MP4 sans perte de qualité. Utiliser ce skill dès que l'utilisateur veut une vidéo « style Rix Clip », « Ricks Clips », « comme la photo de 80 dollars », « personnages 2D dans un monde 3D », un nouvel épisode de ce genre, ou veut corriger, adoucir la caméra, ajouter un objet ou un personnage, resonoriser ou réexporter une de ces vidéos, même sans nommer le skill. Use it for faceless story shorts with glossy 2D stick characters inside a detailed Three.js 3D world. Pas pour les personnages photoréalistes à yeux de cartoon (skill short-voggle), ni les podcasts (montage-podcast), ni les documentaires longs (documentaire-cinema).
---

# Vidéo façon Rix Clip

La recette : **une petite histoire absurde, des personnages 2D dessinés au trait, un monde 100 % 3D très détaillé, et une caméra qui bouge sans arrêt.** Tout est du code : aucune image générée, aucun logiciel 3D.

L'utilisateur est francophone, pas technicien et très exigeant : lui parler simplement, en français, et décider soi-même des choix courants. La **vidéo** est en anglais, sauf demande contraire.

## Ce qu'il a déjà demandé : à appliquer d'office

- **Ne jamais réduire la qualité de la vidéo finale** : ni résolution, ni débit, ni échantillons, ni version compressée, même pour gagner du temps ou du poids.
- **Personnages brillants « comme de la gélatine »** : filet de lumière le long du contour, lueur intérieure, point brillant.
- **Personnages élancés**, longues jambes, traits fins, mains en petites boules noires, ombres visibles sur eux.
- **Chaque objet 3D est codé à part, en ultra-détaillé**, puis intégré. Une voiture, c'est l'extérieur, l'intérieur, les sièges, le tableau de bord. Même exigence pour un arbre, une maison, un meuble.
- **Tout bouge tout le temps** : caméra et personnages, aucune pause.
- **Mesurer les références, puis réutiliser les mesures** : placement et vitesse de caméra, reflets, lumières, transitions. « C'est ça qui fait la perfection. »
- Voix par **OpenSpeaker** (ex AI33 Pro). Une génération coûte des crédits : demander l'accord avant.

## Les étapes

`K` est le dossier de ce skill. Tout se lance ensuite **depuis le dossier de la vidéo**.

| Étape | Commande | Produit |
|---|---|---|
| 0 Dossier | `cp -r "$K/modele" ma-video && cd ma-video && npm ci` | projet prêt |
| 1 Script | écrire `script.txt` | |
| 2 Voix (payante) | `python -X utf8 voix.py script.txt elevenlabs_XabZoOfugnllUp0WqTBw 1.08` | `audio/voix.wav`, `audio/mots.json` (mots datés) |
| 3 Objets 3D | coder dans `src/`, contrôler avec `studio.mjs` | objets isolés validés |
| 4 Mise en scène | réécrire `src/story.js`, contrôler avec `strip.mjs` | |
| 5 Son | réécrire les lignes `s(...)` de `mix.py`, puis `python mix.py` | `audio/mix.wav` |
| 6 Brouillon et mesure | `export.mjs` avec `1` échantillon, puis `cam.py` | caméra comparée aux références |
| 7 Export final | `export.mjs` avec `24` échantillons, puis `ffmpeg` | la vidéo |

Nouveau PC, module absent, erreur : `references/installation.md`.

**Le modèle à égaler est « photo_80_dollars »** (41,9 s). `modele/` contient ce film complet : son `src/story.js` sert d'exemple à réécrire. Dans `exemple/` : `film-planche.jpg` (tout le film), `raccords.jpg` (12 transitions image par image), `qualite.jpg` (netteté attendue), le script, la voix, une copie de `story.js` et de `mix.py`. Regarder les trois images et lire `story.js` avant d'écrire le premier plan.

## 1. Script

- **Première phrase = le fait absurde**, sans introduction : « He mailed the cops a photo of eighty dollars. »
- Puis « You see, … » pour expliquer, une escalade logique mais idiote, et une chute qui renvoie au début.
- Phrases courtes, au présent, un « guy » anonyme et un ou deux seconds rôles. Chaque phrase doit devenir une action visible.
- Les références parlent à 218-228 mots par minute et durent environ 60 s. 140 mots donnent environ 40 s.
- Ajouter si possible une **chute muette en image** après la dernière phrase (2 s) : ici, le dernier plan devient une photo dans les mains du shérif.
- Histoire et personnages inventés. Ne pas reprendre un script, un personnage ou le logo de la chaîne : on reprend le style, pas ses vidéos.

## 2. Voix

Relire le script, obtenir l'accord, générer **une seule fois**. Toute la mise en scène se cale ensuite sur les mots datés affichés. Détails et sons : `references/voix-son.md`.

## 3. Objets et décors

Lire `references/objets-3d.md`. Lister d'abord les objets de l'histoire ; ceux qui existent se réutilisent, les autres se codent chacun dans leur fichier et se règlent **seuls au studio** avant d'entrer dans le film.

## 4. Mise en scène

Lire `references/mise-en-scene.md` (format des plans, poses, repères du décor) et `references/mesures.md` (chiffres des références). L'essentiel :

- **De longues prises, pas une suite de coupes** : une prise contient 2 à 4 recadrages.
- Chaque recadrage part vite, freine en 0,3 à 0,5 s, puis **dérive lentement** jusqu'au suivant, 1 à 2 s plus tard.
- Personnages souvent **en entier** et assez petits, décor large autour. Le gros plan reste rare.
- Une pose nouvelle toutes les 0,3 à 0,5 s, posée sur le mot qui la justifie.
- Le raccord se cache dans le mouvement (balayage, plongée dans un objet, recul).

Contrôler souvent :

```bash
node strip.mjs 8141 ctrl.jpg 1.5,2.3,9.5,13.0
```

Regarder chaque planche en entier : tête coupée, objet caché par la main ou le sous-titre, personnage qui flotte, visage dans l'ombre, pièce trop jaune.

## 5. Son

Pas de musique, comme les références. 20 à 30 vrais bruitages au moins, un par action, plus un souffle par mouvement de caméra. La voix reste devant. Voir `references/voix-son.md`.

## 6. Brouillon et mesure de la caméra

Le brouillon est rapide et sert seulement à mesurer. `N` = durée × 30 images, répartie entre 3 processus, chacun avec son port :

```bash
node export.mjs 8140 brouillon 0 419 1 &
node export.mjs 8141 brouillon 419 838 1 &
node export.mjs 8142 brouillon 838 1257 1 &
wait
mkdir -p ref
ffmpeg -y -framerate 30 -c:v mjpeg -i brouillon/%05d.png -c:v libx264 -crf 14 -pix_fmt yuv420p ref/v9.mp4
python "$K/outils/cam.py" 9
```

Comparer à `references/mesures.md`. **Défaut connu du premier film : ses zooms de départ étaient trop vifs** (81 %/s contre 19 à 30). Pour un nouvel épisode, viser plus doux dès l'écriture : recadrages moins amples, `AMP` vers 0,6 dans `story.js`, moins de recadrages par prise.

## 7. Export final

`export.mjs` **saute les images déjà présentes** : cela permet de reprendre après une coupure, mais après une modification il faut un dossier neuf.

```bash
node export.mjs 8140 img 0 419 24 &
node export.mjs 8141 img 419 838 24 &
node export.mjs 8142 img 838 1257 24 &
wait
ffmpeg -framerate 30 -i img/%05d.png -i audio/mix.wav -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -preset slow -crf 10 -profile:v high -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 320k -shortest -movflags +faststart ma-video.mp4
```

Lancer le rendu en arrière-plan. Trois processus au plus, pour ne pas étouffer le PC. Puis vérifier le nombre d'images, le décodage complet (`ffmpeg -v error -i ma-video.mp4 -f null -`), une planche de tout le film et les raccords image par image. Ne jamais écraser une version livrée : passer à v2, v3.

Livrer le MP4 tel quel et dire franchement :
- que le son a été mesuré mais **pas écouté** ;
- les écarts qui restent avec les références, avec les chiffres ;
- que les sons `cc_` viennent de CapCut, dont la licence ne semble pas couvrir une chaîne monétisée.

## Durées mesurées sur ce PC

Pour 42 s de vidéo (1257 images, 3 processus) : brouillon environ 4 min, rendu final 8 à 9 min. Fichier final : 267 Mo, c'est normal.
