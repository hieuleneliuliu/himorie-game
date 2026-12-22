// ═══════════════════════════════════════════════════════════════════
// Âm thanh HS-001 — engine nhiều lớp (Phase E3.1)
//
// Mỗi không gian KHÔNG còn là một file loop duy nhất mà là một bản phối:
//   mưa · thành phố xa · gió ngõ · nước nhỏ giọt · room tone · điện · côn trùng · nhạc
// Mỗi lớp là một stem .ogg riêng (sinh bằng tools/audio_gen.py), có gain, pan,
// thời điểm vào và thời gian fade riêng. Tất cả đi qua một reverb chung để các
// lớp "dính" vào cùng một không gian thay vì nghe như nhiều file bật song song.
//
// WebAudio ở đây chỉ làm: giải mã, gain, pan, crossfade, gửi reverb, giới hạn
// tần suất SFX, tắt theo tab ẩn. Không oscillator, không tiếng beep.
// Manifest + biên bản kiểm tra: docs/AM-THANH-HS001.md
// ═══════════════════════════════════════════════════════════════════

export type Zone = 'landing' | 'alley' | 'room04' | 'yard' | 'studio' | 'interview' | 'desk' | 'conclusion' | 'none';

export type StemKind = 'ambience' | 'music';

export interface Stem {
  id: string;
  file: string;
  kind: StemKind;
  /** Tên hiển thị trong phòng nghe */
  label: string;
  /** Lớp này tồn tại để làm gì */
  purpose: string;
  seconds: number;
  kb: number;
}

export const STEMS: Record<string, Stem> = {
  rain: {
    id: 'rain',
    file: '/audio/ambience/rain.ogg',
    kind: 'ambience',
    label: 'Mưa ngoài trời',
    purpose: 'hạt mưa trên nhiều bề mặt + nền hiss rộng, lớp chính của ngõ 17',
    seconds: 19.8,
    kb: 195,
  },
  'rain-muffled': {
    id: 'rain-muffled',
    file: '/audio/ambience/rain-muffled.ogg',
    kind: 'ambience',
    label: 'Mưa qua cửa kính',
    purpose: 'mưa bị giảm âm khi vào trong phòng 04 — mất treble, còn tiếng rào nặng',
    seconds: 19.0,
    kb: 224,
  },
  'city-far': {
    id: 'city-far',
    file: '/audio/ambience/city-far.ogg',
    kind: 'ambience',
    label: 'Thành phố xa',
    purpose: 'rumble đô thị, hai lượt xe đi qua, một tiếng còi máy ở rất xa',
    seconds: 23.1,
    kb: 283,
  },
  'alley-air': {
    id: 'alley-air',
    file: '/audio/ambience/alley-air.ogg',
    kind: 'ambience',
    label: 'Gió trong ngõ',
    purpose: 'không khí luồn qua ngõ hẹp, lên xuống chậm — tạo chiều sâu cho không gian',
    seconds: 19.6,
    kb: 223,
  },
  'water-drip': {
    id: 'water-drip',
    file: '/audio/ambience/water-drip.ogg',
    kind: 'ambience',
    label: 'Nước nhỏ giọt',
    purpose: 'giọt rơi thưa, cao độ khác nhau, có vang — chi tiết xuất hiện không đều',
    seconds: 24.0,
    kb: 306,
  },
  'room-tone': {
    id: 'room-tone',
    file: '/audio/ambience/room-tone.ogg',
    kind: 'ambience',
    label: 'Room tone phòng 04',
    purpose: 'áp lực không khí trong phòng kín, cộng hưởng tường rất nhẹ',
    seconds: 19.4,
    kb: 239,
  },
  'hum-electrical': {
    id: 'hum-electrical',
    file: '/audio/ambience/hum-electrical.ogg',
    kind: 'ambience',
    label: 'Điện 50 Hz',
    purpose: 'ù của lưới điện Việt Nam + hài, có nhấp nháy — chỉ dùng ở nơi có thiết bị điện',
    seconds: 19.6,
    kb: 227,
  },
  'yard-night': {
    id: 'yard-night',
    file: '/audio/ambience/yard-night.ogg',
    kind: 'ambience',
    label: 'Đêm ngoài sân',
    purpose: 'dế/dỉn ngắt quãng, nền không khí mở — bãi giữ xe 17A',
    seconds: 23.8,
    kb: 307,
  },
  vent: {
    id: 'vent',
    file: '/audio/ambience/vent.ogg',
    kind: 'ambience',
    label: 'Gió trong ống thông gió',
    purpose: 'phòng thẩm vấn: gió ống + tường dày, giữ khoảng lặng cho lời khai',
    seconds: 19.6,
    kb: 229,
  },
  'studio-tone': {
    id: 'studio-tone',
    file: '/audio/ambience/studio-tone.ogg',
    kind: 'ambience',
    label: 'Phòng thu tiêu âm',
    purpose: 'tone khô, hẹp, hơi "chết" + tiếng máy rất nhẹ — phòng thu Hạc Vàng',
    seconds: 19.6,
    kb: 239,
  },
  'theme-main': {
    id: 'theme-main',
    file: '/audio/music/theme-main.ogg',
    kind: 'music',
    label: 'Chủ đề chính · Ngõ 17',
    purpose: 'piano thưa, Rê thứ nghiêng ngũ cung, pad trầm — nhạc nguyên bản của HIMORIE',
    seconds: 46.0,
    kb: 691,
  },
  'theme-resolution': {
    id: 'theme-resolution',
    file: '/audio/music/theme-resolution.ogg',
    kind: 'music',
    label: 'Chủ đề kết · Hồ sơ khép lại',
    purpose: 'cùng chất liệu, ấm hơn, không fanfare — dùng ở màn kết luận',
    seconds: 34.0,
    kb: 515,
  },
};

export interface MixLayer {
  stem: keyof typeof STEMS;
  gain: number;
  /** −1..1 (WebAudio StereoPanner) */
  pan?: number;
  /** Thời điểm vào sau khi đổi không gian (ms) — để các lớp chồng lên nhau có thứ tự */
  delay?: number;
  /** Thời gian fade-in (ms) */
  fade?: number;
}

export interface ZoneMix {
  id: Zone;
  label: string;
  purpose: string;
  layers: MixLayer[];
  music?: MixLayer;
}

/** Bản phối từng không gian. Gain đã tính theo độ lớn RMS của từng stem. */
export const ZONE_MIX: Record<Exclude<Zone, 'none'>, ZoneMix> = {
  landing: {
    id: 'landing',
    label: 'Con ngõ 17 · nửa đêm',
    purpose: 'mưa + thành phố xa + gió ngõ + nước nhỏ giọt, chủ đề chính vào rất nhẹ',
    layers: [
      { stem: 'rain', gain: 0.73, pan: 0.05, delay: 0, fade: 2600 },
      { stem: 'city-far', gain: 0.36, pan: -0.15, delay: 700, fade: 3000 },
      { stem: 'alley-air', gain: 0.31, pan: 0.2, delay: 1200, fade: 3200 },
      { stem: 'water-drip', gain: 0.25, pan: -0.35, delay: 1800, fade: 2600 },
    ],
    music: { stem: 'theme-main', gain: 0.31, delay: 2600, fade: 4000 },
  },
  alley: {
    id: 'alley',
    label: 'Ngõ 17 · ngoài trời',
    purpose: 'không gian mở hơn landing: mưa nhẹ hơn, thành phố và nước trên mặt đường rõ hơn',
    layers: [
      { stem: 'rain', gain: 0.71, pan: 0, delay: 0, fade: 2400 },
      { stem: 'city-far', gain: 0.35, pan: -0.1, delay: 500, fade: 2600 },
      { stem: 'water-drip', gain: 0.3, pan: 0.3, delay: 900, fade: 2400 },
      { stem: 'yard-night', gain: 0.19, pan: -0.3, delay: 1400, fade: 2600 },
    ],
  },
  room04: {
    id: 'room04',
    label: 'Phòng 04 · bên trong',
    purpose: 'mưa đã bị cửa chặn lại, room tone kín, tiếng điện rất nhỏ — ngột ngạt',
    layers: [
      { stem: 'rain-muffled', gain: 0.76, pan: -0.1, delay: 0, fade: 2600 },
      { stem: 'room-tone', gain: 0.83, pan: 0, delay: 400, fade: 2800 },
      { stem: 'hum-electrical', gain: 0.28, pan: 0.25, delay: 1100, fade: 3200 },
    ],
  },
  yard: {
    id: 'yard',
    label: 'Bãi giữ xe 17A',
    purpose: 'sân sau rộng: mưa, côn trùng đêm, thành phố xa, nước đọng',
    layers: [
      { stem: 'rain', gain: 0.62, pan: 0.1, delay: 0, fade: 2400 },
      { stem: 'yard-night', gain: 0.55, pan: -0.2, delay: 600, fade: 2800 },
      { stem: 'city-far', gain: 0.3, pan: -0.35, delay: 1000, fade: 3000 },
      { stem: 'water-drip', gain: 0.19, pan: 0.35, delay: 1500, fade: 2400 },
    ],
  },
  studio: {
    id: 'studio',
    label: 'Phòng thu Hạc Vàng',
    purpose: 'phòng tiêu âm: tone khô và hẹp, chỉ còn tiếng máy và mưa rất xa',
    layers: [
      { stem: 'studio-tone', gain: 1.67, pan: 0, delay: 0, fade: 2600 },
      { stem: 'rain-muffled', gain: 0.51, pan: -0.2, delay: 900, fade: 3000 },
      { stem: 'hum-electrical', gain: 0.41, pan: 0.3, delay: 1400, fade: 3000 },
    ],
  },
  interview: {
    id: 'interview',
    label: 'Phòng thẩm vấn',
    purpose: 'yên tĩnh, tường dày; chỉ gió ống và room tone — để lời khai có sức nặng',
    layers: [
      { stem: 'vent', gain: 1.17, pan: 0.1, delay: 0, fade: 2600 },
      { stem: 'room-tone', gain: 0.96, pan: -0.1, delay: 600, fade: 2800 },
      { stem: 'hum-electrical', gain: 0.21, pan: 0, delay: 1200, fade: 3000 },
    ],
  },
  desk: {
    id: 'desk',
    label: 'Bàn điều tra · hồ sơ',
    purpose: 'phòng kín yên tĩnh, không mưa; tiếng thành phố chỉ còn một thoáng rất xa',
    layers: [
      { stem: 'room-tone', gain: 1.26, pan: 0, delay: 0, fade: 2600 },
      { stem: 'city-far', gain: 0.15, pan: -0.3, delay: 1200, fade: 3400 },
    ],
  },
  conclusion: {
    id: 'conclusion',
    label: 'Kết luận',
    purpose: 'room tone lặng + chủ đề kết (không fanfare, không chúc mừng kiểu arcade)',
    layers: [{ stem: 'room-tone', gain: 0.75, pan: 0, delay: 0, fade: 2800 }],
    music: { stem: 'theme-resolution', gain: 0.5, delay: 900, fade: 4000 },
  },
};

export type Cue =
  | 'paper'
  | 'paper-place'
  | 'folder'
  | 'pin'
  | 'thread'
  | 'link-ok'
  | 'collect'
  | 'clue'
  | 'contradiction'
  | 'deny'
  | 'stamp'
  | 'lock'
  | 'reveal'
  | 'cassette'
  | 'cassette-play'
  | 'object-place'
  | 'hover'
  | 'act';

const SFX: Record<Cue, { file: string; gain: number; minGap: number }> = {
  paper: { file: '/audio/sfx/paper-flip.ogg', gain: 0.5, minGap: 90 },
  'paper-place': { file: '/audio/sfx/paper-place.ogg', gain: 0.55, minGap: 120 },
  folder: { file: '/audio/sfx/folder-open.ogg', gain: 0.45, minGap: 200 },
  pin: { file: '/audio/sfx/pin.ogg', gain: 0.45, minGap: 60 },
  thread: { file: '/audio/sfx/link-ok.ogg', gain: 0.6, minGap: 250 },
  'link-ok': { file: '/audio/sfx/link-ok.ogg', gain: 0.6, minGap: 250 },
  collect: { file: '/audio/sfx/collect.ogg', gain: 0.75, minGap: 300 },
  clue: { file: '/audio/sfx/collect.ogg', gain: 0.75, minGap: 300 },
  contradiction: { file: '/audio/sfx/contradiction.ogg', gain: 0.7, minGap: 600 },
  deny: { file: '/audio/sfx/deny.ogg', gain: 0.55, minGap: 350 },
  stamp: { file: '/audio/sfx/stamp.ogg', gain: 0.65, minGap: 300 },
  lock: { file: '/audio/sfx/reveal.ogg', gain: 0.6, minGap: 300 },
  reveal: { file: '/audio/sfx/reveal.ogg', gain: 0.65, minGap: 300 },
  cassette: { file: '/audio/sfx/cassette-click.ogg', gain: 0.6, minGap: 400 },
  'cassette-play': { file: '/audio/sfx/cassette-play.ogg', gain: 0.7, minGap: 1200 },
  'object-place': { file: '/audio/sfx/object-place.ogg', gain: 0.5, minGap: 150 },
  hover: { file: '/audio/sfx/hover.ogg', gain: 0.16, minGap: 260 },
  act: { file: '/audio/sfx/folder-open.ogg', gain: 0.5, minGap: 400 },
};

/** Nhãn tiếng Việt cho từng hiệu ứng — dùng cho phòng nghe */
export const SFX_LABEL: Record<Cue, string> = {
  paper: 'giấy · lật trang',
  'paper-place': 'giấy · đặt xuống bàn',
  folder: 'bìa hồ sơ · mở',
  pin: 'ghim · cắm thẻ',
  thread: 'nối · thành công',
  'link-ok': 'nối · thành công',
  collect: 'thu thập vật chứng',
  clue: 'thu thập vật chứng',
  contradiction: 'phát hiện mâu thuẫn',
  deny: 'câu trả lời không đứng',
  stamp: 'đóng dấu hồ sơ',
  lock: 'mở khoá suy luận',
  reveal: 'hé lộ',
  cassette: 'cassette · bấm nút',
  'cassette-play': 'cassette · băng chạy',
  'object-place': 'đặt hiện vật',
  hover: 'chạm nhẹ',
  act: 'chuyển bước',
};

// ── trạng thái ─────────────────────────────────────────────────────
interface LiveLayer {
  src: AudioBufferSourceNode;
  gain: GainNode;
  zone: Zone;
}

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let ambBus: GainNode | null = null;
let musicBus: GainNode | null = null;
let sfxBus: GainNode | null = null;
let wetSend: GainNode | null = null;
let convolver: ConvolverNode | null = null;

let currentZone: Zone = 'none';
let layers: LiveLayer[] = [];
let musicLayer: LiveLayer | null = null;

let muted = false;
let masterLevel = 0.85;
let ambLevel = 0.7;
let musicLevel = 0.55;
let sfxLevel = 0.75;
let musicOn = true;
let ambienceOn = true;

/** Các bản xem trước trong phòng nghe (không được chồng lên nhau) */
let preview: { src: AudioBufferSourceNode; gain: GainNode } | null = null;

const buffers = new Map<string, Promise<AudioBuffer>>();
const lastPlayed: Record<string, number> = {};

function ac(): AudioContext {
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = muted ? 0 : masterLevel;
    master.connect(ctx.destination);

    // reverb chung: một phòng nhỏ, dùng để các lớp ambience "dính" vào một không gian
    convolver = ctx.createConvolver();
    wetSend = ctx.createGain();
    wetSend.gain.value = 0.22;
    wetSend.connect(convolver).connect(master);
    void load('/audio/ir/small-room.ogg')
      .then((b) => {
        if (convolver) convolver.buffer = b;
      })
      .catch(() => {
        /* không có IR thì vẫn chạy khô */
      });

    ambBus = ctx.createGain();
    ambBus.gain.value = ambienceOn ? ambLevel : 0;
    ambBus.connect(master);
    ambBus.connect(wetSend);

    musicBus = ctx.createGain();
    musicBus.gain.value = musicOn ? musicLevel : 0;
    musicBus.connect(master);
    musicBus.connect(wetSend);

    sfxBus = ctx.createGain();
    sfxBus.gain.value = sfxLevel;
    sfxBus.connect(master);
    sfxBus.connect(wetSend);
  }
  return ctx;
}

function load(url: string): Promise<AudioBuffer> {
  const c = ac();
  let p = buffers.get(url);
  if (!p) {
    p = fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error(`${r.status} ${url}`);
        return r.arrayBuffer();
      })
      .then((b) => c.decodeAudioData(b));
    buffers.set(url, p);
  }
  return p;
}

/** Gọi một lần sau thao tác đầu tiên của người chơi (không autoplay) */
let primed = false;
/**
 * Đánh thức âm thanh bằng chính thao tác đầu tiên của người chơi.
 * Trước thao tác đó, không tạo AudioContext và không tải một byte âm thanh nào —
 * đúng chính sách autoplay của Safari/Chrome, và không có tiếng nào phát trước.
 */
export function primeAudio() {
  if (primed) return;
  const kick = () => {
    if (primed) return;
    primed = true;
    ['pointerdown', 'keydown', 'touchstart'].forEach((e) => window.removeEventListener(e, kick));
    const c = ac();
    if (c.state === 'suspended') void c.resume();
    // nạp trước bốn tiếng dùng nhiều nhất để cú bấm đầu tiên không bị trễ
    ['paper-flip', 'pin', 'collect', 'link-ok'].forEach((f) => void load(`/audio/sfx/${f}.ogg`).catch(() => {}));
  };
  ['pointerdown', 'keydown', 'touchstart'].forEach((e) => window.addEventListener(e, kick, { passive: true }));
}

export function cue(name: Cue) {
  if (muted) return;
  const spec = SFX[name];
  if (!spec) return;
  const now = performance.now();
  if (now - (lastPlayed[name] ?? 0) < spec.minGap) return;
  lastPlayed[name] = now;
  try {
    const c = ac();
    if (c.state === 'suspended') void c.resume();
    void load(spec.file)
      .then((buf) => {
        if (!sfxBus || muted) return;
        const src = c.createBufferSource();
        src.buffer = buf;
        const g = c.createGain();
        g.gain.value = spec.gain;
        src.connect(g).connect(sfxBus);
        src.start();
      })
      .catch(() => {});
  } catch {
    /* âm thanh lỗi không được làm hỏng game */
  }
}

function stopLayer(l: LiveLayer, fadeSec = 1.8) {
  if (!ctx) return;
  try {
    const t = ctx.currentTime;
    l.gain.gain.cancelScheduledValues(t);
    l.gain.gain.setValueAtTime(Math.max(l.gain.gain.value, 0.0001), t);
    l.gain.gain.linearRampToValueAtTime(0, t + fadeSec);
    l.src.stop(t + fadeSec + 0.05);
  } catch {
    /* đã dừng */
  }
}

/**
 * Phát một bản phối không gian.
 * Lớp cũ fade ra trong 2 s trong khi lớp mới fade vào → không bao giờ có hai bản
 * phối đầy đủ chồng lên nhau lâu, và không có điểm cắt đột ngột.
 */
export async function playZone(zone: Zone) {
  if (zone === currentZone) return;
  currentZone = zone;
  stopPreview();
  retireCurrent(2.0);

  if (zone === 'none' || muted) return;
  const mix = ZONE_MIX[zone];
  if (!mix) return;

  try {
    const c = ac();
    if (c.state === 'suspended') void c.resume();
    if (!ambBus || !musicBus) return;

    const jobs: { layer: MixLayer; bus: GainNode; kind: StemKind }[] = mix.layers.map((l) => ({
      layer: l,
      bus: ambBus!,
      kind: 'ambience' as StemKind,
    }));
    if (mix.music) jobs.push({ layer: mix.music, bus: musicBus, kind: 'music' });

    for (const job of jobs) {
      const stem = STEMS[job.layer.stem];
      if (!stem) continue;
      const buf = await load(stem.file).catch(() => null);
      if (currentZone !== zone) return; // người chơi đã đổi không gian khi đang tải
      if (!buf || muted) continue;

      const src = c.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      const g = c.createGain();
      const pan = c.createStereoPanner();
      pan.pan.value = job.layer.pan ?? 0;
      g.gain.value = 0;
      src.connect(g).connect(pan).connect(job.bus);

      const at = c.currentTime + (job.layer.delay ?? 0) / 1000;
      const fade = Math.max(0.4, (job.layer.fade ?? 2200) / 1000);
      const span = Math.max(0.5, buf.duration - fade - 1);
      src.start(at, Math.random() * span); // vào ở điểm khác nhau mỗi lần → không nghe như loop
      g.gain.setValueAtTime(0.0001, at);
      g.gain.linearRampToValueAtTime(job.layer.gain, at + fade);

      const live: LiveLayer = { src, gain: g, zone };
      if (job.kind === 'music') musicLayer = live;
      else layers.push(live);
    }
  } catch {
    /* thiếu file thì im lặng, không crash */
  }
}

/** Dừng các lớp đang chạy (có fade) — dùng chung cho đổi không gian và tắt tiếng */
function retireCurrent(fadeSec = 1.8) {
  const dying = [...layers, ...(musicLayer ? [musicLayer] : [])];
  layers = [];
  musicLayer = null;
  dying.forEach((l) => stopLayer(l, fadeSec));
}

export function stopAmbience() {
  currentZone = 'none';
  retireCurrent(1.4);
}

export function stopAll() {
  currentZone = 'none';
  retireCurrent(1.0);
  stopPreview();
}

// ── phòng nghe: nghe riêng từng stem ───────────────────────────────
/**
 * Nghe riêng một lớp. Dừng mọi bản xem trước trước đó và tạm hạ ambience của game
 * để người nghe đánh giá đúng lớp đó.
 */
export async function previewStem(stemId: string) {
  const stem = STEMS[stemId];
  if (!stem) return;
  stopPreview();
  // nghe riêng nghĩa là chỉ còn lớp đó: dừng bản phối nền trước, không chồng hai bản
  currentZone = 'none';
  retireCurrent(1.2);
  const c = ac();
  if (c.state === 'suspended') void c.resume();
  if (!ambBus) return;
  try {
    const buf = await load(stem.file);
    const src = c.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const g = c.createGain();
    g.gain.value = 0;
    src.connect(g).connect(ambBus);
    src.start(c.currentTime, Math.random() * Math.max(0, buf.duration - 2));
    g.gain.linearRampToValueAtTime(stem.kind === 'music' ? 0.9 : 1.0, c.currentTime + 0.8);
    preview = { src, gain: g };
  } catch {
    /* im lặng */
  }
}

export function stopPreview() {
  if (!ctx || !preview) return;
  const { src, gain } = preview;
  preview = null;
  try {
    const t = ctx.currentTime;
    gain.gain.cancelScheduledValues(t);
    gain.gain.setValueAtTime(gain.gain.value, t);
    gain.gain.linearRampToValueAtTime(0, t + 0.5);
    src.stop(t + 0.55);
  } catch {
    /* đã dừng */
  }
}

export function isPreviewing(stemId?: string) {
  return !!preview && !stemId;
}

/** Bản phối đang chạy (để UI hiện đúng nút nào đang bật) */
export function activeZone() {
  return currentZone;
}

// ── mixer ─────────────────────────────────────────────────────────
/**
 * Đặt mức cho một bus trong 160 ms.
 *
 * Dùng ramp thủ công theo từng khung hình thay vì lịch automation của Web Audio:
 * khi hai lời gọi xảy ra trong cùng một nhịp (setMusic(0.5) rồi setMusicOn(false)),
 * Chrome giữ sự kiện đầu tiên và bus kẹt ở mức cũ — đã gặp thật khi kiểm thử.
 * Ghi trực tiếp giá trị thì lần gọi sau luôn thắng, và tai vẫn nghe như fade.
 */
const ramp = (node: GainNode | null, v: number) => {
  if (!ctx || !node) return;
  const from = node.gain.value;
  if (Math.abs(from - v) < 0.001) {
    node.gain.value = v;
    return;
  }
  const t0 = performance.now();
  const dur = 160;
  const step = () => {
    const k = Math.min(1, (performance.now() - t0) / dur);
    node.gain.value = from + (v - from) * k;
    if (k < 1) requestAnimationFrame(step);
  };
  step();
};

export function setMaster(v: number) {
  masterLevel = Math.max(0, Math.min(1, v));
  ramp(master, muted ? 0 : masterLevel);
}
export function setAmbience(v: number) {
  ambLevel = Math.max(0, Math.min(1, v));
  ramp(ambBus, ambienceOn ? ambLevel : 0);
}
export function setMusic(v: number) {
  musicLevel = Math.max(0, Math.min(1, v));
  ramp(musicBus, musicOn ? musicLevel : 0);
}
export function setSfx(v: number) {
  sfxLevel = Math.max(0, Math.min(1, v));
  ramp(sfxBus, sfxLevel);
}
export function setMusicOn(v: boolean) {
  musicOn = v;
  ramp(musicBus, v ? musicLevel : 0);
}
export function setAmbienceOn(v: boolean) {
  ambienceOn = v;
  ramp(ambBus, v ? ambLevel : 0);
}
export function setMuted(v: boolean) {
  muted = v;
  ramp(master, v ? 0 : masterLevel);
  if (v) stopAll();
}
export function audioState() {
  return { muted, musicOn, ambienceOn, masterLevel, musicLevel, ambLevel, sfxLevel, zone: currentZone };
}

/**
 * Đầu dò chỉ tồn tại ở chế độ dev: cho phép kiểm thử đọc trạng thái thật của
 * đồ thị âm thanh (gain các bus, số lớp đang chạy) thay vì đoán qua UI.
 */
if (import.meta.env.DEV && typeof window !== 'undefined') {
  (window as unknown as Record<string, unknown>).__audioProbe = () => ({
    ...audioState(),
    ctx: ctx?.state ?? 'none',
    ctxTime: ctx?.currentTime ?? null,
    musicEvents: musicBus ? (musicBus.gain as unknown as { __n?: number }) && undefined : undefined,
    masterGain: master?.gain.value ?? null,
    musicGain: musicBus?.gain.value ?? null,
    ambGain: ambBus?.gain.value ?? null,
    sfxGain: sfxBus?.gain.value ?? null,
    layers: layers.length + (musicLayer ? 1 : 0),
    layerStems: layers.map((l) => l.zone),
    preview: !!preview,
  });
}

/** Tab ẩn thì im — không phát nền vô hạn khi người chơi rời đi */
export function bindVisibility() {
  const onVis = () => {
    if (!ctx || !master) return;
    master.gain.linearRampToValueAtTime(document.hidden || muted ? 0 : masterLevel, ctx.currentTime + 0.3);
  };
  document.addEventListener('visibilitychange', onVis);
  return () => document.removeEventListener('visibilitychange', onVis);
}

// ── tương thích ───────────────────────────────────────────────────
export function startAmbience() {
  void playZone(currentZone === 'none' ? 'desk' : currentZone);
}
export function blip() {
  cue('hover');
}

/** Danh sách hiệu ứng để nghe thử — file thật, không tổng hợp tại chỗ */
export function sfxList() {
  const seen = new Set<string>();
  const out: { cue: Cue; file: string; label: string }[] = [];
  for (const [key, spec] of Object.entries(SFX) as [Cue, (typeof SFX)[Cue]][]) {
    if (seen.has(spec.file)) continue;
    seen.add(spec.file);
    out.push({ cue: key, file: spec.file, label: SFX_LABEL[key] ?? key });
  }
  return out;
}

/** Danh sách stem để phòng nghe liệt kê */
export function stemList(kind?: StemKind) {
  return Object.values(STEMS).filter((s) => !kind || s.kind === kind);
}

export function zoneList() {
  return Object.values(ZONE_MIX);
}
