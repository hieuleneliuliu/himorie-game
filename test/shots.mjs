// Chụp nhanh các bề mặt mới (hồ sơ nhân vật mở dần, đọc lại hiện trường, bàn điều tra)
// để kiểm tra bằng mắt: node test/shots.mjs  → /tmp/shots/*.png
import { chromium } from 'playwright-core';
import { enterCase } from './helpers.mjs';
import { generateSave } from './seed-save.mjs';

const WEB = 'http://localhost:5173';
const { save } = await generateSave('perfect', { playerName: 'lam.tran' });

const browser = await chromium.launch({ args: ['--no-sandbox'] });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
const page = await ctx.newPage();
const errs = [];
page.on('pageerror', (e) => errs.push(e.message));
await page.addInitScript((raw) => localStorage.setItem('himorie.hoso.v1', raw), JSON.stringify(save));
await page.goto(WEB, { waitUntil: 'networkidle' });
await page.waitForTimeout(600);
await page.screenshot({ path: '/tmp/shots/landing.png', fullPage: false });

await page.getByRole('button', { name: /Bắt đầu điều tra/i }).first().click(); await enterCase(page);
await page.waitForTimeout(700);
await page.screenshot({ path: '/tmp/shots/dashboard.png', fullPage: true });

await page.waitForTimeout(700);

// hồ sơ nhân vật
await page.getByRole('button', { name: /^Nhân vật$/i }).first().click().catch(() => {});
await page.waitForTimeout(400);
await page.locator('.panel button.btn-ghost:has-text("Hồ sơ")').first().click();
await page.waitForTimeout(500);
await page.screenshot({ path: '/tmp/shots/dossier.png' });
await page.keyboard.press('Escape');
await page.waitForTimeout(300);

// hiện trường + đọc lại
await page.getByRole('button', { name: /^Hiện trường$/i }).first().click();
await page.waitForTimeout(500);
const hot = page.locator('[aria-label="Hai tách trà"]').first();
if (await hot.count()) {
  await hot.click();
  await page.waitForTimeout(500);
  await page.screenshot({ path: '/tmp/shots/reread.png' });
}
const badges = await page.locator('[data-reread]').count();
const notes = await page.locator('[data-reread-note]').count();
await ctx.close();
console.log('ảnh: /tmp/shots/{landing,dashboard,dossier,reread}.png');
console.log('huy hiệu đọc lại:', badges, '· ghi chú đang mở:', notes, '· lỗi runtime:', errs.length ? errs[0] : 'không');

// ── mobile ──
{
  const mctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const m = await mctx.newPage();
  const errs2 = [];
  m.on('pageerror', (e) => errs2.push(e.message));
  await m.addInitScript((raw) => localStorage.setItem('himorie.hoso.v1', raw), JSON.stringify(save));
  await m.goto(WEB, { waitUntil: 'networkidle' });
  await m.waitForTimeout(600);
  await m.screenshot({ path: '/tmp/shots/m-landing.png' });
  await m.getByRole('button', { name: /Bắt đầu điều tra/i }).first().click(); await enterCase(m);
  await m.waitForTimeout(600);
  await m.screenshot({ path: '/tmp/shots/m-dashboard.png', fullPage: true });
  const overflow = await m.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  console.log('mobile tràn ngang:', overflow, 'px · lỗi:', errs2.length ? errs2[0] : 'không');
  await mctx.close();
}
await browser.close();
