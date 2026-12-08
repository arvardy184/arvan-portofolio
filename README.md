# Arvan Yudhistia — Personal Website

A warm, collected-over-time personal website built with Next.js 15 static export and Netlify Functions.

- Design specification: `docs/superpowers/specs/2026-11-29-personal-site-redesign-design.md`
- Implementation plan: `docs/superpowers/plans/2026-11-29-personal-site-redesign.md`

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run test       # vitest run
npm run typecheck  # tsc --noEmit
npm run build      # velite + RSS feed + static export to ./out
```

## Adding Content

### 1. Memories (Photographs & Personal Artifacts)
- Place original full-color images in `public/memories/` (never pre-convert to grayscale).
- Add entries to `data/memories.ts` with `status: "published"`, genuine `caption`, `date`, optional `place`, and optional `story` (shown on the back of the print when flipped).
- Mark up to 3 items `featured: true` for the homepage scrapbook. When `data/memories.ts` has no published entries, the homepage Memories section stays hidden automatically.

### 2. Workbench (Verified Work, Research & Experiments)
- Add or update entries in `data/collection.ts` (`works`).
- Set `category` (`"work" | "research" | "experiment"`) and `stageLabel` (`"Production" | "Shipped" | "Research" | "Experiment" | "Archived"`). Only `status: "published"` items render.

### 3. Commonplace (Notes & Today I Learned)
- Add markdown files in `content/notes/*.mdx` or `content/til/*.md` with frontmatter (`title`, `date`, optional `excerpt`, optional `draft: true`).
- Running `npm run build` compiles collections via `velite` and updates `public/feed.xml`.

## Live YouTube Music, Spotify & Letterboxd Setup

### YouTube Music (`ytmusicapi` → GitHub Actions → Gist)
1. Locally run `pip install ytmusicapi && ytmusicapi browser` to generate `browser.json`.
2. Create an unlisted GitHub Gist containing a file named `ytmusic-now.json` (`{}`).
3. Add three GitHub Repository Secrets (`Settings → Secrets and variables → Actions`):
   - `YTMUSIC_AUTH_JSON`: contents of `browser.json`
   - `YTMUSIC_GIST_ID`: your Gist ID
   - `GIST_TOKEN`: a GitHub personal access token with `gist` scope
4. Run the **Sync YouTube Music Now Playing** workflow once (it also runs every 30 minutes automatically), then set `YTMUSIC_GIST_RAW_URL` in Netlify Site Settings (and `.env.local` for local dev) to the raw Gist URL (`https://gist.githubusercontent.com/<user>/<gist_id>/raw/ytmusic-now.json`).

### Spotify (optional)
If you also configure `SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET`, and `SPOTIFY_REFRESH_TOKEN`, `netlify/functions/now-playing.ts` checks Spotify first and falls back to YouTube Music.

- Letterboxd watching trace is fetched at build time from `https://letterboxd.com/arvardy/rss/`. Missing credentials or network timeouts degrade silently and never fail the build.

## Deploy

`netlify.toml` runs `npm run build`, publishes `out/`, and bundles `netlify/functions`.
