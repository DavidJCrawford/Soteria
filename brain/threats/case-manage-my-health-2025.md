---
type: Incident Case Study
title: Manage My Health patient portal breach (2025)
description: The December 2025 theft of health documents on about 100,000 New Zealanders (91% in Northland) from the Manage My Health patient portal using infostealer-harvested credentials - one of NZ's most serious cyber incidents, with Privacy Commissioner compliance notices issued to both the vendor and Health NZ in September 2026.
tags: [case-study, new-zealand, health, data-breach, extortion, infostealer, mfa, third-party, privacy]
sources:
  - id: ncsc-ctr-2026
    resource: https://www.ncsc.govt.nz/assets/insights/Documents/NCSC-CyberReport_2026-RGB-18092026.pdf
    title: NCSC Cyber Threat Report 2026 (Case study 3 - Manage My Health)
    author: org:ncsc-nz
    last_modified: "2026-09-18T00:00:00Z"
  - id: opc-mmh-statement
    resource: https://www.privacy.org.nz/tuhono-connect/statements-media-releases/statement-on-manage-my-health-cyber-incident/
    title: Updated statement on Manage My Health cyber incident
    author: org:office-of-the-privacy-commissioner-nz
    last_modified: "2026-01-28T00:00:00Z"
  - id: opc-mmh-phase1
    resource: https://www.privacy.org.nz/tuhono-connect/statements-media-releases/privacy-commissioner-finds-manage-my-health-and-health-nz-breached-privacy-act/
    title: Privacy Commissioner finds Manage My Health and Health NZ breached Privacy Act
    author: org:office-of-the-privacy-commissioner-nz
    last_modified: "2026-05-27T00:00:00Z"
  - id: opc-mmh-notices
    resource: https://www.privacy.org.nz/tuhono-connect/statements-media-releases/privacy-commissioner-issues-compliance-notices-to-manage-my-health-and-health-nz/
    title: Privacy Commissioner issues Compliance Notices to Manage My Health and Health NZ
    author: org:office-of-the-privacy-commissioner-nz
    last_modified: "2026-09-23T00:00:00Z"
  - id: wiki-mmh
    resource: https://en.wikipedia.org/wiki/ManageMyHealth_data_breach
    title: ManageMyHealth data breach (Wikipedia)
    author: org:wikipedia
    last_modified: "2026-06-22T00:00:00Z"
  - id: nzhc-mmh
    resource: https://www.courtsofnz.govt.nz/assets/cases/2026/2026-NZHC-2.pdf
    title: Manage My Health Ltd v Unknown Defendants [2026] NZHC 2
    author: org:high-court-of-new-zealand
    last_modified: "2026-01-06T00:00:00Z"
  - id: ncsc-q1-2026-dataloss
    resource: https://www.ncsc.govt.nz/insights-and-research/insights-reports/quarter-one-cyber-security-insights-2/case-study-lessons-learned-from-data-loss-incidents/
    title: "Case study: Lessons learned from data loss incidents"
    author: org:ncsc-nz
generated: { by: claude-code/claude-opus-5-5, at: "2026-10-10T00:00:00Z" }
status: stable
stale_after: "2027-04-10T00:00:00Z"
lesson:
  level: foundation
  time: 40 min
  objectives:
    - Trace the chain from Lumma Stealer credentials to bulk download of health documents on about 100,000 New Zealanders.
    - Map the initial access to ATT&CK T1078 Valid Accounts and explain why optional MFA did not help.
    - "Name the controls that would have broken the chain: mandatory MFA, object-level authorisation and bulk-access alerting."
    - Explain why Health NZ, not just the vendor, received a compliance notice.
  practice:
    - On a purpose-built lab (OWASP Juice Shop or PortSwigger), test whether user A can fetch user B's document by changing an ID, and write up the result.
    - Build an incident timeline from late December 2025 to the September 2026 compliance notices.
    - "Write a lessons-learned memo for a data owner sending patient data through a vendor portal: what independent checks should come first?"
  check:
    - Why were about 91% of affected patients in Northland?
    - Which three of the seven ineffective protections had MMH improved by September 2026?
    - What two system-level changes did the Privacy Commissioner recommend?
  next: ["/practices/identity-and-mfa.md", "/practices/third-party-risk.md", "/new-zealand/privacy-act-2020.md"]
---

# Summary

In late December 2025 a cybercriminal logged in to the **Manage My Health (MMH)** patient portal (about 1.8 million registered users[^wiki-mmh]) with a valid user's username and password that had been stolen by the **Lumma Stealer** infostealer. From there they exploited flaws in a document storage component to download sensitive health documents on **more than 99,000** New Zealanders.[^ncsc-ctr-2026] About 91% of affected patients were in Northland, many likely Māori, because of a Northland-only arrangement to deliver hospital discharge information through the portal.[^opc-mmh-phase1]

The Ministry of Health's reviews found the breach "largely preventable" and the attack "neither technically sophisticated, nor particularly uncommon".[^ncsc-ctr-2026] The Privacy Commissioner found both MMH and Health NZ breached the Health Information Privacy Code and issued compliance notices to both.[^opc-mmh-phase1][^opc-mmh-notices]

# Timeline

| Date | Event |
| --- | --- |
| Late Dec 2025 | Attacker accesses the portal with stolen credentials and exfiltrates documents[^ncsc-ctr-2026] |
| 30 Dec 2025 | MMH learns of the access when a partner organisation alerts it; Police, the Privacy Commissioner and Health NZ notified[^wiki-mmh] |
| 1 Jan 2026 | MMH formally notifies the Privacy Commissioner; says 6-7% of about 1.8 million registered users may be affected[^opc-mmh-statement][^wiki-mmh] |
| Early Jan 2026 | Actor using the alias "Kazu" claims responsibility and reportedly demands US$60,000, threatening publication[^wiki-mmh] |
| 5 Jan 2026 | Health Minister Simeon Brown commissions a Ministry of Health review[^wiki-mmh] |
| 6 Jan 2026 | High Court grants interim injunctions against unknown defendants and third parties to stop publication and require deletion[^nzhc-mmh][^wiki-mmh] |
| 21 Jan 2026 | Privacy Commissioner Michael Webster announces an inquiry under s 17(1)(i) of the Privacy Act; terms of reference published 28 Jan[^opc-mmh-statement] |
| 27 May 2026 | Phase 1 inquiry report: MMH and Health NZ breached Rule 5 of the Health Information Privacy Code[^opc-mmh-phase1] |
| 23 Sep 2026 | Compliance notices issued to both. Health NZ must comply by 29 January 2027; MMH by 31 August 2027[^opc-mmh-notices] |

Early estimates ranged up to 120,000-127,000 patients and 400,000+ documents; the NCSC and Privacy Commissioner later used "more than 99,000" and "nearly 100,000".[^wiki-mmh][^ncsc-ctr-2026][^opc-mmh-phase1]

# Root cause and initial access

- **Initial access:** valid credentials stolen by Lumma Stealer malware in a separate incident.[^ncsc-ctr-2026]
- **MFA was available but not mandatory** for all users, and other user access controls were not implemented.[^ncsc-ctr-2026]
- **Application flaws** in a portal component let the attacker reach patient information beyond what that user should see.[^ncsc-ctr-2026]
- **No detection of bulk access:** MMH lacked systems to spot large amounts of information being accessed so it could interrupt the attacker.[^opc-mmh-phase1]
- The Commissioner also questioned MMH's overall security design and risk management.[^opc-mmh-phase1]
- **Health NZ's part:** its Northland project sent hospital discharge information to patients via MMH without specialist privacy and security people on the team, relying on MMH's own assurances rather than independent checks.[^opc-mmh-phase1]

The Commissioner identified seven areas where protections were ineffective; MMH has since improved three: **effectiveness of MFA controls, restricting user access to information, and controlling unauthorised external access**.[^opc-mmh-notices]

# Impact

- Specialist referrals, discharge summaries, lab results, imaging reports and clinical letters.[^wiki-mmh]
- Concentrated harm in Northland and among Māori patients.[^opc-mmh-phase1]
- NCSC counted it among the four C2 "highly significant" incidents of 2025/26, the first cybercrime incidents at that level in five years.[^ncsc-ctr-2026]

# Regulatory and legal aftermath

- **Compliance notices** are the Privacy Commissioner's strongest tool under the [Privacy Act 2020](/new-zealand/privacy-act-2020.md); NZ has no civil penalty regime for breaches like this.[^opc-mmh-phase1]
- The Commissioner recommended:[^opc-mmh-phase1]
  - the Ministry of Health set up central verification that patient portals meet health sector security standards, since individual GP practices can't each test them;
  - the Privacy Act be amended so **third-party providers that fail to keep reasonable safeguards can be held liable** even when processing data for another agency.
- High Court injunctions restrict access to the stolen data.[^nzhc-mmh]

# Lessons

1. **Mandatory MFA for every user of a system holding sensitive data**, customers included. See [Identity and MFA](/practices/identity-and-mfa.md).
2. **Infostealers are now the main supplier of initial access** in NZ data-loss cases.[^ncsc-q1-2026-dataloss] Assume some of your users' passwords are already for sale.
3. **Test object-level authorisation** in portals (can user A fetch user B's document by changing an ID?).
4. **Alert on bulk downloads.** See [Logging and detection](/practices/logging-and-detection.md).
5. **The data owner can't outsource accountability.** Health NZ was found in breach for not checking its vendor before sending data. See [Third-party risk](/practices/third-party-risk.md).

# Related

- [NZ third-party platforms 2026](/threats/case-nz-third-party-platforms-2026.md)
- [Medibank 2022](/threats/case-medibank-2022.md) (same infostealer-to-crown-jewels chain)
- [NCSC NZ Cyber Threat Report](/threats/ncsc-nz-threat-report.md)
- [Lessons from ANZ incidents](/threats/lessons-from-anz-incidents.md)

# Open questions

- Phase 2 of the Privacy Commissioner's inquiry (scope and timing not confirmed here).
- Whether the government will act on the third-party liability recommendation.
- Whether any class action or representative complaint has been filed.

[^ncsc-ctr-2026]: NCSC Cyber Threat Report 2026 (Case study 3 - Manage My Health)
[^opc-mmh-statement]: Updated statement on Manage My Health cyber incident
[^opc-mmh-phase1]: Privacy Commissioner finds Manage My Health and Health NZ breached Privacy Act
[^opc-mmh-notices]: Privacy Commissioner issues Compliance Notices to Manage My Health and Health NZ
[^wiki-mmh]: ManageMyHealth data breach (Wikipedia)
[^nzhc-mmh]: Manage My Health Ltd v Unknown Defendants [2026] NZHC 2
[^ncsc-q1-2026-dataloss]: Case study: Lessons learned from data loss incidents
