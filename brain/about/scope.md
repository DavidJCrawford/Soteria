---
type: Guide
title: Scope and goals
description: What the Soteria knowledge bundle is for, who it serves, what it covers, and what is out of scope.
tags: [meta]
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
---

# Goal

Back the Soteria learning site: a self-study path for becoming a world-class cyber security expert. The reader is a learner working through it on their own, based in New Zealand or Australia or anywhere else.

# Coverage

Broad cyber security across all domains, using the common maps of the field as the frame:

- **CISSP's eight domains**, the **NICE Workforce Framework** work roles, and the **CyBOK** knowledge areas. The `bodies-of-knowledge/` folder describes these maps; concepts across the bundle hang off them.
- **Global standards first.** NIST, ISO, CIS, MITRE, OWASP and IEC 62443 are the foundation (`frameworks/`, `standards/`).
- **Qualifications.** What each certification proves, what it costs and how it fits a path (`qualifications/`, `career/`).

Three strands get extra depth:

- **Offensive security.** Penetration-testing methodology, legal authorisation in NZ/AU, technique domains, labs and the design of an authorised, scoped agentic pen-testing tool (`offensive-security/`).
- **NZ and AU regulation.** What ASD/ACSC and NCSC NZ recommend and which NZ/AU laws apply (`australia/`, `new-zealand/`).
- **Cyber-physical security and OT.** Access control, intruder alarm, building management and industrial control systems, where a cyber failure has a physical effect. Many concepts close with a "Relevance to physical security products" section for readers who build, integrate or run these systems.

# Lens

- **Practical.** Concepts should help you act or decide, not just describe. Each carries a lesson with objectives, legal practice exercises and a self-check.
- **Cited.** Factual claims carry sources, and fast-moving facts carry a `stale_after` date.

# Out of scope

- Any organisation's internal or confidential information. Soteria is a public repo.
- Personal details about contributors.
- Unauthorised testing of any kind. Everything in `offensive-security/` assumes written authorisation and an agreed scope, and practice exercises target only systems you own or purpose-built labs.

# How to grow it

- Add new concepts in the right folder, following [conventions](/about/conventions.md).
- A concept is unverified until the maintainer has checked it and added a `verified` entry (`human:david-crawford`). Agents never add one.
- Re-research anything past its `stale_after` date.
