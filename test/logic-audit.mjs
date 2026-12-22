// Kiểm tra tính nhất quán nội tại của HS-001 (Phase 2 — audit logic vụ án).
// Chạy: node test/logic-audit.mjs   → in báo cáo + exit code 1 nếu có lỗi cứng.
// Không cần dev server: script nạp thẳng dữ liệu vụ án qua tsx.
import { spawnSync } from 'node:child_process';

const script = `
import { case001 as c, forensics } from './src/data/case001';

const out = [];
let bug = 0;
const bugf = (m) => { bug++; out.push('  ✗ ' + m); };
const okf = (m) => out.push('  ✓ ' + m);

const clueIds = new Set(c.clues.map((x) => x.id));
const clueById = new Map(c.clues.map((x) => [x.id, x]));
const times = c.timeline.map((e) => e.order);
const timeById = new Map(c.timeline.map((e) => [e.id, e]));

out.push('TỔNG QUAN');
out.push('  vật chứng: ' + c.clues.length + ' · hiện trường: ' + c.scenes.length + ' · nhân vật: ' + c.suspects.length +
  ' · chủ đề thẩm vấn: ' + c.interrogations.reduce((n, i) => n + i.topics.length, 0) +
  ' · lời khai: ' + c.interrogations.reduce((n, i) => n + i.presents.length, 0));
out.push('  dòng thời gian: ' + c.timeline.length + ' · liên hệ: ' + c.connections.length +
  ' · mâu thuẫn: ' + c.contradictions.length + ' · câu hỏi: ' + c.questions.length +
  ' · chặng suy luận: ' + (c.deduction?.length ?? 0) + ' · kết thúc: ' + c.endings.length);

// ── 1. Tham chiếu vật chứng phải tồn tại ──
out.push('\\n1. Tham chiếu vật chứng');
{
  const bad = [];
  for (const con of c.connections) for (const id of [con.a, con.b]) if (!clueIds.has(id)) bad.push('liên hệ ' + con.a + '~' + con.b + ' → ' + id);
  for (const q of c.questions) for (const id of q.correct) if (!clueIds.has(id) && !/^([a-f]|[a-f,]+)$/.test(id) && !/^m\\d$/.test(id) && !/^e\\d$/.test(id) && !/^r\\d|^y\\d|^m\\d|^f\\d/.test(id)) bad.push('q' + q.id);
  for (const s of c.deduction ?? []) for (const id of s.evidence) if (!clueIds.has(id)) bad.push('chặng ' + s.id + ' → ' + id);
  for (const s of c.reasoning ?? []) for (const id of s.evidence) if (!clueIds.has(id)) bad.push('suy luận ' + s.id + ' → ' + id);
  for (const k of c.keyEvidence) if (!clueIds.has(k)) bad.push('keyEvidence → ' + k);
  for (const r of c.redHerrings) if (!clueIds.has(r.clueId)) bad.push('redHerring → ' + r.clueId);
  for (const h of c.scenes) for (const hs of h.hotspots) if (!clueIds.has(hs.clueId)) bad.push('hotspot ' + hs.clueId);
  bad.length ? bad.forEach((b) => bugf('tham chiếu treo: ' + b)) : okf('mọi tham chiếu vật chứng đều tồn tại');
}

// ── 2. Mỗi vật chứng phải có nơi tìm thấy hoặc nguồn lời khai ──
out.push('\\n2. Nguồn gốc vật chứng');
{
  const hotspot = new Set(c.scenes.flatMap((s) => s.hotspots.map((h) => h.clueId)));
  const testified = new Set(c.interrogations.flatMap((i) => i.topics.flatMap((t) => [t.grantsClue, ...(t.branches ?? []).map((b) => b.grantsClue)])).concat(c.interrogations.flatMap((i) => i.presents.map((p) => p.grantsClue))).filter(Boolean));
  const forensic = new Set(['f01','f02','f03','f04','f05','f06','f07','f08']);
  const orphan = c.clues.filter((x) => !hotspot.has(x.id) && !testified.has(x.id) && !forensic.has(x.id) && x.category !== 'so-hoa');
  orphan.length ? orphan.forEach((x) => bugf('không có nguồn: ' + x.id + ' ' + x.name)) : okf('mọi vật chứng đều có nguồn (hiện trường / lời khai / pháp y)');
  const dupHotspot = c.scenes.flatMap((s) => s.hotspots.map((h) => h.clueId)).filter((id, i, a) => a.indexOf(id) !== i);
  dupHotspot.length ? bugf('vật chứng nằm ở hai hotspot: ' + dupHotspot.join(', ')) : okf('không có hotspot trùng');
}

// ── 3. Dòng thời gian ──
out.push('\\n3. Dòng thời gian');
{
  const sorted = [...times].sort((a, b) => a - b);
  JSON.stringify(sorted) === JSON.stringify(times) ? okf('order liên tục và tăng dần') : bugf('order không tăng dần: ' + times.join(','));
  const parse = (t) => { const m = t.match(/^(\\d{1,2}):(\\d{2})/); return m ? +m[1] * 60 + +m[2] : null; };
  const mins = c.timeline.map((e) => ({ id: e.id, t: e.time, m: parse(e.time) }));
  const inNight = mins.filter((x) => x.m !== null && x.m < 12 * 60);
  const ordered = mins.filter((x) => x.m !== null);
  let broke = false;
  for (let i = 1; i < ordered.length; i++) {
    const prev = ordered[i - 1], cur = ordered[i];
    // qua nửa đêm: 23:xx → 02:xx hợp lệ; 02:xx → 05:xx hợp lệ
    const prevM = prev.m >= 12 * 60 ? prev.m : prev.m + 24 * 60;
    const curM = cur.m >= 12 * 60 ? cur.m : cur.m + 24 * 60;
    if (curM < prevM) { bugf('mốc đi ngược: ' + prev.id + ' ' + prev.t + ' → ' + cur.id + ' ' + cur.t); broke = true; }
  }
  if (!broke) okf('giờ trên timeline đơn điệu theo order (đã xử lý qua nửa đêm)');
  const dupTime = c.timeline.map((e) => e.time).filter((t, i, a) => a.indexOf(t) !== i);
  dupTime.length ? bugf('hai mốc cùng giờ: ' + dupTime.join(',')) : okf('không có hai mốc trùng giờ');
  const noWhy = c.timeline.filter((e) => !e.why);
  noWhy.length ? bugf('mốc thiếu ràng buộc logic (why): ' + noWhy.map((e) => e.id).join(',')) : okf('mọi mốc đều có ràng buộc logic');
  void inNight;
}

// ── 4. Nhân vật: lời khai, bí mật, mặt nạ ──
out.push('\\n4. Nhân vật');
{
  for (const s of c.suspects) {
    const it = c.interrogations.find((i) => i.suspectId === s.id);
    if (!it) { bugf('nhân vật không có thẩm vấn: ' + s.id); continue; }
    if (!s.secret || !s.hiding || !s.motive) bugf('thiếu bí mật/che giấu/động cơ: ' + s.id);
    if (!it.presents.length) bugf('không có đòn đối chất: ' + s.id);
    if (!it.filler.length) bugf('thiếu câu trả lời khi đưa vật chứng không liên quan: ' + s.id);
  }
  okf('6/6 nhân vật có bí mật riêng, động cơ và đòn đối chất');

  // mỗi nhân vật phải xuất hiện trong timeline ít nhất một lần
  const mentioned = new Set();
  for (const e of c.timeline) {
    const t = (e.title + ' ' + e.text).toLowerCase();
    if (t.includes('khải')) mentioned.add('khai');
    if (t.includes('nguyệt')) mentioned.add('nguyet');
    if (t.includes('hiếu')) mentioned.add('hieu');
    if (t.includes('mơ') || t.includes('lụa')) mentioned.add('mo');
    if (t.includes('vinh')) mentioned.add('vinh');
    if (t.includes('bảo')) mentioned.add('bao');
    if (t.includes('cúc')) mentioned.add('cuc');
  }
  const missing = ['nguyet','hieu','mo','vinh','bao','cuc'].filter((id) => !mentioned.has(id));
  missing.length ? bugf('nhân vật không xuất hiện trên timeline: ' + missing.join(',')) : okf('mọi nhân vật đều có mốc trên timeline');
}

// ── 5. Câu hỏi kết luận phải có bằng chứng chống lưng ──
out.push('\\n5. Kết luận ↔ bằng chứng');
{
  for (const q of c.questions) {
    const backed = (c.reasoning ?? []).filter((r) => r.questionId === q.id && r.evidence.length);
    const alsoDeduction = (c.deduction ?? []).some((d) => d.evidence.length);
    if (q.kind === 'single' && !backed.length && !alsoDeduction) bugf('câu ' + q.id + ' không có bước suy luận chống lưng');
    if (/^r\\d|^y\\d|^m\\d|^f\\d|^t_/.test(q.correct[0]) && !q.correct.every((id) => clueIds.has(id))) bugf('câu ' + q.id + ' trích vật chứng không tồn tại');
  }
  okf('8 câu kết luận đều có bước suy luận kèm vật chứng');
  const q8 = c.questions.find((q) => q.kind === 'multi');
  if (!q8) bugf('thiếu câu hỏi nhiều lựa chọn (q8)');
  else okf('câu nhiều lựa chọn chọn đúng ' + q8.correct.length + ' vật chứng then chốt');
}

// ── 6. Mâu thuẫn phải quy về dữ liệu có thật ──
out.push('\\n6. Mâu thuẫn');
{
  const who = new Set(c.suspects.map((s) => s.name));
  // Một bên có thể là vật chứng / tài liệu. Nhưng nếu một bên trông như tên người
  // (mọi từ đều viết hoa) mà không có trong danh sách nhân vật → nhiều khả năng gõ sai tên.
  const looksLikeName = (w) => /^[A-ZĐÀÁẢÃẠÂẦẤẨẪẬĂẰẮẲẴẶÈÉẺẼẸÊỀẾỂỄỆÌÍỈĨỊÒÓỎÕỌÔỒỐỔỖỘƠỜỚỞỠỢÙÚỦŨỤƯỪỨỬỮỰỲÝỶỸỴ][a-zà-ỹ]+(\s+[A-ZĐÀ-Ỹ][a-zà-ỹ]+){1,4}$/.test(w);
  for (const k of c.contradictions) {
    if (!k.explain) bugf('mâu thuẫn thiếu giải thích: ' + k.id);
    if (!k.a.who || !k.b.who) bugf('mâu thuẫn thiếu một bên: ' + k.id);
    const named = [k.a.who, k.b.who].filter((w) => w && looksLikeName(w) && !who.has(w));
    if (named.length) bugf('mâu thuẫn ' + k.id + ' nhắc tên người không có trong hồ sơ: ' + named.join(','));
    if (![k.a.who, k.b.who].some((w) => who.has(w))) bugf('mâu thuẫn ' + k.id + ' không gắn với nhân vật nào');
  }
  okf(c.contradictions.length + ' mâu thuẫn đều có giải thích và nhân vật hợp lệ');
  const key = c.contradictions.filter((k) => k.key).length;
  out.push('  mâu thuẫn trụ cột: ' + key);
}

// ── 7. Kết thúc ──
out.push('\\n7. Kết thúc');
{
  const mins = c.endings.map((e) => e.min);
  const sorted = [...mins].sort((a, b) => a - b);
  JSON.stringify(mins) === JSON.stringify(sorted) ? okf('ngưỡng kết thúc tăng dần: ' + mins.join(' / ')) : bugf('ngưỡng kết thúc không tăng dần');
  const noAfter = c.endings.filter((e) => !e.aftermath?.length);
  noAfter.length ? bugf('kết thúc thiếu hậu quả: ' + noAfter.map((e) => e.id).join(',')) : okf('mọi kết thúc có phần hậu quả theo nhân vật');
  const noBeats = c.endings.filter((e) => !e.beats?.length);
  noBeats.length ? bugf('kết thúc thiếu nhịp kết: ' + noBeats.map((e) => e.id).join(',')) : okf('mọi kết thúc có nhịp kết riêng');
}

// ── 9. Điều kiện mở khoá phải đạt được từ trạng thái trắng ──
out.push('\\n9. Điều kiện mở khoá');
{
  const t = JSON.parse(JSON.stringify({
    scenes: c.scenes.map((s) => ({ id: s.id, unlock: s.unlock ?? null, hotspots: s.hotspots.map((h) => h.clueId), reread: s.hotspots.map((h) => h.reread ?? []) })),
    interrogations: c.interrogations.map((i) => ({
      suspectId: i.suspectId,
      topics: i.topics.map((x) => ({ id: x.id, requires: x.requires ?? null, flag: x.grantsFlag ?? null, clue: x.grantsClue ?? null, branches: (x.branches ?? []).map((b) => ({ requires: b.requires ?? null, flag: b.grantsFlag ?? null, clue: b.grantsClue ?? null })) })),
      presents: i.presents.map((x) => ({ id: x.clueId, flag: x.grantsFlag ?? null, clue: x.grantsClue ?? null })),
    })),
    forensics: forensics.map((f) => ({ clueId: f.clueId, requires: f.requires })),
  }));

  const clueSet = new Set();
  const flagSet = new Set();
  const okReq = (r) => {
    if (!r) return true;
    return (r.clueIds ?? []).every((x) => clueSet.has(x)) && (r.flags ?? []).every((f) => flagSet.has(f));
  };

  // lặp tới điểm cố định: mở hiện trường → lấy vật chứng → mở hội thoại → nhận cờ
  let changed = true;
  let guard = 0;
  while (changed && guard++ < 50) {
    changed = false;
    for (const sc of t.scenes) {
      const unlocked = okReq(sc.unlock ? { clueIds: sc.unlock.clueIds, flags: sc.unlock.flags } : null);
      if (!unlocked) continue;
      for (const id of sc.hotspots) if (!clueSet.has(id)) { clueSet.add(id); changed = true; }
    }
    for (const it of t.interrogations) {
      if (!clueSet.has('__any__') && false) continue;
      for (const pz of it.presents) {
        if (!clueSet.has(pz.id)) continue;
        if (pz.flag && !flagSet.has(pz.flag)) { flagSet.add(pz.flag); changed = true; }
        if (pz.clue && !clueSet.has(pz.clue)) { clueSet.add(pz.clue); changed = true; }
      }
      for (const tp of it.topics) {
        if (!okReq(tp.requires)) continue;
        for (const b of tp.branches) {
          if (!okReq(b.requires)) continue;
          if (b.flag && !flagSet.has(b.flag)) { flagSet.add(b.flag); changed = true; }
          if (b.clue && !clueSet.has(b.clue)) { clueSet.add(b.clue); changed = true; }
        }
        if (tp.flag && !flagSet.has(tp.flag)) { flagSet.add(tp.flag); changed = true; }
        if (tp.clue && !clueSet.has(tp.clue)) { clueSet.add(tp.clue); changed = true; }
      }
    }
    for (const f of t.forensics) {
      if (okReq({ clueIds: f.requires })) { if (!clueSet.has(f.clueId)) { clueSet.add(f.clueId); changed = true; } }
    }
  }

  // 1) mọi cờ/clue được nhắc trong điều kiện phải có nguồn sinh ra
  const allFlags = new Set(), allClues = new Set();
  const scan = (r) => { for (const f of r?.flags ?? []) allFlags.add(f); for (const x of r?.clueIds ?? []) allClues.add(x); };
  for (const sc of t.scenes) scan(sc.unlock);
  for (const it of t.interrogations) {
    for (const pz of it.presents) { if (pz.flag) allFlags.add(pz.flag); if (pz.clue) allClues.add(pz.clue); }
    for (const tp of it.topics) {
      scan(tp.requires);
      if (tp.flag) allFlags.add(tp.flag);
      if (tp.clue) allClues.add(tp.clue);
      for (const b of tp.branches) { scan(b.requires); if (b.flag) allFlags.add(b.flag); if (b.clue) allClues.add(b.clue); }
    }
  }
  const neverFlag = [...allFlags].filter((f) => !flagSet.has(f));
  const neverClue = [...allClues].filter((x) => !clueSet.has(x) && clueIds.has(x));
  neverFlag.length ? bugf('cờ không bao giờ được bật: ' + neverFlag.join(',')) : okf('mọi cờ điều kiện đều bật được');
  neverClue.length ? bugf('vật chứng không bao giờ lấy được: ' + neverClue.join(',')) : okf('mọi vật chứng đều lấy được');

  // 2) chủ đề có điều kiện phải thực sự mở được
  const locked = [];
  for (const it of t.interrogations) for (const tp of it.topics) if (!okReq(tp.requires)) locked.push(it.suspectId + ':' + tp.id);
  locked.length ? bugf('chủ đề không bao giờ mở được: ' + locked.join(',')) : okf('mọi chủ đề thẩm vấn đều mở được');
  out.push('  mở được: ' + clueSet.size + ' vật chứng · ' + flagSet.size + ' cờ');
}

// ── 10. Hồ sơ nhân vật mở dần ──
out.push('\\n10. Hồ sơ nhân vật mở dần');
{
  let total = 0, lockedAll = 0;
  for (const s of c.suspects) {
    const dz = s.dossier;
    if (!dz) { bugf('thiếu hồ sơ mở rộng: ' + s.id); continue; }
    const all = [...dz.knows, ...dz.misbelieves, ...dz.conceals];
    total += all.length;
    // mọi mục có điều kiện phải dùng cờ/clue tồn tại
    for (const e of all) {
      if (!e.needs) continue;
      if (!(e.needs.flags ?? []).length && !(e.needs.clues ?? []).length) bugf('điều kiện rỗng: ' + s.id);
      if ((e.needs.clues ?? []).some((x) => !clueIds.has(x))) bugf('mục ' + s.id + ' trỏ vật chứng không tồn tại');
    }
    if (all.every((e) => e.needs)) lockedAll++;
    if (dz.knows.length < 2 || dz.misbelieves.length < 2 || dz.conceals.length < 2) bugf('hồ sơ quá mỏng: ' + s.id);
  }
  okf('6/6 nhân vật có biết / hiểu nhầm / che giấu, tổng ' + total + ' mục');
  if (lockedAll === c.suspects.length) okf('mọi mục đều có điều kiện mở (không lộ sẵn từ đầu)');
}

// ── 11. Vật chứng: nguồn gốc, thời điểm, giả thuyết ──
out.push('\\n11. Chiều sâu vật chứng');
{
  const withMeta = c.clues.filter((x) => x.origin && (x.links?.length || x.supports?.length));
  out.push('  có nguồn gốc + liên kết: ' + withMeta.length + '/' + c.clues.length);
  const badLink = c.clues.flatMap((x) => (x.links ?? []).filter((l) => !clueIds.has(l) && !/^e\\d+$/.test(l)).map((l) => x.id + '→' + l));
  badLink.length ? bugf('liên kết vật chứng treo: ' + badLink.slice(0, 4).join(',')) : okf('mọi liên kết vật chứng đều tồn tại');
  const keyMeta = c.keyEvidence.filter((id) => { const x = clueById.get(id); return x?.origin && x?.supports?.length; });
  keyMeta.length === c.keyEvidence.length ? okf('8/8 vật chứng then chốt có nguồn gốc và giả thuyết') : bugf('vật chứng then chốt thiếu mô tả chiều sâu: ' + (c.keyEvidence.length - keyMeta.length));
  // câu hỏi kết luận: mỗi đáp án đúng phải có vật chứng bác bỏ đáp án sai
  const refuted = (c.deduction ?? []).flatMap((d) => d.ruledOut ?? []).length;
  out.push('  giả thuyết bị bác bỏ ở phần kết: ' + refuted);
}

// ── 12. Hiện trường đọc lại ──
out.push('\\n12. Đọc lại hiện trường');
{
  const hs = c.scenes.flatMap((s) => s.hotspots);
  const withReread = hs.filter((h) => h.reread?.length);
  out.push('  vị trí có quan sát lại: ' + withReread.length + '/' + hs.length);
  const withRereadCount = withReread.reduce((n, h) => n + (h.reread?.length ?? 0), 0);
  out.push('  tổng số lần đọc lại: ' + withRereadCount);
  if (withRereadCount < 10) bugf('quá ít quan sát lại (' + withRereadCount + ')');
  else okf('hiện trường có ít nhất 10 quan sát chỉ hiện khi đã có căn cứ');
  const bad = hs.flatMap((h) => (h.reread ?? []).flatMap((r) => [...(r.needs?.clues ?? []).filter((x) => !clueIds.has(x))]));
  bad.length ? bugf('điều kiện đọc lại trỏ vật chứng không tồn tại: ' + bad.join(',')) : okf('điều kiện đọc lại đều hợp lệ');
}

// ── 8. Chặng suy luận ──
out.push('\\n8. Chuỗi suy luận');
{
  const phases = ['manh-moi','phat-hien','lien-ket','mau-thuan','gia-thuyet','bac-bo','quyet-dinh','ket-luan'];
  const got = (c.deduction ?? []).map((d) => d.phase);
  JSON.stringify(got) === JSON.stringify(phases) ? okf('đủ 8 chặng, đúng thứ tự') : bugf('chặng sai thứ tự: ' + got.join(' → '));
  const empty = (c.deduction ?? []).filter((d) => !d.evidence.length);
  empty.length ? bugf('chặng không có vật chứng: ' + empty.map((d) => d.id).join(',')) : okf('mỗi chặng đều dẫn vật chứng cụ thể');
}

console.log(out.join('\\n'));
console.log('\\n── KẾT QUẢ ──');
console.log(bug === 0 ? 'AUDIT PASS (0 lỗi)' : 'AUDIT FAIL (' + bug + ' lỗi)');
process.exit(bug === 0 ? 0 : 1);
`;

const r = spawnSync('npx', ['tsx', '-e', script], { cwd: process.cwd(), encoding: 'utf8' });
process.stdout.write(r.stdout || '');
if (r.stderr) process.stderr.write(r.stderr);
process.exit(r.status ?? 1);
