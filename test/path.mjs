import { chromium } from 'playwright-core';
import { collectScene, enterCase } from './helpers.mjs';
const browser = await chromium.launch({ args: ['--no-sandbox'] });
const page = await (await browser.newContext({ viewport: { width: 1440, height: 950 } })).newPage();
page.on('pageerror', e => console.log('PAGEERROR', e.message));
const sleep = ms => page.waitForTimeout(ms);
const tabBtn = (n) => page.locator('button.tab', { hasText: n }).first();
const flags = async () => (await page.evaluate(() => JSON.parse(localStorage.getItem('himorie.hoso.v1')))).cases['ho-so-001'];

await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
await page.evaluate(() => localStorage.clear());
await page.reload({ waitUntil: 'networkidle' });
await page.getByRole('button', { name: /Bắt đầu điều tra/i }).first().click(); await enterCase(page);
await sleep(500);
for (const id of ['phong04','baixe','studio']) await collectScene(page, id);

async function openSuspect(name) {
  await tabBtn('Nhân vật').click(); await sleep(200);
  await page.locator('div.panel', { hasText: name }).locator('button', { hasText: 'Thẩm vấn' }).first().click();
  await sleep(450);
}
async function back() { await page.locator('button', { hasText: 'Về hồ sơ' }).first().click(); await sleep(300); }
async function topic(label) {
  const t = page.locator('div.grid.gap-1\\.5 > button', { hasText: label }).first();
  console.log('  topic', label, 'enabled=', await t.isEnabled().catch(()=>'missing'));
  if (await t.isEnabled()) { await t.click(); await sleep(400); }
}
async function present(name) {
  await page.getByRole('button', { name: /Đưa vật chứng/i }).first().click(); await sleep(350);
  const item = page.locator('div[role="dialog"] div.grid.max-h-\\[54vh\\] button', { hasText: name }).first();
  console.log('  present', name, 'found=', await item.count());
  if (await item.count()) { await item.click(); await sleep(700); }
  else await page.locator('button[aria-label="Đóng"]').first().click({force:true});
}

await openSuspect('Nguyễn Minh Nguyệt');
await present('Camera tiệm vàng');
console.log('after camera:', (await flags()).flags.filter(f=>f.startsWith('nguyet')||f.startsWith('present')));
await topic('Về bài báo anh ấy đang viết');
console.log('nguyet-thay-mo:', (await flags()).flags.includes('nguyet-thay-mo'));
await back();

await openSuspect('Phạm Văn Cúc');
await topic('Chuyện cái hầm');
const f = await flags();
console.log('t_cuc_1 clue:', f.clues.includes('t_cuc_1'), '| t_cuc_2:', f.clues.includes('t_cuc_2'));
await back();

await openSuspect('Lê Quốc Bảo');
await present('Cúc thấy hai người');
console.log('bao-chia-khoa:', (await flags()).flags.includes('bao-chia-khoa'));
await back();

await tabBtn('Hiện trường').click(); await sleep(300);
await page.locator('button[data-scene="nhamo"]').click(); await sleep(400);
await page.screenshot({ path: '/tmp/shots/path-nhamo.png' });
const spots = await page.locator('[data-hotspot]').count();
console.log('nhamo hotspots hiện ra sau khi mở khoá:', spots);
await browser.close();
