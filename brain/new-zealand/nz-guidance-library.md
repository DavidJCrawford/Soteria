---
type: Resource List
title: New Zealand cyber security guidance library
description: A curated list of the most useful New Zealand cyber security publications, services and websites, grouped by purpose, with what each is good for.
tags: [new-zealand, resources, guidance, reading-list]
sources:
  - id: ncsc-who
    resource: https://www.ncsc.govt.nz/who-we-are/
    title: NCSC - Who we are
    author: org:ncsc-nz
  - id: ncsc-services
    resource: https://www.ncsc.govt.nz/what-we-do/services-we-offer/
    title: NCSC - Services we offer
    author: org:ncsc-nz
  - id: ncsc-ctr-list
    resource: https://www.ncsc.govt.nz/insights-and-research/cyber-threat-reports/
    title: NCSC Cyber Threat Reports
    author: org:ncsc-nz
  - id: oyo
    resource: https://www.ownyouronline.govt.nz/
    title: Own Your Online
    author: org:ncsc-nz
  - id: nzism-v39
    resource: https://www.ncsc.govt.nz/news/nzism-v3-9-release/
    title: NZISM v3.9 Release
    author: org:ncsc-nz
    last_modified: "2025-05-09T00:00:00Z"
  - id: strategy-2026
    resource: https://www.dpmc.govt.nz/sites/default/files/2026-02/nz-cyber-security-strategy-2026-30.pdf
    title: New Zealand's Cyber Security Strategy 2026-2030
    author: org:dpmc
    last_modified: "2026-02-27T00:00:00Z"
  - id: ci-discussion
    resource: https://www.dpmc.govt.nz/sites/default/files/2026-03/nz-cyber-security-discussion-doc-feb-2026-v2.pdf
    title: Enhancing the cyber security of New Zealand's critical infrastructure system
    author: org:dpmc
    last_modified: "2026-02-27T00:00:00Z"
  - id: opc-ipp3a
    resource: https://www.privacy.org.nz/resources-and-learning/a-z-topics/ipp3a/
    title: OPC - IPP3A
    author: org:opc-nz
  - id: opc-bppc
    resource: https://www.privacy.org.nz/privacy-act-2020/codes-of-practice/biometric-processing-privacy-code/
    title: OPC - Biometric Processing Privacy Code
    author: org:opc-nz
  - id: fma-opres
    resource: https://www.fma.govt.nz/business/focus-areas/operational-resilience/
    title: FMA - Operational resilience
    author: org:fma
    last_modified: "2026-02-02T00:00:00Z"
generated: { by: claude-code/claude-opus-5-5, at: "2026-10-10T00:00:00Z" }
status: stable
stale_after: "2027-10-10T00:00:00Z"
lesson:
  level: foundation
  time: 45 min
  objectives:
    - Name the four "start here" NZ sources and say what each is good for.
    - List the NZ reporting and help channels and match each to the problem it handles.
    - Identify the NZ standards, privacy and sector-regulator sources relevant to a physical security vendor.
  practice:
    - Build a personal NZ reading plan from this list for the next month, ordered, with one line on why each item is next.
    - Summarise the critical infrastructure discussion document or the Biometric Code guidance in one page, as the note recommends.
    - Compare this NZ list with the ASD guidance library and note three kinds of guidance Australia publishes that have no NZ counterpart in the list.
  check:
    - Which NZISM chapter does the note say to read first?
    - What three NCSC services for organisations are listed, and how do you get Malware Free Networks?
    - Which privacy guidance does the note call essential for biometric access control?
  next: ["/new-zealand/ncsc-critical-controls.md", "/new-zealand/nzism.md", "/australia/australian-signals-guidance-library.md"]
---

# Summary

The handful of NZ sources worth knowing well, in the order I would read them. Each entry says what it is good for. Links were live in October 2026; NZ government sites have been restructured several times (CERT NZ was retired in 2025, GCDO content moved in 2026), so expect some to move.

# Start here

| Resource | Why |
| --- | --- |
| [NCSC - Protect your organisation](https://www.ncsc.govt.nz/protect-your-organisation/) | The [critical controls](/new-zealand/ncsc-critical-controls.md) and practical guides, written for NZ organisations of all sizes |
| [NCSC Cyber Threat Reports](https://www.ncsc.govt.nz/insights-and-research/cyber-threat-reports/) | Annual picture of what is hitting NZ; 2023/24 onward combine CERT NZ and NCSC data[^ncsc-ctr-list] |
| [NZ Cyber Security Strategy 2026-2030](https://www.dpmc.govt.nz/sites/default/files/2026-02/nz-cyber-security-strategy-2026-30.pdf) and [Action Plan 2026-27](https://www.dpmc.govt.nz/sites/default/files/2026-02/nz-cyber-security-action-plan-2026-27.pdf) | Where policy is heading[^strategy-2026] |
| [Critical infrastructure discussion document](https://www.dpmc.govt.nz/sites/default/files/2026-03/nz-cyber-security-discussion-doc-feb-2026-v2.pdf) | The clearest statement of NZ's regulatory gap and the proposed fix[^ci-discussion] |

# Report and get help

| Resource | Use for |
| --- | --- |
| [ncsc.govt.nz/report](https://www.ncsc.govt.nz/report/) / 0800 114 115 | Any cyber incident, any size of organisation[^ncsc-who] |
| [OPC NotifyUs](https://www.privacy.org.nz/) | Notifiable privacy breaches (see [Privacy Act](/new-zealand/privacy-act-2020.md)) |
| [Netsafe](https://netsafe.org.nz/) | Online harm, harassment, scams helpline |
| 7726 | Forward scam texts (DIA) |
| [Own Your Online](https://www.ownyouronline.govt.nz/) | Scam check, "How exposed am I?", self-assessment tool and guides for individuals and small businesses[^oyo] |

# Standards and frameworks

| Resource | Use for |
| --- | --- |
| [NZISM](https://nzism.gcsb.govt.nz/) | Detailed government control catalogue; read chapter 16 (authentication) first[^nzism-v39] |
| [Protective Security Requirements](https://www.protectivesecurity.govt.nz/) | Government governance, personnel, information and physical security requirements |
| [NCSC Regulations and standards](https://www.ncsc.govt.nz/regulations-and-standards/) | NZISM, TICSA, GCISO role |
| [Digital.govt.nz standards and guidance](https://www.digital.govt.nz/standards-and-guidance/) | Cloud First, cloud risk assessment, AI guidance, digital identity |
| AS/NZS IEC 60839.11 series | Electronic access control system requirements (paid standard, via Standards NZ) |

# Privacy

| Resource | Use for |
| --- | --- |
| [OPC IPP3A guidance](https://www.privacy.org.nz/resources-and-learning/a-z-topics/ipp3a/) | Indirect collection notices from 1 May 2026[^opc-ipp3a] |
| [OPC Biometric Processing Privacy Code](https://www.privacy.org.nz/privacy-act-2020/codes-of-practice/biometric-processing-privacy-code/) | The code, six factsheets and detailed guidance with use cases; essential for biometric access control[^opc-bppc] |
| [Privacy Act 2020 on legislation.govt.nz](https://www.legislation.govt.nz/act/public/2020/0031/latest/) | The law itself; Part 6 covers breach notification |

# Sector regulators

| Resource | Use for |
| --- | --- |
| [RBNZ cyber resilience](https://www.rbnz.govt.nz/regulation-and-supervision/cyber-resilience) | 2021 guidance and incident reporting for banks and insurers |
| [RBNZ DTA consultations](https://consultations.rbnz.govt.nz/) | Draft operational resilience standard |
| [FMA operational resilience](https://www.fma.govt.nz/business/focus-areas/operational-resilience/) | Licensee duties and 72-hour notification[^fma-opres] |
| [DPMC critical infrastructure](https://www.dpmc.govt.nz/our-programmes/national-security/critical-infrastructure) | Progress on the critical infrastructure regime |

# Services for organisations

| Service | Notes |
| --- | --- |
| Malware Free Networks | Free NCSC threat feed delivered via ISPs and security providers; ask your provider[^ncsc-services] |
| CORTEX | NCSC detection and disruption for nationally significant organisations[^ncsc-services] |
| Vulnerability Insights Programme | NCSC notifies organisations of exposed vulnerabilities[^ncsc-services] |

# Community (non-government)

| Resource | Notes |
| --- | --- |
| NZ Internet Task Force (NZITF) | Practitioner community and annual conference |
| ISACA Auckland/Wellington chapters, OWASP NZ, BSides Wellington and Auckland, Kawaiicon (formerly Kiwicon) | Learning and networking; see the [career](/career/index.md) folder |
| InternetNZ | Internet policy perspective, often critical of government security moves |
| Consumer NZ | Consumer view on scams and bank liability |

Community entries are from general knowledge, not re-checked for this note.

# How to use this list

1. Subscribe to NCSC alerts and read the annual threat report.
2. Keep the "Report and get help" table in your incident response plan.
3. Read the critical infrastructure discussion document and the Biometric Code guidance; together they cover most of what NZ regulation means for a physical security vendor.

# Related

- [NCSC NZ](/new-zealand/ncsc-nz.md)
- [NCSC critical controls](/new-zealand/ncsc-critical-controls.md)
- [NZISM](/new-zealand/nzism.md)
- [Protective Security Requirements](/new-zealand/protective-security-requirements.md)
- [Privacy Act 2020](/new-zealand/privacy-act-2020.md)
- [NZ cyber security strategy](/new-zealand/nz-cyber-security-strategy.md)
- [Critical infrastructure in NZ](/new-zealand/critical-infrastructure-nz.md)
- [Financial sector in NZ](/new-zealand/financial-sector-nz.md)
- [NZ government digital](/new-zealand/nz-government-digital.md)
- [Netsafe and online harm](/new-zealand/netsafe-and-online-harm.md)

[^ncsc-who]: NCSC - Who we are
[^ncsc-services]: NCSC - Services we offer
[^ncsc-ctr-list]: NCSC Cyber Threat Reports index
[^oyo]: Own Your Online
[^nzism-v39]: NCSC - NZISM v3.9 Release
[^strategy-2026]: NZ Cyber Security Strategy 2026-2030
[^ci-discussion]: DPMC critical infrastructure discussion document
[^opc-ipp3a]: OPC - IPP3A
[^opc-bppc]: OPC - Biometric Processing Privacy Code
[^fma-opres]: FMA - Operational resilience
