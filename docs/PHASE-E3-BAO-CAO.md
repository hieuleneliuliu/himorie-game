# PHASE E3 — BÁO CÁO ĐẠI TU TOÀN DIỆN (HS-001)

Ngày: 19/12/2025 · Phạm vi: mở hiện trường, soi vật chứng, nghe không gian, chuyển động,
bố cục — trên nền vụ án **đã có** (66 vật chứng, 8 chặng suy luận, 5 kết thúc, save
`himorie.hoso.v1`). Không đổi bất kỳ dữ kiện nào của vụ án.

Nguyên tắc báo cáo: chỉ ghi những gì **đã chạy và đã nhìn thấy trong trình duyệt**.
Phần chưa xong nằm ở mục **F.4 — chưa hoàn thành, và vì sao**.

---

## A. HIỆN TRƯỜNG (scene)

**Đã làm**

- `src/components/CrimeScene.tsx` viết lại hoàn toàn: bỏ lưới 39 thẻ, thay bằng
  **khung ảnh lớn** (`aspect-[16/9]`, chiếm ~72 % vùng làm việc ở 1440×900) + **dải chọn
  hiện trường kiểu sổ cái** ở trên, mỗi hiện trường có `đã khám/tổng` và ổ khoá.
- **Hotspot theo toạ độ chuẩn hoá 0–1** (`src/data/case001/visuals/scenes.ts`, `spotOf()`),
  đặt đúng lên vật thể trong ảnh, không dùng toạ độ pixel. 39/39 mốc đã hiệu chỉnh bằng
  cách đọc lại chính ảnh.
- Trạng thái mốc: `idle` (vòng mảnh) · `owned` (dấu ✓, màu rêu) · `focus` (viền đỏ oxide)
  · nhãn tên vật chỉ hiện khi rê/chạm; kích thước mốc **tự bù theo tỉ lệ zoom**
  (`scale(1/cam.s)`) để không phình to khi phóng.
- Camera: `{s, cx, cy}` kẹp trong 1–3,2×, kéo để di chuyển, lăn chuột/ghim để phóng, nút ±/↺,
  hiển thị % zoom. Chọn một mốc → camera đẩy vào 210 % đúng vật thể.
- **Sửa lỗi kẹt camera** (phát hiện khi chạy lại test): sau khi thu thập, camera cắt về khung
  trước đó (`snapCamHome`) để mọi mốc khác lập tức bấm được; trước đó người chơi bị kẹt
  trong khung 210 % và các mốc ngoài khung không bấm được.
- Inspector bên phải (desktop) / **tấm trượt đáy 46 vh** (mobile): mã, tên, hiện trường,
  trạng thái, mô tả, “đọc lại khi có căn cứ mới”, nút thu thập hoặc nhãn “trong hồ sơ” +
  đối chất. Khi chưa chọn mốc, panel hiện **biên bản khám nghiệm** thật của hiện trường
  (subtitle + brief + thanh tiến độ) thay vì ô trống.
- Chỉ render **một** bản inspector cho mỗi bề rộng (`useIsDesktop`) — trước đó bản desktop ẩn
  vẫn nằm trong DOM và nuốt cú bấm `[data-collect]` trên mobile.
- Ảnh nền riêng cho 4 hiện trường (`phong04`, `baixe`, `studio`, `nhamo`), 1600×900 + bản `-sm`;
  bản gốc q92 giữ trong `public/art/masters/`. Không hiện trường nào dùng lại ảnh của
  hiện trường khác.
- Lazy: ảnh chỉ tải khi mở hiện trường đó; âm thanh không gian gọi theo `playZone()` khi vào
  và crossfade khi rời.

**Chưa làm (xem F.4)**: các “góc máy phụ” (bàn trà, góc cassette, khu ảnh năm người) hiện
được khám bằng **zoom trên cùng một ảnh**, chưa có ảnh riêng cho từng góc.

Bằng chứng: `test/shots/phase-e3-after/scene-{1440,1366,390}-{phong04,baixe,studio,nhamo}.png`,
`scene-*-focus-r01.png`, `scene-*-focus-r03.png`.

---

## B. VẬT CHỨNG (evidence)

**Phân loại lấy từ dữ liệu**, không suy diễn: `metaOf(clue).form` cho 6 nhóm thật trong
HS-001 — vật thể 23 · lời khai 19 · giấy tờ 8 · hình ảnh 5 · kỹ thuật số 5 · pháp y 6.

**Mỗi nhóm một bố cục riêng** (`src/components/ExhibitBody.tsx`, mới):

| nhóm | bố cục |
|---|---|
| vật thể | ô trưng bày nền tối + đèn rọi, ảnh hiện vật, “đặc điểm ghi nhận” dạng gạch đầu dòng, dấu vết liên quan |
| hình ảnh | ảnh in dán lên tờ hồ sơ bằng băng dính, chú thích in nghiêng, thân bài chia cột |
| giấy tờ | trang văn bản: trích yếu, chữ cái đầu lớn, dòng đúng độ đo 62ch, **cột lề hồ sơ** (nguồn/nơi/mốc/dấu vết) |
| lời khai | bản ghi theo lượt, số dòng mono bên lề, người khai lấy từ `people` của vật chứng |
| pháp y | biên bản giám định: dòng kẻ, ô “mẫu niêm phong”, tách riêng khối **Kết luận** nếu dữ liệu có câu bắt đầu bằng “Kết luận” |
| kỹ thuật số | khung thiết bị tối, thân mono có số dòng, không bịa hash/mã giả |

- Không có **chữ, dấu, chữ ký, số liệu bịa**. Không nhóm nào dùng ảnh chung: ảnh hiện vật
  thật có cho `r01 r02 r03 r04 r06 r10` (xem F.4 về `s05`, `y01`).
- Danh mục: lọc theo **nơi** (6 nơi) và theo **loại** (6 chip có số lượng thật), tìm theo mã/tên,
  **sắp xếp** theo mã/loại/tên, dấu chấm đỏ “chưa mở phiếu” + chip “N phiếu chưa đọc”
  (`src/lib/evidenceSeen.ts`, localStorage riêng, không đụng save cũ).
- Thao tác trên phiếu: mở/soi (phóng to ảnh), mở trên bảng ghim, đối chất với nhân vật gắn
  với vật chứng, xem liên hệ đã phát hiện. Khoá: vật chứng chưa thu thập không mở được nội dung.
- Không tiết lộ kết luận trước khi đủ căn cứ: ghi chú phân tích chỉ nói *loại* giá trị
  (xác thực / nhiễu / cần ghép), không nói đáp án.

Bằng chứng: `ev-11-{vat-the,giay-to,hinh-anh,loi-khai,phap-y}.png`, `ev-03-ky-thuat-so.png`,
`ev-20-list-{1440,1366,390}.png`, `ev-21-sheet-{1440,1366,390}.png`.

---

## C. ÂM THANH (audio)

Chi tiết đầy đủ: **`docs/AM-THANH-HS001.md`**.

- **17 file .ogg thật trong repo** (`public/audio`, 1,2 MB): 5 lớp không gian 24 s
  (ngõ mưa · phòng 04 · sân sau 17A · phòng thu · phòng thẩm vấn) + 12 hiệu ứng.
  Không oscillator, không beep, không URL ngoài.
- `src/lib/audio.ts` (thay `ambience.ts` đã xoá): manifest có file/nhãn/mục đích/giây/KB/licence
  (“tự tạo trong dự án — DSP offline”), 3 bus (master/không gian/hiệu ứng), crossfade 1,2 s,
  `minGap` riêng từng cue, tắt khi tab ẩn, dừng khi rời hiện trường.
- Bàn trộn 3 thanh trượt lưu trong save (`settings.volume/ambience/sfx`) + di trú save cũ
  (thiếu khoá thì lấy mặc định). Mặc định **không tự phát**.
- **Phòng nghe trong Hướng dẫn** (`[data-audio-bench]`): bấm từng lớp không gian và từng
  hiệu ứng để nghe đúng file đang dùng trong game.
- Kiểm bằng máy (`test/audio-bench.mjs`): **17/17 file trả 200, giải mã không lỗi**, không
  lỗi console. Ảnh: `audio-bench.png`.
- **Giới hạn trung thực**: trình duyệt tự động không có loa, nên tôi **chưa nghe được** —
  không thể kết luận “tiếng mưa ra mưa”. Đã kiểm bằng số: RMS/đỉnh/trọng tâm phổ của từng
  file khớp mô tả (giấy → năng lượng cao, không cao độ; dấu → năng lượng thấp; ghim →
  transient rất nhọn). Việc nghe phải làm trong game (1 phút, Phòng nghe).

---

## D. CHUYỂN ĐỘNG (motion)

- Hiện trường: camera `translate+scale` 420 ms `cubic-bezier(.2,.8,.2,1)`; kéo thì tắt
  transition (0 ms) để không trễ tay; cắt cảnh khi ghi vật chứng xong.
- Vật chứng: phiếu trượt vào (`animate-sheet`), ảnh phóng nhẹ khi rê, dấu “ĐÃ THU THẬP”
  đóng xuống (`animate-stamp`), dấu mốc đổi trạng thái 200 ms.
- Không dùng layout-thrashing: chỉ `transform`/`opacity`, `filter` tĩnh theo trạng thái.
- `@media (prefers-reduced-motion: reduce)` trong `src/index.css` đặt animation/transition
  về 0,001 ms cho toàn bộ — đã có từ trước, giữ nguyên và áp cho cả camera.
- Không có hiệu ứng nào chặn nhập: đóng inspector/đổi hiện trường ngay lập tức, không chờ
  animation; không có `position: fixed` nào nằm dưới một phần tử có transform (modal tách
  khỏi lớp `scale()` của ảnh).

---

## E. GIAO DIỆN / TRẢI NGHIỆM

- 1366×768: thanh công cụ không bị cắt, inspector **không còn bị cắt đáy** (sticky +
  `max-h-[calc(100vh-7.5rem)]` + cuộn trong), nút hành động luôn thấy.
- 390×844: ảnh hiện trường tự co theo bề ngang, mốc 19 px (chạm được), tấm trượt đáy 46 vh
  và tự cuộn khung ảnh lên khi chọn mốc để vẫn thấy vật thể; không tràn ngang
  (`scrollWidth - innerWidth = 0` ở cả 3 bề rộng).
- Phiếu vật chứng trên mobile mở thành tờ giấy phủ, không ép hai cột.
- Bề mặt dùng đúng chủng loại: `.surface-desk` (bàn), `.surface-panel` (ngăn hồ sơ),
  `.surface-paper` (giấy), `.surface-frame` (khung ảnh), `.stamp` (dấu) — không phải một
  class đổi màu.

---

## F. QA

### F.1 Bộ kiểm thử chạy lại toàn bộ (sau khi sửa)

| bài | kết quả |
|---|---|
| `logic-audit.mjs` | **AUDIT PASS (0 lỗi)** |
| `golden.mjs` | **66/66 vật chứng · SCORE 99 · `end-huyen-thoai`** · ERRORS none |
| `interro-full.mjs` | **6 nhân vật · 104 lượt · 34 đối chất · 0 nhánh rỗng** |
| `persist.mjs` | **PASS 28 / FAIL 0** |
| `summary.mjs` | **PASS 58 / FAIL 0** |
| `fresh.mjs` | 10/10 mục, không lỗi runtime |
| `smoke.mjs` | ERRORS: none |
| `play.mjs` | 25 điểm · `end-ngoai-cuoc` · ERRORS none |
| `path.mjs` | `bao-chia-khoa: true` · 8 hotspot nhà Mơ mở sau khoá |
| `polish.mjs` | 22 dòng danh sách · 13 khối “vì sao chưa hợp lý” · ERRORS none |
| `mobile.mjs` | ERRORS none (trước đó **fail** vì tấm trượt chắn mốc — đã sửa bằng render theo bề rộng) |
| `tsc -b --force` | sạch |
| `npm run lint` (oxlint) | **0 error / 36 warning** (trước E3: 0/33; +3 cảnh báo `react(refs)` từ logic camera) |
| `npm run build` | OK · JS 739,36 kB (gzip 215,70) · CSS 66,79 kB (gzip 12,29) |
| `test/audio-bench.mjs` | 17/17 file 200 + giải mã OK |
| `test/shot-e3f.mjs`, `shot-e3g.mjs` | không lỗi, tràn ngang = 0 ở 3 bề rộng |

Baseline E2 không bị hạ: golden vẫn 66/66 · 99 · `end-huyen-thoai`; persist 28; summary 58;
fresh 10; interro 104/34/0.

### F.2 Ảnh chụp (39 ảnh, `test/shots/phase-e3-after/`)

- Hiện trường 3 bề rộng: `scene-{1440,1366,390}-{phong04,baixe,studio,nhamo,focus-r01,focus-r03}.png`
- Vật chứng: `ev-11-*` (5 loại), `ev-03-ky-thuat-so`, `ev-20-list-*`, `ev-21-sheet-*`,
  `ev-02-sheet-r01|r04|r06|s05|y01`
- Âm thanh: `audio-bench.png`

Đã mở và tự đánh giá từng ảnh; các lỗi tìm thấy và đã sửa trong chính phase này:
1. camera 210 % làm mốc ngoài khung không bấm được → cắt cảnh về khung cũ sau khi thu thập;
2. inspector bị cắt đáy ở 1366×768 → sticky + cuộn trong;
3. mobile: tấm trượt chắn mốc + bản inspector ẩn trong DOM nuốt cú bấm → render theo bề rộng,
   thu xong tự đóng tấm trượt, cuộn khung ảnh lên;
4. mốc quá nhạt trên ảnh tối → viền sáng hơn + bóng đổ + kích thước nhỏ lại trên mobile;
5. panel phải trống khi chưa chọn mốc → hiện biên bản khám nghiệm thật;
6. cột lề phiếu giấy tờ quá hẹp → 168 px;
7. khung ký hoạ vô nghĩa dưới văn bản (giấy tờ/lời khai/pháp y) → bỏ, chỉ hiện khi có ảnh thật.

### F.3 Tệp thay đổi chính

`src/components/CrimeScene.tsx` (viết lại) · `src/components/ExhibitBody.tsx` (mới) ·
`src/components/Evidence.tsx` · `src/components/Pages.tsx` (bàn trộn + phòng nghe) ·
`src/lib/audio.ts` (thay `ambience.ts`) · `src/lib/evidenceSeen.ts` (mới) ·
`src/lib/useIsDesktop.ts` (mới) · `src/data/case001/visuals/{scenes,evidence}.ts` (mới) ·
`src/state/game.tsx` (settings + di trú) · `src/App.tsx` ·
`public/art/{scenes,evidence,masters}` · `public/audio/{ambience,sfx}` ·
`test/{shot-e3f,shot-e3g,shot-e3c,shot-e3d,shot-e3e,audio-bench}.mjs`.

### F.4 CHƯA HOÀN THÀNH — và vì sao

1. **2/8 ảnh hiện vật then chốt còn thiếu: `s05` (sổ tay của Hiếu) và `y01` (nắp hầm bê tông).**
   Lý do: công cụ tạo ảnh giới hạn **10 ảnh mỗi lượt**, đã dùng hết cho 4 ảnh hiện trường +
   6 hiện vật. Hai phiếu này hiện dùng **ký hoạ SVG có sẵn** và ghi rõ “chưa có ảnh gốc”,
   **không** giả làm ảnh thật. Cần một lượt tạo ảnh nữa để đóng mục này.
2. **Chưa có ảnh riêng cho từng “góc” hiện trường** (bàn trà, góc cassette, khu ảnh năm người,
   cửa/then). Hiện khám bằng zoom trên ảnh tổng. Đây là hạng mục lớn tiếp theo nếu muốn
   độ sâu không gian cao hơn nữa.
3. **Chưa nghe bằng tai** phần âm thanh (máy không có thiết bị ra tiếng). Đã kiểm file/giải mã/
   mức tín hiệu; phán đoán thẩm mỹ phải làm trong game.
4. **Nút “ghi chú” trên phiếu vật chứng chưa có.** Hiện có: soi, mở trên bảng ghim, đối chất,
   xem liên hệ. Lý do: chưa muốn thêm trường dữ liệu hành trình (journal) khi chưa có chỗ
   hiển thị đủ tốt — thêm nửa vời sẽ là nút giả.
5. Danh mục vật chứng chưa có “sắp xếp theo thời điểm thu thập” vì save không lưu mốc thu thập
   cho từng vật chứng (chỉ có `clue.timeRef` là mốc trong vụ án). Muốn có thì phải đổi cấu
   trúc save và di trú — chưa làm trong phase này.
