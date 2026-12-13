---
type: Guide
title: Comparing CyBOK, NICE, SFIA, ECSF and the CISSP CBK
description: Side-by-side view of the five main cyber bodies of knowledge and skills frameworks, a rough mapping between them, and which one to use for studying, career planning, job applications and hiring in NZ and Australia.
tags: [body-of-knowledge, skills, career, comparison]
sources:
  - id: cybok-11
    resource: https://www.cybok.org/knowledgebase1_1/
    title: CyBOK Version 1.1 knowledge areas
    author: org:cybok
  - id: cybok-home
    resource: https://www.cybok.org/
    title: CyBOK home page (CyBOK 1.2 release summary)
    author: org:cybok
  - id: nice-niccs
    resource: https://niccs.cisa.gov/workforce-development/nice-framework
    title: NICE Framework (Components v2.2.0), NICCS
    author: org:cisa
    last_modified: "2026-07-14T00:00:00Z"
  - id: nice-ca
    resource: https://niccs.cisa.gov/workforce-development/nice-framework/competency-area
    title: NICE Framework competency areas, NICCS
    author: org:cisa
  - id: sfia9-cyber
    resource: https://sfia-online.org/en/sfia-9/sfia-9-release-notes/cybersecurity
    title: SFIA 9 release notes - cybersecurity
    author: org:sfia-foundation
  - id: sfia-levels
    resource: https://sfia-online.org/en/sfia-9/responsibilities
    title: SFIA 9 levels of responsibility
    author: org:sfia-foundation
  - id: ecsf-json
    resource: https://www.enisa.europa.eu/sites/default/files/2024-12/ECSF_v1.json
    title: ECSF v1 role profiles (machine-readable JSON)
    author: org:enisa
  - id: cissp-2027
    resource: https://www.isc2.org/Insights/2026/11/cissp-exam-outline-update
    title: CISSP exam outline update (effective 15 April 2027)
    author: org:isc2
    last_modified: "2026-11-24T00:00:00Z"
  - id: sfia-ukcsc
    resource: https://sfia-online.org/en/tools-and-resources/standard-industry-skills-profiles/ukcsc-and-cybok/ukcsc-specialisms-mapped-sfia-cybok
    title: UKCSC specialisms mapped to SFIA and CyBOK (read via search excerpt)
    author: org:sfia-foundation
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-12-13T00:00:00Z"
lesson:
  level: foundation
  time: 30 min
  objectives:
    - Say what question each of the five frameworks answers.
    - Pick the right framework for studying, planning, applying for jobs and hiring.
    - Translate a skill claim from one framework into another.
  practice:
    - Take one target role and describe it four ways (CyBOK KAs, NICE work role, SFIA codes and levels, ECSF profile) on one page.
  check:
    - Which framework is best for describing seniority, and why?
    - Which framework would you use to check you have not left a whole area of the field unstudied?
  next: ["/bodies-of-knowledge/cybok.md", "/bodies-of-knowledge/sfia.md", "/career/skills-and-knowledge-areas.md"]
---

# Summary

These five frameworks answer different questions. Mixing them up is the usual mistake.

| Framework | Question it answers | Unit | Seniority? | Owner | Cost |
| --- | --- | --- | --- | --- | --- |
| [CyBOK](/bodies-of-knowledge/cybok.md) | What is the knowledge of the field? | 21 knowledge areas in 5 categories (v1.2, September 2026)[^cybok-11][^cybok-home] | No | University of Bristol (UK) | Free |
| [NICE](/bodies-of-knowledge/nice-framework.md) | What work is done, and what does it take? | 42 work roles, 11 competency areas, TKS statements[^nice-niccs][^nice-ca] | No | NIST (US) | Free |
| [SFIA 9](/bodies-of-knowledge/sfia.md) | What skills does a person have, at what level of responsibility? | Skills (e.g. PENT, SCTY) at levels 1 to 7[^sfia-levels] | Yes | SFIA Foundation | Free in NZ and AU under country licences |
| [ECSF](/bodies-of-knowledge/ecsf.md) | What are the main cyber roles? | 12 role profiles[^ecsf-json] | Only through e-CF levels | ENISA (EU) | Free |
| [CISSP CBK](/bodies-of-knowledge/cissp-cbk.md) | What must a security manager or architect know? | 8 domains[^cissp-2027] | No | ISC2 | Outline free; full CBK sold |

# Rough mapping

The mapping below is my own working alignment, built from the content of each framework. It is not an official crosswalk. Official partial mappings exist (for example the UK Cyber Security Council's mapping of its specialisms to CyBOK and SFIA[^sfia-ukcsc]), but none covers all five.

| Area | CyBOK KAs | NICE (category / competency area) | SFIA 9 skills | ECSF profile | CISSP domain |
| --- | --- | --- | --- | --- | --- |
| Governance, risk, compliance | Risk Management and Governance; Law and Regulation | Oversight and Governance | SCTY, BURM, AUDT | CISO; Risk Manager; Legal, Policy and Compliance Officer; Auditor | 1 |
| Privacy | Privacy and Online Rights | Oversight and Governance | (information management skills) | Legal, Policy and Compliance Officer | 1, 2 |
| People | Human Factors | Oversight and Governance | (learning and people skills) | Educator | 1 |
| Architecture and engineering | Systems Security KAs; Network Security | Design and Development | (architecture skills), SCTY | Architect | 3, 4 |
| Identity | Authentication, Authorisation and Accountability | Access Controls (CA) | IAMT | Implementer | 5 |
| Crypto | Cryptography; Applied Cryptography | Cryptography (CA) | Spread across SCAD, INAS, PENT, VURE[^sfia9-cyber] | Architect; Implementer | 3 |
| Secure software | Software Security; Secure Software Lifecycle; Web and Mobile | Design and Development; DevSecOps (CA) | (software skills), VURE | Implementer | 8 |
| Testing and offence | Malware and Attack Technologies; Adversarial Behaviours; Web and Mobile; Network | Protection and Defense (vulnerability analysis) | PENT, VURE, OCOP | Penetration Tester; Researcher | 6 |
| Detection and response | Security Operations and Incident Management | Protection and Defense | SCAD | Incident Responder; Threat Intelligence Specialist | 7 |
| Forensics and investigation | Forensics | Investigation | DGFS, CRIM | Digital Forensics Investigator | 7 |
| Cyber-physical and OT | Cyber Physical Systems; Hardware Security; Physical Layer and Telecoms | OT Security (CA); OT Cybersecurity Engineering role | (no OT-specific skill) | Architect; Implementer | 3 (OT explicit from 2027), 7 |
| Cloud | (Topic Guide: Cloud Security) | Cloud Security (CA) | (cloud skills) | Architect; Implementer | 2, 3 |
| AI | (none as a KA) | AI Security (CA) | (AI and ML guidance) | (none) | 1, 3 from 2027 |

Two patterns stand out. First, **OT and cyber-physical work** is strongest in CyBOK (a dedicated KA) and NICE (a competency area and a work role), and weakest in SFIA and ECSF. Second, **AI security** is only explicitly present in NICE and the 2027 CISSP outline; CyBOK has no AI knowledge area.

# Which to use for what

| Task | Use | Why |
| --- | --- | --- |
| Deciding what to study to be broad and deep | CyBOK, then CISSP domains as a manager's cross-check | CyBOK is the only one that tries to cover the field's foundations |
| Designing labs and practice | NICE TKS statements | Tasks and skills are concrete and testable |
| Writing a CV or applying for NZ/AU roles | SFIA codes and levels | NZ and AU government and consultancies use SFIA; it describes seniority |
| Planning promotion or a pay case | SFIA levels | Autonomy, influence and accountability are what change between levels |
| Writing a job ad or team skills matrix | SFIA for levels, NICE or ECSF for role shape | Combine the two strengths |
| Talking to US defence or US vendors | NICE and DCWF | They buy and hire in those terms (see [DoD 8140](/bodies-of-knowledge/dod-8140-and-workforce.md)) |
| Working with EU customers or EU-funded training | ECSF | EU programmes and the Skills Academy use it |
| Talking to boards, auditors and procurement | CISSP domains | Common vocabulary in governance roles |

# A practical routine

1. **Once a year**: rate yourself against all 21 CyBOK KAs and the eight CISSP domains. This catches blind spots.
2. **Each quarter**: pick one or two NICE work roles and close specific TKS gaps through labs and projects.
3. **When applying**: translate the result into SFIA codes and levels, with one piece of evidence each.

# Related

- [Cyber security skills and knowledge areas](/career/skills-and-knowledge-areas.md)
- [Cyber security career paths](/career/cyber-career-paths.md)
- [Standards and frameworks landscape](/standards/landscape.md)

[^cybok-11]: CyBOK, Version 1.1 knowledge areas
[^cybok-home]: CyBOK, home page (1.2 summary)
[^nice-niccs]: NICCS, NICE Framework (Components v2.2.0)
[^nice-ca]: NICCS, NICE Framework competency areas
[^sfia9-cyber]: SFIA Foundation, SFIA 9 release notes - cybersecurity
[^sfia-levels]: SFIA Foundation, SFIA 9 levels of responsibility
[^ecsf-json]: ENISA, ECSF v1 role profiles (JSON)
[^cissp-2027]: ISC2, CISSP exam outline update (24 November 2026)
[^sfia-ukcsc]: SFIA Foundation, UKCSC specialisms mapped to SFIA and CyBOK, via search excerpt
