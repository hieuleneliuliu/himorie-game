import { useMemo } from 'react';
import { CASE_ID, getCase } from '../data/cases';
import { ACTS, actFor } from '../lib/acts';
import { ACHIEVEMENTS, sceneUnlocked, useGame } from '../state/game';
import { Bar, Credit, Icon, Portrait, SectionTitle, Stamp, cx, fmtDate, fmtDuration } from './ui';

// Bàn điều tra: bốn vùng có phân cấp rõ — hồ sơ đang mở, hiện trường, con người,
// câu hỏi chưa có lời giải. Không phải dashboard số liệu: mỗi khối trả lời một câu
// "tôi nên đi đâu tiếp".
export function Dashboard({
  onOpenCase,
  onReview,
}: {
  onOpenCase: (id: string) => void;
  onReview: (id: string) => void;
}) {
  const { state, xpFor, title } = useGame();
  const xp = xpFor(CASE_ID);
  const c = getCase(CASE_ID);
  const p = state.cases[CASE_ID];

  const totalClues = c?.clues.length ?? 1;
  const found = p?.clues.length ?? 0;
  const pct = Math.round((found / totalClues) * 100);
  const known = useMemo(() => new Set(p?.clues ?? []), [p?.clues]);
  const current = actFor(p, c!);

  const scenes = (c?.scenes ?? []).map((s) => {
    const total = s.hotspots.length;
    const got = s.hotspots.filter((h) => known.has(h.clueId)).length;
    return { id: s.id, name: s.name.split('—')[0].trim(), got, total, open: p ? sceneUnlocked(s, p) : false };
  });

  const people = (c?.suspects ?? []).map((s) => ({
    id: s.id,
    seed: s.portrait,
    name: s.name,
    job: s.job.split('—')[0].trim(),
    asked: p?.askedTopics.filter((t) => t.startsWith(`${s.id}:`)).length ?? 0,
    total: c?.interrogations.find((i) => i.suspectId === s.id)?.topics.length ?? 0,
    met: p?.interrogated.includes(s.id) ?? false,
  }));

  const openQuestions = [
    { label: 'Mâu thuẫn chưa đối chiếu', left: (c?.contradictions.length ?? 0) - (p?.contradictions.length ?? 0), total: c?.contradictions.length ?? 0 },
    { label: 'Liên hệ chưa nối trên bảng', left: (c?.connections.length ?? 0) - (p?.boardLinks.length ?? 0), total: c?.connections.length ?? 0 },
    { label: 'Tài liệu chưa đọc', left: (c?.documents.length ?? 0) - (p?.docsRead.length ?? 0), total: c?.documents.length ?? 0 },
    { label: 'Hiện trường chưa tiếp cận', left: scenes.filter((x) => !x.open).length, total: scenes.length },
    { label: 'Nhân chứng chưa hỏi câu nào', left: people.filter((x) => x.asked === 0).length, total: people.length },
  ];
  const nextStep = openQuestions.find((q) => q.left > 0) ?? openQuestions[0];

  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      {/* ── ĐẦU BÀN GIẤY ───────────────────────────────────── */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-steel/30 pb-5">
        <div>
          <div className="kicker">Bàn điều tra · HS-001</div>
          <h1 className="mt-2 font-serif text-3xl text-ivory">
            {state.player.name ? `Chào, ${state.player.name}` : 'Điều tra viên ẩn danh'}
          </h1>
          <p className="mt-1 text-[13px] text-ash">
            Vụ mất tích Nguyễn Minh Khải · tháng 11/2025 · Ngõ 17 Tân Hòa, Hai Bà Trưng, Hà Nội
          </p>
        </div>
        <div className="flex items-stretch gap-3">
          <div className="border border-steel/40 bg-coal/60 px-4 py-2.5 text-right">
            <div className="label">Cấp bậc hồ sơ</div>
            <div className="font-serif text-[15px] text-brass">{title.name}</div>
          </div>
          <div className="border border-steel/40 bg-coal/60 px-4 py-2.5 text-right">
            <div className="label">Điểm điều tra</div>
            <div className="font-mono text-[15px] text-ivory">{xp}</div>
          </div>
        </div>
      </div>

      {/* ── HỒ SƠ ĐANG MỞ ──────────────────────────────────── */}
      <section className="mb-8">
        <div className="panel flex flex-col gap-0 overflow-hidden lg:flex-row">
          <div className="relative min-w-0 flex-1 p-5 sm:p-7">
            <div className="flex flex-wrap items-center gap-2">
              <Stamp tone="blood">{p?.completedAt ? 'Đã trình' : 'Đang mở'}</Stamp>
              <span className="hud-line">Hồi {current.act.numeral} / VI</span>
              <span className="hud-line">·</span>
              <span className="font-serif text-[13px] text-brass">{current.act.name}</span>
            </div>

            <h2 className="mt-3 font-serif text-2xl leading-tight text-ivory sm:text-[28px]">{c?.title ?? '—'}</h2>
            <p className="mt-2 max-w-xl text-[12.5px] leading-relaxed text-bone/70">{current.act.line}</p>

            <ul className="mt-5 max-w-xl space-y-1.5 border-l border-steel/40 pl-3">
              {[
                ['Vật chứng', `${found}/${totalClues}`, 'phiếu còn nằm ngoài hồ sơ'],
                ['Mâu thuẫn', `${p?.contradictions.length ?? 0}/${c?.contradictions.length ?? 0}`, 'cặp lời khai đã đối chiếu'],
                ['Liên hệ', `${p?.boardLinks.length ?? 0}/${c?.connections.length ?? 0}`, 'sợi dây đã nối trên bảng ghim'],
              ].map(([k, v, note]) => (
                <li key={k} className="flex flex-wrap items-baseline gap-x-2">
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-ash">{k}</span>
                  <span className="font-mono text-[11px] text-brass">{v}</span>
                  <span className="t-caption text-bone/50">{note}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 max-w-md">
              <div className="mb-1.5 flex items-center justify-between">
                <span className="label">Tiến độ phá án</span>
                <span className="font-mono text-[11px] text-brass">{pct}%</span>
              </div>
              <Bar value={pct} />
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              <button onClick={() => onOpenCase(CASE_ID)} className="btn btn-solid" data-open-case>
                {p ? 'Tiếp tục điều tra' : 'Mở hồ sơ'}
                <Icon name="arrow" className="h-3.5 w-3.5" />
              </button>
              {p?.completedAt && (
                <>
                  <button onClick={() => onReview(CASE_ID)} className="btn btn-ghost" data-review-ending>
                    <Icon name="doc" className="h-3.5 w-3.5" />
                    Xem lại kết thúc
                  </button>
                  <span className="btn btn-ghost !cursor-default">Đã kết thúc · {fmtDate(p.completedAt)}</span>
                </>
              )}
            </div>
          </div>

          {/* Trạng thái hồi — cột phải hẹp, chỉ để định vị câu chuyện */}
          <div className="border-t border-steel/30 bg-ink/40 p-5 lg:w-[260px] lg:border-l lg:border-t-0">
            <div className="label">Sáu hồi</div>
            <ol className="mt-3 space-y-2.5">
              {ACTS.map((a, i) => {
                const done = i < current.index;
                const here = i === current.index;
                return (
                  <li key={a.id} className="flex items-start gap-2.5">
                    <span
                      className={cx(
                        'mt-1 flex h-4 w-4 shrink-0 items-center justify-center border font-mono text-[8px]',
                        done ? 'border-brass/50 text-brass' : here ? 'border-ember text-ivory' : 'border-steel/40 text-ash/50',
                      )}
                    >
                      {done ? '✓' : a.numeral}
                    </span>
                    <span className={cx('text-[12px] leading-snug', here ? 'text-ivory' : done ? 'text-bone/70' : 'text-ash/50')}>
                      {here || done ? a.name : 'Chưa tới'}
                    </span>
                  </li>
                );
              })}
            </ol>
            <p className="mt-4 border-t border-steel/25 pt-3 text-[11px] leading-relaxed text-ash">
              Bước tiếp theo: <span className="text-bone/85">{nextStep.left > 0 ? nextStep.label.toLowerCase() : 'trình kết luận'}</span>
            </p>
          </div>
        </div>
      </section>

      {/* ── HAI VÙNG: HIỆN TRƯỜNG & CON NGƯỜI ──────────────── */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section>
          <SectionTitle kicker="Địa điểm" title="Hiện trường" right={<span className="hud-line">{scenes.filter((s) => s.open).length}/{scenes.length} đã tiếp cận</span>} />
          <div className="panel divide-y divide-steel/25">
            {scenes.map((s) => (
              <button
                key={s.id}
                onClick={() => onOpenCase(CASE_ID)}
                className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-soot/50"
              >
                <Icon name={s.open ? 'search' : 'key'} className={cx('h-3.5 w-3.5 shrink-0', s.open ? 'text-brass/80' : 'text-steel')} />
                <div className="min-w-0 flex-1">
                  <div className={cx('truncate text-[13px]', s.open ? 'text-bone/90' : 'text-ash/70')}>{s.name}</div>
                  <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-ash">
                    {s.open ? `${s.got}/${s.total} vị trí đã khám` : 'còn phong toả'}
                  </div>
                </div>
                {s.open && <div className="w-16"><Bar value={Math.round((s.got / s.total) * 100)} /></div>}
              </button>
            ))}
          </div>
        </section>

        <section>
          <SectionTitle kicker="Lời khai" title="Sáu người" right={<span className="hud-line">{people.filter((x) => x.met).length}/6 đã gặp</span>} />
          <div className="panel divide-y divide-steel/25">
            {people.map((s) => (
              <button
                key={s.id}
                onClick={() => onOpenCase(CASE_ID)}
                className="flex w-full items-center gap-3 px-3 py-2.5 text-left transition-colors hover:bg-soot/50"
              >
                <Portrait seed={s.seed} size={34} grade={s.met ? 'neutral' : 'hollow'} ring />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[12.5px] text-bone/90">{s.name}</div>
                  <div className="truncate font-mono text-[9px] uppercase tracking-[0.14em] text-ash">
                    {s.met ? `${s.asked}/${s.total} chủ đề` : s.job}
                  </div>
                </div>
                {s.asked > 0 && <span className="font-mono text-[10px] text-brass/80">{Math.round((s.asked / s.total) * 100)}%</span>}
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* ── CÂU HỎI CHƯA CÓ LỜI GIẢI ──────────────────────── */}
      <section className="mt-8">
        <SectionTitle kicker="Còn treo" title="Câu hỏi chưa có lời giải" />
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {openQuestions.map((q) => (
            <div key={q.label} className={cx('plate p-3.5', q.left === 0 && 'opacity-60')}>
              <div className="flex items-baseline justify-between">
                <span className="text-[12.5px] text-bone/85">{q.label}</span>
                <span className="font-mono text-[11px] text-ash">{q.left === 0 ? 'xong' : q.left}</span>
              </div>
              <div className="mt-2"><Bar value={Math.round(((q.total - q.left) / Math.max(1, q.total)) * 100)} /></div>
            </div>
          ))}
        </div>
      </section>

      {/* ── LỊCH SỬ + DẤU GHI NHẬN ─────────────────────────── */}
      <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <section>
          <SectionTitle kicker="Nhật ký" title="Lịch sử điều tra" />
          <div className="panel p-4">
            {p && p.journal.length > 0 ? (
              <ul className="space-y-2.5">
                {[...p.journal].reverse().slice(0, 8).map((j, i) => (
                  <li key={i} className="flex gap-3 text-[12px] leading-relaxed text-bone/70">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-ember/80" />
                    <span>{j.text}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-[12.5px] leading-relaxed text-ash">
                Chưa có ghi chép nào. Mở hồ sơ và bắt đầu từ căn phòng số 04 — cửa khoá từ bên trong.
              </p>
            )}

            {state.completedRuns.length > 0 && (
              <div className="mt-5 border-t border-steel/25 pt-4">
                <div className="label mb-2">Các lần trình hồ sơ</div>
                <div className="divide-y divide-steel/20">
                  {state.completedRuns.map((r, i) => (
                    <div key={i} className="flex items-center justify-between py-2">
                      <div className="text-[12px] text-bone/80">
                        Lần {state.completedRuns.length - i}
                        <span className="ml-2 font-mono text-[9px] uppercase tracking-[0.16em] text-ash">{fmtDate(r.at)}</span>
                      </div>
                      <div className="text-right font-mono text-[11px] text-brass">
                        {Math.round(r.score)}/100 <span className="ml-2 text-ash">{fmtDuration(r.ms)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        <section>
          <SectionTitle kicker="Dấu ghi nhận" title="Trong hồ sơ" />
          <div className="panel p-4">
            <div className="grid grid-cols-3 gap-2">
              {ACHIEVEMENTS.map((a) => {
                const got = state.achievements.includes(a.id);
                return (
                  <div
                    key={a.id}
                    title={a.desc}
                    className={cx('border p-2.5 text-center transition-colors', got ? 'border-brass/45 bg-brass/10' : 'border-steel/25 bg-coal/30')}
                  >
                    <Icon name={got ? 'check' : 'lam'} className={cx('mx-auto h-3.5 w-3.5', got ? 'text-brass' : 'text-steel')} />
                    <div className={cx('mt-1.5 text-[10px] leading-tight', got ? 'text-ivory' : 'text-ash/60')}>{a.name}</div>
                  </div>
                );
              })}
            </div>
            <p className="mt-4 border-t border-steel/25 pt-3 text-[11.5px] leading-relaxed text-ash">
              Không có tính tiết siêu nhiên, không kể ác thuan tuỳ, và mọi kết luận đều suy ra được từ chính những gì bạn đã
              thu thập. Điểm số ở đây là của riêng bạn — không có bảng xếp hạng.
            </p>
          </div>
        </section>
      </div>

      <div className="mt-10 border-t border-steel/25 pt-5">
        <Credit compact />
      </div>
    </div>
  );
}

