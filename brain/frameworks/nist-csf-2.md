---
type: Framework
title: NIST Cybersecurity Framework 2.0
description: NIST's outcome-based framework for managing cyber risk, now with six functions including Govern, plus profiles and tiers.
resource: https://www.nist.gov/cyberframework
tags: [governance, risk, framework, nist]
sources:
  - id: nist-csf2
    resource: https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf
    title: The NIST Cybersecurity Framework (CSF) 2.0 (NIST CSWP 29)
    author: org:nist
    last_modified: "2024-02-26T00:00:00Z"
  - id: nist-qsg-2026
    resource: https://www.nist.gov/news-events/news/2026/03/nist-releases-two-new-csf-20-quick-start-guides
    title: NIST releases two new CSF 2.0 quick-start guides
    author: org:nist
    last_modified: "2026-03-23T00:00:00Z"
  - id: nist-ir-qsg
    resource: https://www.nist.gov/news-events/news/2026/08/cybersecurity-framework-20-informative-references-quick-start-guide
    title: CSF 2.0 Informative References Quick-Start Guide (SP 1347)
    author: org:nist
    last_modified: "2026-08-25T00:00:00Z"
  - id: cis-v81
    resource: https://www.cisecurity.org/controls/v8-1
    title: CIS Critical Security Controls Version 8.1
    author: org:cis
  - id: jasanz-csf
    resource: https://www.nist.gov/document/joint-accreditation-system-australia-and-new-zealand-jas-anz-csf-20-response
    title: JAS-ANZ response to the CSF 2.0 consultation
    author: org:jas-anz
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2028-10-10T00:00:00Z"
lesson:
  level: foundation
  time: 45 min
  objectives:
    - Name the six CSF 2.0 functions and explain why Govern sits at the centre.
    - Read a subcategory ID such as PR.AA-01 and place it in the Core hierarchy.
    - Build a Current and Target Profile and turn the gap into an improvement plan.
    - Explain what tiers measure and why they are not control maturity scores.
  practice:
    - Download the CSF 2.0 Core from the Reference Tool and skim all 106 subcategories.
    - Write a rough Current Profile for your team's product or your home network, scoring each subcategory 0 to 3, then set a Target Profile.
    - For three gaps in your profile, use the Informative References to find the matching CIS safeguard or ISO 27002 control.
  check:
    - What three big changes did CSF 2.0 make over v1.1?
    - Where did supply chain risk move in 2.0, and why does that matter for a product company?
    - What are the four tiers, and does every organisation need Tier 4?
  next: ["/frameworks/cis-controls.md", "/frameworks/iso-27001.md", "/frameworks/risk-management-frameworks.md"]
---

# Summary

The NIST Cybersecurity Framework (CSF) is a common language for describing what an organisation's cyber security programme should achieve. Version 2.0 was published on 26 February 2024 as NIST CSWP 29, replacing v1.1 (2018).[^nist-csf2] It is **outcome-based**: it says *what* good looks like ("asset vulnerabilities are identified"), not *how* to do it. You pair it with a control set (CIS, ISO 27002, Essential Eight, NZISM) for the how.

Version 2.0 made three big changes:[^nist-csf2]

- **Scope widened** from "critical infrastructure" to every organisation of any size or sector.
- **A sixth function, Govern**, sits at the centre and covers strategy, roles, policy, risk appetite and supply chain risk.
- **Much more supporting material**: implementation examples, quick-start guides, community and organisational profiles, and an online reference tool.

# Key points

## Structure: functions, categories, subcategories

The CSF Core is a hierarchy: 6 Functions, 22 Categories, 106 Subcategories.[^nist-csf2]

| Function | What it covers | Example categories |
| --- | --- | --- |
| **Govern (GV)** | Strategy, expectations and policy for cyber risk; who is accountable | Organisational Context, Risk Management Strategy, Roles and Responsibilities, Policy, Oversight, Cybersecurity Supply Chain Risk Management (GV.SC) |
| **Identify (ID)** | Understand current risk: assets, risks, improvements | Asset Management, Risk Assessment, Improvement |
| **Protect (PR)** | Safeguards to reduce likelihood and impact | Identity Management, Authentication and Access Control; Awareness and Training; Data Security; Platform Security; Technology Infrastructure Resilience |
| **Detect (DE)** | Find attacks and anomalies | Continuous Monitoring, Adverse Event Analysis |
| **Respond (RS)** | Act on a detected incident | Incident Management, Analysis, Reporting and Communication, Mitigation |
| **Recover (RC)** | Restore assets and operations | Incident Recovery Plan Execution, Communication |

Govern is drawn as the hub of a wheel, because it informs how the other five are run.[^nist-csf2] Supply chain risk moved from Identify (v1.1) into Govern (GV.SC), which matters for any company that ships products to other people's networks.

Subcategory IDs look like `PR.AA-01` (Protect, Identity Management/Authentication/Access Control, item 1). You will see these IDs in tool mappings, audit reports and vendor questionnaires.

## Profiles

A **profile** is the set of CSF outcomes an organisation cares about, described at a point in time.[^nist-csf2]

- **Current Profile**: which outcomes you achieve now, and how well.
- **Target Profile**: which outcomes you want, given your risk and objectives.
- **Gap analysis**: the difference becomes your improvement plan.
- **Community Profiles** (new in 2.0): a shared target profile for a sector or use case (for example manufacturing, or a specific threat like ransomware), published by NIST or industry groups.

## Tiers

Tiers describe how rigorous an organisation's cyber risk governance and management is. They are **not** a maturity score for individual controls and NIST does not want them used as one.[^nist-csf2]

| Tier | Name | In plain terms |
| --- | --- | --- |
| 1 | Partial | Ad hoc, reactive, little awareness of cyber risk at org level |
| 2 | Risk Informed | Management knows about risk, but practice is not org-wide policy |
| 3 | Repeatable | Formal, approved policy; consistent practice; regularly updated |
| 4 | Adaptive | Learns from incidents and indicators; risk-informed culture; continuous improvement |

Pick a target tier that fits your risk. Not every organisation needs Tier 4.

## Supporting resources (as of Oct 2026)

- **Implementation Examples**: short, concrete actions per subcategory.
- **Informative References**: mappings from subcategories to other standards (CIS Controls, ISO 27001, SP 800-53 and so on) via the CSF 2.0 Reference Tool and the Online Informative References Program (OLIR). NIST published SP 1347, an Informative References quick-start guide, in final form on 25 August 2026.[^nist-ir-qsg]
- **Quick-Start Guides (QSGs)**: small business, enterprise risk management, supply chain, creating profiles, tiers. In March 2026 NIST finalised SP 1308, covering how CSF links to enterprise risk management and workforce management.[^nist-qsg-2026]
- **CSF 2.0 Reference Tool**: browse and export the Core in JSON/Excel.

# What it means in NZ/AU

- **Neither government mandates it**, but it is the most widely used "lingua franca" for board and audit reporting in both countries, especially in organisations with US parents, customers or insurers.
- **Australia**: ASD's [Essential Eight](/australia/essential-eight.md) and the [ISM](/australia/ism.md) are the government reference points. Many Australian organisations use CSF as the top-level structure and Essential Eight as the mandatory technical baseline inside Protect. APRA CPS 234 entities often report against CSF functions.
- **New Zealand**: the [NZISM](/new-zealand/nzism.md) and the NCSC's [critical controls](/new-zealand/ncsc-critical-controls.md) are the local references. NZ public sector agencies and NZ banks commonly use CSF as the organising model for cyber maturity assessments.
- **JAS-ANZ**, the joint accreditation body for Australia and New Zealand, made a submission to NIST during the CSF 2.0 consultation, which shows the framework is on the local conformity-assessment radar.[^jasanz-csf]
- CIS Controls v8.1 was updated specifically to align with CSF 2.0 and adds a Govern security function mapping, so CIS is the easiest control set to plug into a CSF structure.[^cis-v81]

# How to apply it

For someone learning, or for a product team at a physical-security or building-technology vendor:

1. **Read the Core once.** Download the CSF 2.0 Core from the Reference Tool and skim all 106 subcategories. It gives you the vocabulary.
2. **Do a rough Current Profile** for something you know well (your team's product, a home network, a small business). Score each subcategory 0–3. Be honest.
3. **Set a Target Profile** based on what the product or organisation actually needs. Ask: which outcomes would hurt most if missing?
4. **Map to controls.** For each gap, look up the Informative References to find the matching CIS safeguard, ISO 27002 control or Essential Eight strategy. That gives you the "how".
5. **Use Govern deliberately.** For a product manager this is the useful bit: GV.SC (supply chain) and GV.RR (roles and responsibilities) are where product security ownership, vendor risk and SBOM expectations live.
6. **Report in CSF terms.** Boards and customers understand "we are at Tier 2 in Detect, targeting Tier 3 by Q3" better than a list of tools.

Common mistakes:

- Treating CSF as a checklist to "comply with". There is no CSF certification.
- Using tiers as control maturity scores.
- Skipping Govern because it is "not technical".

# Related

- [Framework comparison](/frameworks/framework-comparison.md)
- [ISO/IEC 27001](/frameworks/iso-27001.md)
- [CIS Controls](/frameworks/cis-controls.md)
- [Risk management frameworks](/frameworks/risk-management-frameworks.md)
- [Essential Eight](/australia/essential-eight.md)
- [NZISM](/new-zealand/nzism.md)
- [NCSC NZ critical controls](/new-zealand/ncsc-critical-controls.md)

# Open questions

- Is there a CSF Community Profile for physical security or building management systems that would suit access control and alarm products?
- How well do ASD and NCSC NZ guidance map into OLIR? I did not find official ASD or NCSC NZ informative reference mappings in the NIST catalogue.

[^nist-csf2]: The NIST Cybersecurity Framework (CSF) 2.0 (NIST CSWP 29)
[^nist-qsg-2026]: NIST releases two new CSF 2.0 quick-start guides
[^nist-ir-qsg]: CSF 2.0 Informative References Quick-Start Guide (SP 1347)
[^cis-v81]: CIS Critical Security Controls Version 8.1
[^jasanz-csf]: JAS-ANZ response to the CSF 2.0 consultation
