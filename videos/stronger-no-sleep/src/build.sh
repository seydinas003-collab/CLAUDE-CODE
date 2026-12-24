#!/bin/bash
# bash build.sh : rendu 1920x1080 en 2 moitiés parallèles, puis assemblage avec le son
cd "$(dirname "$0")"; W=${1:-/tmp/iffy-long}; mkdir -p $W; D=$(node -p "require('./timing.js').dur"); M=254
(node render.js $W/a.mp4 0 $M & node render.js $W/b.mp4 $M $D & wait)
printf "file '$W/a.mp4'\nfile '$W/b.mp4'\n" > $W/l.txt
ffmpeg -v error -y -f concat -safe 0 -i $W/l.txt -i ../audio/mix.wav -map 0:v -map 1:a -vf hqdn3d=2:2:3:3,scale=out_range=tv -c:v libx264 -preset fast -crf 25 -maxrate 1300k -bufsize 4M -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest ../stronger-no-sleep-long-EN.mp4 && echo OK
