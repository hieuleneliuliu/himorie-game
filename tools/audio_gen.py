#!/usr/bin/env python3
"""
HIMORIE — bộ sinh âm thanh cho HS-001 (Phase E3.1).

Toàn bộ âm thanh trong game được tổng hợp offline bằng script này (numpy + scipy),
không dùng sample ngoài, không dùng thư viện âm thanh thương mại.

Triết lý: mỗi "không gian" là một BẢN PHỐI nhiều lớp (rain / city / air / drip / room
tone / hum / music) chứ không phải một file loop duy nhất. Vì vậy mỗi lớp ở đây là
một stem riêng, đã tính để khi cộng lại đúng âm lượng tương quan, và loop không có
"mối nối" (crossfade cuối→đầu).

Chạy:  python3 tools/audio_gen.py [--only ambience|sfx|music|ir]
Xuất:  public/audio/{ambience,sfx,music}/*.ogg  (+ public/audio/ir/*.ogg)
"""
from __future__ import annotations

import os
import sys
import numpy as np
import soundfile as sf
from scipy import signal

SR = 44100
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "audio")


# ─────────────────────────────────────────────────────────────── tiện ích ──
def rng(seed: int) -> np.random.Generator:
    return np.random.default_rng(seed)


def noise(n: int, g: np.random.Generator, kind: str = "white") -> np.ndarray:
    x = g.standard_normal(n)
    if kind == "pink":
        # lọc 1/f xấp xỉ bằng tổng các bộ lọc một cực
        b = [0.049922035, -0.095993537, 0.050612699, -0.004408786]
        a = [1, -2.494956002, 2.017265875, -0.522189400]
        x = signal.lfilter(b, a, x)
    elif kind == "brown":
        x = np.cumsum(x)
        x -= signal.lfilter([1 - 0.999], [1, -0.999], x)[0]
    return x / (np.std(x) + 1e-12)


def bp(x, lo, hi, order=2):
    sos = signal.butter(order, [lo, hi], btype="band", fs=SR, output="sos")
    return signal.sosfilt(sos, x)


def lp(x, f, order=2):
    sos = signal.butter(order, f, btype="low", fs=SR, output="sos")
    return signal.sosfilt(sos, x)


def hp(x, f, order=2):
    sos = signal.butter(order, f, btype="high", fs=SR, output="sos")
    return signal.sosfilt(sos, x)


def env_adsr(n, a, d, s, r, total=None, sr=SR):
    """Envelope đơn giản nhưng đủ mềm để không nghe tiếng "tạch"."""
    total = total or n
    a, d, r = int(a * sr), int(d * sr), int(r * sr)
    s_len = max(0, total - a - d - r)
    e = np.concatenate([
        np.linspace(0, 1, max(a, 1)),
        np.linspace(1, s, max(d, 1)) if d else np.array([]),
        np.full(s_len, s),
        np.linspace(s, 0, max(r, 1)) if r else np.array([]),
    ])
    return e[:n] if len(e) >= n else np.pad(e, (0, n - len(e)))


def smooth_rand(n, rate, g, lo=0.0, hi=1.0, sr=SR):
    """Đường điều biên chậm, mượt (không random từng mẫu → không "rè")."""
    k = max(2, int(n / (sr / rate)))
    pts = g.random(k) * (hi - lo) + lo
    xs = np.linspace(0, 1, k)
    return np.interp(np.linspace(0, 1, n), xs, pts)


def dc_clean(x: np.ndarray) -> np.ndarray:
    """
    Bỏ DC bằng cách trừ trung bình — KHÔNG lọc IIR ở bước cuối, vì filter khởi động
    từ trạng thái 0 sẽ tạo một nhảy bậc đúng điểm loop (đã gặp và sửa ở E3.1).
    Việc cắt hạ tầng phải làm trước bước seamless().
    """
    if x.ndim == 1:
        return x - np.mean(x)
    return x - x.mean(axis=0, keepdims=True)


def seamless(x: np.ndarray, xfade: float = 1.2, sr: int = SR) -> np.ndarray:
    """Cắt bớt đuôi và trộn vào đầu để loop không có mối nối."""
    n_x = int(xfade * sr)
    if n_x * 2 >= len(x):
        return x
    body = x[:-n_x].copy()
    tail = x[-n_x:]
    w = np.linspace(0, 1, n_x)
    if x.ndim == 2:
        w = w[:, None]
    body[:n_x] = body[:n_x] * w + tail * (1 - w)
    return body


def ir(dur=1.6, decay=3.2, seed=7, pre=0.012):
    """Đáp ứng xung giả lập phòng nhỏ: noise tắt dần + vài phản xạ sớm."""
    g = rng(seed)
    n = int(dur * SR)
    t = np.linspace(0, dur, n)
    e = np.exp(-decay * t / dur)
    l = g.standard_normal(n) * e
    r = g.standard_normal(n) * e
    l, r = lp(l, 5200), lp(r, 4800)
    for d, amp, side in [(0.011, 0.5, 0), (0.019, 0.36, 1), (0.028, 0.28, 1), (0.041, 0.2, 0)]:
        i = int(d * SR)
        (l if side == 0 else r)[i:i + 200] += amp * np.hanning(200)
    pre_n = int(pre * SR)
    l = np.concatenate([np.zeros(pre_n), l])[:n]
    r = np.concatenate([np.zeros(pre_n), r])[:n]
    return np.stack([l, r], 1) / (np.max(np.abs(np.stack([l, r]))) + 1e-9)


def reverb(stereo: np.ndarray, mix=0.25, dur=1.6, decay=3.2, seed=7) -> np.ndarray:
    h = ir(dur, decay, seed)
    wet = np.stack([
        signal.fftconvolve(stereo[:, 0], h[:, 0])[: len(stereo)],
        signal.fftconvolve(stereo[:, 1], h[:, 1])[: len(stereo)],
    ], 1)
    wet /= (np.max(np.abs(wet)) + 1e-9)
    return stereo * (1 - mix) + wet * mix


def to_stereo(x: np.ndarray, width=0.0, seed=1) -> np.ndarray:
    """Mono → stereo; width>0 tạo decorrelation nhẹ để có bề rộng thật."""
    if x.ndim == 2:
        return x
    if width <= 0:
        return np.stack([x, x], 1)
    g = rng(seed)
    n = len(x)
    d = int(0.004 * SR)
    shift = np.concatenate([np.zeros(d), x[:-d]])
    l = x * (1 - width) + shift * width
    r = shift * (1 - width) + x * width
    # thêm chút khác biệt rất nhỏ để tai nghe có không gian
    l = l + 0.02 * width * g.standard_normal(n)
    r = r + 0.02 * width * g.standard_normal(n)
    return np.stack([l, r], 1)


def norm(x: np.ndarray, peak_db=-3.0) -> np.ndarray:
    cur = np.max(np.abs(x))
    if cur < 1e-9:
        return x
    return x * (10 ** (peak_db / 20) / cur)


def rms(x: np.ndarray) -> float:
    return float(np.sqrt(np.mean(x ** 2)))


def shape_level(x: np.ndarray, rms_db=-24.0, peak_db=-4.0) -> np.ndarray:
    """Đưa stem về độ lớn đã định trước để bản phối có âm lượng tương quan ổn định."""
    cur = rms(x)
    if cur > 1e-9:
        x = x * (10 ** (rms_db / 20) / cur)
    pk = np.max(np.abs(x))
    lim = 10 ** (peak_db / 20)
    if pk > lim:
        x = x * (lim / pk)
    return x


def write(path: str, x: np.ndarray, quality=0.28, rms_db=None, peak_db=-4.0):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    x = np.asarray(x, dtype=np.float32)
    if x.ndim == 1:
        x = np.stack([x, x], 1)
    if rms_db is not None:
        x = shape_level(x, rms_db, peak_db)
    sf.write(path, x, SR, format="OGG", subtype="VORBIS", compression_level=quality)
    print(f"  {os.path.basename(path):26s} {len(x)/SR:5.1f}s  {os.path.getsize(path)/1024:6.1f} KB  rms {rms(x):.3f}")


# ─────────────────────────────────────────────────────────── lớp ambience ──
def rain_layer(dur=20.0, seed=11, openness=1.0):
    """Mưa: nền hiss rộng + 'patter' hạt mưa rơi trên nhiều bề mặt."""
    g = rng(seed)
    n = int(dur * SR) + int(1.2 * SR)
    base = noise(n, g, "pink")
    base = bp(base, 420, 7800)
    # hai dải để mưa có "thân" chứ không chỉ là hiss
    body = bp(noise(n, g), 900, 2600) * 0.5
    # hạt mưa: chuỗi impulse thưa, qua resonator → tiếng lộp bộp
    hits = np.zeros(n)
    t = 0
    while t < n:
        t += int(g.exponential(1 / 110.0) * SR)
        if t >= n - 200:
            break
        hits[t] += g.uniform(0.2, 1.0)
    hit_sound = signal.lfilter([1.0], [1, -0.986], hits) * 0.9
    hit_sound = bp(hit_sound, 1200, 5200)
    x = base * 0.75 + body * 0.4 + hit_sound * 0.55 * openness
    mod = smooth_rand(n, 0.35, g, 0.86, 1.0)
    x *= mod
    x = dc_clean(hp(x, 180))
    x = seamless(x, 1.4)
    return to_stereo(x, width=0.55, seed=seed + 1)


def rain_muffled_layer(dur=20.0, seed=21):
    """Mưa nghe qua cửa kính/ tường: mất hết treble, còn tiếng 'rào' nặng."""
    g = rng(seed)
    n = int(dur * SR) + int(1.2 * SR)
    x = noise(n, g, "pink")
    x = lp(x, 620, order=4)
    x += lp(noise(n, g), 180) * 0.8
    # thỉnh thoảng một giọt gõ lên mái tôn / bệ cửa
    for _ in range(4):
        t = int(g.uniform(0, n - SR))
        freq = g.uniform(220, 420)
        L = int(0.35 * SR)
        tt = np.linspace(0, 0.35, L)
        x[t:t + L] += np.sin(2 * np.pi * freq * tt) * np.exp(-tt * 14) * 0.10
    x *= smooth_rand(n, 0.25, g, 0.9, 1.0)
    x = dc_clean(x)
    x = seamless(x, 2.2)
    return to_stereo(x, width=0.35, seed=seed + 1)


def city_far_layer(dur=24.0, seed=31):
    """Thành phố ở rất xa: rumble + 2 lượt xe + 1 tiếng còi xa (Hà Nội)."""
    g = rng(seed)
    n = int(dur * SR) + int(1.5 * SR)
    rumble = lp(noise(n, g, "brown"), 240, order=3)
    rumble *= smooth_rand(n, 0.18, g, 0.7, 1.0)
    hum = lp(noise(n, g), 500) * 0.25
    x = rumble * 1.0 + hum * 0.5

    # xe chạy qua: dải nhiễu có tâm tần số trượt, rất xa nên bị lowpass
    for start, dur_s, amp, pan_lr in [(3.5, 4.2, 0.5, 1), (13.5, 5.0, 0.42, -1)]:
        L = int(dur_s * SR)
        t = np.linspace(0, 1, L)
        env = np.sin(np.pi * t) ** 2
        car = noise(L, g)
        car = lp(car, 900)
        # trượt tần số nhẹ để có cảm giác đi qua
        swell = np.sin(2 * np.pi * (2.5 + t) * t) * 0.06
        car = car * (env * amp) + car * swell
        i = int(start * SR)
        x[i:i + L] += car * (1.0 if pan_lr > 0 else 0.9)

    # còi xe máy ở xa — hai nốt, rất nhỏ, có reverb
    horn_t = int(18.5 * SR)
    for f0, off in [(392.0, 0.0), (392.0 * 1.26, 0.16)]:
        L = int(0.22 * SR)
        tt = np.linspace(0, 0.22, L)
        tone = np.sin(2 * np.pi * f0 * tt) + 0.35 * np.sin(4 * np.pi * f0 * tt)
        tone *= np.minimum(1, tt * 40) * np.exp(-tt * 6)
        x[horn_t + int(off * SR): horn_t + int(off * SR) + L] += tone * 0.05

    x = hp(lp(x, 2600), 25)
    x = seamless(x, 2.4)
    st = to_stereo(x, width=0.6, seed=seed + 1)
    return dc_clean(reverb(st, mix=0.3, dur=2.2, decay=2.4, seed=5))


def alley_air_layer(dur=20.0, seed=41):
    """Gió luồn trong ngõ hẹp: dải hẹp, cộng hưởng nhẹ, lên xuống chậm."""
    g = rng(seed)
    n = int(dur * SR) + int(1.2 * SR)
    x = bp(noise(n, g, "pink"), 180, 900)
    res = signal.lfilter([1.0], [1, -0.995, 0.0006], bp(noise(n, g), 420, 780)) * 0.55
    mod = smooth_rand(n, 0.22, g, 0.35, 1.0)
    x = (x + res) * mod
    x = seamless(x, 1.6)
    return dc_clean(to_stereo(x, width=0.7, seed=seed + 1))


def water_drip_layer(dur=24.0, seed=51):
    """Nước nhỏ giọt: rất thưa, mỗi giọt có cao độ và độ vang riêng."""
    g = rng(seed)
    n = int(dur * SR) + int(2.0 * SR)
    x = np.zeros(n)
    t = int(0.4 * SR)
    while t < n - int(0.8 * SR):
        f0 = g.uniform(700, 1500)
        L = int(g.uniform(0.10, 0.20) * SR)
        tt = np.linspace(0, L / SR, L)
        # giọt nước: chirp xuống + vài hài
        f = f0 * (1 + 0.8 * np.exp(-tt * 60))
        ph = 2 * np.pi * np.cumsum(f) / SR
        drop = (np.sin(ph) + 0.3 * np.sin(2 * ph)) * np.exp(-tt * 26)
        x[t:t + L] += drop * g.uniform(0.25, 0.6)
        # tiếng nước chạm mặt nước phẳng: một hạt noise ngắn
        x[t:t + 1200] += noise(1200, g) * np.exp(-np.linspace(0, 1, 1200) * 30) * 0.06
        t += int(g.exponential(1 / 0.7) * SR) + int(0.35 * SR)
    x = dc_clean(lp(x, 7000))
    st = to_stereo(x, width=0.2, seed=seed + 1)
    st = dc_clean(reverb(st, mix=0.4, dur=2.6, decay=2.0, seed=9))
    return seamless(st, 2.0)


def room_tone_layer(dur=20.0, seed=61, level=1.0, seed2=0):
    """Phòng kín: áp lực không khí thấp + cộng hưởng rất nhẹ của tường."""
    g = rng(seed)
    n = int(dur * SR) + int(1.0 * SR)
    x = lp(noise(n, g, "brown"), 90, order=3) * 1.0
    x += lp(noise(n, g), 260) * 0.22
    # cộng hưởng phòng: hai đỉnh rất nhỏ
    for f, q, a in [(118, 6, 0.05), (196, 9, 0.03)]:
        b, aa = signal.iirpeak(f, q, fs=SR)
        x += signal.lfilter(b, aa, noise(n, rng(seed + f))) * a
    x *= smooth_rand(n, 0.12, g, 0.94, 1.0)
    x = hp(x, 22)          # cắt hạ tầng TRƯỚC khi nối loop
    x = seamless(x, 1.6)
    return dc_clean(to_stereo(x * level, width=0.25, seed=seed + 1))


def hum_layer(dur=20.0, seed=71, f0=50.0, amps=(1.0, 0.45, 0.22, 0.1)):
    """Điện 50 Hz (lưới Việt Nam) + hài, rất nhỏ, có nhấp nháy nhẹ."""
    g = rng(seed)
    n = int(dur * SR) + int(1.0 * SR)
    t = np.arange(n) / SR
    x = np.zeros(n)
    for i, a in enumerate(amps):
        x += a * np.sin(2 * np.pi * f0 * (i + 1) * t + g.uniform(0, 6.28))
    flick = 1 + 0.12 * smooth_rand(n, 0.7, g, -1, 1)
    x = x * flick
    x = lp(x, 900)
    x = seamless(x, 1.4)
    return dc_clean(to_stereo(x, width=0.15, seed=seed + 1))


def insects_layer(dur=24.0, seed=81):
    """Dế/dỉn đêm ngoài sân: chuỗi chirp ngắt quãng, không đều."""
    g = rng(seed)
    n = int(dur * SR) + int(1.2 * SR)
    x = np.zeros(n)
    for _ in range(26):
        t = int(g.uniform(0, n - SR))
        f = g.uniform(3800, 5200)
        L = int(g.uniform(0.06, 0.14) * SR)
        tt = np.linspace(0, L / SR, L)
        chirp = np.sin(2 * np.pi * f * tt) * np.exp(-tt * 18)
        chirp *= (1 + 0.4 * np.sin(2 * np.pi * 38 * tt))
        x[t:t + L] += chirp * g.uniform(0.05, 0.13)
    x = hp(x, 2200)
    x = lp(x, 8800)  # bớt chói để nghe lâu không mệt
    st = to_stereo(x, width=0.9, seed=seed + 1)
    return seamless(st, 1.4)


def vent_layer(dur=20.0, seed=91):
    """Phòng thẩm vấn: gió trong ống thông gió + tường dày."""
    g = rng(seed)
    n = int(dur * SR) + int(1.0 * SR)
    x = bp(noise(n, g, "pink"), 90, 420)
    x *= smooth_rand(n, 0.1, g, 0.8, 1.0)
    x = seamless(x, 1.4)
    return dc_clean(to_stereo(x, width=0.3, seed=seed + 1))


def studio_tone_layer(dur=20.0, seed=101):
    """Phòng thu có tiêu âm: tone khô, hẹp, hơi 'chết', cộng tiếng máy rất nhẹ."""
    g = rng(seed)
    n = int(dur * SR) + int(1.0 * SR)
    x = lp(noise(n, g, "brown"), 120) * 0.8 + lp(noise(n, g), 400) * 0.12
    h2 = hum_layer(dur, seed + 3, 50.0, (0.5, 0.2, 0.08))[:, 0]
    x[: len(h2)] += h2 * 0.035
    x *= smooth_rand(n, 0.15, g, 0.95, 1.0)
    x = hp(x, 22)
    x = seamless(x, 1.4)
    return dc_clean(to_stereo(x, width=0.18, seed=seed + 1))


# ────────────────────────────────────────────────────────────── nhạc nền ──
def piano_note(f0, dur, vel=0.5, seed=1, detune=0.0):
    """Tiếng piano cộng hưởng: hài không điều hoà + hammer noise + decay riêng."""
    g = rng(seed)
    n = int(dur * SR)
    t = np.arange(n) / SR
    x = np.zeros(n)
    partials = [(1, 1.0, 1.0), (2.001, 0.42, 0.72), (3.004, 0.22, 0.55), (4.01, 0.12, 0.42),
                (5.02, 0.07, 0.33), (6.03, 0.04, 0.26), (7.05, 0.025, 0.2)]
    for k, (mult, amp, decay) in enumerate(partials):
        f = f0 * mult * (1 + detune)
        d = decay * (1.4 + 0.5 * k)  # hài cao tắt nhanh hơn
        x += amp * np.sin(2 * np.pi * f * t + g.uniform(0, 6.28)) * np.exp(-t * d)
    # hammer: một hạt noise tối rất ngắn
    ham = noise(n, g) * np.exp(-t * 140) * 0.06
    x = x + lp(ham, 3200)
    # biên độ tổng: tấn công nhanh, tắt dần dài
    x *= np.minimum(1, t * 90) * vel
    return x


def pad_note(f0, dur, amp=0.2, seed=3):
    n = int(dur * SR)
    t = np.arange(n) / SR
    g = rng(seed)
    x = np.zeros(n)
    for m in [1, 2, 3, 4.01]:
        x += (1 / m) * np.sin(2 * np.pi * f0 * m * t + g.uniform(0, 6.28))
    x *= np.minimum(1, t / 1.5) * np.minimum(1, (dur - t) / 2.0)
    x = lp(x, 1200)
    return x * amp


def theme_main(dur=46.0):
    """
    Chủ đề chính — nguyên bản, viết cho HS-001.

    Điệu tính Rê thứ, nghiêng ngũ cung (D F G A C) để có hơi Việt mà không sáo rỗng.
    Nhịp rất chậm, nhiều khoảng lặng; giai điệu vào bằng quãng 4–5, không arpeggio.
    Kết thúc trở về im lặng nên loop không bị "cụt".
    """
    n = int(dur * SR)
    mix = np.zeros(n)
    notes = [
        # (start_s, midi, dur_s, vel)
        (0.6, 50, 6.0, 0.55),    # D3
        (3.2, 57, 5.0, 0.42),    # A3
        (6.4, 53, 6.5, 0.50),    # F3
        (10.0, 60, 5.0, 0.44),   # C4
        (13.0, 58, 4.0, 0.38),   # Bb3 (màu)
        (16.2, 57, 7.0, 0.46),   # A3
        (20.4, 62, 5.5, 0.50),   # D4
        (24.0, 60, 4.5, 0.40),   # C4
        (27.2, 55, 6.0, 0.36),   # G3
        (30.8, 53, 5.0, 0.42),   # F3
        (34.0, 57, 8.0, 0.44),   # A3
        (39.0, 50, 6.5, 0.34),   # D3 về chủ âm, nhẹ
    ]
    for i, (st, midi, d, vel) in enumerate(notes):
        f = 440 * 2 ** ((midi - 69) / 12)
        note = piano_note(f, d, vel, seed=100 + i)
        s = int(st * SR)
        e = min(n, s + len(note))
        mix[s:e] += note[: e - s]
    # pad trầm rất nhẹ phía dưới, mở dần
    for st, midi, d, a in [(0.0, 38, 14, 0.10), (14.0, 41, 16, 0.09), (30.0, 38, 16, 0.10)]:
        f = 440 * 2 ** ((midi - 69) / 12)
        p = pad_note(f, d, a, seed=int(st) + 7)
        s = int(st * SR)
        e = min(n, s + len(p))
        mix[s:e] += p[: e - s]
    # một nốt "chuông gió" rất xa ở 22 s (chi tiết, không phải motif)
    bell = piano_note(440 * 2 ** ((74 - 69) / 12), 5.0, 0.18, seed=777, detune=0.001)
    mix[int(22.0 * SR): int(22.0 * SR) + len(bell)] += bell
    st = to_stereo(mix, width=0.15, seed=31)
    st = reverb(st, mix=0.42, dur=3.0, decay=2.2, seed=13)
    st = norm(st, -3.5)
    # fade 0.8 s cuối để về im lặng tuyệt đối
    f = int(1.2 * SR)
    st[-f:] *= np.linspace(1, 0, f)[:, None]
    return st


def theme_resolution(dur=34.0):
    """Nhạc cho màn kết luận: cùng chất liệu, ấm hơn, không fanfare."""
    n = int(dur * SR)
    mix = np.zeros(n)
    notes = [
        (0.5, 50, 7.0, 0.5), (3.6, 57, 6.0, 0.44), (7.4, 62, 6.0, 0.46),
        (11.2, 65, 5.0, 0.4), (15.0, 60, 7.0, 0.42), (19.6, 57, 6.0, 0.38),
        (23.4, 62, 7.0, 0.4), (28.0, 50, 6.0, 0.3),
    ]
    for i, (st, midi, d, vel) in enumerate(notes):
        f = 440 * 2 ** ((midi - 69) / 12)
        note = piano_note(f, d, vel, seed=400 + i)
        s = int(st * SR)
        e = min(n, s + len(note))
        mix[s:e] += note[: e - s]
    for st, midi, d, a in [(0.0, 38, 16, 0.11), (16.0, 43, 18, 0.10)]:
        f = 440 * 2 ** ((midi - 69) / 12)
        p = pad_note(f, d, a, seed=int(st) + 11)
        s = int(st * SR)
        e = min(n, s + len(p))
        mix[s:e] += p[: e - s]
    st = reverb(to_stereo(mix, 0.18, seed=41), mix=0.45, dur=3.2, decay=2.0, seed=17)
    st = norm(st, -4.0)
    f = int(1.4 * SR)
    st[-f:] *= np.linspace(1, 0, f)[:, None]
    return st


# ──────────────────────────────────────────────────────────────────── SFX ──
def sfx_paper_flip(seed=201):
    """Giấy lật: nhiều hạt noise ngắn, dải cao, có 'vệt' khi trang trượt."""
    g = rng(seed)
    n = int(0.42 * SR)
    x = np.zeros(n)
    for i, (t, d, f_lo, f_hi, amp) in enumerate([
        (0.00, 0.05, 1800, 7000, 0.7),
        (0.07, 0.09, 1200, 5200, 0.9),
        (0.19, 0.12, 900, 4200, 0.6),
        (0.30, 0.06, 2000, 6000, 0.35),
    ]):
        L = int(d * SR)
        seg = bp(noise(L, g), f_lo, f_hi)
        seg *= np.hanning(L) * amp
        s = int(t * SR)
        x[s:s + L] += seg[: max(0, min(L, n - s))]
    x += lp(noise(n, g), 900) * np.exp(-np.linspace(0, 6, n)) * 0.08
    return norm(x, -6)


def sfx_paper_place(seed=202):
    """Đặt tờ giấy xuống bàn: một cú chạm mềm + giấy xẹp."""
    g = rng(seed)
    n = int(0.5 * SR)
    t = np.arange(n) / SR
    thud = np.sin(2 * np.pi * 120 * t) * np.exp(-t * 26) * 0.6
    thud += np.sin(2 * np.pi * 87 * t) * np.exp(-t * 18) * 0.3
    flut = bp(noise(n, g), 900, 5000) * np.exp(-t * 9) * 0.5
    flut *= np.minimum(1, t * 120)
    return norm(thud + flut, -6)


def sfx_folder_open(seed=203):
    """Bìa hồ sơ: mở — bìa cứng trượt + giấy bên trong xào."""
    g = rng(seed)
    n = int(0.75 * SR)
    t = np.arange(n) / SR
    slide = bp(noise(n, g), 300, 2600) * (smooth_rand(n, 12, g, 0.2, 1.0)) * np.exp(-t * 5.5)
    flap = np.sin(2 * np.pi * 150 * t) * np.exp(-t * 30) * 0.35
    paper = bp(noise(n, g), 1500, 6500) * np.exp(-t * 12) * 0.25
    crd = np.zeros(n)
    crd[int(0.42 * SR): int(0.42 * SR) + int(0.08 * SR)] = bp(noise(int(0.08 * SR), g), 700, 3200) * np.hanning(int(0.08 * SR)) * 0.4
    return norm(slide * 0.8 + flap + paper + crd, -6)


def sfx_pin(seed=204):
    """Ghim: tiếng kim loại nhỏ, hai mode cộng hưởng, thân gỗ ngắn."""
    g = rng(seed)
    n = int(0.20 * SR)
    t = np.arange(n) / SR
    click = (np.sin(2 * np.pi * 3150 * t) * np.exp(-t * 90) * 0.5 +
             np.sin(2 * np.pi * 4720 * t) * np.exp(-t * 120) * 0.3)
    click += bp(noise(n, g), 2500, 9000) * np.exp(-t * 200) * 0.4
    body = np.sin(2 * np.pi * 210 * t) * np.exp(-t * 40) * 0.25
    return norm(click + body, -7)


def sfx_collect(seed=205):
    """Thu thập vật chứng: giấy trượt vào hồ sơ + ghi chép + một nốt mềm (không chuông game)."""
    g = rng(seed)
    n = int(1.1 * SR)
    t = np.arange(n) / SR
    x = np.zeros(n)
    slide = bp(noise(n, g), 800, 5000) * np.exp(-t * 6.5) * 0.35
    x += slide
    # bút chì gạch hai nét ngắn (chi tiết người thật, không phải tiếng "ting")
    for st in (0.30, 0.46):
        L = int(0.12 * SR)
        seg = bp(noise(L, rng(int(st * 100) + 9)), 1800, 6500) * np.hanning(L) * 0.22
        i = int(st * SR)
        x[i:i + L] += seg
    # nốt piano rất nhẹ dùng lại chất liệu chủ đề (D4 → A3)
    note = piano_note(440 * 2 ** ((62 - 69) / 12), 0.9, 0.22, seed=88)
    i = int(0.5 * SR)
    x[i:i + len(note)] += note[: max(0, n - i)] * 0.5
    st = to_stereo(x, 0.2, seed=7)
    return norm(st, -6)


def sfx_link_ok(seed=206):
    """Nối đúng: tiếng gỗ nhỏ + quãng năm trong trẻo nhưng rất ngắn."""
    g = rng(seed)
    n = int(0.85 * SR)
    t = np.arange(n) / SR
    knock = np.sin(2 * np.pi * 520 * t) * np.exp(-t * 42) * 0.5
    knock += bp(noise(n, g), 1500, 6000) * np.exp(-t * 150) * 0.3
    tone = (np.sin(2 * np.pi * 587.33 * t) * 0.16 + np.sin(2 * np.pi * 880 * t) * 0.10)
    tone *= np.minimum(1, np.maximum(0, (t - 0.06) * 60)) * np.exp(-np.maximum(0, t - 0.06) * 5.0)
    x = knock + tone
    return norm(x, -7)


def sfx_contradiction(seed=207):
    """Mâu thuẫn: một cú trầm rất nhẹ + hai nốt lệch nửa cung tan dần."""
    g = rng(seed)
    n = int(1.2 * SR)
    t = np.arange(n) / SR
    thud = np.sin(2 * np.pi * 72 * t) * np.exp(-t * 8) * 0.7
    thud += np.sin(2 * np.pi * 108 * t) * np.exp(-t * 10) * 0.25
    a = np.sin(2 * np.pi * 196 * t) * np.exp(-t * 2.2) * 0.12
    b = np.sin(2 * np.pi * 207.65 * t) * np.exp(-t * 2.4) * 0.10
    air = bp(noise(n, g), 300, 2400) * np.exp(-t * 3.5) * 0.08
    return norm(thud + a + b + air, -6)


def sfx_stamp(seed=208):
    """Đóng dấu: mặt bàn gỗ + giấy bị nén."""
    g = rng(seed)
    n = int(0.5 * SR)
    t = np.arange(n) / SR
    body = np.sin(2 * np.pi * 96 * t) * np.exp(-t * 22) * 0.8
    body += np.sin(2 * np.pi * 148 * t) * np.exp(-t * 28) * 0.3
    slap = bp(noise(n, g), 400, 4200) * np.exp(-t * 60) * 0.5
    return norm(body + slap, -5)


def sfx_cassette_click(seed=209):
    """Nút bấm cơ khí của máy cassette: clack hai lớp + lò xo."""
    g = rng(seed)
    n = int(0.55 * SR)
    t = np.arange(n) / SR
    x = np.zeros(n)
    for st, f0, dec, amp in [(0.00, 1800, 120, 0.5), (0.045, 1100, 90, 0.35)]:
        L = int(0.12 * SR)
        seg = (np.sin(2 * np.pi * f0 * np.linspace(0, L / SR, L)) * np.exp(-np.linspace(0, L / SR, L) * dec) * amp)
        seg += bp(noise(L, g), 900, 8000) * np.exp(-np.linspace(0, L / SR, L) * 200) * 0.4
        i = int(st * SR)
        x[i:i + L] += seg
    spring = np.sin(2 * np.pi * 240 * t) * np.exp(-t * 40) * 0.1
    return norm(x + spring, -6)


def sfx_object_place(seed=210):
    """Đặt hiện vật (gốm/kim loại nhỏ) lên gỗ: cộng hưởng ngắn, có 'cạch'."""
    g = rng(seed)
    n = int(0.6 * SR)
    t = np.arange(n) / SR
    x = np.sin(2 * np.pi * 420 * t) * np.exp(-t * 34) * 0.35
    x += np.sin(2 * np.pi * 690 * t) * np.exp(-t * 48) * 0.2
    x += np.sin(2 * np.pi * 132 * t) * np.exp(-t * 20) * 0.4
    x += bp(noise(n, g), 700, 5000) * np.exp(-t * 90) * 0.3
    return norm(x, -6)


def sfx_reveal(seed=211):
    """Hé lộ / mở khoá suy luận: không khí dâng lên rồi một nốt trầm nhẹ."""
    g = rng(seed)
    n = int(1.4 * SR)
    t = np.arange(n) / SR
    air = bp(noise(n, g), 400, 6000)
    air *= np.minimum(1, t / 0.6) * np.exp(-np.maximum(0, t - 0.6) * 2.4) * 0.35
    low = np.sin(2 * np.pi * 98 * t) * np.exp(-t * 3.0) * 0.25
    tone = np.sin(2 * np.pi * 392 * t) * np.exp(-t * 2.0) * 0.07
    st = to_stereo(air + low + tone, 0.4, seed=13)
    return norm(reverb(st, 0.3, dur=1.8, decay=2.6, seed=23), -7)


def sfx_deny(seed=214):
    """Bị từ chối: một tiếng gõ gỗ khô, trầm, không phải tiếng "báo lỗi" kiểu máy.

    Không dùng âm báo, không dùng hai nốt giảm — chỉ là mặt bàn bị gõ một lần và
    một lớp giấy sượt, đủ để người chơi biết câu trả lời không đứng.
    """
    g = rng(seed)
    n = int(0.5 * SR)
    t = np.arange(n) / SR
    # thân gõ: 170 Hz tắt rất nhanh + hài bậc hai
    body = (np.sin(2 * np.pi * 170 * t) * np.exp(-t * 26) * 0.5
            + np.sin(2 * np.pi * 340 * t) * np.exp(-t * 40) * 0.18)
    knock = bp(noise(n, g), 90, 900) * np.exp(-t * 45) * 0.35
    # lớp giấy sượt ngắn phía sau, tạo cảm giác "hồ sơ bị gạt sang bên"
    n2 = int(0.22 * SR)
    t2 = np.arange(n2) / SR
    paper = bp(noise(n2, rng(seed + 1)), 1200, 7000) * np.exp(-t2 * 16) * 0.16
    x = body + knock
    x[int(0.06 * SR):int(0.06 * SR) + n2] += paper
    st = to_stereo(x, 0.25, seed=17)
    return norm(reverb(st, 0.16, dur=0.9, decay=2.2, seed=27), -8)


def sfx_hover(seed=212):
    """Chạm nhẹ: tiếng 'tick' rất khẽ, ngắn, không cao độ rõ."""
    g = rng(seed)
    n = int(0.09 * SR)
    t = np.arange(n) / SR
    x = bp(noise(n, g), 2200, 6000) * np.exp(-t * 140) * 0.5
    x += np.sin(2 * np.pi * 640 * t) * np.exp(-t * 90) * 0.12
    return norm(x, -14)


def sfx_cassette_play(seed=213):
    """Băng chạy: hiss + wow/flutter + cơ cấu quay, 2.4 s, tắt dần."""
    g = rng(seed)
    n = int(2.4 * SR)
    t = np.arange(n) / SR
    hiss = bp(noise(n, g), 1500, 9000) * 0.22
    flutter = 1 + 0.25 * np.sin(2 * np.pi * 0.7 * t) + 0.12 * np.sin(2 * np.pi * 5.3 * t)
    hiss *= flutter
    motor = (np.sin(2 * np.pi * 62 * t) * 0.08 + np.sin(2 * np.pi * 124 * t) * 0.04)
    clunk = np.zeros(n)
    L = int(0.1 * SR)
    clunk[int(0.02 * SR):int(0.02 * SR) + L] = np.sin(2 * np.pi * 900 * np.linspace(0, L / SR, L)) * np.exp(-np.linspace(0, 10, L)) * 0.3
    x = hiss + motor + clunk
    env = np.minimum(1, t / 0.15) * np.minimum(1, np.maximum(0, (2.4 - t) / 0.7))
    return norm(to_stereo(x * env, 0.3, seed=9), -8)


SFX = {
    "paper-flip": sfx_paper_flip,
    "paper-place": sfx_paper_place,
    "folder-open": sfx_folder_open,
    "pin": sfx_pin,
    "collect": sfx_collect,
    "link-ok": sfx_link_ok,
    "contradiction": sfx_contradiction,
    "stamp": sfx_stamp,
    "cassette-click": sfx_cassette_click,
    "cassette-play": sfx_cassette_play,
    "deny": sfx_deny,
    "object-place": sfx_object_place,
    "reveal": sfx_reveal,
    "hover": sfx_hover,
}

# Độ lớn từng lớp (dBFS RMS) — quyết định tương quan khi trộn, không phải gain lúc chạy
RMS_DB = {
    "rain": -21.0,
    "rain-muffled": -25.0,
    "city-far": -29.0,
    "alley-air": -31.0,
    "water-drip": -32.0,
    "room-tone": -30.0,
    "hum-electrical": -38.0,
    "yard-night": -34.0,
    "vent": -33.0,
    "studio-tone": -32.0,
}

AMBIENCE = {
    "rain": lambda: rain_layer(20.0, 11),
    "rain-muffled": lambda: rain_muffled_layer(20.0, 21),
    "city-far": lambda: city_far_layer(24.0, 31),
    "alley-air": lambda: alley_air_layer(20.0, 41),
    "water-drip": lambda: water_drip_layer(24.0, 51),
    "room-tone": lambda: room_tone_layer(20.0, 61),
    "hum-electrical": lambda: hum_layer(20.0, 71),
    "yard-night": lambda: insects_layer(24.0, 81),
    "vent": lambda: vent_layer(20.0, 91),
    "studio-tone": lambda: studio_tone_layer(20.0, 101),
}

MUSIC = {
    "theme-main": lambda: theme_main(46.0),
    "theme-resolution": lambda: theme_resolution(34.0),
}


def main():
    only = None
    if "--only" in sys.argv:
        only = sys.argv[sys.argv.index("--only") + 1]
    if only in (None, "ir"):
        print("IR (reverb chung):")
        h = ir(1.8, 3.0, seed=5)
        write(os.path.join(OUT, "ir", "small-room.ogg"), np.asarray(h, dtype=np.float32), 0.6)
    if only in (None, "ambience"):
        print("Ambience stems:")
        for name, fn in AMBIENCE.items():
            write(os.path.join(OUT, "ambience", f"{name}.ogg"), fn(), 0.72, RMS_DB[name])
    if only in (None, "music"):
        print("Music:")
        for name, fn in MUSIC.items():
            write(os.path.join(OUT, "music", f"{name}.ogg"), fn(), 0.6)
    if only in (None, "sfx"):
        print("SFX:")
        want = None
        if "--name" in sys.argv:
            want = sys.argv[sys.argv.index("--name") + 1].split(",")
        for name, fn in SFX.items():
            if want and name not in want:
                continue
            write(os.path.join(OUT, "sfx", f"{name}.ogg"), fn(), 0.55)


if __name__ == "__main__":
    main()
