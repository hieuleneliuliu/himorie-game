import { chromium } from 'playwright-core';
import { generateSave } from './seed-save.mjs';
const OUT = 'test/shots/base';
import { mkdirSync } from 'node:fs';
mkdirSync(OUT, { recursive: true });
const { save } = await generateSave('mid', { playerName: 'lam.tran' });
const b = await chromium.launch({ args: ['--no-sandbox'] });
const ctx = await b.newContext({ viewport: { width: 1440, height: 950 } });
const p = await ctx.newPage();
const errs = []; p.on('pageerror', e => errs.push(e.message));
const shot = async (n) => { await p.waitForTimeout(600); await p.screenshot({ path: `${OUT}/${n}.png` }); };
const tab = async (t) => { await p.locator('button.tab', { hasText: t }).first().click(); await p.waitForTimeout(500); };

await p.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
await p.evaluate(() => localStorage.clear());
await p.reload({ waitUntil: 'networkidle' });
await shot('01-landing');

// vào hồ sơ với save đầy đủ để thấy dữ liệu dày
await p.addInitScript((raw) => localStorage.setItem('himorie.hoso.v1', raw), JSON.stringify(save));
await p.reload({ waitUntil: 'networkidle' });
await p.waitForTimeout(500);
await p.getByRole('button', { name: /Bắt đầu điều tra/i }).first().click();
await shot('02-desk');
await p.locator('[data-open-case]').first().click({ force: true });
await p.waitForTimeout(700);
await shot('03-caseroom');
await tab('Nhân vật'); await shot('04-people');
await p.locator('div.panel', { hasText: 'Nguyễn Minh Nguyệt' }).locator('button', { hasText: /^Hồ sơ$/ }).first().click();
await shot('05-person'); await p.keyboard.press('Escape'); await p.waitForTimeout(400);
await tab('Hiện trường'); await shot('06-scene');
await p.locator('button', { hasText: 'Thẩm vấn' }).first().click().catch(async () => {
  await tab('Nhân vật');
  await p.locator('div.panel', { hasText: 'Nguyễn Minh Nguyệt' }).locator('button', { hasText: /Thẩm vấn/ }).first().click();
});
await p.waitForTimeout(900); await shot('07-interro');
await p.locator('button', { hasText: /Về hồ sơ/ }).first().click().catch(()=>{});
await p.waitForTimeout(500);
await tab('Vật chứng'); await shot('08-evidence');
await tab('Bảng ghim'); await shot('09-board');
await tab('Dòng thời gian'); await shot('10-timeline');
await tab('Tài liệu'); await shot('11-docs');
await tab('Phân tích'); await shot('12-analysis');
await p.locator('button', { hasText: /Trình kết luận/ }).first().click().catch(()=>{});
await p.waitForTimeout(800); await shot('13-conclusion');
await p.keyboard.press('Escape'); await p.waitForTimeout(400);
await tab('Nhật ký'); await shot('14-journal');
console.log('errors', errs.length ? errs.slice(0,3) : 'none');
await b.close();
