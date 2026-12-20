import {
  DailyProgressState,
  ShiftRank,
  TOTAL_DAILY_SHIFTS,
} from '../types/game';

export const DAILY_PROGRESS_STORAGE_KEY = 'omotenashi_daily_progress';

const RANK_WEIGHT: Record<ShiftRank, number> = {
  S: 5,
  A: 4,
  B: 3,
  C: 2,
  D: 1,
};

function isValidShiftRank(value: unknown): value is ShiftRank {
  return (
    value === 'S' ||
    value === 'A' ||
    value === 'B' ||
    value === 'C' ||
    value === 'D'
  );
}

export function createDefaultDailyProgress(): DailyProgressState {
  return {
    unlockedShift: 1,
    completedShifts: [],
    shiftGrades: {},
    debugUnlockAll: false,
  };
}

export function getHigherRank(
  current: ShiftRank | undefined,
  candidate: ShiftRank
): ShiftRank {
  if (!current) return candidate;
  return RANK_WEIGHT[candidate] > RANK_WEIGHT[current] ? candidate : current;
}

export function isShiftUnlocked(
  progress: DailyProgressState,
  shiftNumber: number,
  totalShifts = TOTAL_DAILY_SHIFTS
): boolean {
  if (shiftNumber < 1 || shiftNumber > totalShifts) return false;
  return progress.debugUnlockAll || shiftNumber <= progress.unlockedShift;
}

export function recordShiftCompletion(
  progress: DailyProgressState,
  shiftNumber: number,
  earnedRank: ShiftRank,
  totalShifts = TOTAL_DAILY_SHIFTS
): DailyProgressState {
  const clampedShift = Math.max(1, Math.min(totalShifts, Math.floor(shiftNumber)));
  const completedSet = new Set(progress.completedShifts);
  completedSet.add(clampedShift);

  const nextCompleted = Array.from(completedSet)
    .filter((n) => n >= 1 && n <= totalShifts)
    .sort((a, b) => a - b);

  const nextUnlocked = Math.min(
    totalShifts,
    Math.max(progress.unlockedShift, clampedShift + 1)
  );

  const nextGrades: Record<number, ShiftRank> = {
    ...progress.shiftGrades,
    [clampedShift]: getHigherRank(progress.shiftGrades[clampedShift], earnedRank),
  };

  return {
    unlockedShift: nextUnlocked,
    completedShifts: nextCompleted,
    shiftGrades: nextGrades,
    debugUnlockAll: progress.debugUnlockAll,
  };
}

export function sanitizeDailyProgress(
  raw: unknown,
  totalShifts = TOTAL_DAILY_SHIFTS
): DailyProgressState {
  const fallback = createDefaultDailyProgress();
  if (!raw || typeof raw !== 'object') return fallback;

  const obj = raw as Record<string, unknown>;
  const rawUnlocked = Number(obj.unlockedShift);
  const unlockedShift = Number.isFinite(rawUnlocked)
    ? Math.max(1, Math.min(totalShifts, Math.floor(rawUnlocked)))
    : 1;

  const completedShifts = Array.isArray(obj.completedShifts)
    ? Array.from(
        new Set(
          obj.completedShifts
            .map((v) => Number(v))
            .filter(
              (n) => Number.isInteger(n) && n >= 1 && n <= totalShifts
            )
        )
      ).sort((a, b) => a - b)
    : [];

  const shiftGrades: Record<number, ShiftRank> = {};
  if (obj.shiftGrades && typeof obj.shiftGrades === 'object') {
    for (const [k, v] of Object.entries(
      obj.shiftGrades as Record<string, unknown>
    )) {
      const shiftNum = Number(k);
      if (
        Number.isInteger(shiftNum) &&
        shiftNum >= 1 &&
        shiftNum <= totalShifts &&
        isValidShiftRank(v)
      ) {
        shiftGrades[shiftNum] = v;
      }
    }
  }

  return {
    unlockedShift,
    completedShifts,
    shiftGrades,
    debugUnlockAll: Boolean(obj.debugUnlockAll),
  };
}

export function loadDailyProgress(
  totalShifts = TOTAL_DAILY_SHIFTS
): DailyProgressState {
  if (typeof window === 'undefined') {
    return createDefaultDailyProgress();
  }
  try {
    const raw = window.localStorage.getItem(DAILY_PROGRESS_STORAGE_KEY);
    if (!raw) return createDefaultDailyProgress();
    return sanitizeDailyProgress(JSON.parse(raw), totalShifts);
  } catch {
    return createDefaultDailyProgress();
  }
}

export function saveDailyProgress(progress: DailyProgressState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      DAILY_PROGRESS_STORAGE_KEY,
      JSON.stringify(progress)
    );
  } catch {
    // ignore storage quota / privacy mode errors
  }
}

export function resetDailyProgress(): DailyProgressState {
  const clean = createDefaultDailyProgress();
  saveDailyProgress(clean);
  return clean;
}
