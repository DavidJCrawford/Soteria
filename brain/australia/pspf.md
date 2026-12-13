---
type: Framework
title: Protective Security Policy Framework (PSPF) and Hosting Certification Framework
description: The Commonwealth's mandatory protective security policy across six domains (PSPF Release 2026 issued 1 July 2026), its binding Directions on technology and cyber posture, and the paused Hosting Certification Framework for government data hosting.
resource: https://www.protectivesecurity.gov.au/
tags: [australia, government, policy, cloud, hosting, physical-security]
sources:
  - id: pspf-site
    resource: https://www.protectivesecurity.gov.au/
    title: Protective Security Policy Framework
    author: org:home-affairs
  - id: pspf-annual
    resource: https://www.protectivesecurity.gov.au/pspf-annual-release
    title: PSPF annual release
    author: org:home-affairs
  - id: pspf-2026
    resource: https://www.protectivesecurity.gov.au/publications-library/pspf-annual-release-2026
    title: PSPF Annual Release 2026
    author: org:home-affairs
    last_modified: "2026-07-02T00:00:00Z"
  - id: pspf-2026-doc
    resource: https://www.protectivesecurity.gov.au/system/files/2026-07/pspf-release-2026_6.pdf
    title: Australian Government Protective Security Policy Framework, Release 2026 (PDF)
    author: org:home-affairs
    last_modified: "2026-07-01T00:00:00Z"
  - id: pspf-dir-002-2026-pdf
    resource: https://www.protectivesecurity.gov.au/system/files/2026-09/pspf-direction-002-2026_0.pdf
    title: PSPF Direction 002-2026 - Strengthening Commonwealth Cyber Posture Against AI-Enabled Risks (PDF)
    author: org:home-affairs
    last_modified: "2026-09-29T00:00:00Z"
  - id: pspf-2026-changes
    resource: https://www.protectivesecurity.gov.au/publications-library/pspf-release-2026-summary-changes
    title: PSPF Release 2026 - Summary of Changes
    author: org:home-affairs
    last_modified: "2026-07-02T00:00:00Z"
  - id: pspf-directions
    resource: https://www.protectivesecurity.gov.au/protective-security-directions-under-pspf
    title: Protective Security Directions under the PSPF
    author: org:home-affairs
    last_modified: "2026-09-29T00:00:00Z"
  - id: pspf-dir-002-2026
    resource: https://www.protectivesecurity.gov.au/news/pspf-direction-update-strengthening-commonwealth-cyber-posture-against-ai-enabled-risks
    title: PSPF Direction Update - Strengthening Commonwealth Cyber Posture Against AI-Enabled Risks
    author: org:home-affairs
    last_modified: "2026-09-29T00:00:00Z"
  - id: pspf-adv-001-2026
    resource: https://www.protectivesecurity.gov.au/publications-library/pspf-policy-advisory-001-2026-cyber-security-readiness-frontier-ai-era
    title: PSPF Policy Advisory 001-2026 - Cyber Security Readiness in the Frontier AI Era
    author: org:home-affairs
    last_modified: "2026-05-27T00:00:00Z"
  - id: cyberdaily-004-2025
    resource: https://www.cyberdaily.au/government/12820-home-affairs-updates-protective-security-policy-framework
    title: Home Affairs updates Protective Security Policy Framework (Direction 004-2025)
    author: org:cyber-daily
    last_modified: "2025-10-24T00:00:00Z"
  - id: mallesons-pspf
    resource: https://www.mallesons.com/au/en/insights/latest-thinking/the-protective-security-policy-framework-has-been-updated-whats-new
    title: The Protective Security Policy Framework has been updated - what's new
    author: org:king-wood-mallesons
  - id: sixclicks-pspf
    resource: https://www.6clicks.com/resources/blog/pspf-2025-explained-key-updates-and-how-to-achieve-smarter-compliance
    title: PSPF 2025 explained
    author: org:6clicks
  - id: h2-plan
    resource: https://www.homeaffairs.gov.au/cyber-security-subsite/files/horizon-2-action-plan.pdf
    title: Horizon 2 Action Plan 2026-2028
    author: org:home-affairs
    last_modified: "2026-06-11T00:00:00Z"
  - id: hcf-site
    resource: https://www.hostingcertification.gov.au/
    title: Hosting Certification Framework
    author: org:home-affairs
    last_modified: "2026-09-17T00:00:00Z"
  - id: hcf-consult
    resource: https://www.homeaffairs.gov.au/cyber-security-subsite/files/invitation-to-consultation.pdf
    title: Hosting Certification Framework reform - invitation to consultation
    author: org:home-affairs
    last_modified: "2025-07-01T00:00:00Z"
  - id: hcf-dta
    resource: https://www.dta.gov.au/our-projects/hosting-strategy/hosting-certification-framework
    title: Hosting Certification Framework
    author: org:dta
  - id: innovationaus-hcf
    resource: https://innovationaus.com/home-affairs-mulls-cut-down-data-sovereignty-rules-for-saas
    title: Home Affairs mulls cut-down data sovereignty rules for SaaS
    author: org:innovationaus
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-04-10T00:00:00Z"
lesson:
  level: foundation
  time: 45 min
  objectives:
    - Name the PSPF's six security domains and say who the framework is mandatory for.
    - List the main requirements newly dated 1 July 2026 in Release 2026, including the post-quantum items.
    - Explain what a PSPF Direction is and summarise Direction 002-2026 and its deadlines.
    - Explain the difference between the Hosting Certification Framework and IRAP, and the status of HCF 2.
  practice:
    - Compare the PSPF with NZ's Protective Security Requirements in a table (owner, who must apply it, domains, classification levels, reporting).
    - Draft a tracker of the eight Directions in the table, with date, what each requires, and which ones would affect a vendor supplying software to an agency.
    - "Summarise the physical domain in one page: security zones, SCEC, SEEPL, and who certifies each zone."
  check:
    - What Essential Eight maturity level does the technology domain target?
    - What are the two HCF certification levels, and what did Home Affairs pause from 3 November 2025?
    - Who certifies Zone Five, and who certifies Zones One to Four?
  next: ["/australia/ism.md", "/new-zealand/protective-security-requirements.md", "/practices/physical-and-cyber-convergence.md"]
---

# Summary

The **PSPF** sets the Australian Government's protective security policy: how Commonwealth entities protect their people, information and resources, at home and overseas. It is administered by the Department of Home Affairs and is **mandatory for non-corporate Commonwealth entities** (most departments and agencies) subject to the PGPA Act. State and territory agencies that hold Australian Government classified information must apply it to that information under agreed arrangements, and non-government organisations and service providers may be required to implement parts of it through deeds or contracts.[^pspf-2026-doc][^pspf-site]

PSPF Release 2024 replaced the previous 16 policies with **six security domains**: governance, risk, information, technology, personnel and physical; Release 2026 keeps that structure (Parts One to Six).[^mallesons-pspf][^pspf-2026-doc] Home Affairs reviews the framework every year, consulting entities through the Government Security Committee, and each cycle ends in an annual release.[^pspf-annual]

- **Release 2025** (24 July 2025) added material on AI, quantum and connected peripherals, and gave authority to the Australian Government **Gateway Security Standard** and a standard for **Systems of Government Significance**.[^pspf-annual][^sixclicks-pspf]
- **Release 2026** was issued on **1 July 2026**. Requirements newly dated 1 July 2026 in the release document include:[^pspf-2026-doc]
  - security awareness training on foreign interference, espionage, cultivation and exploitation (Requirement 0219);
  - personnel not publicising their security clearance information online, backed by an entity policy (0050, 0220), absorbing Direction 003-2025;
  - applying the **Commonwealth Technology Standard** and its annexes when authorising systems up to SECRET (0221), absorbing the TikTok, DeepSeek, Kaspersky and Commonwealth Technology Management Directions, and a policy on sharing risk assessments with the Centralised Risk Sharing Capability (0222);
  - **post-quantum cryptography**: approved PQC algorithms supported on newly procured cryptographic equipment and software (0212), and a PQC transition plan (0223);
  - gateways under the Gateway Security Standard, with gateway IRAP assessments no older than 24 months (0214, 0114);
  - hosting classified or Systems of Government Significance data with providers certified under the Hosting Certification Framework **or HCF 2** (0111);
  - citizenship eligibility waivers for clearances (0148, 0149).

  The PQC items deliver a Horizon 2 strategy initiative to mandate PQC transition planning through the PSPF.[^h2-plan] A 2026 Gateway Security Standard and an Email Protective Marking Standard 2026 were published alongside the release.[^pspf-2026] An earlier version of this note, relying on a search summary of the release page, also listed "training on AI use" and "bring-your-own-device obligations" as new. Release 2026 has AI guidance (section 13.10.1) and handling rules for non-government mobile devices (section 9.3.3), but no requirement on either dated 1 July 2026 was found, and the official summary of changes PDF was not archived and could not be read.[^pspf-2026-doc][^pspf-2026-changes]

# The six domains

| Domain | What it covers |
| --- | --- |
| Governance | Accountable authority, chief security officer, security planning, annual reporting, contracted providers |
| Risk | Security risk management, threat assessment |
| Information | Classification (OFFICIAL, OFFICIAL: Sensitive, PROTECTED, SECRET, TOP SECRET), handling, access, disposal |
| Technology | Applying the ISM and Essential Eight, technology asset stocktakes, gateways, cloud, AI, post-quantum |
| Personnel | Eligibility, suitability, security clearances (Baseline, NV1, NV2, PV), ongoing assessment, separation |
| Physical | Facilities, security zones, security containers and equipment, access control, alarms |

# Key points

- **Technology domain**: requires applying the [ISM](/australia/ism.md) and the [Essential Eight](/australia/essential-eight.md) (ML2 target) and reporting maturity annually. The 2024 release embedded zero trust ideas, technology asset stocktakes and closer ASD collaboration.[^mallesons-pspf]
- **Annual reporting**: entities self-assess against PSPF requirements each year; results feed a whole-of-government report.
- **Contractors**: entities must ensure contracted service providers meet relevant PSPF requirements, which pushes PSPF obligations into supplier contracts.[^sixclicks-pspf]

# Directions

The Home Affairs Secretary can issue **Directions** that accountable authorities must follow. Recent ones, from the official Directions page:[^pspf-directions]

| Direction | Date | Requires |
| --- | --- | --- |
| 002-2026 | 29 September 2026 | Reduce cyber risk from vulnerable legacy technology and strengthen cyber posture against AI-enabled risks. By **31 March 2027** every non-corporate Commonwealth entity must complete a Legacy Technology Stocktake, develop a Legacy Technology Risk Management Plan (reduction target, prioritisation, mitigations, rationalisation) and send both to Home Affairs. Entities running Systems of Government Significance must apply extra risk-reduction measures and report their SoGS stocktake by **31 December 2026**. It also tells entities to patch vendor-critical vulnerabilities rapidly[^pspf-dir-002-2026][^pspf-dir-002-2026-pdf][^pspf-adv-001-2026] |
| 001-2026 | 26 February 2026 | Inventory and patch Cisco SD-WAN systems, assess and report potential compromise, and stop unpatched versions being installed |
| 004-2025 | 22 October 2025 | Follow the Commonwealth Technology Standard, including removing products on its Deny List; from 2 February 2026, consider sharing risk assessments through Home Affairs' centralised risk sharing capability[^cyberdaily-004-2025] |
| 003-2025 | 7 October 2025 | Manage the risk of staff disclosing clearances or access to classified material online |
| 002-2025 | 21 February 2025 | Remove Kaspersky products and web services |
| 001-2025 | 4 February 2025 | Remove DeepSeek products, apps and web services |
| 003-2024 | 8 July 2024 | Share cyber threat information with ASD via threat intelligence sharing platforms |
| 002-2024 | 8 July 2024 | Technology asset stocktake |

**Policy Advisory 001-2026** (27 May 2026), *Cyber Security Readiness in the Frontier AI Era*, gives whole-of-government advice on cyber readiness now that capable AI is in attackers' hands.[^pspf-adv-001-2026]

# For penetration testers

- Testing Commonwealth systems means working inside PSPF information and personnel rules: expect to need at least a Baseline clearance for some work, handle findings at the system's classification, and store report data accordingly.
- The technology domain points straight at the ISM (which now requires pen tests at least every six months, ISM-2118) and the Essential Eight, so those are the yardsticks an agency will use to read your report. See [ISM](/australia/ism.md).
- Directions are good scoping input. Direction 001-2026, for example, made Cisco SD-WAN exposure a must-fix item across government in early 2026.[^pspf-directions] Direction 002-2026's legacy technology stocktakes (due 31 March 2027) will surface end-of-life systems that agencies may want tested or retired.[^pspf-dir-002-2026-pdf]

# Physical domain in brief

Entities classify areas from **Zone One** to **Zone Five** (highest). The **Security Construction and Equipment Committee (SCEC)** evaluates security equipment for government use, rates evaluated products from SL1 to SL4, and lists approved items on the **Security Equipment Evaluated Products List**, available to government staff on GovTEAMS. Zones One to Four are certified by the entity's Chief Security Officer (or delegate) and **Zone Five by ASIO-T4**. In the certification table, a SCEC-approved Type 1A security alarm system applies at Zones Four and Five and is signed off by a SCEC-endorsed Security Zone consultant (with regular servicing by an authorised provider); electronic access control systems are signed off by a suitably qualified installer or designer, with current software patches and no obsolete components.[^pspf-2026-doc] An earlier version of this note said ASIO-T4 certifies Zones 4 and 5 and that SCEC is chaired by ASIO; Release 2026 (Table 40) assigns Zone Four to the CSO, and the chair was not checked. An access control or alarm system in these zones is also an IT system on government networks, so the physical domain, technology domain and ISM meet in it.

# Hosting Certification Framework (HCF)

The HCF sets requirements for data centre and cloud providers hosting government data, focusing on **ownership, control and supply chain** rather than technical controls (that is IRAP's job).[^hcf-dta]

- **Certified Strategic**: highest level; government can specify ownership and control conditions, and the provider guarantees it won't change ownership or direction in a way that harms government. Formerly "Certified Sovereign Data Centre".
- **Certified Assured**: lower level; contract clauses protect agencies if ownership or control changes significantly.
- Whole-of-government systems and sensitive data must be hosted with certified providers.
- **Reform**: Home Affairs (which took over the HCF from the DTA) consulted on a refresh in July 2025 and **paused new certification registrations, and supplementary assessments for certified providers, from 3 November 2025** until the reforms are complete; existing certifications are unaffected. The pause notice was still on the HCF site in September 2026.[^hcf-consult][^hcf-site] PSPF Release 2026 says the reforms will strengthen data security "across the infrastructure, platform and software layers" and that from **late 2026 or early 2027** providers will be able to certify under the new policy, **Hosting Certification Framework 2**. Requirement 0111 already accepts HCF or HCF 2 certification.[^pspf-2026-doc] Bringing the software layer in matches earlier reporting that a cut-down version of the rules for SaaS and managed service providers was being considered.[^innovationaus-hcf]

# Relevance to physical security products

The physical domain is where high-security access control and alarm products sit; check the current SCEC SEEPL for which products and versions are endorsed. Government customers will also expect ISM-aligned hardening, signed updates and post-quantum plans for those systems, and any hosted service would need an HCF-certified platform.

# Related

- [Information Security Manual](/australia/ism.md)
- [Essential Eight](/australia/essential-eight.md)
- [IRAP](/australia/irap.md)
- [SOCI Act](/australia/soci-act.md)
- [2023-2030 Cyber Security Strategy](/australia/cyber-security-strategy-2023-2030.md)
- [Physical and cyber convergence](/practices/physical-and-cyber-convergence.md)

# Open questions

- **Awaiting:** Policy Explanatory Note 002-2026, which Direction 002-2026 says will be issued by 13 October 2026 with the SoGS risk-reduction measures.[^pspf-dir-002-2026-pdf]
- **Awaiting:** HCF 2 opening for certification ("late 2026 or early 2027"), with its final scope for SaaS and managed service providers.[^pspf-2026-doc]
- The official PSPF Release 2026 summary of changes PDF was not archived and protectivesecurity.gov.au timed out for automated requests, so the change list above is reconstructed from requirement dates in the release itself. Check the summary if a complete list matters.

[^pspf-site]: Protective Security Policy Framework
[^pspf-annual]: PSPF annual release (read via Wayback Machine snapshot of 25 January 2026)
[^pspf-2026]: PSPF Annual Release 2026, published 1 July 2026 (page read via Wayback Machine snapshot of 24 July 2026)
[^pspf-2026-doc]: Australian Government Protective Security Policy Framework, Release 2026 (PDF read via Wayback Machine snapshot of 24 July 2026), pp. ix, 1, 11, 22, 64-83, 144, 147
[^pspf-dir-002-2026-pdf]: PSPF Direction 002-2026 (PDF read via Wayback Machine snapshot of 2 October 2026)
[^pspf-2026-changes]: PSPF Release 2026 - Summary of Changes, published 1 July 2026 (landing page read via Wayback Machine snapshot of 24 July 2026; PDF not archived, not read)
[^pspf-directions]: Protective Security Directions under the PSPF (read via Wayback Machine snapshot of 2 October 2026)
[^pspf-dir-002-2026]: PSPF Direction Update - Strengthening Commonwealth Cyber Posture Against AI-Enabled Risks (read via Wayback Machine snapshot of 2 October 2026)
[^pspf-adv-001-2026]: PSPF Policy Advisory 001-2026 - Cyber Security Readiness in the Frontier AI Era (landing page only)
[^cyberdaily-004-2025]: Home Affairs updates Protective Security Policy Framework (Direction 004-2025)
[^mallesons-pspf]: The Protective Security Policy Framework has been updated - what's new
[^sixclicks-pspf]: PSPF 2025 explained
[^h2-plan]: Horizon 2 Action Plan 2026-2028, Action 2.3
[^hcf-site]: Hosting Certification Framework (read via Wayback Machine snapshot of 17 September 2026)
[^hcf-consult]: Hosting Certification Framework reform - invitation to consultation
[^hcf-dta]: Hosting Certification Framework
[^innovationaus-hcf]: Home Affairs mulls cut-down data sovereignty rules for SaaS
