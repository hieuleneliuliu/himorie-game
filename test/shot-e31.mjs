/**
 * Bộ ảnh kiểm thử Phase E3.1 — ghi vào test/shots/phase-e3-1-after/
 * Mọi ảnh ở đây là ảnh chụp màn hình thật của bản build đang chạy.
 */
import { chromium } from 'playwright-core';
import { generateSave } from './seed-save.mjs';
import { enterCase, sleep } from './helpers.mjs';

const OUT = 'test/shots/phase-e3-1-after';
const { save } = await generateSave('perfect');
const browser = await chromium.launch({ args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });

// ── desktop ────────────────────────────────────────────────────────
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
await ctx.addInitScript((raw) => localStorage.setItem('himorie.hoso.v1', raw), JSON.stringify(save));
const page = await ctx.newPage();
const errs = [];
page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
page.on('pageerror', (e) => errs.push('PAGEERROR ' + e.message));
const shot = async (n) => { await sleep(page, 550); await page.screenshot({ path: `${OUT}/${n}.png` }); };

// 01 — landing + không gian âm thanh (bật tiếng, đang phát bản phối landing)
await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
await shot('01-landing-soundscape');

// 02 — phòng nghe: bản phối từng không gian + từng lớp
await page.locator('button', { hasText: /^Hướng dẫn$/ }).first().click();
await sleep(page, 700);
const bench = page.locator('[data-audio-bench]');
await bench.scrollIntoViewIfNeeded();
await page.locator('[data-audio-zone="landing"]').click();
await shot('02-landing-audio-preview');

// 03 — toàn cảnh hiện trường (ngõ 17 / landing hero dùng ảnh ngõ, còn đây là panorama sân sau)
await page.locator('button', { hasText: /^Bàn điều tra$/ }).first().click().catch(async () => {
  await page.getByRole('button', { name: /Quay lại/i }).first().click();
});
await sleep(page, 700);
await enterCase(page);
await page.locator('button.tab', { hasText: 'Hiện trường' }).first().click();
await sleep(page, 400);
await page.locator('button[data-scene="baixe"]').first().click();
await shot('03-yard-panorama');

// 04 — phòng 04 toàn cảnh
await page.locator('button[data-scene="phong04"]').first().click();
await shot('04-room04-panorama');

// 05–08 — bốn góc cận cảnh
for (const [id, name] of [['door', '05-room04-door-closeup'], ['tea', '06-room04-tea-table'], ['tape', '07-room04-cassette'], ['wall', '08-room04-five-photo']]) {
  await page.locator(`[data-angle="${id}"]`).click();
  await shot(name);
}

// 09 — inspector sổ tay Hiếu (s05) trong Vật chứng
await page.locator('button.tab', { hasText: 'Vật chứng' }).first().click();
await sleep(page, 500);
await page.locator('[data-clue-row="s05"]').first().click();
await shot('09-inspector-so-tay-hieu');

// 10 — inspector nắp hầm (y01)
await page.locator('[data-clue-row="y01"]').first().click();
await shot('10-inspector-nap-ham');

// 11 — màn vật chứng tổng thể
await shot('11-evidence-screen');

// 12 — màn hình hội đồng/hiện trường ở desktop cho đối chiếu (không bắt buộc nhưng có ích)
console.log('desktop errors', errs.length ? errs.slice(0, 4) : 'none');
await ctx.close();

// ── mobile ─────────────────────────────────────────────────────────
const m = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
await m.addInitScript((raw) => localStorage.setItem('himorie.hoso.v1', raw), JSON.stringify(save));
const mp = await m.newPage();
mp.on('pageerror', (e) => errs.push('MOBILE PAGEERROR ' + e.message));
await mp.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
await sleep(mp, 500);
await mp.getByRole('button', { name: /Tiếp tục|Bắt đầu điều tra/i }).first().click();
await enterCase(mp);
await mp.locator('button.tab', { hasText: 'Hiện trường' }).first().click();
await sleep(mp, 400);
await mp.locator('button[data-scene="phong04"]').first().click();
await sleep(mp, 500);
await mp.locator('[data-angle="tea"]').click();
await sleep(mp, 600);
const hs = mp.locator('[data-hotspot="r02"]').first();
if (await hs.count()) await hs.click({ force: true });
await sleep(mp, 800);
await mp.screenshot({ path: `${OUT}/12-mobile-inspector.png` });
const overflow = await mp.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
console.log('mobile overflow px', overflow);
console.log('all errors', errs.length ? errs.slice(0, 5) : 'none');
await browser.close();
