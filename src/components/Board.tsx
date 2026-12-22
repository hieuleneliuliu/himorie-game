import { memo, useEffect, useMemo, useRef, useState } from 'react';
import type { CaseData, Clue } from '../types';
import { useGame } from '../state/game';
import { Icon, Modal, SectionTitle, Stamp, cx } from './ui';
import { ExhibitArt } from './Art';
import { cue } from '../lib/audio';
import {
  FACET_LABELS, FORM_COLOR, countActive, emptyFacets, filterClues, formName, metaOf, personName, placeMap, places,
  type BoardFacets,
} from '../lib/boardFacets';
import { CHAPTERS, FORMS, PEOPLE } from '../data/case001/board';

interface Node { id: string; x: number; y: number }

export function EvidenceBoard({ c }: { c: CaseData }) {
  const { progress, dispatch } = useGame();
  const p = progress(c.id);
  const owned = useMemo(() => c.clues.filter((x) => p?.clues.includes(x.id)), [c.clues, p]);

  // ── Bộ lọc ──
  const [query, setQuery] = useState('');
  const [facets, setFacets] = useState<BoardFacets>(emptyFacets);
  const [showFilters, setShowFilters] = useState(false);
  const active = countActive(facets) + (query.trim() ? 1 : 0);
  const shown = useMemo(() => filterClues(c, owned, query, facets), [c, owned, query, facets]);
  const placeOf = useMemo(() => placeMap(c), [c]);
  const allPlaces = useMemo(() => places(c), [c]);

  // ── Chế độ xem ──
  const [view, setView] = useState<'board' | 'list'>('board');
  useEffect(() => {
    const calc = () => setView(window.innerWidth < 768 ? 'list' : 'board');
    calc();
  }, []);

  const [nodes, setNodes] = useState<Record<string, Node>>({});
  const [selected, setSelected] = useState<string | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const [drag, setDrag] = useState<{ id: string; dx: number; dy: number; moved: boolean } | null>(null);
  const [linkInfo, setLinkInfo] = useState<{ ok: boolean; label?: string; insight?: string; a: string; b: string } | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const skipClick = useRef(false);

  // ── Bố trí lưới tự động theo số lượng & bề rộng ──
  const [cols, setCols] = useState(5);
  useEffect(() => {
    const calc = () => setCols(window.innerWidth < 640 ? 3 : window.innerWidth < 1024 ? 4 : 5);
    calc();
    window.addEventListener('resize', calc);
    return () => window.removeEventListener('resize', calc);
  }, []);

  const rows = Math.max(1, Math.ceil(shown.length / cols));
  const boardHeight = Math.max(420, rows * 132 + 40);

  useEffect(() => {
    const next: Record<string, Node> = {};
    shown.forEach((cl, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      // giữ thẻ trong 8%..92% để không bị cắt ở mép bảng ở mọi bề rộng
      next[cl.id] = { id: cl.id, x: 8 + ((col + 0.5) / cols) * 84, y: 8 + ((row + 0.5) / rows) * 84 };
    });
    setNodes(next);
  }, [shown.length, cols, rows, shown]);

  const links = p?.boardLinks ?? [];
  const validKey = (a: string, b: string) => [a, b].sort().join('|');
  const clueOf = (id: string) => c.clues.find((x) => x.id === id);
  const validCount = links.filter((k) => c.connections.some((cn) => validKey(cn.a, cn.b) === k)).length;
  const linksOf = (id: string) => links.filter((k) => k.split('|').includes(id));

  const linkBetween = (a: string, b: string) => {
    const conn = c.connections.find((cn) => validKey(cn.a, cn.b) === validKey(a, b));
    const ok = !!conn;
    cue(ok ? 'thread' : 'deny');
    dispatch({ type: 'link', caseId: c.id, a, b, ok });
    if (conn) {
      if (conn.grantsFlag) dispatch({ type: 'flag', caseId: c.id, flag: conn.grantsFlag, label: `Liên hệ: ${conn.label}` });
    }
    setLinkInfo({ ok, label: conn?.label, insight: conn?.insight, a, b });
  };

  /** Chạm thẻ: đang nối thì nối, chưa nối thì mở chi tiết */
  const clickNode = (id: string) => {
    if (skipClick.current) {
      skipClick.current = false;
      return;
    }
    if (selected && selected !== id) {
      linkBetween(selected, id);
      setSelected(null);
      return;
    }
    setOpen(id);
    cue('pin');
  };

  const startLink = (id: string) => {
    setSelected(id);
    setOpen(null);
    cue('pin');
  };

  const onPointerDown = (e: React.PointerEvent, id: string) => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const rect = wrap.getBoundingClientRect();
    const n = nodes[id];
    if (!n) return;
    setDrag({
      id,
      dx: e.clientX - rect.left - (n.x / 100) * rect.width,
      dy: e.clientY - rect.top - (n.y / 100) * rect.height,
      moved: false,
    });
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };

  const raf = useRef<number | null>(null);
  const onPointerMove = (e: React.PointerEvent) => {
    if (!drag) return;
    const wrap = wrapRef.current;
    if (!wrap) return;
    const rect = wrap.getBoundingClientRect();
    const px = ((e.clientX - rect.left - drag.dx) / rect.width) * 100;
    const py = ((e.clientY - rect.top - drag.dy) / rect.height) * 100;
    if (raf.current) return; // gộp nhiều sự kiện pointer vào một khung hình
    raf.current = requestAnimationFrame(() => {
      raf.current = null;
      const cur = nodes[drag.id];
      const moved = Math.abs(px - (cur?.x ?? px)) + Math.abs(py - (cur?.y ?? py)) > 0.3;
      if (moved) skipClick.current = true;
      setNodes((prev) => ({ ...prev, [drag.id]: { ...prev[drag.id], x: Math.max(6, Math.min(92, px)), y: Math.max(5, Math.min(93, py)) } }));
    });
  };

  const onPointerUp = () => setDrag(null);

  const resetFilters = () => {
    setQuery('');
    setFacets(emptyFacets);
  };

  const toggleFacet = (key: keyof BoardFacets, value: string | number) =>
    setFacets((f) => ({ ...f, [key]: f[key] === value ? null : value }) as BoardFacets);

  const openClue = open ? clueOf(open) : undefined;

  // ── Danh sách theo mạch hồ sơ ──
  const grouped = useMemo(() => {
    const map = new Map<number, Clue[]>();
    shown.forEach((cl) => {
      const ch = metaOf(cl).chapter;
      map.set(ch, [...(map.get(ch) ?? []), cl]);
    });
    return [...map.entries()].sort((a, b) => a[0] - b[0]);
  }, [shown]);

  return (
    <div>
      <SectionTitle
        kicker="Phòng phân tích chứng cứ"
        title="Bảng ghim"
        right={
          <div className="flex items-center gap-3">
            <span className="hud-line">{validCount}/{c.connections.length} liên hệ hợp lệ</span>
            <Stamp tone="brass">{owned.length} thẻ</Stamp>
          </div>
        }
      />

      {/* ── THANH LỌC ── */}
      <div className="mb-3 border border-steel/30 bg-coal/40">
        <div className="flex items-stretch gap-2 p-2">
          <label className="relative flex min-w-0 flex-1 items-center">
            <Icon name="search" className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-ash" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm vật chứng, mã VC, địa điểm…"
              className="w-full border border-steel/40 bg-ink/60 py-2 pl-8 pr-8 font-sans text-[12px] text-ivory placeholder:text-ash/70 focus:border-brass/60 focus:outline-none"
            />
            {query && (
              <button onClick={() => setQuery('')} aria-label="Xoá tìm kiếm" className="absolute right-2 text-ash hover:text-ivory">
                <Icon name="close" className="h-3.5 w-3.5" />
              </button>
            )}
          </label>
          <button
            onClick={() => setShowFilters((v) => !v)}
            className={cx('btn !px-2.5 !py-2 !text-[10px]', active ? 'btn-primary' : 'btn-ghost')}
            aria-expanded={showFilters}
          >
            <Icon name="grid" className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Bộ lọc</span>
            {active > 0 && <span className="font-mono">{active}</span>}
          </button>
          <div className="flex overflow-hidden border border-steel/40">
            {(['board', 'list'] as const).map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                aria-label={v === 'board' ? 'Xem bảng ghim' : 'Xem danh sách'}
                className={cx(
                  'px-2.5 text-[10px] uppercase tracking-[0.14em] transition-colors',
                  view === v ? 'bg-brass/20 text-brass' : 'text-ash hover:text-bone',
                )}
              >
                <Icon name={v === 'board' ? 'pin' : 'folder'} className="h-3.5 w-3.5" />
              </button>
            ))}
          </div>
        </div>

        {showFilters && (
          <div className="space-y-2 border-t border-steel/30 p-2.5">
            <FacetRow
              label={FACET_LABELS.chapter}
              options={CHAPTERS.map((x) => ({ id: x.id, name: x.name }))}
              value={facets.chapter}
              onPick={(v) => toggleFacet('chapter', v)}
            />
            <FacetRow
              label={FACET_LABELS.place}
              options={allPlaces.map((x) => ({ id: x.id, name: x.name }))}
              value={facets.place}
              onPick={(v) => toggleFacet('place', v)}
            />
            <FacetRow
              label={FACET_LABELS.person}
              options={PEOPLE.map((x) => ({ id: x.id, name: x.name.split(' ').pop() ?? x.name, title: x.name }))}
              value={facets.person}
              onPick={(v) => toggleFacet('person', v)}
            />
            <FacetRow
              label={FACET_LABELS.form}
              options={FORMS.map((x) => ({ id: x.id, name: x.name }))}
              value={facets.form}
              onPick={(v) => toggleFacet('form', v)}
            />
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-steel/30 px-2.5 py-1.5">
          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-ash">
            {shown.length}/{owned.length} thẻ hiển thị
            {active > 0 && ' · đang lọc'}
          </span>
          <div className="flex items-center gap-2">
            {selected && (
              <button onClick={() => setSelected(null)} className="font-mono text-[9px] uppercase tracking-[0.14em] text-ember hover:underline">
                Huỷ nối
              </button>
            )}
            {active > 0 && (
              <button onClick={resetFilters} className="font-mono text-[9px] uppercase tracking-[0.14em] text-brass hover:underline">
                Xoá lọc
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ── THANH TRẠNG THÁI NỐI ── */}
      {selected && (
        <div className="mb-3 flex items-center gap-2 border border-ember/50 bg-ember/10 px-3 py-2">
          <span className="h-1.5 w-1.5 animate-flicker rounded-full bg-ember" />
          <span className="text-[12px] text-bone/90">
            Đang nối từ <span className="font-mono text-ember">{clueOf(selected)?.code}</span> — chạm vào thẻ thứ hai.
          </span>
        </div>
      )}

      {!selected && !showFilters && (
        <div className="mb-3 flex flex-wrap items-center gap-x-5 gap-y-1 border border-steel/30 bg-coal/30 px-3 py-1.5">
          <span className="hud-line">Chạm thẻ để xem chi tiết</span>
          <span className="hud-line">Chọn “Nối thẻ này” để ghép hai vật chứng</span>
          <span className="hud-line text-ember/80">Chỉ liên hệ có cơ sở mới tính điểm</span>
        </div>
      )}

      {/* ── BẢNG GHIM ── */}
      {view === 'board' ? (
        <div
          ref={wrapRef}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerUp}
          className="relative w-full touch-none overflow-hidden border border-steel/40"
          style={{
            height: boardHeight,
            background:
              'radial-gradient(120% 90% at 28% 6%, rgba(200,170,120,0.10), transparent 55%), radial-gradient(90% 80% at 88% 96%, rgba(94,26,36,0.12), transparent 55%), radial-gradient(120% 100% at 50% 45%, transparent 40%, rgba(0,0,0,0.45) 100%), repeating-linear-gradient(0deg, rgba(70,74,84,.14) 0 1px, transparent 1px 30px), repeating-linear-gradient(90deg, rgba(70,74,84,.14) 0 1px, transparent 1px 30px), #14151a',
          }}
        >
          <svg className="pointer-events-none absolute inset-0 h-full w-full">
            {links.map((k, i) => {
              const [a, b] = k.split('|');
              const na = nodes[a];
              const nb = nodes[b];
              if (!na || !nb) return null;
              const ok = c.connections.some((cn) => validKey(cn.a, cn.b) === k);
              return (
                <g key={`${k}-${i}`}>
                  <line
                    x1={`${na.x}%`} y1={`${na.y}%`} x2={`${nb.x}%`} y2={`${nb.y}%`}
                    stroke={ok ? '#b08d57' : '#3a3e4a'}
                    strokeWidth={ok ? 1.4 : 1}
                    strokeDasharray={ok ? undefined : '5 6'}
                    opacity={ok ? 0.9 : 0.45}
                  />
                  {ok && (
                    <>
                      {/* bóng mờ dưới sợi dây, tạo độ nổi */}
                      <line
                        x1={`${na.x}%`} y1={`${na.y}%`} x2={`${nb.x}%`} y2={`${nb.y}%`}
                        stroke="#000"
                        strokeWidth={3}
                        opacity={0.25}
                        transform="translate(0.4,0.8)"
                      />
                      <circle cx={`${na.x}%`} cy={`${na.y}%`} r="2.6" fill="#c8ab7c" opacity="0.95" />
                      <circle cx={`${nb.x}%`} cy={`${nb.y}%`} r="2.6" fill="#c8ab7c" opacity="0.95" />
                      <circle cx={`${(na.x + nb.x) / 2}%`} cy={`${(na.y + nb.y) / 2}%`} r="2.2" fill="#e0cba4" opacity="0.8" />
                    </>
                  )}
                </g>
              );
            })}
            {selected && nodes[selected] && (
              <circle cx={`${nodes[selected].x}%`} cy={`${nodes[selected].y}%`} r="26" fill="none" stroke="#b3352f" strokeWidth="1" strokeDasharray="3 4" opacity="0.7" />
            )}
          </svg>

          {shown.map((cl) => {
            const n = nodes[cl.id];
            if (!n) return null;
            const m = metaOf(cl);
            return (
              <PinCard
                key={cl.id}
                clue={cl}
                x={n.x}
                y={n.y}
                selected={selected === cl.id}
                dragging={drag?.id === cl.id}
                linkCount={linksOf(cl.id).length}
                people={m.people}
                onClick={() => clickNode(cl.id)}
                onPointerDown={(e) => onPointerDown(e, cl.id)}
              />
            );
          })}

          {shown.length === 0 && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center">
              <Icon name={owned.length ? 'search' : 'pin'} className="h-6 w-6 text-steel" />
              <p className="max-w-sm text-[13px] text-bone/60">
                {owned.length
                  ? 'Không có thẻ nào khớp bộ lọc. Thử bỏ một điều kiện.'
                  : 'Bảng còn trống. Hãy khám hiện trường và thẩm vấn trước — bạn không thể nối những thứ mình chưa có.'}
              </p>
              {owned.length > 0 && (
                <button onClick={resetFilters} className="btn btn-ghost !px-3 !py-1.5">
                  Xoá lọc
                </button>
              )}
            </div>
          )}

          <div className="pointer-events-none absolute bottom-2 left-3 font-mono text-[9px] uppercase tracking-[0.2em] text-ash/50">
            HIMORIE EVIDENCE BOARD · HS-001
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {grouped.map(([ch, list]) => (
            <div key={ch}>
              <div className="mb-2 flex items-center gap-2 border-b border-steel/30 pb-1">
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-brass">Hồi {ch}</span>
                <span className="font-serif text-[13px] text-ivory">{CHAPTERS.find((x) => x.id === ch)?.name}</span>
                <span className="ml-auto font-mono text-[9px] text-ash">{list.length} thẻ</span>
              </div>
              <div className="space-y-1.5">
                {list.map((cl) => {
                  const m = metaOf(cl);
                  const isSel = selected === cl.id;
                  return (
                    <div
                      key={cl.id}
                      data-clue-row={cl.id}
                      className={cx(
                        'flex items-start gap-2.5 border p-2.5 transition-colors',
                        isSel ? 'border-ember/70 bg-ember/10' : 'border-steel/30 bg-coal/40 hover:border-brass/50',
                      )}
                    >
                      <button onClick={() => clickNode(cl.id)} className="min-w-0 flex-1 text-left">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                          <span className="font-mono text-[9px] text-brass">{cl.code}</span>
                          <span className="h-1.5 w-1.5 rounded-full" style={{ background: FORM_COLOR[m.form] }} />
                          <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-ash">{formName(m.form)}</span>
                          <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-ash/70">
                            · {allPlaces.find((x) => x.id === placeOf[cl.id])?.name ?? '—'}
                          </span>
                          {linksOf(cl.id).length > 0 && (
                            <span className="font-mono text-[8px] text-brass/80">⛓ {linksOf(cl.id).length} liên hệ</span>
                          )}
                        </div>
                        <div className="mt-0.5 text-[12.5px] leading-snug text-ivory">{cl.name}</div>
                        <div className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-ash">{cl.summary}</div>
                      </button>
                      <button
                        onClick={() => startLink(cl.id)}
                        className="btn btn-ghost shrink-0 !px-2 !py-1 !text-[9px]"
                        aria-label={`Nối ${cl.code}`}
                      >
                        <Icon name="link" className="h-3 w-3" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
          {shown.length === 0 && (
            <div className="border border-steel/30 bg-coal/30 p-6 text-center">
              <p className="text-[13px] text-bone/60">
                {owned.length ? 'Không có thẻ nào khớp bộ lọc.' : 'Bạn chưa thu thập được vật chứng nào.'}
              </p>
            </div>
          )}
        </div>
      )}

      {/* ── NHẬT KÝ + GỢI Ý ── */}
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {links.length > 0 && (
          <div className="border border-steel/30 bg-coal/40 p-3">
            <div className="label mb-2">Nhật ký liên hệ</div>
            <ul className="max-h-32 space-y-1 overflow-y-auto pr-1 scroll-thin">
              {[...links].reverse().slice(0, 12).map((k) => {
                const [a, b] = k.split('|');
                const conn = c.connections.find((cn) => validKey(cn.a, cn.b) === k);
                return (
                  <li key={k} className="flex items-center gap-2 font-mono text-[9.5px] text-ash">
                    <span className={conn ? 'text-brass' : 'text-steel'}>●</span>
                    <button
                      onClick={() => setOpen(a)}
                      className="truncate text-left hover:text-bone"
                    >
                      {clueOf(a)?.code} — {clueOf(b)?.code}
                      {conn ? ` · ${conn.label}` : ' · không có cơ sở'}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
        <div className="border border-steel/30 bg-coal/40 p-3">
          <div className="label mb-2">Gợi ý phương pháp</div>
          <p className="text-[11px] leading-relaxed text-bone/60">
            Thử nối những thứ <em>cùng kể một câu chuyện</em>, không phải những thứ cùng loại. Một cái chìa khoá nối với
            một cái then cửa tốt hơn là nối với một cái chìa khoá khác.
          </p>
        </div>
      </div>

      {/* ── CHI TIẾT VẬT CHỨNG ── */}
      <Modal
        open={!!openClue}
        onClose={() => setOpen(null)}
        wide
        kicker={openClue ? `${openClue.code} · Hồi ${metaOf(openClue).chapter} — ${CHAPTERS.find((x) => x.id === metaOf(openClue).chapter)?.name}` : undefined}
        title={openClue?.name}
      >
        {openClue && (
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <ExhibitArt kind={openClue.art} />
              <div className="space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  <Stamp tone="brass">{formName(metaOf(openClue).form)}</Stamp>
                  <Stamp tone="ash">{allPlaces.find((x) => x.id === placeOf[openClue.id])?.name ?? 'Không rõ'}</Stamp>
                  {metaOf(openClue).people.map((pid) => (
                    <button
                      key={pid}
                      onClick={() => { setFacets((f) => ({ ...f, person: pid })); setOpen(null); setShowFilters(true); }}
                      className="stamp border-steel text-bone/70 hover:border-brass hover:text-brass"
                    >
                      {personName(pid)}
                    </button>
                  ))}
                </div>
                <p className="whitespace-pre-line text-[12.5px] leading-relaxed text-bone/80">{openClue.detail}</p>
              </div>
            </div>

            <div className="border-t border-steel/30 pt-3">
              <div className="label mb-2">Liên hệ đã thiết lập ({linksOf(openClue.id).length})</div>
              {linksOf(openClue.id).length === 0 ? (
                <p className="text-[11.5px] text-ash">Vật chứng này chưa được nối với thẻ nào.</p>
              ) : (
                <ul className="space-y-1">
                  {linksOf(openClue.id).map((k) => {
                    const other = k.split('|').find((x) => x !== openClue.id)!;
                    const conn = c.connections.find((cn) => validKey(cn.a, cn.b) === k);
                    return (
                      <li key={k}>
                        <button onClick={() => setOpen(other)} className="flex w-full items-center gap-2 border border-steel/30 bg-ink/40 px-2 py-1.5 text-left hover:border-brass/50">
                          <Icon name="link" className={cx('h-3 w-3 shrink-0', conn ? 'text-brass' : 'text-steel')} />
                          <span className="font-mono text-[9px] text-brass">{clueOf(other)?.code}</span>
                          <span className="min-w-0 flex-1 truncate text-[11.5px] text-bone/85">{clueOf(other)?.name}</span>
                          <span className={cx('shrink-0 font-mono text-[8px] uppercase', conn ? 'text-brass' : 'text-ash/70')}>
                            {conn ? 'có cơ sở' : 'không cơ sở'}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="flex flex-wrap gap-2 border-t border-steel/30 pt-3">
              <button onClick={() => startLink(openClue.id)} className="btn btn-primary">
                <Icon name="link" className="h-3.5 w-3.5" />
                Nối thẻ này
              </button>
              <button onClick={() => setOpen(null)} className="btn btn-ghost">Đóng</button>
            </div>
          </div>
        )}
      </Modal>

      {/* ── KẾT QUẢ NỐI ── */}
      <Modal
        open={!!linkInfo}
        onClose={() => setLinkInfo(null)}
        title={linkInfo?.ok ? 'Mối liên hệ được xác lập' : 'Không đủ cơ sở'}
        kicker={linkInfo ? `${clueOf(linkInfo.a)?.code} × ${clueOf(linkInfo.b)?.code}` : undefined}
      >
        {linkInfo && (
          <div>
            <div className={cx('mb-3 flex items-center gap-2', linkInfo.ok ? 'text-brass' : 'text-ash')}>
              <Icon name={linkInfo.ok ? 'check' : 'close'} className="h-4 w-4" />
              <span className="font-serif text-sm">{linkInfo.label ?? 'Hai vật chứng này chưa nói lên điều gì khi đứng cạnh nhau.'}</span>
            </div>
            <p className="text-[13px] leading-relaxed text-bone/80">
              {linkInfo.insight ??
                'Thử nghĩ xem: mỗi vật chứng cần một vật chứng khác để trả lời một câu hỏi cụ thể — ai, khi nào, bằng cách nào. Nối sai không bị phạt, nhưng cũng không mở ra được gì.'}
            </p>
            {!linkInfo.ok && (
              <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.16em] text-ash">
                Liên hệ này vẫn được giữ trên bảng nhưng không tính điểm suy luận
              </p>
            )}
            <div className="mt-4 flex gap-2">
              <button onClick={() => { setOpen(linkInfo.a); setLinkInfo(null); }} className="btn btn-ghost">Xem chi tiết</button>
              <button onClick={() => setLinkInfo(null)} className="btn btn-primary">Tiếp tục</button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

function FacetRow({
  label, options, value, onPick,
}: {
  label: string;
  options: { id: string | number; name: string; title?: string }[];
  value: string | number | null;
  onPick: (v: string | number) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="w-full shrink-0 font-mono text-[8.5px] uppercase tracking-[0.16em] text-ash sm:w-24">{label}</span>
      {options.map((o) => {
        const on = value === o.id;
        return (
          <button
            key={o.id}
            onClick={() => onPick(o.id)}
            aria-pressed={on}
            title={o.title}
            className={cx(
              'border px-2 py-1 text-[10.5px] transition-colors',
              on ? 'border-brass bg-brass/20 text-brass' : 'border-steel/40 text-bone/70 hover:border-brass/60 hover:text-ivory',
            )}
          >
            {o.name}
          </button>
        );
      })}
    </div>
  );
}


const PinCard = memo(function PinCard({
  clue, x, y, selected, dragging, linkCount, people, onClick, onPointerDown,
}: {
  clue: Clue;
  x: number;
  y: number;
  selected: boolean;
  dragging: boolean;
  linkCount: number;
  people: string[];
  onClick: () => void;
  onPointerDown: (e: React.PointerEvent) => void;
}) {
  const form = metaOf(clue).form;
  return (
    <div
      role="button"
      tabIndex={0}
      data-clue={clue.id}
      onPointerDown={onPointerDown}
      onClick={onClick}
      onKeyDown={(e) => e.key === 'Enter' && onClick()}
      style={{ left: `${x}%`, top: `${y}%` }}
      className={cx(
        'animate-pinIn absolute w-[104px] -translate-x-1/2 -translate-y-1/2 cursor-grab select-none border p-1.5 text-left transition-[box-shadow,border-color,transform] sm:w-[124px]',
        dragging && 'z-30 cursor-grabbing scale-[1.04] shadow-file',
        selected
          ? 'z-20 border-ember bg-ember/15 shadow-file'
          : 'border-steel/60 bg-[linear-gradient(180deg,#e9e0cd_0%,#dbd0b8_100%)] text-soot shadow-pin hover:border-brass/80',
      )}
    >
      <div className="flex items-center justify-between">
        <span className={cx('font-mono text-[8px] tracking-[0.12em]', selected ? 'text-brass' : 'text-blood/80')}>{clue.code}</span>
        <span className="h-1.5 w-1.5 rounded-full" style={{ background: FORM_COLOR[form] ?? '#8b8d95' }} />
      </div>
      <div className={cx('mt-0.5 line-clamp-3 text-[10.5px] leading-tight', selected ? 'text-ivory' : 'text-soot')}>{clue.name}</div>
      {(linkCount > 0 || people.length > 0) && (
        <div className="mt-1 flex items-center gap-1.5 font-mono text-[7.5px] uppercase tracking-[0.1em] text-ash/80">
          {linkCount > 0 && <span className="text-brass/80">⛓ {linkCount}</span>}
          {people.length > 0 && <span className="truncate">{people.map((x) => personName(x).split(' ').pop()).join('·')}</span>}
        </div>
      )}
    </div>
  );
});
