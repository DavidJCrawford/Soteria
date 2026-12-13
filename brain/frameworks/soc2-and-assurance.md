---
type: Framework
title: SOC 2 and third-party security assurance
description: What SOC 2 reports are, how they differ from ISO 27001 certification, and where IRAP and other assurance schemes fit for NZ/AU customers.
resource: https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2
tags: [assurance, audit, soc2, vendor-risk, certification]
sources:
  - id: aicpa-soc2
    resource: https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2
    title: AICPA — SOC 2 overview
    author: org:aicpa
  - id: bakertilly-soc2
    resource: https://www.bakertilly.com/insights/aicpa-releases-updated-soc-2-guide
    title: AICPA releases updated SOC 2 guide
    author: org:baker-tilly
    last_modified: "2022-10-15T00:00:00Z"
  - id: sprinto-soc2
    resource: https://sprinto.com/soc-2/updates/
    title: SOC 2 updates timeline
    author: org:sprinto
    last_modified: "2026-08-01T00:00:00Z"
  - id: tevora-soc2
    resource: https://www.tevora.com/?p=35000
    title: Tevora on the status of the Trust Services Criteria (Aug 2026)
    author: org:tevora
    last_modified: "2026-08-01T00:00:00Z"
  - id: csa-soc2-ai
    resource: https://labs.cloudsecurityalliance.org/wp-content/uploads/2026/08/CSA_research_note_soc2_ai_controls_gap_20260830-csa-styled.pdf
    title: CSA research note — SOC 2 AI controls gap
    author: org:cloud-security-alliance
    last_modified: "2026-08-30T00:00:00Z"
  - id: asd-irap
    resource: https://www.cyber.gov.au/irap
    title: ASD's ACSC — Infosec Registered Assessors Program (IRAP)
    author: org:asd-acsc
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-10-10T00:00:00Z"
lesson:
  level: foundation
  time: 30 min
  objectives:
    - Distinguish SOC 1, SOC 2 and SOC 3, and Type 1 from Type 2 reports.
    - Compare SOC 2 with ISO 27001 on output, pass or fail, scope and audit cycle.
    - Review a supplier's SOC 2 report using the six-step reading checklist, including CUECs and subservice organisations.
    - Explain what an IRAP assessment is and why it is not a certification.
  practice:
    - Using a SOC 2 Type 2 report you can access at work (under NDA), work through the six reading steps and write a one-page vendor risk summary.
    - Write a short readiness plan for a first SOC 2 on one product, covering scope, shared control set, Type 1 first and continuous evidence.
  check:
    - Which Trust Services Criteria category is mandatory, and what are the other four?
    - What is a bridge letter for?
    - How do NZ government agencies get assurance without an IRAP equivalent?
  next: ["/frameworks/iso-27001.md", "/australia/irap.md", "/practices/third-party-risk.md"]
---

# Summary

Customers can't inspect every supplier's security themselves, so they rely on **independent assurance**: a qualified third party checks the supplier and writes a report or issues a certificate. The main options for a technology company selling into NZ/AU:

| Scheme | What you get | Who issues it | Typical buyer |
| --- | --- | --- | --- |
| **SOC 2** | An attestation **report** on controls against the AICPA Trust Services Criteria | Licensed CPA / audit firms | US and global enterprise customers, SaaS buyers |
| **ISO/IEC 27001** | A **certificate** that your ISMS conforms to the standard | Accredited certification bodies (JAS-ANZ in NZ/AU) | Global, especially Europe/Asia/ANZ procurement |
| **IRAP** | An **assessment report** against the Australian ISM by an ASD-endorsed assessor | IRAP assessors | Australian government agencies |
| **CSA STAR**, **PCI DSS**, **IEC 62443**, **ISAE/ASAE 3402** | Sector-specific assurance | Various | Cloud, payments, OT, financial reporting |

# Key points

## SOC 2 basics

- **SOC** = System and Organization Controls, a suite of AICPA attestation reports:[^aicpa-soc2]
  - **SOC 1**: controls relevant to customers' *financial reporting* (e.g. payroll processors).
  - **SOC 2**: controls relevant to **security, availability, processing integrity, confidentiality, privacy**. Detailed, restricted-use report.
  - **SOC 3**: a short, public summary of a SOC 2.
- **Type 1**: are the controls suitably designed at a point in time?
- **Type 2**: did they operate effectively over a period (usually 6–12 months)? Customers want Type 2.
- **Trust Services Criteria (TSC)**: the 2017 criteria with **revised points of focus (2022)**, published with an updated SOC 2 guide in October 2022.[^bakertilly-soc2] Security ("Common Criteria", CC1–CC9) is mandatory; the other four categories are optional.
- As at August 2026 the 2017 TSC with 2022 points of focus are still current. A future revision (restructured criteria, AI considerations) has been discussed but not issued.[^tevora-soc2][^sprinto-soc2] "SOC 2 changed in 2026" in vendor blogs usually means auditor expectations changed, not the criteria.[^sprinto-soc2]
- AI controls are a known gap: the Cloud Security Alliance published a research note in August 2026 on how SOC 2 does not yet address AI-specific risks well.[^csa-soc2-ai]

## Structure of a SOC 2 Type 2 report

1. Auditor's opinion (unqualified = clean; qualified = exceptions material enough to matter).
2. Management's assertion.
3. **System description** — scope, boundaries, infrastructure, people, subservice organisations (e.g. AWS, Azure), carved-out or inclusive.
4. Controls, the auditor's tests, and **results including exceptions**.
5. **Complementary user entity controls (CUECs)** — what the customer must do for the controls to work (e.g. manage their own user accounts). People often skip this section and shouldn't.

## SOC 2 vs ISO 27001

| | SOC 2 | ISO 27001 |
| --- | --- | --- |
| Output | Detailed report with tests and exceptions | One-page certificate (+ SoA on request) |
| Framework | AICPA TSC (US) | International standard |
| Pass/fail | No — opinion plus exceptions; reader judges | Yes — certified or not |
| Focus | Whether specific controls operated over a period | Whether a management system exists, works and improves |
| Scope | Usually one service/system | Organisation-defined ISMS scope |
| Cycle | Annual report | 3-year certificate with annual surveillance |
| Who does it | CPA firms | Accredited certification bodies |
| Popular in | US, SaaS | Europe, Asia, ANZ, government |

They overlap roughly 70–80% in controls. Many companies do both and run one combined control set.

## IRAP (Australia)

- ASD's **Infosec Registered Assessors Program** endorses individuals to assess systems against the [ISM](/australia/ism.md), typically up to PROTECTED level for cloud services.[^asd-irap]
- An IRAP assessment produces a report that an agency uses to make its own risk decision. It is **not a certification**, and there is no longer a central government "certified cloud" list.
- See [/australia/irap.md](/australia/irap.md) for detail.

## New Zealand

- NZ has no IRAP equivalent. Government agencies run their own certification and accreditation under the [NZISM](/new-zealand/nzism.md) and do cloud risk assessments using all-of-government guidance, relying heavily on suppliers' SOC 2 and ISO 27001 evidence.

# What it means in NZ/AU

- **SOC 2 is common in NZ/AU** for SaaS companies selling internationally. Big Four and specialist assurance firms in both countries issue SOC 2 reports; some local engagements are done under local assurance standards using the Trust Services Criteria. Check who signed the opinion and under which standard.
- **ISO 27001 remains the more requested credential** in NZ/AU government and enterprise tenders.

# How to apply it

When **reading** a supplier's SOC 2 (vendor risk):

1. Check the **period** and that it is recent (within 12 months).
2. Read the **system description**: is the service you actually buy in scope?
3. Look for **exceptions** and management's responses.
4. Check **subservice organisations** (carve-out means you need *their* SOC 2 too, e.g. AWS).
5. Read the **CUECs** and make sure you do them.
6. Ask for a **bridge letter** to cover the gap between the report period end and today.

When **preparing** for one (product owner):

1. Agree scope early (which product, which environments).
2. Use a compliance automation platform or a shared control set mapped to both SOC 2 and ISO 27001.
3. Do a readiness assessment and a Type 1 first if it's the first time.
4. Keep evidence continuously (access reviews, change approvals, vulnerability scans), not in a scramble before the audit window.

# Related

- [ISO/IEC 27001](/frameworks/iso-27001.md)
- [IRAP](/australia/irap.md)
- [ISM](/australia/ism.md)
- [NZISM](/new-zealand/nzism.md)
- [Framework comparison](/frameworks/framework-comparison.md)
- [Product security](/practices/product-security.md)

# Open questions

- When will the AICPA issue revised Trust Services Criteria, and will they include AI-specific criteria?
- Which local assurance standards are used for SOC 2-style engagements in NZ (ISAE (NZ) 3000 / 3402)? Not confirmed.

[^aicpa-soc2]: AICPA — SOC 2 overview
[^bakertilly-soc2]: AICPA releases updated SOC 2 guide
[^sprinto-soc2]: SOC 2 updates timeline
[^tevora-soc2]: Tevora on the status of the Trust Services Criteria (Aug 2026)
[^csa-soc2-ai]: CSA research note — SOC 2 AI controls gap
[^asd-irap]: ASD's ACSC — Infosec Registered Assessors Program (IRAP)
