import type { Victim, Suspect } from '../../types';

export const victim: Victim = {
  name: 'Nguyễn Minh Khải',
  age: 32,
  job: 'Phóng viên điều tra — báo Tiếng Nói Đô Thị',
  status: 'MẤT TÍCH từ 23:00 ngày 17/11/2025',
  portrait: 'khai',
  summary:
    'Sống một mình tại phòng 04, tầng 4 khu B tập thể 17. Mất tích sau khi gửi cho bạn thân một tin nhắn cảnh báo. Ba ngày sau, căn phòng được tìm thấy khoá trái từ bên trong, không có người.',
  bio: [
    'Sinh 1993 tại Hà Nội, trong gia đình công chức nhỏ ở phố Tân Hòa. Bố mất năm 2011 vì suy thận, mẹ mất năm 2020. Có một em gái là Nguyễn Minh Nguyệt.',
    '2011–2015: sinh viên Học viện Báo chí. Trong thời gian này ở trọ tại gác xép Nhà 17A — căn biệt thự cùng ngõ, bị cháy tháng 11/2013.',
    '2016–2019: phóng viên phường, viết về giải phóng mặt bằng, cháy chung cư, hụi vỡ. Bắt đầu được giao đề tài điều tra từ 2020.',
    '2023: loạt bài "Ai trả tiền cho những căn nhà chết" — về các vụ cháy nhà cũ được quy hoạch thành dự án. Không có ai bị khởi tố.',
    '2025: nghỉ phép 5 ngày (12–16/11) nhưng không rời Hà Nội. Trong sổ ghi chép có 12 trang chỉ về một địa chỉ: 17A.',
  ],
  lastSeen:
    '19:05 ngày 17/11/2025 — camera tiệm vàng ghi lại cảnh Khải đi bộ vào ngõ 17, tay cầm túi nilon. Bác Cúc trông xe nói anh mua thuốc lá ở quán đầu ngõ rồi lên phòng. Điện thoại ngừng phát tín hiệu từ 23:04 cùng ngày.',
  habits: [
    'Hút Thăng Long, ngày 4–6 điếu, thường ra ban công.',
    'Uống trà mạn mỗi tối, pha bằng tách riêng, đặt trên bệ cửa sổ.',
    'Ghi âm mọi cuộc phỏng vấn bằng máy ghi âm cassette cũ vì "băng thì không ai xoá được từ xa".',
    'Khoá cửa phòng theo phản xạ, kể cả khi xuống tầng dưới lấy nước.',
  ],
};

export const suspects: Suspect[] = [
  {
    id: 'nguyet',
    name: 'Nguyễn Minh Nguyệt',
    age: 26,
    job: 'Dược sĩ — chủ nhà thuốc Minh Nguyệt, đầu ngõ 17',
    role: 'Em gái ruột của người mất tích',
    portrait: 'nguyet',
    accent: '#7a5c8f',
    appearance:
      'Thấp, dáng gọn, tóc buộc đuôi ngựa, đeo kính gọng mảnh. Luôn mặc áo blouse trắng dù ngoài giờ. Ngón tay trỏ phải có sẹo nhỏ do dao cắt thuốc.',
    personality:
      'Nói nhanh, phản ứng nhanh, hay cắt lời người khác trước khi họ nói xong. Kiểu người phải kiểm soát mọi thứ, và sợ nhất là bị coi là trẻ con.',
    past:
      'Bố mất khi cô 12 tuổi, anh trai vừa thi đại học vừa đi làm thêm để nuôi cô ăn học. Cô mở nhà thuốc năm 2022 bằng tiền vay nóng 300 triệu, giấu gia đình. Đến tháng 9/2025 vẫn còn nợ 118 triệu, lãi cắt cổ.',
    relations: [
      { with: 'khai', text: 'Em gái. Yêu anh trai, nhưng 12 tuổi đã nghe anh nói câu "để anh lo" quá nhiều lần nên ám ảnh chuyện phải tự lo.' },
      { with: 'hieu', text: 'Quen biết xã giao. Hiếu từng vá miễn phí loa phường cho nhà thuốc.' },
      { with: 'mo', text: 'Bà Mơ mua thuốc ngủ ở nhà thuốc của cô ngày 03/11 — Nguyệt không nhớ mặt, chỉ nhớ đơn.' },
    ],
    motive:
      'Ngày 17/11, cô đến phòng anh trai để vay 20 triệu. Hai người cãi nhau rất to. Nếu anh cô mất tích sau cuộc cãi nhau đó, cô là người cuối cùng nhìn thấy anh, và có dấu vân tay trong ngăn kéo tiền.',
    secret:
      'Cô đã lấy 20 triệu trong ngăn kéo của anh lúc 22:00 ngày 17/11, sau khi cãi nhau. Và cô đã nói dối về giờ đến, vì sợ bị coi là nghi phạm.',
    initialStatement:
      '"Anh tôi hôm đó ở nhà. Chiều 16 em có qua lấy hộp khẩu trang rồi về. Đêm 17 em ở nhà thuốc kiểm kê đến mười một giờ. Em không biết gì hơn."',
    anomalies: [
      'Khai lần cuối gặp là 16/11, nhưng camera ghi rõ 21:12 ngày 17/11 cô đi vào ngõ, 22:04 đi ra.',
      'Nói "ở nhà thuốc kiểm kê", nhưng nhà thuốc đóng cửa 21:30 và hàng xóm thấy đèn tắt.',
      'Biết rõ "anh tôi khoá cửa theo phản xạ" — chi tiết chưa ai công bố.',
      'Khi được hỏi có ai khác đến phòng 04 tối hôm đó, cô im lặng 4 giây rồi đổi chủ đề sang chuyện hiệu thuốc.',
    ],
    hiding:
      'Việc cô đến lúc 21:12 và nhìn thấy bà Mơ bưng khay trà lên cầu thang lúc khoảng 22:20 — chi tiết có thể phá vỡ toàn bộ vụ án. Cô im lặng không chỉ vì khoản 20 triệu, mà vì cô đã tự hỏi mình suốt ba ngày: "Nếu mình nói ra, có phải mình đã tố cáo người đã cho mình uống nước đường suốt mười hai năm không?"',
  },
  {
    id: 'hieu',
    name: 'Đỗ Trung Hiếu',
    age: 33,
    job: 'Chủ phòng thu Hạc Vàng — thu âm quảng cáo, lồng tiếng',
    role: 'Bạn thân mười hai năm của người mất tích',
    portrait: 'hieu',
    accent: '#3f6b6b',
    appearance:
      'Cao 1m70, gầy nhưng vai rộng, tóc cắt sát, râu quai nón tỉa gọn. Vết bỏng cũ hình đồng xu ở mu bàn tay phải. Luôn mang theo một hộp thuốc lá Marlboro.',
    personality:
      'Điềm đạm, ít nói, hay im lặng đúng lúc người khác cần một câu trả lời. Là kiểu người mà cả xóm tin, và chính vì thế mà không ai nghi ngờ.',
    past:
      '1992–2013 sống ở gác xép 17A cùng mẹ. Mẹ bị xuất huyết não tháng 10/2013, viện phí 18,4 triệu, thiếu 6,2 triệu. Sau vụ cháy, anh mở phòng thu bằng một khoản tiền không rõ nguồn gốc. Mẹ mất tháng 6/2015.',
    relations: [
      { with: 'khai', text: 'Bạn thân từ 2013. Nhưng trong 12 năm, Hiếu chỉ lên phòng 04 ba lần. Anh nói "thang máy hỏng", nhưng thang bộ chỉ 4 tầng.' },
      { with: 'vinh', text: 'Ký hợp đồng 480 triệu với công ty của Vinh tháng 3/2025. Có một sim rác liên lạc riêng.' },
      { with: 'mo', text: 'Anh không biết bà Mơ là ai. Anh vẫn nghĩ mẹ của Hạnh đã chết cháy cùng con gái.' },
    ],
    motive:
      'Ngày 15/11, Khải gọi anh đến và nói: "Tao biết ai đốt nhà 17A." Hai ngày sau Khải mất tích. Nếu Khải nói ra, Hiếu mất tất cả — phòng thu, con gái, mười hai năm làm người tử tế.',
    secret:
      'Chính Hiếu là người châm lửa đêm 17/11/2013, vì 20 triệu đồng của Trần Đức Vinh. Anh không biết trong kho có người. Sau đó anh quay lại và bế Trần Thị Hạnh ra khỏi đám cháy — nhưng cô đã bỏng 78% và mất tại bệnh viện lúc 4 giờ sáng.',
    initialStatement:
      '"Khải là bạn thân nhất của tôi. Tối 17/11 tôi ở phòng thu làm nhạc quảng cáo đến gần một giờ sáng. Có file trên máy. Tôi có nhận được tin nhắn của nó lúc 22:51, nhưng tôi nghĩ nó say nên tôi không trả lời. Giá mà tôi trả lời."',
    anomalies: [
      'File ghi âm 15/11 dài 41 phút đã bị xoá khỏi ổ cứng trước khi công bố tin mất tích.',
      'Đầu thuốc Marlboro trong gạt tàn phòng 04 — loại anh ta hút, loại Khải không hút.',
      'Máy xoá băng nam châm trong phòng thu — thiết bị không dùng cho thu âm thông thường.',
      'Anh ta chủ động đề nghị với cảnh sát: "Các anh nên xem lại ông Vinh" — trong khi chưa ai nhắc đến Vinh.',
      'Khai "ở phòng thu đến gần một giờ sáng", nhưng điện thoại di động phát tín hiệu ở cột sóng phía sân sau khu tập thể lúc 00:40–02:20.',
    ],
    hiding:
      'Anh ta đã ở đúng vị trí nắp hầm lúc 01:00 ngày 18/11 — không phải để giam ai, mà để đậy lại nắp hầm cho kín sau khi phát hiện nó bị mở. Anh ta tưởng Khải đã chết trong hầm. Anh ta đã tự tay đậy nắp hầm lên người bạn thân nhất của mình. Đó là lý do anh ta gần như sụp đổ khi người ta mở nó ra và thấy Khải còn sống.',
  },
  {
    id: 'mo',
    name: 'Lê Thị Mơ',
    alias: 'Trần Thị Lụa',
    age: 64,
    job: 'Hưu trí (khai: giáo viên tiểu học nghỉ hưu, Nam Định)',
    role: 'Hàng xóm tầng trệt — người bưng trà mỗi tối',
    portrait: 'mo',
    accent: '#8a7a4a',
    appearance:
      'Nhỏ người, tóc bạc cắt ngắn, da nâu rám. Mặc áo bà ba hay áo cánh nâu, chân đất trong nhà. Nói giọng Hà Nội gốc nhưng thỉnh thoảng lẫn âm Nam Định. Mắt trái hơi lác sau một lần ngã.',
    personality:
      'Nhẹ nhàng đến mức người ta quên mất bà có ở đó. Hay cho hàng xóm rau muống, hay hỏi thăm, hay nhớ chính xác ngày tháng người khác ốm. Không bao giờ hỏi hai câu về cùng một chuyện.',
    past:
      'Thật ra là Trần Thị Lụa — chủ quán cơm bình dân ở sân trong Nhà 17A, mẹ của Trần Thị Hạnh. Tháng 9/2013 bà gom tiền hụi của 31 hộ trong ngõ (420 triệu) và cho Trần Đức Vinh vay 300 triệu, vì Vinh hứa mua lại căn nhà với giá cao và trả trước. Vinh không trả. Ngày 17/11/2013, con gái bà chết cháy trong căn nhà ấy.',
    relations: [
      { with: 'khai', text: 'Hai người nói chuyện với nhau suốt ba tháng mà Khải không biết bà là ai. Bà là nguồn tin nặc danh đầu tiên của anh.' },
      { with: 'hieu', text: 'Bà biết chính xác Hiếu là người châm lửa, biết từ năm 2014 qua lá đơn của Vinh. Và bà đã để yên cho anh ta sống mười hai năm.' },
      { with: 'vinh', text: 'Kẻ nợ bà 300 triệu và là người ra lệnh đốt nhà. Bà chưa từng gặp lại hắn ta kể từ tang lễ.' },
      { with: 'bao', text: 'Quan hệ hàng xóm dễ chịu. Bảo gửi bà giữ chìa khoá mỗi lần đi công tác.' },
    ],
    motive:
      'Con gái bà chết cháy. Người mở cổng cho kẻ đốt nhà là Nguyễn Minh Khải. Trong mười hai năm, bà tin rằng Khải là người đã đốt. Bà có đủ lý do để muốn Khải biến mất — và đủ kiên nhẫn để làm điều đó từ từ.',
    secret:
      'Bà không chết trong vụ cháy. Bà là Lê Thị Mơ, sống cách nơi con gái chết hai mươi mét, suốt tám năm. Bà đã cho Khải uống trà có thuốc ngủ, dẫn anh xuống hầm Nhà 17A lúc 02:00 ngày 18/11, và đến ngày 21/11 vẫn mang cơm xuống cho anh mỗi sáng.',
    initialStatement:
      '"Tôi ngủ sớm lắm, chín giờ tối là lên giường. Đêm đó mưa, tôi không nghe thấy gì. Cháu Khải ngoan, tối nào tôi cũng bưng trà lên cho cháu. Tội nghiệp, nó sống một mình. Các anh tìm ông Vinh đi, ông ta ghê lắm."',
    anomalies: [
      'Khai "ngủ từ chín giờ" nhưng không giải thích được vì sao có tách trà còn ấm trong phòng 04 sáng 20/11.',
      'Điện thoại cục gạch của bà có 31 tin nhắn từ số của Khải, bắt đầu từ tháng 8/2025.',
      'Bà nói "không có người thân", nhưng trong hộp sắt có sổ hụi của bà Lụa và một ảnh cũ có chính bà.',
      'Bà là người duy nhất nhắc tên Trần Đức Vinh trước cả khi cảnh sát hỏi — hai lần, trong hai ngày khác nhau, dùng cùng một câu.',
      'Không bao giờ ra khỏi cửa quá 6 giờ sáng. Trong ba ngày 18–20/11, bà đi chợ lúc 4 giờ 50 sáng và về trong 25 phút.',
    ],
    hiding:
      'Bà đang giữ Nguyễn Minh Khải trong hầm Nhà 17A — vì hai lý do chồng lên nhau: bà muốn anh ta viết ra sự thật trước khi ra ngoài, và bà sợ rằng nếu anh ta ra ngoài, người ta sẽ bắt anh ta trước khi kịp nói về con gái bà. Nhưng lý do thứ ba, bà không nói với ai: sau mười hai năm, bà chỉ muốn có người ở bên dưới để bà có thể nói chuyện.',
  },
  {
    id: 'vinh',
    name: 'Trần Đức Vinh',
    age: 44,
    job: 'Tổng giám đốc Công ty TNHH Bất động sản Trường Sơn',
    role: 'Người có liên quan trực tiếp tới vụ cháy năm 2013',
    portrait: 'vinh',
    accent: '#4a5a7a',
    appearance:
      'Cao 1m76, dáng tập luyện, tóc chải ngược có sợi bạc. Đồng hồ dây thép, giày luôn sạch. Nói câu ngắn, hay đan tay vào nhau đặt trên đùi.',
    personality:
      'Không thô bạo. Thứ người đọc sách về quản trị và tin rằng mọi vấn đề đều có giá. Không bao giờ cao giọng, và chính vì thế mà người ta sợ.',
    past:
      'Năm 2013 là cò đất cho một nhóm đầu tư phía nam Hà Nội, chuyên đi "dọn" các khu nhà cũ trong diện quy hoạch. Đêm 17/11/2013, hắn ta có mặt ở 17A sau khi nhận điện thoại của Hiếu. Hắn tự tay kéo Trần Thị Hạnh ra khỏi đám cháy, đặt cô trên vỉa hè, rồi rời đi trước khi xe cứu thương đến. Năm 2014 hắn chính thức lấy khu đất, năm 2024 bán lại cho một tập đoàn khác.',
    relations: [
      { with: 'hieu', text: 'Người hắn từng trả 20 triệu để đốt nhà. Năm 2025 ký hợp đồng 480 triệu để giữ im lặng, và tiếp tục nhắc nhở bằng sim rác.' },
      { with: 'mo', text: 'Hai người chưa từng hỏi tên nhau một lần. Năm 2013 Vinh nhận 300 triệu của bà Lụa, coi đó là "phí dịch vụ", không có giấy tờ gì. Hắn không biết bà còn sống.' },
      { with: 'khai', text: 'Ba tháng gần đây, hắn biết Khải đang điều tra. Hắn đã cho người theo dõi và mua một bài "chưa xuất bản".' },
    ],
    motive:
      'Khải sắp đăng một bài báo nêu tên hắn ở đoạn đầu tiên. Một tập đoàn đang mua lại dự án Tân Hòa Complex trị giá 1.100 tỷ. Chỉ cần bài báo lên báo, cả hợp đồng và sự nghiệp chấm hết.',
    secret:
      'Hắn đã ra lệnh "dọa cho chúng nó dọn đi" — hắn khẳng định mình chưa từng ra lệnh đốt nhà, và đó là điểm hắn nói thật một nửa. Sự thật: hắn nói "đốt cái kho, đừng đốt nhà, kho trống". Hắn biết trong kho có người — bà Lụa kê một chiếc giường tạm ở đó vì chị ta bị dọa suốt mấy đêm. Hắn biết. Và hắn đã không nói với Hiếu.',
    initialStatement:
      '"Tôi chỉ biết anh Khải qua bài báo. Anh ta mấy tháng nay nhắn tin cho tôi, đe dọa tung tin về một dự án cũ. Tôi có luật sư xử lý. Anh ta mất tích thì các anh hỏi tôi, tôi cũng chịu. Tôi bận lắm."',
    anomalies: [
      'Nói chưa từng đến ngõ 17, nhưng camera ở một dự án bên cạnh ghi được xe hắn ở đầu ngõ Tân Hòa lúc 23:40 ngày 17/11.',
      'Hắn có mặt trong bức ảnh năm người năm 2013 — nhưng khai "tôi không quen ai ở đó".',
      'Biết tên "Trần Thị Hạnh" trước cả khi cảnh sát nói tên cô. Hắn dùng đúng hai chữ: "con bé".',
      'Bản ghi cuộc họp nội bộ tháng 4/2025: "Vụ 17A đó mà lòi ra thì mình chết. Nó là cái duy nhất còn hồ sơ."',
    ],
    hiding:
      'Hắn đang giấu sự thật rằng hắn đã biết trong kho có người. Đó là ranh giới giữa "cò đất bẩn" và "kẻ chủ mưu giết người". Nhưng hắn cũng đang giấu một thứ khác, thứ duy nhất khiến hắn gần như một con người: hắn đã bế Trần Thị Hạnh ra khỏi đám cháy, và hắn đã nhớ tên cô bé suốt mười hai năm dù trong hồ sơ, cô bé không có tên nào ngoài "nạn nhân số 2".',
  },
  {
    id: 'bao',
    name: 'Lê Quốc Bảo',
    age: 38,
    job: 'Trưởng ban quản lý khu tập thể 17',
    role: 'Người giữ chìa khoá dự phòng của toàn bộ các phòng',
    portrait: 'bao',
    accent: '#6a8f6a',
    appearance:
      'Béo, tóc hai mái trước chưa kịp hói sau, mặc áo sơ mi sờn cổ có thắt cà vạt lỏng. Luôn cầm điện thoại trên tay, dù không nhìn màn hình.',
    personality:
      'Kiểu người nói nhiều để không ai hỏi sâu. Nhớ chi tiết nhưng hay nhớ sai ngày. Không cố tình ác, chỉ lười và tham.',
    past:
      'Năm 2013 là nhân viên tổ quản lý nhà cấp 4, ký duyệt biên bản nghiệm thu phần ngầm khi phá dỡ 17A. Lên trưởng ban quản lý năm 2019. Đã cho thuê trái phép phòng 05 theo giờ, thu 400.000đ/2 tiếng.',
    relations: [
      { with: 'mo', text: 'Hàng xóm. Gửi bà giữ chìa khoá mỗi lần đi công tác. Bà Mơ nấu canh cho nhà hắn mỗi lần con hắn ốm.' },
      { with: 'khai', text: 'Cho Khải thuê phòng 04 từ 2021 không hợp đồng, không báo tạm trú. Nếu vụ việc bị làm to, hắn mất chức.' },
      { with: 'vinh', text: 'Từng nhận 50 triệu của Trường Sơn năm 2024 để ký biên bản "khu đất đã sạch, không có công trình ngầm".' },
    ],
    motive:
      'Hắn không giết ai. Nhưng hắn có lý do để nói dối về chìa khoá, về hầm, và về việc hắn đã nhận tiền.',
    secret:
      'Hắn biết cái hầm tồn tại — hắn đã ký đúng biên bản nghiệm thu phần ngầm năm 2014. Hắn cũng biết then cửa phòng 04 hỏng vì chính hắn nhận phiếu sửa chữa ngày 12/10/2025 và bỏ qua, nói với Khải "để sau".',
    initialStatement:
      '"Phòng 04 hả? Chú Khải ở đó ngoan lắm. Chìa dự phòng à, tôi giữ trong tủ, một mình tôi biết chỗ. Toàn bộ toà nhà chỉ có tôi và ông tổ trưởng dân phố có chìa, ông ấy ở quận khác, hai năm không qua."',
    anomalies: [
      'Khai "một mình tôi giữ chìa" nhưng sổ bàn giao ghi bà Mơ giữ 4 chìa tháng 9/2025 và chưa trả lại chìa P.04.',
      'Khai "cửa phòng 04 tốt, tôi vừa kiểm tra" — trong khi phiếu sửa chữa 12/10 vẫn còn trong khay "chờ xử lý".',
      'Khai "không biết dưới nền có hầm" — nhưng năm 2014 hắn ký biên bản nghiệm thu phần ngầm của 17A.',
      'Khi được thông báo có tin nhắn nặc danh, hắn hỏi ngay: "Tin nhắn hay là chữ viết tay?" — một câu chỉ người đã nhận thư viết tay mới hỏi.',
    ],
    hiding:
      'Hắn đã lấy 50 triệu của Trường Sơn để ký biên bản "khu đất sạch". Nếu hầm được tìm thấy, hắn không chỉ mất chức mà mất cả tự do. Hắn đã biết về nắp hầm từ tháng 10 khi công nhân đào trúng — và hắn đã chỉ đạo "đổ thêm đất, đừng quan tâm".',
  },
  {
    id: 'cuc',
    name: 'Phạm Văn Cúc',
    age: 72,
    job: 'Nhân viên trông xe khu tập thể 17 — 31 năm',
    role: 'Nhân chứng sống ngay cửa hầm. Có vẻ vô hại hoàn toàn.',
    portrait: 'cuc',
    accent: '#8a6a3a',
    appearance:
      'Nhỏ người, lưng còng, tai trái nghe kém (phải mở to). Quần đùi, áo may ô, dép nhựa. Hay ngồi chơi cờ tướng một mình, dù không có đối thủ.',
    personality:
      'Rất tò mò nhưng không hay hỏi. Kiểu người quan sát mọi thứ và chỉ kể khi được kể. Nhớ ngày tháng tốt bất thường.',
    past:
      'Nguyên là công nhân nhà máy, nghỉ hưu năm 2009, nhận trông xe từ đó. Là người duy nhất có mặt ở sân sau khu tập thể vào đêm 17/11/2013 và sáng 18/11/2025.',
    relations: [
      { with: 'mo', text: 'Hai người ngồi cách nhau 20 mét suốt 8 năm. Ông gọi bà là "bà Mơ", nhưng trước đó, ông gọi một người khác ở đúng vị trí đó bằng cái tên "chị Lụa".' },
      { with: 'khai', text: 'Cho Khải gửi xe miễn phí vì Khải hay hỏi chuyện năm 2013 và nghe ông kể cả buổi.' },
      { with: 'hieu', text: 'Không ưa. "Nó chưa một lần gửi xe ở đây. Nó đi xe đạp điện, mà nó gửi trong nhà."' },
    ],
    motive: 'Không có. Ông 72 tuổi, không có gì để mất, không có gì để được.',
    secret:
      'Ông biết nhiều nhất. Ông là người chỉ đường cho Khải tới nắp hầm (ngày 09/11). Ông cũng là người, sáng 18/11, nhìn thấy một chiếc xe đạp điện đỗ ở góc sân lúc 5 giờ sáng — và nhìn thấy Hiếu đi ra từ lối cửa sau dãy B, chân dính đất.',
    initialStatement:
      '"Ông không biết gì đâu. Ông chỉ trông xe. Nhưng nếu con hỏi thì: đêm ấy mưa. Có cái bóng cao cao đi ra, dắt theo một người đi lảo đảo. Ông tưởng vợ chồng nhà nào cãi nhau. Bốn giờ sáng, bà Mơ vẫn dậy sớm như mọi hôm, mà hôm ấy bà í đi chợ lúc năm giờ kém."',
    anomalies: [
      'Ông khai "không biết ai" nhưng mô tả chính xác chiều cao tương quan của hai người đi ra (cao – thấp, chênh khoảng nửa đầu).',
      'Ông đã từng thấy Hiếu ở sân sau lúc 5 giờ sáng 18/11, nhưng khi cảnh sát hỏi "có ai lạ không", ông chỉ nói "không có ai".',
      'Trong túi áo ông có một tờ giấy ghi chú viết tay: "9/11 — cháu Khải hỏi nắp hầm. 18/11 — thằng Hiếu chân đất đỏ."',
    ],
    hiding:
      'Không giấu tội. Giấu sự thật vì một lý do rất người: ông nghĩ mình đã quá già, và nếu ông nói, bà Mơ — người nấu canh cho ông mỗi khi trái gió — sẽ bị bắt. Nhưng ông vẫn ghi lại vào tờ giấy trong túi áo, phòng khi cần.',
  },
];

export const suspectsById = Object.fromEntries(suspects.map((s) => [s.id, s]));
