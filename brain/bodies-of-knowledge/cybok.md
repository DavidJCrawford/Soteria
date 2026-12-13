---
type: Framework
title: CyBOK (Cyber Security Body of Knowledge)
description: The free UK-led body of knowledge that maps the whole cyber security field into 21 knowledge areas in five categories, now at version 1.2 (September 2026), used to certify UK degrees and as a study map for becoming a broad expert.
resource: https://www.cybok.org/knowledgebase/
tags: [body-of-knowledge, skills, education, uk, career]
sources:
  - id: cybok-kb
    resource: https://www.cybok.org/knowledgebase/
    title: CyBOK knowledge base (download page)
    author: org:cybok
  - id: cybok-11
    resource: https://www.cybok.org/knowledgebase1_1/
    title: CyBOK Version 1.1 knowledge areas
    author: org:cybok
    last_modified: "2021-07-01T00:00:00Z"
  - id: cybok-home
    resource: https://www.cybok.org/
    title: CyBOK home page (CyBOK 1.2 release summary)
    author: org:cybok
  - id: cybok-news
    resource: https://www.cybok.org/news/
    title: CyBOK news (2025-2026 items, including the 22 September 2026 release of CyBOK 1.2)
    author: org:cybok
    last_modified: "2026-10-21T00:00:00Z"
  - id: cybok-isbok
    resource: https://www.cybok.org/news/international-collaboration-to-align-cyber-security-bodies-of-knowledge/
    title: International collaboration to align cyber security bodies of knowledge
    author: org:cybok
    last_modified: "2025-10-22T00:00:00Z"
  - id: ncsc-degree-call
    resource: https://www.ncsc.gov.uk/information/ncsc-degree-certification-call-new-applicants-0
    title: NCSC ACEs-CSE recognition and degree certification
    author: org:ncsc-uk
    last_modified: "2026-06-18T00:00:00Z"
  - id: ncsc-degrees
    resource: https://www.ncsc.gov.uk/information/ncsc-certified-degrees
    title: NCSC-certified degrees
    author: org:ncsc-uk
    last_modified: "2026-09-07T00:00:00Z"
  - id: cybok-mapping
    resource: https://www.cybok.org/media/downloads/CyBOK_MappingBookletv2.2_2024.pdf
    title: CyBOK mapping booklet v2.2 (2024) (read via search excerpt)
    author: org:cybok
  - id: sfia-ukcsc
    resource: https://sfia-online.org/en/tools-and-resources/standard-industry-skills-profiles/ukcsc-and-cybok
    title: UKCSC and CyBOK (SFIA Foundation page; read via search excerpt)
    author: org:sfia-foundation
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2028-12-13T00:00:00Z"
lesson:
  level: foundation
  time: 45 min
  objectives:
    - Name CyBOK's five categories and place each of the 21 knowledge areas in one.
    - Explain how CyBOK is used in UK degree certification and professional titles.
    - Turn CyBOK into a personal study map with a depth rating per knowledge area.
  practice:
    - Download CyBOK 1.2, rate yourself 0 to 4 on all 21 knowledge areas, and list the five weakest areas that matter for your target roles.
    - Read the Cyber Physical Systems knowledge area and write a one-page summary linking it to IEC 62443 and the OT standards note.
  check:
    - Which two knowledge areas were added in version 1.1, and which two were revised in 1.2?
    - Which three knowledge areas does the UK Cyber Security Council treat as core for none of its specialisms?
  next: ["/bodies-of-knowledge/nice-framework.md", "/bodies-of-knowledge/comparison.md", "/career/skills-and-knowledge-areas.md"]
---

# Summary

CyBOK is a free body of knowledge, led from the University of Bristol, that documents the foundational knowledge of the whole cyber security field.[^cybok-isbok][^ncsc-degree-call] Each knowledge area (KA) is a downloadable document with extensive references, so CyBOK reads more like an advanced textbook than a checklist.[^cybok-kb]

Version history:[^cybok-kb][^cybok-11][^cybok-home][^cybok-news]

| Version | Date | What changed |
| --- | --- | --- |
| 1.0 | October 2019 | First release, 19 KAs |
| 1.1 | July 2021 | Added Applied Cryptography and Formal Methods for Security, giving 21 KAs |
| 1.2 | September 2026 (news item 22 September 2026) | Major and minor revisions to Secure Software Lifecycle and Software Security; still 21 KAs |

CyBOK also publishes shorter **Topic Guides** for themes that cut across KAs. Recent ones are Cloud Security (July 2026) and Security-Informed Safety (September 2026). Changes are proposed through public change requests; the Web and Mobile Security KA had one out for consultation in October 2025.[^cybok-news]

# The 21 knowledge areas

An "Introduction to CyBOK" sits outside the 21 KAs and explains the scope and the foundational principles.[^cybok-11]

| Category | Knowledge areas |
| --- | --- |
| Human, Organisational and Regulatory Aspects | Risk Management and Governance; Law and Regulation; Human Factors; Privacy and Online Rights |
| Attacks and Defences | Malware and Attack Technologies; Adversarial Behaviours; Security Operations and Incident Management; Forensics |
| Systems Security | Cryptography; Operating Systems and Virtualisation Security; Distributed Systems Security; Formal Methods for Security; Authentication, Authorisation and Accountability |
| Software and Platform Security | Software Security; Web and Mobile Security; Secure Software Lifecycle |
| Infrastructure Security | Applied Cryptography; Network Security; Hardware Security; Cyber Physical Systems; Physical Layer and Telecommunications Security |

Source for the table: the CyBOK 1.1 knowledge base page.[^cybok-11] Version 1.2 kept the same 21 KAs.[^cybok-home]

Note the split between **Cryptography** (the maths and primitives, under Systems Security) and **Applied Cryptography** (protocols, key management and getting crypto right in real systems, under Infrastructure Security). Also note that "Physical Layer and Telecommunications Security" is about radio and signal-level attacks, not building security. Physical security systems sit closer to **Cyber Physical Systems**.

# How it is used

## UK degree certification

The UK NCSC says CyBOK "plays a key underpinning role" in its Academic Centres of Excellence in Cyber Security Education (ACE-CSE) and degree certification programmes.[^ncsc-degree-call] Universities applying for NCSC certification map their courses to CyBOK; CyBOK's mapping booklet says those mappings are reviewed by an NCSC-convened assessment panel as part of certification.[^cybok-mapping] In September 2026 the NCSC's list showed 74 fully certified course entries (Bachelor's, Integrated Master's, Master's and apprenticeships) and 30 provisionally certified ones.[^ncsc-degrees]

## UK professional titles

The UK Cyber Security Council used CyBOK to define its cyber security specialisms and maps each specialism to the KAs it needs. The mapping is many-to-many, and three KAs (Human Factors, Operating Systems and Virtualisation Security, and Physical Layer and Telecommunications Security) are not "core" for any specialism.[^sfia-ukcsc]

## International alignment

In October 2025 CyBOK and Singapore's Information Security Body of Knowledge (IS-BOK, from AiSP) began a UK-funded project to compare the two, aiming to make cross-border recognition of qualifications easier.[^cybok-isbok] There is no NZ or Australian equivalent body of knowledge; ANZ employers lean on SFIA and vendor certifications instead (see [SFIA](/bodies-of-knowledge/sfia.md)).

# How to use it as a study map

CyBOK is the best single answer to "what does a broad, world-class cyber expert need to understand?" because it covers theory and foundations, not just job tasks. It is weak on tools, current threat actors and ANZ regulation, which other notes in this bundle cover.

1. **Rate yourself** 0 to 4 on all 21 KAs (0 = never heard of it, 4 = could teach it).
2. **Set target depth** by role. A penetration tester wants 3 to 4 in Network Security, Web and Mobile Security, Software Security, Malware and Attack Technologies and Operating Systems Security, and at least 2 everywhere else.
3. **Read one KA a fortnight.** Each is a long paper with references; skim the references for the classic papers.
4. **Pair each KA with practice and a bundle note.** Suggested pairings:

| KA | Bundle notes to pair with |
| --- | --- |
| Risk Management and Governance | [Risk management frameworks](/frameworks/risk-management-frameworks.md), [ISO 27000 family](/standards/iso-27000-family.md) |
| Law and Regulation | [New Zealand](/new-zealand/index.md), [Australia](/australia/index.md), [legal and authorisation](/offensive-security/legal-and-authorisation-anz.md) |
| Human Factors | [Security awareness and culture](/practices/security-awareness-and-culture.md) |
| Privacy and Online Rights | [Privacy Act 2020](/new-zealand/privacy-act-2020.md) |
| Malware, Adversarial Behaviours | [Threats](/threats/index.md), [MITRE ATT&CK](/frameworks/mitre-attack.md) |
| Security Operations, Forensics | [Logging and detection](/practices/logging-and-detection.md), [incident response](/practices/incident-response.md) |
| Cryptography, Applied Cryptography | [Crypto standards](/standards/crypto-standards.md), [post-quantum cryptography](/practices/post-quantum-cryptography.md) |
| Authentication, Authorisation and Accountability | [Identity and MFA](/practices/identity-and-mfa.md) |
| Software Security, Secure Software Lifecycle | [Secure software development](/frameworks/secure-software-development.md), [OWASP](/frameworks/owasp.md) |
| Web and Mobile Security | [Web app pen testing](/offensive-security/web-app-pentesting.md) |
| Network Security | [Network pen testing](/offensive-security/network-pentesting.md), [zero trust](/frameworks/zero-trust.md) |
| Hardware Security | [IoT device standards](/frameworks/iot-device-standards.md), [product security](/practices/product-security.md) |
| Cyber Physical Systems | [IEC 62443](/frameworks/iec-62443.md), [OT and critical infrastructure standards](/standards/ot-and-critical-infrastructure.md), [physical security standards](/standards/physical-security-standards.md) |

5. **Re-rate every six months** and feed gaps into the [12-month learning plan](/career/learning-plan-12-months.md).

# Related

- [Comparison of bodies of knowledge](/bodies-of-knowledge/comparison.md)
- [Cyber security skills and knowledge areas](/career/skills-and-knowledge-areas.md)
- [ISC2 CBK (CISSP domains)](/bodies-of-knowledge/cissp-cbk.md)

# Open questions

- CyBOK 1.2's per-KA version numbers and the exact scope of the Secure Software Lifecycle and Software Security changes were not read in full; check the KA documents themselves.
- Is a CyBOK 2.0 planned? Nothing was found on the CyBOK site as at December 2026.

[^cybok-kb]: CyBOK knowledge base
[^cybok-11]: CyBOK Version 1.1 knowledge areas
[^cybok-home]: CyBOK home page, CyBOK 1.2 summary
[^cybok-news]: CyBOK news, 2025-2026
[^cybok-isbok]: CyBOK, International collaboration to align cyber security bodies of knowledge (22 October 2025)
[^ncsc-degree-call]: NCSC, ACEs-CSE recognition and degree certification
[^ncsc-degrees]: NCSC, NCSC-certified degrees (reviewed 7 September 2026)
[^cybok-mapping]: CyBOK mapping booklet v2.2 (2024), via search excerpt
[^sfia-ukcsc]: SFIA Foundation, UKCSC and CyBOK, via search excerpt
