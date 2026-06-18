---
title: "Phishing Credential-Harvest via Look-alike Domain"
slug: "phishing-credential-harvest"
role: "SOC Analyst (lab simulation)"
date: 2026-02-19
summary: "A simulated phishing run used a look-alike domain to harvest credentials. Identified the campaign from reported emails, built a detection, and closed the gap with user comms and a mail rule."
severity: "medium"
environment: "Lab — GoPhish campaign against test mailboxes, M365 Defender + Sentinel for detection. All recipients and credentials are synthetic lab accounts."
tags: ["phishing", "credential-access", "Sentinel", "KQL", "MITRE T1566"]
impact: "Detection caught 100% of campaign sends in replay; no synthetic credentials reached the harvest page after the mail rule."
detection:
  alert: "Two near-identical reported emails referencing a password-reset on 'micr0soft-login[.]com'. KQL hunt surfaced 14 matching messages to 9 mailboxes."
  source: "Microsoft Sentinel — EmailEvents + UrlClickEvents"
investigation:
  narrative: "Pivoted from the reported sender to the sending infrastructure and the embedded URL, confirmed the domain was registered 3 days prior, and scoped how many users received and clicked. No synthetic account submitted credentials, but two clicked the link — enough to justify a targeted comms + a blocking rule rather than a broad reset."
  queries:
    - 'EmailEvents\n| where SenderFromDomain has "micr0soft-login.com" or Subject has "password reset required"\n| project Timestamp, SenderFromAddress, RecipientEmailAddress, Subject, NetworkMessageId'
    - 'UrlClickEvents\n| where Url has "micr0soft-login.com"\n| summarize clicks=count() by AccountUpn, Url'
  iocs:
    - "micr0soft-login[.]com"
    - "185.199.110.153"
    - "reset-portal[.]micr0soft-login[.]com"
  tools: ["Microsoft Sentinel", "M365 Defender", "urlscan.io", "whois"]
containment:
  narrative: "Blocked the domain at the mail gateway and proxy, notified the two users who clicked with specific guidance, and turned the hunt into a saved analytics rule so the next look-alike is caught on arrival."
  actions:
    - "Blocked micr0soft-login[.]com at the mail gateway and web proxy"
    - "Sent targeted guidance to the 2 users who clicked (not a mass alarm)"
    - "Promoted the KQL hunt to a scheduled Sentinel analytics rule"
    - "Added the look-alike pattern to the impossible-typo watchlist"
lessons:
  - "Reported-email quality drives everything: the two users who reported it made the whole detection possible. Worth reinforcing the report button, not just the training module."
  - "What I'd do differently: I almost forced a tenant-wide password reset. Scoping first showed only 2 clicks and zero submissions — the proportionate response was far smaller and less disruptive."
mitre: ["T1566.002", "T1598.003"]
artifacts:
  - { label: "Sentinel analytics rule (KQL)", href: "#" }
draft: false
---

## After-action

A deliberately ordinary phishing pattern — look-alike domain, password-reset lure —
run in a lab so I could practice scoping discipline. The lesson that stuck wasn't the
detection (that part is well-trodden); it was resisting the over-reaction. Measuring
actual exposure before acting turned a tenant-wide reset into a two-person
conversation.
