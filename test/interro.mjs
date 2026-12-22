import { chromium } from 'playwright-core';
import { enterCase } from './helpers.mjs';
const b = await chromium.launch({ args: ['--no-sandbox'] });
const p = await (await b.newContext({ viewport: { width: 1440, height: 950 } })).newPage();
const errs=[]; p.on('pageerror',e=>errs.push(e.message));
const sleep = ms => p.waitForTimeout(ms);
const tab = (n) => p.locator('button.tab', { hasText: n }).first();
const prog = async () => (await p.evaluate(() => JSON.parse(localStorage.getItem('himorie.hoso.v1')))).cases['ho-so-001'];

await p.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
await p.evaluate(() => localStorage.clear());
await p.reload({ waitUntil: 'networkidle' });
await p.getByRole('button', { name: /Bắt đầu điều tra/i }).first().click(); await enterCase(p);
await sleep(500);
{
  const { collectScene } = await import('./helpers.mjs');
  for (const id of ['phong04','baixe','studio']) await collectScene(p, id);
}
console.log('clues after scenes:', (await prog()).clues.length);
// ép mở khoá nhamo bằng cờ để test hội thoại (không phải đường chơi thật)
await p.evaluate(() => {
  const s = JSON.parse(localStorage.getItem('himorie.hoso.v1'));
  const c = s.cases['ho-so-001'];
  c.flags.push('nguyet-thay-mo','bao-chia-khoa');
  localStorage.setItem('himorie.hoso.v1', JSON.stringify(s));
});
await p.reload({ waitUntil: 'networkidle' });
await sleep(500);
await p.getByRole('button', { name: /Bắt đầu điều tra/i }).first().click(); await enterCase(p);
await sleep(600);
await sleep(600);

await tab('Nhân vật').click(); await sleep(300);
await p.screenshot({ path: '/tmp/shots/q-suspects.png' });
await p.locator('div.panel', { hasText: 'Nguyễn Minh Nguyệt' }).locator('button', { hasText: 'Thẩm vấn' }).first().click();
await sleep(700);
await p.screenshot({ path: '/tmp/shots/q-interro.png' });

// đưa vật chứng đúng
console.log('pick btns:', await p.getByRole('button', { name: /Đưa vật chứng/ }).count());
await p.getByRole('button', { name: /Đưa vật chứng/ }).first().click(); await sleep(700);
console.log('dialogs:', await p.locator('div[role="dialog"]').count(), 'present:', await p.locator('[data-present]').count());
await p.screenshot({ path: '/tmp/shots/q-pick.png' });
await p.locator('[data-present="y10"]').click(); await sleep(700);
// đưa vật chứng sai để hạ thái độ
await p.getByRole('button', { name: /Đưa vật chứng/ }).click(); await sleep(300);
await p.locator('[data-present="y06"]').click(); await sleep(500);
await p.getByRole('button', { name: /Đưa vật chứng/ }).click(); await sleep(300);
await p.locator('[data-present="y02"]').click(); await sleep(500);
await p.screenshot({ path: '/tmp/shots/q-interro-attitude.png' });
const st = await prog();
console.log('flags:', st.flags.filter(f=>f.startsWith('nguyet')));
console.log('presented:', st.presented.filter(k=>k.startsWith('nguyet')));

// chủ đề mở khoá mới n6
await p.locator('[data-topic="n6"]').click(); await sleep(900);
await p.screenshot({ path: '/tmp/shots/q-interro-branch.png' });
console.log('t_nguyet_3:', (await prog()).clues.includes('t_nguyet_3'));
console.log('ERRORS', errs.length?errs.slice(0,3):'none');
await b.close();
