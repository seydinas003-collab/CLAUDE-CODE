# « Il fait un procès à un chien » — épisode @iffystix (EN / FR / DE)

Format vertical 1080×1920, environ 30 s, personnages 2D brillants dans un décor 3D (Three.js).

- **Sujet** : le tribunal, thème le plus vu relevé sur un compte de la même niche (14 vidéos de procès, médiane 137 900 vues, contre 9 795 pour les 132 autres ; relevé du 27/12/2026). L'histoire est originale.
- **Personnages** : plaignant roux, juge à perruque, avocat, chien, juge-chien, public (chef, punk, papi).
- **Décors** : salle de tribunal (`src/tribunal.js`), bureau du juge (`src/bureau.js`).
- **Boucle** : la dernière image reprend le cadrage de la première.

## Fabriquer
```
npm i
python3 voix.py            # calage des mots et des phrases (audio/<langue>/)
node atelier.mjs en        # aperçu
mkdir -p rendu/{en,fr,de}
bash rendu.sh rendu        # sons, images et montage des 3 langues
```
L'allemand sort sans filigrane ; `filigrane.png` se superpose pour la version avec @iffystix.
