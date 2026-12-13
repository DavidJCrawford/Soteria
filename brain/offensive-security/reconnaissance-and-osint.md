---
type: Concept
title: Reconnaissance and OSINT
description: Passive vs active recon, OSINT source and tool categories (DNS, certificate transparency, Shodan/Censys, search dorking, Maltego, theHarvester, Amass), and how to turn them into an attack-surface map. Methodology and tool categories, not attack recipes.
tags: [offensive-security, recon, osint, attack-surface, asm]
sources:
  - id: ptes-intel
    resource: http://www.pentest-standard.org/index.php/Intelligence_Gathering
    title: PTES - Intelligence Gathering
    author: org:pentest-standard
  - id: osint-framework
    resource: https://osintframework.com/
    title: OSINT Framework
    author: org:osint-framework
  - id: crtsh
    resource: https://crt.sh/
    title: crt.sh - Certificate Transparency search
    author: org:sectigo
  - id: shodan
    resource: https://www.shodan.io/
    title: Shodan
    author: org:shodan
  - id: amass
    resource: https://github.com/owasp-amass/amass
    title: OWASP Amass
    author: org:owasp
  - id: attack-recon
    resource: https://attack.mitre.org/tactics/TA0043/
    title: MITRE ATT&CK - Reconnaissance (TA0043)
    author: org:mitre
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2028-10-10T00:00:00Z"
lesson:
  level: practitioner
  time: 45 min
  objectives:
    - Distinguish passive from active reconnaissance and say why the line matters legally.
    - Name the main OSINT source categories and a tool for each.
    - Turn raw recon into an attack-surface map.
  practice:
    - Build an attack-surface map of a domain you own using only passive sources (DNS, certificate transparency, search).
    - Compare Shodan and Censys results for an IP range you control.
  check:
    - Why is passive recon safer to run before authorisation is signed?
    - Which source reveals subdomains through TLS certificates?
  next: [/offensive-security/network-pentesting.md, /offensive-security/web-app-pentesting.md]
---

# Summary

Reconnaissance is the intelligence-gathering phase: building a picture of the target's **attack surface** before touching it in anger. In [PTES](/offensive-security/methodologies-and-standards.md) it is "intelligence gathering"; in [MITRE ATT&CK](/frameworks/mitre-attack.md) it is the Reconnaissance tactic (TA0043) plus Resource Development.[^attack-recon] Good recon is where most of an engagement's value is decided: you cannot test what you did not find, and real breaches routinely start at an asset the owner forgot existed.

This note covers the **methodology and the categories of source and tool**, not step-by-step attack procedures. Everything here is still bounded by scope and authorisation — passive OSINT is lower-risk, but collecting personal data still engages privacy law (see [Legal and authorisation in ANZ](/offensive-security/legal-and-authorisation-anz.md)).

# Passive vs active recon

| | Passive | Active |
| --- | --- | --- |
| **Definition** | Gather information *without* sending traffic to the target's systems; use third parties and public records | Interact with the target directly (DNS queries to their servers, port scans, crawling their site) |
| **Detectability** | Near-invisible to the target | Shows up in the target's logs |
| **Examples** | Certificate transparency logs, WHOIS, search engines, Shodan's existing data, breach-data lookups, social media | Port and service scanning, DNS zone transfers, directory brute-forcing, banner grabbing |
| **Legal note** | Lower-risk but privacy law still applies to personal data | Sends traffic to the target: must be in scope and authorised |

The line is "am I touching the target's own infrastructure?". Shodan looking at pre-collected scan data is passive; you running the same scan yourself is active.

# OSINT source categories

- **Domains and DNS** — WHOIS/RDAP registration data, subdomains, mail (MX/SPF/DMARC) records, nameservers. Subdomain discovery is often the single most productive recon step: forgotten `dev`, `staging`, `vpn`, `legacy` hosts.
- **Certificate transparency (CT)** — public logs of every TLS certificate issued. Searching CT (e.g. crt.sh) reveals hostnames an organisation never advertised, because issuing a cert publishes the name.[^crtsh]
- **Internet-wide scan data** — Shodan and Censys continuously scan the internet and index exposed services, banners, open ports, device types, and known CVEs. Useful for finding exposed admin panels, databases, cameras, and OT/building-automation devices without scanning anything yourself.[^shodan]
- **Search engines and "dorking"** — targeted search operators to find exposed documents, login pages, config files, and index pages that were never meant to be public.
- **Code and secrets** — public GitHub/GitLab repos, gists, and package registries often leak API keys, internal hostnames, and credentials. Secret-scanning the org's public code is standard.
- **People and organisation** — staff names and roles (LinkedIn), email-address formats, breach-data corpora (reused/leaked credentials), job ads (which reveal the tech stack), and social media. Feeds social engineering and password-spraying hypotheses.
- **Cloud and SaaS footprint** — public cloud storage buckets, cloud-hosted ranges, SaaS tenants, and the org's presence across providers.
- **Metadata** — document metadata (authors, software versions, internal paths) in published PDFs and Office files.

# Tool categories (dual-use; most are also defensive asset-discovery tools)

| Category | Leading tools | What they do |
| --- | --- | --- |
| Subdomain / DNS enumeration | OWASP **Amass**, subfinder, dnsx, massdns | Discover subdomains and resolve DNS at scale[^amass] |
| Certificate transparency | crt.sh, censys, Amass (CT sources) | Pull hostnames from public cert logs |
| Internet scan search | **Shodan**, Censys, ZoomEye, FOFA | Query pre-collected internet-wide scan data |
| Email / people harvesting | **theHarvester**, hunter.io | Collect emails, names, hosts from public sources |
| Link-analysis / graphing | **Maltego**, SpiderFoot | Visualise relationships across OSINT sources; automate collection |
| Content discovery | gobuster, ffuf, feroxbuster | Find hidden paths and files on a known host (active) |
| Metadata extraction | exiftool, FOCA | Pull metadata from published documents |
| Framework / index | OSINT Framework, recon-ng | A catalogue of sources; recon-ng is a modular collection framework[^osint-framework] |

Amass, Shodan and the subdomain tools are exactly what a defensive **attack-surface management (ASM)** programme uses to inventory its own exposure. The tools are neutral; the authorisation is what differs.

# Turning recon into an attack-surface map

The output of recon should be a structured inventory, not a pile of tool logs:

1. **Enumerate** domains, subdomains, IP ranges, and cloud assets, then de-duplicate.
2. **Resolve and probe** which hosts are live and what services they run (this crosses into active scanning; see [Network pen testing](/offensive-security/network-pentesting.md)).
3. **Classify** each asset: what is it, who owns it, is it in scope, is it expected.
4. **Flag the interesting** — exposed admin/login panels, outdated software versions, non-production environments on the internet, leaked secrets, mismatches with the client's asset list.
5. **Prioritise** targets for the active phases based on likely value and likely weakness.

The gold is usually the gap between what the client *thinks* is exposed and what actually is: shadow IT, an acquired company's old infrastructure, a forgotten dev box.

# Defensive flip side

Everything here is also how a defender should see themselves. A product company, including a physical-security vendor, should run the same subdomain, CT and Shodan sweeps on its own estate, continuously, as attack-surface management — and treat anything found that it did not know about as an incident input. See [Patching and vulnerability management](/practices/patching-and-vulnerability-management.md) and [Logging and detection](/practices/logging-and-detection.md).

# Related

- [Pen testing fundamentals](/offensive-security/pentest-fundamentals.md)
- [Network pen testing](/offensive-security/network-pentesting.md)
- [Web app pen testing](/offensive-security/web-app-pentesting.md)
- [Legal and authorisation in ANZ](/offensive-security/legal-and-authorisation-anz.md)
- [MITRE ATT&CK and D3FEND](/frameworks/mitre-attack.md)

[^attack-recon]: MITRE ATT&CK - Reconnaissance (TA0043)
[^crtsh]: crt.sh - Certificate Transparency search
[^shodan]: Shodan
[^amass]: OWASP Amass
[^osint-framework]: OSINT Framework
[^ptes-intel]: PTES - Intelligence Gathering
