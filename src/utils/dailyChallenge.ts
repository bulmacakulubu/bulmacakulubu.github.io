const LAUNCH_EPOCH_UTC = Date.UTC(2026, 10, 1); // 1 Nov 2026
const TR_OFFSET_MS = 3 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;
const DAILY_WORDLE_STORAGE_KEY = 'bk_daily_wordle_state_v1';

export function getDailyNumber(): number {
  const nowTr = Date.now() + TR_OFFSET_MS;
  const diffDays = Math.floor((nowTr - LAUNCH_EPOCH_UTC) / DAY_MS);
  return Math.max(1, diffDays + 1);
}

export function getDailyDateKey(): string {
  const nowTr = new Date(Date.now() + TR_OFFSET_MS);
  return nowTr.toISOString().split('T')[0];
}

export function getDailyWordIndex(poolLength: number, salt = 0): number {
  if (poolLength <= 0) return 0;
  const dayNum = getDailyNumber();
  const hash = ((dayNum * 2654435761 + salt * 40503) >>> 0) % poolLength;
  return hash;
}

export function getTimeUntilMidnightTr(): string {
  const nowTr = Date.now() + TR_OFFSET_MS;
  const msLeft = DAY_MS - (nowTr % DAY_MS);
  const totalSec = Math.max(0, Math.floor(msLeft / 1000));
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export interface DailyWordleState {
  dateKey: string;
  language: 'tr' | 'en';
  solution: string;
  guesses: string[];
  status: 'playing' | 'won' | 'lost';
}

export function loadDailyWordleState(language: 'tr' | 'en'): DailyWordleState | null {
  try {
    const raw = localStorage.getItem(DAILY_WORDLE_STORAGE_KEY);
    if (!raw) return null;
    const parsed: DailyWordleState = JSON.parse(raw);
    if (parsed.dateKey === getDailyDateKey() && parsed.language === language) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function saveDailyWordleState(state: DailyWordleState): void {
  try {
    localStorage.setItem(DAILY_WORDLE_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage errors
  }
}
