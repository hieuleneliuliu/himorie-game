# Phase 4 — Báo cáo: kiểm toán lời thoại & làm mượt trải nghiệm

Ngày: 19/12/2026 · phạm vi: HS-001 “Người biến mất ở ngõ 17”

## 1. Đã sửa trong đợt này

### 1.1 Lượt chơi vàng đạt 66/66

- Nguyên nhân duy nhất còn thiếu vật chứng: hai màn đối chất sau giám định bị đặt **trước**
  vòng giám định, nên `f01`/`f08` chưa tồn tại khi đưa ra. Đã chuyển xuống sau vòng giám định.
- Kết quả: `node test/golden.mjs` → **66/66 vật chứng · 10/10 mâu thuẫn · 12/12 liên hệ ·
  13/13 mốc · 99/100 · `end-huyen-thoai` · 0 lỗi console**.

### 1.2 Số đếm vật chứng suy ra từ dữ liệu, không gõ tay

- Dashboard tính nhóm theo vị từ trên chính dữ liệu: **Tại hiện trường 36 · Giám định 8 ·
  Lời khai 19 · Đánh lạc hướng 3 = 66**, kèm ghi chú rằng 3 chi tiết vừa thu tại hiện trường
  vừa là đánh lạc hướng nên chỉ tính một lần (trước đây cộng chồng thành 69).
- README: bảng “Con số của hồ sơ” sửa lại đúng 39/8/19 + 3 đánh lạc hướng (bản cũ ghi
  37 · 8 · 19 · 2 tài liệu số).

### 1.3 Xoá hết tàn dư cuộc thi

- Bỏ “nộp ảnh cho ban tổ chức qua kênh Discord / ticket”, “người nộp trước tính theo timestamp
  Discord” khỏi màn Tổng kết, trang Giới thiệu, trang Hướng dẫn và phần mô tả sao chép.
- README và `docs/THIET-KE.md` viết lại mục ảnh tổng kết: ảnh để lưu/chia sẻ, không có kênh
  nộp bài, không có ban tổ chức, không có xếp hạng.
- `test/summary.mjs` thay hai bài kiểm tra cũ bằng bài kiểm tra ngược: **không còn** chuỗi
  nộp bài/ban tổ chức trong màn tổng kết.

### 1.4 Thẩm vấn: hết lặp lời, biết khi nào đáng hỏi lại

- Trước: hỏi lại một chủ đề sẽ chèn lại nguyên văn lời khai cũ; sau khi tải lại trang dấu ✓
  biến mất và mọi chủ đề trông như chưa hỏi.
- Nay:
  - `repeats` — mỗi nhân vật có 3 câu nhắc lại **bằng giọng riêng** (Nguyệt gắt, Hiếu lạnh,
    bà Mơ vòng vo, Vinh đếm giờ, Bảo đùn đẩy, bác Cúc nói to vì tai điếc).
  - Nhánh hội thoại chỉ nói **một lần**: nhánh đã nghe được ghi vào save (`branchesShown`).
  - Khi có căn cứ mới mở nhánh khác, nút chủ đề hiện nhãn **“hỏi lại”** (`data-retry`).
  - Dấu ✓ đã hỏi nạp lại từ hồ sơ nên reload vẫn đúng.
- Kiểm chứng (`test/fresh.mjs`): hỏi lại `n1` chỉ thêm **1 dòng** (câu nhắc lại), sau reload
  đúng **1** chủ đề có dấu ✓, **0** chủ đề gợi ý “hỏi lại” khi chưa có căn cứ mới.
- Kiểm chứng nhánh (`v5` của Vinh): trước khi có `f05` → không gợi ý; sau khi có `f05` → hiện
  “hỏi lại”; sau khi nghe nhánh → hết gợi ý; save ghi `branchesShown: ["v5:0"]`.

### 1.5 Dashboard thành bàn giấy điều tra

- Thêm **“Việc còn lại”**: mâu thuẫn chưa đối chiếu, liên hệ chưa nối, tài liệu chưa đọc,
  hiện trường chưa tiếp cận, nhân chứng chưa hỏi câu nào — chỉ số đếm, không gợi ý lời giải.
- Thêm **“Hiện trường”**: từng địa điểm đã tiếp cận hay còn phong toả, đã khám bao nhiêu vị trí,
  đóng dấu “Xong” khi đủ.
- Đổi nhãn “Thẩm vấn” → “Đã gặp” (con số này đếm số người đã gặp, không phải số chủ đề).
- Khối thành tích đổi thành **“Dấu ghi nhận — Trong hồ sơ”**, dùng dấu ✓ thay cúp, bỏ cảm giác
  bảng thành tích.

### 1.6 Chân dung

- Bỏ avatar hoạt hình (mắt tròn, da hồng) — không hợp chất hồ sơ mật.
- Thay bằng **ảnh hồ sơ ngược sáng**: silhouette tối, viền sáng từ đèn bàn, hạt phim, khung ảnh
  giấy với bốn góc canh. Phân biệt bằng phụ kiện: búi tóc + kính (Nguyệt), râu + ve áo (Hiếu),
  khăn trùm đầu + vai còng (bà Mơ), ve áo + kính (Vinh), mũ lưỡi trai (Bảo), mũ phớt + kính
  (bác Cúc), góc ảnh rách (Khải).
- Vẫn là SVG nội tuyến: không tải ảnh ngoài, không tăng bundle, hiện đúng khi xem offline.

## 2. Kết quả kiểm thử sau thay đổi

| Bài | Kết quả |
| --- | --- |
| `logic-audit.mjs` | AUDIT PASS · 0 lỗi |
| `golden.mjs` | 66/66 vật chứng · 99/100 · `end-huyen-thoai` |
| `interro-full.mjs` | 6 nhân vật · 80 lượt chủ đề · 34 lượt đối chất · 0 nhánh rỗng |
| `persist.mjs` | 28/28 (save cũ thiếu `branchesShown` vẫn đọc được) |
| `summary.mjs` | 58/58 |
| `fresh.mjs` | người chơi mới: tab đúng, 1 hiện trường phong toả, hỏi lại đúng 1 dòng, ✓ đúng sau reload |
| `smoke / play / path / polish / mobile / interro` | 0 lỗi runtime · mobile tràn ngang 0 px |
| `tsc -b --force` · `npm run build` · `npm run lint` | sạch · built 696.89 kB (gzip 203.09) · 0 error |

## 3. Việc còn lại của Phase 4–5

- Rà từng hiện trường để chắc mỗi nơi có ít nhất một chi tiết chỉ có nghĩa sau khi biết chuyện
  2013 (hiện đã có 11 vị trí đọc lại / 16 ghi chú).
- Ảnh minh hoạ vật chứng: 66 vật chứng đang dùng khung “chưa số hoá”; cân nhắc vẽ bộ hình
  giấy cho nhóm vật chứng then chốt.
- Rà lại thứ tự tab (Tổng quan · Hiện trường · Nhân vật · Vật chứng · Tài liệu · Bảng ghim ·
  Dòng thời gian · Phân tích · Nhật ký) xem có gộp được “Phân tích”/“Nhật ký”.
