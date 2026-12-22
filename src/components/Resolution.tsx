import { useState } from 'react';
import type { CaseData } from '../types';
import { scoreCase, useGame } from '../state/game';
import { computeVerdict } from '../lib/verdict';
import { ExhibitArt } from './Art';
import { Icon, Modal, SectionTitle, Stamp, cx, fmtDuration } from './ui';

export function Resolution({
  c,
  onBack,
  onDashboard,
  onSummary,
}: {
  c: CaseData;
  onBack: () => void;
  onDashboard: () => void;
  onSummary: () => void;
}) {
  const { progress } = useGame();
  const p = progress(c.id);
  const [openClue, setOpenClue] = useState<string | null>(null);

  if (!p?.completedAt) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-20 text-center">
        <p className="text-bone/70">Hồ sơ chưa được trình kết luận.</p>
        <button onClick={onBack} className="btn btn-ghost mt-4">Quay lại</button>
      </div>
    );
  }

  const score = scoreCase(c, p);
  const ending = [...c.endings].sort((a, b) => b.min - a.min).find((e) => score.total >= e.min) ?? c.endings[0];
  const missed = c.clues.filter((x) => !p.clues.includes(x.id));
  const cited = (p.answers['q8'] ?? []).map((id) => c.clues.find((x) => x.id === id)).filter(Boolean);
  const ms = Date.now() - p.startedAt;

  const { verdict, isRight } = computeVerdict(c, p);
  const q8 = c.questions.find((q) => q.id === 'q8');

  const reasoning = c.reasoning ?? [];
  const deduction = c.deduction ?? [];
  const keyContra = c.contradictions.filter((k) => k.key);
  const evidenceStatus = c.keyEvidence.map((id) => {
    const cl = c.clues.find((x) => x.id === id);
    return {
      clue: cl,
      owned: p.clues.includes(id),
      used: (p.answers['q8'] ?? []).includes(id),
      correct: q8?.correct.includes(id) ?? false,
    };
  });

  const tone =
    ending.tone === 'perfect' ? 'border-brass/70 bg-brass/10 text-brass'
      : ending.tone === 'good' ? 'border-moss/60 bg-moss/10 text-[#a8c4a4]'
        : ending.tone === 'mid' ? 'border-steel text-bone'
          : 'border-ember/60 bg-ember/10 text-ember';

  return (
    <div className="mx-auto max-w-5xl px-5 py-10">
      {/* HEADER */}
      <div className="relative mb-8 overflow-hidden border border-steel/40 bg-ink/70">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.55]"
          style={{
            background:
              'radial-gradient(ellipse at 50% 0%, rgba(176,141,87,0.16), transparent 60%), radial-gradient(ellipse at 50% 120%, rgba(142,31,31,0.22), transparent 60%)',
          }}
        />
        <div className="relative px-5 py-9 text-center sm:px-10 sm:py-12">
          <div className="label mb-3">Hồ sơ {c.number} · Kết thúc</div>
          <h1 className={cx('mx-auto max-w-2xl border-y py-4 font-serif text-2xl leading-tight tracking-wide sm:text-4xl', tone)}>
            {ending.title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <Stamp tone="brass">Xếp hạng: {ending.rank}</Stamp>
            <span className="hud-line">Điểm: {score.total}/100</span>
            <span className="hud-line">Thời gian: {fmtDuration(ms)}</span>
          </div>

          <p className="mx-auto mt-6 max-w-2xl text-[13.5px] leading-relaxed text-bone/80">{ending.text}</p>

          {ending.beats && ending.beats.length > 0 && (
            <ul className="mx-auto mt-6 max-w-xl space-y-2 text-left">
              {ending.beats.map((b, i) => (
                <li key={i} className="flex gap-2.5 text-[12.5px] leading-relaxed text-bone/70">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brass/70" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          )}

          {ending.aftermath && ending.aftermath.length > 0 && (
            <div className="mx-auto mt-8 max-w-2xl text-left" data-aftermath>
              <div className="mb-3 flex items-center gap-2">
                <span className="hud-line">Hậu quả</span>
                <span className="h-px flex-1 bg-steel/40" />
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-ash">
                  điều gì còn lại sau khi sự thật được mở
                </span>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {ending.aftermath.map((a) => (
                  <div key={a.who} className="border border-steel/30 bg-coal/40 p-3">
                    <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-brass/90">{a.who}</div>
                    <p className="mt-1 text-[12px] leading-relaxed text-bone/70">{a.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {ending.quote && (
            <blockquote className="mx-auto mt-7 max-w-xl border-l-2 border-ember/60 pl-4 text-left">
              <p className="font-serif text-[15px] italic leading-relaxed text-ivory">“{ending.quote.text}”</p>
              <cite className="mt-1.5 block font-mono text-[9px] uppercase not-italic tracking-[0.16em] text-ash">
                {ending.quote.who}
              </cite>
            </blockquote>
          )}
        </div>
      </div>

      {/* VERDICT */}
      <div
        data-verdict={verdict.tone}
        className={cx(
          'mb-4 flex flex-col gap-2 border p-4 sm:flex-row sm:items-center',
          verdict.tone === 'good' ? 'border-moss/50 bg-moss/10'
            : verdict.tone === 'thin' ? 'border-brass/50 bg-brass/10'
              : verdict.tone === 'mixed' ? 'border-steel bg-coal/60'
                : 'border-ember/50 bg-ember/10',
        )}
      >
        <div className="flex-1">
          <div className="mb-1 font-mono text-[9px] uppercase tracking-[0.2em] text-ash">Đánh giá hồ sơ</div>
          <div className={cx(
            'font-serif text-base tracking-wide',
            verdict.tone === 'good' ? 'text-[#a8c4a4]' : verdict.tone === 'bad' ? 'text-ember' : 'text-brass',
          )}>
            {verdict.label}
          </div>
          <p className="mt-1 text-[12px] leading-relaxed text-bone/70">{verdict.note}</p>
        </div>
        <div className="flex shrink-0 gap-1.5">
          {c.questions.map((q) => (
            <span
              key={q.id}
              title={isRight(q) ? 'đúng' : 'sai'}
              className={cx('flex h-6 w-6 items-center justify-center border font-mono text-[9px]', isRight(q) ? 'border-moss/60 bg-moss/20 text-moss' : 'border-ember/50 bg-ember/10 text-ember')}
            >
              {isRight(q) ? '✓' : '✕'}
            </span>
          ))}
        </div>
      </div>

      {/* SCORE */}
      <div className="grid gap-4 sm:grid-cols-[1.1fr_1fr]">
        <div className="panel p-5">
          <SectionTitle kicker="Bảng điểm" title="Chất lượng điều tra" />
          <div className="space-y-3">
            {score.detail.map((d) => (
              <div key={d.label}>
                <div className="mb-1 flex items-baseline justify-between">
                  <span className="text-[12px] text-bone/80">{d.label}</span>
                  <span className="font-mono text-[11px] text-brass">{d.got}/{d.max}</span>
                </div>
                <div className="h-[3px] w-full overflow-hidden bg-steel/40">
                  <div className="h-full bg-brass/80 transition-all duration-1000" style={{ width: `${(d.got / d.max) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 flex items-end justify-between border-t border-steel/40 pt-4">
            <span className="label">Tổng</span>
            <span className="font-serif text-3xl text-ivory">{score.total}<span className="text-base text-ash">/100</span></span>
          </div>
        </div>

        <div className="panel p-5">
          <SectionTitle kicker="Thống kê" title="Bạn đã làm gì" />
          <ul className="space-y-2 text-[12.5px] text-bone/80">
            <Row k="Vật chứng thu thập" v={`${p.clues.length}/${c.clues.length}`} />
            <Row k="Hiện trường khám xét" v={`${c.scenes.filter((s) => p.flags.includes(`scene:${s.id}`)).length}/${c.scenes.length}`} />
            <Row k="Nhân vật thẩm vấn" v={`${p.interrogated.length}/${c.suspects.length}`} />
            <Row k="Mâu thuẫn phát hiện" v={`${p.contradictions.length}/${c.contradictions.length}`} />
            <Row k="Liên hệ trên bảng ghim" v={`${p.boardLinks.filter((k) => c.connections.some((cn) => [cn.a, cn.b].sort().join('|') === k)).length}/${c.connections.length}`} />
            <Row k="Tài liệu đã đọc" v={`${p.docsRead.length}/${c.documents.length}`} />
            <Row k="Phân tích chứng cứ" v={`${p.forensicsDone.length}`} />
            <Row k="Gợi ý đã dùng" v={`${p.hintsUsed}`} />
          </ul>
          <div className="mt-4 border-t border-steel/40 pt-3">
            <div className="label mb-2">Vật chứng then chốt bạn đã dẫn</div>
            <div className="flex flex-wrap gap-1.5">
              {cited.map((x) => (
                <button
                  key={x!.id}
                  onClick={() => setOpenClue(x!.id)}
                  className="border border-brass/50 bg-brass/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-brass"
                >
                  {x!.code}
                </button>
              ))}
              {cited.length === 0 && <span className="text-[11px] text-ash">Không có</span>}
            </div>
          </div>
        </div>
      </div>

      {/* CHUỖI SUY LUẬN */}
      {/* CHUỖI SUY LUẬN 8 CHẶNG */}
      {deduction.length > 0 && (
        <div className="mt-8">
          <SectionTitle
            kicker="Chuỗi suy luận"
            title="Từ một khung hình đến một kết luận"
            right={<span className="hud-line">{deduction.length} chặng</span>}
          />
          <ol className="relative space-y-0 border-l border-steel/40 pl-5">
            {deduction.map((d, i) => (
              <li key={d.id} data-deduce={d.phase} className="relative pb-5">
                <span className="absolute -left-[26px] flex h-4 w-4 items-center justify-center border border-brass/60 bg-ink font-mono text-[8px] text-brass">
                  {i + 1}
                </span>
                <div className="mb-1 flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-brass/90">
                    {c.deductionPhaseLabel?.[d.phase] ?? d.phase}
                  </span>
                  {d.phase === 'bac-bo' && (
                    <span className="border border-ember/50 px-1.5 py-[1px] font-mono text-[8px] uppercase tracking-[0.12em] text-ember">
                      loại bỏ
                    </span>
                  )}
                </div>
                <h4 className="font-serif text-[15px] leading-snug text-ivory">{d.title}</h4>
                <p className="mt-1 max-w-3xl text-[12px] leading-relaxed text-bone/70">{d.body}</p>

                {d.ruledOut && d.ruledOut.length > 0 && (
                  <div className="mt-2 space-y-1.5">
                    {d.ruledOut.map((r) => (
                      <div key={r.what} className="border-l border-ember/50 bg-ember/5 px-3 py-2">
                        <div className="text-[12px] text-bone/60 line-through">{r.what}</div>
                        <p className="mt-0.5 text-[11.5px] leading-relaxed text-bone/75">{r.because}</p>
                      </div>
                    ))}
                  </div>
                )}

                <div className="mt-2 flex flex-wrap gap-1.5">
                  {d.evidence.map((id) => {
                    const cl = c.clues.find((x) => x.id === id);
                    const owned = p.clues.includes(id);
                    return (
                      <button
                        key={id}
                        onClick={() => setOpenClue(id)}
                        className={cx(
                          'border px-1.5 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.12em] transition-colors',
                          owned ? 'border-brass/50 bg-brass/10 text-brass hover:bg-brass/20' : 'border-steel/40 text-ash/60 hover:text-ash',
                        )}
                        title={cl?.name}
                      >
                        {cl?.code ?? id}
                        {owned ? '' : ' · chưa có'}
                      </button>
                    );
                  })}
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}

      {reasoning.length > 0 && (
        <div className="mt-8">
          <SectionTitle
            kicker="Đối chiếu"
            title="Vì sao câu trả lời đúng lại là câu trả lời đúng"
            right={<span className="hud-line">{reasoning.filter((r) => !r.questionId || isRight(c.questions.find((q) => q.id === r.questionId)!)).length}/{reasoning.length} mắt xích vững</span>}
          />
          <ol className="space-y-2">
            {reasoning.map((r, i) => {
              const linked = r.questionId ? c.questions.find((q) => q.id === r.questionId) : undefined;
              const ok = !linked || isRight(linked);
              return (
                <li
                  key={r.id}
                  data-reason={r.id}
                  className={cx(
                    'flex gap-3 border p-3',
                    ok ? 'border-moss/40 bg-moss/5' : 'border-ember/40 bg-ember/5',
                  )}
                >
                  <span className={cx('mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border font-mono text-[9px]', ok ? 'border-moss/50 text-moss' : 'border-ember/50 text-ember')}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-[13px] leading-snug text-ivory">{r.claim}</div>
                    <p className="mt-1 text-[11.5px] leading-relaxed text-bone/70">{r.because}</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {r.evidence.map((id) => {
                        const cl = c.clues.find((x) => x.id === id);
                        const owned = p.clues.includes(id);
                        return (
                          <button
                            key={id}
                            onClick={() => setOpenClue(id)}
                            className={cx(
                              'border px-1.5 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.12em] transition-colors',
                              owned ? 'border-brass/50 bg-brass/10 text-brass hover:bg-brass/20' : 'border-steel/40 text-ash/60 hover:text-ash',
                            )}
                            title={cl?.name}
                          >
                            {cl?.code ?? id}{owned ? '' : ' · chưa có'}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  {!ok && (
                    <span className="shrink-0 self-center font-mono text-[8.5px] uppercase tracking-[0.14em] text-ember">
                      còn hở
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      )}

      {/* MÂU THUẪN THEN CHỐT */}
      {keyContra.length > 0 && (
        <div className="mt-8">
          <SectionTitle
            kicker="Đối chiếu"
            title="Những mâu thuẫn đỡ cả hồ sơ"
            right={<span className="hud-line">{keyContra.filter((k) => p.contradictions.includes(k.id)).length}/{keyContra.length} đã chốt</span>}
          />
          <div className="space-y-2">
            {keyContra.map((k) => {
              const found = p.contradictions.includes(k.id);
              return (
                <details
                  key={k.id}
                  data-contra={k.id}
                  data-found={found ? 'yes' : 'no'}
                  className={cx('group border', found ? 'border-brass/50 bg-brass/5' : 'border-steel/30 bg-coal/30')}
                >
                  <summary className="flex cursor-pointer list-none items-center gap-2 p-3">
                    <span className={cx('font-mono text-[9px] uppercase tracking-[0.14em]', found ? 'text-brass' : 'text-ash')}>
                      {found ? '✓ đã chốt' : 'chưa đối chiếu'}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-[12px] text-bone/85">
                      {k.a.who} <span className="text-ash">↔</span> {k.b.who}
                    </span>
                    <span className="font-mono text-[9px] text-ash group-open:hidden">mở</span>
                  </summary>
                  <div className="border-t border-steel/30 px-3 py-2.5">
                    <p className="text-[12px] leading-relaxed text-bone/80">{k.explain}</p>
                    {k.why && <p className="mt-2 text-[11.5px] leading-relaxed text-bone/55">{k.why}</p>}
                  </div>
                </details>
              );
            })}
          </div>
        </div>
      )}

      {/* MANH MỐI QUAN TRỌNG */}
      <div className="mt-8">
        <SectionTitle
          kicker="Xem lại"
          title="Tám vật chứng làm nên kết luận"
          right={<span className="hud-line">{evidenceStatus.filter((e) => e.used).length}/5 được dẫn</span>}
        />
        <div className="grid gap-2 sm:grid-cols-2">
          {evidenceStatus.map((e) => (
            <button
              key={e.clue?.id}
              onClick={() => e.clue && setOpenClue(e.clue.id)}
              data-evidence={e.clue?.id}
              className={cx(
                'flex items-start gap-2 border p-2.5 text-left transition-colors',
                e.used ? 'border-brass/60 bg-brass/10' : e.owned ? 'border-steel/40 bg-coal/40 hover:border-brass/40' : 'border-steel/20 bg-coal/20',
              )}
            >
              <span className={cx('mt-0.5 font-mono text-[9px]', e.used ? 'text-brass' : 'text-ash')}>{e.clue?.code}</span>
              <span className="min-w-0 flex-1">
                <span className={cx('block text-[12px] leading-snug', e.owned ? 'text-bone/90' : 'text-ash line-through')}>
                  {e.clue?.name}
                </span>
                <span className="mt-0.5 flex flex-wrap gap-x-2 font-mono text-[8.5px] uppercase tracking-[0.12em] text-ash">
                  {e.used && <span className="text-brass">đã dẫn</span>}
                  {!e.owned && <span>chưa thu thập</span>}
                  {e.correct && !e.used && <span>nên dẫn</span>}
                </span>
              </span>
              {e.correct && <Icon name="check" className={cx('h-3 w-3 shrink-0', e.used ? 'text-brass' : 'text-steel')} />}
            </button>
          ))}
        </div>
      </div>

      {/* MISSED */}
      <div className="mt-8">
        <SectionTitle
          kicker="Điều bạn đã bỏ lỡ"
          title={`${missed.length} vật chứng chưa được thu thập`}
          right={missed.length === 0 ? <Stamp tone="brass">Không bỏ sót</Stamp> : undefined}
        />
        {missed.length > 0 ? (
          <div className="grid gap-2 sm:grid-cols-2">
            {missed.map((m) => (
              <button
                key={m.id}
                onClick={() => setOpenClue(m.id)}
                className="flex items-start gap-2 border border-steel/30 bg-coal/40 p-2.5 text-left hover:border-brass/50"
              >
                <span className="mt-0.5 font-mono text-[9px] text-ash">{m.code}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] text-bone/85">{m.name}</span>
                  <span className="mt-0.5 line-clamp-2 block text-[10.5px] leading-snug text-ash">{m.summary}</span>
                </span>
                {m.significance === 'nhieu' && <span className="shrink-0 font-mono text-[8px] uppercase text-ash/70">gây nhiễu</span>}
              </button>
            ))}
          </div>
        ) : (
          <p className="text-[12.5px] text-bone/70">Bạn đã thu thập toàn bộ vật chứng trong hồ sơ. Không một dấu vết nào bị bỏ lại.</p>
        )}
      </div>

      {/* RED HERRINGS */}
      <div className="mt-8">
        <SectionTitle kicker="Manh mối đánh lạc hướng" title="Những thứ trông đáng ngờ nhưng không dẫn tới đâu" />
        <div className="grid gap-2 sm:grid-cols-2">
          {c.redHerrings.map((r) => {
            const clue = c.clues.find((x) => x.id === r.clueId);
            return (
              <div key={r.clueId} className="border border-steel/30 bg-coal/30 p-3">
                <div className="mb-1 flex items-center gap-2">
                  <span className="font-mono text-[9px] text-ash">{clue?.code}</span>
                  <span className="text-[12px] text-bone/80">{clue?.name}</span>
                </div>
                <p className="text-[11.5px] leading-relaxed text-ash">{r.note}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* SOLUTION */}
      <div className="mt-10">
        <SectionTitle kicker="Giải đáp" title="Toàn bộ sự thật" right={<Stamp tone="blood">Spoiler</Stamp>} />
        <div className="panel-paper rounded-sm p-6 sm:p-8">
          <div className="space-y-3">
            {c.solution.map((b, i) =>
              b.type === 'h' ? (
                <h3 key={i} className="mt-6 border-b border-soot/20 pb-1 font-mono text-[11px] uppercase tracking-[0.24em] text-blood first:mt-0">
                  {b.text}
                </h3>
              ) : (
                <p key={i} className="text-[13.5px] leading-[1.85] text-soot/90">{b.text}</p>
              ),
            )}
          </div>
        </div>
      </div>

      {/* ANSWERS */}
      <div className="mt-10">
        <SectionTitle kicker="Chấm từng câu" title="Vì sao đúng, vì sao sai" />
        <div className="space-y-2">
          {c.questions.map((q, i) => {
            const ans = p.answers[q.id] ?? [];
            const okSet = q.id === 'q8'
              ? ans.filter((a) => q.correct.includes(a)).length >= 3
              : q.kind === 'single'
                ? ans.length === 1 && q.correct.includes(ans[0])
                : q.correct.every((x) => ans.includes(x)) && ans.every((x) => q.correct.includes(x));
            return (
              <div key={q.id} className={cx('border p-3.5', okSet ? 'border-moss/50 bg-moss/5' : 'border-ember/40 bg-ember/5')}>
                <div className="mb-1.5 flex items-start gap-2">
                  <span className={cx('mt-0.5', okSet ? 'text-moss' : 'text-ember')}>
                    <Icon name={okSet ? 'check' : 'close'} className="h-3.5 w-3.5" />
                  </span>
                  <div className="min-w-0">
                    <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-ash">Câu {i + 1}</div>
                    <div className="text-[13px] text-ivory">{q.prompt}</div>
                  </div>
                </div>
                <p className="ml-5 text-[12px] leading-relaxed text-bone/70">{q.explain}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <button onClick={onBack} className="btn btn-ghost">
          <Icon name="folder" className="h-3.5 w-3.5" />
          Xem lại hồ sơ
        </button>
        <button onClick={onSummary} className="btn btn-solid" data-to-summary>
          <Icon name="doc" className="h-3.5 w-3.5" />
          Tạo ảnh tổng kết
        </button>
        <button onClick={onDashboard} className="btn btn-primary">
          <Icon name="grid" className="h-3.5 w-3.5" />
          Về bàn điều tra
        </button>
      </div>

      <Modal open={!!openClue} onClose={() => setOpenClue(null)} wide kicker={c.clues.find((x) => x.id === openClue)?.code} title={c.clues.find((x) => x.id === openClue)?.name}>
        {openClue && (
          <div className="grid gap-4 sm:grid-cols-2">
            <ExhibitArt kind={c.clues.find((x) => x.id === openClue)?.art} />
            <p className="whitespace-pre-line text-[12.5px] leading-relaxed text-bone/80">{c.clues.find((x) => x.id === openClue)?.detail}</p>
          </div>
        )}
      </Modal>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <li className="flex items-center justify-between border-b border-steel/20 pb-1.5 last:border-0">
      <span className="text-bone/70">{k}</span>
      <span className="font-mono text-[11px] text-brass">{v}</span>
    </li>
  );
}
