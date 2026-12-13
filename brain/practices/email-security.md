---
type: Practice
title: Email security
description: How to stop your domains being spoofed and your staff being phished, from SPF, DKIM and DMARC at p=reject through MTA-STS and BEC controls, how testers assess spoofing exposure from DMARC posture, and the AU and NZ government expectations.
tags: [email, dmarc, phishing, bec, initial-access, nz-government]
sources:
  - id: google-senders
    resource: https://support.google.com/a/answer/81126
    title: Google Email sender guidelines
    author: org:google
  - id: yahoo-senders
    resource: https://senders.yahooinc.com/best-practices/
    title: Yahoo Sender Best Practices
    author: org:yahoo
  - id: ms-outlook-senders
    resource: https://techcommunity.microsoft.com/blog/microsoftdefenderforoffice365blog/strengthening-email-ecosystem-outlook%E2%80%99s-new-requirements-for-high%E2%80%90volume-senders/4399730
    title: "Strengthening Email Ecosystem: Outlook's New Requirements for High-Volume Senders"
    author: org:microsoft
    last_modified: "2025-04-30T00:00:00Z"
  - id: nz-sge
    resource: https://www.digital.govt.nz/products-and-services/products-and-services-a-z/secure-government-email
    title: Secure Government Email (SGE) Common Implementation Framework
    author: org:dia-nz
  - id: nz-sge-cif
    resource: https://dns.govt.nz/products-and-services/products-and-services-a-z/secure-government-email/secure-government-email-common-implementation-framework
    title: Secure Government Email Common Implementation Framework (GCDO page; read via search excerpts, the site blocks automated access)
    author: org:dia-gcdo
  - id: nz-seemail
    resource: https://www.digital.govt.nz/services/show/Secure-encrypted-email-
    title: SEEMail - Secure encrypted email
    author: org:dia-nz
  - id: easydmarc-nz
    resource: https://easydmarc.com/blog/new-zealands-email-security-requirements/
    title: New Zealand's Email Security Requirements for Government Organizations
    author: org:easydmarc
  - id: proofpoint-nz-2026
    resource: https://www.proofpoint.com/au/newsroom/press-releases/half-new-zealand-government-organisations-fail-meet-email-security-standards
    title: Half of New Zealand Government Organisations Fail to Meet Email Security Standards Ahead of SGE Deadline
    author: org:proofpoint
    last_modified: "2026-09-07T00:00:00Z"
  - id: asd-ism-email
    resource: https://github.com/AustralianCyberSecurityCentre/ism-oscal/releases/tag/v2026.09.4
    title: Information Security Manual, September 2026 - Guidelines for email (ASD's OSCAL catalog, GitHub mirror of cyber.gov.au/ism/oscal)
    author: org:asd
    last_modified: "2026-09-03T00:00:00Z"
  - id: ncsc-spoof
    resource: https://www.ncsc.govt.nz/insights-and-research/insights-reports/quarter-two-cyber-security-insights/spoof-and-spam/
    title: "Focus area: Spoof and spam (NCSC quarterly cyber security insights)"
    author: org:ncsc-nz
  - id: ncsc-pds
    resource: https://www.ncsc.govt.nz/what-we-do/services-we-offer/phishing-disruption-service/
    title: Phishing Disruption Service
    author: org:ncsc-nz
  - id: ncsc-mcss
    resource: https://www.ncsc.govt.nz/protect-your-organisation/minimum-standards/
    title: Minimum Cyber Security Standards
    author: org:ncsc-nz
    last_modified: "2025-10-30T00:00:00Z"
  - id: asd-fake-emails
    resource: https://www.cyber.gov.au/sites/default/files/2025-03/How%20to%20combat%20fake%20emails%20(October%202021).pdf
    title: How to combat fake emails (ASD, October 2021)
    author: org:asd
    last_modified: "2021-10-01T00:00:00Z"
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-04-10T00:00:00Z"
lesson:
  level: foundation
  time: 45 min
  objectives:
    - Check a domain's SPF, DKIM and DMARC records and judge its policy.
    - Plan a DMARC rollout from p=none to p=reject, including parked and non-sending domains.
    - Set up MTA-STS and TLS-RPT and explain what each protects.
    - Put basic BEC defences in place, such as inbox-rule alerts and call-back verification for payment changes.
  practice:
    - "Look up the SPF, DMARC and MTA-STS records for your own domain (or one you control) with dig or nslookup, and list every finding the pen-tester checklist would flag."
    - "If you own a parked or non-sending domain, lock it down with SPF -all, DMARC p=reject and a null MX."
    - Review the inbox rules on your own mailbox for forwarding or auto-delete rules you didn't create.
  check:
    - Why does sitting at p=none for years protect nothing?
    - What happens when SPF goes over 10 DNS lookups?
    - What do the Google, Yahoo and Microsoft bulk-sender rules set as the DMARC floor, and what is good practice above it?
  next: ["/practices/identity-and-mfa.md", "/practices/security-awareness-and-culture.md", "/threats/scams-and-bec.md"]
---

# Summary

Email is still one of the main ways attackers get in: phishing for credentials, malicious attachments, and business email compromise (BEC), where an attacker impersonates an executive or supplier to redirect a payment. Email security has two halves:

1. **Outbound / domain protection:** stop others sending mail that claims to be from your domains (SPF, DKIM, DMARC at `p=reject`). Protect mail in transit (MTA-STS, TLS-RPT).
2. **Inbound / user protection:** filter, sandbox and label incoming mail. Make sure a successful phish doesn't become an account takeover or a fraudulent payment.

# What good looks like in 2026

| Control | Good |
| --- | --- |
| SPF | Exists for every domain, lists only real senders, ends `-all`, stays under the 10-DNS-lookup limit |
| DKIM | Every sending service signs with your domain, keys at least 1024-bit (2048 preferred), rotated[^google-senders] |
| DMARC | `p=reject` on every domain, including non-sending and parked domains (`v=DMARC1; p=reject;` plus SPF `v=spf1 -all`), with `rua` reporting going to someone who reads it |
| MTA-STS + TLS-RPT | MTA-STS in `enforce` mode, TLS 1.2 or higher, TLS reports monitored |
| BIMI | Optional. Shows your logo in supporting inboxes, only once you're at quarantine or reject. A brand nicety, not a control |
| ARC | Lets forwarders and mailing lists preserve authentication results. Mostly configured by your mail provider, not by you |
| Inbound filtering | Attachment sandboxing, URL rewriting/detonation, impersonation protection, external-sender banner |
| Identity | Phishing-resistant MFA, so a stolen password alone is useless. See [Identity and MFA](/practices/identity-and-mfa.md) |
| Payments | Call-back verification on any change of bank details, using a number from your records, never from the email |

## Bulk-sender rules from mailbox providers

| Provider | From | Applies to | Key requirements |
| --- | --- | --- | --- |
| Google (Gmail) | 1 Feb 2024 | All senders. Extra rules over 5,000/day | All: SPF or DKIM, valid PTR, TLS, spam rate below 0.3%. Bulk: SPF **and** DKIM, DMARC (`p=none` acceptable) aligned with From, one-click unsubscribe[^google-senders] |
| Yahoo | Feb 2024 (phased) | Bulk senders | SPF and DKIM, DMARC at least `p=none` with alignment, one-click unsubscribe honoured within 2 days, complaints below 0.3%[^yahoo-senders] |
| Microsoft (Outlook.com, Hotmail, Live) | 5 May 2025 | Domains sending over 5,000/day to consumer addresses (not Microsoft 365 business mailboxes) | SPF, DKIM and DMARC (at least `p=none`, aligned). Microsoft first said non-compliant mail would go to Junk, then updated its post (striking out the Junk-first plan) to say non-compliant mail is **rejected** with `550; 5.7.515 Access denied` from 5 May 2025[^ms-outlook-senders] |

These rules set a **floor** (`p=none`). Good practice for your own domains is still `p=reject`.

# How to do it

## DMARC rollout

1. **Inventory every domain**, including parked domains, old brands and regional ccTLDs (`.co.nz`, `.com.au`).
2. **Lock down non-sending domains straight away:** SPF `-all`, DMARC `p=reject`, null MX.
3. **For sending domains, publish `p=none` with `rua`** reporting to a DMARC analyser.
4. **Find every legitimate sender** in the reports: marketing platforms, HR and payroll systems, ticketing, CRM, product notifications. Make each one sign DKIM with your domain and align SPF or DKIM.
5. **Move to `p=quarantine`**, ramping `pct=` up (or the equivalent in DMARCbis) while you watch the reports.
6. **Move to `p=reject`.** Add `sp=reject` for subdomains.
7. **Keep watching.** New SaaS tools appear without IT knowing. Every new sender needs DKIM set up before go-live.

Typical timeline: 2–6 months for a mid-sized organisation. Most of the time goes on finding forgotten senders.

## Transport security

- Publish an MTA-STS policy (`_mta-sts` TXT record plus an HTTPS-hosted policy file). Start in `testing` mode, then switch to `enforce`.
- Publish TLS-RPT (`_smtp._tls` TXT) and review the reports for failed TLS negotiations.

## BEC defences

- Flag mail from external senders and lookalike domains.
- Alert on new inbox rules (forwarding, auto-delete). Attackers use them to hide replies.
- Require out-of-band verification for payment changes and urgent requests from executives.
- Register obvious lookalike domains, or monitor them.
- Train finance and EA staff specifically. They are the targets. See [Security awareness and culture](/practices/security-awareness-and-culture.md).

# Common failure modes

- Sitting at `p=none` for years. That only monitors. It protects nothing.
- SPF over 10 lookups (permerror), or ending in `+all` or `?all`.
- Forgetting parked and regional domains, which attackers then spoof.
- A third-party sender using its own DKIM domain, so DMARC alignment fails.
- DMARC reports going to a mailbox nobody reads.
- Relying on email controls alone while users still have password-only MFA or SMS codes that can be phished.

# What ASD recommends

The ISM Guidelines for email (September 2026 release) set these controls:[^asd-ism-email]

| Control | Requirement |
| --- | --- |
| ISM-0574 | SPF specifies authorised mail servers (or none) for the organisation's domains, including subdomains |
| ISM-1183 | That SPF record is a hard fail (`-all`) |
| ISM-1151 | SPF is used to verify incoming mail |
| ISM-0861 | DKIM signing enabled on mail from the organisation's domains, including subdomains |
| ISM-1026 | DKIM signatures on incoming mail are verified |
| ISM-1540 | DMARC records configured for domains including subdomains, so mail that fails is rejected |
| ISM-1799 | Incoming mail that fails DMARC checks is rejected |
| ISM-1589 | MTA-STS enabled to stop unencrypted transfer of email between mail servers |
| ISM-1502 | Inbound mail from outside that claims an internal domain or subdomain as its source is blocked at the gateway |

These email-authentication controls have not changed since June 2025; the newest revision among them is ISM-1027 (June 2025, distribution lists must not break senders' DKIM signatures). The September 2026 release touched only protective-marking tools and email client settings in this area.[^asd-ism-email]

ASD's *How to combat fake emails* adds the rollout order: monitor, then quarantine, then reject after testing; and for non-sending domains, publish records saying no server may send for the domain plus a DMARC reject policy.[^asd-fake-emails] See [ISM](/australia/ism.md).

# What NCSC NZ and the NZ government recommend

**Secure Government Email (SGE) Common Implementation Framework.** This is the NZ government's open-standards replacement for SEEMail, aligned to the NZISM.[^nz-sge] The GCDO's framework page says it covers unclassified email and email classified IN-CONFIDENCE and below; RESTRICTED or SENSITIVE exchanges need additional controls in the form of mail connectors. The All of Government Service Delivery team monitors compliance, starting with SPF, DMARC and MTA-STS and later adding DKIM.[^nz-sge-cif] (digital.govt.nz and dns.govt.nz block automated access, so the official text was read through search excerpts.) The detailed settings below are as reported consistently by DMARC vendors:[^easydmarc-nz]

- DMARC `p=reject` on all email-enabled domains
- SPF ending `-all`
- DKIM on all outbound mail from every sending service
- MTA-STS enforced, TLS 1.2 minimum
- TLS-RPT enabled

**Timeline:**

- The GCDO framework page now gives the deployment timeline as **October 2026**.[^nz-sge-cif]
- Vendor write-ups from 2025 gave **October 2025** as the compliance date,[^easydmarc-nz] and a Proofpoint release dated 7 September 2026 describes October 2026 as an extension. Proofpoint also found that 50% of NZ government organisations were at `p=reject` (up from 26% in 2025), 12% at quarantine, 35% at monitor and 3% with no DMARC record.[^proofpoint-nz-2026] No official notice of the change was found, so whether October 2025 was ever an official date is not confirmed.
- DIA's SEEMail page says SEEMail can run in parallel with SGE and is intended to be **decommissioned in 2026**, with no month given.[^nz-seemail]

**NCSC NZ's own advice** is short. It has no dedicated DMARC guide; its quarterly insights tell organisations whose domains are being spoofed to check that SPF, DKIM and DMARC are configured correctly.[^ncsc-spoof] It also runs a free Phishing Disruption Service: a verified feed of NZ-specific phishing indicators to block.[^ncsc-pds] Its Minimum Cyber Security Standards for GCISO-mandated agencies (30 October 2025) do not cover email authentication.[^ncsc-mcss]

See [NZISM](/new-zealand/nzism.md) and [NCSC critical controls](/new-zealand/ncsc-critical-controls.md).

# What a pen tester checks

- **Spoofing posture from the outside:** read the SPF, DKIM selectors, DMARC and MTA-STS records for every domain, including parked and regional ones. `p=none`, a missing `sp=` tag, SPF with `~all`, `+all` or more than 10 lookups, and subdomains with no policy are all findings.
- **Real spoofing test (with authorisation):** send test messages that forge the client's domain, a subdomain and a lookalike domain to a test mailbox, and record what the receiving gateway does with each.
- **Inbound controls:** do attachment sandboxing, link rewriting, impersonation protection and external-sender banners work against benign test payloads?
- **Phishing exercises** test people and the report process, not just filters. They need explicit sign-off from the client, HR involvement, and no credential capture beyond what the scope allows. See [Security awareness and culture](/practices/security-awareness-and-culture.md) and [Reconnaissance and OSINT](/offensive-security/reconnaissance-and-osint.md).

# Relevance to physical security products

Any security vendor's domains are attractive to spoof: a fake "firmware update" or "licence renewal" email to a customer's security team is a credible attack path. DMARC at reject on every domain, including parked ones, protects customers.

# Related

- [Identity and MFA](/practices/identity-and-mfa.md)
- [Security awareness and culture](/practices/security-awareness-and-culture.md)
- [Incident response](/practices/incident-response.md)
- [Logging and detection](/practices/logging-and-detection.md)
- [Third-party risk](/practices/third-party-risk.md) (supplier impersonation and BEC)
- [MITRE ATT&CK](/frameworks/mitre-attack.md) (T1566 Phishing)
- [Zero trust](/frameworks/zero-trust.md)

# Open questions

- **Awaiting:** SGE deployment deadline, October 2026. Re-check in November 2026 for an official compliance report and the SEEMail decommissioning date (DIA says 2026, no month).[^nz-sge-cif][^nz-seemail]
- **Awaiting:** Gmail says it "will begin using a DMARC quarantine enforcement policy" for its own gmail.com addresses, which will affect anyone sending with a Gmail From: header. No date given.[^google-senders]
- The SGE framework's exact text (TLS minimum version, SPF qualifier) has only been read through vendor summaries, because DIA's sites block automated access. Read the PDF by hand.

[^google-senders]: Google, Email sender guidelines
[^yahoo-senders]: Yahoo, Sender Best Practices
[^ms-outlook-senders]: Microsoft Defender for Office 365 blog, Outlook's new requirements for high-volume senders (April 2025, with later update on rejection)
[^nz-sge]: DIA, Secure Government Email (digital.govt.nz)
[^nz-seemail]: DIA, SEEMail service page (digital.govt.nz)
[^nz-sge-cif]: GCDO, Secure Government Email Common Implementation Framework page (dns.govt.nz)
[^ncsc-spoof]: NCSC NZ, Focus area: Spoof and spam
[^ncsc-pds]: NCSC NZ, Phishing Disruption Service
[^ncsc-mcss]: NCSC NZ, Minimum Cyber Security Standards (30 October 2025)
[^easydmarc-nz]: EasyDMARC, New Zealand's Email Security Requirements for Government Organizations
[^proofpoint-nz-2026]: Proofpoint press release, 7 September 2026
[^asd-ism-email]: ASD, ISM Guidelines for email (September 2026)
[^asd-fake-emails]: ASD, How to combat fake emails (October 2021)
