// Phiếu vật chứng ở ba bề rộng (1440×900 · 1366×768 · 390×844).
import { chromium, devices } from 'playwright-core';
import { generateSave } from './seed-save.mjs';
import { enterCase } from './helpers.mjs';

const OUT = 'test/shots/phase-e3-after';
const { save } = await generateSave('perfect');
const browser = await chromium.launch({ args: ['--no-sandbox'] });
const errors = [];

async function run(tag, width, height, mobile) {
  const ctx = mobile
    ? await browser.newContext({ ...devices['iPhone 13'], viewport: { width, height }, isMobile: true, hasTouch: true })
    : await browser.newContext({ viewport: { width, height } });
  await ctx.addInitScript((raw) => localStorage.setItem('himorie.hoso.v1', raw), JSON.stringify(save));
  const page = await ctx.newPage();
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`${tag} ${m.text()}`); });
  page.on('pageerror', (e) => errors.push(`${tag} ${e.message}`));
  const shot = async (n) => { await page.waitForTimeout(450); await page.screenshot({ path: `${OUT}/${n}.png` }); };

  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: /Tiếp tục|Bắt đầu điều tra/i }).first().click();
  await enterCase(page);
  await page.waitForTimeout(700);
  await page.locator('button.tab', { hasText: 'Vật chứng' }).first().click();
  await page.waitForTimeout(350);
  await shot(`ev-20-list-${tag}`);

  await page.locator('[data-clue-row="r02"]').first().click({ force: true });
  await page.waitForTimeout(500);
  await shot(`ev-21-sheet-${tag}`);
  const wide = await page.evaluate(() => window.innerWidth);
  console.log(tag, 'width', wide, 'overflow', await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth));
  await ctx.close();
}

await run('1440', 1440, 900, false);
await run('1366', 1366, 768, false);
await run('390', 390, 844, true);
console.log('ERRORS', errors.length ? errors.slice(0, 5) : 'none');
await browser.close();
