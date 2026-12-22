import type { CaseData } from '../types';
import type { CaseProgress } from '../state/game';
import { sceneUnlocked } from '../state/game';

export interface HintRule {
  when: (p: CaseProgress, c: CaseData) => boolean;
  title: string;
  text: string;
}

/**
 * Gợi ý theo tầng: không bao giờ đưa đáp án, chỉ đưa ra *nơi cần nhìn*.
 * Đây là lý do tồn tại thành tích "Không Cần Gợi Ý".
 */
export const hintRules: HintRule[] = [
  {
    when: (p) => p.clues.length < 10,
    title: 'Bắt đầu từ căn phòng',
    text: 'Hiện trường phòng 04 có 12 vị trí. Đừng chỉ nhìn những thứ được bày ra rõ ràng — gầm giường, ngăn kéo, thùng rác và mặt sau của những thứ treo trên tường thường giữ phần thật.',
  },
  {
    when: (p) => !p.flags.includes('nguyet-thu-nhan'),
    title: 'Một lời khai có thể bị bẻ bằng một khung hình',
    text: 'Em gái của Khải nói cô ấy ở nhà thuốc cả tối. Nhưng có một vật chứng ở bãi trông xe ghi lại giờ chính xác. Hãy đưa nó ra trong phòng thẩm vấn.',
  },
  {
    when: (p) => !p.clues.includes('t_cuc_1'),
    title: 'Người vô hại nhất thường thấy nhiều nhất',
    text: 'Bác Cúc trông xe 31 năm và ngồi ngay cạnh lối xuống hầm. Hãy hỏi bác về đêm 17/11/2013 trước — ký ức cũ sẽ mở ra chuyện mới.',
  },
  {
    when: (p) => !p.flags.includes('bao-chia-khoa'),
    title: 'Ai thật sự giữ chìa khoá?',
    text: 'Ban quản lý khẳng định chỉ mình anh ta giữ chìa dự phòng. Hãy đối chất bằng lời khai của bác Cúc về hai người đi qua sân lúc 02:00.',
  },
  {
    when: (p, c) => {
      const s = c.scenes.find((x) => x.id === 'nhamo');
      return !!s && sceneUnlocked(s, p) && !p.flags.includes('scene:nhamo');
    },
    title: 'Có một căn phòng chưa ai khám',
    text: 'Bạn đã có đủ hai lời khai độc lập để xin lệnh khám phòng 02. Đừng bỏ qua chiếc hộp sắt trong tủ và cuốn sổ bọc nilon trên nóc tủ.',
  },
  {
    when: (p) => !p.clues.includes('f01'),
    title: 'Cuộn băng vẫn còn nói được',
    text: 'Đoạn bị xoá chỉ dài bốn phút. Khi đã có cuộn băng và thiết bị xoá từ trong phòng thu, hãy vào tab Phân tích và tự tay kéo đầu đọc qua vùng từ tính còn sót.',
  },
  {
    when: (p) => p.contradictions.length < 5,
    title: 'Mâu thuẫn nằm ở nơi hai người kể cùng một chuyện',
    text: 'Trong tab Phân tích, hãy ghép những phát biểu nói về *cùng một sự việc*. Lời khai của bà Mơ về giờ giấc và lời khai của Nguyệt về cái khay trà là một cặp như vậy.',
  },
  {
    when: (p) => p.boardLinks.length < 4,
    title: 'Bảng ghim chưa được dùng',
    text: 'Thử nối những vật chứng trả lời được cùng một câu hỏi: ai vào được phòng 04, ai đã ở dưới hầm, ai đã xoá cuộn băng.',
  },
  {
    when: (p) => !p.timelineSubmitted,
    title: 'Thời gian là bằng chứng',
    text: 'Trong tab Dòng thời gian, hãy phân biệt mốc "xác thực" (camera, log thiết bị) với "lời khai". Khoảng trống giữa 23:04 và 02:00 là chỗ cần giải thích.',
  },
  {
    when: (p) => p.clues.length >= 12,
    title: 'Bạn đã có thể trình kết luận',
    text: 'Nhưng hãy chắc chắn: câu hỏi về động cơ mới là câu quyết định. Người giữ Khải không làm điều đó vì tiền — hãy đọc lại trang cuối cuốn sổ theo dõi.',
  },
];

export function nextHint(p: CaseProgress, c: CaseData): { title: string; text: string } {
  return hintRules.find((r) => r.when(p, c)) ?? {
    title: 'Không còn gì để mách',
    text: 'Bạn đã đi qua toàn bộ các tầng của vụ án. Phần còn lại là của bạn: hãy chọn những vật chứng mà nếu thiếu, kết luận của bạn sẽ sụp đổ.',
  };
}
