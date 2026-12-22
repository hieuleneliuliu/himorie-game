import { useCallback, useEffect, useRef, useState } from 'react';
import type { CaseData, Scene } from '../types';
import { sceneUnlocked, useGame } from '../state/game';
import { Icon, cx } from './ui';
import { cue, playZone } from '../lib/audio';
import { anglesOf, plates, spotOf, visibleIn } from '../data/case001/visuals/scenes';
import { useIsDesktop } from '../lib/useIsDesktop';

interface Cam {
  s: number;
  cx: number;
  cy: number;
}

const IDLE: Cam = { s: 1, cx: 0.5, cy: 0.5 };

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

function clampCam(cam: Cam): Cam {
  const s = clamp(cam.s, 1, 3.2);
  const half = 0.5 / s;
  return { s, cx: clamp(cam.cx, half, 1 - half), cy: clamp(cam.cy, half, 1 - half) };
}

/**
 * Hiện trường — khung khám xét thật.
 *
 * Ảnh toàn cảnh chiếm gần hết vùng làm việc; hotspot là những dấu mốc nhỏ đặt
 * theo toạ độ chuẩn hoá trên chính khung ảnh. Chọn một mốc thì camera đẩy vào
 * đúng vật thể và inspector mở bên cạnh — không còn danh sách thẻ bên dưới ảnh.
 * Kéo để di chuyển, lăn chuột hoặc dùng nút để phóng to; trên mobile là chạm và
 * kéo, inspector trượt lên từ đáy.
 */
export function CrimeScene({ c, onGoInterrogation }: { c: CaseData; onGoInterrogation: () => void }) {
  const { progress, dispatch } = useGame();
  const p = progress(c.id);

  const wide = useIsDesktop();
  const [sceneId, setSceneId] = useState(c.scenes[0].id);
  /** Góc nhìn đang mở: 'wide' = toàn cảnh, còn lại là các góc cận cảnh có ảnh riêng */
  const [angleId, setAngleId] = useState('wide');
  const [focus, setFocus] = useState<string | null>(null);
  const [cam, setCam] = useState<Cam>(IDLE);
  const [dragging, setDragging] = useState(false);
  // đặt lại khung hình kiểu "cắt cảnh" (không trượt) — dùng khi ghi vật chứng xong
  const [snap, setSnap] = useState(false);
  const [seen, setSeen] = useState<Record<string, true>>({});
  const wrapRef = useRef<HTMLDivElement | null>(null);
  // khung hình trước khi đẩy camera vào một vật thể — để trả lại đúng chỗ cũ
  const prevCam = useRef<Cam>(IDLE);
  const dragRef = useRef<{ x: number; y: number; cx: number; cy: number; moved: boolean } | null>(null);

  const scene = c.scenes.find((s) => s.id === sceneId)!;

  // mỗi hiện trường một không gian âm thanh riêng (crossfade, không chồng)
  useEffect(() => {
    playZone(sceneId === 'phong04' ? 'room04' : sceneId === 'baixe' ? 'yard' : sceneId === 'studio' ? 'studio' : 'interview');
    return () => {
      // rời hiện trường → về không gian bàn điều tra (không giữ tiếng mưa trong phòng hồ sơ)
      void playZone('desk');
    };
  }, [sceneId]);
  const plate = plates[sceneId];
  const sceneAngles = anglesOf(sceneId);
  const angle = sceneAngles.find((a) => a.id === angleId) ?? null;
  /** ảnh đang hiển thị: ảnh của góc cận cảnh, hoặc ảnh toàn cảnh */
  const viewSrc = angle?.src ?? plate?.src;
  const unlocked = sceneUnlocked(scene, p);
  const clueOf = (id: string) => c.clues.find((x) => x.id === id);
  const own = (id: string) => !!p?.clues.includes(id);

  const progressOf = (s: Scene) => {
    const got = s.hotspots.filter((h) => own(h.clueId)).length;
    return { got, total: s.hotspots.length };
  };

  /** Quan sát lại: chỉ hiện khi đã thu thập và đã có căn cứ mới */
  const rereadFor = useCallback(
    (clueId: string) => {
      const h = scene.hotspots.find((x) => x.clueId === clueId);
      if (!h?.reread?.length) return null;
      if (!p?.clues.includes(clueId)) return null;
      return (
        h.reread.find((r) => {
          const clueOk = (r.needs?.clues ?? []).every((x) => p.clues.includes(x));
          const flagOk = (r.needs?.flags ?? []).every((x) => p.flags.includes(x));
          return clueOk && flagOk;
        })?.note ?? null
      );
    },
    [scene, p],
  );

  /** Trả camera về khung hình người chơi đang xem trước khi soi một vật thể. */
  const releaseCam = () => setCam(clampCam(prevCam.current));
  const snapCamHome = () => {
    setSnap(true);
    releaseCam();
    requestAnimationFrame(() => requestAnimationFrame(() => setSnap(false)));
  };

  const collect = (clueId: string) => {
    cue('collect');
    dispatch({ type: 'clue', caseId: c.id, clueId });
    // ghi xong thì cắt về khung hình cũ: người chơi vẫn đọc được tấm phiếu nhưng không
    // bị kẹt trong khung phóng to — mọi mốc khác lập tức nằm lại trong tầm bấm
    snapCamHome();
  };

  const openScene = (s: Scene) => {
    setSceneId(s.id);
    setAngleId('wide');
    setFocus(null);
    setCam(IDLE);
    prevCam.current = IDLE;
    cue('paper');
    if (sceneUnlocked(s, p)) dispatch({ type: 'scene', caseId: c.id, sceneId: s.id });
  };

  /** Đưa camera tới một điểm trên ảnh (toạ độ 0..1) */
  const focusOn = (fx: number, fy: number, s = 2.1) => setCam(clampCam({ s, cx: fx, cy: fy }));

  const pick = (clueId: string) => {
    if (focus === clueId) {
      setFocus(null);
      releaseCam();
      return;
    }
    const h = scene.hotspots.find((x) => x.clueId === clueId);
    if (!h) return;
    const [fx, fy] = spotOf(scene.id, clueId, h.x, h.y, angleId);
    if (!focus) prevCam.current = cam;
    setFocus(clueId);
    setSeen((v) => ({ ...v, [clueId]: true }));
    focusOn(fx, fy);
    // trên mobile tấm trượt che đáy màn hình: kéo khung ảnh lên để vẫn thấy đúng vật thể
    if (!wide) {
      requestAnimationFrame(() => {
        const r = wrapRef.current?.getBoundingClientRect();
        if (r && (r.bottom > window.innerHeight - 300 || r.top < 90)) {
          window.scrollBy({ top: r.top - 96, behavior: 'smooth' });
        }
      });
    }
    cue(own(clueId) ? 'pin' : 'paper');
  };

  // ── kéo để di chuyển ảnh ───────────────────────────────────────────
  const onPointerDown = (e: React.PointerEvent) => {
    if (cam.s <= 1.01) return;
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    dragRef.current = { x: e.clientX, y: e.clientY, cx: cam.cx, cy: cam.cy, moved: false };
    setDragging(true);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = dragRef.current;
    const wrap = wrapRef.current;
    if (!d || !wrap) return;
    const r = wrap.getBoundingClientRect();
    const dx = (e.clientX - d.x) / (cam.s * r.width);
    const dy = (e.clientY - d.y) / (cam.s * r.height);
    if (Math.abs(e.clientX - d.x) + Math.abs(e.clientY - d.y) > 3) d.moved = true;
    setCam(clampCam({ s: cam.s, cx: d.cx - dx, cy: d.cy - dy }));
  };
  const onPointerUp = () => {
    dragRef.current = null;
    setDragging(false);
  };

  const zoomAt = (factor: number) => setCam((v) => clampCam({ ...v, s: v.s * factor }));

  // cuộn chuột để phóng to khi trỏ trong khung ảnh
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 2) return;
      e.preventDefault();
      setCam((v) => clampCam({ ...v, s: v.s * (e.deltaY < 0 ? 1.12 : 0.9) }));
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  // nạp trước ảnh các góc cận cảnh của hiện trường đang mở (chỉ 3–5 ảnh, không phải cả bộ)
  useEffect(() => {
    sceneAngles.forEach((a) => {
      const img = new Image();
      img.src = a.small;
    });
  }, [sceneAngles]);

  const focusedClue = focus ? clueOf(focus) : null;
  const focusedOwned = focus ? own(focus) : false;
  const reread = focus ? rereadFor(focus) : null;

  const stateOf = (clueId: string): 'owned' | 'fresh' | 'idle' => (own(clueId) ? 'owned' : 'idle');

  /** Đổi góc nhìn: giữ nguyên hiện trường, đưa camera về khung của góc mới. */
  const switchAngle = (id: string) => {
    setAngleId(id);
    setCam(IDLE);
    prevCam.current = IDLE;
    cue('paper');
    // mốc đang xem không có trong khung mới thì đóng inspector
    if (focus && !visibleIn(id, scene.id, focus)) setFocus(null);
  };

  /** Hotspot hiển thị trong khung đang mở */
  const shownSpots = scene.hotspots.filter((h) => visibleIn(angleId, scene.id, h.clueId));

  return (
    <div>
      {/* ── chọn địa điểm: dải hồ sơ, không phải lưới card ───────────── */}
      <div className="mb-3 flex flex-wrap items-end justify-between gap-2 border-b border-steel/30 pb-2">
        <div>
          <div className="kicker mb-1">Khám nghiệm hiện trường</div>
          <h2 className="t-title text-[20px] sm:text-[24px]">{scene.name.split('—')[0]}</h2>
        </div>
        <div className="flex items-center gap-2">
          {c.scenes.map((s) => {
            const ok = sceneUnlocked(s, p);
            const { got, total } = progressOf(s);
            const here = s.id === scene.id;
            return (
              <button
                key={s.id}
                data-scene={s.id}
                onClick={() => openScene(s)}
                className={cx(
                  'group flex items-center gap-2 border px-2.5 py-1.5 transition-colors',
                  here ? 'border-ember/70 bg-ember/10' : 'border-steel/35 hover:border-brass/50',
                  !ok && 'opacity-55',
                )}
              >
                {!ok && <Icon name="key" className="h-3 w-3 text-ash" />}
                <span className={cx('font-mono text-[9px] uppercase tracking-[0.14em]', here ? 'text-ivory' : 'text-ash')}>
                  {s.name.split('—')[0].replace('Phòng 04', 'P.04').replace('Bãi trông xe', 'Sân sau').replace('Phòng thu Hạc Vàng', 'Hạc Vàng').replace('Phòng 02', 'P.02')}
                </span>
                <span className="font-mono text-[9px] text-ash/60">{ok ? `${got}/${total}` : '—'}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── góc nhìn: toàn cảnh + các góc cận cảnh có ảnh riêng ─────── */}
      {sceneAngles.length > 0 && (
        <div className="mb-2 flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar" data-angles>
          <span className="shrink-0 font-mono text-[8.5px] uppercase tracking-[0.16em] text-steel">góc nhìn</span>
          {[{ id: 'wide', label: 'Toàn cảnh' }, ...sceneAngles.map((a) => ({ id: a.id, label: a.label }))].map((a) => {
            const active = angleId === a.id;
            const here = a.id === 'wide' ? scene.hotspots.length : sceneAngles.find((x) => x.id === a.id)!.spots;
            const count = a.id === 'wide' ? scene.hotspots.length : Object.keys(here as Record<string, unknown>).length;
            return (
              <button
                key={a.id}
                data-angle={a.id}
                onClick={() => switchAngle(a.id)}
                className={cx(
                  'flex shrink-0 items-center gap-1.5 border px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] transition-colors',
                  active ? 'border-brass/70 bg-brass/10 text-brass' : 'border-steel/35 text-ash hover:border-steel/70 hover:text-bone',
                )}
              >
                {a.label}
                <span className="text-[8px] text-steel">{count}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* ── khung khám xét ──────────────────────────────────────────── */}
      <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0">
          <div className="relative border border-steel/50 bg-ink surface-desk">
            {/* nhãn kỹ thuật trên khung */}
            <div className="pointer-events-none absolute left-0 right-0 top-0 z-20 flex items-center justify-between px-3 py-2">
              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-bone/60">{plate?.stamp ?? 'HIỆN TRƯỜNG'}</span>
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-ash/70">
                {progressOf(scene).got}/{progressOf(scene).total} vị trí
              </span>
            </div>

            <div
              ref={wrapRef}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerLeave={onPointerUp}
              className={cx(
                'relative aspect-[16/9] w-full touch-none select-none overflow-hidden',
                cam.s > 1.01 ? (dragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-default',
              )}
            >
              {/* lớp ảnh + hotspot cùng biến đổi */}
              <div
                className="absolute inset-0 origin-center transition-transform duration-[420ms] ease-[cubic-bezier(.2,.8,.2,1)]"
                style={{
                  transform: `translate(${-(cam.s * (cam.cx - 0.5) * 100)}%, ${-(cam.s * (cam.cy - 0.5) * 100)}%) scale(${cam.s})`,
                  transitionDuration: dragging || snap ? '0ms' : undefined,
                }}
              >
                <img
                  key={`${scene.id}-${angleId}`}
                  src={viewSrc}
                  alt=""
                  draggable={false}
                  loading="eager"
                  decoding="async"
                  className="pointer-events-none h-full w-full animate-plateIn object-cover"
                  style={{ filter: `saturate(${1 - (cam.s - 1) * 0.05}) contrast(1.05) brightness(${focus ? 0.92 : 1})` }}
                />
                {/* vignette + ánh đèn bàn */}
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_30%_18%,transparent_35%,rgba(6,7,9,0.55)_100%)]" />

                {shownSpots.map((h) => {
                  const [fx, fy] = spotOf(scene.id, h.clueId, h.x, h.y, angleId);
                  const st = stateOf(h.clueId);
                  const isFocus = focus === h.clueId;
                  const isNew = st === 'fresh' && seen[h.clueId];
                  return (
                    <button
                      key={h.clueId}
                      data-hotspot={h.clueId}
                      data-state={st}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (dragRef.current?.moved) return;
                        pick(h.clueId);
                      }}
                      onMouseEnter={() => {
                        if (!own(h.clueId)) cue('hover');
                      }}
                      aria-label={h.label}
                      title={clueOf(h.clueId)?.name}
                      className="group absolute z-10 -translate-x-1/2 -translate-y-1/2"
                      style={{ left: `${fx * 100}%`, top: `${fy * 100}%` }}
                    >
                      <span
                        className="block"
                        style={{ transform: `scale(${1 / cam.s})`, transformOrigin: 'center' }}
                      >
                        {/* dấu mốc: một điểm nhỏ + vòng mảnh, không phải vòng neon */}
                        <span
                          className={cx(
                            'relative flex h-[19px] w-[19px] items-center justify-center rounded-full border transition-all duration-200 sm:h-[26px] sm:w-[26px]',
                            'shadow-[0_1px_5px_rgba(0,0,0,0.75),inset_0_0_0_1px_rgba(0,0,0,0.45)]',
                            isFocus
                              ? 'border-ember bg-ember/30 shadow-[0_0_0_5px_rgba(123,37,49,0.22),0_1px_5px_rgba(0,0,0,0.8)]'
                              : st === 'owned'
                                ? 'border-moss/85 bg-ink/55 group-hover:border-moss'
                                : 'border-bone/70 bg-ink/45 group-hover:border-brass group-hover:bg-brass/25',
                          )}
                        >
                          {st === 'owned' ? (
                            <svg viewBox="0 0 24 24" className="h-2.5 w-2.5 text-moss sm:h-3 sm:w-3" fill="none" stroke="currentColor" strokeWidth="3">
                              <path d="m4 12 5 5L20 6" />
                            </svg>
                          ) : (
                            <span className={cx('h-[3px] w-[3px] rounded-full sm:h-1 sm:w-1', isFocus ? 'bg-ivory' : 'bg-bone/75')} />
                          )}
                          {isNew && <span className="absolute inset-0 animate-ping rounded-full border border-brass/60" />}
                        </span>
                        {/* nhãn chỉ hiện khi hover/focus */}
                        <span
                          className={cx(
                            'pointer-events-none absolute left-1/2 top-full mt-1.5 w-max max-w-[180px] -translate-x-1/2 border border-brass/40 bg-ink/95 px-1.5 py-0.5 text-center font-mono text-[8px] uppercase leading-tight tracking-[0.1em] text-bone/90 opacity-0 transition-opacity duration-150',
                            (isFocus ? 'opacity-100' : 'group-hover:opacity-100'),
                          )}
                        >
                          {st === 'owned' ? clueOf(h.clueId)?.code : h.label}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* khoá hiện trường */}
              {!unlocked && (
                <div className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-2 bg-ink/85 px-6 text-center backdrop-blur-[2px]">
                  <Icon name="key" className="h-5 w-5 text-brass" />
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ivory">Chưa đủ căn cứ</p>
                  <p className="t-caption max-w-sm text-bone/70">{scene.unlock?.hint ?? 'Cần thêm căn cứ để xin lệnh khám xét nơi này.'}</p>
                </div>
              )}

              {/* thanh công cụ camera */}
              <div className="absolute bottom-2 right-2 z-20 flex items-center gap-1">
                <span className="mr-1 border border-steel/40 bg-ink/80 px-1.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.12em] text-ash">
                  {Math.round(cam.s * 100)}%
                </span>
                {[
                  { k: '−', fn: () => zoomAt(0.84), label: 'Thu nhỏ' },
                  { k: '+', fn: () => zoomAt(1.19), label: 'Phóng to' },
                  { k: '↺', fn: () => { setCam(IDLE); setFocus(null); }, label: 'Về toàn cảnh' },
                ].map((b) => (
                  <button
                    key={b.k}
                    onClick={b.fn}
                    aria-label={b.label}
                    className="flex h-6 w-6 items-center justify-center border border-steel/50 bg-ink/85 font-mono text-[11px] text-bone/80 transition-colors hover:border-brass/70 hover:text-ivory"
                  >
                    {b.k}
                  </button>
                ))}
              </div>

              <div className="pointer-events-none absolute bottom-2 left-2 z-20 font-mono text-[8px] uppercase tracking-[0.14em] text-steel/90">
                kéo để di chuyển · lăn chuột để phóng to
              </div>
            </div>
          </div>

          <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[9px] uppercase tracking-[0.12em] text-ash/70">
            <span>{angle?.note ?? plate?.angle}</span>
            <span className="text-steel">·</span>
            <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full border border-bone/40" /> chưa khám</span>
            <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-moss/80" /> đã thu thập</span>
            <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-ember/80" /> đang xem</span>
          </p>
        </div>

        {/* ── inspector ─────────────────────────────────────────────── */}
        {wide && <aside className="min-w-0 lg:sticky lg:top-4 lg:max-h-[calc(100vh-19rem)] lg:overflow-y-auto lg:pr-1 scroll-thin">
          <Inspector
            clue={focusedClue}
            owned={focusedOwned}
            reread={reread}
            onCollect={() => focus && collect(focus)}
            onClose={() => {
              setFocus(null);
              releaseCam();
            }}
            onGoInterrogation={onGoInterrogation}
            sceneName={scene.name}
            brief={{ subtitle: scene.subtitle, brief: scene.brief, ...progressOf(scene) }}
          />
        </aside>}
      </div>

      {/* inspector dạng tấm trượt trên mobile */}
      {!wide && focusedClue && (
        <div className="fixed inset-x-0 bottom-0 z-40">
          <div className="animate-fadeIn absolute inset-0 -top-[100vh] bg-ink/70" onClick={() => { setFocus(null); releaseCam(); }} />
          <div className="animate-sheet relative max-h-[46vh] overflow-y-auto border-t border-brass/40 bg-coal/98 p-4 shadow-file scroll-thin">
            <Inspector
              clue={focusedClue}
              owned={focusedOwned}
              reread={reread}
              onCollect={() => {
                if (!focus) return;
                collect(focus);
                // trên mobile tấm trượt che gần hết ảnh: thu xong thì trả người chơi về hiện trường
                setFocus(null);
              }}
              onClose={() => {
                setFocus(null);
                releaseCam();
              }}
              onGoInterrogation={onGoInterrogation}
              sceneName={scene.name}
              brief={{ subtitle: scene.subtitle, brief: scene.brief, ...progressOf(scene) }}
              compact
            />
          </div>
        </div>
      )}
    </div>
  );
}

function Inspector({
  clue,
  owned,
  reread,
  onCollect,
  onClose,
  onGoInterrogation,
  sceneName,
  brief,
  compact,
}: {
  clue: ReturnType<CaseData['clues']['find']> | null;
  owned: boolean;
  reread: string | null;
  onCollect: () => void;
  onClose: () => void;
  onGoInterrogation: () => void;
  sceneName: string;
  /** Tóm tắt hiện trường lấy từ dữ liệu vụ án — hiện khi chưa chọn mốc nào */
  brief?: { subtitle: string; brief: string; got: number; total: number };
  compact?: boolean;
}) {
  if (!clue) {
    return (
      <div className={cx('surface-panel flex h-full flex-col p-4 text-left', compact ? '' : 'min-h-[300px]')}>
        <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-brass/80">Biên bản khám nghiệm</div>
        <h3 className="mt-1 font-serif text-[17px] leading-snug text-ivory">{sceneName}</h3>
        {brief && (
          <>
            <div className="mt-1.5 border-l-2 border-brass/40 pl-2 font-mono text-[8.5px] uppercase tracking-[0.12em] text-ash/80">
              {brief.subtitle}
            </div>
            <p className="mt-2.5 font-serif text-[13px] leading-[1.75] text-bone/75">{brief.brief}</p>
            <div className="mt-auto pt-3">
              <div className="flex items-center justify-between font-mono text-[8.5px] uppercase tracking-[0.14em] text-ash/70">
                <span>đã khám</span>
                <span>
                  {brief.got}/{brief.total} vị trí
                </span>
              </div>
              <div className="mt-1.5 h-[3px] w-full bg-steel/25">
                <div
                  className="h-full bg-brass/70 transition-[width] duration-500 ease-out"
                  style={{ width: `${brief.total ? (brief.got / brief.total) * 100 : 0}%` }}
                />
              </div>
              <p className="mt-2 flex items-start gap-1.5 text-[11.5px] leading-snug text-ash/75">
                <Icon name="search" className="mt-0.5 h-3 w-3 shrink-0 text-brass/70" />
                Chạm vào một dấu mốc trên ảnh để mở hiện vật. Vật đã thu thập vẫn mở lại được.
              </p>
            </div>
          </>
        )}
      </div>
    );
  }
  return (
    <div className="surface-panel animate-fadeUp flex flex-col p-3.5">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-brass">{clue.code}</div>
          <h3 className="mt-0.5 font-serif text-[16px] leading-snug text-ivory">{clue.name}</h3>
        </div>
        <button onClick={onClose} aria-label="Đóng" className="shrink-0 border border-steel/50 p-1 text-ash hover:border-brass/60 hover:text-ivory">
          <Icon name="close" className="h-3 w-3" />
        </button>
      </div>

      <div className="mt-2 border-l-2 border-brass/40 pl-2 font-mono text-[8.5px] uppercase tracking-[0.14em] text-ash/80">
        {sceneName} · {owned ? 'đã thu thập' : 'chưa thu thập'}
      </div>

      <p
        className={cx(
          'mt-2.5 min-h-0 flex-1 overflow-y-auto font-serif text-[13.5px] leading-[1.7] text-bone/85 scroll-thin',
          compact ? 'max-h-none' : 'lg:max-h-[40vh]',
        )}
      >
        {clue.detail}
      </p>

      {owned && reread && (
        <div className="mt-2.5 border border-brass/40 bg-brass/[0.06] p-2">
          <div className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-brass">Đọc lại — có căn cứ mới</div>
          <p className="mt-1 font-serif text-[12.5px] italic leading-[1.65] text-bone/85">{reread}</p>
        </div>
      )}

      <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-steel/25 pt-2.5">
        {owned ? (
          <>
            <span className="flex items-center gap-1.5 border border-moss/50 px-2 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-moss">
              <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3"><path d="m4 12 5 5L20 6" /></svg>
              trong hồ sơ
            </span>
            <button onClick={onGoInterrogation} className="btn btn-ghost !px-2.5 !py-1.5 !text-[9px]">
              <Icon name="chat" className="h-3 w-3" /> Đối chất
            </button>
          </>
        ) : (
          <button
            data-collect={clue.id}
            onClick={onCollect}
            className="btn btn-solid !px-3 !py-1.5 !text-[9.5px]"
          >
            <Icon name="doc" className="h-3 w-3" /> Thu thập vật chứng
          </button>
        )}
      </div>
      <p className="mt-1.5 font-mono text-[8px] uppercase tracking-[0.12em] text-steel">
        {compact ? 'chạm ra ngoài để đóng' : 'nhấn lại dấu mốc để đóng'}
      </p>
    </div>
  );
}
