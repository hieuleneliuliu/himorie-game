import { useEffect, useState } from 'react';
import { CASE_ID, getCase } from './data/cases';
import { GameProvider, useGame } from './state/game';
import { Landing } from './components/Landing';
import { Dashboard } from './components/Dashboard';
import { CaseRoom } from './components/CaseRoom';
import { InterrogationRoom } from './components/Interrogation';
import { Conclusion } from './components/Conclusion';
import { Resolution } from './components/Resolution';
import { HowTo } from './components/Pages';
import { Summary } from './components/Summary';
import { Icon, cx } from './components/ui';
import {
  bindVisibility,
  playZone,
  primeAudio,
  setAmbience,
  setAmbienceOn,
  setMaster,
  setMuted,
  setMusic,
  setMusicOn,
  setSfx,
  stopAll,
} from './lib/audio';

type View =
  | { name: 'landing' }
  | { name: 'dashboard' }
  | { name: 'case'; caseId: string }
  | { name: 'interrogation'; caseId: string; suspectId: string | null }
  | { name: 'conclusion'; caseId: string }
  | { name: 'resolution'; caseId: string }
  | { name: 'summary'; caseId: string }
  | { name: 'howto' };

export default function App() {
  return (
    <GameProvider>
      <Shell />
    </GameProvider>
  );
}

function Shell() {
  const { state, dispatch, xpFor, title } = useGame();
  const [view, setView] = useState<View>({ name: 'landing' });
  const [sound, setSound] = useState(state.settings.sound);

  // Âm thanh: chỉ khởi động sau thao tác đầu tiên của người chơi
  useEffect(() => {
    primeAudio();
    setMuted(!sound);
    if (!sound) {
      stopAll();
      return;
    }
    // mỗi màn một không gian âm thanh riêng (xem ZONE_MIX trong lib/audio.ts)
    const zone =
      view.name === 'landing'
        ? 'landing'
        : view.name === 'dashboard' || view.name === 'howto'
          ? 'desk'
          : view.name === 'interrogation'
            ? 'interview'
            : view.name === 'conclusion' || view.name === 'resolution' || view.name === 'summary'
              ? 'conclusion'
              : 'desk';
    // khi ở trong hồ sơ, CrimeScene tự đổi sang không gian của hiện trường đang mở
    void playZone(zone);
  }, [sound, view.name]);

  useEffect(() => {
    setMaster(state.settings.volume);
    setMusic(state.settings.music ?? 0.5);
    setMusicOn(state.settings.musicOn ?? true);
    setAmbience(state.settings.ambience ?? 0.7);
    setAmbienceOn(state.settings.ambienceOn ?? true);
    setSfx(state.settings.sfx ?? 0.75);
  }, [
    state.settings.volume,
    state.settings.music,
    state.settings.musicOn,
    state.settings.ambience,
    state.settings.ambienceOn,
    state.settings.sfx,
  ]);

  // tab bị ẩn thì im, quay lại thì trở lại mức cũ
  useEffect(() => bindVisibility(), []);

  useEffect(() => {
    setSound(state.settings.sound);
  }, [state.settings.sound]);

  // ── Kiểm tra thành tích ──
  useEffect(() => {
    const c = getCase(CASE_ID);
    const p = state.cases[CASE_ID];
    if (!c || !p) return;
    const validLinks = p.boardLinks.filter((k) =>
      c.connections.some((cn) => [cn.a, cn.b].sort().join('|') === k),
    ).length;
    const checks: [string, boolean][] = [
      ['mat-sac', p.clues.length >= 15],
      ['hien-truong-hoc', c.scenes.every((sc) => p.flags.includes(`scene:${sc.id}`))],
      ['mat-doi-mat', p.interrogated.length >= 6],
      ['bat-loi', p.contradictions.length >= 5],
      ['kien-truc-su', validLinks >= 8],
      ['dong-ho-chinh-xac', p.timelineSubmitted && p.timelineCorrect === c.timeline.length],
      ['nguoi-nghe-qua-khu', p.forensicsDone.includes('f01')],
      ['khong-can-goi-y', !!p.completedAt && p.hintsUsed === 0],
      ['su-that-khong-bien-mat', p.endingId === 'end-huyen-thoai'],
    ];
    for (const [id, ok] of checks) {
      if (ok && !state.achievements.includes(id)) dispatch({ type: 'achieve', id, label: '' });
    }
  }, [state, dispatch]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [view.name]);

  const go = (v: View) => setView(v);
  const c = (id: string) => getCase(id);

  const openCase = (caseId: string) => {
    dispatch({ type: 'startCase', caseId });
    go({ name: 'case', caseId });
  };

  return (
    <div className="grain vignette relative min-h-screen">
      {/* HEADER */}
      <header className="sticky top-0 z-40 border-b border-steel/40 bg-ink/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-2.5 sm:px-5">
          <button onClick={() => go({ name: 'landing' })} className="group flex items-center gap-2.5">
            <span className="relative flex h-8 w-8 items-center justify-center border border-brass/50">
              <span className="font-serif text-[13px] text-brass">H</span>
              <span className="absolute -bottom-px -right-px h-1.5 w-1.5 bg-ember" />
            </span>
            <span className="flex flex-col justify-center gap-[3px] text-left">
              <span className="block font-serif text-[13px] leading-[1.1] tracking-[0.2em] text-ivory">HIMORIE</span>
              <span className="block font-mono text-[8px] uppercase leading-[1.1] tracking-[0.3em] text-ash">
                Hồ sơ mật
              </span>
            </span>
          </button>

          <nav className="ml-4 hidden items-center gap-1 md:flex">
            {[
              { id: 'dashboard', label: 'Bàn điều tra' },
              { id: 'case', label: 'Hồ sơ' },
              { id: 'howto', label: 'Hướng dẫn' },
              ].map((n) => (
              <button
                key={n.id}
                onClick={() => (n.id === 'case' ? openCase(CASE_ID) : go({ name: n.id } as View))}
                className={cx(
                  'px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors',
                  view.name === n.id ? 'text-ivory' : 'text-ash hover:text-bone',
                )}
              >
                {n.label}
              </button>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <div className="hidden items-center gap-2 border border-steel/40 px-2.5 py-1.5 sm:flex">
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-ash">{title.name}</span>
              <span className="h-3 w-px bg-steel/60" />
              <span className="font-mono text-[9px] text-brass">{xpFor(CASE_ID)} XP</span>
            </div>
            <button
              onClick={() => {
                setSound((s) => !s);
                dispatch({ type: 'settings', patch: { sound: !sound } });
              }}
              className={cx('flex h-8 w-8 items-center justify-center border transition-colors', sound ? 'border-brass/60 text-brass' : 'border-steel/50 text-ash hover:text-bone')}
              title={sound ? 'Tắt âm thanh môi trường' : 'Bật âm thanh môi trường (mưa · đồng hồ)'}
              aria-label="Âm thanh"
            >
              <Icon name={sound ? 'sound' : 'mute'} className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={() => go({ name: state.cases[CASE_ID] ? 'dashboard' : 'landing' })}
              className="hidden h-8 items-center border border-steel/50 px-2.5 font-mono text-[9px] uppercase tracking-[0.16em] text-ash hover:text-bone sm:flex"
            >
              {state.player.name || 'Khách'}
            </button>
          </div>
        </div>

        <div className="flex gap-1 overflow-x-auto border-t border-steel/20 px-4 no-scrollbar md:hidden">
          {[
            { id: 'dashboard', label: 'Bàn điều tra' },
            { id: 'case', label: 'Hồ sơ' },
            { id: 'howto', label: 'Hướng dẫn' },
          ].map((n) => (
            <button
              key={n.id}
              onClick={() => (n.id === 'case' ? openCase(CASE_ID) : go({ name: n.id } as View))}
              className={cx(
                'shrink-0 px-2.5 py-2 font-mono text-[9px] uppercase tracking-[0.14em]',
                view.name === n.id ? 'text-ivory' : 'text-ash',
              )}
            >
              {n.label}
            </button>
          ))}
        </div>
      </header>

      <main key={view.name} className="animate-fadeIn">
        {view.name === 'landing' && (
          <Landing
            onStart={() => go({ name: 'dashboard' })}
          />
        )}

        {view.name === 'dashboard' && (
          <Dashboard
            onOpenCase={openCase}
            onReview={(caseId) => go({ name: 'resolution', caseId })}
          />
        )}

        {view.name === 'case' && c(view.caseId) && (
          <CaseRoom
            c={c(view.caseId)!}
            onBack={() => go({ name: 'dashboard' })}
            onInterrogation={(suspectId) => go({ name: 'interrogation', caseId: view.caseId, suspectId: suspectId ?? null })}
            onConclusion={() => go({ name: 'conclusion', caseId: view.caseId })}
          />
        )}

        {view.name === 'interrogation' && c(view.caseId) && (
          <div className="mx-auto max-w-6xl px-4 py-6 sm:px-5">
            <InterrogationRoom
              c={c(view.caseId)!}
              suspectId={view.suspectId}
              setSuspectId={(id) => go({ name: 'interrogation', caseId: view.caseId, suspectId: id })}
              onBack={() => go({ name: 'case', caseId: view.caseId })}
            />
          </div>
        )}

        {view.name === 'conclusion' && c(view.caseId) && (
          <Conclusion
            c={c(view.caseId)!}
            onResolved={() => go({ name: 'resolution', caseId: view.caseId })}
          />
        )}

        {view.name === 'resolution' && c(view.caseId) && (
          <Resolution
            c={c(view.caseId)!}
            onBack={() => go({ name: 'case', caseId: view.caseId })}
            onDashboard={() => go({ name: 'dashboard' })}
            onSummary={() => go({ name: 'summary', caseId: view.caseId })}
          />
        )}

        {view.name === 'summary' && c(view.caseId) && (
          <Summary
            c={c(view.caseId)!}
            onBack={() => go({ name: 'resolution', caseId: view.caseId })}
            onResolve={() => go({ name: 'resolution', caseId: view.caseId })}
          />
        )}

        {view.name === 'howto' && (
          <HowTo onBack={() => go({ name: 'dashboard' })} />
        )}
      </main>

      <footer className="mt-16 border-t border-steel/30 bg-ink/60">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-ash">
            HIMORIE · HỒ SƠ MẬT · HS-001 NGƯỜI BIẾN MẤT Ở NGÕ 17
          </div>
          <div className="font-serif text-[11px] italic text-ash/80">
            Mỗi người đều có bí mật. Mỗi bí mật đều để lại dấu vết.
          </div>
        </div>
      </footer>
    </div>
  );
}
