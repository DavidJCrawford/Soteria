---
type: Resource List
title: Offensive tooling landscape
description: The attack distributions (Kali, Parrot) and the main offensive tool categories with the leading tools in each, mapped to the engagement lifecycle. Notes the defensive and dual-use nature of the tooling.
tags: [offensive-security, tools, kali, resource-list, dual-use]
sources:
  - id: kali
    resource: https://www.kali.org/
    title: Kali Linux
    author: org:offsec
  - id: parrot
    resource: https://www.parrotsec.org/
    title: Parrot Security OS
    author: org:parrot
  - id: burp
    resource: https://portswigger.net/burp
    title: Burp Suite
    author: org:portswigger
  - id: nmap
    resource: https://nmap.org/
    title: Nmap
    author: person:gordon-lyon
  - id: metasploit
    resource: https://www.metasploit.com/
    title: Metasploit Framework
    author: org:rapid7
  - id: nuclei
    resource: https://github.com/projectdiscovery/nuclei
    title: Nuclei (template-based vulnerability scanner)
    author: org:projectdiscovery
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-10-10T00:00:00Z"
lesson:
  level: practitioner
  time: 30 min
  objectives:
    - Place the main offensive tool categories against the engagement lifecycle.
    - Name the leading tool in each category and what it does.
    - Explain why this tooling is dual-use and what that means for how you hold it.
  practice:
    - Install Kali or Parrot in a VM and confirm one tool from each lifecycle stage runs.
    - Build a personal cheat-sheet mapping each phase to the tools you will actually use.
  check:
    - Which category does BloodHound belong to?
    - Why does dual-use matter for where and how you store these tools?
  next: [/offensive-security/network-pentesting.md, /offensive-security/building-skills-labs.md]
---

# Summary

A map of the offensive toolkit, organised by where each tool fits the [engagement lifecycle](/offensive-security/pentest-fundamentals.md). The tools matter less than the methodology - a tool shows you traffic or runs a check, but the findings come from knowing what to look for. Learn a few deeply rather than collecting many.

**Dual-use note.** Almost every tool here is also a *defensive* tool: the same scanners that find your exposure are what a defender uses for attack-surface management and vulnerability management, and the same frameworks used to emulate adversaries are used to test detection. They are neutral instruments; authorisation and intent are what separate a penetration test from a crime (see [Legal and authorisation in ANZ](/offensive-security/legal-and-authorisation-anz.md)). Several (Cobalt Strike, Mimikatz) are also heavily abused by real attackers, which is why their signatures are so well studied by defenders.

# Attack distributions

| Distro | Notes |
| --- | --- |
| **Kali Linux** (OffSec) | The de facto standard; Debian-based, ships hundreds of pre-installed tools, runs on bare metal, VM, WSL, cloud, ARM and (Kali NetHunter) phones[^kali] |
| **Parrot Security OS** | Debian-based alternative, lighter, with a privacy/anonymity focus[^parrot] |
| **Commando VM / FlareVM** | Windows-based offensive/analysis environments for AD and malware work |

Run these in a VM or isolated lab, never as your daily driver, and keep offensive kit off any machine with your real SSO session. See [Building skills and labs](/offensive-security/building-skills-labs.md).

# Tools by lifecycle phase

## Reconnaissance and OSINT

Amass, subfinder, dnsx (subdomain/DNS); theHarvester (emails/hosts); Shodan, Censys (internet scan data); Maltego, SpiderFoot (link analysis); recon-ng (framework); crt.sh (certificate transparency). See [Reconnaissance and OSINT](/offensive-security/reconnaissance-and-osint.md).

## Scanning and enumeration

**Nmap** (host/service/version discovery, NSE scripts)[^nmap]; masscan (fast port sweeps); **Nessus**, OpenVAS/Greenbone, Qualys, Rapid7 InsightVM (vulnerability scanners); **Nuclei** (fast, template-based checks, widely used by bug-bounty hunters and defenders alike)[^nuclei]; httpx, naabu (ProjectDiscovery probing). See [Network pen testing](/offensive-security/network-pentesting.md).

## Web and API

**Burp Suite** (the intercepting proxy; Community and Pro)[^burp]; OWASP ZAP (free alternative); ffuf, gobuster, feroxbuster (content discovery); sqlmap (SQL injection testing); nikto (web server checks); Postman / a REST client and GraphQL tooling for APIs. See [Web app pen testing](/offensive-security/web-app-pentesting.md).

## Active Directory and credentials

**BloodHound/SharpHound** (attack-path mapping); the Impacket suite (AD/network protocol tooling); CrackMapExec / NetExec (AD enumeration and testing); Responder (LLMNR/NBT-NS - captures credentials on a LAN); Mimikatz (Windows credential tooling - the classic, heavily detected); Rubeus / Certipy (Kerberos and AD CS); **Hashcat**, John the Ripper (password cracking, offline). See [Network pen testing](/offensive-security/network-pentesting.md) and [Exploitation and post-exploitation](/offensive-security/exploitation-and-post-exploitation.md).

## Exploitation and post-exploitation

**Metasploit Framework** (exploit/payload/post modules)[^metasploit]; searchsploit / Exploit-DB (public exploit archive); LinPEAS / WinPEAS (privilege-escalation enumeration); Sliver, Mythic, Cobalt Strike (C2 / adversary emulation - awareness level, see the dual-use note). See [Exploitation and post-exploitation](/offensive-security/exploitation-and-post-exploitation.md).

## Cloud and container

ScoutSuite, Prowler (posture auditing); Pacu (AWS exploitation); kube-hunter, kube-bench (Kubernetes); Trivy, Grype (image/config scanning); CloudGoat, AzureGoat, GCPGoat (practice). See [Cloud and container pen testing](/offensive-security/cloud-and-container-pentesting.md).

## Wireless and hardware

aircrack-ng suite, Kismet (Wi-Fi); Bettercap (network/MITM); Flipper Zero, Proxmark3, HackRF (RFID/NFC/SDR - directly relevant to physical-access-control testing). Physical and RF testing needs its own explicit authorisation.

## Reporting and workflow

Note-taking and evidence tools (CherryTree, Obsidian, Sysreptor, PlexTrac); the CVSS 4.0 calculator from FIRST; screenshot and session-logging tools. See [Reporting and remediation](/offensive-security/reporting-and-remediation.md).

# How to learn the toolkit

Do not try to learn everything. For an offensive-track learner, the priority order is: **Burp Suite** (web/API depth, via [PortSwigger Academy](/offensive-security/building-skills-labs.md)), **Nmap** (discovery), **BloodHound and Impacket** (AD), then **Metasploit** and the cloud tools. Learn each inside a vulnerable lab you are authorised to attack, and learn the methodology the tool serves, not just its flags.

# Related

- [Pen testing fundamentals](/offensive-security/pentest-fundamentals.md)
- [Building skills and labs](/offensive-security/building-skills-labs.md)
- [Reconnaissance and OSINT](/offensive-security/reconnaissance-and-osint.md) · [Network pen testing](/offensive-security/network-pentesting.md) · [Web app pen testing](/offensive-security/web-app-pentesting.md)
- [Agentic pen-testing tool design](/offensive-security/agentic-pentest-agent.md)
- [Hands-on labs and CTFs](/career/hands-on-labs-and-ctfs.md)

[^kali]: Kali Linux
[^parrot]: Parrot Security OS
[^burp]: Burp Suite
[^nmap]: Nmap
[^metasploit]: Metasploit Framework
[^nuclei]: Nuclei
