# Objets, décors, lumière

## Où sont les choses

| Fichier | Contenu |
|---|---|
| `src/car.js` | `car(parent,couleur)` : carrosserie galbée, joints, chromes, phares, roues, habitacle complet (tableau de bord, cadrans, volant, sièges cousus, ceintures, pédales) |
| `src/house.js` | `house(parent,x,z)` : planches, tuiles, fenêtres avec pièce éclairée, porche |
| `src/plants.js` | `tree`, `bush`, `flowers`, `falling` (feuilles qui tombent) |
| `src/world.js` | ciel et nuages en volume, route, herbe, boîte aux lettres, radar, poussière |
| `src/rooms.js`, `src/detail.js` | cuisine et bureau, puis leurs petits objets, rayons de soleil, poussière |
| `src/tex.js` | textures dessinées par code (bois, bruit, étiquettes) et `std()` pour les matières |
| `src/env.js` | `capture()` : photographie le décor à 360° pour en faire un vrai reflet |
| `src/stage.js` | assemble l'extérieur, règle soleil et ciel |
| `src/engine.js` | rendu, cumul d'échantillons, halo, couleurs ; ne pas modifier sans raison |

## Coder un nouvel objet

1. Chercher à quoi il ressemble vraiment et lister ses pièces : une dizaine au moins pour un petit objet, extérieur **et** intérieur s'il s'ouvre ou se voit de près.
2. Un fichier `src/objet.js` qui exporte une fonction `(parent,...)` et renvoie le groupe et ses parties mobiles.
3. Arêtes arrondies partout (`rbox`), profils tournés (`LatheGeometry`), tubes et barres balayées. Un cube à arêtes vives se voit tout de suite.
4. Matières distinctes : peinture vernie, chrome, plastique mat, cuir, verre. Ajouter du relief (`bumpMap`), de l'usure légère, de vraies inscriptions.
5. Ajouter une ligne `if(what==='objet')` dans `src/studio.js`, puis le regarder sous 3 ou 4 angles, dont un très proche :

```bash
node studio.mjs 8130 car car.jpg '[[[-3.2,1.5,-3.4],[1.85,.8,0],40,14]]'
```

   Chaque vue : `[[position],[point regardé],fov,rayon d'ombre]`. Dans la commande, l'objet est `car`, `tree` ou `house`.
6. Corriger jusqu'à ce qu'il tienne seul en gros plan, puis l'intégrer dans `stage.js` ou `rooms.js`.

Nouveau lieu : partir de `living()` et `dressLiving()`, qui renvoient `{scene,L,...}`, puis l'ajouter dans `main.js` à côté de `R1` et `R2` et dans l'objet `S`.

## Reflets et lumière

- Un objet brillant reçoit une capture du décor prise **à sa place**, en le cachant : `car.setEnv(capture(eng.r,scene,[x,y,z],[car.g]))`.
- Soleil `DirectionalLight` chaud (5,4 dehors) + ciel bleuté (1,6) + remplissage faible (`hemi` 0,75). Les ombres douces viennent du cumul d'échantillons, d'où les 24 échantillons de l'export.
- Intérieurs : `environmentIntensity` 0,34 (cuisine) et 0,26 (bureau). Au-dessus, la pièce devient jaune et plate.
- Personnages : ils ne suivent pas la lumière 3D, sinon ils ternissent. Leur teinte vient de `L.tint`, leur ombre de `pu.shade` dans `main.js`.

## Erreurs déjà faites

- Feuillage en grosses boules : il faut des feuilles séparées et des branches visibles.
- Herbe fluo, toit trop rouge : désaturer et foncer.
- Rétroviseurs en boule, cadrans cachés par le volant : regarder depuis la place de la caméra du film, pas seulement au studio.
