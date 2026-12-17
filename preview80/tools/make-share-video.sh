#!/bin/sh
# يصنع نسخة المشاركة من حلقة بودكاست: نفس الفيديو + شريط اسم الكنيسة أسفل الصورة.
# الاستعمال: tools/make-share-video.sh pod-ep5.mp4 pod-s5.mp4
# يحتاج: google-chrome (لرسم النص العربي صح) و ffmpeg.
set -e
IN="$1"; OUT="$2"
[ -z "$IN" ] || [ -z "$OUT" ] && { echo "usage: make-share-video.sh <clean.mp4> <share.mp4>"; exit 2; }
TMP=$(mktemp -d)
google-chrome --headless=new --no-sandbox --disable-gpu --hide-scrollbars \
  --virtual-time-budget=2000 --default-background-color=00000000 --window-size=854,200 \
  --screenshot="$TMP/strip_full.png" "file://$(cd "$(dirname "$0")" && pwd)/share-strip.html" >/dev/null 2>&1
ffmpeg -y -v error -i "$TMP/strip_full.png" -vf "crop=854:56:0:144" "$TMP/strip.png"
ffmpeg -y -v error -i "$IN" -i "$TMP/strip.png" -filter_complex "[0:v][1:v]overlay=0:H-h" \
  -c:v libx264 -crf 23 -preset veryfast -pix_fmt yuv420p -c:a copy -movflags +faststart "$OUT"
rm -rf "$TMP"
ls -l "$OUT"
