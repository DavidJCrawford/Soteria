---
type: Certification
title: OT and ICS security qualifications
description: GIAC GICSP, GRID and GCIP, the ISA/IEC 62443 certificate programme, SANS ICS courses, free CISA training, and OT security study options in NZ and AU.
resource: https://www.isa.org/certification/certificate-programs/isa-iec-62443-cybersecurity-certificate-program
tags: [qualifications, certifications, ot, ics, iec-62443, gicsp, grid, cyber-physical, critical-infrastructure]
sources:
  - id: giac-gicsp
    resource: https://www.giac.org/certifications/global-industrial-cyber-security-professional-gicsp/
    title: GIAC Global Industrial Cyber Security Professional (GICSP)
    author: org:giac
  - id: giac-grid
    resource: https://www.giac.org/certifications/response-industrial-defense-grid/
    title: GIAC Response and Industrial Defense (GRID)
    author: org:giac
  - id: giac-gcip
    resource: https://www.giac.org/certifications/critical-infrastructure-protection-gcip/
    title: GIAC Critical Infrastructure Protection (GCIP)
    author: org:giac
  - id: giac-pricing
    resource: https://www.giac.org/pricing/
    title: GIAC pricing (checked 13 Dec 2026)
    author: org:giac
  - id: giac-renewal
    resource: https://www.giac.org/renewal/
    title: GIAC renewal
    author: org:giac
  - id: sans-ics-summit
    resource: https://www.sans.org/cyber-security-training-events/ics-security-summit-2027
    title: SANS ICS Security Summit and Training 2027 (course list and USD prices)
    author: org:sans
  - id: sans-ics410
    resource: https://www.sans.org/cyber-security-courses/ics-scada-cyber-security-essentials
    title: SANS ICS410 ICS/OT Cybersecurity for Practitioners
    author: org:sans
  - id: sans-cda-2027
    resource: https://www.sans.org/cyber-security-training-events/cyber-defence-australia-2027
    title: SANS Cyber Defence Australia 2027 (ICS410 in Canberra)
    author: org:sans
  - id: isa-62443
    resource: https://www.isa.org/certification/certificate-programs/isa-iec-62443-cybersecurity-certificate-program
    title: ISA/IEC 62443 Cybersecurity Certificate Program
    author: org:isa
  - id: isa-faq
    resource: https://www.isa.org/certification/certificate-programs/certificate-programs-faqs
    title: ISA certificate programs FAQs
    author: org:isa
  - id: cisa-ics-training
    resource: https://www.cisa.gov/resources-tools/programs/ics-training-available-through-cisa
    title: CISA, ICS training available through CISA
    author: org:cisa
  - id: exida-au
    resource: https://www.exida.com/australia
    title: exida Australia
    author: org:exida
  - id: griffith-ot
    resource: https://shortcourses.griffith.edu.au/courses/operational-technology-cyber-security
    title: Griffith University short course, Operational Technology Cyber Security
    author: org:griffith-university
  - id: unsw-canberra-mcs
    resource: https://www.unsw.edu.au/study/postgraduate/master-of-cyber-security-canberra
    title: UNSW Canberra Master of Cyber Security (Critical Infrastructure and Control System Security elective)
    author: org:unsw-canberra
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T02:38:25Z" }
status: stable
stale_after: "2027-06-13T00:00:00Z"
---

# Summary

OT (operational technology) and ICS (industrial control systems) security has two main credential families: **GIAC's ICS certs** (backed by SANS courses) and the **ISA/IEC 62443 certificate programme** (backed by ISA, the body behind the standard). GICSP is the most recognised single OT cert; the 62443 certificates prove you know the standard that product vendors and asset owners are increasingly held to. See [IEC 62443](/frameworks/iec-62443.md) for the standard itself and [critical infrastructure in NZ](/new-zealand/critical-infrastructure-nz.md) and the [SOCI Act](/australia/soci-act.md) for why demand is growing.

Prices checked 13 December 2026. NZD figures are **estimates** at about NZ$1.70 per US$1.

# GIAC ICS certifications

| Cert | SANS course | Questions / time | Pass | What it covers |
| --- | --- | --- | --- | --- |
| **GICSP** Global Industrial Cyber Security Professional | ICS410 | 82 / 3 h | 71% | Bridges IT, engineering and security: ICS components, architecture, protocols, attacks and defences[^giac-gicsp] |
| **GRID** Response and Industrial Defense | ICS515 | 75 / 2 h | 74% | Visibility, detection and incident response in ICS networks[^giac-grid] |
| **GCIP** Critical Infrastructure Protection | ICS456 | 75 / 3 h | 70% | NERC CIP (North American electricity) compliance[^giac-gcip] |

- **Cost:** US$999 per attempt (about NZ$1,700 estimate), retake US$899, renewal US$499 every 4 years with 36 CPEs.[^giac-pricing][^giac-renewal]
- The GICSP page mentions CyberLive hands-on questions.[^giac-gicsp]
- **GCIP** is US-regulation specific; skip it unless working on North American power.

# SANS ICS courses

| Course | Title | Days | US$ |
| --- | --- | --- | --- |
| ICS410 | ICS/OT Cybersecurity for Practitioners | 6 | 9,230 |
| ICS515 | ICS Visibility, Detection, and Response | 6 | 9,230 |
| ICS456 | Essentials for NERC Critical Infrastructure Protection | 5 | 7,650 |
| ICS612 | ICS Cybersecurity In-Depth | 5 | 9,230 |
| ICS613 | ICS/OT Penetration Testing and Assessments (new) | 5 | 9,230 |
| ICS418 | ICS Security Essentials for Leaders | 2 | 3,505 |

Source: SANS ICS Security Summit 2027 listing.[^sans-ics-summit] ICS410 was renamed from "ICS/SCADA Security Essentials".[^sans-ics410] In Australia, ICS410 runs at SANS Cyber Defence Australia 2027 in Canberra (21-26 June 2027) at A$14,045 plus GIAC add-on.[^sans-cda-2027]

# ISA/IEC 62443 Cybersecurity Certificate Programme

ISA offers four certificates, each a course plus an exam. Holding all four makes you an **ISA/IEC 62443 Cybersecurity Expert** automatically.[^isa-62443]

| Certificate | Course | Exam questions | Prerequisite |
| --- | --- | --- | --- |
| Cybersecurity Fundamentals Specialist | IC32 | 90 | None (take first) |
| Cybersecurity Risk Assessment Specialist | IC33 | 90 | Fundamentals |
| Cybersecurity Design Specialist | IC34 | 100 | Fundamentals |
| Cybersecurity Maintenance Specialist | IC37 | 100 | Fundamentals |

Source: ISA programme page and FAQ.[^isa-62443][^isa-faq]

- **Exams:** 2 hours, closed book, multiple choice, pass/fail, online or at a test centre; sit within 6 months of the course.[^isa-faq]
- **Price:** courses from **US$1,815-2,646 (members)** or **US$2,269-3,308 (non-members)** depending on format, exam included; retest US$120/150.[^isa-faq] So each certificate is roughly NZ$3,900-5,600 (estimate) for non-members.
- **IC48 Fast Track** bundles IC33, IC34 and IC37 with one exam each for US$9,517 list / US$7,613 members.[^isa-faq]
- **No expiry:** ISA now says the certificates do not need renewing and don't expire (the old 3-year renewal was dropped).[^isa-faq]

**GICSP vs 62443:** GICSP is broader and more practical (attack and defence in real ICS); the 62443 certificates go deep on one standard's processes (zones and conduits, security levels, risk assessment, secure product lifecycle). For someone working on security products used in buildings and infrastructure, 62443 Fundamentals plus Design Specialist maps closely to product work (IEC 62443-4-1 and 4-2).

# Free and low-cost training

- **CISA ICS training (US):** free online courses through the Virtual Learning Portal run with Idaho National Laboratory (100W, the 210W series and others), plus instructor-led 101, 201, 301 and 401-level courses. Seats are allocated by CISA; the page doesn't say whether non-US students qualify for instructor-led classes.[^cisa-ics-training] The web-based courses are a good free start.

# OT security study in NZ and AU

- **No NZ or AU university offers a degree dedicated to OT/ICS security.** Electives exist: UNSW Canberra's online Master of Cyber Security includes "Critical Infrastructure and Control System Security".[^unsw-canberra-mcs]
- **Griffith University short course** "Operational Technology Cyber Security": A$6,000, online self-paced, 11 modules covering Modbus, DNP3, S7 and ICS testing, with credit towards Griffith's Master of Cyber Security.[^griffith-ot]
- **exida** offers IEC 62443 and functional safety courses and has Australian offices, but showed no scheduled AU courses when checked.[^exida-au]
- ISA courses are available online, so NZ-based learners don't need to travel.

# How OT certs are regarded in NZ and AU

- Utilities, water, ports, mining, building automation and security-system vendors increasingly ask for GICSP or 62443 knowledge, driven by AU SOCI obligations and NZ critical infrastructure work.
- GICSP is the most recognised name; the 62443 certificates carry weight with vendors and integrators selling into regulated sectors.

# Where it sits in the learner's path

- **Stage 2** of the [roadmap](/qualifications/roadmap.md): ISA/IEC 62443 **Fundamentals Specialist** (IC32). It's course-based, has no expiry, and fits product work immediately.
- **Stage 3:** **GICSP** (self-study plus practice exams if SANS isn't funded).
- **Stage 4:** 62443 **Design** and **Risk Assessment** Specialists, working towards Expert.
- **Stage 5:** **GRID** for OT incident response depth, or ICS613 for OT testing, depending on where the work goes.

# Related

- [IEC 62443](/frameworks/iec-62443.md)
- [Physical security qualifications](/qualifications/physical-security.md)
- [GIAC and SANS](/qualifications/giac-and-sans.md)
- [IoT device standards](/frameworks/iot-device-standards.md)

# Open questions

- Local ISA sections in AU/NZ and Engineers Australia or EEA OT security courses: not checked (research budget ran out). Worth a manual look.
- Whether CISA instructor-led ICS courses accept non-US students.

[^giac-gicsp]: GIAC GICSP page
[^giac-grid]: GIAC GRID page
[^giac-gcip]: GIAC GCIP page
[^giac-pricing]: GIAC pricing (checked 13 Dec 2026)
[^giac-renewal]: GIAC renewal
[^sans-ics-summit]: SANS ICS Security Summit 2027
[^sans-ics410]: SANS ICS410 course page
[^sans-cda-2027]: SANS Cyber Defence Australia 2027
[^isa-62443]: ISA/IEC 62443 certificate programme
[^isa-faq]: ISA certificate programmes FAQ
[^cisa-ics-training]: CISA ICS training
[^exida-au]: exida Australia
[^griffith-ot]: Griffith short course, OT cyber security
[^unsw-canberra-mcs]: UNSW Canberra Master of Cyber Security
