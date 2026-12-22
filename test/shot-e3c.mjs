import { chromium } from 'playwright-core';
import { enterCase, collectScene } from './helpers.mjs';

const OUT = 'test/shots/phase-e3-after';
const browser = await chromium.launch({ args: ['--no-sandbox'] });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push('CONSOLE: ' + m.text()); });
page.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message));
const shot = async (n, full = false) => { await page.waitForTimeout(420); await page.screenshot({ path: `${OUT}/${n}.png`, fullPage: full }); };

await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
await page.getByRole('button', { name: /Bắt đầu điều tra/i }).first().click();
await enterCase(page);
await page.waitForTimeout(700);

for (const id of ['phong04', 'baixe', 'studio']) await collectScene(page, id);

// evidence tab: list + type sheets
await page.locator('button.tab', { hasText: 'Vật chứng' }).first().click();
await page.waitForTimeout(400);
await shot('ev-01-list');

const rows = await page.locator('[data-clue-row]').evaluateAll((els) =>
  els.filter((e) => !e.disabled).map((e) => e.getAttribute('data-clue-row')),
);
const want = ['r01', 'r06', 's05', 'y01', 'f01', 'r04', 't_hieu_1'];
let i = 0;
for (const id of want) {
  if (!rows.includes(id)) { console.log('skip (locked)', id); continue; }
  await page.locator(`[data-clue-row="${id}"]`).first().click();
  await page.waitForTimeout(500);
  await shot(`ev-02-sheet-${id}`);
  console.log('shot', id, 'rows', ++i);
}
console.log('type facets', await page.locator('[data-type]').evaluateAll((e) => e.map((x) => x.getAttribute('data-type'))));
console.log('unseen badge', await page.locator('[data-unseen]').count());
console.log('ERRORS', errors.length ? errors.slice(0, 4) : 'none');
await browser.close();
