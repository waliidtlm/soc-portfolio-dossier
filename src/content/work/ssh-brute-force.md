---
title: "SSH Brute-Force Against an Exposed Bastion"
slug: "ssh-brute-force"
role: "SOC Analyst (home lab)"
date: 2026-04-12
summary: "A misconfigured firewall rule briefly exposed a lab bastion to the internet. Caught the resulting SSH brute-force, scoped it, and cut the attempts to near-zero with layered containment."
severity: "high"
environment: "Home lab — pfSense + Splunk + Sysmon + Ubuntu bastion (auth logs via Universal Forwarder). All data is lab-generated; no production or third-party systems involved."
tags: ["SIEM", "Splunk", "brute-force", "SSH", "fail2ban", "MITRE T1110"]
impact: "Reduced successful-looking auth attempts by ~98% within an hour; zero confirmed compromise."
detection:
  alert: "auth.log — 1,482 failed sshd password attempts from a single source in 6 minutes (user list: root, admin, ubuntu, git, postgres). Splunk alert 'SSH - Excessive Auth Failures' fired at threshold 50/5m."
  source: "Splunk correlation search over linux:secure (Universal Forwarder on the bastion)"
investigation:
  narrative: "The alert fired just after midnight. I confirmed the spike was real (not log replay) by checking event spacing and source-port rotation, then scoped it: one source IP, password auth only, no successful logins, and — critically — checked whether the same IP touched any other exposed service. It hadn't. The root cause was a stale pfSense NAT rule that forwarded 22/tcp to the bastion after a recent reconfiguration."
  queries:
    - 'index=linux sourcetype=linux:secure process=sshd "Failed password"\n| stats count by src_ip, user\n| where count > 50\n| sort - count'
    - 'index=linux sourcetype=linux:secure process=sshd "Accepted password" src_ip="203.0.113.45"\n| stats count by user, src_ip'
    - 'index=linux sourcetype=linux:secure process=sshd src_ip="203.0.113.45"\n| timechart span=1m count by action'
  iocs:
    - "203.0.113.45"
    - "bastion-lab.internal"
    - "user-agent: libssh2/1.10.0"
  tools: ["Splunk", "pfSense", "fail2ban", "tcpdump", "AbuseIPDB (enrichment)"]
containment:
  narrative: "Layered the response so a single control failing wouldn't reopen the hole: fixed the root cause (the NAT rule), then added defense-in-depth so an exposed port wouldn't be trivially brute-forceable again."
  actions:
    - "Removed the stale pfSense NAT/port-forward rule exposing 22/tcp"
    - "Blocked 203.0.113.45 at the pfSense edge (and the /24 temporarily)"
    - "Deployed fail2ban with a 1h ban after 5 failures on sshd"
    - "Disabled SSH password auth — key-only — and moved sshd off 22"
    - "Added a Splunk alert for any *successful* root login from a non-allowlisted IP"
lessons:
  - "Detection worked, but the real failure was change management: the NAT rule should never have shipped. I added a pre/post diff check to my pfSense change routine."
  - "What I'd do differently: I blocked the /24 in the heat of the moment, which is broader than justified. A single /32 plus fail2ban was enough — over-blocking can mask later signal."
  - "Threshold tuning matters: 50/5m caught this, but a low-and-slow attempt (5/min) would have slipped under it. I added a second, wider-window correlation search."
mitre: ["T1110.001", "T1190", "T1021.004"]
artifacts:
  - { label: "Splunk dashboard export (JSON)", href: "#" }
  - { label: "fail2ban jail.local", href: "#" }
draft: false
---

## After-action

This is a lab exercise, intentionally set up to practice the full loop on a real
control plane rather than a tabletop. The point wasn't that brute-force is exotic —
it's that the *boring* failure (a leftover firewall rule) is what created the
exposure, and that good detection only matters if it's paired with change discipline
upstream and layered containment downstream.

The honest takeaway is in the lessons: the alert did its job, but two of my reactions
(over-blocking a /24, and a threshold blind to low-and-slow) were things I corrected
afterward. Documenting those is more useful than pretending the response was clean.
