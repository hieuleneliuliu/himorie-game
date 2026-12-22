# Kiểm thử bằng Playwright

Cần một lần cài trình duyệt headless:

```bash
npm i -D playwright-core
npx playwright-core install chromium
npm run dev          # terminal khác, cổng 5173
```

| Script | Việc nó làm |
| --- | --- |
| `smoke.mjs` | Đi qua toàn bộ giao diện: landing, tổng quan, 3 hiện trường, 8 tab, thẩm vấn. Báo lỗi console. |
| `play.mjs` | Một lượt chơi đầy đủ bằng thao tác người chơi (không đọc đáp án), kết thúc bằng việc đọc localStorage. |
| `path.mjs` | Kiểm tra riêng chuỗi mở khoá phòng 02 (Nguyệt → Cúc → Bảo → `nhamo`). Đây là chốt dễ hỏng nhất. |
| `golden.mjs` | Chơi theo đáp án đúng, kiểm tra điểm và kết thúc sinh ra. Hiện cho **66/66 vật chứng · 99/100 · `end-huyen-thoai`**. |
| `mobile.mjs` | Ảnh chụp ở 390×844 cho landing, tổng quan, hiện trường, bảng ghim, nhân vật, thẩm vấn. |
| `polish.mjs` | Bảng ghim (tìm kiếm, lọc, dạng danh sách, nối thẻ) và tab dòng thời gian. |
| `interro.mjs` | Thẩm vấn: đưa vật chứng đúng/sai, thái độ thay đổi, chủ đề nhánh mới. |
| `interro-full.mjs` | Đi hết mọi nhánh thẩm vấn qua giao diện: 6 nhân vật · 80 lượt chủ đề · 34 lượt đối chất · phải 0 nhánh rỗng. |
| `logic-audit.mjs` | Audit dữ liệu vụ án (không cần dev server): tham chiếu treo, nguồn vật chứng, cờ/chủ đề không mở được, timeline, mâu thuẫn, kết thúc, chặng suy luận, hồ sơ nhân vật. |
| `shots.mjs` | Chụp landing, bàn điều tra, hồ sơ nhân vật mở dần, và ghi chú *đọc lại* hiện trường. |
| `persist.mjs` | **28 bài** về lưu/khôi phục: reload, mở lại trình duyệt, xoá dữ liệu, JSON hỏng, bản save phiên bản mới, localStorage bị chặn, hai tab cùng lúc. |
| `summary.mjs` | QA màn tổng kết + PNG: số liệu phải khớp `scoreCase` ở 3 trạng thái, không dòng chữ nào tràn khung, xuất ảnh không đổi save, không còn nội dung nộp bài, PC + mobile (**58**). |
| `make-docs.mjs` | Tạo lại 3 ảnh mẫu trong `docs/` từ một lượt chơi thật (không dùng số liệu giả). |
| `seed-save.mjs` | Sinh save “đã hoàn thành” từ chính dữ liệu vụ án (không bịa số liệu) cho test giao diện. |
| `helpers.mjs` | Thao tác khám hiện trường thật (mở vị trí → bấm *Thu thập vật chứng*), vì giao diện không còn nút thu thập tất cả. Kèm `clueIndex()` tra nguồn từng vật chứng. |
| `fresh.mjs` | Kiểm toán **người chơi mới**: localStorage trắng, không seed, không mở khoá bằng cờ. Ghi lại tab, hiện trường còn phong toả, chủ đề khoá, hành vi hỏi lại, và dấu ✓ sau khi tải lại. Ảnh lưu ở `test/shots/fresh-*.png`. |

Ảnh chụp ghi vào `/tmp/shots/`.

Bộ kiểm thử API/cuộc thi của bản nháp đã được xoá cùng server và `parked/` khi sản phẩm
chuyển sang mô hình một vụ án.
