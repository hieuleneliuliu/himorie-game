import type { CaseData, Clue, ClueForm } from '../types';
import { CHAPTERS, FORMS, PEOPLE, clueMeta } from '../data/case001/board';

export interface BoardFacets {
  chapter: number | null;
  place: string | null;
  person: string | null;
  form: ClueForm | null;
}

export const emptyFacets: BoardFacets = { chapter: null, place: null, person: null, form: null };

export interface PlaceFacet {
  id: string;
  name: string;
}

/** Địa điểm của một vật chứng: hiện trường nơi tìm thấy, hoặc phòng giám định / phòng thẩm vấn */
export function placeMap(c: CaseData): Record<string, string> {
  const map: Record<string, string> = {};
  for (const s of c.scenes) for (const h of s.hotspots) map[h.clueId] = s.id;
  for (const cl of c.clues) {
    if (cl.category === 'phap-y' && !map[cl.id]) map[cl.id] = 'giam-dinh';
    if (cl.category === 'loi-khai' && !map[cl.id]) map[cl.id] = 'tham-van';
  }
  return map;
}

export function places(c: CaseData): PlaceFacet[] {
  return [
    ...c.scenes.map((s) => ({ id: s.id, name: s.name.split('—')[0].trim() })),
    { id: 'tham-van', name: 'Phòng thẩm vấn' },
    { id: 'giam-dinh', name: 'Phòng giám định' },
  ];
}

/** Nhân vật suy ra từ khoá `t_<nhân vật>_n` khi không có siêu dữ liệu */
function personFromClueId(id: string): string[] {
  const m = /^t_([a-z]+)_/.exec(id);
  return m ? [m[1]] : [];
}

export function metaOf(cl: Clue) {
  const meta = clueMeta[cl.id];
  const fallbackChapter: 1 | 2 | 3 | 4 =
    cl.id.startsWith('r') ? 1 : cl.id.startsWith('y') ? 2 : cl.id.startsWith('s') ? 3 : cl.id.startsWith('m') ? 4 : 2;
  return {
    chapter: cl.chapter ?? meta?.chapter ?? fallbackChapter,
    form: (cl.form ?? meta?.form ?? (cl.category === 'loi-khai' ? 'loi-khai' : cl.category === 'phap-y' ? 'phap-y' : 'vat-the')) as ClueForm,
    people: cl.people ?? meta?.people ?? personFromClueId(cl.id),
  };
}

export function chapterName(n: number) {
  return CHAPTERS.find((x) => x.id === n)?.name ?? `Hồi ${n}`;
}

export function formName(f: ClueForm | null) {
  return FORMS.find((x) => x.id === f)?.name ?? '—';
}

export function personName(id: string | null) {
  return PEOPLE.find((x) => x.id === id)?.name ?? '—';
}

function norm(s: string) {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');
}

export function filterClues(c: CaseData, list: Clue[], query: string, f: BoardFacets): Clue[] {
  const placesMap = placeMap(c);
  const q = norm(query.trim());
  return list.filter((cl) => {
    const m = metaOf(cl);
    if (f.chapter !== null && m.chapter !== f.chapter) return false;
    if (f.place !== null && placesMap[cl.id] !== f.place) return false;
    if (f.person !== null && !m.people.includes(f.person)) return false;
    if (f.form !== null && m.form !== f.form) return false;
    if (!q) return true;
    const placeName = places(c).find((p) => p.id === placesMap[cl.id])?.name ?? '';
    const hay = [cl.code, cl.name, cl.summary, cl.detail, placeName, formName(m.form), ...m.people.map((p) => personName(p) ?? p)]
      .join(' ')
      .toLowerCase();
    return norm(hay).includes(q);
  });
}

export function countActive(f: BoardFacets) {
  return [f.chapter, f.place, f.person, f.form].filter((x) => x !== null && x !== '').length;
}

export const FACET_LABELS = {
  chapter: 'Mạch hồ sơ',
  place: 'Địa điểm',
  person: 'Nhân vật',
  form: 'Loại chứng cứ',
} as const;

/** Màu chấm theo nhóm chứng cứ — KHÔNG dùng để ám chỉ manh mối thật/giả */
export const FORM_COLOR: Record<string, string> = {
  'vat-the': '#b3352f',
  'giay-to': '#b08d57',
  'hinh-anh': '#7a5c8f',
  'loi-khai': '#3f6b6b',
  'ky-thuat-so': '#8b8d95',
  'phap-y': '#5d7a5a',
};
