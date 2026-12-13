---
type: Control Set
title: CIS Critical Security Controls v8.1
description: A prioritised list of 18 controls and 153 safeguards, grouped into three Implementation Groups, that tells you what to do first.
resource: https://www.cisecurity.org/controls
tags: [controls, baseline, prioritisation, cis]
sources:
  - id: cis-v81
    resource: https://www.cisecurity.org/controls/v8-1
    title: CIS Critical Security Controls Version 8.1
    author: org:cis
    last_modified: "2024-06-24T00:00:00Z"
  - id: cis-download
    resource: https://learn.cisecurity.org/cis-controls-download
    title: CIS Controls download page (current and previous versions)
    author: org:cis
  - id: hns-cis-evolution
    resource: https://www.helpnetsecurity.com/2025/01/09/cis-security-controls-v8-1/
    title: The ongoing evolution of the CIS Critical Security Controls
    author: org:help-net-security
    last_modified: "2025-01-09T00:00:00Z"
  - id: cis-e8-map
    resource: https://www.cisecurity.org/insights/white-papers/cis-controls-v8-1-mapping-to-asd-essential-eight
    title: CIS Controls v8.1 Mapping to ASD Essential Eight
    author: org:cis
    last_modified: "2025-03-17T00:00:00Z"
  - id: ibrs-cis-e8
    resource: https://ibrs.com.au/practices/cyber-risk/leverage-the-cis-critical-security-controls-framework-to-achieve-essential-8-compliance
    title: Leverage the CIS Critical Security Controls framework to achieve Essential 8 compliance
    author: org:ibrs
  - id: ncsc-nz-cc
    resource: https://www.ncsc.govt.nz/protect-your-organisation/summary/
    title: NCSC NZ Critical Controls
    author: org:ncsc-nz
    last_modified: "2026-10-10T00:00:00Z"
generated: { by: claude-code/claude-opus-5-5, at: "2026-10-10T00:00:00Z" }
status: stable
stale_after: "2027-10-10T00:00:00Z"
lesson:
  level: foundation
  time: 45 min
  objectives:
    - Name the 18 CIS Controls and give a one-line meaning for each.
    - Explain how Implementation Groups IG1, IG2 and IG3 prioritise the 153 safeguards, and who each group is for.
    - Explain why Controls 1 and 2 come first and how CIS Benchmarks support Control 4.
    - Describe how CIS complements the Essential Eight and the NCSC NZ critical controls.
  practice:
    - Run a CIS IG1 self-assessment of your own household network (asset list, MFA everywhere, password manager, backups, auto-updates) and record each gap.
    - Read the CIS Controls v8.1 document from the CIS download page and list which safeguards in Controls 1 and 2 are IG1.
    - Map each NCSC NZ critical control to the CIS control that covers it, and note which ones sit in IG2 rather than IG1.
  check:
    - How many safeguards are in IG1, and what label did v8.1 give IG1?
    - Which NIST CSF 2.0 function did v8.1 add as a security function on relevant safeguards?
    - Why is Control 16 not enough on its own for a product team, and what should they use instead?
  next: ["/frameworks/framework-comparison.md", "/new-zealand/ncsc-critical-controls.md", "/australia/essential-eight.md"]
---

# Summary

The CIS Critical Security Controls (the "CIS Controls", once called the SANS Top 20) are a **prescriptive, prioritised** list of defensive actions, built by practitioners from real attack data. Where [NIST CSF](/frameworks/nist-csf-2.md) tells you what outcomes to aim for, CIS tells you which specific things to do, in what order.

The current version is **v8.1**, released in June 2024 as an iterative update to v8 (2021).[^cis-v81][^cis-download] As at October 2026 I found no sign of a v9; CIS still presents v8.1 as current, with v8.0 and v7.1 as previous versions. CIS has kept publishing supporting material on v8.1 through 2026 (posters, translations, mappings).[^cis-download]

What changed in v8.1:[^cis-v81][^hns-cis-evolution]

- Mapped to NIST CSF 2.0, adding **Govern** as a "security function" on relevant safeguards.
- Revised asset classes and clarified some safeguard wording.
- Same 18 controls and 153 safeguards; Implementation Groups unchanged.
- IG1 formally labelled **"essential cyber hygiene"**.

# Key points

## The 18 controls

| # | Control | One-line meaning |
| --- | --- | --- |
| 1 | Inventory and Control of Enterprise Assets | Know every device |
| 2 | Inventory and Control of Software Assets | Know every piece of software; block what is not allowed |
| 3 | Data Protection | Know where sensitive data is; protect and dispose of it |
| 4 | Secure Configuration of Enterprise Assets and Software | Hardened baselines |
| 5 | Account Management | Inventory and lifecycle of accounts |
| 6 | Access Control Management | MFA, least privilege, revoke access promptly |
| 7 | Continuous Vulnerability Management | Scan and patch |
| 8 | Audit Log Management | Collect, keep and review logs |
| 9 | Email and Web Browser Protections | Filter and harden the main entry points |
| 10 | Malware Defenses | Anti-malware, block autorun |
| 11 | Data Recovery | Backups, tested, some offline |
| 12 | Network Infrastructure Management | Keep network gear up to date and securely designed |
| 13 | Network Monitoring and Defense | Detect on the network |
| 14 | Security Awareness and Skills Training | Train people |
| 15 | Service Provider Management | Manage supplier risk |
| 16 | Application Software Security | Secure development and testing |
| 17 | Incident Response Management | Plan, roles, exercises |
| 18 | Penetration Testing | Test your defences |

## Implementation Groups (IGs)

IGs are the prioritisation layer. Each safeguard belongs to the lowest IG that should do it, and higher IGs include everything below.

| IG | Who it is for | Safeguards (cumulative) |
| --- | --- | --- |
| **IG1** | Small/medium organisations with limited IT and security skill; "essential cyber hygiene" and the minimum for everyone | 56[^hns-cis-evolution] |
| **IG2** | Organisations with IT staff, multiple departments, some regulatory exposure | 130 (IG1 + 74) |
| **IG3** | Organisations with security specialists, sensitive data, likely targeted attacks | 153 (all) |

(The IG2/IG3 counts are the long-standing v8 figures, which v8.1 did not change.[^cis-v81])

## Supporting ecosystem

- **CIS Benchmarks**: detailed hardening guides per product (Windows, Linux, AWS, M365, Kubernetes, etc.). Control 4 points to them.
- **CIS-CAT**: assessment tool for benchmarks.
- **CIS Controls Assessment Specification** and **CIS CSAT**: self-assessment tooling.
- **CIS Risk Assessment Method (RAM)**: a lightweight risk method designed around the Controls.
- **Mappings**: official mappings to NIST CSF 2.0, ISO 27001, NIST 800-53, PCI DSS and the ASD Essential Eight, among others.[^cis-e8-map]

# What it means in NZ/AU

- **Australia**: CIS published an official **v8.1 to ASD Essential Eight mapping** in March 2025.[^cis-e8-map] Practitioners argue the two work best together: CIS asset inventory (Controls 1–2) is the groundwork for knowing where MFA, patching and backups apply, and CIS covers areas the [Essential Eight](/australia/essential-eight.md) leaves out such as awareness training, incident response and logging.[^ibrs-cis-e8]
- **New Zealand**: the NCSC's [critical controls](/new-zealand/ncsc-critical-controls.md) are a top-10 list reviewed each year against the incidents NCSC sees.[^ncsc-nz-cc] Every one of them sits inside CIS IG1/IG2 (patching, MFA, password managers, centralised logging, awareness, asset lifecycle, backups, application control, least privilege, network segmentation), so CIS is a natural "next step" for NZ organisations that have done the NCSC list.
- Many NZ/AU MSPs and cyber insurers use CIS IG1 as their baseline questionnaire.

# How to apply it

1. **Start with IG1.** 56 safeguards is achievable. Use the free CIS Controls Navigator or the spreadsheet to track each one.
2. **Do Controls 1 and 2 first.** Almost everything else depends on knowing what you own.
3. **Pair it with Benchmarks.** For Control 4, pick the CIS Benchmark for your OS or cloud and apply Level 1.
4. **Map upward.** Use the official mappings to show a board how IG1 progress improves your NIST CSF profile or Essential Eight maturity.
5. **Practise at home.** Run IG1 against your own household network (asset list, MFA everywhere, password manager, backups, auto-updates). It is a good way to learn the controls.

For product teams: Control 16 (Application Software Security) is thin compared with [secure software development](/frameworks/secure-software-development.md) frameworks or [IEC 62443-4-1](/frameworks/iec-62443.md). Use CIS for your corporate environment and those for the product.

# Related

- [Framework comparison](/frameworks/framework-comparison.md)
- [NIST CSF 2.0](/frameworks/nist-csf-2.md)
- [Essential Eight](/australia/essential-eight.md)
- [NCSC NZ critical controls](/new-zealand/ncsc-critical-controls.md)
- [Identity and MFA](/practices/identity-and-mfa.md)
- [Logging and detection](/practices/logging-and-detection.md)

# Open questions

- Will CIS release a v9, and will it add AI or OT-specific safeguards? Nothing announced as at October 2026.
- I could not read the CIS-to-Essential-Eight mapping PDF itself; worth downloading to see which safeguards map to each strategy and maturity level.

[^cis-v81]: CIS Critical Security Controls Version 8.1
[^cis-download]: CIS Controls download page (current and previous versions)
[^hns-cis-evolution]: The ongoing evolution of the CIS Critical Security Controls
[^cis-e8-map]: CIS Controls v8.1 Mapping to ASD Essential Eight
[^ibrs-cis-e8]: Leverage the CIS Critical Security Controls framework to achieve Essential 8 compliance
[^ncsc-nz-cc]: NCSC NZ Critical Controls
