---
type: Framework
title: DoD 8140, the DCWF and ANZ cyber workforce initiatives
description: How the US DoD 8140 policy series and the DoD Cyber Workforce Framework (74 work roles, seven workforce elements) set qualification rules that drive global certification demand, plus Australia's workforce professionalisation work and New Zealand's comparatively thin workforce policy.
resource: https://dowcio.war.gov/Cyber-Workforce/DCWF
tags: [workforce, career, certification, us, australia, new-zealand]
sources:
  - id: dcwf
    resource: https://dowcio.war.gov/Cyber-Workforce/DCWF
    title: DoD Cyber Workforce Framework (read via search excerpt; the site blocks automated reads)
    author: org:us-dod
  - id: dodm-8140-03
    resource: https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodm/814003p.PDF
    title: DoD Manual 8140.03, Cyberspace Workforce Qualification and Management Program (read via search excerpts)
    author: org:us-dod
    last_modified: "2023-02-15T00:00:00Z"
  - id: dod-quals
    resource: https://public.cyber.mil/wid/dod8140/qualifications-matrices
    title: DoD 8140 qualifications matrices (read via search excerpt)
    author: org:us-dod
  - id: dcwf-com
    resource: https://dcwf-com.pages.dev/8140-03/
    title: 8140.03 implementation (third-party explainer, not a DoD site)
    author: org:dcwf-com
  - id: comptia-8140
    resource: https://www.comptia.org/en-us/blog/creating-practical-pathways-with-dodm-8140.03
    title: Creating practical pathways with DoDM 8140.03 (vendor blog; read via search excerpt)
    author: org:comptia
  - id: nice-changelog
    resource: https://www.nist.gov/itl/applied-cybersecurity/nice/nice-framework-resource-center/nice-framework-history-and-change-logs
    title: NICE Framework history and change logs
    author: org:nist
  - id: au-h2
    resource: https://www.homeaffairs.gov.au/cyber-security-subsite/files/horizon-2-action-plan.pdf
    title: 2023-2030 Australian Cyber Security Strategy, Horizon 2 Action Plan
    author: org:home-affairs
    last_modified: "2026-06-11T00:00:00Z"
  - id: au-review
    resource: https://www.homeaffairs.gov.au/cyber-security-subsite/files/2025-css-review-transition-from-h1-to-h2.pdf
    title: 2025 Review - Transition from Horizon 1 to Horizon 2
    author: org:home-affairs
  - id: csspif
    resource: https://business.gov.au/grants-and-programs/cyber-security-skills-partnership-innovation-fund
    title: Cyber Security Skills Partnership Innovation Fund
    author: org:business-gov-au
  - id: nz-strategy
    resource: https://www.dpmc.govt.nz/sites/default/files/2026-02/nz-cyber-security-strategy-2026-30.pdf
    title: New Zealand's Cyber Security Strategy 2026-2030
    author: org:dpmc
    last_modified: "2026-02-23T00:00:00Z"
  - id: nz-action
    resource: https://www.dpmc.govt.nz/sites/default/files/2026-02/nz-cyber-security-action-plan-2026-27.pdf
    title: New Zealand's Cyber Security Action Plan 2026-2027
    author: org:dpmc
    last_modified: "2026-02-23T00:00:00Z"
  - id: hnz-academy
    resource: https://tewhatuora.govt.nz/health-services-and-programmes/cyber-hub/cyber-academy
    title: Health NZ Cyber Security Academy (read via search excerpt)
    author: org:health-nz
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-12-13T00:00:00Z"
lesson:
  level: foundation
  time: 30 min
  objectives:
    - Explain what DoDM 8140.03 requires and why it shapes the global certification market.
    - Describe how the DCWF relates to the NICE Framework.
    - Summarise Australia's workforce professionalisation work and New Zealand's position.
  practice:
    - Look up one DCWF work role close to your target and list the foundational qualification options at each proficiency level in the current matrix.
  check:
    - What are the two kinds of qualification under DoDM 8140.03?
    - Which organisation won Australia's 2025 grant to pilot a cyber professionalisation scheme?
  next: ["/bodies-of-knowledge/nice-framework.md", "/career/certifications.md", "/career/anz-job-market.md"]
---

# Summary

The US Department of Defense (whose CIO pages now also appear under a Department of War domain)[^dcwf] runs the biggest single cyber workforce qualification regime in the world. Its rules, set by the **DoD 8140** policy series and built on the **DoD Cyber Workforce Framework (DCWF)**, decide which certifications, courses and degrees count for each cyber job in the department. Because so many people and suppliers work to those rules, the list of approved certifications shapes what certification bodies build and what training providers sell worldwide.

Australia and New Zealand have nothing comparable. Australia is piloting a professionalisation scheme; New Zealand's 2026 strategy says almost nothing about workforce.

# DoD 8140 and the DCWF

## The policy series

- **DoDD 8140.01** sets the overall cyberspace workforce policy; **DoDI 8140.02** identifies the workforce and its elements; **DoDM 8140.03** is the manual that sets qualification requirements.[^dcwf-com]
- DoDM 8140.03 took effect on **15 February 2023** and replaced the old DoD 8570.01-M approach.[^dodm-8140-03][^dcwf-com]
- The shift is from "hold one of these certifications" (8570) to showing capability through a mix of qualifications tied to specific work roles.[^comptia-8140]

## The DCWF

- The DoD CIO page describes the DCWF as **seven workforce elements and 74 work roles**.[^dcwf] The elements named in third-party guides are Cyber IT, Cybersecurity, Cyber Effects, Cyber Intelligence, Cyber Enablers, Software Engineering, and Data/AI.[^dcwf-com]
- The DCWF and NICE share roots. In NICE v2.0.0 (March 2025), NIST removed the Cyberspace Effects and Cyberspace Intelligence categories from NICE because they now live in the DCWF.[^nice-changelog] So the DCWF is a superset: NICE's civilian roles plus military offensive, intelligence, software and data roles.

## Qualification requirements

- Each person in a coded work role needs a **foundational qualification** and a **residential qualification** (on-the-job readiness).[^dcwf-com]
- Foundational qualification options are an **education** degree, a **training** course or a **personnel certification**, each mapped to a work role at a **basic, intermediate or advanced** proficiency level. An option at a higher level also counts for lower levels, and DoD components may set stricter combinations.[^dod-quals]
- The current foundational qualification policy version found was **v2.1, effective 19 September 2025**.[^dod-quals]
- Implementation milestones (from a third-party explainer, so check against DoD memos): cybersecurity workforce foundational deadline 15 February 2025; foundational deadline for the remaining elements and residential deadline for cybersecurity 15 February 2026; residential deadline for the remaining elements **15 February 2027**. Individuals have nine months for foundational and twelve months for residential qualification after assignment.[^dcwf-com]

## Why it drives certification demand

Certifications are the cheapest and fastest of the three foundational options, so the approved list in the DoD matrix effectively becomes a buyer's guide for a very large workforce. In practice certification bodies chase a place on that list, and US-linked employers worldwide (including in ANZ defence and government supply chains) tend to ask for the same certifications. When you see a job ad asking for "8140-compliant" certifications, this is why. Before choosing a certification on that basis, check the current matrix for the specific work role and level; see [certifications](/career/certifications.md).

# Australia

- The 2023-2030 Cyber Security Strategy's Shield 5 includes **Action 17: Grow and professionalise our national cyber workforce**.[^au-review]
- Horizon 1 delivered: migration changes to attract cyber talent (the Skills in Demand and National Innovation visas, with critical cyber occupations on the Targeted Core Skills Occupation List announced December 2024); **Inclusive Cyber Security Recruitment Guidance** (October 2025) developed with the Behavioural Economics Team of the Australian Government; and an industry **Cyber Workforce Playbook** from the Executive Cyber Council's working group after the first Cyber Workforce Summit in 2024.[^au-review]
- **Professionalisation framework**: in November 2025 the Australian Computer Society and its consortium won a $1.9 million grant (Growing and Professionalising the Cyber Security Industry Program) to design, promote and pilot a professionalisation scheme for the cyber workforce.[^au-review]
- Horizon 2 (2026-2028) commits to explore a **national rollout** of that professionalisation framework after the pilot is reviewed, with the review to be finalised in **June 2027**.[^au-h2]
- The earlier **Cyber Security Skills Partnership Innovation Fund**, part of the 2020 strategy's workforce growth program, funded industry and education partnerships with grants of $250,000 to $3 million at 50% co-funding; round 2 is closed.[^csspif]
- The review notes that 2021 Census data showed women were only 17% of cyber security professionals, and 5% of cyber security architects.[^au-review]

# New Zealand

- New Zealand's **Cyber Security Strategy 2026-2030** and its **2026-2027 Action Plan** (both approved by Cabinet on 23 February 2026) contain no workforce or skills action. A text search of both documents found no use of "workforce", "skills" or "talent"; the 15 actions focus on incident reporting, critical infrastructure, government security, legislation and international partnership.[^nz-strategy][^nz-action] See [NZ cyber security strategy](/new-zealand/nz-cyber-security-strategy.md).
- Workforce efforts are sector or employer led. For example, Health New Zealand runs a national Cyber Security Academy as a pathway for recruits into the digital health workforce.[^hnz-academy]
- The public service uses SFIA as its capability framework (see [SFIA](/bodies-of-knowledge/sfia.md)), and former IT Professionals NZ members now sit inside the ACS, so the Australian professionalisation pilot may in practice reach NZ practitioners too.

# Related

- [NICE Framework](/bodies-of-knowledge/nice-framework.md)
- [Certifications](/career/certifications.md)
- [ANZ job market](/career/anz-job-market.md)
- [Australian Cyber Security Strategy](/australia/cyber-security-strategy-2023-2030.md)

# Open questions

- How far DoDM 8140.03 qualification rules flow down to defence contractors (including ANZ suppliers to US programmes) was not confirmed from the manual text, which could not be fetched.
- **Awaiting:** review of Australia's professionalisation pilot (to be finalised June 2027) and any decision on a national rollout.
- Whether the government formed after the November 2026 election adds workforce measures to the action plan.

[^dcwf]: DoD CIO, DoD Cyber Workforce Framework, via search excerpt
[^dodm-8140-03]: DoD Manual 8140.03, via search excerpts
[^dod-quals]: DoD 8140 qualifications matrices, via search excerpt
[^dcwf-com]: DCWF.com, 8140.03 implementation (third-party explainer)
[^comptia-8140]: CompTIA, Creating practical pathways with DoDM 8140.03, via search excerpt
[^nice-changelog]: NIST, NICE Framework history and change logs
[^au-h2]: Home Affairs, Horizon 2 Action Plan
[^au-review]: Home Affairs, 2025 Review, transition from Horizon 1 to Horizon 2 (Action 17)
[^csspif]: business.gov.au, Cyber Security Skills Partnership Innovation Fund
[^nz-strategy]: DPMC, New Zealand's Cyber Security Strategy 2026-2030
[^nz-action]: DPMC, Cyber Security Action Plan 2026-2027
[^hnz-academy]: Health NZ, Cyber Security Academy, via search excerpt
