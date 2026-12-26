# Installation et dépannage

## Ce qu'il faut

- Windows, Node.js, Google Chrome dans `C:/Program Files/Google/Chrome/Application/chrome.exe` (sinon, définir la variable `CHROME_PATH` ; tout est réglé dans `chrome.mjs`), une carte graphique.
- `ffmpeg` et `ffprobe` dans le terminal, Python 3.10 ou plus avec `numpy` et `opencv-python`.
- Dans le dossier de la vidéo, `npm ci` installe Three.js, puppeteer-core et les polices (environ 55 Mo, connexion nécessaire). Demander l'accord avant d'installer autre chose.

## Session cloud Linux (sans carte graphique)

`chrome.mjs` choisit tout seul Chromium et le rendu logiciel. Installer `opencv-python-headless` pour `cam.py`, et lancer `python3` au lieu de `python`. Testé le 2026-12-26 avec le film d'exemple : `npm ci`, `mix.py`, `strip.mjs` et `export.mjs` à 1 échantillon fonctionnent. Mais c'est très lent : environ 2,7 s par image à 1 échantillon sur 4 coeurs (environ 1 h pour 42 s de film). Le rendu final à 24 échantillons n'a pas été testé : le faire de préférence sur un PC avec carte graphique.

## Clé OpenSpeaker

`voix.py` lit la variable utilisateur `OPENSPEAKER_API_KEY`. Ne jamais l'afficher, l'écrire dans un fichier ni la demander dans la discussion. Si elle manque, l'utilisateur la crée lui-même dans les variables d'environnement de Windows.

## Refaire le film d'exemple (sans crédit)

Copier `modele/` puis `exemple/audio/` dans la copie, lancer `npm ci`, `python mix.py`, et exporter. Dans ce modèle, quatre valeurs propres au premier film ont été sorties du moteur pour devenir des réglages (`SNAPS`, `AMP`, `DUR` lu par `mix.py`, dossier `sons/` local), et la marche n'est plus bloquée dans les 5 premières secondes. Ces retouches ont été vérifiées sur une planche de 6 images et sur `mix.py`, pas sur un export complet.

## Problèmes connus

| Symptôme | Cause et solution |
|---|---|
| La page n'est jamais prête | Erreur dans `story.js` ou `audio/mots.json` absent : lire la ligne `ERR` affichée |
| Une modification ne se voit pas à l'export | Les images existantes sont sautées : exporter dans un dossier neuf |
| `ffmpeg` refuse les images du brouillon | Avec 1 échantillon ce sont des JPEG nommés `.png` : ajouter `-c:v mjpeg` avant `-i` |
| Port déjà pris | Un port différent par processus |
| Rendu très lent | Fermer les autres pages 3D, rester à 3 processus |
| Son coupé avant la fin | `DUR` doit couvrir la dernière image et la dernière phrase |
