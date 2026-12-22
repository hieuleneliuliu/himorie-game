/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Bảng màu hồ sơ: noir + giấy cũ, nhấn màu rượu vang
        ink: '#08080a',
        coal: '#101216',
        soot: '#171a1f',
        graphite: '#22262c',
        steel: '#333840',
        ash: '#8c8878',
        bone: '#d6cebc',
        paper: '#e7ddc6',
        ivory: '#f5f0e4',
        blood: '#5e1a24',
        ember: '#7b2531',
        brass: '#b79b6c',
        moss: '#4b5344',
        olive: '#5a6250',
      },
      fontFamily: {
        // Biên tập: Literata — thân hồ sơ, lời khai, trích dẫn
        serif: ['Literata', 'Georgia', '"Times New Roman"', 'serif'],
        // Hiển thị: Playfair Display — tên game, tên vụ án, tiêu đề chương
        display: ['"Playfair Display"', 'Literata', 'Georgia', 'serif'],
        sans: ['"Be Vietnam Pro"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'Menlo', 'monospace'],
      },
      letterSpacing: {
        hud: '0.20em',
        title: '-0.01em',
      },
      boxShadow: {
        file: '0 30px 70px -28px rgba(0,0,0,0.9)',
        pin: '0 2px 10px rgba(0,0,0,0.6)',
        desk: 'inset 0 1px 0 rgba(245,240,228,0.04), 0 24px 60px -32px #000',
        lamp: '0 0 120px -20px rgba(183,155,108,0.18)',
      },
      keyframes: {
        fadeUp: { '0%': { opacity: '0', transform: 'translateY(14px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        // đổi góc nhìn: ảnh hiện ra như tờ giấy được đặt xuống, không phải slideshow
        plateIn: { '0%': { opacity: '0', transform: 'scale(1.015)' }, '100%': { opacity: '1', transform: 'scale(1)' } },
        fileIn: { '0%': { opacity: '0', transform: 'translateY(18px) rotate(-0.6deg) scale(0.99)' }, '100%': { opacity: '1', transform: 'translateY(0) rotate(0) scale(1)' } },
        slideIn: { '0%': { opacity: '0', transform: 'translateX(-10px)' }, '100%': { opacity: '1', transform: 'translateX(0)' } },
        flicker: { '0%,100%': { opacity: '0.9' }, '50%': { opacity: '0.62' } },
        pinIn: { '0%': { opacity: '0', transform: 'scale(0.7) rotate(-8deg)' }, '100%': { opacity: '1', transform: 'scale(1) rotate(0)' } },
        drift: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-6px)' } },
        rainShift: { '0%': { backgroundPosition: '0 0, 0 0' }, '100%': { backgroundPosition: '120px 900px, 60px 700px' } },
        thread: { '0%': { strokeDashoffset: '240' }, '100%': { strokeDashoffset: '0' } },
        // ── Hệ chuyển động E2 ───────────────────────────────────────────
        // Tài liệu được đặt lên bàn: rơi nhẹ + nghiêng rồi thẳng lại
        sheet: {
          '0%': { opacity: '0', transform: 'translateY(-18px) rotate(-1.4deg) scale(0.985)' },
          '60%': { opacity: '1' },
          '100%': { opacity: '1', transform: 'translateY(0) rotate(0) scale(1)' },
        },
        // Con dấu / tem mật đóng xuống
        stamp: {
          '0%': { opacity: '0', transform: 'scale(1.35) rotate(-6deg)' },
          '70%': { opacity: '1', transform: 'scale(0.96) rotate(1deg)' },
          '100%': { opacity: '1', transform: 'scale(1) rotate(0)' },
        },
        // Dòng chữ hiện dần từ trái (dùng cho lời khai, biên bản)
        lineIn: {
          '0%': { opacity: '0', clipPath: 'inset(0 100% 0 0)' },
          '100%': { opacity: '1', clipPath: 'inset(0 0 0 0)' },
        },
        // Vật chứng mới: hiện ra kèm nhịp sáng ngắn rồi ổn định
        reveal: {
          '0%': { opacity: '0', transform: 'scale(0.96)', filter: 'brightness(1.6)' },
          '55%': { opacity: '1', filter: 'brightness(1.15)' },
          '100%': { opacity: '1', transform: 'scale(1)', filter: 'brightness(1)' },
        },
        // Mâu thuẫn: một nhịp viền, không rung, không lặp
        clash: {
          '0%': { boxShadow: 'inset 0 0 0 1px rgba(123,37,49,0)' },
          '35%': { boxShadow: 'inset 0 0 0 2px rgba(123,37,49,0.9)' },
          '100%': { boxShadow: 'inset 0 0 0 1px rgba(123,37,49,0.35)' },
        },
        // Cột mốc thời gian vừa được chốt: trượt vào khe
        snap: {
          '0%': { opacity: '0', transform: 'translateX(-14px)' },
          '70%': { transform: 'translateX(2px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        // Màn kết luận: từng mục hiện như trang báo cáo được lật
        turn: {
          '0%': { opacity: '0', transform: 'translateY(20px) rotateX(-8deg)' },
          '100%': { opacity: '1', transform: 'translateY(0) rotateX(0)' },
        },
      },
      animation: {
        fadeUp: 'fadeUp .5s cubic-bezier(.2,.8,.2,1) both',
        fadeIn: 'fadeIn .6s ease both',
        plateIn: 'plateIn .42s cubic-bezier(.22,.8,.2,1) both',
        fileIn: 'fileIn .42s cubic-bezier(.2,.8,.2,1) both',
        slideIn: 'slideIn .32s cubic-bezier(.2,.8,.2,1) both',
        flicker: 'flicker 5s ease-in-out infinite',
        pinIn: 'pinIn .35s cubic-bezier(.2,.9,.3,1.2) both',
        drift: 'drift 8s ease-in-out infinite',
        rainShift: 'rainShift 14s linear infinite',
        sheet: 'sheet .52s cubic-bezier(.18,.9,.24,1) both',
        stamp: 'stamp .3s cubic-bezier(.2,.9,.3,1.3) both',
        lineIn: 'lineIn .5s cubic-bezier(.2,.8,.2,1) both',
        reveal: 'reveal .46s cubic-bezier(.2,.8,.2,1) both',
        clash: 'clash .42s ease-out both',
        snap: 'snap .34s cubic-bezier(.2,.8,.2,1) both',
        turn: 'turn .5s cubic-bezier(.2,.8,.2,1) both',
      },
    },
  },
  plugins: [],
}
