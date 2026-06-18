import { defineCollection, z } from "astro:content";

// §6 content model — implement schema exactly.
const work = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    // NOTE: `slug` is a reserved frontmatter key in Astro content collections —
    // it sets the entry URL and is stripped from `data`. Use `entry.slug`.
    role: z.string(), // e.g. "SOC Analyst (lab)"
    date: z.coerce.date(),
    summary: z.string(), // 1–2 sentences, shown on card
    severity: z.enum(["informational", "low", "medium", "high", "critical"]),
    environment: z.string(), // e.g. "Home lab: Splunk + Sysmon + pfSense"
    tags: z.array(z.string()), // e.g. ["SIEM","Splunk","phishing","MITRE T1566"]
    impact: z.string().optional(), // quantified result
    detection: z.object({
      alert: z.string(), // raw/anonymized alert text
      source: z.string(), // where it fired
    }),
    investigation: z.object({
      narrative: z.string(),
      queries: z.array(z.string()).default([]), // real SPL/KQL/grep
      iocs: z.array(z.string()).default([]),
      tools: z.array(z.string()).default([]),
    }),
    containment: z.object({
      narrative: z.string(),
      actions: z.array(z.string()).default([]),
    }),
    lessons: z.array(z.string()), // honest, incl. what was hard / done differently
    mitre: z.array(z.string()).default([]), // ATT&CK technique IDs
    artifacts: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { work };
