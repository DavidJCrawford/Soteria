// Soteria: app shell, screens and lesson runner.
import * as store from './store.js';
import * as game from './game.js';
import * as learn from './learn.js';
import * as recall from './recall.js';
import { sfx, unlock, setEnabled } from './sound.js';
import { SKILLS, UNITS, STRANDS, skillById, strandIcon } from './skills.js';
import { CERTS } from './certs.js';
import { CASES } from './cases.js';
import { pick } from './util.js';
import * as songs from './songs.js';
import { playArcade } from './arcade.js';
import { playCruiser } from './cruiser.js';
import * as device from './device.js';

const REPO = 'https://github.com/DavidJCrawford/Soteria';
const $app = document.getElementById('app');
let tab = 'learn';
let lesson = null;   // active lesson state

const PRAISE = ['Correct.', 'Exactly right.', 'Well reasoned.', 'Spot on.', 'Clean answer.', 'Textbook.', 'Confirmed.', 'Ka pai.'];
// Placement only: an honest "I don't know" scores as a miss, so a lucky guess can't place you too high.
const IDK = '__idk__';
const ENCOURAGE = ['Not quite. Here is the reasoning.', 'Close. Read why.', 'Not this time.', 'Worth another look.'];
const CHEER = [
  'Twenty focused minutes a day compounds.',
  'Every expert was once a beginner who kept going.',
  'Defenders learn from every incident. So can you.',
  'Small, steady sessions beat a weekend cram.',
  'A wrong answer now is a right one in the exam.',
  'Depth comes from coming back.',
];

// ---------- icons ----------
const svg = (body, cls = 'ic') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
const I = {
  logo: '<path d="M12 2.5 4 5.5v6c0 5 3.4 8.8 8 10 4.6-1.2 8-5 8-10v-6l-8-3z"/><circle cx="12" cy="10" r="1.8" fill="currentColor" stroke="none"/><path d="M11.1 11h1.8l.6 4.2h-3z" fill="currentColor" stroke="none"/>',
  flame: '<path d="M12 21c-3.6 0-6-2.4-6-5.6 0-3.3 2.4-5 3.4-8.4.9 1.5 1.6 2.5 2.6 3 .3-2.4 1.4-5 3.4-7 .4 3.4 4.6 6 4.6 11 0 4.3-3.6 7-8 7z"/>',
  credit: '<path d="M12 2.8 20 7.4v9.2l-8 4.6-8-4.6V7.4z"/><path d="M12 8v8M9.2 9.6l5.6 4.8M14.8 9.6l-5.6 4.8"/>',
  rank: '<path d="m5 15 7-4 7 4M5 20l7-4 7 4M5 10l7-4 7 4"/>',
  learn: '<path d="M3 7.5 12 3l9 4.5-9 4.5-9-4.5z"/><path d="M7 10v5c1.4 1.3 3 2 5 2s3.6-.7 5-2v-5M21 7.5V13"/>',
  practise: '<path d="M4 12a8 8 0 1 0 2.3-5.6"/><path d="M4 4v4h4"/><path d="M12 8v4l2.5 2"/>',
  vault: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="12" cy="12" r="4"/><path d="M12 8v1.5M12 14.5V16M8 12h1.5M14.5 12H16M3 9H1.5M3 15H1.5"/>',
  me: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4.2-6 8-6s7 2 8 6"/>',
  play: '<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="1.5" fill="currentColor"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  cross: '<path d="M6 6l12 12M18 6 6 18"/>',
  bolt: '<path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12z"/>',
  review: '<path d="M20 11a8 8 0 0 0-14.8-4M4 13a8 8 0 0 0 14.8 4"/><path d="M5 3v4h4M19 21v-4h-4"/>',
  shuffle: '<path d="M3 7h4c4.5 0 5.5 10 10 10h4M3 17h4c1.8 0 3-1.6 4-3.7M14 9.7C15 8 16.2 7 17 7h4M18 4l3 3-3 3M18 14l3 3-3 3"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>',
  link: '<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3.2-3.2a4.5 4.5 0 0 0-6.4-6.4L12 5.6"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3.2 3.2a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2"/>',
  hint: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
  save: '<path d="M5 3h11l3 3v15H5z"/><path d="M8 3v5h7V3M8 21v-7h8v7"/>',
  open: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  ship: '<path d="M12 2 6 14l6-2 6 2z"/><path d="M9 16l-1 5 4-2 4 2-1-5"/>',
  fibre: '<path d="M2 12c3-6 6-6 10 0s7 6 10 0"/><path d="M2 17c3-6 6-6 10 0s7 6 10 0" opacity=".5"/>',
  install: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M12 7v7M9 11l3 3 3-3"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  shield: '<path d="M12 3 5 6v5c0 4.5 3 8 7 9.5 4-1.5 7-5 7-9.5V6z"/>',
  snow: '<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 2 3-2M9 20l3-2 3 2"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  wave: '<path d="M2 12h3l3-7 4 14 3-9 2 4h5"/>',
};
const ic = (name, cls) => svg(I[name], cls);

// ---------- helpers ----------
const h = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function applyTheme() {
  const p = store.get();
  const t = game.THEMES.find((x) => x.id === p?.equipped?.theme) || game.THEMES[0];
  const root = document.documentElement;
  root.style.setProperty('--accent', t.accent);
  root.style.setProperty('--accent2', t.accent2);
  root.dataset.mode = t.mode;
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', t.mode === 'light' ? '#f4f1ea' : '#0b0f14');
}
function toast(msg) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2400);
}
// A short burst of fine particles in the accent colours.
function sparks(n = 30) {
  const box = document.createElement('div');
  box.className = 'sparks';
  for (let i = 0; i < n; i++) {
    const it = document.createElement('i');
    it.style.left = 20 + Math.random() * 60 + 'vw';
    it.style.setProperty('--dx', (Math.random() - 0.5) * 60 + 'vw');
    it.style.animationDuration = 1.2 + Math.random() * 1.2 + 's';
    it.style.animationDelay = Math.random() * 0.3 + 's';
    if (i % 3 === 0) it.className = 'alt';
    box.appendChild(it);
  }
  document.body.appendChild(box);
  setTimeout(() => box.remove(), 3000);
}
function modal(html, onMount) {
  const back = document.createElement('div');
  back.className = 'modal-back';
  back.innerHTML = `<div class="modal" role="dialog" aria-modal="true">${html}</div>`;
  document.body.appendChild(back);
  const close = () => back.remove();
  back.addEventListener('click', (e) => { if (e.target === back) close(); });
  onMount?.(back, close);
  return close;
}
const stars = (n) => `<span class="stars" aria-label="${n} of 3 stars">${'<b>★</b>'.repeat(n)}${'<i>★</i>'.repeat(3 - n)}</span>`;
const unitOf = (id) => UNITS.find((u) => u.id === id);
function greeting() {
  const hr = new Date().getHours();
  return hr < 5 ? 'Working late' : hr < 12 ? 'Good morning' : hr < 18 ? 'Good afternoon' : 'Good evening';
}

// ---------- top + tab bar ----------
function topbar() {
  const p = store.get();
  const rk = game.rankInfo(p.xp);
  const streakOn = p.streak.last === store.today();
  return `<header class="topbar">
    <div class="brand">${ic('logo', 'logo')}<span>Soteria</span></div>
    <div class="grow"></div>
    <span class="pill streak ${streakOn ? 'on' : ''}" title="Day streak">${ic('flame')}<b>${p.streak.count}</b></span>
    <span class="pill notes" title="Credits">${ic('credit')}<b>${p.notes}</b></span>
    <span class="pill rank" title="Rank ${rk.rank}">${ic('rank')}<b>${rk.title}</b><span class="rank-n">${rk.rank}</span></span>
  </header>`;
}
function tabbar() {
  const on = tab === 'stats' ? 'profile' : tab;
  const t = (id, icon, label) => `<button data-tab="${id}" class="${on === id ? 'on' : ''}">${ic(icon)}<span>${label}</span></button>`;
  return `<nav class="tabbar">${t('learn', 'learn', 'Learn')}${t('practice', 'practise', 'Practise')}${t('collection', 'vault', 'Vault')}${t('profile', 'me', 'Profile')}</nav>`;
}

function render() {
  if (lesson) return renderLesson();
  const p = store.get();
  if (!p) return renderWelcome();
  applyTheme();
  document.body.dataset.day = store.today();
  const body = { learn: renderLearn, practice: renderPractice, collection: renderCollection, profile: renderProfile, stats: renderStats }[tab]();
  $app.innerHTML = `<main class="screen">${topbar()}${body}</main>${tabbar()}`;
  $app.querySelectorAll('[data-tab]').forEach((b) => b.onclick = () => { sfx.tap(); tab = b.dataset.tab; render(); window.scrollTo(0, 0); });
  bind();
}

// Generic data-act click binding for the current screen.
const ACTIONS = {};
function bind() {
  $app.querySelectorAll('[data-act]').forEach((el) => {
    el.onclick = (e) => { unlock(); const fn = ACTIONS[el.dataset.act]; if (fn) fn(el.dataset.arg, e, el); };
  });
}

// ---------- Welcome / onboarding ----------
const GOALS = [[100, 'Light', 'about 10 min'], [200, 'Steady', 'about 20 min'], [300, 'Committed', 'about 30 min'], [450, 'Intense', 'about 45 min']];
let onboardGoal = 200;
function renderWelcome() {
  applyTheme();
  $app.innerHTML = `<main class="screen full welcome">
    <div class="welcome-in">
      <div class="welcome-mark">${ic('logo', 'logo-xl')}</div>
      <p class="eyebrow">Σωτηρία · safety, deliverance</p>
      <h1 class="display">Soteria</h1>
      <p class="lede">A daily practice for becoming a world-class security practitioner. Five levels from foundations to expert, across every domain from governance to OT, mapped to the certifications that matter.</p>
      ${device.isStandalone() && device.isIOS() ? `<div class="card safety moving">${ic('install', 'pf-icon')}<div class="grow"><h3>Moving from Safari?</h3><div class="muted small">Bring your progress with you: choose the Soteria backup you saved.</div></div><button class="btn sm" id="restore2">Restore</button></div>` : ''}
      <div class="card stack form">
        <label class="field-label" for="nm">What should I call you?</label>
        <input id="nm" class="field" maxlength="24" placeholder="Your first name" autocomplete="given-name">
        <span class="field-label">Daily goal</span>
        <div class="seg goals" id="goal">
          ${GOALS.map(([v, l, t]) => `<button data-v="${v}" class="${v === onboardGoal ? 'on' : ''}"><b>${l}</b><small>${v} XP · ${t}</small></button>`).join('')}
        </div>
        <p class="muted small">About 10 XP per correct answer. Most lessons take 6 to 10 minutes.</p>
      </div>
      <button class="btn wide" id="go">Begin ${ic('arrow')}</button>
      <button class="btn ghost wide" id="restore">I have a backup file</button>
      <input type="file" id="file" accept="application/json,.json" class="hidden">
    </div>
    ${credit()}
  </main>`;
  const nm = document.getElementById('nm');
  document.querySelectorAll('#goal button').forEach((b) => b.onclick = () => { onboardGoal = +b.dataset.v; document.querySelectorAll('#goal button').forEach((x) => x.classList.toggle('on', x === b)); });
  document.getElementById('go').onclick = () => {
    unlock();
    const name = nm.value.trim();
    if (!name) { nm.focus(); toast('Type your name first'); return; }
    const p = store.create(name);
    p.dailyGoal = onboardGoal;
    store.save();
    afterLoad(p);
    sfx.complete();
    window.scrollTo(0, 0);
    askPlacement(true);
  };
  document.getElementById('restore').onclick = () => document.getElementById('file').click();
  const r2 = document.getElementById('restore2');
  if (r2) r2.onclick = () => document.getElementById('file').click();
  document.getElementById('file').onchange = (e) => restoreFrom(e.target.files[0]);
}

function restoreFrom(file) {
  if (!file) return;
  store.importBackup(file).then((p) => { afterLoad(p); toast('Backup restored'); sfx.unlock(); tab = 'learn'; render(); })
    .catch((err) => toast(err.message || 'Could not read that file'));
}

function askPlacement(first) {
  modal(`<div class="stack">
    <span class="pf-icon">${ic('compass')}</span>
    <h2>${first ? 'Find your starting level?' : 'Placement check'}</h2>
    <p class="muted">Six questions from Foundations. Get four right and it moves up to the next level, all the way to Expert. It stops when the questions get too hard. If you don't know an answer, choose <b>I don’t know</b> rather than guessing: a lucky guess could start you too high. Don't look things up. It takes 6 to 30 questions.</p>
    <button class="btn wide" data-m="go">Start the check</button>
    <button class="btn ghost wide" data-m="skip">${first ? 'Skip, start at Foundations' : 'Not now'}</button>
  </div>`, (el, close) => {
    el.querySelector('[data-m=go]').onclick = () => { close(); startLesson('placement'); };
    el.querySelector('[data-m=skip]').onclick = () => { close(); if (first) { store.get().placementDone = true; store.save(); } render(); };
  });
  render();
}

// ---------- Learn (home) ----------
let openUnits = null; // levels expanded on the Learn screen; starts with the one holding the next skill
function renderLearn() {
  const p = store.get();
  const q = game.quests();
  const d = store.dayRecord();
  const pct = Math.min(100, Math.round((d.xp / p.dailyGoal) * 100));
  const next = learn.nextSkill();
  const ns = skillById(next);
  const met = d.xp >= p.dailyGoal;
  const msg = met ? `Daily goal met. ${p.streak.count}-day streak.` : pick(CHEER);
  if (!openUnits) openUnits = new Set([ns.unit]);

  const units = UNITS.map((u, ui) => {
    const prog = learn.unitProgress(u.id);
    const list = SKILLS.filter((s) => s.unit === u.id);
    const weak = list.filter((s) => learn.isWeak(s.id)).length;
    const open = openUnits.has(u.id);
    const strands = [...new Set(list.map((s) => s.strand))];
    const sub = [`${prog.done} of ${prog.total} started`, weak ? `${weak} need practice` : '', u.id === ns.unit ? 'Up next is here' : ''].filter(Boolean).join(' · ');
    return `<section class="unit u${ui + 1} ${open ? 'open' : ''}">
      <button class="unit-head" data-act="unit" data-arg="${u.id}" aria-expanded="${open}">
        <span class="unit-num">${String(ui + 1).padStart(2, '0')}</span>
        <span class="unit-title"><h2>${h(u.title)}</h2><span class="unit-sub">${h(u.pitch)}</span><span class="unit-sub dim">${sub}</span></span>
        <span class="uprog"><b>${prog.stars}</b>/${prog.max} ★</span>
        ${ic('chevron', 'unit-chev')}
        <span class="unit-bar"><i style="width:${(prog.stars / prog.max) * 100}%"></i></span>
      </button>
      ${open ? `<div class="unit-body">
        ${strands.map((st) => `<div class="strand">${strandIcon(st, 'strand-ic')}${h(STRANDS[st])}</div><div class="nodes">${list.filter((s) => s.strand === st).map((s) => node(s, next)).join('')}</div>`).join('')}
        <button class="btn ghost unit-mix" data-act="mixed" data-arg="${u.id}">${ic('shuffle')} Mixed challenge: ${h(u.title)}</button>
      </div>` : ''}
    </section>`;
  }).join('');

  return `<div class="hero">
    <div class="card greet">
      <div class="greet-text"><p class="eyebrow">${greeting()}</p><h1 class="display sm">${h(p.name)}</h1><p class="lede sm">${h(msg)}</p></div>
      <button class="upnext" data-act="skill" data-arg="${next}">
        <span class="upnext-icon">${ns.icon}</span>
        <span class="upnext-text"><span class="eyebrow">Up next · ${h(unitOf(ns.unit).title)}</span><b>${h(ns.title)}</b></span>
        <span class="upnext-go">Continue ${ic('arrow')}</span>
      </button>
    </div>
    <div class="card today">
      <div class="today-head"><h2>Today</h2><span class="muted small">${new Date().toLocaleDateString('en-NZ', { weekday: 'long', day: 'numeric', month: 'long' })}</span></div>
      <div class="today-body">
        <div class="goal ${met ? 'met' : ''}">
          <div class="ring" style="--p:${pct}"><span><b>${d.xp}</b><small>of ${p.dailyGoal} XP</small></span></div>
          <div class="goal-cap">${met ? 'Goal met' : 'Daily goal'}</div>
        </div>
        <div class="quests">${q.list.map((it) => `<div class="quest ${it.done ? 'done' : ''}">
          <span class="quest-icon">${ic(it.done ? 'check' : 'target')}</span>
          <span class="quest-main"><span class="quest-title">${h(it.text)}</span><span class="quest-line"><span class="bar"><i style="width:${Math.min(100, (it.progress / it.target) * 100)}%"></i></span><span class="quest-reward">+${it.reward}</span></span></span>
          <span class="quest-act">${QUEST_GO[it.kind] && !it.done ? `<button class="btn ghost sm quest-go" data-act="${it.kind}" aria-label="${h(it.text)}">Go</button>` : ''}</span>
        </div>`).join('')}</div>
      </div>
    </div>
  </div>
  ${met && p.cruiser.day !== store.today() ? `<button class="cruise-strip" data-act="cruise">${ic('fibre', 'cs-ic')}<span class="grow"><b>Dark Fibre unlocked</b><small>You met your daily goal. One run through the fibre, once a day.</small></span><span class="cs-go">Play ${ic('play')}</span></button>` : ''}
  ${safetyBanner(p)}
  ${!p.placementDone ? `<div class="card pplace learn-place">${ic('compass', 'pf-icon')}<div class="grow"><h3>Take the placement check</h3><div class="muted small">Find your starting level and skip what you already know.</div></div><button class="btn sm" data-act="placement">Start</button></div>` : ''}
  <div class="psection"><h2>Curriculum</h2><span class="muted small">${SKILLS.length} skills in five levels</span></div>
  ${units}`;
}

function node(s, next) {
  const lvl = store.get().skills[s.id]?.level || 0;
  const weak = learn.isWeak(s.id);
  const status = weak ? '<span class="chip bad">Needs practice</span>'
    : lvl ? stars(lvl)
    : s.id === next ? '<span class="chip next">Up next</span>' : '<span class="chip none">New</span>';
  return `<button class="node l${lvl} ${s.id === next ? 'next' : ''}" data-act="skill" data-arg="${s.id}">
    <span class="disc">${s.icon}</span>
    <span class="node-text"><span class="t">${h(s.title)}</span>${status}</span>
  </button>`;
}

ACTIONS.unit = (id) => { sfx.tap(); openUnits.has(id) ? openUnits.delete(id) : openUnits.add(id); render(); };
ACTIONS.skill = (id) => { sfx.tap(); startLesson('skill', id); };
ACTIONS.mixed = (u) => { sfx.tap(); startLesson('mixed', u); };
ACTIONS.placement = () => askPlacement(false);
ACTIONS.review = () => {
  sfx.tap();
  if (!learn.buildReview()) return toast('Finish a lesson first, then review it here');
  startLesson('review');
};
ACTIONS.warmup = () => { sfx.tap(); startLesson('warmup'); };
const QUEST_GO = { warmup: true, lessons: true, review: true };
// "Finish 2 lessons" Go: open the level holding the Up next skill and scroll to its card.
ACTIONS.lessons = () => {
  sfx.tap();
  const next = learn.nextSkill();
  openUnits ||= new Set();
  openUnits.add(skillById(next).unit);
  render();
  const el = $app.querySelector('.node.next');
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  el.classList.remove('spot'); void el.offsetWidth; el.classList.add('spot');
};

// Dark Fibre: one run a day, once the daily goal is met. onDone runs after the game closes.
function launchCruiser(onDone) {
  const p = store.get();
  p.cruiser.day = store.today();
  store.save();
  songs.stop();
  playCruiser({
    best: p.cruiser.best,
    onEnd: (score) => { p.cruiser.plays++; p.cruiser.best = Math.max(p.cruiser.best, score); store.save(); onDone?.(score); },
  });
}
ACTIONS.cruise = () => {
  const p = store.get();
  if (store.dayRecord().xp < p.dailyGoal || p.cruiser.day === store.today()) return render();
  sfx.tap();
  launchCruiser(() => render());
};

// ---------- Practice ----------
function renderPractice() {
  const p = store.get();
  const due = SKILLS.filter((s) => learn.isDue(s.id) || learn.isWeak(s.id));
  const started = SKILLS.some((s) => (p.skills[s.id]?.level || 0) > 0);
  const start = unitOf(p.startUnit);
  const feature = (act, icon, cls, title, desc, meta, cta, quiet = false) => `<div class="card pfeature">
      <div class="pf-head">${ic(icon, `pf-icon ${cls}`)}<div><h3>${title}</h3><div class="pf-meta">${meta}</div></div></div>
      <p class="pf-desc">${desc}</p>
      <button class="btn wide ${quiet ? 'ghost' : ''}" data-act="${act}">${cta}</button>
    </div>`;
  return `<h1 class="page-title">Practise</h1>
  <div class="pfeatures">
    ${feature('warmup', 'bolt', 'warm', 'Rapid recall', 'Ten quick cards: ports, acronyms, standards, crypto and attacks. The ones you miss come back sooner.',
      `<span class="chip">10 cards</span><span class="chip blast">Unlocks Packet Storm${p.arcade.best ? ` · best ${p.arcade.best}` : ''}</span>`, 'Start drill')}
    ${feature('review', 'review', 'rev', 'Review', due.length ? `Ready now: ${due.slice(0, 3).map((s) => h(s.title)).join(', ')}${due.length > 3 ? '…' : ''}.` : 'Spaced review of skills you have already learned, so they stick.',
      due.length ? `<span class="chip bad">${due.length} skill${due.length > 1 ? 's' : ''} due</span>` : `<span class="chip ${started ? 'good' : 'none'}">${started ? 'All caught up' : 'Nothing to review yet'}</span>`, 'Start review', !due.length)}
  </div>

  <div class="psection"><h2>Mixed challenge</h2><span class="muted small">12 questions from across one level</span></div>
  <div class="plevels">${UNITS.map((u, i) => {
    const pr = learn.unitProgress(u.id);
    return `<button class="plevel u${i + 1}" data-act="mixed" data-arg="${u.id}">
      <span class="pl-num">${String(i + 1).padStart(2, '0')}</span>
      <span class="pl-title">${h(u.title)}</span>
      <span class="pl-sub">${pr.total} skills · ${pr.stars}/${pr.max} ★</span>
      <span class="bar"><i style="width:${(pr.stars / pr.max) * 100}%"></i></span>
    </button>`;
  }).join('')}</div>

  <div class="card pplace">
    ${ic('compass', 'pf-icon')}
    <div class="grow"><h3>Placement check</h3><div class="muted small">${start ? `You started at ${h(start.title)}. Take it again to check where you’re at.` : 'Find your starting level, from Foundations up to Expert.'}</div></div>
    <button class="btn ghost sm" data-act="placement">${start ? 'Retake' : 'Start'}</button>
  </div>`;
}

// ---------- Vault: insignia, case files, soundtracks, themes ----------
let rewardTab = 'stickers';
function renderCollection() {
  const tabs = [['stickers', 'Insignia'], ['characters', 'Case files'], ['songs', 'Soundtracks'], ['themes', 'Themes']];
  // Pick up anything earned outside a lesson (for example a streak that grew overnight).
  const fresh = game.claimMilestones([['char', CASES], ['song', songs.SONGS]]);
  if (fresh.length) setTimeout(() => { sfx.unlock(); toast(`New ${fresh[0].kind === 'char' ? 'case file' : 'soundtrack'}: ${fresh[0].item.name}${fresh.length > 1 ? ` and ${fresh.length - 1} more` : ''}`); }, 300);
  const body = { stickers: rewardStickers, characters: rewardCases, songs: rewardSongs, themes: rewardThemes }[rewardTab]();
  return `<h1 class="page-title">Vault</h1>
  <div class="tabs" role="tablist">${tabs.map(([id, label]) => `<button role="tab" aria-selected="${rewardTab === id}" class="${rewardTab === id ? 'on' : ''}" data-act="rtab" data-arg="${id}">${label}</button>`).join('')}</div>
  ${body}`;
}
ACTIONS.rtab = (id) => { sfx.tap(); songs.stop(); playing = null; rewardTab = id; render(); };

function lockInfo(st) {
  return `<div class="lock"><div class="lock-label">${h(st.label)}${st.need ? `<span>${Math.min(st.have, st.need)}/${st.need}</span>` : ''}</div><div class="bar"><i style="width:${st.progress * 100}%"></i></div></div>`;
}

// The progress strip at the top of each Vault tab.
function collected(have, total, text) {
  return `<div class="card collected"><div class="grow"><div class="collected-n"><b>${have}</b> of ${total} collected</div><div class="muted small">${text}</div></div>
    <div class="collected-bar"><div class="bar"><i style="width:${(have / total) * 100}%"></i></div></div></div>`;
}
const badge = (s, cls = '') => `<span class="badge ${cls}" style="--rc:${game.RARITY_COLOUR[s.rarity]}"><span class="badge-code">${h(s.code)}</span></span>`;
function rewardStickers() {
  const owned = new Set(store.get().collection);
  const have = game.STICKERS.filter((s) => owned.has(s.id)).length;
  return `${collected(have, game.STICKERS.length, 'Insignia drop when you finish lessons. Or buy a sealed one of a given classification.')}
  <div class="stickers">
    ${game.STICKERS.map((s) => {
      const got = owned.has(s.id);
      return got
        ? `<div class="sticker" style="--rc:${game.RARITY_COLOUR[s.rarity]}">${badge(s)}<div class="n">${h(s.name)}</div><div class="r">${game.RARITY_LABEL[s.rarity]}</div></div>`
        : `<button class="sticker locked" style="--rc:${game.RARITY_COLOUR[s.rarity]}" data-act="buy" data-arg="${s.id}" aria-label="Buy a ${game.RARITY_LABEL[s.rarity]} insignia">${badge({ ...s, code: '?' }, 'sealed')}<div class="price">${ic('credit')} ${game.PRICE[s.rarity]}</div><div class="r">${game.RARITY_LABEL[s.rarity]}</div></button>`;
    }).join('')}
  </div>`;
}
const caseOwned = (c) => c.unlock.free || game.owned('char', c.id);
function rewardCases() {
  const st = game.stats();
  const have = CASES.filter(caseOwned).length;
  return `${collected(have, CASES.length, 'Famous incidents and the lesson each one teaches. Unlock them with lessons, stars, streaks and rank.')}
  <div class="cases">${CASES.map((c) => {
    const got = caseOwned(c);
    return `<div class="card case ${got ? '' : 'locked'}">
      <div class="case-top"><span class="case-code">${got ? h(c.code) : '▒▒▒'}</span><span class="case-year">${got ? c.year : '····'}</span></div>
      <h3>${got ? h(c.name) : 'Sealed file'}</h3>
      <div class="small muted">${got ? h(c.sector) : 'Classified'}</div>
      <div class="item-foot">${got ? `<button class="btn ghost sm wide" data-act="caseinfo" data-arg="${c.id}">Read the file</button>` : lockInfo(game.unlockState(c, st))}</div>
    </div>`;
  }).join('')}</div>`;
}
ACTIONS.caseinfo = (id) => {
  const c = CASES.find((x) => x.id === id);
  modal(`<div class="dossier">
    <div class="dossier-top"><span class="case-code">${h(c.code)}</span><span class="eyebrow">Case file · ${c.year} · ${h(c.sector)}</span></div>
    <h2>${h(c.name)}</h2>
    <h3 class="eyebrow">What happened</h3><p>${h(c.story)}</p>
    <h3 class="eyebrow">The lesson</h3><p>${h(c.lesson)}</p>
    ${c.brain ? `<a class="brain-link" href="${REPO}/blob/main/brain${c.brain}" target="_blank" rel="noopener">${ic('book')} Read more in the brain</a>` : ''}
    <button class="btn ghost wide" data-m="ok">Close</button></div>`, (el, close) => { el.querySelector('[data-m=ok]').onclick = close; });
};

function rewardSongs() {
  const p = store.get();
  const st = game.stats();
  const have = songs.SONGS.filter((sg) => sg.unlock.free || game.owned('song', sg.id)).length;
  return `${collected(have, songs.SONGS.length, 'Original chiptune tracks. Your chosen track plays when you finish a lesson.')}
  <div class="songs">${songs.SONGS.map((sg) => {
    const got = sg.unlock.free || game.owned('song', sg.id);
    const on = p.equipped.song === sg.id;
    const u = game.unlockState(sg, st);
    return `<div class="card song ${got ? '' : 'locked'} ${on ? 'on' : ''}">
      <button class="play ${playing === sg.id ? 'playing' : ''}" ${got ? `data-act="playsong" data-arg="${sg.id}"` : 'disabled'} aria-label="${playing === sg.id ? 'Stop' : 'Play'} ${h(sg.name)}">${got ? ic(playing === sg.id ? 'stop' : 'play') : ic('lock')}</button>
      <div class="song-text"><h3>${h(sg.name)}</h3><div class="small muted">${h(sg.blurb)}</div>${!got && !u.buy ? lockInfo(u) : ''}</div>
      <div class="song-act">${on ? '<span class="chip good">Selected</span>'
        : got ? `<button class="btn ghost sm" data-act="equipsong" data-arg="${sg.id}">Use</button>`
        : u.buy ? `<button class="btn sm" data-act="buysong" data-arg="${sg.id}">${ic('credit')} ${u.buy}</button>` : ''}</div>
    </div>`;
  }).join('')}</div>`;
}
let playing = null;
ACTIONS.playsong = (id) => {
  if (playing === id) { songs.stop(); playing = null; return render(); }
  if (!store.get().settings.sound) return toast('Sound is off. Turn it on in Profile.');
  playing = id;
  songs.play(songs.SONGS.find((x) => x.id === id), () => { playing = null; if (tab === 'collection') render(); });
  render();
};
ACTIONS.equipsong = (id) => { store.get().equipped.song = id; store.save(); sfx.tap(); render(); };
ACTIONS.buysong = (id) => buyItem('song', songs.SONGS.find((x) => x.id === id), () => { store.get().equipped.song = id; });

function buyItem(kind, item, after) {
  const p = store.get();
  const price = item.unlock.price;
  if (p.notes < price) { sfx.wrong(); return toast(`You need ${price - p.notes} more credits`); }
  modal(`<div class="stack"><h2>Unlock ${h(item.name)}?</h2><p class="muted">Costs ${price} credits. You have ${p.notes}.</p>
    <button class="btn wide" data-m="y">Unlock</button><button class="btn ghost wide" data-m="n">Not now</button></div>`, (el, close) => {
    el.querySelector('[data-m=n]').onclick = close;
    el.querySelector('[data-m=y]').onclick = () => { p.notes -= price; p.collection.push(`${kind}:${item.id}`); after?.(); store.save(); close(); sfx.unlock(); sparks(24); render(); };
  });
}

function rewardThemes() {
  const p = store.get();
  const owned = new Set(p.collection);
  const have = game.THEMES.filter((t) => t.price === 0 || owned.has('theme:' + t.id)).length;
  return `${collected(have, game.THEMES.length, 'Change the look of the whole app. Buy new themes with credits.')}
  <div class="themes">${game.THEMES.map((t) => {
    const got = t.price === 0 || owned.has('theme:' + t.id);
    const on = p.equipped.theme === t.id;
    return `<div class="card theme ${on ? 'on' : ''}">
      <div class="theme-preview ${t.mode}" style="--a:${t.accent};--b:${t.accent2}"><span class="tp-bar"></span><span class="tp-row"><i></i><i></i><i></i></span><span class="tp-btn"></span></div>
      <h3>${h(t.name)}</h3><div class="small muted">${t.mode === 'light' ? 'Light' : 'Dark'}</div>
      <div class="item-foot">${on ? '<span class="chip good">In use</span>'
        : got ? `<button class="btn ghost sm wide" data-act="theme" data-arg="${t.id}">Use</button>`
        : `<button class="btn sm wide" data-act="buytheme" data-arg="${t.id}">${ic('credit')} ${t.price}</button>`}</div>
    </div>`;
  }).join('')}</div>`;
}
ACTIONS.buy = (id) => {
  const p = store.get();
  const s = game.STICKERS.find((x) => x.id === id);
  const price = game.PRICE[s.rarity];
  const label = game.RARITY_LABEL[s.rarity];
  if (p.notes < price) { sfx.wrong(); return toast(`You need ${price - p.notes} more credits`); }
  modal(`<div class="stack"><h2>Open a sealed ${label} insignia?</h2><p class="muted">Costs ${price} credits. You have ${p.notes}. You get one you don’t have yet, of that classification if any are left.</p>
    <button class="btn wide" data-m="y">Open it</button><button class="btn ghost wide" data-m="n">Not now</button></div>`, (el, close) => {
    el.querySelector('[data-m=n]').onclick = close;
    el.querySelector('[data-m=y]').onclick = () => {
      p.notes -= price; p.collection.push(id); store.save(); close(); sfx.unlock(); sparks(24);
      modal(`<div class="stack center">${badge(s, 'reveal')}<h2>${h(s.name)}</h2><p class="muted">${label} insignia added to the vault</p><button class="btn wide" data-m="ok">Done</button></div>`, (e2, c2) => e2.querySelector('[data-m=ok]').onclick = () => { c2(); render(); });
    };
  });
};
ACTIONS.theme = (id) => { store.get().equipped.theme = id; store.save(); sfx.tap(); render(); };
ACTIONS.buytheme = (id) => {
  const t = game.THEMES.find((x) => x.id === id);
  buyItem('theme', { ...t, unlock: { price: t.price } }, () => { store.get().equipped.theme = id; });
};

// ---------- Profile ----------
const stat = (icon, val, label, sub) => `<div class="card mstat">${ic(icon, 'mstat-ic')}<b>${val}</b><span class="mstat-label">${label}</span>${sub ? `<span class="mstat-sub">${sub}</span>` : ''}</div>`;

function renderProfile() {
  const p = store.get();
  const rk = game.rankInfo(p.xp);
  const totalAns = Object.values(p.days).reduce((a, d) => a + d.answered, 0);
  const totalOk = Object.values(p.days).reduce((a, d) => a + d.correct, 0);
  return `<div class="card me-head">
    <div class="me-mark">${h((p.name || '?').slice(0, 1).toUpperCase())}</div>
    <div class="grow">
      <h1>${h(p.name)}</h1>
      <div class="me-rank"><span class="chip blast">${rk.title} · rank ${rk.rank}</span><span class="muted small">${p.xp} XP total</span></div>
      <div class="bar"><i style="width:${(rk.into / rk.need) * 100}%"></i></div>
      <div class="small muted">${rk.need - rk.into} XP to rank ${rk.rank + 1}</div>
    </div>
  </div>
  <div class="mstats">
    ${stat('flame', p.streak.count, 'Day streak', `Best ${p.streak.best}`)}
    ${stat('snow', p.streak.freezes, 'Streak freezes', 'One more every 7 days')}
    ${stat('check', totalOk, 'Correct answers', `${p.lessons} lessons`)}
    ${stat('target', `${totalAns ? Math.round((totalOk / totalAns) * 100) : 0}%`, 'Accuracy', `${totalAns} answered`)}
  </div>

  <button class="card me-parent" data-act="stats">${ic('chart', 'pf-icon')}<span class="grow"><span class="mp-title">Progress and certification readiness</span><span class="muted small">Study time, readiness for each certification, weak spots and every skill.</span></span>${ic('arrow', 'chev')}</button>

  <div class="psection"><h2>Settings</h2></div>
  <div class="card settings">
    <div class="list-row"><div class="grow"><h3>Sound</h3><div class="muted small">Sound effects, soundtracks and games</div></div><button class="switch ${p.settings.sound ? 'on' : ''}" data-act="sound" aria-label="Sound" aria-pressed="${p.settings.sound}"></button></div>
    <div class="list-row"><div class="grow"><h3>Daily goal</h3><div class="muted small">XP to earn each day. 200 is about 20 minutes.</div></div>
      <div class="seg">${GOALS.map(([v]) => `<button class="${p.dailyGoal === v ? 'on' : ''}" data-act="goal" data-arg="${v}">${v}</button>`).join('')}</div></div>
  </div>

  <div class="psection"><h2>Keeping progress safe</h2></div>
  <div class="card settings">
    <div class="list-row"><div class="grow"><h3>Backup file ${backupChip()}</h3><div class="muted small">${backupWhen()} Progress saves on this device by itself. A backup file is a copy you can keep, and use to move to another device.</div></div>
      <div class="me-btns"><button class="btn sm" data-act="backup">${ic('save')} Save</button><button class="btn ghost sm" data-act="restore">${ic('open')} Restore</button></div></div>
    <div class="list-row"><div class="grow"><h3>On this device ${device.isProtected() ? '<span class="chip good">Protected</span>' : device.isProtected() === false ? '<span class="chip mid">Not protected</span>' : ''}</h3><div class="muted small">${device.isProtected()
      ? 'The browser has agreed not to clear Soteria’s data to free up space.'
      : device.isStandalone() ? 'The browser may clear Soteria’s data if the device runs very low on space. Keep backups.' : 'The browser may clear Soteria’s data if the device runs low on space or Soteria isn’t used for a while. Installing the app helps.'}</div></div></div>
    ${device.installMode() ? `<div class="list-row"><div class="grow"><h3>${device.installMode() === 'ios' ? 'Add to Home Screen' : 'Install the app'}</h3><div class="muted small">Opens Soteria like an app, works offline, and helps the browser keep your progress.</div></div><button class="btn ghost sm" data-act="${device.installMode() === 'ios' ? 'installGuide' : 'install'}">${device.installMode() === 'ios' ? 'Show me' : 'Install'}</button></div>`
      : device.isStandalone() ? '<div class="list-row"><div class="grow"><h3>App <span class="chip good">Installed</span></h3><div class="muted small">You’re using Soteria as an app. Always open it from its icon.</div></div></div>' : ''}
    <input type="file" id="file" accept="application/json,.json" class="hidden">
  </div>

  <div class="psection"><h2>About</h2></div>
  <div class="card settings">
    <div class="list-row"><div class="grow"><h3>The brain</h3><div class="muted small">Every lesson links to a knowledge base of sourced notes: qualifications, standards, frameworks, NZ and Australian regulation, threats and practice.</div></div><a class="btn ghost sm" href="${REPO}/tree/main/brain" target="_blank" rel="noopener">${ic('book')} Open</a></div>
    <div class="list-row"><div class="grow"><h3>Source code</h3><div class="muted small">Open source on GitHub. No accounts, no tracking: progress stays on this device.</div></div><a class="btn ghost sm" href="${REPO}" target="_blank" rel="noopener">${ic('link')} GitHub</a></div>
  </div>
  ${credit()}`;
}
ACTIONS.sound = () => { const p = store.get(); p.settings.sound = !p.settings.sound; setEnabled(p.settings.sound); store.save(); sfx.tap(); render(); };
ACTIONS.goal = (v) => { if (game.setGoal(+v)) { sfx.unlock(); toast('Daily goal reached. +40 credits'); } render(); };
ACTIONS.backup = () => store.exportBackup().then((ok) => { if (ok) { toast('Backup saved'); render(); } });
ACTIONS.stats = () => { sfx.tap(); tab = 'stats'; render(); window.scrollTo(0, 0); };

// ---------- Keeping progress safe ----------
const addDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return store.today(d); };
function backupWhen() {
  const d = store.daysSinceBackup();
  return d == null ? 'No backup saved yet.' : d === 0 ? 'Last saved today.' : d === 1 ? 'Last saved yesterday.' : `Last saved ${d} days ago.`;
}
function backupChip() {
  const d = store.daysSinceBackup();
  return d != null && d < 7 ? '<span class="chip good">Up to date</span>' : '<span class="chip mid">Due</span>';
}

// One reminder at a time on the home screen: install the app first, then keep a weekly backup.
function safetyBanner(p) {
  const t = store.today();
  const snoozed = (k) => (p.snooze?.[k] || '') > t;
  const card = (icon, title, text, act, label, key) => `<div class="card safety">${ic(icon, 'pf-icon')}
    <div class="grow"><h3>${title}</h3><div class="muted small">${text}</div></div>
    <button class="btn sm" data-act="${act}">${label}</button>
    <button class="safety-x" data-act="snooze" data-arg="${key}" aria-label="Not now">${ic('cross')}</button></div>`;
  const mode = device.installMode();
  if (mode && !snoozed('install')) {
    return mode === 'ios'
      ? card('install', 'Add Soteria to your Home Screen', `It works offline and keeps your progress safe on this ${device.isIPhone() ? 'iPhone' : 'iPad'}.`, 'installGuide', 'Show me', 'install')
      : card('install', 'Install Soteria as an app', 'It opens in its own window, works offline and helps keep your progress safe.', 'install', 'Install', 'install');
  }
  const d = store.daysSinceBackup();
  if (p.lessons >= 3 && (d == null || d >= 7) && !snoozed('backup')) {
    return card('save', 'Time to save a backup', d == null ? 'You haven’t saved one yet. Practise what you preach.' : `Your last one was ${d} days ago.`, 'backup', 'Save', 'backup');
  }
  return '';
}
ACTIONS.snooze = (key) => { const p = store.get(); (p.snooze ||= {})[key] = addDays(key === 'install' ? 7 : 3); store.save(); sfx.tap(); render(); };
ACTIONS.install = () => device.install().then((ok) => { if (ok) { toast('Soteria installed'); device.protectStorage().then(() => render()); } else render(); });

const SHARE_ICON = '<svg class="share-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 10H6a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1h-2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
ACTIONS.installGuide = () => {
  const p = store.get();
  const has = p && (p.xp > 0 || p.lessons > 0);
  const where = device.isIPhone() ? 'at the bottom of Safari' : 'at the top right of Safari, next to the address bar';
  const step = (n, title, body, extra = '') => `<li class="gstep"><span class="gnum">${n}</span><div class="grow"><h3>${title}</h3><p class="muted">${body}</p>${extra}</div></li>`;
  let n = 0;
  modal(`<div class="guide">
    <h2>Add Soteria to your Home Screen</h2>
    <p class="muted">Soteria then opens like an app, works offline, and ${device.isIPhone() ? 'the iPhone' : 'the iPad'} keeps your progress safe.</p>
    <ol class="gsteps">
      ${has ? step(++n, 'Save your progress', 'The Home Screen app starts fresh, so save a backup first and bring it with you.', `<button class="btn sm" data-g="save">${ic('save')} Save backup</button>`) : ''}
      ${step(++n, `Tap Share ${SHARE_ICON}`, `It’s ${where}. In Chrome it’s in the address bar.`)}
      ${step(++n, 'Tap “Add to Home Screen”', 'Scroll down the list if you can’t see it, then tap <b>Add</b>.')}
      ${step(++n, 'Open Soteria from your Home Screen', has ? 'Tap <b>I have a backup file</b> and choose the backup you just saved. From then on, always use the icon.' : 'From now on, always open Soteria from its icon.')}
    </ol>
    <button class="btn wide" data-g="close">Got it</button>
  </div>`, (el, close) => {
    el.querySelector('[data-g=close]').onclick = () => { close(); render(); };
    const save = el.querySelector('[data-g=save]');
    if (save) save.onclick = () => store.exportBackup().then((ok) => { if (ok) { save.textContent = 'Saved'; save.classList.add('good'); save.disabled = true; } });
  });
};
ACTIONS.restore = () => {
  const f = document.getElementById('file');
  f.onchange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    modal(`<div class="stack"><h2>Restore this backup?</h2><p class="muted">It replaces the progress on this device. You can undo it from the Progress screen.</p><button class="btn wide" data-m="y">Restore</button><button class="btn ghost wide" data-m="n">Cancel</button></div>`, (el, close) => {
      el.querySelector('[data-m=n]').onclick = close;
      el.querySelector('[data-m=y]').onclick = () => { close(); restoreFrom(file); };
    });
  };
  f.click();
};
ACTIONS.undorestore = () => modal(`<div class="stack"><h2>Undo the last restore?</h2><p class="muted">The progress from before the restore comes back, and the restored progress is replaced.</p><button class="btn wide" data-m="y">Undo restore</button><button class="btn ghost wide" data-m="n">Cancel</button></div>`, (el, close) => {
  el.querySelector('[data-m=n]').onclick = close;
  el.querySelector('[data-m=y]').onclick = () => { close(); const p = store.undoRestore(); if (p) { afterLoad(p); toast('Restore undone'); } render(); };
});

// ---------- Progress (stats) ----------
let openReport = new Set();
ACTIONS.report = (id) => { sfx.tap(); openReport.has(id) ? openReport.delete(id) : openReport.add(id); render(); };
const shortDate = (k) => k ? new Date(k + 'T12:00').toLocaleDateString('en-NZ', { day: 'numeric', month: 'short' }) : '–';

// Readiness for a certification: the share of possible stars earned across the skills mapped to it.
export function certReadiness() {
  const p = store.get();
  return CERTS.map((c) => {
    const list = SKILLS.filter((s) => s.certs.includes(c.id));
    const got = list.reduce((a, s) => a + (p.skills[s.id]?.level || 0), 0);
    return { ...c, skills: list.length, pct: list.length ? got / (list.length * 3) : 0 };
  }).filter((c) => c.skills);
}

function renderStats() {
  const p = store.get();
  const days = [];
  for (let i = 13; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const k = store.today(d); days.push([k, p.days[k] || { xp: 0, seconds: 0, correct: 0, answered: 0 }, d]); }
  const maxMin = Math.max(20, ...days.map(([, d]) => d.seconds / 60));
  const chart = `<div class="pchart">${days.map(([k, d, dt], i) => {
    const m = Math.round(d.seconds / 60);
    const met = d.xp >= p.dailyGoal;
    return `<div class="pc-col ${i === days.length - 1 ? 'pc-today' : ''}" title="${shortDate(k)}: ${m} min, ${d.xp} XP">
      <span class="pc-val">${m || ''}</span>
      <div class="pc-track"><i class="${met ? 'met' : d.seconds ? 'some' : ''}" style="height:${d.seconds ? Math.max(6, (d.seconds / 60 / maxMin) * 100) : 0}%"></i></div>
      <span class="pc-day">${dt.toLocaleDateString('en-NZ', { weekday: 'narrow' })}</span><span class="pc-date">${dt.getDate()}</span></div>`;
  }).join('')}</div>`;
  const week = days.slice(7).reduce((a, [, d]) => ({ min: a.min + d.seconds / 60, ok: a.ok + d.correct, n: a.n + d.answered, days: a.days + (d.answered ? 1 : 0) }), { min: 0, ok: 0, n: 0, days: 0 });

  const chip = (id) => {
    const a = learn.accuracy(id);
    if (a == null) return '<span class="chip none">–</span>';
    const c = a >= 0.85 ? 'good' : a >= 0.65 ? 'mid' : 'bad';
    return `<span class="chip ${c}">${Math.round(a * 100)}%</span>`;
  };
  const weak = SKILLS.filter((s) => learn.isWeak(s.id));
  const certs = certReadiness();

  const levels = UNITS.map((u, ui) => {
    const list = SKILLS.filter((s) => s.unit === u.id);
    const started = list.filter((s) => p.skills[s.id]?.attempts).length;
    const got = list.reduce((a, s) => a + (p.skills[s.id]?.level || 0), 0);
    const open = openReport.has(u.id);
    const strands = [...new Set(list.map((s) => s.strand))];
    return `<div class="card rlevel ${open ? 'open' : ''}">
      <button class="rl-head" data-act="report" data-arg="${u.id}" aria-expanded="${open}">
        <span class="rl-dot u${ui + 1}"></span>
        <span class="grow"><span class="rl-title">${h(u.title)}</span><span class="muted small">${h(u.pitch)} · ${started} of ${list.length} started</span></span>
        <span class="rl-stars">${got}/${list.length * 3} ★</span>${ic('chevron', 'unit-chev')}
      </button>
      ${open ? `<div class="rl-body"><table class="report">
        <thead><tr><th>Skill</th><th>Stars</th><th>Recent</th><th class="num">Answered</th><th>Last</th></tr></thead>
        ${strands.map((st) => `<tbody><tr class="rl-strand"><th colspan="5">${h(STRANDS[st])}</th></tr>${list.filter((s) => s.strand === st).map((s) => { const sk = p.skills[s.id]; return `<tr>
          <td><div class="rs-name"><span class="rs-ic">${s.icon}</span><div><b>${h(s.title)}</b><div class="small muted">${s.certs.map((c) => h(CERTS.find((x) => x.id === c)?.short || c)).join(' · ')}</div></div></div></td>
          <td>${stars(sk?.level || 0)}</td><td>${chip(s.id)}</td><td class="num">${sk?.attempts || 0}</td><td class="small nowrap">${shortDate(sk?.last)}</td></tr>`; }).join('')}</tbody>`).join('')}
      </table></div>` : ''}
    </div>`;
  }).join('');

  return `<div class="page-head"><div class="grow"><h1 class="page-title">Progress</h1><p class="muted">Where you are, and how ready you are for each certification</p></div><button class="btn ghost sm" data-act="leavestats">Done</button></div>
  <div class="mstats">
    ${stat('clock', Math.round(week.min), 'Minutes', 'Last 7 days')}
    ${stat('calendar', `${week.days}/7`, 'Days studied', 'Last 7 days')}
    ${stat('wave', week.n, 'Questions', 'Last 7 days')}
    ${stat('target', `${week.n ? Math.round((week.ok / week.n) * 100) : 0}%`, 'Accuracy', 'Last 7 days')}
  </div>

  <div class="psection"><h2>Last 14 days</h2></div>
  <div class="card pcard">
    <div class="legend"><span><i class="met"></i>Met the ${p.dailyGoal} XP goal</span><span><i class="some"></i>Studied</span><span class="muted">Minutes per day</span></div>
    ${chart}
  </div>

  <div class="psection"><h2>Certification readiness</h2><span class="muted small">Stars earned on the skills each one covers. A study guide, not a promise.</span></div>
  <div class="card certs">${certs.map((c) => `<div class="cert-row">
      <div class="cert-name"><b>${h(c.short)}</b><span class="muted small">${h(c.body)} · ${c.tier} · ${c.skills} skills</span></div>
      <div class="cert-bar"><div class="bar"><i style="width:${Math.round(c.pct * 100)}%"></i></div></div>
      <span class="cert-pct">${Math.round(c.pct * 100)}%</span>
    </div>`).join('')}
    <p class="muted small cert-note">Exam details, costs and the recommended order are in the brain: <a href="${REPO}/tree/main/brain/qualifications" target="_blank" rel="noopener">qualifications</a>.</p>
  </div>

  <div class="psection"><h2>Needs attention</h2><span class="muted small">Under 70% recent accuracy</span></div>
  <div class="card settings">
    ${weak.length ? weak.map((s) => `<div class="list-row"><span class="pf-icon">${s.icon}</span><div class="grow"><h3>${h(s.title)}</h3><div class="small muted">${h(unitOf(s.unit).title)} · ${h(STRANDS[s.strand])}</div></div>${chip(s.id)}</div>`).join('') : `<div class="list-row">${ic('check', 'pf-icon')}<div class="grow muted">Nothing needs extra practice right now.</div></div>`}
  </div>

  <div class="psection"><h2>Rapid recall</h2><span class="muted small">Cards you answer right most of the time</span></div>
  <div class="card certs">${recall.poolScores().map((r) => `<div class="cert-row">
      <div class="cert-name"><b>${h(r.name)}</b><span class="muted small">${r.seen} of ${r.total} seen</span></div>
      <div class="cert-bar"><div class="bar alt"><i style="width:${Math.round((r.known / r.total) * 100)}%"></i></div></div>
      <span class="cert-pct">${r.known}/${r.total}</span>
    </div>`).join('')}</div>

  <div class="psection"><h2>All skills</h2><span class="muted small">Tap a level to see each skill</span></div>
  <div class="rlevels">${levels}</div>

  <div class="psection"><h2>Manage</h2></div>
  <div class="card settings">
    <div class="list-row"><div class="grow"><h3>Placement check</h3><div class="small muted">Re-run the check to move your starting level.</div></div><button class="btn ghost sm" data-act="placement">Start</button></div>
    ${store.canUndoRestore() ? `<div class="list-row"><div class="grow"><h3>Undo the last restore</h3><div class="small muted">Puts back the progress that the last backup restore replaced.</div></div><button class="btn ghost sm" data-act="undorestore">Undo</button></div>` : ''}
    <div class="list-row"><div class="grow"><h3 class="danger">Reset all progress</h3><div class="small muted">Save a backup first. This can’t be undone.</div></div><button class="btn bad sm" data-act="wipe">Reset</button></div>
  </div>`;
}
ACTIONS.leavestats = () => { tab = 'profile'; render(); window.scrollTo(0, 0); };
ACTIONS.wipe = () => modal(`<div class="stack"><h2>Reset everything?</h2><p class="muted">All XP, stars, insignia and streaks on this device will be deleted. This can’t be undone unless you have a backup file.</p><button class="btn bad wide" data-m="y">Yes, reset</button><button class="btn ghost wide" data-m="n">Cancel</button></div>`, (el, close) => {
  el.querySelector('[data-m=n]').onclick = close;
  el.querySelector('[data-m=y]').onclick = () => { close(); store.reset(); tab = 'learn'; render(); };
});

// ---------- Lesson runner ----------
function startLesson(mode, arg) {
  let qs;
  let title;
  if (mode === 'skill') { qs = learn.buildLesson(arg); title = skillById(arg).title; }
  else if (mode === 'review') { qs = learn.buildReview(); title = 'Review'; }
  else if (mode === 'mixed') { qs = learn.buildMixed(arg); title = 'Mixed challenge'; }
  else if (mode === 'placement') { qs = learn.placementBlock(UNITS[0].id); title = 'Placement check'; }
  else if (mode === 'warmup') { qs = recall.drill(10); title = 'Rapid recall'; }
  if (!qs || !qs.length) return;
  lesson = {
    mode, arg, title, qs, i: 0, total: qs.length,
    correct: 0, combo: 0, maxCombo: 0, retries: 0,
    sel: null, phase: mode === 'skill' ? 'brief' : 'answer', showHint: false,
    started: Date.now(), qStart: Date.now(), active: 0,
    placement: {},   // skillId -> true/false
    bySkill: {},     // skillId -> { ok, n } first-try results, for scoring reviews per skill
    block: 0,        // index into UNITS of the level being checked
  };
  window.scrollTo(0, 0);
  render();
}

function currentQ() { return lesson.qs[lesson.i]; }

// Test hook for the end-to-end tests, only on a local server with ?e2e in the address. It reads the
// current question and says which option to tap.
if (new URLSearchParams(location.search).has('e2e') && /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
  window.__soteria = {
    question: () => (lesson && lesson.phase !== 'done' && lesson.phase !== 'brief' ? currentQ() : null),
    solve() { const q = this.question(); return q ? { choice: q.choices.indexOf(q.answer) } : null; },
    wrong() { const q = this.question(); return q ? { choice: q.choices.findIndex((c) => c !== q.answer) } : null; },
  };
}

// The lesson's opening screen: what the skill is about, before the questions.
function renderBrief() {
  const L = lesson;
  const s = skillById(L.arg);
  const lvl = store.get().skills[s.id]?.level || 0;
  const u = unitOf(s.unit);
  $app.innerHTML = `<div class="lesson brief">
    <div class="lesson-top"><button class="x" id="quit" aria-label="Close">${ic('cross')}</button><span class="eyebrow">${h(u.level)} · ${h(u.title)} · ${h(STRANDS[s.strand])}</span></div>
    <article class="brief-card card">
      <div class="brief-head"><span class="brief-icon">${s.icon}</span><div class="grow"><h1>${h(s.title)}</h1><div class="brief-meta">${stars(lvl)}<span class="muted small">${lvl === 3 ? 'Mastered. Practise to keep it fresh.' : `This lesson aims for star ${lvl + 1}: ${['', 'recall', 'application', 'judgement'][Math.min(3, lvl + 1)]} questions. Score 80% to earn it.`}</span></div></div></div>
      <p class="brief-text">${s.brief}</p>
      <h3 class="eyebrow">Key points</h3>
      <ul class="keys">${s.keys.map((k) => `<li>${k}</li>`).join('')}</ul>
      <div class="brief-foot">
        <div class="cert-chips">${s.certs.map((c) => `<span class="chip">${h(CERTS.find((x) => x.id === c)?.short || c)}</span>`).join('')}</div>
        <div class="brief-links">
          ${(s.read || []).map((r) => `<a href="${h(r.u)}" target="_blank" rel="noopener">${ic('link')} ${h(r.t)}</a>`).join('')}
          ${s.brain ? `<a href="${REPO}/blob/main/brain${h(s.brain)}" target="_blank" rel="noopener">${ic('book')} Deeper in the brain</a>` : ''}
        </div>
      </div>
    </article>
    <div class="lesson-foot"><div class="foot-in"><span class="muted small">${L.qs.length} questions · about ${Math.max(4, Math.round(L.qs.length * 0.8))} minutes</span><div class="grow"></div><button class="btn foot-btn" id="begin">Begin ${ic('arrow')}</button></div></div>
  </div>`;
  document.getElementById('quit').onclick = () => { lesson = null; render(); };
  document.getElementById('begin').onclick = begin;
}
function begin() { lesson.phase = 'answer'; lesson.qStart = Date.now(); sfx.tap(); renderLesson(); window.scrollTo(0, 0); }

function renderLesson() {
  const L = lesson;
  if (L.phase === 'done') return renderResults();
  if (L.phase === 'brief') return renderBrief();
  const q = currentQ();
  // Placement can add a block per level, so measure it against the longest possible check.
  const total = L.mode === 'placement' ? SKILLS.filter((s) => s.placement).length : L.qs.length;
  const progress = (L.i / total) * 100;
  const fb = L.phase === 'feedback';
  const ok = L.lastOk;
  const idk = fb && L.sel === IDK;
  const sk = skillById(q.skill);
  const tag = q.tag || (sk ? `${sk.title}` : L.title);

  const left = `<div class="qleft card">
    <div class="qhead">${sk ? `<span class="qicon">${sk.icon}</span>` : `<span class="qicon">${ic('bolt')}</span>`}<span class="qtag">${h(tag)}</span>${q.diff ? `<span class="qdiff d${q.diff}" title="Difficulty">${['', 'Recall', 'Apply', 'Judge'][q.diff]}</span>` : ''}${q.retry ? '<span class="chip mid">Again</span>' : ''}</div>
    <div class="qtext">${q.prompt}</div>
    ${L.showHint && !fb ? `<div class="hint"><b>${ic('hint')} Hint</b> ${q.hint}</div>` : ''}
  </div>`;
  const right = `<div class="qright"><div class="choices">${q.choices.map((c, i) => `<button class="choice ${L.sel === c ? 'sel' : ''} ${fb && c === q.answer ? 'right' : ''} ${fb && !ok && L.sel === c ? 'wrong' : ''}" data-choice="${h(c)}" ${fb ? 'tabindex="-1"' : ''}><span class="key-l">${'ABCD'[i]}</span><span class="choice-t">${c}</span></button>`).join('')}${L.mode === 'placement' ? `<button class="choice idk ${L.sel === IDK ? 'sel' : ''}" data-choice="${IDK}" ${fb ? 'tabindex="-1"' : ''}><span class="key-l">?</span><span class="choice-t">I don’t know</span></button>` : ''}</div></div>`;

  const foot = fb
    ? `<div class="lesson-foot ${ok ? 'good' : idk ? 'idk' : 'bad'}"><div class="foot-in">
        <span class="fb-icon">${idk ? '?' : ic(ok ? 'check' : 'cross')}</span>
        <div class="feedback"><h3>${h(L.praise)}</h3>
        <div class="explain">${ok ? '' : `<div class="fb-answer">Answer: <b>${q.answer}</b></div>`}${q.explain || ''}</div></div>
        <button class="btn ${ok ? 'good' : idk ? '' : 'bad'} foot-btn" id="cont">Continue</button></div></div>`
    : `<div class="lesson-foot"><div class="foot-in">${q.hint ? `<button class="btn ghost sm hintbtn" id="hint" ${L.showHint ? 'disabled' : ''}>${ic('hint')} Hint</button>` : ''}<div class="grow"></div><button class="btn foot-btn" id="check" ${L.sel == null ? 'disabled' : ''}>Check</button></div></div>`;

  $app.innerHTML = `<div class="lesson">
    <div class="lesson-top"><button class="x" id="quit" aria-label="Quit">${ic('cross')}</button><div class="bar"><i style="width:${progress}%"></i></div>
      ${L.mode === 'placement' ? '' : `<span class="lcount">${Math.min(L.i + 1, total)} / ${total}</span>`}<span class="combo" id="combo">${L.combo >= 2 ? `${ic('bolt')}×${L.combo}` : ''}</span></div>
    <div class="qarea">${left}${right}</div>
    ${foot}
  </div>`;

  document.getElementById('quit').onclick = () => modal(`<div class="stack"><h2>Leave this lesson?</h2><p class="muted">You’ll lose progress in this lesson.</p><button class="btn wide" data-m="n">Keep going</button><button class="btn ghost wide" data-m="y">Leave</button></div>`, (el, close) => {
    el.querySelector('[data-m=n]').onclick = close;
    el.querySelector('[data-m=y]').onclick = () => {
      // The minutes still count towards the study chart, even though the lesson wasn't finished.
      store.dayRecord().seconds += Math.round(lesson.active / 1000); store.save();
      close(); lesson = null; render();
    };
  });
  if (fb) {
    document.getElementById('cont').onclick = next;
  } else {
    document.getElementById('check').onclick = check;
    const hb = document.getElementById('hint');
    if (hb) hb.onclick = () => { L.showHint = true; renderLesson(); };
    $app.querySelectorAll('[data-choice]').forEach((b) => b.onclick = () => { unlock(); sfx.tap(); L.sel = b.dataset.choice; renderLesson(); });
  }
}

const isCorrect = (q, L) => L.sel === q.answer;

function check() {
  const L = lesson;
  const q = currentQ();
  const ok = isCorrect(q, L);
  const ms = Date.now() - L.qStart;
  L.active += Math.min(ms, 120000);
  L.lastOk = ok;
  L.phase = 'feedback';
  const first = !q.retry;
  const d = store.dayRecord();
  d.answered++;
  if (ok) d.correct++;
  if (q.fact) recall.recordFact(q.fact, ok, ms);
  if (first) {
    if (q.skill && L.mode !== 'warmup') learn.record(q.skill, ok);
    if (L.mode === 'placement') L.placement[q.skill] = ok;
    if (q.skill) { const s = (L.bySkill[q.skill] ||= { ok: 0, n: 0 }); s.n++; if (ok) s.ok++; }
    if (ok) L.correct++;
  }
  if (ok) {
    L.combo++;
    L.maxCombo = Math.max(L.maxCombo, L.combo);
    L.praise = pick(PRAISE);
    if (L.combo > 0 && L.combo % 5 === 0) sfx.combo(); else sfx.correct();
  } else {
    L.combo = 0;
    if (L.sel === IDK) { L.praise = 'No problem. Here is the answer.'; sfx.tap(); }
    else { L.praise = pick(ENCOURAGE); sfx.wrong(); }
    // Re-ask at the end (not in placement): the same card in a drill, a fresh question on the same skill in a lesson.
    if (first && L.mode !== 'placement' && L.retries < 4) {
      const sk = skillById(q.skill);
      const again = L.mode === 'warmup' || !sk ? { ...q } : sk.gen(q.diff, L.qs.map((x) => x.key));
      L.qs.push({ ...again, retry: true });
      L.retries++;
    }
  }
  store.save();
  renderLesson();
  if (ok && L.combo >= 2) document.getElementById('combo')?.classList.add('pop');
}

function next() {
  const L = lesson;
  L.i++;
  L.sel = null; L.showHint = false; L.phase = 'answer'; L.qStart = Date.now();
  if (L.i >= L.qs.length && L.mode === 'placement') {
    // End of a level's block: move up a level if it was passed and there is one.
    const u = UNITS[L.block];
    if (learn.blockPassed(u.id, L.placement) && L.block < UNITS.length - 1) {
      L.block++;
      const more = learn.placementBlock(UNITS[L.block].id);
      L.qs.push(...more);
      L.total += more.length;
      sfx.unlock();
      toast(`Moving up to ${UNITS[L.block].title}`);
    }
  }
  if (L.i >= L.qs.length) return finish();
  renderLesson();
  window.scrollTo(0, 0);
}

function finish() {
  const L = lesson;
  const p = store.get();
  const n = L.total;
  const pct = L.correct / n;
  const seconds = Math.round(L.active / 1000);
  store.dayRecord().seconds += seconds;

  let xp = L.correct * 10 + 10 + (pct === 1 ? 10 : 0) + Math.min(10, Math.max(0, L.maxCombo - 2) * 2);
  if (L.mode === 'placement') xp = 50;
  const notes = 5 + L.correct * 2;
  p.notes += notes;
  const res = { xp, notes, pct, seconds, levelUp: null, sticker: null, quests: [], goal: false, rankUp: false };

  if (L.mode === 'skill') {
    const r = learn.finishSkillLesson(L.arg, L.correct, n);
    res.levelUp = r.levelUp ? r.newLevel : null;
  } else if (L.mode === 'review') {
    // Each skill is scored on its own first-try answers, so one weak skill isn't hidden by the others.
    for (const [id, s] of Object.entries(L.bySkill)) learn.finishSkillLesson(id, s.ok, s.n, { review: true });
    res.quests.push(...game.questEvent('review'));
  } else if (L.mode === 'placement') {
    res.startUnit = learn.applyPlacement(L.placement);
  } else if (L.mode === 'warmup') {
    res.quests.push(...game.questEvent('warmup'));
  }
  // Drills, reviews and placement have quests of their own, so only skill lessons and mixed challenges count here.
  if (L.mode === 'skill' || L.mode === 'mixed') res.quests.push(...game.questEvent('lessons'));

  const g = game.addXP(xp);
  res.goal = g.goalJustMet; res.rankUp = g.rankUp;

  // Insignia drop: always on a new star or a perfect lesson, else 40% when at least half were right.
  if (L.mode !== 'placement' && (res.levelUp || pct === 1 || (pct >= 0.5 && Math.random() < 0.4))) res.sticker = game.rollSticker(res.levelUp ? 0.1 : 0);
  p.lessons += 1;
  p.history.unshift({ at: new Date().toISOString(), mode: L.mode, skill: L.arg || null, correct: L.correct, total: n, seconds });
  p.history = p.history.slice(0, 100);
  store.save();
  res.unlocked = game.claimMilestones([['char', CASES], ['song', songs.SONGS]]);
  L.res = res;
  L.phase = 'done';
  if (p.settings.sound && L.mode !== 'placement') setTimeout(() => songs.play(songs.SONGS.find((x) => x.id === p.equipped.song) || songs.SONGS[0]), 700);
  else sfx.complete();
  if (pct >= 0.8) sparks(36);
  renderLesson();
}

function renderResults() {
  const L = lesson;
  const r = L.res;
  const pct = Math.round(r.pct * 100);
  const headline = L.mode === 'placement' ? 'Placement complete' : pct === 100 ? 'Flawless.' : pct >= 80 ? 'Strong session.' : pct >= 50 ? 'Good practice.' : 'Every session counts.';
  const sub = L.mode === 'placement' ? `You’re starting in ${unitOf(r.startUnit).title}. Skills you already know have stars, and anything you missed is first in line.`
    : r.levelUp ? `${skillById(L.arg).title} now has ${r.levelUp} star${r.levelUp > 1 ? 's' : ''}${r.levelUp === 3 ? ': mastered' : ''}.`
    : L.mode === 'skill' && pct < 80 ? 'Score 80% or more to earn the next star. Read the brief again and retry when ready.' : pct === 100 ? 'Every answer right first time.' : pct >= 80 ? 'Keep the streak going.' : 'The misses are now first in line for review.';
  const mins = Math.floor(r.seconds / 60), secs = String(Math.round(r.seconds % 60)).padStart(2, '0');
  const st = store.get();
  const row = (icon, title, sub = '', cls = '') => `<div class="res-row ${cls}"><span class="res-ic">${icon}</span><div class="grow"><div class="res-title">${title}</div>${sub ? `<div class="small muted">${sub}</div>` : ''}</div></div>`;
  const earned = [
    r.goal ? row(ic('flame'), 'Daily goal reached', `Streak: ${st.streak.count} day${st.streak.count > 1 ? 's' : ''} · +40 credits`) : '',
    r.rankUp ? row(ic('rank'), 'Rank up', `You’re now ${game.rankInfo(st.xp).title}, rank ${game.rankInfo(st.xp).rank}`) : '',
    ...r.quests.map((q) => row(ic('target'), `Quest complete: ${h(q.text)}`, `+${q.reward} credits`)),
    ...(r.unlocked || []).map((u) => row(ic(u.kind === 'char' ? 'book' : 'play'), `New ${u.kind === 'char' ? 'case file' : 'soundtrack'}: ${h(u.item.name)}`, 'Find it in the Vault')),
    r.sticker ? row(badge(r.sticker), `New insignia: ${h(r.sticker.name)}`, `<span style="color:${game.RARITY_COLOUR[r.sticker.rarity]};font-weight:700;letter-spacing:.08em;text-transform:uppercase">${game.RARITY_LABEL[r.sticker.rarity]}</span>`, 'res-sticker') : '',
  ].filter(Boolean);
  $app.innerHTML = `<main class="screen full results">
    <div class="res-hero">
      <p class="eyebrow">${h(L.title)}</p>
      <h1 class="display">${headline}</h1>
      <p class="lede">${h(sub)}</p>
    </div>
    <div class="res-stats">
      <div class="card rstat"><small>Correct</small><b>${L.correct}/${L.total}</b></div>
      <div class="card rstat"><small>XP</small><b>+${r.xp}</b></div>
      <div class="card rstat"><small>Credits</small><b>+${r.notes}</b></div>
      <div class="card rstat"><small>Time</small><b>${mins}:${secs}</b></div>
    </div>
    ${earned.length ? `<div class="card res-list">${earned.join('')}</div>` : ''}
    ${L.mode === 'warmup' ? blasterCard(L) : ''}
    ${r.goal ? cruiserCard(L) : ''}
    <div class="res-btns">
      ${L.mode === 'skill' && pct < 80 ? `<button class="btn ghost" id="again">Try again</button>` : ''}
      <button class="btn ${(L.mode === 'warmup' && r.played == null) || (r.goal && r.cruised == null) ? 'ghost' : ''}" id="done">Continue</button>
    </div>
  </main>`;
  if (r.sticker && r.played == null) setTimeout(() => sfx.unlock(), 500);
  document.getElementById('done').onclick = () => { songs.stop(); lesson = null; tab = 'learn'; render(); window.scrollTo(0, 0); };
  const again = document.getElementById('again');
  if (again) again.onclick = () => { songs.stop(); startLesson('skill', L.arg); };
  const cruise = document.getElementById('cruise');
  if (cruise) cruise.onclick = () => launchCruiser((score) => { r.cruised = score; renderLesson(); });
  const blast = document.getElementById('blast');
  if (blast) blast.onclick = () => {
    songs.stop();
    const p = store.get();
    playArcade({
      bombs: L.correct, best: p.arcade.best,
      onEnd: (score) => { p.arcade.plays++; p.arcade.best = Math.max(p.arcade.best, score); store.save(); r.played = score; renderLesson(); },
    });
  };
}

// One run of Dark Fibre when this lesson met the daily goal.
function cruiserCard(L) {
  const r = L.res, c = store.get().cruiser;
  if (r.cruised != null) return `<div class="card blaster cruiser-card">${ic('fibre', 'blaster-ic')}<div class="grow"><h3>Dark Fibre</h3><div class="small">You scored <b>${r.cruised}</b> · High score <b>${c.best}</b>. Meet tomorrow’s goal to run again.</div></div></div>`;
  if (c.day === store.today()) return '';
  return `<div class="card blaster cruiser-card">${ic('fibre', 'blaster-ic')}<div class="grow"><h3>Dark Fibre unlocked</h3>
    <div class="small">You met your daily goal. One run through the fibre.${c.best ? ` High score: <b>${c.best}</b>.` : ''}</div></div>
    <button class="btn" id="cruise">Play ${ic('play')}</button></div>`;
}

// One game of Packet Storm per drill, with a purge per card right first time.
function blasterCard(L) {
  const r = L.res, best = store.get().arcade.best;
  if (r.played != null) return `<div class="card blaster">${ic('ship', 'blaster-ic')}<div class="grow"><h3>Packet Storm</h3><div class="small">You scored <b>${r.played}</b> · High score <b>${best}</b>. Run another Rapid recall to play again.</div></div></div>`;
  return `<div class="card blaster">${ic('ship', 'blaster-ic')}<div class="grow"><h3>Packet Storm unlocked</h3>
    <div class="small">You earned <b>${L.correct} purge${L.correct === 1 ? '' : 's'}</b>, one for each card right first time.${best ? ` High score: <b>${best}</b>.` : ''}</div></div>
    <button class="btn" id="blast">Play ${ic('play')}</button></div>`;
}

// Keyboard: 1-4 or A-D choose (5 or ? is "I don't know" in placement), Enter checks and continues.
document.addEventListener('keydown', (e) => {
  if (!lesson || lesson.phase === 'done' || document.querySelector('.arcade, .modal-back')) return;
  if (lesson.phase === 'brief') { if (e.key === 'Enter') begin(); return; }
  if (lesson.phase === 'feedback') { if (e.key === 'Enter') { e.preventDefault(); next(); } return; }
  const q = currentQ();
  const k = e.key.toLowerCase();
  const i = /^[1-4]$/.test(k) ? Number(k) - 1 : 'abcd'.indexOf(k);
  if (i >= 0 && i < q.choices.length && k.length === 1) { lesson.sel = q.choices[i]; sfx.tap(); renderLesson(); }
  if (lesson.mode === 'placement' && (k === '5' || k === '?')) { lesson.sel = IDK; sfx.tap(); renderLesson(); }
  if (e.key === 'Enter' && lesson.sel != null) { e.preventDefault(); check(); }
});

function credit() {
  return `<p class="credit">Soteria is a personal learning project. Questions are original and written for self-study; they are not taken from any exam. Certification names belong to their owners, who do not endorse this site.</p>`;
}

// ---------- boot ----------
// Steps that follow any change of profile: opening the app, creating a profile, restoring a backup.
function afterLoad(p) {
  setEnabled(p.settings.sound);
  game.checkStreak();
  return device.protectStorage();
}
const p0 = store.load();
if (p0) afterLoad(p0).then(() => refresh());
render();
// Ask the browser to keep Soteria's data, and redraw when the answer (or Chrome's install offer) arrives.
function refresh() { if (store.get() && !lesson && !document.querySelector('.arcade, .modal-back')) render(); }
// The app can stay open for days: re-check the streak and the day when it comes back.
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible' || !store.get()) return;
  const before = JSON.stringify(store.get().streak);
  game.checkStreak();
  if (JSON.stringify(store.get().streak) !== before || document.body.dataset.day !== store.today()) refresh();
});
// Another window on this device (a browser tab and the installed app) saved progress: load it, so the
// two windows don't overwrite each other.
window.addEventListener('storage', (e) => {
  if (e.key !== store.KEY || lesson) return;
  if (e.newValue) { store.load(); refresh(); }
});
device.onInstallChange(refresh);
document.addEventListener('pointerdown', unlock, { once: true });
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
