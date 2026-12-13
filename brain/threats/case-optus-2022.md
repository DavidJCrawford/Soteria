---
type: Incident Case Study
title: Optus data breach (2022)
description: The September 2022 theft of up to 10 million current and former Optus customers' records through an exposed, unauthenticated API - what happened, why, and the regulatory and legal aftermath that reshaped Australian cyber policy.
tags: [case-study, australia, telecommunications, data-breach, api-security, privacy, oaic]
sources:
  - id: wiki-optus
    resource: https://en.wikipedia.org/wiki/2022_Optus_data_breach
    title: 2022 Optus data breach (Wikipedia)
    author: org:wikipedia
  - id: oaic-optus
    resource: https://www.oaic.gov.au/news/media-centre/australian-information-commissioner-takes-civil-penalty-action-against-optus
    title: Australian Information Commissioner takes civil penalty action against Optus
    author: org:oaic
    last_modified: "2025-08-08T00:00:00Z"
  - id: oaic-acl
    resource: https://www.oaic.gov.au/news/media-centre/australian-clinical-labs-ordered-to-pay-penalties-in-relation-to-medlab-pathology-data-breach-in-first-for-privacy-act
    title: Australian Clinical Labs ordered to pay penalties (first Privacy Act civil penalties)
    author: org:oaic
    last_modified: "2025-10-09T00:00:00Z"
  - id: eftm-acma
    resource: https://eftm.com/2024/06/optus-cyberattack-was-not-highly-sophisticated-or-one-that-required-advanced-skills-acma-tells-federal-court-248421
    title: Optus cyberattack was not highly sophisticated, ACMA tells Federal Court (EFTM, reporting ACMA's filing)
    author: org:eftm
  - id: acs-optus-ransom
    resource: https://ia.acs.org.au/article/2022/optus-hackers-demand--US1m-to-keep-data-secret.html
    title: Optus hackers demand US$1m to keep data secret (Information Age, ACS)
    author: org:acs
  - id: acs-acma-optus
    resource: https://ia.acs.org.au/article/2024/optus-sued-by-communications-watchdog-over-2022-data-breach.html
    title: Optus sued by communications watchdog over 2022 data breach (Information Age, ACS, quoting ACMA's statement)
    author: org:acs
    last_modified: "2024-05-22T00:00:00Z"
  - id: mlex-optus-trial
    resource: https://www.mlex.com/mlex/articles/2421321/optus-class-action-regulatory-cases-over-australian-data-breach-to-be-heard-in-2027
    title: Optus class action, regulatory cases over Australian data breach to be heard in 2027 (MLex)
    author: org:mlex
    last_modified: "2025-12-12T00:00:00Z"
  - id: mlex-optus-intervene
    resource: https://www.mlex.com/mlex/articles/2485551/optus-data-breach-class-allowed-to-intervene-in-australian-watchdog-s-case
    title: Optus data-breach class allowed to intervene in Australian watchdog's case (MLex)
    author: org:mlex
    last_modified: "2026-06-04T00:00:00Z"
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-06-30T00:00:00Z"
lesson:
  level: foundation
  time: 45 min
  objectives:
    - Explain how an unauthenticated internet-facing API exposed up to 10 million customers' records.
    - Map the attack to ATT&CK (T1595, T1190, T1119) and to OWASP API1/API2.
    - "Name the control that would have broken the chain: retesting a fixed flaw on every host running the same code."
    - Summarise the OAIC, ACMA, class action and policy aftermath.
  practice:
    - On OWASP Juice Shop or PortSwigger's access control labs, find and exploit a broken object-level authorisation flaw, then write it up as an Optus-style finding.
    - "Write a lessons-learned memo on attack surface ownership: how would your organisation know about a dormant, non-decommissioned server?"
    - Draft an ATT&CK mapping table for the attack and note which stages had no malware or stolen credentials.
  check:
    - According to ACMA's filing as reported, why was the flaw still live in September 2022 after being fixed in 2021?
    - Why did calling the attack sophisticated backfire?
    - What change to Australian privacy penalties followed in December 2022?
  next: ["/frameworks/owasp.md", "/offensive-security/web-app-pentesting.md", "/practices/patching-and-vulnerability-management.md"]
---

# Summary

In September 2022 an attacker pulled personal information on up to 10 million current, former and prospective Optus customers (about a third of Australia's population), including passport, driver licence and Medicare numbers. It was the breach that woke Australia up: it led to higher privacy penalties, a national Cyber Security Coordinator, the 2023-2030 Cyber Security Strategy and, eventually, the [Cyber Security Act 2024](/australia/cyber-security-act-2024.md).[^wiki-optus]

# What happened

| Date | Event |
| --- | --- |
| 17-20 Sep 2022 | Attack window alleged by ACMA. Optus becomes aware at about 8 pm on 19 September and blocks traffic to the affected server at 3:45 am on 20 September[^eftm-acma] |
| 20 Sep 2022 | Optus's technical team confirms suspicious activity |
| 21 Sep 2022 | Breach confirmed; regulators told |
| 22 Sep 2022 | Optus announces the breach publicly |
| 24 Sep 2022 | A user called "Optusdata" on the Breached forum demands US$1 million in Monero (reported in Australian media as about A$1.5 million), posts sample records and threatens to release 10,000 a day; the post is later deleted with an apology. AFP opens a criminal investigation[^acs-optus-ransom][^wiki-optus] |
| 6 Oct 2022 | AFP arrests a 19-year-old Sydney man for sending SMS extortion to 93 affected customers (not the hacker); emergency regulation lets Optus share data with banks |
| 11 Oct 2022 | OAIC and ACMA open investigations |
| 10 Nov 2022 | Optus sets aside A$140 million for costs |
| Apr 2023 | Class action filed by Slater and Gordon |
| 10 Nov 2023 | Federal Court rules Optus cannot keep its Deloitte forensic report confidential |
| 20 Nov 2023 | CEO Kelly Bayer Rosmarin resigns, after the separate November 2023 network outage |
| 22 May 2024 | ACMA files Federal Court proceedings against Optus Mobile under the Telecommunications (Interception and Access) Act 1979[^acs-acma-optus] |
| Jun 2024 | ACMA's filing, as reported, says the attack was not highly sophisticated[^eftm-acma] |
| 8 Aug 2025 | Australian Information Commissioner files civil penalty proceedings[^oaic-optus] |
| Dec 2025 | Justice Beach sets the class action's first-stage trial for eight weeks from 7 June 2027[^mlex-optus-trial] |
| Jun 2026 | Class action applicants given leave to intervene in the OAIC penalty case[^mlex-optus-intervene] |

Sources: Wikipedia timeline, OAIC, ACMA's statement and filing as reported, MLex court reporting.[^wiki-optus][^oaic-optus][^acs-acma-optus][^eftm-acma] The ransom figures are the same demand in two currencies: US$1 million was the amount in the forum post, and A$1.5 million was the Australian-dollar equivalent used by some outlets.[^acs-optus-ransom]

# Root cause and initial access

- The attacker queried an **internet-facing API that did not require authentication** and returned customer records, iterating through identifiers.
- Government and media accounts attributed this to human error that left the API exposed; Optus initially described a "sophisticated" attack.[^wiki-optus]
- **ACMA's account (mid-2024 court filing, as reported):** a coding error in access controls was introduced in September 2018. Optus detected it in August 2021 and fixed it on its main servers, but the same flaw stayed live on another server that was not needed and had not been decommissioned. The attacker exploited it to bypass access controls and sent continual requests to the target APIs, a "simple process of trial and error". ACMA asked Optus to produce Deloitte's final report into the attack.[^eftm-acma] This is ACMA's allegation, not a court finding. The Deloitte report has not been published: the November 2023 ruling was about whether Optus could claim privilege over it in the class action, not about public release.[^wiki-optus]
- The OAIC's lessons point the same way: clear ownership of internet-facing domains, checking that requests for personal information are authorised, and layered controls so one failure isn't enough.[^oaic-optus]

# Attack path (MITRE ATT&CK)

See [MITRE ATT&CK](/frameworks/mitre-attack.md) and the OWASP API Security Top 10 in [OWASP](/frameworks/owasp.md).

| Stage | Technique | Notes |
| --- | --- | --- |
| Find the target | T1595 Active Scanning | An exposed, forgotten endpoint is found from the internet (exact discovery method not public) |
| Initial access | T1190 Exploit Public-Facing Application | Broken access control on an internet-facing API (OWASP API1/API2: broken object-level authorisation and broken authentication)[^eftm-acma] |
| Collection | T1119 Automated Collection | Continual scripted requests iterating through customer records[^eftm-acma] |
| Exfiltration | Data returned in the API responses | No separate exfiltration channel was needed |
| Impact | T1657 Financial Theft (extortion) | US$1 million demand, then retracted[^acs-optus-ransom] |

No malware, no phishing, no stolen credentials. That is why it matters for testers: the whole attack fits inside a routine web/API test.

# What a pen test would have looked for

- **Attack surface discovery first:** enumerate every subdomain and host (certificate transparency logs, DNS, cloud asset inventories) and compare against what the organisation thinks it owns. Dormant hosts that still talk to production data are the finding.
- **Unauthenticated API calls:** request each API endpoint with no token, an expired token and another user's token.
- **Object-level authorisation (IDOR/BOLA):** change identifiers in requests and see whether other customers' records come back.
- **Rate limiting and anomaly detection:** send a controlled burst of sequential requests and check whether anything throttles or alerts.
- **Fix verification:** retest a fixed flaw on every host that runs the same code, not just the one where it was reported. Optus's alleged failure was exactly this gap.

See [Pen testing methodologies](/offensive-security/methodologies-and-standards.md) and [Reconnaissance and OSINT](/offensive-security/reconnaissance-and-osint.md).

# Impact

- Up to 10 million people affected; 2.1 million had identity document numbers exposed (1.2 million with at least one current, valid number).[^wiki-optus]
- Data: names, dates of birth, addresses, phone numbers, emails; passport, driver licence and Medicare numbers; for some, birth and marriage certificate details and defence/police ID numbers.[^oaic-optus]
- States paid to replace driver licences; Victoria added a second card number to licences.[^wiki-optus]

# Regulatory and legal aftermath

- **OAIC civil penalty proceedings** (filed 8 August 2025): the Commissioner alleges Optus seriously interfered with the privacy of about 9.5 million Australians from 17 October 2019 to 20 September 2022 by failing to take reasonable steps under APP 11. One contravention is alleged per person, with a maximum of A$2.22 million each (the pre-December 2022 penalty regime applies).[^oaic-optus] In June 2026 Justice Beach let the class action applicants intervene in this case. No judgment found as at 13 December 2026.[^mlex-optus-intervene]
- **Context:** in October 2025 the Federal Court ordered Australian Clinical Labs to pay A$5.8 million in the first-ever Privacy Act civil penalties, for a 2022 breach of about 223,000 people. That sets an early benchmark, though Optus's scale is about 40 times larger.[^oaic-acl]
- **ACMA** filed Federal Court proceedings on 22 May 2024 against Optus Mobile, alleging that between 17 and 20 September 2022 Optus "failed to protect the confidentiality of its customers' personal information from unauthorised interference or unauthorised access as required under the Telecommunications (Interception and Access) Act 1979". Optus said it would defend the case.[^acs-acma-optus] As reported from the filing, ACMA alleges one contravention for each of about 3.6 million active customers, at up to A$250,000 each.[^eftm-acma] No judgment found as at 13 December 2026.
- **Class action** by Slater and Gordon, filed April 2023 and joined by about 100,000 customers.[^wiki-optus] The first-stage trial is listed for eight weeks from 7 June 2027.[^mlex-optus-trial]
- **Policy:** privacy penalties raised to the greater of A$50 million, three times the benefit, or 30% of turnover (December 2022);[^oaic-acl] the National Office of Cyber Security and Cyber Security Coordinator created in 2023.[^wiki-optus]

# Lessons

1. **Know every internet-facing endpoint.** Forgotten test and dormant subdomains are a classic failure. See [Patching and vulnerability management](/practices/patching-and-vulnerability-management.md).
2. **Authenticate and authorise every API call**, and rate-limit enumeration. Treat APIs as first-class attack surface (OWASP API Top 10).
3. **Don't keep what you don't need.** Former customers' identity document numbers should not have been retained for years.
4. **Detect bulk access.** An API returning millions of records to one client should trip an alert. See [Logging and detection](/practices/logging-and-detection.md).
5. **Say less, more accurately, early on.** Calling it "sophisticated" did reputational damage once the cause emerged. See [Incident response](/practices/incident-response.md).

# Related

- [Medibank 2022](/threats/case-medibank-2022.md)
- [Privacy Act and NDB](/australia/privacy-act-and-ndb.md)
- [Lessons from ANZ incidents](/threats/lessons-from-anz-incidents.md)

# Open questions

- **Awaiting:** judgment and any penalty in *Australian Information Commissioner v Singtel Optus* (Federal Court, Justice Beach). No hearing date or judgment found on 13 December 2026; re-check by 30 June 2027.
- **Awaiting:** judgment and any penalty in ACMA's Federal Court case against Optus Mobile (filed May 2024). Still no judgment found on 13 December 2026; Justice Beach had flagged a possible joint hearing with the class action. Re-check by 30 June 2027.
- **Awaiting:** the Slater and Gordon class action first-stage trial, listed from 7 June 2027. Re-check after it starts (30 June 2027).

[^wiki-optus]: 2022 Optus data breach (Wikipedia)
[^oaic-optus]: Australian Information Commissioner takes civil penalty action against Optus
[^oaic-acl]: Australian Clinical Labs ordered to pay penalties (first Privacy Act civil penalties)
[^eftm-acma]: Optus cyberattack was not highly sophisticated, ACMA tells Federal Court (EFTM, June 2024)
[^acs-optus-ransom]: Optus hackers demand US$1m to keep data secret (Information Age, 2022)
[^acs-acma-optus]: Optus sued by communications watchdog over 2022 data breach (Information Age, 22 May 2024)
[^mlex-optus-trial]: Optus class action, regulatory cases over Australian data breach to be heard in 2027 (MLex, 12 December 2025)
[^mlex-optus-intervene]: Optus data-breach class allowed to intervene in Australian watchdog's case (MLex, 4 June 2026)
