---
type: Practice
title: Reporting and remediation
description: How to write a pen test report, risk rating with CVSS 4.0, executive vs technical sections, evidence, retesting, and turning findings into remediation and detections through purple teaming.
tags: [offensive-security, reporting, cvss, remediation, purple-team]
sources:
  - id: cvss-40
    resource: https://www.first.org/cvss/v4-0/specification-document
    title: CVSS v4.0 Specification Document
    author: org:first
    last_modified: "2023-11-01T00:00:00Z"
  - id: cvss-calc
    resource: https://www.first.org/cvss/calculator/4.0
    title: CVSS v4.0 Calculator
    author: org:first
  - id: ptes-report
    resource: http://www.pentest-standard.org/index.php/Reporting
    title: PTES - Reporting
    author: org:pentest-standard
  - id: attack
    resource: https://attack.mitre.org/
    title: MITRE ATT&CK
    author: org:mitre
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2028-10-10T00:00:00Z"
lesson:
  level: foundation
  time: 45 min
  objectives:
    - Structure a pen-test report with executive and technical sections.
    - Rate a finding with CVSS 4.0 and justify the vector.
    - Turn a finding into both a remediation and a detection through purple teaming.
  practice:
    - Write a full finding (title, severity, evidence, impact, remediation) for an issue you found in a training lab.
    - Score three findings with the CVSS 4.0 calculator and explain the differences.
  check:
    - What does the executive summary need that the technical section does not?
    - Why is a retest part of the engagement, not an extra?
  next: [/practices/patching-and-vulnerability-management.md, /offensive-security/building-skills-labs.md]
---

# Summary

The report is the product. A brilliant intrusion that is written up badly changes nothing; a clear report that gets issues fixed is the whole point. The job of the report is to make a **busy executive understand the risk** and a **busy engineer able to fix it** - two different readers, two different sections. Everything rests on evidence, a defensible risk rating, and specific, actionable remediation.

# The reader split

| Section | Reader | Contains |
| --- | --- | --- |
| **Executive summary** | Leadership, risk owners | Plain-language risk picture: how exposed are we, what's the worst case, is it better or worse than last time, what are the top 3-5 things to do. No jargon, no CVSS vectors. One to two pages |
| **Attack narrative** | Everyone | The story of how the tester got from the edge to the objective. Often the most persuasive part - it makes abstract findings concrete |
| **Technical findings** | Engineers, security team | Each finding in full: description, affected assets, evidence, risk rating, remediation, references |
| **Appendices** | Technical | Scope, methodology, tools, out-of-scope items, raw output, retest results |

# Anatomy of a finding

Each technical finding should carry:

- **Title** - specific and neutral ("Broken object-level authorisation in the orders API", not "Critical hack").
- **Severity / risk rating** - CVSS 4.0 base vector plus a business-context rating (see below).
- **Affected assets** - exact URLs, hosts, endpoints, parameters.
- **Description** - what the weakness is and why it matters here.
- **Evidence** - screenshots, request/response pairs, redacted output - enough to reproduce, **not** live exploit code or raw captured personal data.
- **Impact** - what an attacker could actually achieve in *this* environment.
- **Remediation** - specific, actionable, prioritised steps, not "apply best practice".
- **References** - CWE, OWASP, vendor advisory, and the [ATT&CK](/frameworks/mitre-attack.md) technique ID so defenders can check detection.[^attack]

# Risk rating with CVSS 4.0

**CVSS** (Common Vulnerability Scoring System) from FIRST is the standard severity scale. **Version 4.0** was released on 1 November 2023 and is the current version, replacing 3.1.[^cvss-40] Key points:

- **Metric groups**: **Base** (intrinsic, constant), **Threat** (exploit maturity, changes over time), **Environmental** (your specific environment), and a new **Supplemental** group (extra context such as safety, automatable, recovery - informational, does not change the score).
- **Base metrics** now separate the vulnerable system from a **subsequent system** (replacing the 3.x "Scope" metric), and add **Attack Requirements** alongside Attack Complexity. The old 3.x score was criticised for bunching everything at "High/Critical"; 4.0 aims for finer granularity.
- **Nomenclature**: a score using only Base is **CVSS-B**; Base + Threat is **CVSS-BT**; adding Environmental is **CVSS-BTE**. Quoting a bare base score and calling it "the CVSS score" hides the context that actually matters.
- **Score bands**: 0.0 None, 0.1-3.9 Low, 4.0-6.9 Medium, 7.0-8.9 High, 9.0-10.0 Critical.

Use the official FIRST calculator and **publish the vector string**, not just the number, so the rating is reproducible.[^cvss-calc]

**Caveat for pen testing**: CVSS rates a vulnerability's technical severity, not your organisation's risk. A "medium" CVSS finding on an internet-facing crown-jewel system may be your top priority; a "critical" on an isolated lab box may not matter. Always pair CVSS with business context and, ideally, a likelihood/impact view. See [Risk management frameworks](/frameworks/risk-management-frameworks.md).

# Evidence and data handling

- Capture **enough to prove and reproduce**, no more. Redact personal data and secrets.
- Never paste working exploit code or malware into a document that will circulate widely; describe the technique and reference it.
- Store the deliverable and evidence securely and share over an encrypted channel - it is a map of how to break in. Agree retention and destruction in the RoE. See [Legal and authorisation in ANZ](/offensive-security/legal-and-authorisation-anz.md).

# Prioritisation

Give the client an order to fix in, not just a list. A simple, honest ranking considers: exposure (internet-facing?), exploitability (easy and public, or theoretical?), impact (crown jewels or a backwater?), and whether it's part of a chain. The executive summary should name the few fixes that remove the most risk.

# Retesting

A finding is not closed until it is verified fixed. The **retest** re-checks each remediated item and records: fixed, partially fixed, or still vulnerable. This closes the loop and is often a contractual deliverable. Track findings over successive tests to show whether the security posture is actually improving.

# From findings to detections: purple teaming

The highest-value outcome is not just fixing holes but **learning to see the attack next time**. Purple teaming turns each finding into a detection:

1. Red demonstrates a technique (tagged with its ATT&CK ID).
2. Blue checks their logging and alerting: did we see it? ([Logging and detection](/practices/logging-and-detection.md))
3. If not, build or tune a detection, then re-run to confirm it fires.
4. Map coverage on the ATT&CK matrix to see what's still blind.

This converts a point-in-time test into lasting defensive capability, and it is where offensive work pays the most dividends for a product company. See [MITRE ATT&CK and D3FEND](/frameworks/mitre-attack.md) (D3FEND maps attacker techniques to the defences that counter them) and [Incident response](/practices/incident-response.md).

# Relevance to physical security products

For a product company, including a vendor of access-control, alarm or building-technology products, the richest use of offensive findings is feeding them back into the product and the SDLC: a finding becomes a regression test, a new secure-by-design guardrail, and a detection shipped to customers' SOCs. See [Secure by design](/practices/secure-by-design.md), [Product security](/practices/product-security.md) and [Secure software development](/frameworks/secure-software-development.md).

# Related

- [Pen testing fundamentals](/offensive-security/pentest-fundamentals.md)
- [MITRE ATT&CK and D3FEND](/frameworks/mitre-attack.md)
- [Logging and detection](/practices/logging-and-detection.md)
- [Risk management frameworks](/frameworks/risk-management-frameworks.md)
- [Patching and vulnerability management](/practices/patching-and-vulnerability-management.md)

[^cvss-40]: CVSS v4.0 Specification Document
[^cvss-calc]: CVSS v4.0 Calculator
[^ptes-report]: PTES - Reporting
[^attack]: MITRE ATT&CK
