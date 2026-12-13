---
type: Threat Report
title: NCSC NZ Cyber Threat Report 2026 and quarterly insights
description: New Zealand's National Cyber Security Centre annual threat report for 2025/26 (five key judgements, incident numbers) plus the latest quarterly Cyber Security Insights, with year-on-year trend.
resource: https://www.ncsc.govt.nz/insights-and-research/cyber-threat-reports/cyber-threat-report-2026/
tags: [threat-landscape, new-zealand, ncsc-nz, statistics, ai, supply-chain, social-engineering]
sources:
  - id: ncsc-ctr-2026
    resource: https://www.ncsc.govt.nz/assets/insights/Documents/NCSC-CyberReport_2026-RGB-18092026.pdf
    title: NCSC Cyber Threat Report 2026 (covering 1 July 2025 - 30 June 2026)
    author: org:ncsc-nz
    last_modified: "2026-09-18T00:00:00Z"
  - id: ncsc-ctr-2025
    resource: https://www.ncsc.govt.nz/insights-and-research/cyber-threat-reports/cyber-threat-report-2025/incident-reporting-analysis/
    title: NCSC Cyber Threat Report 2025 - Incident reporting analysis (1 July 2024 - 30 June 2025)
    author: org:ncsc-nz
  - id: ncsc-q1-2026
    resource: https://www.ncsc.govt.nz/insights-and-research/insights-reports/quarter-one-cyber-security-insights-2/
    title: Quarter One Cyber Security Insights 2026
    author: org:ncsc-nz
  - id: ncsc-q2-2026
    resource: https://www.ncsc.govt.nz/insights-and-research/insights-reports/quarter-two-cyber-security-insights-2026/
    title: Quarter Two Cyber Security Insights 2026
    author: org:ncsc-nz
  - id: ncsc-q1-2026-dataloss
    resource: https://www.ncsc.govt.nz/insights-and-research/insights-reports/quarter-one-cyber-security-insights-2/case-study-lessons-learned-from-data-loss-incidents/
    title: "Case study: Lessons learned from data loss incidents"
    author: org:ncsc-nz
  - id: ncsc-consumer-2025
    resource: https://www.ncsc.govt.nz/news/research-indicates-online-threats-cost-new-zealanders-1-6-billion-in-2024/
    title: Research indicates online threats cost New Zealanders $1.6 billion in 2024
    author: org:ncsc-nz
generated: { by: claude-code/claude-opus-5-5, at: "2026-10-10T00:00:00Z" }
status: stable
stale_after: "2027-04-10T00:00:00Z"
lesson:
  level: foundation
  time: 30 min
  objectives:
    - State NCSC NZ's five key judgements for 2026.
    - Explain why total reports fell while national-significance incidents rose.
    - Describe the common thread NCSC found across NZ data-loss incidents and its three fixes.
  practice:
    - Turn NCSC's data-loss questions into a one-page checklist and use it to interview an imaginary MSP.
    - Build a two-column comparison of NCSC 2025/26 and ASD 2024-25 headline numbers and trends.
    - Write a short board memo explaining why a fall in total reports does not mean less crime.
  check:
    - How many C2 incidents were there in 2025/26, and why does that matter?
    - What share of national-significance incidents had suspected state links?
    - Why should the $1.6 billion survey estimate not be compared with reported losses?
  next: ["/threats/asd-annual-cyber-threat-report.md", "/new-zealand/ncsc-nz.md", "/new-zealand/ncsc-critical-controls.md"]
---

# Summary

The NCSC (part of the GCSB, and since 2023 home of the former CERT NZ) publishes an annual **Cyber Threat Report** and a **quarterly Cyber Security Insights** series. The latest annual report is the **Cyber Threat Report 2026**, covering 1 July 2025 to 30 June 2026. Its PDF is dated 18 September 2026.[^ncsc-ctr-2026] The latest quarterly report covers April to June 2026.[^ncsc-q2-2026]

Headline: total reports went down, but the serious end got worse. Incidents of potential national significance rose for the first time in several years, driven by an 18% jump in criminal incidents, and NZ had its first highly significant (C2) cybercrime incidents in five years.[^ncsc-ctr-2026]

# Key numbers

| Measure | 2024/25 | 2025/26 |
| --- | --- | --- |
| Total incident reports | 5,995 | 4,673 |
| Incidents of potential national significance | 331 | 369 |
| ...linked to suspected state-sponsored actors | 82 (25%) | 86 (23%) |
| ...linked to criminal / financially motivated actors | 137 (41%) | 162 (44%) |
| ...not attributed | 112 (34%) | 121 (33%) |
| C2 "highly significant" incidents | 0 | 4 |
| Direct financial loss reported | $26.9m | $23.8m |

Sources: NCSC 2025 and 2026 reports.[^ncsc-ctr-2025][^ncsc-ctr-2026] Losses are NZD and only cover what victims volunteer.

Longer trend in national-significance incidents: 350 (2021/22), 316 (2022/23), 343 (2023/24), 331 (2024/25), 369 (2025/26).[^ncsc-ctr-2026]

**Why total reports fell:** NCSC suggests the CERT NZ merger, changes in how phishing reports are handled, and people reporting directly to banks, DIA or Police. Do not read the drop as "less crime".[^ncsc-ctr-2026]

## General triage (4,304 incidents in 2025/26)

| Category | Count |
| --- | --- |
| Scams and fraud | 1,566 |
| Phishing and credential harvesting | 1,402 |
| Unauthorised access | 815 |
| Website compromise | 111 |
| Malware | 97 |
| Ransomware | 19 |
| Other | 274 |

Individuals made 78% of reports (3,627). Public administration and safety (102) and professional services (81) were the most-reporting organisation sectors.[^ncsc-ctr-2026] In 2024/25 the pattern was the same: scams 2,111, phishing 1,994, unauthorised access 954.[^ncsc-ctr-2025]

## National-significance incidents by sector (2025/26)

Public administration and safety (central and local government, defence) had about a third. NCSC saw **attacks on health care and social assistance, and on education and training, double**.[^ncsc-ctr-2026]

# The five key judgements (2026)

1. **AI is rapidly reshaping the cyber landscape; frontier AI will supercharge risks and opportunities.** NCSC thinks that by early 2027 malicious actors may have capabilities currently only in leading frontier models, including finding zero-days, chaining exploits, automating reconnaissance and brute-forcing, and personalised deepfake phishing. "There will be incidents and disruptions, potentially with little warning."[^ncsc-ctr-2026] See [AI-enabled threats](/threats/ai-enabled-threats.md).
2. **State-sponsored activity is a persistent threat.** 23% of national-significance incidents had suspected state links. NCSC has linked activity to China (most persistent and capable), Russia, Iran and North Korea, targeting government, health, education and IT managed service providers. Salt Typhoon activity was observed in NZ.[^ncsc-ctr-2026] See [State-sponsored actors](/threats/state-sponsored-actors.md).
3. **Cybercrime and extortion are escalating in severity.** Four C2 incidents, the first cybercrime incidents at that level for five years. Examples: the Manage My Health portal theft, the MediMap medication platform attack (Feb 2026) and the Canvas learning platform breach (May 2026). NCSC warned 26,000 New Zealanders in December 2025 that Lumma Stealer had taken their credentials.[^ncsc-ctr-2026] See [Ransomware and extortion](/threats/ransomware-and-extortion.md) and [Manage My Health 2025](/threats/case-manage-my-health-2025.md).
4. **You can't defend what you don't know: digital supply chains remain a major risk.** Health has been hit repeatedly through third-party apps; Canvas affected 110,000-120,000 NZ students and staff. Common factors: no MFA, over-permissioned access, poor segmentation.[^ncsc-ctr-2026] See [Edge and supply chain attacks](/threats/edge-and-supply-chain-attacks.md).
5. **Social engineering is a persistent threat.** Help desks and call centres are "high-leverage, low-resistance" entry points. Case studies include fake job tests that plant malware on IT professionals, a fake helpdesk call over Microsoft Teams, and the Qantas breach.[^ncsc-ctr-2026] See [Scams and BEC](/threats/scams-and-bec.md) and [Qantas 2025](/threats/case-qantas-2025.md).

NCSC's foreword is blunt: many NZ organisations still are not doing the basics, and government "cannot protect your business or organisation from all the cyber threats identified in this report".[^ncsc-ctr-2026]

# Quarterly insights (latest)

| Quarter | Reports | National significance | C2 | Direct loss |
| --- | --- | --- | --- | --- |
| Q4 2025 (Oct-Dec) | 1,131 | 90 | | $3.2m |
| Q1 2026 (Jan-Mar) | 1,164 | 77 | 3 | $5.6m |
| Q2 2026 (Apr-Jun) | 1,129 | 92 | 1 | $2.7m |

Sources: NCSC Q1 and Q2 2026 insights.[^ncsc-q1-2026][^ncsc-q2-2026]

- Losses are concentrated: in Q2 2026, 49 incidents of $10,000 or more made up 91% of reported loss; in Q1, 42 such incidents made up 97%.[^ncsc-q2-2026][^ncsc-q1-2026]
- Q1 2026's three C2 incidents were the first recorded since 2021/22, and all involved sensitive data on thousands of New Zealanders.[^ncsc-q1-2026]
- Actor split for Q2 2026: 23% state-linked, 37% cybercrime, 40% unknown. Q1: 17% state, 52% cybercrime.[^ncsc-q2-2026][^ncsc-q1-2026]
- NCSC's review of the year's big data-loss incidents found a **common thread of credentials harvested by infostealer malware**, and that many victims relied on outsourced IT providers for security. Its three fixes: MFA, user access management, and protecting the network edge.[^ncsc-q1-2026-dataloss]

# Wider cost

NCSC's consumer survey estimated online threats cost New Zealanders around **$1.6 billion in 2024**. That is an extrapolated survey estimate and should not be compared with the reported-loss figures above.[^ncsc-consumer-2025]

# What it means in NZ/AU

- NZ's picture now looks like Australia's: credential theft and third-party platforms behind the biggest breaches, health as a favoured extortion target, and state actors pre-positioning in infrastructure. See [ASD Annual Cyber Threat Report](/threats/asd-annual-cyber-threat-report.md).
- NCSC's numbers are smaller than ASD's partly because reporting is voluntary in NZ outside the Privacy Act's breach notification. See [Privacy Act 2020](/new-zealand/privacy-act-2020.md) and [NCSC NZ](/new-zealand/ncsc-nz.md).

# How to apply it

- Use NCSC's "questions leaders should be asking" in each judgement as a board checklist (credentials, patching, continuity, supplier assurance, staff training on vishing).
- Ask your MSP the NCSC data-loss questions: are privileged accounts secured and monitored, can users only reach what they need, what is our edge and is it protected, what reporting do we get?[^ncsc-q1-2026-dataloss]
- Map controls to [Identity and MFA](/practices/identity-and-mfa.md), [Third-party risk](/practices/third-party-risk.md) and [Incident response](/practices/incident-response.md).

# Related

- [Lessons from ANZ incidents](/threats/lessons-from-anz-incidents.md)
- [Manage My Health 2025](/threats/case-manage-my-health-2025.md)
- [Canvas and MediMap 2026](/threats/case-nz-third-party-platforms-2026.md)

# Open questions

- The NCSC web page for the 2026 report does not show a publication date; the 18 September 2026 date is inferred from the PDF filename.
- The 2025 report (covering 2024/25) key judgements were not reviewed in detail here.

[^ncsc-ctr-2026]: NCSC Cyber Threat Report 2026 (covering 1 July 2025 - 30 June 2026)
[^ncsc-ctr-2025]: NCSC Cyber Threat Report 2025 - Incident reporting analysis
[^ncsc-q1-2026]: Quarter One Cyber Security Insights 2026
[^ncsc-q2-2026]: Quarter Two Cyber Security Insights 2026
[^ncsc-q1-2026-dataloss]: Case study: Lessons learned from data loss incidents
[^ncsc-consumer-2025]: Research indicates online threats cost New Zealanders $1.6 billion in 2024
