# Duell 100 gegen 130 (3D, 64,4 s)
1. `npm i three esbuild`, `CarConcept.glb` (glTF-Binary) aus KhronosGroup/glTF-Sample-Assets und `Inter.woff2` (= ../fonts/Inter-700.woff2) hier ablegen
2. `npx esbuild szene.js --bundle --minify --outfile=b.js`
3. `node render.js <k> 4` für k = 0..3 (3D-Bilder), dann `python3 cap.py`, `node overlay.js <k> 4` (Einblendungen)
   Mit `ohne` als drittem Argument von overlay.js: Fassung ohne Kontoname
4. `python3 ton.py ..` (Musik, Motoren), mit Sprecher (Fish Audio „Bao DE2 Chau“, s3-pro) mischen, `fin0..3.mp4` verketten
