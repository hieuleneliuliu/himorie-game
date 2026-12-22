# Phase E3.2 — Bộ hình hiện trường hoàn chỉnh

Ngày: 19/12/2025 · Phạm vi: chỉ HS-001 · Tiếp trực tiếp sau E3.1, không làm lại phần đã đạt.
Báo cáo trước: `docs/PHASE-E3-1-BAO-CAO.md` · Danh mục âm thanh: `docs/AM-THANH-HS001.md`.

---

## 0. Mục tiêu nghiệm thu — đã đạt

| mục tiêu | kết quả |
|---|---|
| 8/8 vật chứng then chốt có hình riêng | **8/8** — `r02`, `r06`, `y01` giữ nguyên; `m01`, `m08`, `m06`, `y08`, `f01` tạo mới |
| Bãi giữ xe có góc cận cảnh | **có** — góc `corner` "Góc tường & bàn thờ", 4 hotspot ánh xạ |
| Tất cả được tích hợp và hiển thị đúng trong game | **có** — kiểm bằng trình duyệt thật, 86/86 điểm (`test/evidence-assets.mjs`) |
| Không phá E3.1 | **giữ nguyên** — audio engine không sửa; 39 hotspot; camera và bottom sheet không đổi hành vi |

---

## 1. Audit dữ liệu trước khi tạo ảnh

Đọc trực tiếp `src/data/case001/` (66 vật chứng, `keyEvidence`, `depth.ts`, `logic.ts`),
`docs/LOGIC-HS001.md`, `ExhibitBody.tsx`, `CrimeScene.tsx`, `visuals/scenes.ts`,
`visuals/evidence.ts` và cây `public/art` sau E3.1. Với từng ID còn thiếu, xác định được:

| ID | Tên trong hồ sơ | Bản chất vật thể | Chất liệu / tình trạng | Bối cảnh | Được phép thể hiện | Không được thể hiện |
|---|---|---|---|---|---|---|
| `m01` (VC-32) | Vỉ thuốc zolpidem thiếu 6 viên | ba vỉ thuốc Stilnox 10 mg + đơn giấy | vỉ nhôm, vỏ giấy trắng; một vỉ đã bấm 6 ô | trên nóc tủ gỗ, phòng 02, đêm | số vỉ, số ô bị bấm, đơn giấy úp mặt, dây chun | chữ trên đơn, tên thuốc in trên vỉ, số lô, hạn dùng |
| `m08` (VC-38) | Chìa khoá dự phòng phòng 04 | bốn chìa trên một khoen, móc sắt sau cửa | kim loại xỉn màu, nhãn nhựa màu trơn | sau cánh cửa phòng 02 | số chìa (4), nhãn trơn, móc và vít trên gỗ sơn cũ | số phòng trên nhãn (đây là điểm mấu chốt của suy luận) |
| `m06` (VC-36) | Ảnh cũ: bà Lụa và con gái, 2010 | ảnh in 13×18 trong khung gỗ, treo trên vách | giấy ngả vàng, kính mờ, khung sờn | vách cạnh bàn thờ, phòng 02 | hai mẹ con trước cửa cuốn gỉ, tư thế tay, bàn thờ bên cạnh | **khuôn mặt rõ nét** (nốt ruồi / dái tai / sẹo chữ V là kết luận, không phải hình) |
| `y08` (VC-20) | Dây thừng, can nước và bảy vỏ chai rỗng | dây nilon ~4–6 m buộc song sắt, can 5 L, 7 vỏ chai 1,5 L | nilon bẩn, can nhựa, chai trong đã hết nước, đứng thành hàng | cạnh miệng hầm, sân sau, đêm mưa | dây buộc vào song sắt và thả xuống, số chai (7), hàng ngay ngắn | xác người, vết máu, hộp thức ăn (canon nói không có) |
| `f01` (PY-01) | Băng gốc — đoạn bị xoá đã phục hồi | vỏ cassette đã mở, đoạn băng nối lại | nhựa xước, băng từ nối chỗ xoá | bàn lab âm thanh | vỏ mở đôi, hai cuộn, đoạn băng nối, kẹp và tăm bông | chữ trên nhãn băng, số đo |

Ba ảnh đã đạt từ E3.1 (`r02`, `r06`, `y01`) **không bị thay**.

---

## 2. Năm ảnh vật chứng mới

Tạo bằng công cụ sinh ảnh thật, mỗi ID một lần dựng riêng (không crop, không dùng lại):
ánh sáng định hướng, grade noir, bối cảnh Việt Nam, không chữ / không logo / không dấu.

| ID | File ship | Kích thước | Định dạng | Dung lượng | Góc chụp & bối cảnh |
|---|---|---|---|---|---|
| `m01` | `public/art/evidence/m01.webp` | 1300×1300 | WebP (q82) | 141 KB | từ trên xuống, mặt tủ gỗ phủ bụi, đèn một bên |
| `m08` | `public/art/evidence/m08.webp` | 1300×1300 | WebP | 194 KB | cận ngang tầm mắt, sau cánh cửa, sơn bong |
| `m06` | `public/art/evidence/m06.webp` | 1150×1533 | WebP | 270 KB | chính diện, ảnh khung treo trên vách ẩm, bàn thờ bên phải |
| `y08` | `public/art/evidence/y08.webp` | 1150×1533 | WebP | 328 KB | đứng ngang tầm, sân sau ban đêm, bóng đèn hành lang |
| `f01` | `public/art/evidence/f01.webp` | 1300×1300 | WebP | 128 KB | trên bàn lab, đèn kiểm tra từ trên phải |

- File gốc để chỉnh sửa: `public/art/masters/{m01,m08,m06,y08,f01}-master.jpg` (q92, giữ nguyên tỷ lệ gốc 2048² / 1752×2336).
- WebP nhỏ hơn JPEG 25–40 % ở cùng chất lượng; JPEG trung gian đã xoá để repo không phình.
- Ba ảnh của E3.1 vẫn là JPEG (`r02`, `r06`, `y01`) — không đổi định dạng của thứ đang đạt.

**Một lần làm lại:** bản `m01` đầu tiên vẽ vỉ 12 ô, trong khi canon ghi "mỗi vỉ 10 viên,
thiếu 6 viên" — người chơi đếm được sẽ thấy mâu thuẫn với chính manh mối. Đã dựng lại với
đúng 10 ô/vỉ và đúng 6 ô bị bấm.

---

## 3. Góc cận cảnh bãi giữ xe

| | |
|---|---|
| File | `public/art/scenes/baixe-corner.webp` (1600×900, 283 KB) + `baixe-corner-sm.webp` (900×506, 98 KB) |
| Nhãn góc | **"Góc tường & bàn thờ"** |
| Chú thích dưới khung | *góc tường phía đông bãi, dưới bóng đèn hành lang · 21:40* |
| Truy cập | Hồ sơ → Hiện trường → **SÂN SAU** → thanh "góc nhìn" → chọn chip thứ hai |
| Hotspot ánh xạ | `y05` hoa cúc & chân hương (0.452, 0.578) · `y06` phiến đá khắc chữ (0.437, 0.44) · `y04` thùng rác sau dãy B (0.197, 0.845) · `y08` dây thừng & can nước (0.365, 0.87) |
| Không ánh xạ | `y01` nắp hầm, `y02` lối cỏ, `y03` xe đẩy, `y07` rãnh ống, `y09` dép, `y10` camera — không nằm trong khung này |

Ảnh là **cùng một địa điểm** với toàn cảnh đang có: cùng bức tường gạch, cùng phiến đá khắc
chữ gắn tường, cùng bệ gạch trồng cây, cùng thùng rác phủ vải, cùng can nước và cuộn dây —
chỉ đổi hướng máy và tiến gần hơn. Không thêm xe, biển số, người hay vật thể mới.
Đã soi ảnh chụp để kiểm: bốn dấu mốc nằm đúng vật thể (phiến đá, bệ hoa, thùng rác, cuộn dây).

Đổi góc: camera trở về 100 %, ảnh vào bằng hiệu ứng `plateIn` 0.42 s, mốc đang xem được
đóng lại nếu không có trong khung mới.

---

## 4. UI/UX đã nâng

| thay đổi | ở đâu | vì sao |
|---|---|---|
| **Thumbnail trong danh mục** | `Evidence.tsx` (dòng vật chứng) | trước đây danh mục chỉ có chữ; nay mỗi vật chứng đã có ảnh hiện một ô 36×36, `loading="lazy"`, kích thước cố định nên không nhấp nháy layout |
| **Dấu "then chốt"** | danh mục + đầu phiếu | người chơi thấy ngay món nào thuộc 8 món then chốt (`case.keyEvidence`), không phải đoán |
| **Phóng to có zoom & pan** | modal ảnh hiện vật | thêm `vừa khung / ×1.8 / ×2.8` + kéo ảnh khi đã phóng; mặc định luôn là "xem toàn ảnh" |
| **Liên hệ bấm được** | khối "Liên hệ đã phát hiện" | trước đây chỉ là nhãn; nay mở thẳng phiếu của vật chứng liên quan |
| **Ảnh là trung tâm** | `ExhibitBody.tsx` — layout `vật thể` và `pháp y` | cột ảnh từ 188 px → 232/288 px (desktop), 112 → 128/150 px cho biên bản giám định |
| **Panel phiếu tự đưa vào tầm nhìn** | `Evidence.tsx` | bấm một dòng ở cuối danh mục mà panel nằm ngoài màn hình là mất ngữ cảnh; nay panel được kéo vào khung (chỉ desktop, không nhảy trang trên mobile) |
| **Chiều cao panel vừa màn hình** | `CrimeScene.tsx` | inspector hiện trường cao hơn phần còn lại của khung 900 px → cắt mất dòng hướng dẫn; nay giới hạn theo `100vh-19rem` |

Những gì **giữ nguyên**: 6 layout trình bày theo loại chứng cứ (hình ảnh / giấy tờ / lời khai /
pháp y / kỹ thuật số / vật thể), thứ tự thông tin (trích yếu → thân → nguồn → phân tích → liên hệ),
và nguyên tắc không trộn "phân tích" với "thông tin nguồn".

---

## 5. Kiểm thử

### 5.1 Bộ kiểm thử mới — `test/evidence-assets.mjs` (86 điểm, PASS 86 / FAIL 0)

Kiểm ba tầng:

1. **Dữ liệu**: 8 ID đều có mục trong `evidence.ts`, không hai ID nào dùng chung một file.
2. **File**: tồn tại trong `public/`, ≥1000 px mỗi chiều, đúng định dạng, đúng tỷ lệ khai báo
   (`square` / `portrait`), còn file master để chỉnh sửa; góc bãi giữ xe đúng 1600×900.
3. **Trong trình duyệt**: mỗi ID có dòng trong danh mục, ảnh hiện trong inspector với
   `naturalWidth > 0`, `src` đúng file đã khai báo, thumbnail có trong danh sách, nút phóng to
   áp được transform, bấm liên hệ mở được vật chứng khác, không ảnh 404, không lỗi console,
   save vẫn 66 vật chứng.

### 5.2 Hồi quy toàn bộ (chạy lại sau mọi thay đổi)

| bộ | kết quả |
|---|---|
| `logic-audit` | **AUDIT PASS (0 lỗi)** |
| `golden` | 66/66 · score **99** · `end-huyen-thoai` · ERRORS none |
| `interro-full` | 104 lượt · 34 đối chất · **0 nhánh rỗng** |
| `persist` | PASS 28 / FAIL 0 |
| `summary` | PASS 58 / FAIL 0 |
| `fresh` | 10/10 |
| `audio-e31` | **PASS 27 / FAIL 0** (không sửa gì trong audio) |
| `evidence-assets` (mới) | **PASS 86 / FAIL 0** |
| `smoke` / `play` / `path` | ERRORS none · play: score 25, `end-ngoai-cuoc` · path: mở đúng nhánh khoá |
| `polish` | cards 22 · why blocks 13 · **locked 0** · ERRORS none |
| `mobile` | ERRORS none · overflow **0 px** |
| `tsc -b --force` | 0 lỗi |
| `oxlint` | **0 error**, 36 warning (giữ nguyên baseline E3.1) |
| `vite build` | 755.86 kB (gzip 221.01) · CSS 67.39 kB (gzip 12.39) |

Không xoá test nào, không nới assertion nào.

### 5.3 Ảnh kiểm thử — `test/shots/phase-e3-2-after/` (15 ảnh)

| file | nội dung |
|---|---|
| `01-evidence-index-top.png` | danh mục vật chứng, 66/66 đã thu thập |
| `01b-index-nhamo-m01-m06-m08.png` | nhóm Phòng 02: m01, m06, m08 với thumbnail + dấu "then chốt" |
| `01c-index-yard-y08-y01.png` | nhóm Bãi trông xe: y08, y01 |
| `01d-index-lab-f01.png` | nhóm Phòng giám định: f01 |
| `02-inspector-m01.png` | phiếu VC-32, ảnh vỉ thuốc |
| `03-inspector-m08.png` | phiếu VC-38, ảnh chùm chìa |
| `04-inspector-m06.png` | phiếu VC-36, ảnh khung treo trên vách (layout "hình ảnh") |
| `05-inspector-y08.png` | phiếu VC-20, ảnh dây thừng + can + 7 chai |
| `06-inspector-f01.png` | phiếu PY-01, biên bản giám định + ảnh băng gốc |
| `07-inspector-r02-e31.png` / `07b-…-zoom.png` | vật chứng đã có ảnh từ E3.1, kèm khung phóng to ×1.8 |
| `08-yard-corner-angle.png` | góc cận cảnh bãi giữ xe ở 100 % |
| `09-yard-corner-hotspot.png` | bấm hotspot `y08` trên góc mới → camera vào 210 %, inspector mở |
| `10-desktop-1366-m01.png` | 1366×768, kiểm tràn ngang (0 px) |
| `11-mobile-inspector-y08.png` | 390×844, bottom sheet + ảnh toàn khung |

Đã đọc từng ảnh: ảnh không vỡ, đúng vật chứng, không cắt nội dung, không tràn ngang,
không placeholder bị bỏ quên, không lỗi console, không hotspot lệch.

---

## 6. Lỗi tìm được trong đợt này và cách sửa

1. **Panel phiếu bị cuộn khỏi màn hình** khi chọn một vật chứng ở cuối danh mục — người chơi
   mất phần đầu phiếu (mã, tên). Sửa: tham chiếu `inspectorRef` + cuộn mềm panel vào khung
   trên desktop; mobile giữ nguyên.
2. **Inspector hiện trường cao quá khung** 900 px (dòng "nhấn lại dấu mốc để đóng" bị cắt).
   Sửa: `max-h` theo `100vh-19rem` thay vì `100vh-2rem`.
3. **Danh mục không có thumbnail** (yêu cầu 5.1) — đã thêm.
4. **Khung phóng to không có zoom/pan** (yêu cầu 5.2) — đã thêm `ZoomablePhoto`.
5. **Liên hệ trong phiếu không bấm được** (yêu cầu 6) — đã thành nút.
6. **Ảnh `m01` đầu tiên sai số ô** so với canon — dựng lại (mục 2).

---

## 7. Những gì còn thiếu — nói thẳng

1. **Không còn thiếu ảnh cho 8 vật chứng then chốt.** Nhưng trong 66 vật chứng, 13 món có ảnh
   riêng; 53 món còn lại vẫn dùng ký hoạ vector (`ExhibitArt`) — đúng thiết kế sẵn có, không
   phải lỗi của đợt này.
2. **Một mâu thuẫn dữ liệu có sẵn, chưa sửa**: `m08` phần chi tiết ghi nhãn "P.04", phần
   `origin` ghi "B-04". Tôi không tự sửa vì đó là câu chữ canon của vụ án và không nằm trong
   phạm vi đợt này; ảnh thì cố ý để nhãn trơn nên không làm sai thêm. Cần người quyết định
   trước khi sửa.
3. **Phòng thu Hạc Vàng và Phòng 02** mỗi nơi mới có một góc cận cảnh; bãi giữ xe cũng mới
   một góc. Muốn "mỗi hiện trường 4–5 góc" như phòng 04 thì cần thêm ảnh ở đợt sau.
4. **Ảnh ba vật chứng E3.1 vẫn là JPEG** trong khi 5 ảnh mới là WebP; chuyển đồng bộ sẽ làm
   thay đổi file đang đạt, nên để lại thành một việc riêng.
