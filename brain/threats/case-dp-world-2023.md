---
type: Incident Case Study
title: DP World Australia port disruption (2023)
description: The November 2023 cyber incident that forced DP World Australia to cut its terminals off the internet, halting container movements at Sydney, Melbourne, Brisbane and Fremantle for several days and creating a backlog of about 30,000 containers.
tags: [case-study, australia, critical-infrastructure, ports, logistics, soci, operational-disruption]
sources:
  - id: smartcompany-dpworld
    resource: https://www.smartcompany.com.au/technology/cyber-security/dp-world-cyber-hack-40-australia-international-freight-affected/
    title: DP World cyber hack - 40% of Australia's international freight affected (SmartCompany / AAP)
    author: org:smartcompany
    last_modified: "2023-11-12T00:00:00Z"
  - id: bloomberg-dpworld
    resource: https://www.bloomberg.com/news/articles/2023-11-12/australian-port-operations-slowly-resume-after-cyberattack-on-dp
    title: Australia cyberattack leaves 30,000 containers stuck at ports (Bloomberg)
    author: org:bloomberg
    last_modified: "2023-11-12T00:00:00Z"
  - id: wiki-dpworld
    resource: https://en.wikipedia.org/wiki/DP_World
    title: DP World (Wikipedia)
    author: org:wikipedia
  - id: cisa-kev
    resource: https://www.cisa.gov/known-exploited-vulnerabilities-catalog
    title: CISA Known Exploited Vulnerabilities catalogue
    author: org:cisa
    last_modified: "2026-10-08T00:00:00Z"
  - id: itwire-dpworld
    resource: https://itwire.com/business-it-news/security/dp-world-australia-admits-data-leak-during-network-attack.html
    title: DP World Australia admits data leak during network attack (iTWire)
    author: org:itwire
    last_modified: "2023-11-15T00:00:00Z"
  - id: loadstar-dpworld
    resource: https://theloadstar.com/cyber-attack-has-left-employees-vulnerable-admits-dp-world-australia/
    title: Cyber attack has left employees vulnerable, admits DP World Australia (The Loadstar)
    author: org:the-loadstar
    last_modified: "2023-11-28T00:00:00Z"
  - id: itwire-dpworld-citrix
    resource: https://itwire.com/business-it-news/security/dp-world-australia-breached-through-citrix-netscaler-flaw
    title: DP World Australia breached through Citrix NetScaler flaw (iTWire)
    author: org:itwire
    last_modified: "2023-11-14T00:00:00Z"
  - id: acs-dpworld-union
    resource: https://ia.acs.org.au/article/2023/major-ports-cyber-attack-caused-by-citrix-bug.html
    title: Major ports cyber attack caused by Citrix bug (Information Age, ACS)
    author: org:acs
  - id: record-dpworld
    resource: https://therecord.media/australian-ports-operator-recovering-from-large-cyber-incident
    title: Australian ports operator recovering after major cyber incident (The Record)
    author: org:the-record
    last_modified: "2023-11-13T00:00:00Z"
generated: { by: claude-code/claude-opus-5-5, at: "2026-10-10T23:00:00Z" }
status: stable
stale_after: "2027-04-10T00:00:00Z"
lesson:
  level: foundation
  time: 40 min
  objectives:
    - Explain why DP World's own containment decision, not the attacker, caused the port outage.
    - Map the suspected initial access to ATT&CK (T1190 via Citrix Bleed, then T1550.004 session cookie reuse) and say why it remains an analyst assessment.
    - "Name the controls that would have avoided an all-or-nothing shutdown: IT/OT segmentation and pre-agreed isolation tiers."
  practice:
    - "Run a paper tabletop: you detect unauthorised access on a Friday at a port operator. Design three isolation tiers and decide which one you pull."
    - Write an incident timeline from 10 to late November 2023, separating confirmed facts from analyst assessment.
    - Write a short memo explaining why patching Citrix Bleed without killing active sessions left stolen tokens valid.
  check:
    - What share of Australia's containerised freight did DP World handle, and why does that matter?
    - What did Shodan reportedly show about DP World's NetScaler on 6 November 2023?
    - Was a ransom demand received, and what data was confirmed accessed?
  next: ["/practices/incident-response.md", "/frameworks/iec-62443.md", "/threats/edge-and-supply-chain-attacks.md"]
---

# Summary

On Friday 10 November 2023, DP World Australia, which handles roughly 40% of the containerised freight moving in and out of Australia, detected unauthorised access to its network. To stop it, the company **disconnected its systems from the internet**, which stopped trucks collecting or delivering containers at its terminals in Sydney, Melbourne, Brisbane and Fremantle.[^smartcompany-dpworld] Operations resumed gradually from Monday 13 November, with a backlog of about 30,000 containers.[^bloomberg-dpworld] Some employee data was also accessed.[^wiki-dpworld]

It is Australia's clearest example of a cyber incident causing **physical supply chain disruption**, and of a deliberate containment decision trading business continuity for security.

# Timeline

| Date | Event |
| --- | --- |
| Fri 10 Nov 2023 | Unauthorised access detected; DP World cuts internet connectivity; port landside operations stop[^smartcompany-dpworld] |
| 11-12 Nov 2023 | Government response coordinated by the National Cyber Security Coordinator, Air Marshal Darren Goldie, who calls it "a nationally significant cyber incident"; ASD's ACSC provides technical advice.[^record-dpworld] Minister Clare O'Neil describes DP World as responsible for 40% of the country's freight movement[^smartcompany-dpworld] |
| Mon 13 Nov 2023 | Ports progressively reopen; about 30,000 containers stuck[^bloomberg-dpworld] |
| ~15 Nov 2023 | DP World says "some data was accessed and/or exfiltrated from our Australian corporate network"[^itwire-dpworld] |
| Late Nov 2023 | DP World confirms personal information of current and former employees was affected (for some, phone numbers; for others, addresses; for "a very few", more). It says customer data was not affected and no ransom demand was received[^loadstar-dpworld][^wiki-dpworld] |

# Root cause and initial access

DP World Australia has **not disclosed** the initial access vector. Asked whether attackers used unpatched Citrix software, a spokesperson would neither confirm nor deny it, saying the company was still investigating; no later statement has been found.[^acs-dpworld-union]

What is on the public record:

- At the time there was mass exploitation of **Citrix Bleed** (CVE-2023-4966, NetScaler session hijacking), added to CISA's KEV on 18 October 2023 with known ransomware use.[^cisa-kev]
- Researcher Kevin Beaumont pointed out that Shodan showed DP World Australia still running an unpatched NetScaler on 6 November 2023, four days before the incident. Security analysts named it as the likely entry point.[^itwire-dpworld-citrix]
- The Maritime Union of Australia blamed a Russian criminal group using the Citrix flaw. That is the union's claim, not DP World's.[^acs-dpworld-union]
- No group claimed the attack (LockBit and Medusa were speculated) and DP World said it received no ransom demand.[^itwire-dpworld][^loadstar-dpworld] DP World's parent company had been hit earlier in 2023 through the GoAnywhere file-transfer flaw claimed by Cl0p, a separate incident.[^itwire-dpworld]

So Citrix Bleed is a well-supported analyst assessment, not a company finding.

# Impact

- Several days of stopped landside operations at four major ports.
- Knock-on delays for importers and exporters, cold chain and retail stock in the lead-up to Christmas.
- Employee personal data accessed and/or exfiltrated. DP World did not disclose how many employees were affected; for most it was phone numbers or addresses, and for "a very few" more, such as a copy of a driver licence.[^loadstar-dpworld][^itwire-dpworld]

# Attack path (MITRE ATT&CK)

The entry point below is the analysts' assessment; DP World has not disclosed it. See [MITRE ATT&CK](/frameworks/mitre-attack.md).

| Stage | Technique | Status |
| --- | --- | --- |
| Initial access | T1190 Exploit Public-Facing Application (CVE-2023-4966 Citrix Bleed) | Analyst assessment; not disclosed by DP World[^itwire-dpworld-citrix][^cisa-kev] |
| Session hijack | T1550.004 Use Alternate Authentication Material: Web Session Cookie | How Citrix Bleed is used: leaked session tokens let the attacker skip passwords and MFA |
| Collection and exfiltration | Method not public | Confirmed that employee data was accessed and/or exfiltrated[^itwire-dpworld] |
| Impact | None from the attacker: the outage was DP World's own containment | No encryption or ransom demand reported[^loadstar-dpworld] |

# What a pen test would have looked for

- **External edge inventory and version check:** identify every VPN, gateway and remote access appliance, and check versions against the CISA KEV list. A known-exploited, internet-facing NetScaler a month after the patch is a critical finding.
- **Session handling after patching:** verify that active sessions were killed after the Citrix Bleed patch. Patching alone left stolen tokens valid.
- **IT/OT segmentation:** from a corporate-network foothold, test whether terminal operating systems and gate systems can be reached. The answer decides whether containment needs a full internet cut.
- **Isolation drill (tabletop or live exercise):** check that graded isolation options exist (cut corporate IT, keep port operations) before a real incident forces an all-or-nothing call.

See [Pen testing methodologies](/offensive-security/methodologies-and-standards.md) and [IEC 62443](/frameworks/iec-62443.md).

# Regulatory aftermath

- Ports are critical infrastructure under the [SOCI Act](/australia/soci-act.md); the incident tested the government's coordination model under the newly created National Cyber Security Coordinator.
- No enforcement action and no post-incident review by DP World or government had been published as at October 2026.

# Lessons

1. **Containment can be the outage.** Pulling the internet plug was praised by advisers as "brave and smart" but stopped the business.[^smartcompany-dpworld] Have pre-agreed isolation tiers so you can cut off attackers without cutting off everything. See [Incident response](/practices/incident-response.md).
2. **Segment OT and operational systems from corporate IT** so a corporate compromise doesn't force a full shutdown.
3. **Patch edge devices within days of a known-exploited bug.** If Citrix Bleed was involved, a patch had been available for weeks; session tokens also needed to be killed after patching. See [Edge and supply chain attacks](/threats/edge-and-supply-chain-attacks.md).
4. **Concentration risk is national risk.** One operator handling 40% of freight is a single point of failure for the country.
5. **Business continuity for physical operations** needs manual fallbacks (gate processes, paper manifests) that are exercised.

# Related

- [SOCI Act](/australia/soci-act.md)
- [Waikato DHB 2021](/threats/case-waikato-dhb-2021.md) (operational disruption in NZ)
- [Lessons from ANZ incidents](/threats/lessons-from-anz-incidents.md)

[^smartcompany-dpworld]: DP World cyber hack - 40% of Australia's international freight affected (SmartCompany / AAP)
[^bloomberg-dpworld]: Australia cyberattack leaves 30,000 containers stuck at ports (Bloomberg)
[^wiki-dpworld]: DP World (Wikipedia)
[^cisa-kev]: CISA Known Exploited Vulnerabilities catalogue
[^itwire-dpworld]: DP World Australia admits data leak during network attack (iTWire, 15 November 2023)
[^loadstar-dpworld]: Cyber attack has left employees vulnerable, admits DP World Australia (The Loadstar, 28 November 2023)
[^itwire-dpworld-citrix]: DP World Australia breached through Citrix NetScaler flaw (iTWire, 14 November 2023)
[^acs-dpworld-union]: Major ports cyber attack caused by Citrix bug (Information Age, November 2023)
[^record-dpworld]: Australian ports operator recovering after major cyber incident (The Record, November 2023)
