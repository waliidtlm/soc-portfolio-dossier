/*
  §6 — tools / scripts list. ── PLACEHOLDER ── replace with the owner's repos.
*/
export interface Project {
  name: string;
  blurb: string;
  repo: string;
  live?: string;
  stack: string[];
}

export const projects: Project[] = [
  {
    name: "sigma-lab",
    blurb: "Sigma detection rules for living-off-the-land techniques, tested against an Atomic Red Team lab.",
    repo: "https://github.com/example/sigma-lab",
    stack: ["Sigma", "PowerShell", "Atomic Red Team"],
  },
  {
    name: "logpipe",
    blurb: "Small Python pipeline that normalizes Sysmon + firewall logs into a single queryable schema.",
    repo: "https://github.com/example/logpipe",
    stack: ["Python", "Sysmon", "pandas"],
  },
  {
    name: "phish-triage",
    blurb: "CLI that extracts and enriches indicators from reported phishing emails (headers, URLs, attachments).",
    repo: "https://github.com/example/phish-triage",
    stack: ["Python", "MISP", "VirusTotal API"],
  },
];
