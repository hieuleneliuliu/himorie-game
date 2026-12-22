// QA màn hình Tổng kết + bộ xuất PNG.
// Trọng tâm: số liệu phải lấy từ trạng thái chơi thật (so với scoreCase tính độc lập),
// ba trạng thái khác nhau phải cho ba ảnh khác nhau, không cắt chữ, không đổi save.
import { chromium } from 'playwright-core';
import { readFileSync, statSync, mkdtempSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { generateSave } from './seed-save.mjs';

const WEB = 'http://localhost:5173';
const TMP = mkdtempSync(join(tmpdir(), 'himorie-qa-'));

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

const cases = {
  perfect: await generateSave('perfect'),
  mid: await generateSave('mid'),
  low: await generateSave('low', { playerName: 'Nguyễn Thị Bích Ngọc Phương Thảo Uyên Nhi' }),
};
for (const [k, v] of Object.entries(cases)) console.log(`seed ${k}: ${v.expected.total}/100 · ${v.expected.clues}/${v.expected.cluesTotal} vật chứng`);

const browser = await chromium.launch({ args: ['--no-sandbox'] });

/** Mở app với một save cho trước, đi tới màn tổng kết. */
async function openSummary(page, save) {
  await page.addInitScript((raw) => localStorage.setItem('himorie.hoso.v1', raw), JSON.stringify(save));
  // Bắt mọi dòng chữ vẽ ra ngoài khung canvas thật (bỏ qua lượt vẽ nháp 300px)
  await page.addInitScript(() => {
    window.__clip = [];
    window.__fills = 0;
    const proto = CanvasRenderingContext2D.prototype;
    const orig = proto.fillText;
    proto.fillText = function (t, x, y, ...rest) {
      try {
        if (this.canvas.width >= 1000) {
          window.__fills++;
          const w = this.measureText(String(t)).width;
          if (x < 4 || x + w > this.canvas.width - 4 || y > this.canvas.height - 2) {
            window.__clip.push(`${String(t).slice(0, 34)} @x=${Math.round(x)} w=${Math.round(w)} y=${Math.round(y)}`);
          }
        }
      } catch {
        /* bỏ qua */
      }
      return orig.call(this, t, x, y, ...rest);
    };
  });
  await page.goto(WEB, { waitUntil: 'networkidle' });
  await page.waitForTimeout(600);
  await page.getByRole('button', { name: /Bắt đầu điều tra/i }).first().click();
  await page.waitForTimeout(500);
  await page.locator('[data-review-ending]').click();
  await page.waitForTimeout(700);
  await page.locator('[data-to-summary]').click();
  await page.waitForTimeout(700);
}

const ctx = await browser.newContext({ viewport: { width: 1440, height: 950 }, acceptDownloads: true, permissions: ['clipboard-read', 'clipboard-write'] });

// ═══ 1. Số liệu khớp trạng thái chơi ════════════════════════════
console.log('\n1. Số liệu trên màn/PNG khớp đúng trạng thái đang chơi');
const hashes = {};
for (const key of ['perfect', 'mid', 'low']) {
  const { save, expected } = cases[key];
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push(e.message));
  await openSummary(page, save);

  const text = await page.locator('[data-summary]').innerText();
  const lowText = text.toLowerCase();
  ok(`[${key}] điểm hiển thị = điểm chấm thật (${expected.total})`, new RegExp(`${expected.total}\\s*\\n?\\s*/\\s*100`).test(text), text.slice(0, 80));
  ok(`[${key}] tổng vật chứng đúng`, lowText.includes(`vật chứng thu thập ${expected.clues}/${expected.cluesTotal}`), `cần ${expected.clues}/${expected.cluesTotal}`);
  ok(`[${key}] mâu thuẫn đúng`, lowText.includes(`mâu thuẫn ${expected.contradictions}/${expected.contradictionsTotal}`));
  ok(`[${key}] dòng thời gian đúng`, lowText.includes(`dòng thời gian ${expected.timeline}/${expected.timelineTotal}`));
  ok(`[${key}] nêu rõ "8 vật chứng then chốt" tách khỏi tổng`, lowText.includes(`${expected.keyEvidence} vật chứng then chốt`));
  ok(`[${key}] đếm 8 chặng suy luận`, (await page.locator('[data-summary] ol li').count()) >= 8);

  // đối chiếu ✓/✕ phải đổi theo đáp án: perfect/mid đúng cả 2, low sai cả 2
  const ticks = await page.locator('[data-summary] .text-moss').count();
  const crosses = await page.locator('[data-summary] .text-ember').count();
  if (key === 'low') ok('[low] kết luận sai hiện dấu ✕', crosses >= 2, `✕=${crosses} ✓=${ticks}`);
  else ok(`[${key}] kết luận đúng hiện dấu ✓`, ticks >= 2, `✓=${ticks}`);

  // tải PNG
  const file = join(TMP, `${key}.png`);
  const dl = page.waitForEvent('download', { timeout: 20000 }).catch(() => null);
  await page.locator('[data-download-poster]').click();
  const download = await dl;
  ok(`[${key}] tải được PNG`, !!download);
  if (download) {
    await download.saveAs(file);
    const buf = readFileSync(file);
    ok(`[${key}] PNG hợp lệ`, buf.slice(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])), file);
    const w = buf.readUInt32BE(16);
    const h = buf.readUInt32BE(20);
    ok(`[${key}] ảnh đúng khổ 1080 và đủ cao`, w === 1080 && h >= 1200, `${w}×${h}`);
    hashes[key] = createHash('sha1').update(buf).digest('hex');
    ok(`[${key}] ảnh có nội dung`, statSync(file).size > 70_000, `${Math.round(statSync(file).size / 1024)}KB`);
  }
  const { clipped, fills } = await page.evaluate(() => ({ clipped: window.__clip ?? [], fills: window.__fills ?? 0 }));
  ok(`[${key}] đã đo được lượt vẽ chữ thật`, fills > 50, `(${fills} dòng)`);
  ok(`[${key}] không dòng chữ nào tràn khỏi khung ảnh`, clipped.length === 0, clipped.slice(0, 2).join(' ; '));
  ok(`[${key}] không lỗi runtime`, errs.length === 0, errs[0] ?? '');
  await page.close();
}
ok('ba trạng thái cho ba ảnh khác nhau', new Set(Object.values(hashes)).size === Object.keys(hashes).length);

// ═══ 2. Xuất ảnh không đụng dữ liệu lưu ═════════════════════════
console.log('\n2. Xuất ảnh không làm thay đổi save');
{
  const page = await ctx.newPage();
  await page.addInitScript((raw) => localStorage.setItem('himorie.hoso.v1', raw), JSON.stringify(cases.mid.save));
  await page.goto(WEB, { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  await page.getByRole('button', { name: /Bắt đầu điều tra/i }).first().click();
  await page.waitForTimeout(500);
  await page.locator('[data-review-ending]').click();
  await page.waitForTimeout(600);
  await page.locator('[data-to-summary]').click();
  await page.waitForTimeout(600);
  const before = await page.evaluate(() => localStorage.getItem('himorie.hoso.v1'));
  const dl = page.waitForEvent('download', { timeout: 20000 }).catch(() => null);
  await page.locator('[data-download-poster]').click();
  await (await dl);
  await page.waitForTimeout(400);
  const after = await page.evaluate(() => localStorage.getItem('himorie.hoso.v1'));
  ok('save y nguyên sau khi xuất ảnh', before === after);
  const parsed = JSON.parse(after);
  ok('save vẫn đúng hình dạng cũ', parsed.version === 1 && !!parsed.cases['ho-so-001'].completedAt);

  // sao chép mô tả
  await page.locator('[data-copy-summary]').click();
  await page.waitForTimeout(400);
  const clip = await page.evaluate(() => navigator.clipboard.readText().catch(() => ''));
  ok('nút sao chép hoạt động', clip.includes('HIMORIE') && clip.includes('/100'), clip.slice(0, 60));
  ok('mô tả có cảnh báo spoiler', clip.toLowerCase().includes('lời giải'));
  await page.close();
}

// ═══ 3. Hướng dẫn gửi Discord ══════════════════════════════════
console.log('\n3. Hướng dẫn gửi ảnh cho ban tổ chức');
{
  const page = await ctx.newPage();
  await openSummary(page, cases.perfect.save);
  const text = (await page.locator('[data-summary]').innerText()).toLowerCase();
  ok('không còn hướng dẫn nộp bài / ban tổ chức', !/nộp bài|ban tổ chức|ticket|kênh riêng/.test(text), 'nội dung cuộc thi đã bị xoá');
  ok('nhắc cân nhắc trước khi chia sẻ', /công khai|chia sẻ/.test(text));
  ok('nói ảnh chỉ chứa giờ tham khảo', text.includes('tham khảo'));
  await page.close();
}

// ═══ 4. Mobile + nội dung dài ═══════════════════════════════════
console.log('\n4. Mobile & nội dung dài');
{
  const mctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, acceptDownloads: true });
  const page = await mctx.newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push(e.message));
  await openSummary(page, cases.low.save); // save này có tên người chơi rất dài
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  ok('mobile không tràn ngang', overflow <= 1, `(${overflow}px)`);
  const text = await page.locator('[data-summary]').innerText();
  ok('tên dài vẫn hiển thị đủ', text.includes('Nguyễn Thị Bích Ngọc Phương Thảo Uyên Nhi'));
  ok('tên dài không tràn khỏi tấm ảnh', overflow <= 1, `(${overflow}px)`);
  ok(
    'điểm thấp vẫn hiện đúng',
    new RegExp(`\\b${cases.low.expected.total}\\s*/\\s*100`).test(text),
    text.slice(0, 80).replace(/\n/g, ' | '),
  );
  const dl = page.waitForEvent('download', { timeout: 20000 }).catch(() => null);
  await page.locator('[data-download-poster]').click();
  const download = await dl;
  ok('mobile tải được PNG', !!download);
  if (download) {
    const f = join(TMP, 'mobile.png');
    await download.saveAs(f);
    const buf = readFileSync(f);
    ok('ảnh mobile cùng khổ chuẩn', buf.readUInt32BE(16) === 1080);
    ok('ảnh có tên dài vẫn đủ chiều cao', buf.readUInt32BE(20) >= 1200, String(buf.readUInt32BE(20)));
  }
  await page.screenshot({ path: '/tmp/shots/summary-mobile.png' });
  ok('không lỗi runtime trên mobile', errs.length === 0, errs[0] ?? '');
  await mctx.close();
}

await browser.close();
console.log(`\nẢnh kiểm thử: ${TMP}`);
console.log('── KẾT QUẢ ──');
console.log(`PASS ${pass} / FAIL ${fail}`);
process.exit(fail === 0 ? 0 : 1);
