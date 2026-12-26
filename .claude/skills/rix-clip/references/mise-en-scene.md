# Mise en scène (`src/story.js`)

`build(S,mots)` renvoie la liste des plans. Réglages en tête de fichier :

- `DUR` : durée totale en secondes. Lue aussi par `mix.py` ; garder la forme `DUR=41.9`.
- `SNAPS` : photos prises dans le film `[instant, carte, texte]`. Mettre `[]` s'il n'y en a pas. La carte nommée doit exister dans ce que renvoie `cards()`, qui doit aussi renvoyer `car`.
- `AMP` : ampleur des recadrages (0,8 dans le premier film, viser 0,6). Sans effet sur les plans `rel`, ceux de moins de 4 repères et ceux qui utilisent `e:'in'`.

## Un plan : `add(début, fin, {...})`

Les plans se suivent sans trou : la fin de l'un est le début du suivant.

| Clé | Rôle |
|---|---|
| `sc` | lieu : `E` (extérieur), `R1` (cuisine), `R2` (bureau du shérif) |
| `cam` | repères de caméra `{t, p:[position], l:[point regardé], fov, e, r}` ; `r` = inclinaison en degrés |
| `rel:1` | positions de caméra relatives à la voiture |
| `ch` | personnages du plan |
| `up(t,cam)` | anime les objets : voiture, boîte aux lettres, radar, billets, cartes |
| `f`, `ext` | centre et rayon de la zone d'ombre ; `f:'car'` suit la voiture |
| `tr` | entrée du plan : `['whip',±1]` balayage, `['push']` plongée, `['pull']` recul ; 3e valeur = force |
| `dis` | fondu en secondes (0,13 sur un balayage, 0,2 pour un changement de moment) |
| `fx(t)` | `flash`, `mono`, `sat`, `gain`, `lift` |
| `jit` | tremblement de caméra (0,007 à 0,014 en voiture) |
| `imp` | instants où un choc secoue la caméra |
| `hud` | affichage du radar « X MPH / GOTCHA », dessiné par `hud()` dans `main.js` |

`e` d'un repère décrit l'arrivée sur lui : `'go'` départ vif et arrivée freinée, `'lin'` dérive lente, `'in'` accélération (plongée finale), `'s'` doux.

Schéma type d'une prise : cadre de départ, dérive `lin` 0,5 à 1 s, recadrage `go` 0,35 s, dérive `lin`, et ainsi de suite. `main.js` étale ensuite les `go` (départ 0,19 s plus tôt, arrivée 0,17 s plus tard), ajoute un léger flottement et accélère la caméra autour des raccords.

## Un personnage

`{who:'guy'|'sheriff', pos:[x,y,z], px:3072, keys:[...]}`. `px` est la taille de sa texture : 3072, ou 3584 pour un plan serré.

- `at:t=>[x,y,z]` pour un trajet, `scale` (0,86 par défaut), `car:1` pour l'asseoir au volant.
- `walk:t=>({x:décalage})` pour entrer en marchant, `run:t=>rythme` pour courir (3,4 environ), `laugh:t=>vrai/faux`, `talk:t=>talk(W,t)` pour parler sur les mots, `noblink`.

Une pose : `{t, d:durée, p:{...}}`. Durée 0,24 s par défaut avec un petit dépassement élastique. On n'écrit que ce qui change ; le reste est conservé.

| Champ | Valeurs |
|---|---|
| `eyes` | flat, wide, tiny, happy, closed, squint, angry |
| `mouth` | smirk, flat, frown, O, open, grin, teeth ; `mo` = ouverture 0 à 1 |
| `look`, `lookY` | regard, -1 à 1 (tourne aussi le visage) |
| `brow`, `browH`, `browAsym` | colère, hauteur, un sourcil levé |
| `aL`, `aR` | mains `[x, hauteur]` ; repos `[-30,76]` et `[31,76]` ; visage vers 115-125 |
| `bL`, `bR` | sens du coude, 1 ou -1 |
| `pL`, `pR` | objet tenu : bills, bill1, photoCash, photoBack, photoCuffs, ticket, envelope, envelopeOpen, camera, toast, key, cuffsHeld |
| `sL`, `sR`, `rL`, `rR` | taille et rotation de l'objet |
| `lean`, `head`, `sq`, `hy` | penché, tête, écrasement (0,95 à 1,06), tête levée |
| `sweat`, `shake`, `back`, `legs` | goutte, tremblement, vu de dos, jambes visibles |

La respiration, les balancements et les clignements s'ajoutent tout seuls (`alive`).

Bon jeu : anticipation (`sq:.95`), action, dépassement (`sq:1.05`), puis retour. Un silence figé (`noblink`) juste avant une grosse chute.

**Nouveau personnage** : ajouter une entrée à `CAST` dans `src/puppet.js` avec `body` (3 couleurs), `w`, `h`, `cloth()`, `hair()`, et si besoin `stache()` ou `hatY`. Passer les grandes formes par `gel()` pour garder la brillance. **Nouvel objet tenu** : ajouter une fonction à `PROPS`.

## Repères du décor

Unités en mètres, y vers le haut.

- **Extérieur** : route le long de z, voie de la voiture x=1,85, **avant de la voiture vers -z**. Personnage devant la boîte aux lettres `[5.05,0,1.86]`, boîte `[6.15,0,2.6]`, maison centrée sur `[18.6,0]`, grand arbre `[10.4,-9.2]`, radar `[5.95,-138]`.
- **Cuisine** : table centrée sur `[.35,.845,.35]`, personnage derrière la table `[.3,0,-.82]`, debout à gauche `[-.75,0,-.35]`.
- **Bureau** : plateau `[0,.9,.15]`, shérif `[0,.1,-.62]`.

Commandes d'objets : `mb.open(0..1)`, `mb.up(0..1)` (drapeau), `mb.env.visible` ; `rd.set('94',flash,alerte)` ; `ride(z,x,angle)` puis `E.car.drive(distance,volant,t,vibration,mph)` ; `puff(...)` poussière des roues ; `flutter(...)` billets qui volent ; `C.ticket.face(cam,[position],...)` carte tenue face caméra.

## Erreurs déjà faites

- Voiture invisible en passant le radar : la faire passer plus tôt et cadrer plus large.
- Tête coupée au-dessus de la table, conducteur caché par le montant : vérifier une planche à chaque recadrage.
- Balayages en traînées visibles : réduire l'amplitude, pas la netteté.
- Dernière vérification oubliée : un objet important derrière le sous-titre (y entre 1300 et 1400).
