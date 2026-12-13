---
type: Practice
title: Cloud security
description: How to secure IaaS, PaaS and SaaS tenancies in 2026, covering shared responsibility, identity-first controls, posture management, Microsoft 365 baselines, how testers find misconfiguration, and what ASD, CISA and NZ government guidance expect.
tags: [cloud, saas, microsoft-365, identity, cspm, shared-responsibility]
sources:
  - id: asd-tenants
    resource: https://www.cyber.gov.au/business-government/protecting-devices-systems/cloud-computing/cloud-computing-security-for-tenants
    title: Cloud computing security for tenants
    author: org:asd-acsc
    last_modified: "2024-01-01T00:00:00Z"
  - id: asd-csp
    resource: https://www.cyber.gov.au/publication/cloud-computing-security-for-cloud-service-providers
    title: Cloud computing security for cloud service providers
    author: org:asd-acsc
    last_modified: "2024-01-01T00:00:00Z"
  - id: asd-cscp-closure
    resource: https://www.righttoknow.org.au/request/13972/response/44870/attach/html/5/Document%20135%202020%20March%202%20Joint%20Australian%20Signals%20Directorate%20and%20DTA%20Public%20Statement%20on%20Independent%20Review%20of%20CSCP%20and%20IRAP.pdf.html
    title: Joint ASD and DTA public statement on the independent review of the CSCP and IRAP (March 2020)
    author: org:asd-acsc
    last_modified: "2020-03-02T00:00:00Z"
  - id: ism-2026-09
    resource: https://www.cyber.gov.au/ism
    title: Information Security Manual (September 2026)
    author: org:asd-acsc
    last_modified: "2026-09-01T00:00:00Z"
  - id: cisa-bod-25-01
    resource: https://www.cisa.gov/news-events/directives/bod-25-01-implementing-secure-practices-cloud-services
    title: "BOD 25-01: Implementing Secure Practices for Cloud Services"
    author: org:cisa
    last_modified: "2024-12-17T00:00:00Z"
  - id: cisa-bod-25-01-configs
    resource: https://www.cisa.gov/resources-tools/services/bod-25-01-implementing-secure-practices-cloud-services-required-configurations
    title: BOD 25-01 required configurations
    author: org:cisa
  - id: cisa-scuba
    resource: https://www.cisa.gov/resources-tools/services/secure-cloud-business-applications-scuba-project
    title: Secure Cloud Business Applications (SCuBA) project
    author: org:cisa
  - id: ms-mandatory-mfa
    resource: https://learn.microsoft.com/entra/identity/authentication/concept-mandatory-multifactor-authentication
    title: Planning for mandatory multifactor authentication for Azure and admin portals
    author: org:microsoft
  - id: ms-defender-cnapp
    resource: https://learn.microsoft.com/en-us/training/modules/describe-security-management-capabilities-of-azure/2-describe-defender-cloud
    title: Describe Microsoft Defender for Cloud
    author: org:microsoft
  - id: register-salesloft
    resource: https://www.theregister.com/2025/09/08/drift_breach_entry_salesloft_github/
    title: Drift breach entry point was Salesloft GitHub account (reporting Salesloft's Mandiant-backed update)
    author: org:the-register
    last_modified: "2025-09-08T00:00:00Z"
  - id: cis-m365-v7
    resource: https://www.cisecurity.org/insights/blog/cis-benchmarks-june-2026-update
    title: CIS Benchmarks June 2026 update (CIS Microsoft 365 Foundations Benchmark v7.0.0)
    author: org:cis
    last_modified: "2026-06-01T00:00:00Z"
  - id: nz-cloud-first
    resource: https://digital.govt.nz/standards-and-guidance/technology-and-architecture/cloud-services/about/cabinet-requirement
    title: Cloud First policy
    author: org:dia-gcdo
  - id: nzism-cloud
    resource: https://nzism.gcsb.govt.nz/ism-document/pdf/Section/17393
    title: NZISM public cloud security chapter
    author: org:gcsb
  - id: ncsc-nz-shared
    resource: https://www.ncsc.govt.nz/assets/NCSC-Documents/July-2019-Cloud-Computing-Shared-Security-Models.pdf
    title: Cloud computing shared security models (July 2019)
    author: org:ncsc-nz
    last_modified: "2019-07-01T00:00:00Z"
  - id: mandiant-snowflake
    resource: https://cloud.google.com/blog/topics/threat-intelligence/unc5537-snowflake-data-theft-extortion
    title: "UNC5537 targets Snowflake customer instances for data theft and extortion"
    author: org:mandiant
    last_modified: "2024-06-10T00:00:00Z"
  - id: gtig-salesloft
    resource: https://cloud.google.com/blog/topics/threat-intelligence/data-theft-salesforce-instances-via-salesloft-drift
    title: Widespread data theft targets Salesforce instances via Salesloft Drift
    author: org:google-threat-intelligence-group
    last_modified: "2025-08-26T00:00:00Z"
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-10-10T00:00:00Z"
lesson:
  level: practitioner
  time: 60 min
  objectives:
    - Explain the shared responsibility model and which layer is always the customer's.
    - Assess a Microsoft 365 tenant against a named baseline such as CISA SCuBA or the CIS benchmark.
    - Tell CSPM, CIEM, CWPP, SSPM and CNAPP apart by the question each answers.
    - Review third-party OAuth grants in a tenant and decide which to remove.
  practice:
    - "Run ScubaGear against your own Microsoft 365 or home tenant, then confirm three findings by hand and fix them."
    - "List every OAuth app with access to your own Microsoft, Google or GitHub account, remove the unused ones and note the scopes of the rest."
    - "Write a one-page runbook for 'assume every token for integration X is compromised' for one integration you use."
  check:
    - What did Mandiant find in common across the Snowflake customer incidents in 2024?
    - Why is Microsoft Secure Score not a baseline?
    - What lesson does the Salesloft Drift incident teach about trusted integrations?
  next: ["/practices/identity-and-mfa.md", "/practices/third-party-risk.md", "/frameworks/zero-trust.md"]
---

# Summary

Most cloud breaches are not provider failures. They come from the customer's side of the line: stolen credentials without MFA, over-privileged identities, long-lived tokens, and settings nobody checked. Cloud security in 2026 is mostly identity security plus continuous configuration checking, done against a published baseline.

ASD puts it plainly: risk is shared between tenant and provider, but the tenant is ultimately responsible for protecting its data.[^asd-tenants]

# Shared responsibility in one table

| Layer | IaaS | PaaS | SaaS (e.g. M365, Salesforce) |
| --- | --- | --- | --- |
| Data, identities, access, configuration | You | You | You |
| Application | You | You | Provider |
| OS, runtime, middleware | You | Provider | Provider |
| Hardware, facilities, hypervisor | Provider | Provider | Provider |

The exact boundary differs between providers and even between services from one provider, so read each provider's model rather than assuming.[^nzism-cloud] [^ncsc-nz-shared] The top row never moves: identity, data and configuration are always yours.

# What good looks like in 2026

- **Identity first.** Phishing-resistant MFA for all admins and ideally all users; legacy authentication blocked; conditional access on device and location; no standing global admin. See [Identity and MFA](/practices/identity-and-mfa.md).
- **A named baseline per platform**, checked automatically and often: CISA SCuBA or the CIS benchmark for Microsoft 365, CIS benchmarks for AWS/Azure/GCP.
- **Posture management running continuously** (CSPM), with entitlement analysis (CIEM) across human and workload identities.
- **Tenant inventory.** You know every tenant, subscription and SaaS app, who owns it, and which third-party apps hold OAuth grants into it.
- **Logs kept and watched.** Sign-in, audit and API logs exported to your SIEM with enough retention to investigate. See [Logging and detection](/practices/logging-and-detection.md).
- **Short-lived, scoped tokens** for integrations, with a tested way to revoke all of them fast.
- **Provider assurance** matched to the data: IRAP-assessed services for Australian government data, NZ-hosted services for RESTRICTED NZ government data where available.

# Tool categories (the acronyms)

| Term | What it does | Question it answers |
| --- | --- | --- |
| CSPM | Cloud security posture management. Scans configuration against benchmarks and flags drift. | "Is anything misconfigured right now?" |
| CIEM | Cloud infrastructure entitlement management. Finds unused and excessive permissions. | "Who or what can do far more than it needs?" |
| CWPP | Cloud workload protection. Vulnerability and runtime protection for VMs, containers, serverless. | "Is the running workload compromised or vulnerable?" |
| SSPM | SaaS security posture management. CSPM for SaaS apps, including third-party OAuth grants. | "What can connected apps reach in our SaaS?" |
| CNAPP | Umbrella platform combining CSPM, CWPP, CIEM, DevOps/IaC scanning and network checks. | "One view from code to runtime." |

Microsoft, for example, describes Defender for Cloud as a CNAPP that combines posture management, DevOps security, workload protection, entitlement management and network security.[^ms-defender-cnapp] The vendor label matters less than whether the tool covers your actual tenants and someone acts on its findings.

# How to do it

1. **Inventory.** List every cloud tenant, subscription/account and SaaS app. Assign an owner. Repeat yearly at minimum (BOD 25-01 makes US agencies do exactly this).[^cisa-bod-25-01]
2. **Fix identity first.**
   - Turn on MFA everywhere. Microsoft now enforces MFA itself for Azure management: Phase 1 (from October 2024) covers the Azure portal, Entra and Intune admin centres, and from February 2025 the Microsoft 365 admin centre; Phase 2 (from 1 October 2025) covers create, update and delete operations through Azure CLI, PowerShell, the mobile app, IaC tools, SDKs and the REST API. Tenants could postpone Phase 2 to 1 July 2026 at the latest. There is no opt-out, break-glass accounts are included, and workload identities (managed identities, service principals) are not affected. Conditional Access is the preferred way to meet it, with security defaults as the fallback for tenants without Entra ID P1/P2.[^ms-mandatory-mfa]
   - Block legacy authentication and require phishing-resistant MFA for admins. These were among the first mandatory SCuBA policies for Entra ID.[^cisa-bod-25-01-configs]
   - Use separate, cloud-only admin accounts and just-in-time elevation.
3. **Pick a baseline and measure against it.**
   - Microsoft 365: CISA SCuBA baselines (Entra ID, Defender, Exchange Online, Power Platform, SharePoint/OneDrive, Teams) checked with the free ScubaGear tool,[^cisa-scuba] or the CIS Microsoft 365 Foundations Benchmark, now v7.0.0 (May 2026).[^cis-m365-v7]
   - Microsoft Secure Score is a useful progress signal, but it is not a baseline. Treat it as a to-do list, not an audit result.
4. **Run CSPM continuously** and route findings into the same backlog as other vulnerabilities. See [Patching and vulnerability management](/practices/patching-and-vulnerability-management.md).
5. **Control third-party app access.** Require admin consent for OAuth apps, review grants quarterly, remove unused integrations, and prefer narrowly scoped, short-lived tokens.
6. **Log and alert** on impossible travel, new OAuth grants, mass downloads, API bulk exports and admin role changes.
7. **Plan for token revocation.** Write and test the runbook for "assume every token for integration X is compromised". See [Incident response](/practices/incident-response.md).
8. **Back up SaaS data** you cannot afford to lose. Providers keep the service running; they do not promise to restore your deleted or encrypted data. See [Backup and ransomware resilience](/practices/backup-and-ransomware-resilience.md).

# Lessons from recent SaaS incidents

**Snowflake customers (2024).** Mandiant traced every incident it handled in the UNC5537 campaign to customer credentials stolen by infostealer malware on non-Snowflake systems, including contractors' devices. Affected accounts lacked MFA, some credentials had not been rotated for up to four years, and network allow lists were not used. Mandiant found no evidence of MFA being bypassed.[^mandiant-snowflake]
- Lesson: MFA on every SaaS login, including service and demo accounts; rotate credentials; restrict by network where you can; treat contractor endpoints as part of your attack surface.

**Salesloft Drift (August 2025).** UNC6395 stole OAuth and refresh tokens from the Drift integration and used them to run bulk queries against customers' Salesforce instances, then searched the stolen data for secrets such as AWS keys, passwords and Snowflake tokens. Google advised treating all Drift-associated tokens as compromised.[^gtig-salesloft] Salesloft's own update in September 2025, based on Mandiant's investigation, traced the start to its GitHub account, accessed from about March to June 2025, from which the attacker reached Drift's AWS environment and took customers' OAuth tokens. How the GitHub account was compromised was not disclosed.[^register-salesloft]
- Lesson: a trusted integration is a standing credential into your tenant. Inventory OAuth grants, scope them tightly, keep secrets out of CRM and ticket text, and be able to revoke all of an integration's tokens in minutes. See [Third-party risk](/practices/third-party-risk.md).

# Common failure modes

- MFA "on" for users but service accounts, break-glass accounts or demo tenants left out.
- Assuming the provider's defaults are secure baselines. They are tuned for adoption, not for your threat model.
- Buying a CNAPP and never triaging its findings.
- Shadow tenants created by projects or acquisitions that nobody inventories.
- OAuth app consent left open to all users.
- Logs not exported, or retained too briefly to investigate a months-long intrusion.
- Secrets pasted into SaaS records (support tickets, CRM notes) where a data thief will find them.

# What ASD recommends

- **Cloud computing security for tenants** (first published 2014, updated January 2024): a joint risk assessment by security, architecture and business staff before adopting a service, then mitigations including IRAP-assessed services reassessed at least every 24 months, MFA and role-based admin privileges, ASD-approved cryptography for credentials and admin traffic, time-synchronised logs with real-time alerts, and a yearly-tested incident response plan.[^asd-tenants] A companion guide covers providers.[^asd-csp]
- **No more central certification.** ASD closed the Cloud Services Certification Program in 2020; agencies now self-assess cloud services, typically using IRAP assessment reports against the ISM.[^asd-cscp-closure] IRAP itself continues, and providers were still publishing new PROTECTED-level IRAP reports in 2026.
- **ISM.** The current edition is September 2026.[^ism-2026-09] Its cloud, identity and system-hardening guidelines apply; see [ISM](/australia/ism.md). For the Essential Eight mapping to cloud, see [Essential Eight](/australia/essential-eight.md).

# What NCSC NZ and NZ government recommend

- **Cloud First.** Cabinet requires government organisations to use public cloud where possible. The April 2023 refresh added that, over time, RESTRICTED information should be hosted in a New Zealand data centre where a suitable onshore service exists, and that agencies should avoid new on-premises infrastructure without meeting criteria or GCDO approval.[^nz-cloud-first]
- **Risk assessment.** The NZISM requires agencies to identify and manage cloud risks through the GCDO Cloud Risk Assessment process, and recommends Zero Trust as the approach for public cloud.[^nzism-cloud] See [NZISM](/new-zealand/nzism.md) and [Zero Trust](/frameworks/zero-trust.md).
- **Shared responsibility.** NCSC's 2019 shared security models paper is old but still a clear primer on who owns what under each service model.[^ncsc-nz-shared]
- I did not find a dedicated 2025–26 NCSC NZ cloud security publication. Check [NCSC critical controls](/new-zealand/ncsc-critical-controls.md) for its current baseline advice.

# What CISA does (useful even outside the US)

- **SCuBA** publishes secure configuration baselines for Microsoft 365 (and Google Workspace) plus ScubaGear, a free automated assessment tool.[^cisa-scuba]
- **BOD 25-01** (17 December 2024) made US federal civilian agencies inventory cloud tenants by 21 February 2025, deploy SCuBA assessment tools by 25 April 2025, and implement mandatory SCuBA policies from 20 June 2025. CISA recommends all organisations adopt the baselines.[^cisa-bod-25-01] The baseline versions change over time, so check the current list before using it.

# What a pen tester checks

Cloud testing needs the provider's rules respected as well as the customer's authorisation. See [Cloud and container penetration testing](/offensive-security/cloud-and-container-pentesting.md).

- **Configuration review against a baseline:** run ScubaGear for Microsoft 365 or open-source tools such as Prowler or ScoutSuite for AWS, Azure and GCP, then confirm the findings by hand. Automated output is a lead list, not a result.
- **Identity paths:** legacy authentication still allowed, Conditional Access exclusions, users who can consent to OAuth apps, over-privileged service principals and roles that allow privilege escalation.
- **Exposure:** public storage buckets and blobs, open management endpoints, secrets in code repositories, CI variables or instance metadata.
- **Token theft impact:** with a stolen low-privilege token or an integration's credentials (assumed-breach scenario), what can be read or exported, and does anyone notice the bulk export?
- **Logging:** are the sign-in, audit and control-plane logs the tester's actions produced actually retained and alerted on?

# Relevance to physical security products

For a vendor that runs cloud-hosted management of physical-security or building systems, customer tenants, identities and integration tokens all sit on the vendor's side of the shared responsibility line. A Drift-style token theft against such a service could give an attacker control of physical systems, not just data. AU government buyers will ask for IRAP assessment; NZ government buyers will ask about NZ hosting for RESTRICTED data.

# Related

- [Identity and MFA](/practices/identity-and-mfa.md)
- [Zero Trust](/frameworks/zero-trust.md)
- [Third-party risk](/practices/third-party-risk.md)
- [Logging and detection](/practices/logging-and-detection.md)
- [Secure by design](/practices/secure-by-design.md)
- [Physical and cyber convergence](/practices/physical-and-cyber-convergence.md)
- [Cyber Security Act 2024](/australia/cyber-security-act-2024.md)
- [Privacy Act 2020](/new-zealand/privacy-act-2020.md)

# Open questions

- What changed in the 2026 ISM cloud controls? Not reviewed here (cyber.gov.au timed out).
- Is there a 2025–26 NCSC NZ cloud publication or an updated GCDO cloud risk assessment tool? Not found.
- Current SCuBA baseline versions: CISA's SCuBA page lists the Microsoft 365 (ScubaGear) and Google Workspace (ScubaGoggles) baselines but no version numbers, and nothing dated 2026.[^cisa-scuba]

[^asd-tenants]: ASD, Cloud computing security for tenants (updated January 2024).
[^asd-csp]: ASD, Cloud computing security for cloud service providers.
[^asd-cscp-closure]: ASD and DTA, public statement on the independent review of the CSCP and IRAP, March 2020.
[^ism-2026-09]: ASD, Information Security Manual, September 2026 edition.
[^cisa-bod-25-01]: CISA, BOD 25-01: Implementing Secure Practices for Cloud Services, 17 December 2024.
[^cisa-bod-25-01-configs]: CISA, BOD 25-01 required configurations.
[^cisa-scuba]: CISA, Secure Cloud Business Applications (SCuBA) project.
[^ms-mandatory-mfa]: Microsoft Learn, Planning for mandatory multifactor authentication.
[^ms-defender-cnapp]: Microsoft Learn, Describe Microsoft Defender for Cloud.
[^cis-m365-v7]: CIS, Benchmarks June 2026 update, listing CIS Microsoft 365 Foundations Benchmark v7.0.0.
[^nz-cloud-first]: DIA / GCDO, Cloud First policy.
[^nzism-cloud]: GCSB, NZISM public cloud security chapter.
[^ncsc-nz-shared]: NCSC NZ, Cloud computing shared security models, July 2019.
[^mandiant-snowflake]: Mandiant, UNC5537 targets Snowflake customer instances, June 2024.
[^gtig-salesloft]: Google Threat Intelligence Group, Widespread data theft targets Salesforce instances via Salesloft Drift, August 2025.
[^register-salesloft]: The Register, Drift breach entry point was Salesloft GitHub account, 8 September 2025 (reporting Salesloft's update).
