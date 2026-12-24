# Multiverse Saga

Needs Node.js 22.12 or newer.

```
npm install
npm run dev
```

Then open the address the terminal prints (usually http://localhost:5173).

- Character images: `public/heroes/<slug>.webp` or `.png`
- Background videos: `public/videos/<slug>.mp4`
- Optional TMDB stills: create `.env` with `VITE_TMDB_KEY=your_key` (the key is visible to site visitors)

Slugs are listed in `src/data/multiverseRoster.js`.
