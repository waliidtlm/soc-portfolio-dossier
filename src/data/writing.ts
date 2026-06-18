/*
  §3.4 — writing / notes list. Can reuse case studies + extras.
  ── PLACEHOLDER ── replace with real posts (href can point to /work/<slug>).
*/
export interface WritingEntry {
  title: string;
  date: string; // ISO
  href: string;
}

export const writing: WritingEntry[] = [
  { title: "Detecting living-off-the-land with Sigma", date: "2026-04-22", href: "/work/ssh-brute-force" },
  { title: "Triage smarter, not harder: building better alerts", date: "2026-03-10", href: "#" },
  { title: "Hunting for early ransomware behaviors", date: "2026-01-28", href: "#" },
  { title: "Phishing kits: the indicators that actually matter", date: "2025-11-19", href: "#" },
];
