import { useState } from 'react';
import { CASE_ID, theCase } from '../data/cases';
import { useGame } from '../state/game';
import { Credit, Icon, Stamp } from './ui';

// Màn mở đầu: một tấm ảnh ngõ 17 lúc mưa đêm, một tấm biển hồ sơ, và đúng hai lựa chọn.
export function Landing({ onStart }: { onStart: () => void }) {
  const { state, dispatch, xpFor, title } = useGame();
  const [name, setName] = useState(state.player.name);
  const [naming, setNaming] = useState(false);
  const xp = xpFor(CASE_ID);
  const c = theCase;

  const begin = () => {
    if (name.trim()) dispatch({ type: 'player', name: name.trim() });
    onStart();
  };

  return (
    <div className="relative">
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative isolate overflow-hidden">
        {/* Hai lần dựng máy cho một con ngõ: khung ngang cho màn rộng, khung dọc cho điện thoại
            (cùng địa điểm, hướng máy khác — không phải ảnh crop lại) */}
        <picture>
          <source media="(max-width: 640px)" srcSet="/art/scenes/alley-entry-sm.jpg" />
          <img
            src="/art/ngo17-night.jpg"
            alt="Ngõ 17 Tân Hòa lúc mưa đêm: đèn đường vàng, tường gạch cũ, một cửa sổ còn sáng trên tầng bốn"
            className="absolute inset-0 h-full w-full object-cover object-[50%_62%] opacity-[0.9]"
            fetchPriority="high"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-ink/45" />
        <div className="pointer-events-none absolute inset-0 rain opacity-40" />

        <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-16 sm:pt-24 lg:grid-cols-[1.15fr_0.85fr] lg:pb-24">
          <div>
            <div className="animate-fadeIn mb-6 flex flex-wrap items-center gap-3 [animation-delay:80ms]">
              <span className="kicker">Hồ sơ {c.number}</span>
              <span className="h-px w-8 bg-brass/50" />
              <Stamp tone="blood">Mật</Stamp>
            </div>

            <p className="animate-fadeIn font-mono text-[11px] uppercase tracking-[0.42em] text-brass/90 [animation-delay:220ms]">Himorie · Hồ sơ mật</p>
            <h1 className="animate-sheet mt-3 t-display text-[2.6rem] sm:text-6xl lg:text-[4.2rem] [animation-delay:300ms]">
              Người biến mất
              <span className="block text-bone/85">ở ngõ 17</span>
            </h1>

            <div className="animate-fadeIn mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10.5px] uppercase tracking-[0.2em] text-ash [animation-delay:520ms]">
              <span>Hà Nội</span>
              <span className="text-steel">/</span>
              <span>Tháng 11 · 2025</span>
              <span className="text-steel">/</span>
              <span>Ngõ 17 Tân Hòa · Hai Bà Trưng</span>
            </div>

            <div className="animate-lineIn mt-7 max-w-xl border-l border-ember/50 pl-5 [animation-delay:640ms]">
              <p className="font-serif text-[16.5px] leading-[1.75] text-bone/90">
                Ba ngày sau khi Nguyễn Minh Khải mất tích, người ta phá cửa căn phòng số 04. Cửa khoá từ bên trong. Đồng hồ
                treo tường dừng ở 23:17. Trên bàn còn một tách trà ấm.
              </p>
              <p className="mt-3 text-[13px] leading-relaxed text-ash">
                Không có dấu vết ẩu đả. Không có dấu chân lạ. Chỉ có một cuộn băng không nhãn — và một tấm ảnh năm người,
                trong đó bốn người vẫn còn sống.
              </p>
            </div>

            <div className="animate-fadeUp mt-9 flex flex-col gap-3 sm:flex-row sm:items-center [animation-delay:820ms]">
              <button onClick={begin} className="btn btn-solid !px-7 !py-3.5 text-[11.5px]" data-start>
                Bắt đầu điều tra
                <Icon name="arrow" className="h-4 w-4" />
              </button>
              <button onClick={() => setNaming((v) => !v)} className="btn btn-ghost !px-5 !py-3.5">
                <Icon name="user" className="h-3.5 w-3.5" />
                {state.player.name || 'Chế độ khách'}
              </button>
            </div>

            {naming && (
              <div className="mt-4 max-w-sm animate-fadeUp border border-steel/50 bg-coal/95 p-4">
                <label className="label mb-2 block">Tên điều tra viên (lưu trên thiết bị này)</label>
                <div className="flex gap-2">
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value.slice(0, 24))}
                    placeholder="Ví dụ: Minh Khải"
                    className="w-full border border-steel/60 bg-ink px-3 py-2 text-sm text-ivory outline-none focus:border-brass/70"
                  />
                  <button
                    onClick={() => {
                      dispatch({ type: 'player', name: name.trim() || 'Điều tra viên ẩn danh' });
                      setNaming(false);
                    }}
                    className="btn btn-primary !px-3"
                  >
                    Lưu
                  </button>
                </div>
                <p className="mt-2 text-[11px] leading-relaxed text-ash">
                  Không cần tài khoản. Toàn bộ tiến độ nằm trong trình duyệt của bạn.
                </p>
              </div>
            )}

            {state.player.name && (
              <div className="mt-6 inline-flex items-center gap-3 border border-steel/40 bg-coal/60 px-3 py-2">
                <span className="hud-line">Điều tra viên</span>
                <span className="font-serif text-sm text-brass">{state.player.name}</span>
                <span className="h-3 w-px bg-steel/60" />
                <span className="font-mono text-[10px] text-ash">{xp} XP · {title.name}</span>
              </div>
            )}
          </div>

          {/* Tấm biển hồ sơ */}
          <aside className="animate-sheet self-start border border-steel/40 bg-coal/70 p-5 lg:mt-8 [animation-delay:420ms]">
            <div className="flex items-start justify-between">
              <div>
                <div className="kicker">Bảng niêm phong</div>
                <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-ivory">HS-001 / TTHN</div>
              </div>
              <Stamp tone="blood">Mật</Stamp>
            </div>

            <div className="mt-4 space-y-3 text-[12px] text-bone/75">
              {[
                ['Đối tượng', 'Nguyễn Minh Khải — 32 tuổi'],
                ['Nghề nghiệp', 'Cựu phóng viên điều tra'],
                ['Nơi ở', 'Phòng 04, tầng 4, khu B, tập thể 17'],
                ['Mất tích', '23:00 · 17/11/2025'],
                ['Hiện trường', 'Khoá trái từ bên trong'],
              ].map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-4 border-b border-steel/25 pb-2 last:border-0">
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-ash">{k}</span>
                  <span className="text-right text-[12px] text-bone/85">{v}</span>
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-end justify-between gap-3 border-t border-steel/30 pt-4">
              <p className="max-w-[70%] font-serif text-[12.5px] italic leading-[1.65] text-bone/60">
                Hồ sơ dày {c.clues.length} phiếu vật chứng. Không phiếu nào tự nói ra điều gì.
              </p>
              <span className="stamp border-blood/60 text-[8px] text-ember">niêm phong</span>
            </div>
          </aside>
        </div>
      </section>

      {/* ── DẢI HỒ SƠ ────────────────────────────────────────── */}
      <div className="relative border-y border-steel/25 bg-ink/85">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 gap-y-2 px-5 py-3">
          {[
            'Hồ sơ 001 · Ngõ 17',
            'Cửa khoá từ bên trong',
            'Đồng hồ dừng 23:17',
            'Tách trà còn ấm',
            'Một cuộn băng không nhãn',
          ].map((t) => (
            <span key={t} className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-ash/80">
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* ── BA LỐI VÀO HỒ SƠ ─────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-5 py-14">
        <div className="mb-7 flex items-end justify-between border-b border-steel/30 pb-3">
          <div>
            <div className="kicker">Bắt đầu từ đâu</div>
            <h2 className="mt-1 font-serif text-2xl text-ivory">Ba lối vào cùng một vụ án</h2>
          </div>
          <span className="hud-line hidden sm:block">Một lượt chơi · không có đáp án sẵn</span>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              icon: 'search',
              title: 'Căn phòng khoá trái',
              text: 'Bốn hiện trường, từng vị trí phải tự mở ra. Có thứ chỉ đọc được sau khi bạn đã biết chuyện khác.',
              note: '13 – 17 điểm khảo sát mỗi nơi',
            },
            {
              icon: 'chat',
              title: 'Sáu người, sáu im lặng',
              text: 'Không ai khai hết lần đầu. Đưa đúng vật chứng, đúng lúc — lời khai sẽ đổi, và người ta sẽ đổi cách nhìn bạn.',
              note: '40 chủ đề · mở dần theo tiến trình',
            },
            {
              icon: 'pin',
              title: 'Không ai nối hộ bạn',
              text: 'Bảng ghim, dòng thời gian, tám chặng suy luận. Kết luận chỉ đứng vững nếu bạn tự chứng minh từng bước.',
              note: 'Điểm điều tra là của riêng bạn',
            },
          ].map((f) => (
            <article key={f.title} className="plate-lift group p-5">
              <Icon name={f.icon} className="h-4 w-4 text-brass/80" />
              <h3 className="mt-4 font-serif text-lg text-ivory">{f.title}</h3>
              <p className="mt-2 text-[12.5px] leading-relaxed text-bone/70">{f.text}</p>
              <div className="mt-4 font-mono text-[9px] uppercase tracking-[0.18em] text-ash">{f.note}</div>
            </article>
          ))}
        </div>
      </section>

      {/* ── CREDIT ───────────────────────────────────────────── */}
      <section className="border-t border-steel/25 bg-coal/40">
        <div className="mx-auto max-w-6xl px-5 py-10">
          <Credit />
        </div>
      </section>
    </div>
  );
}
