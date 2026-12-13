---
type: Career Path
title: Cyber security career paths
description: The main role families in cyber security, what each does day to day, how they map to NICE and SFIA 9, and how they fit a learner training toward penetration testing and offensive security.
tags: [career, roles, nice-framework, sfia, offensive-security]
sources:
  - id: nice
    resource: https://niccs.cisa.gov/workforce-development/nice-framework
    title: NICE Framework (Components v2.2.0)
    author: org:nist
    last_modified: "2026-07-14T00:00:00Z"
  - id: sfia9-notes
    resource: https://sfia-online.org/en/sfia-9/sfia-9-release-notes
    title: SFIA 9 release notes
    author: org:sfia-foundation
    last_modified: "2024-10-30T00:00:00Z"
  - id: sfia9-cyber
    resource: https://sfia-online.org/en/sfia-9/sfia-9-release-notes/cybersecurity
    title: SFIA 9 release notes - cybersecurity
    author: org:sfia-foundation
  - id: isc2-wfs-2025
    resource: https://www.isc2.org/Insights/2025/12/ISC2-Publishes-2025-Cybersecurity-Workforce-Study
    title: ISC2 Publishes 2025 Cybersecurity Workforce Study
    author: org:isc2
    last_modified: "2025-12-04T00:00:00Z"
  - id: talent-nz-2026
    resource: https://www.talentinternational.com/blog/highest-paying-tech-jobs-new-zealand/
    title: Top 10 highest paying tech jobs in New Zealand in 2026
    author: org:talent-international
    last_modified: "2026-03-10T00:00:00Z"
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2028-10-10T00:00:00Z"
lesson:
  level: foundation
  time: 45 min
  objectives:
    - Describe the nine cyber role families, what each does day to day, and a typical entry route.
    - Map a role to NICE Work Role Categories and to SFIA 9 skill codes and levels.
    - Rate yourself against SFIA skills such as PENT, VURE and SCTY and set a target level.
    - Explain why offensive security is the primary track and where application/product and OT security reinforce it.
  practice:
    - Write a one-page target role description for a penetration tester or security consultant using NICE TKS statements and SFIA 9 skill levels.
    - Tally the skills and certifications named in 20 NZ and AU job ads for "penetration tester", "security consultant" and "red team", and compare the tally with the role families table.
    - Download the NICE Framework v2.2.0 components and confirm the exact names of the work roles the note lists.
  check:
    - What are the five NICE Work Role Categories, and are work roles job titles?
    - Which SFIA 9 skill was newly split out of Security operations?
    - Which SFIA level does the note suggest aiming for in PENT, and why?
  next: ["/career/skills-and-knowledge-areas.md", "/career/certifications.md", "/offensive-security/pentest-fundamentals.md"]
---

# Summary

"Cyber security" is a dozen different jobs. They share a vocabulary and a few foundations, but a GRC analyst, a reverse engineer and a penetration tester spend their days very differently. Pick a direction early, but build broad foundations first: every specialist role assumes you can reason about networks, identity, and risk.

For this site's learning path, the primary direction is **offensive security — penetration testing and red teaming**, which is what the [12-month plan](/career/learning-plan-12-months.md) is built around. Two things can turn that from a generic goal into a real edge: a hardware or software product background, which makes **application and product security testing** a natural bridge, and **AI work**, which puts you early on **AI/agentic security testing** and on building an [agentic pen-testing tool](/offensive-security/agentic-pentest-agent.md). **OT / cyber-physical testing** of access-control and alarm kit is a further niche that pure web testers rarely reach.

# The role families

| Family | What you actually do | Typical titles | Entry route | Fit for an offensive-track learner |
| --- | --- | --- | --- | --- |
| Offensive / red team | Penetration testing (network, web, cloud, wireless), red teaming, hardware and IoT testing, social engineering, exploit development | Penetration tester, security consultant, red team operator, hardware/IoT security researcher | Self-study + labs + OSCP/CPTS-style certs, CTFs | Very high. The primary target |
| Product security / AppSec | Secure SDLC, threat modelling, design reviews, SAST/DAST/SCA, bug bounty and PSIRT, vulnerability disclosure, secure-by-design for shipped products | Product security engineer/lead, AppSec engineer, PSIRT lead | Software engineering, QA, or PM in a product company | High. The bridge from product work and a strong second string to offensive work |
| Security architecture | Design secure systems and patterns; review designs; set reference architectures; zero trust, identity, cloud landing zones | Security architect, enterprise/cloud security architect | Senior engineer or infra/cloud architect | Medium-high. Offensive experience makes architecture advice sharper |
| Security engineering | Build and run security tooling and platforms: IAM, PKI, secrets, EDR, logging pipelines, cloud guardrails, detection-as-code | Security engineer, platform security engineer, IAM engineer | Sysadmin, DevOps, SRE | Medium. Good hands-on grounding; the home lab overlaps |
| Detection and response (SOC/DFIR) | Triage alerts, hunt, investigate, contain incidents, forensics, write detections | SOC analyst (L1-L3), incident responder, DFIR analyst, threat hunter | Helpdesk/IT ops, or straight in via labs and certs | Low as a career; high as a learning exercise — purple-teaming makes you a better attacker |
| GRC (governance, risk, compliance) | Policies, risk registers, ISO 27001 / Essential Eight / SOC 2 programmes, audits, third-party risk, board reporting | GRC analyst, security risk advisor, ISMS manager, auditor | Audit, risk, project or business analysis | Low-medium. Useful literacy for scoping and reporting, not the goal |
| Threat intelligence | Track actors, campaigns and vulnerabilities; turn that into decisions | CTI analyst, threat researcher | Analyst, intelligence, journalism, SOC | Low-medium. Feeds adversary emulation; consume it well |
| OT / ICS / cyber-physical | Secure and test industrial and building systems, IEC 62443, segmentation, safety-security trade-offs | OT security consultant, ICS pentester | Controls engineering, building services, or offensive security plus domain knowledge | High as a niche. Access control, intruder alarms and perimeter systems sit right here |
| Security leadership / CISO track | Strategy, budget, risk appetite, people, regulators, boards, crisis leadership | Head of security, CISO, security programme manager | Any of the above plus management experience | Medium (long run). A credible option later, not the near-term aim |

Two adjacent roles also matter if you come from product work:

- **AI security** - red-teaming and securing LLM systems, model supply chain, agent guardrails, and testing agentic tools. New, under-staffed, and overlaps with both the offensive goal and any AI product work. See [AI security](/practices/ai-security.md).
- **Security product manager** - owns security features or a security product; many product managers already do this in effect. Real offensive skill makes this far more credible, but it is a use of the expertise, not the training target.

# Skill frameworks

Use these to name skills, write development plans, and translate job ads. They are not career ladders on their own.

## NICE Framework (US, NIST)

- Current components: **v2.2.0**; the NICCS page was last published 14 July 2026.[^nice]
- Four building blocks: Work Role Categories, Work Roles, Task/Knowledge/Skill (TKS) statements, and Competency Areas.[^nice]
- Five Work Role Categories: Oversight and Governance (17 roles), Design and Development (9), Implementation and Operation (7), Protection and Defense (7), Investigation (2). Cyberspace Intelligence and Cyberspace Effects have moved out to the US DoD framework.[^nice]
- Work roles are explicitly **not** job titles.[^nice] Use the TKS statements as a checklist when assessing yourself against a role.

Most relevant NICE work roles for this path: *Vulnerability Analysis*, *Secure Software Development*, *Security Control Assessment*, and *Security Architecture*. Note that the purely offensive operations roles now sit in the US DoD's framework rather than NICE, so for offensive work SFIA (below) describes the skills better. Check the exact names in the current component list.

## SFIA 9 (global; widely used in NZ and AU government and consulting)

- SFIA 9 was published 30 October 2024; SFIA 10 is "in consultation".[^sfia9-notes]
- Skills are rated on levels 1-7 (responsibility), which makes SFIA better than NICE for describing seniority.
- Security-relevant skills and changes in SFIA 9:[^sfia9-cyber]

| Code | Skill | Note |
| --- | --- | --- |
| PENT | Penetration testing | Levels 2-6 — the lead skill on this path |
| VURE | Vulnerability research | Crypto vulnerability guidance added |
| OCOP | Offensive cyber operations | New |
| SCTY | Information security | Levels 2-7 |
| INAS | Information assurance | Levels 2-7; expanded crypto guidance |
| IAMT | Identity and access management | New, split out of SCAD |
| SCAD | Security operations | IAM moved out |
| CRIM | Cybercrime investigation | New |
| DGFS | Digital forensics | Levels 2-6 |
| AUDT | Audit | Levels 2-7 |
| BURM | Risk management | Levels 2-7 |
| COPL | Continuity management | Levels 2-6 |

SFIA also covers secure-by-design responsibilities for non-specialist roles.[^sfia9-cyber] That is useful for turning offensive findings into product and engineering expectations in a product company.

**Practical use:** rate yourself honestly against PENT, VURE and SCTY, plus the application-security and networking skills. Aim for SFIA level 4 ("enable") in PENT within about two years and level 5 ("ensure, advise") beyond that, which is where senior penetration tester and lead consultant roles sit.

# Which path to take

1. **Primary: penetration testing / offensive security.** Build genuine hands-on skill across network, web, cloud and Active Directory testing, earn an offensive certification (eJPT → CPTS or OSCP), and ship a first version of the [agentic pen-testing tool](/offensive-security/agentic-pentest-agent.md). Everything in the [12-month plan](/career/learning-plan-12-months.md) points here.
2. **Bridge and second string: application and product security.** A product background makes AppSec and product-security testing a fast on-ramp and a credible specialism — threat modelling, secure SDLC, PSIRT, and testing connected products. See [product security](/practices/product-security.md).
3. **Differentiators few testers have: AI/agentic security and OT/cyber-physical.** Testing LLM and agent systems overlaps with AI product work; testing access control and alarm systems draws on [IEC 62443](/frameworks/iec-62443.md) and [physical and cyber convergence](/practices/physical-and-cyber-convergence.md). Either sets you apart from a generic web pentester.
4. **Long run (optional): security leadership.** Offensive depth plus a cross-discipline background would make a strong head-of-security or consultancy-lead case later, if you want it.

Do the blue-team labs too — detection, logging and incident response. Understanding how defenders see you (purple teaming) is what separates a good penetration tester from a scanner operator. Learn it to attack better, not to chase SOC roles.

# How to apply it

- Write a one-page target role description for a penetration tester or security consultant, using NICE TKS statements and SFIA 9 skill levels. Revisit it every six months.
- Look at 20 real job ads for "penetration tester", "security consultant" and "red team" (plus a few "application security engineer") in NZ and AU. Tally the skills and certs they mention; let that tally drive the [certification plan](/career/certifications.md).
- Treat the home lab and CTFs as the portfolio: keep write-ups, published tools, and CTF placings. For offensive roles, demonstrated skill beats a wall of certificates. See [hands-on labs and CTFs](/career/hands-on-labs-and-ctfs.md).
- If you work for a product company, ask its security team (and PSIRT, if there is one) whether you can help with authorised testing or vulnerability triage of your own products. Authorised, scoped work on systems your employer owns is the safest route to real experience — see [legal and authorisation](/offensive-security/legal-and-authorisation-anz.md).
- Skills shortages are now more about **skills than headcount**: 95% of respondents to ISC2's 2025 study reported at least one skill gap.[^isc2-wfs-2025] Depth in offensive skill beats a wall of entry-level certs.

# Related

- [Certifications](/career/certifications.md)
- [Skills and knowledge areas](/career/skills-and-knowledge-areas.md)
- [12-month learning plan](/career/learning-plan-12-months.md)
- [ANZ job market](/career/anz-job-market.md)
- [Penetration testing fundamentals](/offensive-security/pentest-fundamentals.md)
- [Building offensive skills and labs](/offensive-security/building-skills-labs.md)

# Open questions

- Will your employer allow authorised, scoped testing of its own products as a route to real offensive experience?
- Exact NICE v2.2.0 work role names should be checked against the component download before using them in a development plan.

[^nice]: NICE Framework, NICCS (components v2.2.0)
[^sfia9-notes]: SFIA 9 release notes
[^sfia9-cyber]: SFIA 9 release notes - cybersecurity
[^isc2-wfs-2025]: ISC2 2025 Cybersecurity Workforce Study announcement
[^talent-nz-2026]: Talent International, highest paying tech jobs NZ 2026
