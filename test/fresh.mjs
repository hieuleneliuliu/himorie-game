// Kiểm toán NGƯỜI CHƠI MỚI: không seed save, không can thiệp localStorage,
// không mở khoá bằng cờ. Mục đích là ghi lại đúng những gì một người lần đầu
// mở hồ sơ nhìn thấy, để phát hiện: lộ lời giải sớm, chủ đề rỗng, tab thừa,
// nút không có tác dụng, và câu hỏi lặp lại y nguyên.
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
import { sleep, collectVisibleHotspots } from './helpers.mjs';

const OUT = 'test/shots';
mkdirSync(OUT, { recursive: true });

const b = await chromium.launch({ args: ['--no-sandbox'] });
const ctx = await b.newContext({ viewport: { width: 1440, height: 950 } });
const p = await ctx.newPage();
const errs = [];
p.on('pageerror', (e) => errs.push(e.message));
const notes = [];
const say = (s) => {
  notes.push(s);
  console.log(s);
};

await p.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
await p.evaluate(() => localStorage.clear());
await p.reload({ waitUntil: 'networkidle' });
await sleep(p, 600);

// ── 1. Màn mở đầu ────────────────────────────────────────────
const landingText = await p.locator('body').innerText();
say(
  `01 landing · có nút "Bắt đầu điều tra": ${/Bắt đầu điều tra/i.test(landingText)} · ` +
    `nhắc hồ sơ khác: ${/HS-00[2-9]|hồ sơ 00[2-9]/i.test(landingText)} · xếp hạng: ${/xếp hạng|leaderboard/i.test(landingText)}`,
);
await p.screenshot({ path: `${OUT}/fresh-01-landing.png` });

await p.getByRole('button', { name: /Chế độ khách/i }).first().click();
await sleep(p, 350);
await p.locator('input[placeholder]').first().fill('Điều tra viên thử');
await p.locator('input[placeholder]').first().press('Enter');
await sleep(p, 300);
await p.locator('div', { hasText: 'Tên điều tra viên' }).locator('button', { hasText: 'Lưu' }).first().click();
await sleep(p, 300);
await p.getByRole('button', { name: /Bắt đầu điều tra/i }).first().click();
await sleep(p, 700);

// ── 2. Bàn điều tra ──────────────────────────────────────────
const dash = await p.locator('body').innerText();
say(
  `02 bàn điều tra · nhãn hồ sơ: ${/HS-001/.test(dash)} · ` +
    `có menu chọn hồ sơ: ${/chọn hồ sơ|hồ sơ khác/i.test(dash)} · ` +
    `điểm: ${/\d+\s*$/.test(dash) ? 'có' : 'không'}`,
);
await p.screenshot({ path: `${OUT}/fresh-02-desk.png` });

const openBtn = p.getByRole('button', { name: /Mở hồ sơ|Tiếp tục điều tra/i }).first();
say(`   nút mở hồ sơ: ${(await openBtn.count()) ? 'có' : 'KHÔNG'}`);
if (await openBtn.count()) await openBtn.click();
await sleep(p, 800);

// ── 3. Cấu trúc tab ──────────────────────────────────────────
const tabs = await p.locator('button.tab').evaluateAll((els) => els.map((e) => e.textContent.trim()));
say(`03 tab: ${tabs.join(' · ')}`);
await p.screenshot({ path: `${OUT}/fresh-03-overview.png` });

// ── 4. Hiện trường đầu tiên, khám một phần ───────────────────
await p.locator('button.tab', { hasText: 'Hiện trường' }).first().click();
await sleep(p, 400);
const sceneBtns = await p.locator('button[data-scene]').evaluateAll((els) =>
  els.map((e) => ({ id: e.getAttribute('data-scene'), text: e.innerText.replace(/\s+/g, ' ') })),
);
say('04 hiện trường mở đầu:');
for (const s of sceneBtns) say(`   ${s.id}: ${s.text}`);
const lockedIds = sceneBtns.filter((s) => /Chưa đủ căn cứ/.test(s.text)).map((s) => s.id);
say(`   đang phong toả: ${lockedIds.join(',') || '—'}`);
await p.locator('button[data-scene]').first().click();
await sleep(p, 500);
const spots = await p.locator('[data-hotspot]').evaluateAll((els) => els.map((e) => e.getAttribute('data-hotspot')));
say(`   vị trí trong hiện trường đầu: ${spots.length} (${spots.join(', ')})`);
await p.screenshot({ path: `${OUT}/fresh-04-scene.png` });

const partial = await collectVisibleHotspots(p, { limit: 3 });
say(`   thu thử 3 vị trí → nhận ${partial} vật chứng`);

// ── 5. Mở hồ sơ một vật chứng: kiểm tra lộ lời giải sớm ───────
const firstSpot = p.locator(`[data-hotspot="${spots[spots.length - 1]}"]`).first();
if (await firstSpot.count()) {
  await firstSpot.click({ force: true });
  await sleep(p, 300);
  const dlg = p.locator('div[role=dialog]').first();
  if (await dlg.count()) {
    const t = await dlg.innerText();
    say(
      `05 hộp vật chứng · có mục "Ý nghĩa/Liên quan": ${/Ý nghĩa|Liên quan|Liên kết/i.test(t)} · ` +
        `nhắc tên nghi phạm: ${/Nguyễn|Hiếu|Mơ|Vinh|Bảo|Cúc/.test(t) ? 'có' : 'không'}`,
    );
    await p.screenshot({ path: `${OUT}/fresh-05-clue.png` });
    await p.keyboard.press('Escape');
    await sleep(p, 200);
  }
}

// ── 6. Nhân vật & thẩm vấn: chủ đề khoá, hỏi lại ──────────────
await p.locator('button.tab', { hasText: 'Nhân vật' }).first().click();
await sleep(p, 400);
await p.screenshot({ path: `${OUT}/fresh-06-people.png` });
await p.locator('div.panel', { hasText: 'Nguyễn Minh Nguyệt' }).locator('button', { hasText: 'Thẩm vấn' }).first().click();
await sleep(p, 900);

const topicInfo = await p.locator('[data-topic]').evaluateAll((els) => ({
  total: els.length,
  locked: els.filter((e) => e.disabled).length,
}));
say(`07 thẩm vấn Nguyệt · chủ đề: ${topicInfo.total} · đang khoá: ${topicInfo.locked}`);

const t0 = p.locator('[data-topic]').first();
const id0 = await t0.getAttribute('data-topic');
const lineCount = () => p.locator('[data-line]').count();
await t0.click();
await sleep(p, 500);
const afterFirst = await lineCount();
await p.locator(`[data-topic="${id0}"]`).click();
await sleep(p, 500);
const afterRepeat = await lineCount();
const lastLine = await p.locator('[data-line]').last().innerText();
say(
  `08 hỏi lại ${id0} · số dòng ${afterFirst} → ${afterRepeat} (thêm ${afterRepeat - afterFirst}) · ` +
    `câu nhắc lại: "${lastLine.slice(0, 70).replace(/\s+/g, ' ')}"`,
);
await p.screenshot({ path: `${OUT}/fresh-07-interro.png` });

// trạng thái đã hỏi còn đúng sau khi tải lại trang
await p.reload({ waitUntil: 'networkidle' });
await sleep(p, 600);
await p.getByRole('button', { name: /Bắt đầu điều tra/i }).first().click();
await sleep(p, 500);
await p.getByRole('button', { name: /Tiếp tục điều tra|Mở hồ sơ/i }).first().click();
await sleep(p, 700);
await p.locator('button.tab', { hasText: 'Nhân vật' }).first().click();
await sleep(p, 300);
await p.locator('div.panel', { hasText: 'Nguyễn Minh Nguyệt' }).locator('button', { hasText: 'Thẩm vấn' }).first().click();
await sleep(p, 900);
const checkedAfterReload = await p.locator('[data-topic]').evaluateAll((els) =>
  els.filter((e) => [...e.querySelectorAll('svg path')].some((p2) => (p2.getAttribute('d') || '').startsWith('m5 13 4 4'))).length,
);
say(`09 sau reload · chủ đề có dấu ✓ (đã hỏi đúng 1): ${checkedAfterReload}`);
const retryCount = await p.locator('[data-topic][data-retry]').count();
say(`10 chủ đề gợi ý "hỏi lại" khi chưa có căn cứ mới: ${retryCount} (kỳ vọng 0)`);

say(`lỗi runtime: ${errs.length ? errs.join(' | ') : 'không'}`);
await b.close();
