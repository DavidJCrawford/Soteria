---
type: Framework
title: MITRE ATT&CK and D3FEND
description: ATT&CK catalogues how real attackers behave; D3FEND catalogues defensive techniques. Together they give detection teams a shared map of attack and defence.
resource: https://attack.mitre.org/
tags: [threat-intelligence, detection, adversary-behaviour, mitre]
sources:
  - id: attack-updates
    resource: https://attack.mitre.org/resources/updates/
    title: MITRE ATT&CK Updates (version history)
    author: org:mitre
    last_modified: "2026-08-06T00:00:00Z"
  - id: attack-v19
    resource: https://attack.mitre.org/resources/updates/updates-april-2026/
    title: ATT&CK Updates – April 2026 (v19)
    author: org:mitre
    last_modified: "2026-04-28T00:00:00Z"
  - id: d3fend-1
    resource: https://d3fend.mitre.org/blog/d3fend-1.0/
    title: D3FEND 1.0 General Availability
    author: org:mitre
    last_modified: "2025-01-16T00:00:00Z"
  - id: mitre-d3fend-pr
    resource: https://www.mitre.org/news-insights/news-release/mitre-launches-d3fend-10-milestone-cybersecurity-ontology
    title: MITRE launches D3FEND 1.0, a milestone in cybersecurity ontology
    author: org:mitre
    last_modified: "2025-01-16T00:00:00Z"
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-04-10T00:00:00Z"
lesson:
  level: foundation
  time: 60 min
  objectives:
    - Explain the difference between tactics, techniques, sub-techniques and procedures, with an example ID.
    - Name the three ATT&CK matrices and the seven D3FEND defensive tactics.
    - Describe the main v19 structural changes and why they break older Defense Evasion mappings.
    - Use ATT&CK for coverage mapping and threat-informed prioritisation, and avoid the common mistakes.
  practice:
    - Read five to ten ATT&CK technique pages end to end, including procedures and detection strategies.
    - Take a recent ASD or NCSC NZ joint advisory, map its techniques yourself in ATT&CK Navigator, then compare with the advisory's official table.
    - Use D3FEND CAD to diagram one attack path through a product you know and the defensive techniques that counter it.
  check:
    - Which tactic was split in v19, and what are the two new tactics called?
    - Why is "we cover 80% of ATT&CK" a poor security score?
    - Which ICS techniques does the note call directly relevant to access control systems?
  next: ["/practices/threat-modelling.md", "/practices/logging-and-detection.md", "/practices/ai-security.md"]
---

# Summary

**MITRE ATT&CK** (Adversarial Tactics, Techniques and Common Knowledge) is a free, public knowledge base of how real attackers operate, built from published incident reports and threat intelligence. It is not a control set and not a compliance framework. It is a **shared vocabulary** for attacker behaviour, used by threat intelligence, detection engineering, red teams and security vendors.

**MITRE D3FEND** is the defensive counterpart: a knowledge graph of defensive techniques (harden, detect, isolate, deceive, evict, restore) linked to the attacker techniques they counter. D3FEND reached version 1.0 in January 2025.[^d3fend-1]

ATT&CK changes fast. As at October 2026 the current version is **v19** (released 28 April 2026), with point releases v19.1 and v19.2. v19.2 (6 August 2026) was ATT&CK's first "Agile" release, which adds targeted updates between the usual twice-yearly releases.[^attack-updates]

# Key points

## Matrices (domains)

| Domain | Covers | v19 size (tactics / techniques / sub-techniques)[^attack-v19] |
| --- | --- | --- |
| **Enterprise** | Windows, macOS, Linux, cloud (IaaS, SaaS, M365, Google Workspace), network devices, containers, ESXi | 15 / 222 / 475 |
| **Mobile** | Android, iOS | 12 / 77 / 47 |
| **ICS** | Industrial control systems: PLCs, HMIs, engineering workstations, safety systems | 12 / 79 / 18 |

## Building blocks

- **Tactics**: the attacker's goal at a step ("why"), e.g. Initial Access, Persistence, Privilege Escalation, Credential Access, Lateral Movement, Exfiltration, Impact.
- **Techniques and sub-techniques**: how they achieve it, e.g. T1566 Phishing → T1566.001 Spearphishing Attachment.
- **Procedures**: specific examples of a group or malware using a technique.
- **Groups, Software, Campaigns**: profiles of threat actors and tools with the techniques they use. v19 tracks 178 groups and 949 software entries across all domains.[^attack-v19]
- **Mitigations**: defensive measures per technique.
- **Detection Strategies, Analytics, Data Components**: the newer detection model (replacing the old free-text "detection" field). Enterprise v19 has 697 detection strategies and 1,758 analytics; Mobile gained detection strategies in v19.[^attack-v19]

## What changed in v19 (April 2026)

This is the biggest structural change in years:[^attack-v19]

- **Defense Evasion was split** into two tactics: **Stealth** (TA0005, keeping the old ID) and **Defense Impairment** (TA0112). Several techniques (for example Impair Defenses, Indicator Blocking) were revoked and replaced with new ones such as *Disable or Modify Tools* and *Disable or Modify System Firewall*.
- **ICS got sub-techniques for the first time**, plus new techniques such as *Modify Firmware*, *Insecure Credentials* and *Unauthorized Message*.
- New Enterprise techniques reflect current tradecraft, including *Social Engineering*, *Generate Content* and *Query Public AI Services*.

If you maintain detection rules or reports tagged with Defense Evasion IDs, they need re-mapping.

## D3FEND

- An ontology (OWL 2 DL) of defensive techniques organised into tactics: Model, Harden, Detect, Isolate, Deceive, Evict, Restore.[^mitre-d3fend-pr]
- Each defensive technique is linked through "digital artifacts" (files, processes, network traffic, credentials) to the ATT&CK techniques it affects.
- Version 1.0 added coverage for identity and access, **operational technology**, and source code hardening, linked in CWE for vulnerability modelling, and introduced **D3FEND CAD**, a diagramming tool for building attack/defence scenarios.[^d3fend-1][^mitre-d3fend-pr]
- Funded by the US NSA and Department of Defense.[^mitre-d3fend-pr]

## Related MITRE resources

- **ATLAS**: ATT&CK-style matrix for attacks on AI/ML systems (see [AI security](/practices/ai-security.md)).
- **CAPEC**: catalogue of attack patterns, more application-focused.
- **ATT&CK Navigator**: web tool for colouring the matrix (coverage heatmaps).
- **MITRE ATT&CK Evaluations**: public tests of EDR/XDR products against emulated threat groups.
- **Center for Threat-Informed Defense**: open projects such as Mappings Explorer (ATT&CK to NIST 800-53, CIS, cloud controls) and Top ATT&CK Techniques.

# How detection teams use them

1. **Coverage mapping.** Tag every detection rule with ATT&CK technique IDs, load them into Navigator, and see the gaps. Prioritise techniques used by groups that target your sector.
2. **Threat-informed prioritisation.** Read an advisory, extract the techniques, check you can detect each one. Joint advisories from ASD, NCSC NZ, CISA and partners routinely include ATT&CK technique tables for this purpose.
3. **Detection engineering.** Use ATT&CK Detection Strategies and Data Components to decide which logs you need (process creation, authentication events, cloud audit logs) before writing rules. See [logging and detection](/practices/logging-and-detection.md).
4. **Purple teaming.** Red team emulates a technique (Atomic Red Team, Caldera), blue team checks it was detected, both update the map.
5. **Choosing controls with D3FEND.** For a high-priority ATT&CK technique, look up which D3FEND techniques counter it, then check whether your tools actually implement them.
6. **Product threat modelling.** ATT&CK for ICS and Enterprise are useful inputs when [threat modelling](/practices/threat-modelling.md) a connected product. For access control systems, the ICS matrix's techniques around firmware modification, unauthorised command messages and default credentials are directly relevant.

Common mistakes:

- Treating "we cover 80% of ATT&CK" as a security score. Coverage is not quality, and techniques are not equally likely.
- Over-mapping: tagging a rule with many techniques it barely touches.
- Ignoring version changes (v19 broke a lot of Defense Evasion mappings).

# What it means in NZ/AU

- No regulatory status in either country, but ATT&CK is the default language in ASD and NCSC NZ advisories and in NZ/AU SOC and MSSP reporting.
- Asking a managed detection provider for an ATT&CK coverage map is a reasonable procurement question.
- ATT&CK for ICS matters for NZ/AU critical infrastructure (energy, water, ports), which in Australia falls under the SOCI Act regime; see [/australia/](/australia/index.md).

# How to learn it

- Read 5–10 technique pages end to end, including procedures and detection.
- Take a recent ASD or NCSC NZ advisory and map it yourself in Navigator before looking at the official table.
- MITRE ATT&CK Defender (MAD) training and the free ATT&CK fundamentals material are good starting points.
- Try D3FEND CAD to diagram one attack path through a product you know.

# Related

- [Threat modelling](/practices/threat-modelling.md)
- [Logging and detection](/practices/logging-and-detection.md)
- [AI security](/practices/ai-security.md)
- [IEC 62443](/frameworks/iec-62443.md)
- [Framework comparison](/frameworks/framework-comparison.md)

# Open questions

- What did v19.1 and v19.2 change in detail beyond the new groups/software in v19.2? Not reviewed.
- Has D3FEND had point releases since 1.0? Not confirmed.
- When is ATT&CK v20 due (normally October)? Check in late 2026.

[^attack-updates]: MITRE ATT&CK Updates (version history)
[^attack-v19]: ATT&CK Updates – April 2026 (v19)
[^d3fend-1]: D3FEND 1.0 General Availability
[^mitre-d3fend-pr]: MITRE launches D3FEND 1.0, a milestone in cybersecurity ontology
