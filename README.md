# HIMORIE · HỒ SƠ MẬT

> *Mỗi người đều có bí mật. Mỗi bí mật để lại dấu vết.*

Game trinh thám suy luận chạy trên trình duyệt, **chỉ một vụ án duy nhất**:
**HS-001 — Người biến mất ở ngõ 17**. Một phóng viên điều tra mất tích trong căn phòng
khoá trái cửa từ bên trong, mười hai năm sau một vụ cháy đã được kết luận là "sự cố điện".

Không có nút "đoán hung thủ". Muốn kết luận đúng, bạn phải **thu vật chứng → thẩm vấn →
bắt mâu thuẫn → dựng lại dòng thời gian**.

Không có danh sách hồ sơ, không có bảng xếp hạng, không có tài khoản, không có backend.

---

## Chạy thử

```bash
cd himorie
npm install
npm run dev        # http://localhost:5173
npm run build      # tsc -b && vite build  → dist/
npm run preview    # xem bản build
```

Yêu cầu: Node 18+. Không cần API key, không cần đăng nhập — mọi tiến độ nằm trong
`localStorage` với khoá `himorie.hoso.v1`.

Save cũ vẫn đọc được: khi thêm trường mới (ví dụ `branchesShown` để nhớ nhánh thẩm vấn đã nghe),
bộ nạp dữ liệu tự điền giá trị rỗng cho save thiếu trường và **không** xoá tiến độ đã có.

---

## Sáu lớp của hồ sơ

| Lớp | Người chơi nhận được gì |
| --- | --- |
| **1 — Vụ mất tích** | Hồ sơ tiếp nhận: Khải, 32 tuổi, cựu phóng viên điều tra; tin nhắn cuối; căn phòng khoá trái |
| **2 — Hiện trường** | 4 địa điểm khám được, 39 vị trí tương tác, 11 vị trí **đọc lại được** khi hồ sơ đã dày lên |
| **3 — Con người** | 6 nhân vật, mỗi người có quá khứ, tính cách, lời khai ban đầu và **lời khai đổi khi bị hỏi sâu** |
| **4 — Liên hệ** | Bảng ghim 12 mối liên hệ có thật, 10 mâu thuẫn, thẻ vật chứng ghi rõ *củng cố* / *bác bỏ* giả thuyết nào |
| **5 — Mười hai năm trước** | Vụ cháy 17A tháng 11/2013: ai ra lệnh, ai mở cổng, ai nhận tiền, ai đã sống nhờ nó |
| **6 — Kết luận** | 8 câu hỏi kết luận, chuỗi 8 chặng suy luận, 5 kết thúc và phần hậu quả theo từng nhân vật |

---

## Bạn làm gì trong hồ sơ

| Khu vực | Việc bạn làm | Trả về |
| --- | --- | --- |
| **Hiện trường** | Soi từng vị trí trên bản vẽ (9 – 12 điểm mỗi nơi); quay lại xem khi đã có căn cứ mới | Vật chứng, ghi chú *đọc lại*, mở khoá hiện trường mới |
| **Nhân vật** | Đọc hồ sơ cá nhân, thẩm vấn 6 người, **đưa vật chứng ra** để đối chất, quay lại hỏi tiếp khi có căn cứ mới | Lời khai, cờ mở khoá, hồ sơ cá nhân mở dần |
| **Vật chứng & Tài liệu** | Mỗi vật chứng có nguồn gốc, mốc thời gian, vật chứng có thể ghép, giả thuyết được củng cố/bác bỏ |
| **Bảng ghim** | Nối hai vật chứng để tạo liên hệ có cơ sở | Điểm suy luận, giải thích vì sao hai dữ kiện liên quan |
| **Dòng thời gian** | Sắp xếp 13 mốc đêm 17/11, phân biệt *xác thực* và *lời khai* | Điểm độ chính xác, phản hồi vì sao sai |
| **Phân tích** | Bắt mâu thuẫn giữa hai phát biểu; xử lý mẫu vật ở phòng giám định | Cờ tiến trình, vật chứng giám định |
| **Kết luận** | Trả lời 8 câu, chọn vật chứng then chốt | Điểm + 1 trong 5 kết thúc |
| **Tổng kết** | Xem lại toàn bộ hồ sơ, xuất ảnh PNG 1080px để lưu lại hoặc chia sẻ | Ảnh không cắt chữ, không đổi dữ liệu lưu |

### Hỏi lại và đối chất

Mỗi nhân vật có 6 – 8 chủ đề, mở dần theo vật chứng và lời khai. Nếu bạn **quay lại hỏi một chủ đề
đã hỏi** mà chưa có gì mới, người đó nhắc lại bằng giọng của chính họ chứ không lặp nguyên văn lời
khai cũ. Khi có căn cứ mới khiến chủ đề cũ sinh ra nhánh trả lời khác, nút chủ đề hiện nhãn
**“hỏi lại”**; trạng thái đã hỏi (dấu ✓) được lưu trong hồ sơ nên mở lại trình duyệt vẫn còn.

---

Điểm tối đa 100: `vật chứng 22 · liên hệ 14 · mâu thuẫn 14 · dòng thời gian 12 · kết luận 38`.
Điểm này là của riêng bạn — không có bảng xếp hạng, không có so sánh giữa người chơi.

**Năm kết thúc** theo điểm: `0 · 35 · 55 · 75 · 92`.

### Con số của hồ sơ

| Hạng mục | Số lượng |
| --- | --- |
| Vật chứng | **66** — 39 hiện trường · 8 giám định · 19 lời khai; trong đó **3** vật chứng vừa thu tại hiện trường vừa là chi tiết đánh lạc hướng |
| Hiện trường | 4 · 39 vị trí · 11 vị trí có quan sát lại (16 ghi chú) · 8 tài liệu tra cứu |
| Nhân vật | 6 · 40 chủ đề thẩm vấn · 34 phản ứng khi bị đưa vật chứng |
| Hồ sơ cá nhân mở dần | 41 mục (biết / hiểu nhầm / che giấu) |
| Dòng thời gian | 13 mốc · 12 liên hệ · 10 mâu thuẫn (6 trụ cột) |
| Kết luận | 8 câu · 8 chặng suy luận · 5 kết thúc |

---

## Cấu trúc mã nguồn

```
src/
├─ data/
│  ├─ cases.ts              # điểm truy cập duy nhất: CASE_ID + getCase()
│  └─ case001/
│     ├─ clues.ts           # 4 hiện trường + vật chứng tại chỗ
│     ├─ suspects.ts        # 6 nhân vật: hồ sơ, alibi, áp lực, giọng điệu
│     ├─ documents.ts       # tài liệu đọc được (biên bản, tin nhắn, sổ nợ…)
│     ├─ dialogue.ts        # 40 chủ đề thẩm vấn + phản ứng khi bị đưa vật chứng
│     ├─ logic.ts           # mâu thuẫn, liên hệ bảng ghim, dòng thời gian, 8 câu kết luận
│     ├─ depth.ts           # nguồn gốc vật chứng, giả thuyết, đọc lại hiện trường, hồ sơ nhân vật
│     └─ index.ts           # ráp thành CaseData (áp depth, không sửa dữ liệu gốc)
├─ state/game.tsx           # reducer + chấm điểm + kết thúc + thành tích + lưu localStorage
├─ components/              # Landing, Dashboard, CaseRoom, CrimeScene, Interrogation,
│                           # Board, TimelineTab, Analysis, Conclusion, Resolution, Summary, Pages
│                           # Art.tsx = toàn bộ hình minh hoạ bằng SVG (không dùng ảnh raster)
├─ lib/                     # poster (xuất PNG), verdict, hints, ambience (WebAudio), boardFacets
└─ types.ts                 # hợp đồng dữ liệu của hồ sơ
```

Không có CSS framework ngoài Tailwind; không có ảnh/âm thanh tải từ mạng — mọi hình là
SVG nội tuyến, mọi âm thanh được tổng hợp bằng `WebAudio` (bật/tắt bằng nút loa).

---

## Thêm nội dung cho HS-001 (không thêm hồ sơ mới)

Sản phẩm này cố tình chỉ có một vụ án. Khi cần làm dày thêm:

1. **Nội dung mới** → thêm vào file dữ liệu tương ứng (`clues.ts`, `dialogue.ts`, `logic.ts`).
2. **Mô tả chiều sâu cho vật chứng mới** (nguồn gốc, mốc thời gian, liên kết, giả thuyết,
   đọc lại hiện trường, hồ sơ nhân vật) → `depth.ts`. Không sửa dữ liệu gốc.
3. Chạy `node test/logic-audit.mjs`: script sẽ chặn mọi vật chứng không lấy được, cờ không
   bao giờ bật, chủ đề không bao giờ mở, mốc timeline đi ngược, kết thúc thiếu hậu quả.
4. Chạy `node test/interro-full.mjs` để chắc mọi nhánh thẩm vấn vẫn có lời thoại.

Hợp đồng dữ liệu đầy đủ nằm ở `src/types.ts`.

---

## Ảnh tổng kết

Màn tổng kết có nút **“Tải ảnh tổng kết”** → một file PNG 1080 px, vẽ bằng canvas, để bạn lưu
lại hoặc chia sẻ. Ảnh gồm: tên game, mã hồ sơ, trạng thái hoàn thành, điểm + bảng điểm 5 mục,
dải số liệu hồ sơ, **8 chặng suy luận**, vật chứng then chốt, mâu thuẫn trụ cột, kết luận và dấu
✓/✕. Ảnh có cảnh báo spoiler ngay trên hình và trên giao diện trước khi tải.

Không có kênh nộp bài, không có ban tổ chức, không có xếp hạng — ảnh là của riêng bạn.

---

## Đã kiểm tra

- `npx tsc -b --force` sạch, `npm run build` thành công.
- `node test/logic-audit.mjs` → **AUDIT PASS**: 66/66 vật chứng lấy được, 41/41 cờ bật được,
  40/40 chủ đề mở được, timeline đơn điệu, 8/8 chặng suy luận có vật chứng, 5/5 kết thúc có
  hậu quả, 41 mục hồ sơ nhân vật đều có điều kiện mở.
- `node test/interro-full.mjs` → 6 nhân vật · **80 lượt chủ đề** · 34 lượt đối chất ·
  **0 nhánh rỗng** · 0 lỗi runtime.
- `node test/golden.mjs` → chạy trọn một lượt chơi theo đáp án: **66/66 vật chứng**, 10/10 mâu
  thuẫn, 12/12 liên hệ, 13/13 mốc dòng thời gian → **99/100**, kết thúc `end-huyen-thoai`,
  0 lỗi console.
- `node test/persist.mjs` → **28/28**: reload, mở lại trình duyệt, xoá dữ liệu, JSON hỏng,
  localStorage bị chặn, hai tab cùng lúc. Save cũ (kể cả bản có trường `discord` đã bỏ) vẫn đọc được.
- `node test/summary.mjs` → **58/58**: số liệu trên màn hình/PNG khớp `scoreCase` ở ba trạng
  thái (100 / 94 / 11), không dòng chữ nào vẽ tràn khung, xuất ảnh không đổi save, PC + mobile.
- `node test/mobile.mjs` → 390×844: không tràn ngang, thanh tab dính đúng dưới header.
- `node test/fresh.mjs` → kiểm toán **người chơi mới** (không seed save): tab đúng bộ, hiện trường
  còn phong toả đúng, hiện trường đầu có 12 vị trí, hỏi lại chủ đề chỉ thêm đúng một câu nhắc lại
  bằng giọng nhân vật, dấu ✓ đã hỏi còn nguyên sau khi tải lại trang, 0 lỗi runtime.
- `node test/smoke.mjs`, `test/polish.mjs`, `test/path.mjs`, `test/play.mjs` → 0 lỗi runtime.

Script kiểm thử nằm trong `test/` (cần `npx playwright-core install chromium` trước khi chạy).
`test/make-docs.mjs` tạo lại ba ảnh mẫu trong `docs/` từ một lượt chơi thật.
