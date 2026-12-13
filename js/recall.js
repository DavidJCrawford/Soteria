// Rapid recall: a quick daily drill of ports, acronyms, standards, crypto facts and attack names.
// Cards you miss or answer slowly come back more often. Wrong options are other answers from the same pool.
import * as store from './store.js';
import CARDS from './content/recall.js';
import { shuffle } from './util.js';

const h = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const POOLS = { ports: 'Ports and protocols', acronyms: 'Acronyms', standards: 'Standards and frameworks', crypto: 'Cryptography', attacks: 'Attacks and threats' };
export { CARDS };

function weight(c) {
  const f = store.get().facts[c.id];
  if (!f) return 3;
  const errRate = (f.wrong + 1) / (f.seen + 2);
  const slow = f.ms > 9000 ? 1.5 : f.ms > 5000 ? 1 : 0.3;
  return 0.3 + errRate * 6 + slow;
}

function card(c) {
  const others = shuffle(CARDS.filter((o) => o.pool === c.pool && o.a !== c.a)).slice(0, 3).map((o) => h(o.a));
  return { type: 'choice', fact: c.id, tag: `Rapid recall · ${POOLS[c.pool] || c.pool}`, prompt: `<span class="recall-q">${h(c.q)}</span>`, answer: h(c.a), choices: shuffle([h(c.a), ...others]), explain: `${h(c.q)}: <b>${h(c.a)}</b>.` };
}

// n distinct cards, weighted towards the ones you find hard.
export function drill(n = 10) {
  const out = [];
  const left = [...CARDS];
  while (out.length < n && left.length) {
    const ws = left.map(weight);
    let t = Math.random() * ws.reduce((a, b) => a + b, 0);
    let i = 0;
    while (i < left.length - 1 && (t -= ws[i]) > 0) i++;
    out.push(card(left.splice(i, 1)[0]));
  }
  return out;
}

export function recordFact(id, ok, ms) {
  const f = (store.get().facts[id] ||= { seen: 0, wrong: 0, ms: 0 });
  f.seen++;
  if (!ok) f.wrong++;
  f.ms = f.ms ? Math.round(f.ms * 0.6 + Math.min(ms, 60000) * 0.4) : Math.min(ms, 60000);
}

// Share of each pool's cards you know: seen, and right on most tries.
export function poolScores() {
  const facts = store.get().facts;
  return Object.entries(POOLS).map(([id, name]) => {
    const list = CARDS.filter((c) => c.pool === id);
    const seen = list.filter((c) => facts[c.id]);
    const known = seen.filter((c) => (facts[c.id].wrong + 0.5) / (facts[c.id].seen + 1) < 0.34);
    return { id, name, total: list.length, seen: seen.length, known: known.length };
  });
}
