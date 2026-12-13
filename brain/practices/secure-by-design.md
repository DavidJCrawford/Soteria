---
type: Practice
title: Secure by design
description: The joint CISA, ASD, NCSC NZ and partner Secure by Design programme (principles, pledge, Secure by Demand, bad practices, memory safety) and how a product team applies it, including its uncertain status at CISA since 2025.
resource: https://www.cisa.gov/securebydesign
tags: [secure-by-design, product-security, memory-safety, procurement, default-passwords]
sources:
  - id: ncsc-nz-sbd
    resource: https://www.ncsc.govt.nz/protect-your-organisation/principles-and-approaches-for-secure-by-design-software/
    title: Principles and approaches for secure by design software (joint guidance)
    author: org:ncsc-nz
    last_modified: "2023-10-16T00:00:00Z"
  - id: ncsc-nz-sbd-2023-04
    resource: https://ncsc.govt.nz/news/security-by-design
    title: "Shifting the balance of cybersecurity risk: principles and approaches for security-by-design and -default (April 2023)"
    author: org:ncsc-nz
    last_modified: "2023-04-14T00:00:00Z"
  - id: cisa-sbd
    resource: https://www.cisa.gov/securebydesign
    title: CISA Secure by Design
    author: org:cisa
  - id: cisa-pledge
    resource: https://www.cisa.gov/securebydesign/pledge
    title: Secure by Design Pledge
    author: org:cisa
  - id: cisa-progress-reports
    resource: https://www.cisa.gov/secure-design-progress-reports
    title: Secure by Design Progress Reports
    author: org:cisa
  - id: execgov-pledge-68
    resource: https://executivegov.com/2024/05/68-software-companies-sign-cisas-secure-by-design-pledge-jen-easterly-quoted/
    title: 68 software companies sign CISA's Secure by Design pledge
    author: org:executivegov
    last_modified: "2024-05-08T00:00:00Z"
  - id: cisa-sbdemand
    resource: https://www.cisa.gov/news-events/alerts/2024/08/06/cisa-releases-secure-demand-guidance
    title: "CISA releases Secure by Demand guidance"
    author: org:cisa
    last_modified: "2024-08-06T00:00:00Z"
  - id: asd-ot-sbdemand
    resource: https://www.cyber.gov.au/business-government/secure-design/operational-technology-environments/secure-by-demand
    title: "Secure by Demand: priority considerations for OT owners and operators when selecting digital products"
    author: org:asd-acsc
    last_modified: "2025-01-14T00:00:00Z"
  - id: cisa-bad-practices
    resource: https://www.cisa.gov/resources-tools/resources/product-security-bad-practices
    title: Product Security Bad Practices (v2.0)
    author: org:cisa
    last_modified: "2025-01-17T00:00:00Z"
  - id: cisa-msl-2025
    resource: https://www.cisa.gov/resources-tools/resources/memory-safe-languages-reducing-vulnerabilities-modern-software-development
    title: "Memory Safe Languages: Reducing Vulnerabilities in Modern Software Development"
    author: org:cisa
    last_modified: "2025-06-24T00:00:00Z"
  - id: cisa-msl-roadmaps
    resource: https://www.cisa.gov/case-memory-safe-roadmaps
    title: The Case for Memory Safe Roadmaps
    author: org:cisa
    last_modified: "2023-12-06T00:00:00Z"
  - id: asd-sbd-foundations
    resource: https://www.cyber.gov.au/business-government/secure-design/secure-by-design/secure-by-design-foundations
    title: Secure by Design foundations
    author: org:asd-acsc
    last_modified: "2024-07-31T00:00:00Z"
  - id: ism-2026-09
    resource: https://github.com/AustralianCyberSecurityCentre/ism-oscal/releases/tag/v2026.09.4
    title: Information Security Manual (September 2026), Guidelines for software development (ASD's OSCAL catalog and PDF, GitHub mirror of cyber.gov.au/ism/oscal)
    author: org:asd-acsc
    last_modified: "2026-09-03T00:00:00Z"
  - id: ncsc-nz-secure-config
    resource: https://www.ncsc.govt.nz/protect-your-organisation/secure-configuration-of-software/
    title: "Minimum Cyber Security Standards: Secure Configuration of Software"
    author: org:ncsc-nz
    last_modified: "2025-10-30T00:00:00Z"
  - id: ncsc-nz-verifiable
    resource: https://www.ncsc.govt.nz/alerts/choosing-secure-and-verifiable-technologies/
    title: Choosing secure and verifiable technologies
    author: org:ncsc-nz
    last_modified: "2024-12-06T00:00:00Z"
  - id: nextgov-sbd-resign
    resource: https://www.nextgov.com/people/2025/04/cisa-officials-who-led-secure-design-initiative-resign/404719
    title: CISA officials who led Secure by Design initiative resign
    author: org:nextgov
    last_modified: "2025-04-22T00:00:00Z"
  - id: csoonline-sbd
    resource: https://www.csoonline.com/article/3971375/secure-by-design-is-likely-dead-at-cisa-will-the-private-sector-make-good-on-its-pledge.html
    title: Secure by design is likely dead at CISA. Will the private sector make good on its pledge?
    author: org:cso-online
    last_modified: "2025-05-01T00:00:00Z"
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-10-10T00:00:00Z"
lesson:
  level: foundation
  time: 45 min
  objectives:
    - State the three secure-by-design principles and the seven goals of the Secure by Design Pledge.
    - Score a product line against the CISA/FBI Product Security Bad Practices list as green, amber or red.
    - Judge whether a product is secure by default from a fresh install, before any hardening.
    - Explain what a credible memory safety roadmap contains.
  practice:
    - "Install a fresh copy of a device or app you own (a home router, NAS or self-hosted app) and record what is exposed and enabled before hardening: default passwords, MFA, logging, open services."
    - "Score a product you work on against the bad practices table, green, amber or red per row, and turn the reds into a short backlog."
    - "Draft the Secure by Demand answers a buyer would ask of a product you know, with the evidence you could show for each."
  check:
    - What does the pledge's signing actually prove, according to CISA itself?
    - Why are hardening guides the opposite of secure by default?
    - What does NCSC NZ's Minimum Cyber Security Standards say about secure-by-design when buying software?
  next: ["/practices/product-security.md", "/practices/threat-modelling.md", "/frameworks/secure-software-development.md"]
---

# Summary

Secure by design means the manufacturer, not the customer, carries the burden of security. Products ship safe out of the box, whole classes of vulnerability are designed out, and the vendor is open about how it does this. The idea was set out in joint guidance led by CISA in April 2023 and co-sealed by ASD, NCSC NZ and other partners, and has since grown into a pledge, buyer guides and a list of "bad practices".

For any software or device vendor this is no longer optional reading: government and critical-infrastructure buyers in AU, NZ and the US are being told to use these documents in procurement.

# The documents, in order

| When | Document | What it is |
| --- | --- | --- |
| Apr 2023 | *Shifting the balance of cybersecurity risk* | First joint principles for security-by-design and -default[^ncsc-nz-sbd-2023-04] |
| Oct 2023 | *Principles and approaches for secure by design software* | Updated version, co-sealed by CISA, NCSC NZ, CERT NZ and 15 other agencies[^ncsc-nz-sbd] |
| Dec 2023 | *The Case for Memory Safe Roadmaps* | Five Eyes guide asking vendors to publish memory-safety roadmaps; ASD and NCSC NZ co-authored[^cisa-msl-roadmaps] |
| May 2024 | Secure by Design Pledge | Voluntary pledge; 68 founding signers at RSA Conference[^execgov-pledge-68] |
| Aug 2024 | *Secure by Demand Guide* | CISA/FBI guide for software buyers[^cisa-sbdemand] |
| Oct 2024, rev. Jan 2025 | *Product Security Bad Practices* v2.0 | CISA/FBI list of practices that are "dangerous" for critical-infrastructure products[^cisa-bad-practices] |
| Dec 2024 | *Choosing secure and verifiable technologies* | ASD-led procurement guidance, joined by NCSC NZ[^ncsc-nz-verifiable] |
| Jan 2025 | *Secure by Demand for OT owners and operators* | Joint guide for buying OT/industrial control products; ASD and NCSC NZ co-sealed[^asd-ot-sbdemand] |
| Jun 2025 | *Memory Safe Languages: Reducing Vulnerabilities in Modern Software Development* | CISA/NSA information sheet on adoption barriers and how to get past them[^cisa-msl-2025] |

# The three principles

1. **Take ownership of customer security outcomes.** Don't push security work onto the customer.
2. **Embrace radical transparency and accountability.** Publish CVEs, vulnerability disclosure policies, roadmaps and evidence.
3. **Lead from the top.** Security is a business decision owned by executives, not just engineering.[^ncsc-nz-sbd]

# The pledge's seven goals

MFA, default passwords, reducing entire classes of vulnerability, security patches, vulnerability disclosure policy, CVEs, and evidence of intrusions.[^cisa-pledge] Signers commit to a good-faith effort over the following year and to publish their progress. CISA says "hundreds of companies" have signed (its Secure by Design landing page says over 200 software manufacturers) and lists signers' progress reports, but it states plainly that it "does not enforce nor verify adherence to the pledge".[^cisa-pledge][^cisa-sbd][^cisa-progress-reports] Signing is a statement of intent, not evidence.

# What good looks like in 2026

- **Secure defaults.** No universal default passwords: unique per-device credentials or forced change at setup. MFA available and on by default for admin access. Logging on by default and free.
- **Vulnerability classes, not individual bugs.** SQL injection, command injection, XSS, path traversal and memory-safety bugs designed out through safe frameworks and languages.
- **Memory safety plan.** New products in memory-safe languages where practical; for existing C/C++ code, a published roadmap prioritising network-facing components.
- **Transparent vulnerability handling.** Public VDP, timely CVEs with CWE fields, published support periods.
- **No known-exploited components.** Nothing in the CISA KEV catalogue ships; SBOMs kept.
- **Evidence.** You can show customers how you do all this, not just say it.

# The bad practices list (CISA/FBI v2.0, January 2025)

| Category | Bad practice |
| --- | --- |
| Product properties | New critical-infrastructure product lines in memory-unsafe languages; no memory safety roadmap for existing products (publish by end of 2025 / 1 January 2026) |
| | SQL injection and command injection from user input |
| | Universal default passwords |
| | Shipping components with KEV-listed or critical open-source vulnerabilities |
| | Weak or deprecated cryptography; hardcoded credentials |
| Security features | No MFA (including phishing-resistant MFA) |
| | Insufficient logging to investigate intrusions |
| Organisational | No timely CVEs (or no CWE field); no vulnerability disclosure policy; unclear support periods |

Source: CISA/FBI Product Security Bad Practices.[^cisa-bad-practices] The list is voluntary guidance aimed at manufacturers serving critical infrastructure.

# How to do it (a product team's checklist)

1. **Read the bad practices list against your product line.** Mark each item green, amber or red. Reds are your first backlog.
2. **Kill default passwords.** Per-device credentials printed on the label, or forced creation at commissioning.
3. **Make MFA and logging defaults,** not paid add-ons.
4. **Write a memory safety roadmap** for firmware and services in C/C++. Prioritise network-facing parsers and protocol handlers. The 2025 CISA/NSA sheet covers practical barriers (legacy coupling, interop overhead, tooling, third-party libraries) and suggests modular rewrites and training.[^cisa-msl-2025]
5. **Threat model every significant feature** to find class-level fixes. See [Threat modelling](/practices/threat-modelling.md).
6. **Publish a VDP, a support-period policy and CVEs** for your own products.
7. **Adopt a secure development framework** (NIST SSDF, IEC 62443-4-1) and get evidence you follow it. See [Secure software development](/frameworks/secure-software-development.md) and [IEC 62443](/frameworks/iec-62443.md).
8. **Prepare Secure by Demand answers.** Buyers will use the Secure by Demand and OT guides as question lists. Have an answer and evidence for each.
9. **Decide whether to sign the pledge,** knowing it implies yearly public progress reports.

# Common failure modes

- Treating secure by design as a marketing statement with no backlog behind it.
- Hardening guides that customers must follow to become secure (the opposite of secure by default).
- Charging extra for logging, SSO or MFA.
- Fixing individual CVEs while the same class keeps recurring.
- A memory safety "roadmap" that names no components and no dates.
- Long-lived products with no stated end-of-support date.

# Status at CISA (2025–26)

- The leaders of CISA's Secure by Design work, Bob Lord and Lauren Zabierek, left in April 2025 under the deferred-resignation offer, after another senior adviser, Jack Cable, left at the end of the Biden administration. The acting director said CISA's commitment remained, while approaches would "evolve".[^nextgov-sbd-resign]
- Commentators described the programme as "likely dead at CISA", with the private sector left to carry the pledge.[^csoonline-sbd]
- CISA's Secure by Design pages are still live and still list the pledge, Secure by Demand and memory safety material, with a SecureByDesign@cisa.dhs.gov contact. As at October 2026 nothing on the landing page is dated 2026; the newest dated item is a February 2025 Secure by Design alert on buffer overflows.[^cisa-sbd] Whether a dedicated team still exists is not stated anywhere public.
- The principles do not depend on CISA alone: ASD, NCSC NZ and others co-sealed them and still publish under them.

# What ASD recommends

- **Secure by Design foundations** (first published October 2023, updated after industry consultation in 2024): separate guidance for manufacturers and for buyers, starting with whole-of-organisation commitment.[^asd-sbd-foundations]
- **ISM.** The September 2026 ISM software development guidelines say they apply to "human, artificial intelligence (AI)-assisted, AI-powered and AI-driven" development. Controls include ISM-0401 (follow Secure by Design principles and practices throughout the life cycle), ISM-2041 (memory-safe languages, or less preferably memory-safe practices) and ISM-2060 (code reviews check Secure by Design and secure programming). The hardening guidelines also tell agencies to choose operating system, application and virtualisation vendors that have shown a commitment to Secure by Design (ISM-1743, ISM-0938, ISM-1826, ISM-1460).[^ism-2026-09] See [ISM](/australia/ism.md).
- ASD co-sealed the principles, memory safety roadmaps and OT Secure by Demand, and led *Choosing secure and verifiable technologies*.
- For consumer smart devices, the Smart Devices Rules made under the [Cyber Security Act 2024](/australia/cyber-security-act-2024.md) (in force 4 March 2026) require no universal default passwords, a published vulnerability-reporting route and a published support period. See [Product security](/practices/product-security.md) and [IoT device standards](/frameworks/iot-device-standards.md).

# What NCSC NZ recommends

- NCSC NZ co-sealed the April and October 2023 principles and hosts them on its site, framing secure by design as making customer security a core business requirement.[^ncsc-nz-sbd]
- It joined *Choosing secure and verifiable technologies* (6 December 2024), which tells buyers to expect products that are secure by design and secure by default and to check security across the whole lifecycle. It says the guidance is not a checklist.[^ncsc-nz-verifiable]
- It co-sealed the OT Secure by Demand guide (January 2025).[^asd-ot-sbdemand]
- Its own **Minimum Cyber Security Standards** (30 October 2025), mandatory for GCISO-mandated agencies, include *Secure Configuration of Software*: organisations "will adopt a secure-by-design approach when implementing new software", don't rely on vendor defaults, write secure-by-design and secure-by-default requirements into procurement, and get contractual commitments from vendors to secure development practices.[^ncsc-nz-secure-config] This is the buyer's side of secure by design.

# What a pen tester checks

A product test is a good way to check secure-by-design claims against reality:

- **Secure by default:** install the product fresh and record what is exposed and enabled before any hardening: default or shared passwords, MFA off, logging off, unnecessary services on.
- **Vulnerability classes:** look for the bad-practices classes (SQL and command injection, path traversal, hardcoded credentials, weak crypto). Finding one instance suggests the class hasn't been designed out. See [Web application testing](/offensive-security/web-app-pentesting.md).
- **Components:** check shipped third-party components against KEV.
- **Transparency:** is there a VDP to report the findings to, and are past CVEs for the product complete and accurate?

# Relevance to physical security products

Access-control controllers and readers are the kind of "OT products" the January 2025 guide tells buyers to scrutinise for weak authentication, insecure defaults and limited logging.[^asd-ot-sbdemand] Embedded C/C++ firmware makes the memory-safety roadmap the hardest item for any device maker.

# Related

- [Product security](/practices/product-security.md)
- [Threat modelling](/practices/threat-modelling.md)
- [Secure software development](/frameworks/secure-software-development.md)
- [IEC 62443](/frameworks/iec-62443.md)
- [OWASP](/frameworks/owasp.md)
- [IoT device standards](/frameworks/iot-device-standards.md)
- [Patching and vulnerability management](/practices/patching-and-vulnerability-management.md)
- [Third-party risk](/practices/third-party-risk.md)

# Open questions

- Does CISA still have a dedicated Secure by Design team? Not answerable from public sources: the pages and contact address are live, but CISA names no team and has published nothing new under the banner in 2026.
- Did the 1 January 2026 memory safety roadmap expectation lead to many published roadmaps? No official tally was found, and CISA does not verify pledge commitments, so this can't be confirmed.

[^ncsc-nz-sbd]: NCSC NZ, Principles and approaches for secure by design software (joint guidance, October 2023).
[^ncsc-nz-sbd-2023-04]: NCSC NZ, Shifting the balance of cybersecurity risk, April 2023.
[^cisa-sbd]: CISA, Secure by Design.
[^cisa-pledge]: CISA, Secure by Design Pledge.
[^cisa-progress-reports]: CISA, Secure by Design Progress Reports.
[^execgov-pledge-68]: ExecutiveGov, 68 software companies sign CISA's Secure by Design pledge, May 2024.
[^cisa-sbdemand]: CISA, CISA releases Secure by Demand guidance, 6 August 2024.
[^asd-ot-sbdemand]: ASD, Secure by Demand: priority considerations for OT owners and operators, 14 January 2025.
[^cisa-bad-practices]: CISA and FBI, Product Security Bad Practices v2.0, 17 January 2025.
[^cisa-msl-2025]: CISA and NSA, Memory Safe Languages: Reducing Vulnerabilities in Modern Software Development, 24 June 2025.
[^cisa-msl-roadmaps]: CISA and partners, The Case for Memory Safe Roadmaps, December 2023.
[^asd-sbd-foundations]: ASD, Secure by Design foundations.
[^ism-2026-09]: ASD, Information Security Manual (September 2026), Guidelines for software development.
[^ncsc-nz-secure-config]: NCSC NZ, Minimum Cyber Security Standards: Secure Configuration of Software (30 October 2025).
[^ncsc-nz-verifiable]: NCSC NZ, Choosing secure and verifiable technologies, 6 December 2024.
[^nextgov-sbd-resign]: Nextgov, CISA officials who led Secure by Design initiative resign, April 2025.
[^csoonline-sbd]: CSO Online, Secure by design is likely dead at CISA, 2025.
