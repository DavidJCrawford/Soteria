---
type: Agency
title: National Cyber Security Centre (NCSC NZ)
description: New Zealand's lead operational cyber security agency, part of the GCSB, which absorbed CERT NZ and now takes all incident reports through ncsc.govt.nz.
resource: https://www.ncsc.govt.nz/
tags: [new-zealand, agency, incident-reporting, gcsb, cert-nz]
sources:
  - id: ncsc-who
    resource: https://www.ncsc.govt.nz/who-we-are/
    title: NCSC - Who we are
    author: org:ncsc-nz
  - id: reseller-merge
    resource: https://www.reseller.co.nz/article/4027567/cert-nz-now-fully-merged-into-ncsc-changing-cyber-incident-reporting-lines.html
    title: CERT NZ now fully merged into NCSC, changing cyber incident reporting lines
    author: org:reseller-news
    last_modified: "2025-07-24T00:00:00Z"
  - id: ncsc-fong-2023
    resource: https://www.ncsc.govt.nz/news/looking-to-the-future
    title: Lisa Fong's speech at the NZITF 2023 Conference
    author: org:ncsc-nz
  - id: interest-trust
    resource: https://www.interest.co.nz/public-policy/123248/governments-decision-merge-two-cyber-security-bodies-may-reduce-public-trust
    title: Government's decision to merge two cyber security bodies may reduce public trust
    author: org:interest-co-nz
  - id: ncsc-services
    resource: https://www.ncsc.govt.nz/what-we-do/services-we-offer/
    title: NCSC - Services we offer
    author: org:ncsc-nz
  - id: ncsc-mfn
    resource: https://www.ncsc.govt.nz/what-we-do/services-we-offer/malware-free-networks/
    title: Malware Free Networks
    author: org:ncsc-nz
  - id: ncsc-mfn-10m
    resource: https://www.ncsc.govt.nz/news/the-ncscs-malware-free-networks-service-achieves-10-million-disruptions/
    title: The NCSC's Malware Free Networks service achieves 10 million disruptions
    author: org:ncsc-nz
    last_modified: "2024-07-01T00:00:00Z"
  - id: ncsc-regs
    resource: https://www.ncsc.govt.nz/regulations-and-standards/
    title: NCSC - Regulations and standards
    author: org:ncsc-nz
  - id: ncsc-ira-2025
    resource: https://www.ncsc.govt.nz/insights-and-research/cyber-threat-reports/cyber-threat-report-2025/incident-reporting-analysis/
    title: Cyber Threat Report 2025 - Incident reporting analysis
    author: org:ncsc-nz
  - id: ncsc-ctr-list
    resource: https://www.ncsc.govt.nz/insights-and-research/cyber-threat-reports/
    title: NCSC Cyber Threat Reports
    author: org:ncsc-nz
  - id: oyo
    resource: https://www.ownyouronline.govt.nz/
    title: Own Your Online
    author: org:ncsc-nz
  - id: action-plan
    resource: https://www.dpmc.govt.nz/sites/default/files/2026-02/nz-cyber-security-action-plan-2026-27.pdf
    title: Cyber Security Action Plan 2026-2027
    author: org:dpmc
    last_modified: "2026-02-27T00:00:00Z"
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-10-10T00:00:00Z"
lesson:
  level: foundation
  time: 30 min
  objectives:
    - Explain where the NCSC sits (GCSB, Intelligence and Security Act 2017) and the GCISO role.
    - Lay out the CERT NZ merger timeline from 2022 to July 2025 and what changed for reporting.
    - Name the NCSC's services and who each is for, including how Malware Free Networks works.
    - List where mandatory reporting obligations come from, given the NCSC is mostly not a regulator.
  practice:
    - Compare NCSC NZ with ASD's ACSC in a table (parent agency, reporting channel, regulator or not, partner programs, threat report).
    - "Draft the NZ \"who to call\" page of an incident response plan: NCSC report channel and phone number, OPC for privacy breaches, RBNZ/FMA for regulated finance."
    - Summarise the 2024/25 incident reporting figures in three sentences for a non-technical audience.
  check:
    - What is the NCSC incident reporting phone number and web address?
    - Why was the CERT NZ merger contested?
    - How many reports did the NCSC receive in 2024/25, and how many incidents of potential national significance were linked to suspected state-sponsored actors?
  next: ["/new-zealand/ncsc-critical-controls.md", "/australia/asd-acsc.md", "/threats/ncsc-nz-threat-report.md"]
---

# Summary

The National Cyber Security Centre (NCSC) is New Zealand's lead operational cyber security agency. It sits inside the Government Communications Security Bureau (GCSB) and gets its functions, powers and duties from the Intelligence and Security Act 2017.[^ncsc-who] It was set up in 2011 to protect nationally significant organisations, and since absorbing CERT NZ it also serves individuals, small businesses, large organisations, government and critical infrastructure operators.[^ncsc-who]

For anyone in New Zealand, the practical upshot is simple: **report cyber incidents at [ncsc.govt.nz/report](https://www.ncsc.govt.nz/report/) or on 0800 114 115.**[^reseller-merge]

# Key points

## The CERT NZ merger

| When | What happened |
| --- | --- |
| 2022 | The Cyber Security Advisory Committee recommended a "single front door" for incident reporting, hosted by the NCSC.[^reseller-merge] |
| July 2023 | Cabinet decided to integrate CERT NZ (then part of MBIE) into the NCSC.[^ncsc-fong-2023] |
| September 2023 | Integration work began.[^reseller-merge] |
| July 2024 | CERT NZ formally moved from MBIE into the NCSC, forming the "lead operational cyber security agency".[^ncsc-who] |
| July 2025 | Websites consolidated; cert.govt.nz retired; all reporting moved to ncsc.govt.nz/report; the 0800 CERT NZ line replaced by 0800 114 115.[^reseller-merge] |

What changed in practice:

- **One reporting channel** for everyone, from a member of the public who has been scammed to a critical infrastructure operator.[^reseller-merge]
- **CERT NZ as a function, not an agency.** The NCSC now describes itself as New Zealand's CERT.[^ncsc-services]
- **Own Your Online**, created by CERT NZ in 2023, is now run by the NCSC as its advice brand for individuals and small businesses.[^ncsc-who]
- **Combined threat reporting.** The 2023/24 Cyber Threat Report was the first to combine CERT NZ and NCSC data.[^ncsc-ctr-list]

The merger was contested. InternetNZ and others argued that putting a public-facing CERT inside an intelligence agency could reduce public trust and willingness to share information.[^interest-trust] It is worth knowing this history when you hear people in the NZ security community discuss the NCSC.

## The GCISO role

The Director-General of the GCSB is also the Government Chief Information Security Officer (GCISO). The NCSC supports that role, which sets information security standards for government through the [NZISM](/new-zealand/nzism.md).[^ncsc-regs][^ncsc-who]

## Services

| Service | Who it is for |
| --- | --- |
| Incident response | Individuals, small businesses, government and large organisations[^ncsc-services] |
| CORTEX | Detection and disruption for large government and private-sector organisations of national significance[^ncsc-services] |
| Malware Free Networks (MFN) | Threat disruption for SMEs, large corporates and government, delivered through partners[^ncsc-services] |
| Vulnerability Insights Programme | Proactive detection and notification of vulnerabilities to customers[^ncsc-services] |
| Secure technology | Services protecting classified government systems[^ncsc-services] |
| Own Your Online | Plain-language advice, scam checks and self-assessment tools for individuals and small businesses[^oyo] |

**Malware Free Networks** deserves a closer look. The NCSC curates near real-time threat intelligence (from its own capabilities and international partners) and gives it free to partners, mainly ISPs and security providers, who deploy it to customers, typically over STIX/TAXII. It blocks threats operating through DNS, IP addresses and URLs.[^ncsc-mfn] By July 2024 it had recorded 10 million disruptions.[^ncsc-mfn-10m]

## Scale of reporting

In 2024/25 the NCSC received 5,995 reports. It handled 331 incidents of potential national significance, 82 of them linked to suspected state-sponsored actors, and recorded $26.9M in direct financial loss reported to it. Scams and fraud, then phishing and credential harvesting, were the top general incident types.[^ncsc-ira-2025] A 2026 Cyber Threat Report covering 2025/26 is also published.[^ncsc-ctr-list] See [NCSC NZ threat report](/threats/ncsc-nz-threat-report.md).

## Direction of travel

The 2026-2027 Cyber Security Action Plan gives the NCSC lead on several actions: a single point for incident reporting, practical guidance for critical infrastructure operators, consistent security standards in government procurement, quantum-resistant cryptography, and deeper collaboration with industry.[^action-plan] If the [critical infrastructure regime](/new-zealand/critical-infrastructure-nz.md) is legislated, the NCSC would receive mandatory incident reports.

# Obligations and who they apply to

The NCSC is mostly not a regulator. Reporting to it is voluntary for most organisations. Mandatory obligations come from elsewhere:

- Government agencies follow the [NZISM](/new-zealand/nzism.md) and the [PSR](/new-zealand/protective-security-requirements.md).
- Telecommunications network operators have duties under the Telecommunications (Interception Capability and Security) Act 2013 (TICSA), which the NCSC administers on the security side.[^ncsc-regs]
- Regulated financial entities report to the RBNZ and FMA (see [financial sector](/new-zealand/financial-sector-nz.md)).
- Privacy breaches go to the Privacy Commissioner (see [Privacy Act 2020](/new-zealand/privacy-act-2020.md)).

# Relevance to physical security products

- **Report here.** If a vendor, or one of its customers, has a cyber incident in NZ, the NCSC is the place to report and to ask for help. Reporting to the NCSC does not replace a privacy breach notification to the OPC.
- **Customers will cite it.** NZ government and critical infrastructure customers use NCSC advice (especially the [critical controls](/new-zealand/ncsc-critical-controls.md) and NZISM) as the yardstick for suppliers.
- **Advisories touch these products.** The NCSC publishes alerts and co-signs Five Eyes advisories. Edge devices and building systems are regular subjects, so product security should watch these feeds.
- **Vulnerability disclosure.** The NCSC acts as the national CERT and can coordinate disclosure. A product company should know how to engage it if a researcher reports a flaw in an NZ-deployed product. See [product security](/practices/product-security.md).

# How to apply it

1. Save 0800 114 115 and ncsc.govt.nz/report in your incident response plan. See [incident response](/practices/incident-response.md).
2. Subscribe to NCSC alerts and advisories.
3. Ask your ISP or MSP whether they are an MFN partner.
4. Use Own Your Online for staff awareness material and as the link to give family and friends.
5. Read the annual Cyber Threat Report each year (usually released around the end of the year).

# Related

- [NCSC critical controls](/new-zealand/ncsc-critical-controls.md)
- [NZISM](/new-zealand/nzism.md)
- [NZ cyber security strategy](/new-zealand/nz-cyber-security-strategy.md)
- [Critical infrastructure in NZ](/new-zealand/critical-infrastructure-nz.md)
- [NCSC NZ threat report](/threats/ncsc-nz-threat-report.md)
- [Waikato DHB 2021](/threats/case-waikato-dhb-2021.md)
- [Mercury IT 2022](/threats/case-mercury-it-2022.md)
- Australian counterpart: ASD's ACSC (see [Essential Eight](/australia/essential-eight.md))

# Open questions

- Does the NCSC now offer any formal coordinated vulnerability disclosure service for vendors, or only ad hoc support?
- How has the 2026 Cyber Threat Report changed the headline numbers? (Partial figures seen in media: 369 incidents of potential national significance, 86 state-linked.)
- Has CORTEX eligibility widened since the merger?

[^ncsc-who]: NCSC - Who we are
[^reseller-merge]: Reseller News, 24 July 2025
[^ncsc-fong-2023]: Lisa Fong, NZITF 2023
[^interest-trust]: interest.co.nz on the merger and public trust
[^ncsc-services]: NCSC - Services we offer
[^ncsc-mfn]: NCSC - Malware Free Networks
[^ncsc-mfn-10m]: NCSC - MFN achieves 10 million disruptions
[^ncsc-regs]: NCSC - Regulations and standards
[^ncsc-ira-2025]: NCSC Cyber Threat Report 2025, incident reporting analysis
[^ncsc-ctr-list]: NCSC Cyber Threat Reports index
[^oyo]: Own Your Online
[^action-plan]: Cyber Security Action Plan 2026-2027
