---
type: Guide
title: The ISC2 CBK as a body of knowledge (CISSP's eight domains)
description: What each of the eight CISSP domains covers as a body of knowledge, the April 2024 outline and the updated outline that takes effect on 15 April 2027 (Domain 1 renamed, OT, AI and PQC added), and how to use the CBK as a breadth map.
resource: https://www.isc2.org/certifications/cissp/cissp-certification-exam-outline
tags: [body-of-knowledge, cissp, isc2, career, governance]
sources:
  - id: cissp-2024
    resource: https://www.isc2.org/certifications/cissp/cissp-certification-exam-outline
    title: CISSP Certification Exam Outline (effective 15 April 2024)
    author: org:isc2
    last_modified: "2024-04-15T00:00:00Z"
  - id: cissp-2027
    resource: https://www.isc2.org/Insights/2026/11/cissp-exam-outline-update
    title: CISSP exam outline update (effective 15 April 2027)
    author: org:isc2
    last_modified: "2026-11-24T00:00:00Z"
  - id: isc2-sfia9
    resource: https://sfia-online.org/en/assets/documents/mapping-documents/isc2-certification-mappings-to-sfia-v9-2025.pdf
    title: ISC2 certification mappings to SFIA v9 (2025)
    author: org:sfia-foundation
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-12-13T00:00:00Z"
lesson:
  level: foundation
  time: 40 min
  objectives:
    - Name the eight CISSP domains and say what each covers.
    - Describe what changes in the outline that takes effect on 15 April 2027.
    - Use the domains as a breadth check alongside CyBOK.
  practice:
    - For each domain, write three bullet points from your own experience and one gap; turn the gaps into study items.
    - Compare Domain 3 topics with CyBOK's Systems Security and Infrastructure Security KAs and note what each covers that the other does not.
  check:
    - Which domain was renamed for 2027, and what is its new name?
    - Which domain gains OT, autonomous systems and post-quantum cryptography in 2027?
  next: ["/qualifications/isc2.md", "/bodies-of-knowledge/comparison.md", "/bodies-of-knowledge/cybok.md"]
---

# Summary

ISC2 calls its body of knowledge the **CBK** (Common Body of Knowledge). For the CISSP it is organised into eight domains, published as an exam outline. The outline is the closest thing ISC2 publishes to a public CBK, so it is used here as a map of what a security manager or architect is expected to know.[^cissp-2024]

This note covers the content. For the certification itself (eligibility, exam format, costs, endorsement and CPE), see [ISC2 qualifications](/qualifications/isc2.md).

The CBK is broad and managerial. It is good at governance, risk, assurance and architecture vocabulary, and thin on hands-on technique. Treat it as the "manager's breadth" layer on top of [CyBOK](/bodies-of-knowledge/cybok.md)'s foundations.

# Outlines in force

- **Current outline**: effective 15 April 2024.[^cissp-2024]
- **Updated outline**: ISC2 announced it on 24 November 2026; it applies to anyone sitting the exam on or after **15 April 2027**. Still eight domains; only Domain 1 is renamed.[^cissp-2027]

| # | Domain | 2024 weight | 2027 weight |
| --- | --- | --- | --- |
| 1 | Security and Risk Management (2027: **Security Governance and Risk Management**) | 16% | 13.6% |
| 2 | Asset Security | 10% | 12% |
| 3 | Security Architecture and Engineering | 13% | 12.8% |
| 4 | Communication and Network Security | 13% | 12.8% |
| 5 | Identity and Access Management (IAM) | 13% | 13.6% |
| 6 | Security Assessment and Testing | 12% | 11.2% |
| 7 | Security Operations | 13% | 12.8% |
| 8 | Software Development Security | 10% | 11.2% |

Sources: 2024 outline and the November 2026 update article.[^cissp-2024][^cissp-2027]

# What each domain covers

Topic lists are from the April 2024 outline, with 2027 additions marked.[^cissp-2024][^cissp-2027]

**1. Security (Governance and) Risk Management.** Professional ethics; security concepts; governance; legal, regulatory and compliance; investigation types; policies; business continuity requirements; personnel security; risk management; threat modelling; supply chain risk; security awareness and training. *2027 adds:* AI ethics, supply chain reputational risk, and measuring how well awareness and training work.

**2. Asset Security.** Classifying information and assets; handling requirements; secure provisioning; data lifecycle; asset retention; data security controls. *2027 adds:* asset retention and retirement, and cloud-native protection through CNAPP.

**3. Security Architecture and Engineering.** Secure design principles; security models; selecting controls; system security capabilities; architecture vulnerabilities; cryptography and cryptanalytic attacks; site and facility design; system lifecycle. *2027 adds:* **operational technology**, autonomous systems, cloud architectures, **post-quantum cryptography**, HSMs, adversarial AI and model poisoning, rotation of duties and two-person integrity.

**4. Communication and Network Security.** Secure network architecture; network components; secure communication channels. *2027:* terminology refined, software-defined security placed within network architecture.

**5. Identity and Access Management.** Physical and logical access control; identification and authentication; federated identity; authorisation models; the provisioning lifecycle; authentication systems. *2027:* clarifies responsibilities across provisioning, control, review and revocation.

**6. Security Assessment and Testing.** Assessment, test and audit strategies; control testing; collecting security process data; analysing and reporting test output; audits. *2027:* mainly terminology.

**7. Security Operations.** Investigations; logging and monitoring; configuration management; operations concepts; resource protection; incident management; detective and preventive measures; patch and vulnerability management; change management; recovery and disaster recovery; continuity exercises; **physical security** and personnel safety. *2027 adds:* SOAR, EDR and XDR, immutable backups, warm sites and recovery metrics.

**8. Software Development Security.** Security in the SDLC; development ecosystem controls; measuring software security; the impact of acquired software; secure coding. *2027 adds:* NIST SSDF, shift-left practices, memory-safe languages and Function as a Service.

# Why it matters for a cyber-physical strand

Physical security turns up in three domains: site and facility design (Domain 3), physical access control (Domain 5) and physical security operations (Domain 7). The 2027 outline adds OT explicitly to Domain 3.[^cissp-2027] For depth, go to the [physical security standards](/standards/physical-security-standards.md) and [OT standards](/standards/ot-and-critical-infrastructure.md) notes; the CBK only gives the vocabulary.

# How to use it as a body of knowledge

1. Use the domain list as a **breadth checklist** once a year. If you cannot explain every bullet above to a non-specialist, that is a gap.
2. Use it to **translate between worlds**. Boards, auditors and procurement teams often speak CISSP-domain language; testers and engineers speak CyBOK or NICE. Being fluent in both is part of being senior.
3. For ANZ job applications, ISC2's mapping of its certifications to SFIA 9 helps translate CISSP knowledge into SFIA skills and levels.[^isc2-sfia9]

# Related

- [ISC2 qualifications](/qualifications/isc2.md)
- [Skills and knowledge areas](/career/skills-and-knowledge-areas.md), which maps the bundle's knowledge areas to the eight domains
- [Comparison of bodies of knowledge](/bodies-of-knowledge/comparison.md)

[^cissp-2024]: ISC2, CISSP Certification Exam Outline (effective 15 April 2024)
[^cissp-2027]: ISC2, CISSP exam outline update (24 November 2026)
[^isc2-sfia9]: SFIA Foundation, ISC2 certification mappings to SFIA v9 (2025)
