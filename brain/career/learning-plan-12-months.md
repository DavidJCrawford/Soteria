---
type: Learning Plan
title: 12-month offensive-security learning plan
description: A month-by-month plan from November 2026 to October 2027 that builds practical penetration-testing skill and digital-security depth, earns a hands-on cert, and ships a first version of an authorised agentic pen-testing tool.
tags: [career, learning-plan, pentest, offensive-security, agentic-tool, portfolio]
sources:
  - id: ejpt-ine
    resource: https://ine.com/security/certifications/ejpt-certification/
    title: eJPT certification (INE)
    author: org:ine
  - id: ejpt-thirdparty
    resource: https://hackerdna.com/blog/ejpt-certification
    title: eJPT Certification 2026 - cost and format (third-party; voucher price)
    author: org:hackerdna
  - id: htb-cpts
    resource: https://help.hackthebox.com/en/articles/12741732-academy-certifications
    title: HTB Academy Certifications (exam deadlines, report, retakes)
    author: org:hack-the-box
  - id: htb-subs
    resource: https://help.hackthebox.com/en/articles/13677074-academy-subscriptions
    title: HTB Academy Subscriptions (voucher prices)
    author: org:hack-the-box
  - id: htb-pricing-2026
    resource: https://www.hackthebox.com/blog/new-academy-pricing
    title: Pricing changes on HTB Academy (effective 12 October 2026)
    author: org:hack-the-box
    last_modified: "2026-09-03T00:00:00Z"
  - id: offsec-pricing
    resource: https://www.offsec.com/pricing/
    title: OffSec pricing (OSCP/PEN-200)
    author: org:offsec
  - id: portswigger
    resource: https://portswigger.net/web-security
    title: PortSwigger Web Security Academy
    author: org:portswigger
  - id: ductf
    resource: https://downunderctf.com/
    title: DownUnderCTF (duc.tf redirects here)
    author: org:downunderctf
  - id: ductf-ctftime-2026
    resource: https://ctftime.org/event/3112/
    title: CTFtime - DownUnderCTF 2026 - CANCELLED
    author: org:ctftime
  - id: bsidescbr
    resource: https://www.bsidescbr.com.au/
    title: BSides Canberra
    author: org:bsides-canberra
  - id: owaspnz-2026
    resource: https://events.humanitix.com/owaspnz2026
    title: Main Conference - OWASP New Zealand Day 2026 (Humanitix)
    author: org:appsec-new-zealand
  - id: kawaiicon
    resource: https://kawaiicon.org/
    title: Kawaiicon
    author: org:kawaiicon
  - id: chcon
    resource: https://2026.chcon.nz/
    title: CHCon 2026
    author: org:chcon
  - id: nzcsc
    resource: https://cybersecuritychallenge.org.nz/
    title: New Zealand Cyber Security Challenge
    author: org:university-of-waikato
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: draft
stale_after: "2027-04-10T00:00:00Z"
lesson:
  level: foundation
  time: 30 min
  objectives:
    - Describe the three parallel tracks (practical skill, digital-security depth, agentic tool plus community) and how they reinforce each other.
    - Lay out the month-by-month skill focus and build step from November 2026 to October 2027.
    - Name the milestones and dates for the eJPT, the CPTS or OSCP choice, and tool v1.0.
    - State the guardrails that keep the agentic tool on authorised, scoped targets.
  practice:
    - Score yourself on the skills map for Month 0 and save the scores for the October 2027 re-score.
    - Write the one-page design brief for the agent covering scope, authorisation model, target lab and the recon stage.
    - Write a one-page comparison of HTB CPTS and OSCP for the May 2027 decision, using the costs and exam rules in the note.
  check:
    - Why does the plan have you do each testing stage by hand before automating it?
    - How many hours a week does the plan assume, and how are they split?
    - What must happen before the agent takes a destructive or out-of-scope action?
  next: ["/offensive-security/agentic-pentest-agent.md", "/career/skills-and-knowledge-areas.md", "/offensive-security/legal-and-authorisation-anz.md"]
---

# Summary

Goal by October 2027: **a hands-on pen-testing cert earned (eJPT early, then on the CPTS/OSCP track), real digital-security depth across web, network, Active Directory and cloud, a shipped v1 of an authorised agentic pen-testing tool, a public portfolio (CTF write-ups, lab reports, the tool on GitHub), and one conference talk given.**

The plan is deliberately offensive-first: the fastest way to build the tool well is to be able to do the testing by hand first, so hands-on skill and the build reinforce each other. It targets digital security (networks, web, identity, cloud, AI systems); cyber-physical security is a later strand, not the focus.

Status is `draft` because it is a plan for each learner to adjust, not a fact sheet. The facts it relies on (prices, dates, links) were checked on 10 October 2026.

## Assumptions

- **~10 hours a week** on average: about 6 hours hands-on labs/exam prep, 2 hours building the tool, 1 hour reading/theory, 1 hour writing up. Ramp to 12-15 hours in the lab block before a practical exam.
- The tool is built **only against authorised, scoped targets** - your own labs (HTB, home lab, deliberately vulnerable VMs). See [offensive-security scope and authorisation](/offensive-security/legal-and-authorisation-anz.md).
- Budget: an HTB Academy subscription (Silver Monthly is US$30/mo from 12 Oct 2026, up from US$18; Silver Annual US$550/yr, up from US$490, and includes one CPTS voucher a year)[^htb-pricing-2026][^htb-subs]; an eJPT voucher (INE shows no standalone price; third-party guides cite US$249, and vouchers expire 180 days after purchase)[^ejpt-thirdparty][^ejpt-ine]; later an OSCP bundle (US$1,749 with 90 days of lab, or Learn One US$2,749/yr)[^offsec-pricing] or a CPTS voucher (US$210)[^htb-subs]; ~NZ$1,000 home-lab hardware (estimate); conference tickets. If you are employed, ask whether your employer will fund exams and training as professional development.
- **Timing note:** HTB's Silver Annual price rises on 12 October 2026. If the CPTS route is likely, buying the annual plan before then saves US$60 and bundles the voucher.[^htb-pricing-2026]

## Three tracks run in parallel

1. **Practical pen-testing skill** - structured labs (HTB Academy, TryHackMe, PortSwigger[^portswigger]), working toward a hands-on cert. See [building skills in labs](/offensive-security/building-skills-labs.md).
2. **Digital-security depth** - networking, Linux/Windows internals, web/app security, Active Directory, cloud, and AI-system security, deep enough to find and explain bugs.
3. **Build the agentic pen-testing tool, plus community** - iterate the agent against your own labs, publish write-ups, play CTFs. See [agentic pen-testing agent](/offensive-security/agentic-pentest-agent.md).

# Month by month

Each month has a **skill focus** (labs + theory) and a **build step** (the agentic tool). The tool grows as your own understanding does: you automate a stage only once you can do it by hand.

## Month 0 - late October 2026 (set-up)

- Score yourself on the [skills map](/career/skills-and-knowledge-areas.md). Save the scores.
- Set up the [reading and listening stack](/career/reading-and-listening-list.md) and accounts: HTB Academy, TryHackMe, PortSwigger, a GitHub repo for the tool.
- Attend **Kawaiicon**, 30-31 Oct, Wellington.[^kawaiicon]
- Do the [personal cyber hygiene](/career/personal-cyber-hygiene.md) checklist. Practise what you preach first.
- Build: write the one-page design brief for the agent - scope, authorisation model, target lab, and the first pipeline stage (recon). See [agentic pen-testing agent](/offensive-security/agentic-pentest-agent.md).

## Month 1 - November 2026: networking, Linux and recon

- Skill: TCP/IP, DNS, TLS, routing/segmentation; Linux CLI fluency. OverTheWire Bandit (finish it); TryHackMe "Pre Security" + "Jr Penetration Tester" networking rooms; set up Kali/Parrot.
- Event: **CHCon**, 18-20 Nov, Christchurch (training 18th, talks 19-20).[^chcon]
- Build: **v0.1 - recon.** Agent runs scoped host discovery + port/service scanning (nmap wrapper) and summarises findings. Log every prompt/tool call for later evaluation.
- Output: write-up 1 - a TryHackMe/HTB easy box, full methodology.

## Month 2 - December 2026: enumeration and first exploits

- Skill: service enumeration, common web/service misconfigs, basic exploitation. Start the **HTB Academy Penetration Tester path**; TryHackMe "Offensive Pentesting".
- Build: **v0.2 - enumeration + suggestion.** Agent enumerates discovered services and proposes candidate attack paths (human approves each). Add a guardrail so it refuses out-of-scope targets.
- Output: 2 more box write-ups; note where the agent helped vs hallucinated.

## Month 3 - January 2027: web application security (PortSwigger)

- Skill: OWASP Top 10 hands-on - SQLi, auth, access control, SSRF. Work the **PortSwigger Web Security Academy** systematically.[^portswigger] See [OWASP](/frameworks/owasp.md).
- Build: **v0.3 - web testing module.** Agent drives a web proxy (Burp/ZAP API or requests) to test for a couple of bug classes it can verify safely in your lab.
- Target: buy the **eJPT** voucher and plan to sit it in late Feb. Vouchers expire 180 days after purchase, so don't buy too early.[^ejpt-ine]

## Month 4 - February 2027: eJPT and consolidation

- Skill: eJPT prep across host/network/web; sit the **eJPT** (hands-on, auto-graded).[^ejpt-ine]
- Build: **v0.4 - reporting.** Agent drafts a findings report (title, severity, evidence, remediation) from its logs. Reporting is the core of real pen testing - make the tool good at it early.
- Output: eJPT reflection write-up; publish the tool repo (README, scope/authorisation notice, demo against one lab box).

## Month 5 - March 2027: Active Directory and Windows

- Skill: Windows internals, AD attacks (Kerberos, lateral movement, BloodHound), privilege escalation. HTB Academy AD modules; TryHackMe AD rooms; GOAD or a home-lab AD.
- Build: **v0.5 - AD-aware recon.** Agent ingests BloodHound-style data and suggests attack paths (human-in-the-loop). Add regression tests against a fixed lab so you can tell when a change makes the agent worse.
- Output: AD attack-chain write-up.

## Month 6 - April 2027: AI/LLM security and the tool as a target

- Skill: OWASP LLM Top 10, MITRE ATLAS, prompt injection, agent tool-use risks. PortSwigger web-LLM labs. See [AI security](/practices/ai-security.md).
- Build: **v0.6 - harden the agent.** Threat-model your own tool: prompt injection from target output, scope-escape, destructive actions. Add approval gates and an audit log. This dogfooding is a strong talk.
- Output: **portfolio piece** - "Prompt-injecting your own pentest agent: what target output can make an LLM do". Submit a talk to OWASP NZ or SecTalks.

## Month 7 - May 2027: choose and start the main cert track

- Decide: **HTB CPTS** (cheaper, report-heavy, browser-based; you must finish 100% of the Penetration Tester path before sitting it, and the exam gives 10 days to attack and upload the report)[^htb-cpts] *or* **OSCP** (the name NZ/AU employers ask for; bigger lab block).[^offsec-pricing] Either way, start the course/path now.
- Skill: grind the chosen path's boxes; focus on weak areas from the eJPT.
- Build: **v0.7 - pipeline glue.** Chain recon → enum → suggest → report into one supervised run against a lab network; measure how much of a box the agent gets unaided.

## Month 8 - June 2027: cert lab block

- Skill: 12-15 hours/week. Simulated exams/boxes; practise the full attack-and-report workflow under time pressure.
- Build: freeze features; only bug-fix the tool so it's stable for demos.
- Event: check whether **DownUnderCTF** is back in 2027. It usually runs mid-July, but the 2026 edition was cancelled.[^ductf-ctftime-2026][^ductf] If it isn't running, pick another online CTF from CTFtime for July.

## Month 9 - July 2027: sit the cert, play a CTF

- Skill: sit **CPTS or OSCP**. Rest week after.
- Event: play **DownUnderCTF** (if it runs) or another online CTF, solo or with a team.[^ductf]
- Build: **v0.8** - apply one lesson from the exam (a stage you had to do by hand) back into the agent.
- Output: CTF write-up(s).

## Month 10 - August 2027: cloud and API attacks

- Skill: cloud pen testing (AWS/Azure IAM, metadata, misconfig), API security, container basics. HTB Academy cloud/API modules.
- Build: **v0.9 - cloud recon module** (read-only enumeration of a lab cloud account you own).
- Output: cloud misconfig write-up.

## Month 11 - September 2027: tool v1 and architecture of the agent

- Build: **v1.0** - ship a documented first version: clear scope/authorisation enforcement, recon→report pipeline, evaluation harness, demo video. Write up the design and limits honestly.
- Event: **BSides Canberra** (ran 24-26 Sep in 2026; 2027 dates not yet announced)[^bsidescbr] - consider pitching a talk. **OWASP New Zealand Day** also falls around early September (3-4 Sep in 2026, Auckland).[^owaspnz-2026]
- Output: **portfolio piece** - "Building an authorised agentic pen-testing tool: what worked, what didn't".

## Month 12 - October 2027: consolidate and show

- Enter **NZCSC** with a team (the 2026 event was held 9-10 Oct; 2027 dates not yet announced).[^nzcsc]
- Give the talk (meetup or conference) on the agent or a pen-test technique.
- Re-score the skills map; compare with month 0.
- Write the year-two plan: OSCP (if you did CPTS) or OSWE/OSEP, deeper tool autonomy, and whether to formalise an offensive-security role.

# Milestones and checks

| By | Milestone |
| --- | --- |
| Dec 2026 | Agent v0.2 doing scoped recon + enumeration; first box write-ups public |
| Feb 2027 | **eJPT passed**; tool repo public with reporting |
| Apr 2027 | Agent hardened against prompt injection; talk submitted |
| Jul 2027 | **CPTS or OSCP passed**; a CTF played (DownUnderCTF if it returns) |
| Sep 2027 | **Tool v1.0 shipped** and documented |
| Oct 2027 | Talk given; NZCSC entered; portfolio (write-ups + CTF + tool) public |

Quarterly check-in: what did I finish, what did I skip, is the tool still in scope and safe? Adjust the next quarter, not the whole plan.

# Guardrails (non-negotiable)

- The agent only ever runs against targets you own or are explicitly authorised to test, with scope enforced in code. See [authorisation and law](/offensive-security/legal-and-authorisation-anz.md).
- Keep employer work and this personal project separate; don't point the tool at any employer or customer system without written authorisation.
- Log everything; a destructive or out-of-scope action must require explicit human approval.

# Related

- [Agentic pen-testing agent](/offensive-security/agentic-pentest-agent.md)
- [Building offensive skills in labs](/offensive-security/building-skills-labs.md)
- [Certifications](/career/certifications.md)
- [Hands-on labs and CTFs](/career/hands-on-labs-and-ctfs.md)
- [ANZ community and events](/career/anz-community-and-events.md)
- [Cyber career paths](/career/cyber-career-paths.md)

# Open questions

- **Awaiting:** whether DownUnderCTF returns in 2027 after the 2026 cancellation, and its dates (re-check by April 2027).[^ductf-ctftime-2026]
- **Awaiting:** 2027 dates for BSides Canberra, OWASP New Zealand Day and NZCSC.
- For the learner: the CPTS-vs-OSCP choice in May 2027, and whether to buy the HTB annual plan before the 12 October 2026 price rise.

[^ejpt-ine]: INE eJPT certification page
[^htb-cpts]: Hack The Box help, Academy certifications
[^htb-subs]: Hack The Box help, Academy subscriptions (voucher prices)
[^htb-pricing-2026]: Hack The Box blog, Academy pricing changes from 12 October 2026
[^ejpt-thirdparty]: HackerDNA, eJPT certification 2026 (third-party price)
[^offsec-pricing]: OffSec pricing page
[^portswigger]: PortSwigger Web Security Academy
[^ductf]: DownUnderCTF official site
[^ductf-ctftime-2026]: CTFtime, DownUnderCTF 2026 event page (marked cancelled)
[^bsidescbr]: BSides Canberra site
[^owaspnz-2026]: Humanitix, OWASP New Zealand Day 2026
[^kawaiicon]: Kawaiicon official site
[^chcon]: CHCon 2026 site
[^nzcsc]: NZ Cyber Security Challenge site
