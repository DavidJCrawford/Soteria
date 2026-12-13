---
type: Resource List
title: OWASP standards and Top 10 lists
description: The OWASP Top 10:2025, ASVS 5.0, SAMM and the GenAI Security Project lists — the free, community-built backbone of application security.
resource: https://owasp.org/
tags: [appsec, web, ai, owasp, secure-development]
sources:
  - id: owasp-top10-2025
    resource: https://owasp.org/Top10/2025/0x00_2025-Introduction/
    title: OWASP Top 10:2025 Introduction
    author: org:owasp
    last_modified: "2025-11-01T00:00:00Z"
  - id: register-top10
    resource: https://www.theregister.com/2025/11/11/new_owasp_top_ten_broken/
    title: "OWASP Top 10: Broken access control still tops app security list"
    author: org:the-register
    last_modified: "2025-11-11T00:00:00Z"
  - id: asvs5
    resource: https://owasp.org/www-project-application-security-verification-standard/
    title: OWASP Application Security Verification Standard project page
    author: org:owasp
    last_modified: "2025-05-30T00:00:00Z"
  - id: softwaremill-asvs5
    resource: https://softwaremill.com/whats-new-in-asvs-5-0/
    title: What's new in ASVS 5.0
    author: org:softwaremill
  - id: samm
    resource: https://owaspsamm.org/model/
    title: OWASP SAMM model
    author: org:owasp
  - id: llm-top10-2025
    resource: https://genai.owasp.org/2024/11/17/owasp-reveals-updated-2025-top-10-risks-for-llms-announces-new-llm-project-sponsorship-program-and-inaugural-sponsors/
    title: OWASP reveals updated 2025 Top 10 risks for LLMs
    author: org:owasp
    last_modified: "2024-11-17T00:00:00Z"
  - id: agentic-top10
    resource: https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/
    title: OWASP Top 10 for Agentic Applications for 2026
    author: org:owasp
    last_modified: "2025-12-09T00:00:00Z"
  - id: f5-agentic
    resource: https://www.f5.com/glossary/owasp-top-10-for-agentic-ai-applications
    title: OWASP Top 10 for Agentic AI Applications (glossary)
    author: org:f5
  - id: genai-2026
    resource: https://genai.owasp.org/2026/09/01/owasp-genai-security-project-unveils-2026-top-10-for-llm-applications-new-agent-control-standard-and-sponsors-as-community-tops-30000-members/
    title: OWASP GenAI Security Project unveils 2026 Top 10 for LLM Applications and Agent Control Standard
    author: org:owasp
    last_modified: "2026-09-01T00:00:00Z"
  - id: invicti-llm-2026
    resource: https://www.invicti.com/blog/web-security/owasp-llm-top-10-2026-whats-new
    title: OWASP LLM Top 10 2026 — what's new
    author: org:invicti
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-10-10T00:00:00Z"
lesson:
  level: foundation
  time: 60 min
  objectives:
    - List the OWASP Top 10:2025 categories and give an example of each.
    - Explain when to use the Top 10, ASVS and SAMM (awareness, build and test, programme improvement).
    - Choose an ASVS 5.0 level for a product and turn its requirements into acceptance criteria.
    - Name the main risks in the LLM Top 10 and the Agentic Top 10 that apply to an AI feature.
  practice:
    - Work through OWASP Juice Shop or the PortSwigger Web Security Academy labs for at least three Top 10:2025 categories, such as Broken Access Control and Injection.
    - Pick one product, choose an ASVS 5.0 level, and rewrite one ASVS chapter as a security definition of done for its stories.
    - Run a SAMM self-assessment for your team using the free toolbox spreadsheet and list the top three improvements.
  check:
    - Which two categories are new in the Top 10:2025, and what did A01 absorb?
    - Why does "we comply with the OWASP Top 10" mean little?
    - What are SAMM's five business functions?
  next: ["/frameworks/secure-software-development.md", "/practices/ai-security.md", "/offensive-security/web-app-pentesting.md"]
---

# Summary

OWASP (the Open Worldwide Application Security Project) is a non-profit foundation that publishes free, open application security material. For a learner, the five things that matter most are:

| Project | What it is | Current version (Oct 2026) |
| --- | --- | --- |
| **Top 10** | Awareness list of the most critical web app risk categories | **2025** (published Nov 2025)[^owasp-top10-2025] |
| **ASVS** | Detailed, testable security requirements for apps | **5.0.0** (30 May 2025)[^asvs5] |
| **SAMM** | Maturity model for a whole software security programme | v2 line[^samm] |
| **Top 10 for LLM Applications** | Risks specific to LLM-based apps | 2025 edition; a **2026 edition** was released in Aug/Sep 2026[^genai-2026] |
| **Top 10 for Agentic Applications** | Risks specific to autonomous AI agents | **2026** edition (9 Dec 2025)[^agentic-top10] |

Rule of thumb: the Top 10 lists are for **awareness and prioritisation**; ASVS is what you **build and test against**; SAMM is how you **improve the programme**.

# Key points

## OWASP Top 10:2025

Based on more than 175,000 CVEs mapped to 248 CWEs plus a practitioner survey.[^owasp-top10-2025]

| Rank | Category | Change from 2021 |
| --- | --- | --- |
| A01 | Broken Access Control | Still #1; now also absorbs SSRF |
| A02 | Security Misconfiguration | Up from #5 |
| A03 | Software Supply Chain Failures | **New**, expanded from "Vulnerable and Outdated Components" |
| A04 | Cryptographic Failures | Down from #2 |
| A05 | Injection | Down from #3 |
| A06 | Insecure Design | Down from #4 |
| A07 | Authentication Failures | Renamed (was Identification and Authentication Failures) |
| A08 | Software or Data Integrity Failures | — |
| A09 | Security Logging and Alerting Failures | Renamed to stress alerting |
| A10 | Mishandling of Exceptional Conditions | **New**: error handling, failing open, logic errors |

Some press described parts of the write-up as still being finalised at release, but the ranking itself is final.[^register-top10]

The Top 10 is **not a standard**. Saying "we comply with the OWASP Top 10" means little; it is a starting point for training and threat discussion.

## ASVS 5.0

- Released 30 May 2025 at Global AppSec EU, the first major version since 4.0 (2019) / 4.0.3 (2021).[^asvs5]
- Around 350 requirements in 17 chapters, restructured from v4; a two-way mapping from 4.x to 5.0 is provided.[^softwaremill-asvs5]
- Three levels: **L1** (baseline, minimum for all apps), **L2** (most apps handling sensitive data), **L3** (high-value, high-assurance apps).
- Requires some **documented security decisions** (for example, your chosen session timeouts or allowed file types) so requirements can be verified against what you decided rather than one fixed number.[^softwaremill-asvs5]
- Use it to write security requirements into user stories, as a pen test scope, or as a contract clause for suppliers.

## SAMM (Software Assurance Maturity Model)

- Five business functions: **Governance, Design, Implementation, Verification, Operations**, each with three security practices (15 in total), each scored at three maturity levels.[^samm]
- Free toolbox spreadsheet for self-assessment. Good for answering "how mature is our product security programme?" and building a roadmap.
- Overlaps heavily with [NIST SSDF](/frameworks/secure-software-development.md) and [IEC 62443-4-1](/frameworks/iec-62443.md); SAMM is the most practical of the three for a first self-assessment.

## GenAI Security Project

**LLM Top 10 (2025 edition)**, released November 2024:[^llm-top10-2025]

1. LLM01 Prompt Injection
2. LLM02 Sensitive Information Disclosure
3. LLM03 Supply Chain
4. LLM04 Data and Model Poisoning
5. LLM05 Improper Output Handling
6. LLM06 Excessive Agency
7. LLM07 System Prompt Leakage (new)
8. LLM08 Vector and Embedding Weaknesses (new)
9. LLM09 Misinformation
10. LLM10 Unbounded Consumption

**LLM Top 10 (2026 edition)**: OWASP announced a 2026 edition on 1–2 September 2026, alongside a new **Agent Control Standard (ACS)** for runtime enforcement on AI agents.[^genai-2026] Secondary sources say Prompt Injection stays at #1 with a wider scope (cross-modal input, persistent memory, agent blast radius).[^invicti-llm-2026] I have not confirmed the full 2026 ranking from the primary document.

**Top 10 for Agentic Applications 2026** (published 9 December 2025):[^agentic-top10] entries ASI01–ASI10 cover agent goal hijack, tool misuse, identity and privilege abuse, agentic supply chain, unexpected code execution, memory/context poisoning, insecure inter-agent communication, cascading failures, human-agent trust exploitation and rogue agents.[^f5-agentic] Exact titles vary between secondary sources; check the PDF.

See [AI security](/practices/ai-security.md) for how to apply these.

## Other OWASP projects worth knowing

- **API Security Top 10** (2023) — APIs have their own failure patterns (BOLA, mass assignment).
- **MASVS / MASTG** — mobile app verification standard and testing guide.
- **Proactive Controls** — developer-facing "do this" list.
- **Cheat Sheet Series** — short, practical guidance per topic; the best day-to-day reference.
- **CycloneDX** — SBOM standard (see [secure software development](/frameworks/secure-software-development.md)).
- **Dependency-Track** (SBOM analysis) and **Juice Shop** (deliberately vulnerable app for learning).
- **ZAP**, the free web scanner, began as an OWASP project but left OWASP in 2023 and has since been run outside the foundation (not re-checked for this note).

# What it means in NZ/AU

- No legal status in either country, but ASVS and the Top 10 are routinely named in NZ/AU government and enterprise tenders and pen test scopes.
- The [ISM](/australia/ism.md) and [NZISM](/new-zealand/nzism.md) both have web application and secure development controls that point practitioners towards OWASP material.
- OWASP has active local chapters (Wellington, Auckland, Christchurch, Sydney, Melbourne, Brisbane and others) — a cheap way to meet the local appsec community; see [/career/](/career/index.md).

# How to apply it

1. **Learn the Top 10:2025** and be able to give an example of each. Juice Shop or PortSwigger Web Security Academy are good free labs.
2. **Pick an ASVS level** for one product (most cloud-hosted business services would sit at L2) and turn the relevant chapters into acceptance criteria or a security definition of done.
3. **Run a SAMM self-assessment** for your team. It gives a baseline and a short list of improvements.
4. **For AI features**, review the design against the LLM and Agentic Top 10s before build, not after.
5. **Use the Cheat Sheets** as the go-to reference when writing stories (authentication, session management, input validation, logging).

# Related

- [Secure software development](/frameworks/secure-software-development.md)
- [Product security](/practices/product-security.md)
- [Threat modelling](/practices/threat-modelling.md)
- [AI security](/practices/ai-security.md)
- [Framework comparison](/frameworks/framework-comparison.md)

# Open questions

- Full 2026 LLM Top 10 ranking: not confirmed from the primary source.
- What does the new Agent Control Standard actually require, and is it likely to become a de facto baseline?
- Current SAMM point version (project page shows a 2.x label beyond 2.0) not confirmed.

[^owasp-top10-2025]: OWASP Top 10:2025 Introduction
[^register-top10]: OWASP Top 10: Broken access control still tops app security list
[^asvs5]: OWASP Application Security Verification Standard project page
[^softwaremill-asvs5]: What's new in ASVS 5.0
[^samm]: OWASP SAMM model
[^llm-top10-2025]: OWASP reveals updated 2025 Top 10 risks for LLMs
[^agentic-top10]: OWASP Top 10 for Agentic Applications for 2026
[^f5-agentic]: OWASP Top 10 for Agentic AI Applications (glossary)
[^genai-2026]: OWASP GenAI Security Project unveils 2026 Top 10 for LLM Applications and Agent Control Standard
[^invicti-llm-2026]: OWASP LLM Top 10 2026 — what's new
