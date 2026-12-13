---
type: Framework
title: ENISA European Cybersecurity Skills Framework (ECSF)
description: The EU's skills framework of 12 cyber security role profiles (2022), each with mission, tasks, skills, knowledge and e-CF competences, now being revised as ECSF 2.0 with proficiency levels.
resource: https://www.enisa.europa.eu/topics/skills-and-competences/skills-development/european-cybersecurity-skills-framework-ecsf
tags: [body-of-knowledge, workforce, skills, career, eu]
sources:
  - id: ecsf-page
    resource: https://www.enisa.europa.eu/topics/skills-and-competences/skills-development/european-cybersecurity-skills-framework-ecsf
    title: European Cybersecurity Skills Framework (ECSF)
    author: org:enisa
  - id: ecsf-json
    resource: https://www.enisa.europa.eu/sites/default/files/2024-12/ECSF_v1.json
    title: ECSF v1 role profiles (machine-readable JSON)
    author: org:enisa
  - id: ecsf-profiles
    resource: https://enisa.europa.eu/publications/european-cybersecurity-skills-framework-role-profiles
    title: European Cybersecurity Skills Framework role profiles (September 2022)
    author: org:enisa
    last_modified: "2022-09-19T00:00:00Z"
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-12-13T00:00:00Z"
lesson:
  level: foundation
  time: 25 min
  objectives:
    - Name the 12 ECSF role profiles.
    - Explain how a profile is structured and how it links to the e-CF.
    - Describe what ECSF 2.0 is expected to add.
  practice:
    - Read the Penetration Tester profile in the ECSF JSON or PDF and list which main tasks you can already evidence.
  check:
    - Which deliverables does the ECSF Penetration Tester profile name?
    - When is the public consultation on ECSF 2.0 planned?
  next: ["/bodies-of-knowledge/comparison.md", "/bodies-of-knowledge/nice-framework.md"]
---

# Summary

The ECSF is ENISA's common language for cyber security roles in the EU. It was presented with its user manual at ENISA's first cyber security skills conference in September 2022; the role profiles document is dated 19 September 2022.[^ecsf-page][^ecsf-profiles] It is deliberately small: **12 role profiles**, compared with NICE's 42 work roles and its large catalogue of TKS statements (see [NICE](/bodies-of-knowledge/nice-framework.md)).

The ECSF is the basis on which the EU's **Cybersecurity Skills Academy** (a Commission initiative adopted in April 2023) defines and assesses skills and tracks gaps. ENISA has also published an ESCO crosswalk, an aviation application with EASA, and a mapping of NIS2 obligations to ECSF roles.[^ecsf-page]

# The 12 role profiles

| Profile | Summary (from ENISA) |
| --- | --- |
| Chief Information Security Officer (CISO) | Manages the organisation's cyber security strategy and its implementation |
| Cyber Incident Responder | Monitors security state, handles incidents, keeps ICT running |
| Cyber Legal, Policy and Compliance Officer | Manages compliance with security standards, law and regulation |
| Cyber Threat Intelligence Specialist | Produces and shares actionable intelligence |
| Cybersecurity Architect | Designs secure-by-design solutions and controls |
| Cybersecurity Auditor | Audits the organisation's ecosystem for compliance |
| Cybersecurity Educator | Improves people's cyber knowledge and skills |
| Cybersecurity Implementer | Develops, deploys and operates security solutions |
| Cybersecurity Researcher | Researches the domain and feeds results into solutions |
| Cybersecurity Risk Manager | Manages cyber risk in line with strategy |
| Digital Forensics Investigator | Uncovers digital evidence of malicious activity |
| Penetration Tester | Assesses control effectiveness by finding and using vulnerabilities |

Source: ECSF v1 JSON.[^ecsf-json]

## Profile structure

Each profile has: title and alternative titles, a summary statement, mission, deliverables, main tasks, key skills, key knowledge, and **e-competences** from the European e-Competence Framework (e-CF) with a proficiency level.[^ecsf-json] For example, the Penetration Tester profile lists alternative titles including Ethical Hacker and Red Teamer, deliverables of a Vulnerability Assessment Results Report and a Penetration Testing Report, and e-CF competences B.3 Testing and E.3 Risk Management at level 4.[^ecsf-json]

# What is changing

- **ECSF 2.0** is being revised to reflect new EU cyber security policies and to introduce **proficiency levels**. ENISA plans a public consultation in early 2027.[^ecsf-page]
- ENISA's CyberHEAD platform (a database of EU cyber higher education) is planned for decommissioning at the end of 2026, with ENISA looking for another organisation to take it over.[^ecsf-page]

# How to use it

- **If you sell or work in the EU**: ECSF role names are increasingly used in EU-funded training and hiring, and the NIS2-to-ECSF mapping helps explain which roles an EU customer needs.[^ecsf-page]
- **As a sanity check on breadth**: 12 profiles is a quick way to see the shape of the profession. A world-class generalist should understand what each of the 12 does, even if they only practise two or three.
- **For a quick role description**: an ECSF profile is a good one-page starting point; add NICE TKS statements for depth and SFIA levels for seniority.

ECSF has no formal standing in NZ or Australia.

# Related

- [NICE Framework](/bodies-of-knowledge/nice-framework.md)
- [SFIA](/bodies-of-knowledge/sfia.md)
- [Comparison of bodies of knowledge](/bodies-of-knowledge/comparison.md)
- [IoT device standards](/frameworks/iot-device-standards.md) (for the EU Cyber Resilience Act)

# Open questions

- **Awaiting:** ECSF 2.0 public consultation, planned for early 2027.

[^ecsf-page]: ENISA, European Cybersecurity Skills Framework (ECSF)
[^ecsf-json]: ENISA, ECSF v1 role profiles (JSON)
[^ecsf-profiles]: ENISA, ECSF role profiles (September 2022)
