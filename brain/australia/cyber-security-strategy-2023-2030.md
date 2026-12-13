---
type: Guidance
title: 2023-2030 Australian Cyber Security Strategy
description: Australia's national cyber strategy built around six "shields" and three horizons; the Horizon 2 (2026-2028) action plan, released June 2026, has 19 actions and 64 initiatives including a CyberSmart SMB standard, a vulnerability disclosure toolkit and a statement on permissible cyber defence.
resource: https://www.homeaffairs.gov.au/about-us/our-portfolios/cyber-security/strategy/2023-2030-australian-cyber-security-strategy
tags: [australia, strategy, policy, government]
sources:
  - id: h2-plan
    resource: https://www.homeaffairs.gov.au/cyber-security-subsite/files/horizon-2-action-plan.pdf
    title: 2023-2030 Australian Cyber Security Strategy - Horizon 2 Action Plan
    author: org:home-affairs
    last_modified: "2026-06-11T00:00:00Z"
  - id: h2-minister
    resource: https://minister.homeaffairs.gov.au/TonyBurke/Pages/securing-our-future-horizon-2-of-the-australian-cyber-security-strategy.aspx
    title: "Securing our future: Horizon 2 of the Australian Cyber Security Strategy"
    author: org:minister-for-cyber-security
    last_modified: "2026-06-11T00:00:00Z"
  - id: h2-smb
    resource: https://www.homeaffairs.gov.au/cyber-security-subsite/files/horizon-2-fact-sheet-smb.pdf
    title: Horizon 2 fact sheet - workers and small and medium businesses
    author: org:home-affairs
  - id: h2-ci
    resource: https://www.homeaffairs.gov.au/cyber-security-subsite/files/horizon-2-fact-sheet-industry-ci.pdf
    title: Horizon 2 fact sheet - industry and critical infrastructure
    author: org:home-affairs
  - id: h2-techpartner
    resource: https://www.techpartner.news/news/govt-rolls-out-action-plan-for-next-phase-of-cyber-strategy-627150
    title: Govt rolls out action plan for next phase of cyber strategy
    author: org:techpartner-news
    last_modified: "2026-06-11T00:00:00Z"
  - id: strategy-2023
    resource: https://www.homeaffairs.gov.au/about-us/our-portfolios/cyber-security/strategy/2023-2030-australian-cyber-security-strategy
    title: 2023-2030 Australian Cyber Security Strategy
    author: org:home-affairs
    last_modified: "2023-11-22T00:00:00Z"
  - id: ncsc-coordinator
    resource: https://www.cyberdaily.au/government/10230-government-appoints-michelle-mcguiness-as-cyber-security-coordinator
    title: Government appoints Michelle McGuinness as cyber security coordinator
    author: org:cyber-daily
    last_modified: "2024-02-23T00:00:00Z"
  - id: gov-directory-ncsc
    resource: https://www.directory.gov.au/node/49571
    title: Australian Government Directory - National Cyber Security Coordinator
    author: org:department-of-finance
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-04-10T00:00:00Z"
lesson:
  level: foundation
  time: 30 min
  objectives:
    - Name the six cyber shields and the three horizons with their date ranges and themes.
    - List what Horizon 1 delivered and give the action and initiative counts for Horizons 1 and 2.
    - Describe at least four Horizon 2 initiatives, including CyberSmart and "tell us once" reporting.
    - Identify the two Shield 3 initiatives that bear on pen testers and security researchers.
  practice:
    - Compare the Australian strategy's structure (shields, horizons, action plans) with the NZ Cyber Security Strategy in a side-by-side table.
    - Draft a tracker of five Horizon 2 initiatives relevant to a product vendor, with shield, action number, lead agency and what to watch for.
    - Summarise the Horizon 2 Action Plan's three objectives in plain English for a non-technical colleague, in under 200 words.
  check:
    - Which horizon are we in as of October 2026, and when was its action plan released?
    - What is CyberSmart, and how will government push critical infrastructure and government suppliers to adopt it?
    - Who is the National Cyber Security Coordinator?
  next: ["/australia/cyber-security-act-2024.md", "/australia/soci-act.md", "/new-zealand/nz-cyber-security-strategy.md"]
---

# Summary

The **2023–2030 Australian Cyber Security Strategy** (released 22 November 2023) aims to make Australia "a world leader in cyber security by 2030". It is owned by the Department of Home Affairs and coordinated by the National Cyber Security Coordinator.[^strategy-2023] It organises work into **six cyber shields** and delivers it in **three horizons**, each with its own action plan.

As of October 2026 we are in **Horizon 2 (2026–2028)**. The Horizon 2 Action Plan was released on **11 June 2026** by Tony Burke, Minister for Home Affairs and Minister for Cyber Security. It has **19 actions** across the six shields, delivered through **64 initiatives** by the end of 2028, led or co-led by 12 Commonwealth agencies.[^h2-plan][^h2-minister][^h2-techpartner] Horizon 1 (2023–2025) delivered 20 actions and 60 initiatives.[^h2-plan]

The **National Cyber Security Coordinator** is Lieutenant General Michelle McGuinness, who took up the role on 26 February 2024 after the inaugural coordinator, Air Marshal Darren Goldie, was recalled to Defence.[^ncsc-coordinator] The Government Directory reportedly lists a term from 25 March 2026 to 22 November 2027, which may be a reappointment; not confirmed directly.[^gov-directory-ncsc]

# The six shields

Names as used in the Horizon 2 Action Plan (the 2023 strategy used slightly different wording for shields 1 and 2: "strong businesses and citizens" and "safe technology").[^h2-plan][^strategy-2023]

| # | Shield | Horizon 2 actions |
| --- | --- | --- |
| 1 | Strong businesses, communities and citizens | 6 (workers as "human firewall", SMB and not-for-profit uplift, community resilience, disrupting cybercrime, identity and victim support, regulatory harmonisation) |
| 2 | Secure technology | 3 (trusted digital products, protecting the most valuable data, emerging technology) |
| 3 | World-class threat sharing and blocking | 2 (threat intelligence network, scaled threat blocking) |
| 4 | Protected critical infrastructure | 3 (harden critical infrastructure, uplift government, cross-jurisdiction coordination) |
| 5 | Sovereign capabilities | 3 (national exercises, cyber workforce, local industry and secure compute) |
| 6 | Resilient region and global leadership | 2 (cyber-resilient region, international rules, norms and standards) |

# The three horizons

- **Horizon 1 (2023–2025): strengthen our foundations.** Delivered the [Cyber Security Act 2024](/australia/cyber-security-act-2024.md) (ransomware payment reporting, smart device standards, Cyber Incident Review Board, limited use), [SOCI Act](/australia/soci-act.md) amendments, the National Cyber Security Coordinator role, the Executive Cyber Council and a free Ransomware Playbook.[^h2-techpartner][^h2-plan]
- **Horizon 2 (2026–2028): expand our reach**, scaling cyber maturity across the economy, society and digital infrastructure.[^h2-plan]
- **Horizon 3 (2029–2030): lead the frontier** of cyber technologies.[^h2-plan]

# Horizon 2 headline content

Three objectives:[^h2-plan]

1. Enable workers to be the strongest defence, the "human firewall", with small and medium businesses treated as the highest-risk area, especially in supply chains.
2. Protect critical infrastructure and government systems.
3. Shape, secure and embrace digital technology.

Initiatives worth knowing:[^h2-plan]

- **CyberSmart**: a tailored cyber security standard and certification scheme for small and medium businesses, run as a conformity assessment scheme with JAS-ANZ, with a "trust mark" for certified businesses. Government will use the SOCI Act and procurement to push critical infrastructure and government suppliers to adopt it (Action 1.2).[^h2-smb]
- **"Tell us once" reporting**: a single cyber regulatory reporting interface on cyber.gov.au (Action 1.6).
- **Edge devices and OT**: co-design a security standard for consumer-grade routers and modems under the Cyber Security Act 2024, and explore uplift for internet-connected OT (Action 2.1).
- **Quantum readiness**: mandate PQC transition planning for agencies through the PSPF and use SOCI levers for critical infrastructure (Action 2.3).
- **Upstream blocking**: stronger legal and policy levers for telcos and others to block threats at scale, and a possible national opt-in threat blocking pilot (Action 3.2).
- **Logging and monitoring standards** across government and critical infrastructure (Actions 4.1, 4.2), and options to amend SOCI Act directions powers (Action 4.1).
- **Minimum cyber standards in government procurement** of ICT goods and services (Action 4.2).
- **International ransomware standards framework** (Action 6.2).

# For penetration testers and security researchers

Two Shield 3 initiatives bear directly on offensive security work in Australia:[^h2-plan]

- **A public statement clarifying the permissible cyber defence activities** industry can undertake in Australia, so organisations can harden and defend their own networks with confidence (Action 3.2, lead Home Affairs with ASD and AFP). This could clarify where legitimate defensive and testing activity sits relative to computer offence laws; watch for it. See [Legal and authorisation](/offensive-security/legal-and-authorisation-anz.md).
- **A Vulnerability Disclosure Policy Toolkit**, so organisations can stand up a disclosure policy without starting from scratch (Action 3.1). More disclosure policies mean more organisations with a safe channel for researchers.

The plan also cites a rise in attacks on edge devices and VPNs (from 3% to 22% of breaches between 2023 and 2024, quoting Verizon's DBIR) and attackers using AI in 16% of breaches (quoting IBM).[^h2-plan] Those are the same initial access routes a realistic pen test should cover.

# How to apply it

1. Read the Horizon 2 Action Plan and the industry and critical infrastructure fact sheet; list initiatives that affect your work.[^h2-ci]
2. Track each initiative's lead agency and consultation timeline.
3. Use the shields as a frame when explaining Australian cyber policy.

# Relevance to physical security products

Horizon 2's supply-chain focus (CyberSmart pushed through SOCI and procurement, minimum standards in government ICT procurement) and the SOCI reform proposals mean vendors selling into critical infrastructure and government should expect more direct security requirements. See [SOCI Act](/australia/soci-act.md).

# Related

- [Cyber Security Act 2024](/australia/cyber-security-act-2024.md)
- [SOCI Act](/australia/soci-act.md)
- [PSPF](/australia/pspf.md)
- [ASD and ACSC](/australia/asd-acsc.md)
- [Scams Prevention Framework](/australia/scams-prevention-framework.md)
- [NZ Cyber Security Strategy](/new-zealand/nz-cyber-security-strategy.md)

# Open questions

- When will the permissible cyber defence statement and the Vulnerability Disclosure Policy Toolkit be published?
- CyberSmart standard: content, timing and how far SOCI and procurement levers will mandate it.

[^h2-plan]: 2023-2030 Australian Cyber Security Strategy - Horizon 2 Action Plan (PDF read directly from homeaffairs.gov.au)
[^h2-minister]: Securing our future: Horizon 2 of the Australian Cyber Security Strategy (page blocked automated access; figures as reported by web search summary)
[^h2-smb]: Horizon 2 fact sheet - workers and small and medium businesses
[^h2-ci]: Horizon 2 fact sheet - industry and critical infrastructure
[^h2-techpartner]: Govt rolls out action plan for next phase of cyber strategy
[^strategy-2023]: 2023-2030 Australian Cyber Security Strategy
[^ncsc-coordinator]: Government appoints Michelle McGuinness as cyber security coordinator
[^gov-directory-ncsc]: Australian Government Directory - National Cyber Security Coordinator (not read directly; term dates as reported by web search summary)
