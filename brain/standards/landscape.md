---
type: Guide
title: Standards and frameworks landscape
description: A one-page map of every standard, framework and body of knowledge in the bundle, grouped by purpose (governance, controls, risk, sector, product, physical, OT, cloud, AI, crypto, skills), with who needs each.
tags: [standards, frameworks, map, governance, comparison]
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-12-13T00:00:00Z"
lesson:
  level: foundation
  time: 20 min
  objectives:
    - Place any standard you meet into one of the purpose groups on this page.
    - Pick the two or three standards that matter for a given organisation or role.
  practice:
    - For an organisation you know (employer, client or an imaginary IoT security vendor in NZ selling to Australia), tick every row on this page that applies and justify each tick in one line.
  check:
    - Which groups on this page contain certifiable standards?
    - Which standards would an NZ maker of networked access control products selling to Australian government need to know?
  next: ["/frameworks/framework-comparison.md", "/bodies-of-knowledge/comparison.md"]
---

# How to read this

Each row links to the note that holds the detail and the sources; this page adds no new facts. **Who needs it** is a rule of thumb. For choosing between the general frameworks (CSF, ISO 27001, CIS, Essential Eight, NCSC critical controls), use [framework comparison](/frameworks/framework-comparison.md).

Labels: **[cert]** = you can be certified or formally assessed against it; **[law]** = legally binding for some organisations; **[gov]** = mandatory for government agencies.

# Governance and management systems

| Standard | Who needs it |
| --- | --- |
| [ISO/IEC 27001 and 27002](/frameworks/iso-27001.md) [cert] | Any organisation that must prove security to customers; the default for ANZ vendors |
| [ISO/IEC 27000 family](/standards/iso-27000-family.md) (27000, 27005, 27035, 27036, 27701) | ISMS owners adding risk, incident, supplier and privacy depth; 27701 [cert] for heavy personal data handlers |
| ISO 22301 (in [ISO 27000 family](/standards/iso-27000-family.md)) [cert] | Organisations with continuity obligations (finance, critical infrastructure) |
| [NIST CSF 2.0](/frameworks/nist-csf-2.md) | Boards and executives wanting an outcome-based picture; anyone mapping between frameworks |
| [SOC 2 and assurance](/frameworks/soc2-and-assurance.md) [cert] | SaaS and service providers selling to US-influenced buyers |

# Baseline controls

| Standard | Who needs it |
| --- | --- |
| [CIS Controls v8.1](/frameworks/cis-controls.md) | Any organisation wanting a prioritised to-do list; MSPs and insurers |
| [Essential Eight](/australia/essential-eight.md) [gov] | Australian government (mandatory) and anyone selling to it; widely used by AU business |
| [NCSC NZ critical controls](/new-zealand/ncsc-critical-controls.md) | Every NZ organisation as a starting baseline |
| [ISM](/australia/ism.md) [gov] | Australian government systems and their suppliers; IRAP assessors |
| [NZISM](/new-zealand/nzism.md) [gov] | NZ government systems and their suppliers |
| [NIST SP 800-53 and the SP 800 series](/standards/nist-sp-800-series.md) | US government work; anyone wanting the most detailed control catalogue |
| [Zero trust architecture](/frameworks/zero-trust.md) | Architects redesigning networks and identity |

# Risk

| Standard | Who needs it |
| --- | --- |
| [Risk management frameworks](/frameworks/risk-management-frameworks.md) (ISO 31000, ISO/IEC 27005, NIST SP 800-30 and 800-37, FAIR) | Risk owners, GRC teams, anyone writing a risk register |
| [Third-party risk](/practices/third-party-risk.md) (with ISO/IEC 27036 and NIST SP 800-161) | Procurement and supplier assurance teams |

# Government protective security

| Standard | Who needs it |
| --- | --- |
| [PSPF and Hosting Certification Framework](/australia/pspf.md) [gov] | Australian government entities and their hosting and security suppliers |
| [Protective Security Requirements](/new-zealand/protective-security-requirements.md) [gov] | NZ government agencies and their suppliers |
| [NZ government digital](/new-zealand/nz-government-digital.md) (Cloud First, AI framework) [gov] | Suppliers of cloud and digital services to NZ agencies |

# Sector and law

| Standard | Who needs it |
| --- | --- |
| [PCI DSS v4.0.1](/standards/pci-dss.md) [cert] | Anyone who accepts, processes or hosts card payments |
| [SOCI Act](/australia/soci-act.md) [law] | Australian critical infrastructure owners and operators (and soon more suppliers) |
| [Critical infrastructure in NZ](/new-zealand/critical-infrastructure-nz.md) | NZ lifeline utilities and large infrastructure; proposed regime only |
| [APRA CPS 234 and CPS 230](/australia/apra-cps-234-and-cps-230.md) [law] | Australian banks, insurers, super funds and their material service providers |
| [NZ financial sector](/new-zealand/financial-sector-nz.md) | NZ banks, insurers and other RBNZ-regulated entities |
| [Cyber Security Act 2024](/australia/cyber-security-act-2024.md) [law] | Australian businesses (ransomware payment reporting) and smart device makers |
| [Privacy Act 2020](/new-zealand/privacy-act-2020.md) and [Australian Privacy Act and NDB](/australia/privacy-act-and-ndb.md) [law] | Everyone handling personal information in NZ or AU |

# Product and software security

| Standard | Who needs it |
| --- | --- |
| [Secure software development](/frameworks/secure-software-development.md) (NIST SSDF, SLSA, SBOM, Secure by Design) | Software and product teams; anyone selling software to government |
| [OWASP](/frameworks/owasp.md) (Top 10, ASVS, SAMM) | Web, API and mobile developers and testers |
| [IoT device standards](/frameworks/iot-device-standards.md) (ETSI EN 303 645, EU CRA, UK PSTI, AU smart device rules) [law] | Makers of connected products |
| [IEC 62443-4-1 and 4-2](/frameworks/iec-62443.md) [cert] | Makers of industrial and building control components |
| [Product security](/practices/product-security.md) (PSIRT, CVD, CSAF, VEX) | Any vendor shipping software or devices |

# Threat knowledge

| Standard | Who needs it |
| --- | --- |
| [MITRE ATT&CK and D3FEND](/frameworks/mitre-attack.md) | Detection engineers, threat hunters, red and purple teams |
| MITRE ATLAS (in [AI security standards](/standards/ai-security-standards.md)) | Anyone threat modelling or testing AI systems |

# Physical security

| Standard | Who needs it |
| --- | --- |
| [Physical security standards](/standards/physical-security-standards.md) (AS/NZS 2201, AS/NZS IEC 60839.11, OSDP, ONVIF, EN 50131, UL 294, ANSI/ASIS, SCEC) | Designers, installers, makers and testers of alarm, CCTV and access control systems |
| [Physical and cyber convergence](/practices/physical-and-cyber-convergence.md) | Anyone securing or testing physical security systems as IT and OT |

# OT and critical infrastructure

| Standard | Who needs it |
| --- | --- |
| [ISA/IEC 62443](/frameworks/iec-62443.md) [cert] | Asset owners, integrators and product makers in industrial and building automation |
| [OT and critical infrastructure standards](/standards/ot-and-critical-infrastructure.md) (NERC CIP [law in North America], NIST SP 800-82, IEC 62351, ISO/IEC 27019, AESCSF, CISA CPGs) | Energy, water and other critical infrastructure; OT security engineers |

# Cloud

| Standard | Who needs it |
| --- | --- |
| [Cloud standards](/standards/cloud-standards.md) (CSA CCM and STAR [cert], ISO/IEC 27017 and 27018, FedRAMP [gov, US], IRAP [gov, AU], HCF [gov, AU], Cloud First [gov, NZ]) | Cloud and SaaS providers, and buyers assessing them |
| [Cloud security](/practices/cloud-security.md) | Anyone running a cloud tenancy |

# AI

| Standard | Who needs it |
| --- | --- |
| [AI security standards](/standards/ai-security-standards.md) (ISO/IEC 42001 [cert], NIST AI RMF, EU AI Act [law, EU], OWASP LLM and Agentic Top 10, ATLAS, CSA AICM) | Organisations building, buying or deploying AI |
| [AI security](/practices/ai-security.md) | Engineers and testers of LLM apps and agents |

# Cryptography

| Standard | Who needs it |
| --- | --- |
| [Crypto standards](/standards/crypto-standards.md) (FIPS 140-3 [cert], FIPS 203 to 205, NIST IR 8547, ISM cryptography, TLS 1.3) | Product makers, PKI and platform engineers, anyone with a 2030 deadline |
| [Post-quantum cryptography](/practices/post-quantum-cryptography.md) | Anyone planning the PQC migration |

# Skills and bodies of knowledge

| Framework | Who needs it |
| --- | --- |
| [CyBOK](/bodies-of-knowledge/cybok.md) | Anyone building broad, deep expertise; educators |
| [NICE Framework](/bodies-of-knowledge/nice-framework.md) and [DCWF](/bodies-of-knowledge/dod-8140-and-workforce.md) | Career planners, US-linked employers and trainers |
| [SFIA 9](/bodies-of-knowledge/sfia.md) | Job seekers and hiring managers in NZ and AU |
| [ECSF](/bodies-of-knowledge/ecsf.md) | People working with EU customers or EU-funded training |
| [ISC2 CBK](/bodies-of-knowledge/cissp-cbk.md) | Security managers and architects; CISSP candidates |

# Quick picks

| You are | Start with |
| --- | --- |
| NZ small business | NCSC critical controls, then CIS IG1 |
| AU small business | Essential Eight ML1, then CIS IG1 |
| NZ or AU SaaS vendor | ISO 27001 (+27017, 27018), SOC 2, CSA STAR, secure software development; IRAP for AU government |
| Maker of networked physical security products | IEC 62443-4-1 and 4-2, physical security standards, IoT device law, product security, crypto standards |
| Critical infrastructure operator in AU | SOCI CIRMP framework option (Essential Eight ML2, AESCSF SP-2, C2M2 MIL2, ISO 27001 or CSF 2.0), IEC 62443 |
| Government supplier | ISM or NZISM, PSPF or PSR, IRAP (AU) or Cloud First risk assessment (NZ) |
| Someone becoming a world-class generalist | CyBOK for breadth, NICE for practice, SFIA for describing yourself, this page for orientation |

# Related

- [Framework comparison and selection](/frameworks/framework-comparison.md)
- [Comparing bodies of knowledge](/bodies-of-knowledge/comparison.md)
- [NZ guidance library](/new-zealand/nz-guidance-library.md) and [Australian guidance library](/australia/australian-signals-guidance-library.md)
