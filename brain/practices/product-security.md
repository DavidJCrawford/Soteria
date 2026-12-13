---
type: Practice
title: Product security for software and device vendors
description: How any vendor of software, SaaS or connected devices runs product security in 2026 (PSIRT, coordinated disclosure, CVE, CSAF, SBOM and VEX, signed updates, support periods, IEC 62443-4-1/4-2), the laws and buyer demands driving it (EU CRA, UK PSTI, AU smart device rules), and how a pen tester assesses a product.
resource: https://www.first.org/standards/frameworks/psirts/psirt_services_framework_v1.1
tags: [product-security, psirt, vulnerability-disclosure, cve, csaf, sbom, vex, firmware, iec-62443, cra]
sources:
  - id: first-psirt
    resource: https://www.first.org/standards/frameworks/psirts/psirt_services_framework_v1.1
    title: FIRST PSIRT Services Framework 1.1
    author: org:first
  - id: rfc9116
    resource: https://www.rfc-editor.org/rfc/rfc9116
    title: "RFC 9116: A File Format to Aid in Security Vulnerability Disclosure"
    author: org:ietf
    last_modified: "2022-04-01T00:00:00Z"
  - id: iso-29147
    resource: https://www.iso.org/standard/72311.html
    title: "ISO/IEC 29147:2018 Vulnerability disclosure"
    author: org:iso
  - id: iso-30111
    resource: https://www.iso.org/standard/69725.html
    title: "ISO/IEC 30111:2019 Vulnerability handling processes"
    author: org:iso
  - id: csaf-2
    resource: https://docs.oasis-open.org/csaf/csaf/v2.0/csaf-v2.0.html
    title: Common Security Advisory Framework 2.0 (OASIS Standard 18 Nov 2022, Errata 01 26 Jan 2024)
    author: org:oasis
    last_modified: "2024-01-26T00:00:00Z"
  - id: iso-20153
    resource: https://www.iso.org/standard/89986.html
    title: "ISO/IEC 20153:2025 OASIS Common Security Advisory Framework (CSAF) v2.0 Specification"
    author: org:iso
    last_modified: "2025-02-01T00:00:00Z"
  - id: cisa-sbom-2025
    resource: https://www.cisa.gov/resources-tools/resources/2025-minimum-elements-software-bill-materials-sbom
    title: 2025 Minimum Elements for a Software Bill of Materials (draft for public comment)
    author: org:cisa
    last_modified: "2025-08-22T00:00:00Z"
  - id: sbom-2026
    resource: https://www.ncsc.govt.nz/protect-your-organisation/2026-minimum-elements-for-a-software-bill-of-materials-sbom-published/
    title: 2026 Minimum Elements for a Software Bill of Materials (SBOM) published (joint guidance, NCSC NZ page)
    author: org:ncsc-nz
    last_modified: "2026-07-31T00:00:00Z"
  - id: sbom-2026-pdf
    resource: https://www.ncsc.govt.nz/assets/guidance/Documents/2026_cisa_sbom_minimum_elements_508c.pdf
    title: 2026 Minimum Elements for a Software Bill of Materials (SBOM) (joint guidance PDF)
    author: org:cisa
    last_modified: "2026-07-31T00:00:00Z"
  - id: csaf-21
    resource: https://github.com/oasis-tcs/csaf/releases
    title: OASIS CSAF TC releases (CSAF 2.1 committee specification drafts)
    author: org:oasis
    last_modified: "2026-09-13T00:00:00Z"
  - id: omb-m-26-05
    resource: https://www.mayerbrown.com/en/insights/publications/2026/02/omb-rescinds-biden-era-software-security-memoranda
    title: OMB Rescinds Biden-Era Software Security Memoranda (Mayer Brown summary of OMB M-26-05)
    author: org:mayer-brown
    last_modified: "2026-02-01T00:00:00Z"
  - id: isasecure-csa
    resource: https://www.isasecure.org/certification/iec-62443-csa-certification
    title: ISASecure CSA (Component Security Assurance) certification
    author: org:isa-isci
  - id: cra-text
    resource: https://eur-lex.europa.eu/eli/reg/2024/2847/oj/eng
    title: Regulation (EU) 2024/2847 (Cyber Resilience Act)
    author: org:european-union
    last_modified: "2024-11-20T00:00:00Z"
  - id: cra-annex-iii
    resource: https://www.springlex.eu/en/packages/cra/cra-regulation/annex-3/
    title: Cyber Resilience Act Annex III (important products), consolidated text with Implementing Regulation (EU) 2025/2392 technical descriptions
    author: org:european-union
  - id: cra-policy
    resource: https://digital-strategy.ec.europa.eu/en/policies/cyber-resilience-act
    title: Cyber Resilience Act (European Commission policy page)
    author: org:european-commission
  - id: cra-reporting
    resource: https://digital-strategy.ec.europa.eu/en/policies/cra-reporting
    title: CRA reporting obligations and the Single Reporting Platform
    author: org:european-commission
  - id: uk-psti
    resource: https://www.gov.uk/government/publications/the-uk-product-security-and-telecommunications-infrastructure-product-security-regime
    title: The UK Product Security and Telecommunications Infrastructure (PSTI) product security regime
    author: org:uk-dsit
  - id: au-smart-rules
    resource: https://legislation.gov.au/F2025L00276/asmade/2025-03-04/text/original/epub/OEBPS/document_1/document_1.html
    title: Cyber Security (Security Standards for Smart Devices) Rules 2025
    author: org:australian-government
    last_modified: "2025-03-04T00:00:00Z"
  - id: au-homeaffairs-smart
    resource: https://www.homeaffairs.gov.au/about-us/our-portfolios/cyber-security/security-standards-for-smart-devices
    title: Security standards for smart devices (Home Affairs)
    author: org:home-affairs
  - id: sbdemand-ot
    resource: https://www.cisa.gov/resources-tools/resources/secure-demand-priority-considerations-operational-technology-owners-and-operators-when-selecting
    title: "Secure by Demand: Priority Considerations for OT Owners and Operators when Selecting Digital Products"
    author: org:cisa
    last_modified: "2025-01-13T00:00:00Z"
  - id: cso-cve-funding
    resource: https://www.csoonline.com/article/4142600/cve-program-funding-secured-easing-fears-of-repeat-crisis.html
    title: CVE program funding secured, easing fears of repeat crisis
    author: org:cso-online
    last_modified: "2026-03-09T00:00:00Z"
  - id: owasp-isvs
    resource: https://owasp.org/www-project-iot-security-verification-standard/
    title: OWASP IoT Security Verification Standard (ISVS)
    author: org:owasp
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-04-10T00:00:00Z"
lesson:
  level: practitioner
  time: 60 min
  objectives:
    - Lay out the FIRST PSIRT service areas and the ISO/IEC 30111 and 29147 split between handling and disclosure.
    - Write a valid security.txt and a disclosure policy with scope, safe harbour and timelines.
    - Explain what an SBOM and VEX each tell a customer, and the 2026 minimum elements.
    - Map the EU CRA reporting clocks and the AU and UK smart-device rules to a product.
  practice:
    - "Publish a /.well-known/security.txt on a domain or site you own, with Contact, Expires and Policy, and check it against RFC 9116."
    - "Generate an SBOM in SPDX or CycloneDX for a small project of your own at build time, then scan it for known CVEs and write VEX notes for any that don't reach exploitable code."
    - "Run a 30-minute tabletop of the CRA 24-hour early-warning clock for an imagined exploited bug in a product you work on, and write down who would do each step."
  check:
    - What are the CRA clocks for an actively exploited vulnerability?
    - What three requirements do the UK PSTI regime and Australia's Smart Devices Rules share?
    - Why does a vendor become a CNA?
  next: ["/practices/secure-by-design.md", "/frameworks/secure-software-development.md", "/frameworks/iec-62443.md"]
---

# Summary

Product security is everything a vendor does so the things it ships stay safe after release: building them securely, taking vulnerability reports, fixing and disclosing, telling customers, and supporting products for a stated period. It applies to any software, SaaS or device maker, from a library maintainer to a router or medical-device manufacturer.

It has moved from good practice to a legal duty. From 11 September 2026 the EU Cyber Resilience Act (CRA) requires manufacturers of products with digital elements to report actively exploited vulnerabilities within 24 hours.[^cra-reporting] The UK and Australia already require published vulnerability-reporting contacts and support periods for consumer connected devices.[^uk-psti][^au-smart-rules]

Government and critical-infrastructure buyers now ask for evidence before they buy: SBOMs, a disclosure policy, a patch record, signed updates, logging, and secure-by-default settings.[^sbdemand-ot]

# What good looks like in 2026

| Area | Good | Evidence a buyer can check |
| --- | --- | --- |
| Intake | Public disclosure policy with scope, safe harbour, timelines; `security.txt`; email and encrypted channel | Policy URL, `/.well-known/security.txt` |
| PSIRT | Named team running the FIRST service areas, not an ad hoc committee | Process doc, metrics, ISO/IEC 30111 alignment |
| CVE | Vendor is a CNA and publishes its own CVE records with CVSS and CWE | CVE records assigned by the vendor |
| Advisories | Machine-readable (CSAF 2.0) as well as a web page; subscribe option | CSAF feed, RSS or mailing list |
| SBOM / VEX | SBOM per release (SPDX or CycloneDX), VEX saying which component CVEs actually matter | SBOM on request or in a portal |
| Code and firmware | Signed releases; for devices, hardware root of trust, secure boot, anti-rollback | Hardening guide, 62443-4-2 or similar certificate |
| Updates | Authenticated, recoverable update path; security fixes free of charge | Release notes, support policy |
| Support | Published end-of-support dates per product and version | Lifecycle page |
| Process cert | IEC 62443-4-1/4-2 for OT and device vendors; SSDF or ISO 27001 evidence for software and SaaS | Certificates, attestation letters |
| Regulatory | CRA reporting pipeline to ENISA's Single Reporting Platform live, if selling into the EU | Internal runbook, drill records |

# How to do it

## 1. Stand up the PSIRT

- Use the FIRST PSIRT Services Framework 1.1 as the map. Its six service areas are stakeholder ecosystem management, vulnerability discovery, triage and analysis, remediation, disclosure, and training and education.[^first-psirt]
- Write the handling process against ISO/IEC 30111:2019 (internal handling) and the disclosure process against ISO/IEC 29147:2018 (talking to finders and customers).[^iso-30111][^iso-29147]
- Give the PSIRT authority to hold a release and a direct line to engineering, legal, support and whoever owns regulatory reporting.

## 2. Make it easy to report

- Publish `/.well-known/security.txt` over HTTPS. `Contact` and `Expires` are mandatory, and `Expires` should be less than a year out.[^rfc9116] Add `Policy`, `Encryption` and `Preferred-Languages`.
- The policy should state scope, a safe-harbour promise for good-faith research, acknowledgement and fix timelines, and how credit is given.
- Accept email as well as a form. Researchers often won't fill in forms that ask for personal details first.
- Consider a bug bounty only once the PSIRT can handle the volume.

## 3. Become a CNA and publish properly

- A CVE Numbering Authority assigns CVE IDs for its own products, so it controls the record's accuracy and timing.
- Each CVE record: CWE, CVSS (3.1 now; add 4.0 vectors), affected versions as ranges, fixed versions, and whether it is known exploited.
- Publish advisories in CSAF 2.0 as well as HTML, so customers' tools can ingest them.[^csaf-2] CSAF 2.0 is also published as ISO/IEC 20153:2025.[^iso-20153] CSAF 2.1 is still a draft: the OASIS technical committee tagged its third committee specification draft in September 2026.[^csaf-21] Use the CSAF VEX profile to say "not affected" for third-party CVEs that don't reach exploitable code.
- The CVE Program's funding scare is over for now. CISA and MITRE renegotiated the contract in early 2026 and the CVE Board was told there would be "no funding cliff in March"; the contract terms are not public.[^cso-cve-funding] See [Patching and vulnerability management](/practices/patching-and-vulnerability-management.md).

## 4. SBOM and VEX

- Generate an SBOM at build time, not by scanning afterwards. Formats: SPDX or CycloneDX.
- **Baseline fields.** CISA released a draft *2025 Minimum Elements* for comment in August 2025.[^cisa-sbom-2025] The final version was published as *2026 Minimum Elements for a Software Bill of Materials* on 31 July 2026, as joint guidance co-sealed by ASD's ACSC and NCSC NZ among others, replacing the 2021 NTIA minimum elements. It covers traditional software, firmware, AI systems and SaaS.[^sbom-2026] It sets 17 data fields: component name, version, producer (renamed from "supplier name"), identifiers, licence, hash value and hash algorithm, and dependency relationship; and for the SBOM itself, author, author signature, timestamp, version, data format name and version, generating tool name and version, and generation context (the lifecycle phase it was produced in). Hashes, licence, author signature, tool and generation context are new since 2021, and the old "access control" element was dropped.[^sbom-2026-pdf]
- Firmware SBOMs matter most for device makers: embedded Linux, RTOS, crypto libraries and vendor BSPs are where long-lived CVEs hide.
- Pair each SBOM with VEX so customers aren't flooded with irrelevant scanner hits.

## 5. Signing, secure boot and secure update

- Sign every release and firmware image. Keep signing keys in an HSM with dual control. Plan for key rotation and for post-quantum signatures (see [Post-quantum cryptography](/practices/post-quantum-cryptography.md)).
- Protect the build pipeline itself: isolated builders, provenance (e.g. SLSA-style attestations), and review of CI changes. See [Secure software development](/frameworks/secure-software-development.md).
- For devices: an immutable boot ROM verifies the bootloader, which verifies the OS and application; fail closed. Use anti-rollback counters so an attacker can't install an older, vulnerable image. Updates should survive power loss (A/B partitions). Disable or lock debug ports (JTAG, UART) in production.

## 6. Support periods and end of support

- Publish a support end date for every product and version, and don't shorten it once published (UK PSTI and the AU rules require this for consumer devices).[^uk-psti][^au-smart-rules]
- The CRA expects a support period of at least five years unless the product's expected life is shorter.[^cra-text]
- Long-lived hardware (routers, industrial controllers, medical and building devices) often stays in service 10 to 20 years. Show end-of-support in the product's own management interface, not only on a website.

## 7. IEC 62443-4-1 and 4-2 (OT and device vendors)

- 4-1 certifies the secure development lifecycle; 4-2 certifies a component's technical capabilities at security levels 1 to 4.
- ISASecure CSA certifies components (embedded, host, network devices and software applications) against 4-2, and requires the supplier to pass the 4-1 process assessment as well.[^isasecure-csa] TÜV, exida and others certify under IECEE schemes.
- Pure software and SaaS vendors more often show NIST SSDF alignment, SOC 2 or ISO 27001 instead. See [IEC 62443](/frameworks/iec-62443.md), [SOC 2 and assurance](/frameworks/soc2-and-assurance.md) and [Secure software development](/frameworks/secure-software-development.md).

## 8. Build the CRA reporting pipeline (if you sell into the EU)

| Clock | Duty (actively exploited vuln or severe incident) |
| --- | --- |
| 24 hours from awareness | Early warning |
| 72 hours | Full notification |
| 14 days after a fix is available | Final report (exploited vulnerability) |
| 1 month after the 72-hour notification | Final report (severe incident) |

- Reports go through ENISA's Single Reporting Platform to the CSIRT of the country of the manufacturer's main EU establishment, which shares them with other affected member states.[^cra-reporting]
- Key CRA dates: entry into force 10 December 2024; notified-body chapter 11 June 2026; reporting (Article 14) 11 September 2026; full application 11 December 2027.[^cra-text][^cra-policy]
- The reporting duty applies to products already on the EU market, so a non-EU vendor selling into Europe needs this running now. Practise the 24-hour clock with a tabletop.
- **Know your product class.** Annex III lists "important" products. Class I includes identity management and privileged access management software and hardware (explicitly including authentication and access control readers and biometric readers), browsers, password managers, VPNs, network management, routers and modems, operating systems and similar. Class II includes hypervisors, firewalls and intrusion detection, and tamper-resistant microprocessors.[^cra-annex-iii] Class I products can self-assess only by applying harmonised standards in full; otherwise, and for Class II, a notified body is involved.[^cra-text] Harmonised standards for many categories were still being written by CEN/CENELEC in 2026.

# The regulatory map

| Jurisdiction | Instrument | Status (Oct 2026) | What it asks |
| --- | --- | --- | --- |
| EU | Cyber Resilience Act | Reporting live 11 Sep 2026; full 11 Dec 2027 | Essential requirements, conformity assessment, CE mark, reporting, 5-year support[^cra-text] |
| UK | PSTI Act product regime | In force 29 Apr 2024 | No universal default passwords, published reporting route, published update period (consumer connectable products)[^uk-psti] |
| Australia | Cyber Security Act 2024, Smart Devices Rules 2025 | In force 4 Mar 2026 | Same three requirements, plus a statement of compliance; consumer-grade products only[^au-homeaffairs-smart][^au-smart-rules] |
| New Zealand | None specific to IoT | No IoT security law found | Relies on joint guidance, NZISM and procurement |
| US federal | Procurement-led | OMB M-26-05 (23 Jan 2026) rescinded the M-22-18 / M-23-16 secure-software self-attestation mandate; agencies may still use the attestation form and may ask for SBOMs by contract[^omb-m-26-05] | Agency-by-agency; Secure by Demand questions; FIPS 201 APL for PACS |

Enterprise products are often not "consumer grade", so the UK and AU consumer rules may not bind them directly. Their three requirements are still the floor buyers expect. See [Cyber Security Act 2024](/australia/cyber-security-act-2024.md) and [IoT device standards](/frameworks/iot-device-standards.md).

# What buyers ask for

The January 2025 Secure by Demand guide for OT buyers (CISA with ASD's ACSC, NCSC NZ, NCSC UK and others) lists twelve things to demand from manufacturers: configuration management, logging in the baseline product, open standards, ownership, protection of data, secure by default, secure communications, secure controls, strong authentication, threat modelling, vulnerability management, and upgrade and patch tooling.[^sbdemand-ot] The same questions work for any enterprise software purchase.

In practice a government or critical-infrastructure tender asks for:

- Disclosure policy, CVE history, mean time to patch critical issues.
- SBOM per release and VEX.
- Pen test reports (third party, recent) and a hardening guide.
- Certifications: ISO/IEC 27001, SOC 2, IEC 62443-4-1/4-2, IRAP for AU government cloud, and any national product schemes.
- Support lifecycle and free security patches.
- Logging that can feed the customer's SIEM. See [Logging and detection](/practices/logging-and-detection.md).
- Country of development and supply chain. See [Third-party risk](/practices/third-party-risk.md).

# What a pen tester checks

Product testing is usually white-box and done with the vendor, under a written scope. See [Scoping and rules of engagement](/offensive-security/pentest-fundamentals.md).

- **Disclosure readiness:** is there a `security.txt`, a reachable contact and a policy with safe harbour? Testers who find bugs need somewhere to send them.
- **Default state:** what does a fresh install expose? Default or shared credentials, open management ports, debug services, verbose errors.
- **Update path:** can an unsigned, modified or older image be installed? Is the update channel authenticated end to end?
- **Hardware (devices):** reachable UART/JTAG, readable flash, secrets in firmware, secure boot actually enforced. The OWASP IoT Security Verification Standard gives a checklist.[^owasp-isvs]
- **Third-party components:** run the SBOM (or a binary analysis) against known CVEs and check whether the VEX claims hold.
- **Interfaces:** web UI and APIs per the [web app testing](/offensive-security/web-app-pentesting.md) methodology; protocol fuzzing for proprietary network services.

# Common failure modes

- Disclosure only via a web form with no email, no PGP, no safe harbour. Researchers go public or to a broker instead.
- No `security.txt`, so automated reporters and CERTs can't find the contact.
- CVE records with vague version ranges ("all versions prior to") that customers can't match against their estate.
- SBOMs produced once for a tender and never again.
- Signing keys on a build server, not an HSM.
- Old hardware left on unsupported firmware for a decade because nobody told the customer it was end of support.
- Treating CRA reporting as a legal task; the 24-hour clock needs an on-call engineer, not a lawyer.

# What ASD recommends

- Co-sealed the Secure by Demand OT product-selection guide and the 2026 SBOM minimum elements.[^sbdemand-ot][^sbom-2026] See [Secure by design](/practices/secure-by-design.md).
- The smart device rules under the [Cyber Security Act 2024](/australia/cyber-security-act-2024.md) belong to Home Affairs, not ASD.[^au-homeaffairs-smart] ASD's role is technical guidance.
- The [ISM](/australia/ism.md) applies to the systems government customers run, so vendor products must let customers meet ISM controls (logging, MFA, patching timeframes).

# What NCSC NZ recommends

- Co-sealed the Secure by Demand OT guide, the joint secure-by-design principles and the 2026 SBOM minimum elements.[^sbdemand-ot][^sbom-2026]
- New Zealand has no device-security law. NZ buyers lean on the [NZISM](/new-zealand/nzism.md), the [NCSC critical controls](/new-zealand/ncsc-critical-controls.md) and PSR procurement expectations.

# Relevance to physical security products

Physical-security and building-technology vendors are product vendors like any other, and the "good" table above applies to them. Several access-control makers have become CVE Numbering Authorities so they can publish their own CVE records and advisories. Check a vendor's disclosure route for the things that often go missing: a `security.txt`, an email address as well as a web form, safe-harbour wording, and machine-readable (CSAF) advisories. Access control readers fall into CRA Annex III Class I, so the CRA product-class question is live for any access-control vendor selling into the EU.[^cra-annex-iii] See [Physical and cyber convergence](/practices/physical-and-cyber-convergence.md).

# Related

- [Secure by design](/practices/secure-by-design.md)
- [Threat modelling](/practices/threat-modelling.md)
- [Patching and vulnerability management](/practices/patching-and-vulnerability-management.md)
- [Incident response](/practices/incident-response.md)
- [Third-party risk](/practices/third-party-risk.md)
- [Post-quantum cryptography](/practices/post-quantum-cryptography.md)
- [Physical and cyber convergence](/practices/physical-and-cyber-convergence.md)
- [IEC 62443](/frameworks/iec-62443.md)
- [Secure software development](/frameworks/secure-software-development.md)
- [IoT device standards](/frameworks/iot-device-standards.md)
- [OWASP](/frameworks/owasp.md)
- [Cyber Security Act 2024](/australia/cyber-security-act-2024.md)

# Open questions

- **Awaiting:** CSAF 2.1 approval by OASIS. Committee specification draft 03 was tagged on 11 September 2026; it still has to pass public review and become a committee specification before an OASIS Standard ballot. No date set. Re-check by April 2027.[^csaf-21]
- **Awaiting:** citation of CEN/CENELEC/ETSI harmonised standards for CRA Class I categories in the Official Journal, which decides whether Class I vendors can self-assess. None cited as at October 2026; they are needed before full application on 11 December 2027.[^cra-text]
- Long-term governance of the CVE Program (CVE Foundation versus CISA/MITRE). Funding was secured in 2026 but the contract terms are not public, so this can't be confirmed.[^cso-cve-funding]

[^first-psirt]: FIRST PSIRT Services Framework 1.1
[^rfc9116]: RFC 9116: A File Format to Aid in Security Vulnerability Disclosure
[^iso-29147]: ISO/IEC 29147:2018 Vulnerability disclosure
[^iso-30111]: ISO/IEC 30111:2019 Vulnerability handling processes
[^csaf-2]: OASIS Common Security Advisory Framework 2.0
[^iso-20153]: ISO/IEC 20153:2025 (CSAF v2.0)
[^sbom-2026-pdf]: CISA and partners, 2026 Minimum Elements for a Software Bill of Materials (PDF), Table 1 and Appendix B
[^csaf-21]: OASIS CSAF TC, GitHub releases (CSAF 2.1 CSD 03 RC1, September 2026)
[^cisa-sbom-2025]: CISA 2025 Minimum Elements for a Software Bill of Materials (draft, August 2025)
[^sbom-2026]: NCSC NZ, 2026 Minimum Elements for an SBOM published (31 July 2026)
[^omb-m-26-05]: Mayer Brown, OMB Rescinds Biden-Era Software Security Memoranda (February 2026), summarising OMB M-26-05
[^isasecure-csa]: ISASecure CSA certification
[^cra-text]: Regulation (EU) 2024/2847 (Cyber Resilience Act), recital 60, Articles 14, 32 and 71
[^cra-annex-iii]: CRA Annex III, with Implementing Regulation (EU) 2025/2392 technical descriptions
[^cra-policy]: European Commission, Cyber Resilience Act policy page
[^cra-reporting]: European Commission, CRA reporting obligations
[^uk-psti]: UK PSTI product security regime
[^au-smart-rules]: Cyber Security (Security Standards for Smart Devices) Rules 2025
[^au-homeaffairs-smart]: Home Affairs, Security standards for smart devices
[^sbdemand-ot]: Secure by Demand: Priority Considerations for OT Owners and Operators (CISA and partners, January 2025)
[^cso-cve-funding]: CSO Online, CVE program funding secured, easing fears of repeat crisis (9 March 2026)
[^owasp-isvs]: OWASP IoT Security Verification Standard
