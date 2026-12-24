# Multiverse Saga

Needs Node.js 22.12 or newer.

```
npm install
npm run dev
```

Then open the address the terminal prints (usually http://localhost:5173).

- Character cutouts: `public/heroes/<slug>-<variant>.png` or `public/heroes/<slug>.png` (also `.webp`)
- Background videos: `public/videos/<slug>-<variant>.mp4` or `public/videos/<slug>.mp4`
- Your own relic art: `public/relics/<id>.png` (aegis, core, mjolnir, blade, serum, crest)
- Your own universe logos: `public/logos/<id>.svg` (marvel, dc, boys, invincible)
- Optional TMDB stills: create `.env` with `VITE_TMDB_KEY=your_key` (the key is visible to site visitors)

Slugs are listed in `src/data/multiverseRoster.js`.
