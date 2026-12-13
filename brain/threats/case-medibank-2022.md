---
type: Incident Case Study
title: Medibank data breach (2022)
description: How a contractor's browser-saved password and a VPN without MFA led to the theft and publication of health data on 9.7 million Australians, the first Australian cyber sanctions, and OAIC civil penalty proceedings.
tags: [case-study, australia, health, data-breach, extortion, mfa, sanctions, oaic, russia]
sources:
  - id: oaic-medibank-cs
    resource: https://www.oaic.gov.au/__data/assets/pdf_file/0025/221974/Australian-Information-Commissioner-v-Medibank-Private-Limited-concise-statement.pdf
    title: Australian Information Commissioner v Medibank Private Limited - Concise Statement (VID497/2024)
    author: org:oaic
    last_modified: "2024-06-19T00:00:00Z"
  - id: treasury-ermakov
    resource: https://home.treasury.gov/news/press-releases/jy2041
    title: United States, Australia, and the United Kingdom Sanction Russian Cyber Actor Responsible for the Medibank Hack
    author: org:us-treasury
    last_modified: "2024-01-23T00:00:00Z"
  - id: wiki-medibank
    resource: https://en.wikipedia.org/wiki/Medibank_Private
    title: Medibank (Wikipedia)
    author: org:wikipedia
  - id: abc-medibank-leak
    resource: https://www.abc.net.au/news/2022-11-10/medibank-data-breach-latest-dark-web-leak/101632746
    title: Medibank data breach - dark web leak (ABC News)
    author: org:abc-news
    last_modified: "2022-11-10T00:00:00Z"
  - id: oaic-acl
    resource: https://www.oaic.gov.au/news/media-centre/australian-clinical-labs-ordered-to-pay-penalties-in-relation-to-medlab-pathology-data-breach-in-first-for-privacy-act
    title: Australian Clinical Labs ordered to pay penalties (first Privacy Act civil penalties)
    author: org:oaic
    last_modified: "2025-10-09T00:00:00Z"
  - id: oaic-medibank-release
    resource: https://www.oaic.gov.au/news/media-centre/oaic-takes-civil-penalty-action-against-medibank
    title: OAIC takes civil penalty action against Medibank
    author: org:oaic
    last_modified: "2024-06-05T00:00:00Z"
  - id: dfat-ermakov
    resource: https://foreignminister.gov.au/node/4622
    title: Cyber sanctions in response to Medibank Private cyber attack (Minister for Foreign Affairs)
    author: org:dfat
    last_modified: "2024-01-23T00:00:00Z"
  - id: asd-ermakov
    resource: https://cyber.gov.au/node/2411
    title: Cyber sanctions in response to Medibank Private cyber attack (ASD's ACSC)
    author: org:australian-signals-directorate
    last_modified: "2024-01-23T00:00:00Z"
  - id: apra-medibank
    resource: https://www.apra.gov.au/news-and-publications/apra-takes-action-against-medibank-private-relation-cyber-incident
    title: APRA takes action against Medibank Private in relation to cyber incident
    author: org:apra
    last_modified: "2023-06-27T00:00:00Z"
generated: { by: claude-code/claude-opus-5-5, at: "2026-10-10T20:30:00Z" }
status: stable
stale_after: "2027-04-10T00:00:00Z"
lesson:
  level: foundation
  time: 45 min
  objectives:
    - Trace the failure chain from infostealer to VPN login to untriaged EDR alerts.
    - Map each stage of the attack path to its ATT&CK technique ID (T1555.003, T1133, T1078, T1213.001).
    - Name the control that would have broken the chain earliest and explain why.
    - "Describe the regulatory aftermath: first Australian cyber sanctions, OAIC proceedings and APRA's capital add-on."
  practice:
    - Build an incident timeline from 7 August to 16 October 2022 and mark every point where a control or alert could have stopped the attacker.
    - Write a one-page lessons-learned memo for a board covering MFA on remote access, browser password sync and alert triage SLAs.
    - "Run a 30-minute tabletop on paper: an EDR alert lands in a shared mailbox at your MSSP on a Friday. Who triages it and how fast?"
  check:
    - Why did the GlobalProtect VPN accept the attacker's login, and why is a device certificate alone not MFA?
    - How long did EDR alerts go unactioned, and what finally triggered the response?
    - What made Australia's response to Ermakov a first?
  next: ["/practices/identity-and-mfa.md", "/practices/logging-and-detection.md", "/frameworks/mitre-attack.md"]
---

# Summary

Between August and October 2022 a Russia-based criminal took about 520 GB from Australia's largest private health insurer, including health claims data on current and former customers. Medibank refused to pay a ransom and the attacker published the data, including records relating to mental health, drug and alcohol treatment and pregnancy terminations. The breach affected about **9.7 million people**.[^oaic-medibank-cs]

It is the clearest ANZ example of a cheap, common failure chain: **infostealer steals saved credentials, VPN accepts a password without MFA, security alerts go untriaged.**

# Timeline

| Date | Event |
| --- | --- |
| Before 7 Aug 2022 | A full-time employee of Medibank's IT contractor, working as an IT service desk operator, saves his Medibank usernames and passwords (standard and admin) in his personal browser profile on a work machine. The profile syncs to his home computer.[^oaic-medibank-cs] |
| ~7 Aug 2022 | Malware on the personal computer steals the credentials.[^oaic-medibank-cs] |
| 12 Aug 2022 | Attacker tests the admin credentials on Medibank's Exchange server.[^oaic-medibank-cs] |
| ~23 Aug 2022 | First login to Medibank's Palo Alto GlobalProtect VPN, which accepted a device certificate **or** username and password; no MFA.[^oaic-medibank-cs] |
| 24-25 Aug 2022 | EDR alerts go to a security operations mailbox; not triaged or escalated by Medibank or its provider.[^oaic-medibank-cs] |
| 25 Aug - 13 Oct 2022 | Attacker explores systems including a Confluence wiki describing database structure, then exfiltrates ~520 GB including the MARS customer database. Further alerts are missed.[^oaic-medibank-cs] |
| 11 Oct 2022 | A high-severity alert linked to the ProxyNotShell Exchange vulnerability is triaged; incident response firm engaged.[^oaic-medibank-cs] |
| 12-13 Oct 2022 | Medibank discloses "unusual activity" and initially says no customer data accessed; trading halt.[^wiki-medibank] |
| 16 Oct 2022 | Analyst identifies suspicious data volumes leaving the network; first awareness of exfiltration.[^oaic-medibank-cs] |
| 19 and 22 Oct 2022 | Attacker contacts Medibank with sample data.[^oaic-medibank-cs] |
| Early Nov 2022 | Medibank refuses to pay. The demand was reported as about US$10 million, sometimes given as US$9.7 million (US$1 per affected customer); Medibank did not confirm the figure.[^wiki-medibank][^abc-medibank-leak] |
| 9 Nov - 1 Dec 2022 | Data published on a dark web blog linked to the REvil ransomware brand.[^oaic-medibank-cs][^abc-medibank-leak] |
| 27 Jun 2023 | APRA announces a A$250 million increase to Medibank's capital adequacy requirement (effective 1 July 2023) over weaknesses in its information security environment.[^apra-medibank] |
| 23 Jan 2024 | Australia sanctions Russian national **Aleksandr Ermakov**, its first use of the cyber sanctions framework; the US and UK act in coordination.[^dfat-ermakov][^asd-ermakov][^treasury-ermakov] |
| 5 Jun 2024 | Australian Information Commissioner files civil penalty proceedings in the Federal Court (VID497/2024).[^oaic-medibank-release] |

# Attack path (MITRE ATT&CK)

The OAIC's concise statement is unusually detailed, which makes this the best-documented ANZ intrusion for mapping. See [MITRE ATT&CK](/frameworks/mitre-attack.md).

| Stage | Technique | Notes |
| --- | --- | --- |
| Credential theft | T1555.003 Credentials from Web Browsers (via infostealer on a personal computer) | Saved Medibank passwords synced from a work browser profile to a home PC[^oaic-medibank-cs] |
| Testing the credentials | T1078 Valid Accounts | Admin credentials tried on Exchange on 12 Aug 2022[^oaic-medibank-cs] |
| Initial access | T1133 External Remote Services + T1078 Valid Accounts | GlobalProtect VPN accepted username and password with no MFA[^oaic-medibank-cs] |
| Privileges | T1078.002 Domain Accounts | The stolen admin account reached "most (if not all)" systems, so little escalation was needed[^oaic-medibank-cs] |
| Discovery | T1213.001 Data from Information Repositories: Confluence | Wiki pages described database structure[^oaic-medibank-cs] |
| Exploitation | T1190 Exploit Public-Facing Application (ProxyNotShell on Exchange) | The 11 Oct alert was linked to ProxyNotShell[^oaic-medibank-cs] |
| Collection and exfiltration | Exfiltration of ~520 GB including the MARS database (specific channel not public) | Over about seven weeks[^oaic-medibank-cs] |
| Impact | T1657 Financial Theft (extortion); staged leak of the most sensitive records | [^abc-medibank-leak] |

# What a pen test would have looked for

- **Remote access authentication:** confirm whether the VPN accepts a password alone. A single login attempt with valid test credentials and no second factor is a critical finding.
- **Credential exposure:** in an authorised engagement, check infostealer and breach data for the organisation's and contractors' accounts (usually via a threat intelligence provider), and check browser password saving and profile sync policy on managed devices.
- **Assumed-breach test from a service desk account:** start with a low-tier IT account and see how far it reaches. Here, one account reached the crown-jewel database.
- **Sensitive data in internal wikis:** search Confluence, SharePoint and file shares for schema diagrams, connection strings and passwords.
- **Detection and response test (purple team):** generate realistic EDR alerts and bulk data movement, then measure whether anyone triages them, including the outsourced SOC. Medibank's alerts sat unactioned.
- **Exchange patch level** during known-exploited bug windows.

See [Pen testing methodologies](/offensive-security/methodologies-and-standards.md).

# Root cause

1. **Credentials stored in a browser and synced to a personal device.**
2. **An admin account with access to "most (if not all)" of Medibank's systems** used by a contractor.[^oaic-medibank-cs]
3. **No MFA on the VPN.**[^oaic-medibank-cs]
4. **Detection that alerted but didn't lead to action** for nearly seven weeks.[^oaic-medibank-cs]
5. The OAIC alleges Medibank knew of serious deficiencies in its security framework from internal and external reports before the breach.[^oaic-medibank-cs]

# Impact

- Personal data (names, dates of birth, addresses, Medicare and passport numbers) and sensitive health and claims data (diagnosis and procedure codes, providers, treatment dates).[^oaic-medibank-cs]
- Public release of the most stigmatising categories first, as pressure.[^abc-medibank-leak]

# Regulatory and legal aftermath

- **Sanctions:** on 23 January 2024 Australia imposed a targeted financial sanction and travel ban on Ermakov under the Autonomous Sanctions Act 2011, the first use of its cyber sanctions framework, after a joint ASD-AFP investigation (Operation Aquila). Dealing with his assets, including paying him a ransom, is a criminal offence.[^dfat-ermakov][^asd-ermakov] US Treasury described it as the first coordinated trilateral action with Australia and the UK, and said Ermakov "played a pivotal" role in the attack.[^treasury-ermakov]
- **OAIC:** alleges serious and/or repeated interference with the privacy of about 9.7 million people (12 March 2021 to 13 October 2022), breaching APP 11.1. The pre-December 2022 maximum of A$2.22 million per contravention applies.[^oaic-medibank-cs][^oaic-medibank-release] No judgment or settlement was found as at October 2026; Medibank said it would defend the case. For scale, the first Privacy Act penalty ever ordered (Australian Clinical Labs, October 2025) was A$5.8 million for about 223,000 people.[^oaic-acl]
- **Prudential:** APRA added A$250 million to Medibank's capital adequacy requirement from 1 July 2023, to stay until an agreed remediation programme is completed, and ran a targeted technology review focused on governance and risk culture.[^apra-medibank]
- **Civil:** customer class actions were filed (status not re-verified here).

# Lessons

1. **Phishing-resistant MFA on all remote access, no exceptions** (device certificate alone is not MFA). See [Identity and MFA](/practices/identity-and-mfa.md).
2. **Block browser password saving and profile sync on managed devices**; use a managed password vault for admins.
3. **Least privilege and tiered admin accounts.** One service-desk admin account should not reach the crown-jewel database.
4. **Treat EDR alerts as a service with SLAs**, including your provider's. See [Logging and detection](/practices/logging-and-detection.md).
5. **Assume contractors' personal devices are compromised.** See [Third-party risk](/practices/third-party-risk.md).
6. **Decide the ransom position in advance.** Medibank's refusal was backed by government and is now the ANZ norm. See [Ransomware and extortion](/threats/ransomware-and-extortion.md).

# Related

- [Optus 2022](/threats/case-optus-2022.md)
- [State-sponsored actors](/threats/state-sponsored-actors.md) (Russia as a criminal safe haven)
- [Manage My Health 2025](/threats/case-manage-my-health-2025.md) (same infostealer-to-portal pattern)
- [Privacy Act and NDB](/australia/privacy-act-and-ndb.md)

# Open questions

- Outcome of AIC v Medibank (VID497/2024). A secondary source seen in search suggested the matter was adjourned to mid-October 2026 and that the court was considering how it relates to the customer class action; not confirmed.
- Class action status.
- Whether APRA's A$250 million capital adjustment has been lifted.
- The ransom figure (US$9.7 million vs US$10 million) was never confirmed by Medibank.

[^oaic-medibank-cs]: Australian Information Commissioner v Medibank Private Limited - Concise Statement
[^treasury-ermakov]: US Treasury - United States, Australia, and the United Kingdom Sanction Russian Cyber Actor Responsible for the Medibank Hack
[^wiki-medibank]: Medibank (Wikipedia)
[^abc-medibank-leak]: Medibank data breach - dark web leak (ABC News)
[^oaic-acl]: Australian Clinical Labs ordered to pay penalties (first Privacy Act civil penalties)
[^oaic-medibank-release]: OAIC takes civil penalty action against Medibank (5 June 2024)
[^dfat-ermakov]: Cyber sanctions in response to Medibank Private cyber attack (Minister for Foreign Affairs, 23 January 2024)
[^asd-ermakov]: Cyber sanctions in response to Medibank Private cyber attack (ASD's ACSC, 23 January 2024)
[^apra-medibank]: APRA takes action against Medibank Private in relation to cyber incident (27 June 2023)
