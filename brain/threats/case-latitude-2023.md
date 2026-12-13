---
type: Incident Case Study
title: Latitude Financial data breach (2023)
description: The March 2023 theft of about 14 million records, including 7.9 million driver licence numbers, from Australian and New Zealand customers and applicants of consumer lender Latitude, after an attack that began at a major vendor yielded a Latitude employee's login credentials.
tags: [case-study, australia, new-zealand, financial-services, data-breach, third-party, data-retention, oaic]
sources:
  - id: latitude-site
    resource: https://www.latitudefinancial.com.au/latitude-cyber-incident/
    title: Latitude Cyber Incident - information and support
    author: org:latitude-financial
  - id: oaic-latitude-2026
    resource: https://www.oaic.gov.au/news/media-centre/oaics-action-in-relation-to-the-2023-latitude-data-breach-and-information-to-update-and-assist-individuals
    title: OAIC's action in relation to the 2023 Latitude Data Breach
    author: org:oaic
    last_modified: "2026-09-25T00:00:00Z"
  - id: wiki-latitude
    resource: https://en.wikipedia.org/wiki/Latitude_Financial_Services
    title: Latitude Financial Services (Wikipedia)
    author: org:wikipedia
  - id: abc-latitude
    resource: https://www.abc.net.au/news/2023-03-28/latitude-financial-customers-frustrated-lack-of-communication/102151166
    title: Latitude Financial customers frustrated at lack of communication (ABC News)
    author: org:abc-news
    last_modified: "2023-03-28T00:00:00Z"
  - id: latitude-asx-20230316
    resource: https://quoteapi.com/resources/4ec85c869fdae450/announcements/lfs.asx/3A614964/LFS_Cyber_Incident.pdf?embed=1
    title: LFS Cyber Incident (Latitude ASX announcement, 16 March 2023)
    author: org:latitude-financial
    last_modified: "2023-03-16T00:00:00Z"
  - id: 1news-latitude-ransom
    resource: https://www.1news.co.nz/2023/04/11/latitude-receives-ransom-demand-after-major-data-hack/
    title: Latitude receives ransom demand after major data hack (1News)
    author: org:1news
    last_modified: "2023-04-11T00:00:00Z"
  - id: ibm-nz-latitude-joint
    resource: https://www.insurancebusinessmag.com/nz/news/cyber/australia-new-zealand-join-forces-to-tackle-latitude-data-breach-445521.aspx
    title: Australia, New Zealand join forces to tackle Latitude data breach (Insurance Business NZ)
    author: org:insurance-business
generated: { by: claude-code/claude-opus-5-5, at: "2026-10-10T20:30:00Z" }
status: stable
stale_after: "2027-04-10T00:00:00Z"
lesson:
  level: foundation
  time: 40 min
  objectives:
    - Explain how an attack that began at a major vendor yielded a Latitude employee's credentials.
    - Map the attack path to ATT&CK, including T1199 Trusted Relationship and T1078 Valid Accounts.
    - "Name the control that would have shrunk the harm most: destroying data on former customers."
    - Describe the first joint OAIC and NZ OPC investigation and why cross-border notification matters.
  practice:
    - Write a lessons-learned memo arguing that retention is a security control, using the 7.9 million licence numbers and the pre-2013 records.
    - Draw an incident timeline from the 16 March disclosure to the 27 March revision and 11 April ransom refusal, and note how the changing numbers affected trust.
    - "Draft a data retention checklist for identity document numbers: collect only when required, verify then discard, or tokenise."
  check:
    - How did Latitude's estimate of affected records change between 16 and 27 March 2023?
    - Which privacy principles in Australia and NZ cover destroying data you no longer need?
    - Whose credentials did the attacker use, according to Latitude's ASX announcement?
  next: ["/practices/third-party-risk.md", "/new-zealand/privacy-act-2020.md", "/australia/privacy-act-and-ndb.md"]
---

# Summary

In March 2023 attackers stole personal information on current and former customers and loan applicants of Latitude Financial, a consumer lender operating in Australia and New Zealand (cards, personal loans, interest-free retail finance with partners such as major electronics and furniture retailers). About 14 million records were taken. It is one of the largest breaches to affect New Zealanders, and the defining ANZ example of **harm caused by keeping data too long**.[^wiki-latitude][^latitude-site]

# What happened

- **Discovery and disclosure:** Latitude disclosed a cyber attack in mid-March 2023. Its 16 March ASX announcement put the theft at about 103,000 identification documents (over 97% driver licence copies) from one service provider and about 225,000 customer records from a second, roughly 328,000 in all. On 27 March 2023 it revised the figure to about 14 million.[^latitude-asx-20230316][^wiki-latitude][^abc-latitude]
- **Initial access:** in Latitude's words, the activity "is believed to have originated from a major vendor used by Latitude", and the attacker obtained **Latitude employee** login credentials before the incident was isolated. The attacker then used those credentials to steal data held by two other service providers.[^latitude-asx-20230316] (An earlier draft of this note said the credentials belonged to an employee of the vendor; Latitude's announcement says they were a Latitude employee's credentials, obtained via an attack that began at the vendor.)
- **Ransom:** on 11 April 2023 Latitude said it had received a ransom demand and would not pay. The NZ Privacy Commissioner's office publicly supported that decision.[^1news-latitude-ransom]

# What was taken

Latitude's own summary of compromised data, across Australian and NZ customers and applicants:[^latitude-site]

| Data | Approximate number |
| --- | --- |
| Driver licence numbers (some with name, address, phone, date of birth) | 7.9 million |
| Copies of driver licences or passports | 103,000 |
| Passport numbers | 53,000 |
| Monthly account statements | fewer than 100 |
| Income and expense information from loan applications | 900,000 applications |
| Bank account numbers (no passwords) | 308,000 |
| Credit card or card account numbers (no expiry or CVC; mostly expired or closed) | 143,000 |

ABC reported that about six million of the records dated back to before 2013.[^abc-latitude] That is the core lesson: much of the harm came from data about people who had stopped being customers years earlier.

# Attack path (MITRE ATT&CK)

See [MITRE ATT&CK](/frameworks/mitre-attack.md). Latitude has not published how the vendor was compromised.

| Stage | Technique | Notes |
| --- | --- | --- |
| Entry via supplier | T1199 Trusted Relationship | Activity began at a major vendor[^latitude-asx-20230316] |
| Credential access | Method not public (T1078 Valid Accounts once obtained) | Latitude employee credentials taken before isolation[^latitude-asx-20230316] |
| Lateral movement to data | T1078 Valid Accounts against third-party platforms | Credentials used against two other service providers holding customer data[^latitude-asx-20230316] |
| Collection | T1530 Data from Cloud Storage / T1213 Data from Information Repositories (exact store not public) | ID document images and customer records |
| Impact | T1657 Financial Theft (extortion) | Demand refused 11 April 2023[^1news-latitude-ransom] |

# What a pen test would have looked for

- **Third-party access review:** list every vendor connection and account, and test whether vendor-side access can reach Latitude identities or systems (shared jump hosts, SSO trust, support tooling).
- **Credential blast radius:** with a test account at the same privilege as the compromised employee, see which SaaS and service-provider platforms it can reach and how much data it can export. Check MFA and conditional access on each.
- **Bulk export controls:** whether one account can download hundreds of thousands of ID document images without throttling or alert.
- **Data retention testing:** during an assumed-breach test, record how old the oldest reachable customer records are. Old records found reachable is a reportable finding in its own right.

See [Pen testing methodologies](/offensive-security/methodologies-and-standards.md) and [Third-party risk](/practices/third-party-risk.md).

# Response

- Contained the attack and worked with ASD's ACSC, the AFP and agencies.[^latitude-site]
- Notified affected people by email or letter; offered reimbursement of ID document replacement costs, a support line in both countries, and free mental health support.[^latitude-site]
- Pointed customers to credit bans (Australia) and credit file suppression (NZ) with Equifax, illion, Experian and Centrix.[^latitude-site]

# Regulatory and legal aftermath

- **OAIC investigation:** opened 10 May 2023, examining whether Latitude took reasonable steps to protect personal information and to destroy or de-identify information it no longer needed. As at 25 September 2026 the OAIC said it "continues to progress" the investigation and had made no findings.[^oaic-latitude-2026]
- **Representative complaint:** accepted by the OAIC in February 2024 on behalf of current and former Latitude customers. A determination could declare class members entitled to compensation. Individual complaints are on hold while it runs.[^oaic-latitude-2026]
- **New Zealand:** on 10 May 2023 the OAIC and the NZ Office of the Privacy Commissioner announced a **joint investigation**, reported as the first between the two offices. It covers whether Latitude protected the information and disposed of what it no longer needed, how the attackers got in and how long they were inside, and Latitude's response. The two regulators can reach separate outcomes.[^ibm-nz-latitude-joint] The OAIC's September 2026 update describes its investigation as still in progress.[^oaic-latitude-2026]
- **Class action:** filed in Australia (not re-verified here).

# Lessons

1. **Retention is a security control.** Destroy or de-identify data you no longer need (APP 11.2 in Australia, IPP 9 in NZ). Licence numbers for ex-customers are pure liability. See [Privacy Act and NDB](/australia/privacy-act-and-ndb.md) and [NZ Privacy Act 2020](/new-zealand/privacy-act-2020.md).
2. **Vendor accounts are your accounts.** Require MFA and least privilege for every third-party user, and monitor them like staff. See [Third-party risk](/practices/third-party-risk.md).
3. **Don't announce a number until you're confident.** Latitude's early figure was revised up many times over, which damaged trust. See [Incident response](/practices/incident-response.md).
4. **Plan cross-border notification** (OAIC and NZ OPC) from the start if you operate in both countries.
5. **Identity document numbers need special handling:** collect only when required, verify then discard, or tokenise.

# Related

- [Optus 2022](/threats/case-optus-2022.md)
- [Medibank 2022](/threats/case-medibank-2022.md)
- [Lessons from ANZ incidents](/threats/lessons-from-anz-incidents.md)

# Open questions

- How the vendor was compromised and how the Latitude employee's credentials were taken (not disclosed).
- Outcome of the joint OAIC/OPC investigation and the OAIC representative complaint; whether the NZ OPC has reached a separate view.
- Class action status in Australia.

[^latitude-site]: Latitude Cyber Incident - information and support
[^oaic-latitude-2026]: OAIC's action in relation to the 2023 Latitude Data Breach
[^wiki-latitude]: Latitude Financial Services (Wikipedia)
[^abc-latitude]: Latitude Financial customers frustrated at lack of communication (ABC News)
[^latitude-asx-20230316]: LFS Cyber Incident (Latitude ASX announcement, 16 March 2023)
[^1news-latitude-ransom]: Latitude receives ransom demand after major data hack (1News, 11 April 2023)
[^ibm-nz-latitude-joint]: Australia, New Zealand join forces to tackle Latitude data breach (Insurance Business NZ)
