# A tiny love story

A pink English confession experience: open an animated envelope, meet original Dudu–Bubu-inspired bear illustrations, try the mischievous No button, say Yes, enjoy a Three.js heart fountain and a giant love reveal, then open all five memories. The album supports a full-size viewer, arrow keys and 4K-size downloads. Replay and a direct album shortcut are included.

Concept reference inspected locally: `D:\cute\reference-confess` from https://github.com/zukahai/confess-crush. This implementation uses original SVG artwork and vanilla JavaScript rather than copying the reference's jQuery popups or forced reply input.

The user-provided Falak Tak MP3 is included directly in `public/audio/falak-tak.mp3`. Opening the letter starts the looping soundtrack at 45% volume. The header Play/Pause control works throughout the experience and respects a manual pause. Playback no longer needs YouTube.

## Run locally

```sh
npm install
npm run photos
npm run dev
```

`npm run build` creates the production site in `dist`. `npm run preview` previews it locally.

Photos live in `public/photos`. Originals are retained. The photo script produces efficient WebP previews and sharpened 3840px long-edge JPEG upscales for the download button. Upscaling does not recover real missing detail. Edit captions and the letter in `src/main.js`, colors and layout in `src/style.css`.

The Three.js fountain is generated locally and has a decorative fallback when WebGL is unavailable. Animations respect reduced-motion preferences. Google Fonts are optional; system fallbacks work offline. The former scrapbook implementation is saved in `src/scrapbook-backup.js` and `src/scrapbook-backup.css`. Photos are public assets when deployed.
