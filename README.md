# Soteria

**Cyber security, practised daily.** A free, offline-first study app for becoming a world-class security practitioner, from first principles to expert judgement, with a sourced knowledge base behind every lesson.

[![Tests](https://github.com/DavidJCrawford/Soteria/actions/workflows/test.yml/badge.svg)](https://github.com/DavidJCrawford/Soteria/actions/workflows/test.yml)

**[Open Soteria →](https://davidjcrawford.github.io/Soteria/)**

---

## What it is

Soteria turns twenty minutes a day into steady progress across the whole field:

- **Five levels.** Foundations, Practitioner, Professional, Specialist and Expert, pitched from ISC2 CC and Security+ up to CISSP, CISM, OSCP, GIAC, ISA/IEC 62443 and ASIS CPP.
- **Nine strands.** Governance, risk and law; data and privacy; architecture, cloud and crypto; networks; identity and access; testing and offence; operations and response; software, products and AI; and cyber-physical and OT.
- **73 skills and 1,343 original questions.** Each skill opens with a short brief, then climbs from recall, to application, to exam-style "best next step" judgement. Every answer explains why.
- **Rapid recall.** A 220-card daily drill of ports, acronyms, standards, crypto and attacks that brings back what you miss.
- **Spaced review and a placement check**, so you skip what you know and keep what you learn.
- **Certification readiness.** See how much of each certification's ground you've covered.
- **New Zealand and Australian lens.** The NZISM, PSR, Privacy Act 2020, ASD's ISM and Essential Eight, SOCI and the Cyber Security Act 2024 sit beside the international frameworks.

And because a habit needs a reason to come back: XP and rank titles, a daily streak, quests, a vault of insignia, case files on famous incidents, chiptune soundtracks and themes, plus two arcade games, **Packet Storm** and **Dark Fibre**.

## The brain

[`brain/`](brain/) is the knowledge base behind the lessons: an [Open Knowledge Format](https://github.com/GoogleCloudPlatform/open-knowledge-format) bundle of sourced notes. Each lesson links to the note that goes deeper.

| Folder | Covers |
| --- | --- |
| [`qualifications/`](brain/qualifications/) | Every major certification body, exam domains, costs, renewal, NZ and AU study pathways, and a multi-year roadmap |
| [`bodies-of-knowledge/`](brain/bodies-of-knowledge/) | CyBOK, the NICE Framework, SFIA, ENISA's ECSF and the CISSP CBK, compared |
| [`standards/`](brain/standards/) | The ISO 27000 family, NIST SP 800 series, PCI DSS, physical security, OT, cloud, AI and crypto standards |
| [`frameworks/`](brain/frameworks/) | NIST CSF 2.0, ISO 27001, CIS Controls, MITRE ATT&CK, OWASP, IEC 62443, zero trust and more |
| [`new-zealand/`](brain/new-zealand/), [`australia/`](brain/australia/) | Agencies, law, regulation and government guidance |
| [`threats/`](brain/threats/) | The threat landscape and ANZ incident case studies |
| [`practices/`](brain/practices/), [`offensive-security/`](brain/offensive-security/), [`career/`](brain/career/) | What good looks like, how testers work, and how to build a career |

Notes written by AI carry no `verified` mark until a human has checked them, and every note says when its facts go stale.

## Private by design

No accounts, no tracking, no server. Progress is saved in your browser; save a backup file to keep it or move it to another device. Install it from your browser to use it offline.

## Run it locally

```bash
npm start        # serves the app at http://localhost:8767
```

No build step: it is plain HTML, CSS and JavaScript modules.

## Tests

```bash
npm install
npm test                 # content checker and 61 unit tests, in seconds
npm run test:e2e:light   # 20 browser tests in Chromium, one worker
npm run test:e2e         # the same with parallel workers (CI runs this)
npm run test:e2e:devices # the same on iPad and iPhone WebKit, now and then
```

## Docs

- [Product spec](docs/spec.md): what it does and why
- [Technical guide](docs/technical.md): how it is built and how to change it
- [Content guide](docs/content-guide.md): how to write questions

## Notes

Soteria is a personal learning project. All questions are original and written for self-study; none come from any exam. Certification names belong to their owners, who do not endorse this site. Readiness scores are a study guide, not a prediction of an exam result.
