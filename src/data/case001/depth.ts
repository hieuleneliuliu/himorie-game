import type { Clue, DossierEntry, Hotspot, Scene, Suspect } from '../../types';
import { psyches } from './psychology';

// ═══════════════════════════════════════════════════════════════
// HỒ SƠ 001 — TẦNG CHIỀU SÂU
// Bổ sung (không ghi đè) dữ liệu gốc: nguồn gốc vật chứng, quan hệ giữa các
// vật chứng, giả thuyết được hỗ trợ/bác bỏ, ghi chú "đọc lại hiện trường",
// và hồ sơ nhân vật mở dần theo tiến trình điều tra.
// Mọi điều kiện ở đây chỉ tham chiếu dữ liệu đã có trong hồ sơ.
// ═══════════════════════════════════════════════════════════════

type Meta = Pick<Clue, 'origin' | 'timeRef' | 'links' | 'supports' | 'refutes'>;

export const clueMeta: Record<string, Meta> = {
  // ── Hiện trường phòng 04 ──────────────────────────────────
  r01: {
    origin: 'Đồng hồ để bàn hiệu Seiko, mặt kính nứt, pin còn tốt.',
    timeRef: '23:17 ngày 17/11/2025',
    links: ['r07', 'e8'],
    supports: ['Căn phòng được sắp đặt để người ta tin Khải biến mất lúc 23:17.'],
    refutes: ['Khải bị tấn công ngay tại bàn làm việc — không có dấu vết giằng co nào quanh bàn.'],
  },
  r02: {
    origin: 'Kệ cửa sổ, hai tách sứ men trắng — loại tách dùng chung của khu tập thể.',
    timeRef: 'Trà còn ấm khi phá cửa lúc 09:20 ngày 20/11',
    links: ['m01', 'r10', 'f03'],
    supports: ['Có người ngồi uống cùng Khải trong phòng đêm 17/11.', 'Khải không tự pha trà cho mình rồi bỏ đi.'],
    refutes: ['Khải uống trà một mình như mọi tối — luôn có hai tách trong nhà chỉ khi có khách.'],
  },
  r03: {
    origin: 'Đầu cassette trong khay máy ghi âm cũ của Khải, vỏ nhựa không nhãn.',
    timeRef: 'Cuộn băng được nạp vào máy trước 23:04',
    links: ['s08', 'f01'],
    supports: ['Khải đã ghi lại một cuộc nói chuyện trong phòng đêm 17/11.'],
    refutes: ['Cuộn băng là băng trắng chưa dùng — mặt băng đã bị xoá nhưng còn vết đầu từ đọc.'],
  },
  r04: {
    origin: 'Ảnh chụp tháng 6/2013 tại sân Nhà 17A, in tại hiệu ảnh phố Huế.',
    timeRef: 'Mùa hè 2013 — năm tháng trước vụ cháy',
    links: ['f02', 'f07', 's09', 'm09'],
    supports: ['Năm người trong ảnh là những người có mặt ở 17A trước vụ cháy.'],
    refutes: ['Bức ảnh là kỷ niệm vô hại — mặt sau có nét chữ không phải của Khải.'],
  },
  r05: {
    origin: 'Cửa sổ phòng 04, song sắt chuồng cọp còn nguyên vít.',
    timeRef: 'Không thay đổi từ khi niêm phong',
    links: ['r06', 'y10'],
    supports: ['Không ai ra khỏi phòng 04 qua cửa sổ.'],
    refutes: ['Khải trốn ra ngoài bằng cửa sổ rồi khoá cửa từ trong.'],
  },
  r06: {
    origin: 'Cửa gỗ một cánh, khoá bi và then cài tự chốt kiểu cũ.',
    timeRef: 'Phá cửa 09:20 ngày 20/11/2025',
    links: ['f08', 'f03'],
    supports: ['Cửa có thể "tự khoá" khi đóng mạnh nếu then cài kẹt — không cần ai khoá từ bên trong.'],
    refutes: ['Có người khoá trái cửa từ bên trong sau khi Khải mất tích.'],
  },
  r07: {
    origin: 'Bàn làm việc, ngăn kéo tiền khoá hờ.',
    timeRef: '22:00 ngày 17/11/2025',
    links: ['t_nguyet_1', 'r01'],
    supports: ['Có người đã mở ngăn kéo này ngay trong đêm 17/11.'],
    refutes: ['Phòng bị cướp — mọi thứ có giá trị khác vẫn còn nguyên.'],
  },
  r11: {
    origin: 'Gầm giường, dép và một túi nilon đựng thuốc lá.',
    timeRef: 'Trước 23:04 ngày 17/11',
    links: ['y09', 'r12'],
    supports: ['Khải về phòng và ở lại — đồ cá nhân không bị mang đi.'],
    refutes: ['Khải rời đi trong đêm để trốn — anh sẽ mang dép và thuốc theo.'],
  },
  r12: {
    origin: 'Tủ quần áo, một ngăn trống chỗ treo áo khoác xám.',
    timeRef: 'Đêm 17/11/2025',
    links: ['y09'],
    supports: ['Khải ra khỏi phòng bằng chân, mặc áo khoác, không mang điện thoại.'],
    refutes: ['Anh bị cưỡng chế mang đi ngay tại giường ngủ.'],
  },

  // ── Bãi xe / nền 17A ─────────────────────────────────────
  y01: {
    origin: 'Nắp bê tông 70×70cm không có trong bản vẽ phá dỡ 2014.',
    timeRef: 'Bị đậy kín ít nhất từ 18/11/2025 05:00',
    links: ['y07', 'y08', 'f04', 'r06'],
    supports: ['Dưới nền Nhà 17A cũ có một không gian bị che giấu có chủ đích.'],
    refutes: ['Nắp hầm là hố ga của công trình đào đường tháng 10/2025.'],
  },
  y02: {
    origin: 'Lối cỏ giẫm nát giữa bãi xe và cửa sau dãy B.',
    timeRef: 'Hình thành trong nhiều tuần trước 17/11',
    links: ['y01', 't_cuc_2'],
    supports: ['Có người đi lại thường xuyên giữa cửa sau và nắp hầm.'],
    refutes: ['Đường mòn do công nhân đào ống nước tháng 10/2025 tạo ra.'],
  },
  y03: {
    origin: 'Xe đẩy tay của tổ bảo vệ, bánh trước bị xịt.',
    timeRef: 'Không dùng được trong đêm 17/11',
    links: ['y08'],
    supports: ['Không ai dùng xe đẩy để chở đồ nặng ra khỏi khu tập thể.'],
    refutes: ['Thi thể hoặc đồ đạc bị chở đi bằng xe đẩy trong đêm.'],
  },
  y07: {
    origin: 'Rãnh ống nước đào tháng 10/2025, đất đỏ đổ hai bên.',
    timeRef: 'Tháng 10/2025',
    links: ['f03', 'f04'],
    supports: ['Đất đỏ quanh nắp hầm là đất đào lên, không phải đất nền cũ.'],
    refutes: ['Vết đất đỏ trên chân Hiếu sáng 18/11 có nguồn gốc khác.'],
  },
  y08: {
    origin: 'Dây thừng 6m và can nước 20 lít đặt cạnh nắp hầm.',
    timeRef: 'Sau 02:00 ngày 18/11/2025',
    links: ['t_mo_4', 'y01'],
    supports: ['Có người đã xuống hầm và cần nước đưa xuống theo.'],
    refutes: ['Cái hầm trống, không ai ở dưới đó trong bốn ngày.'],
  },
  y09: {
    origin: 'Đôi dép lê nam cỡ 40, đế dính bùn đỏ khô.',
    timeRef: 'Rơi tại chỗ trước rạng sáng 18/11',
    links: ['r11', 't_cuc_2'],
    supports: ['Người đi chân đất hoặc đi dép khác đã rời khỏi đây; dép của Khải ở lại.'],
    refutes: ['Khải tự đi ra khỏi khu tập thể — dép của anh còn nằm lại.'],
  },
  y10: {
    origin: 'Camera tiệm vàng Kim Hưng, góc nhìn trùm đầu ngõ 17.',
    timeRef: '19:05 · 21:12 · 22:04 ngày 17/11 · 02:14 ngày 18/11',
    links: ['f06', 't_nguyet_1'],
    supports: ['Không có khung hình nào cho thấy Khải rời khỏi ngõ 17.'],
    refutes: ['Khải bị đưa ra khỏi ngõ bằng xe máy lúc 02:14.'],
  },

  // ── Phòng thu Hạc Vàng ───────────────────────────────────
  s03: {
    origin: 'Kẹp hợp đồng da, ba bản hợp đồng thu âm với công ty Trường Sơn.',
    timeRef: 'Ký tháng 3/2025, tổng 480 triệu',
    links: ['f05', 't_bao_3'],
    supports: ['Hiếu có quan hệ làm ăn trực tiếp với Vinh trong năm 2025.'],
    refutes: ['Hiếu chỉ là bạn thân, không dính dáng tới công việc của Vinh.'],
  },
  s07: {
    origin: 'Điện thoại thứ hai, sim rác, giấu trong ngăn kéo dưới sổ tay.',
    timeRef: 'Phát sinh liên lạc với Vinh từ 09/2025',
    links: ['f05', 't_hieu_3'],
    supports: ['Hiếu và Vinh giữ một kênh liên lạc riêng, ngoài công việc.'],
    refutes: ['Hiếu đã cắt liên lạc với Vinh sau khi Khải mất tích.'],
  },
  s08: {
    origin: 'Máy xoá băng từ tính hiệu Sony, đầu xoá còn ấm khi khám.',
    timeRef: 'Dùng trong khoảng 23:30 ngày 17/11 – 01:00 ngày 18/11',
    links: ['r03', 'f01'],
    supports: ['Cuộn băng trong phòng 04 đã bị xoá bằng thiết bị này.'],
    refutes: ['Cuộn băng bị hỏng tự nhiên hoặc bị xoá từ xa.'],
  },
  s09: {
    origin: 'Ảnh chụp chung 2013 dán trong sổ tay, cùng khổ với ảnh ở phòng 04.',
    timeRef: 'Mùa hè 2013',
    links: ['r04', 'f07'],
    supports: ['Hiếu giữ bản sao của bức ảnh năm người — anh biết người thứ năm là ai.'],
    refutes: ['Bức ảnh chỉ tồn tại duy nhất một bản trong phòng Khải.'],
  },

  // ── Phòng 02 (bà Mơ) ─────────────────────────────────────
  m03: {
    origin: 'Bàn thờ nhỏ, ảnh thờ một cô gái trẻ, không ghi năm mất.',
    timeRef: 'Ảnh chụp 2013, hương còn mới',
    links: ['r04', 't_cuc_3'],
    supports: ['Người trong ảnh thờ là Trần Thị Hạnh — người chết trong vụ cháy 2013.'],
    refutes: ['Bà Mơ là người ngoài, không liên quan tới gia đình Hạnh.'],
  },
  m08: {
    origin: 'Bộ chìa khoá dự phòng phòng 04, móc nhựa ghi "B-04".',
    timeRef: 'Nhận từ Lê Quốc Bảo, tháng 9/2025',
    links: ['t_bao_2', 'r06'],
    supports: ['Bà Mơ có thể vào phòng 04 mà không cần Khải mở cửa.'],
    refutes: ['Phòng 04 chỉ có một chìa khoá duy nhất do Khải giữ.'],
  },
  m09: {
    origin: 'Sổ theo dõi hụi 2013, chữ viết của Trần Thị Lụa.',
    timeRef: '2012 – 2013',
    links: ['f02', 'r04'],
    supports: ['Nét chữ trên tờ giấy trong phòng 04 trùng với sổ hụi của bà Lụa.'],
    refutes: ['Người viết tờ giấy đó là Khải hoặc Hiếu.'],
  },

  // ── Pháp y / kỹ thuật ────────────────────────────────────
  f01: {
    origin: 'Phòng lab âm thanh, phục hồi từ vùng từ tính còn sót của cuộn băng.',
    timeRef: 'Nội dung ghi trong đêm 17/11/2025',
    links: ['r03', 's08', 't_hieu_3'],
    supports: ['Trong phòng 04 có hai người nói chuyện; người thứ hai là phụ nữ lớn tuổi.'],
    refutes: ['Khải ở một mình trong phòng cho tới khi bị bắt đi.'],
  },
  f02: {
    origin: 'Giám định nét chữ mặt sau bức ảnh, đối chiếu hai mẫu so sánh.',
    timeRef: 'Viết sau 2013',
    links: ['r04', 'm09'],
    supports: ['Dòng chữ "đừng để nó chết lần nữa" do Trần Thị Lụa viết.'],
    refutes: ['Dòng chữ là của Khải — anh không biết bà Mơ là ai trước tháng 11/2025.'],
  },
  f03: {
    origin: 'Đối chiếu mẫu bùn đỏ và sợi vải mắc ở then cửa.',
    timeRef: 'Bùn khô trong khoảng 6 giờ trước khi khám',
    links: ['y07', 'r06'],
    supports: ['Người cuối cùng rời phòng 04 đã đi qua rãnh đất đỏ quanh nắp hầm.'],
    refutes: ['Vết bùn trên then cửa có từ trước đêm 17/11.'],
  },
  f04: {
    origin: 'Lệnh mở hầm, thi hành 22/11/2025.',
    timeRef: 'Hầm tồn tại từ trước 1995',
    links: ['y01', 'y08', 't_mo_4'],
    supports: ['Khải bị giữ trong hầm từ rạng sáng 18/11 tới 22/11.'],
    refutes: ['Khải đã chết hoặc bị đưa ra khỏi khu tập thể trong đêm 17/11.'],
  },
  f05: {
    origin: 'Log hệ thống toà soạn Tiếng Nói Đô Thị.',
    timeRef: 'Bài hẹn giờ đăng 23:17 ngày 17/11/2025',
    links: ['e8', 's03'],
    supports: ['Bài điều tra vẫn lên sóng dù Khải đã mất liên lạc từ 23:04.'],
    refutes: ['Vinh mua được toà soạn và chặn bài — bài đã đăng đúng hẹn.'],
  },
  f06: {
    origin: 'Xử lý khung hình 02:14, so chiều cao với hồ sơ nhân thân.',
    timeRef: '02:14 ngày 18/11/2025',
    links: ['y10', 'e11'],
    supports: ['Người rời ngõ lúc 02:14 cao 1,75–1,80m — không phải Khải (1,68m).'],
    refutes: ['Khải rời khỏi ngõ 17 bằng xe máy trong đêm 17/11.'],
  },
  f07: {
    origin: 'Ghép ảnh chân dung 2013 với người thứ năm trong ảnh.',
    timeRef: 'Ảnh 2013 ↔ hồ sơ 2025',
    links: ['r04', 's09'],
    supports: ['Người thứ năm trong ảnh là Trần Đức Vinh — chủ đầu tư dự án 17A.'],
    refutes: ['Người thứ năm là người ngoài, không liên quan tới vụ cháy.'],
  },
  f08: {
    origin: 'Trích lục hồ sơ phá dỡ 2014 và biên bản nghiệm thu phần ngầm.',
    timeRef: 'Tháng 3/2014',
    links: ['r06', 't_bao_1'],
    supports: ['Cái hầm được giữ lại khi phá dỡ, và Lê Quốc Bảo đã ký biên bản nghiệm thu.'],
    refutes: ['Bảo không biết có hầm — hợp đồng phá dỡ đã lấp toàn bộ phần ngầm.'],
  },

  // ── Manh mối đánh lạc hướng ──────────────────────────────
  r09: {
    origin: 'Thùng rác phòng 04.',
    timeRef: 'Trước 20/11/2025',
    links: ['r10'],
    supports: [],
    refutes: ['Có dấu hiệu dọn dẹp hiện trường — rác vẫn là rác thường ngày.'],
  },
  r10: {
    origin: 'Gạt tàn cạnh cửa sổ.',
    timeRef: 'Đêm 17/11/2025',
    links: ['r02'],
    supports: [],
    refutes: ['Có người lạ hút thuốc trong phòng — chỉ có đầu lọc Thăng Long của Khải.'],
  },
  // ── Bổ sung: toàn bộ vật chứng còn lại ───────────────────
  r08: {
    origin: 'Kệ sách, ba cặp hồ sơ photo vụ cháy 17A năm 2013.',
    timeRef: 'Photo tháng 9/2025',
    links: ['f08', 'r04'],
    supports: ['Khải đã chuẩn bị bài điều tra về 17A từ nhiều tháng trước.'],
    refutes: ['Khải chỉ tình cờ nhắc tới 17A trong bài viết.'],
  },
  y04: {
    origin: 'Thùng rác sau dãy B, áo khoác xám gấp gọn.',
    timeRef: 'Sau 02:00 ngày 18/11/2025',
    links: ['r12', 'y09'],
    supports: ['Có người đã lấy áo khoác của Khải ra khỏi phòng và vứt đi để gây nhiễu.'],
    refutes: ['Khải mặc áo khoác ra khỏi khu tập thể.'],
  },
  y05: {
    origin: 'Hoa cúc trắng và ba nén hương trên nền Nhà 17A cũ.',
    timeRef: 'Hương tàn trong khoảng 20–22/11/2025',
    links: ['m03', 'y06', 't_cuc_3'],
    supports: ['Có người cúng ai đó ở nền nhà cũ trong đúng những ngày Khải mất tích.'],
    refutes: ['Hoa hương là của khách đi đường, không liên quan hồ sơ.'],
  },
  y06: {
    origin: 'Phiến đá khắc chữ đặt sát nền nhà cũ.',
    timeRef: 'Đặt tại chỗ từ năm 2014',
    links: ['m03', 'y05'],
    supports: ['Người đặt phiến đá biết chính xác ai đã chết trong đám cháy 2013.'],
    refutes: ['Vụ cháy 2013 không có người chết trong nhà.'],
  },
  s01: {
    origin: 'Bàn trộn âm và máy tính trong phòng thu Hạc Vàng.',
    timeRef: 'File ghi âm 15/11/2025',
    links: ['s02', 't_hieu_3'],
    supports: ['Hiếu đã ghi âm cuộc nói chuyện với Khải ngày 15/11 rồi xoá file.'],
    refutes: ['Hiếu và Khải không gặp nhau trong tuần cuối.'],
  },
  s02: {
    origin: 'Kệ băng cassette, cùng loại vỏ với cuộn băng trong phòng 04.',
    timeRef: 'Mua theo lô năm 2024',
    links: ['r03', 's08'],
    supports: ['Cuộn băng trong phòng 04 có thể đã đi qua phòng thu này.'],
    refutes: ['Cuộn băng là vật duy nhất thuộc loại đó trong khu tập thể.'],
  },
  s04: {
    origin: 'Hoá đơn viện phí Bệnh viện Thanh Nhàn, năm 2013.',
    timeRef: 'Đóng đủ ngày 05/11/2013',
    links: ['t_hieu_1', 'f05'],
    supports: ['Một khoản tiền không rõ nguồn đã trả phần viện phí còn thiếu của mẹ Hiếu.'],
    refutes: ['Hiếu tự xoay được tiền viện phí trong tháng 11/2013.'],
  },
  s05: {
    origin: 'Sổ tay của Hiếu, gáy da sờn, giấu dưới sổ thu chi.',
    timeRef: 'Dòng ghi 17/11/2013 — 22:40',
    links: ['s04', 't_hieu_1'],
    supports: ['Hiếu đã ghi lại thời điểm diễn ra vụ cháy, không phải nhớ lại.'],
    refutes: ['Hiếu chỉ biết vụ cháy qua báo chí.'],
  },
  s06: {
    origin: 'Hộp đồ nghề trong phòng thu: cưa sắt, kìm, tua vít.',
    timeRef: 'Không xác định',
    links: ['y01'],
    supports: ['Có người trong khu tập thể có đủ dụng cụ để mở nắp hầm.'],
    refutes: ['Nắp hầm bị mở bằng máy móc của công trình.'],
  },
  m01: {
    origin: 'Nhà thuốc Minh Nguyệt, đơn kê ngày 03/11/2025.',
    timeRef: '03/11/2025 — mua 20 viên, còn 14',
    links: ['r02', 't_nguyet_3', 'f04'],
    supports: ['Sáu viên zolpidem đã được dùng cho một người khác trong hai đêm.'],
    refutes: ['Bà Mơ dùng hết số thuốc cho bản thân như lời khai ban đầu.'],
  },
  m02: {
    origin: 'Bàn thờ nhỏ trong phòng 02, khung ảnh không ghi năm mất.',
    timeRef: 'Ảnh chụp khoảng 2013',
    links: ['m03', 'r04'],
    supports: ['Người trong ảnh là một cô gái trẻ mất năm 2013.'],
    refutes: ['Bà Mơ sống một mình và không có người thân đã mất.'],
  },
  m04: {
    origin: 'Sổ hụi trong hộp sắt, chữ viết của Trần Thị Lụa.',
    timeRef: 'Tháng 11/2013 — vỡ hụi 420 triệu',
    links: ['f02', 'm09'],
    supports: ['Bà Lụa mất toàn bộ tiền tiết kiệm trong cùng tuần con gái chết.'],
    refutes: ['Động cơ của bà chỉ là thù hận cá nhân, không liên quan tiền bạc.'],
  },
  m06: {
    origin: 'Ảnh cũ trong hộp gỗ: Trần Thị Lụa và con gái, 2010.',
    timeRef: 'Năm 2010',
    links: ['r04', 'f02'],
    supports: ['Người phụ nữ trong ảnh 2013 và bà Mơ hiện tại là cùng một người.'],
    refutes: ['Bà Mơ là người mới đến khu tập thể, không phải người nhà 17A.'],
  },
  m07: {
    origin: 'Sổ tay theo dõi của bà Lụa, bắt đầu từ 2013.',
    timeRef: '2013 – 2025',
    links: ['f02', 'r08'],
    supports: ['Bà Lụa đã theo dõi hồ sơ vụ cháy suốt mười hai năm.'],
    refutes: ['Bà Mơ không quan tâm tới vụ cháy 2013.'],
  },

  t_nguyet_1: {
    origin: 'Lời khai tại phòng thẩm vấn — Nguyễn Minh Nguyệt, 22/11/2025.',
    timeRef: '21:12 – 22:04 ngày 17/11/2025',
    links: ['y10', 'r07'],
    supports: ['Nguyệt là người cuối cùng cãi nhau với Khải trước khi anh mất tích.'],
    refutes: ['Nguyệt không có mặt ở ngõ 17 trong đêm 17/11.'],
  },
  t_nguyet_2: {
    origin: 'Lời khai tại phòng thẩm vấn — Nguyễn Minh Nguyệt, 22/11/2025.',
    timeRef: 'Khoảng 21:58 ngày 17/11/2025',
    links: ['r02', 'm08', 't_mo_1'],
    supports: ['Bà Mơ là người mang trà lên phòng 04 đêm 17/11.'],
    refutes: ['Không ai lên tầng 4 sau khi Nguyệt rời đi.'],
  },
  t_hieu_1: {
    origin: 'Lời khai tại phòng thẩm vấn — Đỗ Trung Hiếu, 23/11/2025.',
    timeRef: '05/11/2013',
    links: ['s04', 't_vinh_1'],
    supports: ['Hiếu nhận tiền của Vinh một tuần trước vụ cháy.'],
    refutes: ['Hiếu không liên quan tới vụ cháy 2013.'],
  },
  t_hieu_2: {
    origin: 'Lời khai tại phòng thẩm vấn — Đỗ Trung Hiếu, 23/11/2025.',
    timeRef: '05:00 ngày 18/11/2025',
    links: ['y01', 't_cuc_2'],
    supports: ['Có người còn sống dưới hầm vào sáng 18/11.'],
    refutes: ['Khải đã được đưa ra khỏi khu tập thể trước rạng sáng.'],
  },
  t_mo_1: {
    origin: 'Lời khai tại phòng thẩm vấn — Lê Thị Mơ, 24/11/2025.',
    timeRef: 'Mỗi tối trong nhiều tháng trước 17/11/2025',
    links: ['r02', 'm01'],
    supports: ['Bà Mơ có thói quen mang trà lên phòng 04, không cần ai mời.'],
    refutes: ['Đêm 17/11 là lần đầu bà lên phòng 04.'],
  },
  t_mo_2: {
    origin: 'Lời khai tại phòng thẩm vấn — Lê Thị Mơ, 24/11/2025.',
    timeRef: 'Từ 2017 tới 2025',
    links: ['m06', 'f02', 't_cuc_3'],
    supports: ['Lê Thị Mơ chính là Trần Thị Lụa, mẹ của Trần Thị Hạnh.'],
    refutes: ['Bà Mơ là người ngoài, không liên quan vụ cháy 2013.'],
  },
  t_mo_3: {
    origin: 'Lời khai tại phòng thẩm vấn — Lê Thị Mơ, 24/11/2025.',
    timeRef: 'Rạng sáng 18/11 – 22/11/2025',
    links: ['f04', 'y08', 't_mo_4'],
    supports: ['Khải bị giữ trong hầm chứ không bị sát hại.'],
    refutes: ['Đây là một vụ giết người có chủ đích.'],
  },
  t_vinh_1: {
    origin: 'Lời khai tại phòng thẩm vấn — Trần Đức Vinh, 25/11/2025.',
    timeRef: 'Đêm 12/11/2013',
    links: ['t_hieu_1', 's05'],
    supports: ['Vinh ra lệnh đốt kho và trả tiền cho hai người.'],
    refutes: ['Đám cháy 2013 là tai nạn chập điện.'],
  },
  t_vinh_2: {
    origin: 'Lời khai tại phòng thẩm vấn — Trần Đức Vinh, 25/11/2025.',
    timeRef: 'Đêm 12/11/2013',
    links: ['r04', 'f07'],
    supports: ['Vinh có mặt trong đám cháy và biết trong kho có người.'],
    refutes: ['Vinh chỉ biết vụ cháy qua báo cáo của nhân viên.'],
  },
  t_bao_1: {
    origin: 'Lời khai tại phòng thẩm vấn — Lê Quốc Bảo, 23/11/2025.',
    timeRef: 'Tháng 3/2014',
    links: ['f08', 'y06'],
    supports: ['Cái hầm đã được giữ lại nguyên vẹn khi phá dỡ.'],
    refutes: ['Hầm đã bị lấp hoàn toàn theo biên bản năm 2014.'],
  },
  t_bao_2: {
    origin: 'Lời khai tại phòng thẩm vấn — Lê Quốc Bảo, 23/11/2025.',
    timeRef: 'Tháng 9/2025',
    links: ['m08', 'r06'],
    supports: ['Bà Mơ có chìa khoá dự phòng phòng 04 từ tháng 9/2025.'],
    refutes: ['Bảo là người duy nhất còn giữ chìa dự phòng.'],
  },
  t_bao_3: {
    origin: 'Lời khai tại phòng thẩm vấn — Lê Quốc Bảo, 23/11/2025.',
    timeRef: 'Tháng 11/2013',
    links: ['t_vinh_1', 's03'],
    supports: ['Có hai lệnh chuyển khoản từ Trường Sơn cho Khải và Hiếu.'],
    refutes: ['Không có dấu vết tiền bạc giữa Vinh và hai người trong ngõ 17.'],
  },
  t_cuc_1: {
    origin: 'Lời khai tại phòng thẩm vấn — Phạm Văn Cúc, 22/11/2025.',
    timeRef: '02:00 ngày 18/11/2025',
    links: ['f06', 't_mo_3'],
    supports: ['Khải rời phòng 04 bằng chân, có người dìu, không bị cưỡng chế.'],
    refutes: ['Khải bị bắt cóc hoặc bị lôi ra khỏi phòng.'],
  },
  t_cuc_2: {
    origin: 'Lời khai tại phòng thẩm vấn — Phạm Văn Cúc, 22/11/2025.',
    timeRef: '05:00 ngày 18/11/2025',
    links: ['y07', 't_hieu_2'],
    supports: ['Hiếu có mặt ở sân sau, chân dính đất đỏ, sáng 18/11.'],
    refutes: ['Hiếu không tới khu tập thể sau đêm 17/11.'],
  },
  t_nguyet_3: {
    origin: 'Lời khai tại phòng thẩm vấn — Nguyễn Minh Nguyệt, 22/11/2025.',
    timeRef: 'Đầu tháng 11/2025',
    links: ['m01', 'r02'],
    supports: ['Bà Mơ chủ động hỏi mua thuốc ngủ mạnh hơn trước đêm 17/11.'],
    refutes: ['Việc chuốc thuốc là ý tưởng nảy ra trong đêm.'],
  },
  t_cuc_3: {
    origin: 'Lời khai tại phòng thẩm vấn — Phạm Văn Cúc, 22/11/2025.',
    timeRef: 'Đêm 17/11/2013',
    links: ['m03', 'm06', 'f07'],
    supports: ['Bà Lụa sống sót sau đám cháy và rời khỏi nhà qua cửa sau.'],
    refutes: ['Bà Lụa chết trong đám cháy như biên bản năm 2013.'],
  },
  t_hieu_3: {
    origin: 'Lời khai tại phòng thẩm vấn — Đỗ Trung Hiếu, 23/11/2025.',
    timeRef: '23:30 ngày 17/11 – 01:00 ngày 18/11/2025',
    links: ['r03', 's08', 'f01'],
    supports: ['Hiếu là người xoá cuộn băng, và đã nghe nội dung trước khi xoá.'],
    refutes: ['Cuộn băng bị xoá bởi người khác hoặc do hỏng.'],
  },
  t_vinh_3: {
    origin: 'Lời khai tại phòng thẩm vấn — Trần Đức Vinh, 25/11/2025.',
    timeRef: 'Tháng 9/2025',
    links: ['s07', 'f05'],
    supports: ['Vinh biết Khải là người mở cổng từ tháng 9/2025 và đã theo dõi anh.'],
    refutes: ['Vinh không biết ai trong ngõ 17 đang viết về 17A.'],
  },
  t_mo_4: {
    origin: 'Lời khai tại phòng thẩm vấn — Lê Thị Mơ, 24/11/2025.',
    timeRef: '18/11 – 22/11/2025',
    links: ['y08', 'f04', 't_mo_3'],
    supports: ['Khải sống dưới hầm bốn ngày và được cấp nước.'],
    refutes: ['Khải đã chết trong đêm 17/11.'],
  },
};


/** Ghi chú đọc lại hiện trường: chỉ hiện khi người chơi đã có thêm căn cứ. */
export type RereadMap = Record<string, NonNullable<Hotspot['reread']>>;

export const sceneRereads: RereadMap = {
  r02: [
    {
      needs: { clues: ['f03'] },
      note:
        'Khi đã biết sợi vải trên then cửa là áo bà ba, tách trà thứ hai không còn là "khách của Khải" nữa. Nó là bàn tay đã rót thuốc.',
    },
    {
      needs: { clues: ['m01'] },
      note:
        'Vỉ thuốc mua ngày 03/11 thiếu đúng sáu viên. Sáu viên đó không tan trong một tách trà — chúng tan trong hai tách, của hai đêm khác nhau. Đêm 17/11 chỉ là đêm cuối.',
    },
  ],
  r03: [
    {
      needs: { clues: ['s08'] },
      note:
        'Máy xoá băng từ trong phòng thu Hạc Vàng nằm cách đây hai tầng. Cuộn băng này không tự hỏng: nó được mang xuống, xoá, rồi mang về đúng chỗ cũ.',
    },
    {
      needs: { clues: ['f01'] },
      note:
        'Trong đoạn phục hồi được, Khải gọi người kia là "cô". Vậy mà suốt mười hai năm, cả toà nhà vẫn gọi bà ấy là bà Mơ.',
    },
  ],
  r04: [
    {
      needs: { clues: ['f07'] },
      note:
        'Người thứ năm đứng tách nhóm, tay trong túi quần. Đó là người duy nhất trong ảnh chưa từng bị hỏi một câu nào trong hồ sơ này — và là người trả tiền cho đám cháy.',
    },
    {
      needs: { clues: ['f02'] },
      note:
        'Mặt sau ảnh: "đừng để nó chết lần nữa". Nét chữ nghiêng, gọn — cùng nét với sổ hụi trong phòng 02. Bức ảnh trong phòng Khải là bản sao của một người khác.',
    },
  ],
  r06: [
    {
      needs: { clues: ['f08'] },
      note:
        'Then cài tự chốt kiểu 1994: đóng mạnh là chốt, không cần chìa. "Khoá trái từ bên trong" chỉ là cách nói của người chưa từng sửa cái cửa này.',
    },
    {
      needs: { clues: ['m08'] },
      note:
        'Chìa dự phòng B-04 vẫn nằm trong phòng 02. Nghĩa là đêm đó cửa không cần chìa — chỉ cần một người bước ra và kéo nhẹ.',
    },
  ],
  y01: [
    {
      needs: { clues: ['f08'] },
      note:
        'Biên bản nghiệm thu 2014 ghi phần ngầm "đã lấp toàn bộ". Nhưng nắp hầm vẫn ở đó, sạch, không một vết sơn. Có người đã đọc sai biên bản này suốt mười một năm.',
    },
    {
      needs: { clues: ['y08'] },
      note:
        'Can nước và dây thừng không phải đồ của công nhân. Một người giữ ai đó dưới hầm bốn ngày sẽ không quên nước — nhưng cũng không dám xuống quá lâu.',
    },
  ],
  y05: [
    {
      needs: { clues: ['m03'] },
      note:
        'Hoa cúc trắng và ba nén hương: một cho Hạnh, hai cho... hai người khác? Không. Ba nén là lệ cúng người mới mất. Bà ấy cúng Khải từ trước khi cả toà nhà biết anh mất tích.',
    },
  ],
  y10: [
    {
      needs: { clues: ['f06'] },
      note:
        'Xem lại toàn bộ đêm: 19:05 vào, 21:12 em gái vào, 22:04 em gái ra, 02:14 một người đàn ông lạ ra. Không có khung hình nào của Khải. Camera không nói dối — nó chỉ không được xem kỹ.',
    },
  ],
  s08: [
    {
      needs: { clues: ['t_hieu_3'] },
      note:
        'Hiếu khai đã nghe cuộn băng mười một lần trước khi xoá. Mười một lần là đủ để thuộc lòng, và cũng đủ để hiểu rằng mình đang xoá chứng cứ của chính mình.',
    },
  ],
  s09: [
    {
      needs: { clues: ['f07'] },
      note:
        'Bản sao trong sổ tay bị cắt mất mép phải — đúng chỗ người thứ năm đứng. Hiếu không quên người đó. Anh ta chỉ không muốn nhìn thấy.',
    },
  ],
  m03: [
    {
      needs: { clues: ['t_cuc_3'] },
      note:
        'Cúc thấy bà Lụa ở bậc cửa đêm 17/11/2013. Bàn thờ này có từ trước năm 2017 — trước khi "bà Mơ" xuất hiện trong sổ tạm trú của khu tập thể.',
    },
  ],
  m09: [
    {
      needs: { clues: ['f02'] },
      note:
        'Sổ hụi ghi 420 triệu, mất trắng tháng 11/2013. Một người mất sạch tiền và con gái trong cùng một tuần thì không cần thêm động cơ nào nữa — chỉ cần một người để đổ lỗi.',
    },
  ],
};

/** Hồ sơ nhân vật mở dần — mỗi mục chỉ hiện khi người chơi đã chạm tới căn cứ tương ứng. */
const D = (text: string, needs?: DossierEntry['needs']): DossierEntry => ({ text, needs });

export const suspectDossiers: Record<string, NonNullable<Suspect['dossier']>> = {
  nguyet: {
    knows: [
      D('Anh trai cô nhận 5 triệu để mở cổng sau Nhà 17A đêm 12/11/2013. Cô biết vì năm đó cô 14 tuổi và đã đọc trộm tin nhắn trong máy anh.', {
        flags: ['nguyet-ke-hanh'],
      }),
      D('Bà Mơ hỏi mua thuốc ngủ ngày 03/11 và hỏi thêm "loại nào mạnh hơn". Cô nhớ rõ vì đã dặn bà đừng uống nhiều.', {
        clues: ['t_nguyet_3'],
      }),
      D('Tối 17/11, người bưng khay trà lên tầng 4 đi chân đất — và cả toà nhà chỉ có một người đi chân đất.', {
        clues: ['t_nguyet_2'],
      }),
    ],
    misbelieves: [
      D('Cô tin rằng nếu mình khai ra chuyện 20 triệu thì sẽ bị coi là nghi phạm — trong khi thứ duy nhất khiến cô bị nghi là việc cô nói dối về giờ đến.'),
      D('Cô tin bà Mơ là người duy nhất tử tế với mình trong ngõ này, nên đã tự loại bà khỏi danh sách nghi phạm trong ba ngày.', {
        flags: ['nguyet-thay-mo'],
      }),
    ],
    conceals: [
      D('Cô đã lấy 20 triệu trong ngăn kéo lúc 22:00 và cãi nhau với anh trai tới mức hàng xóm nghe thấy.', {
        clues: ['t_nguyet_1'],
      }),
      D('Cô nhìn thấy khay trà nhưng không nói, vì nói ra là phải thừa nhận mình có mặt — và phải thừa nhận mình nghi ngờ người đã cho mình uống nước đường suốt mười hai năm.', {
        flags: ['nguyet-thay-mo'],
      }),
    ],
  },
  hieu: {
    knows: [
      D('Cuộn băng trong phòng 04 có giọng bà Mơ. Anh đã nghe nó mười một lần trước khi xoá.', { flags: ['hieu-giu-bang'] }),
      D('Anh biết cái hầm dưới nền 17A vẫn còn, vì năm 2014 anh đã thấy nắp bê tông khi công nhân phá dỡ.', {
        clues: ['f08'],
      }),
      D('Khải đã kể cho anh nghe về 5 triệu năm 2013, trong một lần uống rượu ở phòng thu năm 2022 — và anh đã giữ kín.', {
        clues: ['f01'],
      }),
    ],
    misbelieves: [
      D('Anh tin rằng xoá cuộn băng là cách bảo vệ ký ức của bạn mình. Anh không hiểu rằng anh vừa xoá đúng phần chứng minh mình không phải hung thủ.', {
        flags: ['hieu-da-xoa-bang'],
      }),
      D('Anh tin mẹ mình mất vì bệnh. Anh không biết 6,2 triệu viện phí còn thiếu đã được trả bằng tiền của Vinh, đúng tuần trước vụ cháy.'),
    ],
    conceals: [
      D('Anh nhận 20 triệu của Vinh tháng 11/2013 và mở phòng thu bằng khoản tiền đó.', { clues: ['t_hieu_1'] }),
      D('Sáng 18/11, anh nghe tiếng thở dưới nắp hầm và tự tay đậy lại rồi bỏ đi. Anh không gọi ai.', { clues: ['t_hieu_2'] }),
    ],
  },
  mo: {
    knows: [
      D('Bà biết rõ ai đã mở cổng sau Nhà 17A đêm 12/11/2013 — vì chính bà nhìn thấy cậu sinh viên tầng gác xép đi ra từ đó.', {
        flags: ['mo-ke-ham'],
      }),
      D('Bà biết Khải vẫn sống dưới hầm trong bốn ngày, và bà đã tự tay đưa nước xuống hai lần.', { clues: ['t_mo_4'] }),
      D('Bà biết bài báo sẽ đăng lúc 23:17 — Khải đã nói với bà khi mời trà.', { clues: ['f05'] }),
    ],
    misbelieves: [
      D('Trong mười hai năm, bà tin Khải là người ra lệnh đốt nhà. Bà chỉ hiểu ra khi anh kể mình nhận 5 triệu để mở cổng, không biết trong kho có người.', {
        flags: ['mo-thu-nhan'],
      }),
      D('Bà tin rằng giữ anh trong hầm là cách duy nhất để anh không ra ngoài nói những điều bà cho là dối trá.'),
    ],
    conceals: [
      D('Bà là Trần Thị Lụa, mẹ của Trần Thị Hạnh, và đã sống dưới tên Lê Thị Mơ từ năm 2017.', { flags: ['mo-thu-nhan'] }),
      D('Bà mang trà có zolpidem lên phòng 04, như mọi tối. Nhưng đêm 17/11 là đêm đầu tiên Khải mời bà lên uống cùng.', {
        clues: ['t_mo_1'],
      }),
    ],
  },
  vinh: {
    knows: [
      D('Anh biết trong kho đêm 12/11/2013 có người. Anh vẫn ra lệnh châm lửa.', { flags: ['vinh-thua-lenh'] }),
      D('Anh biết người mở cổng sau là Khải — biết từ tháng 9/2025, khi đọc lại hồ sơ cũ trước khi mua khu đất.', {
        clues: ['t_vinh_3'],
      }),
      D('Anh biết bài báo đã lên sóng lúc 23:17 và biết mình không chặn được nữa — nên đã cho người vào ngõ.', {
        clues: ['f05'],
      }),
    ],
    misbelieves: [
      D('Anh tin Khải đã ra khỏi khu tập thể trong đêm 17/11, nên đã cho người theo dõi các bến xe suốt ba ngày.'),
      D('Anh tin bà Lụa đã chết trong đám cháy. Anh chưa từng nghĩ tới việc có người ở lại ngõ 17 suốt mười hai năm.', {
        clues: ['f07'],
      }),
    ],
    conceals: [
      D('Anh trả 20 triệu cho Hiếu và 5 triệu cho Khải trong tháng 11/2013, qua hai lần chuyển khoản.', { clues: ['t_vinh_1'] }),
      D('Anh đã nhận được tin Khải đang điều tra về 17A từ tháng 9/2025 và đã cho người theo dõi anh ta hai tháng.', {
        flags: ['vinh-biet-cong'],
      }),
    ],
  },
  bao: {
    knows: [
      D('Ông biết cái hầm không bị lấp năm 2014, vì chính ông ký biên bản nghiệm thu phần ngầm.', { clues: ['t_bao_1'] }),
      D('Ông biết mình đã đưa chìa dự phòng phòng 04 cho bà Mơ tháng 9/2025 — vì bà nói "để tôi dọn phòng cho cháu nó".', {
        clues: ['t_bao_2'],
      }),
      D('Ông biết ai đã trả tiền cho hai lần chuyển khoản của Trường Sơn năm 2013.', { clues: ['t_bao_3'] }),
    ],
    misbelieves: [
      D('Ông tin việc giữ im lặng về cái hầm là để bảo vệ cư dân khỏi rắc rối pháp lý.'),
      D('Ông tin bà Mơ chỉ là người giúp việc tạp vụ, không liên quan gì tới vụ cháy 2013.'),
    ],
    conceals: [
      D('Ông đã gửi chìa khoá dự phòng phòng 04 cho bà Mơ và không ghi vào sổ bàn giao.', { clues: ['t_bao_2'] }),
      D('Ông biết tên người của Trường Sơn đã ký hai lệnh chuyển khoản năm 2013, nhưng ba ngày đầu đã khai không nhớ.', {
        clues: ['t_bao_3'],
      }),
    ],
  },
  cuc: {
    knows: [
      D('Bác thấy rõ hai người đi qua sân lúc 02:00 — một người cao đi không vững, một người thấp dìu đi, không hề có ai bị kéo.', {
        clues: ['t_cuc_1'],
      }),
      D('Bác thấy bà Lụa ngồi ở bậc cửa đêm 17/11/2013 và nghe bà ấy nói với người trong nhà: "mẹ không đi đâu cả".', {
        clues: ['t_cuc_3'],
      }),
    ],
    misbelieves: [
      D('Bác tin người đi cùng lúc 02:00 là vợ hoặc người nhà của Khải, nên ba ngày đầu không kể cho ai.'),
      D('Bác tin cái hầm chỉ là hố ga của công trình đào đường tháng 10/2025.'),
    ],
    conceals: [
      D('Bác thấy Hiếu ở sân sau lúc 05:00, chân dính đất đỏ, và đã kể với con trai trước khi kể với cảnh sát.', {
        clues: ['t_cuc_2'],
      }),
      D('Bác tự nhận ra bà Mơ chính là "chị Lụa" từ năm 2018 nhưng chưa từng hỏi — vì bác sợ hỏi ra thì lại phải nói về đêm hôm đó.', {
        clues: ['t_cuc_3'],
      }),
    ],
  },
};

/** Áp tầng dữ liệu chiều sâu vào dữ liệu gốc mà không sửa file gốc. */
export function applyDepth(input: {
  clues: Clue[];
  scenes: Scene[];
  suspects: Suspect[];
}): { clues: Clue[]; scenes: Scene[]; suspects: Suspect[] } {
  const clues = input.clues.map((c) => (clueMeta[c.id] ? { ...c, ...clueMeta[c.id] } : c));
  const scenes = input.scenes.map((s) => ({
    ...s,
    hotspots: s.hotspots.map((h) => (sceneRereads[h.clueId] ? { ...h, reread: sceneRereads[h.clueId] } : h)),
  }));
  const suspects = input.suspects.map((s) => ({
    ...s,
    ...(suspectDossiers[s.id] ? { dossier: suspectDossiers[s.id] } : {}),
    ...(psyches[s.id] ? { psyche: psyches[s.id] } : {}),
  }));
  return { clues, scenes, suspects };
}
