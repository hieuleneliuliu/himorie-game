import { chromium } from 'playwright-core';
import { enterCase } from './helpers.mjs';
const b = await chromium.launch({ args: ['--no-sandbox'] });
const p = await (await b.newContext({ viewport: { width: 1440, height: 950 } })).newPage();
const errs = [];
p.on('pageerror', e => errs.push(e.message));
p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
const sleep = ms => p.waitForTimeout(ms);
const tab = (n) => p.locator('button.tab', { hasText: n }).first();

await p.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
await p.evaluate(() => localStorage.clear());
await p.reload({ waitUntil: 'networkidle' });
await p.getByRole('button', { name: /Bắt đầu điều tra/i }).first().click(); await enterCase(p);
await sleep(500);

// thu thập vài hiện trường để có thẻ
{
  const { collectScene } = await import('./helpers.mjs');
  for (const id of ['phong04', 'baixe']) await collectScene(p, id);
}

// ── BOARD ──
await tab('Bảng ghim').click(); await sleep(500);
console.log('cards:', await p.locator('[data-clue]').count());
await p.screenshot({ path: '/tmp/shots/q-board.png' });

// tìm kiếm
await p.getByPlaceholder(/Tìm vật chứng/).fill('hầm');
await sleep(400);
console.log('search "hầm":', await p.locator('[data-clue]').count());
await p.getByLabel('Xoá tìm kiếm').click(); await sleep(300);

// bộ lọc
await p.getByRole('button', { name: /Bộ lọc/ }).click(); await sleep(300);
await p.getByRole('button', { name: 'Đêm 17 tháng 11' }).click(); await sleep(400);
console.log('filter ch2:', await p.locator('[data-clue]').count());
await p.getByRole('button', { name: 'Mơ', exact: true }).click(); await sleep(400);
console.log('filter ch2 + Mơ:', await p.locator('[data-clue]').count());
await p.screenshot({ path: '/tmp/shots/q-board-filter.png' });
await p.getByRole('button', { name: /Xoá lọc/ }).first().click(); await sleep(300);
await p.getByRole('button', { name: /Bộ lọc/ }).click(); await sleep(200);

// chi tiết + nối
await p.locator('[data-clue="r01"]').click(); await sleep(500);
await p.screenshot({ path: '/tmp/shots/q-board-detail.png' });
await p.getByRole('button', { name: /nối thẻ này/i }).click(); await sleep(400);
console.log('link mode:', await p.locator('text=Đang nối từ').count());
await p.locator('[data-clue="r09"]').click(); await sleep(600);
await p.screenshot({ path: '/tmp/shots/q-board-link.png' });
await p.locator('button[aria-label="Đóng"]').first().click({ force: true }).catch(()=>{});
await sleep(300);

// list view
await p.getByRole('button', { name: 'Xem danh sách' }).click(); await sleep(400);
console.log('rows:', await p.locator('[data-clue-row]').count());
await p.screenshot({ path: '/tmp/shots/q-board-list.png' });

// ── TIMELINE ──
await tab('Dòng thời gian').click(); await sleep(400);
await p.getByRole('button', { name: /Đối chiếu dòng thời gian/ }).click(); await sleep(600);
console.log('why blocks:', await p.locator('text=Vì sao mốc này chưa hợp lý').count());
console.log('locked:', await p.locator('text=đã xác nhận').count());
await p.screenshot({ path: '/tmp/shots/q-timeline.png' });

console.log('ERRORS', errs.length ? errs.slice(0,5) : 'none');
await b.close();
