import { useEffect, useState } from 'react';

/** Theo dõi breakpoint lg (1024px) — dùng để chỉ render một bản UI trên mỗi màn hình. */
export function useIsDesktop() {
  const [wide, setWide] = useState(() =>
    typeof window === 'undefined' ? true : window.matchMedia('(min-width: 1024px)').matches,
  );
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const on = () => setWide(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return wide;
}
