import { useState } from 'react';
import { clearHimorieStorage, useGame } from '../state/game';
import { Credit, Icon, Modal, SectionTitle, cx } from './ui';
import {
  cue,
  playZone,
  previewStem,
  setMuted,
  sfxList,
  stemList,
  stopAll,
  stopPreview,
  zoneList,
  type Zone,
} from '../lib/audio';

export function HowTo({ onBack }: { onBack: () => void }) {
  const { state, dispatch, storageOk, loadSource } = useGame();
  const [confirmWipe, setConfirmWipe] = useState(false);
  const [zone, setZone] = useState<string | null>(null);
  const [wiped, setWiped] = useState(false);
  return (
    <div className="mx-auto max-w-3xl px-5 py-10">
      <button onClick={onBack} className="hud-line mb-4 flex items-center gap-1.5 hover:text-brass">
        <Icon name="back" className="h-3 w-3" /> Quay lại
      </button>
      <div className="kicker">Hướng dẫn</div>
      <h1 className="mb-2 mt-1 font-serif text-3xl text-ivory">Cách chơi</h1>
      <p className="mb-8 text-[13.5px] leading-relaxed text-bone/75">
        Đây không phải game đố vui. Không có nút “xem đáp án”, không có may mắn. Mọi kết luận đều phải suy ra được từ
        những gì có trong hồ sơ. Nếu bạn kết luận sai, hệ thống sẽ chỉ ra bạn đã bỏ sót vật chứng nào.
      </p>

      {[
        {
          n: '01', t: 'Khám nghiệm hiện trường',
          d: 'Mỗi hiện trường là một bản vẽ ký hoạ. Nhấp vào từng vị trí để phóng to và thu thập vật chứng. Một số vị trí chỉ có nghĩa khi bạn đã có vật chứng khác — và một số hiện trường bị phong toả cho tới khi bạn có đủ căn cứ để xin lệnh khám xét.',
        },
        {
          n: '02', t: 'Thẩm vấn & đối chất',
          d: 'Chọn hướng hỏi: quan hệ, thời gian, hành vi, vật chứng. Không ai khai hết chỉ vì bạn hỏi đúng một câu. Nhưng khi bạn đặt đúng vật chứng lên bàn, lời khai sẽ thay đổi — và một số chủ đề mới chỉ mở ra sau cú bẻ gãy đầu tiên.',
        },
        {
          n: '03', t: 'Bảng ghim chứng cứ',
          d: 'Kéo thẻ để sắp xếp, chạm hai thẻ để nối. Chỉ những liên hệ có cơ sở thật mới được tính vào điểm suy luận. Một liên hệ sai không bị phạt, nhưng cũng không mở ra thông tin gì.',
        },
        {
          n: '04', t: 'Đối chiếu lời khai',
          d: 'Chọn hai phát biểu mâu thuẫn nhau. Mâu thuẫn chỉ có giá trị khi hai bên nói về cùng một sự việc và thật sự loại trừ nhau. Đây là nguồn thông tin mạnh nhất trong hồ sơ.',
        },
        {
          n: '05', t: 'Dòng thời gian',
          d: 'Sắp xếp các mốc sự kiện. Chú ý phân biệt dữ liệu xác thực (camera, log thiết bị) với lời khai. Chính khoảng trống giữa hai loại dữ liệu là chỗ giấu sự thật.',
        },
        {
          n: '06', t: 'Giám định & kết luận',
          d: 'Một số vật chứng cần qua phòng phân tích: phục hồi băng từ, giám định nét chữ, đối chiếu mẫu. Cuối cùng, bạn trả lời 8 câu hỏi kết luận. Điểm số chia theo 5 mục: manh mối, suy luận, mâu thuẫn, dòng thời gian và độ chính xác kết luận.',
        },
      ].map((s) => (
        <div key={s.n} className="mb-3 flex gap-4 border border-steel/30 bg-coal/40 p-4">
          <span className="font-serif text-2xl leading-none text-ember/70">{s.n}</span>
          <div>
            <h3 className="font-serif text-base text-ivory">{s.t}</h3>
            <p className="mt-1 text-[12.5px] leading-relaxed text-bone/70">{s.d}</p>
          </div>
        </div>
      ))}

      <div className="mt-8 border border-steel/40 bg-coal/40 p-4">
        <div className="label mb-2">Lưu & khôi phục</div>
        <p className="text-[12px] leading-relaxed text-bone/70">
          Toàn bộ tiến độ được lưu tự động trong trình duyệt của bạn (localStorage). Đóng tab, mở lại — bạn sẽ tiếp tục
          đúng chỗ đã dừng. Không cần tài khoản, không có bước đăng ký nào. Khi phá xong vụ án, màn tổng kết cho phép
          tải ảnh PNG để lưu lại toàn bộ kết quả điều tra.
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="hud-line">Âm thanh</span>
          <button
            onClick={() => dispatch({ type: 'settings', patch: { sound: !state.settings.sound } })}
            data-sound-toggle
            className={cx('border px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors', state.settings.sound ? 'border-brass/60 text-brass' : 'border-steel/50 text-ash hover:text-bone')}
          >
            {state.settings.sound ? 'đang bật' : 'đang tắt'}
          </button>
        </div>

        {/* Bàn trộn: master · nhạc · không gian · hiệu ứng, mỗi bus có công tắc riêng */}
        <div className="mt-3 grid gap-2 border border-steel/30 bg-ink/40 p-3" data-mixer>
          <div className="flex items-center justify-between">
            <span className="label !mb-0">Bàn trộn âm thanh</span>
            <button
              onClick={() => dispatch({ type: 'settings', patch: { sound: !state.settings.sound } })}
              className={cx('font-mono text-[9px] uppercase tracking-[0.14em]', state.settings.sound ? 'text-moss' : 'text-ember')}
            >
              {state.settings.sound ? '● đang phát' : '○ đã tắt'}
            </button>
          </div>
          {[
            { key: 'volume' as const, label: 'Tổng', hint: 'master' },
            { key: 'music' as const, label: 'Nhạc', hint: 'piano · theme', on: 'musicOn' as const },
            { key: 'ambience' as const, label: 'Không gian', hint: 'mưa · phòng · sân', on: 'ambienceOn' as const },
            { key: 'sfx' as const, label: 'Hiệu ứng', hint: 'giấy · ghim · dấu' },
          ].map((row) => (
            <label key={row.key} className="grid grid-cols-[86px_1fr_80px_34px] items-center gap-2">
              <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-ash">
                {row.label}
                <span className="ml-1 block text-[7.5px] text-steel">{row.hint}</span>
              </span>
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={Math.round((state.settings[row.key] ?? 0.6) * 100)}
                onChange={(e) => dispatch({ type: 'settings', patch: { [row.key]: Number(e.target.value) / 100 } })}
                aria-label={`Âm lượng ${row.label}`}
                data-volume={row.key}
                className="h-1 w-full appearance-none bg-steel/60 accent-brass"
              />
              {row.on ? (
                <button
                  data-bus-toggle={row.key}
                  onClick={() => dispatch({ type: 'settings', patch: { [row.on]: !state.settings[row.on] } })}
                  className={cx(
                    'border px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.1em] transition-colors',
                    state.settings[row.on] ? 'border-moss/50 text-moss' : 'border-steel/50 text-steel hover:text-bone',
                  )}
                >
                  {state.settings[row.on] ? 'bật' : 'tắt'}
                </button>
              ) : (
                <span />
              )}
              <span className="text-right font-mono text-[9px] text-bone/70">
                {Math.round((state.settings[row.key] ?? 0.6) * 100)}
              </span>
            </label>
          ))}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <button
              onClick={() => dispatch({ type: 'settings', patch: { sound: !state.settings.sound } })}
              data-sound-toggle
              className={cx(
                'border px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em] transition-colors',
                state.settings.sound ? 'border-brass/60 text-brass' : 'border-steel/50 text-ash hover:text-bone',
              )}
            >
              {state.settings.sound ? 'tắt toàn bộ âm thanh' : 'bật âm thanh'}
            </button>
            <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-steel">
              không tự phát trước khi bạn bấm · tab ẩn sẽ tự im · thiết lập lưu vào hồ sơ
            </span>
          </div>
        </div>

        {/* Phòng nghe: bản phối đầy đủ từng không gian + nghe riêng từng lớp */}
        <div className="mt-3 border border-steel/30 p-3" data-audio-bench>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="label !mb-0">Phòng nghe — bản phối từng không gian</span>
            <button
              onClick={() => {
                stopAll();
                setZone(null);
              }}
              data-audio-stop
              className="border border-steel/50 px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.12em] text-ash transition-colors hover:border-brass/60 hover:text-ivory"
            >
              ■ dừng
            </button>
          </div>

          <div className="mt-2 grid gap-1 sm:grid-cols-2">
            {zoneList().map((z) => (
              <button
                key={z.id}
                data-audio-zone={z.id}
                onClick={() => {
                  if (!state.settings.sound) dispatch({ type: 'settings', patch: { sound: true } });
                  setMuted(false);
                  stopPreview();
                  void playZone(z.id as Zone);
                  setZone(z.id);
                }}
                className={cx(
                  'flex flex-col items-start gap-0.5 border px-2 py-1 text-left transition-colors',
                  zone === z.id ? 'border-brass/60 bg-brass/[0.08]' : 'border-transparent hover:border-steel/50',
                )}
              >
                <span className="font-sans text-[11.5px] text-bone/90">{z.label}</span>
                <span className="font-mono text-[8px] uppercase leading-tight tracking-[0.08em] text-steel">{z.purpose}</span>
                <span className="font-mono text-[8px] tracking-[0.08em] text-ash/60">
                  {z.layers.length} lớp{z.music ? ' + nhạc' : ''}
                </span>
              </button>
            ))}
          </div>

          <div className="mt-3 border-t border-steel/25 pt-2">
            <div className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-ash/70">Nghe riêng từng lớp</div>
            <div className="mt-1.5 grid gap-1 sm:grid-cols-2">
              {stemList().map((st) => (
                <button
                  key={st.id}
                  data-audio-stem={st.id}
                  onClick={() => {
                    if (!state.settings.sound) dispatch({ type: 'settings', patch: { sound: true } });
                    setMuted(false);
                    setZone(null);
                    void previewStem(st.id);
                  }}
                  className="group border border-steel/25 px-2 py-1 text-left transition-colors hover:border-brass/50"
                >
                  <span className="flex items-baseline justify-between gap-2">
                    <span className="font-sans text-[11px] text-bone/85">{st.label}</span>
                    <span className="shrink-0 font-mono text-[7.5px] uppercase tracking-[0.1em] text-steel">
                      {st.kind === 'music' ? 'nhạc' : 'không gian'} · {st.seconds}s
                    </span>
                  </span>
                  <span className="mt-0.5 block font-mono text-[8px] leading-snug tracking-[0.02em] text-ash/60">{st.purpose}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-3 border-t border-steel/25 pt-2">
            <div className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-ash/70">Hiệu ứng</div>
            <div className="mt-1.5 flex flex-wrap gap-1">
              {sfxList().map((f) => (
                <button
                  key={f.cue}
                  data-audio-sfx={f.cue}
                  onClick={() => {
                    if (!state.settings.sound) dispatch({ type: 'settings', patch: { sound: true } });
                    setMuted(false);
                    cue(f.cue);
                  }}
                  className="border border-steel/40 px-1.5 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.1em] text-ash transition-colors hover:border-brass/60 hover:text-ivory"
                >
                  ▸ {f.label}
                </button>
              ))}
            </div>
          </div>
          <p className="mt-2 font-mono text-[8px] uppercase tracking-[0.1em] text-steel">
            mỗi nút phát đúng file đang dùng trong game · chỉ một bản phát tại một thời điểm
          </p>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1">          <span className="hud-line ml-4">Hiệu ứng đánh máy</span>
          <span className={cx('font-mono text-[10px]', state.settings.typewriter ? 'text-brass' : 'text-ash')}>
            {state.settings.typewriter ? 'đang bật' : 'đang tắt'}
          </span>
        </div>

        <div className="mt-4 border-t border-steel/30 pt-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="hud-line">Trạng thái lưu trữ</span>
            <span
              data-storage={storageOk ? 'ok' : 'error'}
              className={cx('font-mono text-[10px]', storageOk ? 'text-moss' : 'text-ember')}
            >
              {storageOk ? 'đang ghi được' : 'không ghi được — tiến độ chỉ nằm trong phiên này'}
            </span>
          </div>
          <p className="mt-1 text-[11.5px] leading-relaxed text-bone/55">
            {loadSource === 'backup'
              ? 'Phiên trước được khôi phục từ bản sao lưu vì dữ liệu chính không đọc được. Bản hỏng vẫn được giữ lại để kiểm tra.'
              : 'Mỗi thay đổi đều được ghi ngay, kèm một bản sao lưu trước đó một bước.'}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              onClick={() => setConfirmWipe(true)}
              className="btn btn-ghost !px-3 !py-1.5 !text-[9px]"
              data-wipe
            >
              Xoá dữ liệu trên máy này
            </button>
            {wiped && <span className="font-mono text-[10px] text-moss">Đã xoá. Tải lại trang để bắt đầu ván mới.</span>}
          </div>
        </div>
      </div>

      {confirmWipe && (
        <Modal open onClose={() => setConfirmWipe(false)} title="Xoá dữ liệu cục bộ?" kicker="Không thể hoàn tác">
          <p className="text-[12.5px] leading-relaxed text-bone/70">
            Toàn bộ tiến độ của hồ sơ trên trình duyệt này sẽ bị xoá: vật chứng đã thu thập, lời khai, bảng ghim, câu
            trả lời kết luận và thành tích. Dữ liệu của ứng dụng khác trên cùng máy không bị đụng tới.
          </p>
          <div className="mt-4 flex justify-end gap-2">
            <button onClick={() => setConfirmWipe(false)} className="btn btn-ghost !px-3 !py-1.5">
              Giữ lại
            </button>
            <button
              onClick={() => {
                clearHimorieStorage();
                dispatch({ type: 'reset' });
                setConfirmWipe(false);
                setWiped(true);
              }}
              className="btn btn-primary !px-3 !py-1.5"
              data-wipe-confirm
            >
              Xoá vĩnh viễn
            </button>
          </div>
        </Modal>
      )}

      <div className="mt-6">
        <SectionTitle kicker="Về dự án" title="HIMORIE: HỒ SƠ MẬT" />
        <p className="text-[12.5px] leading-relaxed text-bone/70">
          Một dự án mini game trinh thám cho cộng đồng Discord <span className="text-brass">Himorie</span>. Bối cảnh
          Việt Nam đương đại, nhân vật có quá khứ và động cơ riêng, và một nguyên tắc bất di bất dịch: không có tình
          tiết siêu nhiên, không có kẻ ác thuần tuý, và mọi lời giải đều suy ra được từ chính hồ sơ bạn đang cầm.
        </p>
        <p className="mt-3 font-serif text-sm italic text-bone/60">
          “Mỗi người đều có bí mật. Mỗi bí mật đều để lại dấu vết.”
        </p>
      </div>
      <div className="mt-10 border-t border-steel/25 pt-6">
        <Credit />
      </div>
    </div>
  );
}
