# HỒ SƠ THIẾT KẾ — 001 · NGƯỜI BIẾN MẤT Ở NGÕ 17

> ⚠️ Tài liệu này chứa **toàn bộ lời giải**. Chỉ đọc khi bạn là người viết hoặc nối tiếp hồ sơ.
> Bản dành cho người chơi là `src/data/case001/logic.ts → solution`, mở sau khi kết luận.

---

## 1. Nguyên tắc thiết kế

1. **Không có trùng hợp vô lý.** Mỗi chi tiết kỳ lạ (đồng hồ dừng 23:17, chùm chìa khoá
   thiếu một cái, cái hầm không có trong bản vẽ phá dỡ) đều có lời giải, và lời giải đã được
   cài từ rất sớm.
2. **Không siêu nhiên, không thiên tài.** Không ai trong vụ án này thông minh hơn người
   chơi; chỉ là ai cũng có nhiều thứ để mất hơn người khác.
3. **Ai cũng nói dối, ai cũng có lý do.** Sáu nhân vật, sáu kiểu giấu. Không ai khai hết chỉ
   vì bị hỏi một câu — chỉ **vật chứng đối chất** mới bẻ được lời khai.
4. **Người vô can phải chứng minh được là vô can** bằng dữ kiện kiểm chứng (chiều cao,
   vết gỉ, tín hiệu điện thoại), không bằng lời khai của tác giả.
5. **Chi tiết gây nhiễu phải là hành vi thật.** Mọi red herring đều là hành vi có thật của
   một người thật — chỉ là hành vi của một tội khác.
6. **Không có người hùng.** Nạn nhân cũng là người đã mở cánh cổng.

---

## 2. Dàn nhân vật

| Nhân vật | Tuổi | Vai | Điều giấu kín | Vì sao nói dối |
| --- | --- | --- | --- | --- |
| **Nguyễn Minh Khải** | 32 | Nạn nhân — phóng viên điều tra báo *Tiếng Nói Đô Thị* | Năm 2013 (20 tuổi, sinh viên trọ gác xép 17A) nhận **5 triệu** để mở cổng sau cho Hiếu | Không nói dối ai — nhưng anh giấu *chính mình*: đã biết sự thật từ 2015 và im lặng 7 năm |
| **Nguyễn Minh Nguyệt** | 26 | Em gái — dược sĩ nhà thuốc đầu ngõ | 22:00 ngày 17/11 lấy 20 triệu trong ngăn kéo của anh; nợ nóng 118 triệu | Sợ bị coi là nghi phạm; sợ mất mặt |
| **Lê Thị Mơ** (thật: **Trần Thị Lụa**) | 64 | Tạp vụ/hàng xóm tầng trệt, bưng trà mỗi tối | Là "nạn nhân đã chết" của vụ cháy 2013; CMND giả từ 2017 | Đang sống dưới một danh tính đã chết |
| **Đỗ Trung Hiếu** | 33 | Chủ phòng thu Hạc Vàng — bạn thân 12 năm | Châm lửa kho 17A năm 2013 vì 20 triệu của Vinh | Sợ mất 12 năm làm người tử tế |
| **Trần Đức Vinh** | 58 | Giám đốc xây dựng, cò đất dự án Tân Hòa Complex | Ra lệnh đốt kho; **biết** trong kho có người; nợ bà Lụa 300 triệu | Sợ mất 1.100 tỷ |
| **Lê Quốc Bảo** | 48 | Trưởng ban quản lý khu tập thể | 2014 ký nghiệm thu lấp hầm; 2024 nhận **50 triệu** của Trường Sơn để lấp lại nắp hầm vừa lộ | Sợ mất chức, sợ lộ đường dây |
| **Phạm Văn Cúc** | 66 | Trông xe khu tập thể 31 năm | Thấy hai người đi qua sân lúc 02:00 ngày 18/11 | Sợ bị trả thù — và đã từng im lặng năm 2013 |

> **Người duy nhất nói thật trong cả vụ án là bác Cúc.** Đó là lý do lời khai của bác là
> mảnh ghép quan trọng nhất, và cũng là lý do câu hỏi q6 khó: người ta có xu hướng nghi
> ngờ chính người duy nhất không nói dối.

---

## 3. Mười hai năm trước — đêm 17/11/2013

- Biệt thự **17A** cuối ngõ 17 phố Tân Hòa, quận Hai Bà Trưng: năm hộ nghèo trú ngụ. Trong
  đó có **bà Trần Thị Lụa**, 52 tuổi, bán cơm bình dân ở sân trong, và con gái **Trần Thị
  Hạnh**, 21 tuổi.
- Bà Lụa làm **chủ hụi** cả ngõ: 31 hộ × 500.000đ/tháng = **420 triệu**.
  Tháng 9/2013, **Trần Đức Vinh** hứa mua lại căn nhà giá cao, đề nghị bà ứng trước
  **300 triệu**. Bà đưa. Hắn không trả.
- Vinh cần các hộ dọn đi. Tháng 10/2013 hắn gặp **Đỗ Trung Hiếu**, 21 tuổi, mẹ vừa xuất
  viện với khoản nợ 6,2 triệu, trả **20 triệu** để "đốt cái kho cho chúng nó sợ".
  Vinh nói trong kho không có ai. **Vinh biết là có** — bà Lụa đã kê giường tạm ở đó vì bị
  dọa đốt mấy đêm liền.
- Hiếu cần thêm một thứ: **cánh cổng sau**. Anh nhờ bạn thân — **Nguyễn Minh Khải**, 20
  tuổi, sinh viên, người giữ chìa cổng để khoá mỗi đêm — để cổng mở và đi vắng.
  Trả **5 triệu**. Khải đang cần tiền chạy thận cho bố. **Khải nhận tiền, mở cổng, đi về,
  không biết người ta sẽ đốt.**
- 22:40 — Hiếu viết vào sổ tay: *"Tôi đã làm điều tồi tệ nhất đời mình."* Rồi vẫn đi đốt.
- **23:17** — tổng đài 114 nhận tin cháy. Hạnh ở trong kho.
- 23:30 — **Vinh đến, tự tay kéo Hạnh ra vỉa hè**, nghe cô nói *"cứu mẹ cháu"*, rồi lên xe
  đi. Hạnh mất **04:10 ngày 18/11** tại Bạch Mai, bỏng 78%.
- Vụ án kết luận **"chập điện"** — trong khi gầm cầu thang **không có đường điện**.
  Biên bản có hai ghi chú viết tay bị bỏ qua.
- Bà Lụa sống sót, mất trắng 420 triệu của 31 hộ. Bốn giờ chiều hôm sau, bác sĩ ra nói
  "chị ạ". Bà đi ra, đứng ở cột điện trước cổng Bạch Mai, nghĩ tới ba mươi mốt gia đình —
  rồi bỏ đi. Bảy tháng sau bà về Hà Nội; **năm 2017 bà về đúng con ngõ ấy với cái tên
  Lê Thị Mơ**, CMND giả.

## 4. Mười hai năm sau — bốn ngày

- **Tháng 8/2025**: Khải, nay là phóng viên điều tra, nhận tin nhắn nặc danh:
  *"17A. Mười hai năm. Con gái bà Lụa chết không phải do chập điện."* Người gửi là bà Lụa.
  Bà chọn anh vì tin anh sẽ viết.
- Ba tháng sau, Khải dựng lại vụ án: biên bản 2013, sổ hụi, quy hoạch đất, hợp đồng của
  Hiếu với Trường Sơn. Anh **đã biết sự thật từ 2015** và im lặng bảy năm.
- **15/11**, 22:51: Khải bật đoạn băng ghi âm cuộc nói chuyện cho Hiếu nghe. Hiếu thú nhận,
  xin 48 giờ. Cuộn băng nằm lại trong túi Khải → sau này là **PY-01**.
- **17/11**:
  - 19:05 — Khải vào ngõ 17, tay cầm túi nilon (camera tiệm vàng).
  - 21:12 — **Nguyệt** lên phòng 04, mang khay trà.
  - 21:58–22:00 — Nguyệt mở ngăn kéo lấy 20 triệu (camera ghi bóng người 22:00, 22:04).
  - 22:04 — Nguyệt đi ra. Khoảng 22:20 cô nhìn thấy **bà Mơ bưng khay trà lên cầu thang**
    (chi tiết cô giấu).
  - 22:51 / 22:58 / 23:04 — ba lần liên lạc của Khải cho Hiếu và toà soạn.
  - **22:58 — bà Mơ lên phòng với tách trà có zolpidem.** Bà đã tin suốt 12 năm rằng Khải
    là người đốt nhà. Nhưng đêm đó Khải nói: *"Cháu xin lỗi cô. Vì cái cổng. Cháu mở cổng."*
  - 23:04 — điện thoại Khải tắt. 23:17 — **bài báo tự động đăng** (lịch hẹn sẵn 12 giờ
    trước, đúng mười hai năm, đúng phút).
  - **01:50** — bà Mơ dẫn Khải xuống, qua sân, ngang chõng bác Cúc
    (*"sột soạt, sột soạt, đều như đếm nhịp"*). Hai người không phải Khải và không phải
    người cao 1,75 m.
  - **02:00 — bác Cúc thấy hai người đi qua sân**, một người đặt tay lên vai người kia
    (`t_cuc_1`). Đây là lời khai duy nhất trong vụ án là sự thật.
  - **02:12–02:18** — một người **cao 1,75–1,80 m dắt xe máy** đi ra cổng ngõ, **không chở
    theo ai** (`f06`). Khải cao 1,68 m, Mơ 1,52 m, Nguyệt 1,58 m → **Khải chưa từng rời
    khỏi ngõ 17**. Đây là bằng chứng phủ định, không phải hung thủ.
  - **02:14–05:00** — bà Mơ mang cơm, nước, chăn xuống hầm. Bà nói: *"Cháu viết ra đi. Rồi
    cháu ra bằng cửa chính."*
  - **05:00** — **Hiếu** nghe tiếng thở dưới nắp hầm, tưởng là chuột, **đậy nắp lại** rồi
    bỏ đi. Áo khoác dính bùn đỏ (`y04`).
  - **09:20 ngày 20/11** — đội cứu hộ phá cửa phòng 04 **từ ngoài vào**. "Khoá trái từ bên
    trong" chỉ là ảo giác: then tự chốt kẹt từ tháng 10, phiếu sửa chữa 214/2025 chưa xử lý.
  - **10:40 ngày 20/11** — Khải được đưa ra khỏi hầm, còn sống.

### Ba câu hỏi mà hồ sơ muốn người chơi tự trả lời

1. **Vì sao bà Mơ giữ Khải sống?** Vì bà vừa phát hiện mình đã nghi oan cho anh 12 năm, và
   vì ngoài kia có một người đàn ông đang giữ 1.100 tỷ, một người khác đang cầm 480 triệu.
   Một nhân chứng còn sống phải được giấu ở nơi không ai giấu. Đây là hành vi phạm pháp —
   và cũng là hành vi duy nhất trong cả vụ án được làm *vì muốn một người sống*.
2. **Vì sao đồng hồ dừng 23:17?** Không phải dấu vết vật lý — Khải **lên dây lại** để nó
   dừng đúng phút vụ cháy, như một mật mã cho người đến sau.
3. **Vì sao bài báo quan trọng hơn vụ mất tích?** Vì nó lên sóng lúc 23:17, **trước** khi
   Khải bị dẫn xuống hầm. Mọi thứ bà Lụa làm trong bốn ngày sau đó là để bảo vệ một sự
   thật đã không còn cần bảo vệ nữa. Bà không biết điều đó.

---

## 5. Chuỗi mở khoá (bắt buộc đúng thứ tự)

```
3 hiện trường mở: phong04 · baixe · studio
   ├─ y10 (camera ngõ)  ──đối chất Nguyệt──▶ cờ nguyet-thay-mo ─┐
   └─ y01 (nắp hầm)     ──hỏi Cúc về đêm 2013──▶ t_cuc_1        │
                            └──đối chất Bảo──▶ bao-chia-khoa ────┤
                                                                 ▼
                                              hiện trường nhamo (8 vị trí)
                                    m01 · m07 · r02 · s06 · s08 · y01 · y08 …
                                                                 │
                                                                 ▼
                                        giám định: f01 → f05 → f03 → f07
```

- **Phòng 02 (`nhamo`)** cần **hai** cờ độc lập: `nguyet-thay-mo` **và** `bao-chia-khoa`.
  Đây là chốt chống nhảy cóc, và cũng là chỗ dễ hỏng nhất — đã có test tự động
  (`test/path.mjs`).
- **Giám định** là mini-game thật, không phải nút bấm: kéo đầu đọc băng qua vùng từ tính,
  ghép mẫu đất/sợi vải, so mẫu chữ. Sai ba lần thì phải quay lại thu thêm vật chứng.

---

## 6. Red herring và lý do tồn tại

| Manh mối | Vẻ ngoài buộc tội | Sự thật |
| --- | --- | --- |
| Nan sắt chuồng cọp bị nứt (`r05`) | Lối thoát duy nhất khỏi phòng khoá | Vết gỉ 5–7 năm. Bẫy dễ mắc nhất hồ sơ |
| 20 triệu trong ngăn kéo thiếu | Nguyệt giết vì tiền | Nguyệt lấy tiền **trước** khi Khải mất tích gần 4 giờ |
| Bao Marlboro trong gạt tàn | Hiếu ở hiện trường đêm đó | Hiếu đến **sau**, 05:00, và chỉ đậy nắp |
| 50 triệu của Trường Sơn | Bảo dàn xếp vụ mất tích | Bảo chỉ lấp hầm để che vụ đào móng |
| Khoảng trống camera 24 phút (`y10`) | Kẻ bắt cóc xoá camera | Mất nguồn điện do mưa. Tin đây là xoá dấu vết thì sẽ bỏ qua khung 02:14 |
| Xe Vinh rời ngõ 23:40 | Vinh bắt cóc Khải lúc 23:40 | Vinh về trước; Khải bị dẫn đi lúc 01:50 |
| Cưa sắt trong hộp đồ nghề Hiếu (`s06`) | Hung khí | Vết kim loại trắng là bê tông, không phải sắt |
| Ảnh Hiếu – Khải (`s09`) | Bằng chứng của tội ác | Bằng chứng của một tình bạn thật |
| Viện phí mẹ Hiếu 2013 (`s04`) | Động cơ đốt nhà | Động cơ không phải bằng chứng |

---

## 7. Tám câu hỏi kết luận

| # | Câu hỏi | Đáp án | Điểm |
| --- | --- | --- | --- |
| q1 | Chuyện gì thực sự xảy ra với Khải đêm 17/11? | **c** — bị chuốc thuốc, dẫn xuống hầm và giữ lại, không hề rời khu tập thể | 20 |
| q2 | Ai đã giữ Khải lại? | **d** — Lê Thị Mơ | 15 |
| q3 | Ai chịu trách nhiệm cái chết của Hạnh 2013? | **c** — Hiếu (trực tiếp), Vinh (chủ mưu), Khải (mở cổng) | 15 |
| q4 | Động cơ thật của người giữ Khải? | **c** — buộc anh viết ra sự thật, giữ anh ở nơi duy nhất không ai tìm | 15 |
| q5 | Vì sao phòng 04 như bị khoá trái từ trong? | **b** — then tự chốt kẹt, có chìa P.04, không ai khoá từ trong | 10 |
| q6 | Lời khai nào là giả? | **a, b, c, d, f** — chỉ lời bác Cúc là thật | 15 |
| q7 | Chuyện gì xảy ra với bài điều tra? | **b** — đã tự đăng lúc 23:17, trước khi Khải bị dẫn xuống hầm | 10 |
| q8 | Chọn tối đa 5 vật chứng then chốt | nhóm đúng: `r02 m01 m08 r06 y08 y01 m06 f01` | 20 |

Tổng điểm kết luận = **38 / 100**: sáu câu trắc nghiệm cộng theo tỉ lệ trọng số (30 điểm),
câu chọn vật chứng được điểm từng phần (8 điểm). Phần còn lại: vật chứng 22, liên hệ bảng
ghim 14, mâu thuẫn 14, dòng thời gian 12.

---

## 8. Năm kết thúc

| Điểm | Tên | Nội dung |
| --- | --- | --- |
| 0 | **NGƯỜI NGOÀI CUỘC** | Hồ sơ đóng lại với kết luận sai: Khải "bỏ trốn do áp lực". Bà Mơ tiếp tục bưng trà cho người thuê mới mỗi tối, đến khi bà mất năm 2031. |
| 35 | **BẢN BÁO CÁO CHƯA ĐỦ** | Tìm ra cái hầm, tìm thấy Khải còn sống — nhưng không chứng minh được ai dẫn anh xuống. 2013 vẫn là "chập điện". Mơ án treo. Hiếu không bị nhắc tên. |
| 55 | **HỒ SƠ KHÉP LẠI — GẦN NHƯ** | Ghép được gần hết, còn thiếu 23:17 là giờ bài báo lên sóng, không phải giờ Khải biến mất. |
| 75 | **SỰ THẬT KHÔNG BIẾN MẤT** | Dựng lại toàn bộ 12 năm. Khải ra khỏi hầm 10:40 ngày 20/11: *"Bà ấy cho tôi ăn cơm mỗi ngày. Các anh đừng làm bà ấy đau."* |
| 92 | **MỖI BÍ MẬT ĐỀU ĐỂ LẠI DẤU VẾT** | Không bỏ sót vật chứng nào. Tìm ra cả điều Khải không biết khi uống tách trà: bài báo đã lên sóng từ 23:17. |

---

## 9. Ý đồ chơi

- Người chơi **không bao giờ được kể** Mơ = Lụa. Họ phải tự thấy: người thứ năm trong ảnh
  2013 (`f07`), CMND cấp 2017, và câu *"cháu ấy đang ở đâu?"* khi bà nhắc tới Hạnh.
- Khoảnh khắc "à" được đặt ở **tab Dòng thời gian**: khi hai mốc `02:00` và `02:12` nằm
  cạnh nhau, người chơi tự nhận ra Khải không phải người đi ra — không ai nói với họ.
- Kết thúc tốt nhất **không** phải "bắt được hung thủ", mà là "hiểu được vì sao".
- Ba lần chơi lại vẫn còn thứ để thấy: `r05` và `y10` chỉ có nghĩa khi bạn đã đọc `f06`;
  `t_cuc_2` chỉ mở sau khi bạn đã nghe bác Cúc kể về năm 2013.

### Hỏi lại trong thẩm vấn

- Chủ đề đã hỏi được lưu vào hồ sơ (`askedTopics`), nên dấu ✓ còn nguyên sau khi tải lại trang.
- Hỏi lại một chủ đề khi chưa có gì mới: nhân vật nhắc lại **bằng giọng riêng** (`repeats`),
  không lặp nguyên văn lời khai cũ.
- Hỏi lại khi căn cứ mới đã mở một nhánh khác: nhánh mới được nói tiếp, nút chủ đề hiện nhãn
  **“hỏi lại”** để người chơi biết đáng quay lại. Mỗi nhánh chỉ nói một lần trong phiên.

### Bàn điều tra (Dashboard)

Dashboard được viết lại thành bàn giấy của điều tra viên, không phải bảng điều khiển:

- Hồ sơ đang mở: tiến độ, điểm, nhật ký gần đây, nút tiếp tục / xem lại kết thúc.
- *Việc còn lại*: mâu thuẫn chưa đối chiếu, liên hệ chưa nối, tài liệu chưa đọc, hiện trường
  chưa tiếp cận, nhân chứng chưa hỏi câu nào — chỉ là số đếm, không gợi ý lời giải.
- *Hiện trường*: từng địa điểm đã tiếp cận hay còn phong toả, đã khám bao nhiêu vị trí.
- *Dấu ghi nhận*: các mốc trong hồ sơ, hiển thị như dấu đã đóng, không phải cúp thành tích.

### Hình ảnh

Chân dung nhân vật là **ảnh hồ sơ ngược sáng**: silhouette tối, viền sáng từ đèn bàn, hạt phim,
khung ảnh giấy. Vẽ bằng SVG nội tuyến (không tải ảnh ngoài), nên ảnh hiện đúng cả khi xem
offline và không làm nặng bundle.

---

## Ảnh tổng kết

### Vì sao không có hệ thống cuộc thi trong website

Website không có đăng ký, không có bảng xếp hạng, không có kênh nộp bài, không có ban tổ chức.
Điểm điều tra và ảnh tổng kết là của riêng người chơi — để lưu lại hoặc chia sẻ. Mọi mã liên
quan tới thi đấu, chấm bài phía server, người thắng đã bị xoá khỏi repo.

### Ảnh tổng kết phải chứa gì

Ảnh được sinh ra từ chính trạng thái đã chơi, nên nó là bản ghi trung thực của lượt chơi:

| Thành phần | Vì sao có |
| --- | --- |
| Mã hồ sơ + tên hồ sơ | Xác định đúng vụ án |
| Điểm điều tra + bảng điểm 5 mục | Thấy mức độ hoàn thành thật |
| 8 chặng suy luận | Thấy người chơi đi đúng đường, không đoán mò |
| Vật chứng then chốt đã thu thập | Thấy đã chơi qua hiện trường |
| Mâu thuẫn then chốt đã đối chiếu | Thấy đã thẩm vấn và bắt mâu thuẫn |
| Kết luận: người / động cơ / diễn biến | Nội dung để đối chiếu đáp án |
| Dấu ✓/✕ cạnh kết luận | Thấy ngay người chơi khớp hay lệch đáp án |

Giờ trên máy người chơi chỉ ghi “tham khảo”; không có mốc thời gian nào dùng để so ai trước ai.

### Cách ảnh được tạo

`src/lib/poster.ts` vẽ trực tiếp bằng Canvas 2D: vẽ nháp một lần để đo chiều cao thật, rồi
vẽ lại trên canvas đúng kích thước — nên ảnh không bao giờ bị cắt chữ và cũng không có
khoảng trắng thừa. Không dùng `html2canvas` hay dịch vụ ngoài.

### Phạm vi sản phẩm sau khi tái cấu trúc

- Chỉ còn **một vụ án**: HS-001. Không có danh sách hồ sơ, teaser hồ sơ tương lai, nút chuyển
  hồ sơ hay bảng xếp hạng. Điểm điều tra là của riêng người chơi.
- Bản nháp hệ thống thi đấu tự động (SQLite, OAuth2, chấm bài phía server, khoá đáp án riêng)
  **đã được xoá khỏi repo** cùng các bài kiểm thử API tương ứng; không còn mã chết trong bundle.
- Những gì được giữ lại có chủ đích: persistence `himorie.hoso.v1`, toàn bộ logic HS-001,
  bộ xuất ảnh PNG, và các script kiểm thử còn giá trị.

### Kiểm tra tính nhất quán của hồ sơ

`test/logic-audit.mjs` đọc thẳng dữ liệu vụ án và chặn các lỗi logic: vật chứng không có nguồn,
cờ điều kiện không bao giờ bật, chủ đề thẩm vấn không bao giờ mở, vật chứng không bao giờ lấy
được, timeline đi ngược, mâu thuẫn nhắc tên người không có trong hồ sơ, kết thúc thiếu hậu quả,
chặng suy luận không dẫn vật chứng. Đây là "bảng logic nội bộ" ở dạng chạy được.
