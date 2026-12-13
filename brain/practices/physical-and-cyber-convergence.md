---
type: Practice
title: Physical and cyber security convergence
description: A niche topic - securing building access-control and physical-security systems as the networked IT and OT systems they now are (segmentation, OSDP Secure Channel instead of Wiegand, modern credentials, PIV/FIPS 201, banned-vendor cameras, converged monitoring, zero trust fit), how testers assess them, and what ASD, NCSC NZ and US federal guidance expect.
resource: https://csrc.nist.gov/pubs/sp/800/116/r1/final
tags: [convergence, pacs, access-control, osdp, wiegand, credentials, fips-201, ot, zero-trust, niche]
sources:
  - id: nist-800-116r1
    resource: https://csrc.nist.gov/pubs/sp/800/116/r1/final
    title: "NIST SP 800-116 Rev. 1: Guidelines for the Use of PIV Credentials in Facility Access"
    author: org:nist
    last_modified: "2018-06-29T00:00:00Z"
  - id: fips-201-3
    resource: https://csrc.nist.gov/pubs/fips/201-3/final
    title: "FIPS 201-3: Personal Identity Verification (PIV) of Federal Employees and Contractors"
    author: org:nist
    last_modified: "2022-01-24T00:00:00Z"
  - id: osdp-sia
    resource: https://www.securityindustry.org/industry-standards/open-supervised-device-protocol/
    title: Open Supervised Device Protocol (SIA)
    author: org:sia
  - id: sia-osdp-222
    resource: https://www.securityindustry.org/2024/10/31/security-industry-association-releases-version-2-2-2-of-sia-open-supervised-device-protocol-standard/
    title: Security Industry Association releases version 2.2.2 of SIA OSDP standard (read via search excerpts; SIA blocks automated access)
    author: org:sia
    last_modified: "2024-10-31T00:00:00Z"
  - id: scec
    resource: https://scec.gov.au/catalogue
    title: SCEC Security Equipment Evaluated Products List (SEEPL)
    author: org:scec
  - id: ism-2026-09
    resource: https://github.com/AustralianCyberSecurityCentre/ism-oscal/releases/tag/v2026.09.4
    title: Information Security Manual, September 2026 (ASD's OSCAL catalog and PDF, GitHub mirror of cyber.gov.au/ism/oscal)
    author: org:asd-acsc
    last_modified: "2026-09-03T00:00:00Z"
  - id: isc-integrated
    resource: https://www.cisa.gov/resources-tools/resources/cybersecurity-and-physical-security-convergence-action-guide
    title: "ISC Best Practices for Achieving Integrated Security (2022 edition), hosted by CISA"
    author: org:cisa
  - id: far-889
    resource: https://www.acquisition.gov/far/52.204-25
    title: "FAR 52.204-25: Prohibition on contracting for certain telecommunications and video surveillance services or equipment (NDAA FY2019 s889)"
    author: org:us-gsa
  - id: sbdemand-ot
    resource: https://www.cisa.gov/resources-tools/resources/secure-demand-priority-considerations-operational-technology-owners-and-operators-when-selecting
    title: "Secure by Demand: Priority Considerations for OT Owners and Operators when Selecting Digital Products"
    author: org:cisa
    last_modified: "2025-01-13T00:00:00Z"
  - id: ism-physical
    resource: https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/ism/cyber-security-guidelines/guidelines-physical-security
    title: ISM Guidelines for Physical Security
    author: org:asd-acsc
  - id: pspf
    resource: https://www.protectivesecurity.gov.au/
    title: Protective Security Policy Framework (Australia)
    author: org:home-affairs
  - id: nz-psr-physical
    resource: https://www.protectivesecurity.govt.nz/physical-security
    title: Protective Security Requirements, physical security (NZ)
    author: org:nzsis
  - id: bishopfox-osdp
    resource: https://bishopfox.com/blog/breaking-into-secure-facilities-with-osdp
    title: "Badge of Shame: Breaking Into Secure Facilities with OSDP"
    author: person:dan-petro
    last_modified: "2023-08-09T00:00:00Z"
  - id: secaffairs-defence-cameras
    resource: https://securityaffairs.com/142147/intelligence/australia-remove-chinese-surveillance-cameras.html
    title: Australian Defense Department will replace surveillance cameras from Chinese firms Hikvision and Dahua
    author: org:security-affairs
    last_modified: "2023-02-12T00:00:00Z"
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-10-10T00:00:00Z"
lesson:
  level: practitioner
  time: 60 min
  objectives:
    - Describe a PACS as an IT system with physical consequences and threat-model the whole chain from credential to server.
    - Explain why Wiegand is weak and what OSDP Secure Channel fixes, including the ways it is commonly misconfigured.
    - Rank access credentials from cloneable (125 kHz prox, MIFARE Classic, legacy iCLASS) to current good choices.
    - Design PACS segmentation and the SIEM correlations that join badge events to IT identity.
  practice:
    - "Draw a threat model of a door system you know (your office or a home smart lock): credential, reader, link, controller, server, integrations, and where each could be attacked."
    - "Write a one-page checklist a buyer could use to judge a PACS against the 'good' table, and score a system you have access to on paper."
    - "Write three SIEM correlation rules in plain English that join physical and IT events, such as a badge-in at one site while VPN-logged in from overseas."
  check:
    - Why does reading only the card serial number (CSN) defeat the crypto in any card?
    - What five practical attacks on OSDP did Bishop Fox describe in 2023?
    - How can a PACS fit into a zero trust architecture?
  next: ["/frameworks/iec-62443.md", "/frameworks/zero-trust.md", "/practices/product-security.md"]
---

# Summary

This is a niche corner of cyber security. Most security work is about networks, identity, applications and cloud; this note covers the smaller area where those meet doors, badges and cameras. It matters most to organisations with high-security sites, to people testing building systems, and to vendors of physical-security products.

A physical access control system (PACS) is a network of servers, workstations, controllers, readers, locks and credentials, usually on the customer's IP network and often joined to their directory. That makes it an IT system with physical consequences. A compromise can open doors, erase audit trails or give an attacker a foothold into the corporate network. A corporate compromise can likewise reach the PACS.

Convergence means treating physical security and cyber security as one risk. One threat model, one identity, one set of logs, and one team that can see a badge swipe and a VPN login side by side.[^isc-integrated] The main US reference is the Interagency Security Committee's *Security Convergence: Achieving Integrated Security* (2022 edition), which CISA now serves at the address that used to hold its 2021 *Cybersecurity and Physical Security Convergence Action Guide*.

# What good looks like in 2026

| Layer | Weak (common) | Good |
| --- | --- | --- |
| Reader to controller | Wiegand, cleartext, unsupervised | OSDP v2.2 with Secure Channel, or an encrypted vendor bus |
| Credential | 125 kHz prox, MIFARE Classic, legacy iCLASS | DESFire EV2/EV3, SEOS, PIV/PKI, mobile credentials with strong crypto |
| Controller | Flat network, default creds, old firmware | Own VLAN or segment, signed firmware, mutual TLS to server, hardened |
| Server | Domain-joined to corporate AD, shared admin | Separate tier or forest, MFA for operators, least privilege, patched |
| Integrations | Plaintext APIs, shared service accounts | Authenticated APIs, scoped accounts, logged |
| Cameras | Any brand, internet-exposed | Vendor-vetted (no banned vendors), isolated, no cloud P2P |
| Monitoring | Alarms in PACS only | PACS events in the SIEM, correlated with IT identity |
| Governance | Facilities owns it, IT doesn't know it exists | Shared ownership, in the CISO's asset register and risk register |

# How to do it

## 1. Put the PACS on the asset register and in the threat model

- Inventory every server, controller, reader, lock, panel, camera and integration, with firmware versions.
- Threat-model the whole chain, including the reader cable in the ceiling and the credential in someone's pocket. See [Threat modelling](/practices/threat-modelling.md) and [MITRE ATT&CK](/frameworks/mitre-attack.md) (the ICS matrix fits controllers well).

## 2. Segment the network

- Controllers and readers on their own VLAN(s), with firewall rules allowing only the management server and required protocols.
- No direct internet exposure for controllers, NVRs or cameras. Remote access goes through a managed, MFA-protected jump path.
- Management servers in a security tier of their own. Don't let a compromised office PC talk to controllers.
- Treat it like OT: see [IEC 62443](/frameworks/iec-62443.md) zones and conduits.

## 3. Fix the reader link: Wiegand to OSDP Secure Channel

- **Wiegand** sends card data in clear one-way over two wires, with no supervision. Small taps placed behind the reader (ESPKey and BLEKey are the well-known examples) capture every badge and replay it. This is long-established background knowledge in the physical-testing community; no single primary source is cited here.
- **OSDP** (Open Supervised Device Protocol), maintained by SIA, runs on RS-485. It is bidirectional and supervised, and its optional Secure Channel encrypts and authenticates reader traffic with AES-128.[^osdp-sia] OSDP was approved by the IEC as an international standard, IEC 60839-11-5, in 2020. The current SIA version is 2.2.2, released 31 October 2024, which fixed errors in the short-lived 2.2.1.[^sia-osdp-222]
- **Secure Channel is optional and easy to get wrong.** Bishop Fox's 2023 research found five practical attacks: devices sold as "OSDP" with no encryption; downgrade, where a tapped line convinces the controller the reader can't encrypt; controllers left in install mode that hand the base key to anyone who asks; weak or hard-coded sample keys; and key capture when a reader is replaced. Its fixes: buy OSDP Verified devices, make controllers reject unencrypted readers, keep install mode off except while enrolling a reader, never use default keys, and treat reader tamper or unexpected reader outages as possible attacks.[^bishopfox-osdp]

## 4. Fix the credential

| Credential | Status |
| --- | --- |
| 125 kHz proximity (HID Prox, EM4100) | No crypto. Cloned in seconds with a Proxmark or Flipper Zero |
| MIFARE Classic | Crypto1 broken since 2008. Cloneable |
| Legacy iCLASS | Master key long public. Cloneable |
| MIFARE DESFire EV1 | Better, but avoid for new deployments |
| DESFire EV2 / EV3, SEOS, iCLASS SE with SIO | Current good choice with diversified keys |
| PIV / PIV-I / CAC | PKI challenge-response. Federal standard[^fips-201-3] |
| Mobile (BLE/NFC) | Good when it uses device-bound keys and secure element |

- Reading only the card serial number (CSN/UID) defeats the crypto in any card. Configure readers to read the secured application.
- Use key diversification so one leaked reader key doesn't compromise all cards.
- Plan migration: dual-technology cards and multi-tech readers let you change over without a hard cutover.

## 5. Use PKI-grade authentication where risk is high

- NIST SP 800-116 Rev 1 (June 2018) gives a risk-based model for using PIV credentials at doors. Higher-risk areas need stronger authentication factors, up to PKI challenge-response plus PIN or biometric.[^nist-800-116r1]
- FIPS 201-3 (January 2022) is the current PIV standard, and SP 800-116 Rev 1 is still the current facility-access guide; no newer revision of either was listed on CSRC when checked.[^fips-201-3][^nist-800-116r1]
- US federal PACS products must be on the GSA FIPS 201 Approved Product List.

## 6. Harden and patch the PACS like any other server estate

- Apply vendor hardening guides; change all default credentials; disable unused services.
- Patch the management software and controller firmware on a schedule. PACS vendors' critical advisories can be severe, with CVSS scores of 9 or more for flaws in integrations and management software. See [Patching and vulnerability management](/practices/patching-and-vulnerability-management.md).
- MFA for operator and admin logins. See [Identity and MFA](/practices/identity-and-mfa.md).
- Back up the PACS database and configuration offline. A ransomware attack that takes out the server can leave doors in a degraded mode. See [Backup and ransomware resilience](/practices/backup-and-ransomware-resilience.md).

## 7. Converge monitoring and response

- Send PACS events (access granted and denied, door forced or held, operator changes, controller offline, tamper) to the SIEM. See [Logging and detection](/practices/logging-and-detection.md).
- Correlations worth building: badge in at Site A while VPN-logged in from overseas; access out of hours by a user flagged by HR; repeated denied reads at a sensitive door; reader dropping out of OSDP Secure Channel.
- Include physical scenarios (tailgating, cloned badge, controller tamper) in the [incident response](/practices/incident-response.md) plan.
- Insider threat: PACS is often the best source of evidence about who was where. Join it to HR leaver processes so access ends the same day.

## 8. Vet the vendors

- US: NDAA FY2019 section 889, through FAR 52.204-25, bars federal contractors from supplying equipment that uses Hikvision, Dahua, Hytera, Huawei or ZTE gear for physical security and other covered uses, including subsidiaries and affiliates.[^far-889]
- Australia: in February 2023 Defence Minister Richard Marles said Hikvision and Dahua cameras found on Defence sites would be removed, after an audit by the then shadow cyber minister counted more than 900 such devices across government offices.[^secaffairs-defence-cameras] (Secondary reporting of the minister's statement.)
- Ask about country of manufacture, firmware provenance, SBOM, and whether cloud or P2P features can be fully turned off. See [Third-party risk](/practices/third-party-risk.md) and [State-sponsored actors](/threats/state-sponsored-actors.md).

## 9. Fit the PACS into zero trust

A zero trust architecture verifies every request based on identity, device and context. A PACS can feed and consume that model:

- **Identity:** the badge holder is the same identity as the network user. Provision and revoke from one source (HR to IdP to PACS).
- **Device:** controllers and readers are devices too. Authenticate them (mutual TLS, OSDP Secure Channel, signed firmware) and don't trust them because they are on the "security VLAN".
- **Context signal:** physical presence is a strong signal. "Badged into the building" can raise or lower trust for network sessions.
- **Policy enforcement point:** a door is an enforcement point. Door policy should come from the same policy engine as data access where possible.
- **Telemetry:** PACS logs go to the same analytics as everything else.

See [Zero trust](/frameworks/zero-trust.md).

# Common failure modes

- Facilities buys and runs the PACS; IT has never scanned it; nobody patches it.
- Wiegand readers on the outside of the building, with the cable reachable by unscrewing the reader.
- Upgrading to DESFire cards but leaving readers in CSN-only mode.
- OSDP installed with Secure Channel off, or left in install mode.
- Controllers on the corporate flat network, reachable from every laptop.
- PACS server domain-joined with Domain Admin service accounts.
- Integrations (HR, visitor, lifts, CCTV) using one shared, never-rotated API key.
- Cameras with cloud P2P features exposing the network.

# What ASD recommends

- The [ISM](/australia/ism.md) has a chapter of Guidelines for Physical Security covering facilities, ICT equipment and media.[^ism-physical] It relies on the PSPF physical security requirements and security zones.[^pspf] The ISM has no controls written for PACS as such. As at September 2026 it names access control systems only as one of the building-management cabling systems in a facility, and its principle PRO-15 says physical access to facilities and systems is restricted to authorised people and monitored for unusual activity.[^ism-2026-09]
- The Security Construction and Equipment Committee (SCEC) lists approved products in its Security Equipment Evaluated Products List (SEEPL); ASIO's T4 Protective Security directorate does the evaluations on SCEC's behalf, mostly for PSPF Zones 3 to 5. The full SEEPL is open only to eligible logged-in users.[^scec] Vendors cite SCEC approval for products such as Type 1A alarm systems.
- ASD co-sealed the Secure by Demand OT buyer guide, whose twelve elements (secure by default, logging, strong authentication, secure communications, patch tooling and more) apply directly to PACS procurement.[^sbdemand-ot]
- The [Essential Eight](/australia/essential-eight.md) applies to PACS servers and workstations as Windows hosts: patching, MFA, application control, restricted admin.

# What NCSC NZ recommends

- The Protective Security Requirements (PSR) physical security requirements govern NZ government facilities, security zones and equipment.[^nz-psr-physical] The PSR site blocked automated fetching, so current wording was not re-checked.
- The [NZISM](/new-zealand/nzism.md) covers ICT equipment and network security for systems holding classified information, which includes PACS on those networks.
- The [NCSC critical controls](/new-zealand/ncsc-critical-controls.md) (patching, MFA, logging, network segmentation, asset inventory) apply to PACS like any other system.
- NCSC NZ co-sealed the Secure by Demand OT buyer guide.[^sbdemand-ot]
- Badge and movement data is personal information. See [Privacy Act 2020](/new-zealand/privacy-act-2020.md).

# What a pen tester checks

Physical and PACS testing needs explicit written authorisation that names the sites, the doors and whether physical entry, badge cloning and wire tapping are allowed. See [Legal and authorisation](/offensive-security/legal-and-authorisation-anz.md) and [Scoping and rules of engagement](/offensive-security/pentest-fundamentals.md).

- **Network side:** is the PACS reachable from the user network or the internet? Default or shared credentials on servers, controllers and cameras; unpatched management software; plaintext integration APIs. This is ordinary [network testing](/offensive-security/network-pentesting.md) applied to a less-watched system.
- **Credentials:** can a badge be read and cloned at a short distance (prox, MIFARE Classic, legacy iCLASS, CSN-only readers)?
- **Reader link:** Wiegand present? If OSDP, is Secure Channel enforced, does the controller accept a downgraded reader, and is install mode left on?[^bishopfox-osdp]
- **Detection:** does a cloned badge, a forced door or a reader going offline raise an alert that someone acts on, and does it reach the SIEM?

# Relevance to physical security products

If you build, sell or integrate PACS and intruder alarm products, customers judge them against the "good" table above. Buyers in high-security markets also ask for scheme approvals: SCEC/SEEPL listing in Australia,[^scec] CAPSS in the UK and the GSA FIPS 201 Approved Products List for US federal PACS.[^fips-201-3] Treat a vendor's own claims about these as a starting point and check the scheme registers. Publish hardening guides rather than leaving them "available on request", so integrators and testers can hold products to them. For the vendor-side practice, see [Product security](/practices/product-security.md).

# Related

- [Product security](/practices/product-security.md)
- [Secure by design](/practices/secure-by-design.md)
- [Identity and MFA](/practices/identity-and-mfa.md)
- [Logging and detection](/practices/logging-and-detection.md)
- [Incident response](/practices/incident-response.md)
- [Threat modelling](/practices/threat-modelling.md)
- [Third-party risk](/practices/third-party-risk.md)
- [Security awareness and culture](/practices/security-awareness-and-culture.md)
- [Zero trust](/frameworks/zero-trust.md)
- [IEC 62443](/frameworks/iec-62443.md)
- [IoT device standards](/frameworks/iot-device-standards.md)
- [ISM](/australia/ism.md)
- [NZISM](/new-zealand/nzism.md)
- [Lessons from ANZ incidents](/threats/lessons-from-anz-incidents.md)

# Open questions

- Does the NZ PSR name approved equipment lists the way SCEC does in Australia? Unresolved: protectivesecurity.govt.nz blocks automated access and no NZ equivalent of the SEEPL turned up in search.

[^nist-800-116r1]: NIST SP 800-116 Rev. 1 (June 2018)
[^fips-201-3]: NIST FIPS 201-3 (January 2022)
[^osdp-sia]: SIA, Open Supervised Device Protocol
[^isc-integrated]: ISC Best Practices for Achieving Integrated Security (CISA)
[^far-889]: FAR 52.204-25, implementing NDAA FY2019 section 889
[^sbdemand-ot]: Secure by Demand: Priority Considerations for OT Owners and Operators (January 2025)
[^ism-physical]: ASD, ISM Guidelines for Physical Security
[^pspf]: Protective Security Policy Framework
[^nz-psr-physical]: NZ Protective Security Requirements, physical security
[^sia-osdp-222]: SIA, release of OSDP version 2.2.2 (31 October 2024)
[^scec]: SCEC, Security Equipment Evaluated Products List
[^ism-2026-09]: ASD, Information Security Manual (September 2026)
[^bishopfox-osdp]: Bishop Fox, Badge of Shame: Breaking Into Secure Facilities with OSDP (9 August 2023)
[^secaffairs-defence-cameras]: Security Affairs, Australian Defense Department will replace Hikvision and Dahua cameras (12 February 2023)
