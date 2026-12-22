/**
 * Kiểm tra bản deploy production thật trên Vercel (không phải dev server).
 * Mục đích: xác nhận URL sống trả đúng trang, đúng ảnh (.webp đúng MIME),
 * đúng audio (.ogg), font, và không có ảnh hỏng / request 404 nào.
 *
 *   node test/check-deploy.mjs https://himorie.vercel.app
 */
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
import { generateSave } from './seed-save.mjs';
import { enterCase, sleep, openScene } from './helpers.mjs';

const BASE = (process.argv[2] || 'https://himorie.vercel.app').replace(/\/$/, '');
const OUT = 'test/shots/deploy';
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({
  args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'],
});
const errs = [];
const failed = [];
const media = new Map(); // url -> {status, type}
const report = {};

const wire = (page, tag) => {
  page.on('pageerror', (e) => errs.push(`${tag} PAGEERROR ${e.message}`));
  page.on('console', (m) => {
    if (m.type() === 'error') errs.push(`${tag} CONSOLE ${m.text()}`);
  });
  page.on('requestfailed', (r) => failed.push(`${tag} ${r.url()} :: ${r.failure()?.errorText}`));
  page.on('response', async (r) => {
    const u = r.url();
    if (/\/(art|audio|portraits|fonts)\//.test(u)) {
      media.set(u, { status: r.status(), type: r.headers()['content-type'] || '' });
    }
  });
};

const paint = async (page) => {
  await page
    .evaluate(() =>
      Promise.all([...document.images].map((i) => (i.decode ? i.decode().catch(() => {}) : null))),
    )
    .catch(() => {});
  await sleep(page, 250);
};

const brokenImages = (page) =>
  page.evaluate(() =>
    [...document.images]
      .filter((i) => i.complete && i.naturalWidth === 0)
      .map((i) => i.currentSrc || i.src),
  );

// ── 1. khách mới: landing page, không có save ──────────────────────
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  wire(page, 'landing');
  const t0 = Date.now();
  const res = await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  report.landing = { status: res.status(), ms: Date.now() - t0 };
  await sleep(page, 600);
  await page.screenshot({ path: `${OUT}/01-landing.png` });
  const h = res.headers();
  report.landing.headers = {
    csp: h['content-security-policy'] || '',
    nosniff: h['x-content-type-options'] || '',
    frame: h['x-frame-options'] || '',
    referrer: h['referrer-policy'] || '',
    hsts: h['strict-transport-security'] || '',
  };
  report.landing.title = await page.title();
  report.landing.bodyText = (await page.locator('body').innerText()).slice(0, 80).replace(/\n/g, ' | ');
  report.landing.brokenImages = await brokenImages(page);
  report.landing.cta = await page
    .getByRole('button', { name: /Tiếp tục|Bắt đầu điều tra/i })
    .first()
    .isVisible()
    .catch(() => false);
  await ctx.close();
}

// ── 2. người chơi đã có hồ sơ: hiện trường + vật chứng + audio ─────
{
  const { save } = await generateSave('perfect');
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await ctx.addInitScript((raw) => localStorage.setItem('himorie.hoso.v1', raw), JSON.stringify(save));
  const page = await ctx.newPage();
  wire(page, 'game');
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: /Tiếp tục|Bắt đầu điều tra/i }).first().click();
  await sleep(page, 900);
  await enterCase(page);
  await sleep(page, 500);

  // hiện trường bãi xe + góc cận cảnh (ảnh scene .webp)
  report.scene = { opened: await openScene(page, 'baixe') };
  await sleep(page, 900);
  await page.screenshot({ path: `${OUT}/02-scene-baixe.png` });
  report.scene.spotsBase = await page.locator('[data-hotspot]').count();
  const corner = page.locator('[data-angle="corner"]').first();
  report.scene.cornerBtn = await corner.count();
  if (await corner.count()) {
    await corner.click({ force: true });
    await sleep(page, 800);
    await page.screenshot({ path: `${OUT}/03-scene-baixe-corner.png` });
  }
  report.scene.spotsCorner = await page.locator('[data-hotspot]').count();
  const spot = page.locator('[data-hotspot]').first();
  if (await spot.count()) {
    const id = await spot.getAttribute('data-hotspot');
    await page.screenshot({ path: `${OUT}/03b-scene-hotspots.png` });
    await spot.click();
    await sleep(page, 700);
    // hồ sơ seed đã thu thập đủ 66 vật chứng → nút "Thu thập" không còn, panel hiện
    // nhãn "trong hồ sơ". Cả hai trạng thái đều chứng minh hotspot bấm được.
    report.scene.dialog = {
      id,
      collect: await page.locator(`[data-collect="${id}"]`).count(),
      owned: await page.getByText('trong hồ sơ').count(),
    };
    await page.screenshot({ path: `${OUT}/03c-scene-hotspot-dialog.png` });
    await page.keyboard.press('Escape');
    await sleep(page, 400);
  }

  // danh mục vật chứng → inspector một vật chứng then chốt (.webp)
  await page.locator('button.tab', { hasText: 'Vật chứng' }).first().click();
  await sleep(page, 700);
  await page.screenshot({ path: `${OUT}/04-evidence-index.png` });
  report.evidence = { rows: await page.locator('[data-clue-row]').count() };
  for (const [id, name] of [
    ['m01', '05-inspector-m01'],
    ['f01', '06-inspector-f01'],
  ]) {
    const row = page.locator(`[data-clue-row="${id}"]`).first();
    if (!(await row.count())) continue;
    await row.click({ force: true });
    await sleep(page, 900);
    // ảnh hiện vật có thể render qua ZoomablePhoto ([data-exhibit-image]) hoặc
    // qua layout trình bày riêng của ExhibitBody → tìm ảnh đúng mã vật chứng.
    report.evidence[id] = await page.evaluate((code) => {
      const el = [...document.images].find((i) => (i.currentSrc || i.src).includes(`/art/evidence/${code}`));
      return el ? { src: (el.currentSrc || el.src).split('/art/')[1], w: el.naturalWidth, h: el.naturalHeight } : null;
    }, id);
    await paint(page);
    await page.screenshot({ path: `${OUT}/${name}.png` });
  }

  // audio: engine thật đã tải stem gì trong lúc chơi + đầu dò trực tiếp
  report.audio = {
    appLoaded: [...media.keys()].filter((u) => u.includes('/audio/')).map((u) => u.split('/audio/')[1]),
  };
  report.audio.probe = await page.evaluate(async () => {
    const r = await fetch('/audio/sfx/collect.ogg');
    const b = await r.arrayBuffer();
    return { status: r.status, type: r.headers.get('content-type'), bytes: b.byteLength };
  });
  // bật tiếng ở trang Hướng dẫn (thao tác thật của người chơi) → engine phải tải stem
  const before = [...media.keys()].filter((u) => u.includes('/audio/')).length;
  await page.locator('button', { hasText: /^Hướng dẫn$/ }).first().click();
  await sleep(page, 700);
  const toggle = page.locator('[data-sound-toggle]').first();
  if (await toggle.count()) {
    await toggle.click({ force: true });
    await sleep(page, 2000);
    await page.screenshot({ path: `${OUT}/07-audio-huong-dan.png` });
  }
  report.audio.afterToggle = {
    toggle: await toggle.count(),
    requests: [...media.keys()].filter((u) => u.includes('/audio/')).length - before,
  };

  report.audio.musicProbe = await page.evaluate(async () => {
    const r = await fetch('/audio/music/theme-main.ogg');
    return { status: r.status, type: r.headers.get('content-type'), bytes: (await r.arrayBuffer()).byteLength };
  });
  await sleep(page, 1500);

  report.game = {
    brokenImages: await brokenImages(page),
    clueRows: await page.locator('[data-clue-row]').count(),
  };
  await ctx.close();
}


// ── 3. mobile 390×844: mở hồ sơ, mở hộp thoại vật chứng, kiểm tràn ngang ──
{
  const { save } = await generateSave('perfect');
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 2,
  });
  await ctx.addInitScript((raw) => localStorage.setItem('himorie.hoso.v1', raw), JSON.stringify(save));
  const page = await ctx.newPage();
  wire(page, 'mobile');
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: /Tiếp tục|Bắt đầu điều tra/i }).first().click();
  await sleep(page, 900);
  await enterCase(page);
  await sleep(page, 500);
  report.mobile = { opened: await openScene(page, 'baixe') };
  await sleep(page, 900);
  await page.screenshot({ path: `${OUT}/08-mobile-scene.png` });
  await page.keyboard.press('Escape');
  await sleep(page, 300);
  await page.locator('button.tab', { hasText: 'Vật chứng' }).first().click();
  await sleep(page, 600);
  await page.locator('[data-clue-row="y08"]').first().click().catch(() => {});
  await sleep(page, 1200);
  await paint(page);
  await sleep(page, 400);
  await page.screenshot({ path: `${OUT}/09-mobile-inspector.png` });
  report.mobile.inspectorImg = await page.evaluate(() => {
    const el = [...document.images].find((i) => (i.currentSrc || i.src).includes('/art/evidence/y08'));
    return el ? { w: el.naturalWidth, h: el.naturalHeight, complete: el.complete } : null;
  });
  report.mobile.overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  report.mobile.brokenImages = await brokenImages(page);
  await ctx.close();
}

await browser.close();

// ── tổng hợp ──────────────────────────────────────────────────────
const byCat = (re) => [...media.entries()].filter(([u]) => re.test(u));
const stat = (list) => ({
  n: list.length,
  ok: list.filter(([, v]) => v.status === 200).length,
  bad: list.filter(([, v]) => v.status !== 200).map(([u, v]) => `${v.status} ${u}`),
  types: [...new Set(list.map(([, v]) => v.type.split(';')[0]))],
});
const art = stat(byCat(/\/(art|portraits)\//));
const audio = stat(byCat(/\/audio\//));
const fonts = stat(byCat(/\/fonts\//));

console.log(JSON.stringify({ report, media: { art, audio, fonts }, failed, errs }, null, 2));

const bad = [];
if (report.landing.status !== 200) bad.push('landing không 200');
if (!report.landing.cta) bad.push('landing không có nút bắt đầu');
if (report.landing.brokenImages.length) bad.push(`ảnh hỏng ở landing: ${report.landing.brokenImages.join(', ')}`);
if (!report.scene.opened) bad.push('không mở được hiện trường bãi xe');
if (report.scene.spotsBase < 8) bad.push(`hotspot bãi xe (góc gốc) = ${report.scene.spotsBase}`);
if (!report.scene.cornerBtn) bad.push('không có nút góc cận cảnh bãi xe');
if (!report.scene.dialog || (report.scene.dialog.collect === 0 && report.scene.dialog.owned === 0))
  bad.push('bấm hotspot trong hiện trường không mở được panel vật chứng');
if (report.scene.spotsCorner < 3) bad.push(`hotspot ở góc cận cảnh = ${report.scene.spotsCorner}`);
if (!report.audio.appLoaded.length) bad.push('engine âm thanh không tải file .ogg nào');
if (!report.landing.headers.csp.includes("script-src 'self'")) bad.push('thiếu CSP script-src self');
if (report.landing.headers.nosniff !== 'nosniff') bad.push('thiếu x-content-type-options: nosniff');
if (report.landing.headers.frame !== 'DENY') bad.push('thiếu x-frame-options: DENY');
if (!report.landing.headers.hsts) bad.push('thiếu strict-transport-security');
if (!report.evidence.m01 || report.evidence.m01.w === 0) bad.push('ảnh vật chứng m01 không render');
if (!report.evidence.f01 || report.evidence.f01.w === 0) bad.push('ảnh vật chứng f01 không render');
if (report.audio.probe.status !== 200 || report.audio.probe.bytes < 1000) bad.push('audio sfx không tải được');
if (report.audio.musicProbe.status !== 200) bad.push('audio nhạc không tải được');
if (art.ok !== art.n || art.n < 8) bad.push(`ảnh tải lỗi: ${art.bad.join(', ') || `${art.n} ảnh`}`);
if (audio.ok !== audio.n || audio.n < 2) bad.push(`audio tải lỗi: ${audio.bad.join(', ') || `${audio.n} file`}`);
if (report.game.brokenImages.length) bad.push(`ảnh hỏng trong game: ${report.game.brokenImages.join(', ')}`);
if (failed.length) bad.push(`request failed: ${failed.join(' | ')}`);
if (errs.length) bad.push(`lỗi console: ${errs.join(' | ')}`);
if (!report.mobile.opened) bad.push('mobile: không mở được hiện trường');
if (report.mobile.overflow !== 0) bad.push(`mobile tràn ngang ${report.mobile.overflow}px`);
if (report.mobile.brokenImages.length) bad.push(`mobile: ảnh hỏng ${report.mobile.brokenImages.join(', ')}`);
if (!report.mobile.inspectorImg || report.mobile.inspectorImg.w === 0)
  bad.push('mobile: ảnh vật chứng y08 không render');

console.log('\n===== KẾT LUẬN =====');
console.log(`ảnh: ${art.ok}/${art.n} 200 · ${art.types.join(',')}`);
console.log(`audio: ${audio.ok}/${audio.n} 200 · ${audio.types.join(',')}`);
console.log(`font: ${fonts.ok}/${fonts.n} 200`);
console.log(`hotspot bãi xe: gốc ${report.scene.spotsBase} · góc cận cảnh ${report.scene.spotsCorner}`);
console.log(`audio app tự tải: ${report.audio.appLoaded.length} file · sau khi bật tiếng thêm ${report.audio.afterToggle.requests} request`);
console.log(`header: ${Object.entries(report.landing.headers).map(([k, v]) => (v ? k + ' ✓' : k + ' ✗')).join(' · ')}`);
console.log(bad.length ? 'FAIL\n- ' + bad.join('\n- ') : 'PASS — deploy chạy đầy đủ');
process.exit(bad.length ? 1 : 0);
