---
type: Threat Report
title: ASD Annual Cyber Threat Report 2024-25
description: The Australian Signals Directorate's sixth annual threat report (released 14 October 2025) - key numbers, year-on-year trend against 2023-24, and ASD's four "big moves" for business.
resource: https://www.cyber.gov.au/about-us/view-all-content/reports-and-statistics/annual-cyber-threat-report-2024-2025
tags: [threat-landscape, australia, asd, statistics, ransomware, critical-infrastructure]
sources:
  - id: asd-actr-2425
    resource: https://www.cyber.gov.au/about-us/view-all-content/reports-and-statistics/annual-cyber-threat-report-2024-2025
    title: Annual Cyber Threat Report 2024-2025
    author: org:australian-signals-directorate
    last_modified: "2025-10-14T00:00:00Z"
  - id: itwire-actr
    resource: https://itwire.com/business-it-news/security/asd-s-australian-cyber-security-centre-annual-cyber-threat-report-2024-2025.html
    title: ASD's Australian Cyber Security Centre Annual Cyber Threat Report 2024-2025 (iTWire summary)
    author: org:itwire
    last_modified: "2025-10-14T00:00:00Z"
  - id: cyberdaily-actr
    resource: https://www.cyberdaily.au/security/12768-annual-cyber-threat-report-2024-2025-by-the-numbers
    title: Annual Cyber Threat Report 2024-25 by the numbers
    author: org:cyber-daily
    last_modified: "2025-10-14T00:00:00Z"
  - id: nextcyber-actr
    resource: https://www.nextcyber.com.au/insights/asd-cyber-threat-report-2024-25
    title: ASD Cyber Threat Report 2024-25 - the data in five charts
    author: org:next-cyber
    last_modified: "2025-10-01T00:00:00Z"
  - id: min-actr-2324
    resource: https://www.minister.defence.gov.au/media-releases/2024-11-20/annual-cyber-threat-report-highlights-evolving-threat
    title: Annual Cyber Threat Report highlights evolving threat (2023-24 release)
    author: org:australian-government-defence
    last_modified: "2024-11-20T00:00:00Z"
  - id: min-actr-2425
    resource: https://www.minister.defence.gov.au/media-releases/2025-10-14/annual-cyber-threat-report-highlights-persistent-threat-individuals-across-australian-economy
    title: Annual Cyber Threat Report highlights persistent threat to individuals and across the Australian economy
    author: org:australian-government-defence
    last_modified: "2025-10-14T00:00:00Z"
generated: { by: claude-code/claude-opus-5-5, at: "2026-10-10T00:00:00Z" }
status: stable
stale_after: "2027-04-10T00:00:00Z"
lesson:
  level: foundation
  time: 30 min
  objectives:
    - "Summarise the 2024-25 ACTR headline: flat report volume, sharply higher harm per incident."
    - Explain why the large-business average cost needs care.
    - List ASD's four big moves and use them as a quick maturity check.
  practice:
    - Turn the cost-per-report table into a three-slide board briefing on why cyber is a money problem.
    - "Score an organisation you know against the four big moves: central logs, end-of-life register, supplier security process, crypto inventory."
    - Write a short memo comparing the ACTR's edge-device and healthcare findings with the NCSC NZ 2026 report.
  check:
    - What share of edge-device incidents did ASD see succeed?
    - In what share of ransomware incidents did ASD warn the victim first?
    - What success rate did attackers have against health care and social assistance compared with all sectors?
  next: ["/threats/ncsc-nz-threat-report.md", "/practices/logging-and-detection.md", "/australia/asd-acsc.md"]
---

# Summary

The Australian Signals Directorate (ASD) publishes an Annual Cyber Threat Report (ACTR) each financial year. The **2024-25 report is the latest edition as at 10 October 2026**. It was released on 14 October 2025 and is ASD's sixth.[^asd-actr-2425][^min-actr-2425] The 2023-24 edition came out on 20 November 2024, so the 2025-26 edition is likely due around October-November 2026.[^min-actr-2324]

The short version: report volume was flat, but harm per incident went up sharply, especially for medium and large businesses. ASD handled more incidents, sent far more warnings, and saw critical infrastructure (CI) take a growing share. Edge devices, healthcare and denial-of-service stood out.

# Key numbers (FY 2024-25)

| Measure | 2024-25 | Change on 2023-24 |
| --- | --- | --- |
| Cybercrime reports to ReportCyber | 84,700+ (about one every 6 minutes) | down ~3% |
| Calls to the Australian Cyber Security Hotline | 42,500+ (about 116 a day) | up 16% |
| Cyber security incidents ASD responded to | 1,200+ (1,253) | up 11% |
| Notifications of potentially malicious activity sent by ASD | 1,700+ | up 83% |
| Notifications to CI entities | 190+ | up 111% |
| DoS/DDoS incidents responded to | 200+ | up 280% |
| Ransomware incidents responded to | 138 | 11% of all incidents, same share as last year |
| CI share of all incidents | 13% | up 2 points (11% in 2023-24) |

Sources: ASD, iTWire, Cyber Daily, Next Cyber.[^asd-actr-2425][^itwire-actr][^cyberdaily-actr][^nextcyber-actr]

**39% of the ransomware incidents** ASD worked on began with ASD contacting the victim to warn them, rather than the victim reporting first.[^asd-actr-2425]

## Average self-reported cost per cybercrime report

| Who | 2022-23 | 2023-24 | 2024-25 | Change |
| --- | --- | --- | --- | --- |
| Individual | n/a | $30,700 | $33,000 | +8% |
| Small business | $46,000 | $49,600 | $56,600 | +14% |
| Medium business | $97,200 | $62,900 | $97,200 | +55% |
| Large business | $71,600 | $63,200 | $202,700 | +219% |
| All businesses | | | $80,500 | +50% |

Figures in AUD, rounded. Sources: Cyber Daily, Next Cyber, 2023-24 ministerial release.[^cyberdaily-actr][^nextcyber-actr][^min-actr-2324]

Treat the large-business number with care. Large business reports fell about 22% while their business email compromise (BEC) losses rose about 138%, so a small number of very expensive cases pulled the average up.[^nextcyber-actr]

## What people and businesses reported

- **Individuals:** identity fraud 30%, online shopping fraud 13%, online banking fraud 10%.[^nextcyber-actr]
- **Businesses:** email compromise without loss 19%, BEC with financial loss 15%, identity fraud 11%. Email-related categories together were about a third of business reports.[^nextcyber-actr]
- **Phishing** was an initial access technique in 38% of all incidents ASD handled.[^nextcyber-actr]

## Sectors

- Federal government reported 32% of incidents (down from 37%); state and local government 14% (up from 12%).[^nextcyber-actr]
- Financial and insurance services was the top non-government sector at 7%, driven by DDoS.[^nextcyber-actr]
- **Health care and social assistance:** attackers succeeded in 95% of incidents in this sector, against about 52% across all sectors. Ransomware against healthcare doubled.[^asd-actr-2425][^nextcyber-actr]
- **Critical infrastructure:** scanning and reconnaissance made up 41% of CI incidents, DoS/DDoS 31% (against 16% for all incidents), phishing 20%. Financial and insurance (32%), transport and warehousing (26%) and telecommunications (16%) were the top CI divisions.[^nextcyber-actr]

# Key trends

1. **Edge devices are the front door.** ASD observed more than 120 incidents involving attacks on edge devices (firewalls, VPNs, routers), and 96% were successful. ASD says internet-facing vulnerabilities in edge devices are common and need rigorous monitoring and configuration.[^asd-actr-2425][^itwire-actr] See [Edge and supply chain attacks](/threats/edge-and-supply-chain-attacks.md).
2. **State actors are a "serious and growing threat"**, targeting government, CI and business for espionage and to pre-position for disruption during a future crisis. ASD highlights "living off the land" (using built-in admin tools to avoid detection).[^itwire-actr] See [State-sponsored actors](/threats/state-sponsored-actors.md).
3. **Fewer reports, bigger losses.** Report counts dipped but cost per report rose for every group. BEC drove much of the business harm.[^cyberdaily-actr][^nextcyber-actr]
4. **ASD is finding victims before they find themselves.** Notifications jumped 83%, and most ransomware engagements involved ASD warning the victim.[^asd-actr-2425][^itwire-actr]
5. **DDoS surged** (+280%), especially against financial services and CI.[^cyberdaily-actr][^nextcyber-actr]

# ASD's recommendations

ASD tells organisations to adopt an "assume compromise" mindset, know their "crown jewels", and focus on four **"big moves"**:[^itwire-actr]

1. **Implement best-practice event logging** so you can detect and investigate (see [Logging and detection](/practices/logging-and-detection.md)).
2. **Replace legacy IT** that can no longer be patched or secured (see [Patching and vulnerability management](/practices/patching-and-vulnerability-management.md)).
3. **Manage third-party risk** (see [Third-party risk](/practices/third-party-risk.md)).
4. **Prepare for post-quantum cryptography.**

Other asks:[^itwire-actr]

- **OT operators:** isolate vital operational technology and the systems that enable it, and be able to rebuild them.
- **Large organisations that build technology:** make products secure by design and secure by default.
- **Everyone adopting AI:** integrate it safely (see [AI security](/practices/ai-security.md)).
- **Individuals:** MFA, strong unique passphrases, updates, scam awareness, backups. ASD says these basics would prevent most reported incidents.
- **Report** to ReportCyber or the Hotline (1300 CYBER1 / 1300 292 371).

# What it means in NZ/AU

- For an Australian business, the report is the official baseline for board risk discussions. The cost-per-report table is the simplest way to show a board that this is a money problem.
- The edge-device and healthcare figures line up with NZ: the [NCSC NZ Cyber Threat Report](/threats/ncsc-nz-threat-report.md) for 2025/26 also called out credential theft, health-sector extortion and supply chains.
- For a vendor of security hardware and software (such as access control), ASD's "secure by design" ask and the edge-device trend are directly relevant: your products sit at, or near, the network edge of customer sites. See [Edge and supply chain attacks](/threats/edge-and-supply-chain-attacks.md).

# How to apply it

- Use the four big moves as a quick maturity check: do we have central logs we actually look at, an end-of-life register with replacement dates, a supplier security process, and a crypto inventory?
- Pull the edge-device statistic into patching SLAs. ASD has long recommended patching internet-facing systems within 48 hours when a working exploit exists (see [APT40 advisory](/threats/state-sponsored-actors.md)).
- Treat any notification from ASD as an incident, not an FYI.

# Related

- [NCSC NZ Cyber Threat Report](/threats/ncsc-nz-threat-report.md)
- [Ransomware and extortion](/threats/ransomware-and-extortion.md)
- [Scams and BEC](/threats/scams-and-bec.md)
- [Lessons from ANZ incidents](/threats/lessons-from-anz-incidents.md)
- [Cyber Security Act 2024](/australia/cyber-security-act-2024.md)
- [SOCI Act](/australia/soci-act.md)

# Open questions

- The 2025-26 ACTR had not been published at 10 October 2026 as far as this research could find. Update this concept when it is.
- Primary-source confirmation of the 2023-24 medium and large business averages came via secondary summaries; check against the 2023-24 PDF if quoting precisely.

[^asd-actr-2425]: Annual Cyber Threat Report 2024-2025
[^itwire-actr]: ASD's Australian Cyber Security Centre Annual Cyber Threat Report 2024-2025 (iTWire summary)
[^cyberdaily-actr]: Annual Cyber Threat Report 2024-25 by the numbers
[^nextcyber-actr]: ASD Cyber Threat Report 2024-25 - the data in five charts
[^min-actr-2324]: Annual Cyber Threat Report highlights evolving threat (2023-24 release)
[^min-actr-2425]: Annual Cyber Threat Report highlights persistent threat to individuals and across the Australian economy
