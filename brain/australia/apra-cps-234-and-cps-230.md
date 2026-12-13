---
type: Regulation
title: APRA CPS 234 (Information Security) and CPS 230 (Operational Risk Management)
description: APRA's binding prudential standards for banks, insurers and super funds - CPS 234 on information security (with independent control testing and 72-hour incident notice) since 2019, and CPS 230 on operational resilience and service providers since 1 July 2025 (amended version from 1 July 2026).
resource: https://www.apra.gov.au/standards/cps-234-information-security
tags: [australia, financial-services, regulation, resilience, third-party-risk, penetration-testing]
sources:
  - id: apra-cps234
    resource: https://www.apra.gov.au/standards/cps-234-information-security
    title: Prudential Standard CPS 234 Information Security
    author: org:apra
    last_modified: "2019-07-01T00:00:00Z"
  - id: apra-cyber
    resource: https://www.apra.gov.au/cyber-security
    title: "APRA Explains: Cyber security"
    author: org:apra
    last_modified: "2025-10-13T00:00:00Z"
  - id: apra-orm
    resource: https://www.apra.gov.au/consultations/operational-risk-management
    title: Operational risk management (CPS 230) consultation page
    author: org:apra
    last_modified: "2026-04-30T00:00:00Z"
  - id: apra-cps230-2026
    resource: https://www.apra.gov.au/system/files/2026-05/Prudential%20Standard%20-%20CPS%20230%20Operational%20Risk%20Management%20-%20clean.pdf
    title: Prudential Standard CPS 230 Operational Risk Management (July 2026, clean)
    author: org:apra
    last_modified: "2026-04-30T00:00:00Z"
  - id: apra-cps230-amend
    resource: https://www.apra.gov.au/news-and-publications/apra-details-consultation-targeted-changes-cps-230-non-traditional-service
    title: APRA consultation on targeted changes to CPS 230 for non-traditional service providers
    author: org:apra
    last_modified: "2025-12-10T00:00:00Z"
  - id: mallesons-cps234
    resource: https://www.mallesons.com/au/en/insights/latest-thinking/apra-finds-gaps-in-compliance-with-cps-234.html
    title: APRA finds gaps in compliance with CPS 234
    author: org:king-wood-mallesons
  - id: mallesons-cpg230
    resource: https://www.mallesons.com/au/en/insights/latest-thinking/apra-has-released-long-awaited-cpg-230.html
    title: APRA has released long-awaited CPG 230
    author: org:king-wood-mallesons
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-10-10T00:00:00Z"
lesson:
  level: foundation
  time: 45 min
  objectives:
    - List who APRA regulates and which older standards CPS 230 replaced.
    - State the CPS 234 notification clocks (72 hours for incidents, 10 business days for material control weaknesses) and what triggers each.
    - List the four CPS 230 notifications to APRA with their timeframes (72 hours, 24 hours, 20 business days, before offshoring).
    - Explain what "functionally independent specialists" means for who can test CPS 234 controls.
  practice:
    - "Draft a one-page timeline table of every APRA notification clock in CPS 234 and CPS 230: trigger, deadline and paragraph reference."
    - Draft the escalation section of a pen-test rules of engagement for an APRA-regulated client, covering how a material control weakness or evidence of compromise found mid-test is reported so the client can meet its clocks.
    - Draft a supplier checklist of what a vendor to a bank should expect under CPS 234 and CPS 230 (control evidence, audit rights, incident notice terms, material service provider contract terms).
  check:
    - Within what time must an APRA entity notify a disruption to a critical operation that falls outside tolerance?
    - What did the 30 April 2026 CPS 230 amendments change, and for which categories of service provider?
    - "Name three gaps APRA's tripartite assessments found in CPS 234 compliance."
  next: ["/australia/soci-act.md", "/practices/third-party-risk.md", "/new-zealand/financial-sector-nz.md"]
---

# Summary

The **Australian Prudential Regulation Authority (APRA)** regulates banks and other authorised deposit-taking institutions (ADIs), general, life and private health insurers, and superannuation trustees. Two of its prudential standards are the backbone of cyber and resilience regulation in Australian financial services:

- **CPS 234 Information Security**, in force since **1 July 2019**.[^apra-cps234]
- **CPS 230 Operational Risk Management**, in force since **1 July 2025**, which replaced the older outsourcing (CPS 231) and business continuity (CPS 232) standards. APRA released targeted amendments on **30 April 2026**; the updated CPS 230 and its guide CPG 230 apply from **1 July 2026**.[^apra-orm]

Both are legally binding on regulated entities and both reach into the supply chain. CPS 234 is principles-based: it doesn't prescribe specific controls.[^apra-cyber] In APRA's 2025 stakeholder survey, 91% of regulated entities named cyber as their top business risk, and strengthening cyber security was a top priority in APRA's 2025–26 Corporate Plan.[^apra-cyber]

# CPS 234 in brief

From the standard:[^apra-cps234]

- The **board** is ultimately responsible for information security.
- Maintain an information security **capability** commensurate with the size and extent of threats to information assets, **including assets managed by related parties and third parties**.
- Maintain a policy framework, **classify information assets** by criticality and sensitivity, and implement proportionate controls.
- Have information security response plans and **review and test them annually**.
- **Test control effectiveness through a systematic testing program**. Frequency and depth must match how fast vulnerabilities and threats change, the criticality and sensitivity of the asset, the consequences of an incident, and exposure to environments the entity can't control. Testing must be done by **"appropriately skilled and functionally independent specialists"**, and the program reviewed at least annually.
- Internal audit must review the design and operating effectiveness of controls, including those run by related and third parties.
- **Notify APRA** as soon as possible and **no later than 72 hours** after becoming aware of an information security incident that materially affected (or could have) the entity or its customers, or that has been notified to another regulator; and **no later than 10 business days** after becoming aware of a material control weakness it can't remediate in time.

APRA has publicly called out common weaknesses and warned of enforcement action, and has more recently pushed entities to strengthen authentication, including MFA, after credential-stuffing attacks on several super funds in 2025.[^apra-cyber] Its tripartite independent assessments found gaps in information asset identification, third-party control testing, incident response plan testing, board reporting and internal audit coverage.[^mallesons-cps234]

# CPS 230 in brief

From the July 2026 version of the standard:[^apra-cps230-2026]

- Identify **critical operations** (e.g. payments, claims, deposit-taking) and set **tolerance levels** for disruption.
- Maintain a **credible business continuity plan** and test it.
- Manage **material service providers**: due diligence, formal agreements with required terms, ongoing monitoring, and an orderly exit capability.
- **Notifications to APRA**:
  - an operational risk incident likely to have a material financial impact or a material impact on critical operations: as soon as possible and **no later than 72 hours** (para 32);
  - a disruption to a critical operation **outside tolerance**: as soon as possible and **no later than 24 hours** (para 41);
  - entering into or materially changing an agreement for a service relied on for a critical operation: **within 20 business days** (para 60(a));
  - a material **offshoring** arrangement: **before** entering it, or before a significant change (para 60(b)).
- Internal audit must review proposed material arrangements that outsource a critical operation.
- Transitional relief: pre-existing service contracts had until the earlier of renewal or **1 July 2026**.[^apra-orm]
- **30 April 2026 amendments**: entities need not meet certain contractual and monitoring requirements (paras 53, 54, 55(d), 59(a) and 59(c)) for material arrangements with listed categories of service provider, where the arrangement uses standardised terms or has no formal agreement. The exempt categories are government agencies, regulators, central banks, financial market exchanges, clearing and settlement facility operators (including SuperStream clearing houses), payment system and scheme operators, and financial messaging infrastructures. APRA can also exempt other arrangements by written notice.[^apra-cps230-2026][^apra-cps230-amend]
- The prudential practice guide **CPG 230** gives APRA's view of better practice.[^mallesons-cpg230]

# For penetration testers

- CPS 234's testing requirement is a main driver of pen testing in Australian financial services. "Functionally independent specialists" means a tester can't be the team that built or runs the control, which supports external or separate internal red teams.[^apra-cps234]
- Testing has to cover controls at **third parties** where they protect the entity's information assets, so testers may be scoped against suppliers, or asked to review supplier assurance.[^apra-cps234]
- Findings matter for the regulator's clocks: a material control weakness found in a test that can't be fixed in time can trigger the **10-business-day** notification, and evidence of an actual compromise found during a test can trigger the **72-hour** incident notification. Agree with the client up front how such findings will be escalated.[^apra-cps234]

# How they fit with other regimes

- Many APRA entities are also SOCI responsible entities (financial services and markets sector). The independent review of the [SOCI Act](/australia/soci-act.md) identified duplication with CPS 230 and CPS 234, and the 2026 SOCI reform proposals aim to reduce it.
- Breaches of personal information also trigger the [NDB scheme](/australia/privacy-act-and-ndb.md).
- The [Scams Prevention Framework](/australia/scams-prevention-framework.md) adds another layer for banks.

# How to apply it

1. As a supplier to a regulated entity, expect CPS 234 control evidence requests (ISO 27001, SOC 2, pen test summaries), audit rights clauses and incident notification terms tight enough for the customer's 72-hour clock.
2. As a tester, build the 72-hour and 10-business-day escalation paths into the rules of engagement.

# Relevance to physical security products

Banks, insurers and super funds use physical access systems to protect offices and data centres. A hosted service supporting a critical operation could make the vendor a **material service provider** under CPS 230, with required contract terms, incident notification and APRA access rights.

# Related

- [SOCI Act](/australia/soci-act.md)
- [Privacy Act and NDB](/australia/privacy-act-and-ndb.md)
- [ISO 27001](/frameworks/iso-27001.md)
- [NIST CSF 2.0](/frameworks/nist-csf-2.md)
- [Third-party risk](/practices/third-party-risk.md)
- [Superannuation credential stuffing 2025](/threats/case-superannuation-credential-stuffing-2025.md)
- [Incident response](/practices/incident-response.md)

# Open questions

- Is APRA planning a CPS 234 refresh? None found as of October 2026.

[^apra-cps234]: Prudential Standard CPS 234 Information Security, APRA (standard text read directly, October 2026)
[^apra-cyber]: APRA Explains: Cyber security, 13 October 2025
[^apra-orm]: Operational risk management (CPS 230) consultation page, last updated 30 April 2026
[^apra-cps230-2026]: Prudential Standard CPS 230 Operational Risk Management (July 2026, clean), paras 32, 41, 57-61 and Attachment
[^apra-cps230-amend]: APRA consultation on targeted changes to CPS 230 for non-traditional service providers, 10 December 2025
[^mallesons-cps234]: APRA finds gaps in compliance with CPS 234
[^mallesons-cpg230]: APRA has released long-awaited CPG 230
