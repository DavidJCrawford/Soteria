---
type: Guidance
title: NZ government digital - GCDO, cloud, digital identity and AI
description: How NZ government digital leadership works in 2026 (GCDO functions moved from DIA to the new Government Digital Delivery Agency in the Public Service Commission), Cloud First, the Digital Identity Services Trust Framework, and the Public Service AI Framework.
resource: https://www.digital.govt.nz/
tags: [new-zealand, government, cloud, digital-identity, ai, gcdo]
sources:
  - id: gdda
    resource: https://www.publicservice.govt.nz/about-the-commission/government-digital-delivery-agency
    title: The Government Digital Delivery Agency
    author: org:public-service-commission
    last_modified: "2026-04-01T00:00:00Z"
  - id: gdda-news
    resource: https://dns.govt.nz/news/government-digital-delivery-agency-established
    title: Government Digital Delivery Agency established
    author: org:gdda
    last_modified: "2026-04-01T00:00:00Z"
  - id: reseller-gdda
    resource: https://www.reseller.co.nz/?p=4087157
    title: Reseller News on the new digital agency
    author: org:reseller-news
  - id: action-plan
    resource: https://www.dpmc.govt.nz/sites/default/files/2026-02/nz-cyber-security-action-plan-2026-27.pdf
    title: Cyber Security Action Plan 2026-2027
    author: org:dpmc
    last_modified: "2026-02-27T00:00:00Z"
  - id: cloud-first
    resource: https://digital.govt.nz/standards-and-guidance/technology-and-architecture/cloud-services/about/cabinet-requirement
    title: Cloud First policy
    author: org:gcdo
  - id: cloud-refresh
    resource: https://www.digital.govt.nz/dmsdocument/248~refreshing-the-cloud-first-policy-and-strengthening-cloud-adoption-across-the-public-service/html
    title: Refreshing the Cloud First policy and strengthening cloud adoption across the public service
    author: org:gcdo
    last_modified: "2023-04-01T00:00:00Z"
  - id: cloud-jurisdiction
    resource: https://www.digital.govt.nz/standards-and-guidance/technology-and-architecture/cloud-services/assess-the-risks/cloud-jurisdictional-risk-guidance
    title: Cloud Jurisdictional Risk guidance
    author: org:gcdo
  - id: buddle-cloud
    resource: https://buddlefindlay.com/insights/refresh-of-the-cloud-first-policy
    title: Refresh of the Cloud First policy
    author: org:buddle-findlay
  - id: distf-regs
    resource: https://www.legislation.govt.nz/secondary-legislation/pco-drafted/2024/197/en/latest/
    title: Digital Identity Services Trust Framework Regulations 2024
    author: org:nz-parliament
  - id: tfa
    resource: https://www.publicservice.govt.nz/about-the-commission/government-digital-delivery-agency/trust-framework-for-digital-identity/trust-framework-authority/about-the-trust-framework-authority
    title: About the Trust Framework Authority
    author: org:public-service-commission
  - id: tf-page
    resource: https://www.publicservice.govt.nz/about-the-commission/government-digital-delivery-agency/trust-framework-for-digital-identity
    title: Trust Framework for Digital Identity
    author: org:public-service-commission
  - id: distf-amend-2026
    resource: https://www.legislation.govt.nz/secondary-legislation/pco-drafted/2024/197/en/latest/
    title: Digital Identity Services Trust Framework Amendment Regulations 2026 (SL 2026/89), as noted in the consolidated 2024 Regulations
    author: org:nz-parliament
    last_modified: "2026-05-28T00:00:00Z"
  - id: dia-nec
    resource: https://www.dia.govt.nz/press.nsf/d77da9b523f12931cc256ac5000d19b6/c682d3d6f4c771c8cc258d85007a6137!OpenDocument
    title: DIA media release - first Trust Framework accreditation
    author: org:dia
    last_modified: "2026-01-21T00:00:00Z"
  - id: russell-distf
    resource: https://www.russellmcveagh.com/insights-news/a-win-for-privacy-and-our-online-identities-introduction-of-the-new-digital-identity-bill-and-how-it-will-affect-you-and-your-business/
    title: Introduction of the new digital identity bill
    author: org:russell-mcveagh
  - id: ai-framework
    resource: https://www.dia.govt.nz/press.nsf/d77da9b523f12931cc256ac5000d19b6/dd22bbdc433e7471cc258c210072b2d1
    title: Public Service AI Framework (DIA release)
    author: org:dia
    last_modified: "2025-01-01T00:00:00Z"
  - id: dla-ai
    resource: https://www.dlapiper.com/en/insights/publications/2025/02/new-zealands-public-service-ai-framework-guiding-responsible-innovation
    title: New Zealand's Public Service AI Framework
    author: org:dla-piper
    last_modified: "2025-02-01T00:00:00Z"
  - id: nz-ai-strategy
    resource: https://www.mbie.govt.nz/business-and-employment/economic-growth/digital-policy/new-zealands-ai-strategy-investing-with-confidence
    title: "New Zealand's AI Strategy: Investing with confidence"
    author: org:mbie
    last_modified: "2025-07-08T00:00:00Z"
  - id: genai-guidance
    resource: https://dns.govt.nz/standards-and-guidance/technology-and-architecture/artificial-intelligence/responsible-ai-guidance-for-the-public-service-genai/overview
    title: Responsible AI Guidance for the Public Service - GenAI
    author: org:gcdo
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-04-10T00:00:00Z"
lesson:
  level: foundation
  time: 30 min
  objectives:
    - Explain the April 2026 move of GCDO functions to the Government Digital Delivery Agency and name its Government Services Security group's role.
    - State the Cloud First rules (RESTRICTED or below in public cloud, onshore expectation, cloud plan) and where they come from.
    - Describe the Digital Identity Services Trust Framework's two bodies, start date and first accreditation.
    - Summarise the Public Service AI Framework's six pillars and NZ's private-sector AI stance.
  practice:
    - "Draft a scoping checklist for testing an agency system: classification, hosting region, reliance on all-of-government services, cloud provider testing policy."
    - Compare NZ's Cloud First classification limit with how Australian agencies choose cloud providers under the PSPF and IRAP, in a short table.
    - Summarise the Public Service AI Framework in under 200 words for a product team adding an AI feature.
  check:
    - Who is chief executive of the GDDA?
    - Is Trust Framework accreditation mandatory for digital identity providers?
    - Does NZ have an AI-specific law? Which rules cover AI use of personal information and face or voice analysis?
  next: ["/new-zealand/nzism.md", "/practices/cloud-security.md", "/practices/ai-security.md"]
---

# Summary

NZ government digital leadership was reorganised in 2026. From **1 April 2026** the identified Government Chief Digital Officer (GCDO) functions moved from the Department of Internal Affairs (DIA) to a new **Government Digital Delivery Agency (GDDA)** inside the Public Service Commission. The GDDA chief executive also holds the GCDO role.[^gdda-news][^reseller-gdda] Its stated aims are a unified "digital front door", centralised digital investment and procurement, and better use of technology including AI.[^gdda]

Four things matter for cyber security:

1. **GDDA / GCDO** sets all-of-government digital standards, runs common platforms and has a security group. Action 5 of the 2026-27 Cyber Security Action Plan strengthens the GCDO mandate on security and resilience.[^action-plan]
2. **Cloud First**: agencies must use public cloud where possible, for data up to RESTRICTED.[^cloud-first]
3. **Digital Identity Services Trust Framework**: a legal accreditation regime for digital identity providers, live since July 2024, with the first accreditation in January 2026.[^tfa][^dia-nec]
4. **Public Service AI Framework** (January 2025) and GenAI guidance.[^ai-framework]

**Status note (re-checked 10 October 2026):** guidance is split across digital.govt.nz and dns.govt.nz, and digital.govt.nz blocks automated reads, so Cloud First wording comes from search extracts of the official pages. The GDDA structure was read directly from the Public Service Commission page. I found no Cloud First change after the 2023 refresh.

# Key points

## The GDDA

Seven groups: Government Digital Strategy; Government Digital Agency Partnerships; Government Digital Services Delivery (all-of-government ICT portfolio and procurement); **Government Services Security** (security certification and assurance for the all-of-government portfolio of digital products and ICT services, plus incident support, advice, operational security management and vulnerability scanning for core services); **Digital Trust Framework** (digital identity regulation and accreditation); Māori Digital and Crown Relationships; Branch Performance.[^gdda]

The Public Service Commissioner, Sir Brian Roche, is chief executive of the GDDA.[^reseller-gdda]

## Cloud First

- Cabinet requires agencies to use public cloud services where possible, deciding case by case after a risk assessment.[^cloud-first]
- Agencies **must** only store data classified **RESTRICTED or below** in public cloud, onshore or offshore. They **should**, over time, host RESTRICTED information in NZ-based data centres where a suitable onshore service exists (an expectation, not a hard rule). Agencies must also have a plan for using public cloud.[^cloud-first]
- The requirements come from an April 2023 Cabinet minute (ERS-23-MIN-0019) and apply to public service agencies and some Crown entities.[^cloud-first][^cloud-refresh]
- **Cloud Jurisdictional Risk guidance** has been published. It says adoption decisions are case by case after a risk assessment and should not hinge only on jurisdictional risk.[^cloud-jurisdiction]
- The 2023 refresh revoked the 2012 IaaS panel directive, added Māori data and sustainability considerations, told agencies not to invest in on-premises infrastructure without justification or GCDO approval, and committed to updated guidance on jurisdictional risk.[^cloud-refresh][^buddle-cloud]

## Digital Identity Services Trust Framework

- Set up by the **Digital Identity Services Trust Framework Act 2023**, with Regulations in 2024 and Rules setting accreditation requirements.[^distf-regs]
- Two bodies: the **Trust Framework Authority** (accredits providers and services, monitors compliance with the Act and relevant parts of the Privacy Act) and the **Trust Framework Board** (sets rules).[^tf-page][^tfa]
- The Authority began operating on **1 July 2024**.[^tfa]
- First accreditation **21 January 2026**: NEC New Zealand, four services including document verification, biometric matching and liveness detection.[^dia-nec]
- Regulations amended by the Digital Identity Services Trust Framework Amendment Regulations 2026 (SL 2026/89), which inserted a level-of-assurance regulation from 28 May 2026.[^distf-amend-2026]
- In January 2026 DIA described the Authority as a statutory body within DIA; the framework moved to the GDDA with the April 2026 transfer.[^dia-nec][^tf-page]
- Accreditation is voluntary. Providers can offer accredited and non-accredited services.[^russell-distf]
- The framework now sits with the GDDA, which also runs **NZ Verify**, the government's official verifier for digital credentials.[^tf-page]

## AI

- The **Public Service AI Framework** was launched in January 2025 by the GCDO, based on the OECD AI principles. It applies to all AI used in public services and has six pillars: governance, guardrails, capability, innovation, social licence and global voice. Agencies are expected to be transparent about how AI affects outcomes.[^ai-framework][^dla-ai]
- **Responsible AI Guidance for the Public Service: GenAI** replaced earlier interim guidance and sits under the framework, referencing the OECD AI system lifecycle.[^genai-guidance]
- For the private sector, MBIE's **national AI strategy, "Investing with confidence"** (8 July 2025), favours adoption, light-touch principles-based regulation aligned with the OECD AI Principles, and voluntary responsible AI guidance for businesses. It sets no specific security requirements.[^nz-ai-strategy]
- NZ has no AI-specific law. AI use of personal information falls under the [Privacy Act](/new-zealand/privacy-act-2020.md), and face or voice analysis also falls under the Biometric Processing Privacy Code.

# Obligations and who they apply to

| Instrument | Applies to |
| --- | --- |
| Cloud First (Cabinet) | Public service departments; wider state sector encouraged |
| GCDO standards and system assurance | Agencies using all-of-government services; strengthened mandate under Action 5 |
| Trust Framework | Digital identity providers who choose accreditation |
| AI Framework and GenAI guidance | Public service agencies |

# What it means for a penetration tester

- **All-of-government services have their own assurance team.** The GDDA's Government Services Security group certifies and scans all-of-government products. Tests of agency systems that use shared services (for example common platforms or identity) need to respect that boundary; get the agency to confirm what is in scope.[^gdda]
- **Cloud scoping.** Most agency workloads are in public cloud (Cloud First). Scope tests against the agency's own tenancy and follow the cloud provider's testing policy; the provider's shared infrastructure is out of scope.[^cloud-first] See [cloud security](/practices/cloud-security.md).
- **Digital identity services.** Trust Framework accreditation covers document verification, biometric matching and liveness detection.[^dia-nec] Liveness and presentation-attack testing is a specialist skill worth knowing about.
- **AI systems.** Agencies deploying AI under the Public Service AI Framework will need AI-specific testing (prompt injection, data leakage). See [AI security](/practices/ai-security.md).

# Relevance to physical security products

Hosted products for agencies go through a cloud risk assessment (classification, hosting region, jurisdictional risk, certification), and centralised digital procurement under the GDDA may bring standard security schedules. Mobile credentials and contractor onboarding may intersect with the Trust Framework and NZ Verify, and AI features (for example video analytics) will be judged against the AI Framework and the Biometric Code.

# How to apply it

1. Bookmark digital.govt.nz (standards and guidance) and the GDDA pages on publicservice.govt.nz.
2. For any agency system, find out its classification, hosting region and whether it relies on all-of-government services before scoping work.
3. Read the Cloud Jurisdictional Risk guidance when assessing offshore SaaS.
4. Track the Trust Framework register for newly accredited providers.

# Related

- [NZISM](/new-zealand/nzism.md)
- [Protective Security Requirements](/new-zealand/protective-security-requirements.md)
- [Privacy Act 2020](/new-zealand/privacy-act-2020.md)
- [NZ cyber security strategy](/new-zealand/nz-cyber-security-strategy.md)
- [Identity and MFA](/practices/identity-and-mfa.md)

# Open questions

- Which functions stayed with DIA after April 2026? A DNS page still says DIA manages RealMe, but it may predate the transfer.
- Who else has been accredited under the Trust Framework since NEC? (None found as of 10 October 2026.)

[^gdda]: Public Service Commission - The Government Digital Delivery Agency (read 10 October 2026)
[^gdda-news]: Government Digital Delivery Agency established, 1 April 2026
[^reseller-gdda]: Reseller News on the new agency
[^action-plan]: Cyber Security Action Plan 2026-2027
[^cloud-first]: GCDO - Cloud First policy, Cabinet requirement page (via search extract)
[^cloud-refresh]: GCDO - Refreshing the Cloud First policy (2023)
[^buddle-cloud]: Buddle Findlay - Refresh of the Cloud First policy
[^cloud-jurisdiction]: GCDO - Cloud Jurisdictional Risk guidance (via search extract)
[^distf-regs]: Digital Identity Services Trust Framework Regulations 2024
[^tfa]: About the Trust Framework Authority
[^tf-page]: Trust Framework for Digital Identity (PSC)
[^dia-nec]: DIA media release, 21 January 2026
[^distf-amend-2026]: Digital Identity Services Trust Framework Amendment Regulations 2026 (SL 2026/89), via the consolidated Regulations history note
[^russell-distf]: Russell McVeagh on the digital identity bill
[^ai-framework]: DIA release on the Public Service AI Framework, January 2025
[^dla-ai]: DLA Piper on the Public Service AI Framework
[^genai-guidance]: Responsible AI Guidance for the Public Service - GenAI
[^nz-ai-strategy]: MBIE - New Zealand's AI Strategy: Investing with confidence, July 2025
