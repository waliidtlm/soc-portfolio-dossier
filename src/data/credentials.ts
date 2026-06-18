/*
  §3.5 — certifications & education (compact, factual).
  ── PLACEHOLDER ── replace with the owner's real, factual list.
*/
export interface Cert {
  name: string;
  issuer: string;
  year: string;
}
export interface Education {
  credential: string;
  institution: string;
  year: string;
}

export const certifications: Cert[] = [
  { name: "GIAC Security Essentials (GSEC)", issuer: "GIAC", year: "2025" },
  { name: "CompTIA Security+", issuer: "CompTIA", year: "2024" },
  { name: "AWS Certified Security – Specialty", issuer: "AWS", year: "2024" },
];

export const education: Education[] = [
  { credential: "B.S. Information Technology — Cybersecurity", institution: "State University", year: "2023" },
];
