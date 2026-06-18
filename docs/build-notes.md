# Build notes — decisions & deviations

Built to `portfolio-architecture-spec.md`. This records where execution made a
specific choice the spec left open, or deviated with reason.

## Honored as locked
- **Astro, `output: 'static'`, `build.inlineStylesheets: 'never'`** (§1).
- **Observatory palette + type tokens verbatim** in `src/styles/tokens.css` (§5.2/5.3).
- **Self-hosted IBM Plex Mono + Public Sans** (woff2 subset, `font-display: swap`),
  no CDN (§5.3). Single display face (Plex Mono 600) preloaded for the LCP name.
- **Redaction signature** on native `<details>`/`<summary>` — keyboard-operable,
  value always present with JS off (§5.4, mandatory no-JS fallback).
- **One island only**, external `.ts`→`.js`, no inline handlers (§7).
- **Strict CSP, no `'unsafe-inline'`**; `public/_headers` verbatim from §10.
- **Stamp presses once on load**, removed under reduced motion (§4/§5.5).
- IA order, 0-JS home, security.txt / robots / sitemap / custom 404 (§3, §10).

## Deliberate choices on open axes
- **Quiet supporting motifs → dotted-leader fields + folder-tab cards.** Per §5.4
  ("at most two… remove one") the hole-punch margin was built then dropped.
- **Background texture** = one very faint CSS coordinate-grid + a few stars at low
  opacity (grid lines `rgba(51,66,94,0.16)`); no animation, no CLS, no contrast cost.
- **Severity ramp**: critical = gold (`--stamp`, rationed); high/medium derive warm
  brass tones above the cool `--info` used for low; all verified ≥ 6.9:1 on `--bg`.
- **Contrast**: all text pairs pass AA for body (≥4.5:1), incl. `--text-faded`
  small metadata (6.07:1 on bg, 5.52:1 on panel). See palette check in the build log.

## Deviations / pending owner inputs
- **Hero photo: in place.** Owner-supplied night-desk flat-lay
  (`assets/hero-source.png`, kept out of `public/` so the 1.8 MB source isn't
  deployed) optimized to `public/hero.avif` (12 KB) + `public/hero.webp` (27 KB)
  via `sharp` (resize ≤1920w). The hero `bg` references them through `image-set()`
  with a CSS scrim + solid `--bg` fallback, so the typed sheet stays legible if the
  photo fails. Re-run the conversion if the source changes (see the sharp call used).
  Note: Higgsfield's CLI can't spend the web-app's free gens (CLI credit balance is
  separate and was 0), so the image was generated in the web app and handed off.
- **CSP-driven island delivery.** Astro inlines small hoisted `<script>` bodies into
  the HTML, which would need `'unsafe-inline'`. To keep `script-src 'self'`, the
  island is shipped as a static `public/scripts/walkthrough.js` referenced with
  `is:inline src` (Astro leaves it untouched; browser loads it same-origin).
- **All identity/case content is clearly-labeled lab placeholder** (§15). Replace
  `src/data/*.ts` and `src/content/work/*.md` before deploy; case studies are
  written as lab exercises and labeled as such.
- **HSTS `preload`** is left in `_headers` per §10, but per the spec's own pitfall
  note, only submit to hstspreload.org after verifying the apex + all subdomains are
  HTTPS-clean at full max-age. Ship without `preload` first if unsure.
