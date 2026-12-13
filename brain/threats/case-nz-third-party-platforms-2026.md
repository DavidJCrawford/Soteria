---
type: Incident Case Study
title: MediMap and Canvas third-party platform attacks (2026)
description: Two 2026 incidents where third-party platforms failed New Zealand users - the February MediMap medication platform attack that altered patient records and pushed aged care back to paper, and the April-May ShinyHunters breach of Canvas that affected 110,000-120,000 NZ students and staff and ended with Instructure reaching an "agreement" with the attackers.
tags: [case-study, new-zealand, supply-chain, saas, health, education, extortion]
sources:
  - id: ncsc-ctr-2026
    resource: https://www.ncsc.govt.nz/assets/insights/Documents/NCSC-CyberReport_2026-RGB-18092026.pdf
    title: NCSC Cyber Threat Report 2026 (Judgements 3 and 4; Case study 4 - Canvas)
    author: org:ncsc-nz
    last_modified: "2026-09-18T00:00:00Z"
  - id: ncsc-q1-2026
    resource: https://www.ncsc.govt.nz/insights-and-research/insights-reports/quarter-one-cyber-security-insights-2/
    title: Quarter One Cyber Security Insights 2026
    author: org:ncsc-nz
  - id: rnz-medimap
    resource: https://www.odt.co.nz/news/national/patient-names-changed-charlie-kirk-major-nz-health-app-hack-rnz
    title: Patient names changed to 'Charlie Kirk' in major NZ health app hack (RNZ, via ODT)
    author: org:rnz
    last_modified: "2026-07-16T00:00:00Z"
  - id: ibnz-medimap
    resource: https://www.insurancebusinessmag.com/nz/news/cyber/medication-system-breach-hits-aged-care-across-new-zealand-566409.aspx
    title: Medication system breach hits aged care across New Zealand (Insurance Business NZ)
    author: org:insurance-business
    last_modified: "2026-02-25T00:00:00Z"
  - id: ibnz-medimap-court
    resource: https://www.insurancebusinessmag.com/nz/news/cyber/medimap-seeks-urgent-court-orders-after-cyber-patient-data-incident-566556.aspx
    title: MediMap seeks urgent court orders after cyber patient data incident (Insurance Business NZ)
    author: org:insurance-business
    last_modified: "2026-02-26T00:00:00Z"
  - id: reedsmith-canvas
    resource: https://www.reedsmith.com/articles/canvasinstructure-cyberattack-key-developments-and-action-items-for-higher-education-institutions
    title: Canvas/Instructure cyberattack - key developments and action items for higher education institutions (Reed Smith)
    author: org:reed-smith
    last_modified: "2026-05-14T00:00:00Z"
  - id: ibnz-medimap-hacker
    resource: https://www.insurancebusinessmag.com/nz/news/cyber/selfdescribed-medimap-hacker-reports-erasing-seized-health-data-566720.aspx
    title: Self-described MediMap hacker reports erasing seized health data (Insurance Business NZ)
    author: org:insurance-business
    last_modified: "2026-02-26T00:00:00Z"
  - id: ibnz-medimap-review
    resource: https://www.insurancebusinessmag.com/nz/news/cyber/medimap-hack-to-fall-under-health-review-567380.aspx
    title: MediMap hack to fall under health review (Insurance Business NZ)
    author: org:insurance-business
    last_modified: "2026-03-04T00:00:00Z"
  - id: opc-summit-2026
    resource: https://www.privacy.org.nz/tuhono-connect/statements-media-releases/commissioner-speech-to-the-2026-national-cyber-security-summit/
    title: Privacy Commissioner speech to the 2026 National Cyber Security Summit
    author: org:office-of-the-privacy-commissioner-nz
  - id: rnz-canvas-agreement
    resource: https://www.rnz.co.nz/news/top/594982/canvas-parent-company-instructure-says-agreement-reached-with-hackers
    title: Canvas parent company Instructure says 'agreement' reached with hackers (RNZ)
    author: org:rnz
    last_modified: "2026-05-12T00:00:00Z"
  - id: ncsc-canvas
    resource: https://www.ncsc.govt.nz/news/canvas-data-breach-affecting-some-learning-institutions/
    title: Canvas data breach affecting some learning institutions (NCSC NZ)
    author: org:ncsc-nz
    last_modified: "2026-05-08T00:00:00Z"
generated: { by: claude-code/claude-opus-5-5, at: "2026-10-10T23:00:00Z" }
status: stable
stale_after: "2027-03-31T00:00:00Z"
lesson:
  level: foundation
  time: 40 min
  objectives:
    - Contrast MediMap's integrity attack on clinical records with Canvas's data theft and extortion.
    - Map each incident's initial access and impact to ATT&CK (T1078, T1565.001, T1190, T1491.002, T1657).
    - List NCSC's six lessons for organisations relying on third-party platforms.
    - Explain what a customer can and cannot test when the breach happens inside the vendor's platform.
  practice:
    - "Run a paper tabletop: your core SaaS platform is down for a week, or its records have been altered. What is your fallback?"
    - Write a vendor assurance checklist covering independent pen test summaries, free or trial tiers, SBOM and notification timeframes.
    - Build parallel incident timelines for MediMap (February-March 2026) and Canvas (April-May 2026).
  check:
    - How did the attacker get into MediMap, according to its director?
    - What did Instructure say it did on 11 May 2026, and how did legal commentary describe it?
    - Why is integrity as important as confidentiality in clinical systems?
  next: ["/practices/third-party-risk.md", "/practices/incident-response.md", "/frameworks/secure-software-development.md"]
---

# Summary

NCSC NZ's 2026 report uses these two incidents to make one point: New Zealand organisations depend on third-party and often offshore platforms they cannot see into, and when those platforms fail, the NZ customer has few options.[^ncsc-ctr-2026]

The NCSC report is the main source. Incident detail comes from vendor statements as reported by RNZ and trade press, and from legal-firm reporting.

# MediMap (February 2026)

- **What:** MediMap is a medication management platform used by aged care facilities, hospices and community pharmacies.
- **What happened:** On Sunday 22 February 2026 MediMap detected "unauthorised entry" that modified patients' demographic records: names, dates of birth, assigned prescriber, location of care and resident status. Some living residents were marked as deceased and some names were changed to "Charlie Kirk". The platform went into maintenance mode and facilities fell back to paper.[^rnz-medimap][^ibnz-medimap] NCSC confirms records were altered and medication distribution was disrupted.[^ncsc-ctr-2026]
- **Scale:** the number of facilities and people affected has not been disclosed. The Aged Care Association said up to 60% of aged care facilities might use the app.[^rnz-medimap]
- **Extortion claim:** someone claiming responsibility sent media a sample of patient records and threatened further release unless unspecified demands were met. MediMap obtained an urgent injunction against anyone accessing, sharing or publishing data "believed to have been taken". The same person later told Stuff they had "permanently deleted all data"; media could not verify their identity or the claim. MediMap has not confirmed whether data was exfiltrated as well as altered. Police, Health NZ and the Privacy Commissioner were notified.[^ibnz-medimap-court][^ibnz-medimap-hacker][^ibnz-medimap][^rnz-medimap]
- **How they got in:** MediMap director Geoffrey Sayer said it was "a case of someone stealing credentials and using those credentials of a legitimate user".[^ibnz-medimap-hacker] A nurse said access needed an organisation-level login and an individual credential but no two-factor authentication; MediMap has not commented on that.[^ibnz-medimap] Who the attacker was has not been disclosed.
- **Recovery:** by 4 March 2026 the platform was coming back online. MediMap said it had "rebuilt a secure production environment, completed a forensic review and validation of our data, identified the specific demographic records that were altered, and strengthened authentication controls". All passwords were reset, and medication changes made on paper during the outage needed clinical review.[^ibnz-medimap-review]
- **Regulators:** the Health Minister said the Ministry of Health's review of the [Manage My Health](/threats/case-manage-my-health-2025.md) breach would cover the systemic issues behind MediMap too.[^ibnz-medimap-review] The Privacy Commissioner discussed MediMap publicly in March 2026, saying mandatory baseline controls such as MFA could raise the floor for health systems;[^opc-summit-2026] no formal Privacy Commissioner investigation of MediMap had been announced as at October 2026.
- **Why it matters:** this is an integrity attack on clinical data, not just theft. Wrong medication records are a direct patient-safety risk, and the users (rest homes, hospices) are small organisations with little ability to respond.
- Q1 2026 had three C2 "highly significant" incidents involving sensitive data on thousands of New Zealanders; NCSC does not say which incidents those were in the sources reviewed.[^ncsc-q1-2026]

# Canvas (May 2026)

- **What:** Canvas is a US-owned, cloud-hosted learning management system used by many of NZ's largest tertiary institutions, schools and education suppliers.[^ncsc-ctr-2026]
- **What happened:** NCSC says cybercriminals breached Canvas in May 2026, accessed user information and **posted ransom demands on users' login pages**, affecting millions of users globally.[^ncsc-ctr-2026] The detailed timeline from legal reporting:[^reedsmith-canvas]
  - 30 April 2026: ShinyHunters breaches Instructure's Canvas systems through a vulnerability in its production systems, since patched. Instructure's CEO later said the vulnerability concerned support tickets in Canvas's Free for Teacher accounts; no CVE or technical detail has been published.[^rnz-canvas-agreement]
  - 1-6 May: Instructure notifies customers, calls the incident contained, then resolved; ShinyHunters posts a ransom letter with a 6 May deadline.
  - 7 May: a second intrusion, linked to "Free-For-Teacher" accounts, posts a ShinyHunters message on Canvas login pages; Canvas is taken offline and mostly restored by the evening of 8 May.
  - 11 May: Instructure says it "reached an agreement" with the attacker covering all affected institutions; the data was returned with "digital confirmation" ("shred logs") that it was destroyed.[^rnz-canvas-agreement] Instructure did not publicly use the word "ransom" or give an amount; Reed Smith describes the agreement as a ransom payment.[^reedsmith-canvas] Promises to destroy data cannot be verified.
- **Scale claimed:** ShinyHunters claimed data on 275 million people from nearly 9,000 schools; not verified by Instructure.[^reedsmith-canvas]
- **Earlier incident:** Instructure's Salesforce environment had been breached by social engineering in September 2025, a separate event.[^reedsmith-canvas]
- **NZ impact:** over thirty NZ tertiary institutions, schools and education suppliers. The Ministry of Education estimates **110,000 to 120,000 students and staff** were affected. Names, emails, student IDs and messages between users were taken. Institutions lost the ability to deliver course material, take submissions, mark work and communicate for several days, while the US operator restored services with limited communication.[^ncsc-ctr-2026] NCSC said on 8 May 2026 that it was working with the Ministry of Education, universities and tertiary institutions, and told anyone approached for money not to engage and to report it to Police.[^ncsc-canvas]

# Attack path (MITRE ATT&CK)

See [MITRE ATT&CK](/frameworks/mitre-attack.md).

| Incident | Stage | Technique | Status |
| --- | --- | --- | --- |
| MediMap | Initial access | T1078 Valid Accounts (stolen credentials of a legitimate user) | Per MediMap's director[^ibnz-medimap-hacker]; how the credentials were stolen not disclosed |
| MediMap | Impact | T1565.001 Data Manipulation: Stored Data Manipulation | Confirmed[^ncsc-ctr-2026][^rnz-medimap] |
| MediMap | Extortion | T1657 Financial Theft (extortion claim) | Claimed by the attacker, not confirmed[^ibnz-medimap-court] |
| Canvas | Initial access | T1190 Exploit Public-Facing Application (support-ticket flaw in Free for Teacher accounts) | Per Instructure, as reported[^reedsmith-canvas][^rnz-canvas-agreement] |
| Canvas | Collection | Names, emails, student IDs, course records and messages | Confirmed by Instructure[^reedsmith-canvas] |
| Canvas | Second intrusion | Abuse of "Free-For-Teacher" accounts (T1078 Valid Accounts / T1136 Create Account are plausible; detail not public) | Reported[^reedsmith-canvas] |
| Canvas | Impact | T1491.002 Defacement: External Defacement (login pages); T1657 Financial Theft (extortion, settled by "agreement") | Confirmed[^ncsc-ctr-2026][^rnz-canvas-agreement][^reedsmith-canvas] |

# What a pen test would have looked for

Both incidents happened inside the vendor's platform, so the NZ customer could not have tested them directly. What a customer can do is require and review the vendor's testing, and test its own side:

- **Vendor assurance:** ask for recent independent pen test summaries and remediation status, including tests of multi-tenant isolation and of free or trial account tiers (Canvas's second intrusion came through free accounts).
- **Customer-side configuration:** test your own tenant: SSO and MFA enforcement, admin roles, API tokens, and what a compromised staff account can change.
- **Integrity checks (MediMap):** in a test environment, confirm that changes to clinical records are logged with the user, can be detected, and can be rolled back from an independent source.
- **Authorisation:** testing a SaaS platform needs the provider's permission, usually via its published testing policy or bug bounty. See [Scoping and rules of engagement](/offensive-security/pentest-fundamentals.md).

# Lessons (from NCSC)

1. **Assess supplier cyber security during procurement**, not after. Include it in contract award criteria.[^ncsc-ctr-2026]
2. **Exercise a third-party breach.** What do you do if your core SaaS platform is down for a week, or its data is altered?[^ncsc-ctr-2026] See [Incident response](/practices/incident-response.md).
3. **Get ongoing assurance**, not a one-off questionnaire.[^ncsc-ctr-2026]
4. **Write data protection and cyber expectations into contracts**, including notification timeframes and communication duties.[^ncsc-ctr-2026] See [Third-party risk](/practices/third-party-risk.md).
5. **Ask for an SBOM** and understand dependencies.[^ncsc-ctr-2026]
6. **Integrity matters as much as confidentiality** in clinical and operational systems: keep the ability to validate records against an independent source.

# Related

- [Manage My Health 2025](/threats/case-manage-my-health-2025.md)
- [Edge and supply chain attacks](/threats/edge-and-supply-chain-attacks.md)
- [Qantas 2025](/threats/case-qantas-2025.md)
- [NCSC NZ Cyber Threat Report](/threats/ncsc-nz-threat-report.md)

# Open questions

- **Awaiting:** the Ministry of Health's review of the Manage My Health breach, which is expected to cover the issues behind MediMap. Re-check by 31 March 2027.

[^ncsc-ctr-2026]: NCSC Cyber Threat Report 2026
[^ncsc-q1-2026]: Quarter One Cyber Security Insights 2026
[^rnz-medimap]: Patient names changed to 'Charlie Kirk' in major NZ health app hack (RNZ, 24 February 2026, updated 16 July 2026)
[^ibnz-medimap]: Medication system breach hits aged care across New Zealand (Insurance Business NZ, 25 February 2026)
[^ibnz-medimap-court]: MediMap seeks urgent court orders after cyber patient data incident (Insurance Business NZ, 26 February 2026)
[^reedsmith-canvas]: Canvas/Instructure cyberattack - key developments and action items (Reed Smith, 14 May 2026)
[^ibnz-medimap-hacker]: Self-described MediMap hacker reports erasing seized health data (Insurance Business NZ, 26 February 2026)
[^ibnz-medimap-review]: MediMap hack to fall under health review (Insurance Business NZ, 4 March 2026)
[^opc-summit-2026]: Privacy Commissioner speech to the 2026 National Cyber Security Summit (March 2026)
[^rnz-canvas-agreement]: Canvas parent company Instructure says 'agreement' reached with hackers (RNZ, 12 May 2026)
[^ncsc-canvas]: Canvas data breach affecting some learning institutions (NCSC NZ, 8 May 2026)
