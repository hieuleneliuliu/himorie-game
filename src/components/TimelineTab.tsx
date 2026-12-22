import { useMemo, useState } from 'react';
import type { CaseData, TimelineEvent } from '../types';
import { useGame } from '../state/game';
import { SectionTitle, Stamp, cx } from './ui';
import { cue } from '../lib/audio';

function shuffle<T>(arr: T[], seed = 7): T[] {
  const a = [...arr];
  let s = seed;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 1103515245 + 12345) % 2147483648;
    const j = s % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const TRUTH_LABEL: Record<TimelineEvent['truth'], string> = {
  'xac-thuc': 'xác thực',
  'loi-khai': 'lời khai',
  'suy-luan': 'suy luận',
};

export function TimelineTab({ c }: { c: CaseData }) {
  const { progress, dispatch } = useGame();
  const p = progress(c.id);
  const initial = useMemo(() => shuffle(c.timeline, 13), [c]);

  const [order, setOrder] = useState<string[]>(p?.timelineOrder ?? initial.map((e) => e.id));
  const [checked, setChecked] = useState(!!p?.timelineSubmitted);
  const [dragging, setDragging] = useState<string | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);

  const events = order.map((id) => c.timeline.find((e) => e.id === id)!).filter(Boolean);
  const correctCount = events.filter((e, i) => e.order === i + 1).length;
  const wrong = events.filter((e, i) => e.order !== i + 1);
  const allRight = correctCount === events.length;

  /**
   * Chẩn đoán lỗi cho một mốc đang nằm sai chỗ:
   *  - 'order'  : lệch một nhịp — thứ tự gần đúng, chỉ cần đổi chỗ với mốc liền kề.
   *  - 'reason' : lệch xa, hoặc mốc là dữ liệu xác thực bị đặt cạnh một mốc loại trừ nó
   *               ⇒ sai ở chỗ hiểu sự kiện, không phải sai ở chỗ xếp hàng.
   * Không tiết lộ vị trí đúng: chỉ nói mốc thuộc loại lỗi nào và nên đọc lại dữ kiện nào.
   */
  const diag = (e: TimelineEvent, i: number): { kind: 'order' | 'reason'; label: string; hint: string } => {
    const target = e.order - 1;
    const shift = i - target;
    if (Math.abs(shift) <= 1) {
      return {
        kind: 'order',
        label: 'lỗi thứ tự',
        hint: 'Mốc này gần đúng chỗ rồi — nó chỉ lệch một nhịp so với mốc liền kề. Hãy so sánh trực tiếp với mốc đứng ngay trước và ngay sau nó.',
      };
    }
    if (e.truth === 'xac-thuc') {
      return {
        kind: 'reason',
        label: 'lỗi suy luận',
        hint: 'Đây là dữ liệu xác thực — giờ của nó không phụ thuộc vào lời ai khai. Nếu nó đang nằm ở đoạn này, nghĩa là bạn đã gán nó vào sai sự kiện, chứ không phải chỉ xếp lệch hàng.',
      };
    }
    return {
      kind: 'reason',
      label: 'lỗi suy luận',
      hint: 'Mốc này bị đặt cách xa chỗ của nó. Trước khi đổi chỗ, hãy đọc lại dữ kiện đang đứng quanh: có một mốc trong đoạn này bắt buộc phải xảy ra trước hoặc sau nó, và điều đó đang bị vi phạm.',
    };
  };
  const wrongDiag = events.map((e, i) => ({ e, i })).filter(({ e, i }) => e.order !== i + 1).map(({ e, i }) => diag(e, i));
  const orderErr = wrongDiag.filter((d) => d.kind === 'order').length;
  const reasonErr = wrongDiag.filter((d) => d.kind === 'reason').length;

  /** Khi đã đối chiếu: mốc đúng vị trí được "chốt" để không bị xô lệch khi sửa phần còn lại */
  const locked = (e: TimelineEvent) => checked && e.order === order.indexOf(e.id) + 1;

  const move = (id: string, dir: -1 | 1) => {
    const i = order.indexOf(id);
    const j = i + dir;
    if (j < 0 || j >= order.length) return;
    if (checked && (locked(events[i]) || locked(events[j]))) return;
    const next = [...order];
    [next[i], next[j]] = [next[j], next[i]];
    setOrder(next);
    dispatch({ type: 'timeline', caseId: c.id, order: next });
    cue('hover');
  };

  const dropOn = (targetId: string) => {
    if (!dragging || dragging === targetId) return;
    const from = order.indexOf(dragging);
    const to = order.indexOf(targetId);
    if (checked && (locked(events[from]) || locked(events[to]))) {
      setDragging(null);
      return;
    }
    const next = [...order];
    next.splice(from, 1);
    next.splice(to, 0, dragging);
    setOrder(next);
    dispatch({ type: 'timeline', caseId: c.id, order: next });
    setDragging(null);
  };

  const submit = () => {
    dispatch({ type: 'submitTimeline', caseId: c.id, correct: correctCount });
    dispatch({ type: 'timeline', caseId: c.id, order });
    setChecked(true);
    cue('stamp');
  };

  const reset = () => {
    setChecked(false);
    setOpenId(null);
  };

  return (
    <div>
      <SectionTitle
        kicker="Dòng thời gian"
        title="Đêm 17 rạng ngày 18/11/2025"
        right={
          <div className="flex items-center gap-2">
            <span className="hud-line">{events.length} mốc</span>
            {checked && <Stamp tone={allRight ? 'brass' : 'ash'}>{correctCount}/{events.length}</Stamp>}
          </div>
        }
      />
      <p className="mb-4 max-w-2xl text-[13px] leading-relaxed text-bone/70">
        Các mốc dưới đây đang bị xáo trộn. Hãy kéo hoặc dùng mũi tên để sắp xếp lại theo đúng trình tự. Một số mốc là
        <span className="text-brass"> lời khai</span> (chưa được kiểm chứng), số khác là
        <span className="text-brass"> dữ liệu xác thực</span> — chính khoảng trống giữa chúng là thứ bạn cần tìm.
      </p>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="relative space-y-1.5 pl-3">
          {/* sợi dây thời gian */}
          <div className="pointer-events-none absolute bottom-3 left-[5px] top-3 w-px bg-gradient-to-b from-brass/30 via-steel/40 to-ember/30" />
          {events.map((e, i) => {
            const right = e.order === i + 1;
            const isLocked = locked(e);
            const expanded = openId === e.id;
            return (
              <div key={e.id} data-ev={e.id} className="animate-slideIn">
                <div
                  draggable={!isLocked}
                  onDragStart={() => !isLocked && setDragging(e.id)}
                  onDragOver={(ev) => ev.preventDefault()}
                  onDrop={() => dropOn(e.id)}
                  className={cx(
                    'group flex items-stretch border transition-colors',
                    dragging === e.id ? 'border-brass/70 opacity-60' : 'border-steel/40 bg-coal/50',
                    !checked && 'hover:border-steel/70',
                    checked && right && 'border-moss/60 bg-moss/10',
                    checked && !right && 'border-ember/60 bg-ember/5',
                    isLocked && 'cursor-default',
                  )}
                >
                  <div className="flex w-9 shrink-0 flex-col items-center justify-center gap-0.5 border-r border-steel/40 bg-ink/40">
                    {isLocked ? (
                      <span className="font-mono text-[9px] text-moss">✓</span>
                    ) : (
                      <button
                        onClick={() => move(e.id, -1)}
                        className="px-1 text-ash hover:text-brass"
                        aria-label="Lên"
                      >
                        <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 15 6-6 6 6" /></svg>
                      </button>
                    )}
                    <span className={cx('font-mono text-[10px]', isLocked ? 'text-moss' : 'text-brass')}>{String(i + 1).padStart(2, '0')}</span>
                    {isLocked ? (
                      <span className="font-mono text-[9px] text-moss">✓</span>
                    ) : (
                      <button
                        onClick={() => move(e.id, 1)}
                        className="px-1 text-ash hover:text-brass"
                        aria-label="Xuống"
                      >
                        <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6" /></svg>
                      </button>
                    )}
                  </div>

                  <button
                    onClick={() => setOpenId(expanded ? null : e.id)}
                    className="min-w-0 flex-1 p-2.5 text-left"
                    aria-expanded={expanded}
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] text-ivory">{e.time}</span>
                      <span
                        className={cx(
                          'stamp !text-[8px]',
                          e.truth === 'xac-thuc'
                            ? 'border-brass/60 text-brass'
                            : e.truth === 'loi-khai'
                              ? 'border-olive/70 text-olive'
                              : 'border-steel/70 text-ash',
                        )}
                      >
                        {TRUTH_LABEL[e.truth]}
                      </span>
                      {isLocked && <span className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-moss">đã xác nhận</span>}
                      {checked && !right && (
                        <>
                          <span className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-ember">vị trí này chưa khớp</span>
                          <span
                            data-tl-err={diag(e, i).kind}
                            className={cx(
                              'border px-1.5 py-[1px] font-mono text-[8px] uppercase tracking-[0.12em]',
                              diag(e, i).kind === 'order' ? 'border-brass/50 text-brass/90' : 'border-ember/60 text-ember',
                            )}
                          >
                            {diag(e, i).label}
                          </span>
                        </>
                      )}
                    </div>
                    <div className="mt-0.5 text-[12.5px] leading-snug text-bone/90">{e.title}</div>
                    {(checked || expanded) && <div className="mt-1 text-[11px] leading-relaxed text-ash">{e.text}</div>}
                    {!expanded && !checked && <div className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.14em] text-ash/50">chạm để đọc</div>}
                  </button>

                  <div className={cx('flex w-6 shrink-0 items-center justify-center text-steel', isLocked ? 'opacity-30' : 'cursor-grab group-hover:text-ash')}>
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor"><circle cx="9" cy="6" r="1.4" /><circle cx="15" cy="6" r="1.4" /><circle cx="9" cy="12" r="1.4" /><circle cx="15" cy="12" r="1.4" /><circle cx="9" cy="18" r="1.4" /><circle cx="15" cy="18" r="1.4" /></svg>
                  </div>
                </div>

                {checked && !right && (
                  <div className="ml-9 border-x border-b border-ember/30 bg-ink/60 px-3 py-2">
                    <div className="mb-1 flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-ember/90">
                        Vì sao mốc này chưa hợp lý ở đây
                      </span>
                      <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-ash">
                        {diag(e, i).label}
                      </span>
                    </div>
                    <p className="text-[11.5px] leading-relaxed text-bone/70">
                      {e.why ?? 'Mốc này có một ràng buộc thời gian chưa được thoả. Hãy đọc lại dữ kiện đứng trước và sau nó.'}
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-ash">{diag(e, i).hint}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <aside className="space-y-3">
          <div className="panel p-4">
            <div className="label mb-2">Trình hồ sơ</div>
            {!checked ? (
              <>
                <p className="mb-3 text-[11.5px] leading-relaxed text-bone/60">
                  Khi đã hài lòng với thứ tự, trình dòng thời gian để đối chiếu. Những mốc đúng sẽ được chốt lại và bạn
                  chỉ cần sửa phần còn lệch.
                </p>
                <button onClick={submit} className="btn btn-primary w-full">
                  Đối chiếu dòng thời gian
                </button>
              </>
            ) : (
              <>
                <div className="mb-2 flex items-baseline gap-2">
                  <span className="font-mono text-2xl text-brass">{correctCount}</span>
                  <span className="font-mono text-[11px] text-ash">/ {events.length} mốc đúng</span>
                </div>
                <div className="mb-2 h-[3px] w-full overflow-hidden bg-steel/40">
                  <div className="h-full bg-brass/80 transition-all duration-700" style={{ width: `${(correctCount / events.length) * 100}%` }} />
                </div>
                <p className="text-[11.5px] leading-relaxed text-bone/60">
                  {allRight
                    ? 'Chính xác tuyệt đối. Bạn đã dựng lại được toàn bộ đêm đó.'
                    : `${wrong.length} mốc còn lệch. Đọc phần “vì sao” dưới mỗi mốc sai, rồi sửa phần còn lại — các mốc đã đúng vị trí sẽ không bị xô.`}
                </p>
                {!allRight && (
                  <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 border-t border-steel/30 pt-2 font-mono text-[9px] uppercase tracking-[0.12em]">
                    <span className="text-brass/90" data-tl-count="order">{orderErr} lỗi thứ tự</span>
                    <span className="text-ember" data-tl-count="reason">{reasonErr} lỗi suy luận</span>
                  </div>
                )}
                <div className="mt-3 flex flex-wrap gap-2">
                  {!allRight && (
                    <button onClick={submit} className="btn btn-primary !px-3 !py-1.5">Đối chiếu lại</button>
                  )}
                  <button onClick={reset} className="btn btn-ghost !px-3 !py-1.5" title="Cho phép di chuyển lại các mốc đã chốt">
                    Mở khoá
                  </button>
                </div>
              </>
            )}
          </div>

          {checked && correctCount > 0 && (
            <div className="border border-moss/30 bg-moss/5 p-3">
              <div className="label mb-2 text-moss">Biên bản đã chốt</div>
              <ul className="space-y-1.5">
                {events.filter((e) => e.order === order.indexOf(e.id) + 1).map((e) => (
                  <li key={e.id} className="flex gap-2 text-[11px] leading-snug">
                    <span className="shrink-0 font-mono text-[9px] text-moss">{String(e.order).padStart(2, '0')}</span>
                    <span className="min-w-0">
                      <span className="font-mono text-[10px] text-bone/80">{e.time}</span>
                      <span className="text-bone/70"> — {e.title}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="border border-steel/30 bg-coal/40 p-3">
            <div className="label mb-2">Khoảng trống đáng chú ý</div>
            <ul className="space-y-1.5 text-[11px] leading-relaxed text-bone/60">
              <li>· 22:04 → 22:51: bốn mươi bảy phút không ai nói gì với ai.</li>
              <li>· 23:04 → 02:00: gần ba giờ không có dữ liệu thiết bị nào về Khải.</li>
              <li>· 02:00 → 02:14: bác Cúc thấy hai người. Camera mất nguồn 24 phút trước đó.</li>
            </ul>
          </div>

          {p?.timelineSubmitted && (
            <div className="flex items-center gap-2">
              <Stamp tone="brass">Đã trình</Stamp>
              <span className="font-mono text-[10px] text-ash">cao nhất: {p.timelineCorrect}/{c.timeline.length}</span>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
