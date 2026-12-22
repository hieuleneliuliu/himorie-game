import { chromium } from 'playwright-core';
import { enterCase } from './helpers.mjs';

const errors = [];
const browser = await chromium.launch({ args: ['--no-sandbox'] });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 950 } });
const page = await ctx.newPage();
page.on('console', (m) => { if (m.type() === 'error') errors.push('CONSOLE: ' + m.text()); });
page.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message));
const shot = async (n) => { await page.waitForTimeout(300); await page.screenshot({ path: `/tmp/shots/${n}.png` }); };

const sleep = (ms) => page.waitForTimeout(ms);

async function collectScene(id) {
  const { collectScene: real } = await import('./helpers.mjs');
  await real(page, id);
}

async function backToCase() {
  const b = page.locator('button, a', { hasText: 'Về hồ sơ' }).first();
  if (await b.count()) { await b.click().catch(() => {}); await sleep(400); }
  const b2 = page.locator('button', { hasText: 'Về hồ sơ' }).first();
  if (await b2.count()) { await b2.click().catch(() => {}); await sleep(400); }
}

async function goTab(name) { await backToCase(); await page.locator('button.tab', { hasText: name }).first().click(); await page.waitForTimeout(300); }

async function askAll(suspect) {
  await backToCase();
  await goTab('Nhân vật'); await sleep(200);
  await page.locator('button', { hasText: 'Thẩm vấn' }).first().click(); await sleep(300);
  const back = page.getByRole('button', { name: /Danh sách/i });
  if (await back.count()) { await back.click(); await sleep(250); }
  await page.locator('button', { hasText: suspect }).first().click(); await sleep(400);
  for (let pass = 0; pass < 3; pass++) {
    const topics = page.locator('div.grid.gap-1\\.5 > button:not([disabled])');
    const n = await topics.count();
    for (let i = 0; i < n; i++) {
      const t = topics.nth(i);
      if (await t.isEnabled().catch(() => false)) { await t.click({ force: true }); await sleep(160); }
    }
    await sleep(200);
  }
}

async function give(clueName) {
  await page.getByRole('button', { name: /Đưa vật chứng/i }).first().click(); await sleep(350);
  const item = page.locator('div.grid.max-h-\\[54vh\\] button', { hasText: clueName }).first();
  if (await item.count()) { await item.click(); await sleep(700); }
  else { await page.keyboard.press('Escape'); }
}

await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
await page.evaluate(() => localStorage.clear());
await page.reload({ waitUntil: 'networkidle' });
await page.getByRole('button', { name: /Bắt đầu điều tra/i }).first().click(); await enterCase(page);
await sleep(600);

for (const id of ['phong04', 'baixe', 'studio']) await collectScene(id);
await goTab('Vật chứng'); await sleep(300);
console.log('clues after 3 scenes:', (await page.locator('h2').first().textContent())?.replace(/\s+/g, ' ').trim() || '?');

// Nguyệt: present camera -> break -> ask all
await goTab('Nhân vật'); await sleep(200);
await page.locator('div.panel', { hasText: 'Nguyễn Minh Nguyệt' }).locator('button', { hasText: 'Thẩm vấn' }).first().click(); await sleep(500);
await give('Camera tiệm vàng');
await give('Hai tách trà');
for (let i = 0; i < 6; i++) {
  const t = page.locator('div.grid.gap-1\\.5 > button:not([disabled])').nth(i);
  if (await t.count()) { await t.click({ force: true }); await sleep(220); }
}
await shot('p1-nguyet');

// Cúc
await askAll('Phạm Văn Cúc');
await give('Nắp hầm bê tông');
await shot('p2-cuc');

// Bảo
await askAll('Lê Quốc Bảo');
await give('Cửa gỗ, then tự chốt');
await give('Lời khai: Cúc thấy hai người');
await shot('p3-bao');

// Check room unlocked
await goTab('Hiện trường'); await sleep(300);
const roomBtn = page.locator('button[data-scene="nhamo"]');
console.log('nhamo locked?', await roomBtn.locator('text=Chưa đủ căn cứ').count());
await roomBtn.click(); await sleep(400);
await shot('p4-nhamo');
{ const { collectVisibleHotspots } = await import('./helpers.mjs'); await collectVisibleHotspots(page); }
await shot('p5-nhamo-collected');

// Bà Mơ
await askAll('Lê Thị Mơ');
await give('Điện thoại cục gạch');
await give('Sổ tay theo dõi');
for (let i = 0; i < 6; i++) {
  const t = page.locator('div.grid.gap-1\\.5 > button:not([disabled])').nth(i);
  if (await t.count()) { await t.click({ force: true }); await sleep(250); }
}
await shot('p6-mo');

// Hiếu
await askAll('Đỗ Trung Hiếu');
await give('Máy xoá băng');
await give('Sổ tay của Hiếu');
await shot('p7-hieu');

// Vinh
await askAll('Trần Đức Vinh');
await give('Hợp đồng 480 triệu');
await give('Điện thoại thứ hai');
await shot('p8-vinh');

// forensics: run all available
await goTab('Phân tích'); await sleep(400);
const closeBtn = page.locator('button[aria-label="Đóng"]').first();
for (let round = 0; round < 10; round++) {
  const anyTask = page.locator('div.grid.lg\\:grid-cols-2 > div:first-child > div.space-y-2 > button').first();
  if (!(await anyTask.count())) break;
  await anyTask.click(); await sleep(450);
  const tapeBtn = page.getByRole('button', { name: /Đọc tại vị trí này/i });
  if (await tapeBtn.count()) {
    const bar = page.locator('div.cursor-crosshair');
    const box = await bar.boundingBox();
    await page.mouse.click(box.x + box.width * 0.35, box.y + box.height / 2);
    await sleep(200);
    await tapeBtn.click(); await sleep(900);
  } else {
    const addBtn = page.getByRole('button', { name: /^Đưa vào hồ sơ$/i });
    if (await addBtn.count()) {
      await addBtn.click(); await sleep(400);
    } else {
      const opts = page.locator('div[role="dialog"] div.space-y-2 > button');
      const n = await opts.count();
      let done = false;
      for (let k = 0; k < n && !done; k++) {
        await opts.nth(k).click(); await sleep(120);
        await page.getByRole('button', { name: /Xác nhận kết luận/i }).click(); await sleep(300);
        if (await page.locator('text=Đã đưa vào hồ sơ').count()) done = true;
      }
    }
  }
  await closeBtn.click({ force: true }); await sleep(350);
}
await shot('p9-forensics');

// contradictions
await goTab('Phân tích'); await sleep(300);

// conclusion
await goTab('Tổng quan'); await sleep(200);
await page.getByRole('button', { name: /Kết luận/i }).first().click(); await sleep(600);
await shot('p10-conclusion');
for (let q = 0; q < 8; q++) {
  // mỗi lựa chọn trả lời mang data-opt; chọn bừa để đi hết 8 câu
  const opts = page.locator('button[data-opt]');
  if (await opts.count()) { await opts.nth(Math.min(q % 3, (await opts.count()) - 1)).click(); await sleep(150); }
  if (q < 7) { await page.getByRole('button', { name: /^Tiếp$/i }).click(); await sleep(200); }
}
await page.getByRole('button', { name: /Trình kết luận/i }).click(); await sleep(400);
await page.getByRole('button', { name: /Tôi chắc chắn/i }).click(); await sleep(1200);
await shot('p11-resolution');

// scroll resolution
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight * 0.45));
await shot('p12-resolution-mid');
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight * 0.75));
await shot('p13-resolution-solution');

const store = await page.evaluate(() => JSON.parse(localStorage.getItem('himorie.hoso.v1')));
console.log('clues:', store.cases['ho-so-001'].clues.length, '/', 60);
console.log('flags:', store.cases['ho-so-001'].flags.length, 'forensics:', store.cases['ho-so-001'].forensicsDone.length);
console.log('score:', store.cases['ho-so-001'].conclusionScore, 'ending:', store.cases['ho-so-001'].endingId);
console.log('achievements:', store.achievements.join(','));
console.log('ERRORS:', errors.length ? JSON.stringify(errors, null, 1) : 'none');
await browser.close();
