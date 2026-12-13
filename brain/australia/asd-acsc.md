---
type: Agency
title: Australian Signals Directorate and the Australian Cyber Security Centre
description: ASD is Australia's signals intelligence and cyber security agency; its ACSC is the national lead for cyber advice, incident response and reporting.
resource: https://www.cyber.gov.au/
tags: [australia, agency, government, incident-response, threat-intelligence]
sources:
  - id: acsc-site
    resource: https://www.cyber.gov.au/
    title: cyber.gov.au (ASD's ACSC)
    author: org:asd
  - id: actr-2425-news
    resource: https://www.asd.gov.au/news/2025-10-14-australian-signals-directorate-releases-annual-cyber-threat-report-2024-25
    title: ASD releases the Annual Cyber Threat Report 2024-25
    author: org:asd
    last_modified: "2025-10-14T00:00:00Z"
  - id: actr-2425-minister
    resource: https://www.minister.defence.gov.au/media-releases/2025-10-14/annual-cyber-threat-report-highlights-persistent-threat-individuals-across-australian-economy
    title: Annual Cyber Threat Report highlights persistent threat to individuals and across the Australian economy
    author: org:minister-for-defence
    last_modified: "2025-10-14T00:00:00Z"
  - id: limited-use-asd
    resource: https://www.asd.gov.au/news/2024-12-10-limited-use-obligation-now-law
    title: Limited use obligation is now law
    author: org:asd
    last_modified: "2024-12-10T00:00:00Z"
  - id: ransomware-factsheet
    resource: https://www.homeaffairs.gov.au/cyber-security-subsite/files/factsheet-ransomware-payment-reporting.pdf
    title: Ransomware payment reporting factsheet
    author: org:home-affairs
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-10-10T00:00:00Z"
lesson:
  level: foundation
  time: 30 min
  objectives:
    - Distinguish ASD's role from Home Affairs and the National Cyber Security Coordinator, and explain why ASD being "not a regulator" matters.
    - Name the reporting channels (ReportCyber, the 24/7 hotline, ransomware payment form, SOCI incident reports) and what goes to each.
    - Explain what the limited use obligation covers and why it is not a safe harbour.
    - Quote the headline FY2024-25 Annual Cyber Threat Report figures for reports, hotline calls, incidents and small-business cost.
  practice:
    - "Draft the \"who to call\" page of an incident response plan for an Australian business: ASD hotline, ReportCyber, ransomware payment reporting and SOCI reporting, with which agency receives and which enforces each."
    - Compare ASD's ACSC with NCSC NZ in a two-column table (parent agency, reporting channel, guidance it publishes, partnership program).
    - Map the five functions in the "What it does" table to one concrete action each that a product team could take from it.
  check:
    - Which department enforces the ransomware payment reporting obligation, and which agency receives the reports?
    - What is the difference between an ASD alert and an advisory?
    - What do network partners get under the Cyber Security Partnership Program that business partners may not?
  next: ["/australia/essential-eight.md", "/australia/cyber-security-act-2024.md", "/new-zealand/ncsc-nz.md"]
---

# Summary

The **Australian Signals Directorate (ASD)** is the Commonwealth agency for foreign signals intelligence, offensive cyber operations and cyber security. Its **Australian Cyber Security Centre (ACSC)** is the public-facing part: it publishes guidance (Essential Eight, ISM), runs the national incident reporting channels, issues alerts and advisories, and responds to incidents affecting government, critical infrastructure, business and individuals.[^acsc-site]

ASD sits in the Defence portfolio. Policy and regulation sit elsewhere: the Department of Home Affairs owns cyber policy, the Cyber Security Act 2024 and the SOCI Act; the National Cyber Security Coordinator leads whole-of-government response to major incidents. ASD is explicitly **not a regulator**. That separation matters when you report to it.[^ransomware-factsheet]

# Key points

- **One front door for reporting.** ReportCyber (via cyber.gov.au) takes cybercrime and incident reports from individuals, businesses and government. The 24/7 Australian Cyber Security Hotline is **1300 CYBER1 (1300 292 371)**.[^acsc-site]
- **Ransomware payment reports go to ASD** through its online form, even though Home Affairs enforces the obligation (see [Cyber Security Act 2024](/australia/cyber-security-act-2024.md)).[^ransomware-factsheet]
- **SOCI cyber incident reports** from critical infrastructure entities also go to ASD (see [SOCI Act](/australia/soci-act.md)).
- **Limited use obligation.** Since late 2024 ASD can only use and on-share information an entity voluntarily gives it about a cyber incident for permitted purposes (for example responding to the incident, or its own functions). It cannot be used by regulators against the entity, with exceptions. It is not a safe harbour from other legal obligations.[^limited-use-asd]
- **Alerts and advisories.** ASD's ACSC publishes alerts (urgent, often actively exploited vulnerabilities), advisories (often joint with Five Eyes partners such as CISA, NCSC-UK, NCSC-NZ, CCCS) and guidance. Subscribing to the alert service is free.[^acsc-site]
- **Cyber Security Partnership Program.** Free membership for organisations (business partner, network partner) and individuals, giving access to threat briefings, exercises and the partner portal. Network partners can receive more sensitive threat intelligence (including via the Cyber Threat Intelligence Sharing platform, CTIS).[^acsc-site]
- **Annual Cyber Threat Report.** ASD's yearly snapshot of the threat landscape. In FY2024–25 ASD's ACSC received over 84,700 cybercrime reports (about one every 6 minutes), answered over 42,500 hotline calls (about 116 per day), and responded to over 1,200 incidents (up 11%). Average self-reported cost per report for small businesses rose 14% to $56,600; for individuals, 8% to $33,000.[^actr-2425-news][^actr-2425-minister] See [ASD Annual Cyber Threat Report](/threats/asd-annual-cyber-threat-report.md).

# What it does, in practice

| Function | What you see |
| --- | --- |
| Guidance | [Essential Eight](/australia/essential-eight.md), [ISM](/australia/ism.md), hardening guides, Secure by Design, AI and OT guidance (see [ASD guidance library](/australia/australian-signals-guidance-library.md)) |
| Incident response | Hotline, ReportCyber, on-site/remote help for significant incidents |
| Threat intelligence | Alerts, advisories, CTIS feed for partners |
| Assessment programs | [IRAP](/australia/irap.md), the Australian Information Security Evaluation Program (AISEP) for product evaluations |
| Offensive operations | Disrupting ransomware gangs offshore (e.g. under Operation Aquila with the AFP) |

# Relevance to physical security products

- ASD guidance is the de facto security baseline Australian government and critical infrastructure customers will hold physical-security products and services against. When a customer asks "does this meet ASD guidance?", they usually mean the ISM and Essential Eight.
- ASD's product-security push (Secure by Design, Secure by Demand) is aimed squarely at product vendors, physical-security vendors included. Procurement teams increasingly use ASD's questions in tenders.
- Joint advisories about edge devices and OT often describe exactly the class of networked controllers that access control and alarm systems use. Track them.
- Any vendor with Australian turnover above $3m is itself in scope for ransomware payment reporting.

# How to apply it

1. Subscribe to ASD alerts and advisories at cyber.gov.au.
2. Join the Cyber Security Partnership Program as a business partner; consider network partner status for the threat feed.
3. Put the hotline number and ReportCyber link in the incident response plan (see [Incident response](/practices/incident-response.md)).
4. Read each year's Annual Cyber Threat Report when it lands (usually October/November).
5. Map a product's security documentation to the ISM and Secure by Design principles, so tender answers are ready.

# Related

- [Essential Eight](/australia/essential-eight.md)
- [Information Security Manual](/australia/ism.md)
- [IRAP](/australia/irap.md)
- [Cyber Security Act 2024](/australia/cyber-security-act-2024.md)
- [ASD guidance library](/australia/australian-signals-guidance-library.md)
- [NCSC NZ](/new-zealand/ncsc-nz.md) - the New Zealand counterpart

# Open questions

- What does the partner portal currently offer at each partnership tier? (cyber.gov.au was unreachable during research, so tier details are from earlier knowledge.)
- Has ASD published the FY2025–26 Annual Cyber Threat Report yet? Expected around October–November 2026.

[^acsc-site]: cyber.gov.au (ASD's ACSC)
[^actr-2425-news]: ASD releases the Annual Cyber Threat Report 2024-25
[^actr-2425-minister]: Annual Cyber Threat Report highlights persistent threat to individuals and across the Australian economy
[^limited-use-asd]: Limited use obligation is now law
[^ransomware-factsheet]: Ransomware payment reporting factsheet
