import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { CaseData, Clue } from '../types';
import { useGame } from '../state/game';
import { ExhibitArt } from './Art';
import { Icon, Modal, Portrait, cx } from './ui';
import { FORM_COLOR, formName, metaOf, personName, placeMap, places } from '../lib/boardFacets';
import { evidencePhotos } from '../data/case001/visuals/evidence';
import { cue } from '../lib/audio';
import { useIsDesktop } from '../lib/useIsDesktop';
import { ExhibitBody, FORM_GLYPH } from './ExhibitBody';
import { isSeen, markSeen, subscribeSeen } from '../lib/evidenceSeen';
import type { ClueForm } from '../types';


const TAG: Record<Clue['significance'], { label: string; tone: string }> = {
  that: { label: 'Xác thực', tone: 'text-moss' },
  nhieu: { label: 'Nhiễu', tone: 'text-ash' },
  'ket-hop': { label: 'Cần ghép', tone: 'text-brass' },
};

/**
 * Ngăn kéo vật chứng.
 *
 * Không phải một lưới thẻ giống nhau: bên trái là mục lục hồ sơ (mã, tên, nơi
 * thu thập), bên phải là *phiếu vật chứng* trên giấy — ảnh ký hoạ, nguồn gốc,
 * quan sát, ghi chú phân tích và những liên hệ đã tìm ra. Trên mobile, phiếu mở
 * thành một tờ giấy phủ toàn màn hình thay vì ép hai cột.
 */
/**
 * Ảnh hiện vật trong khung phóng to: vừa khung ↔ phóng to, kéo để xem phần bị cắt.
 * Không dùng thư viện ngoài; toạ độ kéo tính bằng px trên chính khung ảnh.
 */
function ZoomablePhoto({ photo }: { photo: { src: string; alt: string } }) {
  const [scale, setScale] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [dragState, setDragState] = useState<{ x: number; y: number; px: number; py: number } | null>(null);
  return (
    <div>
      <div
        className={cx('surface-frame !p-0 overflow-hidden', scale > 1 ? 'cursor-grab active:cursor-grabbing' : '')}
        onPointerDown={(e) => {
          if (scale === 1) return;
          setDragState({ x: e.clientX, y: e.clientY, px: pos.x, py: pos.y });
        }}
        onPointerMove={(e) => {
          if (!dragState) return;
          setPos({ x: dragState.px + (e.clientX - dragState.x), y: dragState.py + (e.clientY - dragState.y) });
        }}
        onPointerUp={() => setDragState(null)}
        onPointerLeave={() => setDragState(null)}
      >
        <img
          src={photo.src}
          alt={photo.alt}
          data-exhibit-image
          draggable={false}
          className="max-h-[62vh] w-full select-none object-contain transition-transform duration-200 motion-reduce:transition-none"
          style={{ transform: `translate(${pos.x}px, ${pos.y}px) scale(${scale})` }}
        />
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-1.5">
        {[
          { v: 1, label: 'vừa khung' },
          { v: 1.8, label: '×1.8' },
          { v: 2.8, label: '×2.8' },
        ].map((z) => (
          <button
            key={z.v}
            data-zoom={z.v}
            onClick={() => {
              setScale(z.v);
              if (z.v === 1) setPos({ x: 0, y: 0 });
              cue('hover');
            }}
            className={cx(
              'border px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] transition-colors',
              scale === z.v ? 'border-brass/70 text-brass' : 'border-soot/40 text-soot/70 hover:bg-soot/10',
            )}
          >
            {z.label}
          </button>
        ))}
        <span className="ml-1 font-mono text-[8.5px] uppercase tracking-[0.12em] text-soot/50">
          {scale > 1 ? 'kéo ảnh để xem phần bị cắt' : 'ảnh đang ở chế độ xem toàn ảnh'}
        </span>
      </div>
    </div>
  );
}

export function EvidenceTab({
  c,
  onGoBoard,
  onGoInterrogation,
}: {
  c: CaseData;
  onGoBoard: () => void;
  onGoInterrogation: (suspect?: string) => void;
}) {
  const { progress } = useGame();
  const p = progress(c.id);
  const owned = useMemo(() => new Set(p?.clues ?? []), [p?.clues]);
  const where = useMemo(() => placeMap(c), [c]);
  const placeNames = useMemo(() => Object.fromEntries(places(c).map((x) => [x.id, x.name])), [c]);

  const [filter, setFilter] = useState<string>('all');
  const [type, setType] = useState<ClueForm | 'all'>('all');
  const [sort, setSort] = useState<'code' | 'type' | 'name'>('code');
  const [q, setQ] = useState('');
  // đánh dấu "mới" theo dõi ngoài React state → cần một nhịp render lại
  const [, setSeenTick] = useState(0);
  useEffect(() => subscribeSeen(() => setSeenTick((v) => v + 1)), []);
  const [sel, setSel] = useState<string | null>(null);
  const [zoom, setZoom] = useState(false);
  const inspectorRef = useRef<HTMLDivElement | null>(null);
  const wide = useIsDesktop();
  /** Tám vật chứng then chốt của vụ án — đánh dấu trong danh sách và trong phiếu */
  const keyIds = useMemo(() => new Set(c.keyEvidence ?? []), [c]);

  const groups = useMemo(() => {
    const order: string[] = [];
    const map: Record<string, Clue[]> = {};
    for (const cl of c.clues) {
      const key = where[cl.id] ?? 'khac';
      if (!map[key]) {
        map[key] = [];
        order.push(key);
      }
      map[key].push(cl);
    }
    return order.map((k) => ({ key: k, name: placeNames[k] ?? 'Nơi khác', items: map[k] }));
  }, [c.clues, where, placeNames]);

  /** Các loại chứng cứ có thật trong dữ liệu vụ án (không suy diễn) */
  const typeFacets = useMemo(() => {
    const map = new Map<ClueForm, number>();
    for (const cl of c.clues) {
      const f = metaOf(cl).form;
      map.set(f, (map.get(f) ?? 0) + 1);
    }
    return [...map.entries()].sort((a, b) => b[1] - a[1]);
  }, [c.clues]);

  const sortItems = useCallback(
    (items: Clue[]) => {
      const arr = [...items];
      if (sort === 'type') arr.sort((a, b) => metaOf(a).form.localeCompare(metaOf(b).form) || a.code.localeCompare(b.code));
      else if (sort === 'name') arr.sort((a, b) => a.name.localeCompare(b.name, 'vi'));
      else arr.sort((a, b) => a.code.localeCompare(b.code));
      return arr;
    },
    [sort],
  );

  const visible = useMemo(
    () =>
      groups
        .map((g) => ({
          ...g,
          items: sortItems(g.items.filter((cl) => (filter === 'all' || where[cl.id] === filter) && (type === 'all' || metaOf(cl).form === type))),
        }))
        .filter((g) => g.items.length > 0),
    [groups, filter, type, where, sortItems],
  );

  const hits = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return visible;
    return visible
      .map((g) => ({
        ...g,
        items: g.items.filter(
          (cl) => owned.has(cl.id) && (cl.code.toLowerCase().includes(t) || cl.name.toLowerCase().includes(t) || cl.summary.toLowerCase().includes(t)),
        ),
      }))
      .filter((g) => g.items.length > 0);
  }, [visible, q, owned]);

  const clue = c.clues.find((x) => x.id === sel) ?? null;
  const selectedVisible = clue && owned.has(clue.id);
  const links = (clue?.links ?? []).filter((id) => owned.has(id));

  /** Bấm một dòng trong mục lục: trên desktop kéo panel phiếu vào tầm nhìn, không nhảy trang */
  const revealInspector = () => {
    const el = inspectorRef.current;
    if (!el || typeof window === 'undefined') return;
    if (window.innerWidth < 1024) return;
    const r = el.getBoundingClientRect();
    if (r.top < 64) window.scrollTo({ top: window.scrollY + r.top - 72, behavior: 'smooth' });
  };

  const pick = (cl: Clue) => {
    if (!owned.has(cl.id)) return;
    // băng cassette có tiếng máy riêng, không dùng chung tiếng giấy
    if (cl.art === 'tape' || cl.art === 'tapes') {
      cue('cassette');
      window.setTimeout(() => cue('cassette-play'), 260);
    } else {
      cue('paper');
    }
    setSel(cl.id);
    markSeen(cl.id);
    window.setTimeout(revealInspector, 30);
  };

  const got = owned.size;
  const unseen = c.clues.filter((cl) => owned.has(cl.id) && !isSeen(cl.id)).length;

  return (
    <div>
      {/* ── Đầu ngăn kéo ─────────────────────────────────────────── */}
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b border-steel/30 pb-3">
        <div>
          <div className="kicker mb-1">Danh mục vật chứng</div>
          <h2 className="t-title text-[22px] sm:text-[26px]">
            {got} <span className="text-ash/60">/</span> {c.clues.length} đã thu thập
          </h2>
        </div>
        <div className="flex items-center gap-2">
          {unseen > 0 && (
            <span className="border border-ember/50 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-ember" data-unseen>
              {unseen} phiếu chưa đọc
            </span>
          )}
          <span className="t-meta hidden sm:inline">chọn để mở phiếu</span>
          <span className="stamp border-brass/50 text-[8px] text-brass">{groups.length} nơi</span>
        </div>
      </div>

      <div className="grid items-start gap-4 lg:grid-cols-[302px_minmax(0,1fr)] lg:gap-6">
        {/* ── Mục lục ────────────────────────────────────────────── */}
        <div className="min-w-0">
          <div className="mb-2 flex items-stretch gap-2">
            <label className="relative flex min-w-0 flex-1 items-center">
              <Icon name="search" className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-ash" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Tìm mã hoặc tên vật chứng…"
                aria-label="Tìm vật chứng"
                className="w-full border border-steel/40 bg-ink/70 py-2 pl-8 pr-2 font-sans text-[12px] text-ivory placeholder:text-ash/60 focus:border-brass/60 focus:outline-none"
              />
            </label>
          </div>

          <div className="mb-2 flex flex-wrap gap-1">
            {[{ id: 'all', name: 'Tất cả' }, ...places(c)].map((pl) => {
              const n = pl.id === 'all' ? groups.reduce((k, g) => k + g.items.length, 0) : groups.find((g) => g.key === pl.id)?.items.length ?? 0;
              const gotN = pl.id === 'all' ? got : groups.find((g) => g.key === pl.id)?.items.filter((cl) => owned.has(cl.id)).length ?? 0;
              return (
                <button
                  key={pl.id}
                  onClick={() => setFilter(pl.id)}
                  className={cx(
                    'border px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] transition-colors',
                    filter === pl.id ? 'border-brass/60 bg-brass/10 text-brass' : 'border-steel/35 text-ash hover:border-steel/70 hover:text-bone',
                    n === 0 && 'opacity-40',
                  )}
                >
                  {pl.name} <span className="text-ash/70">{gotN}</span>
                </button>
              );
            })}
          </div>

          {/* lọc theo loại chứng cứ — chỉ những loại thật sự có trong hồ sơ */}
          <div className="mb-2 flex flex-wrap items-center gap-1" data-type-filter>
            {([['all', 'Mọi loại', c.clues.length] as const, ...typeFacets.map(([f, n]) => [f, formName(f), n] as const)]).map(
              ([id, label, n]) => (
                <button
                  key={id}
                  onClick={() => setType(id as ClueForm | 'all')}
                  data-type={id}
                  className={cx(
                    'flex items-center gap-1 border px-1.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.1em] transition-colors',
                    type === id ? 'border-brass/60 bg-brass/10 text-brass' : 'border-steel/30 text-ash hover:border-steel/60 hover:text-bone',
                  )}
                >
                  {id !== 'all' && <span aria-hidden>{FORM_GLYPH[id as ClueForm]}</span>}
                  {label} <span className="text-ash/60">{n}</span>
                </button>
              ),
            )}
          </div>

          {/* sắp xếp mục lục */}
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-steel">sắp xếp</span>
            <div className="flex gap-1" data-sort>
              {([
                ['code', 'mã'],
                ['type', 'loại'],
                ['name', 'tên'],
              ] as const).map(([id, label]) => (
                <button
                  key={id}
                  onClick={() => setSort(id)}
                  data-sort-by={id}
                  className={cx(
                    'border px-1.5 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.1em] transition-colors',
                    sort === id ? 'border-brass/50 text-brass' : 'border-transparent text-steel hover:text-bone',
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="max-h-[62vh] overflow-y-auto border border-steel/30 bg-ink/40 scroll-thin lg:max-h-[calc(100vh-330px)]" data-evidence-list>
            {hits.length === 0 && (
              <p className="px-3 py-6 text-center text-[12px] text-ash">Không có vật chứng nào khớp — thử bỏ từ khoá đã gõ.</p>
            )}
            {hits.map((g) => (
              <div key={g.key}>
                <div className="sticky top-0 z-10 flex items-center justify-between border-b border-steel/30 bg-coal/95 px-2.5 py-1.5">
                  <span className="t-meta text-[9px] text-brass/80">{g.name}</span>
                  <span className="font-mono text-[9px] text-ash/70">
                    {g.items.filter((cl) => owned.has(cl.id)).length}/{g.items.length}
                  </span>
                </div>
                {g.items.map((cl) => {
                  const has = owned.has(cl.id);
                  const active = sel === cl.id;
                  return (
                    <button
                      key={cl.id}
                      onClick={() => pick(cl)}
                      disabled={!has}
                      data-clue-row={cl.id}
                      className={cx(
                        'group relative flex w-full items-start gap-2 border-b border-steel/15 px-2.5 py-2 text-left transition-colors',
                        active ? 'bg-soot/90' : has ? 'hover:bg-soot/50' : 'cursor-default',
                      )}
                    >
                      <span
                        className={cx('absolute left-0 top-0 h-full w-[2px]', active ? 'bg-ember' : 'bg-transparent')}
                        aria-hidden
                      />
                      {evidencePhotos[cl.id] ? (
                        <span className="mt-0.5 block h-9 w-9 shrink-0 overflow-hidden border border-soot/40 bg-soot/20">
                          <img
                            src={evidencePhotos[cl.id].src}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            width={36}
                            height={36}
                            className="h-9 w-9 object-cover"
                          />
                        </span>
                      ) : null}
                      <span
                        className="mt-0.5 w-3 shrink-0 text-center font-mono text-[10px] leading-none"
                        style={{ color: has ? FORM_COLOR[metaOf(cl).form] ?? '#8c8878' : '#333840' }}
                        title={formName(metaOf(cl).form)}
                        aria-hidden
                      >
                        {has ? FORM_GLYPH[metaOf(cl).form] : '·'}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-baseline gap-1.5">
                          <span className={cx('font-mono text-[9px] tracking-[0.14em]', has ? 'text-brass' : 'text-steel')}>{cl.code}</span>
                          {keyIds.has(cl.id) && (
                            <span className="font-mono text-[7.5px] uppercase tracking-[0.14em] text-ember/80">then chốt</span>
                          )}
                          {has && cl.significance === 'ket-hop' && (
                            <span className="font-mono text-[8px] uppercase tracking-[0.1em] text-brass/60">ghép</span>
                          )}
                          {has && !isSeen(cl.id) && (
                            <span
                              className="h-1.5 w-1.5 shrink-0 rounded-full bg-ember"
                              title="chưa mở phiếu"
                              aria-label="chưa mở phiếu"
                            />
                          )}
                        </span>
                        <span className={cx('mt-0.5 block truncate text-[12px] leading-snug', has ? 'text-bone/90' : 'text-steel/70')}>
                          {has ? cl.name : 'chưa thu thập'}
                        </span>
                      </span>
                      {has && (
                        <Icon
                          name="arrow"
                          className={cx('mt-1 h-3 w-3 shrink-0 transition-transform', active ? 'text-ember' : 'text-steel group-hover:translate-x-0.5 group-hover:text-ash')}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* ── Phiếu vật chứng (desktop) ──────────────────────────── */}
        <div className="hidden min-w-0 lg:block" ref={inspectorRef}>
          {selectedVisible && clue ? (
            <Inspector key={clue.id} clue={clue} where={placeNames[where[clue.id]] ?? '—'} links={links} allClues={c.clues} isKey={keyIds.has(clue.id)} onPick={(id) => pick(c.clues.find((x) => x.id === id)!)} onGoBoard={onGoBoard} onGoInterrogation={onGoInterrogation} onZoom={() => setZoom(true)} />
          ) : (
            <EmptySheet got={got} total={c.clues.length} />
          )}
        </div>
      </div>

      {/* ── Phiếu trên mobile ─────────────────────────────────────── */}
      <Modal open={!wide && !!(selectedVisible && clue)} onClose={() => setSel(null)} wide>
        {selectedVisible && clue && (
          <Inspector clue={clue} where={placeNames[where[clue.id]] ?? '—'} links={links} allClues={c.clues} isKey={keyIds.has(clue.id)} onPick={(id) => pick(c.clues.find((x) => x.id === id)!)} onGoBoard={onGoBoard} onGoInterrogation={onGoInterrogation} onZoom={() => setZoom(true)} />
        )}
      </Modal>

      {/* ── Phóng to ảnh ký hoạ ───────────────────────────────────── */}
      <Modal open={zoom && !!clue} onClose={() => setZoom(false)} wide kicker={clue?.code} title={clue?.name}>
        {clue && evidencePhotos[clue.id] ? (
          <>
            <ZoomablePhoto photo={evidencePhotos[clue.id]} />
            <p className="mt-3 t-caption">{evidencePhotos[clue.id].caption}</p>
          </>
        ) : (
          <>
            <div className="surface-frame">
              <ExhibitArt kind={clue?.art} />
            </div>
            <p className="mt-3 t-caption">Ký hoạ hiện trường — chưa có ảnh hiện vật cho vật chứng này.</p>
          </>
        )}
      </Modal>
    </div>
  );
}

function EmptySheet({ got, total }: { got: number; total: number }) {
  return (
    <div className="surface-panel flex h-full min-h-[380px] flex-col items-center justify-center gap-3 px-8 text-center">
      <Icon name="folder" className="h-7 w-7 text-steel" />
      <p className="t-body max-w-sm text-bone/60">
        Chọn một vật chứng trong mục lục để mở phiếu. Mỗi phiếu ghi nguồn gốc, thời điểm thu thập, quan sát ban đầu và
        những liên hệ đã phát hiện.
      </p>
      <p className="t-meta">
        đã có {got}/{total} phiếu trong hồ sơ
      </p>
    </div>
  );
}

function Inspector({
  clue,
  where,
  links,
  allClues,
  isKey,
  onPick,
  onGoBoard,
  onGoInterrogation,
  onZoom,
}: {
  clue: Clue;
  where: string;
  links: string[];
  allClues: Clue[];
  isKey?: boolean;
  onPick?: (id: string) => void;
  onGoBoard: () => void;
  onGoInterrogation: (suspect?: string) => void;
  onZoom: () => void;
}) {
  const meta = metaOf(clue);
  const photo = evidencePhotos[clue.id];
  const tag = TAG[clue.significance];
  const people = meta.people;
  return (
    <article className="surface-paper animate-sheet p-4 sm:p-6">
      {/* đầu phiếu */}
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-soot/25 pb-3">
        <div className="min-w-0">
          <div className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-blood/80">Phiếu vật chứng</div>
          <h3 className="mt-1 font-serif text-[21px] leading-tight text-soot">{clue.name}</h3>
          <div className="mt-1 font-mono text-[10.5px] tracking-[0.16em] text-soot/60">{clue.code}</div>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1.5">
          <span className="stamp animate-stamp border-blood/60 text-[8.5px] text-blood">Đã thu thập</span>
          {isKey && (
            <span className="border border-ember/50 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.14em] text-ember">
              then chốt
            </span>
          )}
          <span className={cx('font-mono text-[8.5px] uppercase tracking-[0.14em]', tag.tone)}>{tag.label}</span>
          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-soot/55">{formName(meta.form)}</span>
        </div>
      </header>

      <ExhibitBody
        clue={clue}
        form={meta.form}
        photo={photo}
        where={where}
        person={meta.people[0] ? personName(meta.people[0]) : undefined}
        onZoom={onZoom}
      />

      <div className="mt-3 border-l-2 border-blood/50 pl-3">
        <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-blood/70">Ghi chú phân tích</div>
        <p className="mt-1 font-serif text-[14px] italic leading-relaxed text-soot/80">
          {clue.significance === 'ket-hop'
            ? 'Vật chứng này chỉ có nghĩa khi ghép với một mảnh khác. Đặt lên bảng ghim và thử nối.'
            : clue.significance === 'that'
              ? 'Dữ kiện có thể kiểm chứng độc lập — không phụ thuộc vào lời khai của ai.'
              : 'Chi tiết gây nhiễu: nó không sai, nhưng không tự nó chứng minh được gì.'}
        </p>
      </div>

      {/* liên hệ */}
      <div className="mt-4 border-t border-soot/25 pt-3">
        <div className="flex items-center justify-between">
          <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-soot/60">Liên hệ đã phát hiện</div>
          <span className="font-mono text-[9px] text-soot/50">{links.length}</span>
        </div>
        {links.length === 0 ? (
          <p className="mt-1 font-serif text-[13px] italic text-soot/60">Chưa nối vật chứng này với mảnh nào khác.</p>
        ) : (
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {links.map((id) => {
              const other = allClues.find((x) => x.id === id);
              return (
                <li key={id}>
                  <button
                    data-link-to={id}
                    onClick={() => (onPick && other ? onPick(id) : undefined)}
                    className="border border-soot/30 px-2 py-1 text-left font-mono text-[9.5px] uppercase tracking-[0.1em] text-soot/75 transition-colors hover:border-soot/60 hover:bg-soot/10"
                  >
                    {other?.code} · {other?.name.slice(0, 26)}
                  </button>
                </li>
              );
            })}
          </ul>
        )}

        <div className="mt-3 flex flex-wrap gap-2">
          <button onClick={onGoBoard} className="border border-soot/40 px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-soot/80 transition-colors hover:bg-soot/10">
            Mở trên bảng ghim
          </button>
          {people.length > 0 && (
            <button
              onClick={() => onGoInterrogation(people[0])}
              className="border border-soot/40 px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-soot/80 transition-colors hover:bg-soot/10"
            >
              Đối chất với {people[0]}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export function SuspectChip({ id, name }: { id: string; name: string }) {
  return (
    <span className="flex items-center gap-2">
      <span className="h-6 w-6 overflow-hidden border border-steel/50">
        <Portrait seed={id} size={24} />
      </span>
      <span className="font-sans text-[12px] text-bone/85">{name}</span>
    </span>
  );
}
