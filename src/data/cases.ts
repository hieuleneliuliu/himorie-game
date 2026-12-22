import type { CaseData } from '../types';
import { case001 } from './case001';

/**
 * HIMORIE: HỒ SƠ MẬT chỉ có một vụ án duy nhất — HS-001.
 * Module này giữ đúng một điểm truy cập dữ liệu để state/route không phải
 * biết tới khái niệm "nhiều hồ sơ" nữa.
 */
export const CASE_ID = 'ho-so-001';

export const theCase: CaseData = case001;

export function getCase(id: string): CaseData | undefined {
  return id === CASE_ID ? theCase : undefined;
}
