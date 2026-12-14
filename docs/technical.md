# Soteria technical guide

How the app is built, how to change it safely, and how it is tested. For what the app does and why, see [spec.md](spec.md). For how to write questions, see [content-guide.md](content-guide.md).

## Overview

Soteria is a static web app: plain HTML, CSS and JavaScript modules, with no framework, no build step and no server. GitHub Pages serves the repository as it is. Everything runs in the browser and all progress is saved on the device in `localStorage`. Nothing is sent anywhere.

The only tooling is for tests: Node's built-in test runner and Playwright.

```mermaid
flowchart LR
  subgraph Browser
    UI[app.js<br>screens and actions] --> Learn[learn.js<br>stars, review, placement]
    UI --> Game[game.js<br>XP, ranks, goal, streak, quests, rewards]
    UI --> Recall[recall.js<br>Rapid recall drill]
    UI --> Games[arcade.js / cruiser.js<br>mini games]
    Learn --> Skills[skills.js<br>units, strands, gen]
    Skills --> Banks[content/u1..u5.js<br>question banks]
    Recall --> Deck[content/recall.js]
    Learn --> Store[store.js<br>profile, backup, sanitise]
    Game --> Store
    Recall --> Store
    Store --> LS[(localStorage)]
  end
  SW[sw.js<br>service worker] -. caches .-> Browser
  Brain[(brain/<br>OKF knowledge base)] -. linked from lessons .-> UI
```

## Files

| Path | What it holds |
| --- | --- |
| `index.html` | The page shell. Loads `css/style.css` and `js/app.js`. |
| `css/style.css` | All styling. Dark and light modes are CSS variables switched by `data-mode` on `<html>`; themes set `--accent` and `--accent2`. |
| `js/app.js` | Every screen, the lesson runner, keyboard support and boot. |
| `js/skills.js` | The five units, nine strands, strand icons, and `gen(d, avoid)` for each skill. |
| `js/content/u1-foundations.js` … `u5-expert.js` | The question banks: 73 skills, 1,343 questions. |
| `js/content/recall.js` | The 220-card Rapid recall deck in five pools. |
| `js/learn.js` | Stars, accuracy, spaced review, mixed challenges, placement, next skill. |
| `js/recall.js` | Weighted card picking, distractors from the same pool, per-card stats. |
| `js/game.js` | XP and rank titles, daily goal and streak, quests, insignia, themes, unlock rules. |
| `js/certs.js` | The certifications skills map to, for the readiness view. |
| `js/cases.js` | The case files (famous incidents) collected as rewards. |
| `js/store.js` | The profile: blank shape, `sanitise()`, save/load, backup export/import, undo restore. |
| `js/songs.js`, `js/sound.js` | A tiny Web Audio synth: sound effects and the chiptune soundtracks. |
| `js/arcade.js`, `js/cruiser.js` | Packet Storm and Dark Fibre, drawn on canvas from bitmaps. |
| `js/device.js` | Install prompts, standalone detection and persistent-storage requests. |
| `sw.js` | The service worker (offline support). |
| `scripts/check-content.mjs` | Validates every question bank. |
| `brain/` | The OKF v0.2 knowledge base the lessons link to. See `brain/CLAUDE.md`. |

## How a screen is drawn

`render()` rebuilds the current screen as an HTML string and sets `innerHTML`. Buttons carry `data-act` (and optionally `data-arg`); `bind()` wires them to `ACTIONS[name]`. User text goes through `h()` to escape it. Question bank text is written for this app and may contain the few inline tags the content guide allows, so it is inserted as HTML.

## A lesson, start to finish

1. `startLesson(mode, arg)` builds the questions: `learn.buildLesson` (skill), `buildReview`, `buildMixed`, `placementBlock`, or `recall.drill`.
2. A skill lesson opens on the **brief** (the skill's `brief`, `keys`, certifications, reading links and its brain note). Enter or Begin starts the questions.
3. Each question is multiple choice, with an "I don't know" option that scores as a miss. `check()` records first-try results per skill and per recall card. A missed question is re-asked at the end: the same card in a drill, a fresh question on the same skill in a lesson (at most four retries).
4. `finish()` pays XP and credits, updates stars and review dates, ticks quests, rolls an insignia, claims milestone unlocks and shows the results.

**Stars and difficulty.** A skill at *n* stars gets questions at difficulty *n+1* (1 recall, 2 application, 3 judgement), with two warm-up questions from the level below once it has a star. Scoring 80% earns the next star. Review dates follow 1, 3, 7, 14 and 30 days.

**Placement.** Six placement skills per unit (every second skill among the first twelve). Four right moves the check up a unit; it stops at the first unit not passed. Skills answered right in a passed unit get two stars, untested ones get one.

## Saved data

`store.js` keeps one profile object under `soteria.profile.v1`. `sanitise()` rebuilds any loaded or restored profile from a blank one, copying only known fields of the right type and shape. That stops a hand-edited backup from injecting HTML or bricking the app. A restore keeps the previous profile so it can be undone from the Progress screen.

## Rewards and unlocks

- **XP and ranks.** About 10 XP per correct answer. Rank *r* needs `200 + 100r` XP. Titles change every four ranks: Recruit, Analyst, Operator, Engineer, Specialist, Architect, Principal, Fellow.
- **Credits** come from lessons, quests and the daily goal, and buy insignia, soundtracks and themes.
- **Insignia** drop after lessons (always on a new star or a perfect lesson). Rarity is shown as a classification: Restricted, Confidential, Secret, Top Secret.
- **Case files** and some soundtracks unlock by milestone: lessons, stars, streak, rank, or two stars on every skill of a level.

## Mini games

- **Packet Storm** (`arcade.js`) is offered after every Rapid recall drill, with one purge per card right first time.
- **Dark Fibre** (`cruiser.js`) is offered once a day when the daily goal is met.

Both are original pixel art drawn from bitmaps in the source, in the app's terminal palette.

## Offline and installing

`sw.js` precaches every module, content file and icon. It is network-first with a 4-second fallback to the cache, caches only good responses, and names its caches with a `soteria-` prefix so it never touches other apps on the same GitHub Pages origin. **When you add a JavaScript file, add it to `CORE` in `sw.js`**; a unit test fails if you forget.

## Testing

| Command | What it runs | Cost |
| --- | --- | --- |
| `npm run test:content` | The question bank checker | Seconds |
| `npm run test:unit` | 61 Node unit tests (store, game, learn, content, util) | Seconds |
| `npm run test:e2e:light` | 20 Playwright tests in laptop Chromium, one worker | About 20 seconds |
| `npm run test:e2e` | The same 20 tests with parallel workers (what CI runs) | About 20 seconds |
| `npm run test:e2e:devices` | The same tests on iPad and iPhone WebKit | Occasional: run it after layout changes for small screens |

The end-to-end tests load the app with `?e2e`, which exposes `window.__soteria` (only on localhost) so a test can find the right or a wrong option. CI (`.github/workflows/test.yml`) runs the content check, the unit tests and the laptop Chromium tests on every push. It caches the browser, so most runs skip the download. The WebKit device runs are left out of CI on purpose: for a static study site they cost more than they catch.

## Recipes

**Add questions to a skill.** Add entries to its `qs` array in the right `js/content/u*.js` file, then run `npm run test:content`.

**Add a skill.** Add an entry to a unit file following [content-guide.md](content-guide.md). Placement uses every second skill among a unit's first twelve, so adding a skill near the top of a unit changes which skills are in the check.

**Add a certification.** Add it to `js/certs.js` and tag at least two skills with its code.

**Add a theme.** Add it to `THEMES` in `js/game.js` with `mode: 'dark'` or `'light'`.

## Known limits

- Progress lives on one device unless you move it with a backup file.
- Readiness percentages measure stars on mapped skills. They are a study guide, not a prediction of an exam result.
- Facts in questions are checked against the brain and public sources at the time of writing. Standards change; the brain's `stale_after` dates say when to re-check.
