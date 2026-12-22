import { useMemo, useRef, useState } from 'react';
import type { CaseData } from '../types';
import { forensicUnlocked, useGame } from '../state/game';
import { forensics } from '../data/case001';
import { ExhibitArt } from './Art';
import { Icon, Modal, SectionTitle, Stamp, cx } from './ui';
import { cue } from '../lib/audio';

const QUIZ: Record<string, { prompt: string; options: { id: string; text: string }[]; answer: string; ok: string; bad: string }> = {
  f02: {
    prompt: 'Ba mẫu chữ được đưa ra. Mẫu nào khớp với dòng "17A — 11/2013" ở mặt sau bức ảnh?',
    options: [
      { id: 'a', text: 'Sổ ghi chép của Nguyễn Minh Khải — chữ nghiêng trái, số 1 có móc.' },
      { id: 'b', text: 'Sổ tay theo dõi của bà Lê Thị Mơ — chữ "A" có nét ngang giữa, số 7 gạch chéo chân.' },
      { id: 'c', text: 'Đơn xin việc của Đỗ Trung Hiếu — chữ in hoa toàn bộ.' },
    ],
    answer: 'b',
    ok: 'Khớp hoàn toàn. Người dán bức ảnh lên tường phòng 04 chính là người viết cuốn sổ theo dõi.',
    bad: 'Chưa khớp. Hãy so kỹ chữ "A" và chữ số 7 — hai nét đặc trưng nhất của người viết.',
  },
  f03: {
    prompt: 'Ba mẫu đất đỏ được đưa vào máy quang phổ. Kết luận nào đúng?',
    options: [
      { id: 'a', text: 'Ba mẫu khác nguồn — bánh xe dính đất sân, dép dính đất vườn, hầm có đất riêng.' },
      { id: 'b', text: 'Hai mẫu khớp (dép và hầm), mẫu bánh xe khác.' },
      { id: 'c', text: 'Cả ba mẫu trùng khớp hoàn toàn về thành phần khoáng, độ ẩm và hạt sỏi son.' },
    ],
    answer: 'c',
    ok: 'Cả ba trùng khớp. Bánh xe đẩy, đôi dép cỡ 39 và đáy hầm là cùng một nguồn đất — cùng một người, cùng một lối đi.',
    bad: 'Sai. Hãy nhìn lại hàm lượng sỏi son — chỉ có một nơi trong khu vực có lớp sỏi này.',
  },
  f06: {
    prompt: 'Người rời khỏi ngõ lúc 02:14 cao 1,75–1,80m. Đối chiếu với hồ sơ nhân thân:',
    options: [
      { id: 'a', text: 'Là Nguyễn Minh Khải (1m68) — anh ta tự rời đi.' },
      { id: 'b', text: 'Là Lê Thị Mơ (1m52) — bà ta đưa Khải ra ngoài.' },
      { id: 'c', text: 'Không phải ai trong số những người liên quan tới vụ án. Khải chưa từng rời khỏi ngõ 17.' },
    ],
    answer: 'c',
    ok: 'Chính xác. Không ai trong nhóm nghi phạm cao tới mức đó. Đây là người của Vinh đi theo dõi — và anh ta đi một mình, không chở ai, yên sau trống.',
    bad: 'Sai. Đối chiếu lại chiều cao: Khải 1m68, bà Mơ 1m52, Nguyệt 1m58.',
  },
  f07: {
    prompt: 'Người thứ năm trong bức ảnh (đứng tách nhóm, áo sơ mi sẫm) là ai?',
    options: [
      { id: 'a', text: 'Lê Quốc Bảo — khi đó là nhân viên tổ quản lý nhà.' },
      { id: 'b', text: 'Trần Đức Vinh — trùng khớp với ảnh chân dung doanh nghiệp năm 2013.' },
      { id: 'c', text: 'Phạm Văn Cúc — trông xe khu tập thể.' },
    ],
    answer: 'b',
    ok: 'Đúng. Bức ảnh không phải "năm người bạn" — đó là bốn người ở trọ và một người đàn ông đến để mua ngôi nhà.',
    bad: 'Sai. Hãy so đường nét xương hàm và dáng đứng với ảnh chân dung doanh nghiệp.',
  },
  f08: {
    prompt: 'Hồ sơ phá dỡ 2014 ghi "không san lấp hầm". Ai là người ký duyệt phần ngầm?',
    options: [
      { id: 'a', text: 'Không có chữ ký nào — hồ sơ bị thiếu trang.' },
      { id: 'b', text: 'Trần Đức Vinh, đại diện chủ đầu tư.' },
      { id: 'c', text: 'Lê Quốc Bảo — khi đó là nhân viên tổ quản lý nhà cấp 4.' },
    ],
    answer: 'c',
    ok: 'Đúng. Bảo biết chính xác cái hầm nằm ở đâu từ năm 2014. Việc chỉ đạo "đổ thêm đất" tháng 10/2025 là che giấu.',
    bad: 'Sai. Đọc lại trang nghiệm thu cuối hồ sơ.',
  },
  f05: {
    prompt: 'Đối chiếu giờ đăng bài với giờ Khải mất liên lạc. Kết luận nào đúng?',
    options: [
      { id: 'a', text: 'Bài chưa từng được đăng — hệ thống ghi nhận lỗi.' },
      { id: 'b', text: 'Bài đã đăng đúng 23:17 ngày 17/11 theo lịch hẹn sẵn từ trước đó ít nhất 22 giờ.' },
      { id: 'c', text: 'Bài được đăng lúc 09:20 ngày 20/11, sau khi phát hiện mất tích.' },
    ],
    answer: 'b',
    ok: 'Đúng. Đây là cú lật lớn nhất của hồ sơ: sự thật đã lên sóng trước khi bất kỳ ai kịp giấu nó.',
    bad: 'Sai. Kiểm tra cột "thời điểm hẹn đăng" trong log máy chủ.',
  },
};

export function Analysis({ c }: { c: CaseData }) {
  const { progress, dispatch } = useGame();
  const p = progress(c.id);
  const [active, setActive] = useState<string | null>(null);
  const [phase, setPhase] = useState<'intro' | 'ok' | 'bad'>('intro');
  const [answer, setAnswer] = useState<string | null>(null);

  const tasks = forensics;
  const done = p?.forensicsDone ?? [];
  const available = tasks.filter((t) => forensicUnlocked(t.requires, p) && !done.includes(t.clueId));
  const locked = tasks.filter((t) => !forensicUnlocked(t.requires, p));

  const open = (id: string) => {
    setActive(id);
    setPhase('intro');
    setAnswer(null);
  };

  const complete = (id: string) => {
    dispatch({ type: 'clue', caseId: c.id, clueId: id });
    dispatch({ type: 'forensic', caseId: c.id, clueId: id });
    setPhase('ok');
    // giám định xong = một lần "ghi vào hồ sơ": giấy + dấu, không phải tiếng chuông
    cue('paper-place');
    setTimeout(() => cue('stamp'), 160);
  };

  return (
    <div>
      <SectionTitle
        kicker="Phòng phân tích chứng cứ"
        title="Giám định & đối chiếu"
        right={<span className="hud-line">{done.length}/{tasks.length} phân tích hoàn tất</span>}
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <div>
          <div className="label mb-2">Phân tích khả dụng</div>
          <div className="space-y-2">
            {available.filter((t) => !done.includes(t.clueId)).map((t) => (
              <button
                key={t.clueId}
                onClick={() => open(t.clueId)}
                className="flex w-full items-start gap-3 border border-steel/40 bg-coal/50 p-3 text-left transition-colors hover:border-brass/60 hover:bg-coal"
              >
                <span className="mt-0.5 text-brass">
                  <Icon name={t.tool === 'tape' ? 'tape' : t.tool === 'handwriting' ? 'edit' : t.tool === 'lab' ? 'lam' : t.tool === 'compare' ? 'eye' : 'folder'} className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-serif text-sm text-ivory">{t.title}</span>
                  <span className="mt-0.5 block text-[11.5px] leading-relaxed text-ash">{t.brief}</span>
                </span>
                <Icon name="arrow" className="mt-1 h-3.5 w-3.5 shrink-0 text-ash" />
              </button>
            ))}
            {available.filter((t) => !done.includes(t.clueId)).length === 0 && (
              <div className="border border-steel/25 bg-coal/30 p-4 text-[12px] text-ash">
                Không còn phân tích nào thực hiện được với dữ kiện hiện có. Hãy khám thêm hiện trường hoặc thẩm vấn.
              </div>
            )}
          </div>

          {done.length > 0 && (
            <>
              <div className="label mb-2 mt-5">Đã hoàn tất</div>
              <div className="space-y-1.5">
                {done.map((id) => {
                  const clue = c.clues.find((x) => x.id === id);
                  return (
                    <button key={id} onClick={() => open(id)} className="flex w-full items-center gap-2 border border-moss/40 bg-moss/5 px-3 py-2 text-left">
                      <Icon name="check" className="h-3.5 w-3.5 text-moss" />
                      <span className="text-[12px] text-bone/80">{clue?.name}</span>
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {locked.length > 0 && (
            <>
              <div className="label mb-2 mt-5">Cần thêm dữ kiện</div>
              <div className="space-y-1.5">
                {locked.map((t) => (
                  <div key={t.clueId} className="flex items-center gap-2 border border-steel/20 px-3 py-2 opacity-60">
                    <Icon name="key" className="h-3 w-3 text-ash" />
                    <span className="text-[11.5px] text-ash">{t.title}</span>
                    <span className="ml-auto font-mono text-[9px] text-ash/70">{t.requires.length} dữ kiện</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        <Contradictions c={c} />
      </div>

      <Modal
        open={!!active}
        onClose={() => setActive(null)}
        wide
        kicker="Phân tích chứng cứ"
        title={tasks.find((t) => t.clueId === active)?.title ?? c.clues.find((x) => x.id === active)?.name}
      >
        {active && (
          <ForensicRunner
            id={active}
            phase={phase}
            setPhase={setPhase}
            answer={answer}
            setAnswer={setAnswer}
            onComplete={() => complete(active)}
            c={c}
          />
        )}
      </Modal>
    </div>
  );
}

function ForensicRunner({
  id, phase, setPhase, answer, setAnswer, onComplete, c,
}: {
  id: string; phase: 'intro' | 'ok' | 'bad'; setPhase: (p: 'intro' | 'ok' | 'bad') => void;
  answer: string | null; setAnswer: (v: string | null) => void; onComplete: () => void; c: CaseData;
}) {
  const clue = c.clues.find((x) => x.id === id);
  const quiz = QUIZ[id];

  // ── Mini-game phục hồi băng từ ──
  if (id === 'f01') {
    return <TapeGame onComplete={onComplete} phase={phase} clue={clue!} />;
  }

  if (!quiz) {
    return (
      <div>
        <ExhibitArt kind={clue?.art} />
        <p className="mt-4 whitespace-pre-line text-[13px] leading-relaxed text-bone/80">{clue?.detail}</p>
        {phase !== 'ok' ? (
          <button onClick={onComplete} className="btn btn-primary mt-4">Đưa vào hồ sơ</button>
        ) : (
          <Stamp tone="brass">Đã đưa vào hồ sơ</Stamp>
        )}
      </div>
    );
  }

  return (
    <div>
      <p className="mb-4 text-[13px] leading-relaxed text-bone/80">{quiz.prompt}</p>
      <div className="space-y-2">
        {quiz.options.map((o) => (
          <button
            key={o.id}
            onClick={() => setAnswer(o.id)}
            className={cx(
              'block w-full border px-3 py-2.5 text-left text-[12.5px] transition-colors',
              answer === o.id ? 'border-brass/70 bg-brass/10 text-ivory' : 'border-steel/40 text-bone/75 hover:border-brass/50',
            )}
          >
            {o.text}
          </button>
        ))}
      </div>

      {phase === 'bad' && <p className="mt-3 text-[12px] leading-relaxed text-ember">{quiz.bad}</p>}
      {phase === 'ok' && (
        <div className="mt-3 border-l border-brass/60 pl-3">
          <p className="text-[12.5px] leading-relaxed text-brass">{quiz.ok}</p>
          <p className="mt-2 whitespace-pre-line text-[12px] leading-relaxed text-bone/80">{clue?.detail}</p>
        </div>
      )}

      <div className="mt-4 flex gap-2">
        {phase !== 'ok' ? (
          <button
            onClick={() => (answer === quiz.answer ? onComplete() : setPhase('bad'))}
            disabled={!answer}
            className="btn btn-primary"
          >
            Xác nhận kết luận
          </button>
        ) : (
          <Stamp tone="brass">Đã đưa vào hồ sơ</Stamp>
        )}
      </div>
    </div>
  );
}

// ── Mini-game: phục hồi băng từ ───────────────────────────────
function TapeGame({ onComplete, phase, clue }: { onComplete: () => void; phase: string; clue: NonNullable<CaseData['clues'][number]> }) {
  const [pos, setPos] = useState(0);
  const [tries, setTries] = useState(0);
  const [msg, setMsg] = useState<string | null>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const target = { from: 26, to: 44 };

  const seek = (clientX: number) => {
    const el = barRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const pct = Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100));
    setPos(pct);
  };

  const scan = () => {
    setTries((t) => t + 1);
    if (pos >= target.from && pos <= target.to) {
      setMsg('Tìm thấy vùng từ tính bị xoá. Đang phục hồi…');
      setTimeout(onComplete, 500);
      cue('cassette');
    } else {
      setMsg(
        pos < target.from
          ? 'Vùng này vẫn còn tín hiệu gốc — chỉ là tiếng mưa và tiếng đồng hồ.'
          : 'Vùng này là khoảng lặng tự nhiên của băng. Không có gì bị xoá ở đây.',
      );
      cue('deny');
    }
  };

  const bars = useMemo(
    () => Array.from({ length: 120 }).map((_, i) => {
      const pct = (i / 120) * 100;
      const inTarget = pct >= target.from && pct <= target.to;
      const base = inTarget ? 0.12 : 0.25 + Math.abs(Math.sin(i * 0.7)) * 0.7 * (0.5 + Math.abs(Math.sin(i * 0.13)));
      return { h: Math.max(4, base * 100), inTarget };
    }),
    [],
  );

  return (
    <div>
      <p className="mb-3 text-[13px] leading-relaxed text-bone/80">
        Băng bị xoá bằng nam châm vĩnh cửu kéo tay — vùng bị xoá vẫn còn dư từ tính yếu. Di chuyển đầu đọc và tìm
        vùng có biên độ sụp xuống bất thường. Bạn đã thử {tries} lần.
      </p>

      <div
        ref={barRef}
        onPointerDown={(e) => seek(e.clientX)}
        onPointerMove={(e) => e.buttons === 1 && seek(e.clientX)}
        className="relative h-32 w-full cursor-crosshair border border-steel/50 bg-[#0d0e11] select-none"
      >
        <div className="absolute inset-0 flex items-center gap-[1px] px-1">
          {bars.map((b, i) => (
            <div
              key={i}
              className="flex-1"
              style={{ height: `${b.h}%`, background: phase === 'ok' && b.inTarget ? '#b08d57' : b.inTarget ? '#3a3e4a' : '#8b8d95', opacity: b.inTarget ? 0.55 : 0.75 }}
            />
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 w-px bg-ember" style={{ left: `${pos}%` }}>
          <div className="absolute -left-1.5 top-0 h-3 w-3 rotate-45 bg-ember" />
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-between px-1 font-mono text-[8px] text-ash/60">
          <span>00:00</span><span>01:30</span><span>03:00</span><span>04:30</span>
        </div>
      </div>

      {msg && <p className={cx('mt-2 text-[12px] leading-relaxed', phase === 'ok' ? 'text-brass' : 'text-ash')}>{msg}</p>}

      {phase !== 'ok' ? (
        <button onClick={scan} className="btn btn-primary mt-3">Đọc tại vị trí này</button>
      ) : (
        <div className="mt-3">
          <Stamp tone="brass">Đã phục hồi</Stamp>
          <p className="mt-3 whitespace-pre-line text-[12.5px] leading-relaxed text-bone/80">{clue.detail}</p>
        </div>
      )}
    </div>
  );
}

// ── Đối chiếu lời khai ───────────────────────────────────────
function Contradictions({ c }: { c: CaseData }) {
  const { progress, dispatch } = useGame();
  const p = progress(c.id);
  const found = p?.contradictions ?? [];
  const [pick, setPick] = useState<string[]>([]);
  const [result, setResult] = useState<{ ok: boolean; explain?: string; why?: string; key?: boolean } | null>(null);

  const statements = useMemo(
    () => c.contradictions.flatMap((k) => [
      { key: `${k.id}:a`, cid: k.id, who: k.a.who, text: k.a.text },
      { key: `${k.id}:b`, cid: k.id, who: k.b.who, text: k.b.text },
    ]),
    [c],
  );

  const choose = (key: string) => {
    setResult(null);
    setPick((prev) => {
      if (prev.includes(key)) return prev.filter((k) => k !== key);
      if (prev.length >= 2) return [prev[1], key];
      return [...prev, key];
    });
  };

  const check = () => {
    if (pick.length !== 2) return;
    const [a, b] = pick;
    const ca = a.split(':')[0];
    const cb = b.split(':')[0];
    if (ca === cb && a.endsWith(':a') !== b.endsWith(':a')) {
      const k = c.contradictions.find((x) => x.id === ca)!;
      dispatch({ type: 'contradiction', caseId: c.id, id: ca });
      setResult({ ok: true, explain: k.explain, why: k.why, key: k.key });
      cue('contradiction');
    } else {
      setResult({ ok: false });
      cue('deny');
    }
    setPick([]);
  };

  return (
    <div>
      <div className="label mb-2">Đối chiếu lời khai</div>
      <p className="mb-3 text-[11.5px] leading-relaxed text-bone/60">
        Chọn hai phát biểu mâu thuẫn nhau. Mâu thuẫn chỉ có giá trị khi hai bên nói về <em>cùng một sự việc</em>.
      </p>

      <div className="max-h-[360px] space-y-1.5 overflow-y-auto pr-1 scroll-thin">
        {statements.map((s) => {
          const sel = pick.includes(s.key);
          const solved = found.includes(s.cid);
          return (
            <button
              key={s.key}
              onClick={() => choose(s.key)}
              className={cx(
                'block w-full border px-2.5 py-2 text-left transition-colors',
                sel ? 'border-ember/70 bg-ember/10' : solved ? 'border-moss/40 bg-moss/5' : 'border-steel/30 hover:border-brass/50',
              )}
            >
              <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-brass">{s.who}</div>
              <div className="text-[11.5px] leading-snug text-bone/80">{s.text}</div>
              {solved && <div className="mt-1 font-mono text-[8px] uppercase tracking-[0.16em] text-moss">đã đối chiếu</div>}
            </button>
          );
        })}
      </div>

      <div className="mt-3 flex items-center gap-2">
        <button onClick={check} disabled={pick.length !== 2} className="btn btn-primary !px-3 !py-1.5">
          Đối chiếu
        </button>
        <span className="hud-line">{found.length}/{c.contradictions.length} mâu thuẫn</span>
      </div>

      {result?.ok && (
        <div className="mt-3 animate-fadeUp border-l border-brass/60 pl-3">
          <div className="mb-1 flex items-center gap-1.5 text-brass">
            <Icon name="check" className="h-3.5 w-3.5" />
            <span className="font-serif text-sm">Mâu thuẫn được xác lập</span>
          </div>
          <p className="text-[12px] leading-relaxed text-bone/80">{result.explain}</p>
          {result.why && (
            <div className="mt-3 border-t border-steel/30 pt-2.5" data-contra-why>
              <div className="mb-1 flex items-center gap-1.5">
                <span className="hud-line">Vì sao điều này quan trọng</span>
                {result.key && (
                  <span className="border border-brass/50 px-1.5 py-[1px] font-mono text-[8.5px] uppercase tracking-[0.14em] text-brass">
                    trụ cột
                  </span>
                )}
              </div>
              <p className="text-[12px] leading-relaxed text-bone/70">{result.why}</p>
            </div>
          )}
        </div>
      )}
      {result && !result.ok && (
        <p className="mt-3 text-[12px] text-ash">
          Hai câu này không nói về cùng một sự việc — hoặc không thật sự loại trừ nhau. Thử lại.
        </p>
      )}
    </div>
  );
}
