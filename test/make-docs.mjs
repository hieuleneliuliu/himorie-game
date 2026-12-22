// Tạo lại ảnh mẫu trong docs/ từ trạng thái chơi thật (không dùng số liệu giả).
// Chạy: node test/make-docs.mjs   (dev server phải đang chạy ở :5173)
import { chromium } from 'playwright-core';
import { enterCase } from './helpers.mjs';
import { copyFileSync } from 'node:fs';
import { generateSave } from './seed-save.mjs';

const WEB = 'http://localhost:5173';
const { save } = await generateSave('perfect', { playerName: 'lam.tran' });

const browser = await chromium.launch({ args: ['--no-sandbox'] });

async function open(page) {
  await page.addInitScript((raw) => localStorage.setItem('himorie.hoso.v1', raw), JSON.stringify(save));
  await page.goto(WEB, { waitUntil: 'networkidle' });
  await page.waitForTimeout(600);
  await page.getByRole('button', { name: /Bắt đầu điều tra/i }).first().click(); await enterCase(page);
  await page.waitForTimeout(500);
  await page.locator('[data-review-ending]').click();
  await page.waitForTimeout(700);
  await page.locator('[data-to-summary]').click();
  await page.waitForTimeout(800);
}

// ── desktop ──
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 950 }, acceptDownloads: true });
  const page = await ctx.newPage();
  await open(page);
  await page.screenshot({ path: 'docs/vi-du-man-hinh-tong-ket.png' });
  const dl = page.waitForEvent('download', { timeout: 20000 });
  await page.locator('[data-download-poster]').click();
  const download = await dl;
  await download.saveAs('/tmp/himorie-poster-doc.png');
  copyFileSync('/tmp/himorie-poster-doc.png', 'docs/vi-du-anh-tong-ket.png');
  await ctx.close();
}

// ── mobile ──
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  await open(page);
  await page.screenshot({ path: 'docs/vi-du-tong-ket-mobile.png' });
  await ctx.close();
}

await browser.close();
console.log('docs: đã tạo lại 3 ảnh mẫu');
