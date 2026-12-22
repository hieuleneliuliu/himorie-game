import { spawnSync } from 'node:child_process';

// Helper dùng chung cho các bài kiểm thử Playwright.
// Mục đích: mô phỏng ĐÚNG thao tác khám xét của người chơi — mở từng vị trí rồi bấm
// "Thu thập vật chứng" trong hộp thoại. Không có đường tắt nào trong giao diện người chơi
// (nút "thu thập toàn bộ" đã bị bỏ), nên bài test phải đi qua đúng luồng thật.

export const sleep = (page, ms) => page.waitForTimeout(ms);

/**
 * Từ bàn điều tra bước vào không gian làm việc của hồ sơ.
 * Từ Phase B luồng luôn là: Landing → Bàn điều tra → Hồ sơ.
 */
export async function enterCase(page) {
  const btn = page.locator('[data-open-case]').first();
  if (!(await btn.count())) return false;
  await btn.click({ force: true });
  await sleep(page, 700);
  return true;
}

/** Mở một hiện trường (tab Hiện trường → chọn địa điểm). */
export async function openScene(page, sceneId) {
  await page.locator('button.tab', { hasText: 'Hiện trường' }).first().click();
  await sleep(page, 200);
  const sc = page.locator(`button[data-scene="${sceneId}"]`).first();
  if (!(await sc.count())) return false;
  await sc.click({ force: true });
  await sleep(page, 250);
  return true;
}

/**
 * Khám thủ công từng vị trí đang hiện trên bản vẽ của hiện trường đang mở:
 * mở hộp thoại → bấm thu thập → đóng. Trả về số vật chứng vừa thu được.
 */
export async function collectVisibleHotspots(page, { limit = 40 } = {}) {
  const ids = await page.locator('[data-hotspot]').evaluateAll((els) =>
    els.map((e) => e.getAttribute('data-hotspot')),
  );
  let got = 0;
  for (const id of ids.slice(0, limit)) {
    const spot = page.locator(`[data-hotspot="${id}"]`).first();
    if (!(await spot.count())) continue;
    await spot.click({ force: true });
    await sleep(page, 120);
    const btn = page.locator(`[data-collect="${id}"]`);
    if ((await btn.count()) && !(await btn.first().isDisabled().catch(() => true))) {
      await btn.first().click({ force: true });
      got++;
      await sleep(page, 90);
    } else {
      await page.keyboard.press('Escape');
      await sleep(page, 60);
    }
  }
  return got;
}

/** Mở một hiện trường và khám hết vị trí trong đó. */
export async function collectScene(page, sceneId) {
  const opened = await openScene(page, sceneId);
  if (!opened) return 0;
  return collectVisibleHotspots(page);
}

/** Khám cả bốn hiện trường theo thứ tự mở khoá trong hồ sơ. */
export async function collectAllScenes(page, ids = ['phong04', 'baixe', 'studio', 'nhamo']) {
  let total = 0;
  for (const id of ids) total += await collectScene(page, id);
  return total;
}

/** Về lại hồ sơ từ phòng thẩm vấn. */
export async function backToCase(page) {
  await page.locator('button', { hasText: 'Về hồ sơ' }).first().click().catch(() => {});
  await sleep(page, 300);
}

/**
 * Bảng nguồn gốc vật chứng, lấy trực tiếp từ dữ liệu vụ án (không hardcode).
 * Dùng để giải thích vì sao một bài chạy tự động chưa thu đủ vật chứng.
 */
export function clueIndex() {
  const code = `
    import { case001 as c, forensics } from './src/data/case001';
    const sceneOf = {};
    for (const s of c.scenes) for (const h of s.hotspots) sceneOf[h.clueId] = s.id;
    const forensicOf = {};
    for (const f of forensics) forensicOf[f.clueId] = f.requires;
    const testimonyOf = {};
    for (const i of c.interrogations) {
      for (const t of i.topics) {
        if (t.grantsClue) testimonyOf[t.grantsClue] = { how: 'topic', suspect: i.suspectId, id: t.id };
        for (const b of t.branches ?? []) if (b.grantsClue) testimonyOf[b.grantsClue] = { how: 'branch', suspect: i.suspectId, id: t.id };
      }
      for (const p of i.presents) if (p.grantsClue) testimonyOf[p.grantsClue] = { how: 'present', suspect: i.suspectId, id: p.clueId };
    }
    console.log(JSON.stringify(c.clues.map((x) => ({
      id: x.id, code: x.code, name: x.name, category: x.category,
      significance: x.significance,
      source: sceneOf[x.id] ? { kind: 'scene', where: sceneOf[x.id] }
        : forensicOf[x.id] ? { kind: 'forensic', requires: forensicOf[x.id] }
        : testimonyOf[x.id] ? { kind: 'testimony', ...testimonyOf[x.id] }
        : { kind: 'unknown' },
    }))));
  `;
  const r = spawnSync('npx', ['tsx', '-e', code], { encoding: 'utf8' });
  return JSON.parse(r.stdout.trim().split('\n').pop());
}
