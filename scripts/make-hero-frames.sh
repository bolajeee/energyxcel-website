#!/usr/bin/env bash
# Cuts the hero clips into full-size WebP frame sequences in media/hero-frames-full (not shipped).
# Needs ffmpeg. Run from the project root: npm run hero:frames
set -euo pipefail

FPS=15        # frames per second of clip kept (6 s clip -> ~91 frames)

cut_frames() {
  local src="$1" out="$2" scale="$3" quality="$4"
  rm -rf "$out" && mkdir -p "$out"
  ffmpeg -v error -i "$src" -vf "fps=${FPS},scale=${scale}:flags=lanczos,unsharp=5:5:0.6:5:5:0.0" \
    -c:v libwebp -quality "$quality" -compression_level 6 "$out/%03d.webp"
  echo "$out: $(ls "$out" | wc -l) frames, $(du -sh "$out" | cut -f1)"
}

cut_frames media/hero-source/energyxcel-hero-desktop-16x9.mp4 media/hero-frames-full/desktop 1280:-2 80
# Large screens: the AI-upscaled 1080p version of the desktop clip, if present
HD=media/hero-source/energyxcel-hero-desktop-1080p.mp4
if [ -f "$HD" ]; then
  cut_frames "$HD" media/hero-frames-full/desktop-hd 1920:-2 76
fi
cut_frames media/hero-source/energyxcel-hero-mobile-9x16.mp4  media/hero-frames-full/mobile  720:-2 74   # phones: lighter set for mobile data

# Next: npm run hero:shrink (writes the lighter set the site ships into public/hero)
