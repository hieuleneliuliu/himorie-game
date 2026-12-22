import type { CaseData } from '../types';
import type { CaseProgress } from '../state/game';

// ── Sáu hồi điều tra ─────────────────────────────────────────
// Hồi là để người chơi biết mình đang ở đâu trong câu chuyện, không phải để
// khoá nội dung: mọi hiện trường và chủ đề vẫn mở theo vật chứng như cũ.
// Tên hồi cố tình trung tính — không tiết lộ gì về lời giải.

export interface Act {
  id: string;
  numeral: string;
  name: string;
  /** Câu mô tả ngắn, không spoiler */
  line: string;
  /** Điều kiện đã đi qua hồi này */
  done: (p: CaseProgress, c: CaseData) => boolean;
}

const has = (p: CaseProgress, flag: string) => p.flags.includes(flag);

export const ACTS: Act[] = [
  {
    id: 'tiep-nhan',
    numeral: 'I',
    name: 'Tiếp nhận hồ sơ',
    line: 'Một người mất tích. Một căn phòng khoá trái từ bên trong.',
    done: (p) => p.clues.length >= 10,
  },
  {
    id: 'kham-pha',
    numeral: 'II',
    name: 'Khám phá',
    line: 'Bốn địa điểm, và những người sống quanh đó.',
    done: (p, c) => c.scenes.filter((s) => has(p, `scene:${s.id}`)).length >= 3,
  },
  {
    id: 'nghi-van',
    numeral: 'III',
    name: 'Nghi vấn',
    line: 'Lời khai bắt đầu lệch nhau. Ai đó đang nói dối về giờ giấc.',
    done: (p) => p.contradictions.length >= 3,
  },
  {
    id: 'dao-sau',
    numeral: 'IV',
    name: 'Đào sâu',
    line: 'Mười hai năm trước có một đám cháy, và một người đàn ông bế một đứa trẻ ra sân.',
    done: (p) => has(p, 'nguyet-thay-mo') || has(p, 'cuc-thay-lua') || p.clues.length >= 40,
  },
  {
    id: 'doi-dien',
    numeral: 'V',
    name: 'Đối diện',
    line: 'Người ta bắt đầu nói những câu không thể rút lại.',
    done: (p) => p.clues.length >= 54 || p.presented.length >= 12,
  },
  {
    id: 'su-that',
    numeral: 'VI',
    name: 'Sự thật',
    line: 'Chỉ còn một việc: chứng minh điều bạn đã hiểu.',
    done: (p) => !!p.endingId,
  },
];

/** Hồi hiện tại = hồi cuối cùng chưa hoàn thành. */
export function actFor(p: CaseProgress | undefined, c: CaseData): { index: number; act: Act; done: boolean } {
  if (!p) return { index: 0, act: ACTS[0], done: false };
  const index = ACTS.findIndex((a) => !a.done(p, c));
  const i = index === -1 ? ACTS.length - 1 : index;
  return { index: i, act: ACTS[i], done: index === -1 };
}
