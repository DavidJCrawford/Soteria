---
type: Concept
title: Cyber security skills and knowledge areas
description: The body of knowledge a cyber security expert needs, how deep to go in each area given an offensive-security focus, and how it maps to the CISSP's eight domains.
tags: [career, skills, body-of-knowledge, cissp, offensive-security]
sources:
  - id: isc2-cissp-outline
    resource: https://www.isc2.org/certifications/cissp/cissp-certification-exam-outline
    title: CISSP Certification Exam Outline (effective 15 April 2024)
    author: org:isc2
    last_modified: "2024-04-15T00:00:00Z"
  - id: sfia9-cyber
    resource: https://sfia-online.org/en/sfia-9/sfia-9-release-notes/cybersecurity
    title: SFIA 9 release notes - cybersecurity
    author: org:sfia-foundation
  - id: nice
    resource: https://niccs.cisa.gov/workforce-development/nice-framework
    title: NICE Framework (Components v2.2.0)
    author: org:nist
    last_modified: "2026-07-14T00:00:00Z"
  - id: isc2-csslp
    resource: https://www.isc2.org/certifications/csslp
    title: CSSLP certification page
    author: org:isc2
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2028-10-10T00:00:00Z"
lesson:
  level: foundation
  time: 45 min
  objectives:
    - Explain the T-shaped model and name the stem the note recommends for an offensive-security learner.
    - Score yourself on the 1 to 4 depth scale across the knowledge areas and find the biggest gaps against target.
    - Map each knowledge area to the eight CISSP domains and their weights.
    - Pick one artefact per area that proves depth.
  practice:
    - Score yourself 1 to 4 on every row of the map, list the five largest gaps, and turn them into backlog items for the 12-month plan.
    - Read the CISSP Certification Exam Outline (April 2024) and map domain 6 (Security Assessment and Testing) to the offensive rows of the knowledge map.
    - Write a short development goal for one area using SFIA 9 skill codes such as PENT, VURE or SCTY.
  check:
    - What does each level of the 1 to 4 depth scale mean?
    - Which CISSP domain covers penetration testing, and what weight does it carry?
    - What are the four common traps the note lists?
  next: ["/career/cyber-career-paths.md", "/career/learning-plan-12-months.md", "/offensive-security/building-skills-labs.md"]
---

# Summary

Security expertise is T-shaped. The bar of the T is a working understanding of how computers, networks, identity, software and organisations fail. The stem is one or two areas where you can go further than almost anyone in the room. For a learner on the offensive track the stem is **penetration testing and offensive security** — hands-on network, web, cloud and Active Directory testing, exploitation and post-exploitation, and the methodology to run an engagement end to end. Two areas sharpen that stem into something distinctive: **application/product security**, a natural bridge if you come from product or engineering work, and **AI/agentic security**, where you can both test AI systems and build an [agentic pen-testing tool](/offensive-security/agentic-pentest-agent.md).

Depth scale used below:

- **1 Aware** - can explain it and know who to ask.
- **2 Working** - can reason about it in design reviews and spot obvious problems.
- **3 Practitioner** - can do it hands-on without supervision.
- **4 Expert** - can teach it, set standards, and handle novel cases.

# The map

| Area | What it covers | Target depth | Why |
| --- | --- | --- | --- |
| Networking | TCP/IP, DNS, TLS, routing, VLANs and segmentation, firewalls, VPNs, Wi-Fi, packet capture, pivoting | 4 | The ground every network and infrastructure test stands on; pivoting and segmentation are core attacker skills. See [network pentesting](/offensive-security/network-pentesting.md) |
| Operating systems | Linux and Windows internals, processes, permissions, services, logging, hardening; privilege escalation on both | 4 (Linux), 3-4 (Windows) | Privilege escalation and living-off-the-land are OS-level; Windows/AD is most of enterprise testing |
| Offensive technique | Reconnaissance/OSINT, scanning and enumeration, exploitation vs payloads, privilege escalation, credential access, lateral movement, persistence, C2, evasion/OPSEC | 4 | The core of the stem. See [exploitation and post-exploitation](/offensive-security/exploitation-and-post-exploitation.md), [reconnaissance](/offensive-security/reconnaissance-and-osint.md) |
| Application and API security | OWASP Top 10, API security, auth/session/access-control testing, injection, SSRF, business logic; secure SDLC, SAST/DAST/SCA, SBOMs | 4 | Web/API testing is the most common engagement type and the bridge from product or engineering work. See [web app pentesting](/offensive-security/web-app-pentesting.md), [OWASP](/frameworks/owasp.md) |
| Active Directory | Kerberos, NTLM, delegation, Kerberoasting/AS-REP, BloodHound attack paths, lateral movement | 4 | The spine of enterprise penetration tests |
| Cloud and container security | Shared responsibility, IAM misconfig, metadata services, storage exposure, Kubernetes/container testing, CSPM | 3 | A fast-growing slice of the attack surface and of engagements. See [cloud and container pentesting](/offensive-security/cloud-and-container-pentesting.md) |
| Identity and access | Authentication (MFA, passkeys/FIDO2), federation (SAML, OIDC, OAuth 2), authorisation models, privileged access | 3-4 | Attacking and understanding auth is central; an access-control or product background compounds here. See [identity and MFA](/practices/identity-and-mfa.md) |
| Cryptography | Symmetric/asymmetric, hashing, MACs, PKI and certificates, key management, TLS, secure boot, post-quantum | 3 | You exploit crypto failures more than you build crypto; enough to spot and abuse weak implementations |
| AI security | Prompt injection, data poisoning, model and agent supply chain, tool-use guardrails, evaluation, OWASP LLM/agentic Top 10 | 3-4 | Overlaps the agentic tool; testing AI systems is a scarce, growing specialism. See [AI security](/practices/ai-security.md) |
| Hardware and embedded security | Debug interfaces (JTAG/UART), firmware extraction, secure boot, side channels, RF/NFC/BLE, tamper | 2-3 | A differentiator for testing access-control and IoT kit |
| Scripting and tooling | Python for tooling and automation, Bash, PowerShell, reading C/C++ and C#, SQL | 3-4 (Python/Bash) | Pentesters who can build and adapt tools go furthest; essential for the agentic tool |
| Reporting and communication | Findings reports, CVSS 4.0 risk rating, executive vs technical writing, remediation and retest | 4 | The deliverable clients pay for; the difference between a scanner and a consultant. See [reporting and remediation](/offensive-security/reporting-and-remediation.md) |
| Threat modelling | STRIDE, attack trees, data-flow diagrams, abuse cases, LINDDUN for privacy | 3 | Structures scoping and makes you a better attacker and adviser. See [threat modelling](/practices/threat-modelling.md) |
| Detection and defence | Log sources, SIEM, detection rules (Sigma), ATT&CK mapping, how blue teams catch you | 2-3 | Purple-team awareness: understanding detection makes you a better, stealthier tester. See [MITRE ATT&CK](/frameworks/mitre-attack.md) |
| OT / cyber-physical | IEC 62443, Purdue model, safety vs security, building and access systems, legacy protocols | 3 | The cyber-physical strand: testing access control and alarm systems. See [IEC 62443](/frameworks/iec-62443.md), [convergence](/practices/physical-and-cyber-convergence.md) |
| Law, risk and governance | NZ/AU computer-crime law and authorisation, Privacy Acts, ISO 27001, NIST CSF 2.0, Essential Eight, scoping and rules of engagement | 2-3 | Authorisation law is non-negotiable for a tester; governance literacy helps scoping and reporting. See [legal and authorisation](/offensive-security/legal-and-authorisation-anz.md) |

# CISSP's eight domains as a map

The CISSP outline is a reasonable map of the breadth layer. Weights from the April 2024 outline:[^isc2-cissp-outline]

| # | Domain | Weight | Covers | Where it lives in this table |
| --- | --- | --- | --- | --- |
| 1 | Security and Risk Management | 16% | Governance, risk, law, ethics, BCP, supply chain risk | Law, risk and governance |
| 2 | Asset Security | 10% | Data classification, handling, retention, privacy | Law, risk and governance |
| 3 | Security Architecture and Engineering | 13% | Design principles, models, crypto, physical security, embedded and cloud | Cryptography; Cloud; Hardware; OT |
| 4 | Communication and Network Security | 13% | Network architecture, secure channels | Networking |
| 5 | Identity and Access Management | 13% | Authn, authz, federation, lifecycle, physical and logical access | Identity; Active Directory |
| 6 | **Security Assessment and Testing** | 12% | Audits, testing strategies, vulnerability assessment, **penetration testing** | Offensive technique; Application and API security; Reporting |
| 7 | Security Operations | 13% | Logging, IR, DR, investigations, physical security operations | Detection and defence |
| 8 | Software Development Security | 10% | SDLC security, code security, acquired software | Application and API security |

Domain 6 is where the offensive stem lives, but a good tester draws on all eight: you attack identity (5), networks (4), architecture and crypto (3), and software (8), and you need the risk and law of domain 1 to stay in scope.

For the application-security bridge, the CSSLP's eight domains map the secure-SDLC side well: secure software concepts, lifecycle management, requirements, architecture and design, implementation, testing, deployment and operations, and secure software supply chain.[^isc2-csslp]

# How to apply it

- Score yourself 1-4 on each row now. Re-score every quarter. The gap between current and target is the backlog for the [12-month plan](/career/learning-plan-12-months.md).
- For each row, keep one artefact that proves depth: a lab or box write-up, an exploit or tool you wrote, a pen-test report, a CTF placing, a talk.
- Use SFIA 9 skill codes (PENT, VURE, SCTY, IAMT and so on) when writing development goals; they map well to this table.[^sfia9-cyber]
- Use NICE Framework TKS statements when you need a checklist for a specific role.[^nice]

# Common traps

- Going wide forever. Breadth is necessary but nobody hires "knows a bit of everything" at senior level — depth in offensive skill is what gets you hired.
- Skipping networking and OS fundamentals because they are unglamorous. Every exploitation and privilege-escalation technique leans on them.
- Collecting tools and techniques without the methodology, scoping and reporting around them. The report is the job.
- Learning attack techniques without asking "how would this be detected or stopped?". Purple-team awareness makes you both a better tester and a credible adviser.

# Related

- [Cyber career paths](/career/cyber-career-paths.md)
- [Certifications](/career/certifications.md)
- [Hands-on labs and CTFs](/career/hands-on-labs-and-ctfs.md)
- [Building offensive skills and labs](/offensive-security/building-skills-labs.md)

[^isc2-cissp-outline]: ISC2 CISSP exam outline, April 2024
[^isc2-csslp]: ISC2 CSSLP page
[^sfia9-cyber]: SFIA 9 release notes - cybersecurity
[^nice]: NICE Framework, NICCS
