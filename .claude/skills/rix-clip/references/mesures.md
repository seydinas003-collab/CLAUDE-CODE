# Mesures prises sur 4 vidéos Rix Clip

Format : 1080x1920, 30 images/s, environ 60 s, 218 à 228 mots par minute, pas de musique, 20 à 31 bruitages repérés ou plus.

## Caméra (`outils/cam.py`, valeurs médianes)

`cam.py` suit le décor image par image et découpe la vidéo en segments continus. Pixels en 1080x1920.

| Mesure | v1 | v2 | v3 | v4 | Film « 80 dollars » |
|---|---|---|---|---|---|
| Segments | 27 | 26 | 14 | 21 | 34 (en 42 s) |
| Durée d'un segment (s) | 1,07 | 1,77 | 3,87 | 1,23 | 1,07 |
| Segment le plus long (s) | 7,5 | 13,2 | 12,7 | 25,4 | 4,2 |
| `vmax` pointe (px/image) | 31 | 31 | 37 | 32 | 53 |
| `v0` au départ | 8,9 | 7,0 | 11,8 | 4,4 | 12,6 |
| `vm` au milieu | 4,7 | 3,8 | 7,3 | 2,4 | 6,7 |
| `v1` à la fin | 4,2 | 3,7 | 6,6 | 1,8 | 6,8 |
| `z0` zoom au départ (%/s) | 21 | 30 | 19 | 19 | **81** |
| `zm` zoom au milieu (%/s) | 10 | 12 | 18 | 10 | 35 |
| `z1` zoom à la fin (%/s) | 19 | 17 | 12 | 14 | 37 |

À viser : prises plus longues, `vmax` 31-37, `z0` 19-30, `zm` 10-18. Les relevés complets sont dans `exemple/camera-reference-*.txt`. Le zoom des plans suivant une voiture est gonflé par le défilement de la route : juger ces plans à l'œil.

La signature : départ vif, arrivée freinée en 0,3 à 0,5 s, puis dérive de 1 à 3 px/image et zoom avant d'environ 10 %/s. Un recadrage toutes les 1 à 2 s. Jamais immobile.

## Transitions vues

- **Balayage** : court panoramique flou, avec un fondu très bref (environ 0,13 s) au milieu.
- **Plongée dans un objet** : objectif, papier, photo ; le plan suivant commence de l'autre côté.
- **Recul** : on recule et on découvre que la vue précédente est une photo ou un écran.
- **Fondu court** pour changer de lieu, **flash blanc** pour un appareil photo.
- Peu de coupes franches.

## Image

- Sous-titres : 1 ou 2 mots, blancs, Archivo Black, contour noir, à 70 % de la hauteur. Coupe franche, pas d'animation.
- Personnages : cartes 2D plates, non éclairées comme de la 3D, mais qui projettent et reçoivent de vraies ombres. Contour presque noir `#2b1a26`.
- Lumière : soleil chaud et net dehors, ciel bleu saturé, halo léger ; intérieurs chauds avec rayons de soleil et poussière.
- Reflets : peinture, chrome et vitres reflètent le vrai décor, jamais un dégradé inventé.

## Mesurer une nouvelle référence

Copier la vidéo en `ref/v1.mp4` dans le dossier de travail (ne pas toucher à l'original), puis `python "$K/outils/cam.py" 1`. Il faut `numpy` et `opencv-python`. Le résultat est écrit dans `cam1.json`.
