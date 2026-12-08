# Arvan — Personal Website Design Specification

_Approved direction — replaces the earlier monochrome/accordion draft (2026-11-29)._

## 1. Vision & Product Principles

A **personal corner of the internet**, not a corporate developer portfolio. The site brings together four living facets of Arvan's world in one cohesive place that ages over time without needing a redesign whenever his career evolves:

1. **Personal letter with hypertext and selective sidenotes** — brief, human, personal-first (~60–90 words).
2. **Memories** (signature feature) — a playful featured scrapbook on the homepage and a dedicated chronological archive at `/memories` documenting ordinary days, milestones, places, and personal artifacts in original full color.
3. **Open Workbench** — a structured, scannable record of verified production work, research (e.g., thesis), and active experiments with explicit honest statuses.
4. **Commonplace Book** — an editorial reading space for field notes, TILs, books, films, music, and things worth keeping.

### Product Principles
- Personal first, professional second — while keeping key sections and Résumé access effortless for recruiters to discover.
- Minimalism is not emptiness, and minimalism is not a personality. Content carries the personality.
- Show evidence of curiosity, not only evidence of competence.
- Each content type has its own appropriate composition and visual rhythm — do not force everything into cards, accordions, grids, or identical lists.
- Experiments are welcome when their status is clearly communicated.
- Every interaction should serve a purpose or reflect Arvan's genuine taste; usability and mobile accessibility are non-negotiable.
- Prefer a small collection of meaningful things over a comprehensive inventory.
- It is okay for parts of this world to remain unfinished. Empty sections stay hidden in production rather than being padded with fictional material.

### Anti-Slop Design Rules
- Do not add components merely to fill empty space.
- Avoid generic oversized heroes, eyebrow labels, numbered sections (`01 / 02`, `W.01`), pill badges, decorative icons, and artificial visual hierarchy.
- Avoid unnecessary borders, shadows, animations, and AI-style callout boxes (no vertical left-stripe tinted containers for sidenotes or quotes).
- Never invent personality through quirky microcopy, fake terminal interfaces, code-like expressions inside ordinary prose, or performed-casual language.
- Never ghostwrite Arvan's voice or invent photographs, captions, jokes, books, films, songs, or achievements.
- Remove prototype instructions and implementation explanations from production copy.
- Banned dependencies/patterns: Aceternity UI, Magic UI, `cmdk` command palette, grayscale-to-color gallery gimmicks, animated backgrounds, 3D hero scenes, parallax, scroll-jacking, text-scramble.

---

## 2. Visual System

### Palette — Warm Archival Light & Quiet Dark
System-aware via `next-themes` (`attribute="class"`, `defaultTheme="system"`, `enableSystem`), with a quiet theme toggle and zero flash on reload. **Signal Orange** is strictly a restrained accent (live dot, active sidenote marker, subtle link highlight, photo flip control, active `Production` status) — never applied as pervasive decoration.

| Token | Light (Warm Archival Paper) | Dark (Quiet Ink) | Role |
| --- | --- | --- | --- |
| `--bg` | `#FAF6EE` | `#131414` | Main page canvas |
| `--mat` | `#F1EADE` | `#191B1B` | Memories archival scrapbook mat |
| `--paper` | `#FFFDF8` | `#1C1E1E` | Physical print stock (front & back of Memory prints) |
| `--ink` | `#211D18` | `#ECECE8` | Primary text & wordmark |
| `--sub` | `#5E554B` | `#A2A39E` | Secondary prose & metadata |
| `--faint` | `#7A6F62` | `#747671` | Dates, subtle labels (≥ 4.5:1 AA on `--bg`) |
| `--rule` | `#E4DACB` | `#282A2A` | Quiet dividers |
| `--dot` | `#D2C5B1` | `#313434` | Subtle dot-grid **restricted strictly to the Memories mat** |
| `--orange` | `#D94B14` | `#F27542` | Restrained accent signal |
| `--orange-soft` | `rgba(217, 75, 20, 0.09)` | `rgba(242, 117, 66, 0.13)` | Subtle stamp/active wash |

### Mixed Typography (Self-hosted via `next/font/google`)
Every typeface has one clear job; never blur roles:

- **Pixel Wordmark (`Silkscreen`)**: Used **exclusively** for the `ARVAN YUDHISTIA` wordmark. Do not extend pixel typography to headings, stamps, or body UI.
- **Regular Sans (`IBM Plex Sans`, weight `400` / `500`)**: Personal letter introduction (regular `400` weight, calm ~15.5px, 1.74 line-height) and Workbench structure. Natural prose only — no code-like expressions inside ordinary sentences.
- **Editorial Serif (`Lora`, regular & italic)**: Commonplace Book titles and reading prose (field notes, essays, TILs).
- **Monospace (`IBM Plex Mono`)**: Live trace (`Listening` / `Watching`), dates, metadata, navigation links, Malang postmark stamp, and `/text`.
- **Handwriting (`Patrick Hand`)**: Reserved **strictly** for genuine personal annotations (when authored by Arvan) and Memory captions / reverse-side photo stories.

### Shape Language
Friendly, slightly softened archival geometry rather than stark 90° corporate boxes:
- Rounded archival mat for Memories on desktop (`20px` radius), edge-to-edge subtle horizontal mat on narrow screens.
- Soft rounded print cards (`12px` radius) and inner photo corners (`8px` radius).
- Small circular numbered markers (`18px` circle) for sidenotes — zero left-border stripe, zero callout container box.

---

## 3. Homepage Composition & Reading Flow

Top-to-bottom order prioritizes Arvan as a person first while keeping professional discovery effortless:

1. **Header & Quiet Navigation** (`max-w-[540px]`)
   - `ARVAN YUDHISTIA` pixel wordmark + clickable live orange dot (`Indonesia` → cycles real Malang local time `WIB` and `07°58'S 112°37'E`).
   - Discoverable plain navigation links: `Memories` · `Workbench` · `Commonplace` · `Now` · `Résumé ↗` + subtle theme toggle.
   - Quiet **Right now** trace directly below a hairline: live `Listening` (Spotify via Netlify Function, build-time recently-played fallback) and `Watching` (Letterboxd RSS). Lines omit gracefully if unavailable.
2. **Short Personal Letter (~60–90 words) + Unboxed Selective Sidenotes**
   - Asymmetric desktop layout (`minmax(0, 540px)` prose + `260px` right margin gutter).
   - Brief, warm, non-career-centric introduction covering who Arvan is in Indonesia, software by day, and personal life/curiosities outside work.
   - **Sidenotes**: Pure unboxed marginalia anchored by a small circular number (`1`, `2`). Idle notes stay muted (`opacity: 0.62`); hovering or clicking an inline anchor highlights its note to full ink with an orange circular badge. On mobile (`< 760px`), inactive sidenotes stay hidden until tapped, revealing cleanly inline with a close button (`×`) so mobile density stays low and Memories appears close to the top.
3. **Memories (Featured Scrapbook — before Workbench)**
   - Warm linen archival mat (`--mat`) with subtle dot-grid (`--dot`) **restricted solely to this area**, and an `All memories →` link to `/memories`.
   - Displays a curated featured selection (2–3 prints) in **original full color** (never grayscale), preserving natural aspect ratios, subtle resting angles on desktop (`±1°`), handwritten caption, and an accessible **`Flip ↻` / `Front ↺`** button.
   - **Flip-side**: reveals the back of the print with Arvan's real story, place, and date. Keyboard-accessible and smooth under `prefers-reduced-motion` (instant swap/fade instead of 3D spin).
   - **Optional desktop drag**: enabled **only** on fine-pointer wide screens (`pointer: fine` and desktop viewport) with a quiet `Reset` control once moved. Disabled completely on mobile/touch viewports so thumb scrolling is never obstructed.
   - **Empty-state rule**: if no published real memories exist in `data/memories.ts`, the Memories section is hidden on the homepage (never rendered with placeholder frames in production).
4. **Open Workbench (Structured Ledger)**
   - Clean horizontal ruled ledger (`max-w-[780px]`) supporting verified **production work, research, and experiments**, each with an explicit honest status (`Production`, `Shipped`, `Research`, `Experiment`, `Archived`) when appropriate.
   - Native `<details>` disclosure rows unfold context inline (lead item open on desktop, all rows collapsed on mobile for scannable vertical rhythm), with links to dedicated `/work/[slug]` pages when fuller write-ups exist.
   - Includes a quiet expandable **"Background, education & direction"** row (`Universitas Brawijaya 3.91 GPA while working`, `MAGE X 2nd place`, `Product → Forward Deployed Engineering`) so recruiters get full credentials without bloating the personal intro.
   - Initially publishes only the 3 verified works (`Okejek`, `ISO Document Management`, `Employee Attendance System`).
5. **Commonplace Book (Editorial Rhythm)**
   - Two-column desktop layout (`7fr / 5fr`, stacked on mobile) in editorial serif (`Newsreader`) for field notes / TILs (starting with the verified Okejek pairing-ID debugging note), paired with exploring topics, reading/media notes (rendered only when real entries exist), and links to Substack (`@arvardy`), Medium (`@arvanardana1`), `/notes`, and `/til`.
6. **Quiet Footer**
   - Plain links: Email, GitHub, LinkedIn, Substack, Résumé, RSS (`/feed.xml`), and Plain text (`/text`).

---

## 4. Routes & Content Architecture

All routes compile cleanly under Next.js 15 App Router with `output: "export"` and `trailingSlash: true` for Netlify static hosting:

- `/` — Homepage (Letter + Sidenotes, Featured Memories, Open Workbench, Commonplace).
- `/memories` — Dedicated chronological archive of photographs and personal artifacts (`photograph | artifact`), full color, filterable by year or type once populated, with accessible flip/story view and graceful empty state if unpublished.
- `/work/[slug]` — Individual Workbench detail pages for verified projects, research, or experiments.
- `/notes` & `/notes/[slug]` — Long-form notes & essays via `velite` (`content/notes/*.mdx`).
- `/til` — Short Today-I-Learned / field notes via `velite` (`content/til/*.md`), read in place.
- `/now` — Expanded "Right now" page combining live Spotify, Letterboxd RSS, StoryGraph/reading, and current focus.
- `/text` — Pure monospace, zero-JS plain-text representation of the entire site.
- `/feed.xml` — Static RSS 2.0 feed for Notes/TIL (generated at build time into `public/feed.xml`).
- `/.netlify/functions/now-playing` — Serverless Netlify Function proxying Spotify Web API (`/me/player/currently-playing` with `/me/player/recently-played` fallback; never leaks secrets; always degrades gracefully).

---

## 5. Tasteful Interactive Details & Easter Eggs

Only interactions tied to Arvan's real world and habits are included:
1. **Photo Flip & Optional Desktop Rearrange (Memories)** — physical print interaction with story/date/place on the reverse.
2. **Malang Live Pulse Dot** — clicking the orange dot next to `Indonesia` cycles real local time in Malang (`Asia/Jakarta`) and coordinates (`07°58'S 112°37'E`).
3. **`malang` Keyboard Postmark** — typing `malang` outside form fields toggles an archival Malang postmark stamp (`MLG · IDN · 07°58'S 112°37'E`): sits in the open right margin on desktop (`≥ 760px`) and renders inline beneath the header on mobile (`< 760px`) so it never overlaps text.
4. **Personal Margin Annotations (`p`)** — pressing `p` toggles Arvan's handwritten margin annotations wherever real annotations exist (hidden automatically if none are authored).
5. **Plain-Text Mode (`/text`)** — accessible directly from the footer link and works with JavaScript disabled.

---

## 6. Technical Constraints, Accessibility & Performance

- **Stack**: Next.js 15 App Router (`output: "export"`, `trailingSlash: true`), React 19, TypeScript, Tailwind CSS 3, `next-themes`, `velite`, `@tailwindcss/typography`, `feed`, Netlify Functions, Vitest.
- **No unnecessary heavy UI libraries**: native HTML (`<details>`, `<nav>`, `<figure>`, `<button>`) and lightweight CSS/pointer handling instead of heavy carousel/command-palette/animation frameworks.
- **Accessibility**: WCAG AA+ contrast in both warm Light and Dark themes; visible keyboard focus rings everywhere; full keyboard operability for sidenotes, `<details>`, and Memory flips; `prefers-reduced-motion` disables pulse animation and replaces 3D photo flip with an instant/fade swap; touch scrolling on mobile (`360px–767px`) is never hijacked by drag handlers.
- **Zero-JS & Graceful Degradation**: Core letter, Workbench, Commonplace, and `/text` render cleanly without client JS. Missing Spotify credentials or unreachable Letterboxd RSS never break builds or throw runtime UI errors.
