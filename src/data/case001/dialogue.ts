import type { Clue, Interrogation } from '../../types';

// ═══════════════════════════════════════════════════════════════
// LỜI KHAI — Manh mối thu được từ thẩm vấn
// ═══════════════════════════════════════════════════════════════

export const testimonyClues: Clue[] = [
  {
    id: 't_nguyet_1', code: 'LK-01', name: 'Nguyệt có mặt lúc 21:12, không phải hôm trước',
    category: 'loi-khai', significance: 'that',
    summary: 'Nguyệt thừa nhận đã đến phòng 04 tối 17/11, cãi nhau với Khải và lấy 20 triệu trong ngăn kéo.',
    detail: 'Lời khai tại phòng thẩm vấn: "Em đến lúc chín giờ hơn. Em xin tiền để trả lãi. Anh em nói không có. Em nói những câu rất nặng. Em mở ngăn kéo, lấy hai chục. Anh em đứng ở cửa, không ngăn. Lúc em đi, em thấy thang bộ có tiếng dép."',
  },
  {
    id: 't_nguyet_2', code: 'LK-02', name: 'Nguyệt thấy bà Mơ bưng khay trà lên tầng 4',
    category: 'loi-khai', significance: 'that',
    summary: 'Khoảng 22:20, Nguyệt thấy một người phụ nữ nhỏ người, mặc áo bà ba, bưng khay có hai tách, đi lên cầu thang phía đông.',
    detail: 'Lời khai: "Lúc em xuống cầu thang phía đông, em phải đứng nép vào vì có người đi lên. Bà ấy nhỏ, đi chậm, khay có hai tách, một tách còn bốc khói. Bà ấy cúi mặt. Em chỉ thấy gáy và cái khăn quàng. Em nghĩ là bà Mơ vì cả toà nhà chỉ có bà ấy bưng trà cho người ta."',
  },
  {
    id: 't_hieu_1', code: 'LK-03', name: 'Hiếu nhận 20 triệu của Trần Đức Vinh năm 2013',
    category: 'loi-khai', significance: 'that',
    summary: 'Hiếu khai đã nhận 20 triệu tháng 11/2013 để "đốt cái kho cho chúng nó dọn đi", và không biết trong kho có người.',
    detail: 'Lời khai: "Ông Vinh nói: chỉ đốt cái kho, kho trống, không ai ở. Tôi tưởng thật. Tôi đổ xăng vào mấy cái ghế cũ. Tôi châm. Tôi đứng cách đó hai mươi mét và đợi nó cháy nhỏ. Rồi tôi nghe tiếng con gái. Tôi quay lại. Cửa kho đã sập."',
  },
  {
    id: 't_hieu_2', code: 'LK-04', name: 'Hiếu đã đậy nắp hầm sáng 18/11',
    category: 'loi-khai', significance: 'that',
    summary: 'Hiếu khai đã đến sân sau lúc 05:00 ngày 18/11 để "kiểm tra cái nắp hầm đang mở" và đậy lại — nhưng đã bỏ chạy khi nhìn xuống.',
    detail: 'Lời khai: "Tôi đến vì tôi sợ. Tôi sợ dưới đó có người. Tôi nhìn xuống, tối quá, tôi không thấy gì. Tôi nghe có tiếng thở. Tôi đậy nắp lại rồi chạy. Tôi nghĩ đó là chuột. Hoặc tôi đã tự nói với mình đó là chuột. Bốn ngày sau các anh mở ra và nó còn sống." (bị cáo im lặng 40 giây, không trả lời thêm)',
  },
  {
    id: 't_mo_1', code: 'LK-05', name: 'Bà Mơ thừa nhận mang trà lên phòng 04 mỗi tối',
    category: 'loi-khai', significance: 'that',
    summary: 'Bà Mơ khai mang trà lên cho Khải "tối nào cũng vậy", và tối 17/11 có mang, nhưng khẳng định "để ở cửa rồi về".',
    detail: 'Lời khai: "Tối nào tôi cũng bưng lên. Để trước cửa, gõ hai cái, rồi về. Hôm ấy cháu nó mở cửa, cháu nó mời tôi vào. Tôi ngồi ba phút. Cháu nó nói chuyện nhiều, cháu nó nói \'cảm ơn cô vì tất cả\'. Tôi về."',
  },
  {
    id: 't_mo_2', code: 'LK-06', name: 'Bà Mơ thừa nhận là Trần Thị Lụa',
    category: 'loi-khai', significance: 'that',
    summary: 'Sau khi bị đối chất bằng ảnh, nét chữ và lá đơn 2014, bà Lê Thị Mơ thừa nhận mình là Trần Thị Lụa — mẹ của Trần Thị Hạnh.',
    detail: 'Lời khai: "Tôi là Trần Thị Lụa. Tôi sinh năm 1961. Con gái tôi tên Hạnh, nó chết ngày 18 tháng 11 năm 2013 lúc bốn giờ mười phút sáng. Tôi không chết. Tôi đứng ở bậc cửa nhìn nó cháy và tôi chạy. Tôi chạy vì tôi biết tôi mà ở lại thì người ta sẽ hỏi tiền hụi trước, rồi mới hỏi con tôi." (im lặng) "Mười hai năm, tôi đã nghĩ mỗi ngày: mình đã chạy khỏi con mình."',
  },
  {
    id: 't_mo_3', code: 'LK-07', name: 'Bà Lụa giữ Khải trong hầm và không định giết',
    category: 'loi-khai', significance: 'that',
    summary: 'Bà khai đã pha ba viên thuốc ngủ vào trà, dẫn Khải xuống hầm, mang cơm nước bốn ngày. Bà nói mục đích: buộc anh viết ra sự thật.',
    detail: 'Lời khai: "Tôi không định làm hại nó. Tôi muốn nó viết ra giấy. Trước đây tôi tưởng nó là người đốt. Tôi nhìn nó ba tháng, tôi thấy nó tốt, mà cái gì nó cũng không nhớ. Đêm 17/11 nó nói: \'Cháu xin lỗi cô.\' Tôi mới hỏi: xin lỗi vì cái gì. Nó nói: \'Vì cổng. Cháu mở cổng.\' Lúc đó tôi hiểu ra là tôi đã sai mười hai năm. Tôi giữ nó lại một đêm để nó viết. Rồi thành bốn ngày, vì tôi không biết đưa nó ra ngoài thì ai sẽ bảo vệ nó."',
  },
  {
    id: 't_vinh_1', code: 'LK-08', name: 'Vinh thừa nhận ra lệnh đốt kho',
    category: 'loi-khai', significance: 'that',
    summary: 'Vinh khẳng định chỉ ra lệnh "đốt cái kho trống để dọa", phủ nhận biết có người bên trong — nhưng không phủ nhận việc đã trả tiền.',
    detail: 'Lời khai: "Tôi nói \'đốt cái kho\'. Tôi không nói \'đốt cái nhà\'. Tôi không biết có người. Bốn trăm triệu tiền hụi tôi cầm của bà Lụa để tạm ứng, tôi có hứa trả. Tôi không giết ai." Khi được hỏi tiếp: "Anh có biết trong kho có người không?" — im lặng, rồi: "Luật sư của tôi sẽ trả lời câu đó."',
  },
  {
    id: 't_vinh_2', code: 'LK-09', name: 'Vinh là người bế Trần Thị Hạnh ra khỏi đám cháy',
    category: 'loi-khai', significance: 'that',
    summary: 'Sau khi bị đối chất bằng biên bản và lời khai của Cúc, Vinh thừa nhận đã có mặt và tự tay đưa Hạnh ra ngoài.',
    detail: 'Lời khai: "Tôi đến lúc mười một giờ rưỡi vì thằng Hiếu gọi, nó nói nó lỡ tay. Tôi thấy lửa. Tôi thấy con bé ở cửa kho. Tôi kéo nó ra. Tôi đặt nó ở vỉa hè, tôi lấy áo khoác của tôi đắp lên mặt nó. Nó nói một câu: \'Cứu mẹ cháu.\' Rồi tôi đi. Tôi lên xe và tôi đi. Mười hai năm, tôi nhớ tên nó. Tôi chưa bao giờ dám quay lại con ngõ đó."',
  },
  {
    id: 't_bao_1', code: 'LK-10', name: 'Bảo biết có hầm từ năm 2014',
    category: 'loi-khai', significance: 'that',
    summary: 'Bảo thừa nhận đã ký biên bản nghiệm thu phần ngầm của 17A năm 2014 và đã chỉ đạo "đổ thêm đất" khi công nhân đào trúng nắp hầm.',
    detail: 'Lời khai: "Tôi ký cái biên bản đó vì họ bảo ký. Không ai kiểm tra. Tháng 10 năm nay công nhân đào trúng nắp bê tông, tôi bảo đổ thêm đất. Tôi sợ lắm. Không phải vì cái hầm. Vì năm 2024 tôi có nhận năm mươi triệu của Trường Sơn để ký giấy \'khu đất sạch, không có công trình ngầm\'."',
  },
  {
    id: 't_bao_2', code: 'LK-11', name: 'Bảo đã gửi chìa khoá dự phòng phòng 04 cho bà Mơ',
    category: 'loi-khai', significance: 'that',
    summary: 'Bảo khai: tháng 9/2025 khi đi công tác, hắn gửi bà Mơ giữ bốn chìa khoá, và bà Mơ nói "để quên" không trả lại chìa P.04.',
    detail: 'Lời khai: "Tôi gửi chìa cho bà Mơ vì bà ấy ở ngay cửa. Chìa P.04 bà ấy bảo để quên ở nhà, mai trả. Tôi cũng quên luôn. Ai mà nghĩ bà ấy làm gì được chìa khoá."',
  },
  {
    id: 't_cuc_1', code: 'LK-12', name: 'Cúc thấy hai người rời sân lúc 02:00 ngày 18/11',
    category: 'loi-khai', significance: 'that',
    summary: 'Bác Cúc: một người cao đi trước, lảo đảo; một người thấp hơn đặt tay lên vai dẫn đi. Hướng ra cổng ngõ.',
    detail: 'Lời khai: "Ông ngồi ở chõng. Mưa. Hai giờ. Một cái bóng cao, đi không vững. Một bà thấp, tay đặt lên vai, dìu. Ông tưởng vợ chồng nhà nào cãi nhau. Bà ấy khăn trùm kín. Ông chỉ đếm được tiếng dép: sột soạt, sột soạt, đều lắm — như đếm nhịp."',
  },
  {
    id: 't_cuc_2', code: 'LK-13', name: 'Cúc thấy Hiếu ở sân sau 05:00 ngày 18/11, chân dính đất đỏ',
    category: 'loi-khai', significance: 'that',
    summary: 'Bác Cúc: Hiếu đi ra từ lối cửa sau dãy B, chân đất đỏ, không đội mũ, và nói "cháu đi vệ sinh" — trong khi phòng thu có nhà vệ sinh riêng.',
    detail: 'Lời khai: "Năm giờ sáng, tối như mực. Nó đi ra từ cửa sau, dép dính đất đỏ, ống quần ướt. Ông hỏi đi đâu. Nó nói: cháu đi vệ sinh. Mà phòng nó có nhà vệ sinh. Nó đứng đấy ba phút, nhìn cái nắp hầm, rồi nó đi vào."',
  },
  {
    id: 't_nguyet_3', code: 'LK-14', name: 'Nguyệt nhớ bà Mơ đã hỏi về thuốc ngủ',
    category: 'loi-khai', significance: 'that',
    summary: 'Một tuần trước, bà Mơ qua nhà thuốc hỏi "thuốc ngủ thì người ta ngủ được bao lâu" — và Nguyệt tưởng bà hỏi cho chính mình.',
    detail: 'Lời khai: "Bà ấy đi chân đất. Cả toà nhà chỉ có một người đi chân đất. Khay có hai tách, mà chỉ một tách bốc khói — tách kia em không nghĩ là trà. Tuần trước bà ấy qua nhà thuốc, bà ấy hỏi: thuốc ngủ thì người ta ngủ được bao lâu hả con. Em tưởng bà ấy hỏi cho bà ấy. Em còn dặn: bà đừng uống nhiều."',
    chapter: 4, form: 'loi-khai', people: ['nguyet', 'mo'],
  },
  {
    id: 't_cuc_3', code: 'LK-15', name: 'Cúc thấy bà Lụa ở bậc cửa đêm 17/11/2013',
    category: 'loi-khai', significance: 'that',
    summary: 'Bác Cúc: bà Lụa đứng như trời trồng ở bậc cửa, nói "con tôi còn ở trong", rồi chạy — và không ai chạy theo bà ấy.',
    detail: 'Lời khai: "Đêm đấy nó cháy. Tôi đứng ở cổng, tôi thấy bà Lụa ở bậc cửa. Bà ấy không chạy vào. Bà ấy đứng như trời trồng. Rồi bà ấy nói: con tôi còn ở trong. Rồi bà ấy chạy. Không ai chạy theo bà ấy cả. Hôm sau người ta hỏi tôi, tôi nói tôi thấy một người đàn ông mặc áo mưa. Mà trong biên bản chỉ ghi \'ông Cúc\'. Ông không biết chữ, ông cũng không đọc lại làm gì."',
    chapter: 3, form: 'loi-khai', people: ['cuc', 'mo'],
  },
  {
    id: 't_bao_3', code: 'LK-16', name: 'Bảo khai tên người của Trường Sơn và hai lần chuyển khoản',
    category: 'loi-khai', significance: 'that',
    summary: 'Bảo: một người của Trường Sơn yêu cầu "làm cho khu đất sạch"; 50 triệu chuyển hai lần, ghi là "tư vấn kỹ thuật".',
    detail: 'Lời khai: "Một người của Trường Sơn. Họ không để tên trên giấy, họ chỉ nói: anh làm cho khu đất sạch. Năm mươi, chuyển hai lần, mỗi lần hai lăm, ghi là tư vấn kỹ thuật. Mà các anh phải hiểu: tôi ký biên bản 2014 trước khi có đồng nào. Cái hầm đó người ta lấp từ 2014. Tôi chỉ lấp lại lần thứ hai."',
    chapter: 4, form: 'loi-khai', people: ['bao'],
  },
  {
    id: 't_hieu_3', code: 'LK-17', name: 'Hiếu đã nghe cuộn băng mười một lần trước khi xoá',
    category: 'loi-khai', significance: 'that',
    summary: 'Hiếu thuộc từng chữ trong đoạn ghi âm 15/11 — giọng Vinh: "chỉ đốt cái kho, kho trống". Và giọng anh ta: "Vâng".',
    detail: 'Lời khai: "Máy xoá từ. Đồ nghề phòng thu. Xoá một cuộn mất bốn phút. Tôi nghe mười một lần trước khi xoá. Tôi thuộc từng chữ. Giọng ông Vinh: Chỉ đốt cái kho, kho trống, không ai ở. Rồi giọng tôi: Vâng." (im lặng) "Câu đó tôi nói năm hai mươi mốt tuổi. Tôi vẫn nghe nó mỗi tuần."',
    chapter: 2, form: 'loi-khai', people: ['hieu', 'vinh'],
  },
  {
    id: 't_vinh_3', code: 'LK-18', name: 'Vinh biết người mở cổng là Khải từ tháng 9/2025',
    category: 'loi-khai', significance: 'that',
    summary: 'Vinh: cổng sau do "thằng sinh viên trông cửa" mở, trả 5 triệu. Ông ta biết đó là Khải từ tháng 9, khi nhận một bài báo chưa đăng.',
    detail: 'Lời khai: "Cổng sau do thằng sinh viên trông cửa mở. Tôi trả nó năm triệu. Tôi không biết tên, chỉ biết nó học báo chí. Tôi biết nó là ai từ tháng Chín — khi nó gửi cho tôi một bài báo chưa đăng. Nó không đòi tiền. Nó chỉ hỏi: ông có muốn viết lời xin lỗi không."',
    chapter: 3, form: 'loi-khai', people: ['vinh', 'khai'],
  },
  {
    id: 't_mo_4', code: 'LK-19', name: 'Bà Lụa kể bốn ngày dưới hầm',
    category: 'loi-khai', significance: 'that',
    summary: 'Bà mang cơm, cháo, một cái đèn dầu ở bậc thứ ba. Bà không thả Khải ra vì "ngoài kia có hai người đàn ông đang chờ".',
    detail: 'Lời khai: "Ngày đầu tôi mang cơm, nó không ăn. Ngày thứ hai tôi mang cháo, nó ăn nửa bát. Tôi để một cái đèn dầu ở bậc thứ ba, nó viết dưới cái đèn đó. Sao tôi không thả nó ra à? Vì ngoài kia có hai người đàn ông đang chờ. Một người giữ một nghìn một trăm tỷ. Một người cầm bốn trăm tám mươi triệu. Tôi thả nó ra thì nó chết — mà tôi thì vẫn là người đã chạy khỏi con mình."',
    chapter: 4, form: 'loi-khai', people: ['mo', 'khai'],
  },
];

// ═══════════════════════════════════════════════════════════════
// THẨM VẤN
// ═══════════════════════════════════════════════════════════════

export const interrogations: Interrogation[] = [
  // ── NGUYỆT ────────────────────────────────────────────────
  {
    suspectId: 'nguyet',
    intro:
      'Nguyệt ngồi thẳng, hai tay đặt trên đùi, áo blouse còn nguyên phù hiệu. Cô ấy đã trả lời ba câu trước cả khi bạn kịp mở hồ sơ. Bạn đặt cuốn sổ xuống bàn.',
    filler: [
      '"Cái đó thì liên quan gì đến việc anh tôi mất tích?"',
      '"Em không hiểu mấy thứ giấy tờ này. Em chỉ bán thuốc."',
      '"Anh có thể hỏi thẳng không? Em ghét kiểu vòng vo."',
    ],
    fillerCold: [
      "\"Anh đang làm mất thời gian của cả hai người.\"",
      "\"Em đã nói rồi. Em không biết gì thêm.\"",
      "\"Anh có bằng chứng gì không? Hay anh chỉ đoán?\"",
    ],
    fillerWarm: [
      "\"Anh thử nghĩ lại xem. Chỗ anh nói hơi lạ.\"",
      "\"Em không giấu nữa đâu. Nhưng cái này em thật sự không biết.\"",
      "\"Anh hỏi thẳng đi, em trả lời thẳng.\"",
    ],
    repeats: [
      '"Em nói hết rồi. Anh muốn em nói lại thì em nói lại, nhưng em không thêm được gì."',
      '"Anh ghi câu này vào sổ: em không đổi lời, kể cả khi anh quay lại lần thứ mười."',
      '"Anh trai em mất tích. Anh đang hỏi cung người đi tìm anh ấy đấy."',
    ],
    topics: [
      {
        id: 'n1', label: 'Mối quan hệ với Khải',
        lines: [
          { who: 'suspect', text: 'Anh em là người tốt. Anh ấy là kiểu người tốt đến mức làm người khác phát điên.' },
          { who: 'suspect', text: 'Bố em mất năm em mười hai. Anh ấy vừa học vừa đi làm, nuôi em. Từ đó đến giờ, câu đầu tiên anh ấy nói với em mỗi lần gặp là: "Có cần gì không?"' },
          { who: 'player', text: 'Anh ấy có biết chuyện nhà thuốc của chị không?' },
          { who: 'suspect', text: '... Anh ấy biết em nợ. Không biết bao nhiêu. Em cũng không muốn anh ấy biết.' },
        ],
      },
      {
        id: 'n2', label: 'Chị ở đâu tối 17/11?',
        lines: [
          { who: 'suspect', text: 'Em ở nhà thuốc kiểm kê. Đến mười một giờ thì về.' },
          { who: 'player', text: 'Nhà thuốc đóng cửa lúc 21:30. Hàng xóm thấy đèn tắt lúc 21:00.' },
          { who: 'suspect', text: 'Thì em kiểm kê trong nhà, đèn tắt cho tiết kiệm điện. Anh có biết giá điện bây giờ không?' },
          { who: 'narrator', text: 'Cô ấy cười. Nụ cười không đi tới mắt.' },
        ],
      },
      {
        id: 'n3', label: 'Quan hệ với những người trong ngõ',
        requires: { clueIds: ['r04'] },
        lines: [
          { who: 'suspect', text: 'Em lớn lên ở cái ngõ này. Bà Mơ cho em ăn cơm mỗi lần bố em đi công tác. Bác Cúc trông xe cho em từ hồi em còn đi xe đạp mini.' },
          { who: 'player', text: 'Anh Hiếu thì sao?' },
          { who: 'suspect', text: 'Anh Hiếu vá loa phường cho nhà em miễn phí. Nhưng mà...' },
          { who: 'player', text: 'Nhưng mà?' },
          { who: 'suspect', text: 'Không. Không có gì.' },
        ],
      },
      {
        id: 'n4', label: 'Bức ảnh năm 2013',
        requires: { clueIds: ['r04'] },
        lines: [
          { who: 'suspect', text: 'Ảnh này em chưa thấy bao giờ. Anh em dán lên tường hồi nào?' },
          { who: 'suspect', text: 'Người thứ hai là chị Hạnh. Em biết chị ấy. Hồi đó chị ấy bán cơm cùng mẹ, em hay sang ăn. Chị ấy hay cho em thêm miếng thịt.' },
          { who: 'player', text: 'Chị ấy mất năm nào?' },
          { who: 'suspect', text: '2013. Em còn đi đưa tang. Mà không có hài cốt của bà Lụa nên chỉ có một cái quan tài. Em nhớ trời mưa.' },
          { who: 'player', text: 'Bà Lụa là ai?' },
          { who: 'suspect', text: 'Mẹ chị Hạnh. Bà bán cơm. Bà mất tích trong đám cháy.' },
          { who: 'narrator', text: 'Cô ấy nói câu đó rất trôi. Không một chút do dự. Như một người đã nói câu này nhiều lần trong đầu.' },
        ],
      },
      {
        id: 'n5', label: 'Về bài báo anh ấy đang viết',
        requires: { flags: ['nguyet-thu-nhan'] },
        grantsClue: 't_nguyet_1',
        lines: [
          { who: 'suspect', text: 'Thôi được. Em đến tối hôm đó. Chín giờ hơn.' },
          { who: 'suspect', text: 'Em xin hai chục. Anh em nói: "Anh vừa đóng tiền viện cho bác Hợi, tháng này anh không có." Em nói những câu rất nặng. Em nói: "Cả đời anh chỉ biết cứu người ngoài."' },
          { who: 'suspect', text: 'Rồi em mở ngăn kéo. Em lấy hai chục. Anh em đứng ở cửa, không ngăn. Anh ấy chỉ nói: "Nhớ khoá cổng."' },
          { who: 'narrator', text: 'Cô ấy tháo kính, lau, rồi đeo lại. Đây là lần đầu tiên cô ấy không nhìn thẳng vào bạn.' },
          { who: 'suspect', text: 'Lúc em xuống cầu thang phía đông, em phải đứng nép vào. Có người đi lên.' },
          { who: 'player', text: 'Ai?' },
          { who: 'suspect', text: 'Em chỉ thấy cái khay. Hai tách. Một tách còn bốc khói.' },
          { who: 'narrator', text: 'Bạn ngừng ghi. Trong toà nhà này, chỉ có một người bưng trà lên cho Khải mỗi tối.' },
        ],
        grantsFlag: 'nguyet-thay-mo',
      },
      {
        id: 'n6', label: 'Người phụ nữ bưng khay trà',
        requires: { flags: ['nguyet-thay-mo'] },
        grantsClue: 't_nguyet_3', grantsFlag: 'nguyet-nho-thuoc',
        lines: [
          { who: 'suspect', text: 'Em kể lại lần nữa. Bà ấy đi chân đất. Cả toà nhà này chỉ có một người đi chân đất.' },
          { who: 'player', text: 'Chị còn nhớ gì khác?' },
          { who: 'suspect', text: 'Khay có hai tách. Nhưng chỉ một tách bốc khói. Tách kia... em không nghĩ là trà.' },
          { who: 'player', text: 'Sao chị biết?' },
          { who: 'suspect', text: 'Vì tuần trước bà ấy qua nhà thuốc. Bà ấy hỏi em: thuốc ngủ thì người ta ngủ được bao lâu hả con. Em tưởng bà ấy hỏi cho bà ấy. Em còn dặn bà đừng uống nhiều.' },
          { who: 'narrator', text: 'Cô ấy nói câu cuối rất nhỏ. Rồi cô ấy nhìn xuống bàn và không ngẩng lên nữa.' },
        ],
        branches: [
          {
            requires: { flags: ['mo-thu-nhan'] },
            grantsFlag: 'nguyet-hieu-ra',
            lines: [
              { who: 'suspect', text: 'Bà Lụa. Mẹ chị Hạnh... Em đã ngồi uống nước đường nhà bà ấy suốt mười hai năm.' },
              { who: 'narrator', text: 'Cô ấy không khóc. Cô ấy chỉ đặt hai tay lên mặt bàn và nhìn vào khoảng trống giữa hai bàn tay.' },
            ],
          },
        ],
      },
      {
        id: 'n7', label: 'Mười hai năm trước, anh ấy đã làm gì?',
        requires: { clueIds: ['r04'], flags: ['nguyet-thay-mo'] },
        lockedNote: 'Cần bức ảnh năm 2013 và một lý do để cô ấy phải kể về anh trai mình.',
        grantsFlag: 'nguyet-ke-hanh',
        lines: [
          { who: 'player', text: 'Năm 2013 anh ấy hai mươi tuổi. Chị mười bốn. Chuyện gì đã xảy ra ở 17A?' },
          { who: 'suspect', text: 'Anh em đang học năm hai. Anh ở gác xép nhà 17A vì tiền trọ rẻ. Tháng 11 năm đó có người đến tìm anh.' },
          { who: 'player', text: 'Ai?' },
          { who: 'suspect', text: 'Một người mặc áo sơ mi trắng, đi xe Camry. Em nhớ vì em đứng ở cửa sổ nhìn xuống. Anh em lên xe nói chuyện chừng mười phút rồi xuống, mặt rất lạ.' },
          { who: 'suspect', text: 'Một tuần sau thì cháy. Sau đám cháy, anh em có tiền đóng học. Em hỏi, anh chỉ nói: "Anh đi làm thêm."' },
          { who: 'player', text: 'Anh ấy có bao giờ nói con số cụ thể?' },
          { who: 'suspect', text: 'Năm triệu. Anh nói trong lúc say, năm 2022, rồi sáng hôm sau nói em quên đi.' },
          { who: 'suspect', text: 'Và em đã quên thật. Em quên suốt ba năm. Cho tới tuần trước, khi anh ấy gọi cho em và nói: "Cái cũ sắp lên báo rồi."' },
          { who: 'narrator', text: 'Cô ấy gấp tờ giấy lại thành bốn. Bàn tay không run, nhưng mỗi nếp gấp đều rất chậm.' },
        ],
      },
      {
        id: 'n8', label: 'Hai cuộc gọi nhỡ',
        requires: { flags: ['nguyet-nho-thuoc'] },
        lines: [
          { who: 'player', text: 'Điện thoại anh trai chị ghi hai cuộc gọi nhỡ lúc 23:02 và 23:06. Của chị.' },
          { who: 'suspect', text: '...' },
          { who: 'suspect', text: 'Em gọi hai lần. Lần đầu em định xin lỗi. Lần thứ hai em định mắng.' },
          { who: 'player', text: 'Lần thứ hai chị định nói gì?' },
          { who: 'suspect', text: 'Em định nói: "Anh giỏi lắm, anh cứ làm người tốt một mình đi." Em tập trước ở nhà, em nói to trong phòng tắm, em còn chọn giọng.' },
          { who: 'suspect', text: 'Rồi anh không bắt máy. Em tức, em đi ngủ. Em nằm nghĩ: mai mình gọi lại, mai nói nhẹ hơn.' },
          { who: 'narrator', text: 'Cô ấy dừng lại lâu hơn cần thiết, như thể câu tiếp theo phải đi qua một chỗ đau.' },
          { who: 'suspect', text: 'Nhạc chuông của anh em là một bài cũ. Em đặt riêng năm em mười tám. Suốt ba ngày nay em nghe bài đó ở đâu cũng thấy.' },
        ],
      },
      {
        id: 'n9', label: 'Nếu em nói sớm hơn',
        requires: { flags: ['nguyet-ke-hanh'] },
        lines: [
          { who: 'player', text: 'Chị biết chuyện cân băng năm 2022. Và chị vẫn để anh ấy tự điều tra một mình.' },
          { who: 'suspect', text: 'Anh nói câu đó nhẹ quá.' },
          { who: 'suspect', text: 'Em biết. Em biết suốt ba năm. Em chỉ không biết phải nói thế nào: "Anh ơi, cái học phí của em hồi đó là tiền bán một căn nhà có người chết."' },
          { who: 'player', text: 'Vậy chị định nói lúc nào?' },
          { who: 'suspect', text: 'Sáng hôm sau. Thật đấy. Em để tờ giấy trong túi áo blouse từ chiều 17, em định sáng 18 qua nhà nói hết.' },
          { who: 'suspect', text: 'Rồi sáng 18 em đứng trước cửa phòng 04 với tờ giấy đó, và người ta đang cạy cửa.' },
          { who: 'narrator', text: 'Cô ấy không khóc. Cô ấy chỉnh lại gọng kính hai lần, dù nó không lệch.' },
        ],
      },
    ],
    presents: [
      {
        clueId: 'y10',
        lines: [
          { who: 'player', text: 'Camera ghi chị vào ngõ lúc 21:12 và ra lúc 22:04.' },
          { who: 'suspect', text: '...' },
          { who: 'suspect', text: 'Các anh xem camera cả những ngày khác chưa? Vì nếu xem, các anh sẽ thấy tuần nào em cũng vào ngõ. Em là em gái nó. Em vào ngõ là chuyện bình thường.' },
          { who: 'player', text: 'Vậy tại sao chị nói chị ở nhà thuốc?' },
          { who: 'suspect', text: 'Vì em lấy tiền của anh em. Hai mươi triệu. Em không muốn nói ra trước mặt mọi người.' },
          { who: 'narrator', text: 'Cô ấy thừa nhận quá nhanh. Người ta chỉ thừa nhận nhanh khi còn một thứ khác đáng sợ hơn để giấu.' },
        ],
        grantsFlag: 'nguyet-thu-nhan',
        grantsClue: 't_nguyet_1',
        breakthrough: true,
      },
      {
        clueId: 'r02',
        lines: [
          { who: 'player', text: 'Trong phòng có hai tách trà. Một tách còn ấm vào sáng ngày 20.' },
          { who: 'suspect', text: 'Bà Mơ. Bà ấy bưng trà cho anh em mỗi tối. Em nói thẳng: em đã nghĩ đến bà ấy từ hôm đầu tiên.' },
          { who: 'player', text: 'Vì sao chị không nói?' },
          { who: 'suspect', text: 'Vì bà ấy là người duy nhất trong cái ngõ này đối xử với em như một đứa trẻ con, theo nghĩa tử tế. Và vì... em không có bằng chứng gì cả. Em chỉ thấy một cái khay.' },
        ],
        grantsFlag: 'nguyet-thay-mo',
        grantsClue: 't_nguyet_2',
      },
      {
        clueId: 'm01',
        lines: [
          { who: 'suspect', text: 'Đơn này phát ở nhà thuốc em. Ngày 3 tháng 11. Người mua: Lê Thị Mơ, 64 tuổi.' },
          { who: 'player', text: 'Bà ấy mua hai mươi viên?' },
          { who: 'suspect', text: 'Em kê theo đơn bác sĩ. Mà này — em nhớ chị dược tá nói bà ấy hỏi: "Có loại nào mạnh hơn không, để tôi ngủ cho sâu."' },
        ],
      },
      {
        clueId: 'r04',
        lines: [
          { who: 'suspect', text: 'Người đứng thứ nhất là bà Lụa. Người thứ hai là chị Hạnh. Em chắc chắn. Em ăn cơm nhà đó suốt thời sinh viên.' },
          { who: 'player', text: 'Người thứ ba và thứ tư?' },
          { who: 'suspect', text: 'Anh em và anh Hiếu. Trẻ hơn bây giờ nhiều. Người thứ năm em không biết.' },
          { who: 'player', text: 'Bà Lụa chết năm 2013, đúng không?' },
          { who: 'suspect', text: 'Đúng. Mà lạ là...' },
          { who: 'player', text: 'Lạ là gì?' },
          { who: 'suspect', text: 'Không. Không có gì.' },
        ],
      },
      {
        clueId: 'f03',
        lines: [
          { who: 'suspect', text: 'Sợi vải trên then cửa? Anh đang nói áo bà ba của bà Mơ đấy à.' },
          { who: 'player', text: 'Tôi chưa nói là của ai.' },
          { who: 'narrator', text: 'Cô ấy dừng lại. Rất ngắn. Rồi cô ấy cười, cái cười của người vừa tự vấp chân.' },
        ],
      },
      { clueId: 'r12', lines: [{ who: 'suspect', text: 'Áo khoác xám đó em mua cho anh em hồi sinh nhật. Anh ấy không mang theo điện thoại mà mang áo khoác — nghĩa là anh ấy không định đi xa. Nghĩa là có ai đó bảo anh ấy đi.' }] },
    ],
  },

  // ── HIẾU ──────────────────────────────────────────────────
  {
    suspectId: 'hieu',
    intro:
      'Hiếu rót nước cho bạn trước khi rót cho mình. Anh ta ngồi im, hai tay đặt trên bàn, và chờ. Không ai chờ giỏi như người đã chờ mười hai năm.',
    filler: [
      '"Cái đó thì tôi không rõ."',
      '"Anh nên hỏi ông Vinh. Ông ta là người có tiền."',
      '"Tôi nói thật với anh: tôi cũng đang tìm nó."',
    ],
    fillerCold: [
      "\"...\"",
      "\"Tôi không có gì để nói về cái đó.\"",
      "\"Anh cứ giữ đi. Tôi quen rồi.\"",
    ],
    fillerWarm: [
      "\"Anh đưa cái này ra, nghĩa là anh đã đi xa hơn tôi tưởng.\"",
      "\"Tôi không biết. Nhưng tôi có thể đoán, nếu anh muốn nghe.\"",
      "\"Cái này tôi nói được. Chỉ cần anh đừng ghi vào biên bản.\"",
    ],
    repeats: [
      '"Tôi vẫn giữ nguyên câu trả lời. Anh cứ ghi."',
      '"Anh quay lại câu cũ rồi. Nếu anh có thứ gì mới thì đặt lên bàn."',
      '"Mười hai năm nay tôi nói một câu, đúng một câu. Anh là người thứ mấy mươi hỏi tôi rồi."',
    ],
    topics: [
      {
        id: 'h1', label: 'Quan hệ với Khải',
        lines: [
          { who: 'suspect', text: 'Mười hai năm. Từ hồi ở cùng một cái nhà trọ. Nó hơn tôi một tuổi nhưng tôi hay gọi nó là em.' },
          { who: 'player', text: 'Trong mười hai năm đó, anh lên phòng nó mấy lần?' },
          { who: 'suspect', text: '...' },
          { who: 'suspect', text: 'Không nhiều. Thang bộ tối.' },
          { who: 'player', text: 'Thang bộ bốn tầng, có đèn cảm ứng.' },
          { who: 'suspect', text: 'Thì tôi lười. Anh muốn tôi nói gì?' },
        ],
      },
      {
        id: 'h2', label: 'Tối 17/11 anh ở đâu?',
        lines: [
          { who: 'suspect', text: 'Phòng thu. Làm nhạc quảng cáo đến gần một giờ sáng. Có file trên máy.' },
          { who: 'player', text: 'File nào?' },
          { who: 'suspect', text: '"1611_demo_quangcao". Anh có thể xem.' },
          { who: 'narrator', text: 'Anh ta nói rất trôi. Như đã chuẩn bị.' },
        ],
      },
      {
        id: 'h3', label: 'Tin nhắn 22:51',
        lines: [
          { who: 'suspect', text: 'Tôi đọc lúc mười một giờ. Tôi nghĩ nó say. "Đừng tin những gì cậu nhìn thấy trong căn phòng số 04" — nghe như thằng điên.' },
          { who: 'player', text: 'Và anh không trả lời?' },
          { who: 'suspect', text: 'Tôi không trả lời.' },
          { who: 'narrator', text: 'Bàn tay phải của anh ta — bàn tay có vết bỏng hình đồng xu — đang xoay một chiếc bật lửa. Vòng, vòng, vòng.' },
        ],
      },
      {
        id: 'h4', label: 'Anh biết Trần Đức Vinh thế nào?',
        requires: { clueIds: ['s03'] },
        lines: [
          { who: 'suspect', text: 'Khách hàng. Tôi lắp âm thanh cho dự án của ông ta.' },
          { who: 'player', text: 'Bốn trăm tám mươi triệu cho một phòng thu 24 mét vuông chưa từng làm công trình quá sáu mươi triệu.' },
          { who: 'suspect', text: 'Thì tôi có quan hệ tốt.' },
          { who: 'player', text: 'Quan hệ tốt từ bao giờ?' },
          { who: 'suspect', text: '... Từ lâu rồi.' },
          { who: 'narrator', text: 'Anh ta không nói "từ 2024". Anh ta nói "từ lâu rồi". Người vừa nói dối về một mốc thời gian sẽ chọn từ mơ hồ.' },
        ],
      },
      {
        id: 'h5', label: 'Lời thú nhận',
        requires: { flags: ['hieu-bi-gay'] },
        grantsClue: 't_hieu_2',
        lines: [
          { who: 'suspect', text: 'Tôi đốt. Năm 2013. Tôi đốt cái kho đó.' },
          { who: 'narrator', text: 'Anh ta nói câu đó như người ta đặt một vật nặng xuống sau khi bế nó suốt mười hai năm.' },
          { who: 'suspect', text: 'Ông Vinh nói trong kho không có ai. Kho trống. Tôi đổ xăng lên mấy cái ghế cũ. Tôi châm. Tôi đứng cách hai mươi mét đợi nó cháy nhỏ. Rồi tôi nghe tiếng con gái.' },
          { who: 'suspect', text: 'Tôi quay lại. Cửa kho đã sập. Ông Vinh đến lúc mười một giờ rưỡi. Ông ta kéo con bé ra. Tôi đứng ở cái cây bên kia đường. Tôi không dám lại gần.' },
          { who: 'player', text: 'Vậy còn sáng 18/11, năm giờ, ở sân sau?' },
          { who: 'suspect', text: '... Sao anh biết?' },
          { who: 'player', text: 'Bác Cúc.' },
          { who: 'suspect', text: 'Tôi đến cái nắp hầm. Tôi không biết vì sao tôi đến. Tôi nhìn xuống. Tối. Tôi nghe có tiếng thở.' },
          { who: 'suspect', text: 'Tôi đậy nắp lại.' },
          { who: 'narrator', text: 'Anh ta đặt hai tay lên mặt. Không phải để khóc. Để không phải nhìn bạn.' },
          { who: 'suspect', text: 'Bốn ngày. Tôi đậy cái nắp đó lên người bạn thân nhất của tôi và tôi đi về. Anh có hiểu không? Tôi đã nghĩ đó là chuột. Tôi đã CẦN nó là chuột.' },
        ],
        grantsFlag: 'hieu-thu-nhan',
      },
      {
        id: 'h6', label: 'Cuộn băng đó, anh xoá bằng gì?',
        requires: { flags: ['hieu-thu-nhan'] },
        grantsClue: 't_hieu_3', grantsFlag: 'hieu-giu-bang',
        lines: [
          { who: 'suspect', text: 'Máy xoá từ. Đồ nghề của phòng thu. Xoá một cuộn mất bốn phút.' },
          { who: 'player', text: 'Anh có nghe hết cuộn băng trước khi xoá không?' },
          { who: 'suspect', text: 'Tôi nghe mười một lần. Tôi thuộc từng chữ. Giọng ông Vinh: Chỉ đốt cái kho, kho trống, không ai ở. Rồi giọng tôi: Vâng.' },
          { who: 'narrator', text: 'Anh ta đặt hai tay lên bàn, lòng bàn tay úp xuống, như đang giữ một thứ gì đó không cho nó bay đi.' },
        ],
        branches: [
          {
            requires: { flags: ['mo-thu-nhan'] },
            grantsFlag: 'hieu-xau-ho-mo',
            lines: [
              { who: 'suspect', text: 'Bà Mơ... bà ấy là mẹ con bé Hạnh? Vậy mà tôi đã đậy cái nắp ấy lại. Trên đầu bạn tôi.' },
              { who: 'narrator', text: 'Anh ta nói xong thì im. Không còn câu nào để hỏi nữa trong suốt ba phút.' },
            ],
          },
        ],
      },
      {
        id: 'h7', label: 'Mẹ anh và khoản viện phí năm 2013',
        requires: { clueIds: ['s09'] },
        lockedNote: 'Cần một dấu vết cho thấy Hiếu giữ thứ gì đó từ năm 2013 trong phòng thu.',
        grantsFlag: 'hieu-ke-me',
        lines: [
          { who: 'player', text: 'Mẹ anh mất tháng 6/2015. Nhưng bà nhập viện tháng 10/2013 — đúng tháng trước vụ cháy.' },
          { who: 'suspect', text: 'Các anh tra cả viện phí của mẹ tôi à?' },
          { who: 'player', text: 'Tôi tra hồ sơ bệnh viện. Thiếu 6,2 triệu, đóng đủ ngày 05/11/2013. Anh lấy tiền ở đâu?' },
          { who: 'suspect', text: '...Tôi không nhớ.' },
          { who: 'narrator', text: 'Anh ta nhớ. Bàn tay phải anh ta đặt lên mu bàn tay trái, đúng chỗ vết bỏng cũ.' },
          { who: 'suspect', text: 'Tôi ký hợp đồng thu âm đầu tiên của đời tôi ngày 04/11/2013. Với một công ty chưa từng thuê ai. Hai mươi triệu, trả trước. Điều kiện duy nhất: tối hôm đó tôi phải ở nhà, và sáng hôm sau tôi phải quên.' },
          { who: 'suspect', text: 'Tôi đã ở nhà. Tôi đã quên. Mẹ tôi sống thêm hai năm.' },
          { who: 'player', text: 'Anh có biết trong kho có người không?' },
          { who: 'suspect', text: 'Không. Đến sáng 18/11 năm nay tôi mới biết. Và tôi biết vì chính tay tôi đậy cái nắp hầm lại.' },
        ],
      },
      {
        id: 'h8', label: 'Mười một lần',
        requires: { flags: ['hieu-giu-bang'] },
        lines: [
          { who: 'player', text: 'Anh nói anh nghe cuộn băng mười một lần. Nghe gì?' },
          { who: 'suspect', text: 'Không phải giọng bà ấy.' },
          { who: 'suspect', text: 'Tôi nghe tiếng nền: cái quạt, tiếng cốc đặt xuống bàn, tiếng ai đó kéo ghế. Tôi nghe để biết trong phòng có mấy người.' },
          { who: 'player', text: 'Để làm gì?' },
          { who: 'suspect', text: 'Để biết tôi có thể tự nhủ rằng tôi không phải người duy nhất biết chuyện.' },
          { who: 'suspect', text: 'Lần thứ mười một tôi nghe thấy tiếng dép. Đi chân đất. Rất đều.' },
          { who: 'suspect', text: 'Tôi ngồi trong phòng thu, đèn đỏ vẫn bật, và tôi nghĩ: người ta đang sống cùng tôi mười hai năm, và tôi không biết.' },
          { who: 'narrator', text: 'Anh ta nói câu cuối rất chậm, như đọc lại một dòng trong biên bản của chính mình.' },
        ],
      },
      {
        id: 'h9', label: 'Thứ tôi không xoá được',
        requires: { flags: ['hieu-xoa-file'] },
        lines: [
          { who: 'player', text: 'Anh xoá băng. Nhưng anh để lại một bản sao. Vì sao?' },
          { who: 'suspect', text: 'Vì tôi hèn. Cả hai việc đều là hèn: xoá là hèn, giữ là hèn.' },
          { who: 'player', text: 'Anh sợ điều gì hơn: bị bắt, hay bị Khải biết?' },
          { who: 'suspect', text: '...' },
          { who: 'suspect', text: 'Khải biết từ lâu rồi. Nó không nói. Mười hai năm nó vẫn ngồi uống bia với tôi, vẫn gọi tôi là bạn.' },
          { who: 'suspect', text: 'Cái tôi sợ là một ngày nó sẽ nói ra bằng giọng bình thường, kiểu: "Ê Hiếu, tao biết hết rồi." Tôi không chịu được cái kiểu bình thường đó.' },
          { who: 'narrator', text: 'Anh ta xoay hộp thuốc lá trên bàn hai vòng, rồi cất đi dù chưa hút điếu nào.' },
        ],
      },
    ],
    presents: [
      {
        clueId: 'r03',
        lines: [
          { who: 'player', text: 'Cuộn băng này bị xoá một đoạn bốn phút. Xoá bằng tay, kéo qua khe từ, để xoá đúng một đoạn.' },
          { who: 'suspect', text: 'Thì sao?' },
          { who: 'player', text: 'Thiết bị xoá băng duy nhất trong ngõ 17 nằm trong ngăn kéo phòng thu của anh.' },
          { who: 'narrator', text: 'Anh ta ngừng xoay bật lửa. Đây là phản ứng thật đầu tiên trong hai mươi phút.' },
          { who: 'suspect', text: 'Tôi xoá đoạn nói về mẹ tôi. Đoạn đó riêng tư.' },
          { who: 'player', text: 'Đoạn bị xoá nằm ở phút thứ nhất đến phút thứ năm, mặt A. Không phải chỗ cuối băng nơi người ta hay ghi chuyện riêng tư. Anh xoá nó vì biết chính xác nó ở đâu.' },
        ],
        grantsFlag: 'hieu-da-xoa-bang',
        grantsClue: 'f08',
        breakthrough: true,
      },
      {
        clueId: 's08',
        lines: [
          { who: 'suspect', text: 'Máy xoá đó tôi mua để dọn băng cũ của khách. Không có gì lạ.' },
          { who: 'player', text: 'Máy này xoá cả hộp băng trong hai giây. Vết xoá trên băng của Khải cần mười lăm giây kéo tay. Nghĩa là người xoá biết chính xác mình cần xoá gì.' },
          { who: 'suspect', text: '... Anh không phải cảnh sát, đúng không?' },
          { who: 'player', text: 'Không.' },
          { who: 'suspect', text: 'May quá.' },
        ],
      },
      {
        clueId: 's01',
        lines: [
          { who: 'suspect', text: 'File đó là file nháp. Tôi xoá vì nó lỗi.' },
          { who: 'player', text: 'Bốn mươi mốt phút ghi âm, tạo lúc 20:34 ngày 15/11, sửa lần cuối 22:07. Anh nói chuyện với ai bốn mươi mốt phút?' },
          { who: 'suspect', text: 'Với bạn.' },
          { who: 'player', text: 'Ngày 16/11, bảy giờ sáng, anh cắm USB và copy toàn bộ thư mục. Anh vừa xoá một file, rồi copy cả thư mục. Tại sao?' },
          { who: 'suspect', text: '...' },
        ],
        grantsFlag: 'hieu-xoa-file',
      },
      {
        clueId: 's05',
        lines: [
          { who: 'player', text: '"Tôi đã làm điều tồi tệ nhất đời mình. Thằng Khải không biết. Nó chỉ mở cổng rồi đi."' },
          { who: 'narrator', text: 'Anh ta đọc theo. Từng chữ. Như đọc lại một bài học thuộc lòng đã trả giá.' },
          { who: 'suspect', text: 'Tôi viết câu đó lúc mười giờ bốn mươi tối hôm đó. Trước khi đốt. Tôi viết xong rồi tôi vẫn đi đốt. Anh hiểu không? Tôi Biết. Tôi đã biết trước.' },
        ],
        grantsFlag: 'hieu-bi-gay',
        breakthrough: true,
      },
      {
        clueId: 'f01',
        lines: [
          { who: 'player', text: 'Chúng tôi phục hồi được băng. "Tao đã cứu nó ra. Tao quay lại. Tao bế nó ra sân."' },
          { who: 'suspect', text: 'Vậy là anh nghe hết rồi.' },
          { who: 'suspect', text: 'Khi đó nó nói với tôi: "Mày là người thứ hai. Tao viết Vinh trước." Tôi nói cho tao bốn tám tiếng. Nó đồng ý.' },
          { who: 'player', text: 'Và hai ngày sau nó mất tích.' },
          { who: 'suspect', text: 'Và tôi thề với anh: tôi không làm gì nó. Nếu tôi muốn im lặng, tôi đã xoá luôn cuộn băng và đốt phòng. Tôi không làm. Tôi chỉ xoá bốn phút — bốn phút nói về tôi.' },
          { who: 'narrator', text: 'Đây là điểm mấu chốt: anh ta giữ lại tất cả, trừ phần tội của mình. Đó là cách một người lương thiện phạm tội.' },
        ],
        grantsFlag: 'hieu-thu-nhan',
        grantsClue: 't_hieu_1',
      },
      {
        clueId: 't_cuc_2',
        lines: [
          { who: 'suspect', text: 'Bác Cúc thấy tôi à.' },
          { who: 'suspect', text: 'Đúng, tôi ở đó. Năm giờ sáng. Tôi nghe tiếng thở dưới hầm và tôi đậy nắp lại.' },
          { who: 'narrator', text: 'Anh ta nói câu đó mà không hề nhìn xuống. Người ta chỉ nhìn thẳng khi đang tự kết án mình.' },
        ],
        grantsClue: 't_hieu_2',
        grantsFlag: 'hieu-bi-gay',
      },
      {
        clueId: 's07',
        lines: [
          { who: 'player', text: '"Nếu công an hỏi, anh chỉ cần nói anh không quen tôi." — Tin nhắn ngày 13/11 từ một sim rác.' },
          { who: 'suspect', text: 'Của ông Vinh. Ông ta đưa tôi cái điện thoại từ tháng 8. Ông ta nói: "Anh em mình không nên có lịch sử gọi cho nhau."' },
          { who: 'player', text: 'Cuộc gọi cuối lúc 23:51 ngày 17/11, dài 2 phút 14 giây.' },
          { who: 'suspect', text: 'Tôi gọi để nói: "Nó sắp đăng bài rồi." Ông ta nói: "Anh lo phần của anh đi."' },
        ],
        grantsFlag: 'hieu-vinh-lien-he',
      },
    ],
  },

  // ── BÀ MƠ ─────────────────────────────────────────────────
  {
    suspectId: 'mo',
    intro:
      'Bà Mơ rót trà cho bạn. Bà rót rất chậm, hai tay đỡ ấm, như rót cho khách trong nhà. Bạn để ý bà rót hai tách — và một tách bà đặt trước mặt bạn, không phải trước mặt bà.',
    filler: [
      '"Các anh hỏi gì thì cứ hỏi, bà già rồi, bà không nhớ đâu."',
      '"Bà chỉ biết cháu nó ngoan. Cháu nó hay mua sữa cho bà."',
      '"Ông Vinh ấy ghê lắm. Các anh tìm ông ấy đi."',
    ],
    fillerCold: [
      "\"Bà già rồi, bà không nhớ.\"",
      "\"Các anh hỏi nhiều quá. Bà mệt.\"",
      "\"Bà chỉ là người bưng trà thôi mà.\"",
    ],
    fillerWarm: [
      "\"Cái này thì bà nhớ. Bà nhớ dai lắm.\"",
      "\"Cháu ngồi xuống đã. Bà rót nước.\"",
      "\"Con ạ, cái đó bà không biết. Nhưng bà biết chuyện khác.\"",
    ],
    repeats: [
      '"Bà nói rồi đấy thôi. Anh uống trà đi đã, để nguội."',
      '"Ôi giời, câu này bà trả lời rồi mà. Hay anh lại quên? Các anh hay quên lắm."',
      '"Bà già này chỉ nói một lần. Nói lại là bà nói sai mất."',
    ],
    topics: [
      {
        id: 'm1', label: 'Bà sống ở đây từ bao giờ?',
        lines: [
          { who: 'suspect', text: 'Tám năm rồi. Từ 2017. Trước tôi ở Nam Định, dạy cấp một, về hưu rồi mới ra đây.' },
          { who: 'player', text: 'Vì sao ra Hà Nội?' },
          { who: 'suspect', text: 'Chồng tôi mất. Con... con tôi mất. Không còn ai ở quê. Nên tôi ra đây, gần con cháu...' },
          { who: 'narrator', text: 'Bà dừng lại ở chữ "con cháu". Rồi bà bưng tách trà lên, che mất nửa khuôn mặt.' },
        ],
      },
      {
        id: 'm2', label: 'Tối 17/11 bà ở đâu?',
        grantsClue: 't_mo_1',
        lines: [
          { who: 'suspect', text: 'Tôi ngủ sớm lắm. Chín giờ là lên giường. Đêm đó mưa, tôi ngủ một mạch.' },
          { who: 'player', text: 'Bà có mang trà lên cho anh Khải không?' },
          { who: 'suspect', text: 'Tối nào tôi cũng bưng lên. Để trước cửa, gõ hai cái, rồi về.' },
          { who: 'player', text: 'Tối đó bà gõ hai cái rồi về?' },
          { who: 'suspect', text: 'Hôm ấy... cháu nó mở cửa. Cháu nó mời tôi vào. Tôi ngồi ba phút. Cháu nó nói nhiều lắm. Cháu nó nói: "Cảm ơn cô vì tất cả."' },
          { who: 'player', text: 'Và bà về?' },
          { who: 'suspect', text: 'Tôi về. Chín giờ. Như tôi nói.' },
          { who: 'narrator', text: 'Bà nói chín giờ. Em gái của Khải xuống cầu thang lúc 22:04 và đi ngang qua một người phụ nữ đang đi LÊN. Nhưng nếu bà ở lại phòng 04 đến 22:20 thì bà không thể ngủ lúc chín giờ.' },
        ],
      },
      {
        id: 'm3', label: 'Bà có biết nhà 17A?',
        lines: [
          { who: 'suspect', text: 'Cái nền ấy à. Trước có cái nhà. Bị cháy.' },
          { who: 'player', text: 'Bà đến năm 2017 mà bà biết nhà bị cháy?' },
          { who: 'suspect', text: 'Bà già ngồi đây cả ngày, ai đi qua cũng kể chuyện.' },
          { who: 'suspect', text: 'Mà này. Bà hỏi thật. Các anh tìm thấy cháu nó chưa?' },
          { who: 'narrator', text: 'Bà hỏi câu đó và tay bà đặt lên đáy tách, hai ngón đỡ bên dưới. Bà rót trà bằng hai tay. Bà cầm tách bằng hai tay. Câu hỏi về Khải là câu đầu tiên bà nói nhanh thật.' },
        ],
      },
      {
        id: 'm4', label: 'Người phụ nữ bưng khay trà',
        requires: { flags: ['nguyet-thay-mo'] },
        lines: [
          { who: 'player', text: 'Có nhân chứng thấy một người phụ nữ nhỏ người, mặc áo bà ba, bưng khay hai tách trà đi lên tầng 4 lúc khoảng 22:20 đêm 17/11.' },
          { who: 'suspect', text: '...' },
          { who: 'suspect', text: 'Cả toà nhà này ai chẳng biết tôi bưng trà. Mà này, các anh tìm thấy cháu nó chưa?' },
          { who: 'narrator', text: 'Lần thứ hai trong ba phút. Cùng một câu hỏi. Cùng một chỗ. Người ta hỏi lại một câu hỏi đã có đáp án khi họ đang cần biết câu trả lời.' },
        ],
        grantsFlag: 'mo-nhan-tra',
      },
      {
        id: 'm5', label: 'Sự thật về mười hai năm',
        requires: { flags: ['mo-bi-gay'] },
        grantsClue: 't_mo_2',
        lines: [
          { who: 'player', text: 'Bà không phải Lê Thị Mơ. Bà là Trần Thị Lụa. Mẹ của Trần Thị Hạnh.' },
          { who: 'narrator', text: 'Bà đặt tách trà xuống. Rất chậm. Không có một tiếng động.' },
          { who: 'suspect', text: 'Bao nhiêu năm rồi các anh nhỉ.' },
          { who: 'player', text: 'Mười hai.' },
          { who: 'suspect', text: 'Mười hai. Tôi đứng ở bậc cửa. Tôi thấy con bé nằm ở cửa kho. Tôi chạy ra thì có người kéo nó đi rồi.' },
          { who: 'suspect', text: 'Tôi ở bệnh viện từ bốn giờ sáng đến bốn giờ chiều. Bác sĩ ra nói: "Chị ạ." Chỉ hai chữ. Rồi tôi đi ra ngoài, tôi đứng ở cái cột điện trước cổng Bạch Mai, và tôi chợt nghĩ: mình còn bốn trăm triệu tiền của ba mươi mốt nhà. Nếu mình về, họ sẽ hỏi tiền trước hay hỏi con mình trước?' },
          { who: 'suspect', text: 'Tôi đi. Tôi đi mất bảy tháng. Rồi tôi về cái ngõ này vào năm 2017 với một cái tên khác, vì tôi chỉ biết đứng ở đây mới biết con tôi đã sống thế nào.' },
          { who: 'player', text: 'Và bà chưa từng nói với ai.' },
          { who: 'suspect', text: 'Nói với ai? Tôi có tư cách gì. Mẹ mà chạy khỏi con thì không có tư cách gì.' },
          { who: 'narrator', text: 'Đây là lần đầu tiên bà nhìn thẳng vào bạn. Mắt trái của bà hơi lác, nên trông như bà đang nhìn về hai hướng cùng lúc.' },
        ],
        grantsFlag: 'mo-thu-nhan',
      },
      {
        id: 'm6', label: 'Cháu ấy đang ở đâu?',
        requires: { flags: ['mo-thu-nhan'] },
        grantsClue: 't_mo_3',
        lines: [
          { who: 'player', text: 'Bà ạ. Bà đã giữ Nguyễn Minh Khải ở đâu?' },
          { who: 'suspect', text: 'Nó vẫn khoẻ. Nó ăn gần hết hộp cơm. Nó kêu lạnh.' },
          { who: 'player', text: 'Ở đâu?' },
          { who: 'suspect', text: 'Dưới cái nền. Chỗ tôi từng ở. Tôi biết cái hầm đó trước cả người ta đập nhà. Tôi kê giường ở đó cho nó, vì hồi tháng Chín tôi bị mấy đứa lạ mặt dọa đốt. Tôi quen chỗ ấy rồi.' },
          { who: 'player', text: 'Bà có định để cháu ấy chết trong đó không?' },
          { who: 'suspect', text: 'Tôi giữ nó ba hôm. Đến hôm nay là bốn. Tôi biết hôm nay các anh sẽ tìm ra. Tôi đã chuẩn bị nồi canh từ đêm qua, trong khi các anh vẫn ngồi ở đây nói chuyện với tôi.' },
          { who: 'narrator', text: 'Bà đứng dậy, đi lấy một cái làn nhựa có sẵn ống nước ấm quấn trong khăn. Bà không cần ai dắt đường.' },
          { who: 'suspect', text: 'Cho tôi mang canh xuống. Rồi các anh làm gì thì làm.' },
        ],
        grantsFlag: 'mo-giu-khai',
      },
      {
        id: 'm7', label: 'Bốn ngày dưới hầm',
        requires: { flags: ['mo-giu-khai'] },
        grantsClue: 't_mo_4', grantsFlag: 'mo-ke-chuyen',
        lines: [
          { who: 'suspect', text: 'Ngày đầu bà mang cơm. Nó không ăn. Ngày thứ hai bà mang cháo. Nó ăn nửa bát.' },
          { who: 'suspect', text: 'Bà để một cái đèn dầu ở bậc thứ ba. Nó viết dưới cái đèn đó.' },
          { who: 'player', text: 'Sao bà không thả anh ấy ra?' },
          { who: 'suspect', text: 'Vì ngoài kia có hai người đàn ông đang chờ. Một người giữ một nghìn một trăm tỷ. Một người cầm bốn trăm tám mươi triệu. Bà thả nó ra thì nó chết — mà bà thì vẫn là người đã chạy khỏi con mình.' },
          { who: 'narrator', text: 'Bà ấy nói câu đó mà không khóc. Không phải vì bà ấy không muốn khóc.' },
        ],
        branches: [
          {
            requires: { flags: ['cuc-thuong-mo'] },
            grantsFlag: 'mo-gap-lai-cuc',
            lines: [
              { who: 'suspect', text: 'Bác Cúc trông xe hả cháu? ... Bác ấy vẫn ngồi đó à. Mười hai năm, bà đi qua mặt bác ấy mỗi ngày.' },
            ],
          },
        ],
      },
      {
        id: 'm8', label: 'Cái hầm — và mười hai năm',
        requires: { flags: ['mo-giu-khai'], clueIds: ['y06'] },
        lockedNote: 'Cần phiến đá khắc chữ ở nền 17A và lý do để bà ấy thừa nhận mình đã giữ Khải dưới hầm.',
        grantsFlag: 'mo-ke-ham',
        lines: [
          { who: 'player', text: 'Phiến đá ở nền nhà cũ khắc "Trần Thị Hạnh — 1995–2013". Bà đặt nó ở đó.' },
          { who: 'suspect', text: 'Tôi đặt năm 2014, trước khi người ta lấp cát. Tôi muốn có một chỗ để thắp hương. Con bé không có mộ.' },
          { who: 'player', text: 'Còn cái hầm?' },
          { who: 'suspect', text: 'Hầm rượu của ông chủ cũ. Năm 2014 họ ký biên bản "lấp toàn bộ phần ngầm". Tôi đứng nhìn họ ký. Không ai mở nắp ra kiểm tra.' },
          { who: 'suspect', text: 'Nên nó vẫn ở đó. Và mười một năm sau, có người cần một chỗ không ai tìm.' },
          { who: 'player', text: 'Bà đã chuẩn bị bao lâu?' },
          { who: 'suspect', text: 'Không chuẩn bị. Đêm đó tôi chỉ nghĩ: không được để nó ra ngoài nói những điều dối trá. Sáng hôm sau tôi mới hiểu mình vừa làm gì.' },
          { who: 'narrator', text: 'Bà nói "nó", không nói "cậu ấy". Suốt mười hai năm, người đàn ông dưới hầm vẫn là "nó" — kẻ đã đốt con gái bà.' },
          { who: 'suspect', text: 'Rồi tôi nghe nó kể. Nó chỉ mở cổng. Nó không biết. Nó cầm năm triệu và đi ngủ như một thằng sinh viên ngu ngốc.' },
          { who: 'suspect', text: 'Bốn ngày tôi ngồi trên cái nắp đó. Tôi không biết phải làm gì với sự thật này.' },
        ],
      },
      {
        id: 'm9', label: 'Bà từng dạy học thật không?',
        requires: { flags: ['mo-ke-chuyen'] },
        lines: [
          { who: 'player', text: 'Bà khai với tổ dân phố là giáo viên tiểu học nghỉ hưu. Không có trường nào xác nhận.' },
          { who: 'suspect', text: 'Bà bán cơm. Hai mươi năm.' },
          { who: 'player', text: 'Vì sao khai khác?' },
          { who: 'suspect', text: 'Người ta dễ thương với cô giáo nghỉ hưu. Còn người bán cơm thì người ta chỉ nhớ cái quán.' },
          { who: 'suspect', text: 'Mà bà cũng không muốn ai hỏi: quán cơm nào, ở đâu, ai ăn. Câu trả lời nằm ở đúng chỗ bà không muốn nhìn.' },
          { who: 'player', text: 'Bà có thấy xấu hổ vì chuyện đó không?' },
          { who: 'suspect', text: 'Bà thấy xấu hổ vì đã khai man. Còn chuyện bán cơm thì không. Bán cơm là việc tử tế.' },
          { who: 'narrator', text: 'Bà đặt tách trà xuống đúng giữa hai người, rồi xoay quai tách về phía bạn — một động tác dọn bàn đã thành phản xạ.' },
        ],
      },
      {
        id: 'm10', label: 'Tách trà thứ hai',
        requires: { flags: ['mo-nhan-tra'] },
        lines: [
          { who: 'player', text: 'Đêm 17/11 bà bưng lên tầng bốn hai tách trà. Một cho cháu. Một cho ai?' },
          { who: 'suspect', text: 'Cho bà.' },
          { who: 'player', text: 'Bà không uống.' },
          { who: 'suspect', text: 'Bà rót cho có. Ngồi một mình thì phải rót hai tách, mới thấy như đang có người.' },
          { who: 'suspect', text: 'Mà tối đó bà rót trà cho nó thật. Nó ngồi đó, tóc còn ướt, nó nói: "Bà ơi, con sắp làm một việc mà con không chắc đúng."' },
          { who: 'player', text: 'Bà trả lời thế nào?' },
          { who: 'suspect', text: 'Bà nói: "Con làm gì thì làm, đừng để người khác làm thay." Rồi bà xuống, bà rửa cái khay, bà rửa rất lâu.' },
          { who: 'narrator', text: 'Bà nói tới đây thì dừng, không phải vì quên, mà vì cái khay đó là chỗ bà đã quyết định.' },
        ],
      },
    ],
    presents: [
      {
        clueId: 'r02',
        lines: [
          { who: 'player', text: 'Tách trà trên bệ cửa sổ còn ấm vào chín giờ hai mươi phút sáng ngày 20. Trong khi căn phòng bị khoá suốt ba ngày.' },
          { who: 'suspect', text: 'Thì tôi bưng lên. Tôi bưng cho cháu thì tôi bưng chứ sao.' },
          { who: 'player', text: 'Cửa khoá.' },
          { who: 'suspect', text: 'Tôi có chìa. Chú Bảo đi công tác hay gửi tôi giữ chìa. Các anh cứ hỏi chú ấy.' },
          { who: 'narrator', text: 'Bà trả lời trước khi bạn hỏi xong câu thứ hai. Đây là câu trả lời duy nhất trong buổi nói chuyện mà bà không cần nghĩ.' },
        ],
        grantsFlag: 'mo-nhan-tra',
        grantsClue: 't_mo_1',
        breakthrough: true,
      },
      {
        clueId: 'm09',
        lines: [
          { who: 'player', text: '"Cháu chào cô. Cô cho cháu hỏi về vụ cháy 17A năm 2013 ạ." — tin nhắn đầu tiên, ngày 12 tháng 8.' },
          { who: 'narrator', text: 'Bà không trả lời câu hỏi nữa. Bà nhìn cái điện thoại rất lâu, rồi hỏi ngược.' },
          { who: 'suspect', text: 'Anh có đọc cái tin nháp không?' },
          { who: 'player', text: 'Có.' },
          { who: 'suspect', text: 'Tôi viết nó tháng Tám. Tôi viết xong, tôi đọc lại, rồi tôi không gửi. Ngày nào cũng mở ra xem.' },
          { who: 'suspect', text: '"Khải. Cô không phải cô Mơ. Cô là mẹ của con bé chết trong căn nhà đó." Chỉ cần gửi đi là tôi xong. Mà tôi không dám.' },
        ],
        grantsFlag: 'mo-bi-gay',
        grantsClue: 'f02',
        breakthrough: true,
      },
      {
        clueId: 'm07',
        lines: [
          { who: 'player', text: 'Cuốn sổ này bắt đầu từ tháng 5 năm 2014. Mười một năm ghi chép.' },
          { who: 'suspect', text: 'Tôi chỉ ghi khi tôi không ngủ được. Tôi không theo dõi ai cả. Tôi đang giữ cho khỏi quên.' },
          { who: 'player', text: '"Nó vẫn cười. Nó vẫn ăn sáng ở quán bà Hợi." — Bà đã cố gắng nhìn hắn ta để rồi vẫn không dám nói một câu nào.' },
          { who: 'suspect', text: 'Anh có biết mỗi lần nó đi qua sân, tôi phải làm gì không? Tôi phải giặt rau. Tôi phải có việc để hai tay bận. Mười hai năm tôi giặt rau.' },
        ],
        grantsFlag: 'mo-bi-gay',
      },
      {
        clueId: 'm03',
        lines: [
          { who: 'player', text: 'CMND này là phôi ngừng sử dụng năm 2014, nhưng cấp năm 2017.' },
          { who: 'suspect', text: 'Bà già rồi, giấy tờ bà không rõ. Chắc họ cấp thế.' },
          { who: 'player', text: 'Một cái CMND giả, nhưng có hộ khẩu, có đăng ký tạm trú, có giấy khai sinh. Cần hai tháng và một người biết làm.' },
          { who: 'suspect', text: 'Cần hai tháng và hai mươi triệu.' },
          { who: 'narrator', text: 'Bà nói câu đó như đang kể giá tiền một món rau.' },
        ],
        grantsFlag: 'mo-bi-gay',
      },
      {
        clueId: 'm04',
        lines: [
          { who: 'player', text: 'Sổ hụi của bà. Năm 2013. Ba mươi mốt hộ. Bốn trăm hai mươi triệu. Hai trăm gửi cho vợ... cho hộ... cho Trần Đức Vinh.' },
          { who: 'suspect', text: 'Ba trăm. Ba trăm gửi cho nó. Nó hứa mua nhà và trả trước. Nó nói: "Có tiền là dân đi, chị à."' },
          { who: 'player', text: 'Và toàn bộ ngõ nói bà ôm tiền bỏ trốn.' },
          { who: 'suspect', text: 'Thì tôi bỏ trốn thật. Có khác gì đâu. Tôi bỏ trốn với hai trăm, mà tôi để lại con tôi.' },
        ],
        grantsFlag: 'mo-bi-gay',
      },
      {
        clueId: 'f02',
        lines: [
          { who: 'player', text: 'Mặt sau bức ảnh viết "17A — 11/2013". Không phải chữ Khải. Là chữ bà.' },
          { who: 'suspect', text: 'Tôi dán lên tường.' },
          { who: 'player', text: 'Tại sao?' },
          { who: 'suspect', text: 'Để khi các anh vào cái phòng đó, thứ đầu tiên các anh thấy là mặt con tôi. Không phải cái đồng hồ. Không phải câu chuyện của nó.' },
          { who: 'narrator', text: 'Bà im lặng một lúc.' },
          { who: 'suspect', text: 'Bà già này không nói suông. Mười hai năm tôi chỉ làm được một việc: gieo mọi dấu vết tôi có, để một ngày có người đi theo chúng.' },
        ],
        grantsFlag: 'mo-bi-gay',
      },
    ],
  },

  // ── VINH ──────────────────────────────────────────────────
  {
    suspectId: 'vinh',
    intro:
      'Vinh đanh tay vào nhau đặt trên đùi. Luật sư ngồi bên trái. Trên bàn có một cốc nước mà hắn không động tới. Hắn mở lời trước: "Anh có bốn mươi phút."',
    filler: [
      '"Cái đó anh hỏi luật sư của tôi."',
      '"Tôi không thấy nó liên quan đến dự án."',
      '"Anh trẻ thế. Anh biết một vụ đốt nhà ở Hà Nội năm 2013 có bao nhiêu không?"',
    ],
    fillerCold: [
      "\"Luật sư của tôi sẽ trả lời câu đó.\"",
      "\"Tôi không có nghĩa vụ nhớ mọi thứ.\"",
      "\"Anh nên cân nhắc trước khi hỏi câu tiếp theo.\"",
    ],
    fillerWarm: [
      "\"Tôi không quen nói chuyện kiểu này. Nhưng tôi sẽ nói.\"",
      "\"Cái đó tôi nhớ. Tôi nhớ hết, chỉ là tôi không muốn nhớ.\"",
      "\"Anh hỏi đúng chỗ rồi. Tiếc là tôi không giúp được gì thêm.\"",
    ],
    repeats: [
      '"Tôi đã trả lời câu đó. Luật sư của tôi có ghi."',
      '"Anh đang lặp lại. Bốn mươi phút của tôi đang ngắn lại."',
      '"Tôi không nói lại lần hai. Anh muốn gì thì đưa giấy tờ."',
    ],
    topics: [
      {
        id: 'v1', label: 'Quan hệ với Khải',
        lines: [
          { who: 'suspect', text: 'Không quan hệ. Mấy tháng nay nó nhắn tin cho tôi. Nó nói nó có tài liệu về Tân Hòa Complex. Tôi nói: cứ viết.' },
          { who: 'player', text: 'Nhưng anh đã cho người theo dõi anh ấy.' },
          { who: 'suspect', text: 'Tôi cho người bảo vệ dự án. Không phải theo dõi.' },
          { who: 'narrator', text: 'Hắn nói câu đó mà mắt không rời cốc nước.' },
        ],
      },
      {
        id: 'v2', label: 'Năm 2013, anh có ở ngõ 17?',
        lines: [
          { who: 'suspect', text: 'Tôi làm nhiều dự án. Tôi không nhớ từng con ngõ.' },
          { who: 'player', text: 'Có một con ngõ mà anh chưa từng quay lại trong mười hai năm. Camera ghi xe anh ở đầu ngõ Tân Hòa lúc 23:40 ngày 17/11 năm nay.' },
          { who: 'suspect', text: '... Đêm đó tôi đi ngang. Vì tôi muốn xem cái nhà còn đó không.' },
        ],
        grantsFlag: 'vinh-thua-xe',
      },
      {
        id: 'v3', label: 'Vụ cháy 2013',
        requires: { flags: ['vinh-thua-xe'] },
        lines: [
          { who: 'player', text: 'Anh ra lệnh đốt cái kho.' },
          { who: 'suspect', text: 'Tôi nói đốt cái kho. Tôi không nói đốt cái nhà.' },
          { who: 'player', text: 'Anh có biết trong kho có người?' },
          { who: 'suspect', text: '...' },
          { who: 'suspect', text: 'Luật sư của tôi sẽ trả lời.' },
          { who: 'narrator', text: 'Hắn ta đã không nói "không". Suốt buổi, đây là lần đầu tiên hắn không nói "không".' },
        ],
      },
      {
        id: 'v4', label: 'Điều gì hắn sợ',
        requires: { flags: ['vinh-thua-lenh'] },
        lines: [
          { who: 'player', text: 'Anh đã bế cô ấy ra khỏi đám cháy. Tại sao anh không khai điều đó suốt mười hai năm?' },
          { who: 'suspect', text: 'Vì nó là bằng chứng tôi có mặt.' },
          { who: 'player', text: 'Hay vì nó là bằng chứng anh đã biết trong đó có người?' },
          { who: 'suspect', text: '...' },
          { who: 'suspect', text: 'Cô bé nói: "Cứu mẹ cháu." Tôi đặt nó xuống vỉa hè rồi tôi đi. Tôi đi vì tôi biết nếu tôi ở lại, cả hai chuyện sẽ lòi ra. Tôi lên xe. Tôi đi.' },
          { who: 'suspect', text: 'Mười hai năm nay, thứ tôi nhớ không phải là lửa. Là câu đó.' },
        ],
        grantsClue: 't_vinh_2',
        grantsFlag: 'vinh-han-hoi',
      },
      {
        id: 'v5', label: 'Cánh cổng phía sau',
        requires: { flags: ['vinh-thua-lenh'] },
        grantsClue: 't_vinh_3', grantsFlag: 'vinh-biet-cong',
        lines: [
          { who: 'suspect', text: 'Cổng sau do thằng sinh viên trông cửa mở. Tôi trả nó năm triệu. Tôi không biết tên, chỉ biết nó học báo chí.' },
          { who: 'player', text: 'Từ bao giờ anh biết nó là ai?' },
          { who: 'suspect', text: '... Từ tháng Chín. Khi nó gửi cho tôi một bài báo chưa đăng. Nó không đòi tiền. Nó chỉ hỏi: ông có muốn viết lời xin lỗi không.' },
          { who: 'narrator', text: 'Đây là lần đầu tiên ông ta trả lời một câu hỏi mà không quay sang luật sư.' },
        ],
        branches: [
          {
            requires: { clueIds: ['f05'] },
            grantsFlag: 'vinh-doc-bai',
            lines: [
              { who: 'suspect', text: 'Bài đó lên sóng lúc 23 giờ 17. Tôi đọc nó trên xe, ở giữa cầu Vĩnh Tuy. Tôi đọc xong và tôi gọi cho thằng Hiếu.' },
              { who: 'player', text: 'Anh gọi cho Hiếu hay cho người của anh?' },
              { who: 'suspect', text: '... Cả hai. Tôi không còn nhớ thứ tự.' },
            ],
          },
        ],
      },
      {
        id: 'v6', label: 'Trường Sơn đã trả tiền cho ai?',
        requires: { clueIds: ['s03'], flags: ['vinh-thua-lenh'] },
        lockedNote: 'Cần hợp đồng trong phòng thu và một lần Vinh thừa nhận mình đã ra lệnh.',
        grantsFlag: 'vinh-ke-truong-son',
        lines: [
          { who: 'player', text: 'Hai lệnh chuyển khoản tháng 11/2013: 5 triệu cho Nguyễn Minh Khải, 20 triệu cho Đỗ Trung Hiếu.' },
          { who: 'suspect', text: 'Các anh có hồ sơ ngân hàng của Trường Sơn. Giỏi. Ngân hàng đó đã giải thể.' },
          { who: 'player', text: 'Ai ký?' },
          { who: 'suspect', text: 'Tôi ký. Nhưng lệnh là của anh tôi — Trần Đức Trường. Ông ấy mất năm 2019, nên các anh đừng mất công.' },
          { who: 'player', text: 'Vì sao phải trả cho một cậu sinh viên?' },
          { who: 'suspect', text: 'Vì cậu ta là người duy nhất nhìn thấy xe tôi trong ngõ đêm đó. Và vì cậu ta nghèo. Người nghèo thì nhận tiền, rồi im.' },
          { who: 'suspect', text: 'Tôi đã tính sai một chỗ: cậu ta im mười hai năm, rồi viết. Còn tôi thì trả thêm hai mươi triệu cho một người bạn của cậu ta để giữ im lặng, và người đó cũng viết. Ai rồi cũng viết.' },
          { who: 'narrator', text: 'Ông ta nói câu đó như đang phàn nàn về thời tiết. Không một lần nhắc tới người đã chết trong kho.' },
        ],
      },
      {
        id: 'v7', label: 'Người đàn bà cho anh vay 300 triệu',
        requires: { flags: ['vinh-ke-truong-son'] },
        lines: [
          { who: 'player', text: 'Năm 2013, một người đàn bà trong ngõ cho anh vay 300 triệu để "trả trước". Anh chưa trả.' },
          { who: 'suspect', text: 'Tôi nhận tiền qua một người trung gian. Không có giấy tờ. Về mặt pháp lý, khoản đó không tồn tại.' },
          { who: 'player', text: 'Tôi hỏi về bà ấy, không hỏi về giấy tờ.' },
          { who: 'suspect', text: '...' },
          { who: 'suspect', text: 'Tôi nhớ một cái quán cơm. Bàn nhựa đỏ. Bà ấy gói tiền trong giấy báo, buộc chun. Bà ấy nói: "Anh trả tôi sớm, tôi còn phải trả cho người ta."' },
          { who: 'player', text: 'Và anh biết bà ấy phải trả cho ai?' },
          { who: 'suspect', text: 'Tôi biết đó là tiền hụi. Tôi vẫn nhận. Đó là câu trả lời của anh.' },
          { who: 'narrator', text: 'Đây là lần đầu tiên trong buổi làm việc, hắn ta không nhìn vào mặt bạn khi nói xong một câu.' },
        ],
      },
      {
        id: 'v8', label: 'Cái giá của một căn nhà chết',
        requires: { flags: ['vinh-doc-bai'] },
        lines: [
          { who: 'player', text: 'Anh đọc bài của Khải. Bài đó nói gì về anh?' },
          { who: 'suspect', text: 'Nó nói tôi là người thứ ba. Không phải người ra lệnh, không phải người châm lửa. Người thứ ba.' },
          { who: 'suspect', text: 'Người thứ ba là loại người dễ bị bỏ qua nhất trong một bài báo. Và cũng là loại người không thể tự bào chữa.' },
          { who: 'player', text: 'Vậy anh định làm gì với bài đó?' },
          { who: 'suspect', text: 'Tôi định mua nó. Tôi đã quen mua những thứ như thế từ năm hai mươi chín tuổi.' },
          { who: 'suspect', text: 'Nhưng thứ tôi không mua được là câu hỏi của nó. Nó không hỏi tôi có tội không. Nó hỏi tôi có biết trong nhà có người không.' },
          { who: 'narrator', text: 'Hắn ta đan tay lại, lần đầu tiên trong suốt buổi làm việc, rồi tháo ra ngay.' },
        ],
      },
    ],
    presents: [
      {
        clueId: 's07',
        lines: [
          { who: 'player', text: '"Tôi không thuê anh giết người. Tôi thuê anh giữ im lặng." — Tin nhắn anh gửi Đỗ Trung Hiếu ngày 11/11.' },
          { who: 'suspect', text: 'Đó là sim của trợ lý tôi.' },
          { who: 'player', text: 'Trợ lý anh trả tiền thuê văn phòng bằng số đó năm 2024.' },
          { who: 'suspect', text: '...' },
          { who: 'suspect', text: 'Thôi được. Tôi có biết thằng Hiếu từ 2013. Tôi có thuê nó một việc nhỏ. Việc nhỏ đó đã thành ra chuyện này. Còn tôi không thuê ai bắt cóc Khải. Tôi KHÔNG cần bắt cóc ai. Tôi chỉ cần bài báo không lên.' },
          { who: 'narrator', text: 'Đây có thể là câu thật duy nhất hắn nói trong ngày. Và nó cũng là câu giải thích vì sao hắn không phải người giữ Khải.' },
        ],
        grantsFlag: 'vinh-thua-lenh',
        grantsClue: 't_vinh_1',
        breakthrough: true,
      },
      {
        clueId: 's03',
        lines: [
          { who: 'player', text: 'Bốn trăm tám mươi triệu cho một phòng thu chưa làm nổi gói sáu mươi triệu.' },
          { who: 'suspect', text: 'Đó là đầu tư chiến lược. Anh không hiểu bất động sản.' },
          { who: 'player', text: 'Điều 8.3: bên B phải bàn giao mọi hồ sơ, bản thu, tư liệu liên quan đến dự án.' },
          { who: 'suspect', text: '...' },
          { who: 'suspect', text: 'Anh nghĩ tôi trả bốn trăm tám mươi triệu để mua mười hai năm im lặng của một người? Rẻ đấy chứ.' },
        ],
        grantsFlag: 'vinh-thua-lenh',
      },
      {
        clueId: 'm04',
        lines: [
          { who: 'player', text: 'Trần Thị Lụa gửi anh ba trăm triệu, tháng 11/2013. Có giấy tay, hẹn trả 15/12.' },
          { who: 'suspect', text: '...' },
          { who: 'suspect', text: 'Tôi nhớ bà Lụa. Tôi nói với bà: có tiền là dân đi, chị à. Ý tôi là dự án có tiền thì được duyệt. Bà không hiểu, hoặc bà muốn hiểu khác.' },
          { who: 'player', text: 'Anh đã không trả.' },
          { who: 'suspect', text: 'Ngày 18 tháng 11 thì bà ấy "chết". Một người chết thì không cần đòi nợ. Anh có biết bao nhiêu kẻ chủ nợ chết trong các đám cháy ở Hà Nội không?' },
          { who: 'narrator', text: 'Hắn nói câu đó rồi nhấc cốc nước lên, lần đầu tiên, và uống.' },
        ],
        grantsFlag: 'vinh-thua-xe',
      },
      {
        clueId: 'f07',
        lines: [
          { who: 'player', text: 'Người thứ năm trong bức ảnh là anh. Anh nói anh không quen ai ở đó.' },
          { who: 'suspect', text: 'Tôi đến để thuyết phục họ bán. Đứng chụp một cái ảnh thì có làm sao.' },
          { who: 'player', text: 'Anh nhớ ai đứng cạnh anh không?' },
          { who: 'suspect', text: '...' },
          { who: 'player', text: 'Cô bé đó tên gì?' },
          { who: 'suspect', text: 'Hạnh. Trần Thị Hạnh. Con bà Lụa.' },
          { who: 'narrator', text: 'Anh chưa từng đọc to tên cô bé nào trong hồ sơ. Hắn nhớ. Cả mười hai năm hắn nhớ.' },
        ],
        grantsFlag: 'vinh-han-hoi',
      },
      {
        clueId: 'f01',
        lines: [
          { who: 'player', text: '[Phát đoạn băng phục hồi] "Tao tưởng kho đó trống." — "Ông Vinh nói kho trống."' },
          { who: 'suspect', text: 'Nó nói đúng. Tôi nói kho trống.' },
          { who: 'player', text: 'Và anh biết có một chiếc giường trong đó, vì bốn ngày trước anh đã cho người vào dọn.' },
          { who: 'narrator', text: 'Luật sư đặt tay lên cánh tay hắn. Hắn gạt ra.' },
        ],
        grantsFlag: 'vinh-thua-lenh',
        grantsClue: 't_vinh_1',
      },
    ],
  },

  // ── BẢO ───────────────────────────────────────────────────
  {
    suspectId: 'bao',
    intro:
      'Bảo mời bạn trà rồi quên rót. Hắn nói liên tục về việc ban quản lý thiếu người, thiếu kinh phí, và "bà con ở đây phức tạp lắm". Chai nước của hắn đổ mồ hôi trên mặt bàn.',
    filler: [
      '"Cái này tôi phải hỏi lại tổ dân phố."',
      '"Ôi dào, khu tập thể cũ mà anh, cái gì cũng thiếu."',
      '"Tôi mà biết thì tôi đã báo công an rồi chứ."',
    ],
    fillerCold: [
      "\"Tôi ký giấy, tôi không ký tội.\"",
      "\"Mấy cái này phải hỏi cấp trên.\"",
      "\"Anh đang làm tôi thấy khó chịu đấy.\"",
    ],
    fillerWarm: [
      "\"Cái này thì tôi phải xem lại. Nhưng tôi kể trước đã.\"",
      "\"Tôi biết tôi sai. Tôi chỉ muốn nói đúng phần của tôi.\"",
      "\"Anh hiểu cho, tôi có hai đứa con đang đi học.\"",
    ],
    repeats: [
      '"Ái chà, cái này em vừa báo cáo rồi mà. Anh chịu khó ghi chép chứ."',
      '"Việc này nằm ngoài phạm vi quản lý của tôi rồi anh ạ."',
      '"Anh thông cảm, bà con ở đây phức tạp lắm, nói một lần là phải nói kỹ."',
    ],
    topics: [
      {
        id: 'b1', label: 'Toà nhà này ai giữ chìa khoá?',
        lines: [
          { who: 'suspect', text: 'Tôi giữ. Trong tủ. Một mình tôi biết chỗ. Với ông tổ trưởng dân phố, mà ông ấy ở quận khác, hai năm không qua.' },
          { who: 'player', text: 'Chắc chắn?' },
          { who: 'suspect', text: 'Chắc. Mà anh ơi, chìa khoá phòng 04 là của cháu Khải, tôi không giữ... à, tôi CÓ giữ một cái dự phòng. Nhưng đấy là quy định.' },
          { who: 'narrator', text: '"Chắc chắn" là từ duy nhất trong tiếng Việt mà người ta dùng khi họ đang không chắc.' },
        ],
      },
      {
        id: 'b2', label: 'Cửa phòng 04 có vấn đề gì?',
        lines: [
          { who: 'suspect', text: 'Không. Cửa tốt. Tôi vừa kiểm tra.' },
          { who: 'player', text: 'Khi nào?' },
          { who: 'suspect', text: 'Tháng trước. Tháng này. Gần đây.' },
        ],
        grantsFlag: 'bao-lo-cua',
      },
      {
        id: 'b3', label: 'Về cái hầm dưới nền nhà cũ',
        requires: { clueIds: ['y07', 'y06'] },
        lines: [
          { who: 'suspect', text: 'Hầm? Dưới nền cũ? Tôi không biết. Tháng Mười công nhân đào có chạm cái gì đấy, tôi bảo đổ thêm đất vào vì sợ sụt.' },
          { who: 'player', text: 'Vậy thì anh không biết, hay anh biết mà bảo đổ đất?' },
          { who: 'suspect', text: '... Tôi không biết.' },
        ],
      },
      {
        id: 'b4', label: 'Năm 2014',
        requires: { flags: ['bao-thua-ham'] },
        lines: [
          { who: 'suspect', text: 'Thôi. Tôi ký biên bản nghiệm thu phần ngầm tháng 3 năm 2014. Có ghi: "không san lấp hầm". Tôi ký. Tôi biết nó ở đâu.' },
          { who: 'suspect', text: 'Tháng 10 năm nay công nhân đào trúng, tôi bảo đổ đất. Tôi sợ. Không phải sợ cái hầm. Sợ là có người vào điều tra thì moi ra cái giấy tôi ký với Trường Sơn năm 2024.' },
          { who: 'player', text: 'Giấy gì?' },
          { who: 'suspect', text: 'Xác nhận "khu đất sạch, không có công trình ngầm". Năm mươi triệu. Tôi nói thật đấy, nói xong tôi chết rồi.' },
        ],
        grantsClue: 't_bao_1',
        grantsFlag: 'bao-thua-ham',
      },
      {
        id: 'b5', label: 'Ai ra lệnh lấp cái hầm?',
        requires: { flags: ['bao-chia-khoa'] },
        grantsClue: 't_bao_3', grantsFlag: 'bao-khai-truong-son',
        lines: [
          { who: 'suspect', text: 'Một người của Trường Sơn. Họ không để tên trên giấy. Họ chỉ nói: anh làm cho khu đất sạch.' },
          { who: 'player', text: 'Anh nhận bao nhiêu?' },
          { who: 'suspect', text: 'Năm mươi. Chuyển hai lần, mỗi lần hai lăm, ghi là tư vấn kỹ thuật.' },
          { who: 'suspect', text: 'Mà các anh phải hiểu: tôi ký biên bản 2014 trước khi có đồng nào. Cái hầm đó người ta lấp từ 2014. Tôi chỉ lấp lại lần thứ hai.' },
        ],
        branches: [
          {
            requires: { flags: ['bao-thua-ham'] },
            grantsFlag: 'bao-khai-hai-lan-lap',
            lines: [
              { who: 'suspect', text: 'Hai người lấp cái hầm đó. Người thứ nhất năm 2014, người thứ hai năm nay. Các anh tìm được một, là tìm được cả hai.' },
            ],
          },
        ],
      },
      {
        id: 'b6', label: 'Mười hai năm giữ một chữ ký',
        requires: { flags: ['bao-chia-khoa'] },
        lockedNote: 'Cần lời khai về chìa khoá dự phòng trước đã.',
        grantsFlag: 'bao-ke-luong-tam',
        lines: [
          { who: 'player', text: 'Biên bản nghiệm thu phần ngầm 2014 có chữ ký của ông. Ông biết cái hầm còn nguyên.' },
          { who: 'suspect', text: 'Tôi biết. Và tôi ký "đã lấp".' },
          { who: 'player', text: 'Vì sao?' },
          { who: 'suspect', text: 'Vì nhà thầu nói: mở nắp ra là phải xử lý, mà xử lý thì chậm tiến độ. Tôi ký cho xong. Ai cũng ký cho xong.' },
          { who: 'suspect', text: 'Rồi tháng 9 năm nay bà Mơ xin chìa dự phòng phòng 04. Bà nói dọn phòng cho cháu. Tôi đưa. Tôi còn dặn: nhớ ghi vào sổ.' },
          { who: 'player', text: 'Nhưng ông không ghi.' },
          { who: 'suspect', text: 'Tôi không ghi. Nếu tôi ghi, sáng 20/11 công an sẽ đọc được dòng đó và hỏi tôi một câu rất đơn giản: vì sao bà ấy cần chìa.' },
          { who: 'narrator', text: 'Ông già này đã giữ cả toà nhà bằng những dòng không ghi. Và đêm 17/11, một trong những dòng đó đã mở đúng cánh cửa.' },
        ],
      },
      {
        id: 'b7', label: 'Anh đã đọc tờ giấy đó chưa?',
        requires: { flags: ['bao-ke-luong-tam'] },
        lines: [
          { who: 'player', text: 'Biên bản nghiệm thu phần ngầm. Anh ký. Anh đã đọc chưa?' },
          { who: 'suspect', text: 'Đọc rồi. Đọc lướt.' },
          { who: 'player', text: 'Đọc lướt là đọc chỗ nào?' },
          { who: 'suspect', text: '... Chỗ có số tiền.' },
          { who: 'suspect', text: 'Anh ơi, anh phải hiểu cho em. Người ta đưa cho em tờ giấy có chỗ trống để ký, kèm một phong bì. Em ký. Em nghĩ: cái hầm thì liên quan gì đến em, em có đào đâu.' },
          { who: 'player', text: 'Rồi tháng 10 năm nay, công nhân đào trúng nắp hầm. Anh nói gì?' },
          { who: 'suspect', text: 'Em nói: đổ thêm đất.' },
          { who: 'suspect', text: 'Em nói câu đó trong điện thoại, giữa chợ, trước mặt mấy người bán rau. Em còn cười.' },
          { who: 'narrator', text: 'Anh ta cầm chai nước lên, không mở, rồi đặt xuống. Cái chai đã để lại một vòng nước trên mặt bàn.' },
        ],
      },
      {
        id: 'b8', label: 'Vì sao anh vẫn ở đây?',
        requires: { flags: ['bao-khai-truong-son'] },
        lines: [
          { who: 'player', text: 'Anh có thể đi. Anh biết chuyện này sẽ nổ. Vì sao anh vẫn ở đây, vẫn mở cổng mỗi sáng?' },
          { who: 'suspect', text: 'Đi đâu?' },
          { who: 'suspect', text: 'Em có cái phòng tầng một, miễn phí. Em có cái bàn, cái tủ hồ sơ, cái biển "Ban quản lý". Em ba mươi tám tuổi rồi, anh bảo em đi đâu?' },
          { who: 'player', text: 'Vì tiền.' },
          { who: 'suspect', text: 'Vì tiền. Nhưng cũng vì... anh biết cái cảm giác mở cổng cho người ta đi làm mỗi sáng không? Ai cũng chào em. Cả cái ngõ này chào em.' },
          { who: 'suspect', text: 'Em sợ nhất là một ngày không ai chào em nữa. Mà giờ thì sắp rồi.' },
          { who: 'narrator', text: 'Anh ta nhìn ra cửa sổ, nơi có thể thấy đúng cái cổng anh ta vẫn mở mỗi sáng.' },
        ],
      },
    ],
    presents: [
      {
        clueId: 'r06',
        lines: [
          { who: 'player', text: 'Then cửa phòng 04 là loại tự chốt, bị kẹt. Phiếu sửa chữa 214/2025 ngày 12/10, chữ ký nhận của anh, ô xử lý để trống.' },
          { who: 'suspect', text: '... Cái đó...' },
          { who: 'player', text: 'Nghĩa là căn phòng đó có thể khoá từ bên ngoài bằng chìa, đúng không? Cả toà nhà đọc tin "khoá trái từ bên trong" và không ai nghĩ tới chuyện đơn giản nhất.' },
          { who: 'suspect', text: 'Tôi nhận được phiếu. Tôi bảo cháu Khải "để sau". Anh muốn tôi làm gì? Một năm có sáu cái phiếu như thế.' },
          { who: 'narrator', text: 'Hắn ta vừa thú nhận chuyện nghiêm trọng nhất bằng giọng của người nói về một cái vòi nước rỉ.' },
        ],
        grantsFlag: 'bao-then-cua',
        grantsClue: 'f08',
        breakthrough: true,
      },
      {
        clueId: 't_cuc_1',
        lines: [
          { who: 'player', text: 'Bác Cúc trông xe khai: hai giờ sáng ngày 18, bác ấy thấy hai người đi qua sân về phía bãi xe. Một người cao đi không vững, một người thấp dìu đi.' },
          { who: 'suspect', text: 'Không thể. Đêm đó không ai vào khu này được. Cổng khoá, tôi giữ chìa...' },
          { who: 'narrator', text: 'Hắn dừng lại giữa câu.' },
          { who: 'suspect', text: '...' },
          { who: 'suspect', text: 'Tháng Chín tôi đi công tác Đà Nẵng bốn ngày. Tôi gửi bà Mơ giữ bốn chìa: phòng 02, phòng 04, phòng 05, và kho. Lúc về bà ấy trả ba. Bà bảo chìa P.04 để quên trong nhà, mai trả. Tôi quên luôn.' },
          { who: 'player', text: 'Anh nói "một mình tôi giữ chìa khoá dự phòng".' },
          { who: 'suspect', text: 'Tôi không nghĩ tới bà Mơ. Ai mà nghĩ tới bà Mơ. Bà ấy sáu mươi tư tuổi, bà ấy nấu canh cho con tôi khi nó ốm.' },
          { who: 'narrator', text: 'Và chính vì thế mà bà ta vẫn còn ở đây, bưng trà lên tầng bốn, mỗi tối, ba tháng liền, trước mặt tất cả mọi người.' },
        ],
        grantsFlag: 'bao-chia-khoa',
        grantsClue: 't_bao_2',
        breakthrough: true,
      },
      {
        clueId: 'm08',
        lines: [
          { who: 'player', text: 'Chìa khoá gắn nhãn P.04 treo trên móc cạnh cửa phòng 02. Đúng là chìa của anh.' },
          { who: 'suspect', text: 'Thì tôi vừa nói rồi đấy thôi. Anh còn muốn tôi nói gì nữa?' },
          { who: 'player', text: 'Tôi muốn anh nói xem, vì sao anh không hề nhớ ra chuyện đó trong ba ngày qua.' },
          { who: 'suspect', text: 'Vì tôi không muốn nhớ.' },
        ],
        grantsFlag: 'bao-chia-khoa',
      },
      {
        clueId: 'y07',
        lines: [
          { who: 'player', text: 'Tháng 10, công nhân đào trúng nắp bê tông. Biên bản thi công ghi: ban quản lý chỉ đạo đổ thêm đất, không quan tâm.' },
          { who: 'suspect', text: 'Tôi sợ sụt đất. Khu này nền cũ.' },
          { who: 'player', text: 'Anh có biết dưới đó có hầm không?' },
          { who: 'suspect', text: 'Tôi... khu tập thể cũ thì cái gì chẳng có.' },
        ],
        grantsFlag: 'bao-thua-ham',
      },
      {
        clueId: 'f08',
        lines: [
          { who: 'player', text: 'Biên bản nghiệm thu phần ngầm 2014, ký Lê Quốc Bảo: "không san lấp hầm".' },
          { who: 'suspect', text: 'Cái đó là thủ tục. Người ta in sẵn, tôi ký.' },
          { who: 'player', text: 'Vậy tại sao tháng 10 năm nay anh không ký "thủ tục" nữa mà chỉ đạo đổ đất?' },
          { who: 'suspect', text: '...' },
        ],
        grantsFlag: 'bao-thua-ham',
        grantsClue: 't_bao_1',
      },
      {
        clueId: 'r07',
        lines: [
          { who: 'player', text: '"Nếu tôi mất tích, đừng tìm trong phòng. Tìm dưới chân." Anh có đọc câu này trước khi nó mất tích không?' },
          { who: 'suspect', text: 'Không. Tôi không vào phòng ai bao giờ. Anh đừng có nói thế, nghe ghê lắm.' },
          { who: 'narrator', text: 'Hắn rót trà cho mình lần đầu tiên. Tay hắn run, nước tràn ra bàn.' },
        ],
      },
    ],
  },

  // ── BÁC CÚC ───────────────────────────────────────────────
  {
    suspectId: 'cuc',
    intro:
      'Bác Cúc ngồi trên chõng tre, bàn cờ tướng bày sẵn. Bác chỉ vào chiếc ghế đẩu bên cạnh, rồi nói: "Con ngồi. Mà con hỏi to lên, tai trái bác điếc từ hồi nhà máy."',
    filler: [
      '"Ơ, cái đó bác chịu."',
      '"Con nói to lên, bác điếc."',
      '"Bác già rồi, bác không dám nói bừa. Nói bừa là mang tiếng."',
    ],
    fillerCold: [
      "\"Ông già rồi. Ông không thấy gì cả.\"",
      "\"Hỏi hoài. Ông biết gì đâu.\"",
      "\"Ông chỉ trông xe thôi cháu ạ.\"",
    ],
    fillerWarm: [
      "\"Thôi được. Ông kể. Nhưng ông kể cho cháu, không phải cho giấy tờ.\"",
      "\"Cái này ông chưa nói với ai đấy.\"",
      "\"Cháu ngồi đây. Ông rót trà đã.\"",
    ],
    repeats: [
      '"Con hỏi lại rồi. Bác nói một lần rồi, bác già rồi, bác không nhớ hai lần."',
      '"Con ngồi chơi ván cờ không? Ngồi không thì bác không nói nữa đâu."',
      '"Bác đã kể cho cháu rồi. Mà cháu ghi nhớ giùm bác, đừng ghi sai."',
    ],
    topics: [
      {
        id: 'c1', label: 'Cháu Khải',
        lines: [
          { who: 'suspect', text: 'Nó tốt. Nó hay ra đây ngồi với bác. Bác kể chuyện cũ, nó nghe hết, không chán.' },
          { who: 'player', text: 'Cháu ấy hỏi bác chuyện gì?' },
          { who: 'suspect', text: 'Chuyện năm 2013. Chuyện cái nhà cháy. Bác kể bao nhiêu lần nó cũng ngồi nghe lại.' },
        ],
      },
      {
        id: 'c2', label: 'Đêm 17/11/2013',
        lines: [
          { who: 'suspect', text: 'Bác nghe tiếng nổ nhỏ. Rồi khói. Bác chạy ra. Bác thấy một thằng thanh niên bế con bé ra sân, đặt xuống, rồi đi.' },
          { who: 'player', text: 'Cháu có nhìn rõ mặt không?' },
          { who: 'suspect', text: 'Bác mù mắt trái. Bác chỉ nhìn thấy một bên. Nhưng bác nhớ cái áo sơ mi sẫm. Bác nhớ nó đứng ở đấy ba giây, nhìn con bé, rồi đi.' },
        ],
        grantsFlag: 'cuc-thay-keo',
      },
      {
        id: 'c3', label: 'Chuyện cái hầm',
        requires: { clueIds: ['y01'] },
        grantsClue: 't_cuc_1',
        lines: [
          { who: 'suspect', text: 'Cái hầm ấy à. Hồi đó bà Lụa hay xuống đó ngủ. Bị dọa đốt mấy đêm liền, bà sợ, bà kê cái giường xuống dưới. Bác bảo: dưới ấy ẩm, bà ơi. Bà nói: ẩm còn hơn cháy.' },
          { who: 'player', text: 'Cháu nghe nói tối 17/11 năm nay bác thấy hai người đi ra?' },
          { who: 'suspect', text: 'Hai giờ sáng. Bác ngồi đây. Một cái bóng cao đi trước, đi không vững. Một bà thấp đi sau, tay đặt lên vai, dìu. Bác tưởng vợ chồng nhà nào cãi nhau. Bác ngồi im, vì bác già rồi, bác không dám xen vào.' },
          { who: 'suspect', text: 'Mà bác nhớ tiếng dép. Sột soạt, sột soạt. Đều lắm. Như đếm nhịp.' },
          { who: 'narrator', text: 'Đây là chi tiết quan trọng nhất mà cả vụ án không ai để ý: người đi dìu phía sau không hề vội. Không có ai bị bắt cóc trong một cuộc đi bộ có nhịp.' },
        ],
        grantsFlag: 'cuc-thay-hai-nguoi',
      },
      {
        id: 'c4', label: 'Sáng 18/11 năm nay',
        requires: { flags: ['cuc-thay-hai-nguoi'] },
        grantsClue: 't_cuc_2',
        lines: [
          { who: 'player', text: 'Sáng hôm sau, bác có thấy ai ở bãi xe không?' },
          { who: 'suspect', text: '...' },
          { who: 'suspect', text: 'Bác không muốn nói. Bà ấy nấu canh cho bác mỗi lần trái gió.' },
          { who: 'player', text: 'Bác ạ.' },
          { who: 'suspect', text: 'Năm giờ sáng. Thằng Hiếu đi ra từ cửa sau dãy B. Dép dính đất đỏ, ống quần ướt. Bác hỏi đi đâu. Nó nói: cháu đi vệ sinh. Mà phòng nó có nhà vệ sinh.' },
          { who: 'suspect', text: 'Nó đứng đấy ba phút, nhìn cái nắp hầm. Rồi nó đi vào.' },
          { who: 'narrator', text: 'Bác Cúc nói xong, mở nắp hộp cờ, xếp quân. Bác không nhìn bạn nữa.' },
        ],
        grantsFlag: 'cuc-thay-hieu',
      },
      {
        id: 'c5', label: 'Bác có nhớ đêm 17/11/2013?',
        requires: { flags: ['cuc-thay-keo'] },
        grantsClue: 't_cuc_3', grantsFlag: 'cuc-thay-lua',
        lines: [
          { who: 'suspect', text: 'Đêm đấy nó cháy. Tôi đứng ở cổng, tôi thấy bà Lụa ở bậc cửa. Bà ấy không chạy vào. Bà ấy đứng như trời trồng.' },
          { who: 'player', text: 'Bà ấy có nói gì không?' },
          { who: 'suspect', text: 'Bà ấy nói: con tôi còn ở trong. Rồi bà ấy chạy. Không ai chạy theo bà ấy cả.' },
          { who: 'suspect', text: 'Hôm sau người ta hỏi tôi. Tôi nói tôi thấy một người đàn ông mặc áo mưa. Mà trong biên bản chỉ ghi ông Cúc.' },
          { who: 'player', text: 'Bác có đọc lại biên bản không?' },
          { who: 'suspect', text: 'Ông không biết chữ. Ông ký bằng ngón tay.' },
        ],
        branches: [
          {
            requires: { flags: ['mo-thu-nhan'] },
            grantsFlag: 'cuc-thuong-mo',
            lines: [
              { who: 'suspect', text: 'Bà ấy còn sống hả cháu? ... Vậy là mười hai năm nay bà ấy bưng trà cho ông uống ké.' },
              { who: 'narrator', text: 'Ông ấy cười. Rồi ông ấy quay mặt vào trong, và giữ nguyên như thế rất lâu.' },
            ],
          },
        ],
      },
      {
        id: 'c6', label: 'Bậc cửa đêm 17 tháng 11 năm 2013',
        requires: { flags: ['cuc-thay-lua'] },
        lockedNote: 'Cần bác ấy kể về đêm đám cháy trước đã.',
        grantsFlag: 'cuc-ke-bac-cua',
        lines: [
          { who: 'player', text: 'Bác ngồi ở bậc cửa. Đêm đó bác nhìn thấy gì nữa?' },
          { who: 'suspect', text: 'Tôi thấy chị Lụa đi ra từ cửa sau. Áo bà ba cháy một bên tay. Tôi gọi, chị không quay lại.' },
          { who: 'player', text: 'Bác có nói với ai không?' },
          { who: 'suspect', text: 'Tôi nói với công an. Họ ghi. Rồi họ bảo "không có ai tên Lê Thị Mơ trong danh sách cư dân". Tôi nói tên chị là Lụa, không phải Mơ. Họ bảo tôi nhớ nhầm.' },
          { who: 'suspect', text: 'Tôi nhớ nhầm suốt mười hai năm. Đến năm 2018 thì có người tên Lê Thị Mơ đến thuê phòng 02. Tôi nhìn một cái là biết. Nhưng tôi sợ. Nên tôi cũng gọi chị ấy là bà Mơ từ đó.' },
          { who: 'player', text: 'Sợ gì?' },
          { who: 'suspect', text: 'Sợ phải kể lại đêm đó lần nữa. Cái đêm mà tôi đứng nhìn một người cháy mà không dám mở cổng.' },
          { who: 'narrator', text: 'Bác ấy nói xong thì nhìn ra sân rất lâu. Chiếc ghế nhựa dưới chân bác vẫn kê đúng chỗ nó đã kê mười hai năm trước.' },
        ],
      },
      {
        id: 'c7', label: 'Bàn cờ một mình',
        requires: { flags: ['cuc-ke-bac-cua'] },
        lines: [
          { who: 'player', text: 'Bác chơi cờ một mình bao lâu rồi?' },
          { who: 'suspect', text: 'Từ năm vợ bác mất. Hai mươi năm.' },
          { who: 'player', text: 'Chơi một mình thì ai thắng?' },
          { who: 'suspect', text: 'Con hỏi hay đấy. Bác thắng. Nhưng bác cũng thua. Tuỳ bác đổi bên.' },
          { who: 'suspect', text: 'Con biết cái hay của cờ một mình không? Không ai giục. Không ai nhìn. Mà cũng không ai nhắc mình đi sai.' },
          { who: 'player', text: 'Giống chuyện bác im lặng mười hai năm.' },
          { who: 'suspect', text: '...' },
          { who: 'suspect', text: 'Con nói to lên. Tai trái bác điếc, mà câu đó bác nghe rõ.' },
          { who: 'narrator', text: 'Ông xếp một quân cờ về ô cũ, chậm rãi, rồi không đi nước nào nữa.' },
        ],
      },
      {
        id: 'c8', label: 'Điều bác chưa kể ai',
        requires: { flags: ['cuc-thay-hieu'] },
        lines: [
          { who: 'player', text: 'Bác thấy Hiếu sáng 18/11. Bác chưa kể với ai suốt ba ngày. Vì sao?' },
          { who: 'suspect', text: 'Bác định kể. Bác định kể ngay sáng hôm đó.' },
          { who: 'suspect', text: 'Rồi bà Mơ mang cho bác bát canh. Bà ấy ngồi đây, bà ấy nói: "Bác ạ, dạo này trong ngõ nhiều chuyện quá."' },
          { who: 'suspect', text: 'Bác nhìn bà ấy. Bác nghĩ: nếu bác nói ra, người ta sẽ hỏi bà ấy trước, vì bà ấy ở sát cái hầm nhất.' },
          { who: 'player', text: 'Bác đoán đúng.' },
          { who: 'suspect', text: 'Bác đoán đúng, mà bác đoán đúng vì lý do sai. Bác tưởng bác đang bảo vệ một bà già nấu canh. Hoá ra bác đang bảo vệ người đã giấu một người dưới đất.' },
          { who: 'suspect', text: 'Giờ con bảo bác phải sống thế nào? Bác bảy mươi hai rồi.' },
          { who: 'narrator', text: 'Ông đẩy hộp cờ về phía bạn. Không mời, không giải thích.' },
        ],
      },
    ],
    presents: [
      {
        clueId: 'y01',
        lines: [
          { who: 'suspect', text: 'Cái nắp ấy hả. Có từ đời Pháp. Mà cháu Khải, hồi tháng Mười một, nó ra đây hỏi bác đúng câu này: "Bác ơi, dưới nền nhà cũ có hầm không?"' },
          { who: 'player', text: 'Ai chỉ cho cháu ấy biết chỗ nắp hầm?' },
          { who: 'suspect', text: 'Bác chỉ. Chín tháng Mười một. Bác chỉ rồi bác về ngồi đây.' },
          { who: 'narrator', text: 'Chính ông lão này đã trao cho Khải cái chìa khoá của một cái hầm không ai biết. Và cũng chính ông lão này đã giữ im lặng về nó suốt một tháng sau đó.' },
        ],
        grantsFlag: 'cuc-chi-ham',
        grantsClue: 't_cuc_1',
        breakthrough: true,
      },
      {
        clueId: 't_cuc_2',
        lines: [
          { who: 'suspect', text: 'Con đừng nói với ai là bác nói. Bà Mơ nấu canh cho bác thật.' },
          { who: 'player', text: 'Bác ghi vào đâu à?' },
          { who: 'suspect', text: 'Bác ghi vào tờ giấy trong túi áo. Bác không đọc được chữ mình nữa, nhưng bác ghi. Phòng khi cần.' },
        ],
        grantsClue: 't_cuc_2',
        grantsFlag: 'cuc-thay-hieu',
      },
      {
        clueId: 'r04',
        lines: [
          { who: 'suspect', text: 'Ảnh này. Con thứ hai là con bé Hạnh. Bác trông xe cho nó từ hồi nó học cấp ba. Nó hay gửi xe rồi ngồi đây ăn quả.' },
          { who: 'player', text: 'Người thứ nhất?' },
          { who: 'suspect', text: 'Chị Lụa. Mẹ nó.' },
          { who: 'player', text: 'Bác có để ý người phụ nữ ở phòng 02 không?' },
          { who: 'suspect', text: '...' },
          { who: 'suspect', text: 'Con nói to lên. Bác điếc.' },
          { who: 'narrator', text: 'Ông lão nghe rõ. Ông lão chỉ đang chọn cách không nghe.' },
        ],
        grantsFlag: 'cuc-nghi-mo',
      },
      {
        clueId: 'y05',
        lines: [
          { who: 'suspect', text: 'Bó cúc ấy hả. Tháng Mười một nào cũng có. Bác biết là ai. Nhưng bác không nói, vì người ta không muốn ai biết. Thắp hương mà lén lút thì là người ta đang chịu đựng.' },
        ],
        grantsFlag: 'cuc-nghi-mo',
      },
    ],
  },
];

export const interrogationsBySuspect = Object.fromEntries(interrogations.map((i) => [i.suspectId, i]));
