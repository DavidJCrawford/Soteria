---
type: Standard
title: OT and critical infrastructure security standards
description: The standards and frameworks for securing operational technology and critical infrastructure beyond IEC 62443, including NERC CIP, NIST SP 800-82, IEC 62351 and IEC 61850, ISO/IEC 27019, Australia's AESCSF and SOCI framework options, CISA's CPG 2.0, and New Zealand's position.
tags: [standards, ot, ics, critical-infrastructure, energy, new-zealand, australia, us]
sources:
  - id: ferc-907
    resource: https://www.federalregister.gov/documents/2025/07/02/2025-12309/critical-infrastructure-protection-reliability-standard-cip-015-1-cyber-security-internal-network
    title: "FERC Order No. 907: CIP-015-1 Internal Network Security Monitoring (final rule)"
    author: org:ferc
    last_modified: "2025-07-02T00:00:00Z"
  - id: ferc-cip015-2
    resource: https://www.federalregister.gov/documents/2026/10/13/2026-20880/commission-information-collection-activities-ferc-725b-comment-request-extension
    title: FERC-725B information collection notice (CIP-015-2)
    author: org:ferc
    last_modified: "2026-10-13T00:00:00Z"
  - id: ferc-rules
    resource: https://www.federalregister.gov/api/v1/documents.json?conditions[term]=supply%20chain%20risk%20management%20reliability%20standards%20CIP&conditions[agencies][]=federal-energy-regulatory-commission&conditions[type][]=RULE&order=newest
    title: Federal Register listing of FERC CIP rules (Orders 918 and 919, March 2026; supply chain directive, September 2025)
    author: org:federal-register
  - id: sp800-82r3
    resource: https://csrc.nist.gov/pubs/sp/800/82/r3/final
    title: "NIST SP 800-82 Rev. 3: Guide to Operational Technology (OT) Security"
    author: org:nist
    last_modified: "2023-09-28T00:00:00Z"
  - id: sp800-82r4
    resource: https://csrc.nist.gov/pubs/sp/800/82/r4/ipd
    title: "NIST SP 800-82 Rev. 4 (Initial Public Draft)"
    author: org:nist
    last_modified: "2026-09-21T00:00:00Z"
  - id: wiki-62351
    resource: https://en.wikipedia.org/wiki/IEC_62351
    title: IEC 62351 (Wikipedia; the IEC standard itself is paywalled)
    author: org:wikipedia
  - id: wiki-61850
    resource: https://en.wikipedia.org/wiki/IEC_61850
    title: IEC 61850 (Wikipedia; the IEC standard itself is paywalled)
    author: org:wikipedia
  - id: iso-27019
    resource: https://www.iso.org/standard/85056.html
    title: ISO/IEC 27019:2024 catalogue page (paywalled; read via search excerpt)
    author: org:iso
    last_modified: "2024-10-01T00:00:00Z"
  - id: cisa-cpg
    resource: https://www.cisa.gov/cross-sector-cybersecurity-performance-goals
    title: CISA Cross-Sector Cybersecurity Performance Goals (CPG 2.0)
    author: org:cisa
  - id: cirmp-rules
    resource: https://www.legislation.gov.au/F2026L00701/asmade/text
    title: Security of Critical Infrastructure Legislation Amendment (Enhanced CIRMP) Rules 2026 (framework options as summarised in the bundle's SOCI note)
    author: org:commonwealth-of-australia
    last_modified: "2026-06-09T00:00:00Z"
  - id: aemo-aescsf
    resource: https://aemo.com.au/initiatives/major-programs/cyber-security/aescsf-framework-and-resources
    title: AESCSF framework and resources (AEMO; blocked automated reading)
    author: org:aemo
  - id: nz-ci-discussion
    resource: https://www.dpmc.govt.nz/sites/default/files/2026-03/nz-cyber-security-discussion-doc-feb-2026-v2.pdf
    title: Enhancing the cyber security of New Zealand's critical infrastructure system (discussion document, as summarised in the bundle's CI note)
    author: org:dpmc
    last_modified: "2026-02-23T00:00:00Z"
  - id: ncsc-nz-regs
    resource: https://www.ncsc.govt.nz/regulations-and-standards/
    title: NCSC NZ regulations and standards
    author: org:ncsc-nz
  - id: nzlc
    resource: https://www.nzlifelines.org.nz/
    title: New Zealand Lifelines Council
    author: org:nzlc
  - id: ncsc-ai-ot
    resource: https://www.ncsc.govt.nz/protect-your-organisation/principles-for-the-secure-integration-of-ai-in-ot/
    title: Principles for the secure integration of artificial intelligence in operational technology (joint guidance)
    author: org:ncsc-nz
  - id: nice-changelog
    resource: https://www.nist.gov/itl/applied-cybersecurity/nice/nice-framework-resource-center/nice-framework-history-and-change-logs
    title: NICE Framework history and change logs
    author: org:nist
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-12-13T00:00:00Z"
lesson:
  level: practitioner
  time: 50 min
  objectives:
    - Explain how NERC CIP, NIST SP 800-82, IEC 62443, IEC 62351 and ISO/IEC 27019 differ in purpose and audience.
    - Describe the 2025-2026 NERC CIP changes (INSM, low-impact controls, virtualisation, PACS coverage).
    - Name the cyber frameworks Australia's enhanced CIRMP rules accept, and describe New Zealand's position.
  practice:
    - Using a substation or building plant room you can describe from public material, list which IEC 62351 parts would apply to its protocols and which IEC 62443 zone each device would sit in.
    - Compare CISA CPG 2.0 against the NCSC NZ critical controls and mark overlaps.
  check:
    - What does CIP-015-1 require, and how does CIP-015-2 extend it?
    - Which AESCSF security profile do the enhanced CIRMP rules accept?
  next: ["/frameworks/iec-62443.md", "/standards/physical-security-standards.md", "/new-zealand/critical-infrastructure-nz.md"]
---

# Summary

OT (operational technology) security standards exist because industrial and building control systems put safety and availability first, run for decades, and speak protocols that were never designed to be secure. [ISA/IEC 62443](/frameworks/iec-62443.md) is the anchor standard and has its own note. This note covers the rest of the landscape and how the pieces fit.

| Standard or framework | What it is | Who it binds |
| --- | --- | --- |
| [IEC 62443](/frameworks/iec-62443.md) | Lifecycle, system and component security for industrial automation and control systems | Voluntary; widely specified by asset owners and required by some regulators |
| NERC CIP | Mandatory cyber and physical security standards for the North American bulk electric system | Registered entities on the North American bulk-power system (FERC enforces in the US) |
| NIST SP 800-82 | Free US guide to OT security | Voluntary guidance |
| IEC 62351 | Security for power system communication protocols | Voluntary; specified in utility procurement |
| IEC 61850 | Substation automation communications (the protocols 62351 secures) | Voluntary |
| ISO/IEC 27019 | Energy-sector extension to the ISO 27000 ISMS | Voluntary; certifiable within a 27001 scope |
| AESCSF | Australian Energy Sector Cyber Security Framework | Accepted framework option under Australia's SOCI risk management rules |
| CISA CPG 2.0 | Baseline cyber practices for critical infrastructure | Voluntary (US) |

# NERC CIP

The **Critical Infrastructure Protection (CIP) Reliability Standards** are mandatory, enforceable cyber security standards for the North American bulk-power system. NERC develops them as the certified Electric Reliability Organization under section 215 of the US Federal Power Act, and FERC reviews and approves them. Entities group their BES Cyber Systems and categorise them as **high, medium or low impact**, which decides which requirements apply.[^ferc-907]

Recent changes worth knowing:

- **CIP-015-1 Internal Network Security Monitoring (INSM)**, approved by FERC Order No. 907 (effective 2 September 2025), requires INSM inside the electronic security perimeter for all high-impact BES Cyber Systems and medium-impact systems with external routable connectivity: monitor and evaluate anomalous activity (R1), retain the data (R2) and protect it from tampering (R3).[^ferc-907]
- **CIP-015-2** extends INSM to electronic access control or monitoring systems (EACMS) and **physical access control systems (PACS)** outside the perimeter, closing a gap where a compromised PACS could be a route into OT. NERC petitioned in June 2026 and FERC acted on it on 10 August 2026.[^ferc-cip015-2]
- **Order No. 918** (March 2026) approved **CIP-003-11** to reduce the risk that a coordinated attack on many low-impact facilities adds up to a large impact.[^ferc-rules]
- **Order No. 919** (March 2026) approved 11 modified CIP standards and glossary terms to allow **virtualisation** and other new technology securely.[^ferc-rules]
- In September 2025 FERC directed NERC to strengthen **supply chain** risk management standards, including protections for protected cyber assets.[^ferc-rules]

NERC CIP does not apply in NZ or Australia, but it is the most mature mandatory OT regime anywhere, and its PACS coverage is directly relevant to physical security products sold into utilities.

# NIST SP 800-82

**Rev. 3** (September 2023) is the current *Guide to Operational Technology (OT) Security*.[^sp800-82r3] The **Rev. 4 initial public draft** (21 September 2026, comments closed 30 November 2026) widens scope to building automation and control systems, water and wastewater, food and agriculture, freight rail, maritime vessels and IIoT with cloud convergence; restructures around CSF 2.0; and adds RMF adoption, asset management, network monitoring, management-function protection and zero trust guidance.[^sp800-82r4] It is the best free OT textbook available. See [NIST SP 800 series](/standards/nist-sp-800-series.md).

# Power system protocols: IEC 61850 and IEC 62351

- **IEC 61850** is the international standard for communication between intelligent electronic devices in substations, part of IEC TC 57's reference architecture. Its data models map to MMS, GOOSE and Sampled Values.[^wiki-61850]
- **IEC 62351** adds security to the TC 57 protocols. Its parts include TLS for TCP/IP profiles (Part 3), MMS-based profiles such as ICCP and IEC 61850 (Part 4), IEC 60870-5 and its derivatives such as DNP3 (Part 5), IEC 61850 profiles including GOOSE (Part 6), network and system management (Part 7), role-based access control (Part 8), key management (Part 9), security architecture guidance (Part 10) and XML file security (Part 11).[^wiki-62351]

The practical point: GOOSE and Sampled Values are time-critical multicast messages, which is why securing them (62351-6) is harder than putting TLS on a SCADA link. This summary is from a secondary source because the IEC texts are paywalled.

# Energy-sector ISMS: ISO/IEC 27019

ISO/IEC 27019:2024 extends 27002 with controls for energy utility process control systems (power, gas, oil and heat, including smart meters and distributed energy resources), excluding nuclear process control.[^iso-27019] See [ISO 27000 family](/standards/iso-27000-family.md).

# CISA Cross-Sector Cybersecurity Performance Goals (CPG 2.0)

CPG 2.0 is the current version, replacing 1.0.1. It aligns the goals to the NIST CSF 2.0 functions including a new **Govern** function, merges previously separate OT and IT goals into shared goals, removes three duplicates, and adds goals on oversight, managed service providers, least privilege and incident communication. Sector-specific goals exist for chemical, energy (distribution and DER), financial services, healthcare and IT.[^cisa-cpg] The CPGs are a good "minimum viable" OT baseline for organisations that cannot yet adopt 62443 fully.

# Australia: AESCSF and the SOCI framework options

- The **Australian Energy Sector Cyber Security Framework (AESCSF)** is run by AEMO for the energy sector (AEMO's site blocked automated reading, so its current program year was not checked).[^aemo-aescsf]
- Under the enhanced **Critical Infrastructure Risk Management Program (CIRMP) Rules 2026**, responsible entities for assets including electricity, gas, liquid fuel and water must, within 24 months, comply with one of: AS ISO/IEC 27001:2023, the Essential Eight at Maturity Level 2, NIST CSF 2.0, **C2M2 v2.1 at MIL2**, or the **2023 AESCSF at Security Profile 2**.[^cirmp-rules] See [SOCI Act](/australia/soci-act.md) for the full obligations.
- C2M2 and AESCSF are the OT-aware options in that list; the others are enterprise frameworks.

# New Zealand

- New Zealand has no mandatory OT or electricity-sector cyber standard. The NCSC's regulatory role covers telecommunications network security (TICSA), the NZISM for government, and national security risk advice; it lists no electricity or OT regime.[^ncsc-nz-regs]
- The February 2026 discussion document proposed a SOCI-like regime covering about 200 entities, including large generators, the national grid and system operator, larger distributors, and gas and fuel infrastructure, with risk programmes aligned to a recognised framework. [^nz-ci-discussion] The bundle's CI note records that no bill came before Parliament dissolved for the November 2026 election. See [critical infrastructure in NZ](/new-zealand/critical-infrastructure-nz.md).
- The **New Zealand Lifelines Council** links lifeline utilities across sectors and publishes the National Vulnerability Assessment of critical infrastructure; its public material focuses on hazards and resilience rather than cyber security.[^nzlc]
- In practice NZ operators use IEC 62443, NIST SP 800-82, ISO/IEC 27019 and the joint Five Eyes OT guidance (such as the December 2025 principles for integrating AI into OT, co-sealed by NCSC NZ).[^ncsc-ai-ot]

# What it means for a world-class practitioner

- OT is now recognised in mainstream skills frameworks: NICE added an **OT Cybersecurity Engineering** work role in March 2025,[^nice-changelog] and the 2027 CISSP outline adds OT to Domain 3 (see [CISSP CBK](/bodies-of-knowledge/cissp-cbk.md)).
- Learn the stack in this order: OT basics and safety culture (SP 800-82), IEC 62443 zones and conduits, protocol security (IEC 62351, and Modbus, DNP3 and BACnet weaknesses), then a regulated regime (NERC CIP or SOCI CIRMP) to see how it is enforced.
- Building and physical security systems are OT. CIP-015-2 and the SP 800-82 Rev. 4 draft both say so in their own ways.[^ferc-cip015-2][^sp800-82r4]

# Related

- [ISA/IEC 62443](/frameworks/iec-62443.md)
- [Physical security standards](/standards/physical-security-standards.md)
- [SOCI Act](/australia/soci-act.md)
- [Critical infrastructure in NZ](/new-zealand/critical-infrastructure-nz.md)

# Open questions

- AESCSF's current program year, version and any changes after the 2023 framework were not confirmed (AEMO blocked automated reading).
- A full list of NERC CIP standards and current versions was not read from NERC directly; only the FERC rules cited above were checked.
- **Awaiting:** final SP 800-82 Rev. 4, and any NZ critical infrastructure bill from the government formed after the November 2026 election.

[^ferc-907]: FERC, Order No. 907, CIP-015-1 final rule (Federal Register, 2 July 2025)
[^ferc-cip015-2]: FERC, FERC-725B notice on CIP-015-2 (13 October 2026)
[^ferc-rules]: Federal Register listing of FERC CIP rules
[^sp800-82r3]: NIST, SP 800-82 Rev. 3
[^sp800-82r4]: NIST, SP 800-82 Rev. 4 initial public draft
[^wiki-62351]: Wikipedia, IEC 62351
[^wiki-61850]: Wikipedia, IEC 61850
[^iso-27019]: ISO, ISO/IEC 27019:2024, via search excerpt
[^cisa-cpg]: CISA, Cross-Sector Cybersecurity Performance Goals
[^cirmp-rules]: Enhanced CIRMP Rules 2026, as summarised in the SOCI note
[^aemo-aescsf]: AEMO, AESCSF framework and resources
[^nz-ci-discussion]: DPMC, critical infrastructure discussion document (February 2026), as summarised in the CI note
[^ncsc-nz-regs]: NCSC NZ, Regulations and standards
[^nzlc]: New Zealand Lifelines Council
[^ncsc-ai-ot]: NCSC NZ, Principles for the secure integration of AI in OT
[^nice-changelog]: NIST, NICE Framework history and change logs
