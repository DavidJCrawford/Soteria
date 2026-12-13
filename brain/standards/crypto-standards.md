---
type: Standard
title: Cryptography standards (FIPS 140-3, NIST PQC, ISM cryptography, TLS 1.3)
description: The cryptographic standards a practitioner must know in late 2026, including FIPS 140-3 and CMVP, the NIST post-quantum standards and the final NIST IR 8547 transition timeline, ASD's ISM cryptography controls and end-of-2030 deadline, the NZ position, and TLS 1.3 (RFC 8446, now RFC 9846) with the new hybrid ML-KEM key exchange RFC.
tags: [standards, cryptography, post-quantum, tls, nist, australia, new-zealand]
sources:
  - id: fips-list
    resource: https://csrc.nist.gov/publications/fips
    title: NIST CSRC FIPS publication listing
    author: org:nist
  - id: cmvp
    resource: https://csrc.nist.gov/projects/cryptographic-module-validation-program
    title: Cryptographic Module Validation Program
    author: org:nist
    last_modified: "2026-12-04T00:00:00Z"
  - id: nist-pqc
    resource: https://csrc.nist.gov/projects/post-quantum-cryptography
    title: NIST Post-Quantum Cryptography project
    author: org:nist
    last_modified: "2026-12-10T00:00:00Z"
  - id: nist-hqc
    resource: https://www.nist.gov/news-events/news/2025/03/nist-selects-hqc-fifth-algorithm-post-quantum-encryption
    title: NIST selects HQC as fifth algorithm for post-quantum encryption (as cited in the bundle's PQC note)
    author: org:nist
    last_modified: "2025-03-11T00:00:00Z"
  - id: ir-8547
    resource: https://csrc.nist.gov/pubs/ir/8547/final
    title: "NIST IR 8547: Transition to Post-Quantum Cryptography Standards (final, October 2026)"
    author: org:nist
    last_modified: "2026-10-27T00:00:00Z"
  - id: ism-oscal
    resource: https://github.com/AustralianCyberSecurityCentre/ism-oscal
    title: ASD Information Security Manual OSCAL catalog (release v2026.09.4, 3 September 2026)
    author: org:asd
    last_modified: "2026-09-03T00:00:00Z"
  - id: ism-dec-2026
    resource: https://www.cyber.gov.au/sites/default/files/2026-11/ISM%20December%202026%20changes%20%28December%202026%29.pdf
    title: ISM December 2026 changes (first published 3 December 2026; read via search excerpt only, cyber.gov.au did not respond)
    author: org:asd
    last_modified: "2026-12-03T00:00:00Z"
  - id: asd-pqc-planning
    resource: https://www.cyber.gov.au/business-government/secure-design/planning-post-quantum-cryptography
    title: Planning for post-quantum cryptography (ASD; read via search excerpt)
    author: org:asd
  - id: nzism-pqc
    resource: https://nzism.gcsb.govt.nz/ism-document/pdf/Section/12224
    title: NZISM v3.9 (November 2025) section 2.4, preparation for post-quantum cryptography (as summarised in the bundle's PQC note)
    author: org:gcsb
  - id: nz-action
    resource: https://www.dpmc.govt.nz/sites/default/files/2026-02/nz-cyber-security-action-plan-2026-27.pdf
    title: New Zealand's Cyber Security Action Plan 2026-2027
    author: org:dpmc
    last_modified: "2026-02-23T00:00:00Z"
  - id: rfc8446
    resource: https://www.rfc-editor.org/rfc/rfc8446
    title: "RFC 8446: The Transport Layer Security (TLS) Protocol Version 1.3 (August 2018, now obsoleted)"
    author: org:ietf
    last_modified: "2018-08-01T00:00:00Z"
  - id: rfc9846
    resource: https://www.rfc-editor.org/info/rfc9846
    title: "RFC 9846: The Transport Layer Security (TLS) Protocol Version 1.3"
    author: org:ietf
    last_modified: "2026-07-01T00:00:00Z"
  - id: rfc10024
    resource: https://datatracker.ietf.org/doc/draft-ietf-tls-ecdhe-mlkem/
    title: "RFC 10024: Post-quantum hybrid ECDHE-MLKEM key agreement for TLS 1.3 (August 2026)"
    author: org:ietf
    last_modified: "2026-08-01T00:00:00Z"
  - id: tls-mlkem
    resource: https://datatracker.ietf.org/doc/draft-ietf-tls-mlkem/
    title: "draft-ietf-tls-mlkem: ML-KEM post-quantum key agreement for TLS 1.3 (in RFC Editor queue)"
    author: org:ietf
  - id: pci-crypto
    resource: https://blog.pcisecuritystandards.org/pci-ssc-issues-statement-on-acceptable-cryptography
    title: PCI SSC issues statement on acceptable cryptography
    author: org:pci-ssc
    last_modified: "2026-12-08T00:00:00Z"
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-06-13T00:00:00Z"
lesson:
  level: practitioner
  time: 45 min
  objectives:
    - Explain what FIPS 140-3 and CMVP validation mean, and what happened to FIPS 140-2.
    - State NIST's final IR 8547 timeline and the US federal 2030-2031 deadlines, and contrast them with ASD's end-of-2030 deadline.
    - Name the ISM's post-quantum parameter preferences and the hybrid TLS groups in RFC 10024.
  practice:
    - Check which key exchange groups your browser negotiates with three major sites (for example with a TLS inspection tool) and note whether X25519MLKEM768 is used.
    - Draft a crypto inventory template with columns for algorithm, key size, protocol, library, FIPS 140-3 certificate, and PQC migration path.
  check:
    - When does NIST deprecate and disallow quantum-vulnerable public-key algorithms under IR 8547?
    - Which ML-KEM and ML-DSA parameter sets does the ISM prefer, and what must new equipment support by 2030?
  next: ["/practices/post-quantum-cryptography.md", "/standards/nist-sp-800-series.md", "/australia/ism.md"]
---

# Summary

Cryptography standards answer three questions: which algorithms are approved, how a product proves it implements them correctly, and which protocols carry them. In 2026 all three are being reshaped by the move to post-quantum cryptography (PQC).

For migration planning and long-lived devices, see [post-quantum cryptography](/practices/post-quantum-cryptography.md). This note is the standards map.

# FIPS 140-3 and the CMVP

- **FIPS 140-3** (March 2019) sets security requirements for cryptographic modules.[^fips-list] The **Cryptographic Module Validation Program (CMVP)** validates modules against it and lists them publicly.
- More than 1,000 validated modules are active. FIPS 140-3 certificates are active for five years (two years for interim validations).[^cmvp]
- **FIPS 140-2** modules could be accepted until **21 September 2026**, after which CMVP moves them to the Historical list, usable only in existing systems.[^cmvp]
- "FIPS validated" means the module has a CMVP certificate; "FIPS compliant" or "FIPS mode" claims without a certificate number are weaker. The ISM prefers FIPS 140-3 validation as a prerequisite when using ML-KEM and ML-DSA.[^ism-oscal]

# NIST post-quantum standards

| Standard | Algorithm | Purpose | Status |
| --- | --- | --- | --- |
| FIPS 203 | ML-KEM | Key encapsulation | Final, August 2024[^fips-list] |
| FIPS 204 | ML-DSA | Signatures | Final, August 2024[^fips-list] |
| FIPS 205 | SLH-DSA | Hash-based signatures | Final, August 2024[^fips-list] |
| FIPS 206 (planned) | FN-DSA (from Falcon) | Compact signatures | Under development[^ir-8547][^nist-pqc] |
| FIPS for HQC (planned) | HQC | Backup KEM with different maths from ML-KEM | Selected 11 March 2025; under development[^nist-hqc][^ir-8547] |

## NIST IR 8547 (final, October 2026)

NIST finalised IR 8547, *Transition to Post-Quantum Cryptography Standards*, on 27 October 2026, almost two years after the November 2024 draft.[^ir-8547] Key points:

- NIST will **deprecate** quantum-vulnerable public-key algorithms (RSA, ECDSA, EdDSA for signatures; DH, MQV, ECDH and RSA key establishment) **after 2030** and **disallow** them under NIST standards **after 2035**. The 2030 to 2035 window is for lower-risk systems with legacy constraints.[^ir-8547]
- US federal agencies face earlier dates under Executive Order 14412 and OMB Memorandum M-26-15: high-value assets and high-impact systems must adopt PQC for **key establishment by 31 December 2030** and for **digital signatures by 31 December 2031**, and agencies must support **TLS 1.3 by 2 January 2030**.[^ir-8547]
- Symmetric primitives with at least 128-bit classical security are believed to be fine; NIST's few 112-bit symmetric standards will be disallowed in 2030. SHA-1 will be disallowed in FIPS-validated modules after 2030.[^ir-8547]

# Australia: ISM cryptography

ASD's ISM sets the toughest dated rules in the region. From the September 2026 ISM catalog:[^ism-oscal]

| Control | Requirement |
| --- | --- |
| ISM-1917 | New cryptographic equipment, applications and libraries must support **ML-DSA-87, ML-KEM-1024, SHA-384, SHA-512 and AES-256 by no later than 2030** |
| ISM-2073 | A post-quantum transition plan is developed, implemented and maintained |
| ISM-1995 | ML-KEM-768 or ML-KEM-1024, **preferably ML-KEM-1024** |
| ISM-1991 | ML-DSA-65 or ML-DSA-87, **preferably ML-DSA-87** (hedged variant where possible, ISM-1992) |
| ISM-1996 | In a post-quantum/traditional hybrid, the PQ algorithm, the traditional algorithm or both must be ASD-approved |
| ISM-1769 | AES-128, -192 or -256, preferably AES-256 |
| ISM-1139 | Only the latest version of TLS is used |

- ASD's planning guidance says organisations should **stop using traditional asymmetric cryptography (RSA, DH, ECDH, ECDSA) by the end of 2030**, and that ASD neither recommends nor prohibits hybrid schemes.[^asd-pqc-planning]
- A **December 2026 ISM** was published on 3 December 2026.[^ism-dec-2026] Its cryptography changes could not be read (cyber.gov.au did not respond); the controls above are from the September 2026 release.

# New Zealand

- The NZISM (v3.9, November 2025) says no post-quantum algorithms are approved yet; agencies should keep using the NZISM chapter 17 algorithms and prepare to move off classical algorithms, possibly within two to three years.[^nzism-pqc]
- The 2026-2027 Cyber Security Action Plan includes an NCSC-led action to "enable New Zealand to process and manage quantum-resistant cryptographic material" for its most sensitive information.[^nz-action]
- NZ has no dated migration deadline like Australia's. NZ suppliers selling into Australia should plan to ASD's 2030 date. See [NZISM](/new-zealand/nzism.md).

# TLS 1.3 and post-quantum key exchange

- **RFC 8446** (August 2018) defined TLS 1.3.[^rfc8446] In **July 2026** it was replaced by **RFC 9846**, a minor update that keeps the TLS 1.3 version number. RFC 9846 also formally obsoletes the TLS 1.2 specification (RFC 5246) and several TLS 1.2-era RFCs.[^rfc9846] That retires the documents, not the protocol: TLS 1.2 is still widely deployed, but new designs should target TLS 1.3.
- **RFC 10024** (August 2026) standardises **hybrid** post-quantum key agreement for TLS 1.3: **X25519MLKEM768** (marked recommended), SecP256r1MLKEM768 and SecP384r1MLKEM1024.[^rfc10024] ASD-aligned systems wanting ML-KEM-1024 would use the P-384 hybrid.
- Pure ML-KEM groups (mlkem512, mlkem768, mlkem1024) are in a separate draft that is in the RFC Editor queue, intended as Informational and marked "not recommended" in the registry.[^tls-mlkem]

# Industry

PCI SSC said on 8 December 2026 that it is not changing its acceptable-cryptography minimums but that PQC migration planning is now more urgent, and pointed to PCI DSS requirement 12.3.3 (crypto inventory and response plan).[^pci-crypto] See [PCI DSS](/standards/pci-dss.md).

# How to apply it

1. **Inventory** every use of public-key crypto (TLS, VPN, code and firmware signing, PKI, device identity, physical access credentials).
2. **Buy validated**: ask suppliers for FIPS 140-3 certificate numbers, not "FIPS mode".
3. **Turn on hybrid TLS** (X25519MLKEM768, or SecP384r1MLKEM1024 where ASD's ML-KEM-1024 preference applies) where your stack supports it.
4. **Plan signatures early**: firmware signing roots and long-lived devices are the slowest to change.
5. **Pick your binding date**: end of 2030 for Australian government and critical infrastructure customers; 2030 to 2035 under NIST otherwise.

# Related

- [Post-quantum cryptography](/practices/post-quantum-cryptography.md)
- [NIST SP 800 series and FIPS](/standards/nist-sp-800-series.md)
- [ISM](/australia/ism.md) and [NZISM](/new-zealand/nzism.md)

# Open questions

- What the December 2026 ISM changed in the cryptography guidelines, including whether ML-KEM-768 and ML-DSA-65 are still approved beyond 2030.
- **Awaiting:** draft FIPS 206 (FN-DSA) and the HQC FIPS; a 2026 NZISM release with any PQC approvals.
- The bundle's [PQC practice note](/practices/post-quantum-cryptography.md) still describes NIST IR 8547 as a draft; it was finalised on 27 October 2026.

[^fips-list]: NIST CSRC, FIPS publication listing
[^cmvp]: NIST, Cryptographic Module Validation Program
[^nist-pqc]: NIST, Post-Quantum Cryptography project (updated 10 December 2026)
[^nist-hqc]: NIST, NIST selects HQC (11 March 2025)
[^ir-8547]: NIST IR 8547, Transition to Post-Quantum Cryptography Standards (final, October 2026)
[^ism-oscal]: ASD, ISM OSCAL catalog, September 2026 release
[^ism-dec-2026]: ASD, ISM December 2026 changes, via search excerpt
[^asd-pqc-planning]: ASD, Planning for post-quantum cryptography, via search excerpt
[^nzism-pqc]: GCSB, NZISM v3.9 section 2.4 (as summarised in the PQC note)
[^nz-action]: DPMC, Cyber Security Action Plan 2026-2027
[^rfc8446]: IETF, RFC 8446
[^rfc9846]: IETF, RFC 9846 (July 2026)
[^rfc10024]: IETF, RFC 10024 (August 2026)
[^tls-mlkem]: IETF, draft-ietf-tls-mlkem
[^pci-crypto]: PCI SSC, Statement on acceptable cryptography (8 December 2026)
