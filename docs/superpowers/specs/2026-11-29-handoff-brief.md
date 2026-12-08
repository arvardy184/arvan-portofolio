# Handoff Brief — Arvan's Personal Website

_Portable orientation layer for any engineer or AI working in this repo. The authoritative specification and build plan live in "Source of truth" below._

## The One-Line Vision

A **personal digital world**, not a developer portfolio. A warm, collected-over-time corner of the internet where a stranger meets Arvan as a real person first, discovers his memories, work, and curiosities naturally, and can still find his engineering background and résumé without friction.

**Non-negotiable:** It must feel **made by a human** and **collected over time**, never generated or decorated all at once.

## Who I Am (Verified)

- **Arvan Yudhistia** — Software Engineer (mobile-first; also backend & applied AI), Indonesia (Malang).
- 3+ years production mobile experience; technical ownership, coordination, code review, and mentoring three interns at Okejek.
- Career direction: Product Engineer → Forward Deployed Engineer.
- Education & recognition: Informatics Engineering, Universitas Brawijaya (3.91 GPA while working); 2nd place Application Development, MAGE X.
- Links: Email `arvanardana1@gmail.com` · GitHub `github.com/arvardy184` · LinkedIn `linkedin.com/in/arvanardana` · Substack `@arvardy` · Medium `@arvanardana1` · Spotify · Letterboxd · The StoryGraph · Résumé link in `data/collection.ts`.

## Approved Visual & Structural Direction (Locked — Do Not Restart Exploration)

- **Warm archival Light + Quiet Dark** via `next-themes` (`system`-aware, no flash):
  - Light: `#FAF6EE` warm paper · `#F1EADE` linen Memories mat · `#FFFDF8` print stock · `#211D18` warm charcoal ink · `#5E554B` secondary · `#7A6F62` faint · `#E4DACB` hairline · `#D2C5B1` dot-grid (Memories mat only) · `#D94B14` restrained Signal Orange.
  - Dark: `#131414` canvas · `#191B1B` mat · `#1C1E1E` print stock · `#ECECE8` ink · `#A2A39E` secondary · `#747671` faint · `#282A2A` hairline · `#313434` dot-grid (Memories mat only) · `#F27542` restrained Signal Orange.
- **Mixed Typography (`next/font/google`):**
  - `Silkscreen` pixel wordmark **exclusively** for `ARVAN YUDHISTIA` (never extended elsewhere).
  - `IBM Plex Sans` (regular weight `400`) for the short personal letter (~60–90 words) and Workbench.
  - `Lora` (editorial serif) for Commonplace prose and field notes.
  - `IBM Plex Mono` for live trace, metadata, dates, nav links, Malang stamp, and `/text`.
  - `Patrick Hand` handwriting **strictly** for genuine personal annotations and Memory captions / reverse photo stories.
- **Four Distinct Compositions (Personal-First Order):**
  1. **Header + Quiet Nav + Live Right Now** (`Memories · Workbench · Commonplace · Now · Résumé ↗`, live Spotify via Netlify Function + build-time fallback, Letterboxd RSS).
  2. **Personal Letter (~60–90 words) + Unboxed Editorial Sidenotes** (small circular number markers; NO left-border stripe or tinted callout box; mobile opens only the tapped note inline).
  3. **Memories (Signature Feature — before Workbench)** — playful featured scrapbook on a rounded warm linen dot-grid mat + dedicated chronological archive at `/memories`. Original full-color photographs and personal artifacts (no grayscale), handwritten captions, accessible flip-to-read story/date/place on the reverse, and optional desktop-only drag (disabled on mobile/touch).
  4. **Open Workbench** — structured ruled ledger with native `<details>` disclosures and `/work/[slug]` pages for verified production work, research, and experiments (with explicit honest statuses), plus an expandable Background/Education/Direction row.
  5. **Commonplace Book** — editorial serif reading space for field notes, TILs, books, films, music, and links to Substack/Medium, backed by `velite` markdown collections + `/feed.xml` RSS.
- **Tasteful Interactive Details:** clickable orange pulse dot (Malang local time & coordinates), `malang` keyboard postmark (non-overlapping on mobile and desktop), optional `p` margin annotation toggle (renders only when authored), and `/text` plain-text route.

## Product Principles & Anti-Slop Design Rules

- Personal first, professional second — never difficult for recruiters to navigate.
- Minimalism is not emptiness; monochrome and whitespace alone are insufficient.
- Let real content determine composition. Each section keeps its own visual rhythm.
- Prefer typography, native HTML, thoughtful spacing, friendly subtle shapes, and purposeful interaction over decorative UI components.
- Avoid generic oversized heroes, eyebrow labels, numbered section headers (`01 / 02`, `W.01`), pill badges, decorative icons, AI callout boxes, `cmdk`, grayscale gallery tricks, Aceternity/Magic UI, 3D heroes, parallax, scroll-jacking, and text-scramble.
- **Strict Voice & Empty-State Rule:** Never ghostwrite Arvan's personal voice, handwritten jokes, captions, photos, activities, or achievements. Remove prototype instructions from production copy. Hide empty sections (e.g., Memories or Notes) in production until real material exists.

## Content Model & Verified Inventory

- **Verified Workbench items (safe to publish now in `data/collection.ts`):**
  1. **Okejek** (`Production`, Flutter, rebuilt from incomplete handover to production in ~3 months, Play Store link, pairing-ID real-time debugging note).
  2. **ISO Document Management** (`Shipped`, Kotlin/Jetpack Compose).
  3. **Employee Attendance System** (`Shipped`, Flutter).
- **Unverified backlog (do NOT publish until confirmed with status):** Oke Driver, Oke Merchant, Oke Bus, AccelPose (thesis), CargoFlow, Face Recognition Attendance, and personal experiments.
- **Memories & Commonplace:** Populated strictly as real full-color photos/artifacts, captions, stories, books, and markdown notes/TILs are supplied.

## Tech Stack & Constraints

Next.js 15 App Router (`output: "export"`, `trailingSlash: true`), React 19, TypeScript, Tailwind CSS 3, `next-themes`, `velite`, `@tailwindcss/typography`, `feed`, Netlify Functions (`/.netlify/functions/now-playing`), Vitest. Deploys statically to Netlify (`out/`).

## Source of Truth

- **Final Design Spec:** `docs/superpowers/specs/2026-11-29-personal-site-redesign-design.md`
- **Implementation Build Plan:** `docs/superpowers/plans/2026-11-29-personal-site-redesign.md`

## What Arvan Supplies Over Time

- Personal introduction lines in his own voice (short ~60–90 word letter).
- Real full-color photographs / personal artifacts with captions, dates, places, and optional back-of-print stories (`public/memories/` + `data/memories.ts`).
- Confirmed research/experiments and their statuses for Workbench.
- Markdown notes/TILs (`content/notes/`, `content/til/`) and reading/film commentary.
- Spotify app credentials (`SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET`, `SPOTIFY_REFRESH_TOKEN`) for live playback.
