---
type: Legislation
title: Scams Prevention Framework, National Anti-Scam Centre and Scamwatch
description: The Scams Prevention Framework Act 2025 imposes scam prevention duties on designated sectors (banks, telcos and digital platforms, designated May 2026; dispute resolution membership from 1 September 2026; main obligations from 31 March 2027; sector codes still being made), alongside the ACCC's National Anti-Scam Centre and Scamwatch.
resource: https://www.scamwatch.gov.au/
tags: [australia, scams, fraud, legislation, consumer-protection, social-engineering]
sources:
  - id: spf-act
    resource: https://www.legislation.gov.au/C2025A00015/asmade/text
    title: Scams Prevention Framework Act 2025 (as made)
    author: org:commonwealth-parliament
    last_modified: "2025-02-20T00:00:00Z"
  - id: spf-designation
    resource: https://www.legislation.gov.au/F2026L00627/asmade/text
    title: Competition and Consumer (Scams Prevention Framework—Regulated Sectors) Designation 2026
    author: org:commonwealth-of-australia
    last_modified: "2026-05-28T00:00:00Z"
  - id: spf-rules
    resource: https://www.legislation.gov.au/F2026L01140/asmade/text
    title: Competition and Consumer (Scams Prevention Framework) Rules 2026
    author: org:commonwealth-of-australia
    last_modified: "2026-08-31T00:00:00Z"
  - id: spf-edr
    resource: https://www.legislation.gov.au/F2026L00685/asmade/text
    title: Competition and Consumer (Scams Prevention Framework—External Dispute Resolution) Authorisation 2026
    author: org:commonwealth-of-australia
    last_modified: "2026-06-04T00:00:00Z"
  - id: spf-acma-direction
    resource: https://www.legislation.gov.au/F2026L01366/asmade/text
    title: Australian Communications and Media Authority (Scams Prevention Framework—Telecommunications Code) Direction 2026
    author: org:commonwealth-of-australia
    last_modified: "2026-10-09T00:00:00Z"
  - id: oaic-infringement
    resource: https://www.oaic.gov.au/about-the-OAIC/our-regulatory-approach/privacy-regulatory-action-policy/infringement-notices
    title: OAIC infringement notices (source for the July 2026 penalty unit value)
    author: org:oaic
    last_modified: "2026-07-01T00:00:00Z"
  - id: gtlaw-spf
    resource: https://www.gtlaw.com.au/insights/the-scams-prevention-framework-legislation-passes-parliament-time-to-get-your-house-in-order
    title: The Scams Prevention Framework legislation passes Parliament
    author: org:gilbert-tobin
    last_modified: "2025-02-14T00:00:00Z"
  - id: baker-spf
    resource: https://www.bakermckenzie.com/en/insight/publications/2026/06/australia-scams-prevention-draft-code-and-rules-released
    title: "Australia: Scams Prevention draft code and rules released"
    author: org:baker-mckenzie
    last_modified: "2026-06-01T00:00:00Z"
  - id: hsf-spf
    resource: https://www.hsfkramer.com/insights/2026-06/stage-1-of-the-scams-prevention-framework
    title: Stage 1 of the Scams Prevention Framework
    author: org:hsf-kramer
    last_modified: "2026-06-01T00:00:00Z"
  - id: ashurst-spf
    resource: https://www.ashurst.com/en/insights/scams-prevention-framework-draft-rules-and-codes-released/
    title: Scams Prevention Framework draft rules and codes released
    author: org:ashurst
    last_modified: "2026-06-01T00:00:00Z"
  - id: nasc-2025
    resource: https://www.nasc.gov.au/news/continued-action-critical-to-combat-fraud-as-annual-scam-losses-exceed-2-billion
    title: Continued action critical to combat fraud as annual scam losses exceed $2 billion
    author: org:accc-nasc
    last_modified: "2026-03-01T00:00:00Z"
  - id: targeting-scams
    resource: https://www.nasc.gov.au/system/files/targeting-scams-report-2025.pdf
    title: Targeting Scams report 2025
    author: org:accc-nasc
    last_modified: "2026-03-01T00:00:00Z"
  - id: asic-spf
    resource: https://www.asic.gov.au/regulatory-resources/scams/scams-prevention-framework
    title: ASIC - Scams Prevention Framework
    author: org:asic
  - id: treasury-spf-ed
    resource: https://consult.treasury.gov.au/c2026-765133
    title: Scams Prevention Framework codes and rules exposure draft (Treasury consultation)
    author: org:treasury
    last_modified: "2026-06-25T00:00:00Z"
  - id: ism-sep26
    resource: https://github.com/AustralianCyberSecurityCentre/ism-oscal/releases/tag/v2026.09.4
    title: ISM September 2026 changes (OSCAL release notes)
    author: org:asd
    last_modified: "2026-09-03T00:00:00Z"
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-04-13T00:00:00Z"
lesson:
  level: foundation
  time: 30 min
  objectives:
    - List the three designated sectors and the phased start dates (29 May 2026, 1 September 2026, 31 March 2027).
    - Name the six SPF principles and which regulator covers each sector.
    - State the two penalty tiers and which principles fall under each.
    - Quote the 2025 Targeting Scams loss figures and the largest scam type.
  practice:
    - Compare the AU Scams Prevention Framework with NZ's approach by reading the NZ financial sector and Netsafe concepts, and list where NZ has no equivalent duty.
    - Draft a payment-change verification checklist for a finance team based on ISM-2126 and the "How to apply it" steps.
    - Compliance-map a bank's scam controls to the six SPF principles in a one-page table, with an example control for each.
  check:
    - Why does the Act not bite until designations, rules and codes are made?
    - Which principle did the exposure draft codes leave out, and why?
    - Who is the single external dispute resolution scheme under the SPF?
  next: ["/threats/scams-and-bec.md", "/new-zealand/financial-sector-nz.md", "/practices/security-awareness-and-culture.md"]
---

# Summary

The **Scams Prevention Framework Act 2025** inserts a new Part IVF into the Competition and Consumer Act 2010 to create a whole-of-ecosystem scam regime. It received Royal Assent on **20 February 2025**, but it bites only through designations, rules and sector codes made later.[^spf-act]

Where it stands in October 2026, from the registered instruments:

- **Designation**: the *Regulated Sectors Designation 2026* (made 22 May, registered 28 May, in force from **29 May 2026**) designates **banking**, **telecommunications** and **digital platforms** (social media, internet search and instant messaging services) as regulated sectors.[^spf-designation] An earlier version of this note, citing a law firm summary, said the designation took effect on 23 May 2026; the registered instrument says it commences the day after registration, and it was registered on 28 May.[^hsf-spf]
- **Phased start**: until 1 September 2026 only the code-making and dispute resolution authorisation provisions applied. From **1 September 2026** regulated entities must also be members of the authorised external dispute resolution scheme (AFCA, authorised in June 2026). The rest of the framework, including the principles-based obligations, applies from **31 March 2027**.[^spf-designation][^spf-edr]
- **Rules**: the *Scams Prevention Framework Rules 2026* were made on 31 August 2026 and commenced 1 September 2026, setting exceptions to the sector designations.[^spf-rules]
- **Codes**: sector codes are not yet made. Treasury released exposure draft codes and rules in late May 2026 (Treasury's pages give 27 or 28 May): common code obligations for all sectors with specific obligations for banks and digital platforms, a separate draft telecommunications code and draft rules. Consultation closed 25 June 2026.[^treasury-spf-ed][^baker-spf][^ashurst-spf] On 6 October 2026 the Communications Minister directed ACMA to advise on the telecommunications sector code, including implementation timeframes.[^spf-acma-direction] ASIC says most SPF obligations commence on 31 March 2027 and "additional obligations are expected to commence by the end of 2027".[^asic-spf] A re-check on 13 December 2026 found no sector code made or registered yet; ASIC's page still describes the codes and rules as being developed and gives the same dates.[^asic-spf]

The ACCC is the general regulator and the sector regulator for digital platforms; ACMA is sector regulator for telcos and ASIC for banks. AFCA is the single external dispute resolution scheme.[^asic-spf]

# The six SPF principles

Regulated entities must take reasonable steps to:

1. **Govern**: documented scam prevention policies, board accountability, annual certification.
2. **Prevent** scams reaching consumers.
3. **Detect** scams and identify impacted consumers.
4. **Report** actionable scam intelligence to the ACCC (and receive it).
5. **Disrupt** scams and prevent losses.
6. **Respond**: accessible complaint handling and dispute resolution, with consumers able to go to AFCA.

The exposure draft sector codes turn five of the six principles (all except reporting, which gets separate consultation) into mandatory, penalty-backed obligations.[^ashurst-spf]

# Penalties

The Act sets two tiers for bodies corporate:[^spf-act]

- **Tier 1** (breaches of the prevent, detect, disrupt and respond principles): the greater of **159,745 penalty units**, 3 times the benefit, or **30% of adjusted turnover**.
- **Tier 2** (breaches of the govern and report principles, and of SPF codes): the greater of **31,950 penalty units**, 3 times the benefit, or **10% of adjusted turnover**.

159,745 penalty units was pitched as $50 million when the Act passed; at the July 2026 penalty unit value of $364 it is about $58 million.[^gtlaw-spf][^oaic-infringement] An earlier version of this note described the top tier simply as "$50 million"; the Act fixes it in penalty units, so the dollar figure rises with indexation. Entities that breach their obligations can also be liable to compensate consumers through dispute resolution. A Treasury position paper floated automatic reimbursement for verified losses under $3,000; that is a proposal only.[^baker-spf]

# National Anti-Scam Centre (NASC) and Scamwatch

- The **NASC**, run by the ACCC since July 2023, coordinates government, industry and law enforcement, runs fusion cells on specific scam types, and shares intelligence.
- **Scamwatch** (scamwatch.gov.au) is the public reporting and awareness site.
- **2025 losses**: the Targeting Scams report (March 2026) recorded **$2.18 billion** in reported losses across Scamwatch, ReportCyber, AFCX, IDCARE and ASIC, from 274,577 reports involving financial loss (481,523 reports in total), up 7.8% on 2024 but 29.7% below the 2022 peak of $3.1 billion. Investment scams were largest at $837.7 million, followed by payment redirection, romance, phishing and remote access scams.[^nasc-2025][^targeting-scams]

# Why this belongs in a cyber brain

Scams and cybercrime overlap: business email compromise, deepfake voice and video impersonation, credential phishing, remote access scams and account takeover all end in fraudulent payments. ASD's September 2026 ISM added a control (ISM-2126) requiring staff who handle banking details, payments or account changes to be told that voice and video can be synthetically generated, and to verify requestors through a pre-established method or independent trusted channel.[^ism-sep26]

# For penetration testers

- **Social engineering tests** of payment and account-change processes (call-back verification, helpdesk password resets, supplier bank detail changes) map directly to ISM-2126 and to the SPF "prevent" and "detect" principles for banks and telcos.[^ism-sep26]
- **Deepfake pretexting** is in scope for some red team engagements now, but needs explicit written authorisation, named targets and clear limits, because impersonating real people raises legal and ethical issues beyond a normal phishing test.
- Regulated entities will want evidence their scam controls work before 31 March 2027, which creates demand for testing of fraud detection and customer authentication flows.

# How to apply it

1. Implement out-of-band verification for all supplier bank detail changes and urgent payment requests.
2. Train finance staff and executive assistants on deepfake voice and video impersonation.
3. Report scams impersonating your organisation to Scamwatch and the relevant platform.

# Relevance to physical security products

Physical-security and building-technology vendors are not a designated sector, so they have no direct obligations. Like any business they are a target for invoice and payment redirection fraud and brand impersonation (fake job offers, fake support), where the ISM-2126 call-back control is cheap and effective.

# Related

- [Cyber Security Strategy 2023–2030](/australia/cyber-security-strategy-2023-2030.md)
- [APRA CPS 234 and CPS 230](/australia/apra-cps-234-and-cps-230.md)
- [ASD and ACSC](/australia/asd-acsc.md)
- [Identity and MFA](/practices/identity-and-mfa.md)
- [Scams and BEC](/threats/scams-and-bec.md)
- [Security awareness and culture](/practices/security-awareness-and-culture.md)

# Open questions

- **Awaiting:** the banking, telco and digital platform SPF codes. Most obligations start 31 March 2027 with more expected by the end of 2027; which code obligations fall in which phase is set when the codes are made. Still not made at the 13 December 2026 re-check. Re-check in April 2027, after the 31 March start.
- **Awaiting:** any designation of further sectors (e.g. superannuation, cryptocurrency exchanges, payment providers). No timetable has been announced.
- **Awaiting:** the outcome of the separate consultation on SPF reporting obligations.

[^spf-act]: Scams Prevention Framework Act 2025 (as made), ss 58FK and 58FL (read directly from the Federal Register of Legislation)
[^spf-designation]: Competition and Consumer (Scams Prevention Framework—Regulated Sectors) Designation 2026, F2026L00627, ss 101-103 (read directly)
[^spf-rules]: Competition and Consumer (Scams Prevention Framework) Rules 2026, F2026L01140, s 1-2 (read directly)
[^spf-edr]: Competition and Consumer (Scams Prevention Framework—External Dispute Resolution) Authorisation 2026, F2026L00685 (register entry only)
[^spf-acma-direction]: Australian Communications and Media Authority (Scams Prevention Framework—Telecommunications Code) Direction 2026, F2026L01366 (read directly)
[^oaic-infringement]: OAIC infringement notices (penalty unit value $364 as at July 2026)
[^gtlaw-spf]: The Scams Prevention Framework legislation passes Parliament
[^baker-spf]: Australia: Scams Prevention draft code and rules released
[^hsf-spf]: Stage 1 of the Scams Prevention Framework
[^ashurst-spf]: Scams Prevention Framework draft rules and codes released
[^nasc-2025]: Continued action critical to combat fraud as annual scam losses exceed $2 billion (page blocked automated access and is not archived; figures checked against the report itself)
[^targeting-scams]: Targeting Scams report 2025, National Anti-Scam Centre, March 2026 (PDF read via Wayback Machine snapshot of 27 August 2026)
[^asic-spf]: ASIC - Scams Prevention Framework (read directly, 10 October 2026 and again 13 December 2026)
[^treasury-spf-ed]: Scams Prevention Framework codes and rules exposure draft, Treasury consultation hub (as summarised by web search; Treasury pages give opening dates of 27 and 28 May 2026)
[^ism-sep26]: ISM September 2026 changes (OSCAL release notes), ISM-2126
