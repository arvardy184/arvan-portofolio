# Personal Site Redesign — Implementation Plan

**Goal:** Build Arvan's personal corner of the internet following the approved warm archival direction: pixel wordmark (`Silkscreen` only on the name), mixed typography, short personal-first letter with unboxed selective sidenotes, signature **Memories** scrapbook + `/memories` chronological archive, structured **Open Workbench** (`work`, `research`, `experiment`), editorial **Commonplace Book** (`velite` markdown + RSS), live Spotify/Letterboxd "Right now" line + `/now`, `/text` plain-text route, and restrained interactive details.

**Architecture:** Next.js 15 App Router with static export (`output: "export"`, `trailingSlash: true`) deployed to Netlify (`out/`). Runtime Spotify now-playing uses a standalone Netlify Function (`/.netlify/functions/now-playing`) with build-time recently-played fallback. Fonts are self-hosted via `next/font/google`. Notes/TIL content is typed via `velite`. The previous contact-sheet UI is archived to `_previous/2026-11-29/`.

**Tech Stack:** Next.js 15, React 19, TypeScript, Tailwind CSS 3, `next-themes`, `velite`, `@tailwindcss/typography`, `feed`, Netlify Functions, Vitest.

**Spec:** `docs/superpowers/specs/2026-11-29-personal-site-redesign-design.md`

---

## Global Constraints

- **Static export only:** `output: "export"`, `trailingSlash: true` — no Next API routes; runtime data via Netlify Functions only.
- **Approved Warm Light & Quiet Dark palette:**
  - Light: `--bg #FAF6EE`, `--mat #F1EADE`, `--paper #FFFDF8`, `--ink #211D18`, `--sub #5E554B`, `--faint #7A6F62`, `--rule #E4DACB`, `--dot #D2C5B1`, `--orange #D94B14`.
  - Dark: `--bg #131414`, `--mat #191B1B`, `--paper #1C1E1E`, `--ink #ECECE8`, `--sub #A2A39E`, `--faint #747671`, `--rule #282A2A`, `--dot #313434`, `--orange #F27542`.
- **Strict Typographic Boundaries:**
  - `Silkscreen`: **wordmark ONLY** (`ARVAN YUDHISTIA`).
  - `Plus Jakarta Sans` (`400`/`500`): personal letter & Workbench.
  - `Newsreader`: Commonplace reading prose & field notes.
  - `JetBrains Mono`: live trace, nav, dates, metadata, Malang postmark, `/text`.
  - `Caveat`: genuine personal annotations & Memory captions/reverses only.
- **Strict Visual & Anti-Slop Rules:**
  - Dot-grid background restricted **strictly** to the Memories archival mat (`--mat`).
  - Unboxed typographic margin notes with small circular number markers — **never** a left-border stripe or tinted callout box.
  - Signal Orange kept restrained — never applied decoratively across every heading or element.
  - Friendly soft shapes (rounded Memories mat on desktop, rounded print frames & inner photo corners, circular sidenote indices).
  - **No `cmdk`, no grayscale-to-color gallery tricks, no Aceternity/Magic UI, no fake code syntax in prose, no prototype instructions in production copy.**
- **Strict Content Integrity:**
  - Never invent personal copy, handwritten captions/jokes, photographs, books, films, songs, or achievements.
  - Hide empty content sections in production until authentic material is supplied (support optional local dev fixtures only behind `NEXT_PUBLIC_FIXTURES=1`, never in production builds).
- **Accessibility & Motion:** Keyboard-accessible everywhere, WCAG AA+ contrast in Light & Dark, `prefers-reduced-motion` respected, mobile touch scrolling never blocked by drag handlers.

---

## Review Focus

- **Mobile experience (`360px–390px`):** Compact header/letter rhythm, sidenotes collapsed until tapped, Memories drag disabled (scroll-safe) while `Flip ↻` works smoothly, Malang postmark renders inline without overlapping location text.
- **Unpublished empty states:** When `data/memories.ts` or `content/notes/` is empty in production, empty sections hide cleanly rather than rendering broken boxes or fictional placeholders.
- **Spotify / Letterboxd failure safety:** Missing env vars, nothing playing, expired token, or unreachable Letterboxd RSS never break `next build` or throw runtime errors.
- **Reduced motion & No-JS:** Pulse dot becomes static, Memory photo flip becomes instant/fade swap, core content and `/text` remain readable without JavaScript.

---

## Task 1: Foundation — Archive Old UI, Theming, Tokens, Mixed Fonts, Test Harness

**Files:**
- Move: `app/(index)/`, `components/chrome/`, `components/collection/` → `_previous/2026-11-29/` (keep `data/collection.ts`, `lib/cn.ts`, reusable helpers)
- Modify: `package.json` (add `next-themes`, devDeps `vitest`, `@vitejs/plugin-react`, `@testing-library/react`, `@testing-library/jest-dom`, `jsdom`, `"test": "vitest run"`), `tailwind.config.js`, `app/globals.css`, `app/layout.tsx`
- Create: `vitest.config.ts`, `components/theme/theme-provider.tsx`, `components/theme/theme-toggle.tsx`, `app/page.tsx` (clean shell)

- [ ] **Step 1:** Install `next-themes` and Vitest + Testing Library dev dependencies; add `"test": "vitest run"` to `package.json`.
- [ ] **Step 2:** Archive previous contact-sheet UI (`app/(index)/`, `components/chrome/`, `components/collection/`) to `_previous/2026-11-29/` and remove obsolete imports (`motion` / Aceternity remnants if unused).
- [ ] **Step 3:** Configure `app/globals.css` with `:root` (warm archival Light) and `.dark` (quiet Dark) CSS variables plus `color-scheme` and `.memories-mat` dot-grid utility; map semantic tokens (`bg`, `mat`, `paper`, `ink`, `sub`, `faint`, `rule`, `orange`, `orange-soft`) and font families (`pixel`, `sans`, `serif`, `mono`, `hand`) in `tailwind.config.js`.
- [ ] **Step 4:** Load `Silkscreen`, `Plus_Jakarta_Sans`, `Newsreader`, `JetBrains_Mono`, and `Caveat` via `next/font/google` in `app/layout.tsx`, attach their `.variable` classes + `suppressHydrationWarning` on `<html>`, and wrap with `<ThemeProvider attribute="class" defaultTheme="system" enableSystem>`.
- [ ] **Step 5:** Implement hydration-safe `<ThemeToggle>` (quiet mono text button, accessible `aria-label`). Verify `npm run typecheck` and clean light/dark switching without flash.
- [ ] **Step 6:** Commit: `feat: warm archival foundation, mixed typography, theming; archive old UI`.

---

## Task 2: Header, Quiet Navigation, Live Trace Shell & Personal Letter with Unboxed Sidenotes

**Files:**
- Create: `lib/profile.ts`, `components/home/site-header.tsx`, `components/home/now-trace.tsx`, `components/home/personal-letter.tsx`
- Create tests: `components/home/now-trace.test.tsx`, `components/home/personal-letter.test.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1 (tests):**
  - `now-trace.test.tsx`: omits empty items cleanly; renders `Listening` and/or `Watching` in mono when data exists; never renders placeholder strings when empty.
  - `personal-letter.test.tsx`: clicking inline anchor `[1]` activates sidenote `1` (`aria-expanded` / active state); on narrow screens inactive sidenotes stay collapsed until tapped and can be dismissed via `×`.
- [ ] **Step 2:** Populate `lib/profile.ts` with verified identity, short ~60–90 word factual stand-in intro (clean production-ready prose — zero prototype disclaimers or code syntax), quiet primary navigation links (`Memories` when populated, `Workbench`, `Commonplace`, `Now`, `Résumé ↗`), and verified elsewhere links from `data/collection.ts`.
- [ ] **Step 3:** Build `<SiteHeader>` (`Silkscreen` pixel wordmark ONLY on `ARVAN YUDHISTIA`, live orange pulse dot + `Indonesia`, quiet nav + `<ThemeToggle>`, `<NowTrace>`).
- [ ] **Step 4:** Build `<PersonalLetter>` with **unboxed editorial sidenotes** (small `18px` circular numbered badges that fill orange when active; ZERO left-border line, ZERO tinted callout container; desktop `540px / 260px` asymmetric layout, mobile tap-to-open inline).
- [ ] **Step 5:** Run `npm run test` & `npm run typecheck`; verify 360px/390px and desktop layout.
- [ ] **Step 6:** Commit: `feat: header, quiet nav, short personal letter and unboxed sidenotes`.

---

## Task 3: Memories (Signature Feature) — Featured Scrapbook & `/memories` Archive

**Files:**
- Create: `data/memories.ts`, `lib/memories.ts`, `components/memories/memory-print.tsx`, `components/memories/memories-scrapbook.tsx`, `app/memories/page.tsx`
- Create tests: `components/memories/memory-print.test.tsx`, `lib/memories.test.ts`
- Modify: `app/page.tsx`

- [ ] **Step 1 (tests):**
  - `lib/memories.test.ts`: filters strictly to `status === "published"`, sorts chronologically newest-first, selects `featured` items for homepage, and excludes fixtures in production builds.
  - `memory-print.test.tsx`: renders full-color image (never grayscale) with handwritten caption; clicking `Flip ↻` reveals back story, place, and date (`aria-pressed` / accessible state) and `Front ↺` returns; handles memories without a back story gracefully (no unnecessary flip control if no reverse content exists).
- [ ] **Step 2:** Define typed `MemoryItem` schema in `data/memories.ts`: `id`, `kind: "photograph" | "artifact"`, `status: "published" | "draft"`, `featured?: boolean`, `src`, `width`, `height`, `alt`, `caption`, `date`, `place?`, `story?`. Keep production array strictly empty until Arvan adds real photos/artifacts (optional dev-only fixture preview behind `NEXT_PUBLIC_FIXTURES=1`).
- [ ] **Step 3:** Build `<MemoryPrint>` with friendly rounded print framing (`rounded-xl` print stock, `rounded-lg` full-color photo, `Caveat` caption & reverse story, accessible `Flip ↻` / `Front ↺` button, reduced-motion instant swap fallback).
- [ ] **Step 4:** Build `<MemoriesScrapbook>` on the warm linen dot-grid mat (`.memories-mat`, rounded `20px` on desktop) placed **before Workbench** on the homepage:
  - Optional pointer dragging enabled **strictly** on desktop fine-pointer viewports (`pointer: fine` & `>= 760px`) with a quiet `Reset` button once moved.
  - Dragging completely disabled on mobile/touch (`< 760px` or coarse pointer) so scrolling and tap targets remain effortless.
  - Returns `null` on homepage when no published memories exist (never publishes fake material).
- [ ] **Step 5:** Build dedicated `/memories` chronological archive page supporting photographs and personal artifacts (original aspect ratios, full color, year/type grouping once populated, clean quiet empty state if none published yet).
- [ ] **Step 6:** Run tests and typecheck. Commit: `feat: Memories featured scrapbook and /memories chronological archive`.

---

## Task 4: Open Workbench & `/work/[slug]` Detail Pages

**Files:**
- Create: `lib/workbench.ts`, `components/workbench/workbench-section.tsx`, `app/work/[slug]/page.tsx`
- Create tests: `lib/workbench.test.ts`, `components/workbench/workbench-section.test.tsx`
- Modify: `data/collection.ts` (support `category: "work" | "research" | "experiment"` and explicit `stageLabel?: "Production" | "Shipped" | "Research" | "Experiment" | "Archived"` without breaking verified items), `app/page.tsx`

- [ ] **Step 1 (tests):**
  - `lib/workbench.test.ts`: returns only published verified Workbench items (`Okejek`, `ISO Document Management`, `Employee Attendance System`) and supports research/experiment categories with explicit status labels.
  - `workbench-section.test.tsx`: renders structured ruled rows using native `<details>/<summary>`, shows `Production` status on Okejek, includes expandable `Background, education & direction` row (`Universitas Brawijaya 3.91 GPA`, `MAGE X`, `Product → Forward Deployed Engineering`), and links to `/work/[slug]`.
- [ ] **Step 2:** Implement `<WorkbenchSection>` with clean horizontal hairlines, natural readable metadata (no pill badges, no fake `stack = [...]` syntax), Okejek expanded on desktop while mobile starts compact for scannable reading.
- [ ] **Step 3:** Implement static `/work/[slug]/page.tsx` (`generateStaticParams` from published Workbench entries) for deeper context, screenshots (only when supplied), and external links (e.g., Okejek Play Store).
- [ ] **Step 4:** Run tests and `npm run typecheck`. Commit: `feat: Open Workbench ledger and /work/[slug] pages`.

---

## Task 5: Commonplace Book & Markdown Pipeline (`velite`)

**Files:**
- Create: `velite.config.ts`, `lib/content.ts`, `components/commonplace/commonplace-section.tsx`, `app/notes/page.tsx`, `app/notes/[slug]/page.tsx`, `app/til/page.tsx`
- Create tests: `lib/content.test.ts`
- Modify: `package.json`, `next.config.mjs`, `app/globals.css` (editorial `Newsreader` prose styling), `app/page.tsx`

- [ ] **Step 1:** Install `velite` and `@tailwindcss/typography`; configure `velite.config.ts` for `notes` (`content/notes/*.mdx`) and `til` (`content/til/*.md`) with `draft: boolean` filtering so unpublished drafts never ship. Hook `velite` into dev/build scripts.
- [ ] **Step 2 (test):** `lib/content.test.ts` verifies safe handling when `content/notes/` or `content/til/` is empty (returns `[]`, never throws) and verifies schema parsing on fixture markdown.
- [ ] **Step 3:** Build `<CommonplaceSection>` in editorial serif (`Newsreader`) showing verified field notes (starting with the verified Okejek pairing-ID debugging note from `data/collection.ts`), recent published `notes`/`til` (omitted cleanly when empty), exploring topics, and verified links to Substack (`@arvardy`) & Medium (`@arvanardana1`).
- [ ] **Step 4:** Build `/notes`, `/notes/[slug]` (`generateStaticParams`), and `/til` with warm editorial typography and clean empty states.
- [ ] **Step 5:** Run tests and `npm run build` to verify static export to `out/`. Commit: `feat: Commonplace Book and velite markdown pipeline`.

---

## Task 6: Live "Right now" — Spotify Netlify Function, Letterboxd RSS & `/now`

**Files:**
- Create: `netlify/functions/now-playing.ts`, `lib/spotify.ts`, `lib/letterboxd.ts`, `lib/now-build.ts`, `components/home/use-now.ts`, `app/now/page.tsx`, `.env.example`
- Create tests: `lib/spotify.test.ts`, `lib/letterboxd.test.ts`
- Modify: `netlify.toml`, `components/home/now-trace.tsx`, `app/page.tsx`, `README.md`

- [ ] **Step 1 (tests):**
  - `lib/spotify.test.ts`: `shapeNowPlaying` shapes active track (`isPlaying: true`), falls back cleanly to recently-played (`isPlaying: false`), and returns `null` on empty/error payload.
  - `lib/letterboxd.test.ts`: `parseLetterboxdRss` extracts latest film title & link from valid RSS XML and returns `null` on malformed/empty XML.
- [ ] **Step 2:** Implement `lib/spotify.ts` and `lib/letterboxd.ts`; re-run tests until PASS.
- [ ] **Step 3:** Implement `netlify/functions/now-playing.ts` reading `SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET`, `SPOTIFY_REFRESH_TOKEN`, returning shaped JSON with `200` even when offline/unconfigured, with cache headers and zero secret leakage. Configure `[functions]` in `netlify.toml`.
- [ ] **Step 4:** Implement `getBuildTimeNow()` (never throws if env vars are missing or network fails during build) + client `useNow(initial)` hook hydrating `<NowTrace>` live and degrading gracefully to `initial`.
- [ ] **Step 5:** Build `/now` page expanding live Listening, Watching, and verified current exploring/focus areas. Document env vars in `.env.example` and `README.md`.
- [ ] **Step 6:** Commit: `feat: live Spotify Netlify Function, Letterboxd RSS, and /now page`.

---

## Task 7: RSS Feed (`/feed.xml`), Sitemap & Robots

**Files:**
- Create: `scripts/build-feed.ts`, `scripts/build-feed.test.ts`
- Modify: `package.json` (run feed generator before `next build`), `app/layout.tsx` (RSS `<link rel="alternate">`), `app/sitemap.ts`, `app/robots.ts`

- [ ] **Step 1 (test):** `scripts/build-feed.test.ts` verifies valid RSS 2.0 XML (`<rss>`, `<channel>`) both with entries and when notes are empty.
- [ ] **Step 2:** Install `feed`; implement `scripts/build-feed.ts` outputting `public/feed.xml` (static-export-safe).
- [ ] **Step 3:** Update `app/sitemap.ts` (include `/`, `/memories/`, `/now/`, `/notes/`, `/til/`, `/text/`, and published `/work/[slug]/` + `/notes/[slug]/` routes) and `app/robots.ts`. Verify `out/feed.xml`.
- [ ] **Step 4:** Commit: `feat: static RSS feed, sitemap, and robots`.

---

## Task 8: Plain-Text Page (`/text`) & Restrained Interactive Details

**Files:**
- Create: `app/text/page.tsx`, `lib/plain-text.ts`, `lib/local-time.ts`, `components/eggs/malang-clock.tsx`, `components/eggs/malang-stamp.tsx`
- Create tests: `lib/local-time.test.ts`, `components/eggs/malang-stamp.test.tsx`
- Modify: `components/home/site-header.tsx`, `components/home/personal-letter.tsx`, `app/layout.tsx`

- [ ] **Step 1 (tests):**
  - `lib/local-time.test.ts`: `formatMalangTime(fixedDate)` returns accurate `Asia/Jakarta` (`WIB`) formatted string.
  - `malang-stamp.test.tsx`: typing `malang` outside inputs reveals the stamp; typing inside an input/textarea is ignored; clicking stamp dismisses it.
- [ ] **Step 2:** Implement `/text` rendering a clean zero-JS monospace representation assembled directly from verified `profile`, published `memories`, published `workbench`, and `commonplace` data.
- [ ] **Step 3:** Wire clickable orange pulse dot (`<MalangClock>`) cycling `Indonesia` → local Malang time (`WIB`) → `07°58'S 112°37'E`.
- [ ] **Step 4:** Wire `<MalangStamp>` (regular `JetBrains Mono`, NEVER pixel font): renders in the open right margin on desktop (`≥ 760px`) and as a non-overlapping inline strip below the header on mobile (`< 760px`).
- [ ] **Step 5:** Wire optional `p` keyboard toggle for genuine author handwritten margin annotations (only renders elements where Arvan has actually written an annotation — never displays placeholder annotations in production).
- [ ] **Step 6:** Commit: `feat: /text plain-text view and restrained Malang/annotation details`.

---

## Task 9: Accessibility, Mobile Reading Experience, Performance & Final QA

**Files:**
- Modify: components/styles as needed; update `.qa/check.cjs` if helpful

- [ ] **Step 1:** Audit all production copy across all routes to confirm zero prototype instructions, zero fake placeholders, and zero ghostwritten voice text.
- [ ] **Step 2:** Responsive verification at `360px`, `390px`, `768px`, and `1280px` (Light & Dark): verify zero horizontal overflow, zero overlap on Malang stamp, smooth mobile touch scrolling across Memories, and comfortable reading density.
- [ ] **Step 3:** Accessibility & `prefers-reduced-motion` pass: verify keyboard navigation & visible focus rings on nav, sidenotes, `<details>`, and Memory flips; confirm WCAG AA+ contrast in warm Light and Dark; confirm reduced motion disables pulse and 3D spin.
- [ ] **Step 4:** Run full verification suite: `npm run test`, `npm run typecheck`, `npm run lint`, `npm run build`; inspect generated `out/` routes and Playwright screenshots (both normal production build and `NEXT_PUBLIC_FIXTURES=1` preview).
- [ ] **Step 5:** Confirm Netlify deployment config (`netlify.toml`, `out/`, `netlify/functions`, `.env.example`). Commit: `chore: mobile reading, accessibility, reduced-motion, and final QA`.
