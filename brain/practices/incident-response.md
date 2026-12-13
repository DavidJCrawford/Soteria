---
type: Practice
title: Incident response
description: How to prepare for, run and learn from a cyber incident using NIST SP 800-61 Rev 3, with the AU and NZ reporting clocks and the ransom-payment decision.
resource: https://csrc.nist.gov/pubs/sp/800/61/r3/final
tags: [incident-response, reporting, ransomware, regulation, australia, new-zealand]
sources:
  - id: nist-800-61r3
    resource: https://csrc.nist.gov/pubs/sp/800/61/r3/final
    title: "NIST SP 800-61 Rev. 3: Incident Response Recommendations and Considerations for Cybersecurity Risk Management: A CSF 2.0 Community Profile"
    author: org:nist
    last_modified: "2025-04-03T00:00:00Z"
  - id: ha-ransom-factsheet
    resource: https://www.homeaffairs.gov.au/cyber-security-subsite/files/factsheet-ransomware-payment-reporting.pdf
    title: Ransomware payment reporting factsheet
    author: org:home-affairs-au
  - id: ha-ransom-survey
    resource: https://www.homeaffairs.gov.au/cyber-security-subsite/Pages/ransomware-cyber-extortion-reporting-survey.aspx
    title: Ransomware and cyber extortion reporting survey (phase descriptions)
    author: org:home-affairs-au
  - id: clydeco-ransom
    resource: https://www.clydeco.com/en/insights/2025/09/introduction-of-the-mandatory-ransomware-and-cyber
    title: Introduction of Mandatory Ransomware and Cyber Extortion Payment Reporting
    author: org:clyde-and-co
    last_modified: "2025-09-01T00:00:00Z"
  - id: asd-report
    resource: https://www.cyber.gov.au/threats/report-cybercrime/report-a-cyber-security-incident
    title: ASD - Report a cyber security incident
    author: org:asd
  - id: cisc-soci
    resource: https://www.cisc.gov.au/resources-subsite/Documents/ncsi-guidance.pdf
    title: Mandatory cyber incident reporting guidance (SOCI Act)
    author: org:cisc
  - id: oaic-ndb
    resource: https://www.oaic.gov.au/privacy/notifiable-data-breaches/quick-reference-guide-for-responding-to-data-breaches
    title: OAIC - Quick reference guide for responding to data breaches
    author: org:oaic
  - id: privacy-act-s26wh
    resource: https://www.legislation.gov.au/C2004A03712/2026-06-04/2026-06-04/text/original/epub/OEBPS/document_1/document_1.html
    title: Privacy Act 1988 (Cth), compilation No. 104 (4 June 2026), section 26WH
    author: org:australian-government
    last_modified: "2026-06-04T00:00:00Z"
  - id: allens-t2
    resource: https://www.allens.com.au/insights-news/insights/2026/09/a-new-era-for-privacy-what-the-proposed-privacy-act-reforms-mean-in-practice/
    title: "A new era for privacy: what the proposed Privacy Act reforms mean in practice"
    author: org:allens
    last_modified: "2026-09-01T00:00:00Z"
  - id: cps234
    resource: https://www.apra.gov.au/standards/cps-234
    title: APRA Prudential Standard CPS 234 Information Security
    author: org:apra
  - id: opc-notify
    resource: https://privacy.org.nz/responsibilities/privacy-breaches/notify-us
    title: Office of the Privacy Commissioner - NotifyUs and breach notification guidance
    author: org:opc-nz
  - id: ncsc-certnz
    resource: https://ncsc.govt.nz/news/ncsc-and-cert-nz-integration-now-complete
    title: NCSC and CERT NZ integration now complete
    author: org:ncsc-nz
    last_modified: "2025-07-23T00:00:00Z"
  - id: ncsc-ransomware
    resource: https://www.ncsc.govt.nz/news/ransomware-your-organisation-should-be-both-protected-and-prepared/
    title: "Ransomware: Your organisation should be both protected and prepared"
    author: org:ncsc-nz
    last_modified: "2023-04-28T00:00:00Z"
  - id: ncsc-ctr-2324
    resource: https://www.ncsc.govt.nz/insights-and-research/cyber-threat-reports/20232024-cyber-threat-report/the-impact-of-ransomware/
    title: NCSC Cyber Threat Report 2023/2024 - The impact of ransomware
    author: org:ncsc-nz
  - id: nz-ci-consult
    resource: https://www.russellmcveagh.com/insights-news/consultation-open-on-cyber-security-regime-for-critical-infrastructure/
    title: Consultation open on cyber security regime for critical infrastructure (summary of DPMC discussion document)
    author: org:russell-mcveagh
    last_modified: "2026-03-09T00:00:00Z"
  - id: dpmc-ci-consult
    resource: https://consultation.dpmc.govt.nz/cyber/cyber-security-of-critical-infrastructure/
    title: Cyber security of critical infrastructure - consultation (DPMC)
    author: org:dpmc
    last_modified: "2026-04-19T00:00:00Z"
  - id: cri-2023
    resource: https://www.gov.uk/government/publications/cri-joint-statement-on-ransomware-payments/cri-joint-statement-on-ransomware-payments
    title: Counter Ransomware Initiative joint statement on ransomware payments
    author: org:counter-ransomware-initiative
    last_modified: "2023-11-02T00:00:00Z"
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-04-10T00:00:00Z"
lesson:
  level: foundation
  time: 60 min
  objectives:
    - Lay out the phases of incident response as mapped to CSF 2.0 by NIST SP 800-61 Rev 3.
    - Build a reporting matrix of NZ and AU clocks, triggers and regulators.
    - Preserve evidence before containment wipes it, and keep a decision log.
    - Work through the ransomware payment decision questions.
  practice:
    - "Write an incident response one-pager for your own household or a system you own: roles, contacts, out-of-band channel, and what to do first if your email account is taken over."
    - "Build a reporting matrix for an NZ business you know (Privacy Act notifiable breach, NCSC, NZ Police) with clocks and contacts."
    - "Run a 30-minute solo tabletop: a ransomware note appears on your home PC. Walk through the playbook and record times in a decision log."
  check:
    - From what moment do most legal reporting clocks run, and why must you write it down?
    - When does the OPC expect a notifiable privacy breach to be reported in NZ?
    - Who must report a ransomware payment under Australia's Cyber Security Act 2024, and within how long?
  next: ["/practices/backup-and-ransomware-resilience.md", "/practices/logging-and-detection.md", "/new-zealand/privacy-act-2020.md"]
---

# Summary

Incident response (IR) is what you do before, during and after a security incident so the damage is smaller and the recovery faster. The current US reference is NIST SP 800-61 Rev 3, published April 2025. It replaced the 2012 Rev 2 and its old four-phase lifecycle, and now maps IR onto the six NIST CSF 2.0 Functions (Govern, Identify, Protect, Detect, Respond, Recover).[^nist-800-61r3] The main shift is that IR is part of everyday risk management. It is not a separate team you call in once things go wrong.

In Australia and New Zealand, a large part of IR is legal: several reporting clocks start the moment you become aware of an incident. Know them before you need them.

# What good looks like in 2026

- An **IR plan** approved by leadership, owned by a named person, reviewed at least every year and after every major incident.
- **Playbooks** for the likely scenarios: ransomware, business email compromise, cloud account takeover, data exfiltration, insider, and supplier compromise. For a product company, add a product vulnerability under active exploitation.
- A **reporting matrix** listing every regulator, clock, threshold and contact for each country you operate in (see below).
- **Tabletop exercises** at least once a year with executives, legal and comms in the room, as well as IT.
- **Out-of-band communications** (phones, a separate chat tenant) that keep working if email and SSO are down.
- **Retainers** with an IR firm, external legal counsel and, if you have one, your cyber insurer's panel, all agreed in advance.
- **Logging** good enough to answer "what did they touch and when". See [Logging and detection](/practices/logging-and-detection.md).

# How to do it

## 1. Prepare (Govern, Identify, Protect)

| Item | What to have ready |
| --- | --- |
| Roles | Incident lead, technical lead, legal, comms, executive decision-maker, scribe. Name deputies for each. |
| Severity scale | 3–4 levels with clear triggers, e.g. "customer data involved" or "operational technology affected". |
| Contacts | Regulators, ASD/NCSC, police, insurer, IR firm, key customers. Keep a printed copy. |
| Asset and data inventory | You can't assess impact if you don't know what a system holds. |
| Evidence kit | Imaging tools, write blockers, a chain-of-custody form, secure storage. |
| Decision log template | Time-stamped record of who decided what and why. Regulators and courts will ask for it. |

## 2. Detect and analyse (Detect)

- Triage alerts against the severity scale. Start the decision log at once.
- **Write down when you became aware.** Most legal clocks run from awareness, not from when the attack began.
- Scope it: which accounts, hosts, data and customers are affected.

## 3. Contain, eradicate, recover (Respond, Recover)

- Contain first: isolate hosts, disable compromised accounts, revoke tokens and sessions, block attacker infrastructure.
- **Preserve evidence before you wipe anything.** Take memory and disk images, export logs, keep ransom notes and emails. Hash everything and record custody.
- Eradicate: remove persistence and rotate credentials, including service accounts, API keys and the Kerberos `krbtgt` account twice.
- Recover from known-good backups. See [Backup and ransomware resilience](/practices/backup-and-ransomware-resilience.md).

## 4. Communicate

- One spokesperson. Run every external statement past legal.
- Tell staff what they may and may not say.
- For customers, say what happened, what it means for them, what they should do, and when you'll update them next.
- Assume attackers can read your email until you have proven otherwise.

## 5. Learn (Improve)

Run a blameless review within about two weeks. Feed the fixes into the risk register and the backlog. SP 800-61r3 puts lessons learned under the CSF "Improvement" category so they actually change controls.[^nist-800-61r3]

# Reporting obligations: Australia

| Regime | Who | Trigger | Clock | Report to |
| --- | --- | --- | --- | --- |
| Cyber Security Act 2024, Part 3 (ransomware payments) | Businesses with annual turnover over A$3m, plus responsible entities for SOCI Part 2B assets regardless of turnover | You make a ransomware or cyber-extortion payment, or learn one was made on your behalf | **72 hours** after payment or awareness | ASD (via cyber.gov.au)[^ha-ransom-factsheet] |
| SOCI Act 2018 (critical cyber security incident) | Responsible entities for critical infrastructure assets | Significant impact on the availability of the asset | **12 hours**. If reported verbally, a written report within 84 hours | ASD's ACSC[^asd-report][^cisc-soci] |
| SOCI Act 2018 (other cyber security incident) | As above | Relevant impact on integrity, reliability or confidentiality | **72 hours**. If reported verbally, a written report within 48 hours | ASD's ACSC[^asd-report][^cisc-soci] |
| Privacy Act 1988, NDB scheme | APP entities (most businesses over A$3m turnover, plus some smaller ones) | Suspected eligible data breach | Take all reasonable steps to **assess within 30 days** (s 26WH(2)), then notify the OAIC and affected individuals **as soon as practicable** | OAIC[^oaic-ndb][^privacy-act-s26wh] |
| APRA CPS 234 | APRA-regulated entities | Information security incident that materially affected, or could have, the entity or its customers | As soon as possible and **no later than 72 hours** after awareness. Material control weakness that can't be fixed in time: **10 business days** | APRA[^cps234] |

**NDB: 30 days now, 72 hours proposed.** An earlier draft of this note flagged a law-firm page saying the NDB assessment period had changed to 72 hours. That was a proposal, not the law. The Privacy Act as compiled on 4 June 2026 still says the assessment must be completed within 30 days,[^privacy-act-s26wh] and OAIC guidance still says the same.[^oaic-ndb] The Tranche 2 exposure draft, the *Privacy Amendment (Personal Data Protection) Bill 2026* (released 31 August 2026, consultation closed 18 September 2026), would replace the 30-day assessment window with notification to the OAIC within 72 hours of reasonable grounds to believe an eligible breach occurred.[^allens-t2] Until a bill passes, plan to the 30-day rule but build the process to hit 72 hours. See [Privacy Act and NDB](/australia/privacy-act-and-ndb.md).

Notes on the ransomware payment rule:

- It started on **30 May 2025**. Phase 1 (to 31 December 2025) put education first, with regulatory action only for egregious non-compliance. **Phase 2, from 1 January 2026**, adds compliance and enforcement, using the Part 6 powers (investigations, infringement notices, injunctions, civil penalties).[^ha-ransom-factsheet][^ha-ransom-survey]
- A payment made by your insurer, negotiator or IR firm on your behalf is still **your** report to make.[^clydeco-ransom]
- The report covers the payment, the demand, the attacker's communications and the incident. Information you report is covered by "limited use" protections, so it can't be used freely against you.[^ha-ransom-factsheet]
- Commentators give the civil penalty as 60 penalty units, about A$19,800.[^clydeco-ransom] Check the current penalty unit value before you quote a dollar figure.

Phone line for urgent reports: **1300 CYBER1 (1300 292 371)**.[^cisc-soci]

# Reporting obligations: New Zealand

| Regime | Who | Trigger | Clock | Report to |
| --- | --- | --- | --- | --- |
| Privacy Act 2020, Part 6 (notifiable privacy breach) | Any agency holding personal information | A breach that has caused, or is likely to cause, serious harm | **As soon as practicable** after you become aware. The OPC expects notification within **72 hours**, even if you are still investigating | Privacy Commissioner (via NotifyUs) and affected people[^opc-notify] |
| NCSC NZ (voluntary for most) | Anyone | Any cyber incident | As soon as you can | ncsc.govt.nz/report or 0800 114 115[^ncsc-certnz] |
| Public service ransomware guidance (April 2023) | Public service agencies and Nationally Significant Organisations | Ransomware | Promptly | NCSC[^ncsc-ransomware] |
| Sector regulators (RBNZ, FMA) | Regulated financial entities | Per sector rules | Per sector rules | RBNZ / FMA (not checked in detail here) |

- Failing to notify the Privacy Commissioner of a notifiable breach is an offence, with a fine of up to NZ$10,000.[^opc-notify]
- **CERT NZ no longer exists as a separate body.** Its integration into the NCSC finished on 23 July 2025. The CERT NZ brand, website and 0800 number were retired, and all incident reports now go to the NCSC.[^ncsc-certnz] Own Your Online stays as the NCSC's advice site for individuals and small businesses.
- Individuals and businesses hit by ransomware should also report it to NZ Police (online or 105).[^ncsc-ransomware]

## NZ critical infrastructure: proposed, not yet law

In February 2026 DPMC released a discussion document, alongside the Cyber Security Strategy 2026–2030, proposing a mandatory cyber regime for about 200 critical infrastructure entities in seven sectors: communications and data, defence, energy, finance, health, transport, and drinking water and wastewater. A law-firm summary says it proposes reporting significant incidents to the NCSC with a first report **within 24 hours** and a full report **within 72 hours**, limited-use protections, and a one-year grace period.[^nz-ci-consult] Consultation ran from 27 February to 19 April 2026 and feedback goes to Cabinet.[^dpmc-ci-consult] No bill had been introduced as of October 2026 as far as could be found. **Treat this as a proposal.** See [Critical infrastructure (NZ)](/new-zealand/critical-infrastructure-nz.md).

# Ransomware payment decision

Both governments say **don't pay**. Neither has banned payment.

- **Counter Ransomware Initiative (2 November 2023):** members, including Australia and New Zealand, agreed that national government institutions should not pay ransoms, and they "strongly discourage" anyone else from paying.[^cri-2023]
- **NZ:** public service agencies are expected not to pay. The NCSC recommends never paying, and warns that payment may breach the Russia Sanctions Act 2022 or the United Nations Act 1946.[^ncsc-ransomware][^ncsc-ctr-2324]
- **AU:** paying is legal but must be reported (above). Paying a sanctioned person or entity is a separate offence.[^clydeco-ransom]

Questions to answer, and write down, before anyone pays:

1. Can we recover without paying? How long would it take, and what would it cost?
2. Is the threat a decryption key, a data leak, or both? Paying rarely stops a leak.
3. Have legal counsel run a sanctions check on the group and the wallet?
4. Does the insurer approve, and will it pay?
5. Who is the decision-maker, and have the board and the reporting obligations been briefed?
6. Is the 72-hour AU report drafted?

# What a pen tester checks

A pen test doesn't test the IR plan directly, but it gives the plan real data. Agree in the rules of engagement whether the blue team is told in advance.

- **Detection and escalation:** did anyone notice the test, how long did it take, and did the alert reach the incident lead? Compare the tester's timeline against the SOC's.
- **Evidence:** could the responders reconstruct what the tester did from logs alone? Gaps here become logging fixes. See [Logging and detection](/practices/logging-and-detection.md).
- **Purple-team exercises** replay specific attacker techniques with defenders watching, which tests playbooks more directly than a blind test. See [Reporting and remediation](/offensive-security/reporting-and-remediation.md).

# Common failure modes

- Plan exists but nobody has read it, and it lives on the encrypted file share.
- Not recording the time of awareness, so you can't show you met a clock.
- Wiping and rebuilding before taking images, which destroys the evidence.
- Talking about the response over the compromised email or Teams tenant.
- Treating legal and comms as an afterthought instead of part of the core team.
- No supplier notification path, so customers hear about it from the news.
- Lessons-learned actions that never reach a backlog.

# What ASD recommends

Report through cyber.gov.au/report or 1300 CYBER1. Use the Essential Eight as the baseline that limits how far an incident can spread. Under the SOCI thresholds, report voluntarily even when an incident is below the threshold; the information is covered by limited-use protections.[^asd-report] See [Essential Eight](/australia/essential-eight.md), [ISM](/australia/ism.md) and [Cyber Security Act 2024](/australia/cyber-security-act-2024.md).

# What NCSC NZ recommends

Keep a tested incident management plan with defined roles, responsibilities and communication steps. Rehearse restores. Use defence in depth (segmentation, monitoring) and assume an incident will happen.[^ncsc-ransomware] Report to ncsc.govt.nz/report. See [NCSC critical controls](/new-zealand/ncsc-critical-controls.md), [NZISM](/new-zealand/nzism.md) and [Privacy Act 2020](/new-zealand/privacy-act-2020.md).

# Relevance to physical security products

For any vendor selling into government and critical infrastructure, customers' own SOCI and NZ reporting duties depend on suppliers telling them quickly when a product vulnerability or a supplier-side compromise affects them. A vendor's IR plan must cover product security incidents and customer notification as well as corporate IT. See [Product security](/practices/product-security.md).

# Related

- [Backup and ransomware resilience](/practices/backup-and-ransomware-resilience.md)
- [Logging and detection](/practices/logging-and-detection.md)
- [Email security](/practices/email-security.md)
- [Identity and MFA](/practices/identity-and-mfa.md)
- [Third-party risk](/practices/third-party-risk.md)
- [Product security](/practices/product-security.md)
- [MITRE ATT&CK](/frameworks/mitre-attack.md)
- [Lessons from ANZ incidents](/threats/lessons-from-anz-incidents.md)
- [State-sponsored actors](/threats/state-sponsored-actors.md)

# Open questions

- Will the Tranche 2 privacy bill be introduced and passed, and will the 72-hour NDB notification survive?
- Has the NZ critical infrastructure bill been introduced since consultation closed in April 2026? Are the final reporting clocks still 24 and 72 hours?
- Has Home Affairs taken any enforcement action under Phase 2 of the ransomware payment rule? None found in published sources.
- The ASD and Home Affairs pages could not be fetched directly during research. The SOCI thresholds come from the CISC guidance and search excerpts of those pages.

[^nist-800-61r3]: NIST SP 800-61 Rev. 3 (April 2025)
[^ha-ransom-factsheet]: Home Affairs, Ransomware payment reporting factsheet
[^ha-ransom-survey]: Home Affairs, Ransomware and cyber extortion reporting survey page
[^clydeco-ransom]: Clyde & Co, Introduction of Mandatory Ransomware and Cyber Extortion Payment Reporting (Sept 2025)
[^asd-report]: ASD, Report a cyber security incident
[^cisc-soci]: CISC, Mandatory cyber incident reporting guidance
[^oaic-ndb]: OAIC, Quick reference guide for responding to data breaches
[^cps234]: APRA, Prudential Standard CPS 234 Information Security, paragraphs 35-36
[^privacy-act-s26wh]: Privacy Act 1988 (Cth), s 26WH, compilation No. 104 (4 June 2026)
[^allens-t2]: Allens, A new era for privacy: what the proposed Privacy Act reforms mean in practice (September 2026)
[^dpmc-ci-consult]: DPMC, Cyber security of critical infrastructure consultation
[^opc-notify]: Office of the Privacy Commissioner, NotifyUs guidance
[^ncsc-certnz]: NCSC NZ, NCSC and CERT NZ integration now complete (23 July 2025)
[^ncsc-ransomware]: NCSC NZ, Ransomware: protected and prepared (updated 28 April 2023)
[^ncsc-ctr-2324]: NCSC NZ, Cyber Threat Report 2023/2024
[^nz-ci-consult]: Russell McVeagh, Consultation open on cyber security regime for critical infrastructure (9 March 2026)
[^cri-2023]: Counter Ransomware Initiative joint statement on ransomware payments (2 November 2023)
