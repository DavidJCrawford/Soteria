---
type: Framework
title: Zero trust architecture
description: The security model that removes implicit trust from network location and checks every access request, as defined by NIST SP 800-207, measured by CISA's Zero Trust Maturity Model, and applied in NZ/AU through the joint Modern Defensible Architecture guidance.
resource: https://csrc.nist.gov/pubs/sp/800/207/final
tags: [architecture, identity, network, zero-trust]
sources:
  - id: nist-800-207
    resource: https://csrc.nist.gov/pubs/sp/800/207/final
    title: NIST SP 800-207 Zero Trust Architecture
    author: org:nist
    last_modified: "2020-08-11T00:00:00Z"
  - id: nist-1800-35
    resource: https://csrc.nist.gov/pubs/sp/1800/35/final
    title: "NIST SP 1800-35 Implementing a Zero Trust Architecture: High-Level Document"
    author: org:nist-nccoe
    last_modified: "2025-06-10T00:00:00Z"
  - id: cisa-ztmm
    resource: https://www.cisa.gov/zero-trust-maturity-model
    title: CISA Zero Trust Maturity Model Version 2.0
    author: org:cisa
    last_modified: "2023-04-11T00:00:00Z"
  - id: ict-zt-2026
    resource: https://www.ictsecuritymagazine.com/articoli/zero-trust-2026-stato-arte/
    title: "Zero Trust 2026: NSA guidelines, CISA extension to OT, enterprise maturity"
    author: org:ict-security-magazine
    last_modified: "2026-01-01T00:00:00Z"
  - id: asd-mda
    resource: https://www.cyber.gov.au/resources-business-and-government/governance-and-user-education/modern-defensible-architecture
    title: ASD's ACSC — Modern defensible architecture
    author: org:asd-acsc
    last_modified: "2025-02-10T00:00:00Z"
  - id: asd-mda-foundations
    resource: https://www.cyber.gov.au/sites/default/files/2025-10/foundations-for-modern-defensible-architecture.pdf
    title: Foundations for modern defensible architecture (October 2025 update)
    author: org:asd-acsc
    last_modified: "2025-10-23T00:00:00Z"
  - id: ncsc-mda
    resource: https://www.ncsc.govt.nz/protect-your-organisation/modern-defensible-architecture-guidance/
    title: NCSC NZ - Modern defensible architecture
    author: org:ncsc-nz
    last_modified: "2025-10-23T00:00:00Z"
  - id: nzism-v35
    resource: https://www.ncsc.govt.nz/news/january-2022-new-zealand-information-security-manual-v3-5-release/
    title: January 2022 NZISM v3.5 Release
    author: org:ncsc-nz
    last_modified: "2022-01-01T00:00:00Z"
  - id: cisa-zt-ot
    resource: https://www.cisa.gov/news-events/news/cisa-and-us-government-partners-unveil-guide-accelerate-zero-trust-adoption-operational-technology
    title: CISA and U.S. Government Partners Unveil Guide to Accelerate Zero Trust Adoption in Operational Technology
    author: org:cisa
    last_modified: "2026-04-29T00:00:00Z"
  - id: mallesons-pspf
    resource: https://www.mallesons.com/au/en/insights/latest-thinking/the-protective-security-policy-framework-has-been-updated-whats-new
    title: The Protective Security Policy Framework has been updated — what's new
    author: org:king-wood-mallesons
    last_modified: "2025-07-24T00:00:00Z"
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-10-10T00:00:00Z"
lesson:
  level: foundation
  time: 45 min
  objectives:
    - Explain the core idea of zero trust and paraphrase the seven NIST SP 800-207 tenets.
    - Describe the roles of the Policy Engine, Policy Administrator and Policy Enforcement Point.
    - Score an environment against the CISA ZTMM pillars and stages.
    - Explain what zero trust means in practice for OT and connected products, and name the ten MDA foundations.
  practice:
    - Read NIST SP 800-207 sections 2 and 3, then skim one SP 1800-35 example build that uses tools you know.
    - Score your home or team environment on each of the five CISA ZTMM pillars (Traditional, Initial, Advanced, Optimal) and set a target for each.
    - Write a half-page answer to a customer asking whether an access-control product "supports zero trust", using the product features the note lists.
  check:
    - Why is a product sold as "zero trust in a box" only one component?
    - What does zero trust mostly mean for OT systems that cannot run agents?
    - Which NZ guidance acts as NCSC NZ's zero trust guidance, and when was the updated series released?
  next: ["/practices/identity-and-mfa.md", "/frameworks/iec-62443.md", "/practices/logging-and-detection.md"]
---

# Summary

**Zero trust** is an approach to security that assumes the network is already hostile. No user, device or workload is trusted because of where it sits (inside the office LAN, on the VPN). Every request to a resource is authenticated, authorised and checked against policy, each time, using as much context as possible.

It is a **set of principles and an architecture**, not a product. Vendors selling "zero trust in a box" are selling one component.

The reference documents:

- **NIST SP 800-207** (August 2020) defines the tenets and logical architecture.[^nist-800-207]
- **NIST SP 1800-35** (final June 2025) shows 19 worked example implementations built by the NCCoE with 24 vendor collaborators.[^nist-1800-35]
- **CISA Zero Trust Maturity Model (ZTMM) v2.0** (April 2023) is the most-used way to measure progress.[^cisa-ztmm]
- In NZ and Australia, **Modern Defensible Architecture (MDA)** is the local reference, built explicitly on zero trust principles. ASD first published it for consultation on 10 February 2025; the updated series came out on 23 October 2025, released by the NCSC NZ with ASD's ACSC, Canada's Cyber Centre and partners in Germany, Japan, Korea and Czechia.[^asd-mda][^ncsc-mda]
- For OT, CISA and US partners published **Adapting Zero Trust Principles to Operational Technology** on 29 April 2026.[^cisa-zt-ot]

# Key points

## NIST SP 800-207 tenets (paraphrased)

1. All data sources and computing services are resources.
2. All communication is secured regardless of network location.
3. Access is granted per session.
4. Access is decided by dynamic policy using identity, device state, behaviour and environment.
5. The organisation monitors and measures the integrity and security posture of all its assets.
6. Authentication and authorisation are dynamic and strictly enforced before access.
7. The organisation collects as much information as possible about assets, network and communications and uses it to improve its posture.[^nist-800-207]

## Logical architecture

- **Policy Engine (PE)**: decides whether to grant access.
- **Policy Administrator (PA)**: tells the enforcement point to open or close the session.
- **Policy Enforcement Point (PEP)**: sits in the path between subject and resource (an identity-aware proxy, ZTNA gateway, microsegmentation agent).
- Inputs: identity provider, device management/EDR, threat intelligence, logs, data classification.[^nist-800-207]

Deployment patterns include identity-centric (enhanced identity governance), microsegmentation, and software-defined perimeter / ZTNA. Most real deployments mix all three.

## CISA ZTMM v2.0

Five **pillars**, three **cross-cutting capabilities**, four **maturity stages**.[^cisa-ztmm][^ict-zt-2026]

| Pillars | Cross-cutting capabilities | Stages |
| --- | --- | --- |
| Identity; Devices; Networks; Applications and Workloads; Data | Visibility and Analytics; Automation and Orchestration; Governance | Traditional → Initial → Advanced → Optimal |

Note: CISA's ZTMM page is now marked "Archived Content" and points to the Federal Zero Trust Resource Hub (zerotrust.cyber.gov), so expect the US government to stop updating it. No successor model is named. The model itself is still the common reference.[^cisa-ztmm]

## Zero trust for OT and products

Industrial and building systems (including access control) often cannot run agents, use long-lived protocols, and need to keep working when the network is degraded. Here zero trust mostly means **segmentation and zones/conduits** ([IEC 62443-3-2](/frameworks/iec-62443.md)), strong device identity (certificates, not shared secrets), encrypted controller-to-server communication, and tight control of remote vendor access. CISA's April 2026 joint guide (with the US Departments of War, Energy and State and the FBI) confirms this direction: it says IT-style zero trust cannot simply be applied to OT, and focuses on zones and conduits, supply chain risk and strong identity and access management, organised around NIST CSF categories and with care not to disrupt operations or safety.[^cisa-zt-ot][^ict-zt-2026]

# What it means in NZ/AU

- **MDA foundations.** The October 2025 "Foundations for modern defensible architecture" lists ten foundations: (1) centrally managed enterprise identities; (2) high confidence authentication; (3) contextual authorisation; (4) reliable asset inventory; (5) secure endpoints; (6) reduced attack surface; (7) resilient networks; (8) Secure-by-Design; (9) comprehensive validation and assurance; (10) continuous and actionable monitoring. It rests on two pillars: zero trust principles ("never trust, always verify", assume breach, verify explicitly) and secure-by-design practice. The February 2025 draft used slightly different names (for example "high assurance authentication").[^asd-mda-foundations][^asd-mda] (List taken from search extracts of the ASD PDF and pages; cyber.gov.au did not load directly.)
- **Australia**: MDA sits alongside ASD's Secure-by-Design work and is aimed at both government and business.[^asd-mda] The 2025 PSPF update embeds zero trust principles for Commonwealth entities.[^mallesons-pspf] The [ISM](/australia/ism.md) and [Essential Eight](/australia/essential-eight.md) controls (MFA, application control, restricting admin privileges) are the building blocks.
- **New Zealand**: there is no standalone NCSC NZ zero trust framework, but the NCSC co-released and hosts the MDA series, which is effectively its zero trust guidance.[^ncsc-mda] The [NZISM](/new-zealand/nzism.md) introduced zero trust concepts and terminology in v3.5 (January 2022), and its v3.9 authentication chapter supports them.[^nzism-v35] (An earlier draft of this note said no NCSC NZ zero trust position existed; that was a research gap, now corrected.)
- **Products**: customers increasingly ask whether a product "supports zero trust". In practice they mean: SSO/MFA via their IdP, no shared or default credentials, mutual TLS between components, fine-grained roles, and good audit logs. See [identity and MFA](/practices/identity-and-mfa.md) and [product security](/practices/product-security.md).

# What it means for a penetration tester

- **Test the assume-breach claim.** Start from a foothold (a phished user, a compromised laptop) and see how far you can move. Zero trust done well should stop lateral movement; done badly, it is a VPN replacement with a flat network behind it.
- **The policy engine is the target.** Misconfigured conditional access (legacy protocol exceptions, trusted-location bypasses, excluded break-glass or service accounts), weak device-compliance checks and token theft are the common gaps in identity-centric deployments.
- **ZTNA connectors and proxies** are internet-facing edge devices. Treat them like VPN appliances: patch level, exposed admin interfaces, authentication bypass.
- **Map findings to MDA foundations** for NZ/AU clients; it gives them a shared language with the NCSC and ASD.[^ncsc-mda]

# How to apply it

1. **Start with identity.** Single IdP, phishing-resistant MFA for everyone, conditional access policies. This delivers most of the benefit.
2. **Know your devices.** Device inventory and health checks before access (MDM, EDR).
3. **Inventory your "protect surfaces"**: the crown-jewel data, apps and services. Apply zero trust to these first rather than trying to redesign the whole network.
4. **Replace the VPN** for user-to-app access with an identity-aware proxy or ZTNA service, one app at a time.
5. **Segment** east-west traffic, especially between IT and OT/building systems.
6. **Log every access decision** and feed it into detection ([logging and detection](/practices/logging-and-detection.md)).
7. **Measure** with the CISA ZTMM: score each pillar Traditional/Initial/Advanced/Optimal and set a target.

For learning: read SP 800-207 sections 2–3 (short), then skim one SP 1800-35 example build that uses tools you know.

# Related

- [Identity and MFA](/practices/identity-and-mfa.md)
- [IEC 62443](/frameworks/iec-62443.md)
- [NIST CSF 2.0](/frameworks/nist-csf-2.md)
- [Essential Eight](/australia/essential-eight.md)
- [ISM](/australia/ism.md)
- [NZISM](/new-zealand/nzism.md)

# Open questions

- Will a successor to CISA ZTMM v2.0 appear now the page is archived?
- Full text of each MDA foundation (only titles confirmed; cyber.gov.au did not load).

[^nist-800-207]: NIST SP 800-207 Zero Trust Architecture
[^nist-1800-35]: NIST SP 1800-35 Implementing a Zero Trust Architecture: High-Level Document
[^cisa-ztmm]: CISA Zero Trust Maturity Model Version 2.0 (page archived; read 10 October 2026)
[^ict-zt-2026]: Zero Trust 2026: NSA guidelines, CISA extension to OT, enterprise maturity
[^asd-mda]: ASD's ACSC — Modern defensible architecture
[^asd-mda-foundations]: ASD - Foundations for modern defensible architecture, October 2025 (via search extract)
[^ncsc-mda]: NCSC NZ - Modern defensible architecture, 23 October 2025 (read 10 October 2026)
[^nzism-v35]: NCSC - NZISM v3.5 release, January 2022 (via search extract)
[^cisa-zt-ot]: CISA - Adapting Zero Trust Principles to Operational Technology, 29 April 2026
[^mallesons-pspf]: The Protective Security Policy Framework has been updated — what's new
