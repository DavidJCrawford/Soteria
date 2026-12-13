---
type: Certification
title: Digital forensics and incident response qualifications
description: GIAC forensics and IR certs (GCFA, GCFE, GNFA, GCIH, GCTI, GREM), EnCE, CHFI and how it is regarded, Magnet certifications, IACIS CFCE, CREST and other IR certs, and the NZ/AU forensics context.
resource: https://www.giac.org/certifications/certified-forensic-analyst-gcfa/
tags: [qualifications, certifications, forensics, dfir, incident-response, gcfa, ence, cfce, chfi]
sources:
  - id: giac-gcfa
    resource: https://www.giac.org/certifications/certified-forensic-analyst-gcfa/
    title: GIAC GCFA
    author: org:giac
  - id: giac-gcfe
    resource: https://www.giac.org/certifications/certified-forensic-examiner-gcfe/
    title: GIAC GCFE
    author: org:giac
  - id: giac-gnfa
    resource: https://www.giac.org/certifications/network-forensic-analyst-gnfa/
    title: GIAC GNFA
    author: org:giac
  - id: giac-gcih
    resource: https://www.giac.org/certifications/certified-incident-handler-gcih/
    title: GIAC GCIH
    author: org:giac
  - id: giac-gcti
    resource: https://www.giac.org/certifications/cyber-threat-intelligence-gcti/
    title: GIAC GCTI
    author: org:giac
  - id: giac-grem
    resource: https://www.giac.org/certifications/reverse-engineering-malware-grem/
    title: GIAC GREM
    author: org:giac
  - id: giac-pricing
    resource: https://www.giac.org/pricing/
    title: GIAC pricing (checked 13 Dec 2026)
    author: org:giac
  - id: sans-for508
    resource: https://www.sans.org/cyber-security-courses/advanced-incident-response-threat-hunting-training
    title: SANS FOR508 Advanced Incident Response and Threat Hunting
    author: org:sans
  - id: ence
    resource: https://opentext.com/learning-services/learning-paths-encase-certifications
    title: OpenText, EnCase training and certifications (EnCE)
    author: org:opentext
  - id: ence-renewal
    resource: https://www.opentext.com/assets/documents/en-US/pdf/opentext-ence-renewal-form.pdf
    title: OpenText EnCE renewal form
    author: org:opentext
  - id: chfi
    resource: https://cert.eccouncil.org/?p=68
    title: EC-Council CHFI certification page (main eccouncil.org site blocks automated access)
    author: org:ec-council
  - id: chfi-battlecard
    resource: https://www.pue.es/Areas/Training/Resources/Documents/Catalog/EC-Council/CHFIv11-Battlecard.pdf
    title: EC-Council CHFI v11 battlecard (reseller-hosted PDF, Feb 2024)
    author: org:ec-council
    last_modified: "2024-02-01T00:00:00Z"
  - id: chfi-forensicfocus
    resource: https://www.forensicfocus.com/forums/education-and-training/value-of-chfi/
    title: Forensic Focus forum, value of CHFI (practitioner discussion, older thread)
    author: org:forensic-focus
  - id: magnet-training
    resource: https://magnetforensics.com/training/
    title: Magnet Forensics, digital forensics training and certifications
    author: org:magnet-forensics
  - id: iacis-cfce
    resource: https://www.iacis.com/certification/cfce/
    title: IACIS, Certified Forensic Computer Examiner (CFCE)
    author: org:iacis
  - id: iacis-membership
    resource: https://www.iacis.com/membership/
    title: IACIS membership
    author: org:iacis
  - id: crest-cria
    resource: https://www.crest-approved.org/certification-careers/crest-certifications/crest-registered-intrusion-analyst/
    title: CREST Registered Intrusion Analyst (CRIA)
    author: org:crest
  - id: crest-ccim
    resource: https://www.crest-approved.org/certification-careers/crest-certifications/crest-certified-incident-manager/
    title: CREST Certified Incident Manager (CCIM)
    author: org:crest
  - id: htb-cdsa
    resource: https://academy.hackthebox.com/preview/certifications/htb-certified-defensive-security-analyst
    title: Hack The Box, Certified Defensive Security Analyst (CDSA)
    author: org:hack-the-box
  - id: cysa-v4
    resource: https://www.comptia.org/en-us/certifications/cybersecurity-analyst/v4/
    title: CompTIA CySA+ V4
    author: org:comptia
  - id: btl
    resource: https://www.centri.org/
    title: Blue Team Level 1 and 2 (securityblue.team now redirects here)
    author: org:security-blue-team
  - id: nzpolice-forensics
    resource: https://www.police.govt.nz/about-us/structure/teams-units/forensics
    title: NZ Police, Forensics (Digital Forensic Unit)
    author: org:nz-police
  - id: nata-sectors
    resource: https://nata.com.au/accreditation/nata-sectors/
    title: NATA accreditation sectors
    author: org:nata
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T02:38:25Z" }
status: stable
stale_after: "2027-06-13T00:00:00Z"
---

# Summary

Digital forensics and incident response (DFIR) qualifications fall into three groups: **vendor-neutral practitioner certs** (GIAC above all), **tool-vendor certs** (OpenText EnCase, Magnet, Cellebrite) that prove you can drive a specific tool for court work, and **practical IR certs** (HTB CDSA, CREST, Blue Team Labs). In NZ and AU the respected route is GCIH for incident handling, then GCFA for deep host forensics. Prices checked 13 December 2026; NZD **estimates** at about NZ$1.70 per US$1.

# GIAC forensics and IR certs

| Cert | SANS course | Questions / time | Pass | Focus |
| --- | --- | --- | --- | --- |
| **GCIH** Certified Incident Handler | SEC504 | 106 / 4 h | 69% | Attacker techniques and handling incidents[^giac-gcih] |
| **GCFE** Certified Forensic Examiner | FOR500 | 82 / 3 h | 70% | Windows forensic analysis[^giac-gcfe] |
| **GCFA** Certified Forensic Analyst | FOR508 | 82 / 3 h | 71% | Enterprise IR, threat hunting, memory and timeline analysis[^giac-gcfa] |
| **GNFA** Network Forensic Analyst | FOR572 | 66 / 3 h | 70% | Network forensics[^giac-gnfa] |
| **GCTI** Cyber Threat Intelligence | FOR578 | 82 / 3 h | 71% | Threat intelligence[^giac-gcti] |
| **GREM** Reverse Engineering Malware | FOR610 | 66 / 3 h | 73% | Malware analysis[^giac-grem] |

Each exam is US$999 (about NZ$1,700 estimate), renewal US$499 every 4 years.[^giac-pricing] FOR508 lists at US$8,780 live or OnDemand.[^sans-for508] See [GIAC and SANS](/qualifications/giac-and-sans.md).

# Tool-vendor certs

- **EnCE (OpenText EnCase Certified Examiner):** needs 64 hours of authorised forensic training or 12 months' forensic work. Phase I is a 2-hour written exam (pass 80%); Phase II is a practical with 60 days to complete (pass 85%). Fee US$500. Valid 3 years; renewal US$500 (US$250 if done before expiry) with 32 hours of continuing education.[^ence][^ence-renewal] Still respected in law enforcement and e-discovery, though EnCase's market share has shrunk.
- **Magnet Forensics** offers a family of tool certs (MCFE for Axiom examinations, plus macOS, cloud, mobile, video and others).[^magnet-training] Useful if your lab uses Axiom; low weight elsewhere.
- **Cellebrite** (mobile) certs exist but couldn't be checked; the vendor site blocks automated access.

# IACIS CFCE

The International Association of Computer Investigative Specialists' **Certified Forensic Computer Examiner** is a long, peer-reviewed process:[^iacis-cfce]

- A peer-review phase of 4 practical problems (30 days each, with a coach), then a certification phase: a hard-drive practical (30 days) and a 100-question written test (14 days), both needing 80%.
- **Not limited to law enforcement:** regular membership is for law enforcement and government staff, but associate membership is open to anyone who passes a background check.[^iacis-membership]
- External candidates need 72 hours of training and pay **US$800**; recertify every 3 years.[^iacis-cfce]

CFCE is highly regarded in law-enforcement forensics, much less known in corporate IR.

# EC-Council CHFI and how it is regarded

- **CHFI** (Computer Hacking Forensic Investigator), currently v11: exam 312-49, 150 questions, 4 hours, pass mark 60-85% depending on the exam form.[^chfi][^chfi-battlecard] Price isn't published on pages that could be reached.
- **Reputation:** practitioner discussions (mostly older forum threads) treat CHFI as an entry-level CV credential and recommend GIAC (GCFE, then GCFA) for credibility.[^chfi-forensicfocus] No recent counter-evidence was found. As with CEH, ANZ technical hiring managers tend to rate it low (see [certifications](/career/certifications.md)).

# Other IR certs

- **CREST CRIA** (Registered Intrusion Analyst): 2.5 hours, practical and multiple choice, valid 3 years.[^crest-cria] **CCIM** (Certified Incident Manager) adds a long-form scenario written paper.[^crest-ccim] See [CREST and ANZ schemes](/qualifications/crest-and-anz-schemes.md).
- **HTB CDSA:** finish the SOC Analyst path, then a 7-day practical lab plus an incident report; the cert doesn't expire.[^htb-cdsa]
- **Blue Team Level 1 / 2** (Security Blue Team): BTL1 £399, BTL2 £1,999 (practical, lab-based).[^btl]
- **CompTIA CySA+ V4:** the multiple-choice SOC and IR cert (see [CompTIA](/qualifications/comptia.md)).[^cysa-v4]

# NZ and AU context

- **NZ Police** has a **Digital Forensic Unit** that examines computers and phones; ESR is Police's sole forensic science provider.[^nzpolice-forensics] Private DFIR work in NZ is done by consultancies and incident response retainer firms.
- **NATA** accredits Australian forensic science labs under ISO/IEC 17025 and 17020; digital forensics isn't singled out on its sectors page.[^nata-sectors] No accredited digital forensic labs were confirmed in either country.
- For corporate IR in both countries, GCIH and GCFA are the names most often seen; law enforcement leans on vendor certs and CFCE.

# Where it sits in the learner's path

- **Stage 2:** HTB **CDSA** (cheap, practical) alongside CySA+, and the [incident response](/practices/incident-response.md) practice note.
- **Stage 3:** **GCIH** if employer-funded; it's the most widely respected IR cert.
- **Stage 4-5:** **GCFA**, and **GRID** for OT incidents (see [OT and ICS](/qualifications/ot-ics.md)). Tool-vendor certs and CFCE only if forensics becomes the main job.

# Related

- [Incident response](/practices/incident-response.md)
- [Logging and detection](/practices/logging-and-detection.md)
- [GIAC and SANS](/qualifications/giac-and-sans.md)
- [Offensive and practical certs](/qualifications/offsec-and-practical.md) (OSDA, OSIR, OSTH)

# Open questions

- Cellebrite certification details and prices (vendor site blocks automated access).
- CHFI and ECIH official prices; any recent practitioner view of CHFI.
- Whether any NZ or AU digital forensic labs hold ISO/IEC 17025 accreditation for digital work.

[^giac-gcih]: GIAC GCIH page
[^giac-gcfe]: GIAC GCFE page
[^giac-gcfa]: GIAC GCFA page
[^giac-gnfa]: GIAC GNFA page
[^giac-gcti]: GIAC GCTI page
[^giac-grem]: GIAC GREM page
[^giac-pricing]: GIAC pricing (checked 13 Dec 2026)
[^sans-for508]: SANS FOR508 course page
[^ence]: OpenText EnCase certifications
[^ence-renewal]: OpenText EnCE renewal form
[^chfi]: EC-Council CHFI page
[^chfi-battlecard]: EC-Council CHFI v11 battlecard
[^chfi-forensicfocus]: Forensic Focus forum, value of CHFI
[^magnet-training]: Magnet Forensics training
[^iacis-cfce]: IACIS CFCE
[^iacis-membership]: IACIS membership
[^crest-cria]: CREST CRIA
[^crest-ccim]: CREST CCIM
[^htb-cdsa]: Hack The Box CDSA
[^btl]: Security Blue Team BTL1/BTL2
[^cysa-v4]: CompTIA CySA+ V4
[^nzpolice-forensics]: NZ Police, Forensics
[^nata-sectors]: NATA sectors
