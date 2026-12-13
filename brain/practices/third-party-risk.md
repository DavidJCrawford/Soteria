---
type: Practice
title: Third-party risk
description: How to manage cyber risk from suppliers, MSPs, SaaS and software dependencies, using evidence over questionnaires, contracts with teeth and continuous monitoring, with lessons from Mercury IT, Latitude, MOVEit, CrowdStrike and Salesloft Drift.
tags: [third-party-risk, supply-chain, msp, saas, vendor-management, contracts, assurance]
sources:
  - id: ncsc-nz-msp-2022
    resource: https://www.ncsc.govt.nz/news/response-to-managed-service-provider-cyber-security-incident/
    title: Response to managed service provider cyber security incident
    author: org:ncsc-nz
    last_modified: "2022-12-06T00:00:00Z"
  - id: ncsc-nz-safe-hands
    resource: https://www.ncsc.govt.nz/protect-your-organisation/supply-chain-cyber-security-in-safe-hands/
    title: "Supply chain cyber security: In safe hands"
    author: org:ncsc-nz
  - id: ncsc-nz-supplier-guide
    resource: https://www.ncsc.govt.nz/news/strengthening-your-supply-chain-security/
    title: "Strengthening your supply chain security (introducing 'Keeping personal information safe: a guide for organisations and their suppliers')"
    author: org:ncsc-nz
    last_modified: "2026-08-04T00:00:00Z"
  - id: ncsc-nz-third-party-breach
    resource: https://www.ncsc.govt.nz/protect-your-organisation/responding-to-third-party-data-breaches/
    title: Responding to third-party data breaches
    author: org:ncsc-nz
  - id: ncsc-nz-helpdesk
    resource: https://www.ncsc.govt.nz/insights-and-research/insights-reports/quarter-two-cyber-security-insights-2025/attack-on-the-helpdesk/
    title: Attack on the helpdesk (Cyber security insights Q2 2025)
    author: org:ncsc-nz
  - id: ncsc-ctr-2026
    resource: https://www.ncsc.govt.nz/insights-and-research/cyber-threat-reports/cyber-threat-report-2026/key-judgements-for-2/
    title: NCSC Cyber Threat Report 2026 - key judgements
    author: org:ncsc-nz
  - id: ncsc-aiml-supply
    resource: https://www.ncsc.govt.nz/protect-your-organisation/artificial-intelligence-and-machine-learning-supply-chain-risks-and-mitigations/
    title: AI and ML supply chain risks and mitigations
    author: org:ncsc-nz
    last_modified: "2026-03-06T00:00:00Z"
  - id: latitude
    resource: https://www.latitudefinancial.com.au/latitude-cyber-incident/
    title: Latitude cyber incident
    author: org:latitude-financial
  - id: latitude-asx-20230316
    resource: https://quoteapi.com/resources/4ec85c869fdae450/announcements/lfs.asx/3A614964/LFS_Cyber_Incident.pdf?embed=1
    title: LFS Cyber Incident (Latitude ASX announcement, 16 March 2023)
    author: org:latitude-financial
    last_modified: "2023-03-16T00:00:00Z"
  - id: oaic-latitude
    resource: https://www.oaic.gov.au/news/media-centre/oaics-action-in-relation-to-the-2023-latitude-data-breach-and-information-to-update-and-assist-individuals
    title: OAIC's action in relation to the 2023 Latitude data breach
    author: org:oaic
    last_modified: "2026-09-25T00:00:00Z"
  - id: hwle
    resource: https://www.hwlebsworth.com.au/cyber-incident/
    title: HWL Ebsworth cyber incident
    author: org:hwl-ebsworth
  - id: cisa-moveit
    resource: https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-158a
    title: "AA23-158A: CL0P ransomware gang exploits CVE-2023-34362 MOVEit vulnerability"
    author: org:cisa
    last_modified: "2023-06-16T00:00:00Z"
  - id: ms-crowdstrike
    resource: https://blogs.microsoft.com/blog/2024/07/20/helping-our-customers-through-the-crowdstrike-outage/
    title: Helping our customers through the CrowdStrike outage
    author: org:microsoft
    last_modified: "2024-07-20T00:00:00Z"
  - id: gtig-salesloft
    resource: https://cloud.google.com/blog/topics/threat-intelligence/data-theft-salesforce-instances-via-salesloft-drift
    title: Widespread data theft targets Salesforce instances via Salesloft Drift
    author: org:google-threat-intelligence
    last_modified: "2025-08-28T00:00:00Z"
  - id: cisa-kaseya
    resource: https://www.cisa.gov/news-events/news/kaseya-ransomware-attack-guidance-affected-msps-and-their-customers
    title: Kaseya ransomware attack - guidance for affected MSPs and their customers
    author: org:cisa
    last_modified: "2021-07-12T00:00:00Z"
  - id: secaffairs-medisecure
    resource: https://securityaffairs.com/165932/security/medisecure-databreach-12-9m-individuals.html
    title: MediSecure data breach impacted 12.9 million individuals
    author: org:security-affairs
    last_modified: "2024-07-19T00:00:00Z"
  - id: asd-ism-procurement
    resource: https://www.cyber.gov.au/business-government/asds-cyber-security-frameworks/ism/cyber-security-guidelines/guidelines-for-procurement-and-outsourcing
    title: ISM - Guidelines for procurement and outsourcing (read via search excerpts)
    author: org:asd-acsc
  - id: asd-supply-chain-kit
    resource: https://www.cyber.gov.au/sites/default/files/2026-04/ASD%20stakeholder%20kit%20-%20Cyber%20supply%20chain%20risk.pdf
    title: ASD stakeholder kit - Cyber supply chain risk (April 2026; read via search excerpts)
    author: org:asd-acsc
    last_modified: "2026-04-01T00:00:00Z"
  - id: asd-msp-advisory
    resource: https://www.cyber.gov.au/about-us/advisories/protecting-against-cyber-threats-managed-service-providers-and-their-customers
    title: Protecting against cyber threats to managed service providers and their customers (joint advisory)
    author: org:asd-acsc
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-10-10T00:00:00Z"
lesson:
  level: foundation
  time: 45 min
  objectives:
    - Build a supplier register that includes SaaS, OAuth integrations, MSPs and software, and tier it by risk.
    - Read SOC 2 Type II, ISO 27001 and IRAP evidence and know what to check in each.
    - List the minimum security clauses for a tier 1 supplier contract.
    - Explain the lessons of Mercury IT, Latitude, MOVEit and Salesloft Drift for supplier access.
  practice:
    - "Build a personal supplier register: every service and app that holds your data or has OAuth access to your accounts, with what it holds and its tier, then remove the ones you no longer use."
    - "Read the SOC 2 or ISO 27001 scope statement for one SaaS provider you rely on and note what is and isn't covered."
    - "Write a one-page plan for 'my most critical provider is breached or down for a week' for your own household or a small business you know."
  check:
    - Why is an ISO 27001 certificate on its own weak evidence?
    - What does concentration risk mean, and how do you map it?
    - What lesson does the CrowdStrike outage teach about third-party risk?
  next: ["/practices/cloud-security.md", "/threats/case-latitude-2023.md", "/frameworks/soc2-and-assurance.md"]
---

# Summary

Your security is only as good as the weakest supplier with access to your data, your network or your code. Attackers know this: one MSP, one file-transfer product or one SaaS integration can open hundreds of victims at once.

NCSC NZ's 2026 threat report says "digital supply chains continue to be a major risk for New Zealand businesses", under the heading "You can't defend what you don't know".[^ncsc-ctr-2026]

Third-party risk covers four kinds of supplier:

| Kind | Examples | Typical failure |
| --- | --- | --- |
| Service providers with access | MSPs, IT support, payroll, law firms, call centres | Their compromise becomes yours (Mercury IT, HWL Ebsworth) |
| SaaS and cloud | CRM, HR, ticketing, file transfer | Your data sits in their platform (MOVEit, Salesloft Drift) |
| Software and updates | Agents, libraries, firmware, open source | A bad or malicious update runs everywhere (Kaseya, CrowdStrike) |
| Critical dependencies | Cloud regions, identity providers, telcos | Concentration: one outage stops everything |

# Lessons from incidents

| Incident | What happened | Lesson |
| --- | --- | --- |
| **Mercury IT** (NZ, Nov 2022) | Ransomware at a Wellington IT MSP (widely reported by name in NZ media). Affected data held for providers contracted to Te Whatu Ora and the Ministry of Justice's coronial data.[^ncsc-nz-msp-2022] | Government data was exposed through a small supplier most people had never heard of. Know who your suppliers' suppliers are. |
| **Latitude Financial** (AU/NZ, Mar 2023) | About 7.9 million driver licence numbers plus passports and loan application data stolen.[^latitude] Latitude said the attack began at a major vendor and yielded a **Latitude employee's** login credentials, which were then used to take data held by two other service providers.[^latitude-asx-20230316] OAIC's investigation, opened 10 May 2023, was still ongoing in September 2026, with no civil penalty proceedings announced.[^oaic-latitude] See [Latitude case study](/threats/case-latitude-2023.md). | A vendor compromise can hand over your own staff's credentials. Monitor accounts used from supplier environments, and don't keep data you no longer need. |
| **HWL Ebsworth** (AU, Apr 2023) | ALPHV/BlackCat took a large unstructured data set and published some of it in June 2023.[^hwle] Many government clients' documents were in it. | Law firms and advisers hold your crown jewels. Include them in supplier assurance. |
| **MOVEit** (global, May 2023) | Cl0p mass-exploited a SQL injection (CVE-2023-34362) in MOVEit Transfer from 27 May 2023.[^cisa-moveit] Thousands of organisations, many via their suppliers. | Internet-facing file-transfer tools are a top target. Ask suppliers what they run, and patch fast. |
| **Kaseya VSA** (global, Jul 2021) | From 2 July 2021 attackers exploited a flaw in on-premises Kaseya VSA, an MSP remote-management tool, to push ransomware (attributed to REvil) to MSPs and then their customers. Kaseya shut its SaaS servers and released a patch on 11 July.[^cisa-kaseya] | MSP tools are a force multiplier for attackers. Limit MSP privileges and segment their access. |
| **MediSecure** (AU, 2024) | E-prescription provider hit by ransomware in April 2024; its administrators later said about 12.9 million Australians were affected, but the company could not identify which individuals. MediSecure's early statement said the incident appeared to start at one of its own third-party vendors.[^secaffairs-medisecure] See [MediSecure case study](/threats/case-medisecure-2024.md). | Small, specialised providers can hold national-scale data, and have suppliers of their own. |
| **CrowdStrike** (global, 19 Jul 2024) | A faulty content update crashed about 8.5 million Windows devices.[^ms-crowdstrike] No attacker involved. | Third-party risk includes availability. Ask how vendors stage updates, and have a recovery plan. |
| **Salesloft Drift** (global, Aug 2025) | UNC6395 used stolen OAuth tokens from the Drift integration to bulk-export Salesforce data from many customers between 8 and 18 Aug 2025, then hunted the data for AWS keys and other secrets.[^gtig-salesloft] | SaaS-to-SaaS integrations are third parties too. Inventory OAuth grants, limit scopes, and never store secrets in support tickets. |

NCSC NZ also notes that NZ organisations were hit by several supplier-related incidents in early 2026, which prompted new guidance.[^ncsc-nz-supplier-guide] Two of them, the MediMap medication platform attack and the Canvas learning-platform breach, are written up in [MediMap and Canvas third-party platform attacks](/threats/case-nz-third-party-platforms-2026.md).

# What good looks like in 2026

- A **supplier register** that includes SaaS, OAuth integrations, MSPs and software, with owner, data held, access granted and criticality.
- Suppliers **tiered by risk**. Effort goes to the top tier; low-risk suppliers get a light touch.
- **Evidence over questionnaires** for the top tier.
- **Contracts** that set security requirements, breach notification times, audit rights and exit terms.
- **Least-privilege access** for suppliers: named accounts, phishing-resistant MFA, time-bound access, full logging.
- **Continuous monitoring**, not a once-a-year review.
- **Exit and continuity plans** for critical suppliers, including concentration risk.

# How to do it

## 1. Find your suppliers

- Pull from finance (who you pay), identity (who has accounts), and the SaaS/OAuth admin consoles (what's connected).
- Ask each critical supplier for their own critical suppliers (fourth parties).
- Include software: an SBOM for what you build, and a list of agents and tools you install.

## 2. Tier them

| Tier | Criteria | Assurance |
| --- | --- | --- |
| 1 Critical | Privileged access to your network, holds sensitive or classified data, or stopping them stops you | Evidence review, contract clauses, annual review, continuous monitoring |
| 2 Important | Holds personal data or business-sensitive data | Shorter questionnaire plus certifications |
| 3 Low | No access, no sensitive data | Standard terms only |

## 3. Get evidence, not just answers

| Evidence | What it tells you | Watch for |
| --- | --- | --- |
| **SOC 2 Type II** | Controls operated over a period, tested by an auditor | Scope (which system?), exceptions, complementary user controls you must do |
| **ISO/IEC 27001 certificate** | A management system exists and was audited | Statement of Applicability and scope; certificate alone says little. See [ISO 27001](/frameworks/iso-27001.md) |
| **IRAP assessment** | Assessed against the ISM by an ASD-endorsed assessor | Classification level, date, residual risks. See [IRAP](/australia/irap.md) |
| **Pen test summary** | Someone tried to break it recently | Date, scope, whether criticals were fixed |
| **Essential Eight maturity** | Baseline hygiene in AU terms | Self-assessed or independently assessed? See [Essential Eight](/australia/essential-eight.md) |

Questionnaires are fine for tier 2, but they record what a supplier says, not what they do. Use a shared standard questionnaire where you can, to cut the burden on both sides.

## 4. Contract for it

Minimum clauses for tier 1:

- Security requirements by reference (e.g. ISM/NZISM controls, Essential Eight level, or your own schedule).
- **Breach notification** within a fixed time (24–72 hours), including suspected breaches.
- **Right to audit** or to receive independent audit reports.
- Data location, retention and **deletion on exit**, with certification.
- Subcontractor approval and flow-down of the same terms.
- Vulnerability disclosure and patch timelines for software suppliers.
- Cooperation in incident response, including log access.

## 5. Control their access

- Named accounts only; no shared MSP logins.
- Phishing-resistant MFA. See [Identity and MFA](/practices/identity-and-mfa.md).
- Just-in-time and time-bound privileged access; remote access through a monitored jump point.
- Review OAuth app grants and API tokens quarterly; remove unused ones.
- Check your help desk won't reset a supplier's MFA on a phone call. NCSC NZ specifically warns that MSPs may be targeted by help-desk social engineering.[^ncsc-nz-helpdesk]

## 6. Monitor continuously

- Alert on supplier account logins, especially from new locations or at odd hours.
- Subscribe to supplier security advisories and status pages.
- Track breach news and threat intel for your top-tier suppliers.
- External attack surface ratings can flag obvious problems, but treat scores as a prompt to ask questions, not as evidence.

## 7. Plan for failure

- For each tier 1 supplier: what happens if they are down for a week, or breached? Who calls whom?
- Map **concentration risk**: how many critical services depend on one cloud region, one identity provider, one MSP?
- Rehearse a supplier breach in your incident response exercises. See [Incident response](/practices/incident-response.md).

# Common failure modes

- Annual questionnaire, filed and forgotten.
- Accepting an ISO 27001 certificate without reading its scope.
- Supplier accounts with standing admin rights and no MFA.
- No inventory of SaaS-to-SaaS OAuth integrations.
- Contracts with no breach notification time or deletion clause.
- Ignoring availability risk (CrowdStrike-style) because "it's a security vendor".
- Treating open source and AI models as free of supply chain risk. See [AI security](/practices/ai-security.md).

# What ASD recommends

- **Publications.** ASD's supply chain series includes *Cyber supply chain risk management*, *Identifying cyber supply chain risks*, and *Choosing secure and verifiable technologies* (with an executive version); for MSP customers, *How to manage your security when engaging a managed service provider* and *Questions to ask managed service providers*. An April 2026 stakeholder kit frames supply chain risk as anything introduced by a third party that touches your products or services.[^asd-supply-chain-kit]
- **ISM procurement and outsourcing guidelines.** A supply chain risk assessment for suppliers of operating systems, applications, IT and OT equipment and services; suppliers assessed as high risk are not used; a register of managed services with provider, service, data sensitivity, contract and 24/7 contact; and assessment of MSPs and their services at least every 24 months (IRAP).[^asd-ism-procurement]
- **MSP advisory.** The joint Five Eyes advisory on MSPs tells customers to require MFA on MSP accounts, separate admin credentials per customer, removal of unused accounts, and to understand their MSP's own subcontractors.[^asd-msp-advisory]
- The [Essential Eight](/australia/essential-eight.md) and the [Cyber Security Act 2024](/australia/cyber-security-act-2024.md) also shape what suppliers are asked for.

cyber.gov.au timed out during research, so the above comes from search excerpts of ASD's pages and PDFs.

# What NCSC NZ recommends

- ***Supply chain cyber security: In safe hands***: a three-phase approach (identify suppliers and processes; assess threats and criticality; establish ongoing risk management and improvement), aimed at decision makers and large organisations.[^ncsc-nz-safe-hands]
- ***Keeping personal information safe: a guide for organisations and their suppliers*** (August 2026): ties supplier security to the Privacy Act 2020's "reasonable security safeguards" duty, sets out key steps and questions to ask suppliers, and stresses that managing a supplier is ongoing and starts at the beginning of the relationship.[^ncsc-nz-supplier-guide] See [Privacy Act 2020](/new-zealand/privacy-act-2020.md).
- ***Responding to third-party data breaches***: make vendors with system access follow your policies, notify you promptly, and be reviewed regularly; enforce MFA for everyone, admins included.[^ncsc-nz-third-party-breach]
- ***AI and ML supply chain risks and mitigations*** (March 2026): extends supply chain thinking to data, models, AI software, infrastructure and third-party AI services.[^ncsc-aiml-supply]

For NZ government suppliers, the [Protective Security Requirements](/new-zealand/protective-security-requirements.md) and [NZISM](/new-zealand/nzism.md) apply through contract and certification and accreditation.

# What a pen tester checks

Testing a supplier's systems needs the supplier's own written authorisation; the client can't grant it. Within the client's scope:

- **Supplier access paths:** VPN accounts, remote-support tools, jump hosts and shared MSP logins. Are they MFA-protected, named, time-limited and logged?
- **OAuth and SaaS integrations:** which third-party apps hold tokens into the tenant, with what scopes? Could a stolen integration token export data?
- **Trust relationships:** in an assumed-breach test, can a compromised supplier account move from its intended system to the wider network (ATT&CK T1199 Trusted Relationship)?
- **Software supply chain:** for products built in house, dependency confusion and typosquatting exposure, and secrets in CI. See [Secure software development](/frameworks/secure-software-development.md).

# Relevance to physical security products

Physical-security and building-technology vendors sit on both sides. As suppliers to government and critical infrastructure they should expect SOC 2 or ISO 27001 reports, IRAP assessments, SBOMs, disclosure terms and PQC roadmaps to be asked for. Channel partners and integrators who remotely support customers' systems carry MSP-style risk and deserve MSP-style controls. See [Product security](/practices/product-security.md).

# Related

- [Cloud security](/practices/cloud-security.md)
- [Identity and MFA](/practices/identity-and-mfa.md)
- [Incident response](/practices/incident-response.md)
- [Secure software development](/frameworks/secure-software-development.md)
- [Patching and vulnerability management](/practices/patching-and-vulnerability-management.md)
- [Lessons from ANZ incidents](/threats/lessons-from-anz-incidents.md)
- [ISM](/australia/ism.md) · [IRAP](/australia/irap.md) · [NZISM](/new-zealand/nzism.md) · [NCSC critical controls](/new-zealand/ncsc-critical-controls.md)
- [Post-quantum cryptography](/practices/post-quantum-cryptography.md)

# Open questions

- Current ISM release wording for the procurement and outsourcing controls (read from search excerpts only).
- Will the OAIC's Latitude investigation lead to civil penalty proceedings?
- Do NZ government (GCDO, PSR) supplier requirements set specific contract clauses or assurance levels for SaaS?

[^ncsc-nz-msp-2022]: NCSC NZ - Response to managed service provider cyber security incident
[^ncsc-nz-safe-hands]: NCSC NZ - Supply chain cyber security: In safe hands
[^ncsc-nz-supplier-guide]: NCSC NZ - Strengthening your supply chain security
[^ncsc-nz-third-party-breach]: NCSC NZ - Responding to third-party data breaches
[^ncsc-nz-helpdesk]: NCSC NZ - Attack on the helpdesk
[^ncsc-ctr-2026]: NCSC Cyber Threat Report 2026 - key judgements
[^ncsc-aiml-supply]: NCSC NZ - AI and ML supply chain risks and mitigations
[^latitude]: Latitude cyber incident
[^oaic-latitude]: OAIC's action in relation to the 2023 Latitude data breach
[^hwle]: HWL Ebsworth cyber incident
[^cisa-moveit]: CISA AA23-158A
[^ms-crowdstrike]: Microsoft - Helping our customers through the CrowdStrike outage
[^gtig-salesloft]: Google Threat Intelligence - Salesloft Drift data theft
[^latitude-asx-20230316]: Latitude, LFS Cyber Incident ASX announcement (16 March 2023)
[^cisa-kaseya]: CISA, Kaseya ransomware attack: guidance for affected MSPs and their customers (July 2021)
[^secaffairs-medisecure]: Security Affairs, MediSecure data breach impacted 12.9 million individuals (July 2024)
[^asd-ism-procurement]: ASD, ISM Guidelines for procurement and outsourcing
[^asd-supply-chain-kit]: ASD, Stakeholder kit: Cyber supply chain risk (April 2026)
[^asd-msp-advisory]: ASD and partners, Protecting against cyber threats to managed service providers and their customers
