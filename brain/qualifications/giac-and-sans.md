---
type: Certification
title: GIAC certifications and the SANS training model
description: The main GIAC certs by area (GSEC, GCIH, GCIA, GCFA, GREM, GPEN, GWAPT, GXPN, GCSA, GCLD, GSTRT, GSLC), exam formats, pricing, the GSP and GSE portfolio levels, and how SANS courses, events and Work Study fit.
resource: https://www.giac.org/certifications/
tags: [qualifications, certifications, giac, sans, blue-team, forensics, leadership]
sources:
  - id: giac-certs
    resource: https://www.giac.org/certifications/
    title: GIAC, Find a Certification (individual cert pages under /certifications/<slug>/)
    author: org:giac
  - id: giac-gsec
    resource: https://www.giac.org/certifications/security-essentials-gsec/
    title: GIAC Security Essentials (GSEC)
    author: org:giac
  - id: giac-gcih
    resource: https://www.giac.org/certifications/certified-incident-handler-gcih/
    title: GIAC Certified Incident Handler (GCIH)
    author: org:giac
  - id: giac-gcfa
    resource: https://www.giac.org/certifications/certified-forensic-analyst-gcfa/
    title: GIAC Certified Forensic Analyst (GCFA)
    author: org:giac
  - id: giac-grem
    resource: https://www.giac.org/certifications/reverse-engineering-malware-grem/
    title: GIAC Reverse Engineering Malware (GREM)
    author: org:giac
  - id: giac-pricing
    resource: https://www.giac.org/pricing/
    title: GIAC Certification Pricing and Fees (checked 13 Dec 2026)
    author: org:giac
  - id: giac-renewal
    resource: https://www.giac.org/renewal/
    title: Renewing your GIAC certification
    author: org:giac
  - id: giac-portfolio
    resource: https://www.giac.org/get-certified/giac-portfolio-certifications
    title: GIAC Portfolio Certifications (GSP and GSE)
    author: org:giac
  - id: giac-journey
    resource: https://giac.org/blog/giacs-new-certification-journey
    title: Introducing GIAC's New Certification Journey
    author: org:giac
    last_modified: "2024-12-05T00:00:00Z"
  - id: sans-sec401
    resource: https://www.sans.org/cyber-security-courses/security-essentials
    title: SANS SEC401 Security Essentials (course price and OnDemand)
    author: org:sans
  - id: sans-secure-au-2027
    resource: https://www.sans.org/cyber-security-training-events/secure-australia-2027
    title: SANS Secure Australia 2027 (Canberra, AUD pricing)
    author: org:sans
  - id: sans-cda-2027
    resource: https://www.sans.org/cyber-security-training-events/cyber-defence-australia-2027
    title: SANS Cyber Defence Australia 2027
    author: org:sans
  - id: sans-wic-sydney
    resource: https://www.sans.org/mlp/women-in-cyber-sydney-march-2027
    title: SANS Women in Cyber Sydney, March 2027
    author: org:sans
  - id: sans-workstudy
    resource: https://www.sans.org/work-study-program
    title: SANS Work Study programme
    author: org:sans
  - id: irap-who
    resource: https://www.cyber.gov.au/business-government/protecting-devices-systems/assessment-evaluation-programs/irap/who-are-asd-irap-assessors
    title: ASD, IRAP assessor qualifications (cyber.gov.au blocks automated access; seen via search snippets)
    author: org:asd
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T02:38:25Z" }
status: stable
stale_after: "2027-06-13T00:00:00Z"
---

# Summary

**SANS Institute** runs intensive technical courses (usually 6 days, live or OnDemand). **GIAC** (Global Information Assurance Certification) is SANS's sister certification body; nearly every SANS course maps to one GIAC exam. GIAC exams are proctored, open book (printed notes only), and many now include **CyberLive** hands-on questions in a virtual machine. They are among the most respected certs in the industry, and among the most expensive once the course is included.

Prices checked 13 December 2026. NZD figures are **estimates** at about NZ$1.70 per US$1.

# Pricing and renewal

| Item | US$ |
| --- | --- |
| Exam attempt (with or without SANS course) | 999 |
| Retake | 899 |
| Extension | 479 |
| Practice exam | 399 |
| Renewal (every 4 years) | 499 (249 for a second renewal within 2 years) |
| Applied Knowledge (GX-) exam | 1,299, or 499 with a related active GIAC cert |

Source: GIAC pricing.[^giac-pricing] Renewal needs **36 CPEs over 4 years** plus the fee.[^giac-renewal] So an exam alone is about NZ$1,700 (estimate); with a SANS course it's far more (see below).

# Key certs by area

All exam details from the GIAC cert pages; pass marks apply to exam versions released on or after the date in brackets.[^giac-certs]

| Area | Cert | SANS course | Questions / time | Pass | CyberLive |
| --- | --- | --- | --- | --- | --- |
| Foundations | **GSEC** Security Essentials | SEC401 | 106 / 4 h | 72% (6 Apr 2026) | Yes[^giac-gsec] |
| Incident handling | **GCIH** Certified Incident Handler | SEC504 | 106 / 4 h | 69% (10 May 2025) | Yes[^giac-gcih] |
| Network detection | **GCIA** Certified Intrusion Analyst | SEC503 | 106 / 4 h | 67% | Labelled |
| Forensics / IR | **GCFA** Certified Forensic Analyst | FOR508 | 82 / 3 h | 71% (18 Mar 2023) | Yes[^giac-gcfa] |
| Malware | **GREM** Reverse Engineering Malware | FOR610 | 66 / 3 h | 73% | Labelled[^giac-grem] |
| Pen testing | **GPEN** Penetration Tester | SEC560 | 82 / 3 h | 73% (12 Jul 2025) | Yes |
| Web app testing | **GWAPT** Web Application Penetration Tester | SEC542 | 82 / 3 h | 71% | Yes |
| Advanced exploitation | **GXPN** Exploit Researcher and Advanced Pen Tester | SEC660 | 60 / 3 h | 67% | Labelled |
| Cloud / DevSecOps | **GCSA** Cloud Security Automation | SEC540 | 75 / 2 h | 66% | No |
| Cloud | **GCLD** Cloud Security Essentials | SEC488 | 75 / 2 h | 61% | No |
| Strategy | **GSTRT** Strategic Planning, Policy and Leadership | LDR514 | 75 / 3 h | 76% | No |
| Leadership | **GSLC** Security Leadership | LDR512 | 115 / 3 h | 70% | No |

"Labelled" means the cert page carries a CyberLive tag but the exam-format text doesn't confirm it. For OT (GICSP, GRID, GCIP) see [OT and ICS](/qualifications/ot-ics.md); for forensics (GCFE, GNFA) see [forensics and IR](/qualifications/forensics-and-ir.md); for the pen-test ladder see [certifications](/career/certifications.md).

# Portfolio levels: GSP and GSE

GIAC restructured its top tier in late 2024:[^giac-journey][^giac-portfolio]

- **Practitioner** certs: the course-linked exams above (58 of them).
- **Applied Knowledge** certs: 6 harder, course-independent exams (GX-CS, GX-IA, GX-IH, GX-FA, GX-FE, GX-PT).
- **GIAC Security Professional (GSP):** hold 3 Practitioner + 2 Applied Knowledge certs.
- **GIAC Security Expert (GSE):** hold 6 Practitioner + 4 Applied Knowledge certs. The old GSE entrance exam and two-day hands-on lab are gone; you must keep the required certs active.

GSE remains one of the strongest "world-class practitioner" signals in the industry, but at roughly 10 GIAC exams it is a decade-scale goal, not a plan.

# The SANS course model

- A typical 6-day course (for example SEC401) costs **US$8,780**, live or OnDemand (4 months' access), and earns 46 CPEs.[^sans-sec401] ICS courses cost a little more (see [OT and ICS](/qualifications/ot-ics.md)).
- **In Australia**, SANS runs events mainly in Canberra and Sydney. SANS Secure Australia 2027 (Canberra and virtual, 5-10 April 2027) lists 6-day courses at **A$13,350** plus a A$1,495 GIAC add-on, excluding tax.[^sans-secure-au-2027] SANS Cyber Defence Australia 2027 runs 21-26 June 2027 in Canberra.[^sans-cda-2027] A Women in Cyber Sydney event (March 2027) offers 50% off course fees.[^sans-wic-sydney]
- **No SANS events were found in New Zealand** for 2026 or 2027; NZ students fly to Australia or study OnDemand or live online.
- **Work Study:** volunteer as a facilitator or online moderator and pay **US$2,500** for a 4-6 day course, usually including the GIAC attempt.[^sans-workstudy] That is the cheapest legitimate way to a SANS course plus cert if your employer won't pay.

# How GIAC is regarded in NZ and AU

- Highly respected by technical hiring managers, especially in AU government, defence, banks and DFIR consultancies. Rarely mandatory.
- **GSLC** counts as a Category A cert for ASD's IRAP assessor scheme.[^irap-who]
- Mostly employer-funded because of SANS course prices.

# Where it sits in the learner's path

- Self-funded, GIAC is poor value early on. If an employer funds training, the strongest picks for this learner are **GICSP** (OT strand), **GCIH** (incident handling breadth), and later **GCFA** or **GRID**.
- A GIAC exam without the course (US$999) is possible for strong self-studiers; the open-book format rewards building a good index.
- See the [roadmap](/qualifications/roadmap.md) for when.

# Related

- [Qualifications landscape](/qualifications/landscape.md)
- [OT and ICS certifications](/qualifications/ot-ics.md)
- [Forensics and incident response](/qualifications/forensics-and-ir.md)
- [Cloud and vendor certs](/qualifications/cloud-and-vendor.md)

# Open questions

- Whether GSP or GSE registration carries a separate fee (GIAC's FAQ didn't show the answer).
- No current SANS cohort-based academy for Australian veterans could be confirmed.

[^giac-certs]: GIAC, Find a Certification and individual cert pages
[^giac-gsec]: GIAC GSEC page
[^giac-gcih]: GIAC GCIH page
[^giac-gcfa]: GIAC GCFA page
[^giac-grem]: GIAC GREM page
[^giac-pricing]: GIAC pricing (checked 13 Dec 2026)
[^giac-renewal]: GIAC renewal
[^giac-portfolio]: GIAC portfolio certifications
[^giac-journey]: GIAC blog, new certification journey (Dec 2024)
[^sans-sec401]: SANS SEC401 course page
[^sans-secure-au-2027]: SANS Secure Australia 2027
[^sans-cda-2027]: SANS Cyber Defence Australia 2027
[^sans-wic-sydney]: SANS Women in Cyber Sydney 2027
[^sans-workstudy]: SANS Work Study
[^irap-who]: ASD, IRAP assessor qualifications
