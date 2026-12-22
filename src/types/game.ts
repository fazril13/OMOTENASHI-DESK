export type GameScreenState = 'title' | 'playing' | 'paused' | 'gameover';

export type AppLanguage = 'id' | 'en' | 'ja';

export type ShiftMode = 'hybrid' | 'structured' | 'ai';

export type GuestGender = 'male' | 'female';

export type GuestArchetype =
  | 'salaryman'
  | 'foreign_tourist'
  | 'business_woman'
  | 'elderly_traveler';

export type GuestExpression = 'neutral' | 'happy' | 'confused' | 'angry';

export interface GuestPortraitSheet {
  /** URL or asset path to a 2x2 custom character expression sheet */
  sheetUrl?: string;
  /** Grid layout format (defaults to '2x2' = 4 expressions) */
  layout?: '2x2';
  /** Quadrant order [top-left, top-right, bottom-left, bottom-right] */
  quadrants?: [
    GuestExpression,
    GuestExpression,
    GuestExpression,
    GuestExpression,
  ];
}

export type RoomType = 'Single' | 'Double';
export type SmokingPref = '禁煙' | '喫煙'; // Non-Smoking / Smoking
export type RoomStatus = 'Clean' | 'Occupied' | 'Dirty' | 'Maintenance';

export interface HotelRoom {
  roomNumber: string; // e.g. "201" .. "604"
  floor: number; // 2..6
  type: RoomType;
  smoking: SmokingPref;
  status: RoomStatus;
  isQuiet: boolean;
  ratePerNight: number; // JPY
  occupantName?: string;
}

export interface ReservationRecord {
  id: string;
  bookingCode: string;
  guestName: string; // Name as stored in PMS (may contain typo for anomaly scenarios)
  guestNameRuby?: string;
  roomType: RoomType;
  smoking: SmokingPref;
  nights: number;
  highFloorRequested: boolean;
  quietRequested: boolean;
  checkInStatus: 'Pending' | 'CheckedIn' | 'CheckedOut' | 'Cancelled' | 'Duplicate';
  assignedRoom?: string;
  prepaid: boolean;
  customNightRate?: number;
  roomPlanLabel?: string;
  roomPlanLabelJa?: string;
  roomPlanLabelEn?: string;
  roomPlanLabelPlayId?: string;
  extras: BillingExtra[];
  note?: string;
  noteJa?: string;
  noteEn?: string;
  notePlayId?: string;
  isDuplicateOf?: string;
}

export interface BillingExtra {
  labelJa: string;
  labelEn?: string;
  labelId: string;
  labelPlayId?: string;
  amount: number;
}

export interface PresentedDocument {
  docType: 'Passport' | 'DriverLicense' | 'ReservationSlip' | 'None';
  holderName: string;
  holderNameRuby?: string;
  documentNumber: string;
  nationality: string;
  expiryDate: string; // YYYY-MM-DD
  isExpired?: boolean;
  missingReasonId?: string;
  missingReasonPlayId?: string;
  missingReasonJa?: string;
  missingReasonEn?: string;
  notes?: string;
  notesJa?: string;
  notesEn?: string;
  notesPlayId?: string;
}

export type PmsActionType =
  | 'CREATE_WALKIN'
  | 'RESOLVE_DUPLICATE'
  | 'VERIFY_ID'
  | 'FLAG_ID_DISCREPANCY'
  | 'ASSIGN_ROOM'
  | 'CHANGE_ROOM'
  | 'MARK_MAINTENANCE'
  | 'REISSUE_KEY'
  | 'EXTEND_STAY'
  | 'STORE_LUGGAGE'
  | 'RESOLVE_LOST_FOUND'
  | 'PROCESS_PAYMENT'
  | 'ISSUE_RECEIPT';

export interface GuestAppearance {
  hairColor: string;
  outfitColor: string;
  outfitShade: string;
  accentColor: string;
  shirtColor?: string;
  skinColor?: string;
  skinShade?: string;
  glasses?: boolean;
  hat?: boolean;
  portraitSheet?: GuestPortraitSheet;
}

export interface PmsRequirement {
  type: PmsActionType;
  labelJa: string;
  labelId: string;
  expectedDiscrepancy?: 'NAME_TYPO' | 'DOUBLE_BOOKING' | 'NO_ID' | 'EXPIRED_ID';
  expectedRoomType?: RoomType;
  expectedSmoking?: SmokingPref;
  requireHighFloor?: boolean;
  requireQuiet?: boolean;
  targetOldRoom?: string;
  expectedPaymentMethod?: 'Cash' | 'Card' | 'Any';
}

export type ChoiceQuality =
  | 'keigo'
  | 'baito_keigo'
  | 'sonkeigo_kenjougo'
  | 'basic_teineigo'
  | 'wrong_procedure';

export interface DialogueChoice {
  id: string;
  textJa: string; // Uses 漢字[かんじ] furigana markup
  textEn?: string;
  textId: string;
  textPlayId?: string;
  isCorrect: boolean;
  quality: ChoiceQuality;
  reputationDelta: number;
  reactionExpression: GuestExpression;
  guestReplyJa?: string;
  guestReplyEn?: string;
  guestReplyId?: string;
  guestReplyPlayId?: string;
  mistakeExplanationId?: string;
  mistakeExplanationPlayId?: string;
  mistakeExplanationJa?: string;
  mistakeExplanationEn?: string;
  recommendedJa?: string;
  recommendedEn?: string;
  recommendedId?: string;
  recommendedPlayId?: string;
}

export type ScenarioStepRole = 'opening' | 'calculation' | 'pms' | 'closing';

export interface ScenarioStep {
  id: string;
  waitFor: 'dialogue' | 'pms';
  stepRole?: ScenarioStepRole;
  guestWaitingCueOnly?: boolean;
  guestLineJa: string;
  guestLineEn?: string;
  guestLineId: string;
  guestLinePlayId?: string;
  expression: GuestExpression;
  handsOverDocument?: boolean;
  choices?: DialogueChoice[];
  requiredPmsActions?: PmsActionType[];
  pmsPromptHintId?: string;
  pmsPromptHintPlayId?: string;
  pmsPromptHintJa?: string;
  pmsPromptHintEn?: string;
}

export interface ScenarioPhrase {
  phraseJa: string;
  phraseEn?: string;
  phraseId: string;
  phrasePlayId?: string;
  contextId: string;
  contextPlayId?: string;
  contextJa?: string;
  contextEn?: string;
}

export interface GuestScenario {
  id: string;
  templateId?: string;
  titleJa: string;
  titleEn?: string;
  titleId: string;
  titlePlayId?: string;
  category:
    | 'smooth_checkin'
    | 'anomaly_checkin'
    | 'walkin'
    | 'forgot_id'
    | 'complaint'
    | 'checkout'
    | 'service_request';
  guestName: string;
  guestNameRuby?: string;
  guestProfileId?: string;
  gender?: GuestGender;
  archetype: GuestArchetype;
  appearance?: GuestAppearance;
  preferredPayment: 'Cash' | 'Card';
  cashTendered?: number; // e.g., 20000 JPY when paying cash
  memoSummaryId?: string;
  memoSummaryPlayId?: string;
  memoSummaryJa?: string;
  memoSummaryEn?: string;
  document: PresentedDocument;
  initialReservations: ReservationRecord[]; // Reservations injected/relevant when guest arrives
  activeReservationId?: string; // Primary booking id in PMS
  occupiedRoomSetup?: {
    roomNumber: string;
    occupantName: string;
    type: RoomType;
    smoking: SmokingPref;
    status?: RoomStatus;
    extras?: BillingExtra[];
    nights?: number;
  };
  pmsExpectations: {
    roomType: RoomType;
    smoking: SmokingPref;
    highFloor: boolean;
    quiet: boolean;
    nights: number;
    expectedDiscrepancy?: 'NAME_TYPO' | 'DOUBLE_BOOKING' | 'NO_ID' | 'EXPIRED_ID';
    oldBrokenRoom?: string;
    targetOccupiedRoom?: string;
    companyReceiptName?: string;
    extensionNightRate?: number;
    customNightRate?: number;
    roomPlanLabel?: string;
    roomPlanLabelJa?: string;
    roomPlanLabelEn?: string;
    roomPlanLabelPlayId?: string;
    isDepositPreAuthOnly?: boolean;
    depositAmount?: number;
    lostItemDesc?: string;
    lostItemDescPlayId?: string;
    paymentRequired: boolean;
    totalBill: number;
  };
  steps: ScenarioStep[];
  keyPhrases: ScenarioPhrase[];
}

export interface MistakeEntry {
  id: string;
  guestName: string;
  category: 'Bahasa / Keigo' | 'Bahasa / Hospitality' | 'SOP / PMS';
  playerAction: string;
  explanationId: string;
  explanationPlayId?: string;
  explanationJa?: string;
  explanationEn?: string;
  recommendedJa?: string;
  recommendedEn?: string;
  recommendedId: string;
  recommendedPlayId?: string;
  reputationPenalty: number;
}

export interface FeedbackPopupData {
  id: string;
  category: 'Bahasa / Keigo' | 'Bahasa / Hospitality' | 'SOP / PMS';
  explanationId: string;
  explanationPlayId?: string;
  explanationJa?: string;
  explanationEn?: string;
  recommendedJa?: string;
  recommendedEn?: string;
  recommendedId: string;
  recommendedPlayId?: string;
  reputationPenalty: number;
}

export interface ShiftStats {
  shiftDay: number;
  mode: ShiftMode;
  guestsServed: number;
  totalGuests: number;
  reputation: number;
  keigoCorrect: number;
  keigoTotal: number;
  pmsCorrect: number;
  pmsTotal: number;
  timeRemainingSec: number;
  totalShiftSec: number;
  mistakes: MistakeEntry[];
  learnedPhrases: ScenarioPhrase[];
}

export interface ShiftEvaluation {
  rank: 'S' | 'A' | 'B' | 'C' | 'D';
  keigoScore: number; // 0-100
  pmsScore: number; // 0-100
  satisfactionScore: number; // 0-100
  speedScore: number; // 0-100
  overallScore: number; // 0-100
}

export type ShiftRank = ShiftEvaluation['rank'];

export const TOTAL_DAILY_SHIFTS = 12;

export interface DailyProgressState {
  unlockedShift: number;
  completedShifts: number[];
  shiftGrades: Record<number, ShiftRank>;
  debugUnlockAll: boolean;
}

export type KamusCategory =
  | 'Check-in / Check-out'
  | 'Keigo & Staff'
  | 'Room & PMS'
  | 'Trouble & Complaint';

export interface KamusEntry {
  id: string;
  wordJa: string; // Supports 漢字[かんじ] furigana markup
  phraseEn?: string;
  phrasePlayId?: string;
  readingKana: string;
  meaningJa?: string;
  meaningEn?: string;
  meaningId: string;
  meaningPlayId?: string;
  category: KamusCategory;
  contextJa?: string;
  contextId: string;
  contextPlayId?: string;
  contextEn?: string;
  source: 'scenario' | 'pms' | 'ai';
}

export interface StaffLineDisplay {
  ja: string;
  en?: string;
  id: string;
  playId?: string;
  isSpeaking?: boolean;
}

