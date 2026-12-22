import { useEffect, useMemo, useRef, useState } from 'react';
import type { CaseData, Line, Suspect, Topic } from '../types';
import { useGame } from '../state/game';
import { ExhibitArt } from './Art';
import { Bar, Icon, Modal, Portrait, SectionTitle, Stamp, Typewriter, cx } from './ui';
import { cue } from '../lib/audio';
import { attitudeFor, pickFiller } from '../lib/attitude';

type EntryKind = 'break' | 'wrong' | 'section';

interface Entry {
  l: Line;
  kind?: EntryKind;
  /** Vật chứng gắn với lượt lời của người chơi — bấm để mở chi tiết */
  clueId?: string;
}

export function InterrogationRoom({
  c, suspectId, setSuspectId, onBack,
}: { c: CaseData; suspectId: string | null; setSuspectId: (id: string | null) => void; onBack: () => void }) {
  const { progress, dispatch, state } = useGame();
  const p = progress(c.id);
  const settings = state.settings;

  const suspect = c.suspects.find((s) => s.id === suspectId) ?? null;
  const interrogation = c.interrogations.find((i) => i.suspectId === suspectId) ?? null;

  const [lines, setLines] = useState<Entry[]>([]);
  const [usedTopics, setUsedTopics] = useState<string[]>([]);
  const [picking, setPicking] = useState(false);
  const [activeClue, setActiveClue] = useState<string | null>(null);
  const [justUnlocked, setJustUnlocked] = useState<string[]>([]);
  // nhánh đã hiển thị trong phiên này: `${topicId}:${index}`
  const [repeatCount, setRepeatCount] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const prevEnabled = useRef<string[]>([]);

  const clues = useMemo(() => c.clues.filter((x) => p?.clues.includes(x.id)), [c.clues, p]);
  const attitude = useMemo(() => (interrogation ? attitudeFor(interrogation, p) : null), [interrogation, p]);

  useEffect(() => {
    if (suspectId) dispatch({ type: 'interrogate', caseId: c.id, suspectId });
  }, [suspectId, c.id, dispatch]);

  // Chủ đề vừa được mở khoá trong phiên này → đánh dấu "mới"
  const enabledIds = useMemo(() => {
    if (!interrogation || !p) return [];
    return interrogation.topics
      .filter((t) => {
        const clueOk = (t.requires?.clueIds ?? []).every((x) => p.clues.includes(x));
        const flagOk = (t.requires?.flags ?? []).every((x) => p.flags.includes(x));
        return clueOk && flagOk;
      })
      .map((t) => t.id);
  }, [interrogation, p]);

  useEffect(() => {
    if (!prevEnabled.current.length) {
      prevEnabled.current = enabledIds;
      return;
    }
    const added = enabledIds.filter((id) => !prevEnabled.current.includes(id) && !usedTopics.includes(id));
    prevEnabled.current = enabledIds;
    if (added.length) setJustUnlocked((u) => [...new Set([...u, ...added])]);
  }, [enabledIds, usedTopics]);

  // Nạp lại trạng thái "đã hỏi" từ hồ sơ — mở lại trình duyệt vẫn thấy đúng dấu ✓
  const askedKey = useMemo(() => {
    if (!interrogation || !p) return '';
    return interrogation.topics
      .map((t) => t.id)
      .filter((id) => p.askedTopics.includes(`${interrogation.suspectId}:${id}`))
      .join(',');
  }, [interrogation, p]);
  useEffect(() => {
    if (!askedKey) return;
    const ids = askedKey.split(',');
    setUsedTopics((u) => (ids.every((x) => u.includes(x)) ? u : [...new Set([...u, ...ids])]));
  }, [askedKey]);

  const pickSuspect = (s: Suspect) => {
    setSuspectId(s.id);
    setLines([]);
    setUsedTopics([]);
    setJustUnlocked([]);
    setRepeatCount(0);
    prevEnabled.current = [];
    dispatch({ type: 'interrogate', caseId: c.id, suspectId: s.id });
    cue('folder');
  };

  const scrollDown = () => {
    requestAnimationFrame(() => {
      scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
    });
  };

  const push = (entries: Entry[]) => {
    setLines((prev) => [...prev, ...entries]);
    scrollDown();
  };

  const meets = (r?: { clueIds?: string[]; flags?: string[] }) => {
    if (!p) return false;
    const clueOk = (r?.clueIds ?? []).every((x) => p.clues.includes(x));
    const flagOk = (r?.flags ?? []).every((x) => p.flags.includes(x));
    return clueOk && flagOk;
  };

  const ask = (t: Topic) => {
    if (!interrogation) return;
    if (topicLocked(t)) return;

    const asked = usedTopics.includes(t.id);
    setUsedTopics((u) => [...u, t.id]);
    setJustUnlocked((u) => u.filter((x) => x !== t.id));

    // ── Nhánh: nhánh đầu tiên thoả điều kiện VÀ chưa từng được nói trong phiên này ──
    const shown = p?.branchesShown ?? [];
    const branchIdx = (t.branches ?? []).findIndex(
      (b, i) => meets(b.requires) && !shown.includes(`${t.id}:${i}`),
    );
    const branch = branchIdx >= 0 ? t.branches![branchIdx] : undefined;

    const out: Entry[] = [];
    if (!asked) out.push(...t.lines.map((l) => ({ l })));
    if (branch) {
      out.push(...branch.lines.map((l) => ({ l })));
      dispatch({ type: 'branch', caseId: c.id, key: `${t.id}:${branchIdx}` });
    }

    // Hỏi lại mà không có gì mới: nhân vật nhắc lại bằng giọng của chính họ
    if (!out.length) {
      const pool = interrogation.repeats ?? [];
      const text = pool.length
        ? pool[repeatCount % pool.length]
        : 'Người này nhắc lại đúng những gì đã khai, không thêm chi tiết nào.';
      setRepeatCount((n) => n + 1);
      out.push({ l: { who: 'suspect', text: text.replace(/^"|"$/g, '') } });
    }

    push(out);
    dispatch({ type: 'topic', caseId: c.id, suspectId: interrogation.suspectId, topicId: t.id });
    if (t.grantsFlag) dispatch({ type: 'flag', caseId: c.id, flag: t.grantsFlag, label: 'Lời khai được ghi nhận.' });
    if (t.grantsClue) dispatch({ type: 'clue', caseId: c.id, clueId: t.grantsClue });
    if (branch?.grantsFlag) dispatch({ type: 'flag', caseId: c.id, flag: branch.grantsFlag, label: 'Một chi tiết mới xuất hiện.' });
    if (branch?.grantsClue) dispatch({ type: 'clue', caseId: c.id, clueId: branch.grantsClue });
    cue('hover');
  };

  /** Chủ đề đã hỏi nhưng giờ có nhánh mới thoả điều kiện — đáng hỏi lại */
  function canRetry(t: Topic): boolean {
    if (!interrogation || !p) return false;
    if (!usedTopics.includes(t.id)) return false;
    if (topicLocked(t)) return false;
    return (t.branches ?? []).some(
      (b, i) => meets(b.requires) && !(p.branchesShown ?? []).includes(`${t.id}:${i}`),
    );
  }

  function topicLocked(t: Topic): boolean {
    if (!t.requires || !p) return false;
    return !meets(t.requires);
  }

  const present = (clueId: string) => {
    if (!interrogation || !attitude) return;
    setPicking(false);
    const r = interrogation.presents.find((x) => x.clueId === clueId);
    const clue = c.clues.find((x) => x.id === clueId);
    const key = `${interrogation.suspectId}:${clueId}`;
    const repeat = p?.presented.includes(key) ?? false;
    dispatch({ type: 'present', caseId: c.id, suspectId: interrogation.suspectId, clueId });

    const head: Entry = { l: { who: 'player', text: `[Đặt lên bàn] ${clue?.name ?? ''}` }, clueId };

    if (r) {
      const entries: Entry[] = [head];
      if (r.breakthrough) {
        entries.push({ l: { who: 'narrator', text: 'Lời khai vừa sụp. Ghi lại nguyên văn.' }, kind: 'section' });
      }
      entries.push(...r.lines.map((l) => ({ l, kind: r.breakthrough ? ('break' as const) : undefined })));
      push(entries);
      if (r.grantsFlag) dispatch({ type: 'flag', caseId: c.id, flag: r.grantsFlag, label: 'Lời khai đã thay đổi.' });
      if (r.grantsClue) dispatch({ type: 'clue', caseId: c.id, clueId: r.grantsClue });
      if (r.breakthrough) cue('contradiction');
      else cue('paper-place');
    } else {
      const filler = repeat
        ? 'Chúng ta đã nói về thứ này rồi. Anh còn gì khác không?'
        : pickFiller(interrogation, attitude.tier, clueId.length + attitude.wasted + Date.now() % 7);
      push([
        head,
        { l: { who: 'suspect', text: filler }, kind: 'wrong' },
        ...(attitude.wasted === 2
          ? [{ l: { who: 'narrator', text: 'Không khí trong phòng đổi. Người này bắt đầu nhìn về phía cửa.' } as Line, kind: 'section' as const }]
          : []),
      ]);
      dispatch({ type: 'flag', caseId: c.id, flag: 'present-bo' });
      cue('deny');
    }
  };

  // ── DANH SÁCH NGHI PHẠM ──
  if (!suspect || !interrogation) {
    return (
      <div>
        <SectionTitle
          kicker="Phòng thẩm vấn"
          title="Ai đang nói dối?"
          right={<span className="hud-line">{p?.interrogated.length ?? 0}/{c.suspects.length} đã thẩm vấn</span>}
        />
        <p className="mb-5 max-w-2xl text-[13px] leading-relaxed text-bone/70">
          Mỗi người có một lý do riêng để nói dối. Bạn không thể bắt ai khai hết chỉ bằng một câu hỏi đúng — nhưng bạn
          có thể đặt đúng vật chứng lên bàn. Một số lời khai chỉ thay đổi khi bị đối chất.
        </p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {c.suspects.map((s) => {
            const done = p?.interrogated.includes(s.id);
            const it = c.interrogations.find((i) => i.suspectId === s.id);
            const topics = p?.askedTopics.filter((t) => t.startsWith(`${s.id}:`)).length ?? 0;
            const att = it ? attitudeFor(it, p) : null;
            return (
              <button
                key={s.id}
                onClick={() => pickSuspect(s)}
                data-suspect={s.id}
                className="group flex gap-3 border border-steel/40 bg-coal/50 p-3 text-left transition-all hover:border-brass/60 hover:bg-coal"
              >
                <div className="shrink-0 overflow-hidden border border-steel/40">
                  <Portrait seed={s.portrait} size={58} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate font-serif text-sm text-ivory">{s.name}</div>
                  <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-ash">
                    {s.age} tuổi · {s.job.split('—')[0]}
                  </div>
                  <div className="mt-1 line-clamp-2 text-[11px] leading-snug text-bone/60">{s.role}</div>
                  <div className="mt-1.5 flex items-center gap-2 font-mono text-[9px] text-ash">
                    {done ? <span className="text-brass">■ đã thẩm vấn</span> : <span>□ chưa</span>}
                    <span>· {topics} câu</span>
                    {att && att.totalBreak > 0 && (
                      <span className={att.broke > 0 ? 'text-ember' : 'text-ash/60'}>· {att.broke}/{att.totalBreak} bẻ gãy</span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const broke = attitude?.broke ?? 0;

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <button onClick={() => setSuspectId(null)} className="btn btn-ghost !px-3 !py-1.5">
          <Icon name="back" className="h-3.5 w-3.5" />
          Danh sách
        </button>
        <div className="flex items-center gap-2">
          <Stamp tone="brass">{broke}/{attitude?.totalBreak ?? 0} đòn bẻ gãy</Stamp>
          <button onClick={onBack} className="hud-line hover:text-brass">Về hồ sơ</button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[260px_minmax(0,1fr)]">
        {/* PORTRAIT + PROFILE */}
        <aside className="space-y-3">
          <div className="surface-panel overflow-hidden">
            <div className="relative">
              <Portrait
                seed={suspect.portrait}
                full
                fluid
                ring
                grade={attitude?.tier === 'cold' ? 'cold' : attitude?.tier === 'warm' ? 'warm' : 'neutral'}
                className="aspect-[3/4]"
              />
              {/* ánh đèn bàn hắt vào mặt + vignette điện ảnh */}
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_18%_12%,rgba(245,240,228,0.10),transparent_55%)]" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-coal via-coal/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3">
                <div className="font-serif text-base leading-tight text-ivory">{suspect.name}</div>
                <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-ash">
                  {suspect.age} tuổi · {suspect.job.split('—')[0]}
                </div>
              </div>
            </div>

            {attitude && (
              <div className="border-b border-steel/30 p-3">
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="label !mb-0">Thái độ</span>
                  <span
                    className={cx(
                      'font-mono text-[9px] uppercase tracking-[0.14em]',
                      attitude.tier === 'cold' ? 'text-ember' : attitude.tier === 'warm' ? 'text-moss' : 'text-brass',
                    )}
                  >
                    {attitude.label}
                  </span>
                </div>
                <Bar value={attitude.value} tone={attitude.tier === 'cold' ? 'ember' : attitude.tier === 'warm' ? 'moss' : 'brass'} />
                <p className="mt-2 text-[10.5px] leading-relaxed text-ash">{attitude.note}</p>
              </div>
            )}

            <div className="space-y-2.5 p-3 text-[11.5px] leading-relaxed text-bone/70">
              <Field label="Vai trò" value={suspect.role} />
              <Field label="Ngoại hình" value={suspect.appearance} />
              <Field label="Tính cách" value={suspect.personality} />
              <details className="group">
                <summary className="cursor-pointer font-mono text-[9px] uppercase tracking-[0.18em] text-brass">
                  Hồ sơ cá nhân
                </summary>
                <div className="mt-2 space-y-2">
                  <Field label="Quá khứ" value={suspect.past} />
                </div>
              </details>
            </div>
          </div>

          <div className="surface-paper p-3">
            <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-blood/70">Lời khai ban đầu</div>
            <p className="mt-1.5 font-serif text-[13.5px] italic leading-[1.7] text-soot/85">“{suspect.initialStatement}”</p>
            <div className="mt-2 border-t border-soot/20 pt-1.5 font-mono text-[8.5px] uppercase tracking-[0.14em] text-soot/50">
              ghi ngày 20/11/2025 · phòng 02
            </div>
          </div>
        </aside>

        {/* DIALOGUE */}
        <div className="surface-panel flex min-h-[520px] flex-col">
          <div className="flex items-center justify-between border-b border-steel/40 px-4 py-2.5">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inset-0 animate-flicker rounded-full bg-ember" />
              </span>
              <span className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-bone/70">Biên bản thẩm vấn</span>
              <span className="hidden font-mono text-[9px] uppercase tracking-[0.14em] text-steel sm:inline">
                {suspect.name.split(' ').slice(-1)}
              </span>
            </div>
            <span className="font-mono text-[9.5px] text-ash">{lines.length} lượt lời</span>
          </div>

          <div ref={scrollRef} className="max-h-[380px] min-h-[220px] flex-1 space-y-3 overflow-y-auto px-4 py-4 scroll-thin">
            {lines.length === 0 && (
              <div className="flex h-full flex-col justify-center gap-4 py-8">
                <p className="max-w-xl font-serif text-[15.5px] leading-[1.8] text-bone/70">{interrogation.intro}</p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-steel/30 pt-3">
                  <span className="t-meta">chọn một hướng hỏi bên dưới</span>
                  <span className="t-meta text-ember/70">hoặc đặt vật chứng lên bàn</span>
                </div>
              </div>
            )}
            {lines.map((e, i) =>
              e.kind === 'section' ? (
                <div key={i} className="animate-fadeIn flex items-center gap-2 py-1">
                  <span className="h-px flex-1 bg-ember/30" />
                  <span className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-ember">{e.l.text}</span>
                  <span className="h-px flex-1 bg-ember/30" />
                </div>
              ) : (
                <Bubble
                  key={i}
                  index={i + 1}
                  line={e.l}
                  kind={e.kind}
                  suspect={suspect}
                  typing={settings.typewriter}
                  onClue={e.clueId ? () => setActiveClue(e.clueId!) : undefined}
                />
              ),
            )}
          </div>

          <div className="border-t border-steel/40 p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="label">Hướng hỏi</span>
              <button onClick={() => setPicking(true)} className="btn btn-primary !px-3 !py-1.5">
                <Icon name="doc" className="h-3 w-3" />
                Đưa vật chứng
              </button>
            </div>
            <div className="grid gap-1.5 sm:grid-cols-2">
              {interrogation.topics.map((t) => {
                const lock = topicLocked(t);
                const used = usedTopics.includes(t.id) && !t.grantsFlag;
                const isNew = !lock && justUnlocked.includes(t.id);
                const retry = !lock && !isNew && canRetry(t);
                return (
                  <button
                    key={t.id}
                    onClick={() => ask(t)}
                    disabled={lock}
                    data-topic={t.id}
                    data-retry={retry ? '1' : undefined}
                    className={cx(
                      'group flex items-center justify-between gap-2 border-l-2 border-y border-r px-3 py-2 text-left font-sans text-[12.5px] leading-snug transition-all',
                      lock
                        ? 'cursor-not-allowed border-y-steel/15 border-r-steel/15 border-l-steel/30 text-ash/35'
                        : 'border-y-steel/35 border-r-steel/35 border-l-brass/50 text-bone/85 hover:border-l-ember hover:border-y-steel/60 hover:border-r-steel/60 hover:bg-brass/[0.04] hover:text-ivory',
                      isNew && 'border-brass/60 bg-brass/5',
                      retry && 'border-brass/40 bg-brass/[0.04]',
                    )}
                  >
                    <span className="truncate">
                      {t.label}
                      {isNew && <span className="ml-1.5 align-middle font-mono text-[8px] uppercase tracking-[0.14em] text-brass">mới</span>}
                      {retry && <span className="ml-1.5 align-middle font-mono text-[8px] uppercase tracking-[0.14em] text-brass/90">hỏi lại</span>}
                    </span>
                    {lock ? (
                      <Icon name="key" className="h-3 w-3 shrink-0 text-ash/40" />
                    ) : used ? (
                      <Icon name="check" className="h-3 w-3 shrink-0 text-brass/60" />
                    ) : (
                      <Icon name="arrow" className="h-3 w-3 shrink-0 text-ash/50 group-hover:text-brass" />
                    )}
                  </button>
                );
              })}
            </div>
            {interrogation.topics.some((t) => topicLocked(t)) && (
              <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.14em] text-ash/70">
                Chủ đề bị khoá: cần thêm vật chứng hoặc lời khai khác
              </p>
            )}
            {usedTopics.length > 0 && usedTopics.length >= interrogation.topics.length && !interrogation.presents.some((r) => !p?.presented.includes(`${suspect.id}:${r.clueId}`)) && (
              <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.14em] text-brass/80">
                Đã hỏi hết những gì người này chịu nói. Phần còn lại phải là vật chứng.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* EVIDENCE PICKER */}
      <Modal open={picking} onClose={() => setPicking(false)} title="Đưa vật chứng ra đối chất" kicker="Chọn từ hồ sơ" wide>
        <p className="mb-4 text-[12.5px] leading-relaxed text-bone/70">
          Không phải vật chứng nào cũng khiến người ta đổi lời. Nhưng nếu bạn chọn đúng, lời khai sẽ thay đổi — và
          đôi khi cả vụ án sẽ đổi hướng. Đưa vật chứng không liên quan sẽ làm thái độ của họ xấu đi.
        </p>
        <div className="grid max-h-[54vh] gap-2 overflow-y-auto pr-1 scroll-thin sm:grid-cols-2">
          {clues.map((x) => {
            const used = p?.presented.includes(`${suspect.id}:${x.id}`);
            return (
              <div key={x.id} className="flex items-start gap-1">
                <button
                  onClick={() => present(x.id)}
                  data-present={x.id}
                  className={cx(
                    'flex min-w-0 flex-1 items-start gap-2 border p-2.5 text-left transition-colors',
                    used ? 'border-steel/20 bg-coal/30 opacity-70' : 'border-steel/40 hover:border-brass/60 hover:bg-brass/5',
                  )}
                >
                  <span className="mt-0.5 font-mono text-[9px] text-brass">{x.code}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12px] leading-snug text-ivory">{x.name}</span>
                    <span className="mt-0.5 line-clamp-2 block text-[10.5px] leading-snug text-ash">{x.summary}</span>
                  </span>
                  {used && <Icon name="check" className="h-3 w-3 shrink-0 text-ash" />}
                </button>
                <button
                  onClick={() => setActiveClue(x.id)}
                  aria-label={`Xem chi tiết ${x.code}`}
                  className="mt-1 shrink-0 border border-steel/40 p-1.5 text-ash hover:border-brass/60 hover:text-brass"
                >
                  <Icon name="eye" className="h-3 w-3" />
                </button>
              </div>
            );
          })}
          {clues.length === 0 && (
            <p className="col-span-2 py-6 text-center text-[12px] text-ash">Bạn chưa thu thập được vật chứng nào.</p>
          )}
        </div>
      </Modal>

      <Modal
        open={!!activeClue}
        onClose={() => setActiveClue(null)}
        wide
        kicker={c.clues.find((x) => x.id === activeClue)?.code}
        title={c.clues.find((x) => x.id === activeClue)?.name}
      >
        {activeClue && (
          <div className="grid gap-4 sm:grid-cols-2">
            <ExhibitArt kind={c.clues.find((x) => x.id === activeClue)?.art} />
            <p className="whitespace-pre-line text-[12.5px] leading-relaxed text-bone/80">
              {c.clues.find((x) => x.id === activeClue)?.detail}
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="label mb-0.5">{label}</div>
      <p className="text-[11.5px] leading-relaxed text-bone/70">{value}</p>
    </div>
  );
}

function Bubble({
  line, suspect, typing, kind, onClue, index,
}: { line: Line; suspect: Suspect; typing: boolean; kind?: EntryKind; onClue?: () => void; index: number }) {
  if (line.who === 'narrator') {
    return (
      <div data-line className="animate-fadeIn border-l border-brass/35 pl-3 py-0.5">
        <p className="font-serif text-[13.5px] italic leading-[1.75] text-bone/60">{line.text}</p>
      </div>
    );
  }
  const mine = line.who === 'player';
  return (
    <div data-line className={cx('animate-lineIn border-l-2 pl-3', mine ? 'border-brass/40' : kind === 'break' ? 'border-ember' : 'border-steel/50')}>
      <div className="flex items-center gap-2">
        <span className={cx('font-mono text-[8.5px] uppercase tracking-[0.2em]', mine ? 'text-brass/80' : kind === 'break' ? 'text-ember' : 'text-ash')}>
          {mine ? 'Điều tra viên' : suspect.name.split(' ').slice(-2).join(' ')}
        </span>
        <span className="font-mono text-[8px] text-steel">{String(index).padStart(2, '0')}</span>
        {onClue && (
          <button onClick={onClue} className="ml-auto flex items-center gap-1 border border-steel/40 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-brass/80 hover:border-brass/60 hover:text-brass">
            <Icon name="eye" className="h-2.5 w-2.5" />
            vật chứng
          </button>
        )}
      </div>
      <p
        className={cx(
          'mt-1 font-serif text-[15px] leading-[1.78]',
          mine ? 'text-bone/85' : kind === 'break' ? 'text-ivory' : 'text-bone/90',
        )}
      >
        <Typewriter text={line.text} skip={!typing} speed={12} />
      </p>
    </div>
  );
}
