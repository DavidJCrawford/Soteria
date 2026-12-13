---
type: Standard
title: New Zealand Information Security Manual (NZISM)
description: The NZ Government's manual of information assurance and systems security controls, published by the GCISO and maintained by the NCSC; v3.9 (April 2025) is the current version.
resource: https://nzism.gcsb.govt.nz/
tags: [new-zealand, government, standard, controls, classification]
sources:
  - id: nzism-v39
    resource: https://www.ncsc.govt.nz/news/nzism-v3-9-release/
    title: NZISM v3.9 Release
    author: org:ncsc-nz
    last_modified: "2025-05-09T00:00:00Z"
  - id: nzism-v39-pdf
    resource: https://nzism.gcsb.govt.nz/assets/NZISM/pdf/NZISM-V3.9-April-2025.pdf
    title: NZISM Version 3.9, April 2025 (full PDF)
    author: org:gcsb
    last_modified: "2025-06-18T00:00:00Z"
  - id: ncsc-news
    resource: https://www.ncsc.govt.nz/news/
    title: NCSC - News (listing read 10 October 2026)
    author: org:ncsc-nz
  - id: nzism-archive
    resource: https://nzism.gcsb.govt.nz/about-the-nzism/archive
    title: NZISM archive
    author: org:gcsb
  - id: nzism-v38
    resource: https://www.ncsc.govt.nz/news/nzism-v3-8-release/
    title: NZISM v3.8 Release
    author: org:ncsc-nz
    last_modified: "2024-09-05T00:00:00Z"
  - id: nzism-v37
    resource: https://www.gcsb.govt.nz/news/february-2024-new-zealand-information-security-manual-v3-7-release
    title: February 2024 NZISM v3.7 Release
    author: org:gcsb
    last_modified: "2024-02-28T00:00:00Z"
  - id: nzism-facilities
    resource: https://nzism.gcsb.govt.nz/ism-document/pdf/Section/13225
    title: NZISM 8.1 Facilities
    author: org:gcsb
  - id: ncsc-regs
    resource: https://www.ncsc.govt.nz/regulations-and-standards/
    title: NCSC - Regulations and standards
    author: org:ncsc-nz
  - id: ncsc-who
    resource: https://www.ncsc.govt.nz/who-we-are/
    title: NCSC - Who we are
    author: org:ncsc-nz
  - id: vanta-nzism
    resource: https://www.vanta.com/resources/what-is-nzism
    title: What is NZISM
    author: org:vanta
  - id: ci-discussion
    resource: https://www.dpmc.govt.nz/sites/default/files/2026-03/nz-cyber-security-discussion-doc-feb-2026-v2.pdf
    title: Enhancing the cyber security of New Zealand's critical infrastructure system (discussion document)
    author: org:dpmc
    last_modified: "2026-02-27T00:00:00Z"
  - id: cloud-first
    resource: https://digital.govt.nz/standards-and-guidance/technology-and-architecture/cloud-services/about/cabinet-requirement
    title: Cloud First policy
    author: org:gcdo
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-04-10T00:00:00Z"
lesson:
  level: foundation
  time: 45 min
  objectives:
    - Explain who publishes and maintains the NZISM and identify the current version and its date.
    - Describe the v3.9 changes, especially chapter 16 on authentication and access controls.
    - Explain MUST versus SHOULD controls, dispensations, and the difference between a waiver and an exception.
    - State who must follow the NZISM and where its force comes from, given it is not required by law.
  practice:
    - Compare the NZISM with the Australian ISM in a table (owner, update cadence, classification levels, how departures are handled, post-quantum position).
    - "Map three findings you might see in a home or lab network (weak MFA, WPA2-only Wi-Fi, missing DMARC) to the NZISM chapters named in the note."
    - Draft a template for recording a dispensation that covers every item the NZISM requires in the risk assessment.
  check:
    - What does a MUST control require, and who grants a dispensation from one?
    - What does v3.9 say about post-quantum algorithms?
    - How is the NZISM incident categorisation proposed to be reused outside government?
  next: ["/new-zealand/protective-security-requirements.md", "/australia/ism.md", "/practices/identity-and-mfa.md"]
---

# Summary

The NZISM is the New Zealand Government's manual on information assurance and information systems security. It sets baseline and recommended controls for government agencies.[^ncsc-regs] It is published by the Government Chief Information Security Officer (GCISO), a role held by the Director-General of the GCSB, and maintained by the NCSC.[^nzism-v39-pdf][^ncsc-who][^ncsc-regs]

It is the NZ counterpart to Australia's Information Security Manual (ISM). It is long, detailed and written for agencies handling classified and official information, but it is free, public and useful to anyone wanting a comprehensive control catalogue with an NZ flavour.

**Status note (re-checked 10 October 2026):** v3.9 is the current version. The GCSB archive page calls v3.9, published April 2025, "our current version", and the full v3.9 PDF is labelled "Version 3.9, April 2025" (file generated 18 June 2025). The NCSC release note followed on 9 May 2025.[^nzism-archive][^nzism-v39-pdf][^nzism-v39] The NCSC news listing for March to September 2026 has no NZISM release, so there is no v3.10 or v4.0.[^ncsc-news] A third-party page says v3.9 was updated in November 2025, but no NCSC or GCSB release note supports that and the v3.9 PDF still carries the April 2025 label.[^vanta-nzism][^nzism-v39-pdf]

# Key points

## Versions

| Version | Date | Main changes |
| --- | --- | --- |
| 3.7 | February 2024 | Periodic update[^nzism-v37] |
| 3.8 | 5 September 2024 | Chapters 11 and 15, mainly Bluetooth separation and email security[^nzism-v38] |
| 3.9 | April 2025 (published); announced 9 May 2025 | See below[^nzism-v39][^nzism-archive] |

## What changed in v3.9

- **Chapter 16 renamed "Authentication and Access Controls"** (was "Access Controls and Passwords"). Password controls brought into line with NIST guidance. Adds passwordless authentication and phishing-resistant MFA. Extends logging and auditing to event monitoring. Most changes are in sections 16.1 and 16.7.[^nzism-v39]
- **Chapter 7 (incidents)**: better guidance on detecting and managing incidents, and clearer reporting expectations for GCISO-mandated agencies.[^nzism-v39]
- **Section 11.8**: new control to centrally log multifunction device printing, scanning and copying for agencies monitoring printing at higher classifications.[^nzism-v39]
- **Section 18.2**: WPA3 supported, with several new wireless controls.[^nzism-v39]

## Structure and language

- Organised into numbered chapters and sections. Each section has an objective, context, references and controls. Topics run from governance, system certification and accreditation, and incident management through physical security, personnel, communications, product security, software, email, access control, cryptography, gateways, data management, virtualisation and cloud.
- Controls use **MUST / MUST NOT** for baseline ("systems hygiene") controls and **SHOULD / SHOULD NOT** for good and recommended practice. A MUST applies unless the control is demonstrably not relevant to the system, and MUST controls take precedence over SHOULD controls.[^nzism-v39-pdf]
- **Not meeting a MUST** needs a **dispensation** from the system's Accreditation Authority (the Director-General of the GCSB where High Assurance Cryptographic Systems are involved). The system owner must first complete a risk assessment covering why they cannot comply, the effect on their own, multi-agency or all-of-government systems, the alternative mitigations and how strong they are, the residual risk, and a review date. Agencies must keep a record of these decisions and should review them at least annually.[^nzism-v39-pdf]
- **Not meeting a SHOULD** can be risk managed by the agency: the Accreditation Authority considers the justification and accepts the residual risk. The decision still has to be recorded.[^nzism-v39-pdf]
- **Waiver vs exception.** A waiver is short term: compliance or compensating controls must follow within a set time, and full accreditation waits until then. An exception is a standing dispensation from a requirement.[^nzism-v39-pdf]
- Before departing from controls, agencies must consult the owner of any classified information from another agency or foreign government they hold, and all interested parties for all-of-government systems.[^nzism-v39-pdf]
- Controls are tagged by classification level (UNCLASSIFIED, IN-CONFIDENCE, SENSITIVE, RESTRICTED, CONFIDENTIAL, SECRET, TOP SECRET), so the same section can carry different requirements for different systems.
- **Certification and accreditation (C&A)**: systems are certified against the NZISM and accredited by the agency head (or delegate) before operation. This is the mechanism vendors meet when selling into government.
- **Physical controls are derived from the [PSR](/new-zealand/protective-security-requirements.md) PHYSEC requirements.** The NZISM facilities section describes layered physical security (site, building, room, racks, approved containers).[^nzism-facilities]

## Who must follow it

- It applies to information and systems run by, or on behalf of, the departments and organisations listed in Schedule 1 of the Ombudsmen Act 1975 (Parts 1 and 2) and Schedule 1 of the Official Information Act 1982, plus any organisation with a formal agreement to access classified information.[^nzism-v39-pdf]
- Compliance is **not required by law**. Its force comes from the GCISO mandate and the [PSR](/new-zealand/protective-security-requirements.md) Cabinet directive (CAB MIN (14) 39/38). GCISO-mandated agencies are the PSR's mandated agencies.[^nzism-v39-pdf]
- Agencies designing systems, in house or outsourced, must use the latest NZISM version, and must meet any new requirement the GCSB flags as particularly important within its timeframe.[^nzism-v39-pdf]
- Crown entities, local government and the private sector are encouraged to use it. Suppliers to government meet it through contract and C&A.[^nzism-v39-pdf]
- The NZISM incident categorisation (section 7.2.14) is also the basis for the "significant cyber incident" threshold proposed in the 2026 [critical infrastructure](/new-zealand/critical-infrastructure-nz.md) discussion document, so its reach may grow.[^ci-discussion]
- The government's [Cloud First policy](/new-zealand/nz-government-digital.md) only allows data classified RESTRICTED or below in public cloud.[^cloud-first]

# What it means for a penetration tester

- **Testing against the NZISM.** Agency C&A usually includes an independent security assessment or penetration test. Findings land harder when mapped to the specific NZISM control (for example chapter 16 for weak MFA, chapter 18.2 for WPA2-only wireless, chapter 15 for missing DMARC/SPF).
- **Chapter 16 (v3.9)** gives you a clear test target: phishing-resistant MFA, passwordless options, NIST-aligned password rules and event monitoring of authentication.[^nzism-v39]
- **Know the classification.** Which controls apply depends on the classification the system handles. Ask before scoping, and keep test data handling in line with it.
- **Dispensations are findings too.** Ask to see the agency's recorded dispensations and waivers for the system. An expired waiver, or a dispensation past its review date, is a governance finding in its own right.[^nzism-v39-pdf]
- **Free control catalogue.** Even outside government, the NZISM is a detailed, NZ-specific checklist for writing test cases and remediation advice.

# Relevance to physical security products

Products sold into NZ agencies become part of an accredited system and are assessed against the NZISM (and the PSR for physical security). Expect questions on authentication, logging, cryptography, patching and product assurance (the NZISM has a product security chapter covering evaluation such as Common Criteria).

# How to apply it

1. Read the NZISM online at nzism.gcsb.govt.nz. Start with chapters 1-5 (governance, C&A), then 16 (authentication), 7 (incidents) and the product security chapter.
2. For any system (or test) in an agency, find out which classification it handles. That decides which controls apply.
3. Map findings or product controls to NZISM section numbers in a simple table: control, status, evidence, what the customer must configure.
4. Track releases. Updates came roughly once or twice a year up to 2025 (v3.7 Feb 2024, v3.8 Sep 2024, v3.9 Apr/May 2025), with none since. The NCSC invites feedback through nzism@gcsb.govt.nz.[^nzism-v39][^nzism-v38][^ncsc-news]

# Related

- [Protective Security Requirements](/new-zealand/protective-security-requirements.md)
- [NCSC NZ](/new-zealand/ncsc-nz.md)
- [NCSC critical controls](/new-zealand/ncsc-critical-controls.md)
- [NZ government digital](/new-zealand/nz-government-digital.md)
- [Essential Eight](/australia/essential-eight.md)
- [Identity and MFA](/practices/identity-and-mfa.md)
- [Product security](/practices/product-security.md)

# Open questions

- **Post-quantum cryptography.** v3.9 section 2.4 says no post-quantum algorithms are approved yet, that the GCSB will consider published standards for the NZISM, and that agencies should be ready to move off classical public-key algorithms "possibly in the next 2-3 years". Until then, use the Chapter 17 algorithms.[^nzism-v39-pdf] When will the GCSB approve post-quantum algorithms? No date has been announced.
- Action 6 of the 2026-27 Action Plan aims for "higher and more consistent security standards" in government procurement. Will that change how the NZISM is applied to suppliers? Nothing has been published on this yet.

[^nzism-v39]: NCSC - NZISM v3.9 Release, 9 May 2025
[^nzism-v39-pdf]: NZISM v3.9 full PDF, April 2025 (read 10 October 2026), sections 1.1, 1.2 and 2.4
[^ncsc-news]: NCSC news listing, March to September 2026 (read 10 October 2026)
[^nzism-archive]: GCSB - NZISM archive page (via search snippet; site blocks automated reads)
[^nzism-v38]: NCSC - NZISM v3.8 Release, 5 September 2024
[^nzism-v37]: GCSB - February 2024 NZISM v3.7 release
[^nzism-facilities]: NZISM section 8.1 Facilities
[^ncsc-regs]: NCSC - Regulations and standards
[^ncsc-who]: NCSC - Who we are
[^vanta-nzism]: Vanta - What is NZISM (third-party)
[^ci-discussion]: DPMC critical infrastructure discussion document, February 2026
[^cloud-first]: GCDO - Cloud First policy
