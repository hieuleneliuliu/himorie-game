// Sinh save cho kiểm thử giao diện — dữ liệu lấy từ chính vụ án, không bịa số liệu.
// Trả về cả `expected` do scoreCase() tính, để test so sánh với những gì màn hình/ảnh hiển thị.
import { execFileSync } from 'node:child_process';

/**
 * @param {'perfect'|'mid'|'low'} mode
 *   perfect — thu đủ 66 vật chứng, đúng hết, timeline đúng
 *   mid     — chỉ 47 vật chứng (bỏ toàn bộ lời khai), còn lại đúng
 *   low     — rất ít vật chứng, kết luận sai, timeline lệch
 * @param {{ playerName?: string }} opts
 */
export async function generateSave(mode = 'perfect', opts = {}) {
  const script = `
    import { case001 as c } from './src/data/case001';
    import { scoreCase, emptyProgress } from './src/state/game';
    const mode = ${JSON.stringify(mode)};
    const name = ${JSON.stringify(opts.playerName ?? 'lam.tran')};
    const now = Date.now();
    const ids = c.clues.map((x) => x.id);
    const testimony = ids.filter((id) => id.startsWith('t_'));
    const sceneAndDoc = ids.filter((id) => !id.startsWith('t_'));

    const base = {
      ...emptyProgress(),
      startedAt: now - 1000 * 60 * 72,
      updatedAt: now,
      completedAt: now - 1000 * 60 * 5,
      flags: ['scene:phong04', 'scene:baixe', 'scene:studio', 'scene:nhamo'],
      docsRead: [], askedTopics: [], presented: [], journal: [], hintsUsed: 0,
    };

    let clues = ids;
    let answers = { q1: ['c'], q2: ['d'], q3: ['c'], q4: ['c'], q5: ['b'], q6: ['a','b','c','d','f'], q7: ['b'], q8: ['r02','m01','m08','r06','y08'] };
    let contradictions = c.contradictions.map((x) => x.id);
    let boardLinks = c.connections.map((x) => [x.a, x.b].sort().join('|'));
    let timelineOrder = [...c.timeline].sort((a, b) => a.order - b.order).map((e) => e.id);
    let timelineCorrect = c.timeline.length;
    let forensicsDone = ['f01', 'f02', 'f03', 'f04', 'f05', 'f06', 'f07', 'f08'];

    if (mode === 'mid') {
      clues = sceneAndDoc; // chưa nghe hết lời khai
      forensicsDone = ['f01', 'f05', 'f06'];
    }
    if (mode === 'low') {
      clues = ids.slice(0, 9);
      answers = { q1: ['a'], q2: ['c'], q3: ['a'], q4: ['a'], q5: ['a'], q6: ['a'], q7: ['a'], q8: ['r05'] };
      contradictions = c.contradictions.slice(0, 2).map((x) => x.id);
      boardLinks = boardLinks.slice(0, 2);
      timelineOrder = [...c.timeline].map((e) => e.id); // sai thứ tự
      timelineCorrect = 2;
      forensicsDone = [];
    }

    const p = {
      ...base,
      clues,
      interrogated: mode === 'low' ? ['mo'] : ['mo', 'cuc', 'bao', 'hieu', 'vinh', 'nguyet'],
      boardLinks,
      contradictions,
      timelineOrder,
      timelineSubmitted: true,
      timelineCorrect,
      answers,
      forensicsDone,
    };
    const save = {
      version: 1,
      player: { name, avatar: 'k' },
      xp: 0,
      cases: { 'ho-so-001': p },
      achievements: [],
      settings: { sound: false, typewriter: false },
      completedRuns: [],
    };
    const s = scoreCase(c, p);
    console.log(JSON.stringify({
      save,
      expected: {
        total: s.total,
        detail: s.detail,
        clues: p.clues.length,
        cluesTotal: c.clues.length,
        contradictions: p.contradictions.length,
        contradictionsTotal: c.contradictions.length,
        timeline: p.timelineCorrect,
        timelineTotal: c.timeline.length,
        keyEvidence: c.keyEvidence.length,
      },
    }));
  `;
  const out = execFileSync('npx', ['tsx', '-e', script], { encoding: 'utf8', cwd: process.cwd() });
  return JSON.parse(out.trim());
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const r = await generateSave(process.argv[2] ?? 'perfect');
  console.log(JSON.stringify(r, null, 1));
}
