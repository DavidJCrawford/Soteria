---
type: Standard
title: NIST SP 800 series and FIPS that matter
description: A map of the NIST Special Publications and FIPS a practitioner should know (risk, controls, incident response, identity, OT, sanitisation, testing, engineering, supply chain, CUI, zero trust, secure development, crypto), with the current revision and date of each as at December 2026.
resource: https://csrc.nist.gov/publications/sp800
tags: [standards, nist, us, controls, risk, identity, ot, cryptography]
sources:
  - id: csrc-sp800
    resource: https://csrc.nist.gov/publications/sp800
    title: NIST CSRC SP 800 publication listing
    author: org:nist
  - id: sp800-53
    resource: https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final
    title: "SP 800-53 Rev. 5 (Release 5.2.0, 27 August 2025)"
    author: org:nist
    last_modified: "2025-08-27T00:00:00Z"
  - id: sp800-61
    resource: https://csrc.nist.gov/pubs/sp/800/61/r3/final
    title: "SP 800-61 Rev. 3: Incident Response Recommendations and Considerations for Cybersecurity Risk Management"
    author: org:nist
    last_modified: "2025-04-03T00:00:00Z"
  - id: sp800-63
    resource: https://csrc.nist.gov/pubs/sp/800/63/4/final
    title: "SP 800-63-4: Digital Identity Guidelines"
    author: org:nist
    last_modified: "2025-07-31T00:00:00Z"
  - id: sp800-82r3
    resource: https://csrc.nist.gov/pubs/sp/800/82/r3/final
    title: "SP 800-82 Rev. 3: Guide to Operational Technology (OT) Security"
    author: org:nist
    last_modified: "2023-09-28T00:00:00Z"
  - id: sp800-82r4
    resource: https://csrc.nist.gov/pubs/sp/800/82/r4/ipd
    title: "SP 800-82 Rev. 4 (Initial Public Draft): Guide to Operational Technology (OT) Security"
    author: org:nist
    last_modified: "2026-09-21T00:00:00Z"
  - id: sp800-88
    resource: https://csrc.nist.gov/pubs/sp/800/88/r2/final
    title: "SP 800-88 Rev. 2: Guidelines for Media Sanitization"
    author: org:nist
    last_modified: "2025-09-26T00:00:00Z"
  - id: sp800-171
    resource: https://csrc.nist.gov/pubs/sp/800/171/r3/final
    title: "SP 800-171 Rev. 3: Protecting Controlled Unclassified Information in Nonfederal Systems and Organizations"
    author: org:nist
    last_modified: "2024-05-14T00:00:00Z"
  - id: sp800-218
    resource: https://csrc.nist.gov/pubs/sp/800/218/final
    title: "SP 800-218: Secure Software Development Framework (SSDF) Version 1.1"
    author: org:nist
    last_modified: "2022-02-03T00:00:00Z"
  - id: sp800-218r1
    resource: https://csrc.nist.gov/pubs/sp/800/218/r1/ipd
    title: "SP 800-218 Rev. 1 (Initial Public Draft): SSDF Version 1.2"
    author: org:nist
    last_modified: "2025-12-17T00:00:00Z"
  - id: fips-list
    resource: https://csrc.nist.gov/publications/fips
    title: NIST CSRC FIPS publication listing
    author: org:nist
  - id: ir-8547
    resource: https://csrc.nist.gov/pubs/ir/8547/final
    title: "NIST IR 8547: Transition to Post-Quantum Cryptography Standards (final)"
    author: org:nist
    last_modified: "2026-10-27T00:00:00Z"
  - id: cmvp
    resource: https://csrc.nist.gov/projects/cryptographic-module-validation-program
    title: Cryptographic Module Validation Program
    author: org:nist
    last_modified: "2026-12-04T00:00:00Z"
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-12-13T00:00:00Z"
lesson:
  level: practitioner
  time: 45 min
  objectives:
    - Name the core NIST risk and control documents (800-30, 800-37, 800-39, 800-53, 53A, 53B) and how they fit together.
    - Give the current revision and year of 800-53, 800-61, 800-63, 800-82 and 800-171.
    - Explain what FIPS 199, 200 and 140-3 do.
  practice:
    - Pick three SP 800-53 controls relevant to a building access control server and find their assessment procedures in SP 800-53A.
    - Read the SP 800-82 Rev. 4 draft's list of new sectors and note which apply to building automation and physical security systems.
  check:
    - What did SP 800-53 Release 5.2.0 add, and why?
    - Which SP is still the 2008 original and covers technical security testing?
  next: ["/standards/crypto-standards.md", "/standards/ot-and-critical-infrastructure.md", "/frameworks/risk-management-frameworks.md"]
---

# Summary

NIST Special Publications (SP) in the 800 series are free US government guidance on computer security. They are mandatory for US federal agencies (through FISMA and OMB policy) and voluntary for everyone else, but they are so thorough that the whole industry borrows from them. FIPS (Federal Information Processing Standards) are the smaller set of formal standards, mostly for cryptography and federal categorisation.

Revision numbers matter: an auditor or tender will ask which revision you follow. All dates below are from NIST's CSRC listings unless noted.[^csrc-sp800][^fips-list]

# Special Publications

## Risk and controls (the RMF stack)

| SP | Title (short) | Current | Date | Note |
| --- | --- | --- | --- | --- |
| 800-12 | Introduction to information security | Rev. 1 | June 2017 | Good primer |
| 800-30 | Guide for conducting risk assessments | Rev. 1 | September 2012 | See [risk management frameworks](/frameworks/risk-management-frameworks.md) |
| 800-37 | Risk Management Framework (RMF) | Rev. 2 | December 2018 | The seven-step RMF |
| 800-39 | Managing information security risk (organisation view) | Original | March 2011 | Organisation, mission and system tiers |
| 800-53 | Security and privacy controls | Rev. 5, **Release 5.2.0** | Rev. 5 December 2020; 5.2.0 August 2025 | The control catalogue |
| 800-53A | Assessing controls | Rev. 5 | January 2022 | Assessment procedures for every control |
| 800-53B | Control baselines | Original | December 2020 | Low, moderate, high and privacy baselines |

Sources: CSRC listing.[^csrc-sp800] **SP 800-53 Release 5.2.0** (27 August 2025) added SA-15(13), SA-24 and SI-02(07) and revised SI-07(12), focused on the security and reliability of software updates and patches.[^sp800-53] As at December 2026 there is no draft Rev. 6 on CSRC.[^csrc-sp800]

## Operations and response

| SP | Title (short) | Current | Date | Note |
| --- | --- | --- | --- | --- |
| 800-61 | Incident response recommendations | **Rev. 3** | April 2025 | Rebuilt around CSF 2.0; replaced the 2012 Rev. 2[^sp800-61]. See [incident response](/practices/incident-response.md) |
| 800-88 | Media sanitisation | **Rev. 2** | September 2025 | Replaced the 2014 Rev. 1[^sp800-88] |
| 800-115 | Technical guide to information security testing | Original | September 2008 | Still the 2008 text; dated but still cited in pen-test scoping. See [methodologies](/offensive-security/methodologies-and-standards.md) |

## Identity

| SP | Title (short) | Current | Date | Note |
| --- | --- | --- | --- | --- |
| 800-63 | Digital identity guidelines | **63-4** | July 2025 | Volumes 63A-4 (identity proofing), 63B-4 (authenticators), 63C-4 (federation)[^sp800-63]. See [identity and MFA](/practices/identity-and-mfa.md) |

## OT and engineering

| SP | Title (short) | Current | Date | Note |
| --- | --- | --- | --- | --- |
| 800-82 | Guide to OT security | Rev. 3; **Rev. 4 draft** | Rev. 3 September 2023; Rev. 4 initial public draft 21 September 2026 | See below |
| 800-160 Vol. 1 | Systems security engineering | Rev. 1 | November 2022 | Security built into systems engineering |
| 800-160 Vol. 2 | Cyber-resilient systems | Rev. 1 | December 2021 | Resilience engineering |

**SP 800-82 Rev. 4 draft** (comments closed 30 November 2026) adds building automation and control systems, water, food and agriculture, freight rail, maritime vessels and IIoT with cloud convergence; reorganises around CSF 2.0 with risk management under Govern; adds RMF adoption guidance and more on asset management, network monitoring, protecting management functions and zero trust.[^sp800-82r4] Rev. 3 remains the final version.[^sp800-82r3] Building automation coming into scope matters for anyone working on access control and alarm systems. See [OT and critical infrastructure standards](/standards/ot-and-critical-infrastructure.md).

## Supply chain, CUI, architecture and development

| SP | Title (short) | Current | Date | Note |
| --- | --- | --- | --- | --- |
| 800-161 | Cyber supply chain risk management | Rev. 1 (Update 1) | November 2024 | See [third-party risk](/practices/third-party-risk.md) |
| 800-171 | Protecting CUI in non-federal systems | **Rev. 3** | May 2024 | With 800-171A Rev. 3 for assessment[^sp800-171]. Basis of US defence supplier requirements |
| 800-172 | Enhanced CUI requirements | Rev. 3 | May 2026 | For high-value CUI |
| 800-207 | Zero trust architecture | Original | August 2020 | Plus 800-207A (cloud-native, September 2023). See [zero trust](/frameworks/zero-trust.md) |
| 800-218 | Secure Software Development Framework | v1.1; **Rev. 1 (v1.2) draft** | v1.1 February 2022; draft December 2025 | See below |

Sources: CSRC listing.[^csrc-sp800] **SSDF v1.2** (SP 800-218 Rev. 1) was released as an initial public draft on 17 December 2025 under Executive Order 14306, titled "Recommendations for Mitigating the Risk of Software Vulnerabilities"; comments closed 30 January 2026 and v1.1 remains final.[^sp800-218r1][^sp800-218] See [secure software development](/frameworks/secure-software-development.md).

Also worth knowing: **SP 800-18 Rev. 2** (system security plans) was finalised on 30 June 2026.[^csrc-sp800]

# FIPS

| FIPS | Title | Date | Why it matters |
| --- | --- | --- | --- |
| 140-3 | Security requirements for cryptographic modules | March 2019 | The module validation standard behind CMVP |
| 180-4 | Secure Hash Standard (SHA-1, SHA-2) | August 2015 | |
| 186-5 | Digital Signature Standard | February 2023 | RSA, ECDSA, EdDSA |
| 197 | AES | Original 2001; updated May 2023 | |
| 199 | Security categorisation of federal information and systems | February 2004 | Low, moderate, high impact for confidentiality, integrity and availability |
| 200 | Minimum security requirements | March 2006 | Links FIPS 199 categories to SP 800-53 baselines |
| 201-3 | Personal Identity Verification (PIV) | January 2022 | US federal smart-card identity; relevant to physical access control |
| 202 | SHA-3 | August 2015 | |
| 203 | ML-KEM (post-quantum key encapsulation) | August 2024 | |
| 204 | ML-DSA (post-quantum signatures) | August 2024 | |
| 205 | SLH-DSA (hash-based signatures) | August 2024 | |

Source: CSRC FIPS listing.[^fips-list] The AES date shown on the listing is the May 2023 update; the original was published in 2001.

- **FIPS 206 (FN-DSA)** and a FIPS for **HQC** are still being developed; NIST IR 8547, finalised in October 2026, describes both as under development.[^ir-8547]
- **FIPS 140-2** modules could be accepted until 21 September 2026, after which CMVP moves them to the Historical list (usable only in existing systems). FIPS 140-3 certificates stay active for five years.[^cmvp]

See [crypto standards](/standards/crypto-standards.md) for the post-quantum transition.

# What it means in NZ/AU

- NIST documents have no legal force in NZ or Australia, but the [NZISM](/new-zealand/nzism.md) and [ISM](/australia/ism.md) draw on many of the same ideas, and ANZ organisations often adopt 800-61, 800-63 and 800-82 as "good practice" references.
- Suppliers to US defence programmes meet SP 800-171 through US contract requirements.
- The NIST [CSF 2.0](/frameworks/nist-csf-2.md) is the NIST document most ANZ boards know; the SPs are the detail underneath.

# How to apply it

- Learn the RMF stack first (800-37, 800-30, 800-53, 53A, 53B, FIPS 199 and 200). It is the common language of US government security.
- Then pick by role: incident responders 800-61; identity engineers 800-63; OT engineers 800-82; developers 800-218; anyone selling to US defence 800-171.
- When citing, always give revision and release (for example "SP 800-53 Rev. 5, Release 5.2.0").

# Related

- [NIST CSF 2.0](/frameworks/nist-csf-2.md)
- [Risk management frameworks](/frameworks/risk-management-frameworks.md)
- [Standards and frameworks landscape](/standards/landscape.md)

# Open questions

- **Awaiting:** final SP 800-82 Rev. 4 (draft comments closed 30 November 2026) and final SSDF v1.2.
- Whether CMVP has completed the move of FIPS 140-2 certificates to the Historical list: the CMVP page, updated 4 December 2026, still described it in the future tense.[^cmvp]

[^csrc-sp800]: NIST CSRC, SP 800 publication listing
[^sp800-53]: NIST, SP 800-53 Rev. 5 (Release 5.2.0)
[^sp800-61]: NIST, SP 800-61 Rev. 3
[^sp800-63]: NIST, SP 800-63-4
[^sp800-82r3]: NIST, SP 800-82 Rev. 3
[^sp800-82r4]: NIST, SP 800-82 Rev. 4 initial public draft
[^sp800-88]: NIST, SP 800-88 Rev. 2
[^sp800-171]: NIST, SP 800-171 Rev. 3
[^sp800-218]: NIST, SP 800-218 (SSDF v1.1)
[^sp800-218r1]: NIST, SP 800-218 Rev. 1 initial public draft (SSDF v1.2)
[^fips-list]: NIST CSRC, FIPS publication listing
[^ir-8547]: NIST IR 8547 (final, October 2026)
[^cmvp]: NIST, Cryptographic Module Validation Program
