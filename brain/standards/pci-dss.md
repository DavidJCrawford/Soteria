---
type: Standard
title: PCI DSS v4.0.1
description: The card industry's data security standard, its six goals and 12 requirements, the 51 future-dated requirements that became mandatory on 31 March 2025, the SAQ A change, and why it matters to NZ and Australian merchants and service providers.
resource: https://www.pcisecuritystandards.org/document_library/
tags: [standards, payments, controls, compliance, new-zealand, australia]
sources:
  - id: pci-library
    resource: https://www.pcisecuritystandards.org/document_library/
    title: PCI SSC document library (PCI DSS v4.0.1; free with licence agreement)
    author: org:pci-ssc
  - id: pci-401
    resource: https://blog.pcisecuritystandards.org/just-published-pci-dss-v4-0-1
    title: "Just published: PCI DSS v4.0.1"
    author: org:pci-ssc
    last_modified: "2024-06-11T00:00:00Z"
  - id: pci-fdr
    resource: https://blog.pcisecuritystandards.org/now-is-the-time-for-organizations-to-adopt-the-future-dated-requirements-of-pci-dss-v4-x
    title: Now is the time for organizations to adopt the future-dated requirements of PCI DSS v4.x
    author: org:pci-ssc
  - id: pci-saqa
    resource: https://blog.pcisecuritystandards.org/important-updates-announced-for-merchants-validating-to-self-assessment-questionnaire-a
    title: Important updates announced for merchants validating to Self-Assessment Questionnaire A
    author: org:pci-ssc
    last_modified: "2025-01-30T00:00:00Z"
  - id: pci-about
    resource: https://www.pcisecuritystandards.org/about_us/
    title: About PCI SSC
    author: org:pci-ssc
  - id: pci-crypto
    resource: https://blog.pcisecuritystandards.org/pci-ssc-issues-statement-on-acceptable-cryptography
    title: PCI SSC issues statement on acceptable cryptography
    author: org:pci-ssc
    last_modified: "2026-12-08T00:00:00Z"
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-12-13T00:00:00Z"
lesson:
  level: practitioner
  time: 40 min
  objectives:
    - List the 12 PCI DSS requirements under their six goals.
    - Explain what became mandatory on 31 March 2025 and what changed for SAQ A merchants.
    - Explain who enforces PCI DSS and why it binds NZ and AU businesses.
  practice:
    - Pick an e-commerce checkout you know and work out whether it is SAQ A eligible, then list what requirements 6.4.3 and 11.6.1 would ask of a merchant that is not.
    - List every place cryptography is used in a payment environment you know, following the PCI SSC's December 2026 statement, as a first draft of a requirement 12.3.3 inventory.
  check:
    - When did PCI DSS v4.0 retire, and what is the only supported version now?
    - How many of the 64 new v4.x requirements were future-dated?
  next: ["/frameworks/iso-27001.md", "/frameworks/soc2-and-assurance.md", "/standards/crypto-standards.md"]
---

# Summary

The Payment Card Industry Data Security Standard (PCI DSS) sets security requirements for anyone who stores, processes or transmits payment card data, or who can affect its security. It is written by the PCI Security Standards Council (PCI SSC), founded by American Express, Discover, JCB, Mastercard and Visa.[^pci-about]

- **Current version: v4.0.1**, published June 2024 as a limited revision of v4.0 (March 2022). It fixed errors and clarified guidance; it added or removed no requirements.[^pci-401]
- **v4.0 retired on 31 December 2024**; v4.0.1 is the only supported version.[^pci-401]
- **31 March 2025**: the future-dated requirements became mandatory. 51 of the 64 new requirements in v4.x were future-dated.[^pci-fdr][^pci-401]

# Six goals, 12 requirements

| Goal | # | Requirement |
| --- | --- | --- |
| Build and maintain a secure network and systems | 1 | Install and maintain network security controls |
| | 2 | Apply secure configurations to all system components |
| Protect account data | 3 | Protect stored account data |
| | 4 | Protect cardholder data with strong cryptography during transmission over open, public networks |
| Maintain a vulnerability management program | 5 | Protect all systems and networks from malicious software |
| | 6 | Develop and maintain secure systems and software |
| Implement strong access control measures | 7 | Restrict access to system components and cardholder data by business need to know |
| | 8 | Identify users and authenticate access to system components |
| | 9 | Restrict physical access to cardholder data |
| Regularly monitor and test networks | 10 | Log and monitor all access to system components and cardholder data |
| | 11 | Test security of systems and networks regularly |
| Maintain an information security policy | 12 | Support information security with organisational policies and programs |

Source: PCI DSS v4.0.1 in the PCI SSC document library.[^pci-library]

v4.x also introduced the **customised approach**, letting an entity meet a requirement's stated objective with its own control, validated by the assessor, as an alternative to the defined approach.[^pci-401]

# What changed on 31 March 2025

The future-dated requirements include many that ask for documented roles and responsibilities, targeted risk analyses, and an annual scope confirmation (12.5.2).[^pci-fdr] Commonly discussed examples, which you should check against the standard itself:[^pci-library]

- **6.4.3 and 11.6.1**: manage and monitor scripts on payment pages, and detect unauthorised changes to payment pages, to counter web skimming.
- **8.4.2**: MFA for all access into the cardholder data environment. v4.0.1 added a note that this does not apply to accounts that only use phishing-resistant authentication.[^pci-401]
- **5.4.1**: mechanisms to detect and protect people against phishing.
- **12.3.3**: an inventory of cipher suites and protocols, monitoring of their viability, and a plan to respond to expected cryptographic vulnerabilities.[^pci-crypto]

v4.0.1 also reverted the 30-day patching rule (6.3.3) to apply only to critical vulnerabilities, as in v3.2.1.[^pci-401]

## SAQ A merchants

In January 2025 the Council removed 6.4.3, 11.6.1 and the supporting targeted risk analysis (12.3.1) from **SAQ A**, the short questionnaire for merchants that fully outsource card capture. In exchange, merchants must confirm their site is not susceptible to script attacks that could affect their e-commerce systems. The new SAQ A took effect on 31 March 2025.[^pci-saqa]

## Cryptography and post-quantum

On 8 December 2026 the Council said it is not changing its published minimums for acceptable cryptography, but that the urgency of planning a post-quantum migration has increased. It pointed entities to its cryptography guidance (six crypto-agility recommendations) and to requirement 12.3.3, and listed systems that should be in the crypto inventory, including MFA and passkeys, code and firmware signing, **physical access control**, key distribution, TLS and encryption at rest.[^pci-crypto] See [crypto standards](/standards/crypto-standards.md).

# Who enforces it

PCI SSC writes and maintains the standards; it does not monitor or enforce them. Whether an organisation must comply, and how it validates (SAQ, QSA assessment, ASV scans), is decided by whoever runs a compliance programme: a payment brand, an acquirer or another entity.[^pci-about] In practice a merchant's acquiring bank sets the requirement through the merchant agreement, and service providers get it through contracts with merchants and acquirers.

# What it means in NZ/AU

- PCI DSS is not law in New Zealand or Australia, but any business that accepts card payments through a bank or payment provider will be bound by it through its merchant agreement, as in other countries.
- NZ and AU businesses that host or touch card data for others (payment gateways, MSPs, cloud and SaaS platforms, call centres) are **service providers** and usually need a QSA-assessed Report on Compliance.
- Requirement 9 (physical access) and 12.3.3 (crypto inventory, which the Council says should include physical access control) bring physical security systems at card-data sites into scope.[^pci-crypto]
- PCI DSS maps well to [ISO 27001](/frameworks/iso-27001.md) and the [Essential Eight](/australia/essential-eight.md), but neither replaces it; card brands want PCI validation.

# How to apply it

1. **Shrink scope first.** Tokenisation, hosted payment pages and network segmentation reduce the cardholder data environment.
2. Work out your validation type with your acquirer before you start.
3. For e-commerce, decide whether you can genuinely meet the SAQ A eligibility criteria; if not, plan for 6.4.3 and 11.6.1.
4. Build the 12.3.3 crypto inventory now; it doubles as the start of a [post-quantum](/practices/post-quantum-cryptography.md) migration plan.

# Related

- [SOC 2 and assurance](/frameworks/soc2-and-assurance.md)
- [Third-party risk](/practices/third-party-risk.md)
- [Standards and frameworks landscape](/standards/landscape.md)

# Open questions

- No PCI DSS v4.1 or v5 was announced as at December 2026; the Council's most recent standards-related posts were guidance and the cryptography statement.

[^pci-library]: PCI SSC, document library (PCI DSS v4.0.1)
[^pci-401]: PCI SSC, Just published: PCI DSS v4.0.1 (11 June 2024)
[^pci-fdr]: PCI SSC, Now is the time to adopt the future-dated requirements of PCI DSS v4.x
[^pci-saqa]: PCI SSC, Important updates for merchants validating to SAQ A (30 January 2025)
[^pci-about]: PCI SSC, About us
[^pci-crypto]: PCI SSC, Statement on acceptable cryptography (8 December 2026)
