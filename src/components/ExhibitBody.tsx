import type { Clue, ClueForm } from '../types';
import { ExhibitArt } from './Art';
import { cx } from './ui';
import type { EvidencePhoto } from '../data/case001/visuals/evidence';
import { formName } from '../lib/boardFacets';


/**
 * Thân phiếu vật chứng — mỗi loại chứng cứ có một cách trình bày riêng.
 *
 * Nguyên tắc: chỉ dùng dữ liệu thật trong `Clue` (code, name, summary, origin,
 * timeRef, detail, tags, significance). Không thêm chữ, dấu, chữ ký hay số liệu
 * nào không có trong hồ sơ. Khác biệt giữa các loại nằm ở *cấu trúc*: ảnh in dán
 * trên giấy, văn bản theo trang, biên bản giám định theo dòng kẻ, lời khai theo
 * lượt thoại, dữ liệu số theo khung thiết bị, vật thể theo ô trưng bày.
 */

export interface ExhibitBodyProps {
  clue: Clue;
  form: ClueForm;
  photo?: EvidencePhoto;
  where: string;
  /** Nhân vật gắn với vật chứng (từ dữ liệu vụ án), nếu có */
  person?: string;
  onZoom: () => void;
}

const paras = (s: string) => s.split(/\n{2,}/).map((x) => x.trim()).filter(Boolean);

/** Nhãn dấu vết: dữ liệu lưu dạng slug, hiển thị cho người đọc */
const tagLabel = (t: string) => t.replace(/-/g, ' ');

/** Khối ảnh/ ký hoạ dùng chung, chỉ khác khung ngoài */
function Observ({
  clue,
  photo,
  onZoom,
  frame,
}: {
  clue: Clue;
  photo?: EvidencePhoto;
  onZoom: () => void;
  frame: 'print' | 'plate' | 'specimen' | 'scan' | 'slab' | 'quote';
}) {
  const shell: Record<typeof frame, string> = {
    // ảnh in: viền giấy trắng mỏng, dán lên tờ hồ sơ
    print: 'border-[6px] border-[#f2ece0] bg-[#0c0d10] shadow-[0_10px_22px_-14px_rgba(0,0,0,.9)]',
    // vật thể: nền nhung tối, đèn rọi từ trên
    plate: 'border border-soot/25 bg-[#101114] shadow-[inset_0_0_60px_rgba(0,0,0,.9)]',
    // giám định: khung nhãn niêm phong
    specimen: 'border border-dashed border-soot/45 bg-[#0e0f12] p-1.5',
    // dữ liệu số: khung màn hình
    scan: 'border border-soot/40 bg-[#0a0b0d]',
    // giấy tờ: như trang quét đặt trong tờ hồ sơ
    slab: 'border border-soot/30 bg-[#e9e0cc] p-2',
    quote: 'border-l-2 border-blood/40 bg-[#100f11] p-2',
  };
  return (
    <button
      onClick={onZoom}
      className={cx('group relative block w-full overflow-hidden text-left', shell[frame])}
      title={photo ? 'Phóng to ảnh hiện vật' : 'Phóng to ký hoạ'}
    >
      {photo ? (
        <span className={cx('block w-full', photo.ratio === 'portrait' ? 'aspect-[3/4]' : 'aspect-square')}>
          <img
            src={photo.src}
            alt={photo.alt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </span>
      ) : (
        <ExhibitArt kind={clue.art} />
      )}
      <span className="pointer-events-none absolute bottom-1 right-1 border border-soot/40 bg-ink/85 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-bone/85 opacity-0 transition-opacity group-hover:opacity-100">
        phóng to
      </span>
    </button>
  );
}

/** Một dòng dữ liệu kiểu mục lục hồ sơ */
function Field({ k, v, mono }: { k: string; v: string; mono?: boolean }) {
  return (
    <div className="min-w-0">
      <dt className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-soot/50">{k}</dt>
      <dd className={cx('mt-0.5 break-words text-[12px] leading-snug text-soot/85', mono && 'font-mono text-[11px] tracking-[0.04em]')}>
        {v}
      </dd>
    </div>
  );
}

export function ExhibitBody({ clue, form, photo, where, person, onZoom }: ExhibitBodyProps) {
  const lines = paras(clue.detail);
  const tags = clue.tags ?? [];

  /* ── 1. HÌNH ẢNH — ảnh in dán trên tờ hồ sơ, chú thích ngay dưới ảnh ── */
  if (form === 'hinh-anh') {
    return (
      <div className="mt-4">
        <div className="relative mx-auto max-w-[340px] rotate-[-0.5deg] bg-[#f4efe4] p-2.5 pb-7 shadow-[0_12px_26px_-18px_rgba(0,0,0,.9)]">
          <Observ clue={clue} photo={photo} onZoom={onZoom} frame="print" />
          <p className="mt-2 px-0.5 font-serif text-[11.5px] italic leading-snug text-soot/70">
            {photo?.caption ?? `${clue.code} · ${where}`}
          </p>
          {/* băng dính ở hai góc — chỉ là vật liệu trình bày, không phải nội dung */}
          <span className="absolute -left-2 -top-2 h-3 w-8 rotate-[-32deg] bg-brass/25" aria-hidden />
          <span className="absolute -right-2 -top-2 h-3 w-8 rotate-[32deg] bg-brass/25" aria-hidden />
        </div>
        <p className="mt-3 t-doc text-[14.5px] leading-[1.78]">{lines[0]}</p>
        {lines.length > 1 && (
          <div className="mt-2 columns-1 gap-5 sm:columns-2">
            {lines.slice(1).map((t, i) => (
              <p key={i} className="mb-2 break-inside-avoid font-serif text-[13.5px] leading-[1.75] text-soot/85">
                {t}
              </p>
            ))}
          </div>
        )}
        <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1.5 border-t border-soot/20 pt-2.5">
          <Field k="Nguồn" v={clue.origin ?? where} />
          <Field k="Nơi thu thập" v={where} />
          <Field k="Thời điểm" v={clue.timeRef ?? '—'} mono />
          <Field k="Loại" v={formLabel(form)} mono />
        </dl>
      </div>
    );
  }

  /* ── 2. GIẤY TỜ — trang văn bản: trích yếu, thân bài đúng độ đo, lề ghi chú ── */
  if (form === 'giay-to') {
    return (
      <div className="mt-4 grid gap-4 sm:grid-cols-[minmax(0,1fr)_168px]">
        <div className="min-w-0">
          <div className="border-b-2 border-soot/40 pb-1.5">
            <div className="font-mono text-[9px] uppercase tracking-[0.28em] text-soot/55">Trích yếu văn bản</div>
            <p className="mt-1 font-serif text-[14.5px] italic leading-snug text-soot/85">{clue.summary}</p>
          </div>
          <div className="mt-3 max-w-[62ch]">
            {lines.map((t, i) => (
              <p
                key={i}
                className={cx(
                  'font-serif text-[14.5px] leading-[1.85] text-soot/90',
                  i === 0 ? 'first-letter:float-left first-letter:mr-1.5 first-letter:font-serif first-letter:text-[38px] first-letter:leading-[0.9] first-letter:text-soot/75' : 'mt-2.5 indent-6',
                )}
              >
                {t}
              </p>
            ))}
          </div>
          {photo && (
            <div className="mt-4 border-t border-dashed border-soot/35 pt-2">
              <Observ clue={clue} photo={photo} onZoom={onZoom} frame="slab" />
              <p className="mt-1 font-mono text-[8.5px] uppercase tracking-[0.14em] text-soot/50">ảnh chụp văn bản gốc</p>
            </div>
          )}
          {!photo && (
            <div className="mt-4 flex items-center justify-between border-t border-dashed border-soot/35 pt-1.5 font-mono text-[8.5px] uppercase tracking-[0.14em] text-soot/45">
              <span>văn bản đọc trực tiếp trên phiếu · chưa có ảnh gốc</span>
              <span>{clue.code}</span>
            </div>
          )}
        </div>
        <aside className="min-w-0 border-l border-soot/25 pl-3">
          <div className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-soot/50">Lề hồ sơ</div>
          <dl className="mt-1.5 space-y-2 leading-snug">
            <Field k="Nguồn" v={clue.origin ?? where} />
            <Field k="Nơi" v={where} />
            <Field k="Mốc" v={clue.timeRef ?? '—'} mono />
          </dl>
          {tags.length > 0 && (
            <ul className="mt-2.5 flex flex-wrap gap-1">
              {tags.map((t) => (
                <li key={t} className="border border-soot/30 px-1 py-0.5 font-mono text-[8px] uppercase tracking-[0.08em] text-soot/60">
                  {tagLabel(t)}
                </li>
              ))}
            </ul>
          )}
        </aside>
      </div>
    );
  }

  /* ── 3. LỜI KHAI — bản ghi theo lượt, có số dòng bên lề ── */
  if (form === 'loi-khai') {
    return (
      <div className="mt-4">
        <div className="flex items-center justify-between border-y border-soot/30 py-1">
          <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-blood/70">Bản ghi lời khai</span>
          <span className="font-mono text-[9px] tracking-[0.14em] text-soot/50">{clue.timeRef ?? clue.code}</span>
        </div>
        <div className="mt-2.5">
          {lines.map((t, i) => (
            <div key={i} className="flex gap-2.5">
              <span className="w-5 shrink-0 pt-1 text-right font-mono text-[9px] text-soot/35">{String(i + 1).padStart(2, '0')}</span>
              <p
                className={cx(
                  'min-w-0 flex-1 font-serif text-[14.5px] leading-[1.8] text-soot/90',
                  i === 0 ? '' : 'mt-2 border-l border-soot/20 pl-2.5',
                )}
              >
                {t}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-3 flex gap-3 border-t border-soot/25 pt-2.5">
          {photo && (
            <div className="hidden w-[92px] shrink-0 sm:block">
              <Observ clue={clue} photo={photo} onZoom={onZoom} frame="quote" />
            </div>
          )}
          <dl className="grid min-w-0 flex-1 grid-cols-2 gap-x-4 gap-y-1.5">
            <Field k="Người khai" v={person ?? 'chưa xác định'} />
            <Field k="Ghi tại" v={where} />
            <Field k="Mã bản ghi" v={clue.code} mono />
          </dl>
        </div>
      </div>
    );
  }

  /* ── 4. PHÁP Y — biên bản giám định: dòng kẻ, ô chỉ tiêu, kết luận tách riêng ── */
  if (form === 'phap-y') {
    const ketLuan = lines.find((t) => /^kết luận/i.test(t));
    const body = lines.filter((t) => t !== ketLuan);
    return (
      <div className="mt-4">
        <div className="flex items-baseline justify-between border-b-2 border-soot/45 pb-1">
          <span className="font-mono text-[9px] uppercase tracking-[0.26em] text-soot/60">Biên bản giám định</span>
          <span className="font-mono text-[9px] tracking-[0.14em] text-soot/50">{clue.code}</span>
        </div>
        <div className="mt-2 grid gap-3 sm:grid-cols-[128px_minmax(0,1fr)] lg:grid-cols-[150px_minmax(0,1fr)]">
          <div>
            {photo ? (
              <>
                <Observ clue={clue} photo={photo} onZoom={onZoom} frame="specimen" />
                <p className="mt-1 text-center font-mono text-[8px] uppercase tracking-[0.14em] text-soot/45">mẫu niêm phong</p>
              </>
            ) : (
              <div className="border border-dashed border-soot/35 p-2 text-center">
                <div className="font-mono text-[8px] uppercase tracking-[0.14em] text-soot/45">mẫu</div>
                <div className="mt-1 font-mono text-[11px] tracking-[0.08em] text-soot/70">{clue.code}</div>
              </div>
            )}
          </div>
          <div className="min-w-0">
            <dl className="divide-y divide-soot/20 border-y border-soot/25">
              <div className="flex gap-2 py-1">
                <dt className="w-[74px] shrink-0 font-mono text-[8.5px] uppercase tracking-[0.14em] text-soot/50">Đối tượng</dt>
                <dd className="min-w-0 flex-1 text-[12px] leading-snug text-soot/85">{clue.summary}</dd>
              </div>
              <div className="flex gap-2 py-1">
                <dt className="w-[74px] shrink-0 font-mono text-[8.5px] uppercase tracking-[0.14em] text-soot/50">Nơi gửi</dt>
                <dd className="min-w-0 flex-1 text-[12px] leading-snug text-soot/85">{where}</dd>
              </div>
              <div className="flex gap-2 py-1">
                <dt className="w-[74px] shrink-0 font-mono text-[8.5px] uppercase tracking-[0.14em] text-soot/50">Mốc</dt>
                <dd className="min-w-0 flex-1 font-mono text-[11px] leading-snug text-soot/85">{clue.timeRef ?? '—'}</dd>
              </div>
            </dl>
            <div className="mt-2 space-y-2">
              {body.map((t, i) => (
                <p key={i} className="font-serif text-[14px] leading-[1.8] text-soot/90">
                  {t}
                </p>
              ))}
            </div>
          </div>
        </div>
        {ketLuan && (
          <div className="mt-3 border border-soot/40 bg-soot/[0.05] p-2.5">
            <div className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-blood/70">Kết luận giám định</div>
            <p className="mt-1 font-serif text-[14.5px] leading-[1.8] text-soot/95">{ketLuan.replace(/^kết luận\s*[:：]?\s*/i, '')}</p>
          </div>
        )}
      </div>
    );
  }

  /* ── 5. KỸ THUẬT SỐ — khung thiết bị: đầu tệp, thân mono, không bịa hash ── */
  if (form === 'ky-thuat-so') {
    return (
      <div className="mt-4">
        <div className="border border-soot/40 bg-[#0b0c0f]">
          <div className="flex items-center justify-between border-b border-soot/30 px-2.5 py-1.5">
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#9fb0a2]">dữ liệu số</span>
            <span className="font-mono text-[9px] tracking-[0.14em] text-bone/45">{clue.code}</span>
          </div>
          <div className="grid gap-2 px-2.5 py-2 sm:grid-cols-[150px_minmax(0,1fr)]">
            <Observ clue={clue} photo={photo} onZoom={onZoom} frame="scan" />
            <div className="min-w-0">
              <div className="space-y-1.5">
                {lines.map((t, i) => (
                  <p key={i} className="font-mono text-[11.5px] leading-[1.85] text-bone/80">
                    <span className="mr-1.5 text-bone/25">{String(i + 1).padStart(2, '0')}</span>
                    {t}
                  </p>
                ))}
              </div>
              <dl className="mt-2 flex flex-wrap gap-x-4 gap-y-1 border-t border-soot/30 pt-1.5">
                <div className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-bone/40">
                  nguồn <span className="text-bone/70">{clue.origin ?? where}</span>
                </div>
                <div className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-bone/40">
                  mốc <span className="text-bone/70">{clue.timeRef ?? '—'}</span>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── 6. VẬT THỂ — ô trưng bày: vật đặt giữa nền tối, đặc điểm liệt kê ── */
  return (
    <div className="mt-4 grid gap-4 sm:grid-cols-[minmax(0,232px)_minmax(0,1fr)] lg:grid-cols-[minmax(0,288px)_minmax(0,1fr)]">
      <div>
        <div className="relative">
          <Observ clue={clue} photo={photo} onZoom={onZoom} frame="plate" />
          <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_70%_at_50%_0%,rgba(240,229,205,0.14),transparent_70%)]" aria-hidden />
        </div>
        <dl className="mt-1.5 space-y-1">
          <Field k="Nơi thu thập" v={where} />
          <Field k="Mốc" v={clue.timeRef ?? '—'} mono />
        </dl>
      </div>
      <div className="min-w-0">
        <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-blood/70">Đặc điểm ghi nhận</div>
        <ul className="mt-1.5 space-y-2">
          {lines.map((t, i) => (
            <li key={i} className="flex gap-2">
              <span className="mt-[7px] h-1 w-1 shrink-0 bg-blood/60" aria-hidden />
              <p className="min-w-0 flex-1 font-serif text-[14.5px] leading-[1.8] text-soot/90">{t}</p>
            </li>
          ))}
        </ul>
        {tags.length > 0 && (
          <div className="mt-3 border-t border-soot/25 pt-1.5">
            <div className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-soot/50">Dấu vết liên quan</div>
            <ul className="mt-1 flex flex-wrap gap-1">
              {tags.map((t) => (
                <li key={t} className="border border-soot/30 px-1.5 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.08em] text-soot/65">
                  {tagLabel(t)}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

/** Nhãn loại chứng cứ — dùng chung cho danh mục và phiếu */
export const FORM_GLYPH: Record<ClueForm, string> = {
  'vat-the': '◆',
  'giay-to': '▤',
  'hinh-anh': '▣',
  'loi-khai': '❝',
  'ky-thuat-so': '⌗',
  'phap-y': '✚',
};

export function formLabel(f: ClueForm) {
  return formName(f);
}
