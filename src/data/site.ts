/*
  Site-wide identity & contact (§15 inputs).
  ── PLACEHOLDER CONTENT ──
  All values below are lab/placeholder defaults. Replace with the owner's real
  details. Nothing here should be presented as real until the owner supplies it.
*/

export const site = {
  // §15.1 Identity
  name: "Alex Morgan", // PLACEHOLDER — owner's full name
  roleSought: "SOC Analyst / Security Engineer",
  // One typed sentence, value prop (§4 SUMMARY line)
  summary:
    "Security analyst focused on threat detection, incident response, and turning noisy telemetry into decisions that reduce dwell time.",
  caseRef: "CASE-2026-0000", // hero personnel-file ref (cosmetic)

  // §15.7 Contact — replace with real URLs
  email: "alex.morgan@example.com", // PLACEHOLDER
  links: {
    github: "https://github.com/example", // PLACEHOLDER
    linkedin: "https://www.linkedin.com/in/example", // PLACEHOLDER
    resume: "/resume.pdf", // owner commits public/resume.pdf
  },

  // §15.8 Domain (also set SITE_URL env / astro.config `site`)
  domain: "example.com", // PLACEHOLDER

  // §11 SEO
  description:
    "Security analyst portfolio — incident write-ups, detections, and tooling. Built as a static, hardened work sample.",
  locale: "en",
} as const;

export type Site = typeof site;
