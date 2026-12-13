# Offensive security

Penetration-testing methodology, legal authorisation in NZ and Australia, the technique domains, skills and labs, and the design of an authorised, scoped agentic pen-testing tool. Everything here assumes written authorisation and an agreed scope - see [Legal and authorisation for testing in ANZ](legal-and-authorisation-anz.md).

## Foundations

* [Penetration testing fundamentals](pentest-fundamentals.md) - What a pen test is, the types (black/grey/white box), red vs blue vs purple team, how it differs from a vulnerability assessment, red teaming and bug bounty, the engagement lifecycle and deliverables.
* [Legal and authorisation for testing in ANZ](legal-and-authorisation-anz.md) - The laws that make unauthorised testing a crime in NZ and Australia, how written authorisation and scope keep testing lawful, cloud provider rules, and disclosure safe harbour. Never test a system you don't own or have permission to test.

## Methodology and standards

* [Pen testing methodologies and standards](methodologies-and-standards.md) - PTES, the OWASP testing guides (WSTG, MASTG), OSSTMM, NIST SP 800-115, MITRE ATT&CK as a coverage map and the Cyber Kill Chain, and when to use which.
* [Reporting and remediation](reporting-and-remediation.md) - How to write a pen test report, CVSS 4.0 risk rating, executive vs technical sections, evidence, retesting, and turning findings into detections through purple teaming.

## Technique domains

* [Reconnaissance and OSINT](reconnaissance-and-osint.md) - Passive vs active recon, OSINT source and tool categories (DNS, certificate transparency, Shodan, Maltego, theHarvester, Amass), and building an attack-surface map.
* [Network penetration testing](network-pentesting.md) - Scanning with nmap, service enumeration, protocol weaknesses, SMB/LDAP/Kerberos, Active Directory attack concepts (BloodHound, Kerberoasting, AS-REP roasting), pivoting, and the scanners.
* [Web application and API penetration testing](web-app-pentesting.md) - The OWASP Top 10 2025 and API Top 10 2023 mapped to testing, the Burp Suite workflow, access-control/auth/injection/SSRF/business-logic testing, and PortSwigger Academy.
* [Cloud and container penetration testing](cloud-and-container-pentesting.md) - Cloud attack surface, IAM misconfig, instance metadata, storage exposure, Kubernetes and container testing, the tools (ScoutSuite, Prowler, Pacu, kube-hunter), and provider authorisation rules.
* [Exploitation and post-exploitation](exploitation-and-post-exploitation.md) - Exploit vs payload, Metasploit, privilege escalation, credential access, lateral movement, persistence, C2 frameworks at awareness level, and OPSEC/evasion as defensive understanding. Concept level only.
* [Offensive tooling landscape](tooling-landscape.md) - Kali and Parrot, the main tool categories with the leading tools in each, mapped to the lifecycle, and the dual-use nature of the toolkit.

## Agentic pen testing

* [Designing an agentic pen-testing tool](agentic-pentest-agent.md) - The flagship design note: the 2026 landscape (PentestGPT, XBOW, CAI, hackingBuddyGPT, Big Sleep, AIxCC), architecture patterns, safety invariants, evaluation benchmarks, prompt-injection risk, legal gating, and a concrete starting architecture a learner could build.

## Practising

* [Building offensive skills and labs](building-skills-labs.md) - Home lab setup, vulnerable targets (HackTheBox, TryHackMe, PortSwigger, GOAD, Juice Shop), pen-testing certification paths (OSCP, PNPT, eJPT, CPTS), ANZ CTFs, and a progression plan that builds toward the agent.
