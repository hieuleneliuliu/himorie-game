import { useEffect, useState } from 'react';
import type { CaseData, Document, Suspect } from '../types';
import { CASE_ID } from '../data/cases';
import { useGame } from '../state/game';
import { nextHint } from '../lib/hints';
import { CrimeScene } from './CrimeScene';
import { EvidenceBoard } from './Board';
import { TimelineTab } from './TimelineTab';
import { Analysis } from './Analysis';
import { EvidenceTab } from './Evidence';
import { ExhibitArt } from './Art';
import { Credit, Icon, Modal, Portrait, SectionTitle, Stamp, cx } from './ui';
import { ACTS, actFor } from '../lib/acts';

type Tab = 'tong-quan' | 'hien-truong' | 'nhan-vat' | 'vat-chung' | 'tai-lieu' | 'bang-ghim' | 'dong-thoi-gian' | 'phan-tich' | 'nhat-ky';

const SECTIONS: { label: string; items: { id: Tab; label: string; icon: string }[] }[] = [
  {
    label: 'Hồ sơ',
    items: [
      { id: 'tong-quan', label: 'Tổng quan', icon: 'folder' },
      { id: 'hien-truong', label: 'Hiện trường', icon: 'search' },
    ],
  },
  { label: 'Con người', items: [{ id: 'nhan-vat', label: 'Nhân vật', icon: 'user' }] },
  {
    label: 'Chứng cứ',
    items: [
      { id: 'vat-chung', label: 'Vật chứng', icon: 'pin' },
      { id: 'tai-lieu', label: 'Tài liệu', icon: 'doc' },
    ],
  },
  {
    label: 'Suy luận',
    items: [
      { id: 'bang-ghim', label: 'Bảng ghim', icon: 'link' },
      { id: 'dong-thoi-gian', label: 'Dòng thời gian', icon: 'clock' },
      { id: 'phan-tich', label: 'Phân tích', icon: 'lam' },
    ],
  },
  { label: 'Ghi chép', items: [{ id: 'nhat-ky', label: 'Nhật ký', icon: 'book' }] },
];

const TAB_LABEL: Record<Tab, string> = SECTIONS.flatMap((s) => s.items).reduce(
  (acc, i) => ({ ...acc, [i.id]: i.label }),
  {} as Record<Tab, string>,
);

export function CaseRoom({
  c, onBack, onInterrogation, onConclusion,
}: { c: CaseData; onBack: () => void; onInterrogation: (suspectId?: string) => void; onConclusion: () => void }) {
  const { progress, dispatch } = useGame();
  const p = progress(c.id);
  const [tab, setTab] = useState<Tab>('tong-quan');
  const [hint, setHint] = useState<{ title: string; text: string } | null>(null);
  const [openDoc, setOpenDoc] = useState<Document | null>(null);
  const [openClue, setOpenClue] = useState<string | null>(null);

  const pct = Math.round(((p?.clues.length ?? 0) / c.clues.length) * 100);
  const canConclude = (p?.clues.length ?? 0) >= 12;

  const current = actFor(p, c);

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-5 sm:px-6">
      {/* HEADER */}
      <div className="mb-5 flex flex-wrap items-start justify-between gap-4 border-b border-steel/30 pb-4">
        <div className="min-w-0">
          <button onClick={onBack} className="hud-line mb-2 flex items-center gap-1.5 hover:text-brass">
            <Icon name="back" className="h-3 w-3" /> Bàn điều tra
          </button>
          <div className="flex flex-wrap items-center gap-2">
            <Stamp tone="blood">Hồ sơ {c.number}</Stamp>
            <span className="hud-line">{c.year}</span>
            <span className="hud-line">·</span>
            <span className="hud-line truncate">{c.location}</span>
          </div>
          <h1 className="mt-2 truncate font-serif text-xl leading-tight text-ivory sm:text-2xl">{c.title}</h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="hidden text-right sm:block">
            <div className="label">Hồi {current.act.numeral}</div>
            <div className="font-serif text-[15px] text-brass">{current.act.name}</div>
          </div>
          <div className="h-9 w-px bg-steel/50" />
          <div className="text-right">
            <div className="label">Tiến độ</div>
            <div className="font-mono text-lg text-brass">{pct}%</div>
          </div>
          <button
            onClick={() => {
              if (!p) return;
              setHint(nextHint(p, c));
              dispatch({ type: 'hint', caseId: c.id });
            }}
            className="btn btn-ghost !px-3 !py-2"
            title="Xin gợi ý — sẽ ảnh hưởng thành tích Không Cần Gợi Ý"
          >
            <Icon name="lam" className="h-3.5 w-3.5" />
            Gợi ý
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[236px_minmax(0,1fr)]">
        {/* min-w-0 để không đẩy tràn ngang trên mobile */}
        {/* SIDEBAR — trên mobile là dải tab cuộn ngang */}
        <aside className="min-w-0 lg:sticky lg:top-[76px] lg:self-start">
          <div className="hidden items-center gap-2 px-3 pb-2 lg:flex">
            <span className="h-1 w-1 rotate-45 bg-ember" />
            <span className="kicker">Không gian điều tra</span>
          </div>

          <nav className="flex gap-1 overflow-x-auto border-y border-steel/30 py-1 no-scrollbar lg:flex-col lg:gap-0 lg:overflow-visible lg:border-0 lg:py-0">
            {SECTIONS.map((sec) => (
              <div key={sec.label} className="contents lg:block lg:pb-2">
                <div className="hidden px-3 pb-1 pt-3 font-mono text-[8.5px] uppercase tracking-[0.24em] text-ash/60 lg:block">
                  {sec.label}
                </div>
                {sec.items.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTab(t.id)}
                    className={cx('tab w-auto shrink-0 whitespace-nowrap lg:w-full', tab === t.id && 'tab-active')}
                    aria-current={tab === t.id ? 'page' : undefined}
                  >
                    <Icon name={t.icon} className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{t.label}</span>
                  </button>
                ))}
              </div>
            ))}
          </nav>

          {/* Trạng thái hồi + nút kết luận */}
          <div className="mt-4 hidden border border-steel/30 bg-coal/50 p-3 lg:block">
            <div className="flex items-center justify-between">
              <span className="kicker">Hồi {current.act.numeral} / VI</span>
              <span className="font-mono text-[9px] text-ash">{current.done ? 'đã qua' : 'đang mở'}</span>
            </div>
            <div className="mt-1 font-serif text-[13.5px] leading-snug text-ivory">{current.act.name}</div>
            <p className="mt-1 text-[11px] leading-relaxed text-ash">{current.act.line}</p>
            <div className="mt-3 flex gap-1">
              {ACTS.map((a, i) => (
                <span
                  key={a.id}
                  title={i <= current.index ? a.name : 'Chưa tới'}
                  className={cx(
                    'h-1 flex-1',
                    i < current.index ? 'bg-brass/70' : i === current.index ? 'bg-ember' : 'bg-steel/40',
                  )}
                />
              ))}
            </div>
            <button
              onClick={onConclusion}
              disabled={!canConclude}
              title={canConclude ? undefined : 'Cần ít nhất 12 vật chứng để trình kết luận'}
              className={cx('btn mt-4 w-full', canConclude ? 'btn-solid' : 'btn-ghost')}
            >
              <Icon name="scale" className="h-3.5 w-3.5" />
              Trình kết luận
            </button>
          </div>
        </aside>

        {/* VÙNG NỘI DUNG */}
        <section className="min-w-0" aria-label="Không gian làm việc của hồ sơ">
          <div className="mb-4 flex items-end justify-between gap-3 border-b border-steel/25 pb-2 lg:hidden">
            <div className="flex items-center gap-2">
              <span className="h-1 w-1 rotate-45 bg-ember" />
              <span className="font-serif text-[15px] text-ivory">{TAB_LABEL[tab]}</span>
            </div>
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-ash">Hồi {current.act.numeral}</span>
          </div>
          {/* Chỉ fade — không dùng transform ở đây: transform tạo containing block
              khiến các modal position:fixed bên trong bị cuộn theo trang. */}
          <div key={tab} className="animate-fadeIn">
      {tab === 'tong-quan' && <Overview c={c} onTab={setTab} onInterrogation={onInterrogation} onConclusion={onConclusion} canConclude={canConclude} />}
      {tab === 'hien-truong' && <CrimeScene c={c} onGoInterrogation={() => onInterrogation()} />}
      {tab === 'nhan-vat' && <PeopleTab c={c} onInterrogation={onInterrogation} />}
      {tab === 'vat-chung' && (
        <EvidenceTab c={c} onGoBoard={() => setTab('bang-ghim')} onGoInterrogation={onInterrogation} />
      )}
      {tab === 'tai-lieu' && <DocsTab c={c} onOpen={setOpenDoc} />}
      {tab === 'bang-ghim' && <EvidenceBoard c={c} />}
      {tab === 'dong-thoi-gian' && <TimelineTab c={c} />}
      {tab === 'phan-tich' && <Analysis c={c} />}
      {tab === 'nhat-ky' && <Journal c={c} />}

          </div>
        </section>
      </div>

      <div className="mt-10 border-t border-steel/25 pt-5">
        <Credit compact />
      </div>

      <Modal open={!!hint} onClose={() => setHint(null)} kicker="Gợi ý điều tra" title={hint?.title}>
        <p className="text-[13px] leading-relaxed text-bone/80">{hint?.text}</p>
        <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.16em] text-ash">
          Đã dùng {p?.hintsUsed ?? 0} gợi ý · thành tích “Không Cần Gợi Ý” yêu cầu 0
        </p>
      </Modal>

      <DocModal doc={openDoc} onClose={() => setOpenDoc(null)} caseId={c.id} />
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

// ── TỔNG QUAN ────────────────────────────────────────────────
function Overview({
  c, onTab, onInterrogation, onConclusion, canConclude,
}: { c: CaseData; onTab: (t: Tab) => void; onInterrogation: (id?: string) => void; onConclusion: () => void; canConclude: boolean }) {
  const { progress } = useGame();
  const p = progress(c.id);
  return (
    <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
      <div className="space-y-5">
        <div className="panel-paper p-5 sm:p-6">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-blood">Tóm tắt vụ án</span>
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-soot/50">{c.code}</span>
          </div>
          <h2 className="font-serif text-xl text-soot">{c.victim.name} — {c.victim.age} tuổi</h2>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-soot/60">{c.victim.status}</p>
          <p className="mt-3 text-[13.5px] leading-[1.8] text-soot/85">{c.teaser}</p>
          <div className="mt-4 grid gap-3 border-t border-soot/15 pt-4 sm:grid-cols-2">
            <PaperField label="Nghề nghiệp" value={c.victim.job} />
            <PaperField label="Nơi ở" value="Phòng 04, tầng 4 khu B, tập thể 17" />
            <PaperField label="Nhìn thấy lần cuối" value={c.victim.lastSeen} />
            <PaperField label="Cơ chế điều tra" value={c.mechanic} />
          </div>
        </div>

        <div className="panel p-5">
          <SectionTitle kicker="Hướng điều tra" title="Bắt đầu từ đâu" />
          <div className="grid gap-2 sm:grid-cols-2">
            {[
              { icon: 'search', t: 'Khám hiện trường', d: `${c.scenes.length} địa điểm, ${c.scenes.reduce((n, s) => n + s.hotspots.length, 0)} vị trí`, go: () => onTab('hien-truong') },
              { icon: 'chat', t: 'Thẩm vấn', d: `${c.suspects.length} nhân vật có lời khai riêng`, go: () => onInterrogation() },
              { icon: 'doc', t: 'Đọc tài liệu', d: `${c.documents.length} văn bản trong hồ sơ`, go: () => onTab('tai-lieu') },
              { icon: 'link', t: 'Bảng ghim chứng cứ', d: 'Nối các vật chứng để tạo suy luận', go: () => onTab('bang-ghim') },
              { icon: 'clock', t: 'Dòng thời gian', d: `${c.timeline.length} mốc cần sắp xếp`, go: () => onTab('dong-thoi-gian') },
              { icon: 'lam', t: 'Giám định', d: 'Phục hồi băng, đối chiếu mẫu', go: () => onTab('phan-tich') },
            ].map((x) => (
              <button key={x.t} onClick={x.go} className="flex items-start gap-2.5 border border-steel/40 bg-coal/40 p-3 text-left transition-colors hover:border-brass/60">
                <span className="mt-0.5 text-brass"><Icon name={x.icon} className="h-4 w-4" /></span>
                <span>
                  <span className="block text-[12.5px] text-ivory">{x.t}</span>
                  <span className="mt-0.5 block text-[10.5px] text-ash">{x.d}</span>
                </span>
              </button>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-steel/40 pt-4">
            <button onClick={onConclusion} disabled={!canConclude} className={cx('btn', canConclude ? 'btn-solid' : 'btn-ghost')}>
              <Icon name="scale" className="h-3.5 w-3.5" />
              Trình kết luận
            </button>
            <span className="text-[11px] text-ash">
              {canConclude ? 'Bạn đã có đủ căn cứ tối thiểu. Hãy chắc chắn trước khi trình.' : `Cần thêm ${12 - (p?.clues.length ?? 0)} vật chứng để mở phần kết luận.`}
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-5">
        <div className="panel p-5">
          <SectionTitle kicker="Nạn nhân" title="Hồ sơ nhân thân" />
          <div className="flex gap-3">
            <div className="shrink-0 border border-steel/40"><Portrait seed={c.victim.portrait} size={82} /></div>
            <div>
              <div className="font-serif text-sm text-ivory">{c.victim.name}</div>
              <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-ash">{c.victim.job}</div>
              <p className="mt-2 text-[11.5px] leading-relaxed text-bone/70">{c.victim.summary}</p>
            </div>
          </div>
          <ul className="mt-4 space-y-1.5 border-t border-steel/40 pt-3">
            {c.victim.bio.map((b, i) => (
              <li key={i} className="flex gap-2 text-[11.5px] leading-relaxed text-bone/70">
                <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-brass/70" />
                {b}
              </li>
            ))}
          </ul>
        </div>

        <div className="panel p-5">
          <SectionTitle kicker="Thói quen" title="Điều tra viên cần nhớ" />
          <ul className="space-y-1.5">
            {c.victim.habits.map((h, i) => (
              <li key={i} className="flex gap-2 text-[11.5px] leading-relaxed text-bone/70">
                <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-ember/70" />
                {h}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function PaperField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-soot/50">{label}</div>
      <div className="mt-0.5 text-[12px] leading-relaxed text-soot/85">{value}</div>
    </div>
  );
}

// ── NHÂN VẬT ─────────────────────────────────────────────────
function PeopleTab({ c, onInterrogation }: { c: CaseData; onInterrogation: (id?: string) => void }) {
  const { progress } = useGame();
  const p = progress(c.id);
  const [open, setOpen] = useState<string | null>(null);
  const s = c.suspects.find((x) => x.id === open);

  return (
    <div>
      <SectionTitle
        kicker="Danh sách nghi phạm & nhân chứng"
        title={`${c.suspects.length} người có lời khai`}
        right={<span className="hud-line">nhấp để xem hồ sơ cá nhân</span>}
      />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {c.suspects.map((x) => {
          const done = p?.interrogated.includes(x.id);
          return (
            <div key={x.id} className="panel overflow-hidden">
              <div className="flex gap-3 p-3">
                <div className="shrink-0 overflow-hidden border border-steel/40">
                  <Portrait seed={x.portrait} size={64} />
                </div>
                <div className="min-w-0">
                  <div className="truncate font-serif text-sm text-ivory">{x.name}</div>
                  {x.alias && p?.flags.includes('mo-thu-nhan') && (
                    <div className="font-mono text-[9px] text-ember" data-alias>
                      bí danh: {x.alias}
                    </div>
                  )}
                  <div className="font-mono text-[9px] uppercase tracking-[0.12em] text-ash">{x.age} tuổi · {x.job.split('—')[0]}</div>
                  <div className="mt-1 text-[10.5px] leading-snug text-bone/60">{x.role}</div>
                </div>
              </div>
              <div className="border-t border-steel/40 px-3 py-2">
                <p className="line-clamp-3 text-[11px] italic leading-relaxed text-bone/55">“{x.initialStatement}”</p>
              </div>
              <div className="flex gap-1.5 border-t border-steel/40 p-2">
                <button onClick={() => setOpen(x.id)} className="btn btn-ghost flex-1 !px-2 !py-1.5 !text-[9px]">Hồ sơ</button>
                <button onClick={() => onInterrogation(x.id)} className="btn btn-primary flex-1 !px-2 !py-1.5 !text-[9px]">
                  <Icon name="chat" className="h-3 w-3" />
                  {done ? 'Thẩm vấn lại' : 'Thẩm vấn'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <Modal open={!!s} onClose={() => setOpen(null)} wide kicker={s?.role} title={s?.name}>
        {s && (
          <div className="grid gap-5 sm:grid-cols-[160px_1fr]">
            <div>
              <div className="border border-steel/40">
                <Portrait seed={s.portrait} full fluid className="aspect-[3/4]" ring />
              </div>
              <div className="mt-2 space-y-1 font-mono text-[9px] uppercase tracking-[0.12em] text-ash">
                <div>{s.age} tuổi</div>
                <div>{s.job}</div>
              </div>
              <button onClick={() => onInterrogation(s.id)} className="btn btn-primary mt-3 w-full !px-2 !py-1.5 !text-[9px]">
                <Icon name="chat" className="h-3 w-3" /> Vào phòng thẩm vấn
              </button>
            </div>
            <div className="space-y-3 text-[12px] leading-relaxed text-bone/75">
              <Block label="Ngoại hình" value={s.appearance} />
              <Block label="Tính cách" value={s.personality} />
              {s.psyche && (
                <div className="border border-steel/40 bg-coal/40 p-3">
                  <div className="label mb-2">Chân dung tâm lý</div>
                  <dl className="space-y-2">
                    {[
                      ['Nỗi sợ', s.psyche.fear],
                      ['Điều muốn bảo vệ', s.psyche.protects],
                      ['Lựa chọn khó nhất', s.psyche.moralChoice],
                      ['Nhớ sai điều gì', s.psyche.misremembers],
                      ['Nhìn đêm 17/11/2013 thế nào', s.psyche.view2013],
                      ['Cách nói', s.psyche.voice],
                    ].map(([k, v]) => (
                      <div key={k}>
                        <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-brass/70">{k}</dt>
                        <dd className="mt-0.5 text-[11.5px] leading-relaxed text-bone/75">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
              <Block label="Quá khứ" value={s.past} />
              <div>
                <div className="label mb-1">Quan hệ</div>
                <ul className="space-y-1">
                  {s.relations.map((r, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brass/70" />
                      <span>{r.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Block label="Động cơ bị nghi ngờ" value={s.motive} />
              {s.dossier && <DossierBlock dossier={s.dossier} />}
              <div className="border-l-2 border-ember/60 pl-3">
                <div className="label mb-1 text-ember/80">Điểm bất thường trong lời khai</div>
                <ul className="space-y-1">
                  {s.anomalies.map((a, i) => (
                    <li key={i} className="flex gap-2 text-[11.5px]">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-ember/70" />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

/** Ba lớp hồ sơ cá nhân — mỗi mục chỉ mở khi đã chạm tới căn cứ tương ứng. */
function DossierBlock({ dossier }: { dossier: NonNullable<Suspect['dossier']> }) {
  const { progress } = useGame();
  const p = progress(CASE_ID);
  const clues = p?.clues ?? [];
  const flags = p?.flags ?? [];
  const open = (e: { needs?: { clues?: string[]; flags?: string[] } }) =>
    (!e.needs || ((e.needs.clues ?? []).every((x) => clues.includes(x)) && (e.needs.flags ?? []).every((x) => flags.includes(x))));

  const groups: [string, typeof dossier.knows, string][] = [
    ['Điều người này thực sự biết', dossier.knows, 'text-moss/80'],
    ['Điều người này hiểu nhầm', dossier.misbelieves, 'text-brass/80'],
    ['Điều người này cố tình che giấu', dossier.conceals, 'text-ember/80'],
  ];

  return (
    <div className="space-y-3 border-y border-steel/30 py-3">
      {groups.map(([label, entries, tone]) => {
        const shown = entries.filter(open);
        return (
          <div key={label}>
            <div className={cx('label mb-1', tone)}>
              {label}
              <span className="ml-2 font-mono text-[9px] normal-case tracking-normal text-ash">
                {shown.length}/{entries.length}
              </span>
            </div>
            <ul className="space-y-1">
              {shown.map((e, i) => (
                <li key={i} className="flex gap-2 text-[11.5px] leading-relaxed text-bone/75">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brass/70" />
                  <span>{e.text}</span>
                </li>
              ))}
              {entries.length > shown.length && (
                <li className="font-mono text-[10px] uppercase tracking-[0.12em] text-ash/60">
                  · còn {entries.length - shown.length} mục chưa đủ căn cứ để đối chiếu
                </li>
              )}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

function Block({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="label mb-1">{label}</div>
      <p className="text-[12px] leading-relaxed text-bone/75">{value}</p>
    </div>
  );
}

// ── TÀI LIỆU ─────────────────────────────────────────────────
function DocsTab({ c, onOpen }: { c: CaseData; onOpen: (d: Document) => void }) {
  const { progress } = useGame();
  const p = progress(c.id);
  return (
    <div>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b border-steel/30 pb-3">
        <div>
          <div className="kicker mb-1">Tài liệu hồ sơ</div>
          <h2 className="t-title text-[22px] sm:text-[26px]">Những trang giấy không ai đọc kỹ</h2>
        </div>
        <span className="stamp border-brass/50 text-[8px] text-brass">
          {p?.docsRead.length ?? 0}/{c.documents.length} đã đọc
        </span>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        {c.documents.map((d) => {
          const read = p?.docsRead.includes(d.id);
          const locked = !!d.unlock && !docUnlocked(d, p?.clues ?? [], p?.flags ?? []);
          return (
            <button
              key={d.id}
              onClick={() => !locked && onOpen(d)}
              disabled={!!locked}
              className={cx(
                'group relative flex items-stretch gap-3 border-y border-r border-l-2 py-2.5 pl-3 pr-2.5 text-left transition-colors',
                locked
                  ? 'cursor-not-allowed border-y-steel/15 border-r-steel/15 border-l-steel/30 opacity-55'
                  : read
                    ? 'border-y-steel/35 border-r-steel/35 border-l-moss/60 bg-soot/30 hover:border-l-moss hover:bg-soot/60'
                    : 'border-y-steel/35 border-r-steel/35 border-l-brass/60 bg-coal/50 hover:border-l-ember hover:bg-soot/60',
              )}
            >
              <span className={cx('mt-0.5 shrink-0', locked ? 'text-steel' : read ? 'text-moss' : 'text-brass')}>
                <Icon name={locked ? 'key' : d.kind === 'bao' ? 'book' : 'doc'} className="h-4 w-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-baseline justify-between gap-2">
                  <span className={cx('font-mono text-[8.5px] uppercase tracking-[0.16em]', locked ? 'text-steel' : 'text-ash/80')}>
                    {d.kind === 'bao' ? 'báo in' : d.kind === 'hop-dong' ? 'hợp đồng' : d.kind === 'so-sach' ? 'sổ sách' : d.kind === 'tin-nhan' ? 'tin nhắn' : 'nhật ký'}
                  </span>
                  {read && <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-moss/80">đã đọc</span>}
                  {locked && <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-steel">khoá</span>}
                </span>
                <span className={cx('mt-0.5 block font-serif text-[14px] leading-snug', locked ? 'text-ash/60' : 'text-ivory')}>
                  {d.title}
                </span>
                <span className="mt-0.5 block font-mono text-[9px] uppercase tracking-[0.1em] text-ash/70">{d.meta}</span>
                {locked && <span className="mt-1 block t-caption text-ash/80">{d.unlock?.hint}</span>}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function docUnlocked(d: Document, clues: string[], flags: string[]) {
  if (!d.unlock) return true;
  const clueOk = (d.unlock.clueIds ?? []).every((x) => clues.includes(x));
  const flagOk = !d.unlock.flag || flags.includes(d.unlock.flag);
  return clueOk && flagOk;
}

function DocModal({ doc, onClose, caseId }: { doc: Document | null; onClose: () => void; caseId: string }) {
  const { dispatch } = useGame();
  useEffect(() => {
    if (doc) dispatch({ type: 'doc', caseId, docId: doc.id });
  }, [doc, caseId, dispatch]);
  return (
    <Modal open={!!doc} onClose={onClose} wide kicker={doc?.meta} title={doc?.title}>
      {doc && (
        <div className="panel-paper p-5 sm:p-7">
          <div className="space-y-3">
            {doc.blocks.map((b, i) => {
              if (b.type === 'h') return <h3 key={i} className="mt-4 border-b border-soot/20 pb-1 font-mono text-[11px] uppercase tracking-[0.2em] text-blood first:mt-0">{b.text}</h3>;
              if (b.type === 'p') return <p key={i} className="text-[13px] leading-[1.85] text-soot/90">{b.text}</p>;
              if (b.type === 'q') return <blockquote key={i} className="border-l-2 border-blood/60 pl-3 text-[13px] italic leading-[1.8] text-soot/85">{b.text}</blockquote>;
              if (b.type === 'list')
                return (
                  <ul key={i} className="space-y-1 pl-1">
                    {b.items?.map((it, j) => (
                      <li key={j} className="flex gap-2 text-[12.5px] leading-[1.7] text-soot/85">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-soot/50" />
                        {it}
                      </li>
                    ))}
                  </ul>
                );
              if (b.type === 'sign') return <p key={i} className="pt-2 text-right font-serif text-[13px] italic text-soot/80">{b.text}</p>;
              if (b.type === 'note')
                return (
                  <p key={i} className="border border-dashed border-soot/25 bg-soot/5 p-2.5 font-mono text-[11px] leading-relaxed text-soot/70">
                    ⌦ {b.text}
                  </p>
                );
              return null;
            })}
          </div>
        </div>
      )}
    </Modal>
  );
}

// ── NHẬT KÝ ──────────────────────────────────────────────────
function Journal({ c }: { c: CaseData }) {
  const { progress } = useGame();
  const p = progress(c.id);
  return (
    <div>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b border-steel/30 pb-3">
        <div>
          <div className="kicker mb-1">Nhật ký điều tra</div>
          <h2 className="t-title text-[22px] sm:text-[26px]">Mọi thứ bạn đã làm</h2>
        </div>
        <span className="stamp border-steel/50 text-[8px] text-ash">{p?.journal.length ?? 0} mục</span>
      </div>
      <div className="grid gap-4 lg:grid-cols-[1fr_280px]">
        <div className="relative border border-steel/30 bg-ink/40 pl-4">
          <div className="pointer-events-none absolute bottom-3 left-[9px] top-3 w-px bg-gradient-to-b from-brass/30 via-steel/40 to-transparent" />
          {[...(p?.journal ?? [])].reverse().map((j, i) => {
            const tone = j.kind === 'clue' ? '#b08d57' : j.kind === 'contra' ? '#b3352f' : j.kind === 'link' ? '#5d7a5a' : '#3a3e4a';
            const label = j.kind === 'clue' ? 'vật chứng' : j.kind === 'contra' ? 'mâu thuẫn' : j.kind === 'link' ? 'liên hệ' : j.kind === 'note' ? 'ghi chú' : j.kind === 'flag' ? 'mở khoá' : 'sự việc';
            return (
              <div key={i} className="animate-slideIn flex gap-3 border-b border-steel/15 py-2.5 pr-3 last:border-0">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45" style={{ background: tone }} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-[8.5px] uppercase tracking-[0.16em]" style={{ color: tone }}>{label}</span>
                    <span className="font-mono text-[9px] text-ash/60">{new Date(j.t).toLocaleTimeString('vi-VN')}</span>
                  </div>
                  <div className="mt-0.5 font-serif text-[13.5px] leading-snug text-bone/85">{j.text}</div>
                </div>
              </div>
            );
          })}
          {(p?.journal.length ?? 0) === 0 && <div className="p-6 text-center t-caption">Chưa có hoạt động nào được ghi lại.</div>}
        </div>
        <aside className="space-y-3">
          <div className="surface-paper p-4">
            <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-blood/70">Nhắc lại nguyên tắc</div>
            <ul className="mt-2 space-y-2 font-serif text-[12.5px] leading-[1.7] text-soot/85">
              <li>· Người nói dối không có nghĩa là người phạm tội.</li>
              <li>· Một vật chứng chỉ có nghĩa khi đi cùng một vật chứng khác.</li>
              <li>· Thời gian là bằng chứng — trừ khi nó là bằng chứng của một cái đồng hồ.</li>
              <li>· Kẻ phạm tội nặng nhất có thể là người bạn đang tìm cách cứu.</li>
            </ul>
          </div>
          <div className="surface-panel p-4">
            <div className="label mb-2">Nhân vật phụ</div>
            <p className="t-caption text-bone/60">
              Bác Phạm Văn Cúc, 72 tuổi, trông xe khu tập thể 31 năm — người duy nhất có mặt ở sân sau cả đêm 17/11/2013
              và sáng 18/11/2025. Ông ấy không có động cơ nào. Chính vì thế, hãy nghe ông ấy kỹ hơn cả những người có
              động cơ.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
