import {
  AppLanguage,
  GuestScenario,
  HotelRoom,
  PmsActionType,
  ReservationRecord,
  RoomType,
  ShiftEvaluation,
  ShiftStats,
  SmokingPref,
} from '../types/game';
import { selectBackgroundOccupants } from '../data/guestPool';

export interface BackgroundOccupants {
  room203: string;
  room304: string;
  room502: string;
}

export const PMS_ACTION_LABELS: Record<PmsActionType, string> = {
  CREATE_WALKIN: 'ウォークイン登録',
  RESOLVE_DUPLICATE: '重複予約を解消',
  VERIFY_ID: '本人確認',
  FLAG_ID_DISCREPANCY: '不一致を報告',
  ASSIGN_ROOM: '客室を割当',
  CHANGE_ROOM: 'お部屋移動',
  MARK_MAINTENANCE: '故障（点検中）に設定',
  REISSUE_KEY: 'キー再発行',
  EXTEND_STAY: '延泊（+1泊）追加',
  STORE_LUGGAGE: '荷物預かり登録',
  RESOLVE_LOST_FOUND: '遺失物を返却',
  PROCESS_PAYMENT: '精算処理',
  ISSUE_RECEIPT: '領収書発行',
};

export function isShiftInOvertime(timeRemainingSec: number): boolean {
  return timeRemainingSec <= 0;
}

export function shouldCompleteShiftAfterGuest(
  nextGuestIndex: number,
  totalGuests: number,
  timeRemainingSec: number
): boolean {
  return nextGuestIndex >= totalGuests || isShiftInOvertime(timeRemainingSec);
}

/**
 * Fisher-Yates (Knuth) unbiased shuffle returning a new array without mutating input.
 */
export function shuffleChoices<T>(items: readonly T[], rng: () => number = Math.random): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Returns a copy of scenarios with each dialogue step's choices shuffled via Fisher-Yates.
 */
export function prepareShuffledScenarios(
  scenarios: GuestScenario[],
  rng: () => number = Math.random
): GuestScenario[] {
  return scenarios.map((scn) => ({
    ...scn,
    steps: scn.steps.map((step) =>
      step.choices ? { ...step, choices: shuffleChoices(step.choices, rng) } : step
    ),
  }));
}

/**
 * Builds the initial 20-room grid across Floors 2-6 (4 rooms per floor: x01-x04).
 */
export function createInitialRooms(
  backgroundOccupants?: Partial<BackgroundOccupants>,
  excludeGuestNames: string[] = []
): HotelRoom[] {
  const defaultOccupants = selectBackgroundOccupants(excludeGuestNames);
  const rooms: HotelRoom[] = [];
  for (let floor = 2; floor <= 6; floor++) {
    for (let idx = 1; idx <= 4; idx++) {
      const roomNumber = `${floor}0${idx}`;
      const type: RoomType = idx <= 2 ? 'Single' : 'Double';
      // Rooms x01 and x03 are Non-Smoking; x02 is Non-Smoking on upper floors / Smoking on floors 2-3
      const smoking: SmokingPref =
        idx === 4 || (idx === 2 && floor <= 3) ? '喫煙' : '禁煙';
      // Rooms x01, x03, and corner room 202 are Quiet; 302 is near elevator (not quiet)
      const isQuiet = idx === 1 || idx === 3 || roomNumber === '202';
      const ratePerNight = type === 'Single' ? 9800 : 14800;

      // Seed realistic occupancy & dirty rooms while guaranteeing clean options for every scenario
      let status: HotelRoom['status'] = 'Clean';
      let occupantName: string | undefined;

      if (roomNumber === '201') {
        status = 'Dirty';
      } else if (roomNumber === '203') {
        status = 'Occupied';
        occupantName =
          backgroundOccupants?.room203 ?? defaultOccupants.room203.romajiFull;
      } else if (roomNumber === '304') {
        status = 'Occupied';
        occupantName =
          backgroundOccupants?.room304 ?? defaultOccupants.room304.romajiFull;
      } else if (roomNumber === '402') {
        status = 'Dirty';
      } else if (roomNumber === '502') {
        status = 'Occupied';
        occupantName =
          backgroundOccupants?.room502 ?? defaultOccupants.room502.romajiFull;
      }

      rooms.push({
        roomNumber,
        floor,
        type,
        smoking,
        status,
        isQuiet,
        ratePerNight,
        occupantName,
      });
    }
  }
  return rooms;
}

export interface RoomValidationResult {
  valid: boolean;
  reasonJa?: string;
  reasonEn?: string;
  reasonId?: string;
}

export function validateRoomAssignment(
  room: HotelRoom,
  requirements: {
    roomType: RoomType;
    smoking: SmokingPref;
    highFloor: boolean;
    quiet: boolean;
  },
  _language: AppLanguage = 'ja'
): RoomValidationResult {
  if (room.status !== 'Clean') {
    const statusJa: Record<HotelRoom['status'], string> = {
      Clean: '空室',
      Occupied: '滞在中',
      Dirty: '清掃中',
      Maintenance: '故障・点検中',
    };
    const statusEn: Record<HotelRoom['status'], string> = {
      Clean: 'Clean',
      Occupied: 'Occupied',
      Dirty: 'Dirty (Housekeeping)',
      Maintenance: 'Maintenance',
    };
    const statusId: Record<HotelRoom['status'], string> = {
      Clean: 'Bersih',
      Occupied: 'Sedang Terisi',
      Dirty: 'Sedang Dibersihkan',
      Maintenance: 'Rusak / Maintenance',
    };
    return {
      valid: false,
      reasonJa: `${room.roomNumber}号室は現在「${statusJa[room.status]}」のため、新しいお客様をご案内できません。`,
      reasonEn: `Room ${room.roomNumber} is currently ${statusEn[room.status]} and not ready for a new guest.`,
      reasonId: `Kamar ${room.roomNumber} berstatus ${statusId[room.status]}, tidak siap ditempati tamu baru.`,
    };
  }

  if (room.type !== requirements.roomType) {
    const reqTypeJa = requirements.roomType === 'Single' ? 'シングル' : 'ダブル';
    const actTypeJa = room.type === 'Single' ? 'シングル' : 'ダブル';
    return {
      valid: false,
      reasonJa: `お客様は${reqTypeJa}をご予約ですが、${room.roomNumber}号室は${actTypeJa}です。`,
      reasonEn: `The guest reserved a ${requirements.roomType} room, whereas Room ${room.roomNumber} is a ${room.type} room.`,
      reasonId: `Tamu memesan tipe kamar ${requirements.roomType}, sedangkan kamar ${room.roomNumber} bertipe ${room.type}.`,
    };
  }

  if (room.smoking !== requirements.smoking) {
    const reqJa = requirements.smoking === '禁煙' ? '禁煙ルーム' : '喫煙ルーム';
    const actJa = room.smoking === '禁煙' ? '禁煙ルーム' : '喫煙ルーム';
    const reqEn = requirements.smoking === '禁煙' ? 'Non-Smoking' : 'Smoking';
    const actEn = room.smoking === '禁煙' ? 'Non-Smoking' : 'Smoking';
    const reqId = requirements.smoking === '禁煙' ? 'Bebas Asap Rokok' : 'Merokok';
    const actId = room.smoking === '禁煙' ? 'Bebas Asap Rokok' : 'Merokok';
    return {
      valid: false,
      reasonJa: `お客様は${reqJa}をご希望ですが、${room.roomNumber}号室は${actJa}です。`,
      reasonEn: `The guest requested a ${reqEn} room, but Room ${room.roomNumber} is ${actEn}.`,
      reasonId: `Tamu meminta kamar ${reqId}, tetapi kamar ${room.roomNumber} adalah kamar ${actId}.`,
    };
  }

  if (requirements.highFloor && room.floor < 5) {
    return {
      valid: false,
      reasonJa: `お客様は高層階（5階以上）をご希望ですが、${room.roomNumber}号室は${room.floor}階です。`,
      reasonEn: `The guest requested a High Floor (5F or above), but Room ${room.roomNumber} is on Floor ${room.floor}.`,
      reasonId: `Tamu meminta lantai tinggi (Lantai 5 ke atas), tetapi kamar ${room.roomNumber} berada di Lantai ${room.floor}.`,
    };
  }

  if (requirements.quiet && !room.isQuiet) {
    return {
      valid: false,
      reasonJa: `お客様は静かなお部屋をご希望ですが、${room.roomNumber}号室はエレベーター近くの騒がしい区画です。`,
      reasonEn: `The guest requested a Quiet Room, but Room ${room.roomNumber} is near the busy elevator hall.`,
      reasonId: `Tamu meminta kamar yang tenang, namun kamar ${room.roomNumber} berada di area ramai dekat lift.`,
    };
  }

  return { valid: true };
}

export function calculateReservationBill(
  reservation: ReservationRecord,
  roomRatePerNight: number
): { roomSubtotal: number; extrasSubtotal: number; total: number } {
  const effectiveRate = reservation.customNightRate ?? roomRatePerNight;
  const roomSubtotal = reservation.prepaid ? 0 : effectiveRate * reservation.nights;
  const extrasSubtotal = reservation.extras.reduce((sum, item) => sum + item.amount, 0);
  return {
    roomSubtotal,
    extrasSubtotal,
    total: roomSubtotal + extrasSubtotal,
  };
}

export function calculateExpectedChange(totalBill: number, cashTendered: number): number {
  return Math.max(0, cashTendered - totalBill);
}

export function calculateRefundAmount(totalBill: number): number {
  return totalBill < 0 ? Math.abs(totalBill) : 0;
}

export function validateCashChange(
  totalBill: number,
  cashTendered: number,
  enteredChange: number
): { valid: boolean; expectedChange: number } {
  const expectedChange = calculateExpectedChange(totalBill, cashTendered);
  return {
    valid: enteredChange === expectedChange,
    expectedChange,
  };
}

export function validateRefundAmount(
  totalBill: number,
  enteredRefund: number
): { valid: boolean; expectedRefund: number } {
  const expectedRefund = calculateRefundAmount(totalBill);
  return {
    valid: enteredRefund === expectedRefund,
    expectedRefund,
  };
}

export function evaluateShiftPerformance(stats: ShiftStats): ShiftEvaluation {
  const keigoScore =
    stats.keigoTotal > 0
      ? Math.round((stats.keigoCorrect / stats.keigoTotal) * 100)
      : 100;
  const pmsScore =
    stats.pmsTotal > 0
      ? Math.round((stats.pmsCorrect / stats.pmsTotal) * 100)
      : 100;
  const satisfactionScore = Math.max(0, Math.min(100, Math.round(stats.reputation)));

  const completionRatio =
    stats.totalGuests > 0 ? stats.guestsServed / stats.totalGuests : 1;
  const timeBonus =
    stats.totalShiftSec > 0
      ? Math.round((stats.timeRemainingSec / stats.totalShiftSec) * 30)
      : 0;
  const speedScore = Math.max(
    0,
    Math.min(100, Math.round(completionRatio * 70 + timeBonus))
  );

  const overallScore = Math.round(
    keigoScore * 0.3 +
      pmsScore * 0.32 +
      satisfactionScore * 0.28 +
      speedScore * 0.1
  );

  let rank: ShiftEvaluation['rank'] = 'D';
  if (overallScore >= 90 && stats.guestsServed >= stats.totalGuests) {
    rank = 'S';
  } else if (overallScore >= 80) {
    rank = 'A';
  } else if (overallScore >= 68) {
    rank = 'B';
  } else if (overallScore >= 52) {
    rank = 'C';
  }

  return {
    rank,
    keigoScore,
    pmsScore,
    satisfactionScore,
    speedScore,
    overallScore,
  };
}

export function formatYen(amount: number): string {
  return `¥${amount.toLocaleString('en-US')}`;
}

export function formatTimer(seconds: number): string {
  const clamped = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * Extracts normalized, order-independent name tokens for ID Verification & Walk-in checks.
 * - Prefers parenthetical romaji if formatted like "平井 桃 (Hirai Momo)".
 * - Strips inline furigana brackets "[...]", punctuation, and extra whitespace.
 * - Lowercases and sorts tokens so "FIRST LAST" matches "LAST FIRST",
 *   while preserving exact token spelling so typos like "CATER" vs "CARTER" still fail.
 */
export function normalizeGuestNameTokens(rawName?: string): string[] {
  if (!rawName) return [];
  const trimmed = rawName.trim();
  if (!trimmed) return [];

  const parenMatch = trimmed.match(/\(([^)]+)\)\s*$/);
  const candidate = parenMatch ? parenMatch[1] : trimmed;

  const cleaned = candidate
    .replace(/\[[^\]]*\]/g, '')
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[・.,\-_/]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!cleaned) return [];
  return cleaned.split(' ').filter(Boolean).sort();
}

export function doGuestNamesMatch(nameA?: string, nameB?: string): boolean {
  const tokensA = normalizeGuestNameTokens(nameA);
  const tokensB = normalizeGuestNameTokens(nameB);
  if (tokensA.length === 0 || tokensB.length === 0) return false;
  if (tokensA.length !== tokensB.length) return false;
  return tokensA.every((tok, idx) => tok === tokensB[idx]);
}

export function describeNameMismatch(
  reservationName?: string,
  documentName?: string
): string {
  const resClean = (reservationName || '').replace(/\[[^\]]*\]/g, '').trim();
  const docClean = (documentName || '').replace(/\[[^\]]*\]/g, '').trim();
  if (!resClean || !docClean) {
    return `${resClean || '-'} vs ${docClean || '-'}`;
  }

  const resParts = resClean.split(/\s+/);
  const docParts = docClean.split(/\s+/);
  if (resParts.length === docParts.length) {
    const diffIdx = resParts.findIndex(
      (part, idx) => part.toLowerCase() !== docParts[idx].toLowerCase()
    );
    if (
      diffIdx !== -1 &&
      resParts.filter((p, i) => i !== diffIdx && p.toLowerCase() !== docParts[i].toLowerCase()).length === 0
    ) {
      return `${resParts[diffIdx]} vs ${docParts[diffIdx]}`;
    }
  }

  return `${resClean} vs ${docClean}`;
}

