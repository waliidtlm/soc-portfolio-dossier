---
title: "Encoded PowerShell Spawned by a Macro Document"
slug: "suspicious-powershell"
role: "SOC Analyst (home lab)"
date: 2025-12-03
summary: "A macro-enabled document spawned base64-encoded PowerShell on a lab workstation. Decoded the payload, traced the process tree with Sysmon, and built a Sigma rule for the behavior."
severity: "high"
environment: "Home lab — Windows 10 VM + Sysmon (SwiftOnSecurity config) + Splunk. Detonation of a benign lab macro; no live malware or external C2."
tags: ["EDR", "Sysmon", "PowerShell", "execution", "Sigma", "MITRE T1059"]
impact: "Turned a single detonation into a reusable Sigma rule that flags encoded-command PowerShell with an Office parent."
detection:
  alert: "Sysmon Event ID 1: powershell.exe launched with -enc by a Word parent process. Encoded length and Office ancestry both anomalous."
  source: "Splunk over Sysmon (XmlWinEventLog:Microsoft-Windows-Sysmon/Operational)"
investigation:
  narrative: "Reconstructed the process tree from Sysmon (Word -> cmd -> powershell -enc), base64-decoded the command in an isolated VM, and confirmed it was a lab stager rather than anything live. The signal that mattered was the parent-child relationship plus the encoded flag, not the payload contents."
  queries:
    - 'index=win sourcetype="XmlWinEventLog:Microsoft-Windows-Sysmon/Operational" EventCode=1 (CommandLine="*-enc*" OR CommandLine="*-EncodedCommand*")\n| stats count by ParentImage, Image, CommandLine'
    - 'index=win EventCode=1 ParentImage="*\\WINWORD.EXE" Image="*\\powershell.exe"\n| table _time, host, ParentImage, Image, CommandLine'
  iocs:
    - "WINWORD.EXE -> powershell.exe -enc"
    - "SHA256: e3b0c44298fc1c149afbf4c8996fb924... (lab stager, truncated)"
  tools: ["Sysmon", "Splunk", "CyberChef", "PowerShell -EncodedCommand decode"]
containment:
  narrative: "In a lab the containment is mostly about turning the observation into durable detection, but I walked the real motions: isolate, kill the tree, and codify the behavior so it's caught generically next time."
  actions:
    - "Isolated the VM and killed the powershell.exe tree"
    - "Wrote a Sigma rule: encoded-command PowerShell with an Office parent"
    - "Recommended ASR rule: block Office child-process creation"
lessons:
  - "Behavior beats indicators: a hash is brittle, but 'Office spawns encoded PowerShell' generalizes. The Sigma rule is the real deliverable here."
  - "What I'd do differently: my first query keyed on the exact command string and missed a re-run that used -e instead of -enc. I generalized the flag matching."
mitre: ["T1059.001", "T1566.001", "T1204.002"]
artifacts:
  - { label: "Sigma rule (YAML)", href: "#" }
draft: false
---

## After-action

A standard detonation exercise whose value is the generalization step. The first
detection I wrote was too literal and would have missed a trivial variant. Rewriting
it around the durable behavior — Office process spawning encoded PowerShell — is the
difference between catching one sample and catching a technique.
