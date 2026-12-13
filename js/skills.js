// The curriculum: five levels (units), nine strands, and a question bank per skill in js/content/.
// Each skill gets gen(d, avoid) to draw a multiple-choice question at difficulty d (1 recall,
// 2 application, 3 exam-style judgement), avoiding stems already used in the current lesson.
import u1 from './content/u1-foundations.js';
import u2 from './content/u2-practitioner.js';
import u3 from './content/u3-professional.js';
import u4 from './content/u4-specialist.js';
import u5 from './content/u5-expert.js';
import { shuffle, pick } from './util.js';

export const UNITS = [
  { id: 'u1', title: 'Foundations', level: 'Level 1', pitch: 'ISC2 CC and the first half of Security+' },
  { id: 'u2', title: 'Practitioner', level: 'Level 2', pitch: 'Security+, CySA+ and day-to-day defence' },
  { id: 'u3', title: 'Professional', level: 'Level 3', pitch: 'CISSP, CISM and ISO 27001 depth' },
  { id: 'u4', title: 'Specialist', level: 'Level 4', pitch: 'OSCP, GIAC, CCSP and IEC 62443' },
  { id: 'u5', title: 'Expert', level: 'Level 5', pitch: 'Architecture, leadership and judgement' },
];

export const STRANDS = {
  gov: 'Governance, risk and law',
  data: 'Data and privacy',
  arch: 'Architecture, cloud and crypto',
  net: 'Networks',
  iam: 'Identity and access',
  test: 'Testing and offence',
  ops: 'Operations and response',
  dev: 'Software, products and AI',
  cps: 'Cyber-physical and OT',
};

// One line icon per strand, drawn on a 24-unit grid with currentColor strokes.
const P = {
  gov: '<path d="M12 3 4 6v5c0 5 3.4 8.6 8 10 4.6-1.4 8-5 8-10V6l-8-3z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
  data: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>',
  arch: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/><circle cx="12" cy="16" r="1.5"/>',
  net: '<circle cx="12" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="M12 7v5M12 12l-6 5.5M12 12l6 5.5"/>',
  iam: '<circle cx="9" cy="9" r="4"/><path d="M3 20c.8-3.4 3.2-5 6-5s5.2 1.6 6 5"/><path d="M16 4.5a4 4 0 0 1 0 9M18 15c1.7.6 2.7 2.2 3 5"/>',
  test: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>',
  ops: '<path d="M3 12h4l2.5-6 4 13 2.5-7H21"/>',
  dev: '<path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/>',
  cps: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M7 20h10M12 16v4M7 12V9M11 12V8M15 12v-2"/>',
};
export const strandIcon = (st, cls = 'sic') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[st] || P.gov}</svg>`;

// Turn a bank entry into a lesson question. Bank text is written for this app, so it may hold the
// few inline tags the content guide allows.
export function toQuestion(skill, q) {
  return { type: 'choice', prompt: q.q, answer: String(q.a), choices: shuffle([String(q.a), ...q.x.map(String)]), explain: q.why, hint: q.hint, skill: skill.id, diff: q.d, key: q.q };
}

function prep(s, i) {
  const at = (d) => s.qs.filter((q) => q.d === d);
  return {
    ...s,
    icon: strandIcon(s.strand),
    placement: i % 2 === 0 && i < 12, // six skills per level make up the placement check
    gen(d, avoid = []) {
      const fresh = at(d).filter((q) => !avoid.includes(q.q));
      const near = s.qs.filter((q) => !avoid.includes(q.q));
      return toQuestion(s, pick(fresh.length ? fresh : near.length ? near : s.qs));
    },
  };
}

export const SKILLS = [...u1, ...u2, ...u3, ...u4, ...u5].map((s, i, all) => prep(s, all.filter((x, j) => j < i && x.unit === s.unit).length));
const byId = new Map(SKILLS.map((s) => [s.id, s]));
export const skillById = (id) => byId.get(id);
