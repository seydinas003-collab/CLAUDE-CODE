#!/bin/bash
# Partie 1 : sous-titres, son, images (4 processus), montage
set -e; cd "$(dirname "$0")"; python3 aligner.py >/dev/null
python3 audio.py & A=$!
n=1405; for i in 0 1 2 3; do node rendu.js seg $((n*i/4)) $((n*(i+1)/4)) build/s$i.mp4 & P="$P $!"; done; for p in $A $P; do wait $p; done
printf "file 's%s.mp4'\n" 0 1 2 3 > build/l.txt
ffmpeg -v error -y -f concat -safe 0 -i build/l.txt -i build/son1.wav -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart ../partie-1.mp4
