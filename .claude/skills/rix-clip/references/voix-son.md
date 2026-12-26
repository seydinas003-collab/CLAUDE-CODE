# Voix et bruitages

## Voix (`voix.py`)

- Passe par OpenSpeaker. Voix du premier film : Colby, `elevenlabs_XabZoOfugnllUp0WqTBw`, vitesse 1.08.
- `python -X utf8 voix.py chercher "energetic"` liste des voix sans rien coûter.
- **Une génération coûte des crédits** : accord d'abord, script définitif, une seule fois. Le script refuse de repayer sans `--refaire`.
- `reprendre` récupère une voix déjà payée après une coupure ; `recouper` refait la coupe des silences, gratuitement.
- Résultat : `audio/voix.wav` sans blancs et `audio/mots.json` (`[mot, début, fin]`), dont viennent aussi les sous-titres.

## Bruitages (`mix.py`)

Garder la fonction `s` et la fin du fichier (mixage, limiteur) ; remplacer les lignes propres au film.

`s('cc_papier',1.1,-14,a=0,d=.5,ton=1.2,pan=.3,fi=.05,fo=.2)` : son, instant, volume crête en dB, début dans le son, durée, hauteur (au-dessus de 1 = plus aigu), côté, fondus.

Repères de volume : -6 à -9 très présent (flash, choc), -13 à -16 normal, -19 à -22 discret, -26 à -31 ambiance.

- Un son par action visible, posé sur l'image exacte du contact.
- Deux boucles posent les souffles : une liste `(instant, volume)` pour les recadrages, une pour les raccords. **Les refaire à partir des repères `go` et des débuts de plans du nouveau `story.js`**, sinon ils tombent à côté.
- Changer `ton` d'une répétition à l'autre pour ne pas entendre deux fois le même son.
- La voix passe devant : les bruitages baissent d'environ 3 dB quand elle parle.
- Pas de musique.

`mix.py` affiche le niveau : le premier film était à -18,6 dB (moyenne) et -1,8 dB (crête).

## Bibliothèque `sons/`

| Préfixe | Origine | Droits |
|---|---|---|
| `cc_` | CapCut | Ne semble pas couvrir une chaîne monétisée ; ne pas redistribuer |
| `fs_` | Freesound CC0 | Libre |
| `fa_` | Fish Audio | Vérifier les conditions avant de monétiser |

- Mouvements : swish, whooshS, whoosh10, whoosh-court, balayage, rafale, glisse
- Impacts : impact, impact-texte, impact-grave, impact-choc, impact-drame, choc-sourd, bois-pose, clunk, punch
- Objets : papier, papier1, papier2, papier-roule, page, billets, flash-photo, metal, trousseau, bouton, verrou, petit-verrou, radar
- Scènes : moteur, truck, horn, run, marche, vent, bird, sirene
- Petits accents : pop-motion, pop-grave, etire, rire1, rire2, grunt2

**Les sons `cc_` ne sont pas dans le dépôt GitHub** (public). S'ils manquent, demander à l'utilisateur son zip `rix-clip` et copier `modele/sons/cc_*.mp3`, ou les remplacer par des sons libres : sans eux, `mix.py` s'arrête en erreur.

`ls sons/` donne la liste exacte avec les préfixes.
