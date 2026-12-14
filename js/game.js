// Gamification: XP, ranks, daily goal, streak, quests, collectibles.
import * as store from './store.js';
import { SKILLS, UNITS } from './skills.js';
import { pick } from './util.js';

export const RANK_XP = (r) => 200 + r * 100; // XP needed to go from rank r to r+1

// Rank titles, one per band of four ranks. Rank 1-4 Recruit, 5-8 Analyst, and so on.
export const TITLES = ['Recruit', 'Analyst', 'Operator', 'Engineer', 'Specialist', 'Architect', 'Principal', 'Fellow'];
export const rankTitle = (rank) => TITLES[Math.min(TITLES.length - 1, Math.floor((rank - 1) / 4))];

export function rankInfo(xp) {
  let rank = 1, need = RANK_XP(1), rest = xp;
  while (rest >= need) { rest -= need; rank++; need = RANK_XP(rank); }
  return { rank, into: rest, need, title: rankTitle(rank) };
}

// ---------- Collectibles ----------
// Insignia: original badges on a security theme. Rarity sets drop odds and shop price; it is shown
// as a classification marking.
export const STICKERS = [
  ...[['syn', 'SYN', 'Handshake'], ['ack', 'ACK', 'Acknowledged'], ['ttl', 'TTL', 'Time to Live'], ['nat', 'NAT', 'Translator'],
    ['dns', 'DNS', 'Resolver'], ['mac', 'MAC', 'Hardware Address'], ['vlan', 'VLAN', 'Segment'], ['ping', 'ICMP', 'Echo Request'],
    ['hash', 'SHA', 'Digest'], ['salt', 'SALT', 'Salt'], ['xor', 'XOR', 'Exclusive Or'], ['tls', 'TLS', 'Secure Channel'],
    ['vpn', 'VPN', 'Tunnel'], ['mfa', 'MFA', 'Second Factor'], ['log', 'LOG', 'Audit Trail'], ['ntp', 'NTP', 'Time Source'],
    ['acl', 'ACL', 'Access List'], ['zulu', 'UTC', 'Zulu Time'], ['cve', 'CVE', 'Catalogued'], ['dmz', 'DMZ', 'Buffer Zone']].map(([id, code, name]) => ({ id, code, name, rarity: 'common' })),
  ...[['aes', 'AES', 'Block Cipher'], ['rsa', 'RSA', 'Trapdoor'], ['ecc', 'ECC', 'Elliptic Curve'], ['pki', 'PKI', 'Chain of Trust'],
    ['hsm', 'HSM', 'Key Vault'], ['tpm', 'TPM', 'Root of Trust'], ['edr', 'EDR', 'Endpoint Sensor'], ['siem', 'SIEM', 'Correlator'],
    ['yara', 'YARA', 'Pattern Rule'], ['osdp', 'OSDP', 'Secure Reader'], ['plc', 'PLC', 'Controller'], ['scada', 'HMI', 'Supervisor'],
    ['sbom', 'SBOM', 'Ingredients List'], ['jwt', 'JWT', 'Bearer Token']].map(([id, code, name]) => ({ id, code, name, rarity: 'rare' })),
  ...[['zt', 'ZT', 'Never Trust'], ['zeroday', '0DAY', 'Zero Day'], ['apt', 'APT', 'Persistent Threat'], ['attck', 'TTP', 'The Matrix'],
    ['pqc', 'PQC', 'Lattice'], ['zones', 'IACS', 'Zones and Conduits'], ['fido', 'FIDO', 'Passkey'], ['red', 'RED', 'Red Cell'],
    ['blue', 'BLUE', 'Blue Cell']].map(([id, code, name]) => ({ id, code, name, rarity: 'epic' })),
  ...[['root', '#', 'Root Shell'], ['golden', 'KRB', 'Golden Ticket'], ['airgap', 'GAP', 'Air Gap'], ['tempest', 'EMSEC', 'Tempest'],
    ['seal', 'ΣΩ', 'Seal of Soteria']].map(([id, code, name]) => ({ id, code, name, rarity: 'legendary' })),
];
export const PRICE = { common: 60, rare: 140, epic: 280, legendary: 600 };
// Rarity climbs from sand to yellow to orange to red, in step with the classification.
export const RARITY_COLOUR = { common: '#9c907a', rare: '#d9a521', epic: '#f2873a', legendary: '#ff4b33' };
export const RARITY_LABEL = { common: 'Restricted', rare: 'Confidential', epic: 'Secret', legendary: 'Top Secret' };

// Themes change the accent colours, and dark or light base.
export const THEMES = [
  { id: 'paper', name: 'Paper', price: 0, mode: 'light', accent: '#ff4b33', accent2: '#1a1a18' },
  { id: 'nightops', name: 'Night Ops', price: 0, mode: 'dark', accent: '#ff4b33', accent2: '#fbfaf7' },
  { id: 'phosphor', name: 'Phosphor', price: 300, mode: 'dark', accent: '#5ee08a', accent2: '#b6e35a' },
  { id: 'amber', name: 'Amber Terminal', price: 300, mode: 'dark', accent: '#f0a53a', accent2: '#e0743a' },
  { id: 'glacier', name: 'Glacier', price: 300, mode: 'light', accent: '#2f62d8', accent2: '#0f8fb8' },
  { id: 'blueteam', name: 'Blue Team', price: 450, mode: 'dark', accent: '#6ea8fe', accent2: '#4fd1e0' },
  { id: 'redteam', name: 'Red Team', price: 450, mode: 'dark', accent: '#f06a7a', accent2: '#f29a54' },
  { id: 'ivory', name: 'Ivory and Ink', price: 450, mode: 'light', accent: '#2c3440', accent2: '#a86a1c' },
  { id: 'ultraviolet', name: 'Ultraviolet', price: 600, mode: 'dark', accent: '#a98bfa', accent2: '#ef7fbf' },
  { id: 'purpleteam', name: 'Purple Team', price: 800, mode: 'dark', accent: '#c08cf5', accent2: '#6ea8fe' },
];

export function rollSticker(bonus = 0) {
  const p = store.get();
  const roll = Math.random() - bonus;
  const rarity = roll < 0.03 ? 'legendary' : roll < 0.12 ? 'epic' : roll < 0.4 ? 'rare' : 'common';
  const pool = STICKERS.filter((s) => s.rarity === rarity && !p.collection.includes(s.id));
  const any = STICKERS.filter((s) => !p.collection.includes(s.id));
  const s = pool.length ? pick(pool) : any.length ? pick(any) : null;
  if (s) p.collection.push(s.id);
  return s; // null when every insignia is owned
}

// ---------- Streak + daily goal ----------
function daysBetween(a, b) {
  return Math.round((new Date(b + 'T00:00') - new Date(a + 'T00:00')) / 86400000);
}

// Call on app open: applies a streak freeze or breaks the streak if days were missed.
export function checkStreak() {
  const p = store.get();
  const s = p.streak;
  if (!s.last) return;
  const gap = daysBetween(s.last, store.today());
  if (gap <= 1) return;
  if (gap === 2 && s.freezes > 0) {
    const y = new Date();
    y.setDate(y.getDate() - 1); // calendar arithmetic, so a daylight-saving change can't skip a day
    s.freezes--; s.last = store.today(y);
  }
  else s.count = 0;
  store.save();
}

// Pay the daily-goal reward and extend the streak, once per day, as soon as today's XP reaches the goal.
// Returns true the moment it happens. Runs after XP is added and after the goal setting changes, so
// lowering the goal mid-day still counts and raising it again can't pay the reward twice.
export function settleGoal() {
  const p = store.get();
  const d = store.dayRecord();
  if (d.goalPaid || d.xp < p.dailyGoal) return false;
  d.goalPaid = true;
  p.notes += 40;
  const t = store.today();
  if (p.streak.last !== t) {
    const gap = p.streak.last ? daysBetween(p.streak.last, t) : 99;
    p.streak.count = gap === 1 ? p.streak.count + 1 : 1;
    p.streak.last = t;
    p.streak.best = Math.max(p.streak.best, p.streak.count);
    if (p.streak.count % 7 === 0) p.streak.freezes = Math.min(p.streak.freezes + 1, 3);
  }
  store.save();
  return true;
}

export function setGoal(xp) {
  store.get().dailyGoal = xp;
  store.save();
  return settleGoal();
}

export function addXP(amount) {
  checkStreak(); // the app may have stayed open since a missed day
  const p = store.get();
  const before = rankInfo(p.xp).rank;
  p.xp += amount;
  store.dayRecord().xp += amount;
  store.save();
  const goalJustMet = settleGoal();
  return { rankUp: rankInfo(p.xp).rank > before, goalJustMet };
}

// ---------- Daily quests ----------
// The same three every day, in this order. They can be done in any order.
const DAILY = [
  { kind: 'warmup', text: 'Run a Rapid recall drill', target: 1 },
  { kind: 'lessons', text: 'Finish 2 lessons', target: 2 },
  { kind: 'review', text: 'Finish a Review session', target: 1 },
];
const QUESTS_V = 2;

export function quests() {
  const p = store.get();
  const t = store.today();
  if (p.quests.date !== t || p.quests.v !== QUESTS_V) {
    // Keep today's progress when an older random list is swapped for the fixed one.
    const old = p.quests.date === t ? p.quests.list : [];
    const list = DAILY.map((q) => {
      const was = old.find((o) => o.kind === q.kind);
      const progress = Math.min(q.target, was?.progress || 0);
      return { ...q, progress, done: !!was?.done && progress >= q.target, reward: 25 };
    });
    p.quests = { date: t, v: QUESTS_V, list, chestClaimed: false };
    store.save();
  }
  return p.quests;
}

// Returns quests completed by this event.
export function questEvent(kind, amount = 1) {
  const q = quests();
  const p = store.get();
  const done = [];
  for (const item of q.list) {
    if (item.kind !== kind || item.done) continue;
    item.progress = Math.min(item.target, item.progress + amount);
    if (item.progress >= item.target) { item.done = true; p.notes += item.reward; done.push(item); }
  }
  store.save();
  return done;
}

// ---------- Unlock rules shared by characters and songs ----------
// { free } | { price } | { stars } | { streak } | { rank } | { lessons } | { mastered }
export function stats() {
  const p = store.get();
  const stars = Object.values(p.skills).reduce((a, sk) => a + (sk.level || 0), 0);
  const mastered = UNITS.some((u) => SKILLS.filter((s) => s.unit === u.id).every((s) => (p.skills[s.id]?.level || 0) >= 2)); // two stars on every skill in a level (placement alone can't do it)
  return { stars, streak: p.streak.best, rank: rankInfo(p.xp).rank, lessons: p.lessons, mastered };
}

export function owned(kind, id) {
  return store.get().collection.includes(`${kind}:${id}`);
}

// Returns { ok, label, progress 0..1, buy } describing whether an item can be taken.
export function unlockState(item, st = stats()) {
  const u = item.unlock || {};
  if (u.free) return { ok: true, label: 'Free', progress: 1 };
  if (u.price) return { ok: false, buy: u.price, label: `${u.price} credits`, progress: Math.min(1, store.get().notes / u.price) };
  const [key, need, text] = u.stars ? ['stars', u.stars, `Earn ${u.stars} stars`] : u.streak ? ['streak', u.streak, `${u.streak}-day streak`] : u.rank ? ['rank', u.rank, `Reach rank ${u.rank}`] : u.lessons ? ['lessons', u.lessons, `Finish ${u.lessons} lessons`] : ['mastered', 1, 'Two stars on every skill in a level'];
  const have = key === 'mastered' ? (st.mastered ? 1 : 0) : st[key];
  return { ok: have >= need, label: text, progress: Math.min(1, have / need), have, need };
}

// Grant any milestone rewards that have just been earned. Returns the new items.
export function claimMilestones(lists) {
  const p = store.get();
  const st = stats();
  const fresh = [];
  for (const [kind, items] of lists) {
    for (const it of items) {
      if (it.unlock.free || it.unlock.price || owned(kind, it.id)) continue;
      if (unlockState(it, st).ok) { p.collection.push(`${kind}:${it.id}`); fresh.push({ kind, item: it }); }
    }
  }
  if (fresh.length) store.save();
  return fresh;
}
