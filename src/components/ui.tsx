import { useEffect, useRef, useState } from 'react';

// ═══════════════════════════════════════════════════════════════
// PRIMITIVES
// ═══════════════════════════════════════════════════════════════

export function cx(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(' ');
}

export function Stamp({ children, tone = 'blood' }: { children: React.ReactNode; tone?: 'blood' | 'brass' | 'ash' }) {
  const map = {
    blood: 'border-ember/60 text-ember/90',
    brass: 'border-brass/60 text-brass',
    ash: 'border-steel text-ash',
  } as const;
  return <span className={cx('stamp', map[tone])}>{children}</span>;
}

export function Bar({ value, max = 100, tone = 'ember' }: { value: number; max?: number; tone?: string }) {
  const pct = Math.max(0, Math.min(100, (value / Math.max(1, max)) * 100));
  const color = tone === 'brass' ? '#b08d57' : tone === 'moss' ? '#5d7a5a' : '#b3352f';
  return (
    <div className="h-[3px] w-full overflow-hidden rounded-full bg-steel/40">
      <div
        className="h-full rounded-full transition-all duration-700 ease-out"
        style={{ width: `${pct}%`, background: color, boxShadow: `0 0 10px ${color}88` }}
      />
    </div>
  );
}

export function SectionTitle({ kicker, title, right }: { kicker?: string; title: string; right?: React.ReactNode }) {
  return (
    <div className="mb-4 flex items-end justify-between gap-4 border-b border-steel/40 pb-2">
      <div>
        {kicker && <div className="label mb-1">{kicker}</div>}
        <h3 className="font-serif text-lg tracking-wide text-ivory">{title}</h3>
      </div>
      {right}
    </div>
  );
}

// ── Modal ────────────────────────────────────────────────────
export function Modal({
  open, onClose, children, title, kicker, wide,
}: {
  open: boolean; onClose: () => void; children: React.ReactNode; title?: string; kicker?: string; wide?: boolean;
}) {
  useEffect(() => {
    if (!open) return;
    const h = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', h);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', h);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center" role="dialog" aria-modal>
      <div className="absolute inset-0 animate-fadeIn bg-ink/85 backdrop-blur-sm" onClick={onClose} />
      <div
        className={cx(
          'relative z-10 max-h-[92vh] w-full overflow-y-auto animate-fadeUp border border-steel/60 bg-coal/98 shadow-file scroll-thin',
          wide ? 'sm:max-w-4xl' : 'sm:max-w-2xl',
        )}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-steel/50 bg-coal/98 px-4 py-3 sm:px-6">
          <div className="min-w-0">
            {kicker && <div className="label mb-0.5">{kicker}</div>}
            {title && <h3 className="truncate font-serif text-base text-ivory sm:text-lg">{title}</h3>}
          </div>
          <button onClick={onClose} className="btn btn-ghost shrink-0 !px-3 !py-1.5" aria-label="Đóng">
            <Icon name="close" className="h-3.5 w-3.5" />
          </button>
        </div>
        <div className="px-4 py-4 sm:px-6 sm:py-5">{children}</div>
      </div>
    </div>
  );
}

// ── Typewriter ───────────────────────────────────────────────
export function Typewriter({
  text, speed = 18, onDone, className, skip,
}: { text: string; speed?: number; onDone?: () => void; className?: string; skip?: boolean }) {
  const [n, setN] = useState(skip ? text.length : 0);
  const done = useRef(false);
  useEffect(() => {
    if (skip) {
      setN(text.length);
      return;
    }
    setN(0);
    done.current = false;
  }, [text, skip]);
  useEffect(() => {
    if (skip || n >= text.length) {
      if (!done.current && n >= text.length) {
        done.current = true;
        onDone?.();
      }
      return;
    }
    const t = setTimeout(() => setN((v) => Math.min(text.length, v + 2)), speed);
    return () => clearTimeout(t);
  }, [n, text, speed, skip, onDone]);
  return (
    <span className={className}>
      {text.slice(0, n)}
      {n < text.length && <span className="ml-0.5 inline-block h-[1em] w-[2px] animate-flicker bg-ember align-middle" />}
    </span>
  );
}

// ── Icons ────────────────────────────────────────────────────
const PATHS: Record<string, string> = {
  search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm10 2-4.35-4.35',
  folder: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z',
  user: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z',
  clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM12 6v6l4 2',
  map: 'm9 3-6 3v15l6-3 6 3 6-3V3l-6 3-6-3Zm0 0v15m6-12v15',
  pin: 'M12 22s7-7.2 7-12A7 7 0 0 0 5 10c0 4.8 7 12 7 12Zm0-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  doc: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Zm0 0v6h6M8 13h8M8 17h5',
  chat: 'M21 12a8 8 0 0 1-11.6 7.1L4 21l1.9-5.4A8 8 0 1 1 21 12Z',
  link: 'M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1m-1 8a5 5 0 0 1-7 0l-2-2a5 5 0 0 1 7-7l1 1',
  close: 'M18 6 6 18M6 6l12 12',
  check: 'm5 13 4 4L19 7',
  arrow: 'M5 12h14m-6-6 6 6-6 6',
  back: 'M19 12H5m6 6-6-6 6-6',
  sound: 'M11 5 6 9H2v6h4l5 4V5Zm4.5 3.5a5 5 0 0 1 0 7M19 6a9 9 0 0 1 0 12',
  mute: 'M11 5 6 9H2v6h4l5 4V5ZM23 9l-6 6M17 9l6 6',
  trophy: 'M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Zm10 1h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3',
  tape: 'M4 6h16v9a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V6Zm5 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm6 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z',
  scale: 'M12 3v18M7 21h10M12 6 4 10l3 5 5-5 5 5 3-5-8-4Z',
  lam: 'M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V18h8v-3.3A7 7 0 0 0 12 2Z',
  key: 'M15 7a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0 4h7m-3 0v3m-3-3v2',
  eye: 'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  book: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20M4 19.5V5a2 5 0 0 1 2.5-2H20v18H6.5A2.5 2.5 0 0 1 4 19.5Z',
  edit: 'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5Z',
  logout: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4m7 14 5-5-5-5m5 5H9',
  plus: 'M12 5v14M5 12h14',
  refresh: 'M21 12a9 9 0 1 1-3-6.7M21 3v6h-6',
};

export function Icon({ name, className = 'h-4 w-4', stroke = 1.6 }: { name: string; className?: string; stroke?: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d={PATHS[name] ?? PATHS.doc} />
    </svg>
  );
}

// ── Toast ────────────────────────────────────────────────────
export function useToast() {
  const [items, setItems] = useState<{ id: number; text: string; tone?: 'ok' | 'warn' }[]>([]);
  const push = (text: string, tone: 'ok' | 'warn' = 'ok') => {
    const id = Date.now() + Math.random();
    setItems((p) => [...p, { id, text, tone }]);
    setTimeout(() => setItems((p) => p.filter((i) => i.id !== id)), 3600);
  };
  const node = (
    <div className="pointer-events-none fixed bottom-4 left-1/2 z-[80] flex w-[min(92vw,26rem)] -translate-x-1/2 flex-col gap-2">
      {items.map((i) => (
        <div
          key={i.id}
          className={cx(
            'animate-fadeUp rounded-sm border px-3 py-2 text-center font-mono text-[10px] uppercase tracking-[0.14em] backdrop-blur',
            i.tone === 'warn' ? 'border-ember/50 bg-ink/95 text-ember' : 'border-brass/40 bg-ink/95 text-brass',
          )}
        >
          {i.text}
        </div>
      ))}
    </div>
  );
  return { push, node };
}

// ── Credit ───────────────────────────────────────────────────
// Khu credit nhỏ, đặt ở chân trang giới thiệu và chân bàn điều tra.
export function Credit({ compact }: { compact?: boolean }) {
  return (
    <div className={cx('flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between', compact && 'gap-2')}>
      <div>
        <div className="font-mono text-[9.5px] uppercase tracking-[0.26em] text-brass/80">Himorie: Hồ sơ mật</div>
        <p className="mt-2 text-[12px] leading-relaxed text-bone/70">
          Được thực hiện bởi <span className="text-ivory">xer0n</span>
        </p>
        {!compact && (
          <p className="mt-1 text-[11.5px] leading-relaxed text-ash">
            Một vụ án duy nhất · không tài khoản · tiến độ lưu trên máy bạn
          </p>
        )}
      </div>
      <div className="sm:text-right">
        <div className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-ash">Cộng đồng Discord</div>
        <a
          href="https://discord.gg/himorie"
          target="_blank"
          rel="noreferrer noopener"
          data-discord
          className="mt-1 inline-flex items-center gap-2 border-b border-steel/60 pb-0.5 font-serif text-[15px] text-ivory transition-colors hover:border-brass hover:text-brass"
        >
          Himorie
          <Icon name="link" className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}

// ── Portrait ─────────────────────────────────────────────────
// Ảnh chân dung thật (semi-realistic, ánh sáng noir) nằm trong /public/portraits.
// Bản nhỏ 320px cho danh sách, bản 880px cho hồ sơ và phòng thẩm vấn.
// `grade` đổi tông màu theo thái độ của nhân vật — không cần thêm ảnh.
export type PortraitGrade = 'neutral' | 'cold' | 'warm' | 'hollow';

const GRADES: Record<PortraitGrade, string> = {
  neutral: 'saturate-[0.92] contrast-[1.04]',
  cold: 'saturate-[0.62] contrast-[1.1] brightness-[0.86]',
  warm: 'saturate-[1.02] contrast-[1.02] brightness-[1.04]',
  hollow: 'saturate-[0.35] contrast-[1.16] brightness-[0.78]',
};

export function Portrait({
  seed, size = 72, className, tilt, grade = 'neutral', full, ring, fluid,
}: {
  seed: string;
  size?: number;
  className?: string;
  tilt?: number;
  grade?: PortraitGrade;
  /** dùng bản 880px thay vì 320px */
  full?: boolean;
  ring?: boolean;
  /** giãn theo khung cha (dùng cho hồ sơ lớn, phòng thẩm vấn) */
  fluid?: boolean;
}) {
  const src = full ? `/portraits/${seed}.jpg` : `/portraits/sm/${seed}.jpg`;
  return (
    <span
      className={cx(
        'relative block overflow-hidden bg-soot',
        fluid ? 'h-full w-full' : 'shrink-0',
        ring && 'ring-1 ring-brass/30',
        className,
      )}
      style={
        fluid
          ? { transform: tilt ? `rotate(${tilt}deg)` : undefined }
          : { width: size, height: Math.round(size * 1.3333), transform: tilt ? `rotate(${tilt}deg)` : undefined }
      }
    >
      <img
        src={src}
        alt=""
        loading="lazy"
        decoding="async"
        className={cx('h-full w-full object-cover object-[50%_26%] transition-[filter,transform] duration-700', GRADES[grade])}
      />
      {/* viền tối kiểu ảnh hồ sơ + hạt phim */}
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/20" />
      <span className="pointer-events-none absolute inset-0 shadow-[inset_0_0_24px_rgba(0,0,0,0.55)]" />
    </span>
  );
}

export function useNow(intervalMs = 60000) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(t);
  }, [intervalMs]);
  return now;
}

export function fmtDuration(ms: number) {
  const s = Math.floor(ms / 1000);
  const m = Math.floor(s / 60);
  const h = Math.floor(m / 60);
  if (h > 0) return `${h}g ${m % 60}p`;
  if (m > 0) return `${m}p ${s % 60}s`;
  return `${s}s`;
}

export function fmtDate(t: number) {
  const d = new Date(t);
  return d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
}
