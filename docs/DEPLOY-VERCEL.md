# Deploy Vercel + 2 lớp bảo vệ mã + chống DDoS — HIMORIE · Hồ sơ 001

**Cập nhật:** 2026-12-21 · **Trạng thái:** production đã deploy bản **đã làm rối**, đã kiểm tra bằng Playwright trên URL thật.

## URL

| Loại | URL |
| --- | --- |
| **Production (dùng cái này)** | **https://himorie.vercel.app** |
| Deployment hiện tại | https://himorie-mnqtfi8bj-hieuleneliulius-projects.vercel.app |
| Project / Team | `himorie` / `hieuleneliulius-projects` (hobby) |

Trang quản trị: https://vercel.com/hieuleneliulius-projects/himorie

## 1. Hai lớp bảo vệ mã nguồn

Đây là **bảo vệ phía client** — nó nâng chi phí đọc/dịch ngược, không phải "không thể crack". Giới hạn này nói rõ ở mục 4.

| Lớp | Làm gì | Kết quả |
| --- | --- | --- |
| **Lớp 1 — Vite/Rolldown** (có sẵn) | minify + mangle, xoá comment, gộp module | `738 KB` JS, brotli `174 KB` |
| **Lớp 2 — `scripts/obfuscate.mjs`** | đưa **toàn bộ** string literal vào một mảng mã hoá base64 (rotate + shuffle + wrapper function), làm phẳng control-flow 12%, đổi mọi định danh sang hex `_0x…`, `simplify`, không sourcemap | `1 659 KB` JS, brotli `512 KB` |

Cấu hình lớp 2 (trong `scripts/obfuscate.mjs`): `stringArrayThreshold: 1` (không sót literal nào), `stringArrayEncoding: ['base64']`, `controlFlowFlatteningThreshold: 0.12`, `identifierNamesGenerator: 'hexadecimal'`, `renameGlobals: false`, `renameProperties: false`, `selfDefending/debugProtection: false` (hai cái này hay làm treo máy người chơi, không thêm bảo mật thật).

Kiểm chứng trên bundle **đang phục vụ ở production**:

```
$ curl -s https://himorie.vercel.app/ | grep -o 'assets/[^"]*\.js'
assets/index-Ca3Qzc12-obf.d2f51078.js

grep trong bundle: zolpidem → 0 · "Hạc Vàng" → 0 · "Nguyễn Minh Khải" → 0 · "Thu thập vật chứng" → 0
đầu file: (function(_0x37da7f,_0xb9cd76){function _0x1d11ae(…){return _0x47c1(…)}…
```

## 2. Header bảo mật (đặt trong `deploy/vercel.json`)

`content-security-policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' blob:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'` · `x-content-type-options: nosniff` · `x-frame-options: DENY` · `referrer-policy: strict-origin-when-cross-origin` · `permissions-policy: geolocation=(), microphone=(), camera=()` · `cross-origin-opener-policy: same-origin` · `strict-transport-security: max-age=63072000; includeSubDomains; preload`

CSP không có `unsafe-inline` cho script, không CDN ngoài — nghĩa là chèn script lạ vào trang gần như không có đường. Đã kiểm tra header này **có thật trên production** và **game vẫn chạy bình thường dưới CSP** (xem mục 5).

## 3. Chống DDoS (Vercel Firewall — cấu hình thật, đã publish)

```
$ vercel firewall status --scope hieuleneliulius-projects
Firewall        Enabled
Mitigations     Active        ← DDoS mitigation tự động của Vercel (tầng platform)
Attack Mode     Off
Rules           2 active, 0 inactive
Bot Protection  Log
AI Bots         Allow
OWASP           Off
```

| Hạng mục | Trạng thái | Ghi chú |
| --- | --- | --- |
| System mitigations (DDoS tự động) | **Active** | Vercel tự bật cho mọi deployment; đây là lớp chống DDoS thật sự |
| Rule `Gioi han tai theo IP` | **Bật** | rate limit **1000 request / 60 s / IP**, vượt → `challenge` |
| Rule `Chan phuong thuc ghi` | **Bật** | deny `POST/PUT/PATCH/DELETE` — site tĩnh không có API nên không cần |
| Bot Protection (managed) | **Log** | đã thử `Challenge`: nó trả `429 Vercel Security Checkpoint` cho mọi client không phải trình duyệt thật (curl, headless, trình duyệt tắt JS) → hạ về `Log` để không chặn oan người chơi |
| Attack Mode | **Off** | bật khi bị tấn công thật: `vercel firewall attack-mode enable` (challenge 100% request), tắt lại bằng `… attack-mode disable` |
| OWASP Core Ruleset | Không bật được | API trả `OWASP Core Ruleset requires an Enterprise plan` |
| IP bypass | Không có | `IP Bypass is unavailable for team … Pro and Enterprise plans include it` |

Đã kiểm chứng live: `GET /` → `200`, `GET /art/evidence/m01.webp` → `200`, `POST /` → `403`.

**Vì sao 1000 req/phút chứ không thấp hơn:** lần đầu mình đặt 240/phút và **chính IP của máy kiểm thử bị 429** sau vài lượt chạy Playwright. Người dùng thật ở Việt Nam thường đi qua NAT/CGNAT dùng chung, nên ngưỡng thấp sẽ chặn oan cả một nhóm người. 1000/phút vẫn cắt được flood (một người chơi bình thường chỉ tạo ~30–60 request mỗi phút).

## 4. Những gì KHÔNG làm được (nói thẳng)

- **Không thể "không crack" một game chạy hoàn toàn trên trình duyệt.** Toàn bộ JS, toàn bộ dữ liệu vụ án (66 vật chứng, thoại, 12 mối liên hệ, 5 kết cục) buộc phải nằm trong bundle để chơi offline. Lớp 2 khiến việc đọc trở nên rất tốn công (string array + control-flow flattening + hex names), nhưng người có đủ kiên nhẫn vẫn lấy được.
- Muốn **giấu thật** đáp án/kết cục thì phải chuyển phần kết luận sang server (API + kiểm tra phía server). Đó là đổi kiến trúc, cần backend và sẽ làm game phụ thuộc mạng — mình chưa làm vì nằm ngoài yêu cầu "deploy + bảo vệ".
- **DDoS:** lớp phòng thủ thật là hạ tầng Vercel (anycast + system mitigations + challenge). Rate limit chỉ là backstop; gói Hobby không có WAF OWASP hay IP bypass.
- Giới hạn gói hobby: domain production công khai, không mật khẩu, không chặn theo quốc gia.

## 5. Kiểm thử lại TOÀN BỘ trên bản đã làm rối

Chạy qua `node scripts/serve-deploy.mjs 5173` — tức là phục vụ đúng `deploy/` (bản đã làm rối + CSP), không phải dev server:

| Bài test | Kết quả |
| --- | --- |
| `logic-audit` | AUDIT PASS (0 lỗi) |
| `evidence-assets` | **PASS 86 / FAIL 0** |
| `golden` | 66/66 vật chứng · **SCORE 99 · `end-huyen-thoai`** |
| `interro-full` | 6 nhân vật · 104 lượt chủ đề · 34 đối chất · nhánh rỗng 0 |
| `persist` | PASS 28 / FAIL 0 |
| `summary` | PASS 58 / FAIL 0 |
| `fresh` | 10/10 |
| `smoke` / `play` | không lỗi · 46/60 clue · score 25 · `end-ngoai-cuoc` |
| `path` | mở khoá đúng · 8 hotspot `nhamo` |
| `polish` | 22 dòng · 13 khối "vì sao" · 0 khoá |
| `mobile` | tràn ngang 0 px · không lỗi |
| `audio-e31` | **không chạy được trên bản production**: probe `window.__audioProbe` chỉ tồn tại khi `import.meta.env.DEV` (đúng thiết kế, không phải lỗi mới). Thay bằng kiểm ở mức mạng: bật tiếng ở trang Hướng dẫn → engine tải thêm 2 file `.ogg`, tổng **8/8 request audio = 200**, đúng `audio/ogg` |
| `tsc -b --force` / `oxlint` | 0 lỗi / **0 error, 36 warning** (baseline giữ nguyên) |

Kiểm tra trên **URL production** (`npm run deploy:check`):
trang chủ `200` (networkidle 1,0 s) · ảnh **31/31 = 200** (`image/webp`, `image/jpeg`) · audio **8/8 = 200** (`audio/ogg`) · font **10/10 = 200** · hotspot bãi xe 10 (gốc) / 4 (góc cận cảnh) · inspector `m01`, `f01` render `1300×1300` · ảnh hỏng 0 · request lỗi 0 · console error 0 · mobile 390×844 tràn ngang **0 px** · header bảo mật đủ 5/5.

Ảnh chụp: `test/shots/deploy/` — `01-landing`, `02-scene-baixe`, `03-scene-baixe-corner`, `03b-scene-hotspots`, `03c-scene-hotspot-dialog`, `04-evidence-index`, `05-inspector-m01`, `06-inspector-f01`, `07-audio-huong-dan`, `08-mobile-scene`, `09-mobile-inspector`.

## 6. Chi phí của lớp 2

| | Trước | Sau |
| --- | --- | --- |
| JS (raw) | 738 KB | 1 659 KB |
| JS (brotli, tải thật) | 174 KB | 512 KB |
| Thời gian build thêm | — | ~7 s (làm rối) |
| Ảnh / audio | không đổi | không đổi (chỉ làm rối JS) |

## 7. Lệnh deploy lại (đã gộp bước làm rối)

```bash
cd /home/user/himorie
npm run build              # tsc -b && vite build
npm run deploy:prepare     # tạo deploy/ (bỏ art/masters, sinh vercel.json) + tự làm rối
vercel deploy --prod --yes --archive=tgz \
  --scope hieuleneliulius-projects --name himorie
npm run deploy:check       # Playwright kiểm tra URL production
```

Debug khi cần đọc lỗi trong bundle: `SKIP_OBF=1 npm run deploy:prepare` (bỏ lớp 2).
Chạy thử bản deploy ở máy: `npm run deploy:serve` → http://localhost:5173 (có CSP như production).
Firewall: `vercel firewall status|diff|publish|attack-mode enable|managed-rulesets list`.
