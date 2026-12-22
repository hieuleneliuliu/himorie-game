import React from 'react';

// ═══════════════════════════════════════════════════════════════
// BẢN VẼ HIỆN TRƯỜNG — phong cách ký hoạ điều tra
// viewBox 1000×700, toạ độ hotspot tính theo %
// ═══════════════════════════════════════════════════════════════

const INK = '#cdc6b6';
const BRASS = '#b08d57';
const DIM = '#6b6f79';

function Grid() {
  return (
    <g opacity="0.22" stroke={DIM} strokeWidth="0.8">
      {Array.from({ length: 20 }).map((_, i) => (
        <line key={`v${i}`} x1={i * 50} y1="0" x2={i * 50} y2="700" />
      ))}
      {Array.from({ length: 14 }).map((_, i) => (
        <line key={`h${i}`} x1="0" y1={i * 50} x2="1000" y2={i * 50} />
      ))}
    </g>
  );
}

function Wall({ d }: { d: string }) {
  return <path d={d} fill="none" stroke={INK} strokeWidth="5" strokeLinecap="square" opacity="0.85" />;
}

function Label({ x, y, children, rot, opacity }: { x: number; y: number; children: string; rot?: number; opacity?: number }) {
  return (
    <text
      x={x} y={y} fill={DIM} fontSize="13" fontFamily="ui-monospace, monospace" letterSpacing="2" opacity={opacity}
      transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}
    >
      {children}
    </text>
  );
}

// ── PHÒNG 04 ─────────────────────────────────────────────────
function RoomArt() {
  return (
    <>
      <rect width="1000" height="700" fill="#15161a" />
      <Grid />
      {/* walls */}
      <Wall d="M80 60 H840" />
      <Wall d="M80 60 V640" />
      <Wall d="M80 640 H900" />
      <Wall d="M900 640 V520" />
      <Wall d="M900 470 V60" />
      {/* door gap */}
      <path d="M900 470 A50 50 0 0 0 850 520" fill="none" stroke={INK} strokeWidth="2" strokeDasharray="6 6" opacity="0.7" />
      <Label x={880} y={500}>CỬA</Label>
      {/* window */}
      <g stroke={INK} strokeWidth="3" fill="none" opacity="0.75">
        <rect x="836" y="180" width="60" height="160" />
        <line x1="836" y1="220" x2="896" y2="220" />
        <line x1="836" y1="260" x2="896" y2="260" />
        <line x1="836" y1="300" x2="896" y2="300" />
      </g>
      {/* chuồng cọp */}
      <g stroke={BRASS} strokeWidth="1.2" opacity="0.5">
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={i} x1={906} y1={176 + i * 21} x2={946} y2={176 + i * 21} />
        ))}
        <rect x="906" y="176" width="40" height="168" fill="none" />
      </g>
      {/* bed */}
      <g stroke={INK} strokeWidth="2.5" fill="none" opacity="0.7">
        <rect x="560" y="90" width="200" height="150" />
        <rect x="576" y="106" width="168" height="46" />
        <line x1="576" y1="166" x2="744" y2="166" />
      </g>
      <Label x={566} y={82}>GIƯỜNG</Label>
      {/* desk */}
      <g stroke={INK} strokeWidth="2.5" fill="none" opacity="0.75">
        <rect x="470" y="470" width="200" height="90" />
        <rect x="470" y="470" width="60" height="90" />
        <circle cx="620" cy="520" r="10" />
      </g>
      <Label x={474} y={462}>BÀN LÀM VIỆC</Label>
      {/* chair */}
      <circle cx="560" cy="410" r="26" fill="none" stroke={DIM} strokeWidth="2" strokeDasharray="5 5" />
      {/* shelf */}
      <g stroke={INK} strokeWidth="2.5" fill="none" opacity="0.7">
        <rect x="150" y="500" width="150" height="34" />
        <rect x="150" y="548" width="150" height="34" />
        <rect x="150" y="596" width="150" height="34" />
      </g>
      <Label x={154} y={492}>KỆ SÁCH</Label>
      {/* wardrobe */}
      <g stroke={INK} strokeWidth="2.5" fill="none" opacity="0.7">
        <rect x="90" y="330" width="100" height="180" />
        <line x1="140" y1="330" x2="140" y2="510" />
      </g>
      <Label x={90} y={322}>TỦ ÁO</Label>
      {/* trash */}
      <circle cx="720" cy="612" r="28" fill="none" stroke={DIM} strokeWidth="2.5" opacity="0.8" />
      <path d="M706 600l28 26M734 600l-28 26" stroke={DIM} strokeWidth="1.6" opacity="0.7" />
      {/* ashtray */}
      <circle cx="400" cy="462" r="17" fill="none" stroke={INK} strokeWidth="2" opacity="0.6" />
      {/* clock */}
      <g transform="translate(460,238)">
        <circle r="30" fill="none" stroke={INK} strokeWidth="2.5" />
        <circle r="3" fill={BRASS} />
        <line x1="0" y1="0" x2="-13" y2="-10" stroke={BRASS} strokeWidth="2.4" />
        <line x1="0" y1="0" x2="4" y2="-20" stroke={BRASS} strokeWidth="2.4" />
        <path d="M-28 20h56" stroke={DIM} strokeWidth="1" />
      </g>
      <Label x={500} y={242}>ĐỒNG HỒ</Label>
      {/* cassette player */}
      <g stroke={INK} strokeWidth="2.2" fill="none" opacity="0.75">
        <rect x="560" y="352" width="120" height="70" rx="4" />
        <circle cx="596" cy="387" r="14" />
        <circle cx="644" cy="387" r="14" />
        <path d="M582 410h76" stroke={BRASS} strokeWidth="2" />
      </g>
      <Label x={566} y={346}>ĐẦU CASSETTE</Label>
      {/* photo on wall */}
      <g transform="translate(170,240)">
        <rect x="-24" y="-32" width="48" height="64" fill="none" stroke={INK} strokeWidth="2" transform="rotate(-3)" />
        <rect x="-17" y="-25" width="34" height="42" fill={DIM} opacity="0.25" transform="rotate(-3)" />
        <circle cx="0" cy="-6" r="6" fill="none" stroke={BRASS} strokeWidth="1.4" />
      </g>
      <Label x={120} y={200}>ẢNH</Label>
      {/* tea cups */}
      <g transform="translate(300,405)">
        <path d="M-14 0h28v14a14 14 0 0 1-28 0Z" fill="none" stroke={INK} strokeWidth="2" />
        <path d="M14 4h7a5 5 0 0 1 0 10h-7" fill="none" stroke={INK} strokeWidth="2" />
        <path d="M-10 -8q4 -8 0 -14M2 -8q4 -8 0 -14" stroke={BRASS} strokeWidth="1.2" opacity="0.7" fill="none" />
        <path d="M22 22h-48" stroke={DIM} strokeWidth="1" />
      </g>
      <g transform="translate(330,440)" opacity="0.55">
        <path d="M-10 0h20v10a10 10 0 0 1-20 0Z" fill="none" stroke={INK} strokeWidth="2" />
      </g>
      <Label x={244} y={398}>TRÀ</Label>
      {/* ruler + scale */}
      <g opacity="0.5">
        <line x1="80" y1="670" x2="400" y2="670" stroke={DIM} strokeWidth="1.5" />
        {Array.from({ length: 9 }).map((_, i) => (
          <line key={i} x1={80 + i * 40} y1="665" x2={80 + i * 40} y2="675" stroke={DIM} strokeWidth="1.2" />
        ))}
        <Label x={410} y={675}>0 — 5m</Label>
      </g>
      <Label x={60} y={40}>BẢN VẼ HIỆN TRƯỜNG — PHÒNG 04 / KHU B / TẦNG 4</Label>
    </>
  );
}

// ── BÃI TRÔNG XE ─────────────────────────────────────────────
function YardArt() {
  return (
    <>
      <rect width="1000" height="700" fill="#14150f" />
      <Grid />
      {/* khu tập thể block */}
      <rect x="60" y="60" width="200" height="600" fill="none" stroke={INK} strokeWidth="4" opacity="0.7" />
      <Label x={70} y={50} rot={0}>DÃY B</Label>
      {Array.from({ length: 5 }).map((_, i) => (
        <g key={i}>
          <rect x="80" y={90 + i * 110} width="160" height="80" fill="none" stroke={DIM} strokeWidth="1.6" />
          <Label x={86} y={88 + i * 110}>{`P.${i + 1}`}</Label>
        </g>
      ))}
      {/* cửa sau */}
      <path d="M260 470h40" stroke={BRASS} strokeWidth="6" />
      <Label x={262} y={508}>CỬA SAU</Label>
      {/* nền nhà cũ dashed */}
      <rect x="330" y="120" width="560" height="480" fill="none" stroke={BRASS} strokeWidth="2" strokeDasharray="14 10" opacity="0.45" />
      <Label x={338} y={112}>PHẠM VI NHÀ 17A CŨ (PHÁ DỠ 2014)</Label>
      {/* hatch */}
      <g transform="translate(540,434)">
        <rect x="-42" y="-42" width="84" height="84" fill="#1e1d18" stroke={INK} strokeWidth="3" />
        <rect x="-42" y="-42" width="84" height="84" fill="none" stroke={BRASS} strokeWidth="1.4" strokeDasharray="8 6" transform="rotate(6)" opacity="0.8" />
        <path d="M-20 -20l40 40M20 -20l-40 40" stroke={DIM} strokeWidth="1.2" />
      </g>
      <Label x={500} y={382}>NẮP HẦM 60×60</Label>
      {/* trench */}
      <path d="M330 210 L700 210" stroke={DIM} strokeWidth="16" opacity="0.35" />
      <path d="M330 210 L700 210" stroke={BRASS} strokeWidth="1.6" strokeDasharray="10 8" opacity="0.8" />
      <Label x={560} y={200} rot={-1}>RÃNH ỐNG NƯỚC (10/2025)</Label>
      {/* cart */}
      <g transform="translate(200,406)" opacity="0.9">
        <rect x="-30" y="-20" width="60" height="34" fill="none" stroke={INK} strokeWidth="2.4" />
        <line x1="-30" y1="14" x2="-30" y2="34" stroke={INK} strokeWidth="2.4" />
        <circle cx="-24" cy="40" r="9" fill="none" stroke={INK} strokeWidth="2.2" />
        <circle cx="20" cy="40" r="9" fill="none" stroke={INK} strokeWidth="2.2" />
        <path d="M-26 30 q6 6 12 0" stroke={BRASS} strokeWidth="2" fill="none" />
      </g>
      <Label x={162} y={370}>XE ĐẨY</Label>
      {/* path of flattened grass */}
      <path d="M270 540 Q400 500 470 470" fill="none" stroke="#5d7a5a" strokeWidth="26" opacity="0.28" strokeLinecap="round" />
      <path d="M270 540 Q400 500 470 470" fill="none" stroke="#7fa07a" strokeWidth="1.4" strokeDasharray="4 6" opacity="0.7" />
      <Label x={276} y={572}>LỐI CỎ GIẪM</Label>
      {/* flowers */}
      <g transform="translate(660,322)">
        <path d="M0 20 q-6 -14 0 -22" stroke={BRASS} strokeWidth="1.6" fill="none" />
        <circle cx="0" cy="-6" r="5" fill="none" stroke={BRASS} strokeWidth="1.6" />
        <circle cx="-8" cy="-2" r="4" fill="none" stroke={BRASS} strokeWidth="1.4" />
        <circle cx="8" cy="-2" r="4" fill="none" stroke={BRASS} strokeWidth="1.4" />
        <line x1="-14" y1="22" x2="-6" y2="22" stroke={DIM} strokeWidth="1.4" />
        <line x1="0" y1="22" x2="8" y2="22" stroke={DIM} strokeWidth="1.4" />
      </g>
      <Label x={628} y={356}>HOA & HƯƠNG</Label>
      {/* plaque */}
      <g transform="translate(860,406)">
        <rect x="-30" y="-20" width="60" height="40" fill="none" stroke={INK} strokeWidth="2.4" transform="rotate(-8)" />
        <text x="0" y="6" fill={BRASS} fontSize="16" textAnchor="middle" fontFamily="monospace" transform="rotate(-8)">17A</text>
      </g>
      <Label x={820} y={440}>PHIẾN ĐÁ</Label>
      {/* trash bin */}
      <g transform="translate(780,560)">
        <rect x="-26" y="-34" width="52" height="68" fill="none" stroke={INK} strokeWidth="2.4" />
        <path d="M-32 -34h64" stroke={INK} strokeWidth="3" />
        <path d="M-14 -14h28M-14 0h28M-14 14h28" stroke={DIM} strokeWidth="1.2" />
      </g>
      {/* rope + water */}
      <g transform="translate(600,532)">
        <path d="M0 -20 q14 10 4 34" stroke={BRASS} strokeWidth="1.6" fill="none" />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={-30 + i * 18} y={22} width="10" height="22" rx="4" fill="none" stroke={DIM} strokeWidth="1.6" />
        ))}
      </g>
      <Label x={584} y={586}>DÂY & CAN NƯỚC</Label>
      {/* sandals */}
      <g transform="translate(400,364)" opacity="0.85">
        <path d="M-18 0 q8 -12 20 -6 l2 8 q-12 6 -22 -2Z" fill="none" stroke={INK} strokeWidth="2" transform="rotate(-14)" />
        <path d="M6 8 q8 -10 20 -4 l2 8 q-12 6 -22 -4Z" fill="none" stroke={INK} strokeWidth="2" transform="rotate(10)" />
      </g>
      {/* camera */}
      <g transform="translate(100,182)">
        <path d="M-16 -10h32v20h-32Z" fill="none" stroke={INK} strokeWidth="2" />
        <path d="M-8 -10l4 -8h8l4 8" fill="none" stroke={INK} strokeWidth="1.8" />
        <path d="M16 0 L40 40" stroke={BRASS} strokeWidth="1.2" strokeDasharray="6 6" />
      </g>
      <Label x={44} y={152}>CAMERA TIỆM VÀNG</Label>
      <Label x={60} y={40}>BẢN VẼ HIỆN TRƯỜNG — SÂN SAU / BÃI TRÔNG XE</Label>
    </>
  );
}

// ── STUDIO ───────────────────────────────────────────────────
function StudioArt() {
  return (
    <>
      <rect width="1000" height="700" fill="#131518" />
      <Grid />
      <Wall d="M80 80 H920 V620 H80 Z" />
      <Label x={60} y={60}>PHÒNG THU HẠC VÀNG — 24m²</Label>
      {/* acoustic panels */}
      <g stroke={DIM} strokeWidth="1.2" opacity="0.6">
        {Array.from({ length: 6 }).map((_, i) => (
          <rect key={i} x={120 + i * 44} y={100} width="38" height="70" fill="none" />
        ))}
        {Array.from({ length: 6 }).map((_, i) => (
          <rect key={i} x={120 + i * 44} y={520} width="38" height="70" fill="none" />
        ))}
      </g>
      {/* mixer desk */}
      <g transform="translate(500,364)">
        <rect x="-110" y="-50" width="220" height="110" fill="none" stroke={INK} strokeWidth="3" />
        {Array.from({ length: 9 }).map((_, i) => (
          <line key={i} x1={-90 + i * 22} y1="-30" x2={-90 + i * 22} y2="10" stroke={DIM} strokeWidth="1.4" />
        ))}
        {Array.from({ length: 9 }).map((_, i) => (
          <circle key={`k${i}`} cx={-90 + i * 22} cy={24 - (i % 4) * 8} r="3.4" fill="none" stroke={BRASS} strokeWidth="1.6" />
        ))}
        <rect x="-40" y="26" width="80" height="20" fill="none" stroke={DIM} strokeWidth="1.2" />
      </g>
      <Label x={400} y={296}>BÀN TRỘN ÂM / PC</Label>
      {/* speakers */}
      <g stroke={INK} strokeWidth="2.4" fill="none" opacity="0.7">
        <rect x="640" y="120" width="70" height="70" />
        <circle cx="675" cy="155" r="20" />
        <rect x="740" y="120" width="70" height="70" />
        <circle cx="775" cy="155" r="20" />
      </g>
      {/* tape shelf */}
      <g transform="translate(760,294)">
        <rect x="-70" y="-24" width="140" height="48" fill="none" stroke={INK} strokeWidth="2.4" />
        {Array.from({ length: 7 }).map((_, i) => (
          <rect key={i} x={-62 + i * 18} y="-16" width="12" height="32" fill="none" stroke={DIM} strokeWidth="1.4" />
        ))}
      </g>
      <Label x={706} y={252}>KỆ BĂNG</Label>
      {/* contract clip */}
      <g transform="translate(260,264)">
        <rect x="-40" y="-30" width="80" height="60" fill="none" stroke={INK} strokeWidth="2.2" transform="rotate(-6)" />
        <path d="M-24 -12h48M-24 0h48M-24 12h30" stroke={DIM} strokeWidth="1.4" />
      </g>
      <Label x={200} y={224}>HỢP ĐỒNG</Label>
      {/* drawer */}
      <g transform="translate(640,516)">
        <rect x="-60" y="-30" width="120" height="60" fill="none" stroke={INK} strokeWidth="2.4" />
        <path d="M-16 0h32" stroke={BRASS} strokeWidth="2.4" />
      </g>
      <Label x={584} y={556}>NGĂN KÉO HỒ SƠ</Label>
      {/* notebook */}
      <g transform="translate(400,532)">
        <rect x="-34" y="-22" width="68" height="44" fill="none" stroke={INK} strokeWidth="2.2" transform="rotate(5)" />
        <path d="M-22 -8h40M-22 2h40M-22 12h28" stroke={DIM} strokeWidth="1.2" />
      </g>
      {/* toolbox */}
      <g transform="translate(840,532)">
        <rect x="-46" y="-22" width="92" height="44" fill="none" stroke={INK} strokeWidth="2.4" />
        <path d="M-16 -22v-8h32v8" stroke={INK} strokeWidth="2" fill="none" />
        <path d="M-10 0h20" stroke={BRASS} strokeWidth="2" />
      </g>
      <Label x={800} y={578}>ĐỒ NGHỀ</Label>
      {/* second phone */}
      <g transform="translate(300,448)">
        <rect x="-12" y="-22" width="24" height="44" rx="4" fill="none" stroke={INK} strokeWidth="2" />
        <rect x="-8" y="-14" width="16" height="16" fill="none" stroke={DIM} strokeWidth="1.2" />
      </g>
      {/* eraser */}
      <g transform="translate(900,406)">
        <rect x="-24" y="-16" width="48" height="32" fill="none" stroke={BRASS} strokeWidth="2" />
        <path d="M-8 -16v32M4 -16v32" stroke={BRASS} strokeWidth="1.2" />
      </g>
      <Label x={856} y={444}>XOÁ TỪ</Label>
      {/* photo */}
      <g transform="translate(160,364)">
        <rect x="-26" y="-20" width="52" height="40" fill="none" stroke={INK} strokeWidth="2" transform="rotate(-4)" />
        <circle cx="-6" cy="-2" r="5" fill="none" stroke={DIM} strokeWidth="1.2" />
        <circle cx="10" cy="-2" r="5" fill="none" stroke={DIM} strokeWidth="1.2" />
      </g>
      <Label x={120} y={336}>ẢNH</Label>
      <Label x={60} y={60} opacity={0}>.</Label>
    </>
  );
}

// ── NHÀ BÀ MƠ ────────────────────────────────────────────────
function NeighborArt() {
  return (
    <>
      <rect width="1000" height="700" fill="#141310" />
      <Grid />
      <Wall d="M90 70 H910 V630 H90 Z" />
      <Label x={70} y={50}>PHÒNG 02 — TẦNG TRỆT DÃY A — 14m²</Label>
      {/* altar */}
      <g transform="translate(480,210)">
        <rect x="-90" y="-30" width="180" height="60" fill="none" stroke={INK} strokeWidth="3" />
        <rect x="-26" y="-92" width="52" height="64" fill="none" stroke={BRASS} strokeWidth="2" />
        <circle cx="0" cy="-62" r="12" fill="none" stroke={BRASS} strokeWidth="1.4" />
        <path d="M-64 -30 v-34 M-64 -58 h14" stroke={INK} strokeWidth="2" />
        <path d="M64 -30 v-34 M50 -58 h14" stroke={INK} strokeWidth="2" />
        {[-40, 0, 40].map((x) => (
          <g key={x}>
            <path d={`M${x} -30 v-16`} stroke={BRASS} strokeWidth="1.6" />
            <ellipse cx={x} cy={-28} rx="9" ry="3" fill="none" stroke={BRASS} strokeWidth="1.2" />
          </g>
        ))}
      </g>
      <Label x={430} y={140}>BÀN THỜ</Label>
      {/* blister */}
      <g transform="translate(220,308)">
        <rect x="-30" y="-40" width="60" height="80" fill="none" stroke={INK} strokeWidth="2" />
        {Array.from({ length: 5 }).map((_, r) =>
          Array.from({ length: 2 }).map((__, c) => (
            <circle key={`${r}${c}`} cx={-14 + c * 28} cy={-28 + r * 15} r="5" fill="none" stroke={DIM} strokeWidth="1.3" />
          )),
        )}
      </g>
      <Label x={176} y={244}>VỈ THUỐC</Label>
      {/* old photo */}
      <g transform="translate(540,364)">
        <rect x="-46" y="-34" width="92" height="68" fill="none" stroke={INK} strokeWidth="2.4" />
        <circle cx="-14" cy="0" r="8" fill="none" stroke={DIM} strokeWidth="1.4" />
        <circle cx="16" cy="0" r="8" fill="none" stroke={DIM} strokeWidth="1.4" />
        <path d="M-40 24q18 -12 34 0" stroke={DIM} strokeWidth="1.2" fill="none" />
      </g>
      <Label x={494} y={330}>ẢNH CŨ 2010</Label>
      {/* documents */}
      <g transform="translate(220,486)">
        <rect x="-34" y="-46" width="68" height="92" fill="none" stroke={INK} strokeWidth="2.2" transform="rotate(-5)" />
        <path d="M-22 -26h44M-22 -12h44M-22 2h30" stroke={DIM} strokeWidth="1.3" />
        <rect x="-14" y="16" width="28" height="16" fill="none" stroke={BRASS} strokeWidth="1.4" />
      </g>
      <Label x={178} y={432}>GIẤY TỜ</Label>
      {/* ledger box */}
      <g transform="translate(740,434)">
        <rect x="-56" y="-40" width="112" height="80" fill="none" stroke={INK} strokeWidth="2.6" />
        <path d="M-56 -14h112" stroke={BRASS} strokeWidth="2" />
        <rect x="-30" y="-4" width="60" height="36" fill="none" stroke={DIM} strokeWidth="1.4" />
      </g>
      <Label x={692} y={386}>HỘP SẮT / SỔ HỤI</Label>
      {/* notebook */}
      <g transform="translate(740,252)">
        <rect x="-30" y="-40" width="60" height="80" fill="none" stroke={INK} strokeWidth="2.2" transform="rotate(6)" />
        <path d="M-18 -24h36M-18 -10h36M-18 4h36M-18 18h24" stroke={DIM} strokeWidth="1.2" />
      </g>
      <Label x={700} y={198}>SỔ THEO DÕI</Label>
      {/* keys on hook */}
      <g transform="translate(880,518)">
        <path d="M0 -20v14" stroke={INK} strokeWidth="2" />
        <circle cx="0" cy="2" r="7" fill="none" stroke={BRASS} strokeWidth="2" />
        <path d="M0 9v16M-5 25h10" stroke={BRASS} strokeWidth="1.6" />
      </g>
      <Label x={838} y={562}>MÓC CHÌA</Label>
      {/* phone */}
      <g transform="translate(360,574)">
        <rect x="-30" y="-18" width="60" height="36" rx="4" fill="none" stroke={INK} strokeWidth="2" />
        <rect x="-22" y="-12" width="26" height="14" fill="none" stroke={DIM} strokeWidth="1.2" />
        {Array.from({ length: 3 }).map((_, r) =>
          Array.from({ length: 4 }).map((__, c) => (
            <circle key={`${r}${c}`} cx={2 + c * 8} cy={-8 + r * 8} r="1.6" fill={DIM} />
          )),
        )}
      </g>
      <Label x={318} y={612}>ĐIỆN THOẠI</Label>
      <Label x={70} y={50} opacity={0}>.</Label>
    </>
  );
}

export function SceneArt({ kind }: { kind: 'room' | 'yard' | 'studio' | 'neighbor' }) {
  return (
    <svg viewBox="0 0 1000 700" preserveAspectRatio="none" className="h-full w-full">
      {kind === 'room' && <RoomArt />}
      {kind === 'yard' && <YardArt />}
      {kind === 'studio' && <StudioArt />}
      {kind === 'neighbor' && <NeighborArt />}
    </svg>
  );
}

// ═══════════════════════════════════════════════════════════════
// PHÓNG TO VẬT CHỨNG
// ═══════════════════════════════════════════════════════════════

function Frame({ children, tint = BRASS }: { children: React.ReactNode; tint?: string }) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden border border-steel/50 bg-[#0f1013]">
      <svg viewBox="0 0 400 250" className="h-full w-full">
        <defs>
          <radialGradient id="vig" cx="50%" cy="45%" r="70%">
            <stop offset="60%" stopColor="#000" stopOpacity="0" />
            <stop offset="100%" stopColor="#000" stopOpacity="0.65" />
          </radialGradient>
        </defs>
        <g stroke={tint} fill="none" strokeWidth="1.2" opacity="0.85">{children}</g>
        <rect width="400" height="250" fill="url(#vig)" />
        <g stroke="#3a3e4a" strokeWidth="1"><path d="M8 8h16M8 8v16M392 8h-16M392 8v16M8 242h16M8 242v-16M392 242h-16M392 242v-16" /></g>
      </svg>
    </div>
  );
}

export function ExhibitArt({ kind }: { kind?: string }) {
  switch (kind) {
    case 'clock':
      return (
        <Frame>
          <circle cx="200" cy="120" r="70" />
          <circle cx="200" cy="120" r="4" fill={BRASS} />
          <path d="M200 120 L160 100" strokeWidth="2.4" />
          <path d="M200 120 L205 62" strokeWidth="2.4" />
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i / 12) * Math.PI * 2;
            return <path key={i} d={`M${200 + Math.sin(a) * 60} ${120 - Math.cos(a) * 60} l${Math.sin(a) * 8} ${-Math.cos(a) * 8}`} />;
          })}
          <path d="M150 200h100M160 208h80" strokeDasharray="4 4" />
          <path d="M200 190 v10" />
        </Frame>
      );
    case 'tea':
      return (
        <Frame>
          <path d="M130 120 h120 v40 a60 60 0 0 1 -120 0Z" />
          <path d="M250 130 h24 a14 14 0 0 1 0 28 h-24" />
          <ellipse cx="190" cy="120" rx="60" ry="10" />
          <path d="M160 96 q10 -22 0 -40M190 96 q10 -26 0 -48M220 96 q10 -22 0 -40" strokeDasharray="3 5" />
          <path d="M120 190 h160" />
          <circle cx="290" cy="186" r="6" />
        </Frame>
      );
    case 'tape':
      return (
        <Frame>
          <rect x="90" y="70" width="220" height="110" rx="8" />
          <circle cx="145" cy="125" r="26" />
          <circle cx="255" cy="125" r="26" />
          <circle cx="145" cy="125" r="8" />
          <circle cx="255" cy="125" r="8" />
          <path d="M90 148 h220" />
          <path d="M120 196 h160M120 204 h110" strokeDasharray="3 5" />
          <path d="M180 190 l-14 -16M220 190 l14 -16" />
        </Frame>
      );
    case 'photo':
    case 'photo2':
      return (
        <Frame>
          <rect x="70" y="50" width="260" height="150" transform="rotate(-2 200 125)" />
          <rect x="82" y="62" width="236" height="126" transform="rotate(-2 200 125)" opacity="0.5" />
          {[120, 165, 205, 240, 285].map((x, i) => (
            <g key={x}>
              <circle cx={x} cy={112 - (i === 4 ? 2 : 0)} r="11" />
              <path d={`M${x - 13} 165 q13 -38 26 0`} />
            </g>
          ))}
          <path d="M70 186 l260 8" opacity="0.4" />
          <text x="200" y="222" fill={BRASS} fontSize="11" textAnchor="middle" fontFamily="monospace" stroke="none">17A — 11/2013</text>
        </Frame>
      );
    case 'door':
    case 'key':
      return (
        <Frame>
          <rect x="70" y="40" width="150" height="180" />
          <rect x="86" y="56" width="118" height="150" opacity="0.5" />
          <circle cx="196" cy="132" r="7" />
          <path d="M220 132 h18" strokeWidth="3" />
          <path d="M262 90 v70 M262 100 h-22 M262 118 h-16 M262 136 h-22" />
          <circle cx="276" cy="80" r="18" />
          <path d="M240 210 h80" strokeDasharray="4 4" />
        </Frame>
      );
    case 'hatch':
      return (
        <Frame>
          <rect x="110" y="55" width="180" height="140" />
          <rect x="110" y="55" width="180" height="140" transform="rotate(5 200 125)" strokeDasharray="8 6" opacity="0.7" />
          <path d="M130 75 l140 100M270 75 l-140 100" opacity="0.4" />
          <path d="M96 46 l-16 -22M304 46 l16 -22" strokeWidth="2" />
          <text x="200" y="222" fill={BRASS} fontSize="11" textAnchor="middle" fontFamily="monospace" stroke="none">60 × 60 cm</text>
        </Frame>
      );
    case 'diary':
    case 'notebook':
    case 'ledger':
      return (
        <Frame>
          <rect x="80" y="45" width="240" height="160" transform="rotate(-3 200 125)" />
          <path d="M200 45 v160" transform="rotate(-3 200 125)" />
          {Array.from({ length: 6 }).map((_, i) => (
            <path key={i} d={`M${104} ${72 + i * 22} h${70 + (i % 3) * 20}`} transform="rotate(-3 200 125)" opacity="0.6" />
          ))}
          {Array.from({ length: 6 }).map((_, i) => (
            <path key={i} d={`M${214} ${72 + i * 22} h${60 + (i % 2) * 26}`} transform="rotate(-3 200 125)" opacity="0.6" />
          ))}
        </Frame>
      );
    case 'cctv':
      return (
        <Frame>
          <rect x="80" y="60" width="240" height="130" />
          <path d="M80 190 l60 -50 h120 l60 50" opacity="0.5" />
          <circle cx="130" cy="90" r="12" />
          <path d="M100 118 h200M100 140 h200M100 162 h140" strokeDasharray="3 6" opacity="0.6" />
          <text x="200" y="216" fill={BRASS} fontSize="10" textAnchor="middle" fontFamily="monospace" stroke="none">CAM 02 · 02:14:07</text>
        </Frame>
      );
    case 'altar':
      return (
        <Frame>
          <rect x="140" y="150" width="120" height="20" />
          <rect x="172" y="70" width="56" height="70" />
          <circle cx="200" cy="98" r="13" />
          <path d="M200 112 q-14 26 0 38 q14 -12 0 -38" opacity="0.6" />
          {[170, 200, 230].map((x) => (
            <g key={x}><path d={`M${x} 150 v-18`} /><ellipse cx={x} cy={148} rx="10" ry="3" /></g>
          ))}
        </Frame>
      );
    case 'blister':
      return (
        <Frame>
          <rect x="140" y="40" width="120" height="170" rx="6" />
          {Array.from({ length: 5 }).map((_, r) =>
            Array.from({ length: 2 }).map((__, c) => (
              <circle key={`${r}${c}`} cx={172 + c * 56} cy={64 + r * 30} r="11" opacity={r > 1 ? 0.35 : 0.9} />
            )),
          )}
          <path d="M150 28 h100" strokeDasharray="3 4" />
        </Frame>
      );
    case 'mixer':
      return (
        <Frame>
          <rect x="60" y="70" width="280" height="110" />
          {Array.from({ length: 11 }).map((_, i) => (
            <g key={i}>
              <line x1={78 + i * 24} y1={82} x2={78 + i * 24} y2={118} />
              <circle cx={78 + i * 24} cy={100 + ((i * 13) % 26)} r="4" />
            </g>
          ))}
          <path d="M60 150 h280" opacity="0.5" />
        </Frame>
      );
    default:
      return (
        <Frame>
          <rect x="90" y="55" width="220" height="140" strokeDasharray="6 6" opacity="0.5" />
          <circle cx="200" cy="125" r="34" />
          <path d="M186 125 h28M200 111 v28" />
          <text x="200" y="222" fill="#6b6f79" fontSize="10" textAnchor="middle" fontFamily="monospace" stroke="none">CHƯA SỐ HOÁ</text>
        </Frame>
      );
  }
}

export function MiniScene() {
  return (
    <svg viewBox="0 0 1200 400" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b0c0f" />
          <stop offset="70%" stopColor="#161a20" />
          <stop offset="100%" stopColor="#0e0f12" />
        </linearGradient>
        <linearGradient id="lamp" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b08d57" stopOpacity="0.30" />
          <stop offset="100%" stopColor="#b08d57" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="1200" height="400" fill="url(#sky)" />
      {/* buildings */}
      <g stroke="#2e333d" strokeWidth="1.5" fill="#101216">
        <rect x="0" y="120" width="230" height="280" />
        <rect x="250" y="70" width="180" height="330" />
        <rect x="450" y="150" width="300" height="250" />
        <rect x="770" y="100" width="200" height="300" />
        <rect x="990" y="160" width="210" height="240" />
      </g>
      {/* windows */}
      {Array.from({ length: 30 }).map((_, i) => {
        const x = 20 + ((i * 137) % 1150);
        const y = 130 + ((i * 71) % 230);
        const lit = i % 7 === 0 || i % 11 === 0;
        return <rect key={i} x={x} y={y} width="14" height="18" fill={lit ? '#b08d57' : '#1b1e24'} opacity={lit ? 0.55 : 0.9} />;
      })}
      {/* alley */}
      <path d="M560 400 L640 400 L690 150 L520 150 Z" fill="#0a0b0d" />
      <path d="M600 400 L620 400 L640 150 L560 150 Z" fill="#111" />
      {/* street lamp */}
      <g stroke="#5b5f68" strokeWidth="2" fill="none">
        <path d="M700 400 V120" />
        <path d="M700 120 h44" />
      </g>
      <circle cx="748" cy="126" r="7" fill="#d9b06a" opacity="0.9" />
      <path d="M748 128 L640 400 L860 400 Z" fill="url(#lamp)" />
      {/* rain */}
      <g stroke="#8b8d95" strokeWidth="0.8" opacity="0.22">
        {Array.from({ length: 90 }).map((_, i) => {
          const x = (i * 137) % 1200;
          const y = (i * 53) % 400;
          return <line key={i} x1={x} y1={y} x2={x - 5} y2={y + 18} />;
        })}
      </g>
      <rect width="1200" height="400" fill="#000" opacity="0.18" />
    </svg>
  );
}
