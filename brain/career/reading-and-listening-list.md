---
type: Resource List
title: Reading and listening list
description: Prioritised books, podcasts, newsletters, blogs and video channels for building cyber security depth, weighted toward product security, architecture and ANZ context.
tags: [career, books, podcasts, newsletters, learning]
sources:
  - id: riskybiz
    resource: https://risky.biz/
    title: Risky Business
    author: org:risky-business-media
  - id: darknet
    resource: https://darknetdiaries.com/
    title: Darknet Diaries
    author: person:jack-rhysider
  - id: portswigger
    resource: https://portswigger.net/web-security
    title: PortSwigger Web Security Academy
    author: org:portswigger
  - id: ownyouronline
    resource: https://www.ownyouronline.govt.nz/personal/
    title: Own Your Online
    author: org:ncsc-nz
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-10-10T00:00:00Z"
lesson:
  level: foundation
  time: 30 min
  objectives:
    - Apply the 70/20/10 split between books and structured material, podcasts and newsletters, and social media.
    - Choose the P1 podcasts, newsletters and books for a product security and AI security path.
    - Turn a news story into a product question about exposure for access control, IoT or AI.
  practice:
    - Set up the stack once (Risky Business and Darknet Diaries, tl;dr sec and Risky Business News, NCSC NZ and ASD alerts) and log what you consume for two weeks against the 70/20/10 split.
    - Read the threat modelling chapters of Adam Shostack's Threat Modeling, or the access control chapter of Ross Anderson's Security Engineering, and write a half-page note on it.
    - Pick one recent NCSC NZ or ASD advisory and write a short note answering "would products I work on or use be exposed?".
  check:
    - Why does the note warn that news alone doesn't build depth?
    - What does the note recommend instead of The Web Application Hacker's Handbook, and why?
    - Which newsletter is described as closest to an AppSec, cloud and AI security target role?
  next: ["/career/learning-plan-12-months.md", "/practices/threat-modelling.md", "/threats/lessons-from-anz-incidents.md"]
---

# Summary

Too much security content is news. News keeps you current but doesn't build depth. Use this split: **70% books and structured material, 20% podcasts and newsletters, 10% social media**. Priorities are marked P1 (start now), P2 (this year), P3 (when relevant).

Only Risky Business and Darknet Diaries were re-checked online for this note. The rest are long-established titles listed from general knowledge; check for newer editions before buying.

# Podcasts

| P | Show | Why | Notes |
| --- | --- | --- | --- |
| P1 | **Risky Business** (Australian) | The best weekly security news show in the world, made in Australia. Hosts Patrick Gray and James Wilson[^riskybiz] | The wider Risky Business stable also has *Risky Bulletin* (three short news bulletins a week), *Between Two Nerds* (The Grugq and Tom Uren), *Seriously Risky Business* (policy and intelligence), *Risky Business Features* and the documentary series *How the World Got Owned*[^riskybiz] |
| P1 | **Darknet Diaries** | Story-driven episodes about real hacks, breaches and the people involved; great for building intuition about attacker behaviour | Still active: episode 180 was released 6 October 2026[^darknet] |
| P2 | **Security Now** (Steve Gibson) | Deep weekly explanations of how specific attacks and protocols work | Long; use for depth on crypto and protocols |
| P2 | **SANS Internet Stormcast** | 5-10 minutes daily on what's being exploited | Good commute habit |
| P2 | **Smashing Security** | Lighter weekly news and scams | Good for family-relevant scam awareness |
| P3 | **Click Here** (Recorded Future News) and **Unsupervised Learning** (Daniel Miessler) | Nation-state context; AI plus security thinking | |

# Newsletters

| P | Newsletter | Why |
| --- | --- | --- |
| P1 | **Risky Business News** (Catalin Cimpanu, 3x weekly) and **Seriously Risky Business** (Tom Uren, weekly)[^riskybiz] | High-signal news and policy, with ANZ awareness |
| P1 | **tl;dr sec** (Clint Gibler) | The best newsletter for AppSec, cloud security and AI security tooling - closest to an offensive/product-security target role |
| P2 | **SANS NewsBites** | Twice-weekly summary with expert commentary |
| P2 | **Simon Willison's blog / newsletter** | The clearest ongoing writing on prompt injection and LLM security |
| P2 | **NCSC NZ and ASD's ACSC advisories** | Subscribe to alerts so you see what's hitting NZ and AU first. See [NCSC NZ](/new-zealand/ncsc-nz.md) |
| P3 | **CISA Known Exploited Vulnerabilities** feed | Shows what attackers actually use, not just what exists |

# Books

## Foundations (P1)

- **Security Engineering, 3rd ed.** - Ross Anderson. The classic. Covers economics, psychology, crypto, access control, physical security, and specific industries. Its chapters on physical protection and access control are directly relevant to physical-security and access-control products. Read selectively; it's long. Free chapters are online.
- **Threat Modeling: Designing for Security** - Adam Shostack. The standard text on threat modelling; pair with Shostack's shorter *Threats: What Every Engineer Should Learn from Star Wars*. See [threat modelling](/practices/threat-modelling.md).
- **The CISSP official study guide** (Sybex) or **Destination CISSP** - only once committed to the exam.

## Product security and AppSec (P1-P2)

- **Alice and Bob Learn Application Security** - Tanya Janca. Readable introduction to secure SDLC.
- **The Web Application Hacker's Handbook** is dated; use the [PortSwigger Web Security Academy](https://portswigger.net/web-security) instead, which is free and kept current.[^portswigger]
- **Building Secure and Reliable Systems** - Google (free online). How security and reliability interact in large systems; strong on design reviews.
- **Practical IoT Hacking** - Chantzis et al. Hardware, firmware, RF and IoT protocols. Very relevant to readers, controllers and IP-connected devices.
- **The Hardware Hacking Handbook** - van Woudenberg and O'Flynn. Side channels and fault injection.

## Architecture and engineering (P2)

- **Serious Cryptography, 2nd ed.** - Jean-Philippe Aumasson. Modern crypto without heavy maths.
- **Zero Trust Networks, 2nd ed.** - Gilman, Barth et al.
- **Container Security** - Liz Rice. Good grounding for cloud product work.

## Operations, IR and leadership (P2-P3)

- **The Cuckoo's Egg** - Cliff Stoll. The original investigation story; still the best way to understand IR mindset.
- **Sandworm** - Andy Greenberg. Nation-state attacks on OT and power grids; essential context for cyber-physical work.
- **This Is How They Tell Me the World Ends** - Nicole Perlroth. The zero-day market.
- **Countdown to Zero Day** - Kim Zetter. Stuxnet; the canonical OT attack.
- **The Phoenix Project** - for those who've never lived DevOps; skip it if you already work in software delivery.
- **CISO Desk Reference Guide** or **The Cyber Elephant in the Boardroom** - pick one when moving toward leadership.

## AI security (P1 for this path)

- **OWASP Top 10 for LLM Applications** and the **OWASP GenAI Security Project** material. See [OWASP](/frameworks/owasp.md) and [AI security](/practices/ai-security.md).
- **MITRE ATLAS** - adversarial ML tactics and techniques, structured like ATT&CK.
- NIST AI 100-2 (adversarial ML taxonomy).

# Blogs and research worth following

- **Project Zero** (Google), **Trail of Bits**, **NCC Group research**, **watchTowr Labs** - deep technical vulnerability research.
- **Krebs on Security** - cybercrime investigations.
- **Troy Hunt** (Australian; Have I Been Pwned) - breaches, passwords, passkeys; strong ANZ relevance.
- **Dragos** and **Claroty Team82** - OT and building-system vulnerability research.
- **Vendor PSIRT advisories** from peers in physical security - learn how others handle disclosure.

# Video

- **Conference talk archives**: Kawaiicon/Kiwicon, BSides Canberra, CHCon and Black Hat / DEF CON YouTube channels.
- **John Hammond**, **IppSec** (Hack The Box walkthroughs) and **LiveOverflow** for hands-on technique.
- **Professor Messer** - free Security+ course videos.

# How to apply it

- Set up the stack once: Risky Business plus Darknet Diaries in the podcast app; tl;dr sec plus Risky Business News in email; NCSC NZ and ASD alerts.
- **One book a month**, alternating foundations and specialist. Write a half-page note for each into this bundle.
- Treat news as a prompt: when a story touches access control, IoT, or AI, ask "would the products I work on or use be exposed?" and take it to the right person at your organisation.
- For family-facing material, use [Own Your Online](https://www.ownyouronline.govt.nz/personal/).[^ownyouronline] See [personal cyber hygiene](/career/personal-cyber-hygiene.md).

# Related

- [12-month learning plan](/career/learning-plan-12-months.md)
- [Skills and knowledge areas](/career/skills-and-knowledge-areas.md)
- [Lessons from ANZ incidents](/threats/lessons-from-anz-incidents.md)

[^riskybiz]: Risky Business site
[^darknet]: Darknet Diaries site
[^portswigger]: PortSwigger Web Security Academy
[^ownyouronline]: Own Your Online (NCSC NZ)
