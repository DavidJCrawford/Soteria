---
type: Practice
title: Post-quantum cryptography
description: What the NIST post-quantum standards are, the 2030–2035 deadlines set by NIST, ASD, NCSC UK and the NZISM position, how to plan migration (inventory, hybrid TLS, crypto agility), and the extra work for long-lived devices and firmware signing roots.
resource: https://csrc.nist.gov/projects/post-quantum-cryptography
tags: [cryptography, post-quantum, pqc, nist, crypto-agility, firmware, pki]
sources:
  - id: nist-fips-203-205
    resource: https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards
    title: NIST releases first 3 finalized post-quantum encryption standards
    author: org:nist
    last_modified: "2024-08-13T00:00:00Z"
  - id: nist-hqc
    resource: https://www.nist.gov/news-events/news/2025/03/nist-selects-hqc-fifth-algorithm-post-quantum-encryption
    title: NIST selects HQC as fifth algorithm for post-quantum encryption
    author: org:nist
    last_modified: "2025-03-11T00:00:00Z"
  - id: nist-moody-2026
    resource: https://csrc.nist.gov/csrc/media/presentations/2026/mpts2026-3b1/images-media/mpts2026-3b1-slides-nist-pqc-moody.pdf
    title: The NIST PQC Project (MPTS 2026 slides, Dustin Moody)
    author: org:nist
  - id: nist-ir-8547
    resource: https://csrc.nist.gov/pubs/ir/8547/final
    title: "NIST IR 8547: Transition to Post-Quantum Cryptography Standards (final, October 2026)"
    author: org:nist
    last_modified: "2026-10-27T00:00:00Z"
  - id: nist-ir-8547-ipd
    resource: https://csrc.nist.gov/pubs/ir/8547/ipd
    title: "NIST IR 8547 (initial public draft, November 2024)"
    author: org:nist
    last_modified: "2024-11-12T00:00:00Z"
  - id: nist-sp-800-208
    resource: https://csrc.nist.gov/pubs/sp/800/208/final
    title: "NIST SP 800-208: Recommendation for Stateful Hash-Based Signature Schemes"
    author: org:nist
    last_modified: "2020-10-29T00:00:00Z"
  - id: asd-pqc-news
    resource: https://www.cyber.gov.au/about-us/view-all-content/news/stay-ahead-of-the-quantum-threat-with-post-quantum-cryptography
    title: Stay ahead of the quantum threat with post-quantum cryptography
    author: org:asd-acsc
    last_modified: "2025-09-22T00:00:00Z"
  - id: asd-pqc-planning
    resource: https://www.cyber.gov.au/sites/default/files/2025-09/Planning%20for%20post-quantum%20cryptography%20%28September%202025%29.pdf
    title: Planning for post-quantum cryptography (September 2025)
    author: org:asd-acsc
    last_modified: "2025-09-01T00:00:00Z"
  - id: nist-pqc-project
    resource: https://csrc.nist.gov/projects/post-quantum-cryptography
    title: NIST Post-Quantum Cryptography project page (updated 5 August 2026)
    author: org:nist
    last_modified: "2026-08-05T00:00:00Z"
  - id: ism-crypto-2412
    resource: https://www.cyber.gov.au/sites/default/files/2024-12/22.%20ISM%20-%20Guidelines%20for%20Cryptography%20(December%202024).pdf
    title: ISM - Guidelines for cryptography (December 2024; read via search excerpts)
    author: org:asd-acsc
    last_modified: "2024-12-01T00:00:00Z"
  - id: ism-crypto-2506
    resource: https://www.cyber.gov.au/sites/default/files/2025-07/22.%20ISM%20-%20Guidelines%20for%20cryptography%20(June%202025).pdf
    title: ISM - Guidelines for cryptography (June 2025; read via search excerpts)
    author: org:asd-acsc
    last_modified: "2025-06-01T00:00:00Z"
  - id: ncsc-uk-pqc
    resource: https://www.ncsc.gov.uk/guidance/pqc-migration-timelines
    title: Timelines for migration to post-quantum cryptography
    author: org:ncsc-uk
    last_modified: "2025-03-20T00:00:00Z"
  - id: nzism-pqc
    resource: https://nzism.gcsb.govt.nz/ism-document/pdf/Section/12224
    title: NZISM v3.9 (November 2025) section 2.4 - Preparation for post-quantum cryptography
    author: org:gcsb
    last_modified: "2025-11-01T00:00:00Z"
  - id: ietf-mlkem-tls
    resource: https://datatracker.ietf.org/doc/draft-ietf-tls-ecdhe-mlkem/
    title: "RFC 10024 (was draft-ietf-tls-ecdhe-mlkem): Post-quantum hybrid ECDHE-MLKEM key agreement for TLS 1.3 (August 2026)"
    author: org:ietf
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-10-10T00:00:00Z"
lesson:
  level: practitioner
  time: 45 min
  objectives:
    - Explain which cryptography a quantum computer would break and why harvest-now-decrypt-later makes it urgent today.
    - Name FIPS 203, 204 and 205 and the algorithm each standardises.
    - State ASD's end-of-2030 deadline and contrast it with the NZISM's current position.
    - Build a cryptographic inventory and prioritise key exchange before signatures.
  practice:
    - "Run testssl.sh or an nmap script against a server you own (or your home lab) and check whether a hybrid group such as X25519MLKEM768 is offered and chosen."
    - "Check the SSH key-exchange algorithms your own OpenSSH client and servers negotiate, and record whether hybrid post-quantum exchange is in use."
    - "Build a small crypto inventory for systems you own: list each certificate, key, protocol and device trust anchor, with how long the data or signature must stay trusted, and apply Mosca's rule."
  check:
    - Why does a quantum computer not meaningfully break AES or SHA-2?
    - What is the biggest single PQC risk for a device maker shipping hardware now?
    - "Why fix key exchange before signatures?"
  next: ["/practices/product-security.md", "/australia/ism.md", "/new-zealand/nzism.md"]
---

# Summary

A large enough quantum computer would break the public-key cryptography almost everything relies on: RSA, Diffie-Hellman, and elliptic curve (ECDH, ECDSA, EdDSA). It would not meaningfully break symmetric cryptography (AES) or hashes (SHA-2, SHA-3), though larger key sizes give more margin.

Nobody knows when such a machine will exist. The deadlines are set anyway because:

- **Harvest now, decrypt later.** Attackers can record encrypted traffic today and decrypt it once they can. Anything that must stay secret for 10+ years is already exposed.
- **Migration takes a decade.** Finding every place crypto is used, upgrading libraries, protocols, HSMs, PKI and devices is slow.
- **Signatures on long-lived things.** If a firmware signing key or a root CA can be forged in 2035, a device shipped in 2026 with no way to change its trust anchor is a problem.

# The standards

| Standard | Algorithm | Use | Status (Oct 2026) |
| --- | --- | --- | --- |
| FIPS 203 | ML-KEM (from CRYSTALS-Kyber) | Key encapsulation (replaces ECDH/RSA key exchange) | Final, 13 Aug 2024[^nist-fips-203-205] |
| FIPS 204 | ML-DSA (from CRYSTALS-Dilithium) | Digital signatures, general purpose | Final, 13 Aug 2024[^nist-fips-203-205] |
| FIPS 205 | SLH-DSA (from SPHINCS+) | Hash-based signatures; backup if lattices fall | Final, 13 Aug 2024[^nist-fips-203-205] |
| FIPS 206 | FN-DSA (from Falcon) | Compact signatures | Not yet even an initial public draft: NIST's MPTS 2026 slides list it as "under development"[^nist-moody-2026] |
| Future | HQC | Backup KEM with different maths to ML-KEM | Selected 11 Mar 2025; NIST planned a draft about a year later and a final standard in 2027[^nist-hqc] |
| SP 800-208 | LMS, XMSS | Stateful hash-based signatures for firmware and code signing | Final, Oct 2020[^nist-sp-800-208] |

Parameter sets go up in strength: ML-KEM-512/768/1024 and ML-DSA-44/65/87. The highest (ML-KEM-1024, ML-DSA-87) are the ones national-security buyers ask for.

# The deadlines

| Who | What | When |
| --- | --- | --- |
| NIST (IR 8547, final October 2026) | Quantum-vulnerable public-key algorithms deprecated, then disallowed | Deprecated after 2030, disallowed after 2035[^nist-ir-8547] |
| US federal (EO 14412, OMB M-26-15) | High-value assets and high-impact systems adopt PQC | Key establishment by **31 Dec 2030**; signatures by **31 Dec 2031**; TLS 1.3 support by 2 Jan 2030[^nist-ir-8547] |
| ASD (ISM) | Stop using traditional asymmetric cryptography (RSA, DH, ECDH, ECDSA); new crypto equipment and libraries must support ML-DSA-87, ML-KEM-1024, SHA-384/512 and AES-256 | **End of 2030**[^asd-pqc-news][^asd-pqc-planning][^ism-crypto-2506] |
| NCSC UK | Discovery and plan; early high-priority migration; complete migration | 2028; 2031; 2035[^ncsc-uk-pqc] |
| GCSB / NCSC NZ (NZISM) | No PQC algorithms approved yet; prepare to move off classical algorithms, possibly within 2-3 years | NZISM v3.9 (November 2025); no 2026 release found[^nzism-pqc] |

Notes on certainty:

- **NIST IR 8547** was finalised on **27 October 2026**, almost two years after the November 2024 draft.[^nist-ir-8547][^nist-ir-8547-ipd] The final keeps the draft's dates: quantum-vulnerable public-key algorithms (RSA, ECDSA and EdDSA signatures; DH, MQV, ECDH and RSA key establishment) are deprecated after 2030 and disallowed after 2035, with the 2030-2035 window meant for lower-risk systems with legacy constraints. Symmetric primitives with at least 128-bit security are believed safe; NIST's few 112-bit symmetric standards and SHA-1 in FIPS-validated modules are disallowed after 2030.[^nist-ir-8547] An earlier version of this note, written while only the draft existed, said NIST's project page still linked only the draft (August 2026).[^nist-pqc-project] See also [crypto standards](/standards/crypto-standards.md).
- **ASD's 2030 date** is confirmed from ASD's September 2025 news item and planning guide.[^asd-pqc-news] The ISM cryptography guidelines (December 2024 and June 2025 editions, read via search excerpts because cyber.gov.au timed out) approve ML-KEM-768 and ML-KEM-1024 (preferably 1024) and ML-DSA-65 and ML-DSA-87 (preferably 87), with ML-DSA-65 not approved beyond 2030.[^ism-crypto-2412][^ism-crypto-2506] The December 2024 edition also said ML-KEM-768 would not be approved beyond 2030; that sentence was not seen in the June 2025 excerpts. ISM-1917 requires new cryptographic equipment, applications and libraries to support ML-DSA-87, ML-KEM-1024, SHA-384, SHA-512 and AES-256 by 2030, and ISM-2073 requires a PQC transition plan.[^ism-crypto-2506] The earlier "from memory" note that December 2024 approved ML-KEM-1024 and ML-DSA-87 is confirmed.
- **NZISM**: v3.9 section 2.4 (November 2025 update) still says no post-quantum systems are approved, agencies should keep using the Chapter 17 algorithms, and agencies may need to move off classical algorithms within about 2-3 years.[^nzism-pqc] No 2026 NZISM release was found. See [NZISM](/new-zealand/nzism.md).

The practical reading for an ANZ vendor: **Australia's end-of-2030 date is the binding one.** Anything you sell to Australian government or critical infrastructure in the late 2020s needs a PQC path that lands before then.

# What good looks like in 2026

- A **cryptographic inventory** (sometimes called a CBOM): every protocol, library, certificate, key, HSM and device that does public-key crypto, with owner and data lifetime.
- **Hybrid key exchange on by default** for TLS where the stack supports it. `X25519MLKEM768` combines classical X25519 with ML-KEM-768, so you are safe if either holds. RFC 10024 (August 2026) standardised it as the recommended group, alongside SecP256r1MLKEM768 and SecP384r1MLKEM1024; the P-384 hybrid suits ASD's ML-KEM-1024 preference.[^ietf-mlkem-tls] Current mainstream browsers, CDNs and recent OpenSSL builds support it.
- **Crypto agility** in new designs: algorithms and keys can be swapped by configuration or firmware update, not by hardware replacement.
- **New roots of trust** for firmware signing planned or already using a PQC or hash-based scheme.
- **Supplier asks** written down: PQC roadmap questions go into procurement and contracts. NCSC UK explicitly says to tell suppliers what you need by 2028.[^ncsc-uk-pqc]
- A **migration plan** with priorities: long-lived secrets and long-lived devices first.

# How to do it

1. **Inventory.** Scan code and binaries for crypto libraries and calls. Pull certificate inventories from PKI and network scans. List devices and their trust anchors.
2. **Classify by lifetime.** For each use: how long must the data stay confidential? How long will the device or signature need to be trusted? Mosca's rule of thumb: if (data shelf life + migration time) > time until a quantum computer, you are already late.
3. **Fix key exchange first.** It's the harvest-now risk. Turn on hybrid TLS 1.3 groups in servers, load balancers and clients you control. Check VPNs and SSH (OpenSSH has shipped hybrid PQ key exchange as default in recent versions).
4. **Plan signatures second.** These matter once a quantum computer exists, but the trust anchors you ship now must be replaceable before then.
5. **Make devices agile.** Firmware update path must be able to carry new algorithms and new root keys. Budget for flash, RAM and CPU: PQC keys and signatures are much larger (an ML-DSA-87 signature is several kilobytes, versus 64 bytes for Ed25519).
6. **Use hybrid where it's cheap**, pure PQC where a regulator or customer asks. Watch for ASD's position on hybrid versus pure.
7. **Test interoperability** early. Large ClientHello messages have broken some middleboxes.
8. **Track standards**: FIPS 206, HQC, and IETF drafts for PQC in X.509. IR 8547 (October 2026) and the hybrid TLS RFC 10024 (August 2026) are now final.

# Long-lived devices and signing roots

Routers, industrial controllers, medical devices, smart meters and building systems often stay in service 10–20 years. A device installed in 2027 may still be running in 2045, well past every deadline above.

| Component | Crypto exposure | What to do |
| --- | --- | --- |
| Firmware and code signing | Classical signatures (RSA/ECDSA) checked by a root key in boot ROM or a secure element. If the root can't change, the device can never accept a PQC-signed image. | Design new hardware with a PQC or hash-based (LMS/XMSS) verification path and a way to rotate root keys. LMS/XMSS are already standardised and suit firmware signing.[^nist-sp-800-208] |
| Device ↔ server (TLS, device certificates) | Classical key exchange (harvest-now) and classical device identity certs. | Enable hybrid key exchange. Plan a PKI that can issue PQC device certs. Check embedded TLS library support. |
| Symmetric field protocols and smart cards | Mostly AES-128 based. Not broken by quantum computers, but ISM-1917 points new equipment at AES-256.[^ism-crypto-2506] | Confirm protocols and keys can move to AES-256. |
| Cloud services, APIs, mobile apps | Classical TLS and ECC-based signing. | Follow the cloud provider's PQC rollout; plan PQC signing for tokens and credentials you issue. |
| HSMs and key ceremonies | HSM firmware may not support PQC. | Add PQC support to HSM refresh criteria. |
| Customers and government buyers | Will ask "what's your PQC roadmap?" in tenders before 2030. | Have a written roadmap and a crypto inventory you can share. |

The biggest single risk for a device maker is **shipping hardware now with a non-rotatable classical root of trust**. That can't be patched later.

# What a pen tester checks

PQC readiness is mostly an inventory exercise, but testers can gather evidence cheaply:

- **TLS and SSH negotiation:** which key-exchange groups do the client's servers, VPNs and load balancers offer? Is a hybrid group such as `X25519MLKEM768` offered and chosen? Scanners such as `testssl.sh` and `nmap` scripts report this.
- **Certificates and keys:** RSA and ECC key sizes, long-lived certificates, and hard-coded keys found in binaries, firmware or source.
- **Update and signing paths (devices):** whether the boot chain and update mechanism could ever accept a new algorithm or root key.

# Relevance to physical security products

Access-control hardware such as controllers and readers is a textbook long-lived device: firmware signing roots and controller-to-server TLS are the parts most exposed. See [Product security](/practices/product-security.md) and [Physical and cyber convergence](/practices/physical-and-cyber-convergence.md).

# Common failure modes

- Waiting for "final" standards. FIPS 203–205 have been final since August 2024.
- Treating PQC as a library swap. Protocols, packet sizes, certificate chains and hardware limits all change.
- No inventory, so no one knows where RSA is hard-coded.
- Forgetting embedded and OT devices, which have the longest lives and the slowest update cycles.
- Rolling your own PQC implementation. Use vetted libraries and validated modules.
- Assuming symmetric crypto needs no change. Check the regulator's minimum key sizes.

# What ASD recommends

- Stop using traditional asymmetric crypto by the **end of 2030** and move to ASD-approved post-quantum algorithms.[^asd-pqc-news]
- Plan now: inventory, risk assessment, engage vendors, and prioritise systems that hold long-lived sensitive data.[^asd-pqc-planning]
- Detailed algorithm, key size and parameter guidance is in the ISM's cryptography guidelines. See [ISM](/australia/ism.md). The PSPF also now covers post-quantum planning (see [PSPF](/australia/pspf.md)).

# What NCSC NZ recommends

- The NZISM says no PQC systems are approved yet, but agencies should prepare: keep using the algorithms in NZISM chapter 17, and expect GCSB to deprecate classical algorithms once quantum-resistant standards are adopted.[^nzism-pqc]
- NZ has not published a dated migration timeline like Australia or the UK (as far as could be confirmed). In practice, NZ suppliers who also sell to Australia should plan to the ASD 2030 date.

# Related

- [ISM](/australia/ism.md)
- [NZISM](/new-zealand/nzism.md)
- [PSPF](/australia/pspf.md)
- [Product security](/practices/product-security.md)
- [Secure by design](/practices/secure-by-design.md)
- [IoT device standards](/frameworks/iot-device-standards.md)
- [IEC 62443](/frameworks/iec-62443.md)
- [Third-party risk](/practices/third-party-risk.md)
- [Physical and cyber convergence](/practices/physical-and-cyber-convergence.md)
- [State-sponsored actors](/threats/state-sponsored-actors.md)

# Open questions

- Does the current ISM still say ML-KEM-768 is not approved beyond 2030? The December 2024 edition did; the June 2025 excerpts did not show it.
- Does ASD accept hybrid key exchange, and does it approve SLH-DSA or LMS/XMSS for firmware signing?
- When will NIST publish draft FIPS 206 and the HQC draft standard? (IR 8547 was finalised on 27 October 2026.)

[^nist-fips-203-205]: NIST releases first 3 finalized post-quantum encryption standards
[^nist-hqc]: NIST selects HQC as fifth algorithm for post-quantum encryption
[^nist-moody-2026]: The NIST PQC Project (MPTS 2026 slides)
[^nist-ir-8547]: NIST IR 8547, final (27 October 2026)
[^nist-ir-8547-ipd]: NIST IR 8547 initial public draft (November 2024)
[^nist-sp-800-208]: NIST SP 800-208
[^asd-pqc-news]: ASD - Stay ahead of the quantum threat with post-quantum cryptography
[^asd-pqc-planning]: ASD - Planning for post-quantum cryptography (September 2025)
[^ncsc-uk-pqc]: NCSC UK - Timelines for migration to post-quantum cryptography
[^nzism-pqc]: NZISM v3.9 (November 2025), section 2.4
[^nist-pqc-project]: NIST, Post-Quantum Cryptography project page (updated 5 August 2026)
[^ism-crypto-2412]: ASD, ISM Guidelines for cryptography (December 2024)
[^ism-crypto-2506]: ASD, ISM Guidelines for cryptography (June 2025), including ISM-1917 and ISM-2073
[^ietf-mlkem-tls]: IETF RFC 10024, hybrid ECDHE-MLKEM for TLS 1.3 (August 2026)
