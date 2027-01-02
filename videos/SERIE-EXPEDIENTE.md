# Série @expedientesalvaje : guide de production
Demande : 3 vidéos par jour, chacune avec un CTA. Espagnol, vrais plans, jamais de 2D, filigrane @expedientesalvaje. Respecter `REGLES-YOUTUBE.md`. Sujets et recette : `VEILLE-NICHE.md` (prendre d'abord dans la banque d'idées, rayer celles qui sont faites).

## Animaux déjà faits
1 hipopótamo · 2 cocodrilo · 3 pulpo · 4 mosquito · 5 gato · 6 medusa (dossier) · 7 elefante (interrogatoire) · 8 pingüino (procès) · 9 sueño : éléphant, girafe, chat, canard (hôtel de nuit) · 10 tortuga (« et si tu étais... ») · 11 perezoso (mission, 20 s) · 12 perro (lettre, Nouvel An) · 13 conejo (notice) · 14 panda (entretien d'embauche, 24 s) · 15 bostezo : tigre, lions, chiens (défi, 22 s) · 16 jirafa (service des retours) · 17 nidos : pic, cigogne, mésange, tisserin (visite immobilière) · 18 dentista : crocodile et oiseau (démenti, 20 s) · 19 casting : tigre, ours polaire, Komodo · 20 barco : fourmis de feu (consignes à bord) · 21 ballena : baleine à bosse (émission de radio)
Sans vidéo exploitable sur Pexels : orca, koala.

## Varier vraiment (règle YouTube)
- Les 3 vidéos du jour ont 3 formes de récit différentes : dossier, interrogatoire, procès, duel, enquête à rebours, faux coupable, témoin, carte du crime, vrai ou faux... Ne pas reprendre une forme utilisée la veille.
- Ne pas remettre systématiquement « Y ahora, el giro » et « Caso cerrado ».
- `MUSICA` propre à chaque vidéo (tempo, basses, mélodie, batterie). Durées : 30 à 45 s par défaut, une des trois en 18 à 25 s.
- Apporter un point de vue : humour, question, nuance scientifique. Pas de détresse animale ni de sang.
- CTA parlé reformulé à chaque fois (question pour les commentaires + « sígueme »), et bouton `CTA=(début, fin, 'SÍGUEME')` dans `planos.py`.

## Livraisons
- 27/12/2026 : medusa, elefante, pingüino
- 28/12/2026 : sueno, tortuga, perezoso
- 29/12/2026 : perro, conejo, panda
- 30/12/2026 : bostezo, jirafa, nidos
- 31/12/2026 : dentista, casting, barco
- 02/01/2027 : ballena (une seule, à la demande)

Depuis le 01/01/2027 : production quotidienne en pause, attendre le feu vert de l'utilisateur à chaque fois.

## Statistiques
Noter ici ce que l'utilisateur envoie (vues, % ayant choisi de regarder, % regardé, abonnés gagnés) et ajuster les sujets.

## Étapes
1. Vérifier les faits (recherche web, sources sérieuses) ; nuancer les estimations ; les noter dans le README.
2. Clips Pexels : `https://www.pexels.com/download/video/ID/` ; `herramientas/hoja.sh` pour les voir. Ne pas présenter une espèce pour une autre.
3. Voix Fish Audio a335d470fff248e8890dce6550a2874b, `es`, timestamps ; puis `herramientas/palabras.py`. Économiser les crédits (demande du 30/12/2026) : 1 crédit par octet, donc texte relu et définitif avant l'envoi, une seule prise par vidéo, jamais de voix refaite pour un défaut de montage ; après une coupure, regarder l'historique avant de relancer.
4. Écrire `planos.py`, contrôler avec `herramientas/previa.py`, rendre avec `hipopotamo/src/montaje.py`.
5. Contrôler durée, volume (-14 LUFS) et planche d'images. Livrer avec titre et description honnêtes, sources comprises.
6. Mettre à jour la liste ci-dessus, commit et push. Les mp4 ne vont pas dans le dépôt.
