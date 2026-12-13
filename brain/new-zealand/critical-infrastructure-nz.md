---
type: Regulation
title: Critical infrastructure cyber regulation in New Zealand
description: NZ has no cross-sector critical infrastructure security law yet; DPMC consulted in Feb-Apr 2026 on a SOCI-like regime (about 200 entities, 24/72-hour incident reporting, mandatory risk programmes, director liability), and no bill came before Parliament dissolved for the November 2026 election.
resource: https://www.dpmc.govt.nz/our-programmes/national-security/critical-infrastructure
tags: [new-zealand, critical-infrastructure, regulation, ot, in-flight-legislation]
sources:
  - id: ci-discussion
    resource: https://www.dpmc.govt.nz/sites/default/files/2026-03/nz-cyber-security-discussion-doc-feb-2026-v2.pdf
    title: Enhancing the cyber security of New Zealand's critical infrastructure system (discussion document)
    author: org:dpmc
    last_modified: "2026-02-27T00:00:00Z"
  - id: dpmc-ci
    resource: https://www.dpmc.govt.nz/our-programmes/national-security/critical-infrastructure
    title: DPMC - Critical infrastructure
    author: org:dpmc
  - id: ci-phase1
    resource: https://consultation.dpmc.govt.nz/national-security-group/critical-infrastucture-phase-1-public-consultation/
    title: Critical Infrastructure Phase 1 Consultation
    author: org:dpmc
    last_modified: "2024-01-15T00:00:00Z"
  - id: cab-2023
    resource: https://www.dpmc.govt.nz/sites/default/files/2023-11/cab-23-sub-0226-enhancing-critical-infrastructure.pdf
    title: CAB-23-SUB-0226 Enhancing critical infrastructure
    author: org:dpmc
  - id: cab-2026
    resource: https://www.dpmc.govt.nz/sites/default/files/2026-03/pr-fps-26-sub-0004-nz-cyber-security-strategy-2026-2030.pdf
    title: Proactive release - NZ Cyber Security Strategy 2026-2030 and Enhancing the Cyber Security of Critical Infrastructure (FPS-26-SUB-0004, FPS-26-MIN-0004, CAB-26-MIN-0047)
    author: org:dpmc
    last_modified: "2026-03-02T00:00:00Z"
  - id: oia-2026
    resource: https://www.dpmc.govt.nz/sites/default/files/2026-06/dpmc-roia-oia-202526-0637.pdf
    title: DPMC OIA response 2025/26-0637
    author: org:dpmc
    last_modified: "2026-05-21T00:00:00Z"
  - id: bellgully-ci
    resource: https://www.bellgully.com/insights/privacy-penalties-and-personal-liability-a-new-world-for-nz-cyber-laws/
    title: Privacy penalties and personal liability - a new world for NZ cyber laws
    author: org:bell-gully
    last_modified: "2026-03-11T00:00:00Z"
  - id: simpson-ci
    resource: https://www.simpsongrierson.com/insights-news/legal-updates/new-zealand-s-next-cyber-era-higher-standards-harder-consequences
    title: New Zealand's next cyber era - higher standards, harder consequences
    author: org:simpson-grierson
  - id: businessnz-sub
    resource: https://businessnz.org.nz/wp-content/uploads/2026/04/Cyber-Security-on-Critical-Infrastructure-BusinessNZ-Submission.pdf
    title: BusinessNZ submission on critical infrastructure cyber security
    author: org:businessnz
    last_modified: "2026-04-19T00:00:00Z"
  - id: em-bill
    resource: https://bills.parliament.nz/v/6/cdf180bd-f6c9-4242-1024-08de369d9192
    title: Emergency Management Bill (Parliament bill page)
    author: org:nz-parliament
  - id: safetynews-em
    resource: https://safetynews.co.nz/story/wairoa-s-floods-help-drive-change-to-emergency-management-law
    title: Wairoa's floods help drive change to emergency management law
    author: org:safetynews-nz
    last_modified: "2026-09-03T00:00:00Z"
  - id: ci-consultation
    resource: https://consultation.dpmc.govt.nz/cyber/cyber-security-of-critical-infrastructure/
    title: Cyber security of critical infrastructure - consultation page
    author: org:dpmc
  - id: mitchell-em
    resource: https://www.national.org.nz/news/260828-markmitchell
    title: Laws passed to strengthen emergency management system (Minister's statement, as republished by the National Party)
    author: person:mark-mitchell
    last_modified: "2026-08-28T00:00:00Z"
  - id: nema-em-act
    resource: https://www.civildefence.govt.nz/assets/Uploads/documents/EM-Act/INFO-SHEET-1-Emergency-management-participants-EM-Act-2026-v1.pdf
    title: Emergency Management Act 2026 - Topic information sheet 1, Emergency management participants
    author: org:nema
    last_modified: "2026-10-01T00:00:00Z"
  - id: reuters-dissolution
    resource: https://www.thestar.com.my/news/world/2026/10/01/new-zealand-parliament-dissolved-ahead-of-tight-november-vote
    title: New Zealand Parliament dissolved ahead of tight November vote (Reuters, via The Star)
    author: org:reuters
    last_modified: "2026-10-01T00:00:00Z"
  - id: ncsc-regs
    resource: https://www.ncsc.govt.nz/regulations-and-standards/
    title: NCSC - Regulations and standards
    author: org:ncsc-nz
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-02-10T00:00:00Z"
lesson:
  level: foundation
  time: 45 min
  objectives:
    - Explain why NZ has no cross-sector critical infrastructure security law and where the 2026 proposal stands after Parliament dissolved.
    - List the six proposed measures, including the 24-hour early warning and 72-hour full report for significant incidents.
    - Describe who would be covered (about 200 entities across seven essential services) and give three example thresholds, including MSPs and data centres.
    - Summarise the proposed penalty tiers and director liability, and how they differ from SOCI.
  practice:
    - "Compare the NZ proposal with Australia's SOCI Act: extend the comparison table with two rows of your own (supplier duties and grace period) using both concepts."
    - "Summarise the DPMC discussion document in one page: problem, scope, six measures, penalties, and what is still undecided."
    - Draft a rules-of-engagement escalation clause for a pen test of a likely in-scope entity, covering how a real incident found mid-test would meet a 24-hour early warning.
  check:
    - When did consultation on the discussion document run, and what happened to the bill?
    - What would a "critical infrastructure of national significance" designation mean, and is it public?
    - What does the Emergency Management Act 2026 call lifeline utilities now, and what must they keep?
  next: ["/australia/soci-act.md", "/new-zealand/nz-cyber-security-strategy.md", "/frameworks/iec-62443.md"]
---

# Summary

New Zealand has **no single law that sets enforceable minimum cyber security requirements across critical infrastructure**. It relies mainly on voluntary NCSC guidance plus a few sector rules.[^ci-discussion] The government itself says NZ "stands out" among advanced economies for this, ranks 49th on the National Cyber Security Index (lowest of the Five Eyes), and sits in the ITU Global Cybersecurity Index's third tier.[^ci-discussion]

That is changing. On 23 February 2026 Cabinet agreed to release **"Enhancing the cyber security of New Zealand's critical infrastructure system"** alongside the cyber security strategy. The paper came from the Minister for National Security and Intelligence (the Prime Minister).[^cab-2026] It proposes a regime heavily influenced by Australia's [SOCI Act](/australia/soci-act.md). Consultation ran **27 February to 19 April 2026**.[^ci-discussion][^ci-consultation] Cabinet was told that going to consultation "does not commit the Government to any measure", and that a full regulatory impact statement would come with later policy decisions on any legislation.[^cab-2026]

As at 10 October 2026 the consultation page shows no outcome or summary of submissions; DPMC says feedback will inform further advice to Cabinet.[^ci-consultation] No bill was introduced before Parliament rose on 23 September and was dissolved on 1 October 2026 for the **7 November 2026 general election**.[^reuters-dissolution] Any bill now depends on the next government. Treat everything below as proposals. (Details were re-checked against the discussion document text on 10 October 2026.)

# Key points

## History

| When | Step |
| --- | --- |
| Jun-Aug 2023 | Phase 1 consultation on the limits of NZ's critical infrastructure settings (all hazards, not just cyber)[^ci-phase1] |
| Late 2023 | Cabinet paper argued for a single, comprehensive all-hazards resilience law[^cab-2023] |
| 2024-2025 | Targeted engagement; second-round consultation expected in 2024 did not appear as planned[^ci-phase1] |
| Feb 2026 | Cabinet agrees (23 February) to release the cyber-specific discussion document with the [2026-2030 strategy](/new-zealand/nz-cyber-security-strategy.md); consultation opens 27 February[^cab-2026][^ci-discussion][^ci-consultation] |
| May 2026 | An OIA request asks for advice to the Minister for Infrastructure on whether to keep the "all hazards" resilience programme or change its scope. DPMC replied on 21 May 2026 and transferred part of the request to Te Waihanga, the Infrastructure Commission. The published letter does not include the advice itself.[^oia-2026] |
| Oct 2026 | Parliament dissolved for the 7 November election with no bill introduced[^reuters-dissolution] |

So there are two tracks: the older all-hazards **resilience** programme (whose scope was under question in 2026) and the newer **cyber** regime (the one that is moving).[^oia-2026]

## Who would be covered

About **200** of NZ's most significant entities across seven essential services: communications and data, defence, energy, finance, health, transport, and drinking water and wastewater.[^ci-discussion] Draft thresholds include, for example:[^ci-discussion]

- telcos with at least 10,000 customers or wholesale connections; submarine cables; DNS and the .nz ccTLD;
- **data centres and data service providers** storing or processing data integral to a critical infrastructure entity's essential services;
- **managed service providers** managing IT that is integral to essential services for a specified number of critical infrastructure entities; cloud providers on the same basis;
- generators of 30 MW or more, the national grid, the system operator, electricity distributors with over 25,000 ICPs, gas producers and large pipelines, fuel storage over 50 million litres;
- domestic systemically important banks, systemically important financial market infrastructure, the NZX;
- hospitals with an intensive care unit;
- major ports (over 4 million tonnes a year), airports and air traffic control, key rail freight lines, interisland ferries, M1/M2 roads;
- water and wastewater networks serving at least 25,000 connections (plus Queenstown Lakes).

A Minister could designate or exempt entities, and a small subset would be designated **critical infrastructure of national significance (CINS)**, privately, with extra obligations.[^ci-discussion]

## The six proposed measures

| # | Measure | Type |
| --- | --- | --- |
| 1 | Minister can require information (operations, critical components, ownership and control, dependencies); failure is an offence | Mandatory |
| 2 | A voluntary cross-sector information exchange, with legal protections | Voluntary |
| 3 | Minister can require entities to share certain information with each other (initially CINS only) | Mandatory |
| 4 | **Incident reporting** to the NCSC and regulator: significant incidents with an early warning within **24 hours** and a full report within **72 hours** of detection; all incidents reported periodically | Mandatory |
| 5 | **Risk management programme**: identify critical components, identify material cyber risks, treat them as far as reasonably practicable, and comply with an NCSC-endorsed or internationally recognised framework such as NIST CSF or ISO/IEC 27001:2022 | Mandatory |
| 6 | Ministerial **direction power** to manage a cyber threat for national security reasons, as a last resort | Mandatory |

All from the discussion document.[^ci-discussion] Other details:

- A "significant cyber incident" would follow the NZISM incident categorisation (section 7.2.14), with a reasonable person test.[^ci-discussion]
- Information reported to the NCSC for response would have limited onward use and not be used for regulatory action, though this is not a safe harbour.[^ci-discussion]
- **Suppliers and contractors with operational control over critical components would have to support** the critical infrastructure entity's risk programme "as far as practicable".[^ci-discussion]
- **Directors** would be responsible for compliance. Initial reporting would be an attestation, moving later to a short report. Third-party audit is unlikely in the medium term.[^ci-discussion]
- Sector regimes would not be replaced; a regulator could recognise sector compliance. The regulator(s) had not been chosen.[^ci-discussion]
- A one-year grace period before enforcement, with phased requirements.[^ci-discussion]

## Proposed penalties

| Breach | Example | Maximum |
| --- | --- | --- |
| Minor | Late or incomplete information | Education, warnings, admin fine up to $50,000 |
| Minor to moderate | Failing to provide required information or share it with other entities | Civil penalty up to $100,000 |
| Moderate | Failing to report on requirements; misusing protected information; ignoring a compliance notice | Civil penalty up to $200,000 |
| Serious | Negligently/recklessly failing to review progress; false information | $2M or 1% of turnover, whichever is greater (entity); $100,000 (director) |
| Critical | Negligently, recklessly or knowingly failing to meet minimum requirements or a direction | $5M or 2% of turnover, whichever is greater (entity); $500,000 (director) |

Simplified from Table 1 of the discussion document.[^ci-discussion] Commentators highlighted the director criminal liability.[^simpson-ci][^bellgully-ci] Industry submissions were broadly supportive of a narrow scope; BusinessNZ, for example, backed limiting it to sectors of national significance.[^businessnz-sub]

## Existing sector rules

- **Telecommunications**: TICSA 2013 network security duties, administered by the NCSC.[^ncsc-regs]
- **Finance**: RBNZ and FMA incident reporting (see [financial sector](/new-zealand/financial-sector-nz.md)); RBNZ operational resilience standards under the Deposit Takers Act, planned to take effect in 2028.[^ci-discussion]
- **Border**: a Border Security Bill to add information security requirements at ports and airports.[^ci-discussion]
- **Emergency management**: the **Emergency Management Act 2026** (2026 No 53) replaces the CDEM Act 2002. It passed its third reading on 28 August 2026, with most provisions in force the day after Royal Assent, and NEMA's information sheets (September 2026) describe its provisions as in force.[^em-bill][^mitchell-em][^safetynews-em][^nema-em-act] "Lifeline utilities" become **essential infrastructure providers**, listed in Schedule 3 under a broader, principles-based definition the Governor-General can extend. They must keep a plan for functioning during and after an emergency and contribute to sector response plans, and regulations may set what those plans contain.[^nema-em-act]

## Comparison with Australia's SOCI Act

| | NZ proposal (2026) | Australia SOCI (in force) |
| --- | --- | --- |
| Status | Consultation closed; no bill | Law since 2018, expanded 2021-2024 |
| Coverage | About 200 entities, 7 services | 11 sectors, 22 asset classes |
| Register | Entities notify status; government list | Register of Critical Infrastructure Assets |
| Incident reporting | 24-hour early warning, 72-hour full report (significant) | 12 hours (significant impact), 72 hours (relevant impact) |
| Risk programme | Yes, aligned to a recognised framework | CIRMP, with annual board-approved report |
| Top tier | CINS, privately declared | Systems of National Significance with enhanced obligations |
| Government powers | Direction power as last resort | Directions and intervention ("step-in") powers |
| Directors | Personal criminal liability proposed | Board attestation; no equivalent personal criminal tier |

The NZ column comes from the discussion document, which names SOCI as a key influence.[^ci-discussion] The Australian column is a summary; check [SOCI Act](/australia/soci-act.md).

# What it means for a penetration tester

- **More demand for assurance testing.** A mandatory risk programme aligned to NIST CSF or ISO 27001 means about 200 entities will need evidence their controls work. Expect more scoped tests of IT, OT boundaries and third-party access.[^ci-discussion]
- **MSPs, cloud and data centres are in scope.** Tests of an MSP's remote access tooling or a data centre provider may now touch a regulated entity's "critical components". Check whose authorisation you need: the provider, the critical infrastructure customer, or both.
- **Tests can trigger reporting clocks.** If an engagement causes or uncovers a significant incident, the entity may have 24 hours to give an early warning. Agree in the rules of engagement how real incidents found during a test are escalated.
- **OT care.** Many in-scope assets are operational technology (energy, water, ports). Prefer passive discovery and test environments; see [IEC 62443](/frameworks/iec-62443.md).

# Relevance to physical security products

Many proposed entities (ports, airports, hospitals, energy, water, banks) use physical access control. Suppliers with "operational control over critical components" would have to support the customer's risk programme, and hosted or managed services could, in principle, meet the MSP or cloud thresholds.[^ci-discussion] Australian SOCI experience transfers.

# How to apply it

1. Read the 24-page discussion document; it is clear and short.
2. If you work with an organisation likely to meet the thresholds, check its contracts with suppliers allow it to meet 24/72-hour reporting.
3. As a supplier or tester, be ready to show secure configuration guidance, a vulnerability disclosure policy, controlled support access and an incident contact.
4. Watch the DPMC programme page[^dpmc-ci] and bills.parliament.nz for a bill. Select committee submissions will open when one is introduced.

# Related

- [SOCI Act](/australia/soci-act.md)
- [NZ cyber security strategy](/new-zealand/nz-cyber-security-strategy.md)
- [NCSC NZ](/new-zealand/ncsc-nz.md)
- [NZISM](/new-zealand/nzism.md)
- [Financial sector in NZ](/new-zealand/financial-sector-nz.md)
- [NIST CSF 2.0](/frameworks/nist-csf-2.md)
- [Waikato DHB 2021](/threats/case-waikato-dhb-2021.md)
- [Incident response](/practices/incident-response.md)

# Open questions

- **Awaiting:** Cabinet policy decisions and a bill. Nothing was introduced before the 1 October 2026 dissolution, so this waits on the government formed after the 7 November 2026 election. Re-check in February 2027.[^reuters-dissolution]
- **Awaiting:** who the regulator(s) will be. The discussion document left this open; it should be settled with the policy decisions above.[^ci-discussion]
- **Awaiting:** how "operational control over critical components" will be defined for suppliers. This will come in the bill or regulations.[^ci-discussion]
- **Awaiting:** the future of the all-hazards resilience programme. No public decision has been found; the May 2026 OIA reply shows the question was live, and DPMC transferred part of that request to Te Waihanga.[^oia-2026]
- **Awaiting:** how the Emergency Management Act 2026 duties for essential infrastructure providers (Schedule 3, continuity plans, possible regulations) will line up with a cyber regime covering many of the same entities. This depends on the cyber bill.[^nema-em-act]
- The Royal Assent date of the Emergency Management Act 2026 could not be read, because legislation.govt.nz blocks automated reads. The Act's title, number and in-force status are confirmed.

[^ci-discussion]: DPMC, Enhancing the cyber security of New Zealand's critical infrastructure system, February 2026
[^dpmc-ci]: DPMC - Critical infrastructure programme page
[^ci-phase1]: DPMC Critical Infrastructure Phase 1 Consultation page
[^cab-2023]: Cabinet paper CAB-23-SUB-0226
[^oia-2026]: DPMC OIA response 2025/26-0637, 21 May 2026
[^bellgully-ci]: Bell Gully, 11 March 2026
[^simpson-ci]: Simpson Grierson commentary
[^businessnz-sub]: BusinessNZ submission, April 2026
[^em-bill]: Emergency Management Bill, Parliament bill page
[^cab-2026]: Cabinet proactive release FPS-26-SUB-0004 and minutes, released 2 March 2026
[^nema-em-act]: NEMA - Emergency Management Act 2026 information sheet 1 (September 2026)
[^reuters-dissolution]: Reuters via The Star, 1 October 2026
[^safetynews-em]: SafetyNews, 3 September 2026
[^ncsc-regs]: NCSC - Regulations and standards
[^ci-consultation]: DPMC consultation page, Cyber security of critical infrastructure (read 10 October 2026)
[^mitchell-em]: Minister for Emergency Management and Recovery statement, 28 August 2026
