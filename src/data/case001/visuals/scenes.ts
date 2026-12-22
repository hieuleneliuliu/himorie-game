// ═══════════════════════════════════════════════════════════════════
// Bản đồ hình ảnh hiện trường HS-001
//
// Ảnh toàn cảnh được tạo riêng cho vụ án (không stock). Hotspot đặt theo
// toạ độ chuẩn hoá 0–1 trên chính khung ảnh, nên đúng vị trí ở mọi bề rộng.
// Toạ độ dưới đây được canh bằng mắt trên ảnh thật, không phải theo dữ liệu
// SVG cũ; dữ liệu điều tra (id vật chứng, điều kiện mở) không đổi.
// ═══════════════════════════════════════════════════════════════════

export interface Plate {
  /** Ảnh lớn (1600px) và bản nhẹ cho mobile/danh sách */
  src: string;
  small: string;
  /** Nhãn kỹ thuật in ở góc khung, ví dụ "P.04 · TẦNG 4" */
  stamp: string;
  /** Hướng nhìn, dùng cho chú thích dưới khung */
  angle: string;
  /** Toạ độ hotspot: id hotspot (trùng id vật chứng) → [x, y] 0..1 */
  spots: Record<string, [number, number]>;
}

export const plates: Record<string, Plate> = {
  phong04: {
    src: '/art/scenes/phong04.jpg',
    small: '/art/scenes/phong04-sm.jpg',
    stamp: 'P.04 · TẦNG 4 · KHU B',
    angle: 'nhìn từ ngưỡng cửa, ngang tầm mắt · 09:20 ngày 20/11/2025',
    spots: {
      r01: [0.205, 0.215], // đồng hồ treo tường
      r02: [0.216, 0.815], // khay trà trên bàn
      r03: [0.185, 0.455], // dàn cassette trên kệ
      r04: [0.238, 0.362], // ảnh trên tường cạnh tờ lịch
      r05: [0.478, 0.435], // cửa sổ có chuồng cọp
      r06: [0.048, 0.795], // cửa gỗ + tay nắm
      r07: [0.300, 0.745], // vết bụi hình laptop trên mặt bàn
      r08: [0.200, 0.525], // kệ dưới dàn cassette
      r09: [0.655, 0.925], // nền cạnh giường
      r10: [0.345, 0.790], // mép bàn bên phải
      r11: [0.585, 0.800], // hộp các-tông dưới gầm giường
      r12: [0.350, 0.550], // tủ quần áo
    },
  },
  baixe: {
    src: '/art/scenes/baixe.jpg',
    small: '/art/scenes/baixe-sm.jpg',
    stamp: 'SÂN SAU · NỀN 17A CŨ',
    angle: 'nhìn từ cổng hông, ngang thắt lưng · 07:05 ngày 20/11/2025',
    spots: {
      y01: [0.330, 0.830], // nắp hầm bê tông
      y02: [0.300, 0.640], // lối cỏ giẫm nát
      y03: [0.150, 0.530], // xe đẩy tay
      y04: [0.775, 0.700], // thùng rác có áo khoác
      y05: [0.720, 0.520], // hoa cúc và chân hương
      y06: [0.700, 0.300], // phiến đá trên tường
      y07: [0.845, 0.420], // ống nước
      y08: [0.710, 0.780], // dây thừng và can nước
      y09: [0.400, 0.720], // dép dính bùn trên nền
      y10: [0.100, 0.165], // camera tiệm vàng đối diện
    },
  },
  studio: {
    src: '/art/scenes/studio.jpg',
    small: '/art/scenes/studio-sm.jpg',
    stamp: 'PHÒNG THU HẠC VÀNG · P.201',
    angle: 'nhìn từ cửa, ngang tầm bàn trộn âm · 10:40 ngày 20/11/2025',
    spots: {
      s01: [0.355, 0.550], // bàn trộn âm
      s02: [0.100, 0.210], // kệ băng
      s03: [0.215, 0.765], // xấp giấy trên bàn trái
      s04: [0.330, 0.735], // tờ rời cạnh điện thoại
      s05: [0.420, 0.690], // vỏ băng trên mặt bàn
      s06: [0.790, 0.800], // hộp đồ nghề
      s07: [0.265, 0.745], // điện thoại thứ hai
      s08: [0.145, 0.665], // máy xoá băng
      s09: [0.545, 0.545], // thiết bị phát băng
    },
  },
  nhamo: {
    src: '/art/scenes/nhamo.jpg',
    small: '/art/scenes/nhamo-sm.jpg',
    stamp: 'PHÒNG 02 · NHÀ BÀ MƠ',
    angle: 'nhìn từ hành lang, ngang tầm ngực · 11:15 ngày 20/11/2025',
    spots: {
      m01: [0.375, 0.420], // bàn thờ nhỏ, nến và bát hương
      m02: [0.350, 0.715], // giường và chăn gấp
      m03: [0.830, 0.350], // cửa sổ chớp xanh
      m04: [0.680, 0.620], // radio cassette trên ghế đẩu
      m05: [0.820, 0.830], // hòm gỗ
      m06: [0.610, 0.360], // tờ lịch treo tường
      m07: [0.470, 0.880], // phích nước và cốc sứ
      m08: [0.065, 0.550], // cửa ra hành lang
    },
  },
};

/**
 * Góc nhìn cận cảnh (Phase E3.2).
 *
 * Không phải ảnh crop từ toàn cảnh: mỗi góc là một lần dựng máy riêng cho một khu
 * vực có thật trong dữ liệu vụ án, và chỉ mang những hotspot thật sự nhìn thấy
 * trong khung đó. Toạ độ cũng chuẩn hoá 0–1 trên chính ảnh của góc.
 */
export interface SceneAngle {
  id: string;
  /** Nhãn ngắn trên thanh chọn góc */
  label: string;
  /** Ảnh đầy đủ và bản nhẹ */
  src: string;
  small: string;
  /** Chú thích dưới khung: hướng máy */
  note: string;
  /** Hotspot nhìn thấy trong khung này → toạ độ 0–1 */
  spots: Record<string, [number, number]>;
}

export const angles: Record<string, SceneAngle[]> = {
  phong04: [
    {
      id: 'tea',
      label: 'Bàn trà',
      src: '/art/scenes/room04-tea.jpg',
      small: '/art/scenes/room04-tea-sm.jpg',
      note: 'góc bàn trà, ngang tầm ngồi · đèn trần 60W',
      spots: {
        r02: [0.5, 0.578], // khay thiếc với hai tách
        r10: [0.454, 0.677], // gạt tàn trên mặt bàn
        r05: [0.2, 0.3], // cửa sổ chuồng cọp phía trên
      },
    },
    {
      id: 'tape',
      label: 'Góc cassette',
      src: '/art/scenes/room04-tape.jpg',
      small: '/art/scenes/room04-tape-sm.jpg',
      note: 'đối diện tủ gỗ, ngang tầm máy · đèn bàn bên trái',
      spots: {
        r03: [0.45, 0.5], // đầu cassette hai chiều trên mặt tủ
      },
    },
    {
      id: 'wall',
      label: 'Tường ảnh',
      src: '/art/scenes/room04-wall.jpg',
      small: '/art/scenes/room04-wall-sm.jpg',
      note: 'tường phía đông, ngược sáng từ bóng đèn',
      spots: {
        r04: [0.278, 0.284], // ảnh năm người ghim trên tường
        r08: [0.295, 0.69], // kệ sách và hồ sơ
      },
    },
    {
      id: 'door',
      label: 'Cửa & ổ khoá',
      src: '/art/scenes/room04-door.jpg',
      small: '/art/scenes/room04-door-sm.jpg',
      note: 'nhìn thẳng vào cửa từ trong phòng',
      spots: {
        r06: [0.505, 0.235], // ổ khoá bi, then ngang, chùm chìa
      },
    },
    {
      id: 'bed',
      label: 'Giường & tủ',
      src: '/art/scenes/room04-bed.jpg',
      small: '/art/scenes/room04-bed-sm.jpg',
      note: 'góc ngủ, nhìn từ phía cửa sổ',
      spots: {
        r11: [0.365, 0.875], // hộp các-tông dưới gầm giường
        r12: [0.72, 0.45], // tủ quần áo mở hé
      },
    },
  ],
  baixe: [
    {
      id: 'corner',
      label: 'Góc tường & bàn thờ',
      src: '/art/scenes/baixe-corner.webp',
      small: '/art/scenes/baixe-corner-sm.webp',
      note: 'góc tường phía đông bãi, dưới bóng đèn hành lang · 21:40',
      spots: {
        y05: [0.452, 0.578], // hoa cúc và bát hương trên bệ gạch
        y06: [0.437, 0.44], // phiến đá khắc chữ gắn vào tường
        y04: [0.197, 0.845], // thùng rác sau dãy B
        y08: [0.365, 0.87], // dây thừng và can nước dưới chân tường
      },
    },
  ],
  studio: [
    {
      id: 'desk',
      label: 'Bàn thu',
      src: '/art/scenes/studio-desk.jpg',
      small: '/art/scenes/studio-desk-sm.jpg',
      note: 'bàn trộn âm, nhìn từ ghế ngồi',
      spots: {
        s01: [0.625, 0.6], // bàn trộn âm
        s08: [0.8, 0.72], // máy xoá băng từ
      },
    },
  ],
  nhamo: [
    {
      id: 'altar',
      label: 'Bàn thờ',
      src: '/art/scenes/nhamo-altar.jpg',
      small: '/art/scenes/nhamo-altar-sm.jpg',
      note: 'góc bàn thờ, đèn bàn phía sau',
      spots: {
        m02: [0.355, 0.55], // bàn thờ, bát hương và ảnh
      },
    },
  ],
};

/** Danh sách góc của một hiện trường (toàn cảnh luôn đứng đầu) */
export function anglesOf(sceneId: string): SceneAngle[] {
  return angles[sceneId] ?? [];
}

/** Toạ độ hotspot: ưu tiên góc đang mở, rồi toàn cảnh, cuối cùng là toạ độ dữ liệu (0–100). */
export function spotOf(
  sceneId: string,
  clueId: string,
  fallbackX: number,
  fallbackY: number,
  angleId = 'wide',
): [number, number] {
  if (angleId !== 'wide') {
    const a = angles[sceneId]?.find((x) => x.id === angleId);
    const p = a?.spots[clueId];
    if (p) return p;
  }
  const p = plates[sceneId]?.spots[clueId];
  if (p) return p;
  return [fallbackX / 100, fallbackY / 100];
}

/** Hotspot có nhìn thấy trong góc này không (toàn cảnh: tất cả) */
export function visibleIn(angleId: string, sceneId: string, clueId: string) {
  if (angleId === 'wide') return true;
  const a = angles[sceneId]?.find((x) => x.id === angleId);
  return !!a?.spots[clueId];
}
