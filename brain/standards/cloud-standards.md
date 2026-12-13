---
type: Standard
title: Cloud security standards and assurance schemes
description: The standards and schemes used to secure and assure cloud services, including the CSA Cloud Controls Matrix v4.1 and STAR (now with STAR for AI), ISO/IEC 27017:2026 and 27018:2025, FedRAMP and its 20x overhaul, Australia's IRAP and paused Hosting Certification Framework, and New Zealand's Cloud First guidance.
tags: [standards, cloud, assurance, saas, new-zealand, australia, us]
sources:
  - id: csa-ccm
    resource: https://cloudsecurityalliance.org/research/cloud-controls-matrix
    title: CSA Cloud Controls Matrix
    author: org:csa
  - id: csa-star
    resource: https://cloudsecurityalliance.org/star
    title: CSA Security, Trust, Assurance and Risk (STAR) program
    author: org:csa
  - id: iso-27017
    resource: https://www.iso.org/standard/27017
    title: ISO/IEC 27017 catalogue page (paywalled; read via search excerpt)
    author: org:iso
  - id: iso-27018
    resource: https://www.iso.org/standard/88150.html
    title: ISO/IEC 27018:2025 catalogue page (paywalled; read via search excerpt)
    author: org:iso
    last_modified: "2025-08-26T00:00:00Z"
  - id: fedramp
    resource: https://www.fedramp.gov/
    title: FedRAMP
    author: org:gsa
  - id: irap-landing
    resource: https://www.cyber.gov.au/business-government/protecting-devices-systems/assessment-evaluation-programs/irap
    title: Infosec Registered Assessors Program (IRAP) (as summarised in the bundle's IRAP note)
    author: org:asd
  - id: pspf-2026
    resource: https://www.protectivesecurity.gov.au/system/files/2026-07/pspf-release-2026_6.pdf
    title: PSPF Release 2026 (as summarised in the bundle's IRAP and PSPF notes)
    author: org:home-affairs
    last_modified: "2026-07-01T00:00:00Z"
  - id: hcf-site
    resource: https://www.hostingcertification.gov.au/
    title: Hosting Certification Framework (as summarised in the bundle's PSPF note)
    author: org:home-affairs
  - id: cloud-first
    resource: https://digital.govt.nz/standards-and-guidance/technology-and-architecture/cloud-services/about/cabinet-requirement
    title: NZ Cloud First policy, Cabinet requirement (as summarised in the bundle's NZ government digital note)
    author: org:gcdo
  - id: cloud-jurisdiction
    resource: https://www.digital.govt.nz/standards-and-guidance/technology-and-architecture/cloud-services/assess-the-risks/cloud-jurisdictional-risk-guidance
    title: NZ Cloud Jurisdictional Risk guidance (as summarised in the bundle's NZ government digital note)
    author: org:gcdo
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-12-13T00:00:00Z"
lesson:
  level: practitioner
  time: 40 min
  objectives:
    - Describe the CSA CCM and the two STAR assurance levels.
    - Explain what FedRAMP 20x changed and why the 2027 sunset date matters.
    - Explain how cloud services are assured for NZ and Australian government.
  practice:
    - Fill in the CAIQ for a small SaaS you know (or an imaginary one) for the IAM and LOG domains and note which answers you could evidence.
    - Write a one-page comparison of what an Australian agency and an NZ agency would ask a SaaS vendor before buying.
  check:
    - How many control objectives and domains does CCM v4.1 have?
    - Which three routes count as STAR Level 2 for cloud?
  next: ["/practices/cloud-security.md", "/australia/irap.md", "/frameworks/soc2-and-assurance.md"]
---

# Summary

Cloud assurance answers one question for a customer: can I trust this provider with my data? There are three layers.

1. **Control sets** that say what a cloud provider should do: CSA's Cloud Controls Matrix, ISO/IEC 27017 and 27018.
2. **Assurance schemes** that check a provider against them: CSA STAR, ISO certification, SOC 2 (see [SOC 2 and assurance](/frameworks/soc2-and-assurance.md)).
3. **Government authorisation schemes**: FedRAMP (US), IRAP and the Hosting Certification Framework (Australia), Cloud First risk assessment (NZ).

For how to secure your own tenancy, see [cloud security](/practices/cloud-security.md).

# CSA Cloud Controls Matrix and STAR

- The **Cloud Controls Matrix (CCM) v4.1** has **207 control objectives in 17 domains** (A&A, AIS, BCR, CCC, CEK, DCS, DSP, GRC, HRS, IAM, IPY, IVS, LOG, SEF, STA, TVM, UEM). In v4.1 the CCM and the **CAIQ** questionnaire are combined; the CAIQ gives yes/no questions for assessing a provider. CSA says the CCM maps to ISO, NIST and PCI standards, with a machine-readable mappings file.[^csa-ccm] The STAR page dates the CCM release to 27 January 2026.[^csa-star]
- **STAR Level 1** is a self-assessment: submit the CAIQ (directly or through CSA's Valid-AI-ted automated scoring) to the public STAR Registry.[^csa-star]
- **STAR Level 2** is third-party assurance: an independent audit plus a CAIQ, through ISO/IEC 27001 certification, a SOC 2 attestation, or C-STAR for Greater China.[^csa-star]
- **STAR for AI** uses the **AI Controls Matrix (AICM)**, v1.1 dated 22 June 2026. Level 1 is an AI-CAIQ self-assessment; Level 2 is now available through ISO/IEC 27001, 27001 plus 42001, 42001 alone, or SOC 2, each with an AI-CAIQ.[^csa-star] See [AI security standards](/standards/ai-security-standards.md).

The CCM is free and is the most useful single checklist for reviewing a SaaS supplier.

# ISO/IEC 27017 and 27018

- **27017:2026** (edition 2, July 2026) gives cloud-specific controls for cloud customers and providers on top of 27002.[^iso-27017]
- **27018:2025** (edition 3, August 2025) covers protection of PII by public cloud providers acting as PII processors.[^iso-27018]
- Both are usually certified as part of an ISO 27001 scope. Details are in [ISO 27000 family](/standards/iso-27000-family.md).

# FedRAMP (US)

FedRAMP authorises cloud services for US federal agencies. As at December 2026:[^fedramp]

- The Marketplace lists 572 certified offerings, 46 of them under **FedRAMP 20x**, the programme's automation-heavy overhaul.
- 20x ran a Low pilot from July 2025, extended to Moderate in November 2025, then moved to a single **Consolidated Rules for 2026** (June 2026) with new certification classes; Class A, B and C pipelines opened in August 2026 and the first full Class C certification was granted in October 2026.
- Baselines remain aligned to NIST SP 800-53 Rev. 5 (Rev. 5 baselines released May 2023), with Low, Moderate, High and the LI-SaaS tailored path.
- OMB Memorandum M-24-15 (July 2024) replaced the 2011 policy, and a FedRAMP Board and Technical Advisory Group have run the programme since June 2024.
- The **FedRAMP Authorization Act sunsets on 23 December 2027** unless reauthorised.

FedRAMP matters in ANZ mostly indirectly: both FedRAMP and IRAP assess against large government control catalogues (NIST SP 800-53 and the ISM), so a US provider with FedRAMP evidence has much of the groundwork for other government assessments.

# Australia: IRAP and the Hosting Certification Framework

- **IRAP**: ASD-endorsed assessors assess systems and cloud services against the [ISM](/australia/ism.md) at SECRET and below. An assessment is not a certification; the customer's authorising officer decides. ASD's old Certified Cloud Services List ended in March 2020.[^irap-landing] PSPF Release 2026 requires agencies to use cloud providers and gateways with an IRAP assessment against the latest ISM within the previous 24 months.[^pspf-2026] See [IRAP](/australia/irap.md).
- **Hosting Certification Framework (HCF)**: focuses on ownership, control and supply chain of providers hosting government data rather than technical controls. Home Affairs paused new certifications from 3 November 2025 while it reforms the framework; existing certifications continue, and PSPF Release 2026 says providers should be able to certify under the new framework from late 2026 or early 2027.[^hcf-site][^pspf-2026] See [PSPF and HCF](/australia/pspf.md).

# New Zealand: Cloud First

- Cabinet requires public service agencies to use public cloud where possible after a risk assessment, and to store only data classified **RESTRICTED or below** in public cloud, onshore or offshore; agencies should over time host RESTRICTED data onshore where a suitable service exists.[^cloud-first]
- The **Cloud Jurisdictional Risk guidance** says decisions are case by case and should not hinge only on jurisdiction.[^cloud-jurisdiction]
- NZ has no FedRAMP or IRAP equivalent; agencies run their own risk assessments, often using vendors' ISO 27001, SOC 2 and IRAP reports as evidence. See [NZ government digital](/new-zealand/nz-government-digital.md) and [NZISM](/new-zealand/nzism.md).

# How to apply it

| You are | Do this |
| --- | --- |
| A SaaS vendor selling into ANZ | ISO 27001 with 27017 and 27018, a SOC 2 Type 2, a STAR Level 1 CAIQ (Level 2 if you have the audits), and an IRAP assessment if you sell to Australian government |
| A buyer reviewing a supplier | Ask for the CAIQ and the audit reports, then read the scope and exceptions, not just the certificate |
| A pen tester scoping a cloud service | Check the provider's testing policy and the shared responsibility split; see [cloud and container pen testing](/offensive-security/cloud-and-container-pentesting.md) |

# Related

- [Cloud security](/practices/cloud-security.md)
- [SOC 2 and assurance](/frameworks/soc2-and-assurance.md)
- [IRAP](/australia/irap.md)
- [Standards and frameworks landscape](/standards/landscape.md)

# Open questions

- **Awaiting:** the reformed Hosting Certification Framework ("late 2026 or early 2027").
- **Awaiting:** FedRAMP reauthorisation before the 23 December 2027 sunset.
- The CCM v4.1 implementation and auditing guidelines were still labelled v4.0 on CSA's page.[^csa-ccm]

[^csa-ccm]: CSA, Cloud Controls Matrix
[^csa-star]: CSA, STAR program
[^iso-27017]: ISO, ISO/IEC 27017 catalogue page, via search excerpt
[^iso-27018]: ISO, ISO/IEC 27018:2025 catalogue page, via search excerpt
[^fedramp]: FedRAMP.gov
[^irap-landing]: ASD, IRAP (as summarised in the IRAP note)
[^pspf-2026]: PSPF Release 2026 (as summarised in the IRAP and PSPF notes)
[^hcf-site]: Hosting Certification Framework (as summarised in the PSPF note)
[^cloud-first]: GCDO, Cloud First policy (as summarised in the NZ government digital note)
[^cloud-jurisdiction]: GCDO, Cloud Jurisdictional Risk guidance (as summarised in the NZ government digital note)
