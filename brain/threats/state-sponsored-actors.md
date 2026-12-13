---
type: Threat Actor
title: State-sponsored actors targeting NZ and Australia
description: Who the nation-state cyber actors are (China's APT40, Volt Typhoon and Salt Typhoon; Russia; North Korea; Iran), what they want in ANZ, and their signature techniques - edge-device exploitation and living off the land.
tags: [threat-actors, apt, china, russia, north-korea, iran, espionage, critical-infrastructure, living-off-the-land]
sources:
  - id: cisa-apt40
    resource: https://www.cisa.gov/news-events/cybersecurity-advisories/aa24-190a
    title: "AA24-190A: People's Republic of China (PRC) Ministry of State Security APT40 Tradecraft in Action"
    author: org:asd-acsc
    last_modified: "2024-07-08T00:00:00Z"
  - id: cisa-volt
    resource: https://www.cisa.gov/news-events/cybersecurity-advisories/aa24-038a
    title: "AA24-038A: PRC State-Sponsored Actors Compromise and Maintain Persistent Access to U.S. Critical Infrastructure"
    author: org:cisa
    last_modified: "2024-02-07T00:00:00Z"
  - id: cisa-salt
    resource: https://www.cisa.gov/news-events/cybersecurity-advisories/aa25-239a
    title: "AA25-239A: Countering Chinese State-Sponsored Actors Compromise of Networks Worldwide to Feed Global Espionage System"
    author: org:cisa
    last_modified: "2025-09-03T00:00:00Z"
  - id: nzherald-pco
    resource: https://www.nzherald.co.nz/nz/politics/new-zealand-parliament-systems-targeted-by-china-based-hackers/RNUEMYIZFBAILLCOJ7QMIUZJ5Y/
    title: Parliament systems targeted by China-based hackers
    author: org:nz-herald
    last_modified: "2024-03-26T00:00:00Z"
  - id: ncsc-ctr-2026
    resource: https://www.ncsc.govt.nz/assets/insights/Documents/NCSC-CyberReport_2026-RGB-18092026.pdf
    title: NCSC Cyber Threat Report 2026
    author: org:ncsc-nz
    last_modified: "2026-09-18T00:00:00Z"
  - id: itwire-actr
    resource: https://itwire.com/business-it-news/security/asd-s-australian-cyber-security-centre-annual-cyber-threat-report-2024-2025.html
    title: ASD Annual Cyber Threat Report 2024-2025 (iTWire summary)
    author: org:itwire
    last_modified: "2025-10-14T00:00:00Z"
  - id: treasury-ermakov
    resource: https://home.treasury.gov/news/press-releases/jy2041
    title: United States, Australia, and the United Kingdom Sanction Russian Cyber Actor Responsible for the Medibank Hack
    author: org:us-treasury
    last_modified: "2024-01-23T00:00:00Z"
  - id: anthropic-aug2025
    resource: https://www.anthropic.com/news/detecting-countering-misuse-aug-2025
    title: Detecting and countering misuse of AI (August 2025)
    author: org:anthropic
    last_modified: "2025-08-27T00:00:00Z"
generated: { by: claude-code/claude-opus-5-5, at: "2026-10-10T00:00:00Z" }
status: stable
stale_after: "2027-04-10T00:00:00Z"
lesson:
  level: practitioner
  time: 50 min
  objectives:
    - "Name the main state actors targeting ANZ and what each wants: espionage, pre-positioning, sabotage, revenue."
    - Describe APT40, Volt Typhoon and Salt Typhoon tradecraft and map it to ATT&CK technique IDs.
    - Explain living off the land and why it leaves little malware to find.
    - Spot NCSC's red flags for North Korean remote IT workers.
  practice:
    - Read the joint APT40 advisory's two case studies and build an ATT&CK mapping for each.
    - Write a short hunting plan for living-off-the-land behaviour (PowerShell, wmic, ntdsutil) using MITRE ATT&CK technique pages.
    - Write a lessons-learned memo on remote hiring checks based on NCSC's North Korean worker case.
  check:
    - What did NZ attribute to APT40 in March 2024?
    - How long had some Volt Typhoon intrusions persisted, and what did they target?
    - Were Salt Typhoon's edge vulnerabilities zero-days?
  next: ["/frameworks/mitre-attack.md", "/practices/logging-and-detection.md", "/threats/edge-and-supply-chain-attacks.md"]
---

# Summary

Nation-state actors are a small share of incidents but a large share of strategic risk. In NZ, 23% of the NCSC's national-significance incidents in 2025/26 had suspected state links, and NCSC names China as "the most persistent and capable state actor" operating in New Zealand, alongside Russia, Iran and North Korea.[^ncsc-ctr-2026] ASD calls state actors "a serious and growing threat" that may try to disrupt critical services and weaken communications at a time of strategic advantage.[^itwire-actr]

Their aims differ: espionage (China), pre-positioning for disruption (China, Russia), sabotage (Russia), and revenue (North Korea). The techniques overlap: exploit internet-facing devices fast, then blend in using legitimate tools and credentials.

# China (People's Republic of China)

## APT40 (MSS, Hainan)

- **What:** an espionage group run for China's Ministry of State Security, reportedly based in Haikou, Hainan. Also tracked as Kryptonite Panda, Gingham Typhoon, Leviathan and Bronze Mohawk.[^cisa-apt40]
- **The July 2024 advisory:** On 8 July 2024, ASD's ACSC led a joint advisory, co-authored by agencies from eight countries including NZ, describing APT40 intrusions into two Australian networks in 2022. ASD provided the incident response for both case studies.[^cisa-apt40]
  - Case 1 (July-September 2022): a custom web app exposed a foothold in the DMZ; the actor then used stolen credentials, Kerberoasting and SMB shares to exfiltrate data.
  - Case 2 (from April 2022): a remote access login portal was exploited; the actor deployed web shells and harvested credentials, MFA token values and JSON Web Tokens. ASD notified the victim in May 2022.
- **Signature tradecraft:**[^cisa-apt40]
  - Turns public proof-of-concept exploits into working attacks "within hours or days" of release (Log4j, Atlassian Confluence, Microsoft Exchange cited).
  - Prefers exploiting public-facing infrastructure to phishing.
  - Uses compromised Australian websites for command and control, and compromised small office/home office (SOHO) routers as relays to blend in.
- **New Zealand attribution:** On 25 March 2024, GCSB Minister Judith Collins announced that APT40 was behind the 2021 compromise of the **Parliamentary Counsel Office** and the **Parliamentary Service**. GCSB said some data was taken but judged it not strategic or sensitive, and the NCSC helped remove the actor shortly after access. NZ raised it with China's ambassador; China called the claims "groundless and irresponsible".[^nzherald-pco]

## Volt Typhoon (pre-positioning)

- **What:** PRC state-sponsored actor pre-positioning inside critical infrastructure IT networks so it can move into operational technology and disrupt services during a crisis or conflict. The agencies said this targeting does not fit normal espionage.[^cisa-volt]
- **Advisory:** 7 February 2024, co-sealed by US agencies with ASD's ACSC, Canada, the UK and NCSC NZ.[^cisa-volt]
- **Dwell time:** some intrusions had persisted for at least five years.[^cisa-volt]
- **How:** exploits routers, VPNs and firewalls (Fortinet, Ivanti, NETGEAR, Citrix, Cisco named; one case via an unpatched FortiGate, CVE-2022-42475), then uses valid accounts and built-in tools such as PowerShell, wmic and ntdsutil. Used end-of-life Cisco and NETGEAR SOHO routers (the "KV botnet") as proxies.[^cisa-volt]
- In April 2026 NZ joined nine other countries to warn about China-affiliated covert networks of compromised devices such as home routers, used by Volt Typhoon and Flax Typhoon.[^ncsc-ctr-2026]

## Salt Typhoon (telecommunications espionage)

- **Advisory:** 27 August 2025 (revised 3 September 2025), co-sealed by 13 countries including ASD's ACSC and NCSC NZ.[^cisa-salt]
- **Targets:** telecommunications backbone, provider-edge and customer-edge routers, plus government, transport, lodging and military networks. The actors pivot through provider-to-provider and provider-to-customer links.[^cisa-salt]
- **How:** known (not zero-day) vulnerabilities in edge devices: Ivanti (CVE-2024-21887), Palo Alto PAN-OS GlobalProtect (CVE-2024-3400), Cisco IOS XE (CVE-2023-20198, CVE-2023-20273) and Cisco Smart Install (CVE-2018-0171). Persistence via router ACL changes, tunnels, and capturing TACACS+/RADIUS traffic to harvest credentials.[^cisa-salt]
- **NZ:** NCSC says Salt Typhoon activity was observed in New Zealand.[^ncsc-ctr-2026]
- The advisory names Chinese companies (Sichuan Juxinhe, Beijing Huanyu Tianqiong, Sichuan Zhixin Ruijie) as suppliers to PLA and MSS units.[^cisa-salt]

# Russia

- **Destructive OT attacks:** On 29 December 2025 an attacker hit Polish renewable energy sites (wind, solar and a combined plant serving around 500,000 consumers) through internet-accessible devices, corrupting firmware and damaging remote terminals. The UK and EU publicly attributed it to the Russian state in July 2026. NCSC NZ cites it as a significant escalation.[^ncsc-ctr-2026]
- **Hacktivist proxies:** In December 2025 NZ joined 13 nations and the EU warning about pro-Russia hacktivist groups, some with state links, attacking water, energy and food and agriculture organisations.[^ncsc-ctr-2026]
- **Criminal safe haven:** Russia shelters ransomware actors. Australia, the US and UK sanctioned Russian national Aleksandr Ermakov in January 2024 for the [Medibank](/threats/case-medibank-2022.md) attack; Australia acted first, on 22 January.[^treasury-ermakov] NCSC notes the Lumma Stealer infostealer, linked to Russian crime networks, has been used by state-affiliated groups in both Russia and China.[^ncsc-ctr-2026]

# North Korea (DPRK)

- **Revenue first.** North Korea runs remote IT worker schemes to earn money for the regime. NCSC NZ describes a large NZ business that discovered a remote contractor was a North Korean worker using a fake persona, fake documents, an NZ address, and an NZ citizen to receive the company laptop. When fired, the worker threatened to leak commercially sensitive data.[^ncsc-ctr-2026]
- AI makes this easier: Anthropic reported North Korean operatives using its model to build false identities, pass coding tests and hold jobs at US Fortune 500 tech companies.[^anthropic-aug2025]
- NCSC also saw fake job "skills tests" that deliver malware to NZ IT professionals, often hosted on GitHub or Bitbucket.[^ncsc-ctr-2026] This matches known DPRK tradecraft, though NCSC did not attribute those cases.
- Hiring red flags from NCSC: refuses video calls, wants pay in crypto, unusual hours, won't collect equipment in person.[^ncsc-ctr-2026]

# Iran

NCSC has linked activity in NZ to suspected Iranian state actors but gives no detail.[^ncsc-ctr-2026] Iran's main ANZ relevance is opportunistic attacks on poorly secured OT and on diaspora communities. Treat as lower-volume but possible.

# Common techniques (map to MITRE ATT&CK)

| Technique | ATT&CK | Seen in |
| --- | --- | --- |
| Exploit public-facing application / edge device | T1190 | APT40, Volt Typhoon, Salt Typhoon |
| Valid accounts (stolen credentials) | T1078 | All |
| Living off the land (PowerShell, WMI, ntdsutil) | T1059, T1047, T1003.003 | Volt Typhoon |
| Proxy through compromised SOHO routers | T1090, T1584 | APT40, Volt Typhoon |
| Web shells | T1505.003 | APT40 |
| Indicator removal / log clearing | T1070 | Volt Typhoon, Salt Typhoon |
| Trusted relationship (provider to customer) | T1199 | Salt Typhoon, MSP campaigns |

See [MITRE ATT&CK](/frameworks/mitre-attack.md).

# What it means in NZ/AU

- NZ and Australia are Five Eyes members and co-seal nearly every major advisory. Both governments now publicly attribute (NZ's 2024 APT40 statement was a notable step for NZ).
- Targets are broader than defence: health, education, local government, MSPs and telcos all appear in NCSC's list.[^ncsc-ctr-2026]
- For a physical security vendor, state actors care about access to sites, people movement data, and the networks of high-value customers (government, defence, critical infrastructure). A compromised controller or management server at a customer is a pivot point.

# How to apply it

- **Patch internet-facing systems within 48 hours** where an exploit exists (ASD's guidance in the APT40 advisory).[^cisa-apt40] See [Patching](/practices/patching-and-vulnerability-management.md).
- **Replace end-of-life edge devices**; don't store credentials on them.[^cisa-volt]
- **Log centrally and hunt for living-off-the-land behaviour**, because there may be no malware to find. See [Logging and detection](/practices/logging-and-detection.md).
- **Phishing-resistant MFA** on all remote access. See [Identity and MFA](/practices/identity-and-mfa.md).
- **Segment** so a DMZ foothold can't reach Active Directory or OT.
- **Verify remote hires in person** where practical.

# Related

- [Edge and supply chain attacks](/threats/edge-and-supply-chain-attacks.md)
- [NCSC NZ Cyber Threat Report](/threats/ncsc-nz-threat-report.md)
- [ASD Annual Cyber Threat Report](/threats/asd-annual-cyber-threat-report.md)
- [SOCI Act](/australia/soci-act.md)

# Open questions

- Iran's activity against ANZ is thinly documented in public sources reviewed here.
- The fake-job malware cases in NZ were not attributed by NCSC; DPRK linkage is an inference.

[^cisa-apt40]: AA24-190A: PRC MSS APT40 Tradecraft in Action
[^cisa-volt]: AA24-038A: PRC State-Sponsored Actors Compromise and Maintain Persistent Access to U.S. Critical Infrastructure
[^cisa-salt]: AA25-239A: Countering Chinese State-Sponsored Actors Compromise of Networks Worldwide
[^nzherald-pco]: Parliament systems targeted by China-based hackers (NZ Herald, 26 March 2024)
[^ncsc-ctr-2026]: NCSC Cyber Threat Report 2026
[^itwire-actr]: ASD Annual Cyber Threat Report 2024-2025 (iTWire summary)
[^treasury-ermakov]: US Treasury - sanction of Russian cyber actor responsible for the Medibank hack
[^anthropic-aug2025]: Anthropic - Detecting and countering misuse of AI (August 2025)
