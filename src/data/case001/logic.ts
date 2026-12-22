import type {
  Connection,
  Contradiction,
  DeductionStep,
  Ending,
  Question,
  ReasoningStep,
  TimelineEvent,
} from '../../types';

// ═══════════════════════════════════════════════════════════════
// DÒNG THỜI GIAN — đêm 17 rạng ngày 18/11/2025
// ═══════════════════════════════════════════════════════════════

export const timeline: TimelineEvent[] = [
  {
    id: 'e1', time: '19:05', order: 1, truth: 'xac-thuc',
    title: 'Khải đi bộ vào ngõ 17',
    text: 'Camera tiệm vàng ghi lại. Anh mua thuốc lá ở quán đầu ngõ rồi lên phòng 04. Đây là lần cuối anh được nhìn thấy một cách chắc chắn.',
    why:
      'Mốc mở đầu. Mọi dữ liệu thiết bị khác trong đêm đều nằm sau khi Khải đã ở trong ngõ — không có mốc nào hợp lý để đứng trước nó.',
  },
  {
    id: 'e2', time: '21:12', order: 2, truth: 'xac-thuc',
    title: 'Nguyễn Minh Nguyệt đi vào ngõ',
    text: 'Em gái Khải. Trái với lời khai đầu tiên của cô ấy ("tôi ở nhà thuốc").',
    why:
      'Hai khung hình của cùng một người phải đứng cạnh nhau, và chiều đi vào luôn đứng trước chiều đi ra.',
  },
  {
    id: 'e3', time: '21:58', order: 3, truth: 'loi-khai',
    title: 'Một người phụ nữ bưng khay trà đi lên tầng 4',
    text: 'Nguyệt nhìn thấy khi đi xuống cầu thang phía đông: người nhỏ, áo bà ba, khay có hai tách, một tách còn bốc khói. Cả toà nhà chỉ có một người làm việc này mỗi tối.',
    why:
      'Đây là chuyện Nguyệt kể lại, nên nó chỉ có thể rơi vào khoảng thời gian cô ấy còn ở trong toà nhà — giữa lúc vào và lúc ra.',
  },
  {
    id: 'e4', time: '22:04', order: 4, truth: 'xac-thuc',
    title: 'Nguyệt rời khỏi ngõ, tay áo che mặt',
    text: 'Cô ấy vừa cãi nhau với anh trai và vừa lấy 20 triệu trong ngăn kéo.',
    why:
      'Camera chỉ ghi được một lần cô ấy rời đi. Mốc này phải đứng sau lúc cô ấy vào, và trước khi Khải còn liên lạc được.',
  },
  {
    id: 'e5', time: '22:51', order: 5, truth: 'xac-thuc',
    title: 'Khải gửi tin nhắn cuối cùng cho Hiếu',
    text: '"Đừng tin những gì cậu nhìn thấy trong căn phòng số 04. Có những thứ đã chết từ mười hai năm trước, nhưng vẫn đang sống ở đây."',
    why:
      'Tin nhắn cuối cho Hiếu nằm trong cụm liên lạc dồn dập cuối ngày — nó không thể có trước lời mời trà, vì lời mời là chuyện xảy ra sau khi Khải đã quyết định.',
  },
  {
    id: 'e6', time: '22:58', order: 6, truth: 'xac-thuc',
    title: 'Khải mời bà Mơ lên uống trà',
    text: '"Cô ơi, mai cháu đăng bài rồi. Cô lên uống với cháu tách trà nhé. Cháu cảm ơn cô vì tất cả."',
    why:
      'Lời mời trà là hệ quả của một quyết định đã chốt; nó phải đứng sau khi kế hoạch đăng bài hoàn tất và trước khi chiếc điện thoại tắt.',
  },
  {
    id: 'e7', time: '23:04', order: 7, truth: 'xac-thuc',
    title: 'Điện thoại của Khải ngừng phát tín hiệu',
    text: 'Tắt nguồn hoặc hết pin. Trong ví và trên giường, điện thoại vẫn còn — nghĩa là nó bị tắt tại chỗ, không bị mang đi.',
    why:
      'Chốt chặn cứng: sau mốc này Khải không còn tự liên lạc được nữa, nên mọi mốc có tín hiệu thiết bị đều phải nằm trước nó.',
  },
  {
    id: 'e8', time: '23:17', order: 8, truth: 'xac-thuc',
    title: 'Bài điều tra được đăng tự động',
    text: 'Hệ thống toà soạn đăng bài theo lịch hẹn sẵn từ ít nhất 22 giờ trước đó. Đúng mười hai năm sau thời điểm đám cháy 17A bắt đầu.',
    why:
      'Bài báo được hẹn giờ từ trước, nên nó rơi vào đúng phút của vụ cháy 2013 — sau khi chiếc điện thoại đã tắt hẳn.',
  },
  {
    id: 'e9', time: '23:40', order: 9, truth: 'xac-thuc',
    title: 'Xe của Trần Đức Vinh ở đầu ngõ Tân Hòa',
    text: 'Ghi nhận từ camera một dự án bên cạnh. Một người mặc áo mưa dắt xe máy vào ngõ 17, không rõ mặt.',
    why:
      'Dữ liệu camera ở đầu ngõ đứng tách khỏi cụm trong nhà: nó thuộc về sau khi bài báo đã lên sóng, vì đó là lúc có người gọi lại.',
  },
  {
    id: 'e10', time: '02:00', order: 10, truth: 'loi-khai',
    title: 'Hai người đi qua sân về phía bãi xe',
    text: 'Bác Cúc: một bóng cao đi không vững, một người thấp đặt tay lên vai dìu đi. Tiếng dép "sột soạt, đều như đếm nhịp". Không có ai bị lôi, bị kéo, hay bị bịt miệng.',
    why:
      'Mốc của người trông xe thuộc về phần khuya, sau khi mọi hoạt động trong toà nhà đã chấm dứt — và trước khung hình cuối của camera.',
  },
  {
    id: 'e11', time: '02:14', order: 11, truth: 'xac-thuc',
    title: 'Một người đàn ông dắt xe máy rời khỏi ngõ',
    text: 'Cao 1,75–1,80m, áo mưa, mũ bảo hiểm, yên sau trống. Không phải Khải (1,68m), không phải bà Mơ (1,52m). Đây là người của Vinh đi theo dõi — và chính chi tiết này chứng minh Khải CHƯA hề rời khỏi khu tập thể.',
    why:
      'Khung hình này là mốc chặn cuối của đêm: nó chứng minh Khải không đi ra, nên nó phải nằm sau lúc hai người đi qua sân.',
  },
  {
    id: 'e12', time: '05:00', order: 12, truth: 'loi-khai',
    title: 'Hiếu ở sân sau, đậy nắp hầm',
    text: 'Bác Cúc thấy anh ta đi ra từ cửa sau dãy B, chân dính đất đỏ. Hiếu khai: "Tôi nghe có tiếng thở. Tôi đậy nắp lại rồi chạy."',
    why:
      'Trời còn tối và Hiếu đến khi đêm đã qua hẳn — mốc này thuộc về rạng sáng, không phải đêm.',
  },
  {
    id: 'e13', time: '09:20 (20/11)', order: 13, truth: 'xac-thuc',
    title: 'Phá cửa phòng 04',
    text: 'Sau ba ngày. Cửa khoá trái "từ bên trong", tách trà còn ấm, đồng hồ dừng ở 23:17. Căn phòng được sắp đặt để người ta tin rằng Khải đã biến mất khỏi đó.',
    why:
      'Mốc muộn nhất hồ sơ: nó xảy ra ba ngày sau toàn bộ các mốc còn lại.',
  },
];

// ═══════════════════════════════════════════════════════════════
// BẢNG GHIM — các mối liên hệ hợp lệ
// ═══════════════════════════════════════════════════════════════

export const connections: Connection[] = [
  {
    a: 'r02', b: 'm01',
    label: 'Thuốc ngủ trong trà',
    insight:
      'Tách trà còn ấm có zolpidem. Vỉ thuốc của bà Mơ thiếu đúng 6 viên. Hai vật chứng này ghép lại thành một hành vi: chuốc thuốc. Một người bị chuốc thuốc không thể tự bỏ đi — họ bị dẫn đi.',
    grantsFlag: 'link-thuoc',
  },
  {
    a: 'm08', b: 'r06',
    label: 'Căn phòng bị khoá từ bên ngoài',
    insight:
      'Then cửa tự chốt bị kẹt nghĩa là đóng cửa là tự khoá. Chìa P.04 nằm ở phòng 02. Vậy "khoá trái từ bên trong" — chi tiết khiến cả toà nhà tin rằng Khải biến mất trong phòng — chỉ là một ảo ảnh cơ học.',
    grantsFlag: 'link-khoa',
  },
  {
    a: 'y01', b: 'y08',
    label: 'Một người được nuôi sống trong hầm',
    insight:
      'Bảy vỏ chai rỗng, can nước 5L, chăn mỏng, chiếu cói. Không có vỏ hộp thức ăn công nghiệp. Ai đó đã xuống ít nhất bảy lần, mang nước và cơm. Đây không phải nơi giam giữ để giết — đây là nơi giữ người sống.',
    grantsFlag: 'link-ham',
  },
  {
    a: 'r04', b: 'm06',
    label: 'Người phụ nữ trong hai bức ảnh',
    insight:
      'Nốt ruồi dưới đuôi mắt trái, dái tai dính, sẹo chữ V ở cổ tay phải. Người phụ nữ đứng cạnh Trần Thị Hạnh năm 2010 và người phụ nữ bưng trà ở phòng 02 năm 2025 là cùng một người: Trần Thị Lụa — người được ghi là "chết trong vụ cháy, không tìm thấy hài cốt".',
    grantsFlag: 'link-danhtinh',
  },
  {
    a: 'r01', b: 'r09',
    label: '23:17 — hai lần trong mười hai năm',
    insight:
      'Mẩu giấy trong thùng rác ghi "23:17 — 17/11/2013". Đồng hồ trong phòng dừng đúng 23:17. Ai đó không chỉ biết giờ đám cháy — họ muốn người điều tra đọc được đúng con số đó trước khi đọc bất cứ thứ gì khác.',
    grantsFlag: 'link-2317',
  },
  {
    a: 'r03', b: 's08',
    label: 'Đoạn băng bị xoá có chủ đích',
    insight:
      'Vết xoá chỉ dài 3 phút 55 giây, do kéo băng bằng tay qua khe từ. Thiết bị duy nhất trong ngõ 17 làm được việc đó nằm trong phòng thu của Hiếu. Người xoá biết chính xác mình cần xoá gì — nghĩa là họ đã nghe cuộn băng trước đó.',
    grantsFlag: 'link-bang',
  },
  {
    a: 'm04', b: 's03',
    label: 'Cùng một mắt xích tài chính',
    insight:
      'Năm 2013, Vinh nhận 300 triệu tiền hụi của bà Lụa. Năm 2025, Vinh ký hợp đồng 480 triệu với Hiếu. Mười hai năm, cùng một cách: dùng tiền để mua sự im lặng của những người không có lựa chọn.',
    grantsFlag: 'link-tien',
  },
  {
    a: 'y10', b: 'f06',
    label: 'Khải chưa từng rời khỏi ngõ',
    insight:
      'Người duy nhất rời khỏi ngõ 17 sau 02:00 là một người đàn ông cao 1,75–1,80m dắt xe máy. Khải cao 1,68m. Không có ai chở ai, không có vali, không có túi. Cộng với việc điện thoại, ví và thẻ nhà báo còn trong phòng: Khải vẫn ở trong khu tập thể. Chỉ còn một nơi chưa ai tìm.',
    grantsFlag: 'link-khong-roi',
  },
  {
    a: 't_nguyet_2', b: 'm08',
    label: 'Hai lời khai cùng chỉ về phòng 02',
    insight:
      'Nguyệt thấy người bưng khay trà đi lên tầng 4 lúc 21:58. Ba ngày sau, trong phòng 02 có chìa khoá P.04 và một tách trà còn ấm. Hai nguồn độc lập, một kết luận: người vào được phòng 04 là bà Mơ.',
    grantsFlag: 'link-mo',
  },
  {
    a: 's05', b: 'f01',
    label: 'Lời tự thú được xác nhận bằng băng',
    insight:
      'Sổ tay Hiếu viết "tôi đã làm điều tồi tệ nhất" lúc 22:40 ngày 17/11/2013. Đoạn băng phục hồi có câu "Vì tao là người châm lửa". Một lời thú nhận viết riêng và một lời thú nhận nói ra, cách nhau mười hai năm, khớp nhau từng chi tiết.',
    grantsFlag: 'link-hieu',
  },
  {
    a: 'r12', b: 'y04',
    label: 'Anh ấy đi bộ, và có người đi cùng',
    insight:
      'Áo khoác và giày biến mất khỏi tủ, rồi chiếc áo được tìm thấy trong thùng rác sau dãy B. Người ta chỉ vứt áo của một người khi người đó còn sống và đã mặc bộ khác. Người ta không vứt áo của người chết.',
    grantsFlag: 'link-ao',
  },
  {
    a: 'y03', b: 'y09',
    label: 'Bùn đỏ — cùng một người, cùng một nơi',
    insight:
      'Bánh xe đẩy của bà Mơ, đôi dép cỡ 39 bỏ quên cạnh miệng hầm và lớp đất đỏ dưới đáy hầm trùng khớp thành phần. Bà Mơ đã xuống hầm — không phải một lần, mà nhiều lần, bằng xe đẩy của mình.',
    grantsFlag: 'link-bun',
  },
];

// ═══════════════════════════════════════════════════════════════
// ĐỐI CHIẾU LỜI KHAI — tìm mâu thuẫn
// ═══════════════════════════════════════════════════════════════

export const contradictions: Contradiction[] = [
  {
    id: 'c1',
    a: { who: 'Nguyễn Minh Nguyệt', text: '"Đêm 17 em ở nhà thuốc kiểm kê đến mười một giờ."' },
    b: { who: 'Camera tiệm vàng Kim Hưng', text: '21:12 Nguyệt đi vào ngõ 17. 22:04 Nguyệt đi ra, tay áo che mặt.' },
    explain: 'Nguyệt có mặt tại hiện trường trong khung giờ quan trọng nhất và đã nói dối về điều đó.',
    why: 'Nguyệt có mặt trong ngõ đúng khoảng thời gian Khải còn sống, và cô ấy chọn nói dối. Nhưng nói dối không bằng giết người: cô ấy vào lúc 21:12 — trước khi tách trà được bưng lên — và ra lúc 22:04, tay áo che mặt, tức là đang khóc hoặc đang trốn. Mâu thuẫn này không kết tội Nguyệt, nó chứng minh cô ấy là nhân chứng duy nhất còn sống của khung giờ 22:00 và đang sợ điều gì đó hơn cả việc bị coi là đồng phạm.',
    key: false,
  },
  {
    id: 'c2',
    a: { who: 'Lê Thị Mơ', text: '"Tôi ngủ sớm lắm, chín giờ tối là lên giường. Đêm đó mưa, tôi không nghe thấy gì."' },
    b: { who: 'Nguyễn Minh Nguyệt', text: 'Lúc 21:58, có người phụ nữ nhỏ người bưng khay hai tách trà đi lên tầng 4.' },
    explain: 'Bà Mơ không ngủ lúc 21:00. Bà đang ở trên tầng 4, trong phòng 04, đúng lúc Khải còn sống.',
    why: "Đây là mâu thuẫn mở cửa cả vụ án. Bà Mơ khai ngủ từ 21:00, nhưng Nguyệt thấy một người phụ nữ nhỏ người bưng khay hai tách trà lên tầng 4 lúc 21:58. Hai tách — cho hai người. Kết hợp với vết zolpidem trong tách còn ấm, nó biến bà Mơ từ 'người hàng xóm ngủ sớm' thành người cuối cùng chuẩn bị đồ uống cho Khải trước khi anh ta mất ý thức. Nếu bỏ qua mâu thuẫn này, toàn bộ dòng thời gian 22:00–02:12 không có người thứ nhất.",
    key: true,
  },
  {
    id: 'c3',
    a: { who: 'Lê Quốc Bảo', text: '"Chìa dự phòng tôi giữ trong tủ. Một mình tôi biết chỗ."' },
    b: { who: 'Sổ bàn giao chìa khoá ban quản lý', text: 'Tháng 9/2025: gửi bà Mơ 4 chìa. Nhận lại 3. Thiếu chìa P.04.' },
    explain: 'Bảo không phải người duy nhất giữ chìa. Và người giữ chiếc chìa còn thiếu là người ở tầng trệt.',
    why: "Bảo khai mình là người duy nhất giữ chìa, nhưng sổ bàn giao ghi thiếu một chiếc P.04 — chiếc chìa của căn phòng nơi nạn nhân sống. Nó loại bỏ khả năng 'kẻ lạ đột nhập' và chỉ ra rằng cửa bị khoá từ bên ngoài bằng chìa hợp lệ. Quan trọng hơn: chiếc chìa đó cho thấy Bảo đã nói dối ngay ở câu trả lời đầu tiên, nên mọi lời khai sau đó của anh ta đều phải kiểm chứng lại.",
    key: true,
  },
  {
    id: 'c4',
    a: { who: 'Lê Quốc Bảo', text: '"Hầm? Dưới nền cũ? Tôi không biết. Tháng Mười công nhân đào chạm cái gì đấy, tôi bảo đổ thêm đất vì sợ sụt."' },
    b: { who: 'Biên bản nghiệm thu phần ngầm 2014', text: 'Người ký duyệt: Lê Quốc Bảo. Nội dung: "không san lấp hầm."' },
    explain: 'Bảo biết chính xác vị trí hầm từ năm 2014. Việc đổ đất tháng 10/2025 là che giấu, không phải sợ sụt.',
    why: "Bảo khai không biết có hầm; biên bản năm 2014 do chính anh ta ký lại ghi rõ 'không san lấp hầm'. Nghĩa là việc đổ đất tháng 10/2025 không phải sợ sụt lún — đó là hành vi che giấu có chủ đích, được trả tiền. Mâu thuẫn này nối thẳng lời khai của Bảo với khoản 50 triệu từ Trường Sơn và biến anh ta từ người quản lý toà nhà thành người tham gia che giấu thi thể.",
    key: true,
  },
  {
    id: 'c5',
    a: { who: 'Trần Đức Vinh', text: '"Tôi không quen ai ở số 17A. Tôi làm nhiều dự án, tôi không nhớ từng con ngõ."' },
    b: { who: 'Bức ảnh VC-04 & giám định PY-07', text: 'Người thứ năm trong ảnh chụp trước 17A tháng 11/2013 chính là Trần Đức Vinh.' },
    explain: 'Vinh có mặt tại 17A trước vụ cháy. Và hắn nhớ tên Trần Thị Hạnh — hắn đã nói "Hạnh. Trần Thị Hạnh" trước khi ai nhắc tên cô.',
    why: "Vinh khai không quen ai ở 17A, nhưng hắn ở trong bức ảnh chụp trước cổng toà nhà năm 2013 và gọi đúng tên 'Trần Thị Hạnh' trước khi ai nhắc tên cô. Một người không quen thì không nhớ tên, và càng không nhớ sau mười hai năm. Đây là mâu thuẫn chứng minh hắn thuộc về quá khứ của ngôi nhà, không phải một doanh nhân tình cờ đi ngang.",
    key: false,
  },
  {
    id: 'c6',
    a: { who: 'Trần Đức Vinh', text: '"Tôi chưa từng quay lại con ngõ đó suốt mười hai năm."' },
    b: { who: 'Camera dự án Tân Hòa Complex', text: 'Xe của Vinh ghi nhận ở đầu ngõ Tân Hòa lúc 23:40 ngày 17/11/2025.' },
    explain: 'Vinh không chỉ quay lại — hắn có mặt đêm Khải mất tích và cho người theo dõi.',
    why: "Vinh khai mười hai năm không quay lại con ngõ, nhưng xe của hắn bị camera dự án ghi nhận ở đầu ngõ Tân Hòa lúc 23:40 đêm 17/11/2025 — hai mươi ba phút sau khi bài báo của Khải lên sóng. Mâu thuẫn này chứng minh hắn không chỉ quay lại, mà còn biết chính xác thời điểm cần phải có mặt. Nó loại bỏ giả thuyết 'Vinh chỉ là người ngoài bị liên đới'.",
    key: false,
  },
  {
    id: 'c7',
    a: { who: 'Đỗ Trung Hiếu', text: '"Tối 17 tôi ở phòng thu làm nhạc quảng cáo đến gần một giờ sáng. Có file trên máy."' },
    b: { who: 'Phạm Văn Cúc', text: '05:00 ngày 18/11, Hiếu đi ra từ cửa sau dãy B, chân dính đất đỏ, và đứng nhìn nắp hầm ba phút.' },
    explain: 'Hiếu không ở phòng thu suốt đêm. Anh ta đã ra hiện trường và đứng ngay trên nắp hầm nơi Khải đang nằm.',
    why: 'Hiếu khai ở phòng thu tới gần 1 giờ sáng; Cúc lại thấy anh ta đi ra từ cửa sau dãy B lúc 05:00, chân dính đất đỏ, đứng nhìn nắp hầm ba phút. Mâu thuẫn này đặt Hiếu ngay trên nắp hầm sau khi Khải đã nằm dưới đó — và ba phút đứng nhìn là ba phút của một người biết mình đang đứng trên cái gì. Nó cũng giải thích vì sao nắp hầm bị đậy lại lần thứ hai.',
    key: false,
  },
  {
    id: 'c8',
    a: { who: 'Đỗ Trung Hiếu', text: '"Tôi không biết gì về vụ cháy năm 2013. Tôi chỉ là hàng xóm."' },
    b: { who: 'Sổ tay của Hiếu', text: '17/11/2013, 22:40: "Tôi đã làm điều tồi tệ nhất đời mình. Thằng Khải không biết. Nó chỉ mở cổng rồi đi."' },
    explain: 'Hiếu viết lời tự thú hai mươi phút trước khi đám cháy bắt đầu. Anh ta không phải hàng xóm — anh ta là người châm lửa.',
    why: "Hiếu khai không biết gì về vụ cháy 2013, nhưng sổ tay anh ta viết lời tự thú lúc 22:40 ngày 17/11/2013 — hai mươi phút trước khi lửa bắt đầu. Một người viết 'tôi đã làm điều tồi tệ nhất đời mình' trước khi có đám cháy không phải là hàng xóm; anh ta là người đã nhận tiền và châm lửa. Đây là mâu thuẫn then chốt nối năm 2013 với năm 2025, và là lý do Hiếu quay lại che nắp hầm lần nữa.",
    key: true,
  },
  {
    id: 'c9',
    a: { who: 'Lê Thị Mơ', text: '"Tôi ở Nam Định, về hưu năm 2017 mới ra Hà Nội thuê phòng 02."' },
    b: { who: 'Sổ theo dõi hụi năm 2013', text: 'Dòng số 03: "Chị Mơ (phòng 02) — 500.000đ × 14".' },
    explain: 'Một người chỉ đến năm 2017 không thể đóng hụi ở phòng 02 vào năm 2013. Danh tính Lê Thị Mơ được tạo ra sau ngày 17/11/2013.',
    why: "Bà Mơ khai về hưu năm 2017 mới ra Hà Nội, nhưng sổ hụi năm 2013 đã ghi 'Chị Mơ (phòng 02)' đóng hụi mười bốn kỳ. Một người không thể đóng hụi ở một căn phòng trước khi mình đến đó. Mâu thuẫn này phá vỡ danh tính hiện tại: Lê Thị Mơ là cái tên được tạo ra sau ngày 17/11/2013 — nghĩa là sau khi Trần Thị Hạnh chết.",
    key: true,
  },
  {
    id: 'c10',
    a: { who: 'Lê Thị Mơ', text: '"Người thân của tôi à? Tôi không còn ai cả. Chồng tôi mất, con... con tôi cũng không còn."' },
    b: { who: 'Bàn thờ trong phòng 02', text: 'Di ảnh một cô gái khoảng hai mươi tuổi. Bài vị: "Con gái — Trần Thị H.". Khung ảnh mới mua, ảnh cũ.' },
    explain: 'Bà Mơ không phải người không có người thân. Bà đang thờ Trần Thị Hạnh — con gái bà Lụa. Chữ "H." trên bài vị chính là chữ Hạnh.',
    why: "Bà Mơ khai không còn người thân, nhưng bàn thờ trong phòng 02 có di ảnh một cô gái khoảng hai mươi tuổi và bài vị 'Con gái — Trần Thị H.'. Đây là mâu thuẫn nặng nhất về mặt con người: người phụ nữ ấy không phải kẻ lạnh lùng giấu chuyện, bà đang thờ con mình. Nó biến toàn bộ chuỗi hành vi 2025 từ 'che giấu tội ác' thành 'một người mẹ không cho phép cái chết của con gái mình bị xoá lần thứ hai'.",
    key: true,
  },
];

// ═══════════════════════════════════════════════════════════════
// CÂU HỎI KẾT LUẬN
// ═══════════════════════════════════════════════════════════════

export const questions: Question[] = [
  {
    id: 'q1',
    prompt: 'Chuyện gì thực sự đã xảy ra với Nguyễn Minh Khải trong đêm 17/11?',
    hint: 'Đừng chọn điều quen thuộc nhất. Chọn điều mà toàn bộ vật chứng cùng chỉ về.',
    kind: 'single',
    weight: 20,
    options: [
      { id: 'a', text: 'Bị sát hại trong phòng 04, thi thể được phi tang khỏi khu tập thể.' },
      { id: 'b', text: 'Tự bỏ trốn vì biết mình sắp bị Trần Đức Vinh thanh toán.' },
      { id: 'c', text: 'Bị chuốc thuốc, dẫn xuống hầm Nhà 17A và bị giữ lại đó — không hề rời khỏi khu tập thể.' },
      { id: 'd', text: 'Bị bắt cóc và đưa ra khỏi ngõ 17 bằng xe máy lúc 02:14.' },
    ],
    correct: ['c'],
    explain:
      'Tách trà có zolpidem (VC-02 + VC-32), then cửa tự chốt và chìa P.04 (VC-06 + VC-38), bảy vỏ chai nước và chăn chiếu trong hầm (VC-20), người rời ngõ lúc 02:14 cao 1,75–1,80m (PY-06). Khải không rời khu tập thể. Anh ở dưới chân nền Nhà 17A.',
  },
  {
    id: 'q2',
    prompt: 'Ai đã giữ Khải lại?',
    kind: 'single',
    weight: 15,
    options: [
      { id: 'a', text: 'Đỗ Trung Hiếu — bạn thân, vì sợ cuộn băng bị công bố.' },
      { id: 'b', text: 'Trần Đức Vinh — để bịt miệng trước khi bài báo lên sóng.' },
      { id: 'c', text: 'Lê Quốc Bảo — để che giấu việc mình đã nhận tiền của Trường Sơn.' },
      { id: 'd', text: 'Lê Thị Mơ, tức Trần Thị Lụa — mẹ của Trần Thị Hạnh.' },
    ],
    correct: ['d'],
    explain:
      'Bà Lụa có chìa P.04 (VC-38), có zolpidem thiếu 6 viên (VC-32), có xe đẩy dính bùn đỏ (VC-15), có dép cỡ 39 bỏ quên ở miệng hầm (VC-21), và có sổ tay ghi "Nếu nó đi, tôi đi cùng nó" (VC-37). Hiếu chỉ đậy nắp hầm — một hành vi khác, không phải hành vi giữ người.',
  },
  {
    id: 'q3',
    prompt: 'Ai chịu trách nhiệm cho cái chết của Trần Thị Hạnh năm 2013?',
    kind: 'single',
    weight: 15,
    options: [
      { id: 'a', text: 'Chỉ Đỗ Trung Hiếu — người trực tiếp châm lửa.' },
      { id: 'b', text: 'Chỉ Trần Đức Vinh — người ra lệnh và trả tiền.' },
      { id: 'c', text: 'Đỗ Trung Hiếu (trực tiếp), Trần Đức Vinh (chủ mưu, biết trong kho có người) và Nguyễn Minh Khải (mở cổng để lấy 5 triệu).' },
      { id: 'd', text: 'Không ai — đó là tai nạn do chập điện, đúng như biên bản năm 2013.' },
    ],
    correct: ['c'],
    explain:
      'Biên bản 2013 kết luận "chập điện" trong khi gầm cầu thang không có đường điện. Hiếu châm lửa (VC-27, PY-01). Vinh ra lệnh, trả 20 triệu và biết trong kho có người (VC-25, LK-08). Khải mở cổng vì 5 triệu — và chính anh ta công khai điều đó trong bài báo (PY-05). Ba người, ba mức trách nhiệm, không ai vô can.',
  },
  {
    id: 'q4',
    prompt: 'Động cơ thật của người đã giữ Khải lại là gì?',
    kind: 'single',
    weight: 15,
    options: [
      { id: 'a', text: 'Trả thù — bà tin Khải là người đã đốt nhà và muốn anh ta biến mất.' },
      { id: 'b', text: 'Bịt miệng — Khải biết bí mật tiền hụi 420 triệu của bà.' },
      { id: 'c', text: 'Buộc anh viết ra sự thật trước khi ra ngoài, và giữ anh ở nơi duy nhất không ai tìm được — sau khi biết mình đã nghi oan cho anh suốt mười hai năm.' },
      { id: 'd', text: 'Tống tiền — bà định dùng anh để đòi 300 triệu từ Vinh.' },
    ],
    correct: ['c'],
    explain:
      'Trang 140 sổ tay: "Nếu nó đi, tôi đi cùng nó." Bà tin Khải là người đốt nhà suốt mười hai năm — đến đêm 17/11, khi Khải nói "cháu xin lỗi cô, vì cổng", bà mới hiểu mình đã sai. Nhưng bà vẫn giữ anh: vì ngoài kia, một người đàn ông có 1.100 tỷ đang chờ, và một bài báo vừa lên sóng. Đây là một hành vi phạm pháp, và nó cũng là hành vi duy nhất trong cả vụ án được làm vì muốn một người sống.',
  },
  {
    id: 'q5',
    prompt: 'Vì sao căn phòng 04 trông như bị khoá trái từ bên trong?',
    kind: 'single',
    weight: 10,
    options: [
      { id: 'a', text: 'Khải tự khoá cửa rồi trốn ra bằng cửa sổ, qua chuồng cọp.' },
      { id: 'b', text: 'Kẻ gian có chìa khoá, còn then cửa tự chốt bị kẹt nên đóng cửa là tự khoá — không ai khoá từ trong cả.' },
      { id: 'c', text: 'Có một lối đi bí mật trong tường phòng 04.' },
      { id: 'd', text: 'Cảnh sát đã khoá cửa lại sau khi khám nghiệm.' },
    ],
    correct: ['b'],
    explain:
      'VC-06: then ngang loại tự chốt, kẹt từ nhiều tháng, kèm phiếu sửa chữa 214/2025 ngày 12/10 chưa xử lý. VC-05 loại trừ cửa sổ: vết nứt nan sắt đã gỉ 5–7 năm. Kết hợp với chìa P.04 (VC-38), câu đố "căn phòng khoá kín" tan biến — nó chưa bao giờ bị khoá từ bên trong.',
  },
  {
    id: 'q6',
    prompt: 'Những lời khai nào là giả? (chọn tất cả đáp án đúng)',
    kind: 'multi',
    weight: 15,
    options: [
      { id: 'a', text: 'Nguyệt: "Đêm 17 tôi ở nhà thuốc."' },
      { id: 'b', text: 'Hiếu: "Tôi ở phòng thu đến gần một giờ sáng."' },
      { id: 'c', text: 'Bà Mơ: "Tôi ngủ từ chín giờ tối, không nghe thấy gì."' },
      { id: 'd', text: 'Bảo: "Một mình tôi giữ chìa khoá dự phòng."' },
      { id: 'e', text: 'Cúc: "Hai giờ sáng tôi thấy hai người đi qua sân."' },
      { id: 'f', text: 'Vinh: "Tôi không quen ai ở số 17A."' },
    ],
    correct: ['a', 'b', 'c', 'd', 'f'],
    explain:
      'Chỉ lời khai của bác Cúc là đúng — và nó là lời khai quan trọng nhất trong cả vụ án. Bốn người còn lại đều nói dối, nhưng vì bốn lý do hoàn toàn khác nhau: Nguyệt sợ mất mặt vì 20 triệu; Hiếu sợ mất mười hai năm làm người tử tế; bà Mơ đang giấu một danh tính đã chết; Bảo sợ mất chức và mất tự do; Vinh sợ mất 1.100 tỷ.',
  },
  {
    id: 'q7',
    prompt: 'Chuyện gì đã xảy ra với bài điều tra của Khải?',
    kind: 'single',
    weight: 10,
    options: [
      { id: 'a', text: 'Chưa bao giờ được đăng — Vinh đã mua đứt toà soạn.' },
      { id: 'b', text: 'Đã được đăng tự động lúc 23:17 ngày 17/11, đúng giờ hẹn sẵn, trước khi Khải bị dẫn xuống hầm.' },
      { id: 'c', text: 'Đã bị Hiếu xoá khỏi hệ thống toà soạn.' },
      { id: 'd', text: 'Được đăng sau khi cảnh sát tìm thấy Khải, nhờ em gái anh ấy.' },
    ],
    correct: ['b'],
    explain:
      'PY-05: máy chủ toà soạn ghi nhận bài đăng đúng 23:17 ngày 17/11 theo lịch hẹn — Khải đã lên lịch trước ít nhất 22 giờ. Đây là cú lật cuối cùng của vụ án: mọi thứ bà Lụa làm trong bốn ngày đều nhằm mục đích bảo vệ một bài báo đã lên sóng từ đêm đầu tiên. Bà không biết điều đó. Bà không biết ai đọc được.',
  },
  {
    id: 'q8',
    prompt: 'Chọn tối đa 5 vật chứng chứng minh kết luận của bạn.',
    hint: 'Chỉ chọn những vật chứng mà nếu thiếu, kết luận của bạn sẽ sụp đổ.',
    kind: 'multi',
    weight: 20,
    options: [], // sinh động từ keyEvidence
    correct: ['r02', 'm01', 'm08', 'r06', 'y08', 'y01', 'm06', 'f01'],
    explain:
      'Bộ tối thiểu để chứng minh: (1) trà có thuốc — VC-02 + VC-32; (2) phòng bị khoá từ ngoài — VC-06 + VC-38; (3) có người sống dưới hầm — VC-20 + VC-13; (4) danh tính người giữ Khải — VC-36 + VC-04; (5) động cơ và sự thật 2013 — PY-01 (băng phục hồi).',
  },
];

// ═══════════════════════════════════════════════════════════════
// KẾT THÚC
// ═══════════════════════════════════════════════════════════════

export const endings: Ending[] = [
  {
    id: 'end-ngoai-cuoc', min: 0, tone: 'bad',
    title: 'NGƯỜI NGOÀI CUỘC',
    rank: 'Tân Binh',
    text:
      'Hồ sơ được đóng lại với một kết luận sai. Khải được cho là "bỏ trốn do áp lực công việc". Bà Mơ tiếp tục bưng trà cho người thuê mới ở phòng 04, mỗi tối, cho đến khi bà mất năm 2031. Bốn ngày cuối cùng, không ai biết Khải đã ở đâu.',
    beats: [
      'Bốn ngày sau, một tờ báo khác đăng tin: “Phóng viên mất tích do áp lực công việc”.',
      'Căn hầm dưới nền Nhà 17A bị đổ bê tông lần thứ hai, lần này có giấy phép.',
      'Bà Mơ tiếp tục bưng trà cho người thuê mới ở phòng 04, mỗi tối, cho đến năm 2031.',
      'Nguyệt vẫn đi làm ở nhà thuốc. Cô không nói với ai rằng mình đã ở trong ngõ đêm đó, nhưng từ năm 2026 cô chọn ca sáng để không phải đi qua cổng 17A lúc trời tối.',
      'Cúc vẫn dậy lúc năm giờ, vẫn đứng bên cửa sổ tầng hai. Bà chờ một chiếc xe máy không bao giờ quay lại, và không ai giải thích cho bà vì sao.',
    ],
    quote: { who: 'Biên bản đóng hồ sơ', text: 'Không đủ căn cứ để tiếp tục điều tra.' },
    aftermath: [

      { who: 'Căn hầm', text: 'Được đổ bê tông lần thứ hai, lần này có giấy phép và có biên bản nghiệm thu. Nó trở thành phần móng của một toà nhà mới, và không giấy tờ nào nhắc tới nó nữa.' },
      { who: 'Nguyễn Minh Khải', text: 'Bốn ngày cuối cùng của anh không có ai ghi lại. Trong hồ sơ, anh là một người đàn ông mất tích vì áp lực công việc — một câu kết luận không cần ai chịu trách nhiệm.' },
      { who: 'Lê Thị Mơ', text: 'Sống tới năm 2031, mỗi tối bưng trà cho người thuê mới ở phòng 04. Không ai trong toà nhà biết bài vị trên bàn thờ bà ghi tên ai.' },
      { who: 'Trần Đức Vinh', text: 'Không một lần bị nhắc tên. Dự án mới của ông ta được duyệt đúng quý sau đó, và ông ta tới dự lễ khởi công bằng xe riêng, đúng giờ.' },
    ],
  },
  {
    id: 'end-tap-su', min: 35, tone: 'mid',
    title: 'BẢN BÁO CÁO CHƯA ĐỦ',
    rank: 'Điều Tra Viên',
    text:
      'Bạn tìm ra cái hầm và tìm thấy Khải còn sống — nhưng không chứng minh được ai đã dẫn anh xuống đó. Vụ án khép lại ở phần "bắt giữ người trái pháp luật". Năm 2013 vẫn là một dòng chữ: "chập điện". Bà Mơ ra toà với án treo. Hiếu không bị ai nhắc tên.',
    beats: [
      'Bạn tìm ra cái hầm và tìm thấy Khải còn sống — nhưng không chứng minh được ai đã dẫn anh xuống đó.',
      'Vụ án khép ở phần “bắt giữ người trái pháp luật”. Năm 2013 vẫn là một dòng chữ: chập điện.',
      'Bà Mơ ra toà với án treo. Hiếu không bị ai nhắc tên. Vinh không bị triệu tập.',
      'Điều duy nhất hệ thống ghi nhận là một người đàn ông được tìm thấy còn sống dưới nền một toà nhà. Còn vì sao anh ta ở đó, ai đưa anh ta xuống, và người phụ nữ tầng trệt đã làm gì trong bốn ngày — tất cả nằm ngoài phạm vi bản cáo trạng.',
      'Khải được hỏi anh có muốn bổ sung gì không. Anh im lặng rất lâu rồi nói: “Không. Bà ấy đã cho tôi ăn.”',
    ],
    quote: { who: 'Bà Mơ, tại phiên sơ thẩm', text: 'Tôi giữ nó lại vì tôi không biết đưa nó ra thì ai bảo vệ nó.' },
    aftermath: [

      { who: 'Lê Thị Mơ', text: 'Bị truy tố tội giữ người trái pháp luật, án treo. Bà về phòng 02, và không ai trong phiên toà hỏi vì sao bà giữ anh lại thay vì để anh đi.' },
      { who: 'Đỗ Trung Hiếu', text: 'Không một lần được triệu tập. Anh ta vẫn dạy nhạc, và mỗi năm tới ngày 17/11 lại uống một mình trong phòng thu, không bật đèn.' },
      { who: 'Trần Đức Vinh', text: 'Ngoài vòng điều tra. Bức ảnh năm 2013 vẫn nằm trong hồ sơ, không ai buộc nó với tên ông ta.' },
      { who: 'Phạm Văn Cúc', text: 'Lời khai năm giờ sáng của bà được ghi là “không đủ độ tin cậy do tuổi tác”. Bà vẫn tiếp tục nói, với bất kỳ ai chịu nghe.' },
    ],
  },
  {
    id: 'end-tham-tu', min: 55, tone: 'mid',
    title: 'HỒ SƠ KHÉP LẠI — GẦN NHƯ',
    rank: 'Thám Tử',
    text:
      'Bạn ghép được gần như mọi mắt xích: cái hầm, tách trà, chìa khoá, danh tính người phụ nữ ở tầng trệt. Nhưng còn một chỗ trống — chỗ mà chỉ một chi tiết nhỏ có thể lấp: 23:17 không phải giờ Khải biến mất, mà là giờ một bài báo đã lên sóng. Thiếu chi tiết đó, động cơ của bà Lụa vẫn chỉ là câu chuyện của một người mẹ.',
    beats: [
      'Bạn ghép được gần như mọi mắt xích: cái hầm, tách trà, chìa khoá, danh tính người phụ nữ ở tầng trệt.',
      'Nhưng còn một chỗ trống: 23:17 không phải giờ Khải biến mất, mà là giờ một bài báo đã lên sóng.',
      'Thiếu chi tiết đó, động cơ của bà Lụa vẫn chỉ là câu chuyện của một người mẹ.',
      'Bạn đã chạm đúng chỗ đau nhất: người phụ nữ ấy không giấu một tội ác, bà giấu một đứa con. Nhưng một khi cái hầm đã được mở, phần còn lại của sự thật buộc phải có người nói ra — và người đó không phải bà.',
      'Ngoài hành lang toà, Khải hỏi điều tra viên một câu mà không ai trong hồ sơ trả lời được: “Nếu bài báo chưa lên sóng, bà ấy có thả tôi ra không?”',
    ],
    quote: { who: 'Cấp trên, khi ký hồ sơ', text: 'Gần đủ. Nhưng “gần đủ” thì chưa ai được trả lại tên.' },
    aftermath: [

      { who: 'Lê Thị Mơ', text: 'Bị khởi tố. Bà nhận tất cả, trừ một điều: bà không nhận mình đã giết ai. Toà ghi nhận đó là lời khai không thành khẩn.' },
      { who: 'Trần Thị Hạnh', text: 'Vẫn nằm trong hồ sơ 2013 dưới dòng chữ “chập điện”. Không ai mở lại, vì không ai buộc được nó với căn hầm năm 2025.' },
      { who: 'Đỗ Trung Hiếu', text: 'Không bị nhắc tên. Hai mươi phút trước đám cháy năm đó vẫn là một dòng chữ trong cuốn sổ không ai đọc.' },
      { who: 'Nguyễn Minh Khải', text: 'Ra viện sau mười một ngày. Anh không dám ngủ trong phòng kín, và không bao giờ uống trà nữa.' },
    ],
  },
  {
    id: 'end-dai-tham-tu', min: 75, tone: 'good',
    title: 'SỰ THẬT KHÔNG BIẾN MẤT',
    rank: 'Thanh Tra',
    text:
      'Bạn dựng lại được toàn bộ mười hai năm: 5 triệu đồng đổi một cánh cổng, 20 triệu đồng đổi một que diêm, 300 triệu đồng đổi một người mẹ chạy khỏi con mình. Khải được đưa ra khỏi hầm lúc 10 giờ 40 phút ngày 20/11, tỉnh, và câu đầu tiên anh nói với điều tra viên là: "Bà ấy cho tôi ăn cơm mỗi ngày. Các anh đừng làm bà ấy đau."',
    beats: [
      'Bạn dựng lại được toàn bộ mười hai năm: 5 triệu đồng đổi một cánh cổng, 20 triệu đồng đổi một que diêm, 300 triệu đồng đổi một người mẹ chạy khỏi con mình.',
      'Khải được đưa ra khỏi hầm lúc 10 giờ 40 phút ngày 20/11, tỉnh, và được đưa thẳng tới bệnh viện.',
      'Bài báo vẫn nằm trên trang nhất. Không ai gỡ nó xuống được nữa.',
      'Phải tới lượt thứ ba triệu tập, Hiếu mới mang cuốn sổ tới. Anh đặt nó lên bàn, không mở, và nói: “Trang đó tôi viết lúc hai mươi hai giờ bốn mươi. Tôi viết xong rồi mới châm lửa.”',
      'Vinh không thừa nhận gì. Nhưng bức ảnh chụp trước cổng 17A tháng 11/2013 đã nằm trong hồ sơ, và trong một hồ sơ thì một bức ảnh nặng hơn một lời phủ nhận.',
    ],
    quote: { who: 'Nguyễn Minh Khải, câu đầu tiên với điều tra viên', text: 'Bà ấy cho tôi ăn cơm mỗi ngày. Các anh đừng làm bà ấy đau.' },
    aftermath: [

      { who: 'Lê Thị Mơ', text: 'Bị khởi tố tội giết người và giữ người trái pháp luật. Tại phiên sơ thẩm bà chỉ nói một câu: “Tôi không giết nó. Tôi chỉ không để nó đi.”' },
      { who: 'Đỗ Trung Hiếu', text: 'Tự thú sau mười hai năm, mang theo cuốn sổ. Người ta hỏi vì sao giờ mới nói, anh trả lời: “Vì bốn ngày vừa rồi tôi mới biết nó còn sống.”' },
      { who: 'Trần Đức Vinh', text: 'Bị triệu tập với tư cách người có liên quan. Luật sư của ông ta giữ ông ta im lặng, nhưng cái tên trong bức ảnh thì không cần lời khai.' },
      { who: 'Lê Quốc Bảo', text: 'Khai ra khoản 50 triệu và mất việc. Anh ta nói mình chỉ đổ đất vì được trả tiền, và đó là sự thật — nhưng không phải sự thật duy nhất.' },
      { who: 'Phạm Văn Cúc', text: 'Lời khai năm giờ sáng trở thành mắt xích cuối cùng của hồ sơ. Bà không được gọi làm chứng, nhưng bà đã đúng từ đầu.' },
    ],
  },
  {
    id: 'end-huyen-thoai', min: 92, tone: 'perfect',
    title: 'MỖI BÍ MẬT ĐỀU ĐỂ LẠI DẤU VẾT',
    rank: 'Huyền Thoại Himorie',
    text:
      'Không một vật chứng nào bị bỏ sót. Bạn tìm ra cả cái nắp hầm không có trong bản vẽ, cả cái then cửa kẹt mà ban quản lý đã bỏ qua, cả cái đồng hồ được lên dây lại để dừng đúng một phút của mười hai năm trước. Và bạn tìm ra điều cuối cùng, thứ mà chính Khải cũng không biết khi anh uống tách trà đó: bài báo đã lên sóng lúc 23:17, và mọi thứ bà Lụa làm sau đó đều là để bảo vệ một sự thật đã không còn cần bảo vệ nữa.',
    beats: [
      'Không một vật chứng nào bị bỏ sót: cả cái nắp hầm không có trong bản vẽ, cả cái then cửa kẹt mà ban quản lý đã bỏ qua, cả cái đồng hồ được lên dây lại để dừng đúng một phút của mười hai năm trước.',
      'Và điều cuối cùng, thứ mà chính Khải cũng không biết khi anh uống tách trà đó: bài báo đã lên sóng lúc 23:17.',
      'Mọi thứ bà Lụa làm sau đó đều là để bảo vệ một sự thật đã không còn cần bảo vệ nữa.',
      'Điều cuối cùng bạn hiểu ra không nằm trong bất kỳ vật chứng nào: bà Lụa giữ Khải lại không phải để bịt miệng anh. Bà giữ anh lại vì sau ngày 17/11/2013, anh là người duy nhất trên đời vẫn còn nhớ tên con gái bà.',
      'Mười hai năm. Một cái tên. Một người mẹ không cho phép cái chết của con mình bị xoá lần thứ hai — và một người đàn ông trẻ, chỉ vì đứng đúng chỗ sai giờ, đã trở thành cái giá của việc đó.',
    ],
    quote: { who: 'Bà Lụa, khi được hỏi vì sao vẫn giữ anh lại sau khi biết mình đã sai', text: 'Vì nó là người duy nhất trong cái ngõ này còn nhớ tên con tôi.' },
    aftermath: [

      { who: 'Lê Thị Mơ', text: 'Bị khởi tố. Bà không xin giảm án, chỉ xin được mang theo tấm ảnh trong phòng 02 vào trại tạm giam. Đơn được chấp thuận.' },
      { who: 'Nguyễn Minh Khải', text: 'Ra viện, làm chứng, và xin được gặp bà một lần trước phiên toà. Cuộc gặp kéo dài bốn phút. Anh không hỏi vì sao. Bà không giải thích.' },
      { who: 'Đỗ Trung Hiếu', text: 'Tự thú. Điều duy nhất anh ta xin là được nộp lại hai mươi triệu năm 2013 — số tiền chưa từng tiêu tới, vẫn nằm trong một phong bì dán kín.' },
      { who: 'Trần Đức Vinh', text: 'Bị điều tra về hành vi của năm 2013. Ông ta sẽ mất nhiều năm để giải thích vì sao một que diêm lại đáng giá hai mươi triệu, và vì sao ông ta vẫn nhớ tên một người giúp việc.' },
      { who: 'Khu tập thể 17A', text: 'Bức tường phía sau dãy B bị đập để mở hầm. Ở chỗ đó người ta dựng một tấm biển nhỏ, không phải để tưởng niệm, mà để ghi rằng nơi này từng có một người.' },
    ],
  },
];

// ═══════════════════════════════════════════════════════════════
// GIẢI ĐÁP TOÀN BỘ
// ═══════════════════════════════════════════════════════════════

export const solution = [
  {
    type: 'h' as const,
    text: 'I. MƯỜI HAI NĂM TRƯỚC — ĐÊM 17/11/2013',
  },
  {
    type: 'p' as const,
    text:
      'Biệt thự 17A cuối ngõ 17 là nơi trú ngụ của năm hộ nghèo. Trong đó có bà Trần Thị Lụa, 52 tuổi, bán cơm bình dân ở sân trong, và con gái bà — Trần Thị Hạnh, 21 tuổi.',
  },
  {
    type: 'p' as const,
    text:
      'Bà Lụa làm chủ hụi của cả ngõ: 31 hộ, mỗi tháng 500.000đ, tổng 420 triệu. Tháng 9/2013, Trần Đức Vinh — một cò đất đang gom khu đất cho dự án Tân Hòa Complex — hứa mua lại căn nhà với giá cao và đề nghị bà ứng trước 300 triệu. Bà đưa. Hắn không trả.',
  },
  {
    type: 'p' as const,
    text:
      'Vinh cần các hộ dọn đi. Tháng 10/2013, hắn gặp Đỗ Trung Hiếu — 21 tuổi, mẹ vừa xuất viện với khoản nợ 6,2 triệu — và trả 20 triệu để "đốt cái kho cho chúng nó sợ". Vinh nói trong kho không có ai. Vinh biết trong kho có người: bà Lụa đã kê một chiếc giường tạm ở đó vì bị dọa đốt mấy đêm liền.',
  },
  {
    type: 'p' as const,
    text:
      'Hiếu cần một thứ nữa: cánh cổng phía sau. Cậu nhờ bạn thân — Nguyễn Minh Khải, 20 tuổi, sinh viên, người giữ chìa cổng để khoá cửa mỗi đêm — để cổng mở và đi vắng tối hôm đó. Trả 5 triệu. Khải đang cần tiền chạy thận cho bố. Khải nhận tiền, mở cổng, và đi về. Anh không biết người ta sẽ đốt.',
  },
  {
    type: 'p' as const,
    text:
      '22 giờ 40 phút ngày 17/11/2013, Hiếu viết vào sổ tay: "Tôi đã làm điều tồi tệ nhất đời mình." Rồi anh ta vẫn đi đốt. Ngọn lửa bắt đầu ở kho dưới gầm cầu thang. 23 giờ 17 phút, tổng đài 114 nhận tin. Hạnh ở trong kho. Vinh đến lúc 23:30, tự tay kéo cô ra vỉa hè, nghe cô nói "cứu mẹ cháu", rồi lên xe đi. Hạnh mất lúc 04:10 ngày 18/11 tại Bạch Mai.',
  },
  {
    type: 'p' as const,
    text:
      'Bà Lụa đứng ở bậc cửa và thấy tất cả. Bốn giờ chiều hôm sau, bác sĩ ra nói "chị ạ". Bà đi ra, đứng ở cột điện trước cổng Bạch Mai, và nghĩ tới 420 triệu đồng của ba mươi mốt hộ. Bà bỏ đi. Bảy tháng sau bà trở lại Hà Nội, và năm 2017 bà về đúng con ngõ ấy với cái tên Lê Thị Mơ.',
  },
  { type: 'h' as const, text: 'II. MƯỜI HAI NĂM SAU — BỐN NGÀY' },
  {
    type: 'p' as const,
    text:
      'Tháng 8/2025, Khải — nay là phóng viên điều tra — nhận một tin nhắn nặc danh: "17A. Mười hai năm. Con gái bà Lụa chết không phải do chập điện." Người gửi là bà Lụa. Bà chọn anh vì bà đã theo dõi anh từ xa và tin anh là người sẽ viết.',
  },
  {
    type: 'p' as const,
    text:
      'Trong ba tháng, Khải dựng lại toàn bộ vụ án: biên bản 2013, sổ hụi, quy hoạch đất, hợp đồng của Hiếu với Trường Sơn. Anh gặp Hiếu ngày 15/11 và bật đoạn băng ghi âm cuộc nói chuyện. Hiếu thú nhận và xin 48 giờ. Khải đồng ý — anh đã biết sự thật từ năm 2015 và đã chọn không nói, suốt bảy năm.',
  },
  {
    type: 'p' as const,
    text:
      'Ngày 17/11, Khải lên lịch đăng bài lúc 23:17 — đúng mười hai năm, đúng phút. Anh thu một cuộn băng để phòng thân, để lại tờ giấy "tìm dưới chân" trong ngăn kéo, và tối hôm đó mời bà Mơ lên uống trà.',
  },
  {
    type: 'p' as const,
    text:
      'Bà Lụa lên lúc 22:58 với một tách trà có ba viên zolpidem nghiền. Bà đã tin suốt mười hai năm rằng Khải là người đốt nhà — bà theo dõi anh ba tháng, gieo cho anh từng dấu vết, dán ảnh con gái mình lên tường phòng anh. Nhưng đêm đó Khải nói: "Cháu xin lỗi cô. Vì cái cổng. Cháu mở cổng." Và bà hiểu ra bà đã nghi oan cho anh mười hai năm.',
  },
  {
    type: 'p' as const,
    text:
      'Bài báo lên sóng lúc 23:17. Điện thoại Khải tắt lúc 23:04. Anh ngủ gục. Bà Lụa — người phụ nữ 64 tuổi đã chở thùng bia bằng xe đẩy suốt hai mươi năm — dẫn anh xuống cầu thang lúc 01 giờ 50, qua sân, ngang chõng bác Cúc ("sột soạt, sột soạt, đều như đếm nhịp"), tới nắp hầm Nhà 17A. Căn hầm không có trong bản vẽ phá dỡ. Căn hầm bà biết rõ vì bà từng ngủ ở đó.',
  },
  {
    type: 'p' as const,
    text:
      'Bà giữ anh bốn ngày. Bà mang cơm, nước, chăn. Bà đậy nắp hầm lại. Bà nói với anh: "Cháu viết ra đi. Rồi cháu ra bằng cửa chính." Vì bà biết: ngoài kia có một người đàn ông đang giữ 1.100 tỷ, và một người đàn ông khác đang cầm 480 triệu. Một nhân chứng còn sống thì phải được giấu ở nơi không ai giấu.',
  },
  {
    type: 'p' as const,
    text:
      'Sáng 18/11 lúc 05:00, Hiếu — người vừa nghe tiếng thở dưới nắp hầm — đậy nắp lại và bỏ chạy. Anh ta đã đậy cái nắp lên người bạn thân nhất của mình, và tự nói với mình đó là chuột. Đó là chi tiết khiến Hiếu không phải kẻ bắt cóc, mà là kẻ hèn nhát — một tội khác.',
  },
  { type: 'h' as const, text: 'III. SỰ THẬT CUỐI CÙNG' },
  {
    type: 'p' as const,
    text:
      'Điều khiến vụ án này không có người hùng: mọi nhân vật đều đúng ở một chỗ và sai ở một chỗ khác. Khải mở cổng vì 5 triệu đồng, và mười hai năm sau anh viết bài báo về chính mình. Hiếu đốt nhà và bỏ mặc bạn mình dưới hầm, nhưng cũng là người duy nhất trong ngõ đã sống mười hai năm trong hình phạt tự tuyên. Vinh đã ra lệnh đốt và cũng là người duy nhất kéo Hạnh ra khỏi lửa. Bảo đã nhận 50 triệu và cũng là người đã ký giấy giữ lại phần nền cho một người mẹ không có mộ để thắp hương. Bà Lụa đã bỏ con gái mình lại, và cũng là người duy nhất trong cả vụ án chịu trách nhiệm pháp lý cho việc giữ một người đang sống.',
  },
  {
    type: 'p' as const,
    text:
      'Còn Khải: người được ghi là "nạn nhân" trong suốt hồ sơ, hóa ra là người đã mở cánh cửa cho tất cả. Anh không phải thủ phạm. Anh chỉ là người đầu tiên trong chuỗi những người đã nhận tiền để làm một việc nhỏ, và không ai trong số họ nghĩ việc nhỏ đó sẽ giết ai.',
  },
  {
    type: 'p' as const,
    text:
      '23:17. Mười hai năm. Một phút. Một cái đồng hồ được lên dây lại để dừng đúng chỗ ấy, để người ta phải hỏi: ai đã dừng nó, và tại sao người đó muốn chúng ta nhìn về phía sau.',
  },
];

export const redHerrings = [
  { clueId: 'r05', note: 'Nan sắt chuồng cọp bị nứt — trông như lối thoát, nhưng vết gỉ đã 5–7 năm. Đây là bẫy dễ mắc nhất của hồ sơ.' },
  { clueId: 'y06', note: 'Phiến đá "17A" bị úp mặt — chỉ có nghĩa lịch sử, không có giá trị truy tố.' },
  { clueId: 's06', note: 'Cưa sắt trong hộp đồ nghề của Hiếu — vết kim loại trắng là bê tông, không phải sắt, và cũng không phải hung khí.' },
  { clueId: 's09', note: 'Ảnh Hiếu và Khải — bằng chứng của một tình bạn thật, không phải bằng chứng của tội ác. Đây là lý do Hiếu được giữ lại phần còn lại của cuộn băng.' },
  { clueId: 'y10', note: 'Khoảng trống 24 phút trên camera (01:38–02:02) trông rất đáng ngờ — nhưng đó là mất nguồn điện do mưa, không phải bị xoá. Cái bẫy nằm ở chỗ: nếu tin đây là bằng chứng bị tiêu huỷ, bạn sẽ bỏ qua khung 02:14.' },
  { clueId: 's04', note: 'Viện phí mẹ Hiếu năm 2013 giải thích vì sao anh ta nhận tiền, không chứng minh anh ta đốt nhà. Động cơ kinh tế không phải bằng chứng.' },
];

// ═══════════════════════════════════════════════════════════════
// CHUỖI SUY LUẬN — giảng lại ở phần kết luận
// Mỗi bước: một khẳng định, một lý do, và những vật chứng chống lưng.
// Không bước nào là "vì tác giả nói thế".
// ═══════════════════════════════════════════════════════════════

export const reasoning: ReasoningStep[] = [
  {
    id: 'rs1',
    questionId: 'q1',
    claim: 'Khải chưa từng rời khỏi khu tập thể trong đêm 17/11.',
    because:
      'Camera ghi một người cao 1,75–1,80m dắt xe máy ra khỏi ngõ lúc 02:14 với yên sau trống. Khải cao 1,68m. Một người không có mặt trong khung hình thì không thể là người trong khung hình.',
    evidence: ['f06', 'y10'],
  },
  {
    id: 'rs2',
    questionId: 'q1',
    claim: 'Anh bị chuốc thuốc trước khi bị dẫn đi.',
    because:
      'Hai tách trà trên bệ cửa sổ, một tách vẫn còn ấm sau ba ngày. Vỉ zolpidem trong phòng 02 thiếu sáu viên, và đơn thuốc được bán ngày 03/11 tại nhà thuốc của Nguyệt.',
    evidence: ['r02', 'm01'],
  },
  {
    id: 'rs3',
    questionId: 'q5',
    claim: 'Căn phòng chưa bao giờ bị khoá trái từ bên trong.',
    because:
      'Then ngang loại tự chốt đã kẹt từ tháng 10, phiếu sửa chữa 214/2025 vẫn chưa xử lý. Và có một chìa dự phòng P.04 nằm trong tay người không được phép giữ nó.',
    evidence: ['r06', 'm08'],
  },
  {
    id: 'rs4',
    questionId: 'q2',
    claim: 'Người dẫn Khải xuống hầm là người ở tầng trệt, không phải một kẻ lạ.',
    because:
      'Xe đẩy tay dính bùn đỏ, đôi dép cỡ 39 bỏ quên ở miệng hầm, và lời khai duy nhất trung thực trong cả vụ án: một người thấp đặt tay lên vai dìu một người cao đi không vững.',
    evidence: ['y03', 'y09', 't_cuc_1', 'y04'],
  },
  {
    id: 'rs5',
    questionId: 'q2',
    claim: 'Người đó là Trần Thị Lụa — người được cho là đã chết năm 2013.',
    because:
      'Người thứ năm trong bức ảnh 2013 không ai nhận ra; CMND “Lê Thị Mơ” chỉ được cấp năm 2017; và trong hộp sắt có một bức ảnh cũ chụp bà Lụa với con gái.',
    evidence: ['f07', 'm03', 'm06', 'r04'],
  },
  {
    id: 'rs6',
    questionId: 'q4',
    claim: 'Bà không giữ Khải để giết, mà để buộc anh viết ra sự thật.',
    because:
      'Bảy vỏ chai rỗng, một can nước, một tấm chăn, và mười hai trang viết tay trong hầm. Không có vết máu, không có vũ khí, không có dấu hiệu bỏ đói.',
    evidence: ['y08', 'f04', 'y01'],
  },
  {
    id: 'rs7',
    questionId: 'q3',
    claim: 'Cái chết của Hạnh có ba người chịu trách nhiệm, ở ba mức khác nhau.',
    because:
      'Cuộn băng phục hồi được: Hiếu thú nhận đã châm lửa. Hợp đồng 480 triệu và 20 triệu chuyển khoản: Vinh là người ra lệnh. Và chính bài báo của Khải: anh là người mở cánh cổng với giá 5 triệu.',
    evidence: ['f01', 's03', 'f05', 's05'],
  },
  {
    id: 'rs8',
    questionId: 'q7',
    claim: 'Bài điều tra đã lên sóng lúc 23:17, trước khi Khải mất liên lạc.',
    because:
      'Máy chủ toà soạn ghi nhận bài đăng theo lịch hẹn đặt trước ít nhất 22 giờ. Nghĩa là mọi thứ bà Lụa làm trong bốn ngày sau đó chỉ để bảo vệ một sự thật đã không còn cần bảo vệ.',
    evidence: ['f05', 'r07'],
  },
];

// ═══════════════════════════════════════════════════════════════
// CHUỖI SUY LUẬN ĐẦY ĐỦ — 8 chặng của một vụ án được giải
// Chỉ hiển thị ở màn kết thúc. Mỗi chặng trả lời: từ dữ kiện nào,
// suy ra điều gì, và điều đó loại bỏ khả năng nào.
// ═══════════════════════════════════════════════════════════════

export const deduction: DeductionStep[] = [
  {
    id: 'd1',
    phase: 'manh-moi',
    title: 'Điểm khởi đầu: một người không rời khỏi ngõ',
    body:
      'Camera tiệm vàng ghi được đúng một lần xe máy ra khỏi ngõ lúc 02:14, người lái cao 1,75–1,80m, yên sau trống. Khải cao 1,68m. Không có khung hình thứ hai nào. Nghĩa là trong toàn bộ đêm 17, không ai nhìn thấy Khải ra khỏi ngõ 17. Một người không ra khỏi ngõ thì vẫn ở trong ngõ.',
    evidence: ['f06', 'y10'],
  },
  {
    id: 'd2',
    phase: 'phat-hien',
    title: 'Phát hiện làm thay đổi hướng điều tra: hai tách trà',
    body:
      'Trên bệ cửa sổ phòng 04 có hai tách trà, một tách vẫn còn ấm sau ba ngày. Trong tách có zolpidem. Vỉ thuốc trong phòng 02 thiếu đúng sáu viên so với ngày mở vỉ. Hai vật chứng rời nhau, ghép lại thành một hành vi: chuốc thuốc. Và chuốc thuốc là hành vi của người được mời vào phòng — không phải của kẻ đột nhập.',
    evidence: ['r02', 'm01'],
  },
  {
    id: 'd3',
    phase: 'lien-ket',
    title: 'Nối các mảnh rời: căn phòng không hề bị khoá từ bên trong',
    body:
      'Then ngang trong phòng 04 là loại tự chốt, đã kẹt từ tháng 10 theo phiếu sửa chữa 214/2025 chưa xử lý. Ngày 20/11, cửa phải bị phá từ ngoài vào. Ba dữ kiện này loại trừ nhau theo kiểu: nếu cửa không thể chốt được từ bên trong, thì câu “nạn nhân tự khoá cửa” là câu vô nghĩa. Người khoá cửa đứng ở ngoài.',
    evidence: ['r06', 'm08', 'r10'],
  },
  {
    id: 'd4',
    phase: 'mau-thuan',
    title: 'Mâu thuẫn trong lời khai chỉ ra một danh tính thứ hai',
    body:
      'Bà Mơ khai ngủ từ 21:00 và không nghe thấy gì. Nguyệt khai 21:58 có một người phụ nữ nhỏ người bưng khay hai tách trà lên tầng 4. Nhưng điều phá vỡ bà Mơ không phải tách trà — mà là sổ hụi năm 2013, nơi dòng thứ ba ghi “Chị Mơ (phòng 02)”. Một người về hưu năm 2017 không thể đóng hụi ở phòng 02 năm 2013. Danh tính hiện tại của bà được tạo ra sau ngày 17/11/2013.',
    evidence: ['t_nguyet_2', 'm03', 'm06'],
  },
  {
    id: 'd5',
    phase: 'gia-thuyet',
    title: 'Giả thuyết ban đầu — và vì sao nó hợp lý',
    body:
      'Một phóng viên viết bài về sai phạm đất đai, ba ngày sau biến mất, không mang theo điện thoại rời khỏi ngõ. Giả thuyết hợp lý nhất là: anh ta bị bắt đi để bịt miệng, bởi một người có lợi ích trong bài báo đó. Giả thuyết này giải thích được thời điểm, động cơ, và cả việc không có dấu vết rời đi.',
    evidence: ['s02', 'm04'],
  },
  {
    id: 'd6',
    phase: 'bac-bo',
    title: 'Ba giả thuyết bị bác bỏ — bằng chứng, không phải cảm giác',
    body:
      'Một kết luận chỉ đứng được khi nó loại bỏ được những khả năng khác. Ba khả năng dưới đây bị loại bởi vật chứng cụ thể.',
    evidence: ['r06', 'm06', 'y01', 'f04'],
    ruledOut: [
      {
        what: 'Khải tự bỏ đi vì áp lực công việc',
        because:
          'Không có khung hình nào ghi anh ra khỏi ngõ; ví, điện thoại, máy ảnh còn trong phòng; và một người tự đi thì không để lại hai tách trà có thuốc ngủ.',
      },
      {
        what: 'Kẻ lạ đột nhập, bắt cóc',
        because:
          'Then cửa kẹt nên cửa không thể chốt từ trong; chìa P.04 trong sổ bàn giao bị thiếu đúng một chiếc; và không có dấu vết cưỡng bức nào ở cửa. Người vào phòng cầm chìa.',
      },
      {
        what: 'Bà Mơ là người hàng xóm ngủ sớm, chỉ giữ Khải vì sợ',
        because:
          'Bảy vỏ chai rỗng, một can nước, một tấm chăn và mười hai trang viết tay trong hầm cho thấy một người được nuôi sống bốn ngày. Sợ hãi không nuôi ai bốn ngày.',
      },
    ],
  },
  {
    id: 'd7',
    phase: 'quyet-dinh',
    title: 'Bằng chứng quyết định: ai đã dẫn anh xuống hầm',
    body:
      'Xe đẩy tay dính bùn đỏ đúng bằng bùn trong hầm. Một chiếc dép cỡ 39 bỏ quên ở miệng hầm. Bác Cúc thấy hai người đi về phía sau dãy B lúc 02:00, một người thấp hơn. Bức ảnh chụp trước cổng 17A tháng 11/2013 có năm người, và người thứ năm không ai nhận ra — cho tới khi đối chiếu với ảnh trên CMND “Lê Thị Mơ” cấp năm 2014. Bốn mảnh, một người.',
    evidence: ['y03', 'y09', 't_cuc_1', 'r04', 'f07'],
  },
  {
    id: 'd8',
    phase: 'ket-luan',
    title: 'Kết luận — và điều không ai trong hồ sơ nói ra',
    body:
      'Bài điều tra của Khải đã được đặt lịch và lên sóng lúc 23:17, trước khi anh mất liên lạc. Nghĩa là bà Lụa ra tay sau khi sự thật đã được công bố. Bà không giữ Khải để bịt miệng — bà giữ anh lại vì anh là người duy nhất trong cái ngõ đó còn nhớ tên con gái bà. Đó là lý do vụ án này không có ai hoàn toàn vô tội, và cũng không có ai hoàn toàn là ác.',
    evidence: ['r07', 'f05', 'y01'],
  },
];

export const DEDUCTION_PHASE_LABEL: Record<DeductionStep['phase'], string> = {
  'manh-moi': 'manh mối ban đầu',
  'phat-hien': 'phát hiện quan trọng',
  'lien-ket': 'liên kết manh mối',
  'mau-thuan': 'mâu thuẫn lời khai',
  'gia-thuyet': 'giả thuyết ban đầu',
  'bac-bo': 'giả thuyết bị bác bỏ',
  'quyet-dinh': 'bằng chứng quyết định',
  'ket-luan': 'kết luận',
};
