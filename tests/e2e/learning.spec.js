// The core loop: first visit, placement, the lesson brief and questions, review, drill, and progress
// surviving a reload.
import { test, expect, open, seed, learned, saved, answer, finishLesson, fitsWidth, SKILLS, today } from './fixtures.js';

test('first visit: name, goal, skip placement, land on Learn', async ({ page }) => {
  await open(page);
  await expect(page.locator('h1')).toHaveText('Soteria');
  await fitsWidth(page);
  await page.locator('#nm').fill('Sam');
  await page.locator('#goal button[data-v="300"]').click();
  await page.locator('#go').click();
  await expect(page.locator('.modal')).toContainText('Find your starting level?');
  await page.locator('[data-m=skip]').click();
  await expect(page.locator('.greet h1')).toHaveText('Sam');
  await expect(page.locator('.ring small')).toHaveText('of 300 XP');
  await expect(page.locator('.quest-title')).toHaveText(['Run a Rapid recall drill', 'Finish 2 lessons', 'Finish a Review session']);
  await expect(page.locator('.upnext b')).toHaveText(SKILLS[0].title);
  await fitsWidth(page);
  expect(await saved(page)).toMatchObject({ name: 'Sam', dailyGoal: 300, placementDone: true });
});

test('placement: all right climbs to Expert', async ({ page }) => {
  test.slow(); // up to 30 questions
  await open(page);
  await page.locator('#nm').fill('Sam');
  await page.locator('#go').click();
  await page.locator('[data-m=go]').click();
  await expect(page.locator('.qtag')).toContainText('Placement check · Foundations');
  await finishLesson(page);
  await expect(page.locator('.results')).toContainText('Expert');
  const p = await saved(page);
  expect(p.startUnit).toBe('u5');
  for (const s of SKILLS.filter((x) => x.placement && x.unit === 'u1')) expect(p.skills[s.id].level).toBe(2);
});

test('placement: missing most of a level stops there', async ({ page }) => {
  await open(page, seed({ placementDone: false }));
  await page.locator('.learn-place [data-act=placement]').click();
  await page.locator('[data-m=go]').click();
  await finishLesson(page, { wrongAt: [6, 7, 8, 9, 10] }); // pass Foundations, miss 5 of Practitioner
  expect((await saved(page)).startUnit).toBe('u2');
});

test('placement: "I don\u2019t know" counts as a miss, with neutral feedback', async ({ page }) => {
  await open(page, seed({ placementDone: false }));
  await page.locator('.learn-place [data-act=placement]').click();
  await page.locator('[data-m=go]').click();
  await expect(page.locator('.choice.idk')).toHaveText('?I don\u2019t know');
  await page.keyboard.press('5');
  await expect(page.locator('.choice.idk')).toHaveClass(/sel/);
  await page.locator('#check').click();
  await expect(page.locator('.lesson-foot')).toHaveClass(/idk/);
  await expect(page.locator('.fb-answer')).toBeVisible();
  await page.locator('#cont').click();
  for (let i = 1; i < 6; i++) {
    await page.locator('.choice.idk').click();
    await page.locator('#check').click();
    await page.locator('#cont').click();
  }
  await expect(page.locator('.results')).toContainText('Foundations');
  expect((await saved(page)).startUnit).toBe('u1');
});

test('lessons offer "I don\u2019t know" too, and the question comes back at the end', async ({ page }) => {
  await open(page, seed());
  await page.locator('.upnext').click();
  await page.locator('#begin').click();
  await expect(page.locator('.choice')).toHaveCount(5);
  await page.locator('.choice.idk').click();
  await page.locator('#check').click();
  await expect(page.locator('.lesson-foot')).toHaveClass(/idk/);
  await page.locator('#cont').click();
  await expect(page.locator('.lcount')).toHaveText('2 / 9');
});

test('a perfect skill lesson: brief, star, XP, credits, quest progress, history', async ({ page }) => {
  await open(page, seed());
  await page.locator('.upnext').click();
  await expect(page.locator('.brief-card h1')).toHaveText(SKILLS[0].title);
  await expect(page.locator('.keys li')).toHaveCount(SKILLS[0].keys.length);
  await fitsWidth(page);
  await page.locator('#begin').click();
  await expect(page.locator('.lcount')).toHaveText('1 / 8');
  await fitsWidth(page);
  await finishLesson(page);
  const res = page.locator('.results');
  await expect(res.locator('.res-hero')).toContainText('Flawless');
  await expect(res.locator('.res-hero')).toContainText(`${SKILLS[0].title} now has 1 star`);
  await expect(res.locator('.rstat').first()).toContainText('8/8');
  await fitsWidth(page);
  await page.locator('#done').click();
  const p = await saved(page);
  expect(p.skills[SKILLS[0].id].level).toBe(1);
  expect(p.lessons).toBe(1);
  expect(p.xp).toBe(110);
  expect(p.quests.list.find((q) => q.kind === 'lessons').progress).toBe(1);
  expect(p.history[0]).toMatchObject({ mode: 'skill', skill: SKILLS[0].id, correct: 8, total: 8 });
});

test('a wrong answer shows the reasoning and comes back at the end', async ({ page }) => {
  await open(page, seed());
  await page.locator('.upnext').click();
  await page.locator('#begin').click();
  await answer(page, false);
  await expect(page.locator('.lcount')).toHaveText('2 / 9');
  await finishLesson(page);
  await expect(page.locator('.results .rstat').first()).toContainText('7/8');
});

test('keyboard: number keys choose, Enter checks and continues', async ({ page }) => {
  await open(page, seed());
  await page.locator('.upnext').click();
  await page.keyboard.press('Enter');
  const { choice } = await page.evaluate(() => window.__soteria.solve());
  await page.keyboard.press(String(choice + 1));
  await expect(page.locator('.choice').nth(choice)).toHaveClass(/sel/);
  await page.keyboard.press('Enter');
  await expect(page.locator('.lesson-foot')).toHaveClass(/good/);
  await page.keyboard.press('Enter');
  await expect(page.locator('.lcount')).toHaveText('2 / 8');
});

test('review: due skills are scored one by one', async ({ page }) => {
  const due = SKILLS.slice(0, 3);
  await open(page, seed({ skills: learned(due, 1, '2000-01-01') }));
  await page.locator('[data-tab=practice]').click();
  await expect(page.locator('.pfeature').nth(1)).toContainText('3 skills due');
  await page.locator('[data-act=review]').click();
  await finishLesson(page);
  const p = await saved(page);
  for (const s of due) expect(p.skills[s.id].due > today()).toBe(true);
  expect(p.quests.list.find((q) => q.kind === 'review').done).toBe(true);
});

test('rapid recall: ten cards, then Packet Storm opens with a purge per card', async ({ page }) => {
  await open(page, seed());
  await page.locator('[data-tab=practice]').click();
  await page.locator('[data-act=warmup]').click();
  await expect(page.locator('.qtag')).toContainText('Rapid recall');
  await finishLesson(page);
  await expect(page.locator('.blaster')).toContainText('10 purges');
  await page.locator('#blast').click();
  await expect(page.locator('.arcade .arc-title')).toHaveText('PACKET STORM');
  expect(Object.keys((await saved(page)).facts)).toHaveLength(10);
});

test('progress survives a reload, and the day and streak carry on', async ({ page }) => {
  await open(page, seed());
  await page.locator('.upnext').click();
  await page.locator('#begin').click();
  await finishLesson(page);
  await page.locator('#done').click();
  await page.reload();
  await expect(page.locator('.ring b')).toHaveText('110');
  await expect(page.locator('.node.l1').first()).toBeVisible();
});
