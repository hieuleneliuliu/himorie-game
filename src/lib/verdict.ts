import type { CaseData } from '../types';
import type { CaseProgress } from '../state/game';

export type VerdictTone = 'good' | 'thin' | 'mixed' | 'bad';

export interface Verdict {
  label: string;
  tone: VerdictTone;
  note: string;
}

export interface VerdictResult {
  verdict: Verdict;
  rightCount: number;
  allRight: boolean;
  citedCore: number;
  isRight: (q: CaseData['questions'][number]) => boolean;
}

/**
 * Một nguồn duy nhất cho cách đánh giá kết luận — dùng chung cho màn kết và ảnh tổng kết,
 * để ảnh tổng kết không bao giờ nói khác màn hình.
 */
export function computeVerdict(c: CaseData, p: CaseProgress): VerdictResult {
  const q8 = c.questions.find((q) => q.id === 'q8');
  const citedCore = (p.answers['q8'] ?? []).filter((id) => q8?.correct.includes(id)).length;

  const isRight = (q: CaseData['questions'][number]) => {
    const ans = p.answers[q.id] ?? [];
    if (q.id === 'q8') return ans.filter((a) => q.correct.includes(a)).length >= 3;
    if (q.kind === 'single') return ans.length === 1 && q.correct.includes(ans[0]);
    return q.correct.every((x) => ans.includes(x)) && ans.every((x) => q.correct.includes(x));
  };

  const rightCount = c.questions.filter(isRight).length;
  const allRight = rightCount === c.questions.length;

  const verdict: Verdict = allRight && citedCore >= 4
    ? {
        label: 'KẾT LUẬN HOÀN CHỈNH',
        tone: 'good',
        note: 'Đúng người, đúng động cơ, và mỗi khẳng định đều có vật chứng đỡ lưng. Một hồ sơ như thế này đứng được trước toà.',
      }
    : allRight
      ? {
          label: 'ĐÚNG NGƯỜI — CHỨNG CỨ MỎNG',
          tone: 'thin',
          note: `Bạn kết luận đúng toàn bộ ${c.questions.length} câu, nhưng chỉ dẫn được ${citedCore}/5 vật chứng then chốt. Trước toà, một kết luận đúng mà không chứng minh được thì vẫn bị trả về.`,
        }
      : rightCount >= c.questions.length - 2 && citedCore >= 4
        ? {
            label: 'CHỨNG CỨ VỮNG — SUY LUẬN CÒN LỆCH',
            tone: 'mixed',
            note: `Vật chứng bạn dẫn rất chắc, nhưng ${c.questions.length - rightCount} câu kết luận còn sai. Chứng cứ tốt mà đọc sai thì càng nguy hiểm.`,
          }
        : {
            label: 'HỒ SƠ CHƯA ĐỨNG VỮNG',
            tone: 'bad',
            note: `Chỉ ${rightCount}/${c.questions.length} câu đúng và ${citedCore}/5 vật chứng then chốt. Hồ sơ này sẽ bị trả lại để điều tra tiếp.`,
          };

  return { verdict, rightCount, allRight, citedCore, isRight };
}
