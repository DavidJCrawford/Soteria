---
type: Control Set
title: Essential Eight
description: ASD's eight prioritised mitigation strategies and four-level maturity model, still the November 2023 version, with an "Essentials" successor consulted on in June-July 2026; what assessors and pen testers actually test.
resource: https://www.cyber.gov.au/business-government/asds-cyber-security-frameworks/essential-eight
tags: [australia, controls, baseline, maturity-model, windows, hardening, assessment, penetration-testing]
sources:
  - id: e8-consult
    resource: https://www.cyber.gov.au/about-us/view-all-content/news/consultation-on-evolution-of-essential-eight
    title: Consultation on evolution of Essential Eight
    author: org:asd
    last_modified: "2026-06-15T00:00:00Z"
  - id: e8mm
    resource: https://www.cyber.gov.au/business-government/asds-cyber-security-frameworks/essential-eight/essential-eight-maturity-model
    title: Essential Eight Maturity Model (November 2023)
    author: org:asd
    last_modified: "2023-11-27T00:00:00Z"
  - id: e8apg
    resource: https://www.cyber.gov.au/business-government/asds-cyber-security-frameworks/essential-eight/essential-eight-assessment-process-guide
    title: Essential Eight Assessment Process Guide
    author: org:asd
    last_modified: "2024-10-02T00:00:00Z"
  - id: itwire-e8
    resource: https://itwire.com/business-it-news/security/essential-eight-maturity-model-what-applies-now-and-what-asd-is-changing
    title: Essential Eight maturity model - what applies now and what ASD is changing
    author: org:itwire
    last_modified: "2026-09-30T00:00:00Z"
  - id: infotrust-e8
    resource: https://www.infotrust.com.au/resource-library/preparing-for-changes-to-the-essential-eight-framework
    title: Preparing for changes to the Essential Eight framework
    author: org:infotrust
  - id: vmia-e8
    resource: https://www.vmia.vic.gov.au/tools-and-insights/managing-risk/essential-eight-updated
    title: Essential Eight updated
    author: org:vmia
  - id: cirmp-rules
    resource: https://www.legislation.gov.au/F2026L00701/asmade/text
    title: Security of Critical Infrastructure Legislation Amendment (Enhanced Critical Infrastructure Risk Management Program) Rules 2026 (LIN 26/075)
    author: org:commonwealth-of-australia
    last_modified: "2026-06-09T00:00:00Z"
  - id: ism-oscal
    resource: https://github.com/AustralianCyberSecurityCentre/ism-oscal/releases
    title: ISM OSCAL releases (includes Essential Eight ML1-ML3 baseline profiles)
    author: org:asd
    last_modified: "2026-09-03T00:00:00Z"
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-04-10T00:00:00Z"
lesson:
  level: foundation
  time: 60 min
  objectives:
    - List the eight mitigation strategies and the purpose of each.
    - Describe maturity levels ML0 to ML3 and the rule that a level only counts when every control in all eight strategies is effective.
    - State the ML2 patching windows (48 hours, 2 weeks, 1 month) and which assets each applies to.
    - Rank the four evidence-quality levels in the Assessment Process Guide and explain why risk acceptance can't replace a strategy.
  practice:
    - Run a paper ML2 self-assessment of your own home computer against the ML2 table, marking each control effective, ineffective, not implemented or not applicable, with the evidence quality you'd have.
    - "Draft a test-case checklist for validating application control, macros and backups in a lab you own, based on the \"For penetration testers\" section."
    - Compliance-map the Essential Eight to the NCSC NZ critical controls, noting overlaps and gaps.
  check:
    - What changed for phishing-resistant MFA in the November 2023 model?
    - Name two ML3-only items that are often wrongly quoted as ML2.
    - What is the "Essentials" series, and what happens to the current Essential Eight in it?
  next: ["/australia/ism.md", "/new-zealand/ncsc-critical-controls.md", "/practices/identity-and-mfa.md"]
---

# Summary

The Essential Eight is ASD's shortlist of the eight mitigation strategies, drawn from its wider *Strategies to mitigate cyber security incidents*, that do the most to protect internet-connected IT networks. ASD says it was designed for those networks; the principles can be applied to enterprise mobility and operational technology, but it was not designed for them.[^e8mm] It comes with a **maturity model** (Maturity Level Zero to Three) that spells out what "done" looks like at each level.

As of October 2026 the **November 2023 maturity model is still current** (ASD's page was last updated 27 November 2023).[^e8mm] On 15 June 2026 ASD opened consultation on evolving it into a broader **"Essentials" series**, grounded in the ISM, with the current Essential Eight becoming the first chapter, *Essentials for enterprise IT*. Consultation ran through ASD's Partnership Program portal until **12 July 2026**. ASD says existing Essential Eight users "can expect strong alignment" with their current controls.[^e8-consult] No draft or final replacement had been published by early October 2026. Commentators report ASD signalling roughly a two-year transition with both running side by side; ASD itself has published no retirement date.[^itwire-e8][^infotrust-e8]

# The eight strategies

| Strategy | Purpose |
| --- | --- |
| Patch applications | Close known holes in apps (browsers, Office, PDF, email clients, security products, online services) |
| Patch operating systems | Close known holes in OS (and, at ML3, drivers and firmware) |
| Multi-factor authentication | Stop stolen passwords being enough |
| Restrict administrative privileges | Limit what an attacker gains from one compromised account |
| Application control | Only approved executables, libraries, scripts, installers, compiled HTML, HTAs and control panel applets run |
| Restrict Microsoft Office macros | Block the classic macro malware route |
| User application hardening | Strip risky features from browsers, Office and PDF readers |
| Regular backups | Recover from ransomware and destructive attacks |

# Maturity levels

- **ML0** - weaknesses in overall posture.
- **ML1** - resists adversaries using commodity tools and publicly available exploits, opportunistic attacks.
- **ML2** - resists adversaries willing to invest a bit more time and effort, using more effective tools, targeting credentials and reusing them.
- **ML3** - resists adaptive adversaries who are less reliant on public tools and will exploit weaknesses in your configuration and monitoring.

Key rules:[^e8mm][^e8apg][^vmia-e8]

- A level only counts when **every control in all eight** strategies is assessed as effective (or met by an alternate control). One ineffective control means the level can't be claimed.[^e8apg]
- Implement the strategies **as a package** at one level before chasing the next.
- Pick a target level based on risk. ML2 is the typical target outside government; ML1 is a stepping stone.[^itwire-e8]

# What changed in November 2023

- **Phishing-resistant MFA** pulled down to ML2 for online services and systems (customers of online customer services only need to be *offered* a phishing-resistant option).[^e8mm]
- Where ASD and vendor hardening guidance conflict, the **most restrictive** applies.[^e8mm]
- Patches for **online services** are due within **48 hours** when the vendor rates a vulnerability critical or a working exploit exists, from ML1 upwards.[^e8mm]
- More emphasis on centralised event logging, actually analysing it, reporting incidents to the CISO and ASD, and enacting the incident response plan.[^e8mm][^itwire-e8]

# ML2 at a glance

Summarised from Appendix B of the November 2023 model. Use the model itself (or ASD's ML2 OSCAL baseline profile) for the exact wording in an assessment.[^e8mm][^ism-oscal]

| Strategy | ML2 headline requirements |
| --- | --- |
| Patch applications | Automated asset discovery at least fortnightly; vulnerability scanner with current database; scan online services daily, Office/browsers/email/PDF/security products weekly, other apps fortnightly; online services patched in 48 hours (critical or exploited) or 2 weeks; Office/browsers/email/PDF/security products within 2 weeks; other apps within 1 month; remove unsupported online services and those core apps |
| Patch OS | Same discovery and scanning; internet-facing servers and network devices scanned daily and patched in 48 hours (critical or exploited) or 2 weeks; workstations and internal servers/devices scanned fortnightly and patched within 1 month; replace unsupported OS |
| MFA | MFA for users of the organisation's and third parties' online services holding sensitive data, for customers of online customer services with sensitive data, and for privileged **and** unprivileged users of systems; phishing-resistant for users of online services and systems; successful and failed MFA events centrally logged |
| Restrict admin privileges | Requests validated; access disabled after 12 months unless revalidated, and after 45 days inactive; dedicated privileged accounts blocked from internet, email and web (unless explicitly authorised); separate privileged operating environments (not virtualised inside unprivileged ones); admin via jump servers; break-glass, local admin and service account credentials long, unique, unpredictable and managed; privileged access and account/group changes centrally logged |
| Application control | On workstations and internet-facing servers; applied to all locations, not just user profiles and temp folders; Microsoft's recommended application blocklist; rulesets validated at least annually; allowed and blocked events centrally logged |
| Office macros | Disabled unless there's a business need; macros from the internet blocked; macro antivirus scanning on; macros blocked from Win32 API calls; users can't change macro settings |
| User app hardening | IE11 disabled or removed; no Java or web ads from the internet in browsers; browsers, Office and PDF hardened to ASD/vendor guidance; Office blocked from creating child processes, creating executable content and injecting into other processes, and from activating OLE packages; PDF software blocked from creating child processes; users can't change these settings; PowerShell module, script block and transcription logs and command-line process creation events centrally logged |
| Regular backups | Backups per business criticality and continuity needs, synchronised to a common point in time, retained securely; restoration tested in DR exercises; unprivileged accounts can't access others' backups or modify/delete backups; privileged accounts (other than backup admins) can't either |

Two ML3-only items often wrongly quoted as ML2: removing **.NET Framework 3.5** and **Windows PowerShell 2.0**, and centrally logging Office macro execution events.[^e8mm]

# Assessment

ASD's **Essential Eight Assessment Process Guide** (last updated October 2024) sets out how assessments work:[^e8apg]

- **Evidence quality** has four levels: **excellent** (testing the control with a simulated activity, e.g. trying to run a test application), **good** (reviewing configuration through the system's own interface), **fair** (reviewing a copy of the configuration, e.g. reports or screenshots) and **poor** (a policy or verbal statement).
- Each control is marked **not assessed, effective, alternate control, ineffective, not implemented or not applicable**.
- **Risk acceptance is not a substitute** for implementing a whole strategy. Without adequate compensating controls, a risk-accepted strategy counts as not implemented.
- Alternate (compensating) controls must give an equivalent level of protection.
- Sample a representative set of workstations (including laptops), servers and network devices. ASD says interviews, reports and screenshots are always inferior to scripts and tools, and assessors may bring their own tools with the system owner's approval.
- Free tools named include ASD's **Essential Eight Maturity Verification Tool (E8MVT)** and **Application Control Verification Tool**, plus Nessus Essentials, OpenVAS and others for patching controls.

# For penetration testers

Essential Eight assessments and pen tests overlap but aren't the same thing. An E8 assessment answers "is each control implemented and effective across a representative sample?"; a pen test answers "can an attacker get from here to there?". The assessment guide pushes assessors toward the tester's toolkit, because "excellent" evidence means actually attempting the attack.[^e8apg]

Controls a tester can validate directly:

- **Application control**: try to execute benign test files (.exe, .com, .dll, .ocx, .ps1, .bat, .vbs, .js, .msi, .mst, .msp, .chm, .hta, .cpl) from user profile and temp directories, and hunt for writable-and-executable paths. ASD says the only truly effective check is to try writing to and executing from every location a user can reach.[^e8apg] LOLBins that the Microsoft blocklist should catch are a natural next step.
- **Macros**: a benign macro with an EICAR string tests antivirus scanning; a macro making Win32 API calls tests the ML2 block.[^e8apg]
- **User application hardening**: Office or PDF reader spawning a child process, OLE package activation, browser-based Java or ads.
- **Privileged access**: can a privileged account browse the web or read email; can unprivileged accounts log on to privileged environments; are local admin passwords unique (LAPS) or reusable for lateral movement.
- **MFA**: is it phishing-resistant in practice (try an adversary-in-the-middle phishing kit against it in an authorised test), and are there legacy protocols or service accounts that bypass it.
- **Backups**: can a compromised standard or admin account delete or encrypt backups.
- **Patching**: scanner results versus the 48-hour, 2-week and 1-month windows; unsupported software still present.

Scope note: an E8 assessment needs broad sampling, configuration access and documentation review. A time-boxed pen test usually can't cover the whole model, so say clearly in the report which controls were tested and which were not.

# Who it applies to

- **Mandatory** for non-corporate Commonwealth entities under the [PSPF](/australia/pspf.md) (target ML2, with annual reporting).[^itwire-e8]
- **Defence industry**: referenced in DISP membership requirements.
- **Critical infrastructure**: the enhanced CIRMP Rules (commenced 10 June 2026) let responsible entities for nine energy, communications, water and freight asset classes meet the cyber framework obligation with Essential Eight **ML2**, or AS ISO/IEC 27001:2023, NIST CSF 2.0, C2M2 v2.1 MIL2 or the 2023 AESCSF Security Profile 2, within a 24-month grace period.[^cirmp-rules] See [SOCI Act](/australia/soci-act.md).
- **Everyone else**: voluntary, but common in contracts, supply-chain questionnaires and cyber insurance proposals.[^itwire-e8]

# Common mistakes

- Claiming a level based on policy, not tested configuration.
- Treating each strategy as a separate project and averaging the result.
- Exempting "special" machines (exec laptops, build servers, vendor-managed kit) from application control or patching.
- Counting SMS or push MFA as phishing-resistant. It isn't. Use FIDO2 security keys or passkeys, or smart cards.
- Backups that admins can delete, or that have never been restored.
- Logging centrally but nobody looking at the logs.
- Forgetting non-Windows assets entirely, or assuming the model covers OT.

# How to actually get to ML2

1. **Inventory first.** Automated asset discovery at least fortnightly is itself an ML2 requirement.[^e8mm]
2. **Admin privileges and MFA together.** Separate admin accounts, privileged access workstations or jump hosts, LAPS for local admin, phishing-resistant MFA for admins first, then everyone. See [Identity and MFA](/practices/identity-and-mfa.md).
3. **Patching cadence.** Automate browser and Office updates; set 48-hour, 2-week and 1-month SLAs and measure against them. See [Patching and vulnerability management](/practices/patching-and-vulnerability-management.md).
4. **Application control in audit mode**, then enforce. App Control for Business (WDAC) with Microsoft's recommended blocklist; start with workstations.
5. **Macros and hardening via Intune/GPO baselines.** ASD publishes hardening guides for Windows and Office.
6. **Backups**: immutable or offline copy, separate credentials, regular restore tests.
7. **Central logging** of the events the model names, with someone accountable for reviewing them.
8. **Get an independent assessment** against the current model and close the gaps. ASD has said existing investments will align with the Essentials series.[^e8-consult]

# Relevance to physical security products

Australian government and critical infrastructure customers ask suppliers about their own Essential Eight maturity, and expect Windows-hosted products to run under application control, without local admin, with phishing-resistant MFA for operators and without legacy components like PowerShell 2.0. Software that breaks those controls becomes a procurement blocker.

# Related

- [Information Security Manual](/australia/ism.md)
- [ASD and ACSC](/australia/asd-acsc.md)
- [PSPF](/australia/pspf.md)
- [SOCI Act](/australia/soci-act.md)
- [NIST CSF 2.0](/frameworks/nist-csf-2.md)
- [Framework comparison](/frameworks/framework-comparison.md)

# Open questions

- When will ASD publish the draft *Essentials for enterprise IT*, and will the ML0–ML3 structure survive?
- How will PSPF, DISP and the CIRMP Rules re-reference the successor? (The CIRMP Rules incorporate the maturity model "as in force from time to time".)[^cirmp-rules]

[^e8-consult]: Consultation on evolution of Essential Eight, ASD, 15 June 2026 (read via Wayback Machine snapshot of 21 September 2026)
[^e8mm]: Essential Eight Maturity Model (November 2023), ASD (read via Wayback Machine snapshot of 6 October 2026)
[^e8apg]: Essential Eight Assessment Process Guide, ASD, last updated 2 October 2024 (read via Wayback Machine snapshot of 27 August 2026)
[^itwire-e8]: Essential Eight maturity model - what applies now and what ASD is changing
[^infotrust-e8]: Preparing for changes to the Essential Eight framework
[^vmia-e8]: Essential Eight updated
[^cirmp-rules]: Security of Critical Infrastructure Legislation Amendment (Enhanced Critical Infrastructure Risk Management Program) Rules 2026, s 8A(3)-(4) and s 4A
[^ism-oscal]: ISM OSCAL releases (includes Essential Eight ML1-ML3 baseline profiles)
