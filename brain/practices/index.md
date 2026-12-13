# Practices

Technical and operational practice for digital security: what good looks like in 2026, how to do it, common failure modes, what a pen tester checks, and what ASD and NCSC NZ recommend. Where it applies, a short "Relevance to physical security products" section at the end of each note covers access control, intruder alarm and building-technology products.

## Core enterprise controls

* [Identity and multi-factor authentication](identity-and-mfa.md) - What good identity security looks like in 2026 - phishing-resistant MFA, passkeys, conditional access, privileged access and hardened help-desk resets - how testers check MFA bypass resistance, and what ASD and NCSC NZ expect.
* [Patching and vulnerability management](patching-and-vulnerability-management.md) - How to find, prioritise and fix vulnerabilities in 2026 using CVSS 4.0, EPSS, CISA KEV and SSVC, against ASD's Essential Eight timeframes and NCSC NZ advice, including end-of-life kit and a shaky CVE/NVD ecosystem.
* [Email security](email-security.md) - How to stop your domains being spoofed and your staff being phished, from SPF, DKIM and DMARC at p=reject through MTA-STS and BEC controls, how testers assess spoofing exposure from DMARC posture, and the AU and NZ government expectations.
* [Cloud security](cloud-security.md) - How to secure IaaS, PaaS and SaaS tenancies in 2026, covering shared responsibility, identity-first controls, posture management, Microsoft 365 baselines, how testers find misconfiguration, and what ASD, CISA and NZ government guidance expect.

## Detect, respond and recover

* [Logging and detection](logging-and-detection.md) - How to collect, protect and use logs to catch attackers (including living-off-the-land), based on the 2024 ASD-led joint logging guidance, with SIEM/XDR/SOAR, detection engineering, Sigma, ATT&CK mapping and testing logging coverage.
* [Incident response](incident-response.md) - How to prepare for, run and learn from a cyber incident using NIST SP 800-61 Rev 3, with the AU and NZ reporting clocks and the ransom-payment decision.
* [Backup and ransomware resilience](backup-and-ransomware-resilience.md) - How to build backups that survive a ransomware attacker, restore within your RTO, and rebuild identity from a clean state, mapped to the Essential Eight and ASD, CISA and NCSC NZ guidance.

## People and suppliers

* [Third-party risk](third-party-risk.md) - How to manage cyber risk from suppliers, MSPs, SaaS and software dependencies, using evidence over questionnaires, contracts with teeth and continuous monitoring, with lessons from Mercury IT, Latitude, MOVEit, CrowdStrike and Salesloft Drift.
* [Security awareness and culture](security-awareness-and-culture.md) - What the evidence says works in security awareness, why click-rate phishing simulations disappoint, how to build a reporting culture and help-desk verification that resists deepfakes, and what ASD and NCSC NZ provide.

## Building secure software and products

* [Secure by design](secure-by-design.md) - The joint CISA, ASD, NCSC NZ and partner Secure by Design programme (principles, pledge, Secure by Demand, bad practices, memory safety) and how a product team applies it, including its uncertain status at CISA since 2025.
* [Threat modelling](threat-modelling.md) - How to run a threat model as a Product Manager using the four-question frame, STRIDE, attack trees and LINDDUN, with a worked example for a networked device and its cloud management service, and how threat models feed pen-test scoping.
* [Product security for software and device vendors](product-security.md) - How any vendor of software, SaaS or connected devices runs product security in 2026 (PSIRT, coordinated disclosure, CVE, CSAF, SBOM and VEX, signed updates, support periods, IEC 62443-4-1/4-2), the laws and buyer demands driving it (EU CRA, UK PSTI, AU smart device rules), and how a pen tester assesses a product.

## Emerging technology

* [AI security](ai-security.md) - How to secure LLM applications and agentic AI in 2026, covering the OWASP lists, prompt injection and the lethal trifecta, MCP and tool security, NIST and MITRE references, Five Eyes guidance, and practical controls for a team using coding agents.
* [Post-quantum cryptography](post-quantum-cryptography.md) - What the NIST post-quantum standards are, the 2030–2035 deadlines set by NIST, ASD, NCSC UK and the NZISM position, how to plan migration (inventory, hybrid TLS, crypto agility), and the extra work for long-lived devices and firmware signing roots.

## Niche topics

* [Physical and cyber security convergence](physical-and-cyber-convergence.md) - A niche topic - securing building access-control and physical-security systems as the networked IT and OT systems they now are (segmentation, OSDP Secure Channel instead of Wiegand, modern credentials, PIV/FIPS 201, banned-vendor cameras, converged monitoring, zero trust fit), how testers assess them, and what ASD, NCSC NZ and US federal guidance expect.
