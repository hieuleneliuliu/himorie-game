/**
 * Chuẩn bị thư mục deploy tĩnh từ bản build production.
 *
 * Bản deploy = `dist/` sau `npm run build`, bỏ `art/masters` (25 MB file gốc để
 * biên tập, game không tham chiếu), kèm `vercel.json` đặt cache header.
 *
 *   node scripts/prepare-deploy.mjs          # tạo ./deploy
 *   vercel deploy --prod --yes --archive=tgz --scope hieuleneliulius-projects --name himorie
 */
import { cp, rm, writeFile, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const OUT = path.join(ROOT, 'deploy');

if (!existsSync(DIST)) {
  console.error('Chưa có dist/ — chạy `npm run build` trước.');
  process.exit(1);
}

await rm(OUT, { recursive: true, force: true });
await cp(DIST, OUT, { recursive: true });
await rm(path.join(OUT, 'art', 'masters'), { recursive: true, force: true });

// Cache dài cho asset có hash, vừa phải cho ảnh/âm thanh, index.html luôn revalidate.
await writeFile(
  path.join(OUT, 'vercel.json'),
  JSON.stringify(
    {
      $schema: 'https://openapi.vercel.sh/vercel.json',
      headers: [
        {
          source: '/assets/(.*)',
          headers: [{ key: 'cache-control', value: 'public, max-age=31536000, immutable' }],
        },
        {
          source: '/(art|audio|portraits|fonts)/(.*)',
          headers: [{ key: 'cache-control', value: 'public, max-age=604800' }],
        },
        {
          source: '/index.html',
          headers: [{ key: 'cache-control', value: 'public, max-age=0, must-revalidate' }],
        },
        {
          // CSP + header cứng: chỉ tải mã từ chính domain, không nhúng iframe,
          // không chạy inline script. Ảnh/âm thanh tự host, favicon dùng data:.
          source: '/(.*)',
          headers: [
            {
              key: 'content-security-policy',
              value: [
                "default-src 'self'",
                "script-src 'self'",
                "style-src 'self' 'unsafe-inline'",
                "img-src 'self' data: blob:",
                "media-src 'self' blob:",
                "font-src 'self'",
                "connect-src 'self'",
                "object-src 'none'",
                "base-uri 'self'",
                "form-action 'none'",
                "frame-ancestors 'none'",
              ].join('; '),
            },
            { key: 'x-content-type-options', value: 'nosniff' },
            { key: 'x-frame-options', value: 'DENY' },
            { key: 'referrer-policy', value: 'strict-origin-when-cross-origin' },
            { key: 'permissions-policy', value: 'geolocation=(), microphone=(), camera=()' },
            { key: 'cross-origin-opener-policy', value: 'same-origin' },
            { key: 'strict-transport-security', value: 'max-age=63072000; includeSubDomains; preload' },
          ],
        },
      ],
    },
    null,
    2,
  ) + '\n',
);

const size = async (p) => {
  const s = await stat(p);
  return s.size;
};
console.log(`deploy/ sẵn sàng · index.html ${((await size(path.join(OUT, 'index.html'))) / 1024).toFixed(1)} KB`);

// Lớp 2: làm rối bundle (bỏ qua khi SKIP_OBF=1 để debug)
if (process.env.SKIP_OBF === '1') {
  console.log('SKIP_OBF=1 → bỏ qua bước làm rối');
} else {
  execFileSync(process.execPath, [path.join(ROOT, 'scripts', 'obfuscate.mjs')], { stdio: 'inherit' });
}
