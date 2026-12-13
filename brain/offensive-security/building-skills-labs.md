---
type: Learning Plan
title: Building offensive skills and labs
description: How to practise penetration testing legally - home lab setup, vulnerable targets, the key platforms, pen-testing certification paths (OSCP, PNPT, eJPT, CPTS), ANZ CTFs, and a progression plan that builds toward the agentic pen-testing tool.
tags: [offensive-security, labs, ctf, certifications, learning, home-lab]
sources:
  - id: portswigger-academy
    resource: https://portswigger.net/web-security
    title: PortSwigger Web Security Academy
    author: org:portswigger
  - id: htb
    resource: https://www.hackthebox.com/
    title: Hack The Box
    author: org:hackthebox
  - id: tryhackme
    resource: https://tryhackme.com/
    title: TryHackMe
    author: org:tryhackme
  - id: offsec-oscp
    resource: https://www.offsec.com/courses/pen-200/
    title: OffSec PEN-200 (OSCP)
    author: org:offsec
  - id: tcm-pnpt
    resource: https://certifications.tcm-sec.com/pnpt/
    title: TCM Security PNPT
    author: org:tcm-security
  - id: ine-ejpt
    resource: https://security.ine.com/certifications/ejpt-certification/
    title: INE eJPT
    author: org:ine
  - id: htb-cpts
    resource: https://academy.hackthebox.com/preview/certifications/htb-certified-penetration-testing-specialist
    title: HTB Certified Penetration Testing Specialist (CPTS)
    author: org:hackthebox
  - id: goad
    resource: https://github.com/Orange-Cyberdefense/GOAD
    title: GOAD (Game of Active Directory)
    author: org:orange-cyberdefense
  - id: ductf
    resource: https://downunderctf.com/
    title: DownUnderCTF
    author: org:downunderctf
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-10-10T00:00:00Z"
lesson:
  level: foundation
  time: 40 min
  objectives:
    - Set up a safe, legal practice lab and name the key training platforms.
    - Sequence the pen-testing certifications (eJPT, PNPT, CPTS, OSCP) by difficulty and purpose.
    - Plan a progression that builds toward the agentic pen-testing tool.
  practice:
    - Stand up a home lab (a hypervisor plus one vulnerable VM such as Metasploitable or a GOAD domain).
    - Pick your next certification and draft a week-by-week study plan toward it.
  check:
    - Which certification is the usual first rung, and which name do NZ/AU employers ask for?
    - Name two platforms where testing is explicitly permitted.
  next: [/career/certifications.md, /career/learning-plan-12-months.md]
---

# Summary

You cannot learn offensive security by reading; you learn it by doing, on targets you are **authorised** to attack. The only legal places to practise are deliberately-vulnerable labs, platforms with explicit permission, bug-bounty programmes within their scope, and your own home lab (see [Legal and authorisation in ANZ](/offensive-security/legal-and-authorisation-anz.md)). This note is the practical path from beginner to someone who can both run an engagement and build the [agentic pen-testing tool](/offensive-security/agentic-pentest-agent.md).

This complements the general [Hands-on labs and CTFs](/career/hands-on-labs-and-ctfs.md) and [Certifications](/career/certifications.md) notes with an offensive-specific lens.

# The key platforms

| Platform | What | Best for | Priority |
| --- | --- | --- | --- |
| **PortSwigger Web Security Academy** | Free, interactive web/API labs from Burp's makers; leads to the BSCP exam | Web and API depth - the highest-leverage skill on this path | **1** |
| **TryHackMe** | Guided browser-based rooms and paths, beginner-friendly | Fundamentals: Linux, networking, web, SOC basics | **2** |
| **Hack The Box** | Realistic vulnerable machines, Pro Labs, and HTB Academy modules | Offensive depth once fundamentals are solid; AD and chaining | **2-3** |
| **VulnHub** | Downloadable vulnerable VMs to run in your own lab | Offline practice; classic boot-to-root machines | 3 |
| **OverTheWire** | Free SSH wargames (Bandit, Natas, etc.) | Linux and web fundamentals from scratch | 2 |
| **pwn.college / pico CTF** | Free, education-oriented challenge sets | Binary/systems fundamentals | 4 |

Work PortSwigger Academy end to end first - it is free, maintained, and directly relevant to both pen testing and product security.[^portswigger-academy] Hack The Box and TryHackMe fill in networking, Linux and AD.[^htb][^tryhackme]

# Vulnerable targets for a home lab

Deliberately-insecure software to run locally and attack freely:

- **OWASP Juice Shop** - modern vulnerable web app; the best single web target for the OWASP Top 10.
- **DVWA** (Damn Vulnerable Web Application) - classic, adjustable-difficulty web app.
- **Metasploitable 2/3** - vulnerable Linux/Windows VMs for network and service exploitation.
- **GOAD** (Game of Active Directory) - a full vulnerable AD lab for practising the Kerberos/BloodHound/lateral-movement concepts in [Network pen testing](/offensive-security/network-pentesting.md).[^goad]
- **Cloud goats** - CloudGoat, AzureGoat, GCPGoat for cloud ([Cloud and container pen testing](/offensive-security/cloud-and-container-pentesting.md)).
- **Containerised CTF / vulnerable containers** - Kubernetes Goat and similar for container work; also the substrate for testing the [agentic tool](/offensive-security/agentic-pentest-agent.md) safely.

# Home lab setup

Build in this order; keep it isolated on its own VLAN or physical switch, default-deny to the rest of your network.

1. **Base** - a mini-PC or spare laptop running Proxmox (or just VirtualBox/VMware to start), plus [Kali or Parrot](/offensive-security/tooling-landscape.md) as the attack box.
2. **Targets** - Juice Shop, DVWA, Metasploitable, then GOAD for AD.
3. **Detection side** - Wazuh or Security Onion, so you can attack *and* watch the logs; write a detection and map it to [ATT&CK](/frameworks/mitre-attack.md). This purple-team habit is where a product person gets the most value.
4. **Agent lab** - a sandboxed container network with default-deny egress to be the target range for the [agentic pen-testing tool](/offensive-security/agentic-pentest-agent.md).

For anyone working with physical-security products, some hardware practice is especially relevant: RFID/NFC and access-control kit (Proxmark3, Flipper Zero) against hardware you own.

# Certification paths for pen testing

Offensive certs are hands-on exams, not multiple choice. For the pen-testing track specifically (the broad management certs like CISSP are in [Certifications](/career/certifications.md)):

| Cert | Body | Level | Format | Notes |
| --- | --- | --- | --- | --- |
| **eJPT** | INE | Entry | Practical | Good first hands-on cert; proves fundamentals[^ine-ejpt] |
| **PNPT** | TCM Security | Junior-mid | 5-day practical exam + AD focus + a real report and debrief | Excellent value; the report + debrief mirror real engagements[^tcm-pnpt] |
| **CPTS** | Hack The Box | Mid | Long practical exam + report | Deep, modern, well-regarded; strong curriculum via HTB Academy[^htb-cpts] |
| **OSCP** (PEN-200) | OffSec | Mid (the brand name) | 24-hour practical + report | The best-known pen-testing cert; "try harder"; hard and respected[^offsec-oscp] |
| **OSWE / OSEP** | OffSec | Advanced | Practical | Web exploitation / evasion and AD specialisations |
| **CRTO** | Zero-Point Security | Red team | Practical | Red-team/C2 operations |
| **GPEN / GWAPT / GXPN** | GIAC (SANS) | Mid-advanced | Proctored | High quality, expensive; employer usually pays |
| **BSCP** | PortSwigger | Web | Practical | Natural follow-on from the Academy; strong web/API signal |

**Suggested order**: PortSwigger Academy → **BSCP** (plays to the product-security angle) and/or **eJPT** to start, then **PNPT** or **CPTS** for a rounded, realistic hands-on cert, with **OSCP** if you want the recognised brand. OSCP is the market signal; PNPT/CPTS are arguably better learning. See [Certifications](/career/certifications.md) for costs and the broader picture.

# ANZ CTFs

- **DownUnderCTF** - Australia's largest online CTF, run by university security clubs, open worldwide with AU/student divisions; usually mid-year, beginner-friendly.[^ductf]
- **NZ Cyber Security Challenge (NZCSC)** - annual, run by the University of Waikato; open to anyone in NZ - a natural one to enter with a team.
- **BSides Canberra CTF**, **SecTalks** meetups (several AU cities and Christchurch) - more at [Hands-on labs and CTFs](/career/hands-on-labs-and-ctfs.md) and [ANZ community and events](/career/anz-community-and-events.md).

# Progression plan

A realistic 12-18 month arc, roughly one-third reading, two-thirds hands-on:

1. **Months 1-3 - foundations.** Linux and networking (TryHackMe, OverTheWire). Stand up the home lab. Start PortSwigger Academy.
2. **Months 3-6 - web depth.** Finish PortSwigger Academy; sit **BSCP**. Attack Juice Shop/DVWA in the lab and watch the detections fire.
3. **Months 6-9 - breadth.** HTB/TryHackMe machines; build and own **GOAD** for AD; learn Nmap, BloodHound, Impacket. Sit **eJPT** or **PNPT**.
4. **Months 9-12 - realistic engagements.** CPTS or OSCP prep; practise writing full reports with [CVSS 4.0](/offensive-security/reporting-and-remediation.md). Enter DownUnderCTF / NZCSC.
5. **Months 12-18 - the agent.** With the methodology internalised, build the [agentic pen-testing tool](/offensive-security/agentic-pentest-agent.md) MVP against the sandboxed lab range, evaluating on AutoPenBench. This is where an AI/engineering background compounds with the security skill.

Throughout: keep a lab journal, map everything to ATT&CK, and practise the write-up as much as the exploit - the report is the deliverable.

# Related

- [Hands-on labs and CTFs](/career/hands-on-labs-and-ctfs.md) · [Certifications](/career/certifications.md)
- [Web app pen testing](/offensive-security/web-app-pentesting.md) · [Network pen testing](/offensive-security/network-pentesting.md)
- [Agentic pen-testing tool design](/offensive-security/agentic-pentest-agent.md)
- [Tooling landscape](/offensive-security/tooling-landscape.md)
- [Legal and authorisation in ANZ](/offensive-security/legal-and-authorisation-anz.md)
- [12-month learning plan](/career/learning-plan-12-months.md)

[^portswigger-academy]: PortSwigger Web Security Academy
[^htb]: Hack The Box
[^tryhackme]: TryHackMe
[^offsec-oscp]: OffSec PEN-200 (OSCP)
[^tcm-pnpt]: TCM Security PNPT
[^ine-ejpt]: INE eJPT
[^htb-cpts]: HTB Certified Penetration Testing Specialist (CPTS)
[^goad]: GOAD (Game of Active Directory)
[^ductf]: DownUnderCTF
