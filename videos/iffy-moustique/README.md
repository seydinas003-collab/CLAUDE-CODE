# « Il signe un contrat avec un moustique » — épisode @iffystix (EN / FR / DE)

Format vertical 1080×1920, environ 30 s, personnages 2D brillants dans un décor 3D (Three.js).

- **Sujet** : le moustique de la nuit, vu deux fois parmi les Shorts d'animation les plus regardés du relevé du 27/12/2026 (56 et 19 millions de vues). L'histoire est originale.
- **Personnages** : Léo (cheveux blonds, pyjama étoilé), son frère, M. Moustique et sa nuée.
- **Décors** : chambre avec trois ambiances (nuit, lampe, restaurant) dans `src/chambre.js`, façade au néon dans `src/facade.js`.
- **Appel à l'action** : « Abonne-toi, ou ils viennent chez toi ce soir ! », avec un bouton animé (`bouton` dans `src/main.js`).

## Fabriquer
```
npm i
python3 voix.py            # calage des mots et des phrases (audio/<langue>/)
node atelier.mjs en        # aperçu
mkdir -p rendu/{en,fr,de}
bash rendu.sh rendu        # sons, images et montage des 3 langues
```
L'allemand sort sans filigrane ; `filigrane.png` se superpose pour la version avec @iffystix.
