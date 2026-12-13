---
type: Resource List
title: ASD guidance library (curated)
description: The ASD/ACSC publications most worth reading for a security practitioner and pen tester - frameworks, Secure by Design, logging, edge devices, OT, AI and agentic AI (including 2026 guidance on agent harnesses), hardening and post-quantum - with dates and what each is for.
resource: https://www.cyber.gov.au/about-us/view-all-content/publications
tags: [australia, guidance, reading-list, secure-by-design, ot, ai, agentic-ai, logging, penetration-testing]
sources:
  - id: acsc-pubs
    resource: https://www.cyber.gov.au/about-us/view-all-content/publications
    title: ASD's ACSC publications listing
    author: org:asd
  - id: asd-pages-2026
    resource: https://web.archive.org/web/2026/https://www.cyber.gov.au/business-government/
    title: ASD cyber.gov.au business and government guidance pages (dates read from Wayback Machine snapshots, 2026)
    author: org:asd
  - id: strategies-mitigate
    resource: https://www.cyber.gov.au/business-government/asds-cyber-security-frameworks/mitigating-cyber-security-incidents/strategies-to-mitigate-cybersecurity-incidents
    title: Strategies to mitigate cyber security incidents
    author: org:asd
    last_modified: "2017-02-01T00:00:00Z"
  - id: agentic-harness
    resource: https://www.cyber.gov.au/business-government/secure-design/artificial-intelligence/agentic-ai-harnesses
    title: Agentic AI harnesses
    author: org:asd
    last_modified: "2026-09-11T00:00:00Z"
  - id: agentic-adoption
    resource: https://www.cyber.gov.au/business-government/secure-design/artificial-intelligence/careful-adoption-of-agentic-ai-services
    title: Careful adoption of agentic AI services
    author: org:asd
    last_modified: "2026-05-01T00:00:00Z"
  - id: ai-cyber-defence
    resource: https://www.cyber.gov.au/business-government/secure-design/artificial-intelligence/opportunities-for-ai-in-cyber-defence
    title: Opportunities for AI in cyber defence
    author: org:asd
    last_modified: "2026-08-12T00:00:00Z"
  - id: e8apg
    resource: https://www.cyber.gov.au/business-government/asds-cyber-security-frameworks/essential-eight/essential-eight-assessment-process-guide
    title: Essential Eight Assessment Process Guide
    author: org:asd
    last_modified: "2024-10-02T00:00:00Z"
  - id: pqc-planning
    resource: https://www.cyber.gov.au/business-government/secure-design/quantum/planning-for-post-quantum-cryptography
    title: Planning for post-quantum cryptography
    author: org:asd
    last_modified: "2025-09-22T00:00:00Z"
  - id: gateway-pkg
    resource: https://www.cyber.gov.au/business-government/asds-cyber-security-frameworks/gateway-security-guidance-package/gateway-security-guidance-package-overview
    title: Gateway security guidance package overview
    author: org:asd
  - id: actr-factsheet
    resource: https://www.cyber.gov.au/sites/default/files/2025-10/Annual%20Cyber%20Threat%20Report%202024-25%20factsheet%20for%20businesses%20and%20organisations.pdf
    title: Annual Cyber Threat Report 2024-25 factsheet for businesses and organisations
    author: org:asd
    last_modified: "2025-10-14T00:00:00Z"
  - id: e8-consult
    resource: https://www.cyber.gov.au/about-us/view-all-content/news/consultation-on-evolution-of-essential-eight
    title: Consultation on evolution of Essential Eight
    author: org:asd
    last_modified: "2026-06-15T00:00:00Z"
  - id: ism-oscal
    resource: https://github.com/AustralianCyberSecurityCentre/ism-oscal/releases
    title: ISM OSCAL releases
    author: org:asd
generated: { by: claude-code/claude-opus-5-5, at: "2026-10-10T06:00:00Z" }
status: stable
stale_after: "2027-10-10T00:00:00Z"
lesson:
  level: foundation
  time: 60 min
  objectives:
    - Name the five publications in the "Frameworks (read first)" group and say what each is for.
    - Pick the ASD guidance to read before an external edge-device test, an OT test and an agentic AI tool build.
    - Explain ASD's view of the AI "harness" and why it says most high-impact risk sits there.
    - Describe how event-logging guidance turns a pen test report into detection advice.
  practice:
    - "Summarise the Essential Eight Assessment Process Guide or the edge device practitioner guide in one page: purpose, audience, and the checks a tester could lift from it."
    - "Build a personal reading plan from this list: order eight publications for a NZ-based practitioner, with a one-line reason for each."
    - Draft a checklist that maps the agentic AI risk categories in "Careful adoption of agentic AI services" to the ISM agentic AI controls named in this note.
  check:
    - Why does this note read publication dates from Wayback Machine snapshots?
    - Which ASD publication is the longer ranked list the Essential Eight was drawn from, and when was it last updated?
    - What are the 2026, 2028 and 2030 post-quantum milestones referenced here?
  next: ["/australia/essential-eight.md", "/australia/ism.md", "/new-zealand/nz-guidance-library.md"]
---

# Summary

ASD's ACSC publishes a large library of guidance, much of it co-sealed with Five Eyes partners (CISA, NSA, FBI, NCSC-UK, CCCS, NCSC-NZ) and others. This is a curated short list: what to read first, and why it matters to a security practitioner and penetration tester.

Dates below are ASD's "first published / last updated" dates, read from 2026 Wayback Machine snapshots of each page because cyber.gov.au blocks most automated access.[^asd-pages-2026] Paths are under `cyber.gov.au/business-government/`. ASD restructures its site from time to time, so if a link breaks, search the publications listing by title.[^acsc-pubs]

# Frameworks (read first)

| Publication | Date | Why read it |
| --- | --- | --- |
| [Essential Eight Maturity Model](/australia/essential-eight.md) and the Essentials consultation | Nov 2023; consultation June–July 2026[^e8-consult] | The baseline every AU organisation quotes |
| *Essential Eight Assessment Process Guide* | Nov 2022, updated Oct 2024[^e8apg] | How assessors grade evidence and test controls; the closest thing to an ASD test plan |
| [Information Security Manual](/australia/ism.md) | Quarterly; OSCAL on GitHub[^ism-oscal] | The full control catalogue |
| *Strategies to mitigate cyber security incidents* (`asds-cyber-security-frameworks/mitigating-cyber-security-incidents/`) | 2010, updated Feb 2017[^strategies-mitigate] | The longer ranked list the Essential Eight was drawn from. Old but still referenced |
| Annual Cyber Threat Report | Each October/November[^actr-factsheet] | Current threat picture and stats; see [ASD Annual Cyber Threat Report](/threats/asd-annual-cyber-threat-report.md) |

# Secure by Design and architecture (`secure-design/secure-by-design/`)

| Publication | Date | Why read it |
| --- | --- | --- |
| *Shifting the balance of cybersecurity risk: principles and approaches for Secure by Design software* (joint) | Apr 2023, updated Oct 2023[^asd-pages-2026] | The core vendor-responsibility argument: memory safety, secure defaults, no default passwords, transparency |
| *Secure by Design foundations* | Oct 2023, updated Jul 2024[^asd-pages-2026] | ASD's own framing of Secure by Design |
| *Choosing secure and verifiable technologies* (ASD-led) | May 2024, updated Dec 2024[^asd-pages-2026] | What buyers are told to ask vendors. Useful as a list of what to check in a product assessment |
| *Foundations for modern defensible architecture* (series) | Feb 2025, updated Oct 2025[^asd-pages-2026] | ASD's target architecture (zero-trust ideas, centralised identity, segmentation). A good yardstick for architecture review findings |
| *The case for memory safe roadmaps*, *Managing cryptographic keys and secrets*, *Safe software deployment* | Various[^asd-pages-2026] | Shorter, targeted pieces |

# Logging and detection (`detecting-responding-to-threats/event-logging/`)

| Publication | Date | Why read it |
| --- | --- | --- |
| *Best practices for event logging and threat detection* (ASD-led, joint) | Aug 2024[^asd-pages-2026] | What good logging looks like. Tells a tester which actions the blue team should see |
| *Implementing SIEM and SOAR platforms* (executive and practitioner guidance, plus *Priority logs for SIEM ingestion*) | May 2025[^asd-pages-2026] | Which logs to prioritise; useful for purple-team work |
| *Windows event logging and forwarding* | Ongoing[^asd-pages-2026] | Practical Windows logging baseline |
| *Identifying and mitigating living off the land techniques* (joint) | 2024 (date not re-checked) | How state actors (e.g. Volt Typhoon) hide in normal admin tools; the techniques a realistic red team should emulate |

# Edge devices and OT

| Publication | Date | Why read it |
| --- | --- | --- |
| Edge device series: *Security considerations for edge devices*, *Mitigation strategies for edge devices* (executive and practitioner), *Digital forensics and protective monitoring specifications for producers of network devices* (`protecting-devices-systems/hardening-systems-applications/network-hardening/securing-edge-devices/`) | Feb 2025[^asd-pages-2026] | Firewalls, VPNs and routers are a prime initial access route; the practitioner guide is a checklist for external testing |
| *Principles of operational technology cyber security* (ASD-led, joint) | Oct 2024[^asd-pages-2026] | Six principles for OT decisions, starting with safety. Read before any OT test |
| *Secure by Demand: priority considerations for OT owners and operators* (joint) | Jan 2025[^asd-pages-2026] | What OT buyers should demand from vendors |
| *Principles for the secure integration of AI in operational technology* (joint) | Dec 2025[^asd-pages-2026] | For owners adding AI to OT |
| *Foundations for OT cybersecurity: asset inventory guidance*, *Creating and maintaining a definitive view of your OT architecture*, *Secure connectivity principles for OT* (`secure-design/operational-technology-environments/`) | Various[^asd-pages-2026] | Asset inventory and architecture, the first things to ask for when scoping an OT test |

# AI and agentic AI (`secure-design/artificial-intelligence/`)

| Publication | Date | Why read it |
| --- | --- | --- |
| *Agentic AI harnesses* | **Sep 2026**[^agentic-harness] | Explains the "harness" (the software layer that connects an LLM to data, tools and systems) and why most high-impact risk sits there, not in the model. "No harness is inherently secure." Essential reading for building an agentic pen-testing tool |
| *Careful adoption of agentic AI services* (joint with CISA, NSA, Cyber Centre, NCSC-NZ, NCSC-UK) | **May 2026**[^agentic-adoption] | Agentic AI risk categories (privilege, design and configuration, behavioural, structural, accountability) and controls. Recommends red teaming and penetration testing "specifically targeting agentic behaviours" |
| *Opportunities for AI in cyber defence* (co-sealed by Cyber Centre, NCSC-NZ, NCSC-UK) | May 2026, updated Aug 2026[^ai-cyber-defence] | How defenders can use AI safely, including a worked red team scenario of AI-driven attack path analysis and the risks of giving the model broad permissions |
| *Defending against AI-enabled cyber attacks* | 2026 (date not captured)[^asd-pages-2026] | What changes when attackers use AI |
| *Engaging with artificial intelligence* (ASD-led, joint) | Jan 2024[^asd-pages-2026] | Plain-English AI risk primer |
| *Deploying AI systems securely* (joint) | Apr 2024[^asd-pages-2026] | Practical controls for running AI systems |
| *AI data security* (joint) | May 2025[^asd-pages-2026] | Training data provenance, poisoning, data supply chain |
| *AI and machine learning supply chain risks and mitigations*, *Guidelines for secure AI system development* | Various[^asd-pages-2026] | Supply chain and development lifecycle |

The ISM's September 2026 agentic AI controls (unique agent identity, agent register, least agency, untrusted retrieved content, full tool-call logging) turn much of this guidance into checkable controls. See [ISM](/australia/ism.md).

# Hardening, email and infrastructure

| Publication | Date | Why read it |
| --- | --- | --- |
| *Hardening Microsoft Windows 11 workstations* (also Windows 10, Microsoft 365, Office) (`protecting-devices-systems/hardening-systems-applications/system-hardening/`) | Win 11 guide updated Jan 2026[^asd-pages-2026] | The baselines Australian organisations apply; a good source of configuration checks |
| *Malicious email mitigation strategies* and *How to combat fake emails* (SPF, DKIM, DMARC) | Date not re-checked | Email authentication basics |
| Gateway security guidance package[^gateway-pkg] | Date not re-checked | How government designs internet gateways; the PSPF Gateway Security Standard draws on it |
| Cloud security guidance and cloud assessment and authorisation guidance | Date not re-checked | How government assesses cloud services; links to [IRAP](/australia/irap.md) |
| *Planning for post-quantum cryptography* | Jul 2022, updated Sep 2025[^pqc-planning] | The 2030 target and 2026/2028 milestones; see [Post-quantum cryptography](/practices/post-quantum-cryptography.md) |

# For small business and people

| Publication | Why read it |
| --- | --- |
| Small business cyber security guide | Plain-English baseline |
| Personal cyber security guides (first steps, next steps, expert) | Personal hygiene; see [Personal cyber hygiene](/career/personal-cyber-hygiene.md) |
| Ransomware Playbook (Home Affairs, Horizon 1) | Response steps and reporting obligations |

# How a pen tester should use this list

1. Read the **E8 Assessment Process Guide** and the **edge device practitioner guide** first; they are the most directly testable.
2. Use the **event logging** guidance to check, after a test, whether the client could have seen what you did. That turns a pen test into detection advice.
3. Before building or using an agentic testing tool, read **Agentic AI harnesses** and **Careful adoption of agentic AI services**, and check the design against ISM-2133 to ISM-2159. See [Agentic pen-test agent](/offensive-security/agentic-pentest-agent.md).
4. Re-check this list every six months; ASD publishes new joint guidance most months.

# Related

- [ASD and ACSC](/australia/asd-acsc.md)
- [Essential Eight](/australia/essential-eight.md)
- [Information Security Manual](/australia/ism.md)
- [AI security](/practices/ai-security.md)
- [Logging and detection](/practices/logging-and-detection.md)
- [IoT device standards](/frameworks/iot-device-standards.md)

# Open questions

- Dates for *Living off the land*, the email guidance, gateway and cloud packages, and *Defending against AI-enabled cyber attacks* were not re-checked.

[^acsc-pubs]: ASD's ACSC publications listing
[^asd-pages-2026]: ASD cyber.gov.au guidance pages, first published and last updated dates read from Wayback Machine snapshots taken during 2026
[^strategies-mitigate]: Strategies to mitigate cyber security incidents, first published 18 February 2010, last updated 1 February 2017
[^agentic-harness]: Agentic AI harnesses, ASD, 11 September 2026 (read via Wayback Machine snapshot)
[^agentic-adoption]: Careful adoption of agentic AI services, ASD and partners, 1 May 2026 (read via Wayback Machine snapshot)
[^ai-cyber-defence]: Opportunities for AI in cyber defence, ASD, first published 27 May 2026, last updated 12 August 2026 (read via Wayback Machine snapshot)
[^e8apg]: Essential Eight Assessment Process Guide, first published 24 November 2022, last updated 2 October 2024
[^pqc-planning]: Planning for post-quantum cryptography, first published 6 July 2022, last updated 22 September 2025
[^gateway-pkg]: Gateway security guidance package overview
[^actr-factsheet]: Annual Cyber Threat Report 2024-25 factsheet for businesses and organisations
[^e8-consult]: Consultation on evolution of Essential Eight
[^ism-oscal]: ISM OSCAL releases
