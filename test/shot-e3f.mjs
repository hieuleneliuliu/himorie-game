// Ảnh chụp hiện trường + inspector ở ba bề rộng: 1440×900 · 1366×768 · 390×844.
import { chromium } from 'playwright-core';
import { generateSave } from './seed-save.mjs';
import { enterCase } from './helpers.mjs';

const OUT = 'test/shots/phase-e3-after';
const { save } = await generateSave('perfect');
const browser = await chromium.launch({ args: ['--no-sandbox'] });
const errors = [];

async function run(tag, width, height) {
  const ctx = await browser.newContext({ viewport: { width, height }, hasTouch: width < 600, isMobile: width < 600 });
  await ctx.addInitScript((raw) => localStorage.setItem('himorie.hoso.v1', raw), JSON.stringify(save));
  const page = await ctx.newPage();
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`${tag} CONSOLE: ${m.text()}`); });
  page.on('pageerror', (e) => errors.push(`${tag} PAGEERROR: ${e.message}`));
  const shot = async (n) => { await page.waitForTimeout(450); await page.screenshot({ path: `${OUT}/${n}.png` }); };

  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: /Tiếp tục|Bắt đầu điều tra/i }).first().click();
  await enterCase(page);
  await page.waitForTimeout(700);
  await page.locator('button.tab', { hasText: 'Hiện trường' }).first().click();
  await page.waitForTimeout(300);

  for (const id of ['phong04', 'baixe', 'studio', 'nhamo']) {
    await page.locator(`button[data-scene="${id}"]`).first().click({ force: true });
    await page.waitForTimeout(450);
    await shot(`scene-${tag}-${id}`);
  }

  // mở một mốc: camera đẩy vào + inspector/bottom sheet
  await page.locator('button[data-scene="phong04"]').first().click({ force: true });
  await page.waitForTimeout(350);
  const spot = id => page.locator(`[data-hotspot="${id}"]`).first();
  await spot('r01').click({ force: true });
  await page.waitForTimeout(550);
  await shot(`scene-${tag}-focus-r01`);

  // kéo/thu phóng: kiểm tra camera + thanh công cụ
  console.log(tag, 'zoom readout', await page.locator('text=/%$/').count().catch(() => 0));
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);
  const focused = await page.locator('[data-hotspot="r03"]').first();
  await focused.click({ force: true });
  await page.waitForTimeout(500);
  await shot(`scene-${tag}-focus-r03`);

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  console.log(tag, 'overflow', overflow);
  await ctx.close();
}

await run('1440', 1440, 900);
await run('1366', 1366, 768);
await run('390', 390, 844);
console.log('ERRORS', errors.length ? errors.slice(0, 6) : 'none');
await browser.close();
