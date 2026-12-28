# Airdrop secured, the Telegram buybot loop

A 4.6 second loop, 1280 x 720, 30 frames a second, no sound. The MP4 is the one to use. The GIF is for a bot that only takes a GIF.

- Telegram's `sendAnimation` takes a GIF or a silent H.264 MP4, up to 50 MB for a bot (Bot API, read 28 Dec 2026). WebM is its sticker format, 512px and 3 seconds at most.
- It opens on the finished frame, because that is what Telegram shows before it plays.
- The art is the dashboard's, from `public/airdrop` on claude/rtx-dash-airdrop-buy 5b2de74e.

To render it again, put a link named `pub` to the dashboard's `public` folder and a copy of `gsap.min.js` beside `scene.html`, then run

```bash
node render.cjs frames 30
```

```bash
ffmpeg -framerate 30 -i frames/%04d.png -vf "scale=1280:720:flags=lanczos:out_color_matrix=bt709:out_range=tv,format=yuv420p" -an -c:v libx264 -profile:v high -level 4.0 -preset veryslow -crf 19 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -movflags +faststart remittix-airdrop-secured.mp4
```
