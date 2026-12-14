# Top 30 from 2026

Static site for GitHub Pages. No build step.

- `index.html`, `song.html`, `style.css` — the site (the Crate × Zine design)
- `drafts/` — a page linking every earlier draft; the drafts themselves live in `v1/`–`v3/`, `crate-a/`, `crate-b/`, `zine-a/`, `zine-b/`
- `data/songs.js` — **all the words and songs**. Edit this file to change text, add songs, set YouTube IDs, or turn on the Photography / Clay menu items.
- `assets/covers/` — album art (`name.jpg`, `name.webp`, `name-500.webp`)
- `assets/fonts/` — Nyght Serif, Brassia, Prociono (OFL), Combine

## Adding a song

1. Put the album art in `assets/covers/`, e.g. `my-song.jpg` (square, about 1000px).
   Optional, smaller and faster: also add `my-song.webp` and `my-song-500.webp`. If you skip them, run `python3 tools/make_covers.py` to create them.
2. Copy a block in `data/songs.js`, set `cover: "my-song"` and `youtube: "<video id>"`.
3. Commit and push.

## Publishing

Repo Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
The site appears at `https://<your-username>.github.io/Music-Site/`, and the drafts at `/drafts/`.

## Preview locally

```
python3 -m http.server 8765
```
then open http://localhost:8765
