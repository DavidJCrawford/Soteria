---
type: Standard
title: Pen testing methodologies and standards
description: PTES, the OWASP testing guides (WSTG, MASTG), OSSTMM, NIST SP 800-115, MITRE ATT&CK as a coverage map and the Cyber Kill Chain, and when to use which.
tags: [offensive-security, methodology, ptes, owasp, nist, mitre]
sources:
  - id: ptes
    resource: http://www.pentest-standard.org/index.php/Main_Page
    title: Penetration Testing Execution Standard (PTES)
    author: org:pentest-standard
  - id: ptes-tech
    resource: http://www.pentest-standard.org/index.php/PTES_Technical_Guidelines
    title: PTES Technical Guidelines
    author: org:pentest-standard
  - id: owasp-wstg
    resource: https://owasp.org/www-project-web-security-testing-guide/
    title: OWASP Web Security Testing Guide (WSTG)
    author: org:owasp
  - id: owasp-mastg
    resource: https://mas.owasp.org/MASTG/
    title: OWASP Mobile Application Security Testing Guide (MASTG)
    author: org:owasp
  - id: osstmm
    resource: https://www.isecom.org/OSSTMM.3.pdf
    title: "OSSTMM 3: The Open Source Security Testing Methodology Manual"
    author: org:isecom
  - id: nist-800-115
    resource: https://csrc.nist.gov/pubs/sp/800/115/final
    title: "NIST SP 800-115: Technical Guide to Information Security Testing and Assessment"
    author: org:nist
    last_modified: "2008-09-30T00:00:00Z"
  - id: attack
    resource: https://attack.mitre.org/
    title: MITRE ATT&CK
    author: org:mitre
  - id: kill-chain
    resource: https://www.lockheedmartin.com/en-us/capabilities/cyber/cyber-kill-chain.html
    title: Lockheed Martin Cyber Kill Chain
    author: org:lockheed-martin
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2028-10-10T00:00:00Z"
lesson:
  level: foundation
  time: 40 min
  objectives:
    - Compare PTES, OSSTMM, NIST SP 800-115 and the OWASP testing guides and say when each fits.
    - Explain how MITRE ATT&CK is used as a coverage map rather than a methodology.
    - Place the Cyber Kill Chain stages in order.
  practice:
    - Map the phases of one engagement to PTES and to NIST SP 800-115 side by side.
    - Take a retired training box you have notes on and tag each step with its ATT&CK technique ID.
  check:
    - Which standard is the best fit for a web-application test?
    - What does ATT&CK give you that a linear methodology does not?
  next: [/frameworks/mitre-attack.md, /offensive-security/reconnaissance-and-osint.md]
---

# Summary

There is no single standard everyone follows. In practice a tester mixes a **process standard** (how to run the engagement), one or more **technical testing guides** (what to check for a given target), and an **adversary model** (how real attacks are structured) to scope detection. Knowing which does which keeps a report defensible.

# The process standards

## PTES — Penetration Testing Execution Standard

The common vocabulary for how an engagement runs. Seven phases: pre-engagement interactions, intelligence gathering, threat modelling, vulnerability analysis, exploitation, post-exploitation, and reporting.[^ptes] Its separate Technical Guidelines give concrete tool and technique detail per phase.[^ptes-tech] PTES is a little dated (last substantial work was mid-2010s) but the structure is still the reference most reports map to. **Use it** to structure the whole engagement and the report.

## NIST SP 800-115 — Technical Guide to Information Security Testing and Assessment

The US government's assessment methodology (2008). Four phases: Planning, Discovery, Attack, Reporting, with a loop from Attack back to Discovery.[^nist-800-115] It is broader than pen testing (it covers review techniques, target identification, and vulnerability validation) and is the citation of choice when a client wants a recognised, neutral reference. Dated in its tool examples but sound in structure. **Use it** when you need an authoritative, vendor-neutral process to point to.

## OSSTMM — Open Source Security Testing Methodology Manual

ISECOM's methodology (v3, 2010). It is rigorous and metric-driven, introducing the **RAV** (Risk Assessment Value) to score the "attack surface" quantitatively, and covers more than digital security (human, physical, wireless, telecoms, data networks).[^osstmm] Steeper to learn and less commonly demanded commercially. **Use it** when a client wants repeatable, measurable coverage scores rather than a narrative.

# The technical testing guides (OWASP)

OWASP guides are the *checklists of what to test*, not how to run the job. They pair with a process standard.

- **WSTG — Web Security Testing Guide.** The reference for web app testing: a numbered catalogue of tests across information gathering, configuration, identity, authentication, authorisation, session management, input validation, error handling, cryptography, business logic, and client-side.[^owasp-wstg] See [Web app pen testing](/offensive-security/web-app-pentesting.md).
- **MASTG / MASVS — Mobile Application Security Testing Guide and Verification Standard.** MASTG is the how-to for Android and iOS testing; MASVS is the requirements standard it verifies against.[^owasp-mastg]
- **OWASP Testing Guides more broadly** — the family also includes the API Security Project (see [Web app pen testing](/offensive-security/web-app-pentesting.md)) and the firmware/IoT testing material. The **OWASP Top 10** lists (web, API, LLM) are *awareness* documents, not testing methodologies; treat them as a lens over the WSTG, not a substitute for it. See [OWASP](/frameworks/owasp.md).

# The adversary models

These describe how real intrusions are shaped. You use them to *scope what to emulate* and to *map coverage for defenders*, not to run the engagement.

## MITRE ATT&CK — the coverage map

A knowledge base of real attacker tactics and techniques, by tactic (Initial Access, Execution, Persistence, Privilege Escalation, Defense Evasion, Credential Access, Discovery, Lateral Movement, Collection, Command and Control, Exfiltration, Impact).[^attack] For offensive work it serves three jobs:

1. **Scoping an adversary emulation** — pick a threat group that targets the client's sector and emulate only its techniques.
2. **Tagging findings** — map each action to an ATT&CK technique ID so the blue team can check detection coverage.
3. **Purple teaming** — the shared language for "did you see this technique?".

ATT&CK moves fast (v19, April 2026, split Defense Evasion into Stealth and Defense Impairment). The full detail, including the ICS matrix relevant to access-control and building systems, lives in [MITRE ATT&CK and D3FEND](/frameworks/mitre-attack.md).

## The Cyber Kill Chain

Lockheed Martin's seven-stage model of an intrusion: reconnaissance, weaponisation, delivery, exploitation, installation, command and control, actions on objectives.[^kill-chain] Older and more linear than ATT&CK (real attacks loop and skip stages), but a clean way to explain an attack narrative to executives and to reason about where a defence could break the chain. **Use it** for storytelling and executive framing; use ATT&CK for technical mapping.

# Choosing between them

| Need | Reach for |
| --- | --- |
| Structure the whole engagement and report | PTES |
| A neutral, citable government process | NIST SP 800-115 |
| Measurable, repeatable coverage scores | OSSTMM |
| What to test on a web app / API / mobile app | OWASP WSTG / API project / MASTG |
| Emulate a specific real-world adversary | MITRE ATT&CK (pick a group) |
| Map findings to detection gaps | MITRE ATT&CK + D3FEND |
| Explain an attack to leadership | Cyber Kill Chain narrative |

Most real engagements: PTES for the frame, the relevant OWASP guide for the technical checklist, ATT&CK to tag everything, and a Kill Chain diagram in the executive summary.

# What it means in NZ/AU

None of these has legal status in NZ or Australia, but ATT&CK is the default language in ASD and NCSC NZ advisories, and a client asking for "an OWASP-aligned web test mapped to ATT&CK" is making a normal, well-understood request. See [MITRE ATT&CK](/frameworks/mitre-attack.md) and [Legal and authorisation in ANZ](/offensive-security/legal-and-authorisation-anz.md).

# Related

- [Pen testing fundamentals](/offensive-security/pentest-fundamentals.md)
- [Web app pen testing](/offensive-security/web-app-pentesting.md)
- [MITRE ATT&CK and D3FEND](/frameworks/mitre-attack.md)
- [OWASP](/frameworks/owasp.md)
- [Reporting and remediation](/offensive-security/reporting-and-remediation.md)

[^ptes]: Penetration Testing Execution Standard (PTES)
[^ptes-tech]: PTES Technical Guidelines
[^owasp-wstg]: OWASP Web Security Testing Guide
[^owasp-mastg]: OWASP Mobile Application Security Testing Guide
[^osstmm]: OSSTMM 3
[^nist-800-115]: NIST SP 800-115
[^attack]: MITRE ATT&CK
[^kill-chain]: Lockheed Martin Cyber Kill Chain
