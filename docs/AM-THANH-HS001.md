# Âm thanh HS-001 — danh mục, cách trộn, và biên bản kiểm tra

Cập nhật: **Phase E3.1 (19/12/2025)**. Toàn bộ âm thanh trong game là **file thật nằm
trong repo** (`public/audio/…`), không URL ngoài, không tải từ mạng lúc chạy, không dùng
âm thanh phim/game có bản quyền. WebAudio chỉ làm bốn việc: giải mã, trộn (gain bus),
gửi reverb qua một convolver chung, và crossfade giữa các lớp.

Mọi file được sinh offline bằng `tools/audio_gen.py` (numpy + scipy + soundfile), tức là
tổng hợp tín hiệu số — **không** dùng oscillator realtime của WebAudio, không dùng
tiếng động viên kiểu arcade, không dùng drone bass rẻ tiền.

```
python3 tools/audio_gen.py                 # sinh toàn bộ (ir + ambience + music + sfx)
python3 tools/audio_gen.py --only sfx --name deny   # sinh lại đúng một file
```

---

## 1. Lớp nền (ambience) — 10 stem, stereo, 44.1 kHz

Mỗi file là **một lớp**, không phải "một không gian". Không gian là một bản phối của
nhiều lớp (mục 3). Nhờ vậy mưa chỉ là một lớp trong bốn, không bao giờ là toàn bộ.

| file | dùng làm gì | dài | dung lượng | RMS | peak | mối nối loop |
|---|---|---|---|---|---|---|
| `rain.ogg` | mưa ngoài trời, hạt to, có nền xa | 19.8 s | 194.9 KB | −21.2 dB | 0.41 | 0.004 |
| `rain-muffled.ogg` | mưa đã bị cửa kính chặn lại (phòng 04, phòng thu) | 19.0 s | 224.2 KB | −25.3 dB | 0.24 | 0.027 |
| `city-far.ogg` | rumble thành phố rất xa, xe cộ, còi hơi | 23.1 s | 283.1 KB | −30.9 dB | 0.22 | 0.041 |
| `alley-air.ogg` | gió lùa trong ngõ hẹp, tôn và mái tôn | 19.6 s | 223.4 KB | −31.7 dB | 0.13 | 0.013 |
| `water-drip.ogg` | nước nhỏ giọt lên mặt đá/bê tông | 24.0 s | 305.9 KB | −34.8 dB | 0.19 | 0.005 |
| `room-tone.ogg` | áp lực phòng kín, cộng hưởng tần thấp rất khẽ | 19.4 s | 238.5 KB | −30.7 dB | 0.14 | 0.019 |
| `hum-electrical.ogg` | ù 50 Hz của điện Việt Nam + hài, rất nhỏ | 19.6 s | 226.6 KB | −39.5 dB | 0.02 | 0.005 |
| `yard-night.ogg` | đêm ngoài sân: dế, côn trùng, không khí ẩm | 23.8 s | 307.4 KB | −35.3 dB | 0.13 | 0.016 |
| `vent.ogg` | gió trong ống thông gió (phòng thẩm vấn) | 19.6 s | 228.7 KB | −34.0 dB | 0.09 | 0.011 |
| `studio-tone.ogg` | phòng tiêu âm: tone khô, hẹp, tiếng máy rất xa | 19.6 s | 239.1 KB | −33.0 dB | 0.10 | 0.020 |

Đo trên chính file đã ship (không đo bản nháp): không file nào lệch DC (|mean| ≤ 0.0002),
mối nối đầu–cuối ≤ 0.041 nên loop không "bụp". Cả 10 stem đều là stereo thật (không
phải một kênh nhân đôi): lệch pha giữa hai kênh tạo chiều rộng khi nghe tai nghe.

## 2. Nhạc — 2 bản, tự viết cho dự án

| file | dùng ở đâu | dài | dung lượng | mô tả |
|---|---|---|---|---|
| `theme-main.ogg` | chỉ ở Landing (luôn nằm dưới mưa) | 46.0 s | 691.1 KB | piano thưa, ba nốt ngân, pad mờ; không giai điệu "anh hùng", không trống |
| `theme-resolution.ogg` | màn Kết luận / Hồ sơ khép lại | 34.0 s | 515.0 KB | cùng chất liệu nhưng chậm hơn, kết mở; không fanfare, không chúc mừng |

Cả hai đều dưới 25 % năng lượng ở tần thấp (bảng đo bên dưới), tức là không phải
"bass drone". Ở Landing, nhạc chỉ chiếm **31 %** năng lượng bản phối — mưa và thành phố
mới là nền, nhạc là lớp thứ năm.

| file | RMS | peak | trọng tâm phổ | < 200 Hz | > 4 kHz |
|---|---|---|---|---|---|
| theme-main | −22.0 dB | 0.48 | 2.5 kHz | 15 % | 0 % |
| theme-resolution | −21.7 dB | 0.53 | 3.0 kHz | 14 % | 0 % |

## 3. Bản phối theo không gian (ZONE_MIX)

Mỗi dòng là một bản phối thật: hệ số gain dưới đây là hệ số trộn, không phải gain
"cho đẹp". Cột cuối là kết quả đo của **bản phối sau khi trộn** (15 s đầu, cộng năng
lượng các lớp) — dùng để cân bằng giữa các màn, không phải để thay tai nghe.

| không gian | lớp (gain) | RMS bản phối | peak | phần nhạc |
|---|---|---|---|---|
| `landing` — Con ngõ 17 nửa đêm | rain .73 · city-far .36 · alley-air .31 · water-drip .25 · **theme-main .31** | −22.1 dB | 0.38 | 31 % |
| `alley` — Ngõ 17 ngoài trời | rain .71 · city-far .35 · water-drip .30 · yard-night .19 | −23.9 dB | 0.30 | 0 % |
| `room04` — Phòng 04 bên trong | rain-muffled .76 · room-tone .83 · hum-electrical .28 | −26.0 dB | 0.25 | 0 % |
| `yard` — Bãi giữ xe 17A | rain .62 · yard-night .55 · city-far .30 · water-drip .19 | −25.0 dB | 0.27 | 0 % |
| `studio` — Phòng thu Hạc Vàng | studio-tone 1.67 · rain-muffled .51 · hum-electrical .41 | −26.0 dB | 0.24 | 0 % |
| `interview` — Phòng thẩm vấn | vent 1.17 · room-tone .96 · hum-electrical .21 | −28.0 dB | 0.18 | 0 % |
| `desk` — Bàn điều tra | room-tone 1.26 · city-far .15 | −28.0 dB | 0.19 | 0 % |
| `conclusion` — Kết luận | room-tone .75 · **theme-resolution .50** | −23.7 dB | 0.33 | 87 % |

Chênh lệch toàn dải chỉ 6 dB (−22 → −28), nên chuyển từ Landing vào phòng thẩm vấn không
bị "hụt tiếng". Peak cao nhất 0.38, master 0.85 → còn headroom 6.6 dB, không clip.

## 4. Hiệu ứng theo hành động — 14 file

Không có "một tiếng click cho mọi nút". Mỗi hành động có chất liệu riêng, và những hành
động khác nghĩa không dùng chung file.

| file | dùng cho | dài | RMS | peak |
|---|---|---|---|---|
| `paper-flip.ogg` | mở một phiếu vật chứng / đổi góc nhìn | 0.4 s | −25.4 dB | 0.45 |
| `paper-place.ogg` | đặt hồ sơ xuống bàn, ghi nhận xong một bước giám định | 0.5 s | −24.4 dB | 0.46 |
| `folder-open.ogg` | mở hồ sơ nghi phạm / chuyển tập | 0.8 s | −26.9 dB | 0.49 |
| `pin.ogg` | ghim một tấm thẻ lên bảng | 0.2 s | −30.4 dB | 0.41 |
| `link-ok.ogg` | nối đúng hai mẩu tin | 0.8 s | −28.2 dB | 0.44 |
| `collect.ogg` | thu thập vật chứng | 1.1 s | −24.1 dB | 0.40 |
| `contradiction.ogg` | phát hiện mâu thuẫn / lời khai sụp | 1.2 s | −23.2 dB | 0.50 |
| `deny.ogg` | câu trả lời không đứng, lệnh sai (gõ mặt bàn, không phải buzzer) | 0.5 s | −26.7 dB | 0.27 |
| `stamp.ogg` | đóng dấu: chốt dòng thời gian, chốt kết luận | 0.5 s | −24.3 dB | 0.57 |
| `cassette-click.ogg` | bấm cơ cấu máy cassette | 0.6 s | −31.2 dB | 0.48 |
| `cassette-play.ogg` | băng chạy (mở phiếu băng, quét vùng bị xoá) | 2.4 s | −24.3 dB | 0.33 |
| `object-place.ogg` | đặt một vật xuống (đối chất, kéo thả) | 0.6 s | −26.3 dB | 0.52 |
| `reveal.ogg` | mở khoá suy luận | 1.4 s | −24.5 dB | 0.33 |
| `hover.ogg` | chạm nhẹ (rất khẽ, 0.09 s) | 0.1 s | −34.7 dB | 0.20 |

Bảng nối hành động → file nằm trong `SFX` ở `src/lib/audio.ts`. Những chỗ đã sửa trong
E3.1 để hết dùng chung một tiếng: giám định xong (paper-place + stamp), quét băng
(cassette), chọn mâu thuẫn (contradiction / deny), mở hồ sơ nghi phạm (folder), lời khai
đổi (contradiction / paper-place), chốt dòng thời gian và chốt kết luận (stamp).

## 5. Reverb

`ir/small-room.ogg` — impulse response 1.8 s của một phòng nhỏ (31.0 KB), dùng chung cho
mọi bus qua một `ConvolverNode`. Lượng gửi: `wetSend = 0.22`. Không có reverb riêng cho
từng lớp: một phòng, nhiều nguồn.

## 6. Cách phát (engine)

- **4 bus**: `master → destination`, và `ambience`, `music`, `sfx` nối vào master;
  `ambience` + `music` gửi thêm vào `wetSend → convolver → master`.
- **Chỉ sau thao tác đầu tiên**: `primeAudio()` gắn listener một lần cho
  `pointerdown/keydown/touchstart`; **trước đó không tạo AudioContext và không tải một
  byte âm thanh nào**. Đây là điều kiện để Safari/Chrome không chặn và cũng để không có
  tiếng nào phát khi người chơi chưa muốn.
- **Mỗi lớp** có gain riêng, pan riêng, độ trễ vào riêng (0–2.6 s) và thời gian fade
  riêng (2.2–4 s). Điểm bắt đầu của mỗi lần phát là ngẫu nhiên trong file → hai lần vào
  cùng một hiện trường không nghe y hệt nhau.
- **Đổi không gian**: lớp cũ fade ra trong 2 s trong khi lớp mới fade vào (crossfade),
  sau đó `stop()` — buffer không bị giữ lại khi rời đi.
- **Tab ẩn**: `visibilitychange` kéo master về 0 trong 0.3 s; quay lại thì trả về mức cũ.
- **Một bản tại một thời điểm**: gọi `playZone` lần nữa thì bản trước bị retire; nghe
  riêng một lớp (`previewStem`) thì bản phối nền bị dừng trước, không chồng.
- **Bus level**: đổi mức bằng ramp thủ công 160 ms theo từng khung hình, vì lịch
  `linearRampToValueAtTime` của Chrome giữ sự kiện đầu tiên khi hai lời gọi trùng thời
  điểm — đã gặp thật: tắt bus nhạc trong bàn trộn không có tác dụng. Ghi trực tiếp giá
  trị thì lần gọi sau luôn thắng.

## 7. Biên bản kiểm tra (Phase E3.1)

Đo lại từ file (mục 1, 2, 4) + kiểm thử hành vi bằng trình duyệt thật
(`node test/audio-e31.mjs`, 27 điểm):

| # | kiểm tra | kết quả |
|---|---|---|
| 01 | trước thao tác: 0 lớp phát, AudioContext = `none` | ✓ |
| 02 | sau khi bật tiếng: context `running`, master 0.85 | ✓ |
| 03 | landing: 5 lớp, có nhạc, có thành phố xa + gió ngõ | ✓ |
| 04 | phòng 04: mưa bị chặn + room tone + điện, **không** nhạc | ✓ |
| 05 | rời hiện trường: 6 lớp → 2 lớp, về không gian bàn điều tra | ✓ |
| 06 | tab ẩn: master = 0; quay lại: 0.85 | ✓ |
| 07 | bus nhạc tắt → 0; bus không gian tắt → 0 (độc lập nhau) | ✓ |
| 08 | nghe riêng một lớp: bản phối nền dừng trước, không chồng | ✓ |
| 09 | save có `music/musicOn/ambienceOn`; save kiểu E3 cũ được migrate | ✓ |
| 10 | 14 hiệu ứng, không trùng tên | ✓ |

Lỗi runtime trong suốt quá trình: không.
