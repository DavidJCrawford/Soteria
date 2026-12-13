---
type: Incident Case Study
title: Qantas contact centre data breach (2025)
description: The mid-2025 theft of 5.7 million Qantas customer records from a third-party customer service platform after social engineering of an offshore contact centre, part of the Scattered Spider / ShinyHunters campaign against Salesforce customers, and the OAIC's July 2026 decision not to investigate.
tags: [case-study, australia, new-zealand, aviation, social-engineering, vishing, saas, third-party, scattered-spider]
sources:
  - id: qantas-site
    resource: https://www.qantas.com/au/en/support/information-for-customers-on-cyber-incident.html
    title: Information for customers on cyber incident (Qantas; last update 12 October 2025)
    author: org:qantas
    last_modified: "2025-10-12T00:00:00Z"
  - id: abc-qantas-numbers
    resource: https://www.abc.net.au/news/2025-07-09/qantas-confirms-number-of-customers-impacted-in-cyber-attack/105510654
    title: Qantas confirms 5.7 million customers were impacted in cyber attack (ABC News)
    author: org:abc-news
    last_modified: "2025-07-09T00:00:00Z"
  - id: abc-qantas-leak
    resource: https://www.abc.net.au/news/2025-10-11/hackers-release-qantas-customers-data-on-dark-web/105881266
    title: Hackers release Qantas customers' data on dark web (ABC News)
    author: org:abc-news
    last_modified: "2025-10-11T00:00:00Z"
  - id: abc-scattered-spider
    resource: https://www.abc.net.au/news/2025-07-02/who-are-scattered-spider-hackers-qantas-data-breach/105485674
    title: Who are Scattered Spider? (ABC News)
    author: org:abc-news
    last_modified: "2025-07-02T00:00:00Z"
  - id: oaic-qantas
    resource: https://www.oaic.gov.au/news/media-centre/privacy-commissioner-completes-preliminary-inquiries-into-qantas-2025-data-incident
    title: Privacy Commissioner completes preliminary inquiries into Qantas 2025 data incident
    author: org:oaic
    last_modified: "2026-07-16T00:00:00Z"
  - id: ncsc-ctr-2026
    resource: https://www.ncsc.govt.nz/assets/insights/Documents/NCSC-CyberReport_2026-RGB-18092026.pdf
    title: NCSC Cyber Threat Report 2026 (Case study 7 - Qantas)
    author: org:ncsc-nz
    last_modified: "2026-09-18T00:00:00Z"
  - id: wiki-scattered-spider
    resource: https://en.wikipedia.org/wiki/Scattered_Spider
    title: Scattered Spider (Wikipedia)
    author: org:wikipedia
    last_modified: "2026-09-23T00:00:00Z"
generated: { by: claude-code/claude-opus-5-5, at: "2026-10-10T00:00:00Z" }
status: stable
stale_after: "2027-04-10T00:00:00Z"
lesson:
  level: foundation
  time: 35 min
  objectives:
    - Explain how social engineering of an offshore contact centre led to theft of 5.7 million customer records from a third-party platform.
    - Describe the Scattered Spider / ShinyHunters pattern of talking staff into authorising a malicious connected app.
    - "Name the controls that would have limited the breach: help-desk identity checks, SaaS integration allowlisting and data segmentation."
    - Explain why the OAIC decided not to investigate.
  practice:
    - Write a help-desk identity verification script for requests to install software, reset credentials or grant access.
    - Draft an incident timeline from 30 June 2025 to the OAIC's 16 July 2026 decision.
    - Write a lessons-learned memo on documenting supplier assurance so you can show "reasonable steps".
  check:
    - What three groups of customers were affected, and what data did each lose?
    - What did NCSC say may have reduced the extent of the breach?
    - What evidence did the OAIC cite when declining to investigate?
  next: ["/practices/third-party-risk.md", "/practices/security-awareness-and-culture.md", "/threats/scams-and-bec.md"]
---

# Summary

On 30 June 2025 Qantas detected unusual activity on a **third-party platform used by one of its airline contact centres**.[^qantas-site] Attackers had socially engineered staff at an overseas contact centre provider and taken customer service records covering **5.7 million customers**.[^abc-qantas-numbers][^oaic-qantas] The data was published on the dark web on 11 October 2025 by the "Scattered Lapsus$ Hunters" collective as part of an extortion campaign against dozens of Salesforce customers worldwide.[^abc-qantas-leak]

The case matters because Qantas had done many of the "right" things (supplier audits, training, data destruction processes) and the breach still happened. In July 2026 the OAIC decided not to investigate further.[^oaic-qantas]

# Timeline

| Date | Event |
| --- | --- |
| Mon 30 Jun 2025 | Unusual activity detected on a third-party platform used by a Qantas contact centre; contained[^qantas-site] |
| 2 Jul 2025 | Qantas discloses; about 6 million customers' service records were on the platform. Media link it to Scattered Spider[^abc-scattered-spider] |
| 9 Jul 2025 | Qantas confirms 5.7 million unique customers; contact received from someone claiming to be the criminal[^abc-qantas-numbers] |
| 2025 (date not confirmed; reported as July) | NSW Supreme Court injunction obtained against access, use or publication of the data[^qantas-site] |
| Early Oct 2025 | Scattered Lapsus$ Hunters threaten to leak data from about 40 Salesforce customers; FBI seizes their site less than 24 hours before deadline; a new site appears[^abc-qantas-leak] |
| 11 Oct 2025 | Qantas data released on the dark web after the 3pm AEDT deadline passes[^abc-qantas-leak] |
| 16 Jul 2026 | OAIC completes preliminary inquiries; no investigation[^oaic-qantas] |

# Root cause and initial access

- **Social engineering of an overseas contact centre operated by a third party** that Qantas contracted.[^oaic-qantas]
- NCSC NZ's case study describes AI-enabled voice phishing that manipulated call centre staff into installing software for a third-party application that had been modified to exfiltrate data. Once that integration was in place it gave access to sensitive information. NCSC says more rigorous access control and data segmentation may have reduced the extent of the breach.[^ncsc-ctr-2026]
- This matches public reporting on the wider 2025 campaign against Salesforce customers (industry threat intelligence; not separately sourced here): attackers phone help desks or users posing as IT support and talk them into authorising a malicious connected app, then bulk-export CRM data. Salesforce said its platform itself was not compromised and that it would not pay extortion demands.[^abc-qantas-leak]
- The group: Scattered Spider, an English-speaking, mostly young crew known for SIM swaps, MFA fatigue and help-desk impersonation, which in 2025 operated alongside ShinyHunters and Lapsus$ under the "Scattered Lapsus$ Hunters" banner.[^abc-scattered-spider][^wiki-scattered-spider]

# What was taken

| Group | Customers | Data |
| --- | --- | --- |
| Name and email only | 1.2 million | Name, email |
| Frequent flyer details | 2.8 million | Name, email, frequent flyer number; a subset also tier, points balance and status credits |
| Additional detail | 1.7 million | Address, date of birth, phone number, gender, meal preferences |

Source: Qantas via ABC.[^abc-qantas-numbers] No credit cards, passports, passwords, PINs or login details; Frequent Flyer accounts have MFA by default.[^qantas-site][^abc-qantas-numbers]

# Regulatory and legal aftermath

- **Notifications:** OAIC, ASD's ACSC, the National Cyber Security Coordinator, the AFP, and the NZ Privacy Commissioner among other overseas regulators.[^qantas-site]
- **Injunction:** ongoing NSW Supreme Court injunction against anyone accessing, viewing, publishing or using the data.[^qantas-site]
- **OAIC (16 July 2026):** after almost a year of preliminary inquiries, the Commissioner found no evidence of omissions or failings in how Qantas protected personal information or ensured its contact centre provider complied with the Privacy Act, so the threshold for investigation was not met. The OAIC noted Qantas had audited the provider, trained agents in cyber and data protection, and had processes to destroy or de-identify data.[^oaic-qantas]
- **Class action:** filed by Maurice Blackburn (status not verified).
- Qantas also reduced executive short-term bonuses in response (reported; not re-verified here).

# Lessons

1. **Call centres and help desks are your perimeter.** NCSC: "Vendors are part of your attack surface."[^ncsc-ctr-2026] Script and enforce identity checks for any request to install software, reset credentials or grant access.
2. **Lock down SaaS integrations.** Restrict who can authorise connected apps and OAuth grants, allowlist them, and alert on new ones and on bulk exports. See [Third-party risk](/practices/third-party-risk.md).
3. **Segment customer data by need.** A contact centre agent doesn't need bulk export of millions of profiles.[^ncsc-ctr-2026]
4. **"Reasonable steps" can protect you legally even when the breach happens.** The OAIC's decision shows documented supplier assurance matters.[^oaic-qantas]
5. **Prepare for the post-breach scam wave**; Qantas published guidance on spotting fake Qantas emails and calls.[^qantas-site] See [Scams and BEC](/threats/scams-and-bec.md).

# Related

- [AI-enabled threats](/threats/ai-enabled-threats.md)
- [Edge and supply chain attacks](/threats/edge-and-supply-chain-attacks.md)
- [Ransomware and extortion](/threats/ransomware-and-extortion.md)

# Open questions

- Status of the Maurice Blackburn class action.
- Confirm executive pay consequences from Qantas's FY25 annual report.
- Whether the contact centre was in the Philippines (speculated in media; not confirmed).

[^qantas-site]: Information for customers on cyber incident (Qantas)
[^abc-qantas-numbers]: Qantas confirms 5.7 million customers were impacted in cyber attack (ABC News)
[^abc-qantas-leak]: Hackers release Qantas customers' data on dark web (ABC News)
[^abc-scattered-spider]: Who are Scattered Spider? (ABC News)
[^oaic-qantas]: Privacy Commissioner completes preliminary inquiries into Qantas 2025 data incident
[^ncsc-ctr-2026]: NCSC Cyber Threat Report 2026 (Case study 7 - Qantas)
[^wiki-scattered-spider]: Scattered Spider (Wikipedia)
