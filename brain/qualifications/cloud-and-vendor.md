---
type: Certification
title: Cloud and vendor security certifications
description: CSA CCSK v5, ISC2 CCSP, AWS Security Specialty (SCS-C03), Microsoft security certs after the AZ-500 retirement (SC-500, SC-100, SC-200, SC-300, SC-401, SC-900), Google Professional Cloud Security Engineer, and Kubernetes CKS.
resource: https://cloudsecurityalliance.org/education/ccsk
tags: [qualifications, certifications, cloud, ccsk, ccsp, aws, azure, microsoft, google-cloud, kubernetes]
sources:
  - id: ccsk
    resource: https://cloudsecurityalliance.org/education/ccsk
    title: CSA, Certificate of Cloud Security Knowledge (CCSK)
    author: org:cloud-security-alliance
  - id: ccsk-faq
    resource: https://exams.cloudsecurityalliance.org/en/faq
    title: CSA exams FAQ
    author: org:cloud-security-alliance
  - id: isc2-ccsp-outline
    resource: https://www.isc2.org/certifications/ccsp/ccsp-certification-exam-outline
    title: ISC2 CCSP exam outline (effective 1 Aug 2026)
    author: org:isc2
  - id: isc2-pricing
    resource: https://www.isc2.org/Register-for-Exam/ISC2-Exam-Pricing
    title: ISC2 exam pricing (checked 13 Dec 2026)
    author: org:isc2
  - id: aws-scs
    resource: https://aws.amazon.com/certification/certified-security-specialty/
    title: AWS Certified Security - Specialty
    author: org:aws
  - id: aws-scs-guide
    resource: https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html
    title: AWS Certified Security - Specialty (SCS-C03) exam guide
    author: org:aws
  - id: ms-az500
    resource: https://learn.microsoft.com/en-us/credentials/certifications/azure-security-engineer/
    title: Microsoft Learn, Azure Security Engineer Associate (retired)
    author: org:microsoft
  - id: ms-sc500
    resource: https://learn.microsoft.com/en-us/credentials/certifications/cloud-and-ai-security-engineer-associate/
    title: Microsoft Learn, Cloud and AI Security Engineer Associate (SC-500)
    author: org:microsoft
  - id: ms-sc100
    resource: https://learn.microsoft.com/en-us/credentials/certifications/cybersecurity-architect-expert/
    title: Microsoft Learn, Cybersecurity Architect Expert (SC-100)
    author: org:microsoft
  - id: ms-sc200
    resource: https://learn.microsoft.com/en-us/credentials/certifications/security-operations-analyst/
    title: Microsoft Learn, Security Operations Analyst Associate (SC-200)
    author: org:microsoft
  - id: ms-sc300
    resource: https://learn.microsoft.com/en-us/credentials/certifications/identity-and-access-administrator/
    title: Microsoft Learn, Identity and Access Administrator Associate (SC-300)
    author: org:microsoft
  - id: ms-sc401
    resource: https://learn.microsoft.com/en-us/credentials/certifications/information-security-administrator/
    title: Microsoft Learn, Information Security Administrator Associate (SC-401)
    author: org:microsoft
  - id: ms-sc900
    resource: https://learn.microsoft.com/en-us/credentials/certifications/security-compliance-and-identity-fundamentals/
    title: Microsoft Learn, Security, Compliance, and Identity Fundamentals (SC-900)
    author: org:microsoft
  - id: ms-renew
    resource: https://learn.microsoft.com/en-us/credentials/certifications/renew-your-microsoft-certification
    title: Microsoft Learn, certification renewal
    author: org:microsoft
  - id: ms-skills-blog
    resource: https://techcommunity.microsoft.com/blog/skills-hub-blog/the-ai-job-boom-is-here-are-you-ready-to-showcase-your-skills/4494128
    title: Microsoft Skills Hub Blog, The AI job boom is here (new and retiring certs)
    author: org:microsoft
    last_modified: "2026-05-28T00:00:00Z"
  - id: ms-price-thirdparty
    resource: https://mscertquiz.com/blog/microsoft-certification-exam-cost-2026
    title: MSCertQuiz, Microsoft certification exam cost 2026 (third-party; Microsoft shows only country pricing at checkout)
    author: org:mscertquiz
  - id: pearson-nz-gst
    resource: https://www.pearsonvue.com/us/en/legal/taxfaqs/newzealand-gst.html
    title: Pearson VUE, New Zealand GST FAQ
    author: org:pearson-vue
  - id: gcp-pcse
    resource: https://cloud.google.com/learn/certification/cloud-security-engineer
    title: Google Cloud, Professional Cloud Security Engineer
    author: org:google
  - id: gcp-renew
    resource: https://support.google.com/cloud-certification/answer/9907853
    title: Google Cloud certification help, renewal options
    author: org:google
  - id: cks
    resource: https://training.linuxfoundation.org/certification/certified-kubernetes-security-specialist/
    title: Linux Foundation, Certified Kubernetes Security Specialist (CKS)
    author: org:linux-foundation
  - id: cks-faq
    resource: https://docs.linuxfoundation.org/tc-docs/certification/faq-cka-ckad-cks
    title: Linux Foundation, FAQ for CKA, CKAD and CKS
    author: org:linux-foundation
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T02:38:25Z" }
status: stable
stale_after: "2027-06-13T00:00:00Z"
---

# Summary

Cloud security credentials split into **vendor-neutral** (CCSK, CCSP) and **provider-specific** (AWS, Microsoft, Google) plus **platform** certs like Kubernetes CKS. Vendor-neutral certs prove you understand shared responsibility and cloud risk; provider certs prove you can configure one platform securely. Most ANZ cloud security roles want one of each. The big change in 2026: **Microsoft retired AZ-500** and replaced it with **SC-500**.[^ms-az500]

Prices checked 13 December 2026. NZD figures are **estimates** at about NZ$1.70 per US$1; Pearson VUE adds 15% NZ GST on exams it sells to NZ consumers.[^pearson-nz-gst]

# At a glance

| Cert | Body | Format | Pass | Price (US$) | NZ$ est. | Valid |
| --- | --- | --- | --- | --- | --- | --- |
| **CCSK v5** | Cloud Security Alliance | 60 MCQ, 120 min, online, open book | 80% | 445 (two attempts) | ~760 | Doesn't expire |
| **CCSP** | ISC2 | CAT, 100-150 items, 3 h | 700/1000 | 599 | ~1,020 | 3 yrs, 90 CPEs |
| **AWS Security Specialty** (SCS-C03) | AWS | 65 items (50 scored), 170 min | 750/1000 | 300 | ~510 | 3 yrs |
| **SC-500** Cloud and AI Security Engineer | Microsoft | 120 min | 700 | ~165 (third-party) | ~280 | 1 yr, free renewal |
| **SC-100** Cybersecurity Architect Expert | Microsoft | Not stated | 700 | ~165 (third-party) | ~280 | 1 yr, free renewal |
| **SC-200** Security Operations Analyst | Microsoft | 100 min | 700 | ~165 (third-party) | ~280 | 1 yr, free renewal |
| **SC-300** Identity and Access Administrator | Microsoft | 100 min | 700 | ~165 (third-party) | ~280 | 1 yr, free renewal |
| **SC-401** Information Security Administrator | Microsoft | 100 min | 700 | ~165 (third-party) | ~280 | 1 yr, free renewal |
| **SC-900** Fundamentals | Microsoft | 45 min | 700 | ~99 (third-party) | ~170 | Doesn't expire |
| **Professional Cloud Security Engineer** | Google | 50-60 MCQ, 2 h | Not published | 200 | ~340 | 2 yrs (inferred) |
| **CKS** | Linux Foundation / CNCF | Performance-based, 2 h | 67% | 445 (incl. one retake) | ~760 | 2 yrs |

Sources in the sections below.

# Vendor-neutral

## CCSK v5

- 60 multiple-choice questions, online and open book, 120 minutes (the main page also mentions 90; the FAQ says 120), pass 80%.[^ccsk][^ccsk-faq]
- **US$445** per token, which gives two attempts within 2 years.[^ccsk-faq]
- **Doesn't expire.**[^ccsk-faq]
- A CCSK waives one year of the CCSP experience requirement (see [ISC2](/qualifications/isc2.md)).

## CCSP vs CCSK

| | CCSK | CCSP |
| --- | --- | --- |
| Depth | Knowledge of CSA guidance and cloud controls | Broad professional cert across six domains |
| Experience | None | 5 yrs IT incl. 3 security and 1 in a CCSP domain |
| Cost | US$445 | US$599 plus US$135/yr ISC2 fee[^isc2-pricing] |
| Renewal | None | 90 CPEs per 3 yrs |
| NZ/AU regard | Low-medium; cheap primer | Medium-high for cloud architects |

CCSP domains (1 August 2026 outline): Cloud Concepts, Architecture and Design 17%; Cloud Data Security 20%; Cloud Platform and Infrastructure Security 17%; Cloud Application Security 16%; Cloud Security Operations 17%; Legal, Risk and Compliance 13%.[^isc2-ccsp-outline]

# Provider-specific

## AWS Certified Security - Specialty (SCS-C03)

- **Domains:** Detection 16%; Incident Response 14%; Infrastructure Security 18%; Identity and Access Management 20%; Data Protection 18%; Security Foundations and Governance 14%.[^aws-scs-guide]
- 65 questions (50 scored), 170 minutes, pass 750 (100-1,000 scale).[^aws-scs-guide]
- **US$300**; valid 3 years; 3-5 years' cloud security experience recommended.[^aws-scs]

## Microsoft

- **AZ-500 retired on 31 August 2026** and can no longer be earned or renewed; **SC-500 (Cloud and AI Security Engineer Associate)** replaces it.[^ms-az500][^ms-sc500]
- **SC-500** skills: Identity, access and governance 20-25%; storage, databases and networking 25-30%; compute including AI security 20-25%; security posture management and monitoring 20-25%.[^ms-sc500]
- **SC-100** (Cybersecurity Architect Expert) requires one of SC-200, SC-300 or SC-500; skills: best practices and priorities 20-25%; security operations, identity and compliance 25-30%; infrastructure 25-30%; applications and data 20-25%.[^ms-sc100]
- **SC-200** (Security Operations Analyst): manage a security operations environment 40-45%; respond to incidents 35-40%; threat hunting 20-25%.[^ms-sc200]
- **SC-300** (Identity and Access Administrator): user identities, authentication and access, workload identities, and identity governance, each about a quarter.[^ms-sc300]
- **SC-401** (Information Security Administrator) replaced SC-400: information protection, DLP and retention, and risks and alerts including AI data protection, about a third each.[^ms-sc401]
- **SC-900** (Fundamentals): 45 minutes, doesn't expire.[^ms-sc900]
- Microsoft also launched SC-730 (Cybersecurity Business Professional) in 2026.[^ms-skills-blog]
- **Renewal:** associate, expert and specialty certs expire every 12 months; renew free with an unproctored online assessment in the 6 months before expiry.[^ms-renew]
- **Price:** Microsoft only shows country pricing at checkout; a third-party guide gives US$165 for associate and expert exams and US$99 for fundamentals.[^ms-price-thirdparty]

## Google Professional Cloud Security Engineer

- 50-60 multiple-choice and multiple-select questions, 2 hours, **US$200**, no prerequisites (3+ years in industry recommended, including 1 on Google Cloud).[^gcp-pcse]
- Renewal extends the cert by 2 years, from which a 2-year validity is inferred.[^gcp-renew]

# Platform: Kubernetes CKS

- Performance-based, command-line tasks in a live cluster, 2 hours, pass 67%.[^cks]
- **US$445** exam only (includes one retake and two killer.sh simulator sessions).[^cks]
- You must have passed **CKA** first.[^cks-faq] Valid 2 years.[^cks]
- CKS is one of the few genuinely hands-on cloud-native security certs; it pairs well with [cloud and container pen testing](/offensive-security/cloud-and-container-pentesting.md).

# How these are regarded in NZ and AU

- **Microsoft** dominates NZ government and much of NZ and AU enterprise, so SC-200, SC-300 and SC-500 are often more practically useful than AWS in NZ. **AWS** is strong in AU tech companies and startups.
- **CCSP** is the senior vendor-neutral signal; **CCSK** is a cheap primer.
- **CKS** is valued in platform engineering and DevSecOps teams.

# Where it sits in the learner's path

- **Stage 2:** SC-900 is skippable; go straight to **SC-200** (pairs with CySA+ and SOC skills) or the provider used at work.
- **Stage 3:** **CCSK** (cheap, no expiry, waives a year for CCSP).
- **Stage 4:** **SC-500** or **AWS Security Specialty** depending on platform; **CCSP** if cloud architecture becomes central.
- **Optional:** CKA then CKS if container platforms are part of the job.

See [cloud security practice](/practices/cloud-security.md) and the [roadmap](/qualifications/roadmap.md).

# Related

- [ISC2 certifications](/qualifications/isc2.md)
- [GIAC and SANS](/qualifications/giac-and-sans.md) (GCLD, GCSA)
- [Cloud security](/practices/cloud-security.md)

# Open questions

- Official Microsoft USD and NZD exam prices (not shown outside checkout).
- Exact AWS SCS-C02 retirement date.
- Whether CKS requires the CKA to still be active.

[^ccsk]: CSA CCSK page
[^ccsk-faq]: CSA exams FAQ
[^isc2-ccsp-outline]: ISC2 CCSP exam outline
[^isc2-pricing]: ISC2 exam pricing
[^aws-scs]: AWS Security Specialty page
[^aws-scs-guide]: AWS SCS-C03 exam guide
[^ms-az500]: Microsoft Learn, Azure Security Engineer (retired 31 Aug 2026)
[^ms-sc500]: Microsoft Learn, SC-500
[^ms-sc100]: Microsoft Learn, SC-100
[^ms-sc200]: Microsoft Learn, SC-200
[^ms-sc300]: Microsoft Learn, SC-300
[^ms-sc401]: Microsoft Learn, SC-401
[^ms-sc900]: Microsoft Learn, SC-900
[^ms-renew]: Microsoft Learn, renewal
[^ms-skills-blog]: Microsoft Skills Hub Blog (May 2026)
[^ms-price-thirdparty]: MSCertQuiz, Microsoft exam cost 2026 (third-party)
[^pearson-nz-gst]: Pearson VUE, NZ GST
[^gcp-pcse]: Google Cloud PCSE page
[^gcp-renew]: Google Cloud certification renewal
[^cks]: Linux Foundation CKS page
[^cks-faq]: Linux Foundation CKA/CKAD/CKS FAQ
