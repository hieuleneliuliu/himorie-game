/**
 * Máy chủ tĩnh để kiểm thử đúng bản `deploy/` (bản đã làm rối + header bảo mật),
 * thay vì dev server. Dùng khi muốn chạy toàn bộ test Playwright trên bản production.
 *
 *   node scripts/serve-deploy.mjs            # http://localhost:5173
 *   node scripts/serve-deploy.mjs 4173
 */
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import path from 'node:path';

const PORT = Number(process.argv[2] || 5173);
const ROOT = path.join(process.cwd(), 'deploy');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.ogg': 'audio/ogg',
  '.mp3': 'audio/mpeg',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.txt': 'text/plain; charset=utf-8',
};

// header bảo mật lấy đúng từ deploy/vercel.json để bản test khớp bản production
let securityHeaders = {};
try {
  const cfg = JSON.parse(readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
  const rule = (cfg.headers || []).find((h) => h.source === '/(.*)' || h.source === '/(.*?)');
  if (rule) securityHeaders = Object.fromEntries(rule.headers.map((h) => [h.key, h.value]));
} catch {
  console.warn('! không đọc được deploy/vercel.json — chạy thiếu header bảo mật');
}

const send = (res, code, body, type) => {
  res.writeHead(code, { 'content-type': type, ...securityHeaders });
  res.end(body);
};

createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  let rel = decodeURIComponent(url.pathname);
  if (rel.endsWith('/')) rel += 'index.html';

  let full = path.join(ROOT, rel);
  if (!full.startsWith(ROOT)) return send(res, 403, 'forbidden', 'text/plain');

  try {
    const s = await stat(full);
    if (s.isDirectory()) full = path.join(full, 'index.html');
  } catch {
    // SPA: mọi đường dẫn không phải file đều trả index.html
    full = path.join(ROOT, 'index.html');
  }

  try {
    const buf = await readFile(full);
    const ext = path.extname(full).toLowerCase();
    send(res, 200, buf, MIME[ext] || 'application/octet-stream');
  } catch {
    send(res, 404, 'not found', 'text/plain');
  }
}).listen(PORT, '0.0.0.0', () => console.log(`deploy/ đang chạy tại http://localhost:${PORT}`));
