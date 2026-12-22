import type { CaseData } from '../../types';
import { scenes, clues as sceneClues } from './clues';
import { testimonyClues, interrogations } from './dialogue';
import { victim, suspects } from './suspects';
import { documents } from './documents';
import { applyDepth } from './depth';
import { deduction, DEDUCTION_PHASE_LABEL, connections, contradictions, endings, questions, reasoning, redHerrings, solution, timeline } from './logic';

const depth = applyDepth({
  clues: [...sceneClues, ...testimonyClues],
  scenes,
  suspects,
});

const allClues = depth.clues;

/** Kết quả pháp y / phân tích — mở khoá khi đã có đủ vật chứng gốc */
export interface ForensicTask {
  clueId: string;
  requires: string[];
  tool: 'tape' | 'handwriting' | 'lab' | 'compare' | 'archive';
  title: string;
  brief: string;
}

export const forensics: ForensicTask[] = [
  {
    clueId: 'f01',
    requires: ['r03', 's08'],
    tool: 'tape',
    title: 'Phục hồi âm thanh trên băng bị xoá',
    brief: 'Kéo đầu đọc qua vùng từ tính còn sót và tìm đúng đoạn bị xoá.',
  },
  {
    clueId: 'f02',
    requires: ['r04', 'm07'],
    tool: 'handwriting',
    title: 'Giám định nét chữ mặt sau bức ảnh',
    brief: 'Đặt mẫu chữ cần giám định cạnh hai mẫu so sánh và chọn kết luận.',
  },
  {
    clueId: 'f03',
    requires: ['y03', 'y09', 'y01'],
    tool: 'lab',
    title: 'Đối chiếu mẫu đất & sợi vải',
    brief: 'So khớp thành phần ba mẫu bùn đỏ và sợi vải mắc ở then cửa.',
  },
  {
    clueId: 'f04',
    requires: ['y01', 'y02', 'y08', 'y03'],
    tool: 'archive',
    title: 'Mở hầm Nhà 17A',
    brief: 'Tổng hợp đủ bốn dấu vết quanh nắp hầm để xin lệnh mở và xuống hiện trường.',
  },
  {
    clueId: 'f06',
    requires: ['y10'],
    tool: 'compare',
    title: 'Xử lý khung hình 02:14',
    brief: 'So sánh chiều cao người rời ngõ với chiều cao của các nghi phạm.',
  },
  {
    clueId: 'f07',
    requires: ['r04', 's03'],
    tool: 'compare',
    title: 'Đối chiếu người thứ năm trong ảnh',
    brief: 'Ghép ảnh chân dung năm 2013 với người thứ năm đứng tách nhóm.',
  },
  {
    clueId: 'f08',
    requires: ['r06', 'y07'],
    tool: 'archive',
    title: 'Trích lục hồ sơ phá dỡ 2014',
    brief: 'Đọc lại biên bản nghiệm thu phần ngầm để xác định ai đã biết về cái hầm.',
  },
  {
    clueId: 'f05',
    requires: ['r07', 'r11'],
    tool: 'archive',
    title: 'Kiểm tra hệ thống toà soạn',
    brief: 'Đối chiếu giờ đăng bài với giờ Khải mất liên lạc.',
  },
];

export const case001: CaseData = {
  id: 'ho-so-001',
  number: '001',
  code: 'HS-001/TTHN',
  title: 'Người biến mất ở ngõ 17',
  subtitle: 'Sự thật không biến mất. Nó chỉ chờ người đủ kiên nhẫn tìm ra.',
  status: 'mo',
  year: 'Tháng 11 / 2025',
  location: 'Ngõ 17 phố Tân Hòa, quận Hai Bà Trưng, Hà Nội',
  difficulty: 3,
  estMinutes: 70,
  teaser:
    'Một phóng viên điều tra biến mất. Ba ngày sau, căn phòng của anh ta được tìm thấy khoá trái từ bên trong: một chiếc đồng hồ dừng ở 23:17, một tách trà còn ấm, một cuộn băng không nhãn, và một bức ảnh chụp năm người — trong đó chỉ còn bốn người sống.',
  mechanic: 'Hiện trường tương tác · Thẩm vấn có đối chất · Bảng ghim chứng cứ · Sắp xếp dòng thời gian · Phục hồi băng từ',
  victim,
  suspects: depth.suspects,
  scenes: depth.scenes,
  clues: allClues,
  documents,
  interrogations,
  timeline,
  connections,
  contradictions,
  questions,
  keyEvidence: ['r02', 'm01', 'r06', 'm08', 'y01', 'y08', 'm06', 'f01'],
  solution,
  reasoning,
  deduction,
  deductionPhaseLabel: DEDUCTION_PHASE_LABEL,
  redHerrings,
  endings,
};
