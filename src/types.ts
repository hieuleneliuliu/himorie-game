// ─────────────────────────────────────────────────────────────
// HIMORIE: HỒ SƠ MẬT — Kiểu dữ liệu lõi
// Toàn bộ nội dung vụ án được mô tả bằng dữ liệu, không hard-code
// trong component → thêm Hồ sơ 002..005 chỉ cần thêm file dữ liệu.
// ─────────────────────────────────────────────────────────────

export type ClueTag = 'that' | 'nhieu' | 'ket-hop';

export type ClueCategory = 'hien-truong' | 'tai-lieu' | 'phap-y' | 'loi-khai' | 'so-hoa';

/** Nhóm chứng cứ dùng cho bộ lọc trên bảng ghim */
export type ClueForm = 'vat-the' | 'giay-to' | 'hinh-anh' | 'loi-khai' | 'ky-thuat-so' | 'phap-y';

export interface Clue {
  id: string;
  code: string; // Mã vật chứng, ví dụ "VC-04/01"
  name: string;
  category: ClueCategory;
  summary: string; // 1 dòng hiển thị trên bảng ghim
  detail: string; // Mô tả đầy đủ khi phóng to
  significance: ClueTag;
  /** Manh mối chỉ xuất hiện sau khi thoả điều kiện (ẩn) */
  hidden?: boolean;
  unlockHint?: string;
  /** Ảnh phóng to: id của hình minh hoạ SVG */
  art?: string;
  tags?: string[];
  /** Hồi điều tra (1–4) — dùng cho bộ lọc bảng ghim */
  chapter?: number;
  /** Nhóm chứng cứ — dùng cho bộ lọc bảng ghim */
  form?: ClueForm;
  /** Nhân vật liên quan — dùng cho bộ lọc bảng ghim */
  people?: string[];
  /** Nguồn gốc vật chứng (ai/ở đâu/vật gì) */
  origin?: string;
  /** Mốc thời gian vật chứng gắn với */
  timeRef?: string;
  /** Các vật chứng khác có thể ghép với vật chứng này */
  links?: string[];
  /** Giả thuyết mà vật chứng này hỗ trợ */
  supports?: string[];
  /** Giả thuyết mà vật chứng này bác bỏ */
  refutes?: string[];
}

export interface Hotspot {
  clueId: string;
  /** Toạ độ phần trăm trên khung hiện trường */
  x: number;
  y: number;
  label: string;
  /** Bán kính vùng nhấp, % */
  r?: number;
  /**
   * Quan sát lại cùng một vị trí sau khi đã có thêm căn cứ.
   * Mục đầu tiên thoả điều kiện sẽ được hiển thị — cho phép chi tiết cũ
   * "đổi nghĩa" khi hồ sơ đã dày lên.
   */
  reread?: { needs?: { clues?: string[]; flags?: string[] }; note: string }[];
}

export interface Scene {
  id: string;
  name: string;
  subtitle: string;
  brief: string;
  art: 'room' | 'yard' | 'studio' | 'neighbor';
  /** Điều kiện để mở hiện trường */
  unlock?: { clueIds?: string[]; flags?: string[]; hint: string };
  hotspots: Hotspot[];
}

/** Một mục trong hồ sơ nhân vật, chỉ mở khi đã chạm tới căn cứ tương ứng */
export interface DossierEntry {
  text: string;
  needs?: { clues?: string[]; flags?: string[] };
}

export interface Suspect {
  id: string;
  name: string;
  alias?: string;
  age: number;
  job: string;
  role: string;
  portrait: string; // khoá minh hoạ SVG
  appearance: string;
  personality: string;
  past: string;
  relations: { with: string; text: string }[];
  motive: string;
  secret: string;
  initialStatement: string;
  anomalies: string[];
  hiding: string;
  accent: string;
  /**
   * Hồ sơ nhân vật mở dần: điều thực sự biết · điều hiểu nhầm · điều cố tình che giấu.
   * Không hiển thị hết ngay từ đầu — mỗi mục có điều kiện riêng.
   */
  dossier?: {
    knows: DossierEntry[];
    misbelieves: DossierEntry[];
    conceals: DossierEntry[];
  };
  /** Chân dung tâm lý — không chứa lời giải, chỉ giải thích vì sao họ nói dối */
  psyche?: {
    fear: string;
    protects: string;
    moralChoice: string;
    misremembers: string;
    view2013: string;
    voice: string;
  };
}

export interface Victim {
  name: string;
  age: number;
  job: string;
  status: string;
  portrait: string;
  summary: string;
  bio: string[];
  lastSeen: string;
  habits: string[];
}

export interface DocBlock {
  type: 'h' | 'p' | 'q' | 'list' | 'sign' | 'note';
  text?: string;
  items?: string[];
}

export interface Document {
  id: string;
  title: string;
  meta: string;
  kind: 'bien-ban' | 'bao' | 'so-sach' | 'tin-nhan' | 'hop-dong' | 'nhat-ky';
  blocks: DocBlock[];
  unlock?: { clueIds?: string[]; flag?: string; hint?: string };
}

// ── Hội thoại / thẩm vấn ─────────────────────────────────────

export interface Line {
  who: 'suspect' | 'player' | 'narrator';
  text: string;
}

export interface TopicBranch {
  /** Nhánh chỉ hiện khi thoả điều kiện này (kiểm tra tại thời điểm hỏi) */
  requires?: { clueIds?: string[]; flags?: string[] };
  lines: Line[];
  grantsFlag?: string;
  grantsClue?: string;
}

export interface Topic {
  id: string;
  label: string;
  /** Điều kiện mở khoá chủ đề */
  requires?: { clueIds?: string[]; flags?: string[] };
  lockedNote?: string;
  lines: Line[];
  /**
   * Nhánh hội thoại: sau phần `lines` chung, nhánh đầu tiên thoả điều kiện
   * sẽ được nói tiếp — cho phép cùng một chủ đề nhưng khác lời đáp tuỳ
   * vào thứ tự người chơi đã đi.
   */
  branches?: TopicBranch[];
  /** Cờ được bật sau khi hỏi xong */
  grantsFlag?: string;
  /** Manh mối (lời khai) được ghi vào hồ sơ */
  grantsClue?: string;
}

export interface PresentResponse {
  clueId: string;
  lines: Line[];
  grantsFlag?: string;
  grantsClue?: string;
  /** Đánh dấu đây là đòn bẻ gãy lời khai */
  breakthrough?: boolean;
}

export interface Interrogation {
  suspectId: string;
  intro: string;
  topics: Topic[];
  presents: PresentResponse[];
  /** Câu nói khi người chơi đưa vật chứng không liên quan */
  filler: string[];
  /** Câu nói thay thế khi nhân vật đã mất kiên nhẫn (thái độ thấp) */
  fillerCold?: string[];
  /** Câu nói thay thế khi nhân vật đã tin bạn (thái độ cao) */
  fillerWarm?: string[];
  /**
   * Câu nói khi người chơi hỏi lại một chủ đề đã hỏi mà chưa có gì mới.
   * Giữ giọng riêng của từng nhân vật thay vì lặp lại nguyên văn lời khai cũ.
   */
  repeats?: string[];
  /** Câu chốt khi đã bẻ gãy toàn bộ */
  outro?: string;
}

// ── Timeline ─────────────────────────────────────────────────

export interface TimelineEvent {
  id: string;
  time: string; // "22:51"
  order: number; // thứ tự đúng
  title: string;
  text: string;
  truth: 'xac-thuc' | 'loi-khai' | 'suy-luan';
  by?: string;
  /**
   * Vì sao mốc này chỉ có thể nằm ở một chỗ — viết dưới dạng ràng buộc
   * logic, KHÔNG nêu số thứ tự. Dùng làm phản hồi khi người chơi xếp sai.
   */
  why?: string;
}

// ── Bảng ghim chứng cứ ───────────────────────────────────────

export interface Connection {
  a: string;
  b: string;
  label: string;
  insight: string;
  grantsFlag?: string;
}

export interface Contradiction {
  id: string;
  a: { who: string; text: string };
  b: { who: string; text: string };
  explain: string;
  /** Vì sao mâu thuẫn này quan trọng — chỉ hiện sau khi người chơi đã tự đối chiếu đúng. */
  why?: string;
  /** Mâu thuẫn trụ cột của vụ án (dùng cho phần tổng kết cuối). */
  key?: boolean;
}

// ── Kết luận ─────────────────────────────────────────────────

export interface QuestionOption {
  id: string;
  text: string;
}

export interface Question {
  id: string;
  prompt: string;
  hint?: string;
  kind: 'single' | 'multi';
  options: QuestionOption[];
  correct: string[];
  weight: number;
  explain: string;
}

export interface Ending {
  id: string;
  min: number; // ngưỡng % tối thiểu
  title: string;
  rank: string;
  text: string;
  tone: 'good' | 'mid' | 'bad' | 'perfect';
  /** Các nhịp kết của riêng kết thúc này — hiển thị như một đoạn biên bản cuối */
  beats?: string[];
  /** Câu thoại cuối cùng của hồ sơ */
  quote?: { who: string; text: string };
  /** Hậu quả của việc sự thật được phơi bày (hoặc bị chôn lại) — theo từng nhân vật */
  aftermath?: { who: string; text: string }[];
}

/** Một chặng trong chuỗi suy luận đầy đủ (8 chặng) hiển thị ở phần kết */
export interface DeductionStep {
  id: string;
  phase: 'manh-moi' | 'phat-hien' | 'lien-ket' | 'mau-thuan' | 'gia-thuyet' | 'bac-bo' | 'quyet-dinh' | 'ket-luan';
  title: string;
  body: string;
  evidence: string[];
  /** Những giả thuyết bị loại ở chặng này kèm lý do dựa trên vật chứng */
  ruledOut?: { what: string; because: string }[];
}

/** Một mắt xích trong chuỗi suy luận được giảng lại ở phần kết */
export interface ReasoningStep {
  id: string;
  /** Câu hỏi kết luận mà bước này chống lưng */
  questionId?: string;
  claim: string;
  because: string;
  /** Mã vật chứng chống lưng — bấm được để mở chi tiết */
  evidence: string[];
}

export interface CaseData {
  id: string;
  number: string;
  code: string;
  title: string;
  subtitle: string;
  status: 'mo' | 'sap-mo';
  year: string;
  location: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
  estMinutes: number;
  teaser: string;
  mechanic: string;
  victim: Victim;
  suspects: Suspect[];
  scenes: Scene[];
  clues: Clue[];
  documents: Document[];
  interrogations: Interrogation[];
  timeline: TimelineEvent[];
  connections: Connection[];
  contradictions: Contradiction[];
  questions: Question[];
  keyEvidence: string[]; // 6 vật chứng then chốt
  solution: { type: 'h' | 'p'; text: string }[];
  /** Chuỗi suy luận: mỗi bước nối bằng chứng với một kết luận */
  reasoning?: ReasoningStep[];
  /** Chuỗi suy luận đầy đủ 8 chặng, hiển thị ở màn kết thúc */
  deduction?: DeductionStep[];
  deductionPhaseLabel?: Record<string, string>;
  redHerrings: { clueId: string; note: string }[];
  endings: Ending[];
}
