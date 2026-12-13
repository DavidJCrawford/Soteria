---
type: Legislation
title: Cyber Security Act 2024
description: Australia's first standalone cyber law - smart device security standards (in force 4 March 2026), 72-hour ransomware payment reporting (from 30 May 2025, enforcement phase from 1 January 2026), limited use protections and the Cyber Incident Review Board (established May 2026).
resource: https://www.legislation.gov.au/C2024A00098/latest/text
tags: [australia, legislation, ransomware, iot, incident-reporting]
sources:
  - id: csa-text
    resource: https://www.legislation.gov.au/C2024A00098/latest/text
    title: Cyber Security Act 2024 (Cth)
    author: org:commonwealth-parliament
  - id: ransomware-factsheet
    resource: https://www.homeaffairs.gov.au/cyber-security-subsite/files/factsheet-ransomware-payment-reporting.pdf
    title: Ransomware payment reporting factsheet
    author: org:home-affairs
  - id: minter-ransom
    resource: https://www.minterellison.com/articles/mandatory-ransomware-payment-reporting-obligations-in-force
    title: "Pay and tell: mandatory ransomware payment reporting obligations in force"
    author: org:minterellison
    last_modified: "2025-05-30T00:00:00Z"
  - id: clyde-ransom
    resource: https://www.clydeco.com/en/insights/2025/09/introduction-of-the-mandatory-ransomware-and-cyber
    title: Introduction of mandatory ransomware and cyber extortion payment reporting
    author: org:clyde-co
    last_modified: "2025-09-01T00:00:00Z"
  - id: smart-devices
    resource: https://www.homeaffairs.gov.au/about-us/our-portfolios/cyber-security/security-standards-for-smart-devices
    title: Security standards for smart devices
    author: org:home-affairs
  - id: hamilton-smart
    resource: https://hamiltonlocke.com.au/from-wrist-to-risk-a-new-security-regime-for-smart-devices/
    title: "From wrist to risk: a new security regime for smart devices"
    author: org:hamilton-locke
  - id: cirb
    resource: https://www.homeaffairs.gov.au/cyber-security-subsite/Pages/cyber-incident-review-board.aspx
    title: Cyber Incident Review Board
    author: org:home-affairs
  - id: cirb-minister
    resource: https://minister.homeaffairs.gov.au/TonyBurke/Pages/cyber-incident-review-board-established.aspx
    title: Cyber Incident Review Board established
    author: org:minister-for-home-affairs
    last_modified: "2026-05-01T00:00:00Z"
  - id: limited-use-ncsc
    resource: https://www.homeaffairs.gov.au/cyber-security-subsite/files/factsheet-limited-use-ncsc.pdf
    title: Limited use - National Cyber Security Coordinator factsheet
    author: org:home-affairs
  - id: limited-use-asd
    resource: https://www.asd.gov.au/news/2024-12-10-limited-use-obligation-now-law
    title: Limited use obligation is now law
    author: org:asd
    last_modified: "2024-12-10T00:00:00Z"
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-04-10T00:00:00Z"
lesson:
  level: foundation
  time: 45 min
  objectives:
    - List the Act's main parts (smart devices, ransomware reporting, limited use, Cyber Incident Review Board, regulatory powers) and their commencement status.
    - "State the ransomware payment reporting rules: who must report, trigger, 72-hour deadline, where to report, penalty and phasing."
    - Name the three smart device security requirements and the product scope and exclusions.
    - Explain the purpose of the Cyber Incident Review Board and its no-fault approach.
  practice:
    - "Draft a ransomware payment reporting checklist for an Australian incident response plan: eligibility test, 72-hour clock, the case where an insurer pays on your behalf, and the information to collect."
    - Compliance-map a consumer smart product you own against the three smart device requirements (unique password, vulnerability disclosure, defined support period).
    - Compare the AU smart device rules with NZ's position by reading the IoT device standards concept and noting where NZ has or lacks an equivalent.
  check:
    - Does the Act ban ransomware payments? What does it require instead?
    - Which products are excluded from the smart device standard, and does a product made before 4 March 2026 need to comply?
    - Why is the limited use obligation not a safe harbour?
  next: ["/australia/soci-act.md", "/frameworks/iot-device-standards.md", "/practices/incident-response.md"]
---

# Summary

The **Cyber Security Act 2024 (Cth)** is Australia's first standalone cyber security law, passed in November 2024 as part of a package with SOCI Act amendments and an amendment to the Intelligence Services Act. It delivers several Horizon 1 measures of the [Cyber Security Strategy](/australia/cyber-security-strategy-2023-2030.md).[^csa-text]

| Part | Subject | Status (Oct 2026) |
| --- | --- | --- |
| 2 | Security standards for smart devices | Rules in force **4 March 2026**[^smart-devices] |
| 3 | Ransomware payment reporting | In force **30 May 2025**; enforcement phase from **1 January 2026**[^ransomware-factsheet] |
| 4 | Coordination of significant incidents, limited use by the National Cyber Security Coordinator | In force since late 2024[^limited-use-ncsc] |
| 5 | Cyber Incident Review Board | Board established **May 2026**[^cirb-minister] |
| 6 | Regulatory powers (investigation, infringement notices, injunctions, civil penalties) | In force |

The Department of Home Affairs is the regulator.

# Part 3: ransomware payment reporting

**Who**: a "reporting business entity" that carries on business in Australia with annual turnover above **$3 million**, plus responsible entities for **critical infrastructure assets** under the SOCI Act regardless of turnover. Commonwealth and state bodies are excluded.[^minter-ransom][^ransomware-factsheet]

**Trigger**: the entity makes a ransomware or cyber extortion payment, or becomes aware one was made on its behalf (e.g. by an insurer or incident responder), in connection with a cyber security incident affecting it.

**Deadline**: **72 hours** after making the payment or becoming aware of it.[^ransomware-factsheet]

**Where**: to ASD via its online form on cyber.gov.au. ASD receives; Home Affairs enforces.[^ransomware-factsheet]

**What**: entity details, the incident, the demand and payment (amount, form, e.g. cryptocurrency), communications with the extortionist, and known impacts. Details are in the Cyber Security (Ransomware Payment Reporting) Rules 2025.

**Penalty**: civil penalty of **60 penalty units** (about $19,800 at $330 per unit) for failing to report.[^minter-ransom]

**Phasing**: Phase 1 "education first" ran 30 May to 31 December 2025, focusing on guidance rather than enforcement except for egregious non-compliance. **Phase 2 started 1 January 2026** with a compliance and enforcement focus. There was never a formal grace period from the obligation itself.[^ransomware-factsheet][^clyde-ransom]

**Protections**: information in a ransomware payment report can only be used and disclosed for limited purposes and is not admissible against the entity in most civil or criminal proceedings. Reporting a payment does not make paying legal; paying sanctioned entities can still breach sanctions law.

Note: the law requires **reporting** payments, not banning them. Government still discourages paying.

# Part 2: smart device security standards

**Rules**: the Cyber Security (Security Standards for Smart Devices) Rules 2025, registered March 2025, **commenced 4 March 2026** after a 12-month transition.[^smart-devices][^hamilton-smart]

**Scope**: "relevant connectable products" (internet- or network-connectable) **intended for personal, domestic or household use**, manufactured on or after 4 March 2026 and supplied in Australia. Excludes desktop and laptop computers, smartphones and tablets (and other listed exclusions in section 8 of the Rules). Products made before 4 March 2026 don't need to comply.[^smart-devices]

**Requirements** (aligned with ETSI EN 303 645 and the UK PSTI regime):[^hamilton-smart]

1. **No universal default passwords**: each device must have a unique password or require the user to set one.
2. **Vulnerability disclosure**: a published way for anyone to report security issues, with acknowledgment and status updates.
3. **Defined support period**: publish how long the product will receive security updates; the period cannot be shortened once declared.

Manufacturers and suppliers must provide a **statement of compliance** with the product. Home Affairs can issue compliance, stop and recall notices, including against overseas manufacturers.[^smart-devices]

# Part 4: limited use and the National Cyber Security Coordinator

Entities affected by a significant cyber incident can voluntarily share information with the National Cyber Security Coordinator. That information can only be recorded, used or disclosed for limited purposes (e.g. responding to the incident) and cannot be used for regulatory action against the entity, with exceptions such as criminal law enforcement.[^limited-use-ncsc] A parallel limited-use obligation applies to **ASD** under the amended Intelligence Services Act.[^limited-use-asd] Neither is a safe harbour: mandatory reporting under SOCI, privacy law and continuous disclosure still applies.

# Part 5: Cyber Incident Review Board (CIRB)

An independent advisory body that conducts **no-fault post-incident reviews** of significant cyber incidents, publishing lessons and recommendations without assigning blame or including personal or classified information. Reviews start only after initial response and investigation are complete.[^cirb]

Established May 2026: the Minister announced on 1 May 2026 the chair, **Narelle Devine** (Telstra CISO), and standing members including Debi Ashenden, Valeska Bloch, Jessica Burleigh, Darren Kane, Berin Lautenbach and Nathan Morelli.[^cirb-minister] The Board can compel information from entities once a review is underway. No completed review had been reported as of October 2026.

# Relevance to physical security products

- **Ransomware reporting applies to any vendor's Australian operations with turnover above $3m.** The 72-hour clock should be in the incident response plan, including the case where an insurer pays on the business's behalf. See [Incident response](/practices/incident-response.md).
- **Smart device standard**: most access control and alarm products are commercial, not "personal, domestic or household", so likely out of scope. But any consumer-facing product (e.g. a residential intercom, home security add-on, consumer app-connected device) would need to comply. Even where not required, the three requirements are a sensible baseline and customers will ask for them. See [IoT device standards](/frameworks/iot-device-standards.md).
- **Vulnerability disclosure and support periods**: worth publishing for all products anyway; they are also expected under the EU Cyber Resilience Act.
- **CIRB**: a significant incident involving a vendor's systems at a customer site could be reviewed, and the vendor could be compelled to provide information.

# Related

- [SOCI Act](/australia/soci-act.md) (amended in the same package)
- [ASD and ACSC](/australia/asd-acsc.md)
- [Cyber Security Strategy 2023–2030](/australia/cyber-security-strategy-2023-2030.md)
- [Privacy Act and NDB](/australia/privacy-act-and-ndb.md)
- [IoT device standards](/frameworks/iot-device-standards.md)
- [Incident response](/practices/incident-response.md)

# Open questions

- Exact commencement date of Parts 1, 4–7 (reported as the day after Royal Assent on 29 November 2024; legislation.gov.au text could not be rendered to confirm).
- Current Commonwealth penalty unit value (indexed; $330 used above).
- Will the government extend the smart device standard to commercial / enterprise IoT? No sign yet.
- Which incident will the CIRB review first?

[^csa-text]: Cyber Security Act 2024 (Cth)
[^ransomware-factsheet]: Ransomware payment reporting factsheet
[^minter-ransom]: Pay and tell: mandatory ransomware payment reporting obligations in force
[^clyde-ransom]: Introduction of mandatory ransomware and cyber extortion payment reporting
[^smart-devices]: Security standards for smart devices
[^hamilton-smart]: From wrist to risk: a new security regime for smart devices
[^cirb]: Cyber Incident Review Board
[^cirb-minister]: Cyber Incident Review Board established
[^limited-use-ncsc]: Limited use - National Cyber Security Coordinator factsheet
[^limited-use-asd]: Limited use obligation is now law
