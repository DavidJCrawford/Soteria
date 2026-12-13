---
type: Guide
title: Bundle conventions
description: How concepts in this OKF bundle are structured, sourced, dated and linked.
tags: [meta, okf]
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
---

# Format

This bundle follows the [Open Knowledge Format v0.2](https://github.com/GoogleCloudPlatform/open-knowledge-format/blob/main/SPEC.md). In short:

- Every `.md` file except `index.md` and `log.md` is a **concept** and starts with YAML frontmatter that has a `type`.
- Each folder has an `index.md` (no frontmatter) listing its concepts as `* [Title](file.md) - description`.
- `log.md` at the root records changes, newest first, under `## YYYY-MM-DD` headings.
- A concept's ID is its path without `.md`, e.g. `australia/essential-eight`.

# Folders

| Folder | Holds |
| --- | --- |
| `about/` | Bundle meta: conventions, scope, how to use it |
| `frameworks/` | Global standards and control sets (NIST CSF, ISO 27001, CIS, MITRE ATT&CK, OWASP, IEC 62443…) |
| `australia/` | Australian agencies, law, regulation and government guidance |
| `new-zealand/` | New Zealand agencies, law, regulation and government guidance |
| `threats/` | Threat landscape, threat actors, and ANZ incident case studies |
| `practices/` | Technical and operational practice: what good looks like and how to do it |
| `offensive-security/` | Penetration testing methodology, authorisation and law, skills, and agentic pen-testing design |
| `career/` | Becoming an expert: roles, certifications, learning path, community, personal hygiene |
| `qualifications/` | Individual certifications and qualifications: what each proves, cost, prerequisites, renewal, where it fits |
| `bodies-of-knowledge/` | Maps of the field: CISSP domains, NICE Workforce Framework, CyBOK, SFIA, and how they line up |
| `standards/` | Individual standards described in their own right (ISO/IEC, NIST SPs, IEC 62443 parts, ETSI and others) |

# Frontmatter

```yaml
---
type: Framework            # see type vocabulary below
title: NIST Cybersecurity Framework 2.0
description: One sentence. Used in index listings.
resource: https://...      # canonical URL of the thing described, if there is one
tags: [governance, risk]
sources:
  - id: nist-csf2          # short kebab-case key, used as the footnote label
    resource: https://www.nist.gov/cyberframework
    title: NIST CSF 2.0
    author: org:nist
    last_modified: "2024-02-26T00:00:00Z"   # when the source itself last changed, if known
generated: { by: claude-code/claude-opus-5-5, at: "2026-10-10T00:00:00Z" }
status: stable             # draft | stable | deprecated
stale_after: "2027-04-10T00:00:00Z"   # set for fast-moving facts (law, threat stats, versions)
---
```

- **No `verified` key** on AI-researched content. That makes it "unverified" under OKF trust tiers until the human maintainer reviews it, at which point add `verified: { by: human:david-crawford, at: <timestamp> }`.
- `stale_after`: 6 months for threat stats and in-flight legislation, 12 months for regulation and guidance, 24 months for stable frameworks and concepts.
- Use `status: draft` when a material fact in the concept could not be confirmed, or when the concept is a learning plan or design note still being shaped.
- Do **not** keep a concept in draft just because the world hasn't decided something yet (a bill not passed, a court case not concluded, a standard not finalised). If everything the concept states is confirmed and the pending item is described as pending, mark it `stable`, keep the item under `# Open questions` as **Awaiting:** with the expected date, and set `stale_after` to when it should be re-checked.

# Type vocabulary

`Framework`, `Standard`, `Control Set`, `Legislation`, `Regulation`, `Agency`, `Guidance`, `Threat Report`, `Threat Actor`, `Incident Case Study`, `Practice`, `Playbook`, `Concept`, `Certification`, `Career Path`, `Learning Plan`, `Community`, `Resource List`, `Guide`.

# Body

- Structural markdown: headings, short lists, tables. No filler.
- Plain NZ/AU English. No corporate jargon.
- Every non-obvious factual claim carries a footnote whose label is a `sources[].id`, e.g. `...from 30 May 2025.[^cs-act]` and `[^cs-act]: Cyber Security Act 2024` at the bottom.
- Suggested sections where they fit: `# Summary`, `# Key points`, `# What it means in NZ/AU`, `# How to apply it`, `# Related`, `# Open questions`.
- Link other concepts with bundle-absolute links: `[Essential Eight](/australia/essential-eight.md)`. Broken links are allowed in OKF and mark knowledge not yet written.

# Lessons

Concepts may carry an optional `lesson` block in frontmatter. The [site](/about/site.md) renders it as a training panel. It's a producer extension key under OKF §4.1.

```yaml
lesson:
  level: foundation          # foundation | practitioner | advanced
  time: 30 min               # rough time to read the concept and do the practice
  objectives:                # 2-4 items, each finishing "After this you can…"
    - Explain the six NIST CSF 2.0 functions and where Govern sits.
  practice:                  # 1-3 concrete, legal exercises: a named lab, a write-up, a mapping task
    - Map your own home network to the CSF Identify and Protect categories.
  check:                     # 2-3 self-test questions answerable from the concept
    - Which function did CSF 2.0 add, and why?
  next: ["/frameworks/cis-controls.md"]   # 1-3 bundle-absolute concepts to study next
```

- Practice exercises only ever target systems you own or purpose-built labs (HTB, TryHackMe, PortSwigger, OWASP Juice Shop, GOAD), or are paper exercises.
- Lessons are study aids written from the concept body. They add no new factual claims, so they need no sources.
