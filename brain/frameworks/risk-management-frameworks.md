---
type: Framework
title: Cyber risk management frameworks
description: ISO 31000, ISO/IEC 27005, NIST SP 800-30 and the 800-37 RMF, and FAIR quantification — how cyber risk is identified, rated and decided on.
resource: https://www.iso.org/iso-31000-risk-management.html
tags: [risk, governance, quantification, fair, nist, iso]
sources:
  - id: iso-31000
    resource: https://www.iso.org/standard/65694.html
    title: ISO 31000:2018 Risk management — Guidelines
    author: org:iso
    last_modified: "2018-02-15T00:00:00Z"
  - id: iso-27005
    resource: https://www.iso.org/standard/80585.html
    title: ISO/IEC 27005:2022 Guidance on managing information security risks
    author: org:iso
    last_modified: "2022-10-25T00:00:00Z"
  - id: nist-800-30
    resource: https://csrc.nist.gov/pubs/sp/800/30/r1/final
    title: NIST SP 800-30 Rev. 1 Guide for Conducting Risk Assessments
    author: org:nist
    last_modified: "2012-09-17T00:00:00Z"
  - id: nist-800-37
    resource: https://csrc.nist.gov/pubs/sp/800/37/r2/final
    title: NIST SP 800-37 Rev. 2 Risk Management Framework for Information Systems and Organizations
    author: org:nist
    last_modified: "2018-12-20T00:00:00Z"
  - id: nist-csf2
    resource: https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf
    title: The NIST Cybersecurity Framework (CSF) 2.0
    author: org:nist
    last_modified: "2024-02-26T00:00:00Z"
  - id: nist-qsg-2026
    resource: https://www.nist.gov/news-events/news/2026/03/nist-releases-two-new-csf-20-quick-start-guides
    title: NIST releases two new CSF 2.0 quick-start guides (SP 1308 final)
    author: org:nist
    last_modified: "2026-03-23T00:00:00Z"
  - id: opengroup-fair-2025
    resource: https://blog.opengroup.org/2025/05/22/exciting-updates-for-the-open-fair-body-of-knowledge-and-certification-program
    title: Exciting updates for the Open FAIR Body of Knowledge and certification program
    author: org:the-open-group
    last_modified: "2025-05-22T00:00:00Z"
  - id: fair-inst-standards
    resource: https://www.fairinstitute.org/blog/fair-standards-update-new-artifacts-and-expanding-the-standards-committee
    title: "FAIR standards update: new artifacts and expanding the standards committee"
    author: org:fair-institute
  - id: fair-crm
    resource: https://www.fairinstitute.org/blog/how-the-fair-crm-framework-builds-on-and-complements-open-fair
    title: How the FAIR CRM framework builds on and complements Open FAIR
    author: org:fair-institute
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2028-10-10T00:00:00Z"
lesson:
  level: foundation
  time: 60 min
  objectives:
    - Say what ISO 31000, ISO/IEC 27005, NIST SP 800-30, NIST SP 800-37 and FAIR are each used for.
    - Write a risk statement in the form threat, vulnerability, impact, asset or objective.
    - Compare qualitative heat maps, semi-quantitative scales and FAIR quantification, with a weakness of each.
    - Explain why CVSS, EPSS and CISA KEV are not the same as risk.
  practice:
    - Rewrite three vague risks from a register you know (for example "cyber attack") as full risk statements, then rate them on anchored likelihood and consequence scales.
    - Run a FAIR analysis on one of those risks using the FAIR-U training app and compare its loss distribution with your heat-map rating.
    - Read NIST SP 800-30 Rev. 1 and fill in its threat source, threat event, vulnerability and impact chain for one product risk.
  check:
    - What are the seven steps of the NIST RMF?
    - In FAIR, what two factors multiply to give risk, and what makes up each?
    - Which risk framework dominates in NZ and Australia, and what older standard did it replace?
  next: ["/frameworks/nist-csf-2.md", "/practices/threat-modelling.md", "/frameworks/iso-27001.md"]
---

# Summary

Every security framework eventually says "based on risk". These are the frameworks that define what that means:

| Framework | Type | Use it for |
| --- | --- | --- |
| **ISO 31000:2018** | General enterprise risk management principles and process | The common language with your organisation's risk team and board[^iso-31000] |
| **ISO/IEC 27005:2022** | Information security risk management guidance | Running the risk process an ISO 27001 ISMS requires[^iso-27005] |
| **NIST SP 800-30 Rev. 1** | How to do a risk assessment (threats, vulnerabilities, likelihood, impact) | A detailed, structured qualitative assessment[^nist-800-30] |
| **NIST SP 800-37 Rev. 2 (RMF)** | Lifecycle for authorising and monitoring systems | US federal systems; the model behind "authority to operate"[^nist-800-37] |
| **FAIR** (Open FAIR / FAIR Institute) | Quantitative model for cyber risk in dollars | Comparing risks and justifying spend in financial terms[^opengroup-fair-2025] |

# Key points

## ISO 31000:2018

- Short, non-certifiable guidelines: **principles**, a **framework** (leadership, integration, design, implementation, evaluation, improvement) and a **process**.[^iso-31000]
- Process: establish scope, context and criteria → **risk assessment** (identify, analyse, evaluate) → **risk treatment** → monitoring and review, recording and reporting, communication and consultation throughout.
- Defines risk as the "effect of uncertainty on objectives" — risk can be positive as well as negative.
- Treatment options: avoid, take or increase (to pursue an opportunity), remove the source, change likelihood, change consequences, share (insurance, contracts), or retain (accept).

## ISO/IEC 27005:2022

- Applies the 31000 process to information security, aligned with ISO 27001:2022 clause 6 and 8.[^iso-27005]
- Describes two approaches to identifying risks: **event-based** (scenarios from threat sources) and **asset-based** (assets, threats, vulnerabilities). You can mix them.
- Introduces risk scenarios, risk owners, and links to the 27002 controls.

## NIST SP 800-30 Rev. 1

- Three tiers: organisation, mission/business process, information system.[^nist-800-30]
- Risk model: **threat source** → **threat event** → exploits **vulnerability** (with predisposing conditions) → causes **adverse impact**; likelihood combines likelihood of initiation and likelihood of success.
- Provides five-level qualitative scales (Very Low to Very High) and example tables for adversarial and non-adversarial threats. Dated (2012) but still the most practical template for a structured assessment.

## NIST Risk Management Framework (SP 800-37)

- Seven steps: **Prepare, Categorize, Select, Implement, Assess, Authorize, Monitor**.[^nist-800-37]
- Built around SP 800-53 controls and FIPS 199 categorisation (low/moderate/high). Mostly relevant if you sell to US government (e.g. FedRAMP, which follows it).
- Rev. 2 (December 2018) is the current final edition I could confirm; I could not confirm a Rev. 3.

## NIST CSF 2.0 and ERM

- CSF 2.0's **Govern** function makes cyber risk part of enterprise risk management (GV.RM: risk appetite, tolerance, strategy).[^nist-csf2]
- NIST SP 1308 (final March 2026) is a quick-start guide linking CSF to enterprise risk management and workforce management.[^nist-qsg-2026]

## FAIR (Factor Analysis of Information Risk)

- A model that breaks risk into measurable factors: **Risk = Loss Event Frequency × Loss Magnitude**.
  - Loss Event Frequency = Threat Event Frequency × Vulnerability (probability a threat event becomes a loss; the FAIR Institute's model calls this "Susceptibility").[^fair-crm]
  - Loss Magnitude = primary loss (response, replacement, productivity) + secondary loss (fines, reputation, lawsuits) × their frequency.
- Uses ranges and Monte Carlo simulation, so outputs are distributions ("10% chance of losing more than $2m this year"), not single numbers.
- **Standards**: The Open Group's O-RT (risk taxonomy) and O-RA (risk analysis); in May 2025 they released O-RT 3.1 and O-RA 2.1, updated only to address the CSF 2.0 Govern function.[^opengroup-fair-2025] The FAIR Institute also publishes **FAIR-CAM** (Controls Analytics Model, v1.0, for measuring how controls change risk) and is developing **FAIR-MAM** (Materiality Assessment Model, for estimating loss).[^fair-inst-standards]
- Certification: Open FAIR Foundation (Open Group).

## How cyber risk is rated in practice

| Method | How it works | Strengths | Weaknesses |
| --- | --- | --- | --- |
| **Qualitative heat map** | Likelihood (1–5) × Consequence (1–5) on a matrix; colours for Low/Medium/High/Extreme | Fast, familiar to boards, matches enterprise risk registers | Subjective; "ordinal maths" (multiplying ranks) is misleading; hard to compare risks |
| **Semi-quantitative** | Scales anchored to numbers (e.g. "Likely = 10–50% per year", "Major = $1–5m") | Better consistency; still simple | Still coarse |
| **Quantitative (FAIR)** | Ranges and simulation in dollars | Comparable, supports cost-benefit, insurance and materiality decisions | Needs data and skill; can create false precision |

Do not confuse **vulnerability severity** with risk:

- **CVSS** scores how bad a vulnerability is in the abstract.
- **EPSS** estimates the probability it will be exploited in the next 30 days.
- **CISA KEV** lists vulnerabilities known to be exploited.
- Risk needs the context: is it in your environment, exposed, and what would the impact be?

# What it means in NZ/AU

- **ISO 31000** is the dominant model in NZ and Australian public and private sectors; Standards Australia and Standards NZ have adopted it nationally (it replaced the older joint AS/NZS 4360). Most corporate risk registers, typically with 1–5 likelihood and consequence scales, are ISO 31000-style qualitative matrices.
- Australian Government entities follow the Commonwealth Risk Management Policy (built on ISO 31000), and the [ISM](/australia/ism.md) and [IRAP](/australia/irap.md) use a risk-based authorisation approach similar in spirit to the NIST RMF.
- NZ government agencies follow the [NZISM](/new-zealand/nzism.md) certification and accreditation process, which is also a risk-based authorisation model.
- FAIR has a small but growing NZ/AU following, mostly in banking, insurance and large enterprises; FAIR Institute chapters run in Australia.
- APRA CPS 230 (operational risk, in force July 2025) and CPS 234 push Australian financial entities towards more rigorous, measurable cyber risk.

# How to apply it

1. **Learn ISO 31000's vocabulary** — risk owner, risk appetite, inherent vs residual risk, treatment — because that is the language your organisation's risk committee uses.
2. **Write good risk statements**: "*Threat* exploits *vulnerability* causing *impact* to *asset/objective*". Bad: "Cyber attack". Good: "Ransomware operator gains access through unpatched VPN and encrypts the access-control management hosting environment, causing a multi-day outage for cloud customers."
3. **Rate with anchored scales**: define what each likelihood and consequence level means in numbers before scoring.
4. **Try a FAIR analysis** on one risk using a free tool (e.g. the FAIR-U training app) to feel the difference between a heat map and a loss distribution.
5. **Link risks to controls and work**: each treated risk should map to controls (CIS, ISO 27002, Essential Eight) and to backlog items, with a review date.
6. **Use threat intelligence** ([MITRE ATT&CK](/frameworks/mitre-attack.md), ASD/NCSC NZ threat reports) to ground likelihood, rather than gut feel.

# Related

- [NIST CSF 2.0](/frameworks/nist-csf-2.md)
- [ISO/IEC 27001](/frameworks/iso-27001.md)
- [Threat modelling](/practices/threat-modelling.md)
- [IRAP](/australia/irap.md)
- [NZISM](/new-zealand/nzism.md)
- [Framework comparison](/frameworks/framework-comparison.md)

# Open questions

- Has NIST published SP 800-37 Rev. 3, or a Rev. 2 of SP 800-30? Not confirmed during research.
- Is FAIR-MAM final yet?
- How do typical 1–5 corporate risk scales map to FAIR-style dollar ranges? Worth a worked example.

[^iso-31000]: ISO 31000:2018 Risk management — Guidelines
[^iso-27005]: ISO/IEC 27005:2022 Guidance on managing information security risks
[^nist-800-30]: NIST SP 800-30 Rev. 1 Guide for Conducting Risk Assessments
[^nist-800-37]: NIST SP 800-37 Rev. 2 Risk Management Framework for Information Systems and Organizations
[^nist-csf2]: The NIST Cybersecurity Framework (CSF) 2.0
[^nist-qsg-2026]: NIST releases two new CSF 2.0 quick-start guides (SP 1308 final)
[^opengroup-fair-2025]: Exciting updates for the Open FAIR Body of Knowledge and certification program
[^fair-inst-standards]: FAIR standards update: new artifacts and expanding the standards committee
[^fair-crm]: How the FAIR CRM framework builds on and complements Open FAIR
