---
type: Incident Case Study
title: Superannuation fund credential-stuffing attacks (2025)
description: The coordinated account-takeover attacks on AustralianSuper, Rest, Hostplus, Insignia and Australian Retirement Trust in late March and early April 2025, in which reused passwords let criminals drain some members' retirement savings.
tags: [case-study, australia, financial-services, superannuation, credential-stuffing, account-takeover, mfa]
sources:
  - id: abc-super
    resource: https://www.abc.net.au/news/2025-04-04/superannuation-cyber-attack-rest-afsa/105137820
    title: Australian superannuation funds hit by cyber attacks, with members' money stolen (ABC News)
    author: org:abc-news
    last_modified: "2025-04-04T00:00:00Z"
  - id: wiki-2025-au
    resource: https://en.wikipedia.org/wiki/2025_in_Australia
    title: 2025 in Australia (Wikipedia)
    author: org:wikipedia
  - id: ncsc-ctr-2026
    resource: https://www.ncsc.govt.nz/assets/insights/Documents/NCSC-CyberReport_2026-RGB-18092026.pdf
    title: NCSC Cyber Threat Report 2026 (Lumma Stealer case study)
    author: org:ncsc-nz
    last_modified: "2026-09-18T00:00:00Z"
  - id: fs-austsuper-750k
    resource: https://www.financialstandard.com.au/news/australiansuper-says-cyberattack-losses-total-750k-179808227
    title: AustralianSuper says cyberattack losses total $750k (Financial Standard)
    author: org:financial-standard
    last_modified: "2025-04-14T00:00:00Z"
  - id: cyberdaily-super
    resource: https://www.cyberdaily.au/security/11940-hackers-target-aussie-pensioners-in-major-super-fund-cyber-attack
    title: Hackers target Aussie pensioners in major super fund cyber attack (Cyber Daily)
    author: org:cyber-daily
    last_modified: "2025-04-10T00:00:00Z"
  - id: cyberdaily-ncsc-scams
    resource: https://www.cyberdaily.au/security/11952-breaking-national-cyber-security-coordinator-warns-of-scams-following-superannuation-hack
    title: National Cyber Security Coordinator warns of scams following superannuation hack (Cyber Daily)
    author: org:cyber-daily
  - id: apra-roundtable-2025
    resource: https://www.apra.gov.au/news-and-publications/apra-releases-notes-superannuation-industry-roundtable-july-2025-following
    title: APRA releases notes from superannuation industry roundtable (July 2025)
    author: org:apra
    last_modified: "2025-08-11T00:00:00Z"
generated: { by: claude-code/claude-opus-5-5, at: "2026-10-10T20:30:00Z" }
status: stable
stale_after: "2027-04-10T00:00:00Z"
lesson:
  level: foundation
  time: 35 min
  objectives:
    - Explain credential stuffing and why it is account takeover, not a breach of the funds' core systems.
    - Map the attack path to ATT&CK (T1589.001, T1110.004, T1078, T1098, T1657).
    - "Name the controls that would have broken the chain: customer MFA on money-moving actions, rate limiting and breached-password checks."
  practice:
    - On a lab you own or PortSwigger's authentication labs, test rate limiting and account enumeration on a login form, and write up the findings.
    - "Write a lessons-learned memo on adding friction to high-risk changes: cooling-off periods and out-of-band confirmation for bank detail changes."
    - Check your own important accounts for password reuse and MFA, using a password manager's breach report.
  check:
    - How did AustralianSuper's reported losses change between the first reports and 14 April 2025?
    - Which fund confirmed its incident was credential stuffing?
    - Why might pension-phase accounts have been targeted?
  next: ["/practices/identity-and-mfa.md", "/career/personal-cyber-hygiene.md", "/australia/apra-cps-234-and-cps-230.md"]
---

# Summary

Over the weekend of 29-30 March 2025 and into early April, several of Australia's largest superannuation funds (AustralianSuper, Rest, Hostplus, Insignia Financial and Australian Retirement Trust) saw waves of unauthorised login attempts against member accounts.[^abc-super][^wiki-2025-au] At AustralianSuper, four members were first reported to have lost a combined **$500,000**;[^abc-super] by 14 April AustralianSuper put total losses at about **$750,000** after finding more members affected.[^fs-austsuper-750k] The other funds reported that most attempts were repelled, though some members had personal information accessed.[^abc-super]

The attack was not a breach of the funds' core systems. It was **account takeover using passwords already stolen elsewhere** (credential stuffing), against member portals where MFA was not enforced for everyone.

# Timeline

| Date | Event |
| --- | --- |
| ~29-30 Mar 2025 | Attempted attacks on multiple funds over the weekend, per the Association of Superannuation Funds of Australia (ASFA)[^abc-super] |
| Month to 4 Apr 2025 | AustralianSuper reportedly faces about 600 attempted attacks (ABC). AustralianSuper's own statement, as reported elsewhere, was that criminals may have used up to 600 members' stolen passwords to log in to accounts in attempts to commit fraud[^abc-super][^cyberdaily-super] |
| 4 Apr 2025 | Attacks become public. AustralianSuper members report login failures and $0 balances, which the fund attributes to high-traffic outages. Funds working with the National Cyber Security Coordinator. PM Albanese comments publicly[^abc-super] |
| 4 Apr 2025 | The Coordinator, Lt Gen Michelle McGuinness, warns members about follow-on scams and tells them to contact funds only through channels they have found themselves[^cyberdaily-ncsc-scams] |
| 14 Apr 2025 | AustralianSuper puts losses at about $750,000[^fs-austsuper-750k] |
| 11 Aug 2025 | APRA publishes notes from a July 2025 industry roundtable: the incidents targeted individual members and were "contained"; APRA reminds trustees of its authentication and MFA expectations[^apra-roundtable-2025] |

# Root cause and initial access

- **Credential stuffing:** automated login attempts using username and password pairs from earlier breaches and infostealer logs, betting that members reuse passwords. **Insignia Financial** confirmed its incident was credential stuffing, with an unusual number of login attempts against its Expand platform, and AustralianSuper said criminals may have used up to 600 members' stolen passwords.[^cyberdaily-super] (An earlier draft of this note said the National Cyber Security Coordinator attributed the activity to credential stuffing. Her public statement found in this pass was about follow-on scams, not attribution; the attribution comes from the funds.)[^cyberdaily-ncsc-scams]
- Media reports suggested accounts in the pension (drawdown) phase were targeted because they can request lump-sum withdrawals.[^cyberdaily-super]
- Member portals at the time did not require MFA for all members or all actions (reported; individual funds' settings varied).
- The abundance of stolen credentials is the background condition: NCSC NZ alerted 26,000 New Zealanders in December 2025 that Lumma Stealer malware had taken their credentials, some linked to bank accounts.[^ncsc-ctr-2026]

# Attack path (MITRE ATT&CK)

See [MITRE ATT&CK](/frameworks/mitre-attack.md).

| Stage | Technique | Notes |
| --- | --- | --- |
| Get credentials | T1589.001 Gather Victim Identity Information: Credentials | From earlier breaches and infostealer logs |
| Initial access | T1110.004 Brute Force: Credential Stuffing | Confirmed by Insignia[^cyberdaily-super] |
| Account access | T1078 Valid Accounts | Member portal logins without MFA |
| Change details | T1098 Account Manipulation (e.g. bank or contact details) | Typical for this fraud; specific steps at each fund not published |
| Impact | T1657 Financial Theft | Withdrawals from AustralianSuper members' accounts[^abc-super][^fs-austsuper-750k] |

# What a pen test would have looked for

- **Login endpoint abuse resistance:** in a test environment, or in production under agreed limits, check rate limits per account and per IP, bot detection, lockout behaviour and whether alerts fire on a burst of failed logins. Coordinate with the client first: a stuffing test can trigger real lockouts and look like an attack.
- **MFA coverage for customers:** confirm MFA is required for login and especially for withdrawals and changes to bank details, email and phone number, and that it cannot be bypassed via password reset, mobile app APIs or legacy endpoints.
- **Breached-password checks:** whether registration and password change reject known-breached passwords.
- **Business logic:** can a new bank account be added and a withdrawal made in one session with no cooling-off or out-of-band confirmation?
- **Account enumeration:** whether login or reset pages reveal which member numbers or emails exist.

See [Pen testing methodologies](/offensive-security/methodologies-and-standards.md) and [OWASP](/frameworks/owasp.md).

# Impact

- Direct theft from AustralianSuper members: $500,000 across four members as first reported, later about $750,000.[^abc-super][^fs-austsuper-750k]
- Rest: no money taken; members' first names, email addresses and member numbers may have been exposed. Affected-account figures conflict: about 8,000 (AFR) versus about 1% of members, roughly 20,000 (SMH), both as reported secondhand.[^cyberdaily-super]
- Service disruption at AustralianSuper as traffic and defensive measures affected logins.[^abc-super]
- Reputational damage to a sector holding Australians' compulsory retirement savings, and warnings of follow-on phishing and scams aimed at worried members.[^abc-super]

# Regulatory aftermath

- APRA's prudential standard CPS 234 (information security) applies to super trustees. APRA followed up with letters to industry on MFA and critical authentication controls and restated them at a July 2025 roundtable.[^apra-roundtable-2025] No enforcement action was found.
- The funds moved to stronger authentication. Several announced mandatory MFA for members after the attacks (reported; not re-verified).

# Lessons

1. **MFA for customers, not just staff**, especially for actions that move money or change contact or bank details. See [Identity and MFA](/practices/identity-and-mfa.md).
2. **Detect credential stuffing:** rate-limit by IP and account, use bot detection, check passwords against known-breached lists, and alert on spikes in failed logins.
3. **Add friction to high-risk changes:** cooling-off periods and out-of-band confirmation when bank details, email or phone numbers change, before withdrawals.
4. **Plan for login floods** so defence doesn't become a self-inflicted outage.
5. **Your customers' password reuse is your risk.** Push passkeys where you can.

# Related

- [Scams and BEC](/threats/scams-and-bec.md)
- [Lessons from ANZ incidents](/threats/lessons-from-anz-incidents.md)
- [ASD Annual Cyber Threat Report](/threats/asd-annual-cyber-threat-report.md)

# Open questions

- The number of accounts accessed at each fund (Rest's 8,000 vs ~20,000 in particular) and confirmed total losses across all funds.
- Any APRA or ASIC enforcement (none found).
- Which funds now require MFA by default.

[^abc-super]: Australian superannuation funds hit by cyber attacks, with members' money stolen (ABC News)
[^wiki-2025-au]: 2025 in Australia (Wikipedia)
[^ncsc-ctr-2026]: NCSC Cyber Threat Report 2026 (Lumma Stealer case study)
[^fs-austsuper-750k]: AustralianSuper says cyberattack losses total $750k (Financial Standard, 14 April 2025; headline only, paywalled)
[^cyberdaily-super]: Hackers target Aussie pensioners in major super fund cyber attack (Cyber Daily, 4 April 2025)
[^cyberdaily-ncsc-scams]: National Cyber Security Coordinator warns of scams following superannuation hack (Cyber Daily)
[^apra-roundtable-2025]: APRA releases notes from superannuation industry roundtable (11 August 2025)
