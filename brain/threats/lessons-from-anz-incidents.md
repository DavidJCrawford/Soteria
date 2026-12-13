---
type: Guide
title: Lessons from ANZ incidents
description: Synthesis across the major Australian and New Zealand incidents from 2021 to 2026 - the handful of root causes that keep recurring, and the specific controls that would have stopped or shrunk each one.
tags: [synthesis, lessons-learned, case-study, australia, new-zealand, controls]
sources:
  - id: ncsc-ctr-2026
    resource: https://www.ncsc.govt.nz/assets/insights/Documents/NCSC-CyberReport_2026-RGB-18092026.pdf
    title: NCSC Cyber Threat Report 2026
    author: org:ncsc-nz
    last_modified: "2026-09-18T00:00:00Z"
  - id: ncsc-q1-2026-dataloss
    resource: https://www.ncsc.govt.nz/insights-and-research/insights-reports/quarter-one-cyber-security-insights-2/case-study-lessons-learned-from-data-loss-incidents/
    title: "Case study: Lessons learned from data loss incidents"
    author: org:ncsc-nz
  - id: itwire-actr
    resource: https://itwire.com/business-it-news/security/asd-s-australian-cyber-security-centre-annual-cyber-threat-report-2024-2025.html
    title: ASD Annual Cyber Threat Report 2024-2025 (iTWire summary)
    author: org:itwire
    last_modified: "2025-10-14T00:00:00Z"
  - id: oaic-optus
    resource: https://www.oaic.gov.au/news/media-centre/australian-information-commissioner-takes-civil-penalty-action-against-optus
    title: Australian Information Commissioner takes civil penalty action against Optus
    author: org:oaic
    last_modified: "2025-08-08T00:00:00Z"
  - id: oaic-acl
    resource: https://www.oaic.gov.au/news/media-centre/australian-clinical-labs-ordered-to-pay-penalties-in-relation-to-medlab-pathology-data-breach-in-first-for-privacy-act
    title: Australian Clinical Labs ordered to pay penalties (first Privacy Act civil penalties)
    author: org:oaic
    last_modified: "2025-10-09T00:00:00Z"
  - id: oaic-qantas
    resource: https://www.oaic.gov.au/news/media-centre/privacy-commissioner-completes-preliminary-inquiries-into-qantas-2025-data-incident
    title: Privacy Commissioner completes preliminary inquiries into Qantas 2025 data incident
    author: org:oaic
    last_modified: "2026-07-16T00:00:00Z"
  - id: opc-mmh-phase1
    resource: https://www.privacy.org.nz/tuhono-connect/statements-media-releases/privacy-commissioner-finds-manage-my-health-and-health-nz-breached-privacy-act/
    title: Privacy Commissioner finds Manage My Health and Health NZ breached Privacy Act
    author: org:office-of-the-privacy-commissioner-nz
    last_modified: "2026-05-27T00:00:00Z"
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-04-10T00:00:00Z"
lesson:
  level: practitioner
  time: 60 min
  objectives:
    - Name the six recurring root causes across ANZ incidents from 2021 to 2026.
    - Match each case study to its root causes and to the control that would have stopped or shrunk it.
    - "List the response lessons: framing, numbers, ransom stance, injunctions, containment tiers, scam wave."
    - Turn the root causes into product security questions for a physical security vendor.
  practice:
    - Build a matrix of the eleven incidents against the six root causes and mark which control would have broken each chain.
    - Write a two-page lessons-learned memo for a product leadership team using the six product security questions.
    - "Run a paper tabletop that combines root causes 1 and 2: a vendor's staff password, stolen by an infostealer, works on a portal without MFA."
  check:
    - Which four incidents began with a valid password?
    - Why did the OAIC decline to investigate Qantas but the NZ Privacy Commissioner find Health NZ in breach over MMH?
    - How do Australia's and New Zealand's regulatory tools differ?
  next: ["/practices/identity-and-mfa.md", "/practices/third-party-risk.md", "/practices/product-security.md"]
---

# Summary

Across the big ANZ incidents, very few needed a sophisticated attacker. The Ministry of Health said of Manage My Health that the attack was "neither technically sophisticated, nor particularly uncommon".[^ncsc-ctr-2026] NCSC's review of NZ data-loss incidents found that "basic cyber security measures could have prevented these incidents".[^ncsc-q1-2026-dataloss] ASD says the basics would prevent most of what individuals report.[^itwire-actr]

Six root causes account for almost everything below.

# The incidents at a glance

| Incident | Initial access | What made it worse | Main harm |
| --- | --- | --- | --- |
| [Waikato DHB 2021](/threats/case-waikato-dhb-2021.md) | Not confirmed (reportedly phishing) | Legacy, flat IT; backups survived (held off-site) | Weeks of hospital disruption; data leaked |
| [Optus 2022](/threats/case-optus-2022.md) | Unauthenticated internet-facing API | Forgotten domain; ex-customer ID data retained | ~9.5-10m people's ID numbers |
| [Medibank 2022](/threats/case-medibank-2022.md) | Contractor's infostealer-stolen admin password; VPN without MFA | Over-privileged admin; EDR alerts ignored for weeks | 9.7m people's health data published |
| [Mercury IT 2022](/threats/case-mercury-it-2022.md) | Not confirmed | Many clients' data at one small MSP | Coronial and health records |
| [Latitude 2023](/threats/case-latitude-2023.md) | Latitude employee's stolen credentials (via a vendor) | Licence numbers kept for years | ~14m records across AU and NZ |
| [DP World 2023](/threats/case-dp-world-2023.md) | Not confirmed (Citrix Bleed suspected) | Containment required full disconnection | Days of port shutdown |
| [MediSecure 2024](/threats/case-medisecure-2024.md) | Not confirmed | Legacy dataset after losing contract; couldn't identify individuals | 12.9m people's prescriptions |
| [Superannuation 2025](/threats/case-superannuation-credential-stuffing-2025.md) | Reused passwords (credential stuffing) | No mandatory member MFA | Members' savings stolen |
| [Qantas 2025](/threats/case-qantas-2025.md) | Vishing of offshore contact centre | Third-party SaaS integration with bulk access | 5.7m customers' data published |
| [Manage My Health 2025](/threats/case-manage-my-health-2025.md) | Infostealer-stolen user password; MFA optional | App flaws; no bulk-access detection; vendor not checked | ~100k patients' health documents |
| [MediMap / Canvas 2026](/threats/case-nz-third-party-platforms-2026.md) | Not confirmed | Offshore platforms, little visibility | Altered medication records; 110-120k students |

# The six recurring root causes

## 1. Stolen or reused credentials, no MFA

Medibank, Latitude, Manage My Health and the super funds all began with a valid password. Infostealer malware is now the main source: NCSC found "a common element across these major incidents was compromised credentials harvested using infostealer malware".[^ncsc-q1-2026-dataloss]

**Controls:** phishing-resistant MFA on all remote access, admin and customer-facing systems with sensitive data; block browser password sync on managed devices; check passwords against breach corpuses; monitor for your domains in infostealer logs. See [Identity and MFA](/practices/identity-and-mfa.md).

## 2. Third parties with too much access

Medibank (IT contractor), Latitude (vendor), Mercury IT (MSP), Qantas (contact centre and SaaS), MMH (vendor to Health NZ), Canvas. NCSC lists the common factors as no MFA, over-permissioned access and poor segmentation.[^ncsc-ctr-2026] The NZ Privacy Commissioner found Health NZ in breach for relying on its vendor's own assurances.[^opc-mmh-phase1] By contrast, the OAIC declined to investigate Qantas partly because it had audited and trained its provider.[^oaic-qantas]

**Controls:** security requirements in contracts; least privilege and MFA for every third-party identity; independent assurance; a register of what data each supplier holds. See [Third-party risk](/practices/third-party-risk.md).

## 3. Unknown or unpatched internet-facing systems

Optus's exposed API, suspected Citrix Bleed at DP World, and the state-actor pattern of exploiting edge devices within days. OAIC's lesson from Optus: "clear ownership and responsibility over internet-facing domains".[^oaic-optus]

**Controls:** attack surface inventory; patch known-exploited flaws on edge devices within 48 hours; retire end-of-life devices; authenticate every API. See [Patching](/practices/patching-and-vulnerability-management.md) and [Edge and supply chain attacks](/threats/edge-and-supply-chain-attacks.md).

## 4. Detection that doesn't lead to action

Medibank's EDR fired in August 2022 and nobody acted for weeks. MMH had no way to see bulk document access.[^opc-mmh-phase1] Optus's API served millions of records to one client.

**Controls:** central logging with alerting on bulk data access and exfiltration; triage SLAs, including for your MSSP; regular threat hunting. See [Logging and detection](/practices/logging-and-detection.md).

## 5. Holding data you don't need

Optus (former customers' ID numbers), Latitude (licences going back years), MediSecure (a whole national prescription history after losing the contract). The OAIC's Latitude investigation is explicitly about destruction and de-identification.

**Controls:** retention schedules that are actually executed; tokenise or discard identity document numbers after verification; data mapping so you know what you hold and whose it is. See [Privacy Act and NDB](/australia/privacy-act-and-ndb.md) and [NZ Privacy Act 2020](/new-zealand/privacy-act-2020.md).

## 6. Social engineering of help desks and call centres

Qantas and the wider Scattered Spider campaign; NCSC's NZ examples of fake Teams helpdesk calls.[^ncsc-ctr-2026]

**Controls:** strict identity verification for resets and software installs (call-backs to known numbers, no voice-only approval); limit what agents can export; restrict who can authorise SaaS integrations. See [Scams and BEC](/threats/scams-and-bec.md).

# Response lessons

- **Don't call it sophisticated until you know.** Optus and MMH both took reputational damage from early framing.
- **Get the numbers right before announcing them** (Latitude's repeated revisions).
- **Decide your ransom stance early.** The ANZ norm, backed by both governments, is not to pay. Australia requires payment reporting within 72 hours. See [Ransomware and extortion](/threats/ransomware-and-extortion.md).
- **Use injunctions** to limit spread (Qantas, MMH).
- **Plan containment tiers** so isolating the attacker doesn't mean shutting the business (DP World).
- **Plan for the scam wave** that follows every breach.

See [Incident response](/practices/incident-response.md).

# The regulatory direction

- **Australia** now has real penalties: A$5.8 million against Australian Clinical Labs in October 2025, the first under the Privacy Act, with maximums since December 2022 of A$50 million, three times the benefit, or 30% of turnover per contravention.[^oaic-acl] Optus and Medibank face the older A$2.22 million-per-contravention regime.[^oaic-optus]
- **New Zealand** still relies on compliance notices, which the Privacy Commissioner calls the strongest tool he has, and he has recommended making third-party providers directly liable.[^opc-mmh-phase1]

# What it means for a security product company

Every root cause above applies to vendors of physical security systems: their products authenticate users, run at the network edge, are managed by integrators (third parties), hold identity and movement data, and are supported by help desks. The incidents give a ready-made list of questions for product security:

- Is MFA available and on by default for every admin and cloud user?
- Can integrators' access be scoped, time-limited and logged?
- Are all internet-facing endpoints and APIs known, authenticated and rate-limited?
- Can customers detect and alert on bulk export of cardholder or event data?
- Do we keep data longer than customers need?
- How does our support desk verify who is calling?

# Related

- [ASD Annual Cyber Threat Report](/threats/asd-annual-cyber-threat-report.md)
- [NCSC NZ Cyber Threat Report](/threats/ncsc-nz-threat-report.md)
- [MITRE ATT&CK](/frameworks/mitre-attack.md)
- [Backup and ransomware resilience](/practices/backup-and-ransomware-resilience.md)
- [Email security](/practices/email-security.md)

[^ncsc-ctr-2026]: NCSC Cyber Threat Report 2026
[^ncsc-q1-2026-dataloss]: Case study: Lessons learned from data loss incidents
[^itwire-actr]: ASD Annual Cyber Threat Report 2024-2025 (iTWire summary)
[^oaic-optus]: Australian Information Commissioner takes civil penalty action against Optus
[^oaic-acl]: Australian Clinical Labs ordered to pay penalties (first Privacy Act civil penalties)
[^oaic-qantas]: Privacy Commissioner completes preliminary inquiries into Qantas 2025 data incident
[^opc-mmh-phase1]: Privacy Commissioner finds Manage My Health and Health NZ breached Privacy Act
