import type { ClueForm } from '../../types';

// ═══════════════════════════════════════════════════════════════
// SIÊU DỮ LIỆU BẢNG GHIM — Hồ sơ 001
// Tách khỏi clues.ts để không phải sửa 60 bản ghi khi thêm bộ lọc.
// `clueMeta` là gợi ý; hàm dựng facet trong lib/boardFacets.ts sẽ
// suy ra địa điểm từ hotspot của hiện trường và lấp phần còn thiếu.
// ═══════════════════════════════════════════════════════════════

export interface ClueMeta {
  /** Mạch hồ sơ: 1 căn phòng · 2 đêm 17/11 · 3 mười hai năm trước · 4 người bưng trà */
  chapter: 1 | 2 | 3 | 4;
  form: ClueForm;
  /** Nhân vật liên quan (id nhân vật, hoặc 'nan-nhan') */
  people: string[];
}

export const CHAPTERS: { id: 1 | 2 | 3 | 4; name: string; note: string }[] = [
  { id: 1, name: 'Căn phòng khoá kín', note: 'Những gì còn lại trong phòng 04.' },
  { id: 2, name: 'Đêm 17 tháng 11', note: 'Đường đi của một người trong đêm.' },
  { id: 3, name: 'Mười hai năm trước', note: 'Vụ cháy Nhà 17A, tháng 11/2013.' },
  { id: 4, name: 'Người bưng trà', note: 'Người ở tầng trệt và cái hầm.' },
];

export const FORMS: { id: ClueForm; name: string }[] = [
  { id: 'vat-the', name: 'Vật thể' },
  { id: 'giay-to', name: 'Giấy tờ' },
  { id: 'hinh-anh', name: 'Hình ảnh' },
  { id: 'loi-khai', name: 'Lời khai' },
  { id: 'ky-thuat-so', name: 'Kỹ thuật số' },
  { id: 'phap-y', name: 'Pháp y' },
];

export const clueMeta: Record<string, ClueMeta> = {
  // ── Phòng 04 ───────────────────────────────────────────────
  r01: { chapter: 1, form: 'vat-the', people: ['khai'] },
  r02: { chapter: 4, form: 'vat-the', people: ['mo', 'khai'] },
  r03: { chapter: 2, form: 'vat-the', people: ['khai', 'hieu'] },
  r04: { chapter: 3, form: 'hinh-anh', people: ['mo', 'hieu', 'khai'] },
  r05: { chapter: 1, form: 'vat-the', people: [] },
  r06: { chapter: 1, form: 'vat-the', people: ['khai', 'bao'] },
  r07: { chapter: 1, form: 'ky-thuat-so', people: ['khai'] },
  r08: { chapter: 3, form: 'giay-to', people: ['khai'] },
  r09: { chapter: 3, form: 'giay-to', people: ['khai'] },
  r10: { chapter: 1, form: 'vat-the', people: ['hieu'] },
  r11: { chapter: 2, form: 'vat-the', people: ['hieu'] },
  r12: { chapter: 2, form: 'vat-the', people: ['khai'] },

  // ── Bãi xe / nền Nhà 17A ───────────────────────────────────
  y01: { chapter: 2, form: 'vat-the', people: ['mo'] },
  y02: { chapter: 2, form: 'vat-the', people: [] },
  y03: { chapter: 2, form: 'vat-the', people: ['mo'] },
  y04: { chapter: 2, form: 'vat-the', people: ['mo', 'hieu'] },
  y05: { chapter: 3, form: 'vat-the', people: ['mo'] },
  y06: { chapter: 3, form: 'vat-the', people: [] },
  y07: { chapter: 2, form: 'vat-the', people: ['bao'] },
  y08: { chapter: 2, form: 'vat-the', people: ['mo', 'khai'] },
  y09: { chapter: 4, form: 'vat-the', people: ['mo'] },
  y10: { chapter: 2, form: 'hinh-anh', people: ['nguyet', 'khai'] },

  // ── Phòng thu Hạc Vàng ─────────────────────────────────────
  s01: { chapter: 3, form: 'ky-thuat-so', people: ['hieu'] },
  s02: { chapter: 2, form: 'vat-the', people: ['hieu'] },
  s03: { chapter: 3, form: 'giay-to', people: ['vinh', 'hieu'] },
  s04: { chapter: 3, form: 'giay-to', people: ['hieu'] },
  s05: { chapter: 3, form: 'giay-to', people: ['hieu'] },
  s06: { chapter: 2, form: 'vat-the', people: ['hieu'] },
  s07: { chapter: 3, form: 'ky-thuat-so', people: ['vinh', 'hieu'] },
  s08: { chapter: 2, form: 'vat-the', people: ['hieu'] },
  s09: { chapter: 3, form: 'hinh-anh', people: ['hieu', 'khai'] },

  // ── Phòng 02 / bà Mơ ───────────────────────────────────────
  m01: { chapter: 4, form: 'vat-the', people: ['mo', 'nguyet'] },
  m02: { chapter: 3, form: 'vat-the', people: ['mo'] },
  m03: { chapter: 4, form: 'giay-to', people: ['mo'] },
  m04: { chapter: 3, form: 'giay-to', people: ['mo', 'vinh'] },
  m06: { chapter: 3, form: 'hinh-anh', people: ['mo'] },
  m07: { chapter: 4, form: 'giay-to', people: ['mo', 'khai'] },
  m08: { chapter: 4, form: 'vat-the', people: ['mo', 'bao'] },
  m09: { chapter: 4, form: 'ky-thuat-so', people: ['mo', 'khai'] },

  // ── Pháp y ─────────────────────────────────────────────────
  f01: { chapter: 2, form: 'phap-y', people: ['hieu', 'vinh', 'khai'] },
  f02: { chapter: 3, form: 'phap-y', people: ['mo'] },
  f03: { chapter: 4, form: 'phap-y', people: ['mo'] },
  f04: { chapter: 4, form: 'phap-y', people: ['mo', 'khai'] },
  f05: { chapter: 3, form: 'ky-thuat-so', people: ['khai'] },
  f06: { chapter: 2, form: 'phap-y', people: ['khai'] },
  f07: { chapter: 3, form: 'hinh-anh', people: ['mo', 'vinh'] },
  f08: { chapter: 3, form: 'phap-y', people: ['bao'] },

  // ── Lời khai ───────────────────────────────────────────────
  t_nguyet_1: { chapter: 2, form: 'loi-khai', people: ['nguyet'] },
  t_nguyet_2: { chapter: 4, form: 'loi-khai', people: ['nguyet', 'mo'] },
  t_hieu_1: { chapter: 3, form: 'loi-khai', people: ['hieu', 'vinh'] },
  t_hieu_2: { chapter: 2, form: 'loi-khai', people: ['hieu'] },
  t_mo_1: { chapter: 4, form: 'loi-khai', people: ['mo'] },
  t_mo_2: { chapter: 3, form: 'loi-khai', people: ['mo'] },
  t_mo_3: { chapter: 4, form: 'loi-khai', people: ['mo', 'khai'] },
  t_vinh_1: { chapter: 3, form: 'loi-khai', people: ['vinh'] },
  t_vinh_2: { chapter: 3, form: 'loi-khai', people: ['vinh'] },
  t_bao_1: { chapter: 3, form: 'loi-khai', people: ['bao'] },
  t_bao_2: { chapter: 4, form: 'loi-khai', people: ['bao', 'mo'] },
  t_cuc_1: { chapter: 2, form: 'loi-khai', people: ['cuc'] },
  t_cuc_2: { chapter: 2, form: 'loi-khai', people: ['cuc', 'hieu'] },

  // ── Lời khai mở rộng (đợt polish) ──────────────────────────
  t_nguyet_3: { chapter: 4, form: 'loi-khai', people: ['nguyet', 'mo'] },
  t_cuc_3: { chapter: 3, form: 'loi-khai', people: ['cuc', 'mo'] },
  t_bao_3: { chapter: 4, form: 'loi-khai', people: ['bao', 'mo'] },
  t_hieu_3: { chapter: 2, form: 'loi-khai', people: ['hieu', 'khai'] },
  t_vinh_3: { chapter: 3, form: 'loi-khai', people: ['vinh', 'khai'] },
  t_mo_4: { chapter: 4, form: 'loi-khai', people: ['mo'] },
};

/** Tên nhân vật dùng cho bộ lọc (gồm cả nạn nhân) */
export const PEOPLE: { id: string; name: string }[] = [
  { id: 'khai', name: 'Nguyễn Minh Khải' },
  { id: 'nguyet', name: 'Nguyễn Minh Nguyệt' },
  { id: 'mo', name: 'Lê Thị Mơ' },
  { id: 'hieu', name: 'Đỗ Trung Hiếu' },
  { id: 'vinh', name: 'Trần Đức Vinh' },
  { id: 'bao', name: 'Lê Quốc Bảo' },
  { id: 'cuc', name: 'Phạm Văn Cúc' },
];
