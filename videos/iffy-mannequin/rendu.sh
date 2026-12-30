#!/bin/bash
# rendu.sh dossier : brouillon des 3 langues, 3 processus en parallele ; reprend ou il s'est arrete
D=$1;cd "$(dirname "$0")"
for l in ${2:-en fr de};do
 python3 mix.py $l;N=$(python3 -c "import wave;print(int(wave.open('audio/$l/mix.wav').getnframes()/1600))")
 for k in 0 1 2;do L=$l node export.mjs $((8171+k)) $D/$l $((N*k/3)) $((N*(k+1)/3)) 1 > $D/$l$k.log 2>&1 & sleep 4;done;wait
 ffmpeg -v error -y -framerate 30 -c:v mjpeg -i $D/$l/%05d.png -i audio/$l/mix.wav -vf "scale=in_color_matrix=bt601:in_range=pc:out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -preset medium -crf 18 -maxrate 24M -bufsize 36M -profile:v high -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 256k -shortest -movflags +faststart video-$l.mp4;echo "$l $N termine"
done
