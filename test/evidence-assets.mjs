/**
 * Phase E3.2 — kiểm tra ánh xạ ảnh cho 8 vật chứng then chốt và góc cận cảnh bãi giữ xe.
 *
 * Kiểm ba tầng: (1) file thật trên đĩa + kích thước + định dạng,
 * (2) dữ liệu ánh xạ trong src (không trỏ nhầm, không dùng chung ảnh),
 * (3) trong trình duyệt: ảnh tải được, hiện trong danh sách và trong inspector.
 */
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';
import { generateSave } from './seed-save.mjs';
import { enterCase, sleep } from './helpers.mjs';

let pass = 0, fail = 0;
const ok = (c, m, extra = '') => { if (c) { pass++; console.log('  ✓', m, extra); } else { fail++; console.log('  ✗', m, extra); } };

const ROOT = process.cwd();
const KEY = ['r02', 'm01', 'r06', 'm08', 'y01', 'y08', 'm06', 'f01'];

// ── 1. đọc dữ liệu ánh xạ trực tiếp từ src ────────────────────────
const evSrc = fs.readFileSync('src/data/case001/visuals/evidence.ts', 'utf8');
const entries = {};
for (const m of evSrc.matchAll(/^ {2}(\w+): \{\n {4}src: '([^']+)',\n {4}ratio: '(\w+)',/gm)) {
  entries[m[1]] = { src: m[2], ratio: m[3] };
}
console.log('01 ánh xạ dữ liệu');
ok(Object.keys(entries).length >= 13, 'có ≥13 vật chứng được gán ảnh', `${Object.keys(entries).length}`);
for (const id of KEY) ok(!!entries[id], `${id} có mục trong evidence.ts`, entries[id]?.src ?? '—');

const srcs = KEY.map((id) => entries[id]?.src);
ok(new Set(srcs).size === KEY.length, 'không có hai vật chứng then chốt dùng chung một ảnh');

// ── 2. file thật ─────────────────────────────────────────────────
console.log('02 file trên đĩa');
const { execSync } = await import('node:child_process');
for (const id of KEY) {
  const rel = entries[id]?.src;
  if (!rel) continue;
  const p = path.join(ROOT, 'public', rel.replace(/^\//, ''));
  const exists = fs.existsSync(p);
  ok(exists, `${id} → public${rel} tồn tại`, exists ? `${(fs.statSync(p).size / 1024).toFixed(0)} KB` : 'THIẾU');
  if (!exists) continue;
  const dim = execSync(`python3 -c "from PIL import Image;im=Image.open('${p}');print(f'{im.size[0]}x{im.size[1]} {im.format}')"`).toString().trim();
  const [wh, fmt] = dim.split(' ');
  const [w, h] = wh.split('x').map(Number);
  ok(w >= 1000 && h >= 1000, `${id} đủ phân giải`, dim);
  ok(fmt === 'JPEG' || fmt === 'WEBP' || fmt === 'PNG', `${id} đúng định dạng ảnh`, fmt);
  const r = entries[id].ratio;
  const want = r === 'square' ? Math.abs(w / h - 1) < 0.02 : Math.abs(w / h - 3 / 4) < 0.02;
  ok(want, `${id} tỷ lệ khớp khai báo (${r})`, `${w}x${h}`);
}

// master để chỉnh sửa vẫn còn
for (const f of ['m01', 'm06', 'm08', 'y08', 'f01', 'baixe-corner']) {
  ok(fs.existsSync(`public/art/masters/${f}-master.jpg`), `${f} còn file gốc để chỉnh sửa`);
}

// ── 3. góc cận cảnh bãi giữ xe ───────────────────────────────────
console.log('03 góc cận cảnh bãi giữ xe');
const scSrc = fs.readFileSync('src/data/case001/visuals/scenes.ts', 'utf8');
ok(/baixe: \[\n {4}\{\n {6}id: 'corner'/.test(scSrc), 'bãi giữ xe có góc "corner" trong angles');
const cornerSrc = (scSrc.match(/id: 'corner'[\s\S]{0,120}?src: '([^']+)'/) ?? [])[1];
const cornerSmall = (scSrc.match(/id: 'corner'[\s\S]{0,200}?small: '([^']+)'/) ?? [])[1];
ok(!!cornerSrc && fs.existsSync(path.join(ROOT, 'public', cornerSrc.replace(/^\//, ''))), `ảnh góc bãi giữ xe tồn tại (${cornerSrc})`);
ok(!!cornerSmall && fs.existsSync(path.join(ROOT, 'public', cornerSmall.replace(/^\//, ''))), `có bản nhẹ (${cornerSmall})`);
{
  const p = path.join(ROOT, 'public', (cornerSrc ?? '').replace(/^\//, ''));
  const dim = execSync(`python3 -c "from PIL import Image;im=Image.open('${p}');print(f'{im.size[0]}x{im.size[1]} {im.format}')"`).toString().trim();
  ok(dim.startsWith('1600x900'), 'góc bãi giữ xe đúng khung 16:9 1600×900', dim);
}
const cornerBlock = scSrc.slice(scSrc.indexOf("id: 'corner'"), scSrc.indexOf("studio: ["));
const mapped = [...cornerBlock.matchAll(/^\s+(y\d+): \[([\d.]+), ([\d.]+)\]/gm)].map((m) => m[1]);
ok(mapped.length >= 3, 'góc corner ánh xạ ≥3 hotspot có thật', mapped.join(','));
ok(mapped.every((id) => /^y\d+$/.test(id)), 'chỉ ánh xạ hotspot của bãi giữ xe (y..)');
ok(!mapped.includes('y01'), 'không gắn nắp hầm (y01) vào khung không có nắp hầm');

// ── 4. trong trình duyệt ────────────────────────────────────────
console.log('04 trong trình duyệt');
const { save } = await generateSave('perfect');
const browser = await chromium.launch({ args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
await ctx.addInitScript((raw) => localStorage.setItem('himorie.hoso.v1', raw), JSON.stringify(save));
const page = await ctx.newPage();
const errs = [];
page.on('pageerror', (e) => errs.push(e.message));
page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
const failed = [];
page.on('requestfailed', (r) => failed.push(r.url()));
page.on('response', (r) => { if (r.status() >= 400 && r.url().includes('/art/')) failed.push(`${r.status()} ${r.url()}`); });

await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
await page.getByRole('button', { name: /Tiếp tục|Bắt đầu điều tra/i }).first().click();
await enterCase(page);
await page.locator('button.tab', { hasText: 'Vật chứng' }).first().click();
await sleep(page, 500);

for (const id of KEY) {
  const row = page.locator(`[data-clue-row="${id}"]`).first();
  ok(await row.count() > 0, `${id} có dòng trong danh mục`);
  await row.click();
  await sleep(page, 350);
  const img = page.locator('[data-exhibit-image], .surface-paper img').first();
  const n = await img.count();
  const src = n ? await img.getAttribute('src') : null;
  const natural = n ? await img.evaluate((el) => el.naturalWidth) : 0;
  ok(n > 0 && natural > 0, `${id} ảnh hiện trong inspector và tải được`, `${src ?? '—'} · ${natural}px`);
  ok(src === entries[id]?.src, `${id} inspector dùng đúng file`, String(src));
}

// thumbnail trong danh sách
const thumbs = await page.locator('[data-clue-row] img').evaluateAll((els) => els.map((e) => e.getAttribute('src')));
ok(thumbs.length >= 13, 'danh sách có thumbnail cho các vật chứng đã có ảnh', `${thumbs.length}`);
ok(KEY.every((id) => thumbs.includes(entries[id].src)), 'thumbnail của cả 8 vật chứng then chốt có trong danh sách');

// phóng to + zoom/pan
await page.locator('[data-clue-row="m06"]').first().click();
await sleep(page, 300);
await page.locator('.surface-paper button:has-text("phóng to"), .surface-paper [title="Phóng to ảnh hiện vật"]').first().click().catch(() => {});
await sleep(page, 400);
const zoomBtn = page.locator('[data-zoom="1.8"]').first();
if (await zoomBtn.count()) {
  await zoomBtn.click();
  await sleep(page, 300);
  const tf = await page.locator('[data-exhibit-image]').first().evaluate((el) => getComputedStyle(el).transform);
  ok(tf !== 'none' && tf !== 'matrix(1, 0, 0, 1, 0, 0)', 'nút phóng to áp được transform', tf);
  await page.keyboard.press('Escape');
  await sleep(page, 300);
} else {
  ok(false, 'không mở được khung phóng to ảnh');
}

// mở vật chứng liên quan trực tiếp
await page.locator('[data-clue-row="m01"]').first().click();
await sleep(page, 350);
const linkBtn = page.locator('[data-link-to]').first();
if (await linkBtn.count()) {
  const target = await linkBtn.getAttribute('data-link-to');
  await linkBtn.click();
  await sleep(page, 350);
  const title = await page.locator('.surface-paper h3').first().textContent();
  ok(!!title, 'bấm liên hệ mở được vật chứng khác', `${target} → ${title?.slice(0, 40)}`);
} else {
  ok(false, 'm01 không có liên hệ nào để mở');
}

ok(failed.length === 0, 'không có ảnh 404/không tải được', failed.slice(0, 3).join(' '));
ok(errs.length === 0, 'không lỗi console', errs.slice(0, 2).join(' '));

// không đổi dữ liệu lưu
const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('himorie.hoso.v1')));
ok((saved.cases?.hs001?.clues ?? saved.cases?.[Object.keys(saved.cases)[0]]?.clues ?? []).length === 66,
  'save vẫn 66 vật chứng', String((saved.cases?.[Object.keys(saved.cases)[0]]?.clues ?? []).length));

await browser.close();
console.log(`\nPASS ${pass} / FAIL ${fail}`);
process.exit(fail ? 1 : 0);
