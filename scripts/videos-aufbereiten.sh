#!/bin/zsh
# Kodiert Lucas Videos fürs Web und zieht die Startbilder an den freigegebenen Sekunden.
# Die Originale werden nur gelesen. Aufruf: zsh scripts/videos-aufbereiten.sh
# Vorgabe: H.264, 720x1280, CRF 24-26, AAC, +faststart, je unter 15 MB.
set -e
cd "$(dirname "$0")/.."
D="$HOME/Desktop/Referenzen"
mkdir -p public/videos .cache/medien/poster

enc() { # Quelle, Name, CRF
  ffmpeg -y -v error -i "$1" -vf "scale=720:1280:flags=lanczos,format=yuv420p" \
    -c:v libx264 -preset slow -crf "$3" -profile:v high -level 4.0 -g 60 \
    -c:a aac -b:a 128k -ac 2 -movflags +faststart "public/videos/$2.mp4"
}
poster() { # Quelle, Name, Sekunde
  ffmpeg -y -v error -ss "$3" -i "$1" -frames:v 1 -vf "scale=720:1280:flags=lanczos" -q:v 2 ".cache/medien/poster/$2.jpg"
}

poster "$D/Neobank/fertiges Video/neobank_luca_v3.mp4" neobank 18.40
poster "$D/Supplements/fertiges Video/supplements_luca_v2.mp4" supplements 1.0
poster "$D/AI Lernplattform/fertiges Video/lernplattform_luca_v5.mp4" ai-learning-platform 1.0
poster "$D/Matcha Land/matcha-video.mp4" matcha-land 67.0

enc "$D/Neobank/fertiges Video/neobank_luca_v3.mp4" neobank 25
enc "$D/Supplements/fertiges Video/supplements_luca_v2.mp4" supplements 25
enc "$D/AI Lernplattform/fertiges Video/lernplattform_luca_v5.mp4" ai-learning-platform 25
enc "$D/Matcha Land/matcha-video.mp4" matcha-land 25

ls -la public/videos
