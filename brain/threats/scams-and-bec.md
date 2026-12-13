---
type: Concept
title: Scams and business email compromise
description: How business email compromise, payment redirection and investment scams work, what they cost Australians and New Zealanders, and the controls that stop them.
tags: [scams, bec, fraud, social-engineering, email, australia, new-zealand]
sources:
  - id: asd-actr-2425
    resource: https://www.cyber.gov.au/about-us/view-all-content/reports-and-statistics/annual-cyber-threat-report-2024-2025
    title: ASD Annual Cyber Threat Report 2024-2025
    author: org:australian-signals-directorate
    last_modified: "2025-10-14T00:00:00Z"
  - id: nextcyber-actr
    resource: https://www.nextcyber.com.au/insights/asd-cyber-threat-report-2024-25
    title: ASD Cyber Threat Report 2024-25 - the data in five charts
    author: org:next-cyber
  - id: cyberdaily-actr
    resource: https://www.cyberdaily.au/security/12768-annual-cyber-threat-report-2024-2025-by-the-numbers
    title: Annual Cyber Threat Report 2024-25 by the numbers
    author: org:cyber-daily
  - id: ncsc-ctr-2026
    resource: https://www.ncsc.govt.nz/assets/insights/Documents/NCSC-CyberReport_2026-RGB-18092026.pdf
    title: NCSC Cyber Threat Report 2026
    author: org:ncsc-nz
    last_modified: "2026-09-18T00:00:00Z"
  - id: ncsc-q1-2026
    resource: https://www.ncsc.govt.nz/insights-and-research/insights-reports/quarter-one-cyber-security-insights-2/
    title: Quarter One Cyber Security Insights 2026
    author: org:ncsc-nz
  - id: ncsc-q2-2026
    resource: https://www.ncsc.govt.nz/insights-and-research/insights-reports/quarter-two-cyber-security-insights-2026/
    title: Quarter Two Cyber Security Insights 2026
    author: org:ncsc-nz
  - id: ncsc-consumer-2025
    resource: https://www.ncsc.govt.nz/news/research-indicates-online-threats-cost-new-zealanders-1-6-billion-in-2024/
    title: Research indicates online threats cost New Zealanders $1.6 billion in 2024
    author: org:ncsc-nz
  - id: wiki-nasc
    resource: https://en.wikipedia.org/wiki/National_Anti-Scam_Centre
    title: National Anti-Scam Centre (Wikipedia)
    author: org:wikipedia
  - id: arup-cnn
    resource: https://edition.cnn.com/2024/05/16/tech/arup-deepfake-scam-loss-hong-kong-intl-hnk/index.html
    title: British engineering giant Arup revealed as $25 million deepfake scam victim (CNN)
    author: org:cnn
    last_modified: "2024-05-17T00:00:00Z"
  - id: scamwatch-ts-2025
    resource: https://www.scamwatch.gov.au/research-and-resources/targeting-scams-report
    title: "Targeting scams: report of the National Anti-Scam Centre on scams data and activity 2025 - key figures (Scamwatch, ACCC; read via Wayback Machine snapshot of 5 October 2026)"
    author: org:accc
    last_modified: "2026-03-30T00:00:00Z"
  - id: ap-plus-cop
    resource: https://itbrief.com.au/story/confirmation-of-payee-passes-150-million-checks-in-year
    title: Confirmation of Payee passes 150 million checks in year (IT Brief, reporting Australian Payments Plus)
    author: org:it-brief
    last_modified: "2026-07-09T00:00:00Z"
  - id: anz-nz-cop
    resource: https://www.anz.co.nz/banking-with-anz/banking-safely/fraud-protection/confirmation-payee/
    title: Confirmation of Payee (ANZ New Zealand)
    author: org:anz-nz
  - id: bakermck-spf-2026
    resource: https://www.bakermckenzie.com/en/insight/publications/2026/06/australia-scams-prevention-draft-code-and-rules-released
    title: Australia - Scams Prevention draft code and rules released (Baker McKenzie, 17 June 2026)
    author: org:baker-mckenzie
    last_modified: "2026-06-17T00:00:00Z"
  - id: nasc-ts-2025
    resource: https://www.nasc.gov.au/news/continued-action-critical-to-combat-fraud-as-annual-scam-losses-exceed-2-billion
    title: Continued action critical to combat fraud as annual scam losses exceed $2 billion (National Anti-Scam Centre, Targeting Scams Report 2025)
    author: org:accc
  - id: eftsure-bec-2025
    resource: https://www.eftsure.com/blog/industry-news/$167m-lost-in-2025-why-bec-scams-keep-costing-australians/
    title: $167M lost in 2025 - why BEC scams keep costing Australians (Eftsure)
    author: org:eftsure
  - id: treasury-ts-2024
    resource: https://ministers.treasury.gov.au/ministers/stephen-jones-2022/media-releases/scam-losses-slashed-over-1-billion-under-labors-anti
    title: Scam losses slashed by over $1 billion (Assistant Treasurer, 11 March 2025)
    author: org:australian-treasury
    last_modified: "2025-03-11T00:00:00Z"
  - id: bizgov-actr-2526
    resource: https://business.gov.au/news/annual-cyber-threat-report-2025-26
    title: Annual Cyber Threat Report 2025-26 (business.gov.au summary)
    author: org:australian-government
    last_modified: "2026-10-28T00:00:00Z"
  - id: spf-rules-2026
    resource: https://www.legislation.gov.au/F2026L01140
    title: Competition and Consumer (Scams Prevention Framework) Rules 2026 (F2026L01140)
    author: org:australian-government
    last_modified: "2026-08-31T00:00:00Z"
  - id: gt-spf-2026
    resource: https://www.gtlaw.com.au/insights/click-here-australias-scam-prevention-framework-takes-shape
    title: Australia's Scams Prevention Framework takes shape (Gilbert + Tobin)
    author: org:gilbert-and-tobin
  - id: hsf-spf-2026
    resource: https://www.hsfkramer.com/insights/2026-06/stage-1-of-the-scams-prevention-framework
    title: Stage 1 of the Scams Prevention Framework (HSF Kramer)
    author: org:hsf-kramer
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-04-30T00:00:00Z"
lesson:
  level: foundation
  time: 40 min
  objectives:
    - Describe the four steps of business email compromise and its common variants.
    - Recognise investment, impersonation, remote-access and deepfake-assisted scams.
    - Summarise what scams cost Australians and New Zealanders, and the 2025 reversal in Australian losses.
    - List the controls that stop payment redirection.
  practice:
    - Write an out-of-band verification procedure for any change of supplier bank details, using a number already on file.
    - Check your own email domain (or a test domain you own) for SPF, DKIM and DMARC, and note what p=reject would need.
    - "Run a paper tabletop: finance gets an urgent video call from the CEO asking for a confidential transfer. Walk through the code word or call-back routine."
  check:
    - Why do attackers set mailbox rules during a BEC?
    - What happened to Australian reported scam losses in 2025 compared with 2024?
    - What does confirmation of payee check in NZ, and what does it not check?
  next: ["/practices/email-security.md", "/practices/security-awareness-and-culture.md", "/australia/scams-prevention-framework.md"]
---

# Summary

Scams are the highest-volume cyber harm in both countries, and **business email compromise (BEC)** is the most expensive thing that routinely happens to ordinary businesses. Neither needs malware or a technical exploit: they work by persuading a person to move money or hand over credentials.

- In Australia, 34% of business cybercrime reports to ASD in 2024-25 were email-related, and BEC with financial loss alone was 15%.[^asd-actr-2425][^nextcyber-actr]
- In NZ, "scams and fraud" was the single largest incident category in 2025/26 (1,566 of 4,304 general-triage incidents).[^ncsc-ctr-2026]

# The main patterns

## Business email compromise and payment redirection

1. Attacker gets into a mailbox (phished password, infostealer, or MFA fatigue) or registers a look-alike domain.
2. They watch invoice and payment conversations, often setting mailbox rules to hide replies.
3. At the right moment they send "updated bank details" from the real or spoofed account.
4. The money goes to a mule account and is moved on within hours.

Variants: CEO/CFO impersonation ("urgent, confidential transfer"), payroll redirection (changing an employee's bank account), supplier impersonation, and property settlement fraud.

## Investment scams

Fake trading platforms, crypto "opportunities", and fake celebrity endorsements on social media. Victims are shown fake gains, then asked for "fees" or "tax" to withdraw. Losses per victim are high. In NZ, a handful of large incidents make up most reported loss: in Q1 2026, 42 incidents of $10,000 or more accounted for 97% of $5.6m reported loss.[^ncsc-q1-2026]

## Impersonation and remote-access scams

Calls or texts pretending to be a bank, telco, government agency, or a breached company (Qantas warned customers about scammers using its breach as a hook). Often end with the victim installing remote-access software.

## Deepfake-assisted fraud

In early 2024, an Arup employee in Hong Kong transferred about US$25 million across multiple transactions after a video call in which senior staff were deepfaked.[^arup-cnn] NCSC NZ now expects AI-generated audio and video, and AI phone agents, as normal parts of scams.[^ncsc-ctr-2026] See [AI-enabled threats](/threats/ai-enabled-threats.md).

# What it costs

## Australia

| Measure | Figure | Source |
| --- | --- | --- |
| Average self-reported cybercrime cost, small business (2024-25) | $56,600 (+14%) | ASD[^cyberdaily-actr] |
| Average, large business (2024-25) | $202,700 (+219%), driven by BEC; large-business BEC losses up 138% | ASD[^nextcyber-actr] |
| Average, individual (2024-25) | $33,000 (+8%) | ASD[^cyberdaily-actr] |
| Average self-reported cost, small / medium / large business (2025-26) | $55,400 / $141,300 (+45%) / $148,100 (down 27%); all businesses $93,500 (+16%) | ASD 2025-26[^bizgov-actr-2526] |
| Most reported cybercrime for individuals | Identity fraud 30%, online shopping fraud 13%, online banking fraud 10% | ASD[^nextcyber-actr] |
| Reported scam losses 2022 | $3.1 billion (record peak) | Targeting Scams[^scamwatch-ts-2025] |
| Reported scam losses 2023 | $2.7 billion | Targeting Scams[^scamwatch-ts-2025] |
| Reported scam losses 2024 | $2.0 billion (down over 25%) | Targeting Scams 2024[^treasury-ts-2024][^scamwatch-ts-2025] |
| Reported scam losses 2025 | $2.18 billion (up 7.8%) from 481,523 reports (down 2.3%) | Targeting Scams 2025[^scamwatch-ts-2025] |
| Investment scam losses 2025 | $837.7 million (largest category; down from $945 million in 2024) | Targeting Scams 2025[^scamwatch-ts-2025] |
| Payment redirection (BEC) losses 2025 | $166.8 million (second largest; up from $152.6 million) | Targeting Scams 2025[^scamwatch-ts-2025] |
| Other top-five categories 2025 | Romance $139.9m, phishing $97.6m, remote access $69.9m; the top five made up 60% of losses (71% in 2024) | Targeting Scams 2025[^scamwatch-ts-2025] |

The 2025-26 ASD figures (released 28 October 2026) show the large-business average falling back from the 2024-25 BEC-driven spike, while medium businesses rose. The summaries checked did not break out BEC separately for 2025-26, so the 2024-25 BEC figures above are the latest BEC-specific ones here.[^bizgov-actr-2526]

The National Anti-Scam Centre (NASC), set up in July 2023 inside the ACCC with $58 million in funding, publishes the annual **Targeting Scams** report combining Scamwatch, ReportCyber, IDCARE, Australian Financial Crimes Exchange (AFCX) and ASIC data.[^wiki-nasc][^scamwatch-ts-2025] Reported losses fell in 2023 and 2024 from the 2022 peak, to about **$2.0 billion** in 2024.[^treasury-ts-2024][^scamwatch-ts-2025] The trend then **reversed**: Targeting Scams 2025, published on 30 March 2026, put 2025 losses at **$2.18 billion, up 7.8%**, even though report numbers fell 2.3%.[^scamwatch-ts-2025] The NASC release adds that 274,577 reports involved a loss and that losses are still 29.7% below the 2022 peak.[^nasc-ts-2025] Investment scams are still the largest category, and payment redirection (the main BEC loss type) rose to second place, one of only two top-five categories that grew.[^scamwatch-ts-2025][^eftsure-bec-2025]

## New Zealand

| Measure | Figure | Source |
| --- | --- | --- |
| Direct losses reported to NCSC, 2025/26 | $23.8m (down from $26.9m) | NCSC[^ncsc-ctr-2026] |
| Scams/fraud losses, Q1 2026 | ~$3.8m of $5.6m total | NCSC[^ncsc-q1-2026] |
| Scams/fraud losses, Q2 2026 | ~$860k of $2.7m total; unauthorised access $1.3m | NCSC[^ncsc-q2-2026] |
| Estimated total cost of online threats to New Zealanders, 2024 | ~$1.6 billion (survey estimate) | NCSC[^ncsc-consumer-2025] |

NCSC notes many people now report scams straight to their bank rather than to NCSC, so NCSC numbers understate the problem.[^ncsc-ctr-2026]

# Regulatory response

- **Australia:** the Scams Prevention Framework Act took effect in February 2025. It sets principles (governance, prevent, detect, report, disrupt, respond) for designated sectors. The designation of the first sectors (banks, telcos and digital platforms) took effect on 23 May 2026, and Treasury released draft SPF rules and sector codes for consultation on 28 May 2026.[^hsf-spf-2026][^bakermck-spf-2026] Regulated entities had to join the external dispute resolution scheme (AFCA) by 1 September 2026, and most obligations are expected to start on 31 March 2027, with civil penalties up to $50 million and a private right of action.[^hsf-spf-2026][^bakermck-spf-2026] The final SPF Rules were made on 31 August 2026 and started on 1 September 2026; the broader obligations still start on 31 March 2027.[^spf-rules-2026][^gt-spf-2026]
- **Australia, confirmation of payee:** the industry name-check service launched in July 2025. By July 2026 it had been used more than 150 million times and was live at more than 100 financial institutions.[^ap-plus-cop]
- **New Zealand, confirmation of payee:** banks began rolling it out from late 2024 through the industry body GetVerified. It checks first-time domestic payments; international, same-day cleared and ATM payments are not checked.[^anz-nz-cop]

# What it means in NZ/AU

- BEC is the threat most likely to cost a mid-sized ANZ business real money this year.
- Every large breach (Optus, Medibank, Latitude, Qantas, MMH) becomes a scam campaign afterwards, because criminals now hold accurate personal details to make approaches convincing.
- For a product company, your customers' finance teams and your own accounts payable are targets. So are your support lines (see [Qantas 2025](/threats/case-qantas-2025.md)).

# How to apply it

- **Out-of-band verification for any change of bank details**, using a phone number already on file, never one from the email. Make it policy, not discretion.
- **Phishing-resistant MFA** on email; block legacy authentication; alert on new inbox forwarding rules. See [Identity and MFA](/practices/identity-and-mfa.md).
- **DMARC at p=reject** for your domains, and monitoring for look-alike domains. See [Email security](/practices/email-security.md).
- **Dual authorisation** for payments over a threshold, and for any new payee.
- **Train finance, payroll and help desk staff with real local examples**, including voice and video deepfakes. Agree a code word or call-back routine for executive requests.
- **Report fast:** banks can sometimes recall a transfer if told within hours.

# Related

- [AI-enabled threats](/threats/ai-enabled-threats.md)
- [Superannuation credential stuffing 2025](/threats/case-superannuation-credential-stuffing-2025.md)
- [Lessons from ANZ incidents](/threats/lessons-from-anz-incidents.md)

# Open questions

- SPF Rules: done (made 31 August 2026, in force 1 September 2026).[^spf-rules-2026]
- **Awaiting:** final SPF sector codes (drafts released 28 May 2026; no registered final codes found on 13 December 2026) and the start of most obligations on 31 March 2027. Re-check by 30 April 2027.
- **Awaiting:** Targeting Scams 2026 (usually published around March). Re-check by 30 April 2027.
- Not yet researched: whether NZ has an annual scam-loss total comparable to Targeting Scams (for example from the NZ Banking Association or Police). Nothing in this concept depends on it.

[^asd-actr-2425]: ASD Annual Cyber Threat Report 2024-2025
[^nextcyber-actr]: ASD Cyber Threat Report 2024-25 - the data in five charts
[^cyberdaily-actr]: Annual Cyber Threat Report 2024-25 by the numbers
[^ncsc-ctr-2026]: NCSC Cyber Threat Report 2026
[^ncsc-q1-2026]: Quarter One Cyber Security Insights 2026
[^ncsc-q2-2026]: Quarter Two Cyber Security Insights 2026
[^ncsc-consumer-2025]: Research indicates online threats cost New Zealanders $1.6 billion in 2024
[^wiki-nasc]: National Anti-Scam Centre (Wikipedia)
[^arup-cnn]: British engineering giant Arup revealed as $25 million deepfake scam victim (CNN)
[^nasc-ts-2025]: Continued action critical to combat fraud as annual scam losses exceed $2 billion (NASC, March 2026; read as indexed, site blocks automated access)
[^eftsure-bec-2025]: $167M lost in 2025 - why BEC scams keep costing Australians (Eftsure)
[^treasury-ts-2024]: Scam losses slashed by over $1 billion (Assistant Treasurer, 11 March 2025)
[^hsf-spf-2026]: Stage 1 of the Scams Prevention Framework (HSF Kramer, June 2026)
[^scamwatch-ts-2025]: Targeting scams report 2025 - key figures (Scamwatch / ACCC, 30 March 2026)
[^ap-plus-cop]: Confirmation of Payee passes 150 million checks in year (IT Brief, 9 July 2026)
[^anz-nz-cop]: Confirmation of Payee (ANZ New Zealand)
[^bizgov-actr-2526]: Annual Cyber Threat Report 2025-26 (business.gov.au, 28 October 2026)
[^spf-rules-2026]: Competition and Consumer (Scams Prevention Framework) Rules 2026 (F2026L01140)
[^gt-spf-2026]: Australia's Scams Prevention Framework takes shape (Gilbert + Tobin)
[^bakermck-spf-2026]: Australia - Scams Prevention draft code and rules released (Baker McKenzie, 17 June 2026)
