// Vật chứng đã mở phiếu trong phiên chơi này — tách khỏi save để không phải
// migrate dữ liệu cũ, nhưng vẫn sống qua lần tải lại trang.
const KEY = 'himorie.seen.v1';

function load(): Set<string> {
  try {
    const raw = localStorage.getItem(KEY);
    const arr = raw ? (JSON.parse(raw) as unknown) : [];
    return new Set(Array.isArray(arr) ? arr.filter((x): x is string => typeof x === 'string') : []);
  } catch {
    return new Set();
  }
}

let seen = typeof localStorage === 'undefined' ? new Set<string>() : load();
const listeners = new Set<() => void>();

export function isSeen(id: string) {
  return seen.has(id);
}

export function markSeen(id: string) {
  if (seen.has(id)) return;
  seen = new Set(seen).add(id);
  try {
    localStorage.setItem(KEY, JSON.stringify([...seen]));
  } catch {
    /* chế độ riêng tư: chỉ giữ trong bộ nhớ */
  }
  listeners.forEach((fn) => fn());
}

export function seenCount() {
  return seen.size;
}

export function subscribeSeen(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}
