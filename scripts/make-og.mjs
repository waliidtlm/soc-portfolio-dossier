/*
  Generates public/og.png (1200x630) for §11 social cards.
  Pure shapes + system fonts so it renders without external font deps.
  Re-run after changing identity: `node scripts/make-og.mjs`.
*/
import sharp from "sharp";
import { writeFileSync } from "node:fs";

const NAME = "Alex Morgan"; // keep in sync with src/data/site.ts
const ROLE = "SOC ANALYST / SECURITY ENGINEER";

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="lamp" cx="14%" cy="92%" r="55%">
      <stop offset="0%" stop-color="#E8B765" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#E8B765" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="#0C1124"/>
  <rect width="1200" height="630" fill="url(#lamp)"/>
  <g stroke="#33425E" stroke-width="1" opacity="0.5">
    ${Array.from({ length: 12 }, (_, i) => `<line x1="${i * 100}" y1="0" x2="${i * 100}" y2="630"/>`).join("")}
    ${Array.from({ length: 7 }, (_, i) => `<line x1="0" y1="${i * 100}" x2="1200" y2="${i * 100}"/>`).join("")}
  </g>
  <rect x="72" y="72" width="1056" height="486" rx="3" fill="#161B30" stroke="#33425E"/>
  <text x="120" y="160" font-family="monospace" font-size="26" letter-spacing="4" fill="#8A93A6">PERSONNEL FILE · REF CASE-2026</text>
  <text x="120" y="300" font-family="monospace" font-size="84" font-weight="600" fill="#DDE3EE">${NAME}</text>
  <text x="120" y="370" font-family="monospace" font-size="34" letter-spacing="2" fill="#7FA6CC">${ROLE}</text>
  <line x1="120" y1="420" x2="1080" y2="420" stroke="#33425E"/>
  <text x="120" y="478" font-family="monospace" font-size="24" fill="#8A93A6">Incident write-ups · detections · tooling — a hardened static work sample</text>
  <g transform="translate(840 120) rotate(-5)">
    <rect x="0" y="0" width="232" height="72" rx="3" fill="none" stroke="#E8B765" stroke-width="3"/>
    <text x="116" y="38" text-anchor="middle" font-family="monospace" font-size="24" font-weight="700" letter-spacing="3" fill="#E8B765">CLEARED FOR</text>
    <text x="116" y="60" text-anchor="middle" font-family="monospace" font-size="18" letter-spacing="3" fill="#E8B765">REVIEW</text>
  </g>
</svg>`;

const png = await sharp(Buffer.from(svg)).png().toBuffer();
writeFileSync(new URL("../public/og.png", import.meta.url), png);
console.log("Wrote public/og.png", png.length, "bytes");
