# SOC Portfolio — Field Dossier

A fast, accessible, demonstrably secure security portfolio. The site itself is the
work sample: static output, ~0 KB JS on the home page, a strict CSP with no
`'unsafe-inline'`, and self-hosted fonts/images. Built to the locked architecture
spec (Field dossier identity, Observatory palette).

## Stack
- **Astro** (`output: 'static'`, `build.inlineStylesheets: 'never'`)
- Hand-authored CSS with custom-property design tokens (`src/styles/tokens.css`)
- Self-hosted **IBM Plex Mono** + **Public Sans** (woff2, `public/fonts/`)
- One interactive island only: the case-study walkthrough (`src/scripts/walkthrough.ts`)

## Develop
```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # -> dist/
npm run preview
node scripts/make-og.mjs   # regenerate public/og.png after identity changes
```

## Before deploy (owner inputs — see spec §15)
1. Replace placeholders in `src/data/*.ts` (identity, links, skills, certs, projects, writing).
2. Add real case studies under `src/content/work/*.md` (schema in `src/content/config.ts`).
3. Drop a dark night hero photo at `public/hero.avif` + `public/hero.webp` (the
   dossier sheet is readable without it; a scrim holds contrast).
4. Commit `public/resume.pdf`.
5. Set the real domain in `astro.config.mjs` (`SITE_URL` env) and update
   `public/robots.txt`, `public/.well-known/security.txt`, and the `_headers` notes.

## Security
- Response headers live in `public/_headers` (Cloudflare Pages / Netlify) — see spec §10.
- CI: `.github/workflows/headers-check.yml` curls the live URL and fails on any
  missing header (set the `DEPLOY_URL` repo variable).
- Verify on the live URL: securityheaders.com + Mozilla Observatory (target **A**).

## Hosting
Static host with custom response headers — **Cloudflare Pages** or **Netlify**.
Build command `npm run build`, output directory `dist`.
