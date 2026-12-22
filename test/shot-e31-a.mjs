import { chromium } from 'playwright-core';
import { generateSave } from './seed-save.mjs';
import { enterCase } from './helpers.mjs';

const OUT = 'test/shots/phase-e3-1-after';
const { save } = await generateSave('perfect');
const browser = await chromium.launch({ args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
const errs = [];
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
await ctx.addInitScript((raw) => localStorage.setItem('himorie.hoso.v1', raw), JSON.stringify(save));
const page = await ctx.newPage();
page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
page.on('pageerror', (e) => errs.push('PAGEERROR ' + e.message));
const shot = async (n) => { await page.waitForTimeout(500); await page.screenshot({ path: `${OUT}/${n}.png` }); };

await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
await page.getByRole('button', { name: /Tiếp tục|Bắt đầu điều tra/i }).first().click();
await enterCase(page);
await page.waitForTimeout(700);
await page.locator('button.tab', { hasText: 'Hiện trường' }).first().click();
await page.waitForTimeout(300);
await page.locator('button[data-scene="phong04"]').first().click({ force: true });
await page.waitForTimeout(600);
await shot('scene-wide');

const angles = await page.locator('[data-angle]').evaluateAll((els) => els.map((e) => e.getAttribute('data-angle')));
console.log('angles', angles);
for (const a of angles) {
  await page.locator(`[data-angle="${a}"]`).click();
  await page.waitForTimeout(700);
  await shot(`scene-angle-${a}`);
}
// mở một hotspot trong góc bàn trà
await page.locator('[data-angle="tea"]').click();
await page.waitForTimeout(500);
const spot = page.locator('[data-hotspot="r02"]').first();
if (await spot.count()) { await spot.click({ force: true }); await page.waitForTimeout(700); await shot('scene-angle-tea-focus'); }
console.log('errors', errs.length ? errs.slice(0, 4) : 'none');
await browser.close();
