---
type: Practice
title: Backup and ransomware resilience
description: How to build backups that survive a ransomware attacker, restore within your RTO, and rebuild identity from a clean state, mapped to the Essential Eight and ASD, CISA and NCSC NZ guidance.
tags: [backup, ransomware, recovery, essential-eight, identity, resilience]
sources:
  - id: asd-blueprint-backups
    resource: https://blueprint.asd.gov.au/security-and-governance/essential-eight/regular-backups/
    title: ASD Blueprint for Secure Cloud - Essential Eight regular backups
    author: org:asd
  - id: e8-changes-2023
    resource: https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model-changes
    title: Essential Eight Maturity Model changes (November 2023)
    author: org:asd
    last_modified: "2023-11-27T00:00:00Z"
  - id: cisa-stopransomware
    resource: https://www.cisa.gov/sites/default/files/2025-03/StopRansomware-Guide%20508.pdf
    title: "#StopRansomware Guide (October 2023 edition, PDF)"
    author: org:cisa
    last_modified: "2023-10-19T00:00:00Z"
  - id: e8mm-pdf
    resource: https://www.cyber.gov.au/sites/default/files/2023-11/PROTECT%20-%20Essential%20Eight%20Maturity%20Model%20(November%202023).pdf
    title: Essential Eight Maturity Model (November 2023, PDF; read via search excerpts)
    author: org:asd
    last_modified: "2023-11-27T00:00:00Z"
  - id: ncsc-ransomware
    resource: https://www.ncsc.govt.nz/news/ransomware-your-organisation-should-be-both-protected-and-prepared/
    title: "Ransomware: Your organisation should be both protected and prepared"
    author: org:ncsc-nz
    last_modified: "2023-04-28T00:00:00Z"
  - id: ncsc-ctr-2324
    resource: https://www.ncsc.govt.nz/insights-and-research/cyber-threat-reports/20232024-cyber-threat-report/the-impact-of-ransomware/
    title: NCSC Cyber Threat Report 2023/2024 - The impact of ransomware
    author: org:ncsc-nz
  - id: ms-forest-recovery
    resource: https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/forest-recovery-guide/ad-forest-recovery-guide
    title: Active Directory Forest Recovery Guide
    author: org:microsoft
    last_modified: "2026-02-16T00:00:00Z"
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-10-10T00:00:00Z"
lesson:
  level: foundation
  time: 45 min
  objectives:
    - Apply the 3-2-1-1-0 rule to a real set of data and find where it falls short.
    - Set RPO and RTO for a service and test a restore against them.
    - Tell compliance-mode immutability from governance mode and explain why it matters against a compromised admin.
    - Describe the clean-room recovery order, starting with identity.
  practice:
    - "Map your own home or personal backups against 3-2-1-1-0: count copies, media, off-site and immutable or offline copies, then do one timed restore and record it."
    - "Write RPO and RTO for two things you can't afford to lose (for example, family photos and your password manager vault) and check whether your current setup meets them."
    - Check whether your own Microsoft 365 or Google account data has any backup beyond the provider's native retention, and write down the gap.
  check:
    - Why do modern ransomware crews go after backups first?
    - Why doesn't a good backup solve double extortion?
    - "In clean-room recovery, what gets restored first, and what must be reset twice?"
  next: ["/practices/incident-response.md", "/practices/identity-and-mfa.md", "/australia/essential-eight.md"]
---

# Summary

Modern ransomware crews go after your backups first. They steal admin credentials, log in to the backup console, delete or encrypt the backups, and only then set off the encryption. A backup you can't restore, or one the attacker could delete, isn't really a backup. Ransomware resilience means three things:

1. At least one copy the attacker **cannot change or delete**, even with domain admin.
2. **Proof** that you can restore it within the time the business can survive.
3. A plan to rebuild **identity** (Active Directory, Entra ID) from a clean state, because you can't restore anything if you can't log in.

Many groups now steal data as well as encrypting it ("double extortion"). Backups fix availability. They do nothing about a data leak. That is why prevention, detection and data minimisation still matter. See [Incident response](/practices/incident-response.md).

# What good looks like in 2026

| Element | Good |
| --- | --- |
| Rule of thumb | **3-2-1-1-0**: 3 copies, on 2 different media, 1 off site, 1 immutable or offline, 0 errors in verified restores. This is industry practice, not a government standard. |
| Immutability | Object-lock or WORM storage in compliance mode, or an offline or air-gapped copy. Retention can't be shortened by any admin account. |
| Separation | The backup system has its own identity (not joined to the production domain), its own MFA, and its own admin accounts. |
| Restore testing | Scheduled and measured against RPO/RTO. Includes a full "bare metal plus identity" rebuild at least once a year. |
| Scope | Data **and** applications **and** configuration (Essential Eight wording),[^asd-blueprint-backups] plus infrastructure-as-code, firewall configs, SaaS data and secrets vaults. |
| Identity recovery | A documented and tested AD forest recovery and Entra ID break-glass process.[^ms-forest-recovery] |
| Clean room | A pre-built isolated environment for restoring and checking systems before they go back into production. |

## RPO and RTO

- **RPO (recovery point objective):** the most data you can afford to lose, measured in time. It sets backup frequency.
- **RTO (recovery time objective):** how fast a service must be back. It sets restore method and capacity.
- Set both per service with the business owner. Then **test** whether you can meet them. Most organisations find their real restore time is several times longer than their RTO, because restoring tens of terabytes over the network takes days.

# How to do it

1. **Inventory and tier.** List services, the data each holds, and the business-agreed RPO/RTO. Mark the tier-0 dependencies everything else needs: identity, DNS, DHCP, PKI, hypervisors, the backup system itself.
2. **Harden the backup platform.**
   - Keep it off the production AD domain, or in a separate admin forest.
   - Require phishing-resistant MFA for the console. Allow access only from privileged access workstations.
   - Require four-eyes approval (where the product supports it) to delete backups or shorten retention.
   - Keep backup credentials, encryption keys and the recovery runbook somewhere you can still reach if production is gone, such as an offline vault or a sealed printed copy.
3. **Add an immutable copy.** Use object lock in compliance mode, hardened Linux repositories, tape, or a cloud vault in a separate account or tenant with its own credentials.
4. **Back up identity properly.** Take system-state backups of at least two domain controllers per domain. Keep them offline and test them under Microsoft's forest recovery guide.[^ms-forest-recovery] For Entra ID, export conditional access, app registrations and other configuration (Microsoft doesn't back up your tenant config for you), and keep break-glass accounts that don't depend on federation.
5. **Cover SaaS.** M365, Google Workspace, Salesforce and source-code platforms all use a shared-responsibility model. Native retention alone is not a backup.
6. **Test restores.** Do monthly sample file restores, quarterly full-application restores, and a yearly "assume the whole domain is gone" exercise in the clean room. Record how long each took against the RTO.
7. **Watch the backups.** Alert on failed jobs, deleted restore points, retention changes and unusual admin logins to the backup console. These are early ransomware indicators. See [Logging and detection](/practices/logging-and-detection.md).
8. **Keep golden images.** Keep known-good, patched OS and application images and infrastructure-as-code, so you rebuild rather than restore possibly infected machines. CISA's #StopRansomware Guide calls for offline, encrypted backups of critical data that are regularly tested, warns that automated cloud sync alone can replicate encrypted files, and recommends maintaining "golden images", keeping infrastructure-as-code templates backed up offline, and using immutable cloud storage where available.[^cisa-stopransomware]

# Clean-room recovery in brief

1. Stand up an isolated network with no route to production.
2. Restore identity first, from a backup dated before the earliest sign of compromise.
3. Reset `krbtgt` twice and all privileged credentials. Remove unknown admins and persistence.
4. Restore tier-0, then business services in priority order. Scan each one before promotion.
5. Reconnect to production in stages, with heightened monitoring.

# Common failure modes

- Backup server joined to the domain that just got compromised.
- Backup admin credentials stored in the password manager or file share that just got encrypted.
- "Immutable" storage set to governance mode, so an admin can override it.
- Never tested a full restore, so the RTO is a guess.
- Backed up the data but not the application config, licences or encryption keys needed to use it.
- Restoring a domain controller that already contains the attacker's backdoor.
- Assuming the cloud provider backs up your SaaS tenant.

# What ASD recommends

The Essential Eight "Regular backups" strategy applies at all three maturity levels:[^asd-blueprint-backups][^e8mm-pdf]

- Back up data, applications and settings, and keep them in line with business criticality and continuity requirements. The model sets no fixed retention period; assessors check that frequency and retention are documented in the business continuity plan.
- Synchronise backups so you can restore to a common point in time.
- Keep backups in a secure and resilient way.
- Test restores as part of disaster recovery exercises.

Access restrictions tighten as the level rises:

| Level | Who can't touch backups |
| --- | --- |
| ML1 | Unprivileged accounts can't access other accounts' backups and can't modify or delete backups |
| ML2 | Also privileged accounts (other than backup admins) |
| ML3 | Unprivileged accounts can't access even their own backups; privileged accounts (other than backup break-glass accounts) can't either. Privileged accounts, including backup admins, can't modify or delete backups during the retention period |

The November 2023 model is still current; ASD consulted in mid-2026 on an "Essentials" successor but had not replaced it by October 2026.[^e8-changes-2023] See [Essential Eight](/australia/essential-eight.md). See [ISM](/australia/ism.md).

# What NCSC NZ recommends

- Test backups regularly so you know you can recover. Make sure staff understand the restore process and rehearse it.[^ncsc-ransomware]
- Use defence in depth: layered boundary and internal defences, segmentation to limit spread, and monitoring for fast detection.[^ncsc-ransomware]
- Plan on the basis that an incident will happen.[^ncsc-ransomware]
- The NCSC recommends never paying a ransom.[^ncsc-ctr-2324]

See [NCSC critical controls](/new-zealand/ncsc-critical-controls.md) and [NZISM](/new-zealand/nzism.md).

# What a pen tester checks

- **Reachability from a compromised domain:** from a standard domain foothold, can the tester reach the backup console, repository or hypervisor management? Is the backup server domain-joined?
- **Credentials:** are backup admin credentials in the password vault, file shares, scripts or the AD-integrated SSO the tester has already taken? Is MFA enforced on the console?
- **Immutability claims:** with backup-admin rights (in a test environment or with explicit approval), can retention be shortened or restore points deleted? Is object lock in compliance mode, not governance mode?
- **Detection:** do backup-job failures, deleted restore points and new console logins raise alerts?

These checks are usually done as part of an internal or assumed-breach test. See [Network penetration testing](/offensive-security/network-pentesting.md).

# Relevance to physical security products

Physical-security management servers hold access-control databases, cardholder records and site configuration. If a customer can't restore them, doors and alarms may fall back to degraded modes, so vendors should publish backup and restore guidance for their products. See [Physical and cyber convergence](/practices/physical-and-cyber-convergence.md).

# Related

- [Incident response](/practices/incident-response.md)
- [Identity and MFA](/practices/identity-and-mfa.md)
- [Patching and vulnerability management](/practices/patching-and-vulnerability-management.md)
- [Cloud security](/practices/cloud-security.md)
- [Logging and detection](/practices/logging-and-detection.md)
- [IEC 62443](/frameworks/iec-62443.md) (backup and recovery requirements for industrial and building systems)
- [Lessons from ANZ incidents](/threats/lessons-from-anz-incidents.md)

# Open questions

- ASD's own ransomware guidance pages (cyber.gov.au timed out repeatedly) aren't cited. Add them.
- The ML-level backup wording comes from ASD's Blueprint and search excerpts of the November 2023 PDF, not a direct read of the PDF.
- NCSC NZ may have newer ransomware or backup guidance than the April 2023 article.

[^asd-blueprint-backups]: ASD Blueprint for Secure Cloud, Essential Eight regular backups
[^e8-changes-2023]: ASD, Essential Eight Maturity Model changes (27 November 2023)
[^cisa-stopransomware]: CISA, #StopRansomware Guide (October 2023 edition), Part 1 preparing for ransomware
[^e8mm-pdf]: ASD, Essential Eight Maturity Model (November 2023)
[^ncsc-ransomware]: NCSC NZ, Ransomware: protected and prepared (updated 28 April 2023)
[^ncsc-ctr-2324]: NCSC NZ, Cyber Threat Report 2023/2024
[^ms-forest-recovery]: Microsoft, Active Directory Forest Recovery Guide
