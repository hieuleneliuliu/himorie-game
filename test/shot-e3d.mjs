import { chromium } from 'playwright-core';
import { enterCase, collectScene } from './helpers.mjs';

const OUT = 'test/shots/phase-e3-after';
const browser = await chromium.launch({ args: ['--no-sandbox'] });
const errors = [];
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
page.on('console', (m) => { if (m.type() === 'error') errors.push('CONSOLE: ' + m.text()); });
page.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message));
const shot = async (n) => { await page.waitForTimeout(420); await page.screenshot({ path: `${OUT}/${n}.png` }); };

await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
await page.getByRole('button', { name: /Bắt đầu điều tra/i }).first().click();
await enterCase(page);
await page.waitForTimeout(700);
for (const id of ['phong04', 'baixe', 'studio']) await collectScene(page, id);

await page.locator('button.tab', { hasText: 'Vật chứng' }).first().click();
await page.waitForTimeout(400);

for (const t of ['loi-khai', 'ky-thuat-so', 'phap-y', 'giay-to']) {
  await page.locator(`[data-type="${t}"]`).click();
  await page.waitForTimeout(250);
  const first = page.locator('[data-clue-row]:not([disabled])').first();
  if (await first.count()) {
    await first.click();
    await page.waitForTimeout(450);
    await shot(`ev-03-${t}`);
  } else {
    console.log('no owned row for', t);
  }
}
console.log('ERRORS', errors.length ? errors.slice(0, 4) : 'none');
await browser.close();
