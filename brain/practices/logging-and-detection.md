---
type: Practice
title: Logging and detection
description: How to collect, protect and use logs to catch attackers (including living-off-the-land), based on the 2024 ASD-led joint logging guidance, with SIEM/XDR/SOAR, detection engineering, Sigma, ATT&CK mapping and testing logging coverage.
resource: https://www.cyber.gov.au/business-government/detecting-responding-to-threats/event-logging/best-practices-event-logging-threat-detection
tags: [logging, detection, siem, xdr, soar, sigma, mitre-attack, lotl, detection-engineering]
sources:
  - id: asd-logging
    resource: https://www.cyber.gov.au/business-government/detecting-responding-to-threats/event-logging/best-practices-event-logging-threat-detection
    title: Best practices for event logging and threat detection
    author: org:asd
    last_modified: "2024-08-22T00:00:00Z"
  - id: ncsc-nz-logging
    resource: https://www.ncsc.govt.nz/protect-your-organisation/best-practices-for-event-logging-and-threat-detection/
    title: Joint Guidance - Best practices for event logging and threat detection
    author: org:ncsc-nz
    last_modified: "2024-08-22T00:00:00Z"
  - id: cisa-logging
    resource: https://www.cisa.gov/resources-tools/resources/best-practices-event-logging-and-threat-detection
    title: Best Practices for Event Logging and Threat Detection (CISA listing)
    author: org:cisa
    last_modified: "2024-08-22T00:00:00Z"
  - id: asd-logging-pdf
    resource: https://www.cyber.gov.au/business-government/detecting-responding-to-threats/event-logging/best-practices-for-event-logging-and-threat-detection
    title: Best practices for event logging and threat detection (full web text on cyber.gov.au)
    author: org:asd
    last_modified: "2024-08-22T00:00:00Z"
  - id: lotl
    resource: https://www.cisa.gov/resources-tools/resources/identifying-and-mitigating-living-land-techniques
    title: Identifying and Mitigating Living Off the Land Techniques
    author: org:cisa
    last_modified: "2024-02-07T00:00:00Z"
  - id: ncsc-cc
    resource: https://www.ncsc.govt.nz/protect-your-organisation/summary/
    title: NCSC - Critical Controls
    author: org:ncsc-nz
  - id: nzism-v39
    resource: https://www.ncsc.govt.nz/news/nzism-v3-9-release/
    title: NZISM v3.9 Release
    author: org:ncsc-nz
    last_modified: "2025-05-09T00:00:00Z"
  - id: ism-sep26
    resource: https://github.com/AustralianCyberSecurityCentre/ism-oscal/releases/tag/v2026.09.4
    title: Information Security Manual, September 2026 (ASD's OSCAL catalog and PDF, GitHub mirror of cyber.gov.au/ism/oscal)
    author: org:asd
    last_modified: "2026-09-03T00:00:00Z"
  - id: nzism-166
    resource: https://nzism.gcsb.govt.nz/assets/NZISM/pdf/NZISM-V3.9-April-2025.pdf
    title: NZISM v3.9 (April 2025), section 16.6 Event Monitoring, Logging and Auditing
    author: org:gcsb
    last_modified: "2025-04-01T00:00:00Z"
  - id: e8-evolution
    resource: https://www.cyber.gov.au/about-us/view-all-content/news/consultation-on-evolution-of-essential-eight
    title: Consultation on evolution of Essential Eight
    author: org:asd
    last_modified: "2026-06-15T00:00:00Z"
  - id: e8mm
    resource: https://www.cyber.gov.au/business-government/asds-cyber-security-frameworks/essential-eight/essential-eight-maturity-model
    title: Essential Eight Maturity Model (November 2023)
    author: org:asd
    last_modified: "2023-11-27T00:00:00Z"
  - id: attack-updates
    resource: https://attack.mitre.org/resources/updates/
    title: MITRE ATT&CK updates
    author: org:mitre
    last_modified: "2026-08-06T00:00:00Z"
  - id: sigma
    resource: https://sigmahq.io/
    title: Sigma - generic detection rule format
    author: org:sigmahq
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-04-10T00:00:00Z"
lesson:
  level: practitioner
  time: 90 min
  objectives:
    - Write a logging policy covering sources, fields, time, retention and owners.
    - Turn on the Windows telemetry needed to see living-off-the-land activity.
    - Write a detection as a Sigma rule, test it, and map it to ATT&CK.
    - Protect a log platform from tampering and monitor for ingest gaps.
  practice:
    - "Set up central logging in a home lab: forward Windows (Sysmon, PowerShell script block, process creation with command line) and one Linux host into a free SIEM or Elastic stack, with all clocks synced and stored in UTC."
    - "Write one Sigma rule for a LOTL technique (for example vssadmin run against a lab domain controller), convert it with sigma convert, and fire it with an atomic test in the lab."
    - Turn on and export the audit and sign-in logs for your own Microsoft 365 or Google tenant, and note the default retention.
  check:
    - What are the four key factors in the August 2024 joint logging guidance?
    - Which way does time sync flow between IT and OT, and why?
    - What is the AU and NZ government baseline for searchable log retention?
  next: ["/frameworks/mitre-attack.md", "/practices/incident-response.md", "/offensive-security/building-skills-labs.md"]
---

# Summary

Prevention fails eventually. Logging and detection decide whether you find the intruder in hours or in 18 months. The hard parts are not buying a SIEM; they are:

1. Logging the **right** events, with **correct time**, in a **consistent format**.
2. Getting them to a **central, protected** store that attackers can't tamper with.
3. Writing and tuning **detections** for the threats you actually face, especially attackers who use your own admin tools (living off the land, LOTL).
4. Having **someone look** at the alerts and act.

# What good looks like in 2026

| Area | Good |
| --- | --- |
| Policy | An approved logging policy saying what is logged, where, how long, and who reviews it.[^asd-logging] |
| Coverage | Identity (IdP, AD), endpoints (EDR + OS logs), edge devices, cloud control planes, SaaS audit logs, email, DNS, and critical OT. |
| Time | All systems synced to trusted time; logs stored in UTC with ISO 8601 timestamps to the millisecond.[^asd-logging-pdf] |
| Central store | Segmented log platform (data lake), feeding a SIEM or XDR. Logs leave the source quickly.[^asd-logging-pdf] |
| Integrity | Encrypted in transit (TLS 1.3), protected from modification and deletion at rest, very few people can delete or modify.[^asd-logging-pdf] |
| Retention | Longer than attacker dwell time; at least 12 months searchable is the AU and NZ government baseline.[^ism-sep26][^nzism-166] Hot search for months, cheap cold storage for years. |
| Detection | Behaviour-based detections mapped to ATT&CK, version-controlled and tested, not just vendor defaults. |
| Response | Alerts triaged 24x7 (in-house or MDR), with playbooks and SOAR for repetitive steps. |

# The joint logging guidance (August 2024)

ASD's ACSC led **Best practices for event logging and threat detection**, published 22 August 2024 with NCSC NZ, CISA, FBI, NSA, NCSC-UK, Canada, Japan, Korea, Singapore and the Netherlands.[^ncsc-nz-logging][^cisa-logging] It covers enterprise IT, cloud, enterprise mobility and OT, and is aimed at medium to large organisations.[^asd-logging]

Its four key factors:[^asd-logging]

1. An enterprise-approved **logging policy**.
2. **Centralised** log collection and correlation.
3. Secure storage and **log integrity**.
4. A **detection strategy** for relevant threats.

Specifics from the guidance:[^asd-logging-pdf]

- Consistent, structured formats (key-value or JSON) so fields are easy to extract.
- Baseline fields, borrowed from US OMB M-21-31, where applicable: timestamp, event type, device identifier, session or transaction ID, source and destination IP, status code, response time, user ID, command executed, and a unique event ID.
- Timestamps in UTC, ISO 8601 with milliseconds (e.g. `2024-07-25T20:54:59.649Z`), from synchronised time sources.
- **OT time sync is one-way, IT to OT:** the OT environment takes its time from the IT environment, never the other way round.
- Retention should meet regulatory and framework requirements, and allow for the fact that incidents can take up to 18 months to discover. Logs that confirm an intrusion deserve longer retention.
- Protect logs from modification and deletion, store them in a separate or segmented network, and harden and segment the SIEM itself; attackers delete local logs. Use TLS 1.3 and cryptographic verification to protect log integrity in transit and at rest.
- OT priority: devices critical to safety and service delivery, internet-facing OT, and OT devices reachable across network boundaries.
- A Volt Typhoon LOTL case study as the reason behavioural baselining matters.

# Living off the land

**Identifying and mitigating living off the land techniques** (7 February 2024) was co-sealed by CISA, NSA, FBI, ASD's ACSC, NCSC NZ, NCSC-UK, Canada and US sector agencies.[^lotl] Its point: attackers like Volt Typhoon use PowerShell, WMI, ntdsutil, netsh and RDP rather than malware, so signature tools see nothing, and many organisations lack the logging to tell malicious admin activity from normal admin activity.[^lotl]

Practical response:

- **Turn on the right Windows telemetry:** process creation with command line, PowerShell script block and module logging, Sysmon or EDR equivalent, AD and Kerberos events, log clearing events.
- **Baseline normal** for admin accounts, admin tools and service accounts: who, from where, when.
- **Alert on deviations:** admin tools run by unusual accounts or hosts, off-hours logins, `ntdsutil`/`vssadmin` against domain controllers, new scheduled tasks or services, cleared logs.
- **Reduce the toolbox:** application control, remove unused admin tools, restrict PowerShell, separate admin accounts and workstations. See [Identity and MFA](/practices/identity-and-mfa.md).
- **Log edge devices.** LOTL actors often get in through VPNs and firewalls whose logs nobody collects.

# Tooling: SIEM, XDR, SOAR

| Tool | Job | Notes |
| --- | --- | --- |
| **SIEM** | Collect, normalise, search and correlate logs from everything. | Cost scales with volume. Filter and route in a pipeline before ingest. |
| **EDR / XDR** | Deep endpoint (and email, identity, cloud) telemetry with vendor detections and response actions. | Excellent coverage of its own ecosystem; blind elsewhere. Not a replacement for central logs. |
| **SOAR** | Automate triage and response steps (enrich, isolate host, disable account, open ticket). | Automate the boring, well-understood steps first. |
| **Security data lake** | Cheap long-term retention and hunting. | Pairs with SIEM: lake keeps everything, SIEM gets what detections need. |
| **MDR** | Outsourced 24x7 triage and response. | Realistic for most NZ organisations. Check what they can see and do. |

# Detection engineering

Treat detections as code.

1. **Pick threats.** Use threat intel and [MITRE ATT&CK](/frameworks/mitre-attack.md) (v19, current release line since 2026[^attack-updates]) to choose the techniques that matter to you. Start with initial access, credential access, lateral movement and the LOTL list above.
2. **Check data.** Do you have the logs that technique leaves behind? If not, fix logging first.
3. **Write the rule.** Use **Sigma**, an open YAML format with title, logsource, detection logic, false positives and level, converted to your SIEM's query language with `sigma convert` (pySigma backends).[^sigma] Write once, run on Splunk, Sentinel, Elastic and others.
4. **Test it.** Replay attack data or run atomic tests in a lab. A rule that never fired is unproven.
5. **Deploy via pipeline.** Git, peer review, CI checks, staged rollout.
6. **Tune.** Track true/false positive rates. Every rule needs an owner and a triage note.
7. **Measure coverage.** Map rules to ATT&CK techniques and show gaps, but don't game the heatmap: one solid detection beats five noisy ones.
8. **Retire or refresh** rules that no longer fire or no longer matter.

# How to do it (a starting plan)

1. Write the logging policy: sources, fields, retention, owners.
2. Fix time: all servers and network kit to an internal NTP hierarchy from a trusted source, with OT taking time from IT one way; store UTC.
3. Onboard in order: IdP and AD; EDR; edge devices (VPN, firewall); cloud and SaaS audit logs; email; DNS and proxy; critical servers; OT boundary.
4. Protect the log platform: separate admin, MFA, immutable or write-once storage, alerts on ingest gaps.
5. Turn on 20-30 high-value detections (impossible travel, MFA fatigue, new admin, log cleared, LOTL tooling on DCs, mass file changes).
6. Arrange 24x7 triage (MDR if you can't staff it) with playbooks linked to [Incident response](/practices/incident-response.md).
7. Start detection-as-code with Sigma in Git; add one tested rule a week.
8. Run a purple-team exercise each quarter; feed findings back into rules and logging.

# Common failure modes

- **Logging without looking.** Central logs that nobody reviews satisfy an audit and stop nothing.
- **Missing the sources that matter:** edge devices, cloud control planes, SaaS audit logs (often off or short-retention by default).
- **Clock drift** that makes timelines impossible to rebuild.
- **Retention too short** to investigate a 6-12 month intrusion.
- **Attackers can delete logs** because the log platform shares admin accounts with the estate.
- **Alert fatigue:** untuned vendor rules bury the real signal.
- **Ingest cost** decisions made by finance, not by detection needs.
- **No ingest-gap monitoring:** a source silently stops and nobody notices.

# What ASD recommends

- The **joint logging guidance** above is ASD-led and the main reference.[^asd-logging]
- The **[Essential Eight](/australia/essential-eight.md)** (November 2023) brings logging in at **Maturity Level Two**: MFA events, privileged access and account-management events, allowed and blocked application control events, and PowerShell and command-line process creation events are centrally logged; event logs from internet-facing servers are analysed in a timely manner; and the incident response plan is enacted once an incident is identified. **ML3** extends timely analysis to non-internet-facing servers and workstations.[^e8mm] ASD is consulting on evolving the Essential Eight into an "Essentials" series grounded in the ISM, starting with *Essentials for enterprise IT* (consultation 15 June to 12 July 2026), with "additional chapters to follow".[^e8-evolution]
- The **[ISM](/australia/ism.md)** holds the detailed event logging controls. Retention: event logs are kept searchable for at least 12 months (ISM-1988) and for the National Archives' AFDA Express minimums (ISM-1989).[^ism-sep26] The September 2026 release added ISM-2125: all service-provider access to an organisation's systems is logged independently, in a way the provider cannot modify or delete, and analysed promptly. It also added ISM-2159 (central logging of every tool call and output by agentic AI apps) and, in June 2026, ISM-2117 (use suitable AI models to augment detection).[^ism-sep26]

# What NCSC NZ recommends

- NCSC NZ co-sealed both the 2024 logging guidance and the LOTL guidance.[^ncsc-nz-logging][^lotl]
- **Centralised logging** is one of the [Critical Controls](/new-zealand/ncsc-critical-controls.md): a central system fed by endpoints is "the first step in having visibility", followed by identifying key events and setting actionable alerts.[^ncsc-cc]
- **[NZISM](/new-zealand/nzism.md) v3.9** (2025) extended logging and auditing into event monitoring in the reworked Chapter 16.[^nzism-v39] On retention, event logs MUST be archived and kept for a period the agency decides (16.6.13.C.01), agencies SHOULD keep DNS, proxy and event logs for at least 12 months (16.6.13.C.04), and disposal must follow the Public Records Act and related law.[^nzism-166]

# What a pen tester checks

Logging coverage is best tested with defenders in the loop (purple teaming), but even a blind test should end with a detection review.

- **Coverage:** for each technique the tester used (initial access, credential dumping, lateral movement, LOTL tooling), was there a log event, did it reach the central store, and did a detection fire? Map the answers to ATT&CK to show gaps.
- **Blind spots:** edge devices, cloud control planes and SaaS audit logs that were never onboarded; hosts without process command-line logging.
- **Log protection:** with the privileges the tester gained, could they clear local logs, stop the forwarder or reach the SIEM's admin console? Did anything alert on the gap?
- **Time:** do timestamps across sources line up well enough to rebuild the tester's timeline?
- Tools such as Atomic Red Team let defenders replay single techniques safely between tests. See [Reporting and remediation](/offensive-security/reporting-and-remediation.md).

# Relevance to physical security products

Any product that customers run, including physical-security and building management software, is a log source in their SOC. Customers want structured UTC events for operator logins, configuration changes, alarms and firmware changes, sent by syslog or API with a published schema. See [Product security](/practices/product-security.md).

# Related

- [Incident response](/practices/incident-response.md), [Patching and vulnerability management](/practices/patching-and-vulnerability-management.md), [Identity and MFA](/practices/identity-and-mfa.md)
- [Cloud security](/practices/cloud-security.md), [Backup and ransomware resilience](/practices/backup-and-ransomware-resilience.md), [AI security](/practices/ai-security.md)
- [MITRE ATT&CK](/frameworks/mitre-attack.md), [Zero trust](/frameworks/zero-trust.md), [IEC 62443](/frameworks/iec-62443.md)
- [State-sponsored actors](/threats/state-sponsored-actors.md), [Lessons from ANZ incidents](/threats/lessons-from-anz-incidents.md)
- [Essential Eight](/australia/essential-eight.md), [ISM](/australia/ism.md), [NZISM](/new-zealand/nzism.md), [NCSC Critical Controls](/new-zealand/ncsc-critical-controls.md)

# Open questions

- **Awaiting:** ASD's "Essentials" series. *Essentials for enterprise IT* closed consultation on 12 July 2026; ASD has said more chapters will follow but has not named them or given dates. Re-check by April 2027 for the final enterprise IT chapter and whether later chapters (for example OT or cloud) set their own logging requirements.[^e8-evolution]

[^asd-logging]: ASD's ACSC - Best practices for event logging and threat detection, 22 August 2024
[^ncsc-nz-logging]: NCSC NZ - Joint Guidance: Best practices for event logging and threat detection, 22 August 2024
[^cisa-logging]: CISA - Best Practices for Event Logging and Threat Detection (listing)
[^asd-logging-pdf]: ASD's ACSC - Best practices for event logging and threat detection (full text)
[^nzism-166]: NZISM v3.9, section 16.6.13 Event log retention
[^e8-evolution]: ASD - Consultation on evolution of Essential Eight (15 June 2026)
[^lotl]: CISA et al. - Identifying and Mitigating Living Off the Land Techniques, 7 February 2024
[^ncsc-cc]: NCSC NZ - Critical Controls
[^nzism-v39]: NCSC NZ - NZISM v3.9 Release, 9 May 2025
[^ism-sep26]: ASD - Information Security Manual (September 2026)
[^e8mm]: ASD - Essential Eight Maturity Model (November 2023)
[^attack-updates]: MITRE - ATT&CK updates (v19.2, August 2026)
[^sigma]: SigmaHQ - Sigma detection format
