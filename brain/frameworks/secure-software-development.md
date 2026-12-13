---
type: Framework
title: Secure software development (SSDF, SLSA, SBOM, Secure by Design)
description: The main frameworks for building software securely and proving it — NIST SSDF, SLSA supply-chain levels, SBOMs, and the joint Secure by Design principles co-sealed by ASD and NCSC NZ.
resource: https://csrc.nist.gov/Projects/ssdf
tags: [secure-development, supply-chain, sbom, secure-by-design, product-security]
sources:
  - id: ssdf-11
    resource: https://csrc.nist.gov/pubs/sp/800/218/final
    title: NIST SP 800-218 Secure Software Development Framework (SSDF) Version 1.1
    author: org:nist
    last_modified: "2022-02-03T00:00:00Z"
  - id: ssdf-12-ipd
    resource: https://csrc.nist.gov/pubs/sp/800/218/r1/ipd
    title: NIST SP 800-218 Rev. 1 (Initial Public Draft) — SSDF Version 1.2
    author: org:nist
    last_modified: "2025-12-17T00:00:00Z"
  - id: ssdf-project
    resource: https://csrc.nist.gov/Projects/ssdf
    title: NIST SSDF project page (incl. SP 800-218A)
    author: org:nist
    last_modified: "2026-10-06T00:00:00Z"
  - id: ssdf-pubs
    resource: https://csrc.nist.gov/Projects/ssdf/publications
    title: NIST SSDF publications table
    author: org:nist
  - id: eo-14306
    resource: https://csrc.nist.gov/Topics/Laws-and-Regulations/executive-documents/Executive-Order-14306
    title: Executive Order 14306 - Sustaining Select Efforts To Strengthen the Nation's Cybersecurity
    author: org:nist
    last_modified: "2025-06-06T00:00:00Z"
  - id: disclose-pulse
    resource: https://blog.disclose.io/policy-pulse-issue-7-week-of-march-22-2026/
    title: Policy Pulse — Issue #7, week of 22 March 2026
    author: org:disclose-io
    last_modified: "2026-03-22T00:00:00Z"
  - id: slsa-12
    resource: https://slsa.dev/blog/2025/11/announce-slsa-v1.2
    title: Announcing SLSA v1.2
    author: org:openssf
    last_modified: "2025-11-24T00:00:00Z"
  - id: cisa-sbom
    resource: https://www.cisa.gov/sbom
    title: CISA Software Bill of Materials (SBOM) resources
    author: org:cisa
  - id: cisa-sbom-2025
    resource: https://www.cisa.gov/resources-tools/resources/2025-minimum-elements-software-bill-materials-sbom
    title: 2025 Minimum Elements for a Software Bill of Materials (draft for comment)
    author: org:cisa
    last_modified: "2025-08-22T00:00:00Z"
  - id: ncsc-sbom-2026
    resource: https://www.ncsc.govt.nz/protect-your-organisation/2026-minimum-elements-for-a-software-bill-of-materials-sbom-published/
    title: 2026 Minimum Elements for a Software Bill of Materials (SBOM) published
    author: org:ncsc-nz
    last_modified: "2026-07-31T00:00:00Z"
  - id: devops-sbom-2026
    resource: https://devops.com/cisas-2026-sbom-guidance-adds-hash-requirements-and-ai-coverage/
    title: CISA's 2026 SBOM guidance adds hash requirements and AI coverage
    author: org:devops-com
    last_modified: "2026-07-30T00:00:00Z"
  - id: cisa-sbd-2023
    resource: https://cisa.gov/news-events/news/cisa-us-and-international-partners-announce-updated-secure-design-principles-joint-guide
    title: CISA, US and international partners announce updated Secure by Design principles joint guide
    author: org:cisa
    last_modified: "2023-10-16T00:00:00Z"
  - id: cisa-pledge
    resource: https://www.cisa.gov/resources-tools/resources/cisa-secure-design-pledge
    title: CISA Secure by Design Pledge
    author: org:cisa
  - id: industrialcyber-pledge
    resource: https://industrialcyber.co/supply-chain-security/68-software-manufacturers-commit-to-cisas-secure-by-design-pledge-for-enhanced-product-security/
    title: 68 software manufacturers commit to CISA's Secure by Design pledge
    author: org:industrial-cyber
    last_modified: "2024-05-08T00:00:00Z"
  - id: asd-sbd-foundations
    resource: https://cyber.gov.au/about-us/view-all-content/news-and-media/secure-design-foundations
    title: ASD's ACSC — Secure-by-Design Foundations (updated)
    author: org:asd-acsc
    last_modified: "2024-07-31T00:00:00Z"
  - id: axis-pledge
    resource: https://www.securityworldmarket.com/int/News/Business-News/axis-signs-cisa-secure-by-design-pledge-on-cyber-security
    title: Axis signs CISA Secure by Design pledge
    author: org:securityworldmarket
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-04-10T00:00:00Z"
lesson:
  level: foundation
  time: 60 min
  objectives:
    - Name the four SSDF practice groups (PO, PS, PW, RV) and give an example practice from each.
    - Explain SLSA Build levels L1 to L3 and what the v1.2 Source track adds.
    - Describe what an SBOM contains, the two main formats, and why VEX is needed alongside it.
    - State the three Secure by Design principles and the seven CISA pledge goals.
  practice:
    - Map your team's SDLC to the SSDF practices, marking each Done, Partial or Missing.
    - Generate a CycloneDX or SPDX SBOM for a small open-source project you own, using Syft or cdxgen, and list which minimum elements it includes.
    - Read the joint "Shifting the Balance of Cybersecurity Risk" guidance and write a half-page note on how one product you know meets or misses each principle.
  check:
    - Which SBOM guidance did NCSC NZ co-author in 2026, and does it create a legal requirement?
    - Why does the EU CRA make SBOM capability necessary for hardware makers?
    - What should a penetration tester ask for when scoping a test, according to this note, and why?
  next: ["/frameworks/owasp.md", "/frameworks/iec-62443.md", "/practices/secure-by-design.md"]
---

# Summary

Four pieces fit together:

| Piece | Answers | Owner | Status (Oct 2026) |
| --- | --- | --- | --- |
| **NIST SSDF** (SP 800-218) | Which secure development practices should a software producer follow? | NIST | v1.1 final (Feb 2022); **v1.2 draft** (Dec 2025), final not confirmed[^ssdf-11][^ssdf-12-ipd] |
| **SLSA** | How do I prove my build and source weren't tampered with? | OpenSSF | **v1.2** (24 Nov 2025)[^slsa-12] |
| **SBOM** | What components are in this software? | CISA with 17 co-authors incl. NCSC NZ and ASD; formats SPDX and CycloneDX | **2026 Minimum Elements** (joint, 29 July 2026) replace the 2021 NTIA list[^ncsc-sbom-2026][^devops-sbom-2026] |
| **Secure by Design** | What should technology makers take responsibility for? | CISA plus international partners incl. Australia and NZ | Principles (2023); Pledge (2024); ASD Foundations (2024)[^cisa-sbd-2023][^asd-sbd-foundations] |

Re-checked 10 October 2026: SSDF v1.2 is still a draft on NIST's publications table, and the 2026 SBOM minimum elements are final joint guidance co-authored by NCSC NZ.[^ssdf-pubs][^ncsc-sbom-2026]

# Key points

## NIST SSDF (SP 800-218)

Practices grouped into four families:[^ssdf-11]

| Group | Meaning | Example practices |
| --- | --- | --- |
| **PO** Prepare the Organisation | People, process, tooling ready | Define security requirements; roles and training; secure toolchains; criteria for security checks |
| **PS** Protect the Software | Protect code and releases from tampering | Protect all code; provide a way to verify releases; archive each release |
| **PW** Produce Well-Secured Software | Build securely | Design to meet requirements (threat model); reuse vetted components; review and test code; secure default config |
| **RV** Respond to Vulnerabilities | Handle what gets through | Identify and confirm vulnerabilities; assess, prioritise, fix; find root causes |

- Outcome-based like NIST CSF: each practice has tasks, implementation examples and references (to SAMM, BSIMM, IEC 62443-4-1, OWASP ASVS etc.).
- US federal software suppliers must attest to SSDF-derived practices (the CISA Secure Software Development Attestation Form).
- **SP 800-218A** (final, 26 July 2024) adds practices for developing generative AI and dual-use foundation models.[^ssdf-project]
- **v1.2 draft** (SP 800-218 Rev. 1, 17 December 2025; comments closed 30 January 2026) adds a new practice PO.6 and refreshes implementation examples.[^ssdf-12-ipd][^disclose-pulse] A March 2026 policy newsletter said NIST was required to publish the final Rev. 1 by 31 March 2026; that deadline traces to US Executive Order 14306 (6 June 2025), not to a new 2026 order as an earlier draft of this note said. As at 10 October 2026 NIST's publications table still lists Rev. 1 as **Draft** (17 December 2025) and v1.1 as the current final.[^disclose-pulse][^eo-14306][^ssdf-pubs]

## SLSA (Supply-chain Levels for Software Artifacts)

- An OpenSSF specification for **provenance**: signed, verifiable statements of how and from what an artifact was built.
- **Build track** levels L0–L3: L1 provenance exists; L2 hosted build platform signs provenance; L3 hardened build platform with isolation so even a compromised build step cannot forge provenance.
- **v1.2** (24 November 2025) adds a **Source track** covering how source code is authored, reviewed and managed (branch protection, history, two-party review); Build Environment and Dependency tracks are still being developed.[^slsa-12]
- Practical tools: GitHub Artifact Attestations, Sigstore/cosign, in-toto, SLSA GitHub generator.

## SBOM (Software Bill of Materials)

- A machine-readable list of components (and versions, suppliers, hashes, dependency relationships) in a piece of software. Like an ingredient list.
- Two dominant formats: **SPDX** (Linux Foundation, ISO/IEC 5962) and **CycloneDX** (OWASP, Ecma standard).
- **Minimum elements**: the 2021 NTIA list (supplier, component name, version, unique identifiers, dependency relationship, author, timestamp) was revised in a CISA draft in August 2025 (comments closed 3 October 2025).[^cisa-sbom-2025] The final **2026 Minimum Elements for an SBOM** was released on 29 July 2026 by CISA with 17 co-authoring organisations, including **NCSC NZ** and ASD's ACSC (NCSC NZ posted it on 31 July 2026). It applies to all software, including firmware, AI systems and SaaS, and creates no legal requirement.[^ncsc-sbom-2026] Trade press reports it expands the minimum data fields from 7 to 17, adding items such as component hashes, digital signatures, licence information and how the SBOM was generated.[^devops-sbom-2026]
- A separate SBOM-for-AI minimum elements document (CISA with G7 partners, May 2026) is listed on CISA's SBOM page.[^cisa-sbom][^devops-sbom-2026]
- **VEX** (Vulnerability Exploitability eXchange) complements SBOMs by stating whether a listed vulnerable component is actually exploitable in the product. Without VEX, SBOMs generate a lot of false alarms for customers.
- The [EU Cyber Resilience Act](/frameworks/iot-device-standards.md) requires manufacturers to draw up an SBOM for products with digital elements, which is the main reason hardware makers need SBOM capability.

## Secure by Design

- **"Shifting the Balance of Cybersecurity Risk"**: joint guidance first published April 2023 and expanded on 16 October 2023. The original co-sealers included CISA, FBI, NSA and the cyber agencies of Australia, Canada, the UK, Germany, the Netherlands and **New Zealand (CERT NZ and NCSC NZ)**, with more agencies added in the update.[^cisa-sbd-2023]
- Three principles:[^cisa-sbd-2023]
  1. **Take ownership of customer security outcomes** — don't push security burden onto customers.
  2. **Embrace radical transparency and accountability** — publish CVEs with root cause (CWE), have a vulnerability disclosure policy, share SBOMs.
  3. **Lead from the top** — security as a business priority owned by executives.
- **Secure by Default** sits within it: products ship secure out of the box (no default passwords, MFA on, logging on, insecure legacy features off).
- **CISA Secure by Design Pledge** (May 2024): voluntary pledge for software makers, launched with 68 signatories, with seven goals to show measurable progress within a year — increase MFA use, remove default passwords, reduce entire classes of vulnerability, increase customer patch installation, publish a vulnerability disclosure policy, include CWE/CPE in CVE records, and improve customers' ability to gather evidence of intrusions (logging).[^industrialcyber-pledge][^cisa-pledge] Secondary sources put signatories in the hundreds by 2026; I did not confirm an official count.
- **ASD's Secure-by-Design Foundations** (updated 31 July 2024) translate this for Australia, with separate expectations for technology manufacturers and for the organisations that buy their products.[^asd-sbd-foundations]

# What it means in NZ/AU

- **No law in either country mandates SSDF or SLSA.** They matter through customers (US federal, EU CRA, Australian government procurement) and through the joint Secure by Design guidance that ASD and NCSC NZ have co-sealed.
- **Australia**: ASD's Secure-by-Design Foundations and Modern Defensible Architecture are the local reference. The [ISM](/australia/ism.md) has a software development guideline chapter. The [Cyber Security Act 2024](/australia/cyber-security-act-2024.md) smart device standard requires a vulnerability disclosure channel and a stated support period — both Secure by Design basics.
- **New Zealand**: NCSC NZ co-sealed the Secure by Design principles and co-authored the 2026 SBOM minimum elements, but NZ has no mandatory product-security regime. The [NZISM](/new-zealand/nzism.md) software security chapter applies to government systems.[^ncsc-sbom-2026]

# What it means for a penetration tester

- **SBOMs are a recon gift.** A customer-supplied SBOM tells you exactly which components and versions to check for known vulnerabilities; ask for it (and any VEX) when scoping an application or device test.
- **Test the pipeline, not just the app.** SLSA and SSDF PS practices are claims about the build. Supply-chain testing covers CI/CD secrets, branch protection, unsigned artifacts, dependency confusion and over-privileged build runners.
- **Secure by Default is testable.** Default credentials, MFA availability, logging defaults and legacy protocols are quick checks that map straight to the pledge goals.
- **Report in the vendor's language.** Give findings CWE IDs and a root cause; that is what Secure by Design asks vendors to publish.

# Relevance to physical security products

For a hardware and software maker, this cluster overlaps almost entirely with [IEC 62443-4-1](/frameworks/iec-62443.md); one secure development lifecycle can be mapped to SSDF, 62443-4-1 and the EU CRA at once. Axis, a physical-security vendor, has signed the CISA Secure by Design Pledge.[^axis-pledge]

# How to apply it

For a product team (or when advising one after a test):

1. **Map your current SDLC to SSDF.** Take the PO/PS/PW/RV practices and mark each Done, Partial, Missing. It is a quick, credible gap analysis.
2. **Make security requirements explicit** in the backlog (use [OWASP ASVS](/frameworks/owasp.md) as the source).
3. **Threat model each significant feature** (PW.1). See [threat modelling](/practices/threat-modelling.md).
4. **Generate an SBOM on every build** (CycloneDX or SPDX via Syft, cdxgen, or build-tool plugins), store it with the release, and decide how customers will get it.
5. **Get to SLSA Build L2/L3** with signed provenance from your CI system.
6. **Publish a vulnerability disclosure policy** and a security.txt; commit to support periods per product.
7. **Use the pledge goals as a checklist** even if you don't sign: MFA, no default passwords, CWE in advisories, logging available to customers.

# Related

- [IEC 62443](/frameworks/iec-62443.md)
- [IoT device standards](/frameworks/iot-device-standards.md)
- [OWASP](/frameworks/owasp.md)
- [Product security](/practices/product-security.md)
- [Threat modelling](/practices/threat-modelling.md)
- [AI security](/practices/ai-security.md)
- [Cyber Security Act 2024](/australia/cyber-security-act-2024.md)

# Open questions

- When will NIST finalise SP 800-218 Rev. 1 (SSDF v1.2)? Still draft on 10 October 2026, past the 31 March 2026 deadline.
- Exact list of the 17 SBOM data fields (from trade press; primary PDF not read).

[^ssdf-11]: NIST SP 800-218 Secure Software Development Framework (SSDF) Version 1.1
[^ssdf-12-ipd]: NIST SP 800-218 Rev. 1 (Initial Public Draft) — SSDF Version 1.2
[^ssdf-project]: NIST SSDF project page (incl. SP 800-218A)
[^ssdf-pubs]: NIST SSDF publications table (read 10 October 2026)
[^eo-14306]: NIST CSRC - Executive Order 14306, 6 June 2025
[^disclose-pulse]: Policy Pulse — Issue #7, week of 22 March 2026
[^slsa-12]: Announcing SLSA v1.2
[^cisa-sbom]: CISA Software Bill of Materials (SBOM) resources
[^cisa-sbom-2025]: 2025 Minimum Elements for a Software Bill of Materials (draft for comment)
[^ncsc-sbom-2026]: NCSC NZ - 2026 Minimum Elements for an SBOM published, 31 July 2026
[^devops-sbom-2026]: DevOps.com - CISA's 2026 SBOM guidance adds hash requirements and AI coverage (trade press)
[^cisa-sbd-2023]: CISA, US and international partners announce updated Secure by Design principles joint guide
[^cisa-pledge]: CISA Secure by Design Pledge
[^industrialcyber-pledge]: 68 software manufacturers commit to CISA's Secure by Design pledge
[^asd-sbd-foundations]: ASD's ACSC — Secure-by-Design Foundations (updated)
[^axis-pledge]: Axis signs CISA Secure by Design pledge
