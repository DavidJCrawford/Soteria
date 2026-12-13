---
type: Resource List
title: Hands-on labs and CTFs
description: Online training platforms, wargames, ANZ capture-the-flag competitions and home-lab ideas, prioritised for someone heading into product security and architecture.
tags: [career, labs, ctf, hands-on, home-lab]
sources:
  - id: portswigger
    resource: https://portswigger.net/web-security
    title: PortSwigger Web Security Academy
    author: org:portswigger
  - id: thm-pricing
    resource: https://tryhackme.com/pricing
    title: TryHackMe pricing
    author: org:tryhackme
  - id: otw
    resource: https://overthewire.org/wargames/
    title: OverTheWire wargames
    author: org:overthewire
  - id: btlo
    resource: https://blueteamlabs.online/
    title: Blue Team Labs Online
    author: org:centri
  - id: cyberdefenders
    resource: https://cyberdefenders.org/
    title: CyberDefenders
    author: org:cyberdefenders
  - id: ductf
    resource: https://downunderctf.com/
    title: DownUnderCTF
    author: org:downunderctf
  - id: nzcsc
    resource: https://cybersecuritychallenge.org.nz/
    title: New Zealand Cyber Security Challenge
    author: org:university-of-waikato
  - id: bsidescbr
    resource: https://www.bsidescbr.com.au/
    title: BSides Canberra
    author: org:bsides-canberra
  - id: sectalks
    resource: https://www.sectalks.org/
    title: SecTalks
    author: org:sectalks
  - id: offsec-pricing
    resource: https://www.offsec.com/pricing/
    title: OffSec pricing
    author: org:offsec
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-10-10T00:00:00Z"
lesson:
  level: foundation
  time: 60 min
  objectives:
    - Choose the right training platform for a skill (web, Linux, blue team, cloud, AI) and explain the priority order for a product security path.
    - Plan a home lab in the six build stages, kept on an isolated VLAN or separate switch.
    - Write a lab write-up that covers the vulnerability, root cause, prevention by a product team and detection by a SOC.
    - State the legal limits on testing in NZ and Australia and what counts as authorised.
  practice:
    - Complete one PortSwigger Web Security Academy topic, including its labs, and write it up using the four-part format.
    - Finish OverTheWire Bandit and record the Linux commands you learned at each level.
    - Try the Gandalf by Lakera prompt-injection levels or the PortSwigger web LLM labs, and note which defences stopped you.
  check:
    - Which platform is priority 1 on this path, and why?
    - Which NZ and Australian laws make unauthorised access an offence?
    - What happened to the Cyber Security Challenge Australia, and what does the note suggest instead?
  next: ["/offensive-security/building-skills-labs.md", "/career/learning-plan-12-months.md", "/frameworks/owasp.md"]
---

# Summary

Reading makes you knowledgeable; labs make you competent. Aim for at least **one third of study time hands-on**. On this path, the priority order is: web/API security (PortSwigger) for product security depth, Linux and networking fundamentals (OverTheWire, TryHackMe), a home lab built around real access-control-style kit, then some blue-team work so you understand what a SOC needs from the products and systems it monitors.

# Platforms

| Platform | What it is | Cost | Best for | Priority on this path |
| --- | --- | --- | --- | --- |
| **PortSwigger Web Security Academy** | Free web security course from the makers of Burp Suite; 31 topics with interactive labs, including web LLM attacks and API testing[^portswigger] | Free | AppSec and API depth; leads to Burp Suite Certified Practitioner | **1** |
| **TryHackMe** | Guided browser-based rooms and learning paths, beginner friendly | Free tier (free rooms, 1 hr/day AttackBox); Premium and MAX tiers priced in euros, around €7-18/month on annual billing[^thm-pricing] | Structured fundamentals: networking, Linux, web, SOC Level 1, cloud | **2** |
| **OverTheWire** | Free SSH-based wargames | Free | Start with Bandit (Linux basics), then Natas (web), Krypton (crypto) or Leviathan (reversing); Narnia onwards for binary exploitation[^otw] | **2** |
| **Hack The Box** (Labs and Academy) | Realistic vulnerable machines and Pro Labs; Academy modules with certs like CPTS | Free tier plus paid subscriptions (pricing not confirmed) | Offensive depth once fundamentals are solid | 4 |
| **Blue Team Labs Online** | Gamified defensive investigations: IR, forensics, threat hunting, reverse engineering | Challenges free; PRO £15/month or £144/year for 274 investigation labs[^btlo] | Seeing attacks from the defender's side | 3 |
| **CyberDefenders** | Blue-team cyber range built from real incidents; CCD certification (48-hour practical exam)[^cyberdefenders] | Free challenges; paid courses and cert | SOC and DFIR skills | 4 |
| **OffSec Proving Grounds / PEN-200** | OSCP preparation labs | PEN-200 bundle US$1,749 (90 days, 1 attempt); Learn One US$2,749/yr[^offsec-pricing] | Only if pursuing OSCP | 5 |
| **pico CTF / pwn.college** | Free, education-oriented challenge sets (Carnegie Mellon; Arizona State) | Free | Binary and systems fundamentals | 4 |
| **Cloud-specific** (flAWS, CloudGoat, Kubernetes Goat) | Deliberately vulnerable cloud and container environments | Free (you pay any cloud costs) | Cloud security labs | 3 |
| **AI security** (Gandalf by Lakera, PortSwigger LLM labs, OWASP LLM resources) | Prompt-injection and LLM attack exercises | Free | AI security; ties to the agentic tool | **2** |

The two non-PortSwigger entries in the last two rows are listed from general knowledge, not re-checked for this note.

# Competitions and CTFs in ANZ

| Event | What | When | Notes |
| --- | --- | --- | --- |
| **DownUnderCTF** | Australia's largest online CTF, run by Australian university security clubs; open worldwide, with Australian/student prize divisions | 2025 edition ran 18-20 July 2025[^ductf] | 2026 dates not shown on the site at time of writing. Usually mid-year; easy-to-hard challenges, good for beginners |
| **NZ Cyber Security Challenge (NZCSC)** | Annual NZ CTF run by the University of Waikato and its CROW research group; **with industry sponsors**[^nzcsc] | 2026: online Round 0 21-30 Aug; on-campus 9-10 Oct 2026[^nzcsc] | Free, open to anyone in NZ; Open/Industry, University and High School categories. Natural fit: enter in 2027 with a team |
| **BSides Canberra CTF** | Large on-site CTF at BSides Canberra[^bsidescbr] | 24-26 Sep 2026 (just past) | Plus hardware, lockpicking and other villages |
| **SecTalks CTFs** | Monthly-ish meetups with talks and short or long CTFs, run by volunteers[^sectalks] | Ongoing | Ten Australian cities and Christchurch[^sectalks] |
| **Cyber Security Challenge Australia (CySCA)** | Former national student CTF | Appears to have ended; its website no longer resolves | Use DownUnderCTF instead |

# Home lab ideas

Build in this order. Keep everything on an isolated VLAN or a separate physical switch.

1. **Base**: a mini-PC or old laptop running Proxmox, plus a cheap managed switch that supports VLANs. Use pfSense or OPNsense as the router/firewall.
2. **Attack and target VMs**: Kali Linux; deliberately vulnerable targets (OWASP Juice Shop, DVWA, Metasploitable, vulnerable AD labs such as GOAD).
3. **Logging and detection**: Wazuh or Security Onion; send firewall, Windows and Linux logs; write a few detections and map them to ATT&CK.
4. **Identity**: a small Windows AD domain and an open-source IdP (Keycloak or Authentik); set up OIDC, MFA and passkeys and break them on purpose.
5. **Embedded and RF** (the cyber-physical bit):
   - A Raspberry Pi or ESP32 acting as a "door controller" with an NFC/RFID reader (PN532 or similar); practise secure boot, firmware signing, and TLS to a backend.
   - A Proxmark3 or Flipper Zero to understand card cloning and relay attacks on legacy 125 kHz credentials versus modern secure credentials. Use only your own cards and equipment.
   - A cheap IP camera or smart lock, analysed for open ports, default credentials, firmware update security and cloud API calls.
   - UART/JTAG basics with a logic analyser on a cheap router.
6. **AI lab**: a local LLM with tool access (e.g. through an MCP server) and a prompt-injection test harness; record what guardrails actually stop.

Write every lab up (see below). The write-ups are the portfolio.

# How to apply it

- **Weekly rhythm**: 2-3 hours hands-on minimum. One PortSwigger topic or TryHackMe room per session; finish what you start.
- **Write-ups**: for each lab, record the vulnerability, root cause, how a product team would have prevented it, and how a SOC would detect it. That last pair is what makes a write-up useful for a product security role.
- **Ethics and law**: only attack systems you own or have written permission to test. In NZ, unauthorised access is an offence under the Crimes Act 1961; in Australia, under Part 10.7 of the Criminal Code. Don't test your employer's production systems or customer sites without formal authorisation from the system owner's security team.
- **Join a team**: CTFs are more fun and more educational in a team. Start or join a CTF team (workplace, university or meetup) for NZCSC 2027.

# Related

- [Skills and knowledge areas](/career/skills-and-knowledge-areas.md)
- [12-month learning plan](/career/learning-plan-12-months.md)
- [ANZ community and events](/career/anz-community-and-events.md)
- [OWASP](/frameworks/owasp.md)
- [MITRE ATT&CK](/frameworks/mitre-attack.md)

# Open questions

- DownUnderCTF 2026 dates (not on the site when checked).
- Hack The Box current pricing (pricing page returned 404).

[^portswigger]: PortSwigger Web Security Academy
[^thm-pricing]: TryHackMe pricing page
[^otw]: OverTheWire wargames page
[^btlo]: Blue Team Labs Online
[^cyberdefenders]: CyberDefenders
[^ductf]: DownUnderCTF site
[^nzcsc]: NZ Cyber Security Challenge site
[^bsidescbr]: BSides Canberra site
[^sectalks]: SecTalks site
[^offsec-pricing]: OffSec pricing page
