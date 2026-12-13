---
type: Learning Plan
title: Qualifications roadmap from beginner to world-class
description: A realistic multi-year certification and practice path for a learner at 20-30 minutes a day plus some weekend sessions, broad across all domains with a cyber-physical and OT specialism, mapped to the Soteria app's five levels.
tags: [qualifications, learning-plan, roadmap, career, cyber-physical, ot, certifications]
sources:
  - id: secplus-v8
    resource: https://www.comptia.org/en-us/certifications/security/v8/
    title: CompTIA Security+ V8 (SY0-801)
    author: org:comptia
  - id: cysa-v4
    resource: https://www.comptia.org/en-us/certifications/cybersecurity-analyst/v4/
    title: CompTIA CySA+ V4 (CS0-004)
    author: org:comptia
  - id: comptia-renew
    resource: https://www.comptia.org/en-us/resources/ce/learn/how-to-renew/
    title: CompTIA, how to renew
    author: org:comptia
  - id: isc2-cissp-exp
    resource: https://www.isc2.org/certifications/cissp/cissp-experience-requirements
    title: ISC2 CISSP experience requirements
    author: org:isc2
  - id: isc2-member-policies
    resource: https://www.isc2.org/credential_waiver/default.aspx
    title: ISC2 Member Policies (Associate timelines, CPE, AMF)
    author: org:isc2
  - id: isc2-cissp-2027
    resource: https://www.isc2.org/Insights/2026/11/cissp-exam-outline-update
    title: 2027 CISSP Exam Outline Updates Explained
    author: org:isc2
    last_modified: "2026-11-24T00:00:00Z"
  - id: isa-faq
    resource: https://www.isa.org/certification/certificate-programs/certificate-programs-faqs
    title: ISA certificate programmes FAQ
    author: org:isa
  - id: giac-gicsp
    resource: https://www.giac.org/certifications/global-industrial-cyber-security-professional-gicsp/
    title: GIAC GICSP
    author: org:giac
  - id: asis-handbook
    resource: https://www.asisonline.org/globalassets/certification/documents/certification-handbook_final.pdf
    title: ASIS Board Certification Handbook (12 Nov 2026)
    author: org:asis-international
  - id: isaca-experience
    resource: https://support.isaca.org/s/article/Certification-What-are-the-experience-requirements-for-the-ISACA-certifications
    title: ISACA support, experience requirements
    author: org:isaca
  - id: isaca-aaism
    resource: https://www.isaca.org/credentialing/aaism
    title: ISACA AAISM
    author: org:isaca
  - id: offsec-pricing
    resource: https://www.offsec.com/pricing/
    title: OffSec pricing (checked 13 Dec 2026)
    author: org:offsec
  - id: htb-certs
    resource: https://help.hackthebox.com/en/articles/12741732-academy-certifications
    title: Hack The Box help, Academy certifications
    author: org:hack-the-box
  - id: ccsk-faq
    resource: https://exams.cloudsecurityalliance.org/en/faq
    title: CSA exams FAQ (CCSK)
    author: org:cloud-security-alliance
  - id: isc2-issap
    resource: https://www.isc2.org/certifications/issap
    title: ISC2 ISSAP
    author: org:isc2
  - id: giac-portfolio
    resource: https://www.giac.org/get-certified/giac-portfolio-certifications
    title: GIAC portfolio certifications (GSP, GSE)
    author: org:giac
  - id: cisa-ics-training
    resource: https://www.cisa.gov/resources-tools/programs/ics-training-available-through-cisa
    title: CISA, ICS training available through CISA
    author: org:cisa
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T02:38:25Z" }
status: draft
stale_after: "2027-06-13T00:00:00Z"
lesson:
  level: foundation
  time: 30 min
  objectives:
    - Lay out the five stages of the roadmap and the target credentials in each.
    - Explain how the CISSP, CISM, PSP and CPP experience rules shape the order and timing.
    - Estimate the study hours a stage needs and whether 20-30 minutes a day covers it.
    - Map each stage to the Soteria app's five levels.
  practice:
    - Book the Security+ exam for a date about four to six months away and write the study calendar backwards from it.
    - List every past role with dates and tag each with the CISSP and ASIS PSP domains it might cover, as evidence for later applications.
    - Set up a weekly review slot (15 minutes on Sunday) to log hours against the current stage.
  check:
    - Why does the roadmap put ISA/IEC 62443 Fundamentals before GICSP?
    - What happens if you pass CISSP before you have five years of qualifying experience?
    - Which stage needs longer weekend sessions, and why?
  next: ["/qualifications/landscape.md", "/qualifications/comptia.md", "/career/hands-on-labs-and-ctfs.md"]
---

# Summary

This is a multi-year plan for a learner to go from no security certs to a broad, world-class profile with a **cyber-physical and OT specialism**. It is built for **20-30 minutes most days plus an occasional 2-3 hour weekend session**, which works out at roughly **4-5 hours a week, or about 200-250 hours a year**. At that pace the path from Foundations to Expert takes about **7-9 years**. That is normal: world-class practitioners are built over a decade, and experience rules for the senior certs set the floor anyway.

Marked **draft** because it is a personal plan still being shaped, and because whether a product and engineering background counts towards CISSP, CISM and ASIS experience rules can only be settled by those bodies.

**Hours are planning estimates**, not vendor figures: a rough guide to how long someone with a strong tech background typically needs. Adjust after the first exam.

# Relationship to the other plans

- [Certifications](/career/certifications.md) recommends an **offensive-first** sequence (eJPT → PNPT or CPTS → OSCP) at 6-10 hours a week, and the [12-month learning plan](/career/learning-plan-12-months.md) follows that offensive track.
- This roadmap is **broader and slower**: it assumes 4-5 hours a week, treats pen testing as one strand among several, and makes cyber-physical and OT the specialism. The two aren't contradictory but they do pull in different directions. If the offensive goal stays primary, run the offensive ladder from certifications.md as the main thread and use this roadmap for the breadth and OT certs around it. If breadth plus OT is primary, follow this roadmap and treat OSCP+ as the stage 4 offensive anchor.
- Decide which is primary at the end of stage 1.

# The stages at a glance

| Stage | App level | Rough timing | Target credentials | Study hours (estimate) |
| --- | --- | --- | --- | --- |
| 1 | Foundations (u1) | Months 0-6 | Security+ V8 | 100-130 |
| 2 | Practitioner (u2) | Months 6-18 | CySA+ V4 or HTB CDSA; ISA/IEC 62443 Fundamentals | 200-250 |
| 3 | Professional (u3) | Months 18-36 | CISSP (2027 outline); GICSP; CCSK | 350-450 |
| 4 | Specialist (u4) | Years 3-5 | OSCP+; ASIS PSP; 62443 Design and Risk Assessment; CISM + AAISM | 600-800 |
| 5 | Expert (u5) | Years 5-9 | ASIS CPP; CISSP-ISSAP; 62443 Expert; GRID or GCFA; public work | Ongoing |

# Stage 1: Foundations (u1), months 0-6

**Goal:** a complete mental map of the field and the vocabulary, proven by one recognised cert.

- **Security+ V8 (SY0-801)**: max 90 questions, 90 minutes, pass 750/900.[^secplus-v8] V8 launched on 17 November 2026, so study from V8 material.
- Skip ISC2 CC (low signal; the free route has closed) unless you want a cheap practice exam first. See [ISC2](/qualifications/isc2.md).
- **Practise:** a small home lab (a hypervisor, a Windows and a Linux VM, a firewall), TryHackMe or HTB Academy fundamentals, and reading the NZ and AU frameworks in this bundle ([NZISM](/new-zealand/nzism.md), [Essential Eight](/australia/essential-eight.md), [NIST CSF 2.0](/frameworks/nist-csf-2.md)).
- **Daily rhythm:** 20-30 minutes of reading or video and flashcards on weekdays; one weekend session of labs and practice questions.
- **Why first:** Security+ is cheap, needs no experience, and is on ISC2's list of credentials that waive one year of the CISSP experience requirement.[^isc2-cissp-exp]
- **Start now:** keep a dated log of security-relevant work in your day job. It becomes the evidence for CISSP, CISM and ASIS applications later.

# Stage 2: Practitioner (u2), months 6-18

**Goal:** hands-on defensive skill and the OT foundation.

- **CySA+ V4 (CS0-004)** (max 85 questions, 165 minutes)[^cysa-v4] **or HTB CDSA** (a 7-day practical plus report).[^htb-certs] CDSA proves more; CySA+ is better known by HR and renews Security+.[^comptia-renew] With limited time, pick one: CDSA if you enjoy labs, CySA+ if you want filter value.
- **ISA/IEC 62443 Cybersecurity Fundamentals Specialist (IC32):** course plus a 90-question, 2-hour exam; doesn't expire.[^isa-faq] It's the entry to the 62443 ladder and maps straight onto security product work. Ask your employer to fund it.
- **Free OT start:** CISA's free web-based ICS courses through the Virtual Learning Portal.[^cisa-ics-training]
- **Read:** the ASIS ESRM guideline (see [physical security](/qualifications/physical-security.md)) and [IEC 62443](/frameworks/iec-62443.md).
- **Practise:** a SIEM in the home lab (for example Wazuh or Elastic), blue-team labs on HTB or TryHackMe, and a Modbus or other ICS protocol simulator. Write one short incident report a month from a lab.
- **Optional:** Microsoft SC-200 if your workplace runs Microsoft security tools (see [cloud and vendor](/qualifications/cloud-and-vendor.md)); ISO 27001 Lead Implementer if the employer is pursuing ISO 27001 (see [audit and ISO](/qualifications/audit-and-iso.md)).

# Stage 3: Professional (u3), months 18-36

**Goal:** the senior breadth credential and a recognised OT cert.

- **CISSP:** study from the **2027 outline**, in force from 15 April 2027.[^isc2-cissp-2027] Needs 5 years of paid work in 2 or more of the 8 domains; one year can be waived by Security+ or a degree.[^isc2-cissp-exp]
  - If ISC2 accepts your product and engineering time as qualifying, you may be eligible straight away.
  - If not, pass anyway and become an **Associate of ISC2**, which gives you 6 years to gain the experience.[^isc2-member-policies]
  - Expect 150-200 study hours; plan two or three 3-hour weekend sessions a month in the last two months.
- **GICSP:** 82 questions, 3 hours, open book.[^giac-gicsp] Self-study with a good index and practice tests if SANS ICS410 isn't funded.
- **CCSK v5:** cheap, open book, no expiry, two attempts for US$445.[^ccsk-faq] A good filler between big exams.
- **Practise:** threat-model a real product feature end to end; do one tabletop exercise; publish a short write-up or internal talk on OT or physical security risk.

# Stage 4: Specialist (u4), years 3-5

**Goal:** depth in the specialism plus an offensive anchor.

- **OSCP+:** the 24-hour practical. The Course + Cert bundle is US$1,749 with 90 days' lab access.[^offsec-pricing] This is the one stage where 20-30 minutes a day isn't enough on its own: plan 3-4 months of HTB or Proving Grounds boxes first, then buy the 90-day bundle and use longer weekend sessions (3-4 hours) during it. Budget 300-500 hours in total. See [certifications](/career/certifications.md) and [practical certs](/qualifications/offsec-and-practical.md).
- **ASIS PSP:** 125 questions, 2.5 hours; needs 5 years of security experience without a degree, 4 with a bachelor's, 3 with a master's.[^asis-handbook] Work on physical access control and security products may count; confirm with ASIS.
- **ISA/IEC 62443 Design Specialist and Risk Assessment Specialist** (IC34, IC33).[^isa-faq]
- **CISM:** 5 years of infosec management experience, with up to 2 years waivable (a CISSP waives 2).[^isaca-experience] Then **AAISM**, which requires an active CISM or CISSP.[^isaca-aaism]
- **Optional by direction:** CIPT (privacy engineering), AWS Security Specialty or Microsoft SC-500 (cloud), GCIH (incident handling).

# Stage 5: Expert (u5), years 5-9

**Goal:** recognised senior expertise and a public track record.

- **ASIS CPP:** 7 years of experience without a degree (6 with a bachelor's), including 3 years in responsible charge of a security function.[^asis-handbook] The senior converged-security credential.
- **CISSP-ISSAP:** architecture concentration; needs a CISSP plus 2 years of architecture experience, or 7 years cumulative.[^isc2-issap]
- **ISA/IEC 62443 Maintenance Specialist**, which completes the four certificates and makes you an **ISA/IEC 62443 Cybersecurity Expert**.[^isa-faq]
- **GRID** (OT incident response) or **GCFA** (forensics), depending on where the work goes.
- **Stretch:** GIAC's GSE now needs 6 practitioner and 4 applied-knowledge GIAC certs, so it's a decade-scale goal at this pace.[^giac-portfolio]
- **What really makes "world-class":** conference talks (Kawaiicon, BSides, CHCon, OWASP NZ), published research or CVEs in cyber-physical products, contributing to standards work, and mentoring. Certs open doors; the public work is what peers judge you on. See [ANZ community and events](/career/anz-community-and-events.md).

# Rough budget

Exam fees only, before GST and courses, at prices checked 13 December 2026 (see each body's note). Stage 1: about NZ$750. Stage 2: about NZ$4,000-6,500 (mostly the 62443 course). Stage 3: about NZ$3,700. Stage 4: about NZ$10,000-15,000. Stage 5: about NZ$6,000-12,000 plus any SANS courses. Ask an employer to fund the course-based items (ISA, SANS, ISO).

# Keeping it realistic

- One exam at a time. Book the date to create a deadline; four to six months out suits 20-30 minutes a day.
- Use the Soteria app's daily lessons for the reading and recall; use weekends for labs.
- Re-plan at the end of each stage. Skip anything an employer or target role doesn't value.
- Renewals add up: by stage 4 expect about 40 CPE hours a year (CISSP) plus fees. Conference attendance and the study for the next cert usually cover the CPEs.

# Related

- [Qualifications landscape](/qualifications/landscape.md)
- [Pen-test certification ladder](/career/certifications.md)
- [12-month learning plan](/career/learning-plan-12-months.md)
- [Skills and knowledge areas](/career/skills-and-knowledge-areas.md)
- [OT and ICS](/qualifications/ot-ics.md)
- [Physical security](/qualifications/physical-security.md)

# Open questions

- Whether ISC2 counts product-management and engineering-leadership time on security products as CISSP domain experience.
- Whether ASIS counts security-product work as PSP and CPP security experience, and whether the learner holds a degree that reduces the ASIS requirements.
- Which is primary: the offensive-first track in certifications.md or this breadth-plus-OT roadmap (decide at the end of stage 1).

[^secplus-v8]: CompTIA Security+ V8
[^cysa-v4]: CompTIA CySA+ V4
[^comptia-renew]: CompTIA, how to renew
[^isc2-cissp-exp]: ISC2 CISSP experience requirements
[^isc2-member-policies]: ISC2 Member Policies
[^isc2-cissp-2027]: ISC2, 2027 CISSP outline update
[^isa-faq]: ISA certificate programmes FAQ
[^giac-gicsp]: GIAC GICSP
[^asis-handbook]: ASIS Board Certification Handbook
[^isaca-experience]: ISACA support, experience requirements
[^isaca-aaism]: ISACA AAISM
[^offsec-pricing]: OffSec pricing
[^htb-certs]: Hack The Box help, Academy certifications
[^ccsk-faq]: CSA exams FAQ
[^isc2-issap]: ISC2 ISSAP
[^giac-portfolio]: GIAC portfolio certifications
[^cisa-ics-training]: CISA ICS training
