---
type: Guide
title: Framework comparison and selection
description: Side-by-side comparison of the main cyber frameworks — purpose, audience, prescriptive vs outcome-based, when to pick which — and how Essential Eight, CIS IG1 and the NCSC NZ critical controls map to each other.
tags: [comparison, frameworks, mapping, selection]
sources:
  - id: nist-csf2
    resource: https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf
    title: The NIST Cybersecurity Framework (CSF) 2.0
    author: org:nist
    last_modified: "2024-02-26T00:00:00Z"
  - id: cis-e8-map
    resource: https://www.cisecurity.org/insights/white-papers/cis-controls-v8-1-mapping-to-asd-essential-eight
    title: CIS Controls v8.1 Mapping to ASD Essential Eight
    author: org:cis
    last_modified: "2025-03-17T00:00:00Z"
  - id: ibrs-cis-e8
    resource: https://ibrs.com.au/practices/cyber-risk/leverage-the-cis-critical-security-controls-framework-to-achieve-essential-8-compliance
    title: Leverage the CIS Critical Security Controls framework to achieve Essential 8 compliance
    author: org:ibrs
  - id: ncsc-nz-cc
    resource: https://www.ncsc.govt.nz/protect-your-organisation/summary/
    title: NCSC NZ Critical Controls
    author: org:ncsc-nz
    last_modified: "2026-10-10T00:00:00Z"
  - id: asd-e8
    resource: https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight
    title: ASD's Essential Eight
    author: org:asd-acsc
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-10-10T00:00:00Z"
lesson:
  level: foundation
  time: 45 min
  objectives:
    - Sort the main cyber frameworks into the five layers (governance, baseline, domain-specific, threat knowledge, assurance).
    - Say whether each framework is prescriptive or outcome-based and whether it is certifiable.
    - Choose a starting framework and a follow-on for a given situation, such as a small NZ business or a connected product.
    - Compare the Essential Eight, CIS IG1 and NCSC NZ critical controls theme by theme and name the gaps in each.
  practice:
    - Write a one-page framework stack for a connected access-control product, picking one primary framework per layer and stating how the others map to it.
    - Download the official CIS v8.1 to Essential Eight mapping and check it against the note's approximate mapping table, recording any differences.
  check:
    - Which themes does the Essential Eight deliberately leave out that the NCSC NZ list and CIS IG1 cover?
    - Why does an IG1-only CIS programme under-deliver on application control?
    - What does the note recommend instead of running several frameworks in parallel?
  next: ["/frameworks/nist-csf-2.md", "/frameworks/cis-controls.md", "/frameworks/iso-27001.md"]
---

# Summary

Frameworks answer different questions. Most organisations use several at once, layered:

- **Governance / outcomes** — what are we trying to achieve and who is accountable? ([NIST CSF](/frameworks/nist-csf-2.md), [ISO 27001](/frameworks/iso-27001.md), [ISO 31000](/frameworks/risk-management-frameworks.md))
- **Baseline controls** — what must we actually do? ([Essential Eight](/australia/essential-eight.md), [CIS Controls](/frameworks/cis-controls.md), [NCSC NZ critical controls](/new-zealand/ncsc-critical-controls.md), [ISM](/australia/ism.md), [NZISM](/new-zealand/nzism.md))
- **Domain-specific** — product, app, OT, AI, architecture ([IEC 62443](/frameworks/iec-62443.md), [OWASP](/frameworks/owasp.md), [SSDF](/frameworks/secure-software-development.md), [zero trust](/frameworks/zero-trust.md), [IoT standards](/frameworks/iot-device-standards.md))
- **Threat knowledge** — what do attackers actually do? ([MITRE ATT&CK](/frameworks/mitre-attack.md))
- **Assurance** — how do we prove it to others? ([SOC 2, ISO 27001 certification, IRAP](/frameworks/soc2-and-assurance.md))

# Comparison table

| Framework | Purpose | Main audience | Prescriptive or outcome-based | Certifiable? | NZ/AU status |
| --- | --- | --- | --- | --- | --- |
| **NIST CSF 2.0** | Common structure for a whole cyber programme | Execs, boards, programme leads | Outcome-based | No | Widely used voluntarily |
| **ISO/IEC 27001/27002** | Management system plus control catalogue | CISOs, compliance, auditors | Process prescriptive; controls risk-selected | **Yes** (JAS-ANZ accredited bodies) | Most requested in tenders |
| **CIS Controls v8.1** | Prioritised technical baseline | IT and security operations | Prescriptive | No (self-assess) | Common with MSPs, insurers |
| **ASD Essential Eight** | Eight mitigations against common intrusions, with maturity levels | Australian orgs, esp. government | Highly prescriptive | No (assessed; mandatory ML2 for many Commonwealth entities) | AU government baseline |
| **NCSC NZ critical controls** | Top-10 actions based on NZ incident data | NZ organisations of all sizes | Prescriptive, short | No | NZ baseline guidance |
| **ISM / NZISM** | Full government security control manuals | Government agencies and suppliers | Prescriptive (risk-based selection) | Assessed (IRAP in AU; C&A in NZ) | Government mandate |
| **MITRE ATT&CK** | Knowledge base of attacker behaviour | Threat intel, detection, red teams | Descriptive | No | Used in advisories |
| **OWASP (Top 10, ASVS, SAMM)** | Application security awareness, requirements, maturity | Developers, appsec, product | ASVS prescriptive; Top 10 awareness | No | Referenced in tenders/pen tests |
| **NIST SSDF / SLSA** | Secure software development and supply chain | Product and engineering leaders | Outcome-based (SSDF); levelled (SLSA) | No (US attestation) | Voluntary |
| **IEC 62443** | OT/IACS security for asset owners, integrators, product makers | OT engineers, product security | Prescriptive with security levels | **Yes** (ISASecure, IECEE) | Expected in critical infrastructure |
| **ETSI EN 303 645 / CRA / AU smart device rules** | Connected product baseline (law in UK/EU/AU) | Device makers | Prescriptive | Conformity assessment (CRA) | AU law since Mar 2026 |
| **Zero trust (800-207, CISA ZTMM)** | Architecture principles | Architects | Principles + maturity model | No | ASD Modern Defensible Architecture |
| **ISO 31000 / FAIR / NIST RMF** | Risk process and quantification | Risk managers, CISOs | Process | No (FAIR has personal certs) | ISO 31000 dominant |
| **SOC 2** | Third-party attestation of controls | Customers, auditors | Criteria-based | Report (not certificate) | Common for SaaS |

# When to pick which

| Situation | Start with | Then add |
| --- | --- | --- |
| Small NZ business with no security programme | NCSC NZ critical controls | CIS IG1 |
| Small/medium Australian business | Essential Eight ML1 | CIS IG1 for the gaps (logging, IR, awareness) |
| Need to explain cyber to a board | NIST CSF 2.0 (Govern + profiles) | ISO 31000 risk language |
| Customers demand certification | ISO 27001 (and/or SOC 2 for US buyers) | CIS/Essential Eight as the technical controls |
| Selling to Australian government | ISM + Essential Eight | IRAP assessment |
| Selling to NZ government | NZISM | ISO 27001, SOC 2 evidence |
| Building a connected product (e.g. access control) | IEC 62443-4-1/4-2 + SSDF | ETSI EN 303 645, CRA, OWASP ASVS, SBOM/SLSA |
| Building an LLM or agent feature | OWASP LLM + Agentic Top 10 | MITRE ATLAS, SSDF 800-218A |
| Building a detection capability | MITRE ATT&CK | D3FEND, CIS Control 8/13 |

# How the baselines map: Essential Eight vs CIS IG1 vs NCSC NZ

The NCSC NZ list is reviewed annually against NZ incidents;[^ncsc-nz-cc] the Essential Eight is ASD's prioritised mitigation set with four maturity levels (0–3);[^asd-e8] CIS IG1 is "essential cyber hygiene". CIS has published an official v8.1 to Essential Eight mapping.[^cis-e8-map] The table below is my own approximate mapping for learning purposes; check the official CIS mapping before relying on it.

| Theme | Essential Eight strategy | NCSC NZ critical control | CIS v8.1 (IG1 control) |
| --- | --- | --- | --- |
| Patching | Patch applications; Patch operating systems | Patch your software and systems | 7 Continuous Vulnerability Management |
| MFA | Multi-factor authentication | Implement multi-factor authentication and verification | 6 Access Control Management |
| Passwords | — (covered by ISM) | Provide and use a password manager | 5 Account Management |
| Logging | — (not in E8) | Centralised logging | 8 Audit Log Management |
| Awareness | — (not in E8) | Build security awareness | 14 Security Awareness and Skills Training |
| Asset inventory | — (implied) | Asset lifecycle management | 1 Enterprise Assets; 2 Software Assets |
| Backups | Regular backups | Implement and test backups | 11 Data Recovery |
| Application control | Application control | Implement application control | 2 Software Assets (allow-listing is IG2/IG3 in CIS) |
| Least privilege | Restrict administrative privileges | Enforce the principle of least privilege | 5, 6 Account and Access Control |
| Network segmentation | — (not in E8) | Implement network segmentation and separation | 12 Network Infrastructure (mostly IG2) |
| Hardening | Configure Microsoft Office macro settings; User application hardening | (macro settings were on earlier NCSC/CERT NZ lists) | 4 Secure Configuration; 9 Email and Browser Protections |
| Incident response | — (not in E8) | — | 17 Incident Response Management |

Observations:

- **Essential Eight is narrower and deeper**: eight mitigations, each with detailed maturity requirements. It deliberately leaves out logging, awareness, asset management and incident response.[^ibrs-cis-e8]
- **NCSC NZ is broader and shallower**: ten plain-language actions, no maturity levels, updated yearly.[^ncsc-nz-cc]
- **CIS IG1 covers both** and adds incident response and service provider management; it is the best bridge between them.
- **Application control** is a top priority in both the Essential Eight and the NCSC list, but CIS places full allow-listing in IG2, so an IG1-only programme under-delivers on it.

# How the big frameworks map

- **CSF 2.0 → everything**: NIST's Informative References map CSF subcategories to CIS, ISO 27001, SP 800-53 and others.[^nist-csf2] Use CSF as the "spine" and hang other frameworks off it.
- **ISO 27002 ↔ CIS**: CIS publishes mappings; most CIS safeguards fit within the 8.x technological controls.
- **SSDF ↔ IEC 62443-4-1 ↔ OWASP SAMM ↔ CRA**: heavy overlap for secure development; SSDF references 62443-4-1 and SAMM directly.
- **ATT&CK ↔ controls**: the Center for Threat-Informed Defense's Mappings Explorer links ATT&CK techniques to NIST 800-53, CIS and cloud controls.

# How to use this note

1. Decide which **layer** you're solving for (governance, baseline, domain, threat, assurance).
2. Pick **one** framework per layer as primary; map the others to it rather than running them in parallel.
3. Keep a single control set with tags for each framework you need to report against. That is how mature teams avoid doing three audits' worth of separate work.

# Related

- [NIST CSF 2.0](/frameworks/nist-csf-2.md)
- [ISO/IEC 27001](/frameworks/iso-27001.md)
- [CIS Controls](/frameworks/cis-controls.md)
- [Essential Eight](/australia/essential-eight.md)
- [NCSC NZ critical controls](/new-zealand/ncsc-critical-controls.md)
- [ISM](/australia/ism.md)
- [NZISM](/new-zealand/nzism.md)

# Open questions

- Download and check the official CIS v8.1 → Essential Eight mapping against the table above.
- Does NCSC NZ publish its own mapping of the critical controls to the NZISM or Essential Eight?

[^nist-csf2]: The NIST Cybersecurity Framework (CSF) 2.0
[^cis-e8-map]: CIS Controls v8.1 Mapping to ASD Essential Eight
[^ibrs-cis-e8]: Leverage the CIS Critical Security Controls framework to achieve Essential 8 compliance
[^ncsc-nz-cc]: NCSC NZ Critical Controls
[^asd-e8]: ASD's Essential Eight
