# GIAI ĐOẠN D — Độ sâu câu chuyện · Bảng ghim · Dòng thời gian

Hồ sơ HS-001 · *Người biến mất ở ngõ 17* · Hà Nội, 11/2025

## 1. Độ sâu nhân vật (mới)

`src/data/case001/psychology.ts` — mỗi nghi phạm có sáu lớp tâm lý, viết ở dạng
**giải thích vì sao họ nói dối**, không tiết lộ lời giải:

| trường | nội dung |
| --- | --- |
| `fear` | nỗi sợ chi phối hành vi |
| `protects` | người/điều họ thật sự muốn che |
| `moralChoice` | lựa chọn đạo đức khó nhất họ đã từng phải chọn |
| `misremembers` | chỗ ký ức bị bóp méo (nhớ sai, không phải nói dối) |
| `view2013` | họ nhìn đêm 17/11/2013 thế nào — bốn cách nhìn khác nhau |
| `voice` | nhịp nói, cách né, dấu hiệu khi chạm đúng chỗ |

Dữ liệu này hiển thị trong hồ sơ nhân vật dưới khối **“Chân dung tâm lý”**
(`CaseRoom.tsx → PeopleTab`), ảnh chân dung lớn + nút *Vào phòng thẩm vấn*.

## 2. 12 chủ đề thẩm vấn mới (tổng 52 chủ đề)

Mỗi nhân vật +2 chủ đề, chỉ mở khi đã chạm đúng cờ (không có nhánh rỗng):

| nhân vật | chủ đề mới | mở bởi cờ |
| --- | --- | --- |
| Nguyệt | `n8` Hai cuộc gọi nhỡ · `n9` Nếu em nói sớm hơn | `nguyet-nho-thuoc`, `nguyet-ke-hanh` |
| Hiếu | `h8` Mười một lần · `h9` Thứ tôi không xoá được | `hieu-giu-bang`, `hieu-xoa-file` |
| Mơ | `m9` Bà từng dạy học thật không? · `m10` Tách trà thứ hai | `mo-ke-chuyen`, `mo-nhan-tra` |
| Vinh | `v7` Người đàn bà cho anh vay 300 triệu · `v8` Cái giá của một căn nhà chết | `vinh-ke-truong-son`, `vinh-doc-bai` |
| Bảo | `b7` Anh đã đọc tờ giấy đó chưa? · `b8` Vì sao anh vẫn ở đây? | `bao-ke-luong-tam`, `bao-khai-truong-son` |
| Cúc | `c7` Bàn cờ một mình · `c8` Điều bác chưa kể ai | `cuc-ke-bac-cua`, `cuc-thay-hieu` |

Nguyên tắc khi viết: không nhắc lại thông tin cũ bằng câu khác; mỗi chủ đề phải
đổi *thái độ* hoặc *mức hé lộ*, có khoảng lặng, có chi tiết đời thường, và phản
ứng riêng khi đặt vật chứng lên bàn. Không thêm dữ kiện nào phá 66 vật chứng /
13 mốc thời gian / 19 lời khai.

## 3. Bảng ghim — “bảng bần” thật hơn

- Mặt bảng: vệt ấm của đèn bàn + vignette + lưới mờ, thay cho nền phẳng.
- Thẻ vật chứng giờ là **mẩu giấy hồ sơ** (giấy ngà, chữ mực, đinh ghim màu theo
  dạng vật chứng), thẻ đang chọn chuyển sang tông burgundy.
- Dây nối hợp lệ: nét ấm + đinh ở hai đầu + điểm giữa, có bóng mờ dưới dây để
  tạo độ nổi; dây chưa hợp lệ vẫn là nét đứt xám.
- Thẻ xuất hiện bằng `pinIn` (xoay nhẹ như vừa ghim lên), khi kéo nâng nhẹ và
  đổ bóng theo con trỏ — kéo thả vẫn dùng pointer events nên chạm được trên mobile.

## 4. Dòng thời gian

- Sợi dây thời gian dọc chạy suốt danh sách, nằm ở rãnh trái thay vì sau thẻ.
- Ba loại mốc phân biệt bằng màu nhãn: **xác thực** (brass), **lời khai**
  (olive), **suy luận** (ash); mốc sai chỗ sau khi chấm vẫn dùng tông ember để
  tách khỏi ba loại trên.
- Mỗi mốc vào bằng `slideIn` riêng, không dùng animation của trang.

## 5. Chuyển động & nền

- Đổi màn hình: `fadeIn` trên `<main>` (đánh khoá theo tên màn) + cuộn về đầu.
- **Sửa lỗi thật:** khung nội dung tab từng dùng `animate-fadeUp` (có
  `transform`) — transform tạo containing block khiến mọi `Modal` (position:
  fixed) bị cuộn theo trang, nút đóng trôi lên khỏi màn hình. Đổi sang fade
  thuần. Đây là lỗi có từ trước, chỉ lộ ra khi trang đã cuộn xuống.
- Vignette toàn cục bật ở vỏ ứng dụng; hạt phim và vignette đều
  `pointer-events: none`, tôn trọng `prefers-reduced-motion`.
- Bỏ `hover:shadow-glow` còn sót trong CSS (đã gỡ shadow “glow” khi đổi bảng
  màu) — trước đó **build production đang fail**.

## 6. Kết quả kiểm thử (chạy lại toàn bộ sau thay đổi)

| bài | kết quả |
| --- | --- |
| `logic-audit.mjs` | AUDIT PASS (0 lỗi) |
| `golden.mjs` | 66/66 vật chứng · điểm 99 · ending `end-huyen-thoai` · ERRORS none |
| `interro-full.mjs` | 6 nhân vật · **104 lượt chủ đề** · 34 đối chất · nhánh rỗng **0** |
| `persist.mjs` | PASS 28 / FAIL 0 |
| `summary.mjs` | PASS 58 / FAIL 0 |
| `fresh.mjs` | 10/10 mục, không lỗi runtime |
| `smoke.mjs` / `mobile.mjs` / `polish.mjs` | ERRORS none · 0 tràn ngang |
| `play.mjs` | score 25 · `end-ngoai-cuoc` (đường chơi không đáp án) |
| `tsc -b --force` | sạch |
| `npm run build` | ✓ 714.64 kB (gzip 208.35) |
| `npm run lint` | 0 error · 33 warning |

Sửa test cho khớp UX mới (không nới lỏng khẳng định):
`persist.mjs` — vào hồ sơ qua `[data-open-case]`; kịch bản localStorage bị chặn
giờ kiểm tra *bàn điều tra mở được → hồ sơ mở được → có tab*, mạnh hơn kiểm tra cũ.
`summary.mjs` — màn tổng kết đi thẳng từ bàn điều tra (`[data-review-ending]`),
không đi qua hồ sơ. `interro-full/shots/interro` — bỏ bước bấm “Tiếp tục điều tra”
không còn tồn tại.

## 7. Còn lại của giai đoạn E

Đã xong: landing, bàn điều tra, khung không gian hồ sơ, danh sách + hồ sơ nhân
vật, hiện trường, bảng ghim, dòng thời gian, hướng dẫn, thẩm vấn (khối chân dung).
Chưa làm lại bề mặt: danh sách vật chứng, tab tài liệu, phân tích, kết luận,
màn tổng kết/PNG, nhật ký — hiện dùng chung bảng màu và kiểu chữ mới nhưng vẫn
giữ bố cục cũ.
