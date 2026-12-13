---
type: Certification
title: Infosec Registered Assessors Program (IRAP)
description: ASD's program of endorsed assessors who assess systems and cloud services (SECRET and below) against the ISM so Australian government can decide whether to use them; how it differs from a pen test, and the paused assessor course.
resource: https://www.cyber.gov.au/business-government/protecting-devices-systems/assessment-evaluation-programs/irap
tags: [australia, assurance, cloud, government, assessment, career, penetration-testing]
sources:
  - id: irap-landing
    resource: https://www.cyber.gov.au/business-government/protecting-devices-systems/assessment-evaluation-programs/irap
    title: Infosec Registered Assessors Program (IRAP)
    author: org:asd
    last_modified: "2025-11-17T00:00:00Z"
  - id: irap-who
    resource: https://www.cyber.gov.au/business-government/protecting-devices-systems/assessment-evaluation-programs/irap/who-are-asd-irap-assessors
    title: Who are ASD IRAP assessors
    author: org:asd
    last_modified: "2025-11-17T00:00:00Z"
  - id: irap-become
    resource: https://www.cyber.gov.au/business-government/protecting-devices-systems/assessment-evaluation-programs/irap/how-to-become-irap-assessor
    title: How to become an IRAP assessor
    author: org:asd
    last_modified: "2024-08-15T00:00:00Z"
  - id: irap-agreement
    resource: https://www.cyber.gov.au/sites/default/files/2026-05/IRAP%20Assessor%20Agreement%202026.pdf
    title: IRAP Assessor Agreement 2026, with IRAP Policy and Procedures version 2.0 (June 2026) attached
    author: org:asd
    last_modified: "2026-06-01T00:00:00Z"
  - id: irap-policy
    resource: https://cyber.gov.au/sites/default/files/2023-03/IRAP%20Policy%20and%20Procedures.pdf
    title: IRAP Policy and Procedures
    author: org:asd
    last_modified: "2023-03-01T00:00:00Z"
  - id: irap-cybercon
    resource: https://melbourne2026.cyberconference.com.au/sessions/session-qbv40ccnp2
    title: "IRAP 2.0: the IRAP-ening. What does it take to be an assessor? (CyberCon Melbourne 2026 session, 14 October 2026)"
    author: org:aisa
  - id: pspf-2026-doc
    resource: https://www.protectivesecurity.gov.au/system/files/2026-07/pspf-release-2026_6.pdf
    title: Australian Government Protective Security Policy Framework, Release 2026 (PDF)
    author: org:home-affairs
    last_modified: "2026-07-01T00:00:00Z"
  - id: aus3c-irap-course
    resource: https://www.cybercollaboration.org.au/courses/irap-assessor-training/
    title: IRAP Assessor Training (Australian Cyber Collaboration Centre)
    author: org:aus3c
  - id: ism-catalog
    resource: https://github.com/AustralianCyberSecurityCentre/ism-oscal/blob/v2026.09.4/ISM_catalog.json
    title: ISM OSCAL catalog, September 2026 (v2026.09.4)
    author: org:asd
    last_modified: "2026-09-03T00:00:00Z"
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-06-13T00:00:00Z"
lesson:
  level: foundation
  time: 30 min
  objectives:
    - Explain what an IRAP assessment is and what it is not (no certification, not full ISM coverage).
    - Contrast an IRAP assessment with a penetration test on question answered, who can do it, coverage, evidence and output.
    - List the requirements to become an IRAP assessor under Policy and Procedures version 2.0, and why they block a NZ-based person.
    - Describe how assessors stay endorsed under the 24-month renewal cycle.
  practice:
    - Draft a two-column table comparing IRAP with its closest NZ counterpart from the NZISM and PSR concepts (who assesses, what against, who decides).
    - "Summarise ISM-1563 and ISM-2118 as they relate to IRAP: what a security assessment report must contain, and what testing evidence an assessor will look for."
    - Draft a buyer's checklist for reading a cloud provider's IRAP report (scope, classification, date against the PSPF 24-month rule, controls tested).
  check:
    - What happened to ASD's Cloud Services Certification Program, and what replaced it?
    - How long before an engagement must an assessor register it and lodge a conflict of interest declaration?
    - Which Category A and Category B qualifications does the June 2026 policy accept?
  next: ["/australia/ism.md", "/australia/pspf.md", "/career/certifications.md"]
---

# Summary

**IRAP** is ASD's program of individually endorsed assessors who provide independent security assessments against the [ISM](/australia/ism.md) and related policy. IRAP assessors can assess **ICT systems, cloud services, gateways and GovLink at SECRET and below**.[^irap-landing]

An IRAP assessment does not certify anything. ASD is explicit: assessors "do not accredit, certify, endorse or register systems on behalf of ASD", an assessment usually doesn't cover every ISM control, and a completed assessment doesn't mean the system complies with the controls tested. Customers must read the report or letter of completion to see what was actually tested.[^irap-landing] The customer's authorising officer then makes a risk-based decision.[^irap-policy]

ASD's old **Cloud Services Certification Program** (the Certified Cloud Services List) **ceased on 2 March 2020**. Since then, cloud providers commission IRAP assessments and share the report with government customers, who make their own decision.[^irap-landing]

ASD reformed the program's rules in **IRAP Policy and Procedures version 2.0 (June 2026)**, attached to the 2026 Assessor Agreement. The assessor course was closed to new enrolments in late September 2026; by December 2026 an ASD training provider was listing provisional course dates from December 2026 to June 2027.[^irap-agreement][^irap-landing][^aus3c-irap-course]

# Key points

- **Who uses it**: Commonwealth agencies authorising systems; cloud and SaaS providers selling to government; state agencies and critical infrastructure using it as a benchmark. PSPF Release 2026 requires agencies to use cloud providers and gateways with an IRAP assessment against the latest ISM within the previous 24 months.[^pspf-2026-doc]
- **What gets assessed**: the security controls of a system at a given classification (commonly OFFICIAL: Sensitive or PROTECTED), its design and its implementation. Assessors must follow ASD's **IRAP Common Assessment Framework** methodology and use ASD's report templates.[^irap-agreement] (An earlier version of this note said cloud assessments commonly run in two stages, design then implementation. That is industry practice and was not checked against the Common Assessment Framework.)
- **Output**: a security assessment report covering scope, strengths and weaknesses, security risks, control effectiveness and recommended remediation, as required by ISM-1563.[^ism-catalog] Cloud providers usually also supply a cloud security controls matrix; ASD publishes a template with each ISM release.
- **Assessor independence and QA**: every assessor on an engagement (primary or secondary) must register it and lodge a conflict of interest declaration with ASD at least seven business days before it starts, and sign off the report. ASD can request any report for quality assurance; new assessors are automatically "Assessors of Interest" and must send ASD every report they complete.[^irap-agreement]

# IRAP assessment versus penetration test

| | IRAP assessment | Penetration test |
| --- | --- | --- |
| Question answered | Are the selected ISM controls implemented and effective, and what is the residual risk? | Can an attacker achieve a goal against this target, and how? |
| Who can do it | Only an ASD-endorsed IRAP assessor | Any competent tester with written authorisation |
| Coverage | Broad: governance, documentation, personnel, physical and technical controls | Narrow and deep: agreed targets and techniques |
| Evidence | Documents, interviews, configuration review and some technical testing | Exploitation evidence |
| Output | Security assessment report used for an authorisation decision | Findings and remediation advice |

They complement each other. The ISM itself requires vulnerability assessments and penetration tests before deployment, before significant changes and at least every six months (ISM-2118), and an IRAP assessor will look for evidence that those tests happened and that findings were fixed.[^ism-catalog] A pen tester does not need IRAP endorsement to test a government system, but the report will be read by people who think in ISM control IDs, so mapping findings to controls helps.

# Becoming an IRAP assessor

Requirements under IRAP Policy and Procedures version 2.0 (June 2026):[^irap-agreement]

- **Australian citizenship**.
- At least **5 years** of experience in information security roles using Australian frameworks such as the ISM and PSPF, including recent responsibility for implementing or assessing ISM controls.
- One **Category A** and one **Category B** qualification:
  - Category A: CISSP, CISM, GSLC.
  - Category B: CISA, PCI QSA, CRISC.
- Complete the **IRAP training course** through an ASD-recognised training provider and pass all three assessments: an exam (80% pass mark; a supplementary exam is allowed for marks of 75-80%), daily reflections and a condensed IRAP report. Apply to ASD within three months of passing.
- Hold at least an active **Negative Vetting 1 (NV1)** clearance. ASD can sponsor it once every other requirement is met, but the applicant pays all clearance costs.
- Sign the Assessor Agreement, a Confidentiality Deed and an ACSC Partner Portal Deed.

ASD's web pages (last updated November 2025 and August 2024) give an older version: 5 years of technical ICT experience including 2 years of information security on ISM systems; Category B also listing GSNA and ISO 27001 Lead Auditor; and a "new starter course" and exam.[^irap-who][^irap-become] Where they differ, the June 2026 policy is the newer statement, but the web pages had not been updated as of their latest snapshots.

**Course status:** the IRAP landing page, unchanged in a 25 September 2026 snapshot, says the course and exam are **being updated and new enrolments are not being taken**, with no restart date.[^irap-landing] A CyberCon Melbourne 2026 session on 14 October 2026 is titled "IRAP 2.0".[^irap-cybercon]

**Update (December 2026):** the Australian Cyber Collaboration Centre (Aus3C), one of ASD's recognised training providers, now lists IRAP assessor course sessions, all marked provisional: 7-11 December 2026 (virtual), then monthly from 8-12 February 2027 to 7-11 June 2027, virtual or hybrid in Canberra and Melbourne. Its fee is A$7,290 + GST for new assessors and A$5,830 + GST for current assessors. The page says the course is aligned to ASD's IRAP Common Assessment Framework.[^aus3c-irap-course] That suggests enrolments have reopened, which conflicts with the September 2026 landing-page wording above. ASD's own pages could not be read directly (they block automated fetches), so confirm with ASD or the provider before booking.

**Staying endorsed** (June 2026 policy): membership runs on a **rolling 24-month renewal cycle**. Within each 24 months an assessor must meet one of five pathways, combining primary or secondary assessments submitted to ASD for quality assurance with attendance at IRAP information evenings (for example, two primary assessments, or three secondary ones). Keeping current Category A and B certifications is **no longer required** for renewal. An assessor who can't meet a pathway may re-sit the course once at their own cost; missing a pathway for a consecutive 24 months ends eligibility for renewal, with a six-month bar on re-entry. Assessors must also keep an NV1 or higher, keep up with the ISM and PSPF, and register every engagement with ASD.[^irap-agreement]

This replaces the earlier annual rule on ASD's web pages (each year submit an assessment report or sit the IRAP exam, and keep the prerequisite qualifications). Those pages also disagreed with each other on the look-back for the annual report: the August 2024 page said **12 months**, the November 2025 page **36 months**.[^irap-become][^irap-who] Under the June 2026 policy the look-back is the 24-month renewal window. (An even earlier version of this note gave 12 months and cited the November 2025 page, which was an error.)

# Career angle

IRAP endorsement is one of the most valued Australian cyber credentials and a route into government-facing security work. If you are not an Australian citizen (most New Zealand-based readers), the **Australian citizenship** requirement is a hard barrier, and NV1 clearance normally needs citizenship too. For a pen tester, IRAP is a side route rather than the main path: CREST and OSCP-style credentials matter more for testing work. See [Certifications](/career/certifications.md).

# Relevance to physical security products

Cloud and SaaS services for physical-security and building-technology systems sold to Commonwealth and state government will face "do you have an IRAP assessment at PROTECTED?" questions. On-premises products are assessed as part of the customer's own system, so good hardening guides and ISM control mappings speed that up.

# Related

- [Information Security Manual](/australia/ism.md)
- [PSPF and Hosting Certification Framework](/australia/pspf.md)
- [ASD and ACSC](/australia/asd-acsc.md)
- [ISO 27001](/frameworks/iso-27001.md)
- [Pen testing overview](/offensive-security/pentest-fundamentals.md)

# Open questions

- **Awaiting:** ASD confirming that the reformed training course is open to new enrolments. A training provider lists provisional sessions from December 2026 (see above), but ASD's own pages were not readable. Re-check by June 2027.
- **Awaiting:** ASD updating its IRAP web pages to match Policy and Procedures version 2.0. The June 2026 policy has individual assessors in primary and secondary roles and an "Assessor of Interest" QA status, but no tiered assessor levels or organisational accreditation; whether "IRAP 2.0" adds either is not known.

[^irap-landing]: Infosec Registered Assessors Program (IRAP), ASD, last updated 17 November 2025 (read via Wayback Machine snapshot of 25 September 2026)
[^irap-who]: Who are ASD IRAP assessors, ASD, last updated 17 November 2025 (read via Wayback Machine snapshot of 18 January 2026, the latest available)
[^irap-become]: How to become an IRAP assessor, ASD, last updated 15 August 2024 (read via Wayback Machine snapshot of 27 October 2025)
[^irap-agreement]: IRAP Assessor Agreement 2026 (last updated June 2026) and the attached IRAP Policy and Procedures version 2.0, sections 2-4 (PDF read via Wayback Machine snapshot of 7 October 2026)
[^pspf-2026-doc]: Australian Government Protective Security Policy Framework, Release 2026, Requirements 0109 and 0114 (read via Wayback Machine snapshot of 24 July 2026)
[^irap-policy]: IRAP Policy and Procedures
[^irap-cybercon]: IRAP 2.0: the IRAP-ening. What does it take to be an assessor? (CyberCon Melbourne 2026 session, 14 October 2026)
[^aus3c-irap-course]: IRAP Assessor Training, Australian Cyber Collaboration Centre (read 13 December 2026; all dates marked provisional)
[^ism-catalog]: ISM OSCAL catalog, September 2026 (v2026.09.4), ISM-1563 and ISM-2118
