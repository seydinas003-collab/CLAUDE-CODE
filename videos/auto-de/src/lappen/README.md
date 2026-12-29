# Video 6: Führerschein-Umtausch
Arbeitsordner mit allen Dateien aus diesem Ordner, `Inter.woff2` (= ../fonts/Inter-700.woff2) und `v6.mp3` (Stimme).
1. `python3 cap.py` Untertitel, `python3 ton.py ../` Musik und Effekte (`bg.wav`)
2. `python3 bild.py <clips>` schneidet die realen Aufnahmen (`bild.mp4`)
3. `node overlay.js probe 0.4,8.5` Einzelbilder; `node overlay.js 0 4` bis `3 4` Endbild; mit `ohne` am Ende ohne Kontoname
4. Stimme und Musik mischen (-14 LUFS), Teile verbinden
