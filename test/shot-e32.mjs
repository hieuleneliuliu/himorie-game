/**
 * Bộ ảnh kiểm thử Phase E3.2 → test/shots/phase-e3-2-after/
 * Ảnh chụp màn hình thật của bản đang chạy (dev server), đúng danh sách yêu cầu.
 */
import { chromium } from 'playwright-core';
import { generateSave } from './seed-save.mjs';
import { enterCase, sleep } from './helpers.mjs';

const OUT = 'test/shots/phase-e3-2-after';
const { save } = await generateSave('perfect');
const browser = await chromium.launch({ args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
const errs = [];

const openEvidence = async (page) => {
  await page.locator('button.tab', { hasText: 'Vật chứng' }).first().click();
  await sleep(page, 500);
};

// ── desktop 1440×900 ───────────────────────────────────────────────
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
await ctx.addInitScript((raw) => localStorage.setItem('himorie.hoso.v1', raw), JSON.stringify(save));
const page = await ctx.newPage();
page.on('pageerror', (e) => errs.push('PAGEERROR ' + e.message));
page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
const shot = async (n) => { await sleep(page, 450); await page.screenshot({ path: `${OUT}/${n}.png` }); };

await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
await page.getByRole('button', { name: /Tiếp tục|Bắt đầu điều tra/i }).first().click();
await enterCase(page);
await openEvidence(page);

// 01 — danh mục đầy đủ 8 vật chứng then chốt (cuộn trong danh sách tới từng nhóm)
await shot('01-evidence-index-top');
const scrollListTo = async (id, name) => {
  await page.locator(`[data-clue-row="${id}"]`).first().evaluate((el) => {
    const list = document.querySelector('[data-evidence-list]');
    if (!list) return;
    const r = el.getBoundingClientRect();
    const lr = list.getBoundingClientRect();
    list.scrollTop += r.top - lr.top - 60;
  });
  await shot(name);
};
await scrollListTo('m01', '01b-index-nhamo-m01-m06-m08');
await scrollListTo('y08', '01c-index-yard-y08-y01');
await scrollListTo('f01', '01d-index-lab-f01');

// 02–06 — inspector của 5 vật chứng mới
for (const [id, name] of [
  ['m01', '02-inspector-m01'],
  ['m08', '03-inspector-m08'],
  ['m06', '04-inspector-m06'],
  ['y08', '05-inspector-y08'],
  ['f01', '06-inspector-f01'],
]) {
  await page.locator(`[data-clue-row="${id}"]`).first().click();
  await shot(name);
}

// 07 — một vật chứng đã có ảnh từ E3.1 (ảnh phóng to + zoom)
await page.locator('[data-clue-row="r02"]').first().click();
await sleep(page, 400);
await shot('07-inspector-r02-e31');
await page.locator('.surface-paper [title="Phóng to ảnh hiện vật"]').first().click().catch(() => {});
await sleep(page, 500);
await page.locator('[data-zoom="1.8"]').first().click().catch(() => {});
await shot('07b-inspector-r02-zoom');
await page.keyboard.press('Escape');
await sleep(page, 400);

// 08 — góc cận cảnh bãi giữ xe
await page.locator('button.tab', { hasText: 'Hiện trường' }).first().click();
await sleep(page, 400);
await page.locator('[data-scene="baixe"]').first().click();
await sleep(page, 600);
await page.locator('[data-angle="corner"]').click();
await shot('08-yard-corner-angle');

// 09 — hotspot trên ảnh bãi giữ xe (mở inspector y08 tại chỗ)
const y08 = page.locator('[data-hotspot="y08"]').first();
if (await y08.count()) await y08.click({ force: true });
await shot('09-yard-corner-hotspot');

// 10 — desktop 1366×768: cùng màn hình, kiểm tràn ngang
const ctx2 = await browser.newContext({ viewport: { width: 1366, height: 768 } });
await ctx2.addInitScript((raw) => localStorage.setItem('himorie.hoso.v1', raw), JSON.stringify(save));
const p2 = await ctx2.newPage();
p2.on('pageerror', (e) => errs.push('PAGEERROR1366 ' + e.message));
await p2.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
await p2.getByRole('button', { name: /Tiếp tục|Bắt đầu điều tra/i }).first().click();
await enterCase(p2);
await p2.locator('button.tab', { hasText: 'Vật chứng' }).first().click();
await sleep(p2, 500);
await p2.locator('[data-clue-row="m01"]').first().click();
await sleep(p2, 500);
await p2.screenshot({ path: `${OUT}/10-desktop-1366-m01.png` });
const ov1 = await p2.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
console.log('overflow 1366:', ov1);
await ctx2.close();

// ── mobile 390×844 ────────────────────────────────────────────────
const m = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
await m.addInitScript((raw) => localStorage.setItem('himorie.hoso.v1', raw), JSON.stringify(save));
const mp = await m.newPage();
mp.on('pageerror', (e) => errs.push('MOBILE PAGEERROR ' + e.message));
await mp.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
await mp.getByRole('button', { name: /Tiếp tục|Bắt đầu điều tra/i }).first().click();
await enterCase(mp);
await mp.locator('button.tab', { hasText: 'Vật chứng' }).first().click();
await sleep(mp, 500);
await mp.locator('[data-clue-row="y08"]').first().click();
await sleep(mp, 700);
await mp.screenshot({ path: `${OUT}/11-mobile-inspector-y08.png` });
const ov2 = await mp.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
console.log('mobile overflow:', ov2);
await m.close();

console.log('errors:', errs.length ? errs.slice(0, 5) : 'none');
await browser.close();
