---
type: Incident Case Study
title: Mercury IT ransomware attack (2022)
description: The November 2022 ransomware attack on 25-person Wellington managed service provider Mercury IT, which cut Te Whatu Ora and the Ministry of Justice off from bereavement, cardiac registry, coronial and post-mortem records, and became New Zealand's textbook MSP supply chain case.
tags: [case-study, new-zealand, msp, supply-chain, ransomware, health, government, third-party]
sources:
  - id: record-mercury
    resource: https://therecord.media/multiple-government-departments-in-new-zealand-affected-by-ransomware-attack-on-it-provider/
    title: Multiple government departments in New Zealand affected by ransomware attack on IT provider (The Record)
    author: org:the-record
    last_modified: "2022-12-06T00:00:00Z"
  - id: 1news-mercury
    resource: https://www.1news.co.nz/2022/12/06/thousands-of-coronial-files-reports-impacted-in-security-breach
    title: Thousands of coronial files, reports impacted in security breach (1News)
    author: org:1news
    last_modified: "2022-12-06T00:00:00Z"
  - id: opc-mercury
    resource: https://www.scoop.co.nz/stories/BU2212/S00325.htm
    title: Compliance investigation into Mercury IT breach commenced (Office of the Privacy Commissioner release, via Scoop)
    author: org:office-of-the-privacy-commissioner-nz
    last_modified: "2022-12-21T00:00:00Z"
  - id: ncsc-ctr-2026
    resource: https://www.ncsc.govt.nz/assets/insights/Documents/NCSC-CyberReport_2026-RGB-18092026.pdf
    title: NCSC Cyber Threat Report 2026
    author: org:ncsc-nz
    last_modified: "2026-09-18T00:00:00Z"
  - id: ncsc-q1-2026-dataloss
    resource: https://www.ncsc.govt.nz/insights-and-research/insights-reports/quarter-one-cyber-security-insights-2/case-study-lessons-learned-from-data-loss-incidents/
    title: "Case study: Lessons learned from data loss incidents"
    author: org:ncsc-nz
  - id: ibnz-mercury-sale
    resource: https://www.insurancebusinessmag.com/nz/news/cyber/loot-from-nz-ransomware-attack-being-sold-on-dark-web-431229.aspx
    title: Loot from NZ ransomware attack being sold on dark web (Insurance Business NZ, citing Stuff)
    author: org:insurance-business
    last_modified: "2022-12-20T00:00:00Z"
generated: { by: claude-code/claude-opus-5-5, at: "2026-10-10T23:00:00Z" }
status: stable
stale_after: "2027-04-10T00:00:00Z"
lesson:
  level: foundation
  time: 30 min
  objectives:
    - Explain how ransomware at a 25-person MSP cut agencies off from data their own systems never lost.
    - Map the client view of the attack to ATT&CK T1199 Trusted Relationship and T1486 Data Encrypted for Impact.
    - Name the questions a client should ask its MSP, using NCSC's data-loss questions.
  practice:
    - "Build a supplier data register for an imaginary small agency: which provider holds which data, and who you notify if each one is breached."
    - Write a lessons-learned memo titled "Your MSP's breach is your breach" covering accountability under the Privacy Act 2020.
    - Draft a third-party assurance questionnaire on MSP remote access tooling, tenant separation and backup isolation.
  check:
    - Which Ministry of Justice and Te Whatu Ora records were affected?
    - Why does testing a supplier's systems need the supplier's written authorisation?
    - What powers does a Privacy Commissioner compliance investigation give the Office?
  next: ["/practices/third-party-risk.md", "/offensive-security/legal-and-authorisation-anz.md", "/new-zealand/ncsc-nz.md"]
---

# Summary

Mercury IT was a small managed service provider (MSP) with about 25 staff, based in Wellington and Auckland, supplying IT infrastructure, telecoms, security and support to health and government organisations.[^record-mercury] On or about 30 November 2022 it was hit by ransomware. Because it hosted or managed data for many clients, the attack cut off data belonging to organisations whose own systems were never touched, including Te Whatu Ora (Health NZ) and the Ministry of Justice.[^record-mercury][^1news-mercury]

# What happened

| Date | Event |
| --- | --- |
| 30 Nov 2022 | Ransomware attack on Mercury IT. The Ministry of Justice became aware the same day; the Privacy Commissioner was notified of the "evolving situation"[^1news-mercury][^record-mercury] |
| 6 Dec 2022 | Privacy Commissioner confirms ransomware with Mercury IT as the upstream target and opens a compliance investigation. Te Whatu Ora and the Ministry of Justice publish what was affected[^record-mercury] |
| Dec 2022 | Data from some Mercury IT clients, including health insurer Accuro, reported listed for sale on the dark web; LockBit reported as the suspected group[^ibnz-mercury-sale] |
| Dec 2022 | High Court (Justice Grice) grants interim orders stopping anyone storing, publishing, sharing or accessing files taken in the attack; reasons released the week of 21 December. The Privacy Commissioner's release does not say who applied[^opc-mercury] |
| 21 Dec 2022 | Privacy Commissioner warns the public the data is covered by the court order and should be reported to Police if found[^opc-mercury] |

# What was affected

| Client | Data |
| --- | --- |
| Ministry of Justice | About 14,500 coronial files on the transport of deceased people (about November 2018 to November 2022), and about 4,000 post-mortem reports from nine regions (March 2020 to November 2022)[^1news-mercury] |
| Te Whatu Ora | About 8,500 bereavement care records from Middlemore Hospital (Auckland) dating back to 2015, and about 5,500 cardiac and inherited disease registry records dating back to 2011[^1news-mercury] |
| Others | Six health regulatory authorities (optometry, chiropractic, podiatry, psychology, dietetics and physiotherapy boards), BusinessNZ, and health insurer Accuro (34,000+ members), whose operations were disrupted[^record-mercury] |

At the time both agencies said they had no evidence the data had been taken but could not rule it out. Te Whatu Ora said health services were not disrupted.[^record-mercury] Data from some clients, including Accuro, was later reported for sale on the dark web; at that point the Ministry of Justice and Te Whatu Ora files had not been found for sale.[^ibnz-mercury-sale] The court orders and the Privacy Commissioner's warning show the stolen files were treated as at risk of circulating.[^opc-mercury]

# Root cause and initial access

**Not disclosed.** Neither Mercury IT nor the affected agencies have said how the attackers got in. No group was named in official statements; Stuff reported LockBit as the suspected group.[^record-mercury][^ibnz-mercury-sale] The pattern NCSC describes for NZ data-loss incidents is the reasonable working assumption: compromised credentials (often from infostealers), weak access management, poorly protected edges, and clients relying on their IT provider for security without checking it.[^ncsc-q1-2026-dataloss]

# Attack path (MITRE ATT&CK)

Very little is public, so this is mostly the clients' view of the attack. See [MITRE ATT&CK](/frameworks/mitre-attack.md).

| Stage | Technique | Status |
| --- | --- | --- |
| Initial access to the MSP | Unknown | Not disclosed |
| Clients reached through the provider | T1199 Trusted Relationship | Confirmed in effect: clients' data sat with the MSP |
| Impact | T1486 Data Encrypted for Impact | Confirmed (ransomware)[^record-mercury] |
| Theft and pressure | Exfiltration (method not disclosed); T1657 Financial Theft (data sale) | Confirmed in effect: client data reported for sale[^ibnz-mercury-sale] |

# What a pen test would have looked for

- **MSP remote access and management tooling:** how the provider reaches clients (RMM agents, shared admin accounts, VPNs, jump hosts), whether MFA is enforced, and whether one compromised technician account reaches every client.
- **Tenant separation:** whether client data on shared infrastructure is isolated, so a breach of one client or of the MSP's own office network doesn't expose all of them.
- **External attack surface of the MSP itself:** exposed remote services and unpatched edge devices.
- **Backup isolation:** whether an attacker with MSP admin rights could reach and destroy backups.
- From the client side, a **third-party-focused test or assurance review** that asks the provider to evidence these controls. Testing a supplier's systems needs the supplier's written authorisation, not just the client's. See [Scoping and rules of engagement](/offensive-security/pentest-fundamentals.md).

# Regulatory and legal aftermath

- The affected agencies notified the Privacy Commissioner under the [Privacy Act 2020](/new-zealand/privacy-act-2020.md). They remained responsible for the data even though their supplier was breached.
- The Privacy Commissioner opened a **compliance investigation**, which lets the Office compel information and summon witnesses.[^opc-mercury] No outcome had been published as at October 2026.
- NCSC has since said it has identified suspected state actors targeting NZ IT MSPs, and that digital supply chains are a major risk.[^ncsc-ctr-2026]

# Lessons

1. **Your MSP's breach is your breach.** Under NZ privacy law, the agency holding the data is accountable even if a supplier lost it.
2. **Know what your suppliers hold.** Keep a register of which data sits with which provider, so you can notify fast.
3. **Ask the NCSC questions:** are privileged accounts secured and monitored, can users access only what they need, what is the edge and is it protected, what reporting do we get?[^ncsc-q1-2026-dataloss] See [Third-party risk](/practices/third-party-risk.md).
4. **Contract for security** (MFA, logging, backup, breach notice, audit and test rights) and for data return or destruction.
5. **Small suppliers to government are attractive targets** because they hold many clients' data on smaller security budgets.
6. **Courts will act fast.** Interim orders against publication are now a standard part of NZ breach response (see also [Manage My Health](/threats/case-manage-my-health-2025.md)).

# Related

- [Edge and supply chain attacks](/threats/edge-and-supply-chain-attacks.md)
- [Waikato DHB 2021](/threats/case-waikato-dhb-2021.md)
- [Manage My Health 2025](/threats/case-manage-my-health-2025.md)
- [NCSC NZ](/new-zealand/ncsc-nz.md)

# Open questions

- **Awaiting:** outcome of the Privacy Commissioner's compliance investigation (opened December 2022; nothing published as at October 2026). Re-check by 30 June 2027.

[^record-mercury]: Multiple government departments in New Zealand affected by ransomware attack on IT provider (The Record, 6 December 2022)
[^1news-mercury]: Thousands of coronial files, reports impacted in security breach (1News, 6 December 2022)
[^opc-mercury]: Compliance investigation into Mercury IT breach commenced (Privacy Commissioner, 21 December 2022)
[^ncsc-ctr-2026]: NCSC Cyber Threat Report 2026
[^ncsc-q1-2026-dataloss]: Case study: Lessons learned from data loss incidents
[^ibnz-mercury-sale]: Loot from NZ ransomware attack being sold on dark web (Insurance Business NZ, 20 December 2022)
