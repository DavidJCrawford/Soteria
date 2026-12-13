---
type: Concept
title: Edge-device and supply chain attacks
description: Why firewalls, VPNs and other edge devices are the most exploited entry point, how MSPs and software supply chains (3CX, xz, npm worms, GitHub Actions) are abused, and what the CISA KEV catalogue shows about trends to October 2026.
tags: [edge-devices, supply-chain, msp, vulnerabilities, kev, open-source, physical-security]
sources:
  - id: cisa-kev
    resource: https://www.cisa.gov/known-exploited-vulnerabilities-catalog
    title: CISA Known Exploited Vulnerabilities catalogue (JSON feed, version 2026.10.08, 1,739 entries)
    author: org:cisa
    last_modified: "2026-10-08T00:00:00Z"
  - id: asd-actr-2425
    resource: https://www.cyber.gov.au/about-us/view-all-content/reports-and-statistics/annual-cyber-threat-report-2024-2025
    title: ASD Annual Cyber Threat Report 2024-2025
    author: org:australian-signals-directorate
    last_modified: "2025-10-14T00:00:00Z"
  - id: ncsc-ctr-2026
    resource: https://www.ncsc.govt.nz/assets/insights/Documents/NCSC-CyberReport_2026-RGB-18092026.pdf
    title: NCSC Cyber Threat Report 2026
    author: org:ncsc-nz
    last_modified: "2026-09-18T00:00:00Z"
  - id: ncsc-q1-2026-dataloss
    resource: https://www.ncsc.govt.nz/insights-and-research/insights-reports/quarter-one-cyber-security-insights-2/case-study-lessons-learned-from-data-loss-incidents/
    title: "Case study: Lessons learned from data loss incidents"
    author: org:ncsc-nz
  - id: cisa-salt
    resource: https://www.cisa.gov/news-events/cybersecurity-advisories/aa25-239a
    title: "AA25-239A: Countering Chinese State-Sponsored Actors Compromise of Networks Worldwide"
    author: org:cisa
    last_modified: "2025-09-03T00:00:00Z"
  - id: cisa-volt
    resource: https://www.cisa.gov/news-events/cybersecurity-advisories/aa24-038a
    title: "AA24-038A: PRC State-Sponsored Actors Compromise and Maintain Persistent Access to U.S. Critical Infrastructure"
    author: org:cisa
    last_modified: "2024-02-07T00:00:00Z"
  - id: cisa-npm
    resource: https://www.cisa.gov/news-events/alerts/2025/09/23/widespread-supply-chain-compromise-impacting-npm-ecosystem
    title: Widespread Supply Chain Compromise Impacting npm Ecosystem
    author: org:cisa
    last_modified: "2025-09-23T00:00:00Z"
  - id: wiki-xz
    resource: https://en.wikipedia.org/wiki/XZ_Utils_backdoor
    title: XZ Utils backdoor (Wikipedia)
    author: org:wikipedia
  - id: wiki-3cx
    resource: https://en.wikipedia.org/wiki/3CX
    title: 3CX (Wikipedia)
    author: org:wikipedia
generated: { by: claude-code/claude-opus-5-5, at: "2026-10-10T00:00:00Z" }
status: stable
stale_after: "2027-04-10T00:00:00Z"
lesson:
  level: practitioner
  time: 45 min
  objectives:
    - "Explain why edge devices are attractive entry points: exposed by design, no EDR, thin logs, deferred patching."
    - Read the bundle's KEV analysis and describe the trend in edge-vendor entries from 2023 to 2026.
    - Describe how MSP, SaaS and software supply chains are abused, using 3CX, xz Utils and the npm worm.
    - Apply both edge and supply chain risk to a physical security vendor.
  practice:
    - Download the CISA KEV catalogue and filter it for a vendor your workplace or home network uses, then write a short patching memo.
    - Inventory every internet-facing device on your own home network (router, cameras, NAS) and record firmware versions and end-of-life status.
    - Write a lessons-learned memo for a software team covering lock files, pinned dependencies, registry MFA and SBOMs.
  check:
    - What patch window does the concept recommend for KEV-listed edge flaws?
    - How was the xz Utils backdoor found?
    - Why is a physical security vendor both an edge vendor and a supply chain?
  next: ["/practices/patching-and-vulnerability-management.md", "/practices/third-party-risk.md", "/frameworks/secure-software-development.md"]
---

# Summary

Two routes now account for many of the worst intrusions:

- **Edge devices:** firewalls, VPN gateways, load balancers, routers and other internet-facing appliances. They are exposed by design, often can't run endpoint detection, are patched slowly, and hold credentials. ASD saw more than 120 edge-device incidents in 2024-25, **96% of them successful**.[^asd-actr-2425]
- **Supply chain:** compromise one supplier (software vendor, open-source package, managed service provider, SaaS platform) to reach many customers. NCSC NZ's fourth key judgement for 2026 is that digital supply chains "continue to be a major risk".[^ncsc-ctr-2026]

# Edge devices

## What the KEV catalogue shows

CISA's Known Exploited Vulnerabilities (KEV) catalogue lists flaws with evidence of real-world exploitation. Analysis of the 8 October 2026 version (1,739 entries) for this concept:[^cisa-kev]

| Year added | New KEV entries | From network edge / remote-access vendors* | Share |
| --- | --- | --- | --- |
| 2023 | 187 | 33 | 18% |
| 2024 | 186 | 42 | 23% |
| 2025 | 245 | 53 | 22% |
| 2026 (to 8 Oct) | 255 | 57 | 22% |

\*Fortinet, Ivanti, Citrix, Palo Alto Networks, Cisco, SonicWall, Juniper, F5, Check Point, Zyxel, D-Link, TP-Link, NETGEAR, DrayTek, Sophos, WatchGuard, Array Networks, Ubiquiti, MikroTik and similar. This is a rough vendor-based cut, not CISA's own classification.

Observations:

- **The pace is rising.** 2026 had already passed 2025's total by early October.[^cisa-kev]
- Microsoft is still the single biggest vendor (78 entries added 2025-26), but Cisco (26), Fortinet (16), Ivanti (12), Citrix (11) and SonicWall (9) dominate the edge.[^cisa-kev]
- Familiar names with known ransomware use include Citrix Bleed (CVE-2023-4966), Ivanti Connect Secure (CVE-2024-21887, CVE-2025-0282), PAN-OS GlobalProtect (CVE-2024-3400), FortiOS (CVE-2022-42475) and Citrix NetScaler (CVE-2025-5777).[^cisa-kev]
- **Physical security and building systems are in the catalogue too:** Hikvision cameras (2022 and again March 2026), Dahua cameras (2024), GeoVision devices (May 2025), the **ZKTeco BioTime** time-and-attendance/access platform (May 2025), NUUO and QNAP NVRs, Reolink and Edimax IP cameras, and the **KNX** building automation protocol (July 2026).[^cisa-kev] These are often internet-exposed, unmanaged by IT, and rarely patched.

## Why attackers love edge devices

- They sit outside or across the security boundary and have no EDR.
- Exploits often give unauthenticated remote code execution as root.
- Logs are thin or stored only on the device.
- Patching means downtime, so it gets deferred.
- State actors use them both as entry points and as anonymous relays (Volt Typhoon's KV botnet of end-of-life SOHO routers; Salt Typhoon's router ACL and tunnel tampering).[^cisa-volt][^cisa-salt] See [State-sponsored actors](/threats/state-sponsored-actors.md).

# Managed service providers (MSPs)

- MSPs hold privileged remote access to many customers, usually through remote monitoring and management (RMM) tools. Those tools are repeatedly exploited: ConnectWise ScreenConnect, SimpleHelp and N-able N-central all appear in KEV in 2024-26, several with known ransomware use.[^cisa-kev]
- NCSC NZ has identified suspected state activity against NZ IT managed service providers.[^ncsc-ctr-2026] Its review of NZ data-loss incidents found many victims had handed most of their security to a third-party IT provider without checking it was being done.[^ncsc-q1-2026-dataloss]
- NZ case: [Mercury IT 2022](/threats/case-mercury-it-2022.md). Australian case: Medibank's attacker used credentials from a contractor's IT service desk operator ([Medibank 2022](/threats/case-medibank-2022.md)).

# SaaS and platform supply chains

- **Qantas 2025:** social engineering at an offshore contact centre led to theft from a third-party customer service platform (part of the wider Salesforce-targeting campaign). See [Qantas 2025](/threats/case-qantas-2025.md).
- **Canvas 2026:** the US-hosted learning platform was breached in May 2026; over thirty NZ institutions lost service and 110,000-120,000 students and staff had data stolen.[^ncsc-ctr-2026] See [NZ third-party platforms 2026](/threats/case-nz-third-party-platforms-2026.md).
- **Manage My Health 2025:** a patient portal used by GPs and Health NZ. See [Manage My Health 2025](/threats/case-manage-my-health-2025.md).

# Software supply chain

| Incident | When | What happened |
| --- | --- | --- |
| **3CX** | March 2023 | 3CX's desktop phone app shipped with malware. The root cause was an earlier compromise of a Trading Technologies application installed on a 3CX employee's PC: a supply chain attack that caused a supply chain attack. Linked to North Korean operators.[^wiki-3cx] |
| **xz Utils** (CVE-2024-3094) | Found 29 March 2024 | A persona called "Jia Tan" spent from 2021 building trust as a maintainer, then planted a backdoor in xz 5.6.0/5.6.1 that could give remote code execution via SSH on some Linux builds. Caught by chance by Andres Freund investigating slow SSH logins before it reached stable releases.[^wiki-xz] |
| **GitHub Actions** (tj-actions/changed-files, reviewdog) | March 2025 | Popular CI actions modified to leak secrets from build pipelines; added to KEV as "embedded malicious code".[^cisa-kev] |
| **npm "Shai-Hulud" worm** | September 2025 | Self-replicating malware in 500+ npm packages. It harvested GitHub tokens and AWS/GCP/Azure keys, published them, and used stolen npm credentials to infect more packages.[^cisa-npm] |
| **eslint-config-prettier, Nx Console, TanStack, Notepad++** | 2025-26 | More developer tooling compromises added to KEV, showing developer machines and update channels are now routine targets.[^cisa-kev] |

# What it means in NZ/AU

- Most ANZ organisations depend on offshore SaaS and MSPs they have little visibility into. NCSC notes few NZ organisations can see suppliers' access controls, patching or encryption.[^ncsc-ctr-2026]
- For a physical security vendor, this cuts both ways. **You are an edge vendor** (controllers, gateways and management servers on customer networks) and **you are a supply chain** (firmware, software updates, cloud services, integrator access). The KEV entries for cameras, NVRs, access control and building automation show attackers already work this space.

# How to apply it

- Keep an inventory of everything internet-facing; remove what doesn't need to be exposed; put management interfaces behind a VPN or zero-trust access.
- Patch KEV-listed and actively exploited edge flaws within 48 hours; replace end-of-life devices. See [Patching](/practices/patching-and-vulnerability-management.md).
- Send edge device logs off-box to central logging. See [Logging and detection](/practices/logging-and-detection.md).
- For MSPs and SaaS: contract for MFA, least privilege, logging, breach notice and audit rights; check them, don't assume. See [Third-party risk](/practices/third-party-risk.md).
- For software you build: pin dependencies, use lock files, require phishing-resistant MFA for developer and registry accounts, rotate secrets, restrict CI tokens, and produce an SBOM. CISA's npm guidance is a good checklist.[^cisa-npm]

# Related

- [ASD Annual Cyber Threat Report](/threats/asd-annual-cyber-threat-report.md)
- [Lessons from ANZ incidents](/threats/lessons-from-anz-incidents.md)
- [AI-enabled threats](/threats/ai-enabled-threats.md)

# Open questions

- The edge-share figures are this bundle's own vendor-based classification of KEV entries, not an official statistic. Re-run the analysis when refreshing.
- KEV is US-centred; ASD does not publish an equivalent catalogue.

[^cisa-kev]: CISA Known Exploited Vulnerabilities catalogue (version 2026.10.08)
[^asd-actr-2425]: ASD Annual Cyber Threat Report 2024-2025
[^ncsc-ctr-2026]: NCSC Cyber Threat Report 2026
[^ncsc-q1-2026-dataloss]: Case study: Lessons learned from data loss incidents
[^cisa-salt]: AA25-239A: Countering Chinese State-Sponsored Actors Compromise of Networks Worldwide
[^cisa-volt]: AA24-038A: PRC State-Sponsored Actors Compromise and Maintain Persistent Access to U.S. Critical Infrastructure
[^cisa-npm]: Widespread Supply Chain Compromise Impacting npm Ecosystem
[^wiki-xz]: XZ Utils backdoor (Wikipedia)
[^wiki-3cx]: 3CX (Wikipedia)
