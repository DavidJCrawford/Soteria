---
type: Incident Case Study
title: MediSecure ransomware breach (2024)
description: The 2024 ransomware attack on former e-prescription provider MediSecure, which exposed prescription and health data on about 12.9 million Australians - the largest health data breach in Australian history - and ended with the company in administration unable to tell individuals they were affected.
tags: [case-study, australia, health, ransomware, data-breach, legacy-data, notification]
sources:
  - id: abc-medisecure
    resource: https://www.abc.net.au/news/2024-07-18/medisecure-data-cyber-hack-12-million/104112736
    title: MediSecure reveals 12.9 million Australians had personal data stolen in cyber attack (ABC News)
    author: org:abc-news
    last_modified: "2024-07-18T00:00:00Z"
  - id: ha-medisecure
    resource: https://www.homeaffairs.gov.au/about-us/our-portfolios/cyber-security/cyber-coordinator/medisecure-cyber-security-incident
    title: MediSecure cyber security incident (National Cyber Security Coordinator)
    author: org:department-of-home-affairs
  - id: bc-medisecure
    resource: https://www.bleepingcomputer.com/news/security/medisecure-e-script-firm-hit-by-large-scale-ransomware-data-breach/
    title: MediSecure e-script firm hit by 'large-scale' ransomware data breach (BleepingComputer)
    author: org:bleepingcomputer
    last_modified: "2024-05-16T00:00:00Z"
  - id: medisecure-notice
    resource: https://medisecurenotification.wordpress.com/
    title: MediSecure cyber security incident notification (statements authorised by the administrators and liquidators, FTI Consulting)
    author: org:medisecure
    last_modified: "2024-07-18T00:00:00Z"
  - id: oaic-medisecure
    resource: https://www.oaic.gov.au/news/media-centre/statement-on-medisecure-data-breach-september-2024
    title: Statement on MediSecure data breach (OAIC)
    author: org:oaic
    last_modified: "2024-09-13T00:00:00Z"
generated: { by: claude-code/claude-opus-5-5, at: "2026-10-10T23:00:00Z" }
status: stable
stale_after: "2027-04-10T00:00:00Z"
lesson:
  level: foundation
  time: 30 min
  objectives:
    - Explain why legacy data held after losing a contract became a 12.9 million-person liability.
    - Map what is known of the attack to ATT&CK (T1199, T1486, T1657) and mark which stages are unconfirmed.
    - Explain why being unable to identify affected individuals blocks breach notification.
  practice:
    - Write an incident timeline from the May 2023 tender to the OAIC's September 2024 decision not to investigate.
    - Draft an end-of-contract data clause covering secure deletion or hand-over, as a lessons-learned memo for a government buyer.
    - "Run a paper tabletop: your organisation holds semi-structured data and must notify affected people within weeks. What do you need already in place?"
  check:
    - What did MediSecure say about the origin of the incident, and was it ever confirmed?
    - Why did the OAIC decide not to investigate?
    - What data fields were taken?
  next: ["/practices/incident-response.md", "/practices/third-party-risk.md", "/threats/ransomware-and-extortion.md"]
---

# Summary

MediSecure was one of two national electronic prescription delivery services in Australia until late 2023, when the government tender went exclusively to Fred IT's eRx. In May 2024 MediSecure disclosed it was the victim of a ransomware attack. In July 2024 it said about **12.9 million people** who used its service between about March 2019 and November 2023 were affected: the largest health data breach in Australia's history by number of people.[^medisecure-notice][^ha-medisecure][^abc-medisecure]

The company had lost its main revenue stream, entered voluntary administration in June 2024 after the federal government declined to bail it out, and said it could not afford to identify affected individuals.[^abc-medisecure]

# Timeline

| Date | Event |
| --- | --- |
| May 2023 | Government finalises tender for national prescription delivery; awarded exclusively to eRx[^ha-medisecure] |
| Mar 2019 to Nov 2023 | Approximate period covered by the stolen prescription data[^medisecure-notice] |
| 13 Apr 2024 | MediSecure becomes aware of the incident when a database server is found encrypted by suspected ransomware[^medisecure-notice] |
| 16 May 2024 | The National Cyber Security Coordinator announces a "large-scale ransomware data breach" at a commercial health information organisation; MediSecure identifies itself the same day and says early indicators point to one of its third-party vendors[^bc-medisecure][^abc-medisecure] |
| 17 May 2024 | A complete backup of the server is restored and analysis of the affected data begins[^medisecure-notice] |
| 3-4 Jun 2024 | FTI Consulting appointed administrators of MediSecure Ltd (3 June) and liquidators of its trading subsidiary Operations MDS Pty Ltd (4 June)[^medisecure-notice][^abc-medisecure] |
| 18 Jul 2024 | ~12.9 million affected disclosed; MediSecure says it has ceased its own investigation. The dataset (about 6.5 TB) reportedly listed for sale on a dark web forum for $50,000 (currency not stated)[^medisecure-notice][^abc-medisecure] |
| 13 Sep 2024 | OAIC says it will not investigate MediSecure's handling of personal information[^oaic-medisecure] |

# Root cause and initial access

**Not disclosed.** MediSecure's only statement on the cause was preliminary: "early indicators suggest the incident originated from one of our third-party vendors". It did not name the vendor or the method.[^bc-medisecure][^medisecure-notice] In July 2024 the administrators said MediSecure had **ceased its investigation** of the incident. Its forensic work found that 6.5 TB on the encrypted database server was "likely exfiltrated", but the encrypted server could not be examined to show exactly what was accessed.[^medisecure-notice] No ransomware group has been publicly named. The AFP is investigating under Operation Aquila with ASD support.[^medisecure-notice]

# Attack path (MITRE ATT&CK)

Little is public. See [MITRE ATT&CK](/frameworks/mitre-attack.md).

| Stage | Technique | Status |
| --- | --- | --- |
| Initial access | T1199 Trusted Relationship (via a third-party vendor) | Preliminary company statement only; never confirmed[^bc-medisecure][^medisecure-notice] |
| Collection and exfiltration | About 6.5 TB taken (method not disclosed) | "Likely exfiltrated" per MediSecure's forensics; dataset listed for sale[^medisecure-notice][^abc-medisecure] |
| Impact | T1486 Data Encrypted for Impact; T1657 Financial Theft (data sale) | Database server encrypted by suspected ransomware; restored from backup. Sale listing reported[^medisecure-notice][^abc-medisecure] |

# What a pen test would have looked for

- **Vendor access paths:** every route a supplier has into the environment (remote support tools, shared hosting, managed databases), and whether those routes have MFA, are time-limited and are logged.
- **Data inventory as a test output:** testers who find a store of years-old national prescription data should report it as a finding. Data that no longer serves a purpose is pure exposure.
- **Exfiltration detection:** a controlled large outbound transfer to see whether anyone notices. 6.5 TB is a lot of traffic.
- **Searchability of data for breach response:** less a pen-test item than an incident-readiness one, but MediSecure's inability to identify who was in its data shows why the test report should note where unindexed personal data lives.

See [Pen testing methodologies](/offensive-security/methodologies-and-standards.md) and [Third-party risk](/practices/third-party-risk.md).

# What was taken

Full names, phone numbers, addresses, dates of birth, Medicare numbers and expiry dates, and prescription details: medication names, strength, quantity, reason for prescription and dosage instructions. Healthcare provider information was also exposed. No credit card details.[^abc-medisecure][^ha-medisecure]

# Response

- MediSecure said it could not identify specific affected individuals "despite making all reasonable efforts" because the data was semi-structured and unstructured, and that doing so would cost more than it could afford. It did not contact people individually.[^medisecure-notice][^abc-medisecure]
- The National Cyber Security Coordinator, Lt Gen Michelle McGuinness, led the government response and warned that searching for the stolen data online could be a criminal offence. The AFP investigated.[^abc-medisecure]
- Government reassured the public that eRx and current prescriptions were unaffected.[^ha-medisecure]

# Regulatory and legal aftermath

- MediSecure notified the OAIC under the NDB scheme. On 13 September 2024 the OAIC said it would **not** investigate MediSecure's information-handling practices, because the remedies it could get would not be proportionate to the cost of a full investigation.[^oaic-medisecure] A company in administration is a weak target for penalties or compensation.
- Whether the dataset was sold or published after the July 2024 listing has not been reported.

# Lessons

1. **Legacy data in a business that has lost its purpose is a ticking liability.** After losing the tender, MediSecure still held years of national prescription data. Exit plans should include secure deletion or hand-over of data.
2. **If you can't identify who's in your data, you can't notify them.** Data mapping and indexing are prerequisites for breach response. See [Incident response](/practices/incident-response.md).
3. **Government reliance on small vendors for national health infrastructure** creates concentrated risk. Contract for security obligations and for end-of-contract data destruction. See [Third-party risk](/practices/third-party-risk.md).
4. **Health data is a prime extortion target** across ANZ (Medibank, MediSecure, Manage My Health). See [Ransomware and extortion](/threats/ransomware-and-extortion.md).

# Related

- [Medibank 2022](/threats/case-medibank-2022.md)
- [Manage My Health 2025](/threats/case-manage-my-health-2025.md)
- [Privacy Act and NDB](/australia/privacy-act-and-ndb.md)
- [Lessons from ANZ incidents](/threats/lessons-from-anz-incidents.md)

# Open questions

- **Awaiting:** outcome of the AFP investigation (Operation Aquila). No date; re-check by 30 June 2027.

[^abc-medisecure]: MediSecure reveals 12.9 million Australians had personal data stolen in cyber attack (ABC News)
[^ha-medisecure]: MediSecure cyber security incident (National Cyber Security Coordinator)
[^bc-medisecure]: MediSecure e-script firm hit by 'large-scale' ransomware data breach (BleepingComputer, 16 May 2024)
[^medisecure-notice]: MediSecure cyber security incident notification (statements of 16 May to 18 July 2024, authorised by the administrators and liquidators)
[^oaic-medisecure]: Statement on MediSecure data breach (OAIC, 13 September 2024)
