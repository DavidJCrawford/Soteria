// The curriculum, recall deck and reward catalogues: rules that are easy to break by accident.
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { store, fresh } from '../helpers/env.js';
const game = await import('../../js/game.js');
const recall = await import('../../js/recall.js');
const { SKILLS, UNITS, STRANDS, skillById } = await import('../../js/skills.js');
const { CERTS } = await import('../../js/certs.js');
const { CASES } = await import('../../js/cases.js');
const { SONGS, parse, freq } = await import('../../js/songs.js');
const root = new URL('../../', import.meta.url);

beforeEach(() => fresh());

test('every question bank passes the content checker', () => {
  const out = execFileSync('node', [new URL('scripts/check-content.mjs', root).pathname], { encoding: 'utf8' });
  assert.match(out, /OK/);
});

test('five levels, each with skills in every one of its strands and six placement skills', () => {
  assert.equal(UNITS.length, 5);
  for (const u of UNITS) {
    const list = SKILLS.filter((s) => s.unit === u.id);
    assert.ok(list.length >= 12, `${u.id} has ${list.length} skills`);
    assert.equal(list.filter((s) => s.placement).length, 6, `${u.id} placement skills`);
  }
  for (const s of SKILLS) assert.ok(STRANDS[s.strand], `${s.id} strand`);
  assert.ok(skillById(SKILLS[0].id));
});

test('gen() gives a well-formed question at each difficulty and avoids stems already used', () => {
  for (const s of SKILLS) {
    for (const d of [1, 2, 3]) {
      const q = s.gen(d);
      assert.equal(q.type, 'choice');
      assert.equal(q.diff, d, `${s.id} d${d}`);
      assert.equal(q.choices.length, 4);
      assert.ok(q.choices.includes(q.answer));
      const avoid = s.qs.filter((x) => x.d === d && x.q !== q.key).map((x) => x.q);
      assert.equal(s.gen(d, avoid).key, q.key, 'the only stem left at that difficulty');
    }
  }
});

test('every brain link in the curriculum and the case files points at a note that exists', () => {
  for (const x of [...SKILLS, ...CASES]) if (x.brain) assert.ok(existsSync(new URL('brain' + x.brain, root)), `${x.id}: ${x.brain}`);
});

test('every certification is covered by at least two skills', () => {
  for (const c of CERTS) assert.ok(SKILLS.filter((s) => s.certs.includes(c.id)).length >= 2, c.id);
});

test('recall deck: unique ids, unique answers per pool, 20+ cards per pool', () => {
  const { CARDS, POOLS } = recall;
  assert.equal(new Set(CARDS.map((c) => c.id)).size, CARDS.length);
  for (const pool of Object.keys(POOLS)) {
    const list = CARDS.filter((c) => c.pool === pool);
    assert.ok(list.length >= 20, pool);
    assert.equal(new Set(list.map((c) => c.a)).size, list.length, `${pool} answers`);
  }
  for (const c of CARDS) assert.ok(POOLS[c.pool], `${c.id} pool`);
});

test('drill() gives ten different cards, each with four options from its own pool', () => {
  const qs = recall.drill(10);
  assert.equal(qs.length, 10);
  assert.equal(new Set(qs.map((q) => q.fact)).size, 10);
  for (const q of qs) {
    assert.equal(q.choices.length, 4);
    assert.equal(new Set(q.choices).size, 4);
    assert.ok(q.choices.includes(q.answer));
  }
});

test('recordFact() and poolScores() track what you know', () => {
  const card = recall.CARDS[0];
  recall.recordFact(card.id, true, 3000);
  recall.recordFact(card.id, true, 3000);
  const pool = recall.poolScores().find((p) => p.id === card.pool);
  assert.equal(pool.seen, 1);
  assert.equal(pool.known, 1);
  recall.recordFact(card.id, false, 3000);
  recall.recordFact(card.id, false, 3000);
  assert.equal(recall.poolScores().find((p) => p.id === card.pool).known, 0);
});

test('song notation parses, and every note is a real pitch', () => {
  assert.deepEqual(parse('C5 E5/2 r r/3'), [{ note: 'C5', steps: 1 }, { note: 'E5', steps: 2 }, { note: null, steps: 1 }, { note: null, steps: 3 }]);
  assert.equal(Math.round(freq('A4')), 440);
  for (const s of SONGS) for (const line of [s.lead, s.bass].filter(Boolean)) for (const e of parse(line)) if (e.note) assert.ok(freq(e.note), `${s.id}: ${e.note}`);
});

test('catalogue ids are unique, and insignia codes fit on a badge', () => {
  for (const [name, list] of [['songs', SONGS], ['insignia', game.STICKERS], ['themes', game.THEMES], ['cases', CASES], ['certs', CERTS]]) {
    assert.equal(new Set(list.map((x) => x.id)).size, list.length, name);
  }
  for (const s of game.STICKERS) assert.ok(s.code.length <= 5 && game.RARITY_LABEL[s.rarity], s.id);
});

test('case files: the first is free, the rest unlock by a milestone', () => {
  assert.ok(CASES[0].unlock.free);
  for (const c of CASES.slice(1)) assert.ok(!c.unlock.free && !c.unlock.price, c.id);
  for (const c of CASES) assert.ok(c.story && c.lesson && c.year, c.id);
});

test('the first song and a free theme are equipped on a new profile', () => {
  const p = store.get();
  assert.equal(SONGS.find((s) => s.id === p.equipped.song).unlock.free, true);
  assert.ok(game.THEMES.some((t) => t.id === p.equipped.theme && !t.price));
});

test('offline: the service worker caches every module and content file', () => {
  const sw = readFileSync(new URL('sw.js', root), 'utf8');
  for (const dir of ['js/', 'js/content/']) for (const f of readdirSync(new URL(dir, root))) if (f.endsWith('.js')) assert.ok(sw.includes(`'${dir}${f}'`), `${dir}${f}`);
});
