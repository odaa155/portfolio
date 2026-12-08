#!/usr/bin/env bash
# Turns the background clips into the numbered frames the site scrubs through.
#   tools/build-sequence.sh
# Reads   media-src/desktop/c*.mp4 and media-src/mobile/c*.mp4 (played in name order)
# Writes  public/seq/d/0001.webp ... and public/seq/m/0001.webp ..., plus src/data/seq.json
set -euo pipefail
cd "$(dirname "$0")/.."

build() { # name  source-dir  fps  width  quality
  local name=$1 src=$2 fps=$3 width=$4 q=$5 out="public/seq/$1"
  local clips=("$src"/c*.mp4) inputs=() filter="" n=0
  rm -rf "$out"; mkdir -p "$out"
  for c in "${clips[@]}"; do
    inputs+=(-i "$c")
    # drop the first frame of every clip after the first: it repeats the previous last frame
    if [ $n -eq 0 ]; then filter+="[$n:v]setpts=PTS-STARTPTS[v$n];"
    else filter+="[$n:v]trim=start_frame=1,setpts=PTS-STARTPTS[v$n];"; fi
    n=$((n+1))
  done
  local cat=""; for i in $(seq 0 $((n-1))); do cat+="[v$i]"; done
  filter+="${cat}concat=n=$n:v=1:a=0,fps=$fps,scale=$width:-2:flags=lanczos[out]"
  ffmpeg -v error -y "${inputs[@]}" -filter_complex "$filter" -map "[out]" \
    -c:v libwebp -quality "$q" -compression_level 6 -preset photo "$out/%04d.webp"
  local count; count=$(ls "$out" | wc -l)
  local dims; dims=$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0:s=x "$out/0001.webp")
  echo "\"path\": \"/seq/$name/\", \"count\": $count, \"width\": ${dims%x*}, \"height\": ${dims#*x}"
}

D=$(build d media-src/desktop 12 1280 58)
M=$(build m media-src/mobile 10 720 56)
printf '{\n  "desktop": { %s },\n  "mobile": { %s }\n}\n' "$D" "$M" > src/data/seq.json
cat src/data/seq.json
du -sh public/seq/d public/seq/m
