import { chromium } from 'playwright-core';
import { enterCase } from './helpers.mjs';

const errors = [];
const browser = await chromium.launch({ args: ['--no-sandbox'] });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 950 } });
const page = await ctx.newPage();
page.on('console', (m) => { if (m.type() === 'error') errors.push('CONSOLE: ' + m.text()); });
page.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message));
const shot = async (n) => { await page.waitForTimeout(400); await page.screenshot({ path: `/tmp/shots/${n}.png` }); };
const tab = (name) => page.locator('button.tab', { hasText: name }).first();

await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
await shot('01-landing');
await page.getByRole('button', { name: /Bắt đầu điều tra/i }).first().click(); await enterCase(page);
await page.waitForTimeout(600);
await shot('02-overview');

// collect all in each unlocked scene
{
  const { collectScene } = await import('./helpers.mjs');
  for (const id of ['phong04', 'baixe', 'studio']) {
    await collectScene(page, id);
    await shot(`03-scene-${id}`);
  }
}

// open a hotspot modal
await tab('Hiện trường').click();
await page.waitForTimeout(200);
await page.locator('button[data-scene="phong04"]').click();
await page.waitForTimeout(200);
await page.locator('button[aria-label="Đồng hồ để bàn"]').click();
await page.waitForTimeout(700);
await shot('04-hotspot-modal');
await page.getByRole('button', { name: /Đóng/i }).first().click().catch(() => {});
await page.keyboard.press('Escape');

for (const [i, name] of ['Tổng quan','Nhân vật','Tài liệu','Bảng ghim','Dòng thời gian','Phân tích','Nhật ký','Vật chứng'].entries()) {
  await tab(name).click();
  await page.waitForTimeout(400);
  await shot(`05-tab-${i}-${name}`);
}

// interrogation: list -> Cúc
await tab('Nhân vật').click();
await page.waitForTimeout(200);
await page.locator('button', { hasText: 'Thẩm vấn' }).first().click();
await page.waitForTimeout(400);
await page.getByRole('button', { name: /Danh sách/i }).click();
await page.waitForTimeout(300);
await shot('06-interrogation-list');
await page.locator('button', { hasText: 'Phạm Văn Cúc' }).first().click();
await page.waitForTimeout(500);
await shot('07-cuc');
const topics = page.locator('div.grid.gap-1\\.5 > button');
const tc = await topics.count();
for (let i = 0; i < tc; i++) { await topics.nth(i).click({ force: true }); await page.waitForTimeout(500); }
await shot('08-cuc-topics');

await page.getByRole('button', { name: /Đưa vật chứng/i }).first().click();
await page.waitForTimeout(400);
await shot('09-present-modal');
const ev = page.locator('div.grid.max-h-\\[54vh\\] button').first();
if (await ev.count()) { await ev.click(); await page.waitForTimeout(1500); }
await shot('10-present-result');

console.log('ERRORS:', errors.length ? JSON.stringify(errors, null, 1) : 'none');
await browser.close();
