// Kiểm tra phòng nghe trong trang Hướng dẫn: bấm từng nút, ghi lại request thật
// và lỗi console. Ảnh chụp: test/shots/phase-e3-after/audio-bench.png
import { chromium } from 'playwright-core';

const OUT = 'test/shots/phase-e3-after';
const browser = await chromium.launch({ args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
const ctx = await browser.newContext({ viewport: { width: 1366, height: 900 } });
const page = await ctx.newPage();
const reqs = [];
const errors = [];
page.on('request', (r) => { if (r.url().includes('/audio/')) reqs.push(r.url().split('/audio/')[1]); });
page.on('response', async (r) => {
  if (!r.url().includes('/audio/')) return;
  const idx = reqs.indexOf(r.url().split('/audio/')[1]);
  if (idx >= 0) reqs[idx] = `${reqs[idx]} → ${r.status()}`;
});
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push('PAGEERROR ' + e.message));

await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
await page.getByRole('button', { name: /Hướng dẫn/i }).first().click();
await page.waitForTimeout(600);
await page.locator('[data-audio-bench]').scrollIntoViewIfNeeded();
await page.waitForTimeout(300);

for (const id of await page.locator('[data-audio-zone]').evaluateAll((els) => els.map((e) => e.getAttribute('data-audio-zone')))) {
  await page.locator(`[data-audio-zone="${id}"]`).click();
  await page.waitForTimeout(650);
}
const sfxIds = await page.locator('[data-audio-sfx]').evaluateAll((els) => els.map((e) => e.getAttribute('data-audio-sfx')));
for (const id of sfxIds) {
  await page.locator(`[data-audio-sfx="${id}"]`).click();
  await page.waitForTimeout(240);
}
await page.waitForTimeout(900);
await page.locator('[data-audio-bench]').screenshot({ path: `${OUT}/audio-bench.png` });
await page.locator('[data-audio-stop]').click();
await page.waitForTimeout(400);

console.log('AUDIO REQUESTS:');
for (const r of [...new Set(reqs)].sort()) console.log(' ', r);
console.log('sfx buttons:', sfxIds.length, '| errors:', errors.length ? errors.slice(0, 3) : 'none');
await browser.close();
