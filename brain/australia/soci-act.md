---
type: Legislation
title: Security of Critical Infrastructure Act 2018 (SOCI Act)
description: Australia's critical infrastructure law - asset register, 12/72-hour cyber incident reporting, risk management programs (enhanced CIRMP Rules from 10 June 2026 with phishing-resistant MFA, segregation and a named cyber framework), enhanced obligations for systems of national significance, and a 21-measure reform that would reach MSPs and OEMs.
resource: https://www.cisc.gov.au/
tags: [australia, legislation, critical-infrastructure, ot, supply-chain, physical-security]
sources:
  - id: cisc
    resource: https://www.cisc.gov.au/
    title: Cyber and Infrastructure Security Centre
    author: org:home-affairs
  - id: cirmp-rules
    resource: https://www.legislation.gov.au/F2026L00701/asmade/text
    title: Security of Critical Infrastructure Legislation Amendment (Enhanced Critical Infrastructure Risk Management Program) Rules 2026 (LIN 26/075)
    author: org:commonwealth-of-australia
    last_modified: "2026-06-09T00:00:00Z"
  - id: claytonutz-erp
    resource: https://www.claytonutz.com/insights/2025/april/enhancing-response-and-prevention-powers-in-relation-to-critical-infrastructure-assets
    title: Enhancing response and prevention powers in relation to critical infrastructure assets
    author: org:clayton-utz
    last_modified: "2025-04-01T00:00:00Z"
  - id: minter-cirmp
    resource: https://www.minterellison.com/articles/soci-enhanced-cirmp-rules-require-strategic-thinking
    title: SOCI enhanced CIRMP rules require strategic thinking
    author: org:minterellison
    last_modified: "2026-07-31T00:00:00Z"
  - id: cyborium-cirmp
    resource: https://cyborium.com.au/enhanced-cirmp-rules-supply-chain-vendor-procurement/
    title: "Enhanced CIRMP Rules: what SOCI supply chain obligations mean for vendor procurement"
    author: org:cyborium
  - id: landers-cirmp
    resource: https://landers.com.au/legal-insights-news/enhanced-critical-infrastructure-risk-management-program-rules-2026-what-responsible-entities-need-to-know
    title: Enhanced critical infrastructure risk management program rules 2026
    author: org:landers-rogers
  - id: soci-consult
    resource: https://www.homeaffairs.gov.au/help-and-support/how-to-engage-us/consultations/proposed-amendments-to-streamline-and-modernise-the-soci-act-2018
    title: Proposed amendments to streamline and modernise the SOCI Act 2018
    author: org:home-affairs
    last_modified: "2026-08-03T00:00:00Z"
  - id: soci-consult-paper
    resource: https://www.homeaffairs.gov.au/how-to-engage-us-subsite/files/consultation-on-proposed-amendments-to-streamline-and-modernise-the-soci-act-2018/consultation-paper.pdf
    title: Consultation paper - proposed amendments to streamline and modernise the SOCI Act 2018
    author: org:home-affairs
    last_modified: "2026-07-01T00:00:00Z"
  - id: slay-review
    resource: https://www.homeaffairs.gov.au/help-and-support/how-to-engage-us/consultations/consultation-ministerial-directions-powers-and-draft-of-amended-cirmp-rules
    title: Consultation - Ministerial directions powers and draft amended CIRMP Rules
    author: org:home-affairs
    last_modified: "2026-03-25T00:00:00Z"
  - id: whitecase-soci
    resource: https://www.whitecase.com/insight-alert/review-soci-act
    title: Review of the SOCI Act
    author: org:white-case
  - id: maddocks-soci
    resource: https://www.maddocks.com.au/insights/will-you-be-caught-by-an-expanded-soci-for-a-new-era
    title: Will you be caught by an expanded SOCI for a new era?
    author: org:maddocks
  - id: allens-soci2
    resource: https://www.allens.com.au/insights-news/insights/2026/07/soci-act-2-0-sweeping-reforms-proposed-to-australias-critical-infrastructure-framework/
    title: "SOCI Act 2.0: sweeping reforms proposed to Australia's critical infrastructure framework"
    author: org:allens
    last_modified: "2026-07-01T00:00:00Z"
  - id: compliancecouncil-report
    resource: https://compliancecouncil.com.au/insights/cirmp-annual-report-28-september-2026/
    title: "CIRMP annual report 2026: the 28 September deadline"
    author: org:compliance-council
  - id: h2-plan
    resource: https://www.homeaffairs.gov.au/cyber-security-subsite/files/horizon-2-action-plan.pdf
    title: Horizon 2 Action Plan 2026-2028
    author: org:home-affairs
    last_modified: "2026-06-11T00:00:00Z"
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-04-10T00:00:00Z"
lesson:
  level: practitioner
  time: 60 min
  objectives:
    - List the 11 SOCI sectors and the five core obligations, including the 12-hour and 72-hour incident reporting clocks.
    - Describe the five changes made by the 2024 Enhanced Response and Prevention amendments.
    - List the enhanced CIRMP Rules' 12-month and 24-month requirements, including the five accepted cyber frameworks and the segregation deemed control.
    - Explain the "relevant operator" concept in Measure 17 and why it matters to MSPs and OEMs.
  practice:
    - Compare SOCI with NZ's critical infrastructure regime in a table (sectors, incident reporting, risk program, regulator, reform status).
    - "Draft a segregation test plan for a lab OT network you own, based on s 8C: corporate-to-critical paths, dependence on corporate services, and three-month independent operation."
    - Draft a supplier due-diligence checklist from ss 6A and 10A that a vendor with remote support access should be ready to answer.
  check:
    - When is the annual CIRMP report due, and who must approve it?
    - Which nine asset classes do the enhanced CIRMP Rules cover?
    - What example of a cyber-physical hazard do the Rules themselves give?
  next: ["/new-zealand/critical-infrastructure-nz.md", "/frameworks/iec-62443.md", "/practices/physical-and-cyber-convergence.md"]
---

# Summary

The **SOCI Act** is Australia's main law for protecting critical infrastructure. It was expanded heavily in 2021–22 (to 11 sectors and 22 asset classes), amended again in late 2024, and its risk management rules were significantly strengthened from **10 June 2026**.[^cirmp-rules] A further package of reforms ("streamline and modernise", sometimes called "SOCI 2.0") was consulted on in July 2026 and would bring **managed service providers and OEMs** into scope as "relevant operators".[^soci-consult-paper]

The regulator is the **Cyber and Infrastructure Security Centre (CISC)** in the Department of Home Affairs.[^cisc]

# Sectors

Communications; data storage or processing; defence industry; energy; financial services and markets; food and grocery; health care and medical; higher education and research; space technology; transport; water and sewerage.

# Core obligations

| Obligation | Applies to | What it requires |
| --- | --- | --- |
| Register of critical infrastructure assets (Part 2) | Most asset classes | Report ownership, operational and control information to CISC |
| Mandatory cyber incident reporting (Part 2B) | Most asset classes | Report to ASD within **12 hours** if significant impact on availability, **72 hours** if relevant impact |
| Critical infrastructure risk management program, CIRMP (Part 2A) | Specified asset classes | Written all-hazards program covering cyber, personnel, supply chain and physical/natural hazards; annual board-approved report to CISC |
| Enhanced cyber security obligations (Part 2C) | Systems of National Significance (SoNS), privately notified by the Minister | Incident response plans, cyber exercises, vulnerability assessments, and possibly system information reporting (near-real-time telemetry) |
| Government assistance (Part 3A) | Any asset, last resort | Information gathering, action directions, intervention by ASD in a serious incident |

**Annual CIRMP report** is due within 90 days of the end of the financial year (**28 September**), approved by the board or governing body.[^compliancecouncil-report]

# 2024 amendments

The *Security of Critical Infrastructure and Other Legislation Amendment (Enhanced Response and Prevention) Act 2024*, passed with the [Cyber Security Act 2024](/australia/cyber-security-act-2024.md), made five main changes:[^claytonutz-erp]

1. **Data storage systems** holding business-critical data that are used in connection with a critical infrastructure asset are deemed part of the asset.
2. **All-hazards consequence management**: a new power to direct entities to manage the consequences of any incident (not only cyber).
3. **Protected information** rules simplified, so entities can share information more easily for operational purposes.
4. **Directions to fix a seriously deficient CIRMP**.
5. **Telecommunications security** obligations moved from the Telecommunications Act into SOCI.

# Enhanced CIRMP Rules (from 10 June 2026)

Dr Jill Slay AM delivered an independent review of the Act on **31 January 2026**.[^soci-consult][^slay-review] The government then made the *Security of Critical Infrastructure Legislation Amendment (Enhanced Critical Infrastructure Risk Management Program) Rules 2026* (LIN 26/075, F2026L00701), signed 4 June, registered 9 June and commencing **10 June 2026**. They amend the existing CIRMP Rules (LIN 23/006).[^cirmp-rules]

**Who**: nine asset classes - critical broadcasting, domain name system, electricity, energy market operator, freight infrastructure, freight services, gas, liquid fuel and water assets.[^cirmp-rules]

**Within 12 months (by 10 June 2027 for existing assets):**[^cirmp-rules]
- Additional material risks to minimise or eliminate as far as reasonably practicable (s 6A): impairment prejudicing social or economic stability, national security or defence; **foreign ownership, control or influence (FOCI)**; **offshore or remote access to critical components**; offshore or remote access to **business-critical data**.
- Cyber hazards (s 8A(2)): untimely patching of operating or security systems; failure to replace legacy, unsupported or obsolete technology; risky deployment of advanced or emerging technology; and adversaries using such technology against the asset.
- Personnel access risks (s 9A(2)): unauthorised or unsupervised access to critical components, misuse of credentials and privileged access, access by non-critical workers, and joiners and leavers.

**Within 24 months (by 10 June 2028 for existing assets):**[^cirmp-rules]
- **Cyber framework** (s 8A(3)): comply with AS ISO/IEC 27001:2023, the Essential Eight at **ML2**, NIST CSF 2.0, C2M2 v2.1 at MIL2, or the 2023 AESCSF at Security Profile 2. An equivalent framework is allowed only as an alternative to the Essential Eight, C2M2 or AESCSF options.
- **Phishing-resistant MFA** (s 8B): where the chosen framework doesn't itself require phishing-resistant MFA, identify and protect with it access to internet-connected computers and critical systems, privileged and unprivileged access to critical components, and remote access; centrally log, monitor and routinely review successful and failed MFA attempts.
- **Lateral movement** (s 8C): inventory critical systems and their connections; be able to recover and restore them while keeping the asset available. Network segregation that meets the Rules is deemed to address the hazard: critical systems segregated from each other and from other computers, able to run independently of other internet-connected systems, able to keep **operating for at least three months** while other systems are restored, with logical access controls on traffic between them, central logging and review of those paths, and least privilege on connecting computers.
- **Critical workers** (s 9A): access to critical components only after an **AusCheck** background check (repeated at least every five years for ongoing access) or an active **NV1-or-higher** clearance, or a documented risk treatment.
- **Supply chain** (s 10A): map major suppliers and critical components; set a **maximum acceptable outage**; for each major supplier assess FOCI-related laws it is subject to, sanctions and jurisdictional restrictions, and the access, influence and control it has over the asset.
- **Physical security and natural hazards** (s 11A): manage centrally; record site location, ownership and nature, critical components and areas holding business-critical data; consider the physical consequences of all hazards. The Rules' own example is **"malicious cyber incidents that opens gates to allow unauthorised access"**.

Assets that become critical later get the same 12- and 24-month clocks from that date. Assets already declared under s 51 keep their existing declaration terms.[^cirmp-rules] For practical interpretation, see the law firm and consultancy summaries.[^minter-cirmp][^cyborium-cirmp][^landers-cirmp]

An earlier version of this note asked whether the FOCI timeframe was 12 or 6 months; the registered Rules confirm **12 months**. It also described the MFA requirement simply as "MFA"; the Rules require **phishing-resistant** MFA.

# For penetration testers

The enhanced Rules turn several classic pen test findings into regulatory gaps for the nine covered asset classes:[^cirmp-rules]

- **Segregation testing**: can you get from the corporate network to a critical (OT) system, or between critical systems? Does the critical environment depend on corporate services (AD, DNS, internet) that would stop it running for three months? This is the s 8C deemed control, written almost as a test plan.
- **MFA bypass**: legacy protocols, service accounts or remote access paths that avoid phishing-resistant MFA.
- **Remote and offshore access**: vendor remote-support paths into critical components, which s 6A now names as a material risk.
- **Unpatched and end-of-life systems** in the critical environment (s 8A(2)).
- **Cyber-physical effects**: in an authorised test, show (without causing) how a cyber compromise could change physical security state, such as door or gate control.

OT environments need extra care: agree safety constraints, avoid active scanning of fragile controllers, and prefer passive or lab-based testing.

# Streamlining and modernising reforms (2026 consultation)

Home Affairs consulted on **21 proposed measures** under three objectives: reduce complexity and duplication; modernise sector and asset coverage; strengthen governance, assurance and accountability. Consultation closed at midnight **31 July 2026**, with town halls on 6, 14 and 21 July.[^soci-consult-paper][^soci-consult]

Measures that stand out:[^soci-consult-paper]

- **Measure 5**: broaden the "cyber security incident" definition to cover automated systems, software agents and AI.
- **Measures 7–14**: new or changed coverage for submarine cables, data storage and processing, space technology, health care, distributed energy resources, offshore electricity, critical freight and research.
- **Measure 15**: proportionate **independent assurance** of CIRMP design, implementation and effectiveness, replacing heavy reliance on self-attestation.
- **Measure 16**: raise the maximum penalty for preventive and assurance duties from 200 to 500 penalty units.
- **Measure 17**: a **"relevant operator"** concept for entities with material practical control over an asset, explicitly including **MSPs, OEMs, platform administrators and subcontractors**, with targeted registration, duties to cooperate and notify, and direct enforcement.
- **Measure 19**: clearer expectations for cyber assurance of major suppliers, including recognised certification and sub-tier risks.

The review also flagged duplication with APRA CPS 230 and CPS 234, and risks from cloud, CDNs, space and satellite dependencies and drones.[^soci-consult-paper] A separate proposal covers ministerial directions powers, including a **vendor-risk direction** power, and the Horizon 2 Action Plan commits to exploring options to amend the directions powers.[^soci-consult-paper][^h2-plan] Allens calls the package potentially the most significant change since the Act began.[^allens-soci2] Other commentary on the review and reforms: [^maddocks-soci][^whitecase-soci] No bill had been reported as of early October 2026.

# How to apply it

1. If you work for or test a responsible entity in the nine classes, map its environment against ss 6A, 8A–8C, 9A, 10A and 11A, and note which deadline (June 2027 or June 2028) each gap falls under.
2. If you are a supplier to one, expect due diligence on ownership, jurisdiction, remote and offshore access, and subcontractors.
3. Track the reform bill, especially Measure 17 (relevant operators) and Measure 15 (independent assurance), which could create demand for independent CIRMP testing.

# Relevance to physical security products

Energy, water, transport and communications operators use physical access and alarm systems that the Rules now treat as part of their cyber and physical risk picture (the gate example). A vendor with remote support access or offshore development is squarely in s 6A and s 10A due diligence, and could become a directly regulated "relevant operator" if Measure 17 is legislated.

# Related

- [Cyber Security Act 2024](/australia/cyber-security-act-2024.md)
- [Essential Eight](/australia/essential-eight.md)
- [APRA CPS 234 and CPS 230](/australia/apra-cps-234-and-cps-230.md)
- [PSPF](/australia/pspf.md)
- [NZ critical infrastructure](/new-zealand/critical-infrastructure-nz.md)
- [IEC 62443](/frameworks/iec-62443.md)
- [Physical and cyber convergence](/practices/physical-and-cyber-convergence.md)
- [Incident response](/practices/incident-response.md)

# Open questions

- Will the reform bill keep OEMs of security equipment within the "relevant operator" concept, and when will it be introduced?
- Status of the ministerial directions powers bill.
- Which SoNS designations exist? (Not public by design.)

[^cisc]: Cyber and Infrastructure Security Centre
[^cirmp-rules]: Security of Critical Infrastructure Legislation Amendment (Enhanced Critical Infrastructure Risk Management Program) Rules 2026, LIN 26/075 (registered instrument read directly from the Federal Register of Legislation)
[^claytonutz-erp]: Enhancing response and prevention powers in relation to critical infrastructure assets
[^minter-cirmp]: SOCI enhanced CIRMP rules require strategic thinking
[^cyborium-cirmp]: Enhanced CIRMP Rules: what SOCI supply chain obligations mean for vendor procurement
[^landers-cirmp]: Enhanced critical infrastructure risk management program rules 2026
[^soci-consult]: Proposed amendments to streamline and modernise the SOCI Act 2018, Home Affairs consultation page, last updated 3 August 2026
[^soci-consult-paper]: Consultation paper - proposed amendments to streamline and modernise the SOCI Act 2018 (read directly)
[^slay-review]: Consultation - Ministerial directions powers and draft amended CIRMP Rules
[^whitecase-soci]: Review of the SOCI Act
[^maddocks-soci]: Will you be caught by an expanded SOCI for a new era?
[^allens-soci2]: SOCI Act 2.0: sweeping reforms proposed to Australia's critical infrastructure framework
[^compliancecouncil-report]: CIRMP annual report 2026: the 28 September deadline
[^h2-plan]: Horizon 2 Action Plan 2026-2028, Action 4.1
