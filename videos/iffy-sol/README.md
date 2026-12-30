# Dans ma ville, ton ombre coûte 10 € le mètre (@iffystix)

Trois vidéos verticales 1440 × 2560, 30 images/s, avec filigrane @iffystix : `video-en.mp4`, `video-fr.mp4`, `video-de.mp4`.

## L'histoire
La mairie facture les ombres au mètre : 10 € à midi, 400 € au coucher du soleil. Léo trouve la parade, un parasol : sous l'ombre du parasol, il n'a plus la sienne. Toute la ville l'imite. Le maire riposte avec un ventilateur géant. Mais lui n'a pas d'ombre : il les a toutes perdues au bingo, contre Mamie. Et Mamie a son propre tarif : un bisou par ombre.

## Ce qui vient de la référence, ce qui est original
Référence : la vidéo de @tikcast_fr, « Dans cette ville, toucher le sol coûte 10 € ». Repris : le principe « une chose banale devient payante dans une ville » et le rythme rapide.
Original : l'idée de l'ombre, le texte, les gags, la ruse, le retournement, la fin, les personnages, les décors et les voix.

## Publication
| | Titre | Description |
|---|---|---|
| FR | Dans ma ville, ton ombre coûte 10 € le mètre | Et au coucher du soleil, c'est la ruine. Tu ferais quoi à sa place ? #animation #stickman #histoire #drole |
| EN | In my town, your shadow costs $10 a yard | And at sunset, you're broke. What would you do? #animation #stickman #story #funny |
| DE | In meiner Stadt kostet dein Schatten 10 € pro Meter | Und bei Sonnenuntergang bist du pleite. Was würdest du tun? #animation #strichmännchen #geschichte #lustig |

## Refaire la vidéo
`npm i`, puis `python3 voix.py` (minutages des voix) et `bash rendu.sh <dossier temporaire>`.
Textes dans `script-*.txt`, mise en scène dans `src/story.js` (écrite sur les temps de `src/temps-ref.json`), décor dans `src/ville.js`, bruitages dans `mix.py`.
Voix Fish Audio s3-pro : Energetic Male (EN), Voix Mâle Dynamique ralentie à 0,92 (FR), BEN CASUAL (DE). Pas de musique.
