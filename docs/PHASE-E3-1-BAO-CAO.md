# Phase E3.1 — Âm thanh điện ảnh & chiều sâu hiện trường

Ngày: 19/12/2025 · Phạm vi: chỉ HS-001 (`case001`) · Không thêm tính năng phụ, không mở vụ khác.
Báo cáo E3 trước đó: `docs/PHASE-E3-BAO-CAO.md`. Danh mục âm thanh chi tiết: `docs/AM-THANH-HS001.md`.

---

## 0. Kết luận trước, chi tiết sau

Hai vấn đề được nêu đều đã sửa bằng thứ có thể kiểm chứng được, không phải bằng mô tả:

1. **Không còn "chỉ có mưa".** Âm thanh giờ là **10 lớp nền + 2 bản nhạc viết riêng + 1
   impulse response + 14 hiệu ứng**, trộn thành **8 bản phối theo màn**. Landing = mưa
   (31 % năng lượng) + thành phố xa + gió ngõ + nước nhỏ giọt + **chủ đề piano**; phòng 04
   = mưa đã bị cửa chặn + room tone + ù điện và **không có nhạc**; phòng thẩm vấn = gió ống
   + room tone, gần như im. Mỗi màn có bản phối riêng, crossfade 2 s, nhả buffer khi rời đi.
2. **Hiện trường có chiều sâu thật.** Phòng 04 có **1 toàn cảnh + 5 góc cận cảnh** (bàn trà,
   góc cassette, tường ảnh, cửa & ổ khoá, giường & tủ); phòng thu và nhà bà Mơ mỗi nơi thêm
   một góc cận cảnh. Hotspot đặt lại theo toạ độ 0–1 **trên chính ảnh của từng góc**, chỉ
   hiện những mốc thật sự nhìn thấy trong khung đó. Hai vật chứng còn thiếu ảnh — **`s05`
   (sổ tay Hiếu)** và **`y01` (nắp hầm)** — đã có ảnh thật.

Còn thiếu, nói thẳng ở mục 6: **5 trong 8 vật chứng then chốt** vẫn chưa có ảnh riêng
(`m01`, `m08`, `m06`, `y08`, `f01`), và bãi giữ xe chưa có góc cận cảnh riêng.

---

## 1. Âm thanh — từ "một file loop" sang một bản phối

Thiết kế cũ (bị bỏ): mỗi không gian một file ambience 24 s, loop, không có bus nhạc. Hệ quả
đúng như cảm nhận: mọi chỗ đều là mưa, và không có gì để "trộn".

Thiết kế mới:

- **10 stem nền** (`public/audio/ambience/`): `rain`, `rain-muffled`, `city-far`,
  `alley-air`, `water-drip`, `room-tone`, `hum-electrical`, `yard-night`, `vent`,
  `studio-tone` — tất cả stereo 44.1 kHz, loop sạch (mối nối ≤ 0.041), không lệch DC,
  peak ≤ 0.41.
- **2 bản nhạc tự viết** (`public/audio/music/`): `theme-main` 46 s (chỉ ở Landing),
  `theme-resolution` 34 s (chỉ ở Kết luận). Piano thưa + pad mờ, không trống, không fanfare,
  năng lượng tần thấp 14–15 % → không phải bass drone.
- **1 IR phòng nhỏ** 1.8 s, dùng chung một convolver cho mọi bus.
- **14 hiệu ứng** (`public/audio/sfx/`), trong đó **`deny.ogg` là file mới của E3.1** — tiếng
  gõ mặt bàn khô, thay cho việc mượn tạm `object-place` khi trả lời sai.
- Tất cả sinh offline bằng `tools/audio_gen.py`; tổng dung lượng cây `public/audio` = **3.99 MB**.

Bản phối theo màn (hệ số trộn thật, trong `ZONE_MIX` của `src/lib/audio.ts`):

| màn | bản phối | RMS đo được |
|---|---|---|
| Landing | rain .73 · city-far .36 · alley-air .31 · water-drip .25 · theme-main .31 | −22.1 dB |
| Ngõ / ngoài trời | rain .71 · city-far .35 · water-drip .30 · yard-night .19 | −23.9 dB |
| Phòng 04 | rain-muffled .76 · room-tone .83 · hum .28 | −26.0 dB |
| Bãi giữ xe | rain .62 · yard-night .55 · city-far .30 · water-drip .19 | −25.0 dB |
| Phòng thu | studio-tone 1.67 · rain-muffled .51 · hum .41 | −26.0 dB |
| Thẩm vấn | vent 1.17 · room-tone .96 · hum .21 | −28.0 dB |
| Bàn điều tra | room-tone 1.26 · city-far .15 | −28.0 dB |
| Kết luận | room-tone .75 · theme-resolution .50 | −23.7 dB |

Toàn dải chỉ chênh 6 dB nên chuyển màn không bị hụt tiếng; peak lớn nhất 0.38 trên master
0.85 → còn 6.6 dB headroom.

### Engine (`src/lib/audio.ts`)

- 4 bus: `ambience`, `music`, `sfx` → `master`; hai bus đầu gửi thêm vào reverb chung.
- Mỗi lớp có gain, pan, **độ trễ vào** (0–2.6 s), **thời gian fade** (2.2–4 s) riêng và
  **điểm bắt đầu ngẫu nhiên** trong file — vào cùng một phòng hai lần không nghe y hệt.
- `playZone` crossfade 2 s rồi `stop()` lớp cũ → rời không gian là nhả buffer, không rò rỉ.
- `bindVisibility` kéo master về 0 khi tab ẩn, trả lại khi quay lại.
- `previewStem` dừng bản phối nền trước khi phát lớp đơn → **không bao giờ chồng hai bản**.
- Bàn trộn đầy đủ: Tổng / Nhạc / Không gian / Hiệu ứng + công tắc riêng từng bus + công tắc
  tắt toàn bộ; lưu vào save (`music`, `musicOn`, `ambienceOn`) và **migrate save cũ** (save
  kiểu E3 chưa có bus nhạc thì nhận mặc định, không về 0).

### Chính sách autoplay

`primeAudio()` gắn listener một lần cho `pointerdown/keydown/touchstart`; **trước thao tác
đó không có AudioContext và không có request âm thanh nào** (kiểm bằng trình duyệt thật:
`ctx = none`, 0 lớp). Sau thao tác, các lớp vào dần bằng fade, không "bật cái rụp" — và UI
luôn nói rõ đang tắt hay đang phát (`● đang phát` / `○ đã tắt`).

### Phòng nghe (trang Cách chơi)

- 8 nút **bản phối đầy đủ** theo không gian, kèm số lớp và có/không có nhạc.
- 12 nút **nghe riêng từng lớp** (10 nền + 2 nhạc), kèm mô tả chất liệu và thời lượng.
- 14 nút **hiệu ứng**, mỗi nút phát đúng file đang dùng trong game.
- Chỉ một bản phát tại một thời điểm; nút ■ dừng tất cả.

---

## 2. Hiện trường — góc nhìn cận cảnh thật

10 ảnh mới được tạo trong lượt này (giới hạn 10 ảnh/lượt), tất cả dựng riêng cho vụ án,
**không có chữ, không watermark, không logo** vẽ trong ảnh:

| ảnh | dùng cho | kích thước ship |
|---|---|---|
| `art/evidence/s05.jpg` | Sổ tay của Hiếu (ảnh vật chứng) | 1100×1467, 239 KB |
| `art/evidence/y01.jpg` | Nắp hầm bê tông (ảnh vật chứng) | 1100×1467, 372 KB |
| `art/scenes/room04-tea.jpg` | góc bàn trà | 1600×900, 258 KB |
| `art/scenes/room04-tape.jpg` | góc cassette | 1600×900, 212 KB |
| `art/scenes/room04-wall.jpg` | tường ảnh + kệ hồ sơ | 1600×900, 258 KB |
| `art/scenes/room04-door.jpg` | cửa & ổ khoá | 1600×900, 234 KB |
| `art/scenes/room04-bed.jpg` | giường & tủ | 1600×900, 219 KB |
| `art/scenes/studio-desk.jpg` | bàn thu Hạc Vàng | 1600×900, 223 KB |
| `art/scenes/nhamo-altar.jpg` | bàn thờ nhà bà Mơ | 1600×900, 217 KB |
| `art/scenes/alley-entry.jpg` | lối vào ngõ 17 (dùng cho màn hẹp của Landing) | 1600×900, 285 KB |

Mỗi ảnh có bản `-sm.jpg` (900 px) cho điện thoại/danh sách. Bản gốc PNG 8–10 MB đã chuyển
thành JPEG master `-master.jpg` (q92) để repo không phình; bản ship là JPEG nén vừa.

### Cách đặt hotspot

`src/data/case001/visuals/scenes.ts` có thêm `angles`: mỗi góc là một `SceneAngle` gồm ảnh,
chú thích hướng máy, và **bảng toạ độ 0–1 riêng của góc đó**, chỉ chứa những mốc nhìn thấy
trong khung. `spotOf(scene, clue, x, y, angleId)` chọn toạ độ theo thứ tự: góc đang mở →
toàn cảnh → toạ độ dữ liệu. `visibleIn(angle, scene, clue)` quyết định mốc nào được vẽ.

Nhờ vậy phóng to 210 % không làm lệch điểm bấm: toạ độ là phần trăm trên khung ảnh, còn
camera chỉ là `transform` trên cùng một lớp chứa cả ảnh lẫn mốc. Khi đổi góc, camera tự về
100 % và mốc đang xem (nếu không có trong khung mới) được đóng lại.

Đã kiểm bằng ảnh chụp: mốc r06 nằm đúng ổ khoá, r11 đúng hộp các-tông dưới gầm giường,
r12 đúng cánh tủ mở hé, r04 đúng tấm ảnh năm người, r08 đúng kệ hồ sơ, r02 đúng khay hai tách.

### Đọc lại sau khi có căn cứ mới

Mỗi vật chứng đã thu thập vẫn giữ nguyên nội dung gốc, nhưng khi điều kiện mới được thoả
(ví dụ đã biết chuyện hôn mê, đã mở được lời khai khác), panel hiện thêm khối
**"Đọc lại — có căn cứ mới"**: vì sao cách nhìn cũ không còn đứng, mà không nói ra đáp án.
Khối này chỉ xuất hiện khi điều kiện thật sự đã mở — không phải "gợi ý" chung cho mọi người.

---

## 3. Chuyển động & hiệu năng

- Đổi góc nhìn: ảnh vào bằng `plateIn` 0.42 s (như tờ giấy được đặt xuống), không phải slideshow.
- `prefers-reduced-motion: reduce` tắt toàn bộ animation/transition còn 0.001 ms (đã có từ
  trước, vẫn giữ nguyên và áp cho cả hiệu ứng mới).
- Camera: kéo/zoom có snap về khung, không giật; zoom bằng bàn phím và nút ±; nhãn phóng to
  không nhảy vì mốc được scale nghịch với camera.
- Ảnh góc được nạp trước theo hiện trường đang mở (chỉ 1–5 ảnh nhỏ), không nạp cả bộ 10 ảnh.
- Âm thanh nạp theo màn: vào phòng 04 mới tải `rain-muffled`/`room-tone`; rời đi là dừng.

---

## 4. Kết quả kiểm thử (chạy thật, không suy đoán)

| bộ kiểm thử | kết quả |
|---|---|
| `logic-audit` | **AUDIT PASS (0 lỗi)** |
| `golden` | 66/66 vật chứng · score **99** · ending **end-huyen-thoai** · ERRORS none |
| `interro-full` | 104 lượt chủ đề · 34 đối chất · nhánh rỗng **0** |
| `persist` | PASS 28 / FAIL 0 |
| `summary` | PASS 58 / FAIL 0 |
| `fresh` | 10/10 |
| `smoke` / `play` / `path` | ERRORS none · play: score 25 · ending `end-ngoai-cuoc` · path: mở đúng các nhánh khoá |
| `polish` | cards 22 · why blocks 13 · **locked 0** · ERRORS none |
| `mobile` | ERRORS none · overflow **0 px** |
| `audio-e31` (mới) | **PASS 27 / FAIL 0** |
| `tsc -b --force` | 0 lỗi |
| `oxlint` | **0 error**, 36 warning (giữ nguyên như E3, không thêm cảnh báo mới) |
| `vite build` | 751.86 kB (gzip 219.63) · CSS 67.07 kB (gzip 12.34) |

Ảnh kiểm thử: `test/shots/phase-e3-1-after/` — 12 ảnh theo danh sách yêu cầu
(landing, phòng nghe, toàn cảnh sân sau, toàn cảnh phòng 04, cửa, bàn trà, cassette,
ảnh năm người, inspector sổ tay Hiếu, inspector nắp hầm, màn vật chứng, inspector trên
điện thoại) + 7 ảnh phụ của từng góc nhìn.

---

## 5. File đã thay đổi

| file | thay đổi |
|---|---|
| `tools/audio_gen.py` | thêm `sfx_deny`; cờ `--name` để render lại đúng một file |
| `src/lib/audio.ts` | viết lại thành engine nhiều lớp; 8 bản phối; bus nhạc; ramp thủ công; `primeAudio` gated theo thao tác; `previewStem` dừng bản nền; đầu dò `__audioProbe` (chỉ dev) |
| `src/state/game.tsx` | `settings` thêm `music`, `musicOn`, `ambienceOn` + migrate an toàn |
| `src/App.tsx` | không gian theo màn; nối đủ 6 setter của bàn trộn |
| `src/components/CrimeScene.tsx` | thanh chọn góc nhìn; ảnh & toạ độ theo góc; `plateIn`; nạp trước ảnh góc; inspector cao đúng khung |
| `src/components/Pages.tsx` | phòng nghe: 8 bản phối + 12 lớp + 14 hiệu ứng, không chồng bản |
| `src/components/Evidence.tsx` | tiếng cassette riêng khi mở phiếu băng |
| `src/components/Analysis.tsx`, `Interrogation.tsx`, `TimelineTab.tsx`, `Conclusion.tsx` | hiệu ứng theo hành động thay cho một tiếng chung |
| `src/data/case001/visuals/scenes.ts` | `angles`, `anglesOf`, `spotOf(..., angleId)`, `visibleIn` |
| `src/data/case001/visuals/evidence.ts` | ảnh cho `s05`, `y01` |
| `src/components/Landing.tsx` | `<picture>`: khung dọc cho màn hẹp, khung ngang cho màn rộng |
| `tailwind.config.js` | animation `plateIn` |
| `docs/AM-THANH-HS001.md` | viết lại toàn bộ theo hệ nhiều lớp + biên bản đo |
| `test/audio-e31.mjs`, `test/shot-e31.mjs` | kiểm thử hành vi âm thanh & bộ ảnh |

---

## 6. Chưa làm — và vì sao

1. **5 trong 8 vật chứng then chốt chưa có ảnh riêng**: `m01` (vỉ thuốc), `m08` (móc chìa
   khoá), `m06` (ảnh cũ trên vách), `y08`, `f01` (băng ghi âm). Hiện có ảnh cho `r01, r02,
   r03, r04, r06, r10, s05, y01` — tức 3/8 vật chứng then chốt (`r02`, `r06`, `y01`).
   Nguyên nhân: giới hạn 10 ảnh mỗi lượt đã dùng hết cho hai ảnh còn thiếu và tám góc nhìn.
   Đây là việc của lượt sau, và sẽ làm bằng ảnh thật, không bằng khối màu giả.
2. **Bãi giữ xe 17A** vẫn chỉ có toàn cảnh (10 mốc) — chưa có góc cận cảnh cho nắp hầm và
   lối đi; ảnh `y01` là ảnh vật chứng, không phải góc nhìn trong hiện trường.
3. **Nhạc loop**: hai bản nhạc ngắn (46 s / 34 s) và loop có khoảng lặng tự nhiên ở cuối.
   Chưa viết bản dài hơn để khỏi lặp; đây là lựa chọn có ý thức, không phải thiếu sót kỹ thuật.
4. **Không có tiếng phòng cho màn "Tổng quan hồ sơ"** riêng — dùng chung `desk`.
