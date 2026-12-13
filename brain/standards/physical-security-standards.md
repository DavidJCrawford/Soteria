---
type: Standard
title: Standards for physical and electronic security systems
description: The standards that govern intruder alarms, CCTV, electronic access control and physical security management (AS/NZS 2201, AS 4806, IEC 62676, IEC 60839-11 and OSDP, EN 50131, UL 294 and UL 2900, ONVIF, ANSI/ASIS, SCEC, NZ PSR), and how cyber security requirements are entering them.
tags: [standards, physical-security, access-control, cctv, intruder-alarms, ot, new-zealand, australia]
sources:
  - id: snz-2201-1
    resource: https://www.standards.govt.nz/shop/asnzs-2201-12007
    title: "AS/NZS 2201.1:2007 Intruder alarm systems - Client's premises - Design, installation, commissioning and maintenance (paywalled; catalogue page)"
    author: org:standards-nz
    last_modified: "2007-04-11T00:00:00Z"
  - id: snz-2201-5
    resource: https://www.standards.govt.nz/shop/asnzs-2201-52008
    title: "AS/NZS 2201.5:2008 Intruder alarm systems - Alarm transmission systems (paywalled; catalogue page)"
    author: org:standards-nz
    last_modified: "2008-01-30T00:00:00Z"
  - id: snz-60839-1
    resource: https://www.standards.govt.nz/shop/asnzs-iec-60839-11-12019
    title: "AS/NZS IEC 60839.11.1:2019 Electronic access control systems - System and components requirements (paywalled; catalogue page)"
    author: org:standards-nz
    last_modified: "2019-12-19T00:00:00Z"
  - id: snz-60839-2
    resource: https://www.standards.govt.nz/shop/asnzs-iec-60839-11-22019
    title: "AS/NZS IEC 60839.11.2:2019 Electronic access control systems - Application guidelines (paywalled; catalogue page)"
    author: org:standards-nz
    last_modified: "2019-12-20T00:00:00Z"
  - id: onvif
    resource: https://www.onvif.org/profiles/
    title: ONVIF profiles
    author: org:onvif
  - id: sia-osdp
    resource: https://www.securityindustry.org/industry-standards/open-supervised-device-protocol/
    title: Open Supervised Device Protocol (SIA) (as recorded in the bundle's convergence note; SIA blocks automated reads)
    author: org:sia
  - id: sia-osdp-222
    resource: https://www.securityindustry.org/2024/10/31/security-industry-association-releases-version-2-2-2-of-sia-open-supervised-device-protocol-standard/
    title: SIA releases version 2.2.2 of the OSDP standard (as recorded in the bundle's convergence note)
    author: org:sia
    last_modified: "2024-10-31T00:00:00Z"
  - id: iec-webstore
    resource: https://webstore.iec.ch/
    title: IEC webstore (catalogue for IEC 62676 and IEC 60839 series; not reachable for automated reading)
    author: org:iec
  - id: cenelec
    resource: https://www.cencenelec.eu/
    title: CEN-CENELEC (publisher of EN 50131; catalogue not read)
    author: org:cenelec
  - id: ulse
    resource: https://www.shopulstandards.com/
    title: UL Standards and Engagement store (UL 294, UL 2900; catalogue lists UL 294 revision pages as coming soon)
    author: org:ulse
  - id: asis
    resource: https://www.asisonline.org/publications--resources/standards--guidelines/
    title: ASIS standards and guidelines (blocked automated reading)
    author: org:asis
  - id: sa-store
    resource: https://store.standards.org.au/
    title: Standards Australia store (AS 4806 series; not reachable for automated reading)
    author: org:standards-australia
  - id: scec
    resource: https://scec.gov.au/catalogue
    title: SCEC Security Equipment Evaluated Products List (SEEPL)
    author: org:scec
  - id: nz-psr-physical
    resource: https://www.protectivesecurity.govt.nz/physical-security
    title: Protective Security Requirements, physical security (blocked automated reading)
    author: org:nzsis
  - id: ferc-cip015-2
    resource: https://www.federalregister.gov/documents/2026/10/13/2026-20880/commission-information-collection-activities-ferc-725b-comment-request-extension
    title: FERC-725B information collection notice (CIP-015-2 extends INSM to EACMS and PACS)
    author: org:ferc
    last_modified: "2026-10-13T00:00:00Z"
  - id: pci-crypto
    resource: https://blog.pcisecuritystandards.org/pci-ssc-issues-statement-on-acceptable-cryptography
    title: PCI SSC issues statement on acceptable cryptography
    author: org:pci-ssc
    last_modified: "2026-12-08T00:00:00Z"
  - id: sp800-82r4
    resource: https://csrc.nist.gov/pubs/sp/800/82/r4/ipd
    title: "SP 800-82 Rev. 4 (Initial Public Draft): Guide to OT Security"
    author: org:nist
    last_modified: "2026-09-21T00:00:00Z"
  - id: fips-list
    resource: https://csrc.nist.gov/publications/fips
    title: NIST CSRC FIPS publication listing (FIPS 201-3)
    author: org:nist
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: draft
stale_after: "2027-12-13T00:00:00Z"
lesson:
  level: practitioner
  time: 50 min
  objectives:
    - Name the main standard for each physical security system type (intruder alarm, CCTV, access control, reader protocol, video interoperability, security management).
    - Explain which standards NZ and AU buyers cite, and which are European or US.
    - Describe at least four places where cyber requirements are now entering physical security standards.
  practice:
    - Take a published NZ or AU government tender for access control or intruder detection and list every standard it cites; mark each as performance, installation, interoperability or cyber.
    - On a lab reader and controller you own, check whether OSDP Secure Channel is enabled and whether the controller rejects an unencrypted reader.
  check:
    - Which IEC standard is OSDP, and what does its Secure Channel provide?
    - Which NERC CIP standard now reaches physical access control systems, and how?
  next: ["/practices/physical-and-cyber-convergence.md", "/frameworks/iec-62443.md", "/standards/ot-and-critical-infrastructure.md"]
---

# Summary

Physical security systems (intruder alarms, video surveillance, electronic access control) have their own standards, written mostly by security-industry committees for performance, installation and interoperability. Until recently they said little about cyber security. That is changing from several directions at once: interoperability bodies (ONVIF, SIA) are adding security features, regulators of critical infrastructure are pulling access control into cyber rules, and OT security standards are starting to name building systems.

This note maps the standards. For how to secure and test these systems, see [physical and cyber convergence](/practices/physical-and-cyber-convergence.md).

**Status note:** several catalogue pages (IEC, CENELEC, UL, ASIS, Standards Australia) blocked automated reading in December 2026. Where a standard's edition or content could not be confirmed it is marked below, and the note is kept in draft.

# The map

## Standards confirmed this session

| Standard | System | Status | Notes |
| --- | --- | --- | --- |
| AS/NZS 2201.1:2007 | Intruder alarms at client premises | Current, under review[^snz-2201-1] | Design, installation, commissioning and maintenance of intruder alarm equipment up to outgoing signalling[^snz-2201-1] |
| AS/NZS 2201.5:2008 | Alarm transmission | Current[^snz-2201-5] | Rating system for alarm transmission over dedicated paths, switched networks and wire-free links[^snz-2201-5] |
| AS/NZS IEC 60839.11.1:2019 | Electronic access control | Current[^snz-60839-1] | Identical to IEC 60839-11-1:2013; minimum functionality, performance and test methods[^snz-60839-1] |
| AS/NZS IEC 60839.11.2:2019 | Electronic access control | Current; under public consultation[^snz-60839-2] | Identical to IEC 60839-11-2:2014; installation and operation guidance[^snz-60839-2] |
| ONVIF profiles | Video and access control interoperability | Profiles A, C, D, G, M, S, T current; Profile Q deprecated April 2022; Profile V at release candidate[^onvif] | See below |
| SIA OSDP (IEC 60839-11-5) | Reader to controller protocol | SIA v2.2.2 (October 2024); IEC 60839-11-5 approved 2020[^sia-osdp][^sia-osdp-222] | See below |
| FIPS 201-3 | US federal PIV credentials | January 2022[^fips-list] | Basis of US federal physical access credentials; see [convergence](/practices/physical-and-cyber-convergence.md) |

## Standards named but not confirmed this session

These are the usual references in international and US work. Their subject is well established, but editions and current content were not checked because the catalogues blocked automated reading.

| Standard | System | Where to check |
| --- | --- | --- |
| AS 4806 series | CCTV (Australian) | Standards Australia store[^sa-store] |
| IEC 62676 series | Video surveillance systems for security applications | IEC webstore[^iec-webstore] |
| IEC 60839-11-1 / -2 (latest IEC editions) | Electronic access control | IEC webstore[^iec-webstore] |
| EN 50131 series | Intrusion and hold-up alarm systems (European, graded 1 to 4) | CEN-CENELEC[^cenelec] |
| UL 294 | Access control system units (US) | UL Standards and Engagement; the store listed UL 294 revision pages as "coming soon"[^ulse] |
| UL 2900 series | Software cybersecurity for network-connectable products | UL Standards and Engagement[^ulse] |
| ANSI/ASIS PSC.1, PAP.1, RA.1 and the ESRM guideline | Security management, physical asset protection, risk assessment, enterprise security risk management | ASIS standards and guidelines[^asis] |

# Notes on the key ones

## Intruder alarms: AS/NZS 2201

AS/NZS 2201.1 is the core NZ and AU intruder alarm standard, covering construction, operation and performance of alarm equipment in the client's premises plus maintenance and record keeping. It dates from 2007 and Standards NZ notes it is being reviewed.[^snz-2201-1] AS/NZS 2201.5 rates the alarm transmission path, which is where an alarm system meets a network.[^snz-2201-5] Neither was written with modern IP and cloud monitoring threats in mind, which is why buyers increasingly add cyber requirements from other standards.

## Access control: IEC 60839-11 and OSDP

- **IEC 60839-11-1 and -2** set performance requirements and application guidance for electronic access control systems. NZ and AU adopted both identically in 2019, and 60839.11.1 is the likely reference in NZ agency tenders (see [PSR](/new-zealand/protective-security-requirements.md)).[^snz-60839-1][^snz-60839-2] The 11.2 adoption was under public consultation in December 2026, so a revision may be coming.[^snz-60839-2]
- **OSDP** (Open Supervised Device Protocol), maintained by the Security Industry Association, replaces Wiegand on the reader-to-controller link. It is bidirectional and supervised, and its optional **Secure Channel** encrypts and authenticates traffic with AES-128. The IEC approved it as **IEC 60839-11-5** in 2020; SIA's current version is 2.2.2 (31 October 2024).[^sia-osdp][^sia-osdp-222] Secure Channel is optional, so specifications must require it (and OSDP Verified devices) explicitly; see [convergence](/practices/physical-and-cyber-convergence.md) for the known downgrade and install-mode attacks.

## Video and access interoperability: ONVIF

ONVIF profiles define how cameras, recorders, access controllers and clients interoperate. The current list is Profiles S, G, T (video), A, C (access control) and D, M (both), with Profile Q deprecated since 1 April 2022.[^onvif] ONVIF has added security add-ons: a **TLS Configuration Add-on**, a **Media Signing Add-on** (release candidate) and a **Profile V Security Add-on** (release candidate 2.0). ONVIF also says manufacturers, architects and integrators remain responsible for regulatory requirements and for choosing the right security level.[^onvif]

## Australian government: SCEC and Type 1 systems

The Security Construction and Equipment Committee lists evaluated security products in its Security Equipment Evaluated Products List (SEEPL). The full list is open only to eligible logged-in users.[^scec] Vendors cite SCEC approval for products such as Type 1A alarm systems used in higher [PSPF](/australia/pspf.md) zones. See [physical and cyber convergence](/practices/physical-and-cyber-convergence.md) for how SCEC evaluation works.

## New Zealand government: PSR physical security

The NZ [Protective Security Requirements](/new-zealand/protective-security-requirements.md) set four physical security requirements (PHYSEC1 to 4) and use security zones separated by access control, locks, CCTV and alarms.[^nz-psr-physical] No public NZ equivalent of the SCEC SEEPL was found; agencies validate measures through certification and accreditation (PHYSEC3), often citing AS/NZS IEC 60839.11.1.[^snz-60839-1]

# How cyber requirements are entering these standards

| Route | What is happening |
| --- | --- |
| Interoperability standards | ONVIF's TLS, media signing and Profile V security add-ons[^onvif]; OSDP Secure Channel and its IEC adoption[^sia-osdp] |
| Critical infrastructure regulation | **NERC CIP-015-2** extends internal network security monitoring to electronic access control or monitoring systems (EACMS) and **physical access control systems (PACS)** outside the electronic security perimeter, because a compromised PACS could be a path into OT[^ferc-cip015-2]. See [OT standards](/standards/ot-and-critical-infrastructure.md) |
| OT security guidance | NIST SP 800-82 Rev. 4 draft adds building automation and control systems to its scope[^sp800-82r4] |
| Payment security | PCI SSC lists physical access control among the systems that belong in a PCI DSS crypto inventory[^pci-crypto]. See [PCI DSS](/standards/pci-dss.md) |
| Component security standards | IEC 62443-4-1 (secure development) and 4-2 (component requirements) give product makers a cyber standard to apply to access control and alarm components. See [IEC 62443](/frameworks/iec-62443.md) |
| Government security manuals | The ISM and NZISM apply to PACS servers and networks as information systems. See [ISM](/australia/ism.md) and [NZISM](/new-zealand/nzism.md) |
| Connected-product law | The EU Cyber Resilience Act, UK PSTI and Australian smart device rules reach some security devices. See [IoT device standards](/frameworks/iot-device-standards.md) |

The gap to watch: the core performance standards (AS/NZS 2201, IEC 60839-11-1, EN 50131) still say little about cyber security, so a product can meet the highest physical grade and still have weak network security. Specify both.

# How to apply it

1. For an NZ or AU site, start with AS/NZS 2201 (alarms) and AS/NZS IEC 60839.11 (access control), then add OSDP Secure Channel and ONVIF profiles with TLS for interoperability.
2. Add a cyber layer from [IEC 62443](/frameworks/iec-62443.md) (zones and conduits for the site, 4-2 for components) and from the ISM or NZISM for government sites.
3. For critical infrastructure, check sector rules: SOCI risk programmes in Australia, NERC CIP for North American utilities.
4. In tenders, ask for evidence of both the physical grade and the cyber posture (secure defaults, signed firmware, logging, vulnerability disclosure).

# Related

- [Physical and cyber security convergence](/practices/physical-and-cyber-convergence.md)
- [IEC 62443](/frameworks/iec-62443.md)
- [OT and critical infrastructure standards](/standards/ot-and-critical-infrastructure.md)
- [PSPF](/australia/pspf.md) and [PSR](/new-zealand/protective-security-requirements.md)

# Open questions

- Current editions and any cyber content of AS 4806, IEC 62676, EN 50131, UL 294, UL 2900 and the ANSI/ASIS standards were not confirmed; catalogues blocked automated reading.
- Whether the AS/NZS 2201.1 review will add cyber requirements for IP alarm transmission and cloud monitoring.
- Whether ONVIF Profile V and the Media Signing Add-on have moved beyond release candidate.

[^snz-2201-1]: Standards NZ, AS/NZS 2201.1:2007
[^snz-2201-5]: Standards NZ, AS/NZS 2201.5:2008
[^snz-60839-1]: Standards NZ, AS/NZS IEC 60839.11.1:2019
[^snz-60839-2]: Standards NZ, AS/NZS IEC 60839.11.2:2019
[^onvif]: ONVIF, Profiles
[^sia-osdp]: SIA, Open Supervised Device Protocol (as recorded in the convergence note)
[^sia-osdp-222]: SIA, OSDP version 2.2.2 release (as recorded in the convergence note)
[^iec-webstore]: IEC webstore
[^cenelec]: CEN-CENELEC
[^ulse]: UL Standards and Engagement store
[^asis]: ASIS, standards and guidelines
[^sa-store]: Standards Australia store
[^scec]: SCEC, Security Equipment Evaluated Products List
[^nz-psr-physical]: NZ Protective Security Requirements, physical security
[^ferc-cip015-2]: FERC, FERC-725B notice on CIP-015-2 (13 October 2026)
[^pci-crypto]: PCI SSC, Statement on acceptable cryptography (8 December 2026)
[^sp800-82r4]: NIST, SP 800-82 Rev. 4 initial public draft
[^fips-list]: NIST CSRC, FIPS publication listing
