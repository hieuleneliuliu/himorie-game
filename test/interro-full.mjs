// Đi hết mọi nhánh thẩm vấn của HS-001 qua giao diện thật.
// Với từng nhân vật: đưa lần lượt các vật chứng có phản ứng riêng, rồi bấm mọi chủ
// đề đã mở và kiểm tra transcript thật sự có lời thoại (không có nhánh rỗng).
import { chromium } from 'playwright-core';
import { enterCase } from './helpers.mjs';
import { spawnSync } from 'node:child_process';
import { generateSave } from './seed-save.mjs';

const WEB = 'http://localhost:5173';
const { save } = await generateSave('perfect', { playerName: 'qa.branches' });

// bản đồ vật chứng → nghi phạm, lấy từ chính dữ liệu vụ án
const dump = spawnSync(
  'npx',
  ['tsx', '-e', `import {case001 as c} from './src/data/case001'; const m={}; for (const i of c.interrogations) m[i.suspectId]=i.presents.map(p=>p.clueId); console.log(JSON.stringify(m));`],
  { encoding: 'utf8' },
);
const presents = JSON.parse(dump.stdout.trim().split('\n').pop());

const NAMES = {
  nguyet: 'Nguyễn Minh Nguyệt',
  hieu: 'Đỗ Trung Hiếu',
  mo: 'Lê Thị Mơ',
  vinh: 'Trần Đức Vinh',
  bao: 'Lê Quốc Bảo',
  cuc: 'Phạm Văn Cúc',
};

const browser = await chromium.launch({ args: ['--no-sandbox'] });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
const p = await ctx.newPage();
const errs = [];
p.on('pageerror', (e) => errs.push(e.message));
const sleep = (ms) => p.waitForTimeout(ms);

await p.addInitScript((raw) => localStorage.setItem('himorie.hoso.v1', raw), JSON.stringify(save));
await p.goto(WEB, { waitUntil: 'networkidle' });
await sleep(600);
await p.getByRole('button', { name: /Bắt đầu điều tra/i }).first().click(); await enterCase(p);
await sleep(500);
await sleep(600);

let opened = 0;
let empty = 0;
let emptyList = [];
let gavePresents = 0;

for (const [id, name] of Object.entries(NAMES)) {
  // luôn quay về hồ sơ trước mỗi nhân vật
  await p.locator('nav button', { hasText: 'Hồ sơ' }).first().click().catch(() => {});
  await sleep(350);
  if (!(await p.locator('button.tab').count())) {
    await p.screenshot({ path: '/tmp/shots/ifail.png' });
    console.log('KHÔNG có tab — chụp /tmp/shots/ifail.png');
    break;
  }
  await p.locator('button.tab', { hasText: 'Nhân vật' }).first().click();
  await sleep(250);
  await p.locator('div.panel', { hasText: name }).locator('button', { hasText: 'Thẩm vấn' }).first().click();
  await sleep(600);

  for (const clueId of presents[id].slice(0, 10)) {
    const btn = p.getByRole('button', { name: /Đưa vật chứng/ }).first();
    if (!(await btn.count())) break;
    await btn.click();
    await sleep(160);
    const pick = p.locator(`[data-present="${clueId}"]`);
    if (await pick.count()) {
      await pick.first().click();
      gavePresents++;
      await sleep(220);
    } else {
      await p.keyboard.press('Escape');
      break;
    }
  }

  // hai lượt: lượt hai bắt các chủ đề vừa được mở khoá nhờ cờ từ lượt một
  for (let pass = 0; pass < 2; pass++) {
    const topics = await p.locator('[data-topic]').evaluateAll((els) => els.map((e) => e.getAttribute('data-topic')));
    for (const t of topics) {
      const el = p.locator(`[data-topic="${t}"]`).first();
      if (!(await el.count())) continue;
      if (await el.isDisabled().catch(() => false)) continue;
      await el.click();
      await sleep(200);
      opened++;
      if ((await p.locator('[data-line]').count()) === 0) {
        empty++;
        emptyList.push(`${id}:${t}`);
      }
    }
  }

  await p.locator('button', { hasText: 'Danh sách' }).first().click().catch(() => {});
  await sleep(200);
}

await browser.close();
console.log(`${Object.keys(NAMES).length} nhân vật · ${opened} lượt chủ đề · ${gavePresents} lượt đối chất · nhánh rỗng: ${empty ? emptyList.join(',') : '0'}`);
console.log('lỗi runtime:', errs.length ? errs[0] : 'không');
process.exit(empty === 0 && errs.length === 0 && opened >= 30 ? 0 : 1);
