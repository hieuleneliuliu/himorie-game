import { useState } from 'react';
import type { CaseData } from '../types';
import { scoreCase, useGame } from '../state/game';
import { computeVerdict } from '../lib/verdict';
import { downloadBlob, renderPoster } from '../lib/poster';
import { Icon, SectionTitle, Stamp, cx } from './ui';

const fmtDate = (ms: number) =>
  new Date(ms).toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });

/** Lấy nhãn của đáp án người chơi đã chọn cho một câu. */
function optionText(c: CaseData, qid: string, id: string) {
  const q = c.questions.find((x) => x.id === qid);
  const o = q?.options?.find((x: { id: string }) => x.id === id);
  return o?.text ?? id;
}

export function Summary({ c, onBack, onResolve }: { c: CaseData; onBack: () => void; onResolve: () => void }) {
  const { progress, state } = useGame();
  const p = progress(c.id);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  if (!p?.completedAt) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-20 text-center">
        <p className="text-bone/70">Hồ sơ chưa được trình kết luận — chưa có gì để tổng kết.</p>
        <button onClick={onBack} className="btn btn-ghost mt-4">Quay lại</button>
      </div>
    );
  }

  const score = scoreCase(c, p);
  const { verdict, rightCount, allRight } = computeVerdict(c, p);
  const deduction = c.deduction ?? [];
  const keyContra = c.contradictions.filter((k) => k.key);
  const found = new Set(p.contradictions);

  const evidence = c.keyEvidence.map((id) => {
    const cl = c.clues.find((x) => x.id === id);
    return { code: cl?.code ?? id, name: cl?.name ?? id, found: p.clues.includes(id) };
  });

  const killerText = optionText(c, 'q2', (p.answers['q2'] ?? [])[0] ?? '');
  const motiveText = optionText(c, 'q4', (p.answers['q4'] ?? [])[0] ?? '');
  // Sáu nhịp quyết định của đêm 17 — không phải sáu mốc đầu tiên
  const KEY_BEATS = ['21:58', '23:17', '02:00', '02:14', '05:00', '09:20'];
  const chronology = (() => {
    const sorted = [...c.timeline].sort((a, b) => a.order - b.order);
    const picked = KEY_BEATS.map((t) => sorted.find((e) => e.time.startsWith(t))).filter(Boolean);
    const list = picked.length >= 5 ? (picked as typeof sorted) : sorted.slice(0, 6);
    return list.map((e) => `${e.time} — ${e.title}`);
  })();

  const killerOk = (p.answers['q2'] ?? [])[0] === c.questions.find((q) => q.id === 'q2')?.correct[0];
  const motiveOk = (p.answers['q4'] ?? [])[0] === c.questions.find((q) => q.id === 'q4')?.correct[0];

  // Nhãn ngắn để vừa cột hẹp trên mobile; thứ tự khớp score.detail của scoreCase()
  const SHORT = ['vật chứng', 'liên hệ', 'mâu thuẫn', 'thời gian', 'kết luận'];
  const validLinks = p.boardLinks.filter((k) => c.connections.some((cn) => [cn.a, cn.b].sort().join('|') === k)).length;
  const totals = {
    clues: p.clues.length,
    cluesTotal: c.clues.length,
    contradictions: p.contradictions.length,
    contradictionsTotal: c.contradictions.length,
    timeline: p.timelineSubmitted ? p.timelineCorrect : 0,
    timelineTotal: c.timeline.length,
    links: validLinks,
    linksTotal: c.connections.length,
  };
  const scoreParts = score.detail.map((d, i) => ({ label: SHORT[i] ?? d.label.toLowerCase(), value: d.got, max: d.max }));

  const textSummary = [
    `HIMORIE: HỒ SƠ MẬT — ${c.title} (Hồ sơ ${c.code ?? '001'})`,
    `Điểm điều tra: ${score.total}/100 · ${verdict.label}`,
    `Kết luận: ${killerText}`,
    `Động cơ: ${motiveText}`,
    `Hoàn thành lúc ${fmtDate(p.completedAt!)} (chỉ để tham khảo)`,
    'Ảnh tổng kết chứa lời giải — cân nhắc trước khi chia sẻ.',
  ].join('\n');

  const download = async () => {
    setBusy(true);
    setErr(null);
    try {
      const blob = await renderPoster({
        caseTitle: c.title,
        caseCode: c.code ?? '001',
        caseSubtitle: c.subtitle,
        completedAt: p.completedAt!,
        startedAt: p.startedAt,
        score: score.total,
        scoreParts,
        verdictLabel: verdict.label,
        verdictNote: verdict.note,
        deduction: deduction.map((d) => ({ phase: c.deductionPhaseLabel?.[d.phase] ?? d.phase, title: d.title })),
        evidence,
        totals,
        contradictions: keyContra.map((k) => ({ label: `${k.a.who} ↔ ${k.b.who}`, found: found.has(k.id) })),
        conclusion: { killer: killerText, motive: motiveText, chronology },
        playerName: state.player.name || undefined,
      });
      downloadBlob(blob, `himorie-ho-so-${c.code ?? '001'}-${score.total}diem.png`);
    } catch {
      setErr('Không tạo được ảnh. Trình duyệt có thể đã chặn canvas — thử chụp màn hình trực tiếp.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-5" data-summary>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <button onClick={onBack} className="hud-line flex items-center gap-1.5 hover:text-brass">
          <Icon name="back" className="h-3 w-3" /> Về màn kết
        </button>
        <button onClick={onResolve} className="hud-line ml-auto hover:text-brass">Xem lại chuỗi suy luận đầy đủ</button>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-2 border border-ember/40 bg-ember/10 px-3 py-2">
        <Icon name="scale" className="h-3.5 w-3.5 shrink-0 text-ember" />
        <p className="min-w-0 flex-1 text-[11.5px] leading-relaxed text-ember/90">
          Ảnh tổng kết chứa <b>lời giải của toàn bộ vụ án</b>. Hãy cân nhắc trước khi đăng công khai — người
          chơi khác vẫn có thể đang điều tra hồ sơ này.
        </p>
      </div>

      {/* ── TẤM ẢNH TỔNG KẾT ── */}
      <div id="himorie-poster" className="border border-brass/40 bg-gradient-to-b from-[#0a0a0c] via-[#121317] to-[#0d0e12] p-5 sm:p-8">
        <div className="flex items-start justify-between gap-3 border-b border-steel/40 pb-4">
          <div className="flex items-center gap-3">
            <span className="relative flex h-10 w-10 items-center justify-center border border-brass/60">
              <span className="font-serif text-base text-brass">H</span>
              <span className="absolute -bottom-px -right-px h-1.5 w-1.5 bg-ember" />
            </span>
            <div>
              <div className="font-serif text-lg tracking-[0.18em] text-ivory">HIMORIE</div>
              <div className="font-mono text-[8.5px] uppercase tracking-[0.28em] text-ash">Hồ sơ mật · Phòng PC07</div>
            </div>
          </div>
          <Stamp tone="brass">{allRight ? 'Đã phá án' : 'Đã trình hồ sơ'}</Stamp>
        </div>

        <div className="mt-5">
          <div className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-ash">Hồ sơ {c.code ?? '001'}</div>
          <h1 className="mt-1 font-serif text-2xl leading-tight text-ivory sm:text-3xl">{c.title}</h1>
          {c.subtitle && <p className="mt-1 text-[12px] text-ash">{c.subtitle}</p>}
          {state.player.name && (
            <p className="mt-2 text-[10px] leading-relaxed text-ash" data-player>
              <span className="font-mono uppercase tracking-[0.14em]">Điều tra viên</span>{' '}
              <span className="break-words text-bone/80">{state.player.name}</span>
            </p>
          )}
        </div>

        <div className="mt-5 flex flex-col gap-3 border-y border-steel/40 py-4 sm:flex-row sm:flex-wrap sm:items-end sm:gap-x-6">
          <div>
            <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-ash">Điểm điều tra</div>
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-5xl leading-none text-brass">{score.total}</span>
              <span className="font-mono text-[11px] text-ash">/ 100</span>
            </div>
          </div>
          <div className="grid w-full flex-1 grid-cols-2 gap-x-4 gap-y-1 sm:w-auto sm:grid-cols-3">
            {scoreParts.map((s) => (
              <div key={s.label} className="flex items-baseline justify-between gap-2 border-b border-steel/25 pb-0.5">
                <span className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-ash">{s.label}</span>
                <span className={cx('font-mono text-[10px]', s.value / s.max >= 0.7 ? 'text-bone' : 'text-ash')}>
                  {Math.round(s.value)}/{s.max}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[9px] uppercase tracking-[0.1em] text-ash" data-totals>
          <span>vật chứng thu thập <b className="text-bone/80">{totals.clues}/{totals.cluesTotal}</b></span>
          <span>mâu thuẫn <b className="text-bone/80">{totals.contradictions}/{totals.contradictionsTotal}</b></span>
          <span>dòng thời gian <b className="text-bone/80">{totals.timeline}/{totals.timelineTotal}</b></span>
          <span>liên hệ <b className="text-bone/80">{totals.links}/{totals.linksTotal}</b></span>
        </div>

        <div className="mt-4">
          <div className={cx('font-mono text-[10px] uppercase tracking-[0.18em]', verdict.tone === 'good' ? 'text-brass' : verdict.tone === 'bad' ? 'text-ember' : 'text-bone/80')}>
            {verdict.label} · {rightCount}/{c.questions.length} câu đúng
          </div>
          <p className="mt-1 text-[12px] leading-relaxed text-bone/70">{verdict.note}</p>
        </div>

        {/* 8 chặng */}
        <div className="mt-6">
          <div className="mb-2 flex items-center justify-between border-t border-steel/40 pt-3">
            <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-brass">Chuỗi suy luận</span>
            <span className="font-mono text-[9px] text-ash">{deduction.length} chặng</span>
          </div>
          <ol className="grid gap-x-5 gap-y-1.5 sm:grid-cols-2">
            {deduction.map((d, i) => (
              <li key={d.id} className="flex gap-2">
                <span className="mt-[3px] font-mono text-[9px] text-brass/80">{String(i + 1).padStart(2, '0')}</span>
                <span className="min-w-0">
                  <span className="block text-[11.5px] leading-snug text-bone/90">{d.title}</span>
                  <span className="block font-mono text-[8px] uppercase tracking-[0.12em] text-ash">
                    {c.deductionPhaseLabel?.[d.phase] ?? d.phase}
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </div>

        {/* vật chứng */}
        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between border-t border-steel/40 pt-3">
            <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-brass">{evidence.length} vật chứng then chốt</span>
            <span className="font-mono text-[9px] text-ash">
              đã thu thập {evidence.filter((e) => e.found).length}/{evidence.length}
            </span>
          </div>
          <div className="grid gap-x-4 gap-y-1 sm:grid-cols-2">
            {evidence.map((e) => (
              <div key={e.code} className="flex items-baseline gap-2">
                <span className={cx('shrink-0 font-mono text-[9px]', e.found ? 'text-brass' : 'text-steel')}>{e.found ? e.code : '· · ·'}</span>
                <span className={cx('truncate text-[11.5px]', e.found ? 'text-bone/85' : 'text-ash/50 line-through')}>
                  {e.found ? e.name : 'chưa thu thập'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* mâu thuẫn */}
        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between border-t border-steel/40 pt-3">
            <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-brass">{keyContra.length} mâu thuẫn trụ cột</span>
            <span className="font-mono text-[9px] text-ash">
              đã đối chiếu {keyContra.filter((k) => found.has(k.id)).length}/{keyContra.length}
            </span>
          </div>
          <ul className="grid gap-x-4 gap-y-1 sm:grid-cols-2">
            {keyContra.map((k) => (
              <li key={k.id} className="flex gap-2">
                <span className={cx('mt-[2px] font-mono text-[10px]', found.has(k.id) ? 'text-brass' : 'text-steel')}>
                  {found.has(k.id) ? '✓' : '○'}
                </span>
                <span className={cx('text-[11px] leading-snug', found.has(k.id) ? 'text-bone/85' : 'text-ash/50')}>
                  {k.a.who} ↔ {k.b.who}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* kết luận */}
        <div className="mt-5 border-t border-steel/40 pt-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-brass">Kết luận</span>
            <span className="font-mono text-[9px] text-ash">đối chiếu đáp án</span>
          </div>
          <div className="space-y-1.5">
            <div className="flex items-start gap-2">
              <span className={cx('mt-[3px] font-mono text-[10px]', killerOk ? 'text-moss' : 'text-ember')}>{killerOk ? '✓' : '✕'}</span>
              <p className="text-[12px] leading-relaxed text-bone/85">
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-ash">người chịu trách nhiệm · </span>
                {killerText || '—'}
              </p>
            </div>
            <div className="flex items-start gap-2">
              <span className={cx('mt-[3px] font-mono text-[10px]', motiveOk ? 'text-moss' : 'text-ember')}>{motiveOk ? '✓' : '✕'}</span>
              <p className="text-[12px] leading-relaxed text-bone/85">
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-ash">động cơ · </span>
                {motiveText || '—'}
              </p>
            </div>
            <div className="pl-[18px]">
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-ash">diễn biến</span>
              <ul className="mt-1 space-y-0.5">
                {chronology.map((t) => (
                  <li key={t} className="text-[11.5px] leading-snug text-bone/70">· {t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-steel/40 pt-3">
          <span className="font-mono text-[9px] text-ash">
            HOÀN THÀNH {fmtDate(p.completedAt!)} · thời điểm chỉ để tham khảo
          </span>
          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-ember/80">⚠ chứa lời giải</span>
        </div>
      </div>

      {/* ── HÀNH ĐỘNG ── */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button onClick={download} disabled={busy} className="btn btn-primary" data-download-poster>
          <Icon name="doc" className="h-3.5 w-3.5" /> {busy ? 'Đang tạo ảnh…' : 'Tải ảnh PNG'}
        </button>
        <button
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(textSummary);
              setCopied(true);
              setTimeout(() => setCopied(false), 2200);
            } catch {
              setErr('Trình duyệt không cho phép sao chép tự động.');
            }
          }}
          className="btn btn-ghost"
          data-copy-summary
        >
          <Icon name="link" className="h-3.5 w-3.5" /> {copied ? 'Đã sao chép' : 'Sao chép mô tả'}
        </button>
        <span className="font-mono text-[9.5px] leading-relaxed text-ash">
          Ảnh chứa lời giải — cân nhắc trước khi chia sẻ.
        </span>
      </div>
      {err && <p className="mt-2 border border-ember/50 bg-ember/10 px-3 py-2 text-[12px] text-ember">{err}</p>}

      <div className="mt-6">
        <SectionTitle kicker="Nhắc lại" title="Ảnh tổng kết có gì" />
        <ul className="space-y-1.5 text-[12px] leading-relaxed text-bone/70">
          <li>· Có mã hồ sơ, điểm điều tra và bảng điểm theo từng mục.</li>
          <li>· Có toàn bộ 8 chặng suy luận, để đối chiếu với lời giải chính thức.</li>
          <li>· Có danh sách vật chứng then chốt đã thu thập và mâu thuẫn đã đối chiếu.</li>
          <li>· Có kết luận về người chịu trách nhiệm, động cơ và diễn biến, kèm dấu ✓/✕ khi đối chiếu đáp án.</li>
        </ul>
      </div>
    </div>
  );
}
