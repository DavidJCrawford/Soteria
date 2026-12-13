---
type: Certification
title: OffSec and other practical (hands-on) certifications
description: A short reference to OffSec (OSCP+, OSEP, OSWE, OSED, OSDA, OSCE3 and newer), Hack The Box, TCM Security and Zero-Point Security practical certs, and how practical exams differ from multiple-choice ones.
resource: https://www.offsec.com/
tags: [qualifications, certifications, offsec, oscp, htb, pnpt, crto, practical]
sources:
  - id: offsec-pricing
    resource: https://www.offsec.com/pricing/
    title: OffSec pricing (checked 13 Dec 2026)
    author: org:offsec
  - id: offsec-proctored
    resource: https://help.offsec.com/api/v2/help_center/en-us/articles/4418343957396.json
    title: OffSec help, Which exams are proctored? (exam lengths; help site blocks normal automated access, read via its API)
    author: org:offsec
    last_modified: "2026-11-25T00:00:00Z"
  - id: offsec-oscp-plus
    resource: https://www.offsec.com/products/oscp-plus/
    title: OffSec OSCP+ (seen via search snippets)
    author: org:offsec
  - id: offsec-osce3
    resource: https://www.offsec.com/blog/osce3-certification/
    title: Achieving the OSCE3 certification
    author: org:offsec
    last_modified: "2023-06-21T00:00:00Z"
  - id: offsec-osmr
    resource: https://help.offsec.com/hc/en-us/articles/41591722499604
    title: OffSec help, OSMR certification exam changes FAQ (help site blocks automated access; seen via search)
    author: org:offsec
  - id: htb-certs
    resource: https://help.hackthebox.com/en/articles/12741732-academy-certifications
    title: Hack The Box help, Academy certifications
    author: org:hack-the-box
    last_modified: "2026-10-12T00:00:00Z"
  - id: htb-pricing
    resource: https://www.hackthebox.com/blog/new-academy-pricing
    title: Hack The Box, Pricing changes on HTB Academy (effective 12 Oct 2026)
    author: org:hack-the-box
    last_modified: "2026-09-03T00:00:00Z"
  - id: tcm-certs
    resource: https://certifications.tcm-sec.com/
    title: TCM Security certifications (PNPT, PJPT, PMPA and others)
    author: org:tcm-security
  - id: crto-thirdparty
    resource: https://www.certcrush.app/blog/how-to-pass-crto-certification-2026-opsec-study-plan
    title: CertCrush, How to pass CRTO in 2026 (third-party; Zero-Point Security's site blocks automated access)
    author: org:certcrush
    last_modified: "2026-08-29T00:00:00Z"
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T02:38:25Z" }
status: stable
stale_after: "2027-06-13T00:00:00Z"
---

# Summary

The pen-test ladder (eJPT, PNPT, CPTS, OSCP, OSWE, OSEP, CREST) is covered in depth in [certifications](/career/certifications.md). This note only adds the rest of the practical-cert family and the facts that changed by December 2026. Prices checked 13 December 2026; NZD **estimates** at about NZ$1.70 per US$1.

# How practical exams differ

| | Multiple-choice (CISSP, Security+, CISM) | Practical (OSCP, CPTS, PNPT, CRTO) |
| --- | --- | --- |
| What you do | Answer 85-150 questions in 1.5-4 hours | Attack or defend a live lab for 1-10 days |
| Graded on | Correct answers | Flags or points **and** a professional report (and sometimes a live debrief) |
| What it proves | Breadth of knowledge | You can actually do the work under time pressure |
| Experience rule | Often years of verified work | Usually none, but finishing the course path is often required |
| Expiry | Usually 3 years with CPEs | Often never (OSCP+ is an exception) |

Practical certs carry the most weight for technical roles; multiple-choice certs pass HR filters for senior and governance roles. A world-class profile has both.

# OffSec

- **Pricing:** Course + Cert Bundle **US$1,749** (90 days' lab, one exam attempt); Learn One **US$2,199 a year** (shown discounted from US$2,749; one 200/300-level course for a year).[^offsec-pricing] About NZ$3,000-3,700 (estimate).
- **Exam lengths:** OSCP 24 h; OSWA 24 h; OSDA 24 h; OSWE, OSEP and OSED 48 h each; OSEE 72 h; OSTH and OSIR 8 h; plus 24 h to write the report.[^offsec-proctored]
- **OSCP+** expires 3 years after issue (you keep plain OSCP); renew by a recertification exam, OffSec CPEs, or passing OSEP, OSWA or OSED.[^offsec-oscp-plus]
- **OSCE3** is awarded automatically, at no cost, once you hold OSWE, OSEP and OSED.[^offsec-osce3]
- **OSDA** (SOC-200) is the defensive analyst cert; **OSTH** (threat hunting) and **OSIR** (incident response) are newer 8-hour defensive exams.[^offsec-proctored]
- **OSMR** (macOS) stopped issuing on 2 November 2025 and the course was withdrawn in January 2026.[^offsec-osmr]

# Hack The Box Academy

- Exam windows: **CPTS** 10 days; **CWES** 7; **CWEE** 10; **CAPE** 10; **CDSA** 7; **CJCA** 5; plus newer **CWPE** (Wi-Fi, 7), **CDEP** (detection engineering, 10) and **COAE** (offensive AI, 7).[^htb-certs]
- You must finish 100% of the matching path first and submit a report; a second attempt must start within 14 days of feedback.[^htb-certs]
- Silver Annual **US$550 a year** includes two vouchers (CJCA plus one specialist exam such as CPTS or CDSA); Gold Annual **US$1,400** includes CJCA plus one expert exam (CWEE or CAPE).[^htb-pricing]
- **CDSA** is the strongest cheap practical blue-team cert for SOC and IR work; **CAPE** covers Active Directory attack at expert level.

# TCM Security

- **PNPT** US$499: 5-day exam, 2 days to report, 15-minute live debrief; does not expire. **PJPT** and **PMPA** (mobile) US$249 each. Every cert includes one free retake.[^tcm-certs]

# Zero-Point Security (CRTO)

- **CRTO** (Red Team Ops) about **£399** with exam; **CRTL** (Red Team Ops II) about **£449**. A practical red-team exam with a 24-hour pausable timer over a 7-day window. Figures are third-party because the vendor site blocks automated access.[^crto-thirdparty]
- CRTO is well regarded for command-and-control and OPSEC skills; it's the usual stepping stone between OSCP and OSEP-level red teaming.

# Where it sits in the learner's path

For a broad-coverage learner (not a pure pen tester), the practical certs worth planning are:

- **HTB CDSA** (stage 2) as hands-on proof of blue-team skill, alongside CySA+.
- **OSCP+** (stage 3 or 4) as the offensive anchor; it also gives CREST CRT equivalency.
- **OSWE** or **CRTO** later only if the work goes deeper into AppSec or red teaming.

See the [roadmap](/qualifications/roadmap.md).

# Related

- [Pen-test certification ladder](/career/certifications.md)
- [Hands-on labs and CTFs](/career/hands-on-labs-and-ctfs.md)
- [CREST and ANZ schemes](/qualifications/crest-and-anz-schemes.md)

# Open questions

- Official HTB voucher prices for CWEE, CAPE, CJCA and COAE, and official Zero-Point Security prices and CRTL exam length.

[^offsec-pricing]: OffSec pricing (checked 13 Dec 2026)
[^offsec-proctored]: OffSec help, which exams are proctored (25 Nov 2026)
[^offsec-oscp-plus]: OffSec OSCP+ page (search snippets)
[^offsec-osce3]: OffSec blog, OSCE3
[^offsec-osmr]: OffSec help, OSMR exam changes FAQ
[^htb-certs]: Hack The Box help, Academy certifications
[^htb-pricing]: Hack The Box, Academy pricing from 12 Oct 2026
[^tcm-certs]: TCM Security certifications
[^crto-thirdparty]: CertCrush, CRTO 2026 (third-party)
