// Daily goal and Dark Fibre, the Vault, backups (including hostile files) and the Progress screen.
import { readFileSync } from 'node:fs';
import { test, expect, open, seed, learned, saved, finishLesson, fitsWidth, SKILLS, today } from './fixtures.js';

const metGoal = () => ({ days: { [today()]: { xp: 250, seconds: 1200, correct: 22, answered: 25, goalPaid: true } }, streak: { count: 1, last: today(), best: 1, freezes: 1 } });

test('meeting the daily goal unlocks one Dark Fibre run a day', async ({ page }) => {
  await open(page, seed({ dailyGoal: 100 }));
  await expect(page.locator('.cruise-strip')).toHaveCount(0);
  await page.locator('.upnext').click();
  await page.locator('#begin').click();
  await finishLesson(page);
  await expect(page.locator('.results')).toContainText('Daily goal reached');
  await page.locator('#cruise').click();
  const game = page.locator('.arcade.cruiser');
  await expect(game.locator('canvas')).toBeVisible();
  await game.locator('[data-p=start]').click();
  await game.locator('[data-h=pause]').click();
  await game.locator('[data-p=quit]').click();
  await game.locator('[data-p=done]').click();
  await expect(game).toHaveCount(0);
  await page.locator('#done').click();
  await expect(page.locator('.cruise-strip'), 'only once a day').toHaveCount(0);
  const p = await saved(page);
  expect(p.cruiser.day).toBe(today());
  expect(p.streak).toMatchObject({ count: 1, last: today() });
});

test('Dark Fibre: the probe falls, flaps and loses lives on a crash', async ({ page }) => {
  await open(page, seed(metGoal()));
  await page.locator('.cruise-strip').click();
  const game = page.locator('.arcade.cruiser');
  await game.locator('[data-p=start]').click();
  const snap = () => game.evaluate((el) => el.snapshot());
  expect((await snap())).toMatchObject({ state: 'ready', lives: 3 });
  // The first tap starts the flight and lifts the ship.
  await game.locator('[data-k=fly]').click();
  expect((await snap()).state).toBe('play');
  expect((await snap()).vy).toBeLessThan(0);
  // With no more flapping it falls into the floor and loses a life, then play carries on.
  await expect.poll(async () => (await snap()).vy).toBeGreaterThan(0);
  await expect.poll(async () => (await snap()).lives, { timeout: 8000 }).toBe(2);
  await expect.poll(async () => (await snap()).state, { timeout: 4000 }).toBe('play');
  await expect(game.locator('[data-h=lives] .lost')).toHaveCount(1);
});

test('the Dark Fibre banner stays clear of other banners (layout)', async ({ page }) => {
  await open(page, seed({ ...metGoal(), placementDone: false }));
  const a = await page.locator('.cruise-strip').boundingBox();
  const b = await page.locator('.learn-place').boundingBox();
  expect(a.y + a.height).toBeLessThanOrEqual(b.y);
  await fitsWidth(page);
});

test('vault: themes ask before spending credits, then apply', async ({ page }) => {
  await open(page, seed({ notes: 500 }));
  await page.locator('[data-tab=collection]').click();
  await page.locator('[data-act=rtab][data-arg=themes]').click();
  await page.locator('[data-act=buytheme][data-arg=phosphor]').click();
  await expect(page.locator('.modal')).toContainText('Unlock Phosphor?');
  await page.locator('[data-m=n]').click();
  expect((await saved(page)).notes).toBe(500);
  await page.locator('[data-act=buytheme][data-arg=phosphor]').click();
  await page.locator('[data-m=y]').click();
  const p = await saved(page);
  expect(p.notes).toBe(200);
  expect(p.equipped.theme).toBe('phosphor');
  expect(p.collection).toContain('theme:phosphor');
  await fitsWidth(page);
});

test('vault, profile and progress screens fit every device', async ({ page }) => {
  await open(page, seed({ skills: learned(SKILLS.slice(0, 10), 2), lessons: 9 }));
  for (const tab of ['practice', 'collection', 'profile']) {
    await page.locator(`[data-tab=${tab}]`).click();
    await fitsWidth(page);
  }
  await page.locator('[data-act=stats]').click();
  await fitsWidth(page);
  for (const r of ['stickers', 'characters', 'songs', 'themes']) {
    await page.locator('[data-tab=collection]').click();
    await page.locator(`[data-act=rtab][data-arg=${r}]`).click();
    await fitsWidth(page);
  }
});

async function saveBackup(page) {
  await page.locator('[data-tab=profile]').click();
  // Desktop browsers download the file; the share sheet path is iPad-only and can't be driven here.
  await page.evaluate(() => { navigator.canShare = undefined; });
  const dl = page.waitForEvent('download');
  await page.locator('[data-act=backup]').click();
  return dl;
}

test('backup: save a file, wipe, restore from it', async ({ page }, info) => {
  await open(page, seed({ xp: 345, notes: 77, skills: learned(SKILLS.slice(0, 2), 2) }));
  const download = await saveBackup(page);
  expect(download.suggestedFilename()).toBe(`soteria-backup-sam-${today()}.json`);
  const file = info.outputPath('backup.json');
  await download.saveAs(file);
  const data = JSON.parse(readFileSync(file, 'utf8'));
  expect(data).toMatchObject({ version: 1, name: 'Sam', xp: 345, lastBackup: today() });
  await expect(page.locator('.toast').last()).toContainText('Backup saved');

  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await expect(page.locator('h1')).toHaveText('Soteria');
  await page.locator('#file').setInputFiles(file);
  await expect(page.locator('.greet h1')).toHaveText('Sam');
  const p = await saved(page);
  expect(p.xp).toBe(345);
  expect(p.skills[SKILLS[0].id].level).toBe(2);
});

test('backup: a hostile file cannot run code or break the app', async ({ page }, info) => {
  await open(page, seed({ xp: 10 }));
  const evil = '<img src=x onerror="window.__pwned=1">';
  const file = info.outputPath('evil.json');
  const hostile = { version: 1, xp: 1, name: `Eve${evil}`, notes: evil, dailyGoal: evil, streak: { count: evil, best: null },
    skills: { [SKILLS[0].id]: { level: 9 } }, quests: { date: today(), v: 2, list: [{ kind: 'warmup', text: evil, reward: evil, target: 1 }] },
    equipped: { theme: evil }, arcade: { best: evil }, cruiser: null, history: 'x' };
  await import('node:fs').then((fs) => fs.writeFileSync(file, JSON.stringify(hostile)));
  await page.locator('[data-tab=profile]').click();
  await page.locator('[data-act=restore]').click();
  await page.locator('#file').setInputFiles(file);
  await page.locator('[data-m=y]').click();
  await expect(page.locator('.toast').last()).toContainText('Backup restored');
  for (const tab of ['learn', 'practice', 'collection', 'profile']) {
    await page.locator(`[data-tab=${tab}]`).click();
    await expect(page.locator('main.screen')).toBeVisible();
  }
  await page.reload();
  await expect(page.locator('.greet h1')).toContainText('Eve');
  expect(await page.evaluate(() => window.__pwned)).toBeUndefined();
  expect(await page.locator('img[src=x]').count()).toBe(0);
});

test('backup: a file that is not a backup is refused and nothing changes', async ({ page }, info) => {
  await open(page, seed({ xp: 42 }));
  const file = info.outputPath('nope.json');
  await import('node:fs').then((fs) => fs.writeFileSync(file, '{"hello":"world"}'));
  await page.locator('[data-tab=profile]').click();
  await page.locator('[data-act=restore]').click();
  await page.locator('#file').setInputFiles(file);
  await page.locator('[data-m=y]').click();
  await expect(page.locator('.toast').last()).toContainText('not a Soteria backup');
  expect((await saved(page)).xp).toBe(42);
});

test('progress: readiness, study chart and undo restore, no PIN needed', async ({ page }, info) => {
  await open(page, seed({ xp: 500, skills: learned(SKILLS.slice(0, 4), 2), lessons: 4, ...metGoal() }));
  await page.locator('[data-tab=profile]').click();
  await page.locator('[data-act=stats]').click();
  await expect(page.locator('.page-title')).toHaveText('Progress');
  await expect(page.locator('.pc-today')).toBeVisible();
  await expect(page.locator('.cert-row').first()).toContainText('ISC2 CC');
  await fitsWidth(page);
  await page.locator('[data-act=leavestats]').click();

  // Restore an older backup by mistake, then undo it from the Progress screen.
  const file = info.outputPath('old.json');
  await import('node:fs').then((fs) => fs.writeFileSync(file, JSON.stringify(seed({ xp: 5, name: 'Old' }))));
  await page.locator('[data-act=restore]').click();
  await page.locator('#file').setInputFiles(file);
  await page.locator('[data-m=y]').click();
  await expect.poll(async () => (await saved(page)).xp).toBe(5);
  await page.locator('[data-tab=profile]').click();
  await page.locator('[data-act=stats]').click();
  await page.locator('[data-act=undorestore]').click();
  await page.locator('[data-m=y]').click();
  await expect(page.locator('.toast').last()).toContainText('Restore undone');
  await expect.poll(async () => (await saved(page)).xp).toBe(500);
});
