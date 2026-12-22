// Ảnh chụp phiếu vật chứng cho ĐỦ SÁU loại chứng cứ (dùng save đầy đủ từ seed-save).
import { chromium } from 'playwright-core';
import { generateSave } from './seed-save.mjs';
import { enterCase } from './helpers.mjs';

const OUT = 'test/shots/phase-e3-after';
const { save } = await generateSave('perfect');
const browser = await chromium.launch({ args: ['--no-sandbox'] });
const errors = [];
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
await ctx.addInitScript((raw) => localStorage.setItem('himorie.hoso.v1', raw), JSON.stringify(save));
const page = await ctx.newPage();
page.on('console', (m) => { if (m.type() === 'error') errors.push('CONSOLE: ' + m.text()); });
page.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message));
const shot = async (n) => { await page.waitForTimeout(420); await page.screenshot({ path: `${OUT}/${n}.png` }); };

await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
await page.getByRole('button', { name: /Tiếp tục|Bắt đầu điều tra/i }).first().click();
await enterCase(page);
await page.waitForTimeout(700);
await page.locator('button.tab', { hasText: 'Vật chứng' }).first().click();
await page.waitForTimeout(400);
await shot('ev-10-list-full');

const pick = { 'vat-the': 'r02', 'giay-to': 'r08', 'hinh-anh': 'r04', 'loi-khai': 't_hieu_1', 'ky-thuat-so': 's05', 'phap-y': 'f01' };
for (const [form, id] of Object.entries(pick)) {
  await page.locator(`[data-type="${form}"]`).click();
  await page.waitForTimeout(200);
  const row = page.locator(`[data-clue-row="${id}"]`);
  if (!(await row.count())) { console.log('MISSING row', id); continue; }
  await row.first().click();
  await page.waitForTimeout(500);
  await shot(`ev-11-${form}`);
  console.log('shot', form, id);
}
console.log('unseen', await page.locator('[data-unseen]').count(), 'ERRORS', errors.length ? errors.slice(0, 3) : 'none');
await browser.close();
