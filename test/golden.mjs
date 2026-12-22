import { chromium } from 'playwright-core';
import { collectScene as collectSceneReal, clueIndex, enterCase } from './helpers.mjs';
const browser = await chromium.launch({ args: ['--no-sandbox'] });
const page = await (await browser.newContext({ viewport: { width: 1440, height: 950 } })).newPage();
const errs = [];
page.on('pageerror', e => errs.push(e.message));
page.on('console', m => { if (m.type()==='error') errs.push(m.text()); });
const sleep = ms => page.waitForTimeout(ms);
const tabBtn = (n) => page.locator('button.tab', { hasText: n }).first();
const prog = async () => (await page.evaluate(() => JSON.parse(localStorage.getItem('himorie.hoso.v1')))).cases['ho-so-001'];

await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
await page.evaluate(() => localStorage.clear());
await page.reload({ waitUntil: 'networkidle' });
await page.getByRole('button', { name: /Bắt đầu điều tra/i }).first().click(); await enterCase(page);
await sleep(500);

async function scene(id) {
  // khám thủ công từng vị trí — không dùng đường tắt nào
  await collectSceneReal(page, id);
  await sleep(120);
}
async function openSuspect(name) {
  await tabBtn('Nhân vật').click(); await sleep(200);
  await page.locator('div.panel', { hasText: name }).locator('button', { hasText: 'Thẩm vấn' }).first().click();
  await sleep(450);
}
async function back() { await page.locator('button', { hasText: 'Về hồ sơ' }).first().click(); await sleep(350); }
async function topic(label) {
  const t = page.locator('div.grid.gap-1\\.5 > button', { hasText: label }).first();
  if (await t.count() && await t.isEnabled()) { await t.click(); await sleep(450); }
}
async function allTopics() {
  for (let pass = 0; pass < 4; pass++) {
    const btns = page.locator('div.grid.gap-1\\.5 > button:not([disabled])');
    const n = await btns.count();
    const used = [];
    for (let i = 0; i < n; i++) { used.push(await btns.nth(i).textContent()); }
    for (let i = 0; i < n; i++) {
      const b = page.locator('div.grid.gap-1\\.5 > button:not([disabled])').nth(i);
      if (await b.count()) { await b.click({force:true}).catch(()=>{}); await sleep(120); }
    }
    await sleep(300);
  }
}
async function present(name) {
  await page.getByRole('button', { name: /Đưa vật chứng/i }).first().click(); await sleep(350);
  const item = page.locator('div[role="dialog"] div.grid.max-h-\\[54vh\\] button', { hasText: name }).first();
  if (await item.count()) { await item.click(); await sleep(650); }
  else await page.locator('button[aria-label="Đóng"]').first().click({force:true});
}

for (const id of ['phong04','baixe','studio']) await scene(id);

await openSuspect('Nguyễn Minh Nguyệt');
await present('Camera tiệm vàng'); await topic('Về bài báo anh ấy đang viết'); await allTopics();
// đối chất bằng chính hai tách trà: đây là nhánh duy nhất mở khoá lời khai LK-02
await present('Hai tách trà'); await back();
await openSuspect('Phạm Văn Cúc');
await topic('Chuyện cái hầm'); await topic('Sáng 18/11 năm nay'); await allTopics(); await back();
await openSuspect('Lê Quốc Bảo');
await present('Cúc thấy hai người'); await present('Cửa gỗ, then tự chốt'); await allTopics(); await back();
await scene('nhamo');
await openSuspect('Lê Thị Mơ');
await present('Điện thoại cục gạch'); await present('Sổ tay theo dõi');
await topic('Sự thật về mười hai năm'); await topic('Cháu ấy đang ở đâu?'); await allTopics();
await present('Hai tách trà'); await back();
await openSuspect('Đỗ Trung Hiếu');
await present('Sổ tay của Hiếu'); await present('Máy xoá băng'); await allTopics(); await back();
await openSuspect('Trần Đức Vinh');
await present('Hợp đồng 480 triệu'); await present('Điện thoại thứ hai'); await allTopics(); await back();

// forensics
await tabBtn('Phân tích').click(); await sleep(400);
const closeBtn = page.locator('button[aria-label="Đóng"]').first();
for (let r = 0; r < 10; r++) {
  const task = page.locator('div.grid.lg\\:grid-cols-2 > div:first-child > div.space-y-2 > button').first();
  if (!(await task.count())) break;
  await task.click(); await sleep(400);
  const tapeBtn = page.getByRole('button', { name: /Đọc tại vị trí này/i });
  if (await tapeBtn.count()) {
    const bar = page.locator('div.cursor-crosshair'); const box = await bar.boundingBox();
    await page.mouse.click(box.x + box.width * 0.35, box.y + box.height / 2);
    await sleep(150); await tapeBtn.click(); await sleep(800);
  } else {
    const addBtn = page.getByRole('button', { name: /^Đưa vào hồ sơ$/i });
    if (await addBtn.count()) { await addBtn.click(); await sleep(350); }
    else {
      const opts = page.locator('div[role="dialog"] div.space-y-2 > button');
      const n = await opts.count(); let done = false;
      for (let k = 0; k < n && !done; k++) {
        await opts.nth(k).click(); await sleep(100);
        await page.getByRole('button', { name: /Xác nhận kết luận/i }).click(); await sleep(250);
        if (await page.locator('text=Đã đưa vào hồ sơ').count()) done = true;
      }
    }
  }
  await closeBtn.click({force:true}); await sleep(300);
}


// sau giám định: quay lại đối chất bằng kết luận kỹ thuật (mở LK-03 và LK-10)
await openSuspect('Đỗ Trung Hiếu');
await present('Băng gốc — đoạn bị xoá'); await allTopics(); await back();
await openSuspect('Lê Quốc Bảo');
await present('Kiểm tra nhật ký phá dỡ'); await allTopics(); await back();
// contradictions: brute force pairs via selecting statement pairs by index
await tabBtn('Phân tích').click(); await sleep(300);
const stmts = page.locator('div.max-h-\\[360px\\] > button');
// known pairs are (2k, 2k+1) in order
for (let k = 0; k < 10; k++) {
  const a = stmts.nth(2*k), b = stmts.nth(2*k+1);
  if (!(await a.count()) || !(await b.count())) break;
  await a.click(); await b.click();
  await page.getByRole('button', { name: /^Đối chiếu$/ }).click(); await sleep(200);
}

// board links: chọn thẻ → "Nối thẻ này" → chạm thẻ thứ hai
await tabBtn('Bảng ghim').click(); await sleep(500);
const pairs = [['r02','m01'],['m08','r06'],['y01','y08'],['r04','m06'],['r01','r09'],['r03','s08'],
               ['m04','s03'],['y10','f06'],['s05','f01'],['r12','y04'],['y03','y09'],['t_cuc_1','y04']];
for (const [a,b] of pairs) {
  const card = (id) => page.locator(`[data-clue="${id}"]`).first();
  if (!(await card(a).count()) || !(await card(b).count())) continue;
  await card(a).click(); await sleep(350);
  await page.getByRole('button', { name: /nối thẻ này/i }).click(); await sleep(250);
  await card(b).click(); await sleep(450);
  await page.locator('div[role="dialog"] button', { hasText: 'Tiếp tục' }).first().click({ timeout: 2500 }).catch(()=>{});
  await sleep(200);
  await page.locator('button[aria-label="Đóng"]').first().click({force:true, timeout: 2500}).catch(()=>{});
  await sleep(150);
}

// timeline: sắp xếp đúng thứ tự e1..e13 bằng nút mũi tên
await tabBtn('Dòng thời gian').click(); await sleep(400);
const ids = () => page.locator('div[data-ev]').evaluateAll((els) => els.map((e) => e.getAttribute('data-ev')));
for (let i = 0; i < 13; i++) {
  const target = `e${i + 1}`;
  for (let guard = 0; guard < 20; guard++) {
    const cur = await ids();
    const at = cur.indexOf(target);
    if (at <= i) break;
    await page.locator(`div[data-ev="${target}"] button[aria-label="Lên"]`).click();
    await sleep(90);
  }
}
await sleep(200);
await page.getByRole('button', { name: /Đối chiếu dòng thời gian/ }).click(); await sleep(600);
await page.screenshot({ path: '/tmp/shots/g-timeline.png' });

const p1 = await prog();
console.log('clues', p1.clues.length, 'contradictions', p1.contradictions.length, 'links', p1.boardLinks.length, 'timeline', p1.timelineCorrect);

// conclusion
await tabBtn('Tổng quan').click(); await sleep(200);
await page.getByRole('button', { name: /Kết luận/i }).first().click(); await sleep(600);
const answers = { q1:['c'], q2:['d'], q3:['c'], q4:['c'], q5:['b'], q6:['a','b','c','d','f'], q7:['b'], q8:null };
const qOrder = ['q1','q2','q3','q4','q5','q6','q7','q8'];
for (const qid of qOrder) {
  if (qid === 'q8') {
    const opts = page.locator(`button[data-q="q8"]`);
    const n = Math.min(5, await opts.count());
    for (let i=0;i<n;i++){ await opts.nth(i).click(); await sleep(90); }
  } else {
    for (const o of answers[qid]) { await page.locator(`button[data-q="${qid}"][data-opt="${o}"]`).click(); await sleep(90); }
  }
  if (qid !== 'q8') { await page.getByRole('button', { name: /^Tiếp$/ }).click(); await sleep(150); }
}
await page.screenshot({ path: '/tmp/shots/g-conclusion.png' });
await page.getByRole('button', { name: /Trình kết luận/i }).click(); await sleep(400);
await page.getByRole('button', { name: /Tôi chắc chắn/i }).click(); await sleep(1200);
await page.screenshot({ path: '/tmp/shots/g-resolution.png' });

// ── kiểm tra màn kết ──
const checks = {
  verdict: await page.locator('[data-verdict]').count(),
  reasoning: await page.locator('[data-reason]').count(),
  evidence: await page.locator('[data-evidence]').count(),
  aftermath: await page.locator('[data-aftermath]').count(),
  contra: await page.locator('[data-contra]').count(),
};
console.log('RESOLUTION', JSON.stringify(checks));
const verdictTone = await page.locator('[data-verdict]').first().getAttribute('data-verdict');
console.log('VERDICT', verdictTone);
await page.screenshot({ path: '/tmp/shots/g-end-top.png' });
await page.locator('[data-aftermath]').first().scrollIntoViewIfNeeded().catch(() => {});
await sleep(400);
await page.screenshot({ path: '/tmp/shots/g-end-aftermath.png' });
await page.locator('[data-contra]').first().scrollIntoViewIfNeeded().catch(() => {});
await sleep(300);
await page.locator('[data-contra] summary').first().click().catch(() => {});
await sleep(300);
await page.screenshot({ path: '/tmp/shots/g-end-contra.png' });
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await sleep(400);
await page.screenshot({ path: '/tmp/shots/g-end-bottom.png' });

const p2 = await prog();
console.log('SCORE', p2.conclusionScore, 'ENDING', p2.endingId);

// ── vì sao chưa đủ 66 vật chứng? ──
const index = clueIndex();
const have = new Set(p2.clues);
const missing = index.filter((x) => !have.has(x.id));
console.log(`THU ĐƯỢC ${have.size}/${index.length} vật chứng`);
for (const m of missing) {
  const src = m.source;
  const why =
    src.kind === 'scene' ? `chưa mở vị trí này ở hiện trường ${src.where}`
      : src.kind === 'forensic' ? `chưa chạy giám định (cần ${src.requires.join(' + ')})`
        : src.kind === 'testimony' ? `chưa hỏi tới nhánh ${src.suspect}:${src.id}`
          : 'không rõ nguồn';
  console.log(`  thiếu ${m.code} ${m.id} — ${m.name} → ${why}`);
}
console.log('ERRORS', errs.length ? errs : 'none');
await browser.close();
