# Writing Soteria lessons

Soteria teaches one adult learner to become a world-class cyber security practitioner. He has a strong technology and product background but no security certifications yet, and studies 20 to 30 minutes on most days. The curriculum is broad (every domain in the CISSP, NICE and CyBOK maps) with cyber-physical security and OT as one strong strand, and a New Zealand and Australian lens.

This guide is for anyone (human or agent) writing a question bank in `js/content/`.

## Levels

| Unit | File | Level | Pitched at |
| --- | --- | --- | --- |
| `u1` | `u1-foundations.js` | Foundations | ISC2 CC, the security parts of Network+, the easier half of Security+ |
| `u2` | `u2-practitioner.js` | Practitioner | Security+, CySA+, ASIS PSP basics |
| `u3` | `u3-professional.js` | Professional | CISSP, CISM, ISO 27001 Lead Implementer, CISA |
| `u4` | `u4-specialist.js` | Specialist | OSCP, GIAC (GCIH, GCFA, GICSP), CCSP, ISA/IEC 62443 |
| `u5` | `u5-expert.js` | Expert | CISSP concentrations, CISO, red-team leads, ASIS CPP |

## Strands

`gov` Governance, risk and law · `data` Data and privacy · `arch` Architecture, cloud and crypto · `net` Networks · `iam` Identity and access · `test` Testing and offence · `ops` Operations and response · `dev` Software, products and AI · `cps` Cyber-physical and OT

## File format

Each file is an ES module whose default export is an array of skills:

```js
// Soteria · Foundations. Original questions written for Soteria.
export default [
  {
    id: 'u1-cia',                 // unit prefix + short kebab slug, unique
    unit: 'u1',
    strand: 'gov',
    title: 'Core security principles', // under 40 characters
    certs: ['CC', 'SECPLUS', 'CISSP'], // codes from js/certs.js only
    brain: '/frameworks/nist-csf-2.md', // a concept in brain/ that goes deeper, or null
    brief: 'Two to four plain sentences that teach the idea before the questions. This is the lesson text.',
    keys: ['Three to six short key points', 'Each one a fact worth remembering', 'No full stops needed'],
    read: [{ t: 'NIST SP 800-12 Rev. 1', u: 'https://csrc.nist.gov/pubs/sp/800/12/r1/final' }], // 1-3 canonical links
    qs: [
      { d: 1, q: 'Which property does a hash on a downloaded file let you check?', a: 'Integrity', x: ['Confidentiality', 'Availability', 'Non-repudiation'], why: 'A matching hash shows the file has not changed. It says nothing about who can read it or whether it stays up.' },
    ],
  },
];
```

- `qs`: at least **6 questions at each difficulty** (18 or more per skill).
  - `d: 1` recall: definitions, terms, which-is-which.
  - `d: 2` application: apply the idea to a short concrete situation.
  - `d: 3` exam-style judgement: a scenario with a "BEST", "FIRST" or "MOST likely" question, where more than one option is reasonable but one is clearly better. Write these in the style of CISSP, CISM and Security+ scenario questions, never copied from them.
- `a` is the correct option, `x` exactly three wrong options. The app shuffles them.
- `why` explains in one to three sentences why the answer is right and, where useful, why the tempting wrong option is wrong.
- `hint` (optional) nudges without giving the answer away.
- Allowed inline tags: `<b> <i> <em> <strong> <code> <br>`. Nothing else.

## Quality rules

- **Accurate.** Only write facts you are sure of. Prefer stable facts (concepts, protocol behaviour, standard structure) over volatile ones (prices, version dates, statistics). When a fact is version-specific, name the version ("In NIST CSF 2.0…", "OWASP Top 10:2021…").
- **Original.** Never reproduce questions from real exams, brain dumps or practice-test books.
- **Fair distractors.** Wrong options must be plausible to a learner, from the same category as the answer, and of similar length. The answer must not be the longest option by habit. No "all of the above", "none of the above", or joke options. Vary the position of the right answer's wording style so length and specificity don't give it away.
- **One clearly best answer.** Someone who knows the material should agree on it.
- **Plain NZ English.** Short sentences. Defence, organisation, licence (noun). No corporate jargon. Avoid em dashes.
- **NZ and AU lens** where it fits: NZISM, PSR, Privacy Act 2020, NCSC NZ, ASD's ISM and Essential Eight, SOCI Act, Cyber Security Act 2024. Keep international material primary.
- **Legal and ethical.** Offensive topics teach how attacks work and how to test with authorisation; nothing that is a working recipe against a real target.

## Checking

Run `node scripts/check-content.mjs js/content/<file>.js` until it prints `OK`.
