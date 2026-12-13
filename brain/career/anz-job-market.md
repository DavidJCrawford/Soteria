---
type: Guide
title: ANZ cyber security job market
description: Demand, salary bands and skills-gap data for cyber security roles in New Zealand and Australia as of late 2026, with the caveats on each source.
tags: [career, salaries, job-market, nz, au, skills-gap]
sources:
  - id: hays-nz-2026
    resource: https://www.hays.net.nz/report/HAYS_297794
    title: Hays - Most in-demand jobs in New Zealand 2026
    author: org:hays
  - id: hays-fy2627
    resource: https://www.hays.net.nz/press-release/content/hays-salary-guide-fy26-27
    title: Hays Salary Guide FY26/27 press release
    author: org:hays
    last_modified: "2026-05-28T00:00:00Z"
  - id: talent-nz-2026
    resource: https://www.talentinternational.com/blog/highest-paying-tech-jobs-new-zealand/
    title: Top 10 highest paying tech jobs in New Zealand in 2026
    author: org:talent-international
    last_modified: "2026-03-10T00:00:00Z"
  - id: wts-nz
    resource: https://www.whatsthesalary.com/salaries/nz/information-and-communication-technology/security
    title: WhatsTheSalary - NZ ICT security (Seek ad aggregation)
    author: org:whatsthesalary
  - id: wts-au
    resource: https://www.whatsthesalary.com/salaries/au/information-and-communication-technology/security
    title: WhatsTheSalary - AU ICT security (Seek ad aggregation)
    author: org:whatsthesalary
  - id: payscale-au-arch
    resource: https://www.payscale.com/research/AU/Job=Security_Architect%2c_IT/Salary
    title: Payscale - Security Architect, IT (Australia)
    author: org:payscale
  - id: rw-2026
    resource: https://www.robertwalters.com.au/content/dam/robert-walters-redesign/country/australia/files/salary-survey/salary-guide-2026-AU-mid-year.pdf
    title: Robert Walters Salary Guide 2026 - Australia & New Zealand (public PDF, technology tables)
    author: org:robert-walters
  - id: hays-it-nz
    resource: https://www.hays.net.nz/it/career-advice/the-highest-paying-it-jobs-new-zealand
    title: Hays - The highest paying IT jobs in New Zealand (citing the Hays Salary Guide FY26/27)
    author: org:hays
  - id: learningpeople-anz
    resource: https://www.learningpeople.com/au/resources/cyber-security-anz-career-market-summary/
    title: Learning People - Cyber security ANZ career market summary
    author: org:learning-people
  - id: jsa
    resource: https://www.jobsandskills.gov.au/news/cyber-security-skills-demand-labour-market-evolves
    title: Jobs and Skills Australia - Cyber security skills in demand as labour market evolves
    author: org:jobs-and-skills-australia
    last_modified: "2025-10-01T00:00:00Z"
  - id: isc2-wfs-2025
    resource: https://www.isc2.org/Insights/2025/12/ISC2-Publishes-2025-Cybersecurity-Workforce-Study
    title: ISC2 Publishes 2025 Cybersecurity Workforce Study
    author: org:isc2
    last_modified: "2025-12-04T00:00:00Z"
  - id: austcyber-old
    resource: https://www.csoonline.com/article/3572619/australian-cyber-security-skills-shortage-more-severe-than-previously-thought.html
    title: CSO Online - Australian cyber security skills shortage (AustCyber projections)
    author: org:cso-online
  - id: jobicy-nz
    resource: https://jobicy.com/salaries/nz/penetration-tester
    title: Penetration Tester salary and demand, NZ (aggregator)
    author: org:jobicy
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-04-10T00:00:00Z"
lesson:
  level: foundation
  time: 30 min
  objectives:
    - Read the Robert Walters 2026 tables and compare NZ and NSW salary ranges for analyst, pen tester and architect roles.
    - Explain why salary sources disagree and treat each figure as a range, not a benchmark.
    - Describe how the skills shortage has shifted from headcount to specific skills, using the ISC2 2025 figures.
    - Name the areas in demand in 2026 and explain where offensive security plus AI engineering fits.
  practice:
    - Read the Robert Walters Salary Guide 2026 technology tables and build a comparison table of pen tester pay by seniority across NZ and three AU states.
    - Count 20 Seek ads for a target role in NZ and AU by hand and record the advertised ranges, cities and certifications named.
  check:
    - In Robert Walters' 2026 NZ tables, which city pays more for every cyber role listed?
    - What share of ISC2 2025 respondents reported at least one skills gap?
    - Which kinds of roles does the note describe as cooling?
  next: ["/career/cyber-career-paths.md", "/career/certifications.md", "/career/learning-plan-12-months.md"]
---

# Summary

Cyber remains one of the stronger corners of a soft ANZ tech market. The shortage has shifted from "not enough people" to **"not enough people with the right skills"**: entry-level roles are competitive, while senior architects, cloud and identity specialists, OT security people and AI-security people are scarce. Security architects sit at or near the top of NZ tech pay tables in 2026.[^talent-nz-2026][^hays-nz-2026]

The best public benchmark is the **Robert Walters Salary Guide 2026** (Australia & New Zealand), whose technology tables give 2026 permanent ranges by city.[^rw-2026] Hays' full FY26/27 guide needs an email sign-up and was not read; Hays' own article quotes its headline IT figures.[^hays-it-nz] No 2026 Absolute IT remuneration report was found, and Seek blocks automated access. Treat every figure as a range, not a benchmark.

# Salary bands

All figures are base salary, permanent roles, before super or KiwiSaver. Robert Walters' tables exclude super, benefits and bonuses.[^rw-2026]

## New Zealand (NZ$)

Robert Walters 2026, permanent (range, average):[^rw-2026]

| Role | Auckland | Wellington |
| --- | --- | --- |
| Cyber security analyst | $130-150k (avg $140k) | $120-140k (avg $135k) |
| Cyber security engineer | $140-170k (avg $155k) | $130-160k (avg $145k) |
| Penetration tester | $140-160k (avg $150k) | $120-145k (avg $135k) |
| Cyber security consultant | $160-200k (avg $180k) | $140-170k (avg $165k) |
| Cyber security architect | $180-230k (avg $205k) | $150-200k (avg $185k) |

Other sources, for comparison:

| Role | Figure | Source |
| --- | --- | --- |
| Cyber security analyst | ~$123k advertised midpoint on Seek ads[^wts-nz]; Learning People puts analysts much lower, at $65-85k[^learningpeople-anz] | Junior roles likely explain the gap |
| Cyber security engineer | ~$133k advertised midpoint[^wts-nz]; Hays ~$140k[^hays-nz-2026] | |
| Penetration tester | Hays: up to ~$155k[^hays-nz-2026] | |
| Cyber security architect | Hays ~$180k average[^hays-nz-2026]; Talent $225k, top of its 2026 NZ tech pay list[^talent-nz-2026] | Robert Walters' Auckland range spans both |
| Cyber security manager | ~$200k[^talent-nz-2026] | Talent International |
| Head of information security | Up to $260k in Auckland, national average $213k[^hays-it-nz] | Hays FY26/27 |
| OT/IoT cyber manager | Up to $240k, average $200k[^hays-it-nz] | Hays FY26/27 |
| CISO | Up to $350k[^hays-it-nz] | Hays FY26/27 |

Hays' FY26/27 guide (released 28 May 2026) reports average NZ salary increases of 3.3% across all sectors, and 49% of professionals feeling underpaid.[^hays-fy2627]

## Australia (A$)

| Role | Indicative range / figure | Source |
| --- | --- | --- |
| Cyber security analyst | ~$123k advertised midpoint[^wts-au] | WhatsTheSalary (Seek ads) |
| Cyber security engineer | ~$158k advertised midpoint[^wts-au] | WhatsTheSalary |
| All ICT security ads | ~$157.5k midpoint across ~1,300 ads[^wts-au] | WhatsTheSalary |
| Security architect | ~$155k average, roughly $117k-217k (10th-90th percentile)[^payscale-au-arch] | Payscale (self-reported; tends to run low for senior roles) |

Robert Walters 2026, New South Wales, permanent (range, average):[^rw-2026]

| Role | NSW 2026 |
| --- | --- |
| Security analyst (L2) | $115-140k (avg $127.5k) |
| Senior security engineer | $130-180k (avg $155k) |
| Junior penetration tester (0-2 yrs) | $70-95k (avg $82.5k) |
| Penetration tester (2-4 yrs) | $95-130k (avg $112.5k) |
| Senior penetration tester (4-7 yrs) | $140-160k (avg $150k) |
| Principal penetration tester (7+ yrs) | $155-190k (avg $172.5k) |
| Cyber security architect | $180-220k (avg $200k) |
| CISO | $250-380k (avg $315k) |

The same guide has Queensland, Victoria, Western Australia and ACT tables; for example, Queensland penetration testers sit at $120-150k and Victorian ones at $130-150k.[^rw-2026]

**Rule of thumb**: in Robert Walters' 2026 NZ tables, Auckland pays more than Wellington for every cyber role listed.[^rw-2026] In AU, Canberra roles often require a security clearance (general market knowledge; not quantified here).

# Demand and the skills gap

## Australia

- Jobs and Skills Australia counted about **70,900** people employed as database and systems administrators and ICT security specialists in August 2025, up 3,300 in a year, with employment in that group projected to grow **14.2%** from May 2024 to 2029 versus 6.6% for all jobs.[^jsa]
- The group's main employers are professional services, public administration and safety, and finance and insurance.[^jsa]
- Older AustCyber projections said Australia would need roughly 16,000-18,000 more cyber workers by 2026.[^austcyber-old] No 2026 AustCyber update was found to check whether that happened, so treat it as historical.

## New Zealand

- Hays lists cyber security specialists among NZ's most in-demand roles in 2026, needed across all industries, driven by digital transformation and data-protection regulation. It also notes rising demand for technology lawyers with cyber and privacy expertise.[^hays-nz-2026]
- Talent International notes cyber spending is one of the most protected areas of tech budgets and that "secure-by-design capability is no longer optional".[^talent-nz-2026]
- No official NZ cyber workforce count was found. NZ data is thinner than Australia's.

## Global context

- ISC2's 2025 Workforce Study (16,029 respondents) found 95% of teams have at least one skills gap and 59% report critical or significant gaps; 88% had at least one significant security consequence attributed to a skills shortage.[^isc2-wfs-2025]
- 33% say they lack resources to staff adequately; 29% can't afford staff with the needed skills.[^isc2-wfs-2025]
- 28% of respondents had already integrated AI tools into security operations, and 69% were in some stage of AI adoption.[^isc2-wfs-2025]

# What's hot in 2026

Synthesised from the sources above plus general market knowledge; not ranked by data.

1. **Offensive security: pen testing, red team and AppSec** - penetration testers sit near the top of NZ cyber pay (Hays: up to ~NZ$155k)[^hays-nz-2026], and demand is rated moderate-to-high in NZ.[^jobicy-nz] In AU, CREST-accredited testing firms and the big consultancies hire steadily; Canberra red-team/offensive roles carry a clearance premium. AppSec/secure-code-review specialists are scarce and well paid. Caveat: entry-level pen-test roles are competitive, and salary aggregators disagree widely (generic pen-tester averages run NZ$80k early-career to NZ$155k senior).[^jobicy-nz]
2. **Security architecture and secure-by-design** - top of NZ pay tables.[^talent-nz-2026]
3. **Cloud and identity security** - identity is now the main perimeter; IAM is its own SFIA 9 skill.
4. **AI security and AI governance** - securing LLM features and agents; AI red-teaming of AI systems is an emerging offensive niche that building an agentic pen-testing tool feeds directly.
5. **OT and critical infrastructure** - driven by the AU SOCI Act and growing NZ focus on critical infrastructure.
6. **Product security** - driven by product security laws (EU Cyber Resilience Act, UK PSTI, AU smart-device standards) and customers' supplier security questionnaires. Directly relevant to physical-security and building-technology vendors that export.
7. **GRC with technical depth** - people who can read architecture and also run ISO 27001 / Essential Eight programmes.

Cooling: generic junior SOC analyst roles (competitive, partly automated) and pure compliance roles without technical depth.

# What this means for an offensive-track learner

- The target direction on this site's path (penetration testing / offensive security, plus the agentic pen-testing tool) sits in the scarce, well-paid group. A rare combination worth owning is *offensive security + AI/agent engineering* - few ANZ testers build their own tooling, and AI red-teaming is just emerging.
- Pen-test employers in the region: specialist consultancies (many CREST-accredited in AU), the big-four and boutique security firms, MSSPs, plus in-house red teams at banks, telcos and government. In AU, Canberra defence/government offensive roles pay a clearance premium but usually need Australian citizenship.
- Realistic path: build demonstrable skill (OSCP/CPTS + public write-ups + the tool) before chasing a tester title; entry-level pen-test roles are competitive, so a portfolio and CTF results matter more than another breadth cert. A move via an AppSec or security-engineering role inside a product company (or a consultancy) is a common on-ramp.

# How to apply it

- Every six months, refresh this note: check for a new Robert Walters guide, download the Hays guide (free with an email sign-up), and count 20 Seek ads for target roles in NZ and AU by hand (Seek blocks automated access).
- When negotiating, use advertised ranges from Seek for the specific city and role, not national averages.

# Related

- [Cyber career paths](/career/cyber-career-paths.md)
- [Certifications](/career/certifications.md)
- [12-month learning plan](/career/learning-plan-12-months.md)

# Open questions

- Hays FY26/27 full cyber tables: behind an email sign-up, so not read. Only the figures Hays quotes publicly are used here.
- Absolute IT: no 2026 NZ remuneration report found online; the most recent public coverage is several years old.
- Official NZ cyber workforce size: no official count found (Stats NZ, MBIE or NCSC NZ). Not gated, just not published as far as could be found.
- A Seek job-ad count of certifications named in NZ/AU pen-test and product security ads: Seek blocks automated access, so this needs doing by hand.

[^hays-nz-2026]: Hays, most in-demand jobs in NZ 2026
[^hays-fy2627]: Hays Salary Guide FY26/27 press release
[^talent-nz-2026]: Talent International, highest paying tech jobs NZ 2026
[^wts-nz]: WhatsTheSalary, NZ ICT security
[^wts-au]: WhatsTheSalary, AU ICT security
[^payscale-au-arch]: Payscale, Security Architect AU
[^rw-2026]: Robert Walters Salary Guide 2026, Australia & New Zealand (technology tables)
[^hays-it-nz]: Hays, highest paying IT jobs in NZ (FY26/27 guide)
[^learningpeople-anz]: Learning People, cyber security ANZ career market summary (training provider; treat with caution)
[^jsa]: Jobs and Skills Australia, cyber security skills in demand
[^isc2-wfs-2025]: ISC2 2025 Cybersecurity Workforce Study
[^austcyber-old]: CSO Online, AustCyber projections
[^jobicy-nz]: Jobicy, NZ penetration tester salary and demand (aggregator; treat as rough)
