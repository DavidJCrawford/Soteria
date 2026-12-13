// Checks the curriculum question banks: node scripts/check-content.mjs [unit-file.js ...]
// Exits non-zero and lists every problem found.
import { readdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join, resolve } from 'node:path';
import { CERTS } from '../js/certs.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const STRANDS = ['gov', 'data', 'arch', 'net', 'iam', 'test', 'ops', 'dev', 'cps'];
const certIds = new Set(CERTS.map((c) => c.id));
const files = process.argv.slice(2).length ? process.argv.slice(2).map((f) => resolve(f))
  : readdirSync(join(root, 'js/content')).filter((f) => /^u\d.*\.js$/.test(f)).map((f) => join(root, 'js/content', f));
const errs = [];
const ids = new Set();
let nSkills = 0, nQs = 0;
for (const f of files) {
  const mod = (await import(pathToFileURL(f))).default;
  if (!Array.isArray(mod)) { errs.push(`${f}: default export is not an array`); continue; }
  for (const s of mod) {
    nSkills++;
    const where = `${f.split('/').pop()} ${s.id}`;
    if (!/^[a-z0-9][a-z0-9-]{1,40}$/.test(s.id || '')) errs.push(`${where}: bad id`);
    if (ids.has(s.id)) errs.push(`${where}: duplicate id`); ids.add(s.id);
    for (const k of ['unit', 'title', 'brief']) if (typeof s[k] !== 'string' || !s[k]) errs.push(`${where}: missing ${k}`);
    if (!STRANDS.includes(s.strand)) errs.push(`${where}: strand must be one of ${STRANDS}`);
    if (!Array.isArray(s.certs) || !s.certs.every((c) => certIds.has(c))) errs.push(`${where}: certs must be codes from js/certs.js`);
    if (!Array.isArray(s.keys) || s.keys.length < 3) errs.push(`${where}: keys needs 3+ points`);
    if (s.read && !s.read.every((r) => r.t && /^https:\/\//.test(r.u))) errs.push(`${where}: read entries need t and https u`);
    if (!Array.isArray(s.qs)) { errs.push(`${where}: no qs`); continue; }
    for (const d of [1, 2, 3]) { const n = s.qs.filter((q) => q.d === d).length; if (n < 6) errs.push(`${where}: only ${n} questions at d${d} (need 6)`); }
    const stems = new Set();
    s.qs.forEach((q, i) => {
      nQs++;
      const w = `${where} q${i + 1}`;
      if (![1, 2, 3].includes(q.d)) errs.push(`${w}: d must be 1, 2 or 3`);
      if (!q.q || !q.a || !q.why) errs.push(`${w}: needs q, a and why`);
      if (!Array.isArray(q.x) || q.x.length !== 3) errs.push(`${w}: x must have exactly 3 distractors`);
      const opts = [q.a, ...(q.x || [])].map((o) => String(o).trim().toLowerCase());
      if (new Set(opts).size !== opts.length) errs.push(`${w}: duplicate options`);
      if (opts.some((o) => /all of the above|none of the above|both a and b/.test(o))) errs.push(`${w}: no "all/none of the above" options`);
      if (stems.has(q.q)) errs.push(`${w}: duplicate question`); stems.add(q.q);
      const lens = (q.x || []).map((o) => String(o).length);
      if (lens.length && String(q.a).length > 1.8 * Math.max(...lens) && String(q.a).length > 40) errs.push(`${w}: answer is much longer than every distractor (a giveaway)`);
      if (/<(?!\/?(b|i|code|em|strong|br)\b)/i.test([q.q, q.a, ...(q.x || []), q.why].join(' '))) errs.push(`${w}: only <b> <i> <code> <em> <strong> <br> tags allowed`);
    });
  }
}
console.log(`${files.length} files, ${nSkills} skills, ${nQs} questions`);
if (errs.length) { console.log(errs.join('\n')); process.exit(1); }
console.log('OK');
