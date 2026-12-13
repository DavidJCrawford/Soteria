---
type: Framework
title: NICE Workforce Framework for Cybersecurity (NIST SP 800-181 Rev. 1)
description: The US NIST framework that describes cyber work as Task, Knowledge and Skill statements grouped into work roles and competency areas; components v2.2.0 (April 2026) have 42 work roles in five categories and 11 competency areas.
resource: https://niccs.cisa.gov/workforce-development/nice-framework
tags: [body-of-knowledge, workforce, skills, career, us, nist]
sources:
  - id: nice-niccs
    resource: https://niccs.cisa.gov/workforce-development/nice-framework
    title: NICE Framework (Components v2.2.0), NICCS
    author: org:cisa
    last_modified: "2026-07-14T00:00:00Z"
  - id: nice-changelog
    resource: https://www.nist.gov/itl/applied-cybersecurity/nice/nice-framework-resource-center/nice-framework-history-and-change-logs
    title: NICE Framework history and change logs
    author: org:nist
  - id: nice-current
    resource: https://www.nist.gov/itl/applied-cybersecurity/nice/nice-framework-resource-center/nice-framework-current-versions
    title: NICE Framework current versions
    author: org:nist
    last_modified: "2026-12-01T00:00:00Z"
  - id: nice-ca
    resource: https://niccs.cisa.gov/workforce-development/nice-framework/competency-area
    title: NICE Framework competency areas, NICCS
    author: org:cisa
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-12-13T00:00:00Z"
lesson:
  level: foundation
  time: 40 min
  objectives:
    - Explain the building blocks of the NICE Framework (TKS statements, work roles, work role categories, competency areas).
    - Describe what changed in components v1.0.0 to v2.2.0, including the move of intelligence and effects roles to the DoD framework.
    - Use NICE TKS statements to build a gap analysis for a target role.
  practice:
    - Download the v2.2.0 components spreadsheet and filter to the OT Cybersecurity Engineering work role; mark each Knowledge and Skill statement as have, partly or gap.
    - Pick two competency areas (for example OT Security and Cryptography) and list three pieces of evidence you could show for each.
  check:
    - What are the five work role categories, and how many work roles are in each?
    - Which work role was added in v2.0.0 that matters most for cyber-physical work?
  next: ["/bodies-of-knowledge/dod-8140-and-workforce.md", "/bodies-of-knowledge/sfia.md", "/career/cyber-career-paths.md"]
---

# Summary

The NICE Framework is the US government's common language for describing cyber security work. The base document is **NIST SP 800-181 Rev. 1** (November 2020), but the actual content (the **components**: work roles, competency areas and Task, Knowledge and Skill statements) is maintained separately and updated more often.[^nice-current] NICE stands for the National Initiative for Cybersecurity Education, run by NIST; CISA hosts the browsable version on its NICCS site.[^nice-niccs]

It describes **work**, not people or job titles. NICCS states plainly that work roles are not job titles.[^nice-niccs] That makes it good for building role descriptions, training plans and self-assessments, and weak at describing seniority (see [SFIA](/bodies-of-knowledge/sfia.md) for that).

# Building blocks

| Block | What it is |
| --- | --- |
| Task (T) statements | Things the work involves doing |
| Knowledge (K) statements | Things you need to know |
| Skill (S) statements | Things you need to be able to do |
| Work roles | Groupings of TKS statements that make up a type of cyber work |
| Work role categories | Top-level groupings of work roles |
| Competency areas | Clusters of related Knowledge and Skill statements tied to performance in a domain |

Competency areas were described in NISTIR 8355 (June 2023) and first added to the components, as names and descriptions, in v1.0.0.[^nice-current][^nice-changelog]

## Work role categories (v2.2.0)

The NICCS listing (last published 14 July 2026) shows 42 work roles:[^nice-niccs]

| Category | Code | Work roles |
| --- | --- | --- |
| Oversight and Governance | OG | 17 |
| Design and Development | DD | 9 |
| Implementation and Operation | IO | 7 |
| Protection and Defense | PD | 7 |
| Investigation | IN | 2 |

## Competency areas (11)

Access Controls; Artificial Intelligence (AI) Security; Asset Management; Cloud Security; Communications Security; Cryptography; Cyber Resiliency; DevSecOps; Operating Systems (OS) Security; Operational Technology (OT) Security; Supply Chain Security.[^nice-ca]

# The 2024 to 2026 component updates

| Version | Date | Main changes |
| --- | --- | --- |
| v1.0.0 | 5 March 2024 | First major revision since 2017; aligned to SP 800-181r1 and the TKS authoring guide. Added competency areas. Deprecated Systems Developer, added Insider Threat Analysis. Revised most TKS statements. |
| v2.0.0 | 5 March 2025 | Removed the Cyberspace Effects and Cyberspace Intelligence categories, which now live in the DoD Cyber Workforce Framework. Added **Operational Technology (OT) Cybersecurity Engineering**. Updated Cyber Resiliency competency area. |
| v2.1.0 | 3 December 2025 | Revised the Cybercrime Investigation work role. Updated the AI Security competency area. |
| v2.2.0 | 28 April 2026 | Added the **Cybersecurity Supply Chain Risk Management (C-SCRM)** work role. Updated Cryptography and DevSecOps competency areas. |

Source: NIST change log.[^nice-changelog] (NIST's "current versions" page shows the v2.2.0 date as 28 April 2025, which looks like a typo given the change log and the 2026 file paths.[^nice-current])

The practical effect of v2.0.0: purely offensive operations and intelligence work is no longer in NICE. If you want a US framework description of offensive cyber operations, look at the DCWF (see [DoD 8140](/bodies-of-knowledge/dod-8140-and-workforce.md)). Penetration testing as an assurance activity is still covered inside NICE through roles such as vulnerability analysis; check exact role names in the current spreadsheet.

# How to use it for career planning

1. **Pick two or three target work roles.** For a broad cyber expert with an OT strand, sensible picks are OT Cybersecurity Engineering, a vulnerability analysis role, and a security architecture role.
2. **Download the components** (XLSX or JSON from NIST) rather than reading role pages one at a time.
3. **Self-assess against every K and S statement** for those roles: have, partly, gap. Tasks tell you what employers will expect you to do; use them to design lab exercises.
4. **Use competency areas as a cross-check.** OT Security, Cryptography, Cloud Security and AI Security cut across roles and are good headings for a portfolio.
5. **Translate for ANZ.** NZ and AU employers rarely ask for NICE by name. Convert the result into SFIA skill codes and levels for job applications (see [comparison](/bodies-of-knowledge/comparison.md)).

# What it means in NZ/AU

NICE has no formal status in NZ or Australia. It still matters here for two reasons: its sister framework, the DCWF, drives the US DoD 8140 regime and therefore global certification demand, and some ANZ schemes reference it (the Australian Computer Society's cyber microcredentials say they align to both SFIA and NICE; see [SFIA](/bodies-of-knowledge/sfia.md)).

# Related

- [Cyber security career paths](/career/cyber-career-paths.md), which already maps role families to NICE and SFIA
- [ECSF](/bodies-of-knowledge/ecsf.md), the EU's simpler role-profile alternative
- [Comparison of bodies of knowledge](/bodies-of-knowledge/comparison.md)

# Open questions

- The exact role count after v2.2.0 added C-SCRM: NICCS shows 42 in July 2026, which should include it, but the role list was not checked line by line.

[^nice-niccs]: NICCS, NICE Framework (Components v2.2.0)
[^nice-changelog]: NIST, NICE Framework history and change logs
[^nice-current]: NIST, NICE Framework current versions
[^nice-ca]: NICCS, NICE Framework competency areas
