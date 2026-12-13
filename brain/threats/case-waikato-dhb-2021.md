---
type: Incident Case Study
title: Waikato DHB ransomware attack (2021)
description: The May 2021 ransomware attack that took down every IT system and phone line at Waikato District Health Board for weeks, disrupted hospital care across the region, and led to patient and staff data being published - New Zealand's most disruptive cyber incident to date.
tags: [case-study, new-zealand, health, ransomware, operational-disruption, legacy-it]
sources:
  - id: wiki-waikato
    resource: https://en.wikipedia.org/wiki/Waikato_District_Health_Board_ransomware_attack
    title: Waikato District Health Board ransomware attack (Wikipedia)
    author: org:wikipedia
  - id: nzherald-waikato-claim
    resource: https://www.nzherald.co.nz/nz/waikato-dhb-cyber-attack-group-claims-responsibility-says-it-has-confidential-patient-details/OV6DORGTXIU474ANBCZH7NXZOY/
    title: Waikato DHB cyber attack - group claims responsibility (NZ Herald)
    author: org:nz-herald
    last_modified: "2021-05-25T00:00:00Z"
  - id: rnz-waikato-leak
    resource: https://www.rnz.co.nz/news/national/445735/waikato-dhb-ransomware-attack-documents-released-online
    title: Waikato DHB ransomware attack - documents released online (RNZ)
    author: org:rnz
    last_modified: "2021-06-29T00:00:00Z"
  - id: rnz-waikato-opc
    resource: https://www.rnz.co.nz/news/national/445819/waikato-dhb-won-t-face-fines-for-data-breach-but-may-face-liability-privacy-commissioner
    title: Waikato DHB won't face fines for data breach but may face liability - Privacy Commissioner (RNZ)
    author: org:rnz
    last_modified: "2021-06-30T00:00:00Z"
  - id: rnz-waikato-restore
    resource: https://www.rnz.co.nz/news/national/444765/waikato-dhb-still-affected-by-cyber-attack
    title: Waikato DHB still affected by cyber attack (RNZ)
    author: org:rnz
    last_modified: "2021-06-15T00:00:00Z"
  - id: inphysec-review
    resource: https://static.info.content.health.nz/docs/publications/WDHB-Final-Report-2.0-redacted.pdf
    title: Waikato District Health Board (WDHB) Incident Response Analysis - Final Report (InPhySec Security, redacted)
    author: org:inphysec-security
    last_modified: "2022-09-02T00:00:00Z"
  - id: healthnz-review-page
    resource: https://www.healthnz.govt.nz/publications/waikato-district-health-board-wdhb-incident-response-analysis
    title: Waikato District Health Board (WDHB) Incident Response Analysis (Health NZ publication page)
    author: org:health-nz
    last_modified: "2022-12-06T00:00:00Z"
  - id: hinz-waikato
    resource: https://www.hinz.org.nz/news/566060/Waikato-DHB-cyber-attack-likely-from-phishing-email.htm
    title: Waikato DHB cyber-attack likely from phishing email (Health Informatics New Zealand)
    author: org:hinz
    last_modified: "2021-05-18T00:00:00Z"
  - id: ccdcoe-waikato
    resource: https://cyberlaw.ccdcoe.org/wiki/Waikato_Hospitals_ransomware_attack_(2021)
    title: Waikato Hospitals ransomware attack (2021) (NATO CCDCOE International cyber law toolkit)
    author: org:nato-ccdcoe
generated: { by: claude-code/claude-opus-5-5, at: "2026-10-10T23:00:00Z" }
status: stable
stale_after: "2027-10-10T00:00:00Z"
lesson:
  level: foundation
  time: 40 min
  objectives:
    - Explain why Waikato DHB is NZ's reference case for operational cyber harm rather than data theft.
    - Map the attack to ATT&CK (T1566.001, T1486, T1657) and explain why T1490 Inhibit System Recovery was not achieved.
    - Explain why recovery took weeks even though backups survived.
    - Summarise the independent review's forward-looking recommendations.
  practice:
    - Build an incident timeline from 18 May to 21 December 2021, marking when services, not servers, came back.
    - Map the services of an imaginary small clinic to the servers they depend on, then plan restore order as a paper exercise.
    - "Run a paper tabletop: all IT and phones are down for three weeks. What downtime procedures does a hospital need?"
  check:
    - What does the review say about whether backups were reachable by the attacker?
    - Why couldn't the IT team tell when it was safe to reconnect restored servers?
    - Why could the Privacy Commissioner not fine the DHB?
  next: ["/practices/backup-and-ransomware-resilience.md", "/practices/incident-response.md", "/threats/ransomware-and-extortion.md"]
---

# Summary

On 18 May 2021, ransomware took down all IT systems and phone lines at Waikato District Health Board, which ran Waikato Hospital in Hamilton plus several smaller hospitals.[^hinz-waikato][^ccdcoe-waikato] (Some accounts give 19 May, but the DHB's statements about the outage were published on 18 May.) Clinicians went back to paper for weeks, surgeries were postponed, radiation therapy patients were sent elsewhere, and patient, staff and financial data was later published. The DHB's chief executive called it the biggest cyber attack in New Zealand history.[^wiki-waikato]

It remains NZ's reference case for **operational** cyber harm, as distinct from data theft.

# Timeline

| Date | Event |
| --- | --- |
| 18 May 2021 | Ransomware detected; all IT systems and phones down across several hundred servers and thousands of workstations. The DHB says an email attachment is thought to be the entry point, and the chief executive says no ransom will be paid[^hinz-waikato][^wiki-waikato] |
| Following days | Elective surgeries postponed; some patients transferred to other DHBs; radiation therapy interrupted[^wiki-waikato] |
| 25 May 2021 | An unnamed group claims responsibility, says it holds patient, staff and financial data, and gives a deadline to make contact. DHB and government rule out paying[^nzherald-waikato-claim] |
| 26 May 2021 | Privacy Commissioner warns all DHBs to fix IT vulnerabilities[^wiki-waikato] |
| 27 May 2021 | Officials confirm the stolen data is genuine[^wiki-waikato] |
| 2 Jun 2021 | About half of servers restored[^wiki-waikato] |
| ~7 Jun 2021 | Radiation therapy resumes[^wiki-waikato] |
| 15 Jun 2021 | Most clinical, records, lab and radiology services restored; large outpatient backlog remains[^rnz-waikato-restore] |
| 29 Jun 2021 | Correspondence, medical records and financial data published on the dark web; Health Minister Andrew Little promises an independent inquiry[^rnz-waikato-leak][^wiki-waikato] |
| 30 Jun 2021 | Privacy Commissioner says the DHB won't be fined (NZ law had no fines for this) but could face liability for harm[^rnz-waikato-opc] |
| 21 Dec 2021 | DHB says hospital services have returned to full functionality[^ccdcoe-waikato] |

# Root cause and initial access

- **The independent review** was written by InPhySec Security for the Ministry of Health (final report dated 2 September 2022) and published in redacted form by Te Whatu Ora on 6 December 2022.[^inphysec-review][^healthnz-review-page]
- **Initial access was not disclosed in the review.** Its sections on the incident itself ("The Incident: Malicious Activity") are withheld under the Official Information Act.[^inphysec-review] The only public account is the DHB's early statement on 18 May 2021 that an email attachment was thought to be the entry point, and the chief executive's description of a phishing email.[^hinz-waikato][^ccdcoe-waikato] That is the DHB's belief on day one, never confirmed in a published forensic finding.
- **Backups survived.** The review says WDHB's backups were provided by a third party and were not accessible to WDHB's network, so "restoration via backup was always feasible", and recovery from backup was the DHB's strategy from day one.[^inphysec-review] This matches the chief executive's statement at the time that the board had backups for all its files and would use them to rebuild.[^ccdcoe-waikato] Wikipedia's claim that attackers deleted most backups is contradicted by both and is not supported by the review.[^wiki-waikato]
- **Single deployment.** The review says the attack reached its maximum extent on the first day: "a single deployment of malware that did not go further".[^inphysec-review]
- **Why recovery was slow:** the IT team did not have a clear map of how servers related to clinical services, so restored servers did not mean restored services, and it was hard to judge when it was safe to reconnect. An effective restoration plan was not in place until 4 June; the first "critical" services went live on 11 June; some IT services were unavailable for about two months.[^inphysec-review]
- **The group and ransomware family were not disclosed** by the DHB, the Ministry or the review. Media at the time reported a Zeppelin connection, which the Health Minister would not confirm, and other reporting linked it to Conti.[^wiki-waikato] (The review discusses Conti only in the context of the separate 2021 attack on Ireland's Health Service Executive.)[^inphysec-review]
- **Context the review gives:** rapid COVID-19 changes to support remote working affected the state of IT systems at the time, and business continuity plans did not cover a total, prolonged IT loss.[^inphysec-review]

# Attack path (MITRE ATT&CK)

The public record is thin because the review redacts the intrusion detail. See [MITRE ATT&CK](/frameworks/mitre-attack.md).

| Stage | Technique | Status |
| --- | --- | --- |
| Initial access | T1566 Phishing (T1566.001 attachment) | DHB's early belief[^hinz-waikato]; detail redacted in the review |
| Data theft | Exfiltration (method unknown) | Confirmed: data was later published[^rnz-waikato-leak] |
| Backups | T1490 Inhibit System Recovery | Not achieved: the review says backups were out of the attacker's reach[^inphysec-review] |
| Impact | T1486 Data Encrypted for Impact | Confirmed (ransomware) |
| Extortion | T1657 Financial Theft (extortion, leak threat) | Confirmed: claim and deadline on 25 May[^nzherald-waikato-claim] |

# What a pen test would have looked for

- **Phishing resilience:** an authorised phishing simulation plus a check of what one phished user can reach (VPN, Citrix, email, file shares).
- **Remote access hardening:** the review notes the rushed COVID-era remote-working changes. Test every remote access path for MFA and exposure.
- **Privileged access paths:** an internal test (assumed-breach from a standard workstation) to see how quickly an attacker can become domain admin. The review's own recommendations stress tight limits on privileged accounts and where they can log in.[^inphysec-review]
- **Segmentation:** whether clinical systems, corporate IT and backups sit on separate networks with enforced boundaries.
- **Backup reachability:** can an attacker with domain admin reach, delete or encrypt backups?
- **Detection:** whether the security team sees and acts on the test's activity. The review calls for logging and monitoring with a mandate to act, even when that affects services.[^inphysec-review]

See [Pen testing methodologies](/offensive-security/methodologies-and-standards.md).

# Impact

- About a month of serious disruption, with some IT services out for about two months and backlogs lasting longer.[^wiki-waikato][^rnz-waikato-restore][^inphysec-review]
- Patient notes, staff details and financial data stolen and published.[^rnz-waikato-leak]
- The total recovery cost has not been disclosed; the redacted review does not state it.[^inphysec-review]

# Regulatory and legal aftermath

- Under the [Privacy Act 2020](/new-zealand/privacy-act-2020.md) the Privacy Commissioner had no power to fine; liability exists only via complaints and the Human Rights Review Tribunal.[^rnz-waikato-opc]
- Waikato DHB was absorbed into Te Whatu Ora (Health NZ) when DHBs were abolished on 1 July 2022, which centralised health IT and security.
- The attack shaped the government's view of health sector cyber risk and resourcing of the NCSC and CERT NZ.
- The independent review's recommendations are mostly forward-looking, for the whole health system: segment data and identify high-risk data assets, encrypt data, control and monitor privileged accounts, mandate logging and monitoring across the estate including legacy systems, exercise cyber incident response plans, add a cyber-specific arrangement to the all-of-government CIMS emergency framework, and move clinical staff to workable MFA (eventually passwordless).[^inphysec-review]

# Lessons

1. **Backups must survive the attacker, and restores must be planned at service level.** Backups held out of the attacker's reach made recovery possible, but restoring servers without a map of which servers make up which clinical service cost weeks. Keep immutable or offline copies and rehearse full service restores. See [Backup and ransomware resilience](/practices/backup-and-ransomware-resilience.md).
2. **Hospitals need downtime procedures that work for weeks, not hours.** Paper processes, phone fallbacks and patient transfer agreements must be exercised. See [Incident response](/practices/incident-response.md).
3. **Legacy and underfunded IT is a patient safety issue**, not just an IT budget line.
4. **Don't pay, but be ready for the leak.** Government's no-pay stance held; plan communications and support for people whose data is published.
5. **A flat network turns one foothold into a region-wide outage.** Segment clinical systems.

# Related

- [Mercury IT 2022](/threats/case-mercury-it-2022.md)
- [Manage My Health 2025](/threats/case-manage-my-health-2025.md)
- [Ransomware and extortion](/threats/ransomware-and-extortion.md)
- [NCSC NZ](/new-zealand/ncsc-nz.md)

[^wiki-waikato]: Waikato District Health Board ransomware attack (Wikipedia)
[^nzherald-waikato-claim]: Waikato DHB cyber attack - group claims responsibility (NZ Herald)
[^rnz-waikato-leak]: Waikato DHB ransomware attack - documents released online (RNZ)
[^rnz-waikato-opc]: Waikato DHB won't face fines for data breach but may face liability (RNZ)
[^rnz-waikato-restore]: Waikato DHB still affected by cyber attack (RNZ)
[^inphysec-review]: Waikato District Health Board (WDHB) Incident Response Analysis - Final Report, InPhySec Security, 2 September 2022 (redacted)
[^healthnz-review-page]: Waikato District Health Board (WDHB) Incident Response Analysis (Health NZ publication page, 6 December 2022)
[^hinz-waikato]: Waikato DHB cyber-attack likely from phishing email (HINZ, 18 May 2021)
[^ccdcoe-waikato]: Waikato Hospitals ransomware attack (2021) (NATO CCDCOE International cyber law toolkit)
