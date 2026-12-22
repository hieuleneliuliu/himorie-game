/**
 * Lớp làm rối thứ 2 cho bundle production (lớp 1 là minify + mangle của Vite/Rolldown).
 *
 * Chỉ tác động vào `deploy/assets/*.js` — mã nguồn trong `src/` không bị sửa.
 * Sau khi làm rối, tên file đổi (thêm `-obf`) và `index.html` được cập nhật để
 * không ai nhận được bản cũ từ cache immutable.
 *
 *   node scripts/obfuscate.mjs            # làm rối deploy/
 *   SKIP_OBF=1 node scripts/prepare-deploy.mjs   # bỏ qua bước này khi cần debug
 *
 * Lưu ý trung thực: đây là client-side JS, người dùng vẫn tải toàn bộ mã về máy.
 * Làm rối chỉ nâng chi phí đọc/viết lại, KHÔNG biến mã thành "không thể crack".
 */
import { readFile, writeFile, readdir, unlink } from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import JavaScriptObfuscator from 'javascript-obfuscator';

const OUT = path.join(process.cwd(), 'deploy');
const ASSETS = path.join(OUT, 'assets');

const options = {
  // ── Chuỗi: phần lớn literal (tên vật chứng, thoại, đáp án) vào mảng mã hoá base64,
  //    xoay vòng + trộn, truy cập qua wrapper → không còn plaintext trong bundle
  stringArray: true,
  stringArrayEncoding: ['base64'],
  stringArrayThreshold: 1,
  stringArrayRotate: true,
  stringArrayShuffle: true,
  stringArrayWrappersType: 'function',
  stringArrayWrappersCount: 1,
  stringArrayCallsTransform: false,
  splitStrings: false,

  // ── Luồng điều khiển: làm phẳng một phần control flow
  controlFlowFlattening: true,
  controlFlowFlatteningThreshold: 0.12,
  deadCodeInjection: false,
  numbersToExpressions: false,
  simplify: true,
  transformObjectKeys: false,

  // ── Đặt tên: hex, không đụng tên toàn cục (React/DOM vẫn chạy đúng)
  identifierNamesGenerator: 'hexadecimal',
  renameGlobals: false,
  renameProperties: false,

  // ── Tắt các tính năng dễ gây lỗi / chậm
  selfDefending: false,
  debugProtection: false,
  disableConsoleOutput: false,

  target: 'browser',
  sourceMap: false,
  seed: 0,
  unicodeEscapeSequence: false,
};

const sha = (buf) => createHash('sha256').update(buf).digest('hex').slice(0, 8);
const kb = (n) => `${(n / 1024).toFixed(1)} KB`;

const files = (await readdir(ASSETS)).filter((f) => f.endsWith('.js'));
if (!files.length) {
  console.error('Không thấy file JS nào trong deploy/assets — chạy `npm run build` trước.');
  process.exit(1);
}

const renamed = new Map();
let before = 0;
let after = 0;

for (const f of files) {
  const full = path.join(ASSETS, f);
  const src = await readFile(full, 'utf8');
  const t0 = Date.now();
  const res = JavaScriptObfuscator.obfuscate(src, options).getObfuscatedCode();
  const buf = Buffer.from(res, 'utf8');
  const oldBuf = Buffer.from(src, 'utf8');
  before += oldBuf.byteLength;
  after += buf.byteLength;

  const base = f.replace(/\.js$/, '');
  const nextName = `${base}-obf.${sha(buf)}.js`;
  await writeFile(path.join(ASSETS, nextName), buf);
  await unlink(full);
  renamed.set(f, nextName);
  console.log(`obf ${f} → ${nextName} · ${kb(oldBuf.byteLength)} → ${kb(buf.byteLength)} · ${Date.now() - t0} ms`);
}

// index.html: trỏ sang file đã làm rối
const idxPath = path.join(OUT, 'index.html');
let html = await readFile(idxPath, 'utf8');
for (const [oldName, newName] of renamed) {
  if (!html.includes(oldName)) console.warn(`! index.html không nhắc tới ${oldName}`);
  html = html.split(oldName).join(newName);
}
await writeFile(idxPath, html);

console.log(`\nTổng JS: ${kb(before)} → ${kb(after)} (×${(after / before).toFixed(2)}) · đã cập nhật index.html`);
