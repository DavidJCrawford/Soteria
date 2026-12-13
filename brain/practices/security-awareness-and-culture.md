---
type: Practice
title: Security awareness and culture
description: What the evidence says works in security awareness, why click-rate phishing simulations disappoint, how to build a reporting culture and help-desk verification that resists deepfakes, and what ASD and NCSC NZ provide.
tags: [awareness, culture, phishing, human-risk, social-engineering, deepfakes, help-desk]
sources:
  - id: ucsd-phishtrain
    resource: https://sysnet.ucsd.edu/~voelker/pubs/phishtrain-oakland25.pdf
    title: Understanding the Efficacy of Phishing Training in Practice (IEEE S&P 2025)
    author: org:uc-san-diego
    last_modified: "2025-05-01T00:00:00Z"
  - id: eth-phishing
    resource: https://arxiv.org/abs/2112.07498
    title: "Phishing in Organizations: Findings from a Large-Scale and Long-Term Study (IEEE S&P 2022)"
    author: person:daniele-lain
    last_modified: "2021-12-14T00:00:00Z"
  - id: ncsc-uk-phishing
    resource: https://www.ncsc.gov.uk/guidance/phishing
    title: "Phishing attacks: defending your organisation"
    author: org:ncsc-uk
    last_modified: "2024-02-13T00:00:00Z"
  - id: ncsc-nz-awareness
    resource: https://www.ncsc.govt.nz/protect-your-organisation/security-awareness/
    title: Security awareness (NCSC NZ Cyber Security Framework standard)
    author: org:ncsc-nz
    last_modified: "2025-10-30T00:00:00Z"
  - id: ncsc-nz-csw-2026
    resource: https://www.ncsc.govt.nz/news/find-a-scam-before-it-finds-you-cyber-smart-week-2026-raises-awareness-of-good-cyber-security-practices/
    title: "Find a scam before it finds you: Cyber Smart Week 2026"
    author: org:ncsc-nz
    last_modified: "2026-10-01T00:00:00Z"
  - id: own-your-online
    resource: https://www.ncsc.govt.nz/what-we-do/promote-cyber-resilience/own-your-online/
    title: Own Your Online
    author: org:ncsc-nz
  - id: ncsc-nz-helpdesk
    resource: https://www.ncsc.govt.nz/insights-and-research/insights-reports/quarter-two-cyber-security-insights-2025/attack-on-the-helpdesk/
    title: Attack on the helpdesk (Cyber security insights Q2 2025)
    author: org:ncsc-nz
  - id: ncsc-nz-deepfakes
    resource: https://www.ncsc.govt.nz/insights-and-research/insights-reports/quarter-one-cyber-security-insights-2025/insights-deepfakes-seeing-isnt-always-believing/
    title: "Deepfakes: seeing isn't always believing (Cyber security insights Q1 2025)"
    author: org:ncsc-nz
  - id: ncsc-ctr-2026
    resource: https://www.ncsc.govt.nz/insights-and-research/cyber-threat-reports/cyber-threat-report-2026/key-judgements-for-2/
    title: NCSC Cyber Threat Report 2026 - key judgements
    author: org:ncsc-nz
  - id: asd-action-month-2026
    resource: https://www.cyber.gov.au/about-us/view-all-content/news/take-a-second-to-stay-secure-this-cyber-security-action-month
    title: Take a second to stay secure this Cyber Security Action Month (read via search excerpts)
    author: org:asd-acsc
    last_modified: "2026-10-01T00:00:00Z"
  - id: action-month-toolkit
    resource: https://www.nationalcybersecurity.gov.au/sites/default/files/documents/2026-07/Cyber%20Security%20Action%20Month_Stakeholder%20Toolkit.pdf
    title: Cyber Security Action Month 2026 stakeholder toolkit
    author: org:home-affairs
    last_modified: "2026-07-01T00:00:00Z"
  - id: asd-cyber-action-year
    resource: https://www.cyber.gov.au/business-government/cyberactionyear2026
    title: Cyber Action Year 2026 (read via search excerpts)
    author: org:asd-acsc
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-10-10T00:00:00Z"
lesson:
  level: foundation
  time: 30 min
  objectives:
    - Summarise what the UC San Diego and ETH Zurich studies found about phishing training and reporting.
    - Choose behaviour measures such as report rate and time to first report over click rate.
    - Design help-desk and payment verification steps that don't rely on recognising a voice or face.
    - Run phishing simulations that exercise reporting without blaming staff.
  practice:
    - "Agree a pre-arranged verification method (a code word or call-back rule) with your family or close colleagues for urgent money or account requests, and write it down."
    - "Check how each of your own key accounts' support desks would verify you if you rang to reset MFA, and note which rely on details findable online."
    - "Write a one-page no-blame reporting guide for a team you're part of: one place to report, what happens next, and a promise of no blame."
  check:
    - Why should you measure report rate rather than click rate?
    - What controls stop a deepfaked executive from getting a payment made?
    - What did the ETH Zurich study find worked well?
  next: ["/practices/email-security.md", "/practices/identity-and-mfa.md", "/threats/scams-and-bec.md"]
---

# Summary

People are part of every security system, but the evidence is clear that **annual training and click-rate phishing tests do little on their own**. What works is designing systems so that a single click doesn't matter, making it easy and safe to report, giving people the right prompt at the right moment, and verifying high-risk requests out of band.

The goal is a culture where people **report quickly and without fear**, not one where they never make mistakes.

NCSC NZ lists social engineering as a persistent threat in its 2026 key judgements.[^ncsc-ctr-2026]

# What the evidence says

| Study | Scale | Finding |
| --- | --- | --- |
| UC San Diego / UC San Diego Health (IEEE S&P 2025) | 19,500+ employees, 10 simulated campaigns over 8 months, randomised | No significant link between recently completing annual training and failing a phishing test. Embedded training (shown after a click) had only a small effect. Over half of training sessions were closed within 10 seconds. Lure theme mattered more than training.[^ucsd-phishtrain] |
| ETH Zurich (IEEE S&P 2022) | 14,000+ employees, 15 months | Embedded training during simulations did **not** make employees more resilient and had unexpected side effects that could make them more susceptible. A report button worked: crowd-sourced reporting detected new campaigns fast with acceptable load, and employees stayed active.[^eth-phishing] |

Training vendors dispute these conclusions and point to falling click rates over time. The fair reading: **training as commonly deployed is weak; reporting is strong; technical controls must carry the load.**

NCSC UK says the same in its phishing guidance:[^ncsc-uk-phishing]

- Blaming users for clicking doesn't work. Clicks depend on stress, workload and context.
- Expecting people to examine every email in depth is unrealistic.
- Punishing people over simulated phishing starts to look like entrapment; check with HR first.
- Measure how many people **report**, not just how many click.

# What good looks like in 2026

- **Technical controls first**: phishing-resistant MFA, email filtering, link and attachment sandboxing, application control. One click should not lead to compromise. See [Email security](/practices/email-security.md) and [Identity and MFA](/practices/identity-and-mfa.md).
- **One-click reporting** in the mail client and chat tools, with a fast, friendly response ("thanks, that was real, you stopped it").
- **No-blame stance** written down and visibly backed by leadership, including for people who clicked and then reported.
- **Just-in-time nudges**: external-sender banners, warnings on first-time senders, prompts when someone tries to change bank details or approve an unusual payment.
- **Role-based training** for high-risk roles: finance, help desk, executives and their assistants, admins, developers.
- **Verification procedures** for money, credentials and access changes that do not rely on recognising a voice or face.
- **Security champions** in each team, with time allocated and a real channel to the security team.
- **Board and leadership engagement**: leaders take the same training, talk about near misses, and get reporting on behaviour, not just compliance percentages.

# How to do it

## Measure behaviour, not clicks

| Instead of | Measure |
| --- | --- |
| Phishing click rate | Report rate, and time from first delivery to first report |
| Training completion % | Help-desk verification failures; real incidents caught by staff reports |
| Number of modules | MFA and password manager adoption; time to report a lost device |
| Annual survey | Whether people say they would report a mistake (and whether they do) |

## If you run phishing simulations

- Use them to **exercise the report button** and the response team, not to catch people out.
- Don't publish leaderboards of clickers, punish, or tie results to performance reviews.
- Avoid lures that destroy trust (fake bonuses, fake pandemic or redundancy notices).
- Tell staff the programme exists and why. Get HR and union agreement where relevant.
- Track report rate and speed over time. Expect click rate to bounce around with lure theme.

## Make reporting easy and safe

- One button, in every client (desktop, mobile, web).
- Feedback within minutes, automated where possible.
- A clear "I think I made a mistake" route with a promise of no blame.
- Share stories of good reports at team meetings.

## Defend against deepfakes and help-desk attacks

Voice and video can now be faked convincingly. In 2024 a Hong Kong finance worker transferred US$25 million after a video call with a deepfaked CFO.[^ncsc-nz-deepfakes] Groups like Scattered Spider phone help desks, pose as staff and get MFA reset or password changed, and this has been seen against NZ organisations.[^ncsc-nz-helpdesk]

| Control | Detail |
| --- | --- |
| Help-desk verification | Define criteria before resetting passwords or MFA: call back on a number from the HR system, manager approval, video check against ID, or in-person. Define what happens when a caller can't verify.[^ncsc-nz-helpdesk] |
| Lock down MFA changes | Tight policy for re-registering or downgrading MFA (e.g. to SMS). Alert on MFA changes.[^ncsc-nz-helpdesk] |
| Payment verification | Any change to bank details or urgent payment request is confirmed by calling a known number, never the one in the message.[^ncsc-nz-deepfakes] |
| Pre-agreed checks | For executives: an offline verification method agreed in advance.[^ncsc-nz-deepfakes] |
| Train the targets | Help-desk and call-centre staff trained on the process several times a year.[^ncsc-nz-helpdesk] |
| Reduce exposure | Limit public audio and video of executives where practical; restrict social media detail about org structure.[^ncsc-nz-deepfakes] |

## Security champions

- Volunteers, not conscripts. Give them time (say 10%) and recognition.
- Give them early information, a direct line to security, and small decisions to make.
- Use them to adapt messages to their team's work (engineering champions talk about secrets in repos; sales champions talk about fake invoices).

## Leadership and board

- Brief the board on the top human-risk scenarios (payment fraud, help-desk takeover, insider data loss) and what controls exist.
- Run a tabletop with executives that includes a deepfake call.
- Report report-rates and incident near misses, not just training completion.

# Common failure modes

- Annual compliance module as the whole programme.
- "Gotcha" simulations that make staff afraid to report.
- Measuring success by a falling click rate on easier lures.
- Generic content that ignores what people actually do in their job.
- Leaders exempt from training or MFA.
- Help-desk scripts that rely on knowledge questions an attacker can find on LinkedIn.
- No feedback to reporters, so reporting dies off.

# What ASD recommends

- October's campaign was renamed **Cyber Security Action Month** for 2026, with the theme "Take a second. Stay secure." The message is to pause and check before acting, for example before clicking a link or answering an unexpected request.[^asd-action-month-2026][^action-month-toolkit] Home Affairs hosts the campaign resources (posters, social tiles) at nationalcybersecurity.gov.au.[^action-month-toolkit]
- ASD also badged 2026 its first **Cyber Action Year**, with a priority action for organisations each month.[^asd-cyber-action-year]
- The [Essential Eight](/australia/essential-eight.md) puts technical controls (MFA, application control, macro settings) ahead of user behaviour, which fits the evidence above.

cyber.gov.au timed out during research, so these details come from search excerpts of ASD's pages and the Home Affairs toolkit.

# What NCSC NZ recommends

- **Security awareness standard** (part of NCSC NZ's Cyber Security Framework): onboarding and ongoing training for all staff, role-based training for specialised roles, acceptable use policies, visible management support, and channels for staff to report risks and suspected compromises. The minimum expected maturity is CS-CMM 2; at CS-CMM 4, organisations test whether training is effective and report results.[^ncsc-nz-awareness] It does not take a position on phishing simulations.
- **Own Your Online**: NCSC NZ's public awareness brand and website for individuals and small businesses.[^own-your-online]
- **Cyber Smart Week 2026** ran 5–11 October 2026 with the theme "find a scam before it finds you". Key messages: people are the strongest line of defence when they recognise suspicious activity; do the basics (backups, MFA, an incident plan); and act now rather than wait for someone else's breach. Organisations can register for free resources.[^ncsc-nz-csw-2026]
- **Help-desk and deepfake advisories** (2025 insights reports), summarised above.[^ncsc-nz-helpdesk][^ncsc-nz-deepfakes]

# What a pen tester checks

Social engineering tests people, so they need especially careful authorisation: named sponsor, HR and legal sign-off, agreed pretexts, no targeting of individuals' private lives, and a plan for how results are reported without naming and shaming. See [Legal and authorisation](/offensive-security/legal-and-authorisation-anz.md).

- **Phishing:** report rate and time to first report matter more than click rate. Did the security team act on the first report?
- **Help-desk (vishing):** can a caller with OSINT-level knowledge get a password or MFA reset? Does the help desk follow its own verification procedure, and is the failed attempt logged and escalated? See [Reconnaissance and OSINT](/offensive-security/reconnaissance-and-osint.md).
- **Payment-change pretexts:** with finance's sponsor aware, does a bank-detail change request trigger the call-back control?
- **Physical pretexting and tailgating** belong in a separate, explicitly authorised physical engagement.

# Relevance to physical security products

Any vendor's support desk that serves customers and partners is a target: talking support into resetting a partner account or issuing a licence can affect a customer's security, so the help-desk verification controls above apply to customer support as much as internal IT.

# Related

- [Email security](/practices/email-security.md)
- [Identity and MFA](/practices/identity-and-mfa.md)
- [Incident response](/practices/incident-response.md)
- [Third-party risk](/practices/third-party-risk.md)
- [AI security](/practices/ai-security.md)
- [Lessons from ANZ incidents](/threats/lessons-from-anz-incidents.md)
- [NCSC critical controls](/new-zealand/ncsc-critical-controls.md)
- [Essential Eight](/australia/essential-eight.md)

# Open questions

- ASD's current guidance on help-desk identity verification (cyber.gov.au timed out).
- Is there ANZ-specific research on phishing simulation effectiveness, or only US and European studies?
- How should verification change when video calls can be faked in real time? Is there emerging guidance on cryptographic caller verification?

[^ucsd-phishtrain]: Understanding the Efficacy of Phishing Training in Practice
[^eth-phishing]: Phishing in Organizations: Findings from a Large-Scale and Long-Term Study
[^ncsc-uk-phishing]: NCSC UK - Phishing attacks: defending your organisation
[^ncsc-nz-awareness]: NCSC NZ - Security awareness
[^ncsc-nz-csw-2026]: NCSC NZ - Cyber Smart Week 2026
[^own-your-online]: NCSC NZ - Own Your Online
[^ncsc-nz-helpdesk]: NCSC NZ - Attack on the helpdesk
[^ncsc-nz-deepfakes]: NCSC NZ - Deepfakes: seeing isn't always believing
[^ncsc-ctr-2026]: NCSC Cyber Threat Report 2026 - key judgements
[^asd-action-month-2026]: ASD, Take a second to stay secure this Cyber Security Action Month (1 October 2026)
[^action-month-toolkit]: Home Affairs, Cyber Security Action Month stakeholder toolkit (2026)
[^asd-cyber-action-year]: ASD, Cyber Action Year 2026
