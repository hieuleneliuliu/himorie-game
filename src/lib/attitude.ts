import type { Interrogation } from '../types';
import type { CaseProgress } from '../state/game';

export type AttitudeTier = 'cold' | 'neutral' | 'warm';

export interface Attitude {
  value: number;
  tier: AttitudeTier;
  label: string;
  note: string;
  broke: number;
  totalBreak: number;
  asked: number;
  wasted: number;
}

const TIERS: { max: number; tier: AttitudeTier; label: string; note: string }[] = [
  { max: 30, tier: 'cold', label: 'Đóng', note: 'Người này đã bắt đầu trả lời bằng một từ. Đưa sai vật chứng chỉ làm mọi thứ tệ hơn.' },
  { max: 56, tier: 'neutral', label: 'Dè chừng', note: 'Còn phòng thủ, nhưng vẫn ngồi yên nghe. Đúng vật chứng thì họ sẽ đổi lời.' },
  { max: 80, tier: 'warm', label: 'Cởi mở', note: 'Đã bắt đầu nói những câu không ai hỏi. Đây là lúc đẩy thêm một bước.' },
  { max: 101, tier: 'warm', label: 'Hợp tác', note: 'Gần như đã đứng về phía bạn. Họ sẽ tự nói ra điều bạn chưa kịp hỏi.' },
];

/**
 * Thái độ được TÍNH LẠI từ tiến độ (không lưu vào save) nên luôn khớp với
 * những gì người chơi đã làm, kể cả sau khi tải lại trang hay chơi tiếp.
 *
 * + 16 mỗi đòn bẻ gãy lời khai
 * + 3 mỗi câu hỏi (tối đa 12) — hỏi nhiều thì họ quen mặt
 * + 2 mỗi vật chứng đúng nhưng chưa đủ mạnh (tối đa 8)
 * − 9 mỗi vật chứng đưa ra không liên quan (tối đa 30)
 */
export function attitudeFor(it: Interrogation, p?: CaseProgress): Attitude {
  const sid = it.suspectId;
  if (!p) {
    return { value: 42, tier: 'neutral', label: 'Dè chừng', note: TIERS[1].note, broke: 0, totalBreak: 0, asked: 0, wasted: 0 };
  }
  const known = (clueId: string) => p.presented.includes(`${sid}:${clueId}`);
  const broke = it.presents.filter((r) => r.breakthrough && known(r.clueId)).length;
  const totalBreak = it.presents.filter((r) => r.breakthrough).length;
  const useful = it.presents.filter((r) => known(r.clueId)).length;
  const asked = p.askedTopics.filter((t) => t.startsWith(`${sid}:`)).length;
  const presentedTotal = p.presented.filter((k) => k.startsWith(`${sid}:`)).length;
  const wasted = Math.max(0, presentedTotal - useful);

  let v = 42 + broke * 16 + Math.min(12, asked * 3) + Math.min(8, (useful - broke) * 2) - Math.min(30, wasted * 9);
  v = Math.max(0, Math.min(100, Math.round(v)));
  const tier = TIERS.find((t) => v < t.max) ?? TIERS[TIERS.length - 1];
  return { value: v, tier: tier.tier, label: tier.label, note: tier.note, broke, totalBreak, asked, wasted };
}

/** Chọn câu đáp cho vật chứng không liên quan, theo thái độ hiện tại */
export function pickFiller(it: Interrogation, tier: AttitudeTier, seed: number): string {
  const pool =
    tier === 'cold' && it.fillerCold?.length
      ? it.fillerCold
      : tier === 'warm' && it.fillerWarm?.length
        ? it.fillerWarm
        : it.filler;
  return pool[Math.abs(seed) % pool.length];
}
