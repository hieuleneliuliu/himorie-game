// Vẽ "ảnh tổng kết" bằng Canvas 2D — không dùng thư viện ngoài, không phụ thuộc
// ảnh chụp màn hình của hệ điều hành. Nội dung lấy từ chính dữ liệu đã chơi.

export interface PosterInput {
  caseTitle: string;
  caseCode: string;
  caseSubtitle?: string;
  completedAt: number;
  startedAt: number;
  score: number;
  scoreParts: { label: string; value: number; max: number }[];
  verdictLabel: string;
  verdictNote: string;
  deduction: { phase: string; title: string }[];
  evidence: { code: string; name: string; found: boolean }[];
  /** Số liệu tổng của lượt chơi hiện tại — tách khỏi "vật chứng then chốt" */
  totals: {
    clues: number;
    cluesTotal: number;
    contradictions: number;
    contradictionsTotal: number;
    timeline: number;
    timelineTotal: number;
    links: number;
    linksTotal: number;
  };
  contradictions: { label: string; found: boolean }[];
  conclusion: { killer: string; motive: string; chronology: string[] };
  playerName?: string;
  redacted?: boolean; // chưa hoàn chỉnh ⇒ che phần kết luận
}

const W = 1080;
const PAD = 64;
const INK = '#0a0a0c';
const COAL = '#121317';
const PAPER = '#e9e2d2';
const BONE = '#d8d2c4';
const ASH = '#8b8d95';
const BRASS = '#b08d57';
const EMBER = '#b3352f';
const STEEL = '#3a3e4a';

type Ctx = CanvasRenderingContext2D;

function font(ctx: Ctx, weight: string, size: number, family: 'serif' | 'sans' | 'mono') {
  const fam =
    family === 'serif' ? '"Playfair Display", Georgia, serif'
      : family === 'mono' ? '"IBM Plex Mono", ui-monospace, monospace'
        : '"Be Vietnam Pro", system-ui, sans-serif';
  ctx.font = `${weight} ${size}px ${fam}`;
}

function wrap(ctx: Ctx, text: string, maxWidth: number): string[] {
  // Từ dài hơn cả dòng (tên không dấu cách, URL) được cắt cứng để không tràn khung.
  const words = text.split(/\s+/).flatMap((w) => {
    if (ctx.measureText(w).width <= maxWidth) return [w];
    const parts: string[] = [];
    let cur = '';
    for (const ch of w) {
      if (ctx.measureText(cur + ch).width > maxWidth && cur) {
        parts.push(cur);
        cur = ch;
      } else cur += ch;
    }
    if (cur) parts.push(cur);
    return parts;
  });
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    const test = cur ? `${cur} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && cur) {
      lines.push(cur);
      cur = w;
    } else {
      cur = test;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

export async function renderPoster(input: PosterInput): Promise<Blob> {
  // Chờ font hệ thống tải xong để chữ trong ảnh đúng kiểu
  try {
    await (document as Document & { fonts?: { ready: Promise<unknown> } }).fonts?.ready;
  } catch {
    /* bỏ qua */
  }

  const measure = document.createElement('canvas').getContext('2d')!;
  void measure;

  function paint(ctx: Ctx, totalH: number): number {
  const H = totalH;

  // ── nền ──
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, INK);
  g.addColorStop(0.5, COAL);
  g.addColorStop(1, '#0d0e12');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // vignette nhẹ
  const rad = ctx.createRadialGradient(W / 2, H * 0.35, 100, W / 2, H * 0.35, H * 0.75);
  rad.addColorStop(0, 'rgba(176,141,87,0.06)');
  rad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rad;
  ctx.fillRect(0, 0, W, H);

  // khung
  ctx.strokeStyle = 'rgba(176,141,87,0.35)';
  ctx.lineWidth = 2;
  ctx.strokeRect(24, 24, W - 48, H - 48);
  ctx.strokeStyle = 'rgba(58,62,74,0.5)';
  ctx.lineWidth = 1;
  ctx.strokeRect(34, 34, W - 68, H - 68);

  let y = 96;

  // ── header ──
  ctx.fillStyle = BRASS;
  ctx.fillRect(PAD, y - 8, 4, 34);
  font(ctx, '600', 26, 'serif');
  ctx.fillStyle = PAPER;
  ctx.fillText('HIMORIE', PAD + 20, y + 20);
  font(ctx, '400', 15, 'mono');
  ctx.fillStyle = ASH;
  ctx.fillText('HỒ SƠ MẬT · PHÒNG PC07', PAD + 20, y + 46);

  // trạng thái
  font(ctx, '600', 15, 'mono');
  const badge = input.redacted ? 'CHƯA HOÀN THÀNH' : 'ĐÃ PHÁ ÁN';
  const bw = ctx.measureText(badge).width + 34;
  ctx.strokeStyle = input.redacted ? 'rgba(179,53,47,0.7)' : 'rgba(176,141,87,0.8)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(W - PAD - bw, y - 2, bw, 34);
  ctx.fillStyle = input.redacted ? EMBER : BRASS;
  ctx.fillText(badge, W - PAD - bw + 17, y + 21);

  y += 86;

  // ── tiêu đề hồ sơ ──
  font(ctx, '400', 13, 'mono');
  ctx.fillStyle = ASH;
  ctx.fillText(`HỒ SƠ ${input.caseCode}`, PAD, y);
  y += 34;
  font(ctx, '600', 46, 'serif');
  ctx.fillStyle = '#f5f0e4';
  const titleLines = wrap(ctx, input.caseTitle, W - PAD * 2);
  for (const l of titleLines) {
    ctx.fillText(l, PAD, y + 34);
    y += 56;
  }
  if (input.caseSubtitle) {
    font(ctx, '400', 20, 'sans');
    ctx.fillStyle = ASH;
    ctx.fillText(input.caseSubtitle, PAD, y + 12);
    y += 34;
  }
  y += 26;

  // ── điểm ──
  ctx.fillStyle = 'rgba(176,141,87,0.12)';
  ctx.fillRect(PAD, y, W - PAD * 2, 3);
  y += 40;

  font(ctx, '600', 64, 'serif');
  ctx.fillStyle = BRASS;
  const scoreText = String(input.score);
  ctx.fillText(scoreText, PAD, y + 48);
  const scoreW = Math.max(ctx.measureText(scoreText).width, 150);
  font(ctx, '400', 20, 'mono');
  ctx.fillStyle = ASH;
  ctx.fillText('/ 100 · ĐIỂM ĐIỀU TRA', PAD + scoreW + 18, y + 44);
  y += 62;

  // điểm thành phần: một dải riêng bên dưới, không chồng lên điểm tổng
  font(ctx, '400', 15, 'mono');
  const parts = input.scoreParts
    .map((part) => ({ shown: Math.round(part.value), max: part.max, label: part.label.toUpperCase() }))
    .map((part) => `${part.label} ${part.shown}/${part.max}`)
    .join('   ·   ');
  ctx.fillStyle = 'rgba(139,141,149,0.95)';
  for (const line of wrap(ctx, parts, W - PAD * 2)) {
    ctx.fillText(line, PAD, y + 12);
    y += 24;
  }
  y += 14;

  // ── dải số liệu tổng (phân biệt rõ với "vật chứng then chốt") ──
  font(ctx, '400', 15, 'mono');
  const totals = [
    `VẬT CHỨNG THU THẬP ${input.totals.clues}/${input.totals.cluesTotal}`,
    `MÂU THUẪN ${input.totals.contradictions}/${input.totals.contradictionsTotal}`,
    `DÒNG THỜI GIAN ${input.totals.timeline}/${input.totals.timelineTotal}`,
    `LIÊN HỆ ${input.totals.links}/${input.totals.linksTotal}`,
  ].join('   ·   ');
  ctx.fillStyle = 'rgba(139,141,149,0.95)';
  for (const line of wrap(ctx, totals, W - PAD * 2)) {
    ctx.fillText(line, PAD, y + 12);
    y += 24;
  }
  y += 26;

  // ── đánh giá ──
  font(ctx, '600', 20, 'mono');
  ctx.fillStyle = input.redacted ? EMBER : BRASS;
  ctx.fillText(input.verdictLabel, PAD, y + 14);
  y += 34;
  font(ctx, '400', 21, 'sans');
  ctx.fillStyle = BONE;
  for (const l of wrap(ctx, input.verdictNote, W - PAD * 2)) {
    ctx.fillText(l, PAD, y + 22);
    y += 31;
  }
  y += 26;

  const sectionTitle = (label: string, right?: string) => {
    ctx.fillStyle = 'rgba(58,62,74,0.8)';
    ctx.fillRect(PAD, y, W - PAD * 2, 1);
    y += 26;
    font(ctx, '500', 14, 'mono');
    ctx.fillStyle = BRASS;
    ctx.fillText(label.toUpperCase(), PAD, y);
    if (right) {
      ctx.fillStyle = ASH;
      const w = ctx.measureText(right).width;
      ctx.fillText(right, W - PAD - w, y);
    }
    y += 26;
  };

  // ── chuỗi suy luận ──
  if (input.deduction.length) {
    sectionTitle('Chuỗi suy luận', `${input.deduction.length} chặng`);
    input.deduction.forEach((step, i) => {
      font(ctx, '600', 15, 'mono');
      ctx.fillStyle = BRASS;
      ctx.fillText(String(i + 1).padStart(2, '0'), PAD, y + 18);
      font(ctx, '500', 20, 'sans');
      ctx.fillStyle = PAPER;
      const lines = wrap(ctx, step.title, W - PAD * 2 - 66);
      let yy = y;
      for (const l of lines) {
        ctx.fillText(l, PAD + 46, yy + 18);
        yy += 27;
      }
      font(ctx, '400', 13, 'mono');
      ctx.fillStyle = ASH;
      ctx.fillText(step.phase.toUpperCase(), PAD + 46, yy + 14);
      y = yy + 32;
    });
    y += 10;
  }

  // ── vật chứng ──
  if (input.evidence.length) {
    sectionTitle(
      `${input.evidence.length} vật chứng then chốt`,
      `đã thu thập ${input.evidence.filter((e) => e.found).length}/${input.evidence.length}`,
    );
    const colW = (W - PAD * 2) / 2;
    input.evidence.forEach((e, i) => {
      const col = i % 2;
      if (col === 0 && i > 0) y += 34;
      const x = PAD + col * colW;
      font(ctx, '400', 14, 'mono');
      ctx.fillStyle = e.found ? BRASS : STEEL;
      ctx.fillText(e.found ? e.code : '· · ·', x, y + 16);
      font(ctx, '400', 16, 'sans');
      ctx.fillStyle = e.found ? BONE : 'rgba(139,141,149,0.5)';
      const label = e.found ? e.name : 'chưa thu thập';
      const lines = wrap(ctx, label, colW - 90);
      ctx.fillText(lines[0] ?? '', x + 76, y + 16);
    });
    y += 40;
  }

  // ── mâu thuẫn ──
  if (input.contradictions.length) {
    sectionTitle(
      `${input.contradictions.length} mâu thuẫn trụ cột`,
      `đã đối chiếu ${input.contradictions.filter((k) => k.found).length}/${input.contradictions.length}`,
    );
    for (const k of input.contradictions) {
      font(ctx, '600', 14, 'mono');
      ctx.fillStyle = k.found ? BRASS : STEEL;
      ctx.fillText(k.found ? '✓' : '○', PAD, y + 16);
      font(ctx, '400', 17, 'sans');
      ctx.fillStyle = k.found ? BONE : 'rgba(139,141,149,0.55)';
      const lines = wrap(ctx, k.label, W - PAD * 2 - 40);
      let yy = y;
      for (const l of lines) {
        ctx.fillText(l, PAD + 30, yy + 16);
        yy += 24;
      }
      y = yy + 8;
    }
    y += 12;
  }

  // ── kết luận ──
  sectionTitle('Kết luận', input.redacted ? 'chưa mở' : 'đã trình');
  if (input.redacted) {
    font(ctx, '400', 18, 'sans');
    ctx.fillStyle = ASH;
    for (const l of wrap(ctx, 'Phần kết luận chỉ hiện trên ảnh tổng kết khi hồ sơ đã được trình và chấm điểm.', W - PAD * 2)) {
      ctx.fillText(l, PAD, y + 20);
      y += 28;
    }
  } else {
    font(ctx, '400', 22, 'sans');
    ctx.fillStyle = PAPER;
    for (const l of wrap(ctx, `Người chịu trách nhiệm: ${input.conclusion.killer}`, W - PAD * 2)) {
      ctx.fillText(l, PAD, y + 18);
      y += 32;
    }
    y += 8;
    font(ctx, '400', 19, 'sans');
    ctx.fillStyle = BONE;
    for (const l of wrap(ctx, `Động cơ: ${input.conclusion.motive}`, W - PAD * 2)) {
      ctx.fillText(l, PAD, y + 16);
      y += 27;
    }
    y += 34;
    font(ctx, '600', 14, 'mono');
    ctx.fillStyle = ASH;
    ctx.fillText('DIỄN BIẾN', PAD, y + 14);
    y += 40;
    font(ctx, '400', 18, 'sans');
    ctx.fillStyle = BONE;
    for (const l of input.conclusion.chronology) {
      const lines = wrap(ctx, `· ${l}`, W - PAD * 2);
      for (const x of lines) {
        ctx.fillText(x, PAD, y + 14);
        y += 26;
      }
    }
  }

  // ── footer ──
  y += 26;
  ctx.fillStyle = 'rgba(58,62,74,0.8)';
  ctx.fillRect(PAD, y, W - PAD * 2, 1);
  y += 26;
  font(ctx, '400', 14, 'mono');
  ctx.fillStyle = ASH;
  const stamp = `HOÀN THÀNH ${new Date(input.completedAt).toLocaleString('vi-VN', {
    day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit',
  })}`;
  ctx.fillText(stamp, PAD, y);
  const note = 'thời điểm chỉ để tham khảo';
  let nw = ctx.measureText(note).width;
  ctx.fillText(note, W - PAD - nw, y);
  y += 26;
  font(ctx, '400', 13, 'mono');
  ctx.fillStyle = 'rgba(179,53,47,0.85)';
  ctx.fillText('⚠ ẢNH CHỨA LỜI GIẢI — CÂN NHẮC TRƯỚC KHI CHIA SẺ', PAD, y);
  if (input.playerName) {
    font(ctx, '400', 13, 'mono');
    ctx.fillStyle = ASH;
    const pn = `điều tra viên ${input.playerName}`;
    const w = ctx.measureText(pn).width;
    ctx.fillText(pn, W - PAD - w, y);
  }

    return y + 46;
  }

  // Lần 1: vẽ nháp trên canvas đủ cao để biết chính xác cần bao nhiêu chiều cao.
  const probe = document.createElement('canvas').getContext('2d')!;
  const needed = Math.round(paint(probe, 3000));

  // Lần 2: vẽ thật trên canvas đúng kích thước — không cắt, không thừa khoảng trắng.
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = Math.max(needed, 900);
  const ctx = canvas.getContext('2d')!;
  paint(ctx, canvas.height);

  return new Promise<Blob>((resolve) => canvas.toBlob((b) => resolve(b!), 'image/png'));
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
