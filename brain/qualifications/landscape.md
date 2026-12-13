---
type: Guide
title: The cyber security qualifications landscape
description: Who issues cyber security qualifications, how certifications, practical exams, degrees, licences and chartered status relate, and a comparison table of the main credentials with level, format, cost, experience and NZ/AU regard.
tags: [qualifications, certifications, career, landscape, comparison]
sources:
  - id: isc2-pricing
    resource: https://www.isc2.org/Register-for-Exam/ISC2-Exam-Pricing
    title: ISC2 exam pricing (checked 13 Dec 2026)
    author: org:isc2
  - id: isc2-cissp-exp
    resource: https://www.isc2.org/certifications/cissp/cissp-experience-requirements
    title: ISC2 CISSP experience requirements
    author: org:isc2
  - id: isaca-guide
    resource: https://www.isaca.org/credentialing/-/media/fa494652c5f149289af38cef18328650.ashx
    title: ISACA Certification Exam Candidate Guide (2026)
    author: org:isaca
  - id: comptia-secplus-v8
    resource: https://www.comptia.org/en-us/certifications/security/v8/
    title: CompTIA Security+ V8 (SY0-801)
    author: org:comptia
  - id: stationx-prices
    resource: https://app.stationx.net/articles/comptia-certifications-cost
    title: StationX, CompTIA certifications cost 2026 (third-party)
    author: org:stationx
  - id: giac-pricing
    resource: https://www.giac.org/pricing/
    title: GIAC pricing (checked 13 Dec 2026)
    author: org:giac
  - id: offsec-pricing
    resource: https://www.offsec.com/pricing/
    title: OffSec pricing (checked 13 Dec 2026)
    author: org:offsec
  - id: htb-pricing
    resource: https://www.hackthebox.com/blog/new-academy-pricing
    title: Hack The Box Academy pricing (from 12 Oct 2026)
    author: org:hack-the-box
  - id: crest-pricing
    resource: https://www.crest-approved.org/skills-certifications-careers/certifications-pricing-booking/
    title: CREST pricing and booking (checked 13 Dec 2026)
    author: org:crest
  - id: asis-handbook
    resource: https://www.asisonline.org/globalassets/certification/documents/certification-handbook_final.pdf
    title: ASIS Board Certification Handbook (12 Nov 2026)
    author: org:asis-international
  - id: isa-faq
    resource: https://www.isa.org/certification/certificate-programs/certificate-programs-faqs
    title: ISA certificate programmes FAQ
    author: org:isa
  - id: ccsk-faq
    resource: https://exams.cloudsecurityalliance.org/en/faq
    title: CSA exams FAQ (CCSK)
    author: org:cloud-security-alliance
  - id: aws-scs
    resource: https://aws.amazon.com/certification/certified-security-specialty/
    title: AWS Certified Security - Specialty
    author: org:aws
  - id: iapp-store-cipt
    resource: https://store.iapp.org/cipt-exam/
    title: IAPP store, CIPT exam (checked 13 Dec 2026)
    author: org:iapp
  - id: pecb-27001-li-handbook
    resource: https://pecb.com/pdf/candidate-handbooks/pecb-candidate-handbook-iso-27001-lead-implementer-mc.pdf
    title: PECB Candidate Handbook, ISO/IEC 27001 Lead Implementer
    author: org:pecb
  - id: psppi-act
    resource: https://www.legislation.govt.nz/act/public/2010/0115/latest/whole.html
    title: Private Security Personnel and Private Investigators Act 2010
    author: org:nz-parliament
  - id: ukcsc-titles
    resource: https://www.ukcybersecuritycouncil.org.uk/professional-registration/titles
    title: UK Cyber Security Council, professional titles
    author: org:uk-cyber-security-council
  - id: acs-cert
    resource: https://www.acs.org.au/professionalrecognition/certification-landing-page.html
    title: ACS, Get ACS Certified
    author: org:acs
  - id: itpnz-closure
    resource: https://ia.acs.org.au/article/2025/new-zealand-tech-professionals--body-shuts-down.html
    title: Information Age, ITPNZ shuts down
    author: org:acs
    last_modified: "2025-10-02T00:00:00Z"
  - id: irap-become
    resource: https://www.cyber.gov.au/business-government/protecting-devices-systems/assessment-evaluation-programs/irap/how-to-become-an-irap-assessor
    title: ASD, How to become an IRAP assessor (blocks automated access; via search snippets)
    author: org:asd
  - id: acs-cyberpath-research
    resource: https://cyberpath.org.au/insights/CyberPath-independent-research-findings.html
    title: ACS CyberPath, independent research findings
    author: org:acs
    last_modified: "2026-05-04T00:00:00Z"
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T02:38:25Z" }
status: stable
stale_after: "2027-06-13T00:00:00Z"
lesson:
  level: foundation
  time: 30 min
  objectives:
    - Name the main certifying bodies and the kind of credential each issues.
    - Tell apart a knowledge certification, a practical exam, a course certificate, a licence and a chartered title.
    - Place any credential on the five-level ladder from Foundations to Expert.
    - Explain why experience requirements shape the order you can earn senior certifications.
  practice:
    - Pick three job ads for roles you'd want in five years and map every credential they name onto the comparison table.
    - Write down which of your past roles might count as experience in which CISSP and ASIS PSP domains.
  check:
    - What is the difference between an ISO 27001 Lead Auditor certificate and being a certification-body auditor?
    - Which NZ law can require a licence or certificate of approval for security-technology work, and for what work?
    - Why is the Associate of ISC2 route useful for someone without five years of security work?
  next: ["/qualifications/roadmap.md", "/qualifications/isc2.md", "/career/certifications.md"]
---

# Summary

Cyber security has no single licence to practise. Instead there is a market of credentials from a dozen major bodies, plus degrees, a few legal licences (mostly on the physical security side) and, in the UK, chartered titles. This note maps that market and gives one big comparison table. The detail for each body is in the linked notes; the pen-test ladder is in [certifications](/career/certifications.md); the recommended order is in the [roadmap](/qualifications/roadmap.md).

Prices checked 13 December 2026, in US dollars unless stated. NZD figures are **estimates** at about NZ$1.70 per US$1, before GST.

# Kinds of qualification

| Kind | What it proves | Examples | Expiry |
| --- | --- | --- | --- |
| **Knowledge certification** | You know a body of knowledge; often also that you have verified experience | CISSP, CISM, Security+, PSP, CCSP | Usually 3 years, renewed with CPEs and a fee |
| **Practical certification** | You can do the work in a live lab, often with a report | OSCP+, HTB CPTS/CDSA, PNPT, CREST CRT, GIAC CyberLive | Often never; some 3-4 years |
| **Course certificate** | You completed a course and passed its exam | ISO 27001 Lead Implementer, ISA/IEC 62443 certificates | Varies; ISA's now don't expire |
| **Vendor certification** | You can operate one vendor's platform securely | AWS Security Specialty, Microsoft SC-500, EnCE | 1-3 years |
| **Degree or diploma** | Structured academic study | Master of Cyber Security, NZ Diploma in Cybersecurity (Level 6) | Never |
| **Licence or approval** | You are legally allowed to do certain work | NZ PSPLA certificate of approval for security technicians; AU state security licences | 1-5 years |
| **Government endorsement** | A government trusts you for a specific role | ASD IRAP assessor; SCEC-endorsed consultant | Periodic renewal |
| **Professional recognition / chartered title** | Peers assessed your competence against a framework | ACS CP (Cyber Security); UK Chartered Cyber Security Professional | Annual CPD |

# The main bodies

| Body | Type | Known for | Note |
| --- | --- | --- | --- |
| **ISC2** | US non-profit membership body | CISSP, CCSP, CC | [ISC2](/qualifications/isc2.md) |
| **ISACA** | US professional association | CISA, CISM, CRISC, AAISM | [ISACA](/qualifications/isaca.md) |
| **CompTIA** | US IT trade association | Security+, CySA+, PenTest+ | [CompTIA](/qualifications/comptia.md) |
| **GIAC / SANS** | Certification body / training company | GSEC, GCIH, GCFA, GICSP | [GIAC and SANS](/qualifications/giac-and-sans.md) |
| **OffSec, HTB, TCM, Zero-Point** | Training companies | OSCP+, CPTS, PNPT, CRTO | [Practical certs](/qualifications/offsec-and-practical.md) |
| **CREST** | Not-for-profit accreditation body | CPSA, CRT, CCT, CRIA | [CREST and ANZ schemes](/qualifications/crest-and-anz-schemes.md) |
| **ASIS International** | Security management association | CPP, PSP, PCI, APP | [Physical security](/qualifications/physical-security.md) |
| **ISA** | Automation standards body | ISA/IEC 62443 certificates | [OT and ICS](/qualifications/ot-ics.md) |
| **CSA, AWS, Microsoft, Google, Linux Foundation** | Cloud bodies and vendors | CCSK, SCS-C03, SC-500, CKS | [Cloud and vendor](/qualifications/cloud-and-vendor.md) |
| **IAPP** | Privacy association | CIPP, CIPM, CIPT, AIGP | [Privacy and AI](/qualifications/privacy-and-ai.md) |
| **PECB, BSI, CQI/IRCA, Exemplar Global** | Course and auditor certification bodies | ISO 27001 LI/LA | [Audit and ISO](/qualifications/audit-and-iso.md) |
| **OpenText, Magnet, IACIS, EC-Council** | Forensics vendors and associations | EnCE, MCFE, CFCE, CHFI | [Forensics and IR](/qualifications/forensics-and-ir.md) |
| **Universities and polytechnics** | Tertiary providers | Cyber masters, NZQA diplomas | [Degrees and study](/qualifications/degrees-and-nz-au-study.md) |

# The five levels

The Soteria app groups learning into five levels. This note uses the same ladder:

| Level | App unit | Typical credentials | Typical experience |
| --- | --- | --- | --- |
| **Foundations** | u1 | CC, Security+, Network+ | None to 1 year |
| **Practitioner** | u2 | CySA+, HTB CDSA, ISA/IEC 62443 Fundamentals, SC-200, ISO 27001 LI (provisional), eJPT/PNPT | 1-3 years |
| **Professional** | u3 | CISSP, CISM, CISA, CRISC, CCSP, CCSK | 4-5+ years (verified) |
| **Specialist** | u4 | OSCP+, GICSP, 62443 specialists, ASIS PSP, GCIH/GCFA, AWS/Microsoft security, CIPT | Deep in one area |
| **Expert** | u5 | ASIS CPP, CISSP-ISSAP, 62443 Expert, OSCE3, GSE, CREST CCT, chartered status | 8-10+ years and a public track record |

# How the pieces relate

- **Certs vs degrees.** For people already in tech, certifications plus demonstrable practical work usually count for more than a degree in NZ and AU hiring. ACS's 2026 CyberPath research found Australian industry prefers competency-based evidence (portfolios, simulations) over traditional credentials.[^acs-cyberpath-research] A degree can count towards experience rules (for example one year of CISSP experience[^isc2-cissp-exp] or a year off ASIS PSP and CPP experience[^asis-handbook]).
- **Knowledge vs practical.** Multiple-choice certs pass HR filters; practical exams convince technical interviewers. A strong profile pairs them (CISSP + OSCP+, CISM + GICSP).
- **Experience gates the senior tier.** CISSP needs 5 years in 2 of 8 domains;[^isc2-cissp-exp] ISACA's CISA, CISM and CGEIT need 5 years;[^isaca-guide] ASIS PSP needs 3-5 years and CPP 5-7.[^asis-handbook] You can pass CISSP early and hold **Associate of ISC2** status while the experience accrues.[^isc2-cissp-exp]
- **Licences are separate from expertise.** In NZ, installing or repairing alarms or crime-detection cameras for others is security technician work that needs a licence or certificate of approval, whatever certs you hold.[^psppi-act]
- **Government endorsement stacks certs.** ASD's IRAP assessors need one Category A cert (CISSP, CISM, GSLC) and one Category B (CISA, CRISC, ISO 27001 Lead Auditor and others), plus Australian citizenship and clearance.[^irap-become]
- **Chartered status.** The UK Cyber Security Council awards Associate, Practitioner, Principal and Chartered titles.[^ukcsc-titles] NZ and AU have nothing equivalent; the nearest is ACS's CP (Cyber Security), which accepts CISSP, CSSLP or CISM as evidence.[^acs-cert] New Zealand's ITPNZ closed in 2025.[^itpnz-closure]

# Comparison table

| Credential | Body | Level | Format | Experience needed | Cost (US$) | NZ$ est. | Renewal | NZ/AU regard |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CC | ISC2 | Foundations | CAT MCQ, 2 h | None | 199[^isc2-pricing] | ~340 | 3 yrs, CPEs | Low |
| Security+ (SY0-801) | CompTIA | Foundations | MCQ + PBQ, 90 min[^comptia-secplus-v8] | None (2 yrs recommended) | ~439 list[^stationx-prices] | ~750 | 3 yrs, 50 CEUs | Medium (AU gov/defence) |
| CySA+ (CS0-004) | CompTIA | Practitioner | MCQ + PBQ, 165 min | None (~4 yrs recommended) | ~439 list[^stationx-prices] | ~750 | 3 yrs, 60 CEUs | Medium |
| HTB CDSA | Hack The Box | Practitioner | 7-day practical + report | Finish SOC path | In Silver Annual 550/yr[^htb-pricing] | ~940 | Doesn't expire | Rising, technical |
| ISA/IEC 62443 Fundamentals | ISA | Practitioner | Course + 90-question exam | None | 1,815-3,308[^isa-faq] | ~3,100-5,600 | Doesn't expire | High in OT |
| ISO 27001 Lead Implementer | PECB and others | Practitioner-Professional | 5-day course + open-book exam | Grade depends on experience | Course-bundled; exam alone 1,000[^pecb-27001-li-handbook] | Varies | 3 yrs, CPD | High in GRC |
| CCSK v5 | CSA | Professional | 60 MCQ, open book | None | 445[^ccsk-faq] | ~760 | Doesn't expire | Low-medium |
| CISSP | ISC2 | Professional | CAT MCQ, 3 h | 5 yrs in 2+ domains | 749[^isc2-pricing] | ~1,270 | 3 yrs, 120 CPEs | **Highest** |
| CISM | ISACA | Professional | 150 MCQ, 4 h | 5 yrs infosec mgmt | 575 / 760[^isaca-guide] | ~1,290 | 120 CPEs / 3 yrs | High |
| CISA | ISACA | Professional | 150 MCQ, 4 h | 5 yrs | 575 / 760[^isaca-guide] | ~1,290 | 120 CPEs / 3 yrs | High (audit) |
| CCSP | ISC2 | Professional | CAT MCQ, 3 h | 5 yrs IT incl. 3 security | 599[^isc2-pricing] | ~1,020 | 3 yrs, 90 CPEs | Medium-high |
| AWS Security Specialty | AWS | Specialist | 65 MCQ, 170 min | None (3-5 yrs recommended) | 300[^aws-scs] | ~510 | 3 yrs | Medium-high |
| GICSP | GIAC | Specialist | 82 Q, 3 h, open book | None | 999[^giac-pricing] | ~1,700 | 4 yrs, 36 CPEs | High in OT |
| GCIH | GIAC | Specialist | 106 Q, 4 h, CyberLive | None | 999[^giac-pricing] | ~1,700 | 4 yrs | High |
| OSCP+ | OffSec | Specialist | 24 h practical + report | None | 1,749 bundle[^offsec-pricing] | ~3,000 | 3 yrs | **Baseline for pen test** |
| CREST CRT | CREST | Specialist | Practical, 2.5 h | CPSA first | £600 (+£275 CPSA)[^crest-pricing] | ~1,900 | - | High in AU consulting |
| ASIS PSP | ASIS | Specialist | 125 MCQ, 2.5 h | 3-5 yrs | 580 / 910[^asis-handbook] | ~1,550 | 3 yrs, 60 CPEs | High in physical security |
| CIPT | IAPP | Specialist | 90 MCQ, 2.5 h | None | 550[^iapp-store-cipt] | ~940 | 2 yrs, 20 CPEs | Medium |
| ASIS CPP | ASIS | Expert | 200 MCQ, 4 h | 5-7 yrs incl. 3 in charge | 580 / 910[^asis-handbook] | ~1,550 | 3 yrs, 60 CPEs | High (security management) |
| CISSP-ISSAP | ISC2 | Expert | 125 MCQ, 3 h | CISSP + 2 yrs, or 7 yrs | 599[^isc2-pricing] | ~1,020 | 20 extra CPEs | Low-medium |
| 62443 Expert | ISA | Expert | All four certificates | None formal | ~4 × course price[^isa-faq] | ~15,000-22,000 | Doesn't expire | High in OT |

Where two prices are shown, they are member / non-member.

# Related

- [Roadmap](/qualifications/roadmap.md)
- [Pen-test certification ladder](/career/certifications.md)
- [Cyber career paths](/career/cyber-career-paths.md)
- [ANZ job market](/career/anz-job-market.md)

# Open questions

- CompTIA list prices aren't published on comptia.org; the figures are third-party.
- Whether NZ will follow the UK into professional registration: nothing in the NZ Cyber Security Action Plan 2026-27 points that way (see [CREST and ANZ schemes](/qualifications/crest-and-anz-schemes.md)).

[^isc2-pricing]: ISC2 exam pricing (checked 13 Dec 2026)
[^isc2-cissp-exp]: ISC2 CISSP experience requirements
[^isaca-guide]: ISACA Candidate Guide (2026)
[^comptia-secplus-v8]: CompTIA Security+ V8
[^stationx-prices]: StationX, CompTIA costs (third-party)
[^giac-pricing]: GIAC pricing (checked 13 Dec 2026)
[^offsec-pricing]: OffSec pricing (checked 13 Dec 2026)
[^htb-pricing]: Hack The Box Academy pricing
[^crest-pricing]: CREST pricing (checked 13 Dec 2026)
[^asis-handbook]: ASIS Board Certification Handbook
[^isa-faq]: ISA certificate programmes FAQ
[^ccsk-faq]: CSA exams FAQ
[^aws-scs]: AWS Security Specialty page
[^iapp-store-cipt]: IAPP store, CIPT
[^pecb-27001-li-handbook]: PECB Lead Implementer handbook
[^psppi-act]: Private Security Personnel and Private Investigators Act 2010
[^ukcsc-titles]: UK Cyber Security Council, titles
[^acs-cert]: ACS certification
[^itpnz-closure]: Information Age, ITPNZ shuts down
[^irap-become]: ASD, how to become an IRAP assessor
[^acs-cyberpath-research]: ACS CyberPath research findings
