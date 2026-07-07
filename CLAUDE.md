# soc-portfolio-dossier

Walid Tlemcani's SOC analyst portfolio — "field dossier / case file" identity.
Astro static site, strictly 0 KB executable JS on the home page. Local git only (not yet on GitHub).

## Stack
Astro 5 · TypeScript · Vanilla CSS (no Tailwind) · IBM Plex Mono + Public Sans (self-hosted WOFF2)
No JS framework. One deliberate JS island: `public/scripts/walkthrough.js` (kept external — see CSP rules).

## Commands
- `npm run dev` — dev server (port 4321)
- `npm run build` — production build + content schema validation
- `npm run preview` — preview built output
- `tsc --noEmit` — type check (no typecheck script in package.json)

## Verification (before declaring done)
1. `tsc --noEmit`
2. `npm run build` — Astro validates content schemas here, not in tsc
3. Verify in browser (`npm run preview`) — static output is ground truth
Screenshot helper: `node scripts/shot-cdp.mjs` (needs Chrome on `--remote-debugging-port=9333`)

## Page Structure
`src/pages/index.astro` → Nav → Hero → Work → Skills → Writing → Certs → About → Contact → Footer
`src/pages/work/[slug].astro` — individual case study pages

## Data Files
- `src/data/site.ts` — name, email, role, social links (currently placeholder)
- `src/data/skills.ts` — skills grouped by category
- `src/data/projects.ts` — tooling/scripts list (separate from case studies)
- `src/data/writing.ts` — writing/notes links
- `src/data/credentials.ts` — certifications + education

## Content Collection
Case studies: `src/content/work/*.md` · schema: `src/content/config.ts`
Severity enum: `informational | low | medium | high | critical`
Cases auto-sorted: severity desc → date desc (see index.astro).
`slug` is a RESERVED Astro key — it sets the URL and is stripped from `data`.
Never access it as `entry.data.slug` — use `entry.slug`.

## Active Components
CaseCard, Footer, Hero, Nav, Redact

## Design Tokens
All tokens are CSS custom properties in `src/styles/tokens.css`. No Tailwind — never use Tailwind classes.
Key tokens:
- `--bg: #0c1124` (deep indigo), `--panel: #161b30`, `--panel-2: #1d2440`
- `--text: #dde3ee`, `--text-faded: #8a93a6`, `--rule: #33425e`
- `--stamp: #e8b765` — warm gold, the SINGLE accent; use sparingly (stamps, critical severity, primary CTA)
- `--info: #7fa6cc` — cool steel-blue (links, informational severity)
- `--redact: #05070d` — near-black redaction bars
- `--font-mono: "IBM Plex Mono"`, `--font-body: "Public Sans"`
- `--radius: 2px` — documents are square, not rounded

## CSP Constraints
`public/_headers` sets `script-src 'self'` and `style-src 'self'` — no `'unsafe-inline'`.
Consequences you must not break:
- `inlineStylesheets: 'never'` in `astro.config.mjs` — NEVER change this.
- `walkthrough.js` MUST stay in `public/scripts/` (served from origin, never bundled by Astro).
- No external CDN URLs for fonts, scripts, or images — all assets self-hosted under `public/`.
- Hero images reference `public/hero.avif` + `public/hero.webp` via `image-set()` — both files must exist.

## Hard Rules
- NEVER add parallax, scroll-jacking, or a video hero — spec explicitly bans them (that's the cinematic site).
- NEVER add `'unsafe-inline'` to any CSP directive in `public/_headers`.
- NEVER change `inlineStylesheets: 'never'` in `astro.config.mjs`.
- NEVER move `walkthrough.js` out of `public/scripts/` or let Astro bundle it.
- NEVER use Tailwind — vanilla CSS with custom properties only.
- Design direction is LOCKED (Observatory palette, dossier identity) — do not re-explore it.

## Pending Owner Inputs
All identity/case content in `src/data/*.ts` and `src/content/work/*.md` is labeled placeholder.
Still needed: real identity in `src/data/site.ts`, real domain set via `SITE_URL` env var,
real case studies, `public/resume.pdf`.

## Gotchas
- `npm run build` runs schema validation — frontmatter type errors appear here, not in `tsc --noEmit`.
- CDP screenshots: `--headless --screenshot` does NOT set layout viewport — use `Emulation.setDeviceMetricsOverride` for accurate mobile widths.
- `SITE_URL` env var must be set for canonical URLs and the sitemap to be correct in production.
- `@astrojs/sitemap` requires `site` in `astro.config.mjs` to emit a sitemap — driven by `SITE_URL`.
