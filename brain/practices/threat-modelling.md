---
type: Playbook
title: Threat modelling
description: How to run a threat model as a Product Manager using the four-question frame, STRIDE, attack trees and LINDDUN, with a worked example for a networked device and its cloud management service, and how threat models feed pen-test scoping.
resource: https://www.threatmodelingmanifesto.org/
tags: [threat-modelling, stride, linddun, product-security, iec-62443, ssdf]
sources:
  - id: tm-manifesto
    resource: https://www.threatmodelingmanifesto.org/
    title: Threat Modeling Manifesto
    author: org:threat-modeling-manifesto-working-group
    last_modified: "2020-11-17T00:00:00Z"
  - id: shostack-book
    resource: https://shostack.org/books/threat-modeling-book
    title: "Threat Modeling: Designing for Security (Adam Shostack, Wiley, 2014)"
    author: person:adam-shostack
    last_modified: "2014-02-17T00:00:00Z"
  - id: ms-tmt
    resource: https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool
    title: Microsoft Threat Modeling Tool
    author: org:microsoft
  - id: schneier-attack-trees
    resource: https://www.schneier.com/academic/archives/1999/12/attack_trees.html
    title: Attack Trees (Bruce Schneier, Dr. Dobb's Journal, December 1999)
    author: person:bruce-schneier
    last_modified: "1999-12-01T00:00:00Z"
  - id: pasta-book
    resource: https://www.wiley.com/en-us/Risk+Centric+Threat+Modeling%3A+Process+for+Attack+Simulation+and+Threat+Analysis-p-9780470500965
    title: "Risk Centric Threat Modeling: Process for Attack Simulation and Threat Analysis (UcedaVélez and Morana, Wiley, 2015)"
    author: person:tony-ucedavelez
    last_modified: "2015-05-01T00:00:00Z"
  - id: linddun
    resource: https://linddun.org/
    title: LINDDUN privacy threat modelling
    author: org:ku-leuven-distrinet
  - id: owasp-threat-dragon
    resource: https://owasp.org/www-project-threat-dragon/
    title: OWASP Threat Dragon
    author: org:owasp
  - id: owasp-pytm
    resource: https://owasp.org/www-project-pytm/
    title: OWASP pytm
    author: org:owasp
  - id: owasp-tm-library
    resource: https://owasp.org/www-project-threat-model-library/
    title: OWASP Threat Model Library
    author: org:owasp
  - id: threagile
    resource: https://threagile.io/
    title: Threagile
    author: person:christian-schneider
  - id: iec-62443-4-1
    resource: https://webstore.iec.ch/en/publication/33615
    title: IEC 62443-4-1:2018 Secure product development lifecycle requirements
    author: org:iec
    last_modified: "2018-01-15T00:00:00Z"
  - id: nist-ssdf
    resource: https://csrc.nist.gov/pubs/sp/800/218/final
    title: NIST SP 800-218 Secure Software Development Framework v1.1
    author: org:nist
    last_modified: "2022-02-03T00:00:00Z"
  - id: nist-ssdf-r1-ipd
    resource: https://csrc.nist.gov/pubs/sp/800/218/r1/ipd
    title: NIST SP 800-218 Rev. 1 (SSDF v1.2) initial public draft
    author: org:nist
    last_modified: "2025-12-17T00:00:00Z"
  - id: ism-2026-09
    resource: https://www.cyber.gov.au/ism
    title: Information Security Manual (September 2026), Guidelines for software development
    author: org:asd-acsc
    last_modified: "2026-09-01T00:00:00Z"
  - id: ism-1238
    resource: https://myctrl.tools/frameworks/au-ism/ism-1238
    title: ISM-1238 (third-party control catalogue)
    author: org:myctrl-tools
  - id: ncsc-nz-sbd
    resource: https://www.ncsc.govt.nz/protect-your-organisation/principles-and-approaches-for-secure-by-design-software/
    title: Principles and approaches for secure by design software (joint guidance)
    author: org:ncsc-nz
    last_modified: "2023-10-16T00:00:00Z"
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2028-10-10T00:00:00Z"
lesson:
  level: foundation
  time: 60 min
  objectives:
    - Run a threat modelling session using the four questions.
    - Draw a data flow diagram with trust boundaries and apply STRIDE to each flow that crosses one.
    - Build an attack tree for a catastrophic outcome.
    - Choose mitigate, eliminate, transfer or accept for each threat and link it to a backlog item.
  practice:
    - "Build a threat model of a system you own (your home network, a smart lock, or a personal web app): draw the DFD, mark trust boundaries, and list STRIDE threats as 'An attacker who can X could Y, causing Z'."
    - "Model the same system in OWASP Threat Dragon or pytm and keep it in a repo next to the code or notes."
    - "Draw an attack tree for one worst outcome in a system you own, such as 'someone takes over my email', and mark which branches you've already closed."
  check:
    - What are the four questions of threat modelling?
    - What does each letter in STRIDE stand for?
    - When should a threat model be re-run?
  next: ["/practices/secure-by-design.md", "/frameworks/mitre-attack.md", "/practices/ai-security.md"]
---

# Summary

Threat modelling is a structured conversation about what you are building, what could go wrong, and what you will do about it, held early enough to change the design. It is the cheapest security activity you can do and the one that most often finds design flaws that scanning never will.

The core frame is four questions:[^tm-manifesto]

1. What are we working on?
2. What can go wrong?
3. What are we going to do about it?
4. Did we do a good enough job?

Every method below is a way of answering question 2 more systematically.

# What good looks like in 2026

- Every product and significant feature has a threat model that matches its current deployment scope, and it is updated when the design changes. IEC 62443-4-1 requires a threat model per product (practice SR-2).[^iec-62443-4-1]
- Threats trace to requirements, backlog items and tests, so you can show what each mitigation is for.
- Product, engineering, security and support are in the room. The model is a shared picture, not a security team document.
- Models are kept as living artefacts (in the repo or a tool), not a one-off PDF.
- Privacy threats are modelled alongside security ones where personal data is involved.

The Threat Modeling Manifesto (2020) sums up the values: finding and fixing design issues over checkbox compliance, people over tools, doing it over talking about it, and continuous refinement over a single delivery.[^tm-manifesto]

# Methods at a glance

| Method | Use it for | Notes |
| --- | --- | --- |
| **STRIDE** | General security threats per element of a data flow diagram | Spoofing, Tampering, Repudiation, Information disclosure, Denial of service, Elevation of privilege. Developed at Microsoft; the default starting point.[^shostack-book] |
| **Attack trees** | Thinking through how an attacker reaches one specific goal | Root is the attacker's goal, branches are ways to reach it (AND/OR).[^schneier-attack-trees] Good for high-value goals like "unlock any door". |
| **PASTA** | Risk-centred, business-impact-driven analysis | Seven stages from business objectives to attack simulation.[^pasta-book] Heavier; suits large programmes. |
| **LINDDUN** | Privacy threats | Linking, Identifying, Non-repudiation, Detecting, Data disclosure, Unawareness, Non-compliance. LINDDUN GO is a lightweight card game; PRO is systematic from a DFD.[^linddun] |

Start with STRIDE on a data flow diagram. Add an attack tree for the one or two outcomes that would be catastrophic. Add LINDDUN GO where personal data flows (cardholder records, access logs).

# Tools

| Tool | Type | Notes |
| --- | --- | --- |
| Whiteboard or Miro | Diagram | Fine for the first session. Tooling is optional. |
| OWASP Threat Dragon | Free desktop/web diagramming with STRIDE/LINDDUN prompts | Open source.[^owasp-threat-dragon] |
| Microsoft Threat Modeling Tool | Free Windows tool, STRIDE per element | Generates threats from a DFD template.[^ms-tmt] |
| OWASP pytm | Threat model as Python code | Good for keeping models in the repo next to the code.[^owasp-pytm] |
| Threagile | Threat model as YAML, generates risks and diagrams | Open source "agile threat modelling" toolkit.[^threagile] |
| OWASP Threat Model Library | Shared example models | Useful for learning from others' models.[^owasp-tm-library] |

# How to do it (Product Manager playbook)

**Before the session (30 minutes)**

1. Pick a scope you can cover in 90 minutes: one feature, one integration, or one product's external interfaces.
2. Invite: the PM (you, as facilitator), a tech lead, one or two engineers who know the code, someone from security, and someone from support or installation who knows how customers actually deploy it.
3. Bring or sketch a data flow diagram (DFD): external entities, processes, data stores, data flows, and trust boundaries (lines where privilege or ownership changes).

**In the session (90 minutes)**

4. **Q1, what are we working on? (15 min)** Walk the DFD. Fix it as people correct it. Mark trust boundaries clearly. Agree the assets that matter (credentials, door state, audit logs, personal data).
5. **Q2, what can go wrong? (40 min)** For each flow crossing a trust boundary, run through STRIDE. Write each threat as "An attacker who can X could Y, causing Z". Do not argue about likelihood yet; collect.
6. **Q3, what will we do? (25 min)** For each threat choose: mitigate, eliminate (remove the feature), transfer (to the customer, with documented guidance) or accept (with a named owner). Prefer fixes that remove a whole class of problem.
7. **Q4, did we do a good enough job? (10 min)** Did we cover every boundary? Any threat nobody owns? What do we revisit when?

**After the session**

8. Put each mitigation in the backlog with a link to its threat. Add security test cases.
9. Store the model next to the code or in the design docs. Version it.
10. Re-run when the design changes, a new integration is added, or an incident or vulnerability shows you missed something.

# Worked mini-example: controller plus cloud management service

The example is a networked door controller managed from a cloud service. The same shape (an edge device, a cloud control plane, admin users and third-party integrations) fits smart-home hubs, industrial gateways, point-of-sale terminals and many SaaS-managed devices.

**Q1. What are we working on?**

```
[Card reader] --(RS-485 / OSDP)--> [Door controller] --(TLS, outbound)--> [Cloud management service] <--(HTTPS)-- [Admin web UI / mobile app]
                                          |                                       |
                                     [Door lock relay]                     [Tenant database, audit logs]
                                                                                  |
                                                                     [Third-party integration via OAuth/API]
```

Trust boundaries: reader-to-controller bus; controller-to-internet; internet-to-cloud; admin user-to-cloud; cloud-to-third-party; tenant-to-tenant inside the cloud.

Key assets: door state, credential/cardholder database, admin accounts, firmware signing key, audit trail.

**Q2. What can go wrong? (STRIDE sample)**

| STRIDE | Threat | Where |
| --- | --- | --- |
| Spoofing | Attacker clones a card or replays reader traffic | Reader to controller |
| Spoofing | Attacker impersonates the cloud service to the controller | Controller to cloud |
| Tampering | Malicious firmware pushed through a compromised update channel | Cloud to controller |
| Repudiation | Admin unlocks a door remotely and the action is not attributable | Admin to cloud |
| Information disclosure | One tenant reads another tenant's cardholder data | Inside cloud |
| Information disclosure | Stolen OAuth token for an integration lets an attacker export cardholder data | Cloud to third party |
| Denial of service | Cloud outage or lost internet stops doors working | Controller to cloud |
| Elevation of privilege | Operator role abuses an API to grant themselves admin | Admin to cloud |

**Attack tree for the worst outcome: "open any door remotely"**

- OR: compromise an admin account (phish without phishing-resistant MFA; reuse of stolen password)
- OR: compromise the cloud service (injection in API; cross-tenant flaw)
- OR: compromise the controller directly (exposed debug port; default password; unsigned firmware)
- OR: steal an integration token with door-control scope

**Q3. What will we do?**

| Threat | Response |
| --- | --- |
| Card cloning / bus replay | Secure credentials and OSDP Secure Channel; document installation requirements |
| Cloud impersonation | Mutual TLS with device certificates provisioned at manufacture |
| Malicious firmware | Signed firmware, verified boot, signing key in an HSM |
| Non-attributable unlocks | Per-user signed audit records, exported to customer SIEM |
| Cross-tenant access | Tenant ID enforced server-side on every query; automated cross-tenant tests |
| Integration token theft | Scoped, short-lived tokens; no door-control scope by default; one-click revoke all |
| Cloud outage | Controller keeps operating offline with cached permissions; fail-safe/fail-secure set per door |
| Privilege escalation | Server-side role checks; admin actions require step-up MFA |
| Admin account takeover | Phishing-resistant MFA mandatory for admin roles |

**Q4. Good enough?** Gaps to revisit: physical tamper on the controller enclosure (out of scope today, needs its own session); privacy of access logs under the [Privacy Act 2020](/new-zealand/privacy-act-2020.md) (run LINDDUN GO next sprint).

# Common failure modes

- Doing it after the design is fixed, so findings become "accepted risks".
- Security team writes the model alone; engineers never see it.
- Boiling the ocean: whole-system models that never finish. Scope small and iterate.
- Arguing about likelihood scores instead of listing threats.
- No link from threat to backlog item, so nothing changes.
- Model never updated after the first release.
- Ignoring operational reality: how installers actually configure the product.

# How it maps to standards

| Standard | Requirement |
| --- | --- |
| IEC 62443-4-1 | Practice 2 (security requirements) includes SR-2 Threat model, sitting between SR-1 product security context and SR-3 product security requirements. Also SD (secure design) practices use the threat model.[^iec-62443-4-1] See [IEC 62443](/frameworks/iec-62443.md). |
| NIST SSDF v1.1 | PW.1.1: use risk modelling such as threat modelling, attack modelling or attack surface mapping to assess software security risk.[^nist-ssdf] A v1.2 draft (SP 800-218 Rev. 1) was released for comment in December 2025.[^nist-ssdf-r1-ipd] See [Secure software development](/frameworks/secure-software-development.md). |
| MITRE ATT&CK / ATT&CK for ICS | Use as a checklist of real attacker techniques when answering Q2. See [MITRE ATT&CK](/frameworks/mitre-attack.md). |
| OWASP | Developer Guide and ASVS give threat lists for web and API components. See [OWASP](/frameworks/owasp.md). |

# What ASD recommends

- The ISM's software development guidelines (September 2026 edition) name threat modelling as part of secure software development, alongside Secure by Design principles, secure programming and memory-safe languages, and apply to AI-assisted and AI-driven development too.[^ism-2026-09]
- ISM-1238 states that threat modelling is used in support of application development (wording taken from a third-party catalogue; not checked against the official control list).[^ism-1238] See [ISM](/australia/ism.md).

# What NCSC NZ recommends

- NCSC NZ co-sealed the joint Secure by Design principles, which expect manufacturers to design out threats from the start.[^ncsc-nz-sbd] See [Secure by design](/practices/secure-by-design.md).
- I found no standalone NCSC NZ threat modelling guide. The NZISM's risk management chapter is the nearest local reference. See [NZISM](/new-zealand/nzism.md).

# What a pen tester checks

A threat model is the best scoping input a pen tester can get. Testers use it to:

- **Pick targets:** trust boundaries and the attack-tree root goals become the test objectives.
- **Check mitigations:** each "mitigate" decision in Q3 is a claim to test (for example, "tenant ID enforced server-side" becomes a cross-tenant access test).
- **Find what the model missed:** findings with no matching threat show where the model needs a new row. See [Scoping and rules of engagement](/offensive-security/pentest-fundamentals.md).

# Relevance to physical security products

IEC 62443-4-1 certification, which OT and device vendors, including access-control makers, pursue, needs a threat model per product. Domain threats such as bus replay, fail-safe versus fail-secure and installer shortcuts are what generic web checklists miss.

# Related

- [Secure by design](/practices/secure-by-design.md)
- [Product security](/practices/product-security.md)
- [Cloud security](/practices/cloud-security.md)
- [AI security](/practices/ai-security.md)
- [Physical and cyber convergence](/practices/physical-and-cyber-convergence.md)
- [State-sponsored actors](/threats/state-sponsored-actors.md)
- [IEC 62443](/frameworks/iec-62443.md)
- [Secure software development](/frameworks/secure-software-development.md)

# Open questions

- Exact normative wording of IEC 62443-4-1 SR-2 (read from secondary sources only).
- Whether the final SSDF v1.2 changes PW.1.1 wording.
- Official text of ISM-1238 in the September 2026 ISM.

[^tm-manifesto]: Threat Modeling Manifesto working group, Threat Modeling Manifesto, 2020.
[^shostack-book]: Adam Shostack, Threat Modeling: Designing for Security, Wiley, 2014.
[^ms-tmt]: Microsoft Learn, Microsoft Threat Modeling Tool.
[^schneier-attack-trees]: Bruce Schneier, Attack Trees, Dr. Dobb's Journal, December 1999.
[^pasta-book]: Tony UcedaVélez and Marco Morana, Risk Centric Threat Modeling, Wiley, 2015.
[^linddun]: KU Leuven DistriNet, LINDDUN.
[^owasp-threat-dragon]: OWASP, Threat Dragon.
[^owasp-pytm]: OWASP, pytm.
[^owasp-tm-library]: OWASP, Threat Model Library.
[^threagile]: Threagile.
[^iec-62443-4-1]: IEC 62443-4-1:2018, Secure product development lifecycle requirements (table of contents and secondary summaries).
[^nist-ssdf]: NIST SP 800-218 SSDF v1.1, February 2022.
[^nist-ssdf-r1-ipd]: NIST SP 800-218 Rev. 1 initial public draft, 17 December 2025.
[^ism-2026-09]: ASD, Information Security Manual (September 2026), Guidelines for software development.
[^ism-1238]: myctrl.tools, ISM-1238.
[^ncsc-nz-sbd]: CISA, ASD, NCSC NZ and partners, Secure by Design principles (joint guidance).
