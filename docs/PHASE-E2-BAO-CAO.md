# GIAI ĐOẠN E2 — Báo cáo triển khai

HIMORIE: HỒ SƠ MẬT · HS-001 *Người biến mất ở ngõ 17* · Hà Nội 11/2025

Báo cáo này ghi đúng những gì đã thay đổi trong mã nguồn, những gì **chưa** làm, và
số liệu kiểm thử thật. Ảnh baseline và ảnh sau khi sửa nằm trong `test/shots/base/`
và `test/shots/after/`.

---

## E2.1 — Design audit (baseline)

Chụp 13 màn hình bằng `test/baseline.mjs` (desktop 1440×950, save giữa ván):

`01-landing · 02-desk · 03-caseroom · 04-people · 05-person · 06-scene ·
07-interro · 08-evidence · 09-board · 10-timeline · 11-docs · 12-analysis ·
13-conclusion` (nhật ký và màn tổng kết chụp ở lượt sau).

Kết luận audit — những chỗ yếu nhất, theo thứ tự ưu tiên:

| # | Màn hình | Vấn đề thật |
| --- | --- | --- |
| 1 | **Vật chứng** | 66 thẻ giống hệt nhau, mỗi thẻ hai dòng chữ; không có nguồn gốc, thời điểm, ghi chú, liên hệ. Đúng kiểu “lưới card dashboard”. |
| 2 | **Kết luận** | Wizard radio-button trên nền tối: cảm giác khảo sát, không phải đang viết báo cáo. Nút ghost trên nền tối gần như vô hình. |
| 3 | **Thẩm vấn** | Hội thoại dạng bong bóng chat hai bên, kèm avatar tròn — đọc ra là “chatbot”, không phải đối diện một người. |
| 4 | **Nhật ký / Tài liệu** | Danh sách phẳng, cùng một kiểu viền cho mọi loại nội dung. |
| 5 | **Bàn điều tra** | Dải số liệu `47/66 · 10/10 · 12/12 · 6/6` — đọc ra như dashboard quản lý. |
| 6 | **Typography** | Playfair cho mọi tiêu đề, chữ hồ sơ dùng sans; thiếu một serif biên tập cho văn bản dài. |
| 7 | Chéo toàn bộ | Mọi bề mặt là `.panel` giống nhau: không phân biệt bàn, giấy, thẻ, biên bản. |

Ảnh hưởng trực tiếp tới kế hoạch: đổi hệ chữ, tách bề mặt, làm lại 3 màn hình nặng
nhất (Vật chứng, Thẩm vấn, Kết luận) trước, rồi mới tới các màn nhẹ.

---

## E2.2/E2.3 — Đã làm lại hoàn toàn, và chỉ tinh chỉnh

### Làm lại hoàn toàn

**1. Vật chứng — `src/components/Evidence.tsx` (mới, 400 dòng)**
Mục lục bên trái + **phiếu vật chứng** bên phải:

- Mục lục nhóm theo nơi thu thập (Phòng 04, Bãi trông xe, Phòng thu Hạc Vàng,
  Phòng 02, Phòng thẩm vấn, Phòng giám định), có bộ lọc theo nơi, tìm theo mã/tên,
  đếm `đã có / tổng` cho từng nhóm; vật chứng chưa thu thập hiện là “chưa thu thập”
  chứ không lộ tên.
- Phiếu là **tờ giấy** (`.surface-paper`): mã, tên, tem “ĐÃ THU THẬP”, ký hoạ SVG
  bấm được để phóng to, sáu trường dữ liệu (nguồn gốc, nơi thu thập, thời điểm,
  ghi nhận, phân loại, mức tin cậy), phần **Quan sát** dùng serif biên tập,
  **Ghi chú phân tích** theo mức tin cậy, và **Liên hệ đã phát hiện** (các vật chứng
  đã nối được), kèm nút “Mở trên bảng ghim” / “Đối chất với …”.
- Desktop: hai cột. Mobile (<1024px): mục lục toàn chiều rộng, phiếu mở thành tờ
  giấy phủ màn hình (đã chụp: `after/m-evidence-sheet.png`, `scrollWidth = 390`).

**2. Thẩm vấn — viết lại phần trình bày biên bản**
- Bỏ bong bóng chat và avatar tròn. Mỗi lượt lời là một dòng biên bản: nhãn người
  nói bằng mono, số thứ tự lượt, nội dung bằng Literata 15px/1.78, vạch trái theo
  vai (điều tra viên = brass, nhân vật = steel, cú bẻ gãy = ember).
- Khung biên bản có đèn ghi nhấp nháy, số lượt lời; trạng thái rỗng là một đoạn mô
  tả căn phòng, không còn icon chat giữa khung.
- Hướng hỏi thành phiếu câu hỏi (vạch trái brass, hover chuyển ember), chủ đề khoá
  ghi rõ “cần thêm căn cứ”.
- Lời khai ban đầu chuyển sang tờ giấy có ghi chú ngày/ phòng.

**3. Kết luận — `Conclusion.tsx`**
- Bìa báo cáo: kicker + tiêu đề display + tem “MẬT · HS-001”.
- Tờ khai câu hỏi là giấy thật (`.surface-paper`, `animate-turn` khi đổi câu), lựa
  chọn A/B/C/D bằng ô vuông mực, không còn radio.
- Nút trên giấy dùng `.btn-ink` / `.btn-ink-solid` (mực đậm trên nền sáng) — trước
  đó nút ghost trên nền tối gần như không đọc được.
- Giữ nguyên toàn bộ `data-q` / `data-opt` để test và logic chấm điểm không đổi.

**4. Tài liệu & Nhật ký — `CaseRoom.tsx`**
- Tài liệu: mỗi tờ là một **khe hồ sơ** (vạch trái theo trạng thái: brass chưa đọc /
  moss đã đọc / steel bị khoá), nhãn loại thật (`báo in`, `hợp đồng`, `sổ sách`,
  `tin nhắn`, `nhật ký`), tiêu đề serif, trạng thái đọc bằng chữ chứ không bằng màu.
- Nhật ký: sợi dây thời gian dọc, mỗi mục có nhãn loại (vật chứng / mâu thuẫn /
  liên hệ / ghi chú / mở khoá / sự việc) tô màu theo loại, giờ ghi bằng mono.
  Khối “nguyên tắc” chuyển lên giấy.

### Tinh chỉnh (không đổi cấu trúc)

- **Landing**: chuyển sang hệ chữ mới, bỏ dải số liệu `4 · 6 · 66` (đúng kiểu
  dashboard) thay bằng một câu ghi chú serif + tem “niêm phong”; xuất hiện theo lớp
  bằng `animation-delay` (80 → 820ms), không còn cả khối hiện cùng lúc.
- **Bàn điều tra**: bỏ dải `47/66 · 10/10 · 12/12 · 6/6`, thay bằng danh sách “cái gì
  còn thiếu” kèm diễn giải (“phiếu còn nằm ngoài hồ sơ”, “cặp lời khai đã đối chiếu”,
  “sợi dây đã nối trên bảng ghim”).
- **Hướng dẫn**: thêm điều khiển âm lượng và công tắc âm thanh ngay trong trang.

### Chưa làm lại (nói thẳng)

- **Màn tổng kết và bộ xuất PNG**: chỉ hưởng hệ chữ/màu mới, **không** thiết kế lại.
- **Phân tích**: mới đổi token chữ, bố cục vẫn như cũ.
- **Bảng ghim, Dòng thời gian, Hiện trường**: giữ bản đã làm ở Phase D (đã có bề mặt
  bần, dây nối, thẻ giấy, dãy mốc có nhãn loại) — lượt này chỉ thêm âm thanh.
- **Danh sách nhân vật, hồ sơ nhân vật**: giữ nguyên bố cục Phase D.

---

## Typography — font nào, tự host ở đâu

| Vai trò | Font | File (tự host) | Dùng cho |
| --- | --- | --- | --- |
| Display serif | **Playfair Display** 500/600/700 | `public/fonts/playfair-*.woff2` (đã có từ trước) | tên game, tên vụ án, tiêu đề hồi, bìa báo cáo |
| Editorial serif | **Literata** (variable 200–900, có italic) | `public/fonts/literata-{latin,vietnamese}{,-italic}.woff2` — **thêm mới**, 161 KB tổng | thân hồ sơ, lời khai, trích dẫn, phiếu vật chứng, câu hỏi kết luận |
| UI sans | **Be Vietnam Pro** 300–600 | `public/fonts/bevietnam-*.woff2` | toàn bộ UI, hội thoại ngắn, caption |
| Data mono | **IBM Plex Mono** 400/500 | `public/fonts/plexmono-*.woff2` | mã vật chứng, giờ, số hiệu, nhãn hệ thống |

Tất cả khai báo trong `src/fonts.css` với `unicode-range` tách **latin / vietnamese**,
`font-display: swap`, **không gọi mạng lúc chạy**.

Thang chữ nằm trong `src/index.css` (`@layer components`): `.t-display`, `.t-title`,
`.t-lead`, `.t-body`, `.t-doc`, `.t-quote`, `.t-caption`, `.t-meta` — mỗi lớp quy định
cả cỡ, độ đậm, line-height và letter-spacing, thay vì rải `text-[13px]` khắp nơi.

Kiểm chứng (`test/fontcheck.mjs`, chạy trong Chromium thật):

```
loaded: { Playfair 600: true, Literata 400: true, Literata 600: true,
          Be Vietnam Pro 400: true, IBM Plex Mono 400: true }
italicLoaded: true
widths (cùng một câu tiếng Việt có dấu, 40px):
  playfair 1631 · literata 1685 · sans 1739 · mono 2304 · literataItalic 1629 · fallback 1571
failed requests: []
```

Bề rộng khác nhau ⇒ trình duyệt thật sự vẽ bằng webfont, **không âm thầm fallback**.
Không có request lỗi ⇒ không có file font thiếu.

---

## Bề mặt (surfaces)

`src/index.css` định nghĩa sáu chất liệu, dùng đúng vai:

| class | dùng cho |
| --- | --- |
| `.surface-desk` | nền khung làm việc |
| `.surface-panel` | ngăn hồ sơ kim loại tối |
| `.surface-paper` | tờ giấy cũ: phiếu vật chứng, câu hỏi kết luận, nguyên tắc, lời khai |
| `.surface-card` | thẻ vật chứng trên bảng ghim |
| `.surface-frame` | khung ký hoạ / ảnh hiện trường |
| `.surface-note` | nhãn dán, giấy ghi chú |

Không còn `.panel` bo góc dùng cho mọi thứ: `.panel` giờ là khối tối không bo góc.

---

## Hình ảnh

**Không sinh ảnh mới trong lượt này.** Toàn bộ ảnh đang dùng là ảnh đã tạo ở Phase B:
7 chân dung (`public/portraits/<id>.jpg` 880×1173 + bản `sm/` 320×427) và ảnh bìa
`public/art/ngo17-night.jpg`. Lượt này chỉ **dùng đúng chỗ hơn**: chân dung lớn trong
hồ sơ nhân vật và phòng thẩm vấn, ảnh bìa làm nền landing.

Ký hoạ vật chứng trong phiếu là SVG có sẵn (`ExhibitArt`) — không tính là “ảnh mới”.

---

## Âm thanh — những gì thực sự được tích hợp

Toàn bộ tổng hợp bằng **Web Audio API** (`src/lib/ambience.ts` viết lại): không tải
file âm thanh nào, nên không có vấn đề bản quyền và không tăng dung lượng.

**Ambience (ba lớp, rất nhẹ):** mưa đêm (nhiễu nâu qua highpass/lowpass), không gian
phòng (nhiễu cực trầm lowpass 220Hz), nền trầm 55/82.5/110Hz, tích tắc đồng hồ mỗi
giây. Chỉ chạy khi người chơi bật; tắt thì fade 0.8s rồi dừng hẳn.

**Cue ngắn, mỗi loại một chất âm:**

| cue | chất âm | gắn vào |
| --- | --- | --- |
| `paper` | hai lớp nhiễu lọc band/high | mở phiếu vật chứng |
| `pin` | tick cao + thân trầm | ghim thẻ trên bảng |
| `thread` | glide xuống mảnh | nối đúng hai vật chứng |
| `deny` | một nốt khô | nối sai / thao tác không hợp lệ |
| `clue` | ba nốt ấm | thu thập vật chứng mới |
| `stamp` | thud + nhiễu thấp | đóng dấu (dùng cho tem) |
| `lock` | hai nốt đi lên | mở khoá thông tin |
| `contradiction` | hai nốt nghịch | phát hiện mâu thuẫn |
| `cassette` | cơ băng | ngữ cảnh băng từ |

**Điều khiển:** công tắc trên header, công tắc + **thanh âm lượng 0–100** trong
Hướng dẫn (`data-volume`), lưu vào `settings.volume` với migrate an toàn (save cũ
thiếu trường vẫn nạp được). AudioContext luôn khởi tạo ở trạng thái suspended ⇒
**không autoplay** trước khi người chơi bấm.

---

## Gameplay — đã đổi gì

1. **Vòng lặp quan sát → diễn giải**: phiếu vật chứng giờ trả lời bốn câu thay vì
   một dòng: *tìm ở đâu, khi nào, nói lên điều gì, đã nối được với cái gì*. Người
   chơi thấy ngay vật chứng nào còn “treo” chưa có liên hệ.
2. **Định hướng**: bàn điều tra nói rõ **cái gì còn thiếu** (diễn giải bằng lời) thay
   vì bốn con số; màn hồ sơ vẫn giữ “Bước tiếp theo” theo hồi.
3. **Phản hồi tức thì**: thu thập có tiếng + `animate-reveal`; nối đúng có `thread`,
   nối sai có `deny`; mâu thuẫn có `clash` một nhịp.
4. **Đối chất**: từ phiếu vật chứng có nút “Đối chất với …” đi thẳng vào phòng thẩm
   vấn của người liên quan — giảm số bước từ 4 xuống 1.
5. **Giảm lặp**: 52 chủ đề đã được phân loại và rà ở Phase D (12 chủ đề mới thay thế
   nội dung trùng chức năng; `interro-full` xác nhận 0 nhánh rỗng).

---

## Motion system

Thêm bảy chuyển động có ngữ nghĩa riêng vào `tailwind.config.js`, không dùng một
kiểu fade cho tất cả:

| animation | dùng cho |
| --- | --- |
| `sheet` | tài liệu được đặt lên bàn (rơi + nghiêng rồi thẳng) |
| `stamp` | tem/dấu đóng xuống |
| `lineIn` | dòng lời khai hiện dần từ trái |
| `reveal` | vật chứng mới (nhịp sáng ngắn rồi ổn định) |
| `clash` | mâu thuẫn (một nhịp viền, không rung, không lặp) |
| `snap` | mốc thời gian vào khe |
| `turn` | lật câu hỏi kết luận |

Cộng với `fadeIn` (đổi màn), `fadeUp` (khối nội dung), `fileIn`, `pinIn`, `thread`,
`flicker`, `rainShift` đã có. `prefers-reduced-motion` đã tắt toàn bộ animation và
transition về 0.001ms.

**Không tái phạm lỗi containing block**: khung tab vẫn dùng fade thuần (comment ghi
rõ trong `CaseRoom.tsx`), modal `position: fixed` không bị cuộn theo trang.

---

## Kiểm thử (chạy lại sau khi sửa, không nới lỏng assertion)

| Bài | Kết quả |
| --- | --- |
| `logic-audit.mjs` | **AUDIT PASS** (0 lỗi) |
| `golden.mjs` | 66/66 vật chứng · 10 mâu thuẫn · 12 liên hệ · 13 mốc · **điểm 99** · `end-huyen-thoai` · ERRORS none |
| `interro-full.mjs` | 6 nhân vật · 104 lượt chủ đề · 34 đối chất · **nhánh rỗng 0** |
| `persist.mjs` | **PASS 28 / FAIL 0** |
| `summary.mjs` | **PASS 58 / FAIL 0** |
| `fresh.mjs` | 10/10 mục · không lỗi runtime |
| `smoke.mjs` | ERRORS: none |
| `play.mjs` | score 25 · `end-ngoai-cuoc` (đường chơi không đáp án) · ERRORS none |
| `path.mjs` | `bao-chia-khoa: true` · nhamo 8 hotspot sau mở khoá |
| `polish.mjs` | rows 22 · why blocks 13 · locked 0 · ERRORS none |
| `mobile.mjs` | ERRORS none · `scrollWidth = 390` ở 390px |
| `fontcheck.mjs` | 5/5 họ font nạp, italic nạp, không request lỗi |
| `tsc -b --force` | sạch |
| `npm run build` | ✓ **731.51 kB (gzip 213.15)** · CSS 58.50 kB (gzip 10.85) |
| `npm run lint` | 0 error · 33 warning |

Test được cập nhật **theo hành vi thật**, không xoá khẳng định nào:
- `play.mjs`: tiêu đề tab Vật chứng giờ là `h2` (trước là `h3`);
- `play.mjs`: lựa chọn kết luận chọn bằng `button[data-opt]` (trước bám vào
  `div.panel button.items-start` — class đã đổi khi tờ khai chuyển sang giấy).

---

## Còn chưa đạt / chưa làm

1. **Màn tổng kết + bộ xuất PNG chưa được thiết kế lại** (chỉ đổi font/màu theo token).
   Đây là màn còn lệch ngôn ngữ thiết kế nhiều nhất.
2. **Phân tích** mới đổi token, bố cục vẫn hai cột danh sách như cũ.
3. **Bảng ghim / Dòng thời gian / Hiện trường** giữ bản Phase D — chưa có hiệu ứng
   “kéo dây” khi nối thành công (chỉ có cue âm thanh + đổi màu dây).
4. **Âm thanh là tổng hợp**, không phải file thu thật: tiếng mưa/gió nghe “đều” hơn
   bản thu ngoài trời. Nếu muốn chất lượng phim, cần bổ sung file có giấy phép phù hợp.
5. **Chapter E2 giả thuyết (hypothesis) chưa thành hệ thống riêng**: hiện vẫn là
   “bước tiếp theo” + gợi ý theo tầng, chưa có bảng giả thuyết tự do cho người chơi.
6. **Chưa có animation riêng cho màn kết thúc** (cao trào) — mới có `turn` cho từng
   câu hỏi và `stamp` cho tem.
7. Kiểm tra cảm giác “chơi” vẫn dựa trên test tự động + ảnh chụp; chưa có buổi chơi
   thử với người thật để đo nhịp.

---

## Ảnh đối chiếu

| trước | sau |
| --- | --- |
| `test/shots/base/01-landing.png` | `test/shots/after/01-landing.png` |
| `test/shots/base/02-desk.png` | `test/shots/after/02-desk.png` |
| `test/shots/base/08-evidence.png` | `test/shots/after/08-evidence.png` |
| `test/shots/base/07-interro.png` | `test/shots/after/07-interro.png` |
| `test/shots/base/13-conclusion.png` | `test/shots/after/13-conclusion.png` |
| — | `test/shots/after/m-evidence-list.png`, `m-evidence-sheet.png` (mobile 390px) |

Chạy lại ảnh: `node test/baseline.mjs` và `node test/after-shots.mjs`
(dev server phải đang chạy ở `localhost:5173`).
