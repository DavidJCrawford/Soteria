---
type: Control Set
title: Information Security Manual (ISM)
description: ASD's full cyber security control catalogue for Australian government systems, updated quarterly (September 2026 current), including six-monthly pen testing, agentic AI controls and the 2030 post-quantum target.
resource: https://www.cyber.gov.au/business-government/asds-cyber-security-frameworks/ism
tags: [australia, controls, government, classification, cryptography, post-quantum, agentic-ai, penetration-testing]
sources:
  - id: ism-landing
    resource: https://www.cyber.gov.au/business-government/asds-cyber-security-frameworks/ism
    title: Information security manual (ISM) landing page (September 2026 release)
    author: org:asd
    last_modified: "2026-09-03T00:00:00Z"
  - id: ism-sep26
    resource: https://github.com/AustralianCyberSecurityCentre/ism-oscal/releases/tag/v2026.09.4
    title: ISM OSCAL release v2026.09.4 - September 2026 ISM changes
    author: org:asd
    last_modified: "2026-09-03T00:00:00Z"
  - id: ism-catalog
    resource: https://github.com/AustralianCyberSecurityCentre/ism-oscal/blob/v2026.09.4/ISM_catalog.json
    title: ISM OSCAL catalog, September 2026 (v2026.09.4)
    author: org:asd
    last_modified: "2026-09-03T00:00:00Z"
  - id: ism-jun26
    resource: https://github.com/AustralianCyberSecurityCentre/ism-oscal/releases/tag/v2026.06.18
    title: ISM OSCAL release v2026.06.18 - June 2026 ISM changes
    author: org:asd
    last_modified: "2026-06-18T00:00:00Z"
  - id: ism-terminology
    resource: https://www.cyber.gov.au/business-government/asds-cyber-security-frameworks/ism/cybersecurity-terminology
    title: ISM cyber security terminology (September 2026)
    author: org:asd
    last_modified: "2026-09-03T00:00:00Z"
  - id: pqc-planning
    resource: https://www.cyber.gov.au/business-government/secure-design/quantum/planning-for-post-quantum-cryptography
    title: Planning for post-quantum cryptography
    author: org:asd
    last_modified: "2025-09-22T00:00:00Z"
  - id: ism-oscal
    resource: https://github.com/AustralianCyberSecurityCentre/ism-oscal/releases
    title: ISM OSCAL releases
    author: org:asd
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-04-10T00:00:00Z"
lesson:
  level: foundation
  time: 60 min
  objectives:
    - Describe the ISM's structure (principles, guidelines, controls with IDs and applicability markings) and release cadence.
    - Explain the ISM risk management framework steps and why agencies don't "comply" in a binary sense.
    - State the testing frequency controls (ISM-2118, ISM-2119, ISM-2153).
    - List the ISM agentic AI controls and the ASD post-quantum milestones and preferred algorithms.
  practice:
    - Download the ISM OSCAL catalog from GitHub and count the controls marked for PROTECTED in one guideline of your choice.
    - Compare the ISM with the NZISM in a table (owner, update cadence, classification markings, testing frequency, machine-readable format).
    - Draft a design checklist for an agentic pen-testing tool from ISM-2133 to ISM-2159 and ISM-2113.
  check:
    - What do the applicability markings NC, OS, P, S and TS mean?
    - How often does ISM-2118 now require penetration tests, and what was the previous frequency?
    - By when does ASD recommend ceasing traditional asymmetric cryptography, and how does that compare with US and UK targets?
  next: ["/australia/irap.md", "/new-zealand/nzism.md", "/practices/post-quantum-cryptography.md"]
---

# Summary

The **Information Security Manual (ISM)** is ASD's full cyber security control framework. It is written for Australian Government systems but ASD says any organisation can use it to protect IT and operational technology systems.[^ism-terminology] Where the [Essential Eight](/australia/essential-eight.md) is eight strategies, the ISM is a catalogue of over a thousand individual controls (1,143 control entries in the September 2026 OSCAL catalog) covering governance, people, physical, communications, hardening, system access, cryptography, gateways, software development and more.[^ism-catalog]

ASD updates it **quarterly** (March, June, September, December). The current release is **September 2026**, published with a change summary, a system security plan annex template and a cloud security controls matrix template.[^ism-landing] It is also published in machine-readable **OSCAL** format on GitHub, with baseline profiles for each classification and for Essential Eight ML1-ML3. The GitHub release notes carry the full quarterly change list, which is handy when cyber.gov.au is slow.[^ism-oscal][^ism-sep26]

# Structure

- **Cyber security principles** grouped as Govern, Identify, Protect, Detect, Respond.
- **Guidelines**, each with background and controls. Topics include cyber security roles, incidents, procurement and outsourcing, documentation, physical, personnel, communications infrastructure and systems, enterprise mobility, evaluated products, ICT equipment, media, system hardening, system management, system monitoring, system access, security assurance, software development, database systems, email, networking, cryptography, gateways and data transfers.
- **Controls** each have an ID (e.g. ISM-1731), a revision number, an update date and **applicability markings**: NC (non-classified), OS (OFFICIAL: Sensitive), P (PROTECTED), S (SECRET), TS (TOP SECRET).[^ism-catalog]
- **Terminology** glossary, refreshed with each release.[^ism-terminology]

# How it is used

The ISM is built around a **risk management framework**: define the system, select controls by classification and risk, implement, assess (often by an [IRAP](/australia/irap.md) assessor), authorise, monitor. Agencies don't "comply with the ISM" in a binary sense; they select applicable controls and document residual risk for the authorising officer. A security control assessment ends in a **security assessment report** covering scope, strengths and weaknesses, risks, control effectiveness and recommended remediation (ISM-1563).[^ism-catalog]

PROTECTED is the most common level for cloud and sensitive government workloads.

# For penetration testers

The ISM is one of the few frameworks that says how often you should be tested, and it now mentions AI-assisted testing:

- **ISM-2118** (amended September 2026): vulnerability assessments and penetration tests before a system is deployed, before significant changes are deployed, and **at least every six months** thereafter (previously annually). It applies at every classification.[^ism-sep26][^ism-catalog]
- **ISM-2119** (new June 2026): "Suitable AI models are used to augment vulnerability assessments and penetration tests."[^ism-catalog][^ism-jun26] This is direct ASD backing for AI-assisted testing, which matters if you are building an agentic testing tool.
- **ISM-2153** (new September 2026): threat hunting at least every three months, informed by current threat intelligence.[^ism-sep26]

Controls that make good test cases, from the September 2026 release:[^ism-sep26]

- **Active Directory**: review accounts with DCSync permissions at least every six months (ISM-1934); change the KRBTGT password at least every six months (ISM-1847).
- **AD Certificate Services**: disable web enrolment unless needed and require HTTPS with Extended Protection for Authentication (ISM-2130, the ESC8 relay class); review certificate templates at least every three months (ISM-2131); log enrolment events (ISM-2132).
- **OAuth and tokens**: users can't consent to third-party OAuth apps (ISM-2137); device code flow disabled unless needed (ISM-2140); tokens and session cookies bound to the issuing device (ISM-2147), all of which target modern phishing and token theft.
- **Kernel**: driver signature enforcement (ISM-2127) and limiting who can load kernel-mode code (ISM-2128), which address bring-your-own-vulnerable-driver attacks.
- **WMI**: permanent event subscriptions centrally logged (ISM-2129).
- **Remote access tools**: an allow list of RMM and remote access tools, with unauthorised ones blocked at gateways (ISM-2149, ISM-2150).
- **Management interfaces**: only reachable from a dedicated management network (ISM-2160).
- **Backups**: technically enforced immutability (ISM-2151) and segregated backup infrastructure with separate admin authentication (ISM-2152).
- **Secrets**: commit scanning for credentials, keys and secrets (ISM-2030); scan systems at least monthly for credentials stored in the clear (ISM-1875).

# Agentic AI controls (relevant to building an agentic tool)

The September 2026 release added controls that read like a design checklist for an agentic pen-testing tool:[^ism-sep26]

- Each AI agent gets a **unique identity** distinct from human users and other agents (ISM-2133), recorded in an **AI agent register** with owner, purpose, identities, credentials, and the tools, permissions and data it can reach (ISM-2134, ISM-2135).
- **Least agency**: agentic apps restricted to the minimum tools, functions and permissions (ISM-2156); tool calls limited by both the invoking user's access and agent-specific, task-scoped authorisation (ISM-2157).
- **Untrusted content**: anything an agent retrieves is treated as untrusted data, kept apart from system instructions, and must not be able to override instructions, policies, permissions or human approval requirements (ISM-2158). This is ASD's prompt-injection control.
- **Logging**: every tool invocation, external request and output centrally logged in enough detail for incident investigation (ISM-2159).
- **Human approval** before sensitive or high-impact actions (ISM-2113, amended).

# Recent notable changes

## September 2026[^ism-sep26]

Beyond the items above:

- **Incident remediation**: use trusted systems separate from the compromised one (ISM-1731); sequence remediation to reduce re-compromise while weighing business continuity (ISM-1732); replace the fixed seven-day full packet capture with enhanced monitoring until there is evidence the attacker is gone (ISM-1213).
- **Service providers**: restrict provider access to approved tools, source addresses and time windows (ISM-2124); treat unauthorised provider access as a cyber security incident (ISM-1576); log all provider access independently, where the provider can't alter it (ISM-2125).
- **Synthetic impersonation** (ISM-2126): staff handling banking details, payments or account changes are told voice and video can be faked, and must verify requestors through a pre-established method or independent trusted channel.
- **Workload credentials**: prefer short-lived, dynamically issued credentials (ISM-2141); centrally manage static ones (ISM-2142); unique per workload and environment (ISM-2143).
- **Software supply chain**: pin dependencies to approved versions (ISM-2154); reproducible builds (ISM-2155).
- **Networking**: MACsec added as an ASD-approved protocol with new configuration controls; network device firmware and config integrity checked against a known-good baseline at least monthly (ISM-2161); the control to disable unused IPv6 was rescinded.

An earlier version of this note described ISM-2125 as an amended network-capture control. That was wrong: ISM-2125 is a new service-provider logging control, and the network-capture change is ISM-1213.

## Post-quantum cryptography

ASD recommends **ceasing use of traditional asymmetric cryptography (RSA, DH, ECDH, ECDSA) by the end of 2030**, moving to ASD-approved post-quantum algorithms. ASD says the 2030 date already includes contingency for breakthroughs and other external factors, and organisations should add their own for internal delays.[^pqc-planning] This is notably earlier than the US and UK targets (2035).

ASD's interim milestones:[^pqc-planning]

- **By end of 2026**: a refined PQC transition plan.
- **By end of 2028**: transition started, critical systems and data first.
- **By end of 2030**: transition complete.

ISM controls (September 2026 catalog):[^ism-catalog]

- ML-KEM: use ML-KEM-768 or ML-KEM-1024, **preferably ML-KEM-1024** (ISM-1995).
- ML-DSA: use ML-DSA-65 or ML-DSA-87, **preferably ML-DSA-87**, hedged variant where possible (ISM-1991, ISM-1992).
- New cryptographic equipment and libraries must support **ML-DSA-87, ML-KEM-1024, SHA-384, SHA-512 and AES-256 by no later than 2030** (ISM-1917).
- A PQC transition plan is developed, implemented and maintained (ISM-2073), and FIPS 140-3 validation is preferred (ISM-1990).
- ASD does not recommend, but does not prohibit, post-quantum/traditional hybrid schemes.[^pqc-planning]

See [Post-quantum cryptography](/practices/post-quantum-cryptography.md).

# Who it applies to

- Non-corporate Commonwealth entities, via the [PSPF](/australia/pspf.md), which requires them to apply the ISM.
- Suppliers hosting or processing government data, via contracts and IRAP.
- State governments often reference it in their own frameworks.
- Defence industry (DISP).
- Everyone else: optional, but a rich control catalogue to borrow from.

# How to apply it

1. Pull the OSCAL catalog or the baseline profile for your classification (e.g. `ISM_PROTECTED-baseline-resolved-profile_catalog.json`) rather than working from the PDF.[^ism-oscal]
2. Read every quarterly change summary; the GitHub release notes are short.
3. For a test engagement against a government system, use the applicable controls as a source of test cases and say in the report which ISM controls each finding relates to.
4. Start a cryptographic inventory now: where RSA/ECC is used, how agile the crypto is, and the upgrade path.

# Relevance to physical security products

Government security teams assess connected products against ISM controls (hardening, event logging, cryptography, software development, networking). Long-lived devices that rely on RSA or ECC need a post-quantum plan before 2030 for Australian government customers.

# Related

- [Essential Eight](/australia/essential-eight.md)
- [IRAP](/australia/irap.md)
- [PSPF](/australia/pspf.md)
- [Post-quantum cryptography](/practices/post-quantum-cryptography.md)
- [AI security](/practices/ai-security.md)
- [Agentic pen-test agent](/offensive-security/agentic-pentest-agent.md)
- [ISO 27001](/frameworks/iso-27001.md)
- [Framework comparison](/frameworks/framework-comparison.md)

# Open questions

- Will the December 2026 release add more agentic AI or AI-assisted testing controls?

[^ism-landing]: Information security manual (ISM) landing page, ASD (read via Wayback Machine snapshot of 18 September 2026)
[^ism-sep26]: ISM OSCAL release v2026.09.4 - September 2026 ISM changes (GitHub release notes, published 3 September 2026)
[^ism-catalog]: ISM OSCAL catalog, September 2026 (v2026.09.4)
[^ism-jun26]: ISM OSCAL release v2026.06.18 - June 2026 ISM changes
[^ism-terminology]: ISM cyber security terminology (September 2026)
[^pqc-planning]: Planning for post-quantum cryptography, ASD, last updated 22 September 2025 (read via Wayback Machine snapshot of 25 September 2026)
[^ism-oscal]: ISM OSCAL releases
