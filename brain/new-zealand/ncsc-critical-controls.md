---
type: Control Set
title: NCSC NZ Critical Controls
description: The NCSC's annually reviewed top ten controls (inherited from CERT NZ) that would prevent, detect or contain most attacks seen in New Zealand, mapped to the Essential Eight and CIS Controls.
resource: https://www.ncsc.govt.nz/protect-your-organisation/summary/
tags: [new-zealand, controls, baseline, essential-eight, cis]
sources:
  - id: ncsc-cc
    resource: https://www.ncsc.govt.nz/protect-your-organisation/summary/
    title: NCSC - Critical Controls
    author: org:ncsc-nz
  - id: sixclicks-cc
    resource: https://marketplace.6clicks.com/c/cert-new-zealand-top-ten-critical-controls
    title: CERT NZ Top 10 Critical Controls (6clicks catalogue)
    author: org:6clicks
  - id: ncsc-ira-2025
    resource: https://www.ncsc.govt.nz/insights-and-research/cyber-threat-reports/cyber-threat-report-2025/incident-reporting-analysis/
    title: Cyber Threat Report 2025 - Incident reporting analysis
    author: org:ncsc-nz
  - id: nzism-v39
    resource: https://www.ncsc.govt.nz/news/nzism-v3-9-release/
    title: NZISM v3.9 Release
    author: org:ncsc-nz
    last_modified: "2025-05-09T00:00:00Z"
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-10-10T00:00:00Z"
lesson:
  level: foundation
  time: 30 min
  objectives:
    - List the ten current NCSC Critical Controls.
    - Explain how the list is chosen and refreshed, and how it differs from the Essential Eight (advisory, no maturity model, broader).
    - Identify which controls the Essential Eight lacks and which Essential Eight strategies this list lacks.
    - Pose the product-security question for each control that a product manager should be able to answer.
  practice:
    - Score your own home or small-business setup against the ten controls as "not started / partial / done", then list the three fixes the note says to do first.
    - Compare the Critical Controls with the Essential Eight by redrawing the mapping table from memory, then checking it against the note.
    - "Draft answers to the nine product questions for one product you know well."
  check:
    - Why does the list include password managers and network segmentation when the Essential Eight does not?
    - What does "MFA and verification" cover beyond login MFA?
    - Is the list mandatory for private organisations? What do government agencies follow instead?
  next: ["/australia/essential-eight.md", "/frameworks/cis-controls.md", "/new-zealand/nzism.md"]
---

# Summary

The Critical Controls are the NCSC's answer to "where should I spend my limited time and money first?". CERT NZ started the list, and the NCSC kept it after the merger. The controls are chosen from incident reports and international threat feeds, are reviewed every year against the incidents seen that year, and are claimed to prevent, detect or contain most of the attacks the NCSC sees when they are implemented properly.[^ncsc-cc] Controls that drop out of the top ten are archived in the guidance section rather than deleted.[^ncsc-cc]

It is New Zealand's closest equivalent to Australia's [Essential Eight](/australia/essential-eight.md), but it is advisory, has no maturity model, and is broader (it includes logging, awareness, asset management and segmentation).

# The current list

As shown on ncsc.govt.nz in October 2026. The page carries no year or version number, so treat this as "the list as at October 2026".[^ncsc-cc]

| # | Control | Essential Eight | CIS Controls v8.1 |
| --- | --- | --- | --- |
| 1 | Patch your software and systems | Patch applications; Patch operating systems | 7 Continuous Vulnerability Management |
| 2 | Implement multi-factor authentication and verification | Multi-factor authentication | 6 Access Control Management (6.3-6.5) |
| 3 | Provide and use a password manager | No direct equivalent | 5 Account Management (5.2) |
| 4 | Centralised logging | No direct strategy (logging appears inside higher maturity levels of several strategies) | 8 Audit Log Management |
| 5 | Build security awareness in your organisation | Not covered | 14 Security Awareness and Skills Training |
| 6 | Asset lifecycle management | Partly, via removal of unsupported applications and operating systems in the patching strategies | 1 Inventory of Enterprise Assets; 2 Inventory of Software Assets |
| 7 | Implement and test backups | Regular backups | 11 Data Recovery |
| 8 | Implement application control | Application control | 2 Inventory and Control of Software Assets (2.5-2.7) |
| 9 | Enforce the principle of least privilege | Restrict administrative privileges | 5 Account Management (5.4); 6 Access Control Management (6.8) |
| 10 | Implement network segmentation and separation | Not covered | 12 Network Infrastructure Management; 13 Network Monitoring and Defense |

The mapping columns are my own analysis, not NCSC material. Check the specific safeguards in [CIS Controls](/frameworks/cis-controls.md) before relying on a single number.

## What the Essential Eight has that this list does not

- **Configure Microsoft Office macro settings.** An older version of the CERT NZ list, as catalogued by a third party, included secure macro configuration.[^sixclicks-cc] It is not in the current top ten, which suggests it moved to the archive at an annual review. I could not confirm when.
- **User application hardening** (browser and Office hardening).

## What this list has that the Essential Eight does not

Password managers, centralised logging, security awareness, asset lifecycle management and network segmentation. These reflect what NZ incident data shows: most reports are scams, phishing and credential harvesting, then unauthorised access.[^ncsc-ira-2025]

# Key points

- **Evidence-based and refreshed yearly.** The list is tied to NZ incident data, so it tracks what is actually hurting NZ organisations.[^ncsc-cc]
- **Advisory, not mandatory.** No law requires private organisations to implement it. Government agencies have parallel mandatory controls in the [NZISM](/new-zealand/nzism.md), which in v3.9 moved towards phishing-resistant MFA and passwordless authentication.[^nzism-v39]
- **Each control has its own page** on ncsc.govt.nz with plain-language "how to" guidance for both small and large organisations.[^ncsc-cc]
- **"MFA and verification"** is deliberately broader than login MFA. It covers verifying payment changes and unusual requests, which matters for business email compromise and invoice fraud.

# Relevance to physical security products

Two angles: the vendor as an organisation, and its products in customers' hands.

**As an organisation** the list is a sensible NZ baseline to self-assess against, alongside the Essential Eight for any Australian operations.

**As a product company**, customers who follow the list will ask whether a vendor's products help or hinder them. Questions a product manager should be able to answer for each product:

| Control | Product question |
| --- | --- |
| Patching | How quickly does the vendor ship security fixes, how do customers learn about them, and can controllers and servers be updated without long outages? |
| MFA | Does the management software support MFA or SSO for operators? Phishing-resistant options? |
| Password manager | Does the product avoid fixed or shared default credentials that push people to write passwords down? |
| Centralised logging | Can security and audit events be exported to a customer's SIEM in a standard format? |
| Asset lifecycle | Does the vendor publish end-of-life dates for hardware and firmware so customers can plan replacement? |
| Backups | Is there a documented, testable backup and restore process for the system configuration and database? |
| Application control | Does the server software work under application allow-listing? Is it signed? |
| Least privilege | Are there granular operator roles, and does the service run without local admin rights? |
| Segmentation | Does the vendor publish network architecture guidance for isolating controllers and field devices? |

See [product security](/practices/product-security.md) and [identity and MFA](/practices/identity-and-mfa.md).

# How to apply it

1. Score yourself against each of the ten as "not started / partial / done". Be honest about partial.
2. Fix patching, MFA and backups first. They cover the most common NZ incident types.
3. Use the NCSC guidance page for each control as the implementation brief.
4. If you also operate in Australia, assess against the Essential Eight maturity model at the same time. The overlap is large and the table above shows where the gaps are.
5. Re-check the list each year after the NCSC review, because items move in and out.

# Related

- [Essential Eight](/australia/essential-eight.md)
- [CIS Controls](/frameworks/cis-controls.md)
- [NIST CSF 2.0](/frameworks/nist-csf-2.md)
- [NCSC NZ](/new-zealand/ncsc-nz.md)
- [NZISM](/new-zealand/nzism.md)
- [Identity and MFA](/practices/identity-and-mfa.md)

# Open questions

- When did the list last change, and what moved out? The NCSC page has no change history.
- Will the NCSC publish a maturity model, or an endorsed framework list, for the proposed [critical infrastructure regime](/new-zealand/critical-infrastructure-nz.md)?

[^ncsc-cc]: NCSC - Critical Controls page, viewed October 2026
[^sixclicks-cc]: 6clicks catalogue of the CERT NZ Top 10 Critical Controls (third-party, older version)
[^ncsc-ira-2025]: NCSC Cyber Threat Report 2025, incident reporting analysis
[^nzism-v39]: NCSC - NZISM v3.9 Release, 9 May 2025
