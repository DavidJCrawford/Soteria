---
type: Standard
title: AI security and governance standards
description: A map of the standards and references for securing and governing AI systems, including ISO/IEC 42001, the NIST AI RMF (with its December 2026 "SI RMF 2.0" draft) and the GenAI profile, the EU AI Act timeline after the 2026 Omnibus, the OWASP LLM and agentic Top 10s, MITRE ATLAS, CSA's AI Controls Matrix, and the joint ASD and NCSC guidance.
tags: [standards, ai, governance, llm, agents, new-zealand, australia, eu]
sources:
  - id: iso-42001
    resource: https://www.iso.org/standard/42001
    title: ISO/IEC 42001:2023 Artificial intelligence - Management system (catalogue page; paywalled)
    author: org:iso
    last_modified: "2023-12-01T00:00:00Z"
  - id: evs-42001
    resource: https://www.evs.ee/en/evs-en-iso-iec-42001-2026
    title: EN ISO/IEC 42001:2026 (European adoption; read via search excerpt)
    author: org:evs
  - id: nist-ai-rmf
    resource: https://www.nist.gov/itl/ai-risk-management-framework
    title: NIST AI Risk Management Framework page (now headed "SI Risk Management Framework")
    author: org:nist
  - id: nist-600-1
    resource: https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence
    title: "NIST AI 600-1: AI RMF Generative Artificial Intelligence Profile"
    author: org:nist
    last_modified: "2024-07-26T00:00:00Z"
  - id: eu-ai-timeline
    resource: https://artificialintelligenceact.eu/implementation-timeline/
    title: EU AI Act implementation timeline (tracker, updated 31 August 2026)
    author: org:future-of-life-institute
    last_modified: "2026-08-31T00:00:00Z"
  - id: eu-ai-omnibus
    resource: https://natlawreview.com/article/eu-digital-omnibus-ai-enters-force
    title: "EU Digital Omnibus on AI enters into force (K&L Gates, on Regulation (EU) 2026/1744; as cited in the bundle's AI security note)"
    author: org:kl-gates
    last_modified: "2026-07-31T00:00:00Z"
  - id: owasp-llm
    resource: https://genai.owasp.org/llm-top-10/
    title: OWASP Top 10 for LLM Applications 2025
    author: org:owasp
  - id: owasp-agentic
    resource: https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/
    title: OWASP Top 10 for Agentic Applications for 2026
    author: org:owasp
  - id: atlas-data
    resource: https://github.com/mitre-atlas/atlas-data
    title: MITRE ATLAS data (release v2026.11, 27 November 2026)
    author: org:mitre
    last_modified: "2026-11-27T00:00:00Z"
  - id: csa-star
    resource: https://cloudsecurityalliance.org/star
    title: CSA STAR program (STAR for AI and the AI Controls Matrix)
    author: org:csa
  - id: ncsc-deploying-ai
    resource: https://www.ncsc.govt.nz/protect-your-organisation/deploying-ai-systems-securely/
    title: Deploying AI systems securely (joint guidance)
    author: org:ncsc-nz
  - id: ncsc-ai-data
    resource: https://www.ncsc.govt.nz/protect-your-organisation/ai-data-security/
    title: AI data security (joint guidance)
    author: org:ncsc-nz
  - id: ncsc-ai-ot
    resource: https://www.ncsc.govt.nz/protect-your-organisation/principles-for-the-secure-integration-of-ai-in-ot/
    title: Principles for the secure integration of AI in OT (joint guidance)
    author: org:ncsc-nz
  - id: ncsc-agentic
    resource: https://www.ncsc.govt.nz/protect-your-organisation/careful-adoption-of-agentic-ai-services/
    title: Careful adoption of agentic AI services (joint guidance)
    author: org:ncsc-nz
  - id: ism-oscal
    resource: https://github.com/AustralianCyberSecurityCentre/ism-oscal/releases/tag/v2026.09.4
    title: Information Security Manual, September 2026 (ASD OSCAL catalog; AI controls as summarised in the bundle's AI security note)
    author: org:asd
    last_modified: "2026-09-03T00:00:00Z"
  - id: cissp-2027
    resource: https://www.isc2.org/Insights/2026/11/cissp-exam-outline-update
    title: CISSP exam outline update (effective 15 April 2027)
    author: org:isc2
    last_modified: "2026-11-24T00:00:00Z"
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-06-13T00:00:00Z"
lesson:
  level: practitioner
  time: 40 min
  objectives:
    - Place each AI standard as management system, risk framework, regulation, threat catalogue or control set.
    - State the current EU AI Act application dates after the 2026 Omnibus.
    - Name the OWASP LLM Top 10 (2025) items and explain how ATLAS differs.
  practice:
    - For an LLM feature you know, map its main risks to the OWASP LLM Top 10 and to at least three ATLAS techniques, and name the ISO/IEC 42001 or NIST AI RMF activity that would manage each.
  check:
    - Which ISO standard is certifiable for AI governance, and when was it published?
    - When do the EU AI Act's Annex III high-risk obligations now apply?
  next: ["/practices/ai-security.md", "/frameworks/owasp.md", "/standards/iso-27000-family.md"]
---

# Summary

AI security standards fall into five kinds. Knowing which kind you are looking at saves a lot of confusion.

| Kind | Examples | Use it to |
| --- | --- | --- |
| Management system (certifiable) | ISO/IEC 42001 | Prove to customers that AI is governed |
| Risk framework | NIST AI RMF, AI 600-1 | Structure AI risk work |
| Regulation | EU AI Act | Know legal obligations when selling into the EU |
| Threat and vulnerability catalogues | OWASP LLM and Agentic Top 10, MITRE ATLAS | Threat model and test AI systems |
| Control sets and guidance | CSA AICM, ASD ISM AI controls, joint Five Eyes guidance | Choose and check controls |

The practice of securing LLM apps and agents is in [AI security](/practices/ai-security.md). This note is the standards map.

# The standards

## ISO/IEC 42001:2023 (AI management system)

Published December 2023, it is the certifiable management system standard for organisations that develop, provide or use AI.[^iso-42001] Europe adopted it unchanged as EN ISO/IEC 42001:2026.[^evs-42001] It follows the same structure as ISO 27001, so organisations usually integrate it with an existing ISMS. CSA accepts 42001 (alone or with 27001) as a route to STAR for AI Level 2.[^csa-star] See [ISO 27000 family](/standards/iso-27000-family.md).

## NIST AI RMF and the Generative AI Profile

- **AI RMF 1.0** (January 2023) is voluntary and organised around Govern, Map, Measure and Manage.[^nist-600-1]
- **NIST AI 600-1** (26 July 2024) is the cross-sector Generative AI Profile of the AI RMF.[^nist-600-1]
- **December 2026 change:** NIST's AI RMF page is now headed "SI Risk Management Framework". On 9 December 2026 NIST released a draft **"Super Intelligence Risk Management Framework (SI RMF) 2.0"**, described as the first update to the 2023 framework and a response to the July 2025 White House AI Action Plan. Comments are due 8 February 2027. The page also mentions a concept note for a critical infrastructure profile and a profile for "generative SI".[^nist-ai-rmf] Expect terminology churn; many documents will keep saying "AI RMF" for some time.

## EU AI Act

The Act entered into force on 1 August 2024. As amended by the AI Omnibus (Regulation (EU) 2026/1744, in force 27 July 2026), the main application dates are:[^eu-ai-timeline][^eu-ai-omnibus]

| Date | What applies |
| --- | --- |
| 2 February 2025 | Prohibited practices; AI literacy |
| 2 August 2025 | General-purpose AI (GPAI) model obligations; penalty provisions |
| 2 August 2026 | Most remaining provisions, including Article 50 transparency |
| 2 December 2026 | New prohibitions on AI generating non-consensual intimate imagery and child sexual abuse material; Article 50(2) for systems already on the market |
| 2 August 2027 | GPAI models placed on the market before 2 August 2025 |
| 2 December 2027 | High-risk systems in Annex III (including critical infrastructure and biometrics) |
| 2 August 2028 | High-risk systems in Annex I (AI in regulated products) |

## OWASP lists

- **Top 10 for LLM Applications 2025**: LLM01 Prompt Injection; LLM02 Sensitive Information Disclosure; LLM03 Supply Chain; LLM04 Data and Model Poisoning; LLM05 Improper Output Handling; LLM06 Excessive Agency; LLM07 System Prompt Leakage; LLM08 Vector and Embedding Weaknesses; LLM09 Misinformation; LLM10 Unbounded Consumption.[^owasp-llm] The OWASP site navigation also links an "LLM Top 10 for 2026", whose contents were not confirmed.[^owasp-llm]
- **Top 10 for Agentic Applications for 2026** (ASI01 to ASI10) covers risks specific to autonomous agents that use tools.[^owasp-agentic] See [OWASP](/frameworks/owasp.md) and [AI security](/practices/ai-security.md).

## MITRE ATLAS

ATLAS is MITRE's ATT&CK-style knowledge base of adversary tactics and techniques against AI systems, built from real incidents and research. The 2026.11 data release (27 November 2026) contains 16 tactics, roughly 140 techniques and 100 sub-techniques, and 85 case studies (counted from the release data). Releases have been roughly monthly through 2026.[^atlas-data] Use it with [MITRE ATT&CK](/frameworks/mitre-attack.md) when threat modelling or red teaming AI features.

## CSA AI Controls Matrix (AICM)

CSA's AICM (v1.1, 22 June 2026) is the AI counterpart of the Cloud Controls Matrix and underpins **STAR for AI**.[^csa-star] See [cloud standards](/standards/cloud-standards.md).

## Joint ASD and NCSC guidance

ASD's ACSC and NCSC NZ co-seal a series of Five Eyes AI publications, including *Deploying AI systems securely*, *AI data security*, *Principles for the secure integration of AI in OT* and *Careful adoption of agentic AI services*.[^ncsc-deploying-ai][^ncsc-ai-data][^ncsc-ai-ot][^ncsc-agentic] Australia has also written AI controls into the [ISM](/australia/ism.md): by September 2026 these covered AI usage policy, a unique identity and register for each AI agent, human approval for high-impact actions, minimum tool permissions, treating external content as untrusted, and logging every tool call.[^ism-oscal] The NZISM has no equivalent set yet (see [AI security](/practices/ai-security.md)).

# What it means in NZ/AU

- Neither country has an AI-specific security law. Government agencies follow policy (Australia's DTA AI policy v2.0, NZ's Public Service AI Framework) plus the ISM or NZISM; see [AI security](/practices/ai-security.md).
- ANZ vendors selling AI features into the EU need the EU AI Act dates above, especially if their product counts as high-risk (for example a safety component of critical infrastructure).
- AI security is entering mainstream credentials: the 2027 CISSP outline adds AI ethics, adversarial AI and model poisoning.[^cissp-2027]

# How to apply it

1. **Govern** with ISO/IEC 42001 (or the NIST AI RMF if you do not need certification).
2. **Threat model** with the OWASP LLM and Agentic Top 10 and ATLAS.
3. **Control** with the ISM AI controls (even outside Australian government they are a concise, testable list) and the CSA AICM for suppliers.
4. **Check the law** for your markets (EU AI Act dates, privacy law at home).

# Related

- [AI security](/practices/ai-security.md)
- [OWASP](/frameworks/owasp.md)
- [AI-enabled threats](/threats/ai-enabled-threats.md)
- [Standards and frameworks landscape](/standards/landscape.md)

# Open questions

- **Awaiting:** final NIST "SI RMF 2.0" (draft comments due 8 February 2027), and whether NIST renames AI 600-1 and related profiles.
- Contents of the OWASP "LLM Top 10 for 2026" linked from the OWASP site were not confirmed.

[^iso-42001]: ISO, ISO/IEC 42001:2023 catalogue page
[^evs-42001]: EVS, EN ISO/IEC 42001:2026, via search excerpt
[^nist-ai-rmf]: NIST, AI (SI) Risk Management Framework page
[^nist-600-1]: NIST, AI 600-1 Generative AI Profile
[^eu-ai-timeline]: EU AI Act implementation timeline tracker (31 August 2026)
[^eu-ai-omnibus]: K&L Gates, EU Digital Omnibus on AI enters into force (as cited in the AI security note)
[^owasp-llm]: OWASP, Top 10 for LLM Applications 2025
[^owasp-agentic]: OWASP, Top 10 for Agentic Applications for 2026
[^atlas-data]: MITRE, ATLAS data releases (v2026.11)
[^csa-star]: CSA, STAR program
[^ncsc-deploying-ai]: NCSC NZ, Deploying AI systems securely
[^ncsc-ai-data]: NCSC NZ, AI data security
[^ncsc-ai-ot]: NCSC NZ, Principles for the secure integration of AI in OT
[^ncsc-agentic]: NCSC NZ, Careful adoption of agentic AI services
[^ism-oscal]: ASD, ISM September 2026 (AI controls as summarised in the AI security note)
[^cissp-2027]: ISC2, CISSP exam outline update (24 November 2026)
