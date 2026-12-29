# « Il traverse le désert avec une porte » — épisode @iffystix (EN / FR / DE)

Vidéo verticale en vraie 2K (1440×2560, calculée à cette taille), environ 25 s, personnages 2D brillants dans un décor 3D (Three.js).

- **Sujet** : l'objet absurde dont tout le monde se moque et qui finit par servir. C'est le thème du Short stickman le plus vu du relevé du 29/12/2026 (« He Laughed At My Upside-Down Umbrella », 28,4 millions de vues). L'histoire, les dessins et le texte sont originaux.
- **Personnages** : Sam, trois touristes, le lion, le singe serrurier (`CAST` dans `src/puppet.js`).
- **Décors** : désert, boutique de portes, oasis, champ de portes au couchant (`src/desert.js`).
- **Appel à l'action** : « Vite, abonne-toi, avant qu'il ouvre la porte ! », la patte du lion appuie sur le bouton.
- **Bruitages** : la plupart sont synthétisés (`sons.py`) ; les fichiers `sons/fs_*` viennent de la bibliothèque Fish Audio.

## Fabriquer
```
npm i
python3 voix.py            # calage des mots et des phrases (audio/<langue>/)
node atelier.mjs en        # aperçu
mkdir -p rendu/{en,fr,de}
bash rendu.sh rendu        # sons, images et montage des 3 langues, avec @iffystix
```
