---
type: Framework
title: Protective Security Requirements (PSR)
description: The NZ Government's protective security policy framework (governance, personnel, information and physical security), led by NZSIS, with 20 mandatory requirements that mandated agencies self-assess against each year.
resource: https://www.protectivesecurity.govt.nz/
tags: [new-zealand, government, physical-security, personnel-security, governance, nzsis]
sources:
  - id: psr-site
    resource: https://www.protectivesecurity.govt.nz/
    title: Protective Security Requirements
    author: org:nzsis
  - id: psr-self-assessment
    resource: https://www.ncsc.govt.nz/protect-your-organisation/psr-annual-self-assessment/
    title: Protective Security Requirements annual self-assessment
    author: org:ncsc-nz
  - id: first-psr-intro
    resource: https://www.firstsecurity.co.nz/blog/protective-security-requirements-a-brief-introduction
    title: Protective Security Requirements - a brief introduction
    author: org:first-security
  - id: first-psr-physec
    resource: https://www.firstsecurity.co.nz/blog/protective-security-requirements-physical-security
    title: Protective Security Requirements - physical security
    author: org:first-security
  - id: nzism-facilities
    resource: https://nzism.gcsb.govt.nz/ism-document/pdf/Section/13225
    title: NZISM 8.1 Facilities
    author: org:gcsb
  - id: nzism-v39-pdf
    resource: https://nzism.gcsb.govt.nz/assets/NZISM/pdf/NZISM-V3.9-April-2025.pdf
    title: NZISM Version 3.9, April 2025 (full PDF; cites PSR requirements by number and title)
    author: org:gcsb
    last_modified: "2025-06-18T00:00:00Z"
  - id: psc-crown-entities
    resource: https://www.publicservice.govt.nz/system/crown-entities/all-of-government-requirements-and-expectations-on-statutory-crown-entities/security2
    title: All-of-government requirements and expectations on statutory Crown entities - security
    author: org:public-service-commission
  - id: psr-report-2016
    resource: https://www.publicservice.govt.nz/assets/Privacy-and-Protective-Security-Report-2016.pdf
    title: Privacy and Protective Security Report 2016
    author: org:public-service-commission
  - id: sr-psr-outline-2018
    resource: https://southernresponse.co.nz/media/unaekmfm/psr-outline.pdf
    title: PSR outline (proactively released by Southern Response)
    author: org:southern-response
    last_modified: "2018-12-14T00:00:00Z"
  - id: asnzs-60839
    resource: https://www.standards.govt.nz/shop/asnzs-iec-60839-11-12019
    title: AS/NZS IEC 60839.11.1:2019 Electronic access control systems - System and components requirements
    author: org:standards-nz
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: draft
stale_after: "2027-10-10T00:00:00Z"
lesson:
  level: foundation
  time: 30 min
  objectives:
    - Name the PSR's four domains and the 20 mandatory requirements by domain count.
    - State who is mandated to implement the PSR and their annual self-assessment and assurance duties.
    - List the four PHYSEC requirements and explain how they mirror the INFOSEC lifecycle.
    - Explain how the PSR and NZISM fit together, and why old numbering like "GOV10" appears in tenders.
  practice:
    - Compare the PSR with Australia's PSPF in a table (lead agency, domains, mandatory requirements, reporting, approved equipment list).
    - "Draft a supplier checklist from the GOV requirements on risk, working with others and incidents, for a vendor selling into an NZ agency."
    - Map a physical pen-test scenario (tailgating into a restricted area) to the PHYSEC requirement and zone it tests.
  check:
    - Which Cabinet directive mandates the PSR, and which organisations does it cover?
    - Which three lead security agencies can request assurance information?
    - Is there a public NZ list of approved electronic access control products, and what Australian list exists?
  next: ["/new-zealand/nzism.md", "/australia/pspf.md", "/practices/physical-and-cyber-convergence.md"]
---

# Summary

The Protective Security Requirements (PSR) set out what the NZ Government expects agencies to do to manage security across four domains: security governance, personnel security, information security and physical security.[^first-psr-intro] The NZ Security Intelligence Service (NZSIS) is the system lead.[^psc-crown-entities] The official site is [protectivesecurity.govt.nz](https://www.protectivesecurity.govt.nz/).

In 2014 Cabinet directed all public service departments, plus the NZ Defence Force, NZ Police, NZSIS and the Parliamentary Counsel Office, to implement the PSR (Cabinet directive CAB MIN (14) 39/38).[^psr-self-assessment][^nzism-v39-pdf] Each mandated organisation reports to its chief executive every year with a self-assessment against **20 mandatory requirements**, backed by evidence.[^psr-self-assessment]

For digital security work the PSR is mostly the policy layer: its INFOSEC requirements point to the [NZISM](/new-zealand/nzism.md) for technical controls, and its GOV requirements set expectations on risk, suppliers and incidents.

**Status note (re-checked 10 October 2026):** the Cabinet mandate, the list of mandated agencies, the 20 mandatory requirements and the assurance duty to GCSB, NZSIS and DPMC are confirmed from the NCSC's PSR self-assessment page.[^psr-self-assessment] The NZISM v3.9 (April 2025) cites the PSR requirements by number and gives the exact titles of GOV2, GOV5, GOV6 and INFOSEC1-4.[^nzism-v39-pdf] The official PSR site (protectivesecurity.govt.nz) and nzsis.govt.nz block automated reads, so the titles of GOV1, GOV3, GOV4, GOV7, GOV8, PERSEC1-4 and PHYSEC1-4 still come from a secondary source.[^first-psr-intro][^first-psr-physec] No PSR revision has been announced on the NCSC site, and the NZISM's 2025 references match the current 20-requirement numbering. Australia revised its equivalent (the PSPF) in 2025; do not confuse the two.

# Key points

## Structure

| Domain | Mandatory requirements | Covers |
| --- | --- | --- |
| Security governance | GOV1-GOV8 | GOV2 "Take a risk-based approach", GOV5 "Manage risks when working with others", GOV6 "Manage security incidents"[^nzism-v39-pdf]; per FIRST Security, GOV1 governance, GOV3 business continuity, GOV4 security awareness, GOV7 responding to increased threat levels, GOV8 "Assess your capability"[^first-psr-intro] |
| Personnel security (PERSEC) | PERSEC1-PERSEC4 | Recruiting, vetting and security clearances, ongoing suitability, departing staff[^first-psr-intro] |
| Information security (INFOSEC) | INFOSEC1-INFOSEC4 | INFOSEC1 "Understand what you need to protect", INFOSEC2 "Design your information security", INFOSEC3 "Validate your security measures", INFOSEC4 "Keep your security up to date". The [NZISM](/new-zealand/nzism.md) provides the technical controls[^nzism-v39-pdf] |
| Physical security (PHYSEC) | PHYSEC1-PHYSEC4 | Protecting people, information and assets in facilities[^first-psr-intro] |

That is 8 + 4 + 4 + 4 = 20 mandatory requirements, matching the official count.[^psr-self-assessment][^first-psr-intro] Below the mandatory requirements sit protocols, management guidance and good-practice material.

**Watch for old numbering.** Earlier PSR documents use a longer list (for example GOV1-GOV10, PERSEC1-7, INFOSEC1-5, PHYSEC1-7 in a 2018 agency outline).[^sr-psr-outline-2018] References such as "GOV10" or "PHYSEC7" in tenders or older policies come from that earlier version, not the current 20.

## The four PHYSEC requirements

The titles below come from FIRST Security. They follow the same four-step lifecycle as the INFOSEC titles the NZISM confirms, and the NZISM facilities section cites PHYSEC1-4 by number.[^first-psr-physec][^nzism-v39-pdf]

1. **PHYSEC1 - Understand what you need to protect.** Identify people, information and assets, and the threats to them.[^first-psr-physec]
2. **PHYSEC2 - Design your physical security.** Consider security early when planning, selecting, designing and modifying facilities, using site-specific risk assessments aligned to risk appetite and health and safety duties.[^first-psr-physec]
3. **PHYSEC3 - Validate your security measures.** Confirm measures are correctly implemented and fit for purpose, including certification and accreditation where required.[^first-psr-physec]
4. **PHYSEC4 - Keep your security up to date.** Track threats, maintain controls and re-evaluate them periodically.[^first-psr-physec]

## Security zones

The PSR uses "security in depth" with distinct zones (for example public areas, work areas and restricted areas), each with a different protection level. Zones must be approved to operate through certification and accreditation.[^first-psr-physec] Access control, locks, CCTV and intruder alarms are the measures used to separate zones.[^first-psr-physec] The NZISM's physical controls for facilities, secure rooms and containers are derived from PHYSEC.[^nzism-facilities]

I could not find a public NZ list of approved electronic access control products. Australia has the SCEC Security Equipment Evaluated Products List; the NZ position on product approval for higher zones should be checked directly with NZSIS (psr@protectivesecurity.govt.nz). The joint standard AS/NZS IEC 60839.11.1:2019 sets functional and performance requirements for electronic access control systems and is a likely reference in tenders.[^asnzs-60839]

## Assurance

- Mandated agencies must give assurance information on request to the lead security agencies: GCSB, NZSIS and DPMC.[^psr-self-assessment]
- System-level reporting has used maturity frameworks built for the PSR. Agencies set short-term (12 month) and longer-term (three to five year) capability targets.[^psr-report-2016]
- For agencies not mandated (for example most Crown entities), adopting the PSR is encouraged as good practice but has no legal force, though entity-specific legislation can add requirements.[^psc-crown-entities]

# Obligations and who they apply to

| Who | Obligation |
| --- | --- |
| Public service departments, NZDF, Police, NZSIS, PCO | Mandatory: implement the PSR, self-assess annually against the 20 requirements, provide assurance on request[^psr-self-assessment] |
| Crown entities and wider state sector | Encouraged; some adopt it by policy or ministerial expectation[^psc-crown-entities] |
| Suppliers and contractors | Indirectly bound through GOV requirements on managing suppliers, contract clauses, and personnel vetting for staff who need access to classified information or secure areas |
| Private companies generally | Not bound, but the PSR is a sound reference, especially for government suppliers[^first-psr-intro] |

# What it means for a penetration tester

- **Agency engagements sit inside the PSR.** Tests of government systems usually feed certification and accreditation (PHYSEC3 "validate your security measures" for facilities, NZISM C&A for systems). Map findings to the PSR domain and the NZISM control so the agency can use them in its annual self-assessment.
- **Personnel security applies to you.** Testers working on classified systems or in higher security zones may need a security clearance, vetted through NZSIS. Check this early; it can take months.
- **Physical and social-engineering tests** (tailgating, badge cloning, zone breaches) test PHYSEC directly and need explicit written scope from the agency. See the [offensive security](/offensive-security/index.md) folder for authorisation.

# Relevance to physical security products

PHYSEC, security zones and NZISM facility controls are the vocabulary NZ agency tenders for access control and intruder detection are written in. Agencies need evidence for PHYSEC3 validation (product test evidence, AS/NZS IEC 60839.11.1 compliance), and a modern access control system is also an information system that gets NZISM C&A.[^asnzs-60839] Installers and support staff in higher zones may need clearances.

# How to apply it

1. Read the PSR overview and the four domains on protectivesecurity.govt.nz, then the NZISM.
2. For government work, pair PSR requirements (the "what") with NZISM controls (the "how") so findings and controls tell one story.
3. Use the GOV requirements on suppliers and incidents as a checklist when you are the supplier.
4. Send questions about product evaluation or clearances to the PSR team (psr@protectivesecurity.govt.nz).[^psr-self-assessment]

# Related

- [NZISM](/new-zealand/nzism.md)
- [NCSC NZ](/new-zealand/ncsc-nz.md)
- [Privacy Act 2020](/new-zealand/privacy-act-2020.md) (biometrics in access control)
- [Critical infrastructure in NZ](/new-zealand/critical-infrastructure-nz.md)
- [Product security](/practices/product-security.md)
- Australian counterpart: Protective Security Policy Framework (PSPF)

# Open questions

- Exact official wording of GOV1, GOV3, GOV4, GOV7, GOV8, PERSEC1-4 and PHYSEC1-4. Only a secondary source was available because protectivesecurity.govt.nz blocks automated reads. Check it by hand or ask psr@protectivesecurity.govt.nz.
- Does NZSIS maintain any product evaluation or approved equipment list for security zones, and does it recognise the Australian SEEPL? Nothing public was found; this needs a direct question to NZSIS.

[^psr-self-assessment]: NCSC - PSR annual self-assessment (read 10 October 2026)
[^nzism-v39-pdf]: NZISM v3.9, April 2025: section 1.2 (PSR mandate) and the PSR reference tables in sections 8.1 and 23.1
[^first-psr-intro]: FIRST Security - PSR brief introduction (secondary)
[^first-psr-physec]: FIRST Security - PSR physical security (secondary)
[^nzism-facilities]: NZISM section 8.1 Facilities
[^psc-crown-entities]: Public Service Commission - requirements on statutory Crown entities (security)
[^psr-report-2016]: Privacy and Protective Security Report 2016
[^asnzs-60839]: AS/NZS IEC 60839.11.1:2019
[^sr-psr-outline-2018]: Southern Response - PSR outline, December 2018 (proactive release)
