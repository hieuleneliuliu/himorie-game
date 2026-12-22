/**
 * Kiểm thử hành vi âm thanh Phase E3.1 — chạy trên dev server (localhost:5173).
 * Không kiểm tra "nghe hay không" (máy không có loa): kiểm tra đúng những gì
 * người chơi sẽ gặp — im trước thao tác, đúng lớp theo không gian, nhả lớp khi
 * rời đi, tab ẩn thì im, phòng nghe không chồng bản.
 */
import { chromium } from 'playwright-core';
import { generateSave } from './seed-save.mjs';
import { enterCase, sleep } from './helpers.mjs';

let pass = 0, fail = 0;
const ok = (c, m, extra = '') => { if (c) { pass++; console.log('  ✓', m, extra); } else { fail++; console.log('  ✗', m, extra); } };

const { save } = await generateSave('perfect');
const browser = await chromium.launch({ args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
await ctx.addInitScript((raw) => localStorage.setItem('himorie.hoso.v1', raw), JSON.stringify(save));
const page = await ctx.newPage();
const reqs = [];
page.on('request', (r) => { if (/\/audio\//.test(r.url())) reqs.push(r.url().replace(/.*\/audio\//, '')); });
const probe = () => page.evaluate(() => window.__audioProbe());
const errs = [];
page.on('pageerror', (e) => errs.push(e.message));

console.log('01 tự phát trước thao tác');
await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
await sleep(page, 1500);
const st0 = await probe();
ok(st0.layers === 0 && (st0.ctx === 'none' || st0.ctx === 'suspended'),
  'chưa có lớp nào phát trước khi người chơi bấm', JSON.stringify({ layers: st0.layers, ctx: st0.ctx }));
ok((await probe()).muted === true, 'trạng thái mặc định là tắt tiếng');

console.log('02 bật tiếng ở bàn trộn');
await page.locator('button', { hasText: /^Hướng dẫn$/ }).first().click();
await sleep(page, 600);
await page.locator('[data-sound-toggle]').first().click();
await sleep(page, 2500);
let st = await probe();
ok(reqs.length >= 2, 'sau thao tác mới tải file âm thanh', reqs.slice(0, 6).join(','));
ok(st.muted === false && st.ctx !== 'none', 'audio context chạy sau thao tác', JSON.stringify({ ctx: st.ctx, muted: st.muted }));
ok(typeof st.masterGain === 'number' && st.masterGain > 0.5, 'bus master mở', String(st.masterGain));

console.log('03 nghe thử một bản phối: nhiều lớp, không chỉ mưa');
await page.locator('[data-audio-bench]').scrollIntoViewIfNeeded();
await page.locator('[data-audio-zone="landing"]').click();
await sleep(page, 3000);
st = await probe();
ok(st.zone === 'landing', 'đang ở bản phối landing', st.zone);
ok(st.layers >= 4, 'landing có ≥4 lớp đang chạy', String(st.layers));
const landingStems = [...new Set(reqs)];
ok(landingStems.some((r) => r.includes('music/theme-main')), 'landing có nhạc, không chỉ mưa');
ok(landingStems.some((r) => r.includes('ambience/city-far')) && landingStems.some((r) => r.includes('ambience/alley-air')),
  'landing có lớp thành phố xa + gió ngõ');

console.log('04 phòng 04 khác landing (mưa bị chặn, room tone)');
reqs.length = 0;
await page.locator('button', { hasText: /^Bàn điều tra$/ }).first().click();
await sleep(page, 500);
await enterCase(page);
await page.locator('button.tab', { hasText: 'Hiện trường' }).first().click();
await sleep(page, 400);
await page.locator('[data-scene="phong04"]').first().click();
await sleep(page, 3500);
st = await probe();
ok(st.zone === 'room04', 'vào phòng 04 → không gian room04', st.zone);
ok(reqs.some((r) => r.includes('rain-muffled')), 'tải lớp mưa-đã-bị-cửa-chặn', reqs.join(','));
ok(st.layers >= 3, 'phòng 04 có ≥3 lớp (mưa chặn + room tone + điện)', String(st.layers));
ok(!reqs.some((r) => r.includes('music/')), 'phòng hiện trường không có nhạc nền');
const nRoom = st.layers;

console.log('05 rời hiện trường: nhả lớp, không giữ media');
await page.locator('button.tab', { hasText: 'Vật chứng' }).first().click();
await sleep(page, 3000);
st = await probe();
ok(st.zone === 'desk', 'rời hiện trường về bàn điều tra', st.zone);
ok(st.layers <= 2, 'số lớp giảm còn ≤2', `${nRoom} → ${st.layers}`);

console.log('06 tab ẩn thì im, quay lại thì phát tiếp');
await page.evaluate(() => {
  Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
  Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' });
  document.dispatchEvent(new Event('visibilitychange'));
});
await sleep(page, 700);
st = await probe();
ok(st.masterGain !== null && st.masterGain < 0.02, 'tab ẩn → master về 0', String(st.masterGain));
await page.evaluate(() => {
  Object.defineProperty(document, 'hidden', { configurable: true, get: () => false });
  Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'visible' });
  document.dispatchEvent(new Event('visibilitychange'));
});
await sleep(page, 700);
st = await probe();
ok(st.masterGain > 0.5, 'quay lại tab → mở lại đúng mức', String(st.masterGain));

console.log('07 bus riêng: tắt nhạc / tắt không gian / tắt hết');
await page.locator('button', { hasText: /^Hướng dẫn$/ }).first().click();
await sleep(page, 600);
const musicBtn = page.locator('[data-bus-toggle="music"]').first();
await musicBtn.click();
await sleep(page, 900);
st = await probe();
ok(st.musicGain < 0.02, 'tắt bus nhạc → musicGain 0', JSON.stringify({ g: st.musicGain, on: st.musicOn, lvl: st.musicLevel }));
ok(st.ambGain > 0.1, 'bus không gian vẫn mở', String(st.ambGain));
await page.locator('[data-bus-toggle="ambience"]').first().click();
await sleep(page, 900);
st = await probe();
ok(st.ambGain < 0.02, 'tắt bus không gian → ambGain 0', String(st.ambGain));

console.log('08 nghe riêng từng lớp: không chồng bản');
await page.locator('button', { hasText: /^Hướng dẫn$/ }).first().click();
await sleep(page, 600);
await page.locator('[data-audio-bench]').scrollIntoViewIfNeeded();
await page.locator('[data-audio-stem="rain"]').click();
await sleep(page, 900);
let a = await probe();
await page.locator('[data-audio-stem="room-tone"]').click();
await sleep(page, 300);
let b = await probe();
ok(a.preview === true && b.preview === true, 'nghe riêng một lớp vẫn ở chế độ preview');
ok(b.zone === 'none' && b.layers === 0, 'preview dừng bản phối nền trước khi phát', JSON.stringify({ zone: b.zone, layers: b.layers }));
await page.locator('[data-audio-stop]').click();
await sleep(page, 600);
st = await probe();
ok(st.preview === false, 'nút dừng tắt preview');

console.log('09 thiết lập lưu vào save và có migrate');
const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('himorie.hoso.v1')).settings);
ok(typeof saved.music === 'number' && typeof saved.musicOn === 'boolean' && typeof saved.ambienceOn === 'boolean',
  'save có music/musicOn/ambienceOn', JSON.stringify(saved));
await page.evaluate(() => {
  const raw = JSON.parse(localStorage.getItem('himorie.hoso.v1'));
  raw.settings = { sound: true, typewriter: true, volume: 0.8, ambience: 0.55, sfx: 0.7 }; // save kiểu E3
  localStorage.setItem('himorie.hoso.v1', JSON.stringify(raw));
});
await page.reload({ waitUntil: 'networkidle' });
await sleep(page, 1200);
const migrated = await page.evaluate(() => window.__audioProbe());
ok(migrated.musicLevel > 0.1 && migrated.musicOn === true, 'save cũ không có bus nhạc → nhận mặc định (không về 0)', JSON.stringify({ m: migrated.musicLevel, on: migrated.musicOn }));

console.log('10 hiệu ứng theo hành động: không dùng chung một tiếng cho mọi nút');
await page.locator('button', { hasText: /^Hướng dẫn$/ }).first().click();
await sleep(page, 700);
await page.locator('[data-audio-bench]').scrollIntoViewIfNeeded();
const cues = await page.locator('[data-audio-sfx]').evaluateAll((els) => els.map((e) => e.getAttribute('data-audio-sfx')));
ok(cues.length >= 12, 'có ≥12 hiệu ứng riêng', String(cues.length));
ok(new Set(cues).size === cues.length, 'không trùng tên hiệu ứng');

console.log('lỗi runtime:', errs.length ? errs : 'không');
console.log(`\nPASS ${pass} / FAIL ${fail}`);
await browser.close();
process.exit(fail ? 1 : 0);
