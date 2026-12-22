// Ảnh hiện vật thật cho những vật chứng then chốt của HS-001.
// Ảnh do dự án tạo riêng (không stock, không tái sử dụng cho vật chứng khác).
// Bản gốc để chỉnh sửa: public/art/masters/*-master.jpg

export interface EvidencePhoto {
  src: string;
  /** Tỷ lệ khung hiển thị, đo từ chính file ảnh */
  ratio: 'square' | 'portrait';
  /** Ghi chú dưới ảnh — mô tả cách chụp, không phải dữ kiện mới của vụ án */
  caption: string;
  alt: string;
}

export const evidencePhotos: Record<string, EvidencePhoto> = {
  // ── Tám vật chứng then chốt (keyEvidence) — mỗi món một ảnh riêng ──
  m01: {
    src: '/art/evidence/m01.webp',
    ratio: 'square',
    caption: 'chụp trên nóc tủ gỗ · ba vỉ, vỉ gần nhất đã bấm sáu ô',
    alt: 'Ba vỉ thuốc ngủ bằng nhôm trên mặt tủ, vỉ gần nhất có sáu ô đã bị bấm thủng',
  },
  m06: {
    src: '/art/evidence/m06.webp',
    ratio: 'portrait',
    caption: 'ảnh 13×18 trong khung gỗ, treo cạnh bàn thờ · mặt người đã nhoè theo thời gian',
    alt: 'Khung ảnh cũ trên vách: hai mẹ con đứng trước cửa cuốn gỉ, bên cạnh là bát hương',
  },
  m08: {
    src: '/art/evidence/m08.webp',
    ratio: 'square',
    caption: 'chụp cận sau cánh cửa · bốn chìa, nhãn nhựa trơn',
    alt: 'Bốn chìa khoá treo trên móc sắt sau cánh cửa, mỗi chìa gắn một nhãn nhựa màu',
  },
  y08: {
    src: '/art/evidence/y08.webp',
    ratio: 'portrait',
    caption: 'chụp tại chỗ, đèn hành lang một bên · dây buộc quanh song sắt, chai dựng thành hàng',
    alt: 'Dây thừng buộc vào song sắt cửa thông gió, can nước và bảy vỏ chai rỗng xếp hàng',
  },
  f01: {
    src: '/art/evidence/f01.webp',
    ratio: 'square',
    caption: 'ảnh lab · vỏ băng đã mở, đoạn băng nối lại chỗ bị xoá',
    alt: 'Vỏ băng cassette mở đôi trên khay lab, hai cuộn băng và đoạn băng bị xoá đã nối',
  },
  r01: {
    src: '/art/evidence/r01.jpg',
    ratio: 'portrait',
    caption: 'chụp cận, đèn một bên · mặt số nứt, kim kẹt ở 23:17',
    alt: 'Đồng hồ dây cót treo tường, kim dừng ở 23:17',
  },
  r02: {
    src: '/art/evidence/r02.jpg',
    ratio: 'square',
    caption: 'chụp từ trên, khay thiếc · một tách còn hơi nước',
    alt: 'Hai tách trà men trắng trên khay thiếc, một tách còn ấm',
  },
  r03: {
    src: '/art/evidence/r03.jpg',
    ratio: 'square',
    caption: 'chụp cận trên vải đen · nhãn trắng trơn, thiếu một vít',
    alt: 'Cuộn băng cassette không nhãn, vỏ nhựa trong',
  },
  r04: {
    src: '/art/evidence/r04.jpg',
    ratio: 'square',
    caption: 'ảnh in cũ, mép ngả vàng · một góc bị rách',
    alt: 'Bức ảnh in năm người đứng trước tường Nhà 17A',
  },
  r06: {
    src: '/art/evidence/r06.jpg',
    ratio: 'portrait',
    caption: 'chụp từ phía trong phòng · then đã bật, chìa vẫn cắm ở phía ngoài',
    alt: 'Cửa gỗ với then sắt đã tự chốt và chùm chìa khoá',
  },
  s05: {
    src: '/art/evidence/s05.jpg',
    ratio: 'portrait',
    caption: 'chụp trên mặt bàn gỗ · sổ mở ở trang viết ngày 17/11/2013',
    alt: 'Sổ tay của Hiếu mở trên bàn, trang giấy ngả vàng, bút bi đặt bên cạnh',
  },
  y01: {
    src: '/art/evidence/y01.jpg',
    ratio: 'portrait',
    caption: 'chụp từ trên cao, đèn đường một bên · nắp bê tông xê dịch, có vết cạy',
    alt: 'Nắp hầm bê tông nứt, bị xê dịch trên nền gạch hoa ngoài sân',
  },
  r10: {
    src: '/art/evidence/r10.jpg',
    ratio: 'square',
    caption: 'chụp từ trên · bốn đầu thuốc, ba cùng loại, một khác hẳn',
    alt: 'Gạt tàn pha lê với bốn đầu thuốc lá',
  },
};
