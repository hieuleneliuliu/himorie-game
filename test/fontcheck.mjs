import { chromium } from 'playwright-core';
const b = await chromium.launch({ args: ['--no-sandbox'] });
const p = await (await b.newContext({ viewport: { width: 1280, height: 900 } })).newPage();
const failed = [];
p.on('requestfailed', (r) => failed.push(r.url()));
await p.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
await p.waitForTimeout(800);
const res = await p.evaluate(async () => {
  const text = 'Người biến mất ở ngõ 17 · Hà Nội tháng 11 · Đỗ Trung Hiếu · ẩn số 2013 · 23:17 · ừ ữ ỡ ợ ạ ệ ộ ỹ';
  const families = [
    ['Playfair Display', '600'],
    ['Literata', '400'],
    ['Literata', '600'],
    ['Be Vietnam Pro', '400'],
    ['IBM Plex Mono', '400'],
  ];
  const loaded = {};
  for (const [f, w] of families) {
    await document.fonts.load(`${w} 16px "${f}"`, text);
    loaded[`${f} ${w}`] = document.fonts.check(`${w} 16px "${f}"`, text);
  }
  // đo glyph: nếu font thiếu dấu, bề rộng chuỗi sẽ trùng với font dự phòng
  await document.fonts.load('italic 400 16px "Literata"', text);
  const measure = (family, style = 'normal') => {
    const el = document.createElement('span');
    el.style.cssText = `position:absolute;visibility:hidden;display:inline-block;white-space:nowrap;font-size:40px;font-style:${style};font-family:${family}`;
    el.textContent = text;
    document.body.appendChild(el);
    const w = el.getBoundingClientRect().width;
    el.remove();
    return Math.round(w);
  };
  return {
    loaded,
    widths: {
      playfair: measure('"Playfair Display", serif'),
      literata: measure('Literata, serif'),
      sans: measure('"Be Vietnam Pro", sans-serif'),
      mono: measure('"IBM Plex Mono", monospace'),
      fallback: measure('serif'),
      literataItalic: measure('Literata, serif', 'italic'),
    },
    italicLoaded: document.fonts.check('italic 400 16px "Literata"', text),
    faces: [...document.fonts].filter((f) => f.status === 'loaded').map((f) => `${f.family} ${f.weight} ${f.style}`),
  };
});
console.log(JSON.stringify(res, null, 1));
console.log('failed requests:', failed);
await b.close();
