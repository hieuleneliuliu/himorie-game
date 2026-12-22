import React, { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import type { CaseData, Scene } from '../types';
import { getCase } from '../data/cases';
import { forensics } from '../data/case001';

// ═══════════════════════════════════════════════════════════════
// KIỂU LƯU TRỮ
// ═══════════════════════════════════════════════════════════════

export interface JournalEntry {
  t: number;
  text: string;
  kind: 'clue' | 'flag' | 'doc' | 'link' | 'contra' | 'event' | 'note';
}

export interface CaseProgress {
  startedAt: number;
  updatedAt: number;
  completedAt?: number;
  clues: string[];
  flags: string[];
  docsRead: string[];
  askedTopics: string[];
  /** Nhánh hội thoại đã hiển thị: `${topicId}:${branchIndex}` — để không nói lại và biết khi nào đáng hỏi lại */
  branchesShown: string[];
  presented: string[];
  interrogated: string[];
  boardLinks: string[];
  contradictions: string[];
  timelineOrder: string[] | null;
  timelineSubmitted: boolean;
  timelineCorrect: number;
  answers: Record<string, string[]>;
  conclusionScore?: number;
  endingId?: string;
  journal: JournalEntry[];
  hintsUsed: number;
  forensicsDone: string[];
}

export interface Player {
  name: string;
  avatar: string;
}

export interface SaveState {
  version: number;
  player: Player;
  xp: number;
  cases: Record<string, CaseProgress>;
  achievements: string[];
  settings: {
    sound: boolean;
    typewriter: boolean;
    volume: number;
    /** Phase E3.1: bus nhạc riêng + công tắc riêng cho nhạc và không gian */
    music: number;
    musicOn: boolean;
    ambience: number;
    ambienceOn: boolean;
    sfx: number;
  };
  completedRuns: { caseId: string; at: number; score: number; ms: number; endingId: string }[];
}

// ── Lưu trữ ────────────────────────────────────────────────────
// Mọi khoá đều có tiền tố riêng để thao tác "xoá dữ liệu" không đụng tới
// localStorage của ứng dụng khác trên cùng origin.
const STORAGE_PREFIX = 'himorie.hoso.';
const STORAGE_KEY = `${STORAGE_PREFIX}v1`;
const BACKUP_KEY = `${STORAGE_PREFIX}v1.bak`;
const CORRUPT_KEY = `${STORAGE_PREFIX}v1.corrupt`;
const FUTURE_KEY = `${STORAGE_PREFIX}v1.future`;

export type LoadSource = 'empty' | 'primary' | 'backup';

/** Chuỗi JSON cuối cùng đã ghi / đã nạp — dùng để bỏ qua ghi trùng và tự-write. */
let lastSerialized: string | null = null;

export function emptyProgress(): CaseProgress {
  return {
    startedAt: Date.now(),
    updatedAt: Date.now(),
    clues: [],
    flags: [],
    docsRead: [],
    askedTopics: [],
    branchesShown: [],
    presented: [],
    interrogated: [],
    boardLinks: [],
    contradictions: [],
    timelineOrder: null,
    timelineSubmitted: false,
    timelineCorrect: 0,
    answers: {},
    journal: [],
    hintsUsed: 0,
    forensicsDone: [],
  };
}

function defaultState(): SaveState {
  return {
    version: 1,
    player: { name: '', avatar: 'k' },
    xp: 0,
    cases: {},
    achievements: [],
    settings: { sound: false, typewriter: true, volume: 0.85, music: 0.5, musicOn: true, ambience: 0.7, ambienceOn: true, sfx: 0.75 },
    completedRuns: [],
  };
}

// ═══════════════════════════════════════════════════════════════
// HÀNH ĐỘNG
// ═══════════════════════════════════════════════════════════════

type Action =
  | { type: 'hydrate'; state: SaveState }
  | { type: 'player'; name: string; avatar?: string }

  | { type: 'settings'; patch: Partial<SaveState['settings']> }
  | { type: 'startCase'; caseId: string }
  | { type: 'clue'; caseId: string; clueId: string; silent?: boolean }
  | { type: 'clues'; caseId: string; clueIds: string[] }
  | { type: 'flag'; caseId: string; flag: string; label?: string }
  | { type: 'doc'; caseId: string; docId: string }
  | { type: 'topic'; caseId: string; suspectId: string; topicId: string }
  | { type: 'branch'; caseId: string; key: string }
  | { type: 'present'; caseId: string; suspectId: string; clueId: string }
  | { type: 'interrogate'; caseId: string; suspectId: string }
  | { type: 'scene'; caseId: string; sceneId: string }
  | { type: 'link'; caseId: string; a: string; b: string; ok: boolean }
  | { type: 'contradiction'; caseId: string; id: string }
  | { type: 'timeline'; caseId: string; order: string[] }
  | { type: 'submitTimeline'; caseId: string; correct: number }
  | { type: 'answer'; caseId: string; qid: string; value: string[] }
  | { type: 'finish'; caseId: string; score: number; endingId: string }
  | { type: 'forensic'; caseId: string; clueId: string }
  | { type: 'hint'; caseId: string }
  | { type: 'achieve'; id: string; label: string }
  | { type: 'reset' };

function pushJournal(p: CaseProgress, text: string, kind: JournalEntry['kind']): CaseProgress {
  return { ...p, journal: [...p.journal, { t: Date.now(), text, kind }].slice(-400) };
}

function withCase(s: SaveState, caseId: string, fn: (p: CaseProgress) => CaseProgress): SaveState {
  const cur = s.cases[caseId] ?? emptyProgress();
  return { ...s, cases: { ...s.cases, [caseId]: { ...fn(cur), updatedAt: Date.now() } } };
}

function reducer(state: SaveState, action: Action): SaveState {
  switch (action.type) {
    case 'hydrate':
      return action.state;
    case 'player':
      return { ...state, player: { ...state.player, name: action.name, avatar: action.avatar ?? state.player.avatar } };
    case 'settings':
      return { ...state, settings: { ...state.settings, ...action.patch } };

    case 'startCase': {
      if (state.cases[action.caseId]) return state;
      const p = pushJournal(emptyProgress(), 'Hồ sơ được mở. Điều tra viên bắt đầu ghi chép.', 'event');
      return { ...state, cases: { ...state.cases, [action.caseId]: p } };
    }

    case 'clue':
      return withCase(state, action.caseId, (p) => {
        if (p.clues.includes(action.clueId)) return p;
        const c = getCase(action.caseId)?.clues.find((x) => x.id === action.clueId);
        return pushJournal({ ...p, clues: [...p.clues, action.clueId] }, `Thu thập vật chứng: ${c?.name ?? action.clueId}`, 'clue');
      });

    case 'clues':
      return withCase(state, action.caseId, (p) => {
        const add = action.clueIds.filter((id) => !p.clues.includes(id));
        if (!add.length) return p;
        return pushJournal({ ...p, clues: [...p.clues, ...add] }, `Thu thập ${add.length} dữ kiện mới.`, 'clue');
      });

    case 'flag':
      return withCase(state, action.caseId, (p) =>
        p.flags.includes(action.flag)
          ? p
          : pushJournal({ ...p, flags: [...p.flags, action.flag] }, action.label ?? 'Thông tin mới được mở khoá.', 'flag'),
      );

    case 'doc':
      return withCase(state, action.caseId, (p) =>
        p.docsRead.includes(action.docId)
          ? p
          : pushJournal({ ...p, docsRead: [...p.docsRead, action.docId] }, 'Đã đọc tài liệu trong hồ sơ.', 'doc'),
      );

    case 'topic': {
      const key = `${action.suspectId}:${action.topicId}`;
      return withCase(state, action.caseId, (p) =>
        p.askedTopics.includes(key) ? p : { ...p, askedTopics: [...p.askedTopics, key] },
      );
    }

    case 'branch': {
      return withCase(state, action.caseId, (p) =>
        p.branchesShown.includes(action.key) ? p : { ...p, branchesShown: [...p.branchesShown, action.key] },
      );
    }

    case 'present': {
      const key = `${action.suspectId}:${action.clueId}`;
      return withCase(state, action.caseId, (p) =>
        p.presented.includes(key) ? p : pushJournal({ ...p, presented: [...p.presented, key] }, 'Đối chất bằng vật chứng.', 'note'),
      );
    }

    case 'interrogate':
      return withCase(state, action.caseId, (p) =>
        p.interrogated.includes(action.suspectId)
          ? p
          : pushJournal({ ...p, interrogated: [...p.interrogated, action.suspectId] }, 'Bắt đầu thẩm vấn.', 'note'),
      );

    case 'scene':
      return withCase(state, action.caseId, (p) =>
        p.flags.includes(`scene:${action.sceneId}`)
          ? p
          : { ...p, flags: [...p.flags, `scene:${action.sceneId}`, ...(p.flags.includes('da-kham-hien-truong') ? [] : ['da-kham-hien-truong'])] },
      );

    case 'link':
      return withCase(state, action.caseId, (p) => {
        const key = [action.a, action.b].sort().join('|');
        if (p.boardLinks.includes(key)) return p;
        return action.ok
          ? pushJournal({ ...p, boardLinks: [...p.boardLinks, key] }, 'Thiết lập được một mối liên hệ mới trên bảng ghim.', 'link')
          : { ...p, boardLinks: [...p.boardLinks, key] };
      });

    case 'contradiction':
      return withCase(state, action.caseId, (p) =>
        p.contradictions.includes(action.id)
          ? p
          : pushJournal({ ...p, contradictions: [...p.contradictions, action.id] }, 'Phát hiện một mâu thuẫn trong lời khai.', 'contra'),
      );

    case 'timeline':
      return withCase(state, action.caseId, (p) => ({ ...p, timelineOrder: action.order }));

    case 'submitTimeline':
      return withCase(state, action.caseId, (p) => ({
        ...p,
        timelineSubmitted: true,
        timelineCorrect: Math.max(p.timelineCorrect, action.correct),
      }));

    case 'answer':
      return withCase(state, action.caseId, (p) => ({ ...p, answers: { ...p.answers, [action.qid]: action.value } }));

    case 'finish':
      return {
        ...withCase(state, action.caseId, (p) =>
          p.completedAt
            ? p
            : pushJournal({ ...p, completedAt: Date.now(), conclusionScore: action.score, endingId: action.endingId }, 'Hồ sơ được trình lên cấp trên.', 'event'),
        ),
        completedRuns: (() => {
          const p = state.cases[action.caseId];
          const start = p?.startedAt ?? Date.now();
          return [
            ...state.completedRuns,
            { caseId: action.caseId, at: Date.now(), score: action.score, ms: Date.now() - start, endingId: action.endingId },
          ];
        })(),
      };

    case 'forensic':
      return withCase(state, action.caseId, (p) =>
        p.forensicsDone.includes(action.clueId)
          ? p
          : pushJournal({ ...p, forensicsDone: [...p.forensicsDone, action.clueId] }, 'Hoàn tất một phân tích chứng cứ.', 'doc'),
      );

    case 'hint':
      return withCase(state, action.caseId, (p) => ({ ...p, hintsUsed: p.hintsUsed + 1 }));

    case 'achieve':
      return state.achievements.includes(action.id)
        ? state
        : { ...state, achievements: [...state.achievements, action.id] };

    case 'reset':
      return defaultState();

    default:
      return state;
  }
}

// ═══════════════════════════════════════════════════════════════
// NGỮ CẢNH
// ═══════════════════════════════════════════════════════════════

interface Ctx {
  state: SaveState;
  storageOk: boolean;
  loadSource: LoadSource;
  dispatch: React.Dispatch<Action>;
  progress: (caseId: string) => CaseProgress | undefined;
  hasClue: (caseId: string, id: string) => boolean;
  hasFlag: (caseId: string, f: string) => boolean;
  xpFor: (caseId: string) => number;
  title: { name: string; next: string | null; toNext: number; pct: number };
}

const GameCtx = createContext<Ctx | null>(null);

export const TITLES = [
  { name: 'Tân Binh', min: 0 },
  { name: 'Điều Tra Viên', min: 220 },
  { name: 'Thám Tử Tập Sự', min: 560 },
  { name: 'Thám Tử', min: 1050 },
  { name: 'Thanh Tra', min: 1750 },
  { name: 'Đại Thám Tử', min: 2700 },
  { name: 'Huyền Thoại Himorie', min: 4000 },
];

export function titleForXp(xp: number) {
  let cur = TITLES[0];
  let next: { name: string; min: number } | null = null;
  for (let i = 0; i < TITLES.length; i++) {
    if (xp >= TITLES[i].min) {
      cur = TITLES[i];
      next = TITLES[i + 1] ?? null;
    }
  }
  const span = next ? next.min - cur.min : 1;
  const pct = next ? Math.min(100, Math.round(((xp - cur.min) / span) * 100)) : 100;
  return { name: cur.name, next: next?.name ?? null, toNext: next ? next.min - xp : 0, pct };
}

/** XP suy ra từ tiến độ điều tra */
export function computeXp(state: SaveState): number {
  let xp = 0;
  for (const cid of Object.keys(state.cases)) {
    const p = state.cases[cid];
    const c = getCase(cid);
    xp += p.clues.length * 12;
    xp += p.docsRead.length * 8;
    xp += p.boardLinks.length * 14;
    xp += p.contradictions.length * 22;
    xp += p.askedTopics.length * 4;
    xp += p.interrogated.length * 10;
    xp += p.forensicsDone.length * 25;
    if (p.timelineSubmitted) xp += 40 + p.timelineCorrect * 4;
    if (p.completedAt) xp += 120 + (p.conclusionScore ?? 0) * 3;
    if (c && p.clues.length >= c.clues.length && c.clues.length > 0) xp += 150;
  }
  return Math.round(xp);
}

// ═══════════════════════════════════════════════════════════════
// PERSISTENCE
//
// Nguyên tắc:
//  1. State được hydrate ĐỒNG BỘ trong lần khởi tạo reducer (lazy init),
//     trước cả render đầu tiên. Vì vậy không tồn tại khoảnh khắc nào mà
//     một state rỗng có thể bị autosave ghi đè lên dữ liệu đã lưu.
//  2. Autosave chỉ chạy sau khi đã commit lần đầu (cờ hydration), và bỏ
//     qua nếu chuỗi JSON không đổi → StrictMode chạy effect 2 lần cũng
//     không sinh thêm lần ghi nào.
//  3. Trước mỗi lần ghi, giá trị cũ được sao lưu sang khoá .bak. Nếu dữ
//     liệu chính hỏng, lần nạp sau sẽ tự lấy bản .bak.
//  4. JSON hỏng được lưu trữ lại ở khoá .corrupt (không xoá dấu vết) rồi
//     mới khởi tạo state mới.
//  5. localStorage lỗi (chế độ riêng tư, hết quota, bị chặn) không làm
//     hỏng game: mọi lời gọi đều bọc try/catch, cờ storageOk báo cho UI.
// ═══════════════════════════════════════════════════════════════

function readKey(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function num(v: unknown, fallback: number): number {
  return typeof v === 'number' && Number.isFinite(v) ? v : fallback;
}

function strArr(v: unknown): string[] {
  return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [];
}

/** Chuyển dữ liệu thô của một vụ án về đúng hình dạng CaseProgress hiện tại. */
function coerceProgress(raw: unknown): CaseProgress {
  const base = emptyProgress();
  if (!raw || typeof raw !== 'object') return base;
  const r = raw as Record<string, unknown>;
  const answers: Record<string, string[]> = {};
  if (r.answers && typeof r.answers === 'object') {
    for (const [k, v] of Object.entries(r.answers as Record<string, unknown>)) answers[k] = strArr(v);
  }
  return {
    ...base,
    startedAt: num(r.startedAt, base.startedAt),
    updatedAt: num(r.updatedAt, base.updatedAt),
    completedAt: typeof r.completedAt === 'number' ? r.completedAt : undefined,
    clues: strArr(r.clues),
    flags: strArr(r.flags),
    docsRead: strArr(r.docsRead),
    askedTopics: strArr(r.askedTopics),
    branchesShown: strArr(r.branchesShown),
    presented: strArr(r.presented),
    interrogated: strArr(r.interrogated),
    boardLinks: strArr(r.boardLinks),
    contradictions: strArr(r.contradictions),
    timelineOrder: Array.isArray(r.timelineOrder) ? strArr(r.timelineOrder) : null,
    timelineSubmitted: !!r.timelineSubmitted,
    timelineCorrect: num(r.timelineCorrect, 0),
    answers,
    conclusionScore: typeof r.conclusionScore === 'number' ? r.conclusionScore : undefined,
    endingId: typeof r.endingId === 'string' ? r.endingId : undefined,
    journal: Array.isArray(r.journal)
      ? (r.journal as unknown[])
          .filter((e): e is Record<string, unknown> => !!e && typeof e === 'object' && typeof (e as any).text === 'string')
          .map((e) => ({ t: num(e.t, Date.now()), text: String(e.text), kind: (e.kind as JournalEntry['kind']) ?? 'event' }))
          .slice(-400)
      : [],
    hintsUsed: num(r.hintsUsed, 0),
    forensicsDone: strArr(r.forensicsDone),
  };
}

/**
 * Chuẩn hoá + migrate một save bất kỳ về SaveState của bản hiện tại.
 * Trả về null nếu không thể hiểu (để nơi gọi thử bản .bak).
 * Save của bản tương lai (version > 1) được giữ nguyên trên đĩa, chỉ không nạp.
 */
export function normalizeSave(raw: unknown): SaveState | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  const version = typeof r.version === 'number' ? r.version : 1;
  if (version > 1) return null;
  const base = defaultState();
  const cases: Record<string, CaseProgress> = {};
  if (r.cases && typeof r.cases === 'object') {
    for (const [id, p] of Object.entries(r.cases as Record<string, unknown>)) cases[id] = coerceProgress(p);
  }
  const player = (r.player && typeof r.player === 'object' ? r.player : {}) as Record<string, unknown>;
  const settings = (r.settings && typeof r.settings === 'object' ? r.settings : {}) as Record<string, unknown>;
  return {
    version: 1,
    player: {
      name: typeof player.name === 'string' ? player.name : base.player.name,
      avatar: typeof player.avatar === 'string' ? player.avatar : base.player.avatar,
    },
    xp: num(r.xp, 0),
    cases,
    achievements: strArr(r.achievements),
    settings: {
      sound: typeof settings.sound === 'boolean' ? settings.sound : base.settings.sound,
      volume: typeof settings.volume === 'number' ? Math.max(0, Math.min(1, settings.volume)) : base.settings.volume,
      ambience: typeof settings.ambience === 'number' ? Math.max(0, Math.min(1, settings.ambience)) : base.settings.ambience,
      // save cũ (trước E3.1) chưa có bus nhạc → lấy mặc định, không coi là 0
      music: typeof settings.music === 'number' ? Math.max(0, Math.min(1, settings.music)) : base.settings.music,
      musicOn: typeof settings.musicOn === 'boolean' ? settings.musicOn : base.settings.musicOn,
      ambienceOn: typeof settings.ambienceOn === 'boolean' ? settings.ambienceOn : base.settings.ambienceOn,
      sfx: typeof settings.sfx === 'number' ? Math.max(0, Math.min(1, settings.sfx)) : base.settings.sfx,
      typewriter: typeof settings.typewriter === 'boolean' ? settings.typewriter : base.settings.typewriter,
    },
    completedRuns: Array.isArray(r.completedRuns)
      ? (r.completedRuns as unknown[])
          .filter((x): x is Record<string, unknown> => !!x && typeof x === 'object' && typeof (x as any).caseId === 'string')
          .map((x) => ({
            caseId: String(x.caseId),
            at: num(x.at, Date.now()),
            score: num(x.score, 0),
            ms: num(x.ms, 0),
            endingId: typeof x.endingId === 'string' ? x.endingId : '',
          }))
      : [],
  };
}

/** Nạp state: thử bản chính → bản .bak → state mới. Không bao giờ ném lỗi. */
export function loadState(): { state: SaveState; source: LoadSource } {
  if (typeof window === 'undefined') return { state: defaultState(), source: 'empty' };

  const primary = readKey(STORAGE_KEY);
  if (primary) {
    try {
      const json = JSON.parse(primary);
      const parsed = normalizeSave(json);
      if (parsed) {
        lastSerialized = primary;
        return { state: parsed, source: 'primary' };
      }
      // Save của bản mới hơn: không đọc được nhưng tuyệt đối không xoá — cất riêng.
      if (json && typeof json === 'object' && typeof (json as any).version === 'number' && (json as any).version > 1) {
        try {
          window.localStorage.setItem(FUTURE_KEY, primary);
        } catch {
          /* bỏ qua */
        }
      }
    } catch {
      // Giữ lại dấu vết dữ liệu hỏng, không ghi đè im lặng
      try {
        window.localStorage.setItem(CORRUPT_KEY, primary);
      } catch {
        /* hết chỗ — bỏ qua */
      }
    }
  }

  const backup = readKey(BACKUP_KEY);
  if (backup) {
    try {
      const parsed = normalizeSave(JSON.parse(backup));
      if (parsed) {
        lastSerialized = null;
        return { state: parsed, source: 'backup' };
      }
    } catch {
      /* bản sao lưu cũng hỏng */
    }
  }

  lastSerialized = null;
  return { state: defaultState(), source: 'empty' };
}

/** Ghi state. Trả về false nếu trình duyệt từ chối (quota / private mode). */
export function writeState(state: SaveState): boolean {
  try {
    const json = JSON.stringify(state);
    if (json === lastSerialized) return true;
    const previous = readKey(STORAGE_KEY);
    if (previous) window.localStorage.setItem(BACKUP_KEY, previous);
    window.localStorage.setItem(STORAGE_KEY, json);
    lastSerialized = json;
    return true;
  } catch {
    return false;
  }
}

/** Xoá dữ liệu của riêng Himorie. Không đụng khoá của ứng dụng khác cùng origin. */
export function clearHimorieStorage(): void {
  try {
    for (const k of [STORAGE_KEY, BACKUP_KEY]) window.localStorage.removeItem(k);
    lastSerialized = null;
  } catch {
    /* bỏ qua */
  }
}

export function GameProvider({ children }: { children: React.ReactNode }) {
  // Hydrate đồng bộ: state KHÔNG BAO GIỜ rỗng-giả khi đã có dữ liệu trên đĩa.
  const boot = useRef<{ state: SaveState; source: LoadSource } | null>(null);
  if (boot.current === null) boot.current = loadState();

  const [state, dispatch] = useReducer(reducer, boot.current.state);
  const hydrated = useRef(false);
  const [storageOk, setStorageOk] = useState(true);

  // Cờ hydration: chỉ bật sau khi commit đầu tiên đã xảy ra.
  useEffect(() => {
    hydrated.current = true;
  }, []);

  // Autosave — chạy sau hydration, bỏ qua khi dữ liệu không đổi.
  useEffect(() => {
    if (!hydrated.current) return;
    const ok = writeState(state);
    setStorageOk((prev) => (prev === ok ? prev : ok));
  }, [state]);

  // Đồng bộ giữa nhiều tab: tab khác ghi thì tab này nạp lại, tránh ghi đè chéo.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY || !e.newValue) return;
      if (e.newValue === lastSerialized) return;
      try {
        const parsed = normalizeSave(JSON.parse(e.newValue));
        if (parsed) dispatch({ type: 'hydrate', state: parsed });
      } catch {
        /* bỏ qua bản ghi hỏng từ tab khác */
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [dispatch]);

  const progress = useCallback((caseId: string) => state.cases[caseId], [state.cases]);
  const hasClue = useCallback(
    (caseId: string, id: string) => !!state.cases[caseId]?.clues.includes(id),
    [state.cases],
  );
  const hasFlag = useCallback(
    (caseId: string, f: string) => !!state.cases[caseId]?.flags.includes(f),
    [state.cases],
  );

  const value = useMemo<Ctx>(() => {
    const xp = computeXp(state);
    return {
      state,
      dispatch,
      progress,
      hasClue,
      hasFlag,
      xpFor: () => xp,
      title: titleForXp(xp),
      storageOk,
      loadSource: boot.current!.source,
    };
  }, [state, progress, hasClue, hasFlag, storageOk]);

  return <GameCtx.Provider value={value}>{children}</GameCtx.Provider>;
}

export function useGame() {
  const ctx = useContext(GameCtx);
  if (!ctx) throw new Error('useGame phải nằm trong GameProvider');
  return ctx;
}

// ═══════════════════════════════════════════════════════════════
// ĐIỀU KIỆN MỞ KHOÁ
// ═══════════════════════════════════════════════════════════════

export function sceneUnlocked(scene: Scene, p?: CaseProgress): boolean {
  if (!scene.unlock) return true;
  if (!p) return false;
  const clueOk = (scene.unlock.clueIds ?? []).every((c) => p.clues.includes(c));
  const flagOk = (scene.unlock.flags ?? []).every((f) => p.flags.includes(f));
  return clueOk && flagOk;
}

export function forensicUnlocked(req: string[], p?: CaseProgress): boolean {
  return !!p && req.every((c) => p.clues.includes(c));
}

export function availableForensics(c: CaseData, p?: CaseProgress) {
  if (!p || c.id !== 'ho-so-001') return [];
  return forensics.filter((f) => forensicUnlocked(f.requires, p) && !p.forensicsDone.includes(f.clueId));
}

// ═══════════════════════════════════════════════════════════════
// TÍNH ĐIỂM
// ═══════════════════════════════════════════════════════════════

export interface ScoreBreakdown {
  evidence: number;
  reasoning: number;
  contradictions: number;
  timeline: number;
  conclusion: number;
  total: number;
  detail: { label: string; got: number; max: number }[];
}

export function scoreCase(c: CaseData, p: CaseProgress): ScoreBreakdown {
  const totalClues = c.clues.length;
  const evidence = (p.clues.length / Math.max(1, totalClues)) * 22;

  const validLinks = c.connections.length;
  const madeLinks = p.boardLinks.filter((k) => {
    const [a, b] = k.split('|');
    return c.connections.some((cn) => [cn.a, cn.b].sort().join('|') === [a, b].sort().join('|'));
  }).length;
  const reasoning = Math.min(1, madeLinks / Math.max(1, validLinks)) * 14;

  const contradictions = (p.contradictions.length / Math.max(1, c.contradictions.length)) * 14;

  const timeline = p.timelineSubmitted ? (p.timelineCorrect / Math.max(1, c.timeline.length)) * 12 : 0;

  // Kết luận
  let gotW = 0;
  let totalW = 0;
  for (const q of c.questions) {
    totalW += q.weight;
    const ans = p.answers[q.id] ?? [];
    if (!ans.length) continue;
    if (q.kind === 'single') {
      if (ans.length === 1 && q.correct.includes(ans[0])) gotW += q.weight;
    } else {
      const right = ans.filter((a) => q.correct.includes(a)).length;
      const wrong = ans.filter((a) => !q.correct.includes(a)).length;
      const ratio = Math.max(0, (right - wrong * 1.0) / Math.max(1, Math.min(q.correct.length, 5)));
      gotW += q.weight * Math.min(1, ratio);
    }
  }
  const conclusion = (gotW / Math.max(1, totalW)) * 38;

  const total = Math.round(evidence + reasoning + contradictions + timeline + conclusion);

  return {
    evidence, reasoning, contradictions, timeline, conclusion, total,
    detail: [
      { label: 'Manh mối thu thập', got: Math.round(evidence * 10) / 10, max: 22 },
      { label: 'Suy luận trên bảng ghim', got: Math.round(reasoning * 10) / 10, max: 14 },
      { label: 'Mâu thuẫn lời khai', got: Math.round(contradictions * 10) / 10, max: 14 },
      { label: 'Độ chính xác dòng thời gian', got: Math.round(timeline * 10) / 10, max: 12 },
      { label: 'Độ chính xác kết luận', got: Math.round(conclusion * 10) / 10, max: 38 },
    ],
  };
}

export function endingFor(c: CaseData, score: number) {
  const sorted = [...c.endings].sort((a, b) => b.min - a.min);
  return sorted.find((e) => score >= e.min) ?? c.endings[0];
}

export const ACHIEVEMENTS: { id: string; name: string; desc: string }[] = [
  { id: 'mat-sac', name: 'Mắt Sắc', desc: 'Thu thập 15 vật chứng trong một hồ sơ.' },
  { id: 'hien-truong-hoc', name: 'Hiện Trường Học', desc: 'Khám xét toàn bộ hiện trường có thể tiếp cận.' },
  { id: 'mat-doi-mat', name: 'Mặt Đối Mặt', desc: 'Thẩm vấn đủ 6 nhân vật.' },
  { id: 'bat-loi', name: 'Kẻ Bắt Lỗi', desc: 'Phát hiện 5 mâu thuẫn trong lời khai.' },
  { id: 'kien-truc-su', name: 'Kiến Trúc Sư', desc: 'Thiết lập 8 mối liên hệ hợp lệ trên bảng ghim.' },
  { id: 'dong-ho-chinh-xac', name: 'Đồng Hồ Chính Xác', desc: 'Sắp xếp đúng toàn bộ dòng thời gian.' },
  { id: 'nguoi-nghe-qua-khu', name: 'Người Nghe Được Quá Khứ', desc: 'Phục hồi thành công cuộn băng bị xoá.' },
  { id: 'khong-can-goi-y', name: 'Không Cần Gợi Ý', desc: 'Hoàn thành hồ sơ mà không dùng gợi ý nào.' },
  { id: 'su-that-khong-bien-mat', name: 'Sự Thật Không Biến Mất', desc: 'Đạt kết thúc tốt nhất của Hồ sơ 001.' },
];
