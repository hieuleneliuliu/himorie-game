// ── Chân dung tâm lý ─────────────────────────────────────────
// Phần này KHÔNG chứa lời giải. Nó trả lời câu hỏi "vì sao người này
// nói dối" — để mỗi nhân vật có lý do riêng, không ai giống ai.

export interface Psyche {
  /** Nỗi sợ lớn nhất — thứ khiến họ phòng thủ */
  fear: string;
  /** Điều họ đang cố bảo vệ, kể cả khi phải nói dối */
  protects: string;
  /** Lựa chọn đạo đức khó khăn nhất họ từng phải làm */
  moralChoice: string;
  /** Điều họ nhớ SAI — không phải nói dối, mà là ký ức đã tự sửa */
  misremembers: string;
  /** Quan điểm riêng về đêm 17/11/2013 */
  view2013: string;
  /** Cách nói chuyện — dùng để giữ giọng riêng khi viết thoại */
  voice: string;
}

export const psyches: Record<string, Psyche> = {
  nguyet: {
    fear: 'Bị coi là đứa trẻ. Từ năm mười bốn tuổi cô đã phải tự lo cho mình, nên bất kỳ ai nói “để người lớn lo” đều làm cô nổi giận.',
    protects: 'Hình ảnh người anh trai sạch sẽ trong ký ức của mình — và hình ảnh của chính cô trong mắt anh ấy.',
    moralChoice: 'Năm 2022 cô biết anh trai nhận tiền để mở cổng sau. Cô chọn im lặng, vì nói ra là phải thừa nhận người nuôi mình đã bán một phần sự thật.',
    misremembers: 'Cô tin mình đến nhà thuốc lúc 21:00. Thực tế cô ở đó từ 20:30 — vì cô đã ở lại sau cuộc cãi nhau, không phải vì công việc.',
    view2013: 'Với cô, đêm đó chỉ có nghĩa một điều: sau đêm ấy anh trai có tiền đóng học, và cô không được phép hỏi tiền từ đâu.',
    voice: 'Nói nhanh, hay cắt lời, ghét câu hỏi vòng vo. Khi bị chạm đúng chỗ, cô chuyển sang nói về công việc — thuốc, liều, sổ sách.',
  },
  hieu: {
    fear: 'Rằng mười hai năm chờ đợi của mình là vô nghĩa — rằng người anh tin tưởng nhất đã lừa mình, hoặc tệ hơn, đã không cần mình.',
    protects: 'Mẹ anh, và thứ duy nhất anh còn giữ được từ Khải: một cuộn băng anh đã nghe mười một lần trước khi xoá.',
    moralChoice: 'Anh đã xoá cuộn băng để cứu mẹ mình khỏi một cuộc điều tra. Sau đó anh giữ bản sao cho riêng mình — tức là phản bội cả hai phía.',
    misremembers: 'Anh nhớ mình gọi cho Khải lúc 22:51 vì lo. Thực ra anh gọi vì đã đọc được một câu trong file mà anh không nên đọc.',
    view2013: 'Anh không coi đó là một vụ cháy. Anh coi đó là lần đầu tiên trong đời mình nhìn thấy giá của một căn nhà.',
    voice: 'Rất ít lời, im lặng đúng lúc, không bao giờ hỏi lại. Khi buộc phải kể, anh kể theo thứ tự thời gian như đang đọc biên bản.',
  },
  mo: {
    fear: 'Bị phát hiện không phải vì tội, mà vì đã sống dưới một cái tên khác suốt mười hai năm.',
    protects: 'Đứa cháu gái đã lớn lên trong một căn hầm. Bà đổi tên, đổi nghề, đổi quê khai, chỉ để đứa bé có một người thân hợp pháp.',
    moralChoice: 'Đêm 17/11/2013 bà đứng ở bậc cửa và chọn không chạy vào — vì con gái bà đã bảo bà đứng đó. Bà sống với lựa chọn ấy mười hai năm.',
    misremembers: 'Bà luôn nói mình “không nhớ gì về đêm đó”. Bà nhớ từng phút, nhưng kể ra thì phải kể cả chỗ bà không dám kể.',
    view2013: 'Bà gọi đó là “cái đêm nhà tôi cháy”, không bao giờ gọi là vụ án. Với bà, đó là chuyện gia đình.',
    voice: 'Nhẹ, chậm, hay rót trà trước khi trả lời, hay trả lời bằng câu hỏi khác. Không bao giờ nói hai câu về cùng một chuyện.',
  },
  vinh: {
    fear: 'Mất thứ mình đã xây — nhưng sâu hơn, sợ bị nhìn thấy mình của năm 2013: một người phải ký giấy để cứu công ty của bố.',
    protects: 'Công ty, nhân viên, và cái ý nghĩ rằng mình làm điều xấu vì một lý do lớn hơn bản thân.',
    moralChoice: 'Anh chọn lấp cái hầm thay vì báo cảnh sát, vì báo cảnh sát là tự khai mình đã trả tiền để mở cổng sau.',
    misremembers: 'Anh nhớ mình “không biết ai ở trong nhà”. Anh biết có một đứa trẻ — anh chọn không hỏi thêm.',
    view2013: 'Anh gọi đó là “sự cố giải phóng mặt bằng”. Chữ nghĩa là cách anh giữ khoảng cách với chính mình.',
    voice: 'Câu ngắn, không cao giọng, hay đan tay. Trả lời bằng số liệu và thủ tục khi bị hỏi về cảm xúc.',
  },
  bao: {
    fear: 'Mất chỗ làm — căn hộ tầng một miễn phí là toàn bộ tài sản của anh ta.',
    protects: 'Chỗ làm và căn hộ tầng một được ở miễn phí — toàn bộ tài sản của anh ta nằm trong hai thứ đó.',
    moralChoice: 'Anh ta ký giấy lấp hầm mà không đọc hết. Sau đó, mỗi năm anh ta tự nhủ mình chỉ là người ký.',
    misremembers: 'Anh ta nhớ sai ngày tháng theo hướng có lợi cho mình — luôn lùi lại vài ngày, không bao giờ tiến lên.',
    view2013: 'Anh ta không có mặt đêm đó, và chính vì thế mà anh ta sợ: người không có mặt lại là người duy nhất ký giấy.',
    voice: 'Nói nhiều để không ai hỏi sâu, hay đùn đẩy sang “tổ dân phố”, “cấp trên”, “bà con”. Cười trước khi trả lời.',
  },
  cuc: {
    fear: 'Rằng khi ông mất, không ai biết ông đã thấy gì — và câu chuyện sẽ do người khác kể.',
    protects: 'Cái ghế của ông ở cửa khu tập thể, và ý nghĩ rằng ba mươi mốt năm của mình không phải là vô nghĩa.',
    moralChoice: 'Ông thấy Hiếu đi ra từ cửa sau với dép dính đất đỏ, và im lặng — vì ông đã thấy quá nhiều chuyện và học được rằng nói ra thì mình là người gặp rắc rối.',
    misremembers: 'Ông nhớ rất tốt ngày tháng, nhưng nhớ sai người: ông luôn nhớ “thằng thanh niên bế con bé” là Khải, trong khi đó là người khác.',
    view2013: 'Ông gọi đó là “đêm tôi mù thêm một mắt” — mắt trái của ông hỏng năm đó, và ông dùng chuyện đó để không phải kể phần còn lại.',
    voice: 'Nói to vì tai kém, hay lái sang cờ tướng và thời tiết. Kể chuyện theo kiểu “bác nhớ là…” rồi tự sửa lại.',
  },
};
