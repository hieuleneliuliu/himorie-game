import { useMemo, useState } from 'react';
import type { CaseData } from '../types';
import { scoreCase, useGame } from '../state/game';
import { Icon, Modal, cx } from './ui';
import { cue } from '../lib/audio';

export function Conclusion({ c, onResolved }: { c: CaseData; onResolved: () => void }) {
  const { progress, dispatch } = useGame();
  const p = progress(c.id);
  const [idx, setIdx] = useState(0);
  const [confirm, setConfirm] = useState(false);

  const questions = useMemo(() => {
    return c.questions.map((q) =>
      q.id === 'q8'
        ? {
            ...q,
            options: c.keyEvidence
              .map((id) => c.clues.find((x) => x.id === id))
              .filter((x): x is NonNullable<typeof x> => !!x && !!p?.clues.includes(x.id))
              .map((x) => ({ id: x.id, text: `${x.code} — ${x.name}` })),
          }
        : q,
    );
  }, [c, p]);

  const q = questions[idx];
  const answers = p?.answers ?? {};
  const answered = questions.filter((x) => (answers[x.id]?.length ?? 0) > 0).length;
  const required = questions.filter((x) => x.options.length > 0).length;
  const ready = questions.filter((x) => x.options.length === 0 || (answers[x.id]?.length ?? 0) > 0).length === questions.length;
  const current = answers[q.id] ?? [];
  const isMulti = q.kind === 'multi';

  const setVal = (id: string) => {
    const prev = answers[q.id] ?? [];
    let next: string[];
    if (isMulti) {
      if (prev.includes(id)) next = prev.filter((x) => x !== id);
      else if (q.id === 'q8' && prev.length >= 5) next = prev;
      else next = [...prev, id];
    } else {
      next = [id];
    }
    dispatch({ type: 'answer', caseId: c.id, qid: q.id, value: next });
    cue('hover');
  };

  // ── Độ chắc của hồ sơ trước khi trình: không tiết lộ đáp án, chỉ nói
  //    "bạn đang dẫn bao nhiêu chứng cứ cho những gì bạn khẳng định" ──
  const strength = useMemo(() => {
    if (!p) return { pct: 0, cited: 0, parts: [] as { label: string; ok: boolean; note: string }[] };
    const cite = (p.answers['q8'] ?? []).length;
    const parts = [
      { label: 'Vật chứng', ok: p.clues.length >= c.clues.length * 0.7, note: `${p.clues.length}/${c.clues.length}` },
      { label: 'Mâu thuẫn', ok: p.contradictions.length >= 5, note: `${p.contradictions.length}/${c.contradictions.length}` },
      { label: 'Liên hệ', ok: p.boardLinks.filter((k) => c.connections.some((cn) => [cn.a, cn.b].sort().join('|') === k)).length >= 6, note: `${p.boardLinks.filter((k) => c.connections.some((cn) => [cn.a, cn.b].sort().join('|') === k)).length}/${c.connections.length}` },
      { label: 'Dòng thời gian', ok: p.timelineCorrect >= c.timeline.length * 0.7, note: p.timelineSubmitted ? `${p.timelineCorrect}/${c.timeline.length}` : 'chưa đối chiếu' },
      { label: 'Vật chứng dẫn kèm', ok: cite >= 4, note: `${cite}/5` },
    ];
    const pct = Math.round((parts.filter((x) => x.ok).length / parts.length) * 100);
    return { pct, cited: cite, parts };
  }, [c, p]);

  const submit = () => {
    const score = scoreCase(c, p!).total;
    const ending = [...c.endings].sort((a, b) => b.min - a.min).find((e) => score >= e.min) ?? c.endings[0];
    // chốt kết luận: một tiếng dấu, không phải fanfare
    cue('stamp');
    dispatch({ type: 'finish', caseId: c.id, score, endingId: ending.id });
    setConfirm(false);
    onResolved();
  };

  return (
    <div className="mx-auto max-w-3xl">
      <header className="mb-6 border-b border-steel/40 pb-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="kicker mb-1">Báo cáo kết luận · {c.code}</div>
            <h1 className="t-display text-[26px] sm:text-[34px]">Trình hồ sơ lên cấp trên</h1>
          </div>
          <span className="stamp animate-stamp border-blood/60 text-[9px] text-ember">Mật · HS-001</span>
        </div>
        <p className="t-lead mt-2 max-w-2xl">
          Không có đáp án đúng duy nhất được máy tự động chọn. Điểm số của bạn phụ thuộc vào việc bạn đã tìm được gì và
          dùng nó để chứng minh như thế nào.
        </p>
      </header>

      <div className="mb-4 flex items-center gap-2">
        {questions.map((x, i) => {
          const done = (answers[x.id]?.length ?? 0) > 0;
          return (
            <button
              key={x.id}
              onClick={() => setIdx(i)}
              className={cx(
                'h-1.5 flex-1 transition-colors',
                i === idx ? 'bg-ember' : done ? 'bg-brass/60' : 'bg-steel/40',
              )}
              aria-label={`Câu ${i + 1}`}
            />
          );
        })}
      </div>

      <div className="mb-4 border border-steel/40 bg-coal/40 p-3">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="label !mb-0">Độ chắc của hồ sơ trước khi trình</span>
          <span className="font-mono text-[10px] text-brass">{rel(strength.pct)}</span>
        </div>
        <div className="mb-2 h-[3px] w-full overflow-hidden bg-steel/40">
          <div
            className="h-full transition-all duration-700"
            style={{ width: `${strength.pct}%`, background: strength.pct >= 80 ? '#5d7a5a' : strength.pct >= 60 ? '#b08d57' : '#b3352f' }}
          />
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          {strength.parts.map((x) => (
            <span key={x.label} className="flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.12em]">
              <span className={x.ok ? 'text-moss' : 'text-ember/80'}>{x.ok ? '■' : '□'}</span>
              <span className="text-ash">{x.label}</span>
              <span className={x.ok ? 'text-bone/70' : 'text-ash/70'}>{x.note}</span>
            </span>
          ))}
        </div>
        {strength.pct < 80 && (
          <p className="mt-2 text-[11px] leading-relaxed text-bone/60">
            Một kết luận đúng nhưng thiếu chứng cứ vẫn bị trả về. Bạn có thể trình ngay — hoặc quay lại hồ sơ để dựng
            thêm mắt xích.
          </p>
        )}
      </div>

      <div key={q.id} className="surface-paper animate-turn p-5 sm:p-7">
        <div className="mb-4 flex items-center justify-between border-b border-soot/25 pb-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-blood/70">
            Câu {idx + 1} / {questions.length}
          </span>
          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-soot/50">
            {isMulti ? 'chọn nhiều' : 'chọn một'}
          </span>
        </div>

        <h2 className="font-serif text-[19px] leading-snug text-soot sm:text-[21px]">{q.prompt}</h2>
        {q.hint && <p className="mt-1.5 font-serif text-[13px] italic text-soot/65">{q.hint}</p>}

        <div className="mt-4 space-y-1.5">
          {q.options.map((o, oi) => {
            const sel = current.includes(o.id);
            return (
              <button
                key={o.id}
                data-q={q.id}
                data-opt={o.id}
                onClick={() => setVal(o.id)}
                className={cx(
                  'flex w-full items-start gap-3 border px-3 py-2.5 text-left font-serif text-[14px] leading-[1.6] transition-colors',
                  sel
                    ? 'border-blood/70 bg-blood/10 text-soot'
                    : 'border-soot/20 text-soot/80 hover:border-soot/45 hover:bg-soot/5',
                )}
              >
                <span
                  className={cx(
                    'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border font-mono text-[10px]',
                    sel ? 'border-blood bg-blood text-ivory' : 'border-soot/35 text-soot/60',
                  )}
                >
                  {sel ? (isMulti ? '✓' : '●') : String.fromCharCode(65 + oi)}
                </span>
                <span>{o.text}</span>
              </button>
            );
          })}
          {q.options.length === 0 && (
            <p className="border border-soot/25 bg-soot/5 p-3 font-serif text-[13px] text-soot/70">
              Bạn chưa thu thập được vật chứng then chốt nào trong danh sách này — hãy quay lại khám hiện trường.
            </p>
          )}
        </div>

        {q.id === 'q8' && (
          <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.16em] text-ash">
            Đã chọn {current.length}/5 · chọn những vật chứng mà nếu thiếu, kết luận của bạn sẽ sụp đổ
          </p>
        )}

        <div className="mt-6 flex items-center justify-between border-t border-soot/25 pt-4">
          <button onClick={() => setIdx((i) => Math.max(0, i - 1))} disabled={idx === 0} className="btn btn-ink !px-3 !py-2 disabled:opacity-40">
            <Icon name="back" className="h-3.5 w-3.5" />
            Trước
          </button>
          {idx < questions.length - 1 ? (
            <button onClick={() => setIdx((i) => Math.min(questions.length - 1, i + 1))} className="btn btn-ink-solid !px-4 !py-2">
              Tiếp
              <Icon name="arrow" className="h-3.5 w-3.5" />
            </button>
          ) : (
            <button onClick={() => setConfirm(true)} className="btn btn-ink-solid !px-4 !py-2" disabled={!ready}>
              <Icon name="scale" className="h-3.5 w-3.5" />
              Trình kết luận
            </button>
          )}
        </div>
      </div>

      <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-ash">
        Đã trả lời {answered}/{required} câu
      </p>

      <Modal open={confirm} onClose={() => setConfirm(false)} title="Trình hồ sơ?" kicker="Không thể rút lại">
        <div className="mb-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          <MiniStat label="Câu trả lời" value={`${answered}/${questions.length}`} tone={answered === questions.length ? 'ok' : 'warn'} />
          <MiniStat label="Vật chứng dẫn" value={`${strength.cited}/5`} tone={strength.cited >= 4 ? 'ok' : 'warn'} />
          <MiniStat label="Điểm mạnh" value={`${strength.pct}%`} tone={strength.pct >= 80 ? 'ok' : 'warn'} />
          <MiniStat label="Gợi ý đã dùng" value={`${p?.hintsUsed ?? 0}`} tone="neutral" />
        </div>
        <p className="text-[13px] leading-relaxed text-bone/80">
          Kết luận sẽ được chấm điểm ngay và mở phần giải đáp toàn bộ vụ án. Bạn vẫn có thể quay lại đọc lại hồ sơ sau
          đó, nhưng điểm số của lần trình này sẽ được lưu vào bảng thành tích.
        </p>
        {strength.cited < 4 && (
          <p className="mt-2 border-l-2 border-ember/60 pl-3 text-[12px] leading-relaxed text-ember/90">
            Bạn mới dẫn {strength.cited} vật chứng then chốt. Nếu kết luận đúng mà chứng cứ mỏng, hồ sơ sẽ được ghi
            nhận là “đúng người — thiếu chứng cứ”, không phải kết luận hoàn chỉnh.
          </p>
        )}
        <div className="mt-4 flex gap-2">
          <button onClick={submit} className="btn btn-solid">Tôi chắc chắn</button>
          <button onClick={() => setConfirm(false)} className="btn btn-ghost">Xem lại</button>
        </div>
      </Modal>
    </div>
  );
}

function rel(pct: number) {
  return pct >= 80 ? 'vững' : pct >= 60 ? 'tạm được' : 'mỏng';
}

function MiniStat({ label, value, tone }: { label: string; value: string; tone: 'ok' | 'warn' | 'neutral' }) {
  return (
    <div className={cx('border px-2 py-1.5', tone === 'ok' ? 'border-moss/50 bg-moss/10' : tone === 'warn' ? 'border-ember/40 bg-ember/5' : 'border-steel/40 bg-coal/40')}>
      <div className="font-mono text-[8px] uppercase tracking-[0.14em] text-ash">{label}</div>
      <div className={cx('font-mono text-[13px]', tone === 'ok' ? 'text-moss' : tone === 'warn' ? 'text-ember' : 'text-bone')}>{value}</div>
    </div>
  );
}
