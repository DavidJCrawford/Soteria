---
type: Certification
title: CompTIA certifications
description: CompTIA's security and infrastructure certs (Security+ V8, CySA+ V4, PenTest+, SecurityX, Network+, Linux+, Cloud+) with exam codes, domains, format, prices, renewal and the US DoD 8140 context.
resource: https://www.comptia.org/en-us/certifications/
tags: [qualifications, certifications, comptia, security-plus, cysa, securityx, dod-8140]
sources:
  - id: secplus-v8
    resource: https://www.comptia.org/en-us/certifications/security/v8/
    title: CompTIA Security+ Certification V8 (SY0-801)
    author: org:comptia
  - id: secplus-hub
    resource: https://www.comptia.org/en-us/certifications/security/
    title: CompTIA Security+ (SY0-701 retirement dates)
    author: org:comptia
  - id: stationx-701-801
    resource: https://app.stationx.net/articles/sy0-701-vs-sy0-801
    title: StationX, CompTIA Security+ SY0-701 vs SY0-801 (third-party; SY0-701 weights)
    author: org:stationx
  - id: cysa-v4
    resource: https://www.comptia.org/en-us/certifications/cybersecurity-analyst/v4/
    title: CompTIA CySA+ Certification V4 (CS0-004)
    author: org:comptia
  - id: cysa-v3
    resource: https://www.comptia.org/en-us/certifications/cybersecurity-analyst/v3/
    title: CompTIA CySA+ V3 (CS0-003, retirement dates)
    author: org:comptia
  - id: pentest
    resource: https://www.comptia.org/en-us/certifications/pentest/
    title: CompTIA PenTest+ V3 (PT0-003)
    author: org:comptia
  - id: securityx
    resource: https://www.comptia.org/en-us/certifications/securityx/
    title: CompTIA SecurityX (CAS-005, formerly CASP+)
    author: org:comptia
  - id: network
    resource: https://www.comptia.org/en-us/certifications/network/
    title: CompTIA Network+ V9 (N10-009)
    author: org:comptia
  - id: linux
    resource: https://www.comptia.org/en-us/certifications/linux/
    title: CompTIA Linux+ V8 (XK0-006)
    author: org:comptia
  - id: cloud
    resource: https://www.comptia.org/en-us/certifications/cloud/
    title: CompTIA Cloud+ V4 (CV0-004)
    author: org:comptia
  - id: stationx-prices
    resource: https://app.stationx.net/articles/comptia-certifications-cost
    title: StationX, CompTIA Certifications Cost 2026 (third-party; CompTIA does not show prices on its cert pages)
    author: org:stationx
    last_modified: "2026-11-01T00:00:00Z"
  - id: comptia-renew
    resource: https://www.comptia.org/en-us/resources/ce/learn/how-to-renew/
    title: CompTIA, How to renew your certification
    author: org:comptia
  - id: comptia-ceu
    resource: https://www.comptia.org/en-us/resources/ce/choose/renewing-with-multiple-activities/training-and-higher-education/
    title: CompTIA CE, training and higher education (CEUs required per cert)
    author: org:comptia
  - id: comptia-ce-fee
    resource: https://www.comptia.org/en-us/resources/ce/learn/continuing-education-renewal-fees/
    title: CompTIA Continuing Education renewal fees
    author: org:comptia
  - id: dod-cwf-intro
    resource: https://dl.dod.cyber.mil/wp-content/uploads/8140/pdf/(U)%202025-12-01_CWFMgtIntro.pdf
    title: DoD, An Introduction to Cyber Workforce Management (Dec 2025)
    author: org:us-dod
    last_modified: "2025-12-01T00:00:00Z"
  - id: comptia-8140
    resource: https://comptia.org/content/tools/comptia-and-dodm-8140
    title: CompTIA and DoDM 8140 (work-role mapping)
    author: org:comptia
  - id: isc2-note
    resource: https://www.isc2.org/certifications/cissp/cissp-experience-requirements
    title: ISC2 CISSP Experience Requirements (approved credential waiver list)
    author: org:isc2
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T02:38:25Z" }
status: stable
stale_after: "2027-06-13T00:00:00Z"
---

# Summary

CompTIA is a US IT trade association that runs vendor-neutral, multiple-choice-plus-simulation exams. Its security ladder is **Security+ → CySA+ or PenTest+ → SecurityX**, with Network+, Linux+ and Cloud+ as infrastructure foundations. The certs are cheap compared with ISC2, ISACA or GIAC, need no verified experience, and expire after 3 years unless renewed.

**Security+ is now V8 (SY0-801)**, launched 17 November 2026.[^secplus-v8] CySA+ moved to V4 (CS0-004) on 23 June 2026.[^cysa-v4]

CompTIA's certification pages show no prices, only "buy" buttons, so US list prices below come from a third-party guide updated November 2026.[^stationx-prices] Prices vary by country; check checkout. NZD figures are **estimates** at about NZ$1.70 per US$1, before GST.

# The certifications

| Cert | Current code (launch) | Format | Pass | Recommended experience | US list price | NZ$ est. | CEUs per 3 yrs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Security+** | SY0-801 (17 Nov 2026) | Max 90 MCQ + performance-based, 90 min | 750 (100-900) | 2 yrs hands-on security admin | 439 | ~750 | 50 |
| **CySA+** | CS0-004 (23 Jun 2026) | Max 85, 165 min | 750 | ~4 yrs SOC or vuln analyst | 439 | ~750 | 60 |
| **PenTest+** | PT0-003 (17 Dec 2024) | Max 90, 165 min | 750 | 3-4 yrs pen testing | 439 | ~750 | 60 |
| **SecurityX** (ex-CASP+) | CAS-005 (17 Dec 2024) | Max 90, max 165 min | Pass/fail only | 10 yrs IT incl. 5 hands-on security | 544 | ~920 | 75 |
| **Network+** | N10-009 (20 Jun 2024) | Max 90, 90 min | 720 | A+ plus 9-12 months networking | 399 | ~680 | 30 |
| **Linux+** | XK0-006 (15 Jul 2025) | Max 90, 90 min | 720 | 12 months Linux admin | 399 | ~680 | 50 |
| **Cloud+** | CV0-004 (24 Sep 2024) | Max 90, 90 min | 750 | 2-3 yrs sysadmin or cloud | 399 | ~680 | 50 |

Sources: each CompTIA cert page;[^secplus-v8][^cysa-v4][^pentest][^securityx][^network][^linux][^cloud] prices third-party (checked 13 Dec 2026);[^stationx-prices] CEU counts.[^comptia-ceu]

## Domains and weights

**Security+ V8 (SY0-801):** General Security Concepts 16%; Threats, Vulnerabilities and Attacks 24%; Security Architecture 19%; Security Operations 27%; Security Program Management and Oversight 14%.[^secplus-v8] The previous SY0-701 weights were 12 / 22 / 18 / 28 / 20, so V8 shifts weight from governance to threats.[^stationx-701-801] **SY0-701 (English) retires 11 June 2027**; translated versions on 13 August 2027.[^secplus-hub] V8 is English only for now.[^secplus-v8]

**CySA+ V4 (CS0-004):** Security Operations 34%; Vulnerability Management 26%; Incident Response and Management 24%; Reporting and Communication 16%.[^cysa-v4] CS0-003 (English) retires 22 December 2026.[^cysa-v3]

**PenTest+ (PT0-003):** Engagement Management 13%; Reconnaissance and Enumeration 21%; Vulnerability Discovery and Analysis 17%; Attacks and Exploits 35%; Post-exploitation and Lateral Movement 14%.[^pentest] See [certifications](/career/certifications.md) for where it sits on the pen-test ladder.

**SecurityX (CAS-005):** Governance, Risk and Compliance 20%; Security Architecture 27%; Security Engineering 31%; Security Operations 22%.[^securityx]

**Network+ (N10-009):** Networking Concepts 23%; Implementation 20%; Operations 19%; Security 14%; Troubleshooting 24%.[^network]

**Linux+ (XK0-006):** System Management 23%; Services and User Management 20%; Security 18%; Automation, Orchestration and Scripting 17%; Troubleshooting 22%.[^linux]

**Cloud+ (CV0-004):** Architecture 23%; Deployment 19%; Operations 17%; Security 19%; DevOps Fundamentals 10%; Troubleshooting 12%.[^cloud]

# Renewal

- Every cert is valid for 3 years. Earning or renewing a higher cert renews the lower ones in the same family (for example, CySA+ renews Security+).[^comptia-renew]
- Renew with CEUs (counts in the table), or by passing a newer version or a higher cert.[^comptia-ceu]
- CE fee: US$150 per 3-year cycle, payable in tokens.[^comptia-ce-fee]

# DoD 8140 context

The US Department of Defense replaced its old **DoD 8570** baseline certification list with the **DoD 8140** framework: DoDD 8140.01 (2020), DoDI 8140.02 (2021) and DoDM 8140.03 (February 2023). Under 8140, staff qualify for a work role in the DoD Cyber Workforce Framework at Basic, Intermediate or Advanced level, by education, training or certification, within 9 months of assignment, then do 20 hours of professional development a year.[^dod-cwf-intro] CompTIA maps Security+ to about 20 work roles, SecurityX to about 19, CySA+ to 10 and PenTest+ to 2.[^comptia-8140]

**Why it matters in NZ/AU:** it mostly doesn't, directly. But 8570/8140 is why Security+ became a global default, why it appears in AU defence-industry ads (especially with US-linked primes), and why training vendors push it. Neither NZ nor AU has an equivalent mandated certification list.

# How CompTIA is regarded in NZ and AU

- **Security+** is recognised and sometimes requested in AU government, defence and MSP roles; less often in NZ. It is a filter-passer, not a differentiator.
- **CySA+** is a respectable SOC-analyst signal but less known than GIAC or practical blue-team certs.
- **SecurityX** has low ANZ recognition; CISSP fills that slot.
- **Network+ and Linux+** are worth it only if you need to prove the basics; a working tech professional can usually skip them and just learn the material.

# Where it sits in the learner's path

- **Security+ V8** is the recommended first cert in stage 1 of the [roadmap](/qualifications/roadmap.md): broad, cheap, and it waives one year of the CISSP experience rule.[^isc2-note]
- **CySA+ V4** in stage 2 as the defensive counterpart to the offensive labs; it also renews Security+.
- Skip SecurityX unless an employer asks for it. PenTest+ is optional; practical pen-test certs carry more weight (see [offensive and practical certs](/qualifications/offsec-and-practical.md)).

# Related

- [Qualifications landscape](/qualifications/landscape.md)
- [ISC2 certifications](/qualifications/isc2.md)
- [Roadmap](/qualifications/roadmap.md)

# Open questions

- Official US list prices: not shown on comptia.org; the CompTIA store now redirects to the certification pages. A reported 1 June 2026 price rise (Security+ from US$425 to US$439) is from third parties only.[^stationx-prices]
- Whether Linux+ is on the DoD 8140 approved list: CompTIA's own pages disagree.

[^secplus-v8]: CompTIA Security+ V8 page
[^secplus-hub]: CompTIA Security+ page (SY0-701 retirement)
[^stationx-701-801]: StationX, SY0-701 vs SY0-801 (third-party)
[^cysa-v4]: CompTIA CySA+ V4 page
[^cysa-v3]: CompTIA CySA+ V3 page
[^pentest]: CompTIA PenTest+ page
[^securityx]: CompTIA SecurityX page
[^network]: CompTIA Network+ page
[^linux]: CompTIA Linux+ page
[^cloud]: CompTIA Cloud+ page
[^stationx-prices]: StationX, CompTIA certifications cost 2026 (third-party)
[^comptia-renew]: CompTIA, how to renew
[^comptia-ceu]: CompTIA CE, CEUs required
[^comptia-ce-fee]: CompTIA CE renewal fees
[^dod-cwf-intro]: DoD, Introduction to Cyber Workforce Management (Dec 2025)
[^comptia-8140]: CompTIA and DoDM 8140
[^isc2-note]: ISC2 CISSP experience requirements (Security+ is on the approved waiver list)
