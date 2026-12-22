// Kiểm thử lưu trữ / khôi phục tiến độ.
// Chạy: node test/persist.mjs   (cần dev server ở localhost:5173)
import { chromium } from 'playwright-core';
import { rmSync, mkdirSync } from 'node:fs';

const URL = 'http://localhost:5173/';
const KEY = 'himorie.hoso.v1';
const BAK = 'himorie.hoso.v1.bak';
const CORRUPT = 'himorie.hoso.v1.corrupt';
const FUTURE = 'himorie.hoso.v1.future';

let pass = 0;
let fail = 0;
const ok = (name, cond, extra = '') => {
  if (cond) {
    pass++;
    console.log(`  ✓ ${name}`);
  } else {
    fail++;
    console.log(`  ✗ ${name} ${extra}`);
  }
};
const sleep = (p, ms) => p.waitForTimeout(ms);

const read = (page, key = KEY) =>
  page.evaluate((k) => {
    const raw = localStorage.getItem(k);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return raw;
    }
  }, key);

const prog = async (page) => (await read(page))?.cases?.['ho-so-001'] ?? null;

const tabBtn = (page, n) => page.locator('button.tab', { hasText: n }).first();

async function boot(page, { fresh = false } = {}) {
  await page.goto(URL, { waitUntil: 'networkidle' });
  if (fresh) {
    await page.evaluate(() => localStorage.clear());
    await page.reload({ waitUntil: 'networkidle' });
  }
  await sleep(page, 300);
  const start = page.getByRole('button', { name: /Bắt đầu điều tra/i }).first();
  if (await start.count()) {
    await start.click();
    await sleep(page, 400);
  }
  // bàn điều tra → mở hồ sơ (đường vào duy nhất kể từ bản này)
  const openCaseBtn = page.locator('[data-open-case]').first();
  if (await openCaseBtn.count()) {
    await openCaseBtn.click({ force: true });
    await sleep(page, 700);
  }
}

async function collectScene(page, id) {
  const { collectScene } = await import('./helpers.mjs');
  const before = (await prog(page))?.clues.length ?? 0;
  await collectScene(page, id);
  const after = (await prog(page))?.clues.length ?? 0;
  return after - before;
}

async function reload(page) {
  await page.reload({ waitUntil: 'networkidle' });
  await sleep(page, 600);
}

/** Tải lại trang rồi vào lại bàn điều tra (sau reload app luôn về trang chủ). */
async function reloadAndResume(page) {
  await reload(page);
  await boot(page);
}

const browser = await chromium.launch({ args: ['--no-sandbox'] });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 950 } });
const page = await ctx.newPage();
const errs = [];
page.on('pageerror', (e) => errs.push(e.message));

// ═══ 1. Chơi → reload ═══════════════════════════════════════════
console.log('\n1. Chơi tới chương 2 → tải lại');
await boot(page, { fresh: true });
const n1 = await collectScene(page, 'phong04');
const n2 = await collectScene(page, 'baixe');
const beforeReload = await prog(page);
ok('thu thập được vật chứng hai hiện trường đầu', n1 + n2 >= 20, `(${n1}+${n2})`);

// chương 2 = vật chứng mở khoá theo cờ; kiểm tra bộ lọc chương 2 có dữ liệu
await tabBtn(page, 'Bảng ghim').click();
await sleep(page, 400);
await page.getByRole('button', { name: /^Chương 2$/ }).first().click().catch(() => {});
await sleep(page, 300);
const ch2Cards = await page.locator('[data-clue]').count();
ok('bảng ghim có thẻ thuộc chương 2', ch2Cards > 0, `(${ch2Cards})`);

await reloadAndResume(page);
const afterReload = await prog(page);
ok('vật chứng còn nguyên sau reload', afterReload.clues.length === beforeReload.clues.length,
  `${beforeReload.clues.length} → ${afterReload.clues.length}`);
ok('đúng từng mã vật chứng', JSON.stringify([...afterReload.clues].sort()) === JSON.stringify([...beforeReload.clues].sort()));
ok('cờ tiến trình còn nguyên', JSON.stringify([...afterReload.flags].sort()) === JSON.stringify([...beforeReload.flags].sort()),
  `${beforeReload.flags.length} → ${afterReload.flags.length}`);
ok('nhật ký điều tra còn nguyên', afterReload.journal.length === beforeReload.journal.length,
  `${beforeReload.journal.length} → ${afterReload.journal.length}`);

// ═══ 2. Thẩm vấn: chủ đề đã hỏi + vật chứng đã đưa ══════════════
console.log('\n2. Mở khoá nhân vật / lời khai → tải lại');
await tabBtn(page, 'Nhân vật').click();
await sleep(page, 300);
await page.locator('div.panel', { hasText: 'Nguyễn Minh Nguyệt' }).locator('button', { hasText: 'Thẩm vấn' }).first().click();
await sleep(page, 700);
const topics = page.locator('[data-topic]');
const t0 = await topics.count();
for (let i = 0; i < Math.min(3, t0); i++) {
  const t = topics.nth(i);
  if (await t.isDisabled()) continue;
  await t.click();
  await sleep(page, 550);
}
await page.getByRole('button', { name: /Đưa vật chứng/ }).first().click();
await sleep(page, 400);
const firstPresent = page.locator('[data-present]').first();
if (await firstPresent.count()) {
  await firstPresent.click();
  await sleep(page, 700);
}
const beforeI = await prog(page);
ok('đã hỏi được chủ đề', beforeI.askedTopics.length > 0, `(${beforeI.askedTopics.length})`);
ok('đã đưa vật chứng', beforeI.presented.length > 0, `(${beforeI.presented.length})`);

await reloadAndResume(page);
const afterI = await prog(page);
ok('chủ đề đã hỏi còn nguyên', JSON.stringify(afterI.askedTopics.sort()) === JSON.stringify(beforeI.askedTopics.sort()),
  `${beforeI.askedTopics.length} → ${afterI.askedTopics.length}`);
ok('vật chứng đã đưa còn nguyên', JSON.stringify(afterI.presented.sort()) === JSON.stringify(beforeI.presented.sort()));
ok('nhân vật đã thẩm vấn còn nguyên', afterI.interrogated.includes('nguyet'));
ok('lời khai mở khoá (cờ) còn nguyên', afterI.flags.length >= beforeI.flags.length);

// ═══ 3. Gợi ý ═══════════════════════════════════════════════════
console.log('\n3. Dùng gợi ý → tải lại');
await tabBtn(page, 'Hồ sơ').click().catch(() => {});
await sleep(page, 300);
for (let i = 0; i < 2; i++) {
  const h = page.getByRole('button', { name: /^Gợi ý$/ }).first();
  if (!(await h.count())) break;
  await h.click();
  await sleep(page, 400);
  await page.locator('button[aria-label="Đóng"]').first().click({ force: true }).catch(() => {});
  await sleep(page, 250);
}
const hintsBefore = (await prog(page))?.hintsUsed ?? -1;
ok('bộ đếm gợi ý tăng', hintsBefore === 2, `(${hintsBefore})`);
await reloadAndResume(page);
const hintsAfter = (await prog(page))?.hintsUsed ?? -1;
ok('số gợi ý chính xác sau reload', hintsAfter === hintsBefore, `${hintsBefore} → ${hintsAfter}`);

// ═══ 4. Cập nhật liên tục ═══════════════════════════════════════
console.log('\n4. Nhiều cập nhật liên tiếp rồi tải lại ngay');
await tabBtn(page, 'Nhân vật').click();
await sleep(page, 250);
await page.locator('div.panel', { hasText: 'Nguyễn Minh Nguyệt' }).locator('button', { hasText: 'Thẩm vấn lại' }).first().click()
  .catch(async () => {
    await page.locator('div.panel', { hasText: 'Nguyễn Minh Nguyệt' }).locator('button', { hasText: 'Thẩm vấn' }).first().click();
  });
await sleep(page, 700);
const rapid = page.locator('[data-topic]');
const rn = await rapid.count();
for (let i = 0; i < rn; i++) {
  const t = rapid.nth(i);
  if (await t.isDisabled()) continue;
  await t.click({ timeout: 1500 }).catch(() => {});
  await sleep(page, 120);
}
const beforeRapid = (await prog(page)).askedTopics.length;
await sleep(page, 400);
await reload(page);
const afterRapid = (await prog(page)).askedTopics.length;
ok('không mất chủ đề khi cập nhật dồn dập', afterRapid === beforeRapid, `${beforeRapid} → ${afterRapid}`);
const bakExists = !!(await read(page, BAK));
ok('có bản sao lưu một bước', bakExists);

// ═══ 4b. Hai tab mở cùng lúc ═══════════════════════════════════
console.log('\n4b. Hai tab mở cùng lúc — không ghi đè chéo');
const pB = await ctx.newPage();
await pB.goto(URL, { waitUntil: 'networkidle' });
await sleep(pB, 500);
await pB.getByRole('button', { name: /Bắt đầu điều tra/i }).first().click();
await sleep(pB, 400);
await pB.getByRole('button', { name: /Tiếp tục điều tra/i }).first().click();
await sleep(pB, 600);

await boot(page);
const cluesBeforeTab = (await prog(page)).clues.length;
await collectScene(page, 'studio');
const cluesAfterA = (await prog(page)).clues.length;
await sleep(page, 700); // để tab B nhận sự kiện storage

const hintB = pB.getByRole('button', { name: /^Gợi ý$/ }).first();
if (await hintB.count()) {
  await hintB.click();
  await sleep(pB, 500);
  await pB.locator('button[aria-label="Đóng"]').first().click({ force: true }).catch(() => {});
  await sleep(pB, 400);
}
const merged = await prog(page);
ok('tab B nhận thay đổi của tab A', merged.clues.length >= cluesAfterA,
  `${cluesBeforeTab} → ${cluesAfterA} → ${merged.clues.length}`);
ok('ghi từ tab B không nuốt mất dữ liệu tab A', merged.clues.length >= cluesAfterA);
await pB.close();

// ═══ 5. Đóng trình duyệt rồi mở lại ════════════════════════════
console.log('\n5. Thoát trình duyệt → mở lại (profile thật trên đĩa)');
const dir = '/tmp/himorie-profile';
rmSync(dir, { recursive: true, force: true });
mkdirSync(dir, { recursive: true });
{
  const c1 = await chromium.launchPersistentContext(dir, { args: ['--no-sandbox'], viewport: { width: 1440, height: 950 } });
  const p1 = c1.pages()[0] ?? (await c1.newPage());
  await boot(p1, { fresh: true });
  await collectScene(p1, 'phong04');
  const snap = await prog(p1);
  await c1.close();
  ok('phiên 1 đã lưu dữ liệu', (snap?.clues.length ?? 0) > 0, `(${snap?.clues.length})`);

  const c2 = await chromium.launchPersistentContext(dir, { args: ['--no-sandbox'], viewport: { width: 1440, height: 950 } });
  const p2 = c2.pages()[0] ?? (await c2.newPage());
  await p2.goto(URL, { waitUntil: 'networkidle' });
  await sleep(p2, 700);
  const again = await prog(p2);
  ok('mở lại trình duyệt vẫn còn vật chứng', (again?.clues.length ?? 0) === (snap?.clues.length ?? -1),
    `${snap?.clues.length} → ${again?.clues.length}`);
  await c2.close();
}

// ═══ 6. Xoá dữ liệu không đụng app khác ════════════════════════
console.log('\n6. Xoá dữ liệu chỉ đụng khoá của Himorie');
await page.evaluate(() => {
  localStorage.setItem('other.app.settings', '{"keep":true}');
});
await boot(page);
await page.goto(URL, { waitUntil: 'networkidle' });
await page.getByRole('button', { name: 'Hướng dẫn' }).first().click();
await sleep(page, 500);
await page.locator('[data-wipe]').click();
await sleep(page, 400);
await page.locator('[data-wipe-confirm]').click();
await sleep(page, 400);
const leftOver = await page.evaluate((k) => ({
  primary: localStorage.getItem(k),
  bakey: localStorage.getItem(k + '.bak'),
  other: localStorage.getItem('other.app.settings'),
}), KEY);
const wipedSave = leftOver.primary ? JSON.parse(leftOver.primary) : null;
ok('tiến độ đã bị xoá sạch', !wipedSave || Object.keys(wipedSave.cases ?? {}).length === 0,
  String(leftOver.primary && leftOver.primary.slice(0, 60)));
ok('bản sao lưu cũng bị xoá', leftOver.bakey === null);
ok('dữ liệu ứng dụng khác còn nguyên', leftOver.other === '{"keep":true}');
await reload(page);
const afterWipe = await prog(page);
ok('sau khi xoá, ván mới bắt đầu sạch', afterWipe === null || afterWipe.clues.length === 0);

// ═══ 7. JSON hỏng ══════════════════════════════════════════════
console.log('\n7. Dữ liệu hỏng / phiên bản lạ');
await page.evaluate((k) => localStorage.setItem(k, '{"version":1,"cases":{'), KEY);
await page.reload({ waitUntil: 'networkidle' });
await sleep(page, 600);
const aliveAfterCorrupt = await page.getByRole('button', { name: /Bắt đầu điều tra/i }).first().count();
ok('ứng dụng vẫn khởi động với JSON hỏng', aliveAfterCorrupt > 0);
const corruptKept = await page.evaluate((k) => localStorage.getItem(k), CORRUPT);
ok('bản hỏng được giữ lại để kiểm tra', !!corruptKept && corruptKept.includes('"cases"'));

await page.evaluate((k) => localStorage.setItem(k, JSON.stringify({ version: 99, cases: { 'ho-so-001': { clues: ['r01'] } } })), KEY);
await page.reload({ waitUntil: 'networkidle' });
await sleep(page, 600);
const futureKept = await page.evaluate((k) => localStorage.getItem(k), FUTURE);
ok('save của bản mới hơn được cất riêng, không xoá mất', !!futureKept && futureKept.includes('"version":99'));

// ═══ 8. Fallback khi localStorage bị chặn ══════════════════════
console.log('\n8. localStorage bị chặn');
const ctx2 = await browser.newContext({ viewport: { width: 1200, height: 900 } });
const p3 = await ctx2.newPage();
const errs3 = [];
p3.on('pageerror', (e) => errs3.push(e.message));
await p3.addInitScript(() => {
  const deny = () => {
    throw new DOMException('denied', 'SecurityError');
  };
  Object.defineProperty(window, 'localStorage', {
    configurable: true,
    get: () => ({ getItem: deny, setItem: deny, removeItem: deny, clear: deny, key: deny, get length() { return 0; } }),
  });
});
await p3.goto(URL, { waitUntil: 'networkidle' });
await sleep(p3, 600);
await p3.getByRole('button', { name: /Bắt đầu điều tra/i }).first().click();
await sleep(p3, 700);
// bàn điều tra vẫn phải mở được dù không lưu được gì
const deskAlive = await p3.locator('[data-open-case]').count();
await p3.locator('[data-open-case]').first().click({ force: true });
await sleep(p3, 700);
const gameAlive = (await p3.locator('button.tab').count()) > 0 && deskAlive > 0 ? 1 : 0;
ok('game vẫn chạy khi không truy cập được localStorage', gameAlive > 0 && errs3.length === 0, errs3[0] ?? '');
await ctx2.close();

await browser.close();

console.log('\n── KẾT QUẢ ──');
console.log(`PASS ${pass} / FAIL ${fail}`);
console.log('ERRORS', errs.length ? errs.slice(0, 3) : 'none');
process.exit(fail === 0 ? 0 : 1);
