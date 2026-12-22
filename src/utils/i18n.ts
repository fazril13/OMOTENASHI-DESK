import { AppLanguage, PmsActionType, SmokingPref } from '../types/game';
import { PMS_ACTION_LABELS } from '../game/rules';
import { ALL_GUEST_PROFILES } from '../data/guestPool';
import { stripFurigana } from './furigana';

export const LANGUAGE_STORAGE_KEY = 'omotenashi_language';
export const DEFAULT_LANGUAGE: AppLanguage = 'id';

export function t3<T>(
  language: AppLanguage,
  idVal: T,
  enVal: T,
  jaVal: T
): T {
  if (language === 'id') return idVal;
  if (language === 'en') return enVal;
  return jaVal;
}

export function loadSavedLanguage(
  storage?: Pick<Storage, 'getItem'> | null
): AppLanguage {
  const store =
    storage !== undefined
      ? storage
      : typeof window !== 'undefined'
        ? window.localStorage
        : null;
  if (!store) return DEFAULT_LANGUAGE;
  try {
    const raw = store.getItem(LANGUAGE_STORAGE_KEY);
    if (raw === 'id' || raw === 'en' || raw === 'ja') {
      return raw;
    }
    return DEFAULT_LANGUAGE;
  } catch {
    return DEFAULT_LANGUAGE;
  }
}

export function saveLanguagePreference(
  language: AppLanguage,
  storage?: Pick<Storage, 'setItem'> | null
): void {
  const store =
    storage !== undefined
      ? storage
      : typeof window !== 'undefined'
        ? window.localStorage
        : null;
  if (!store) return;
  try {
    store.setItem(LANGUAGE_STORAGE_KEY, language);
  } catch {
    // ignore storage quota / privacy mode errors
  }
}

export const JAPANESE_CHAR_REGEX = /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9faf]/;

/**
 * Strips inline [furigana] brackets safely without touching guest names.
 */
function stripInlineBrackets(text: string): string {
  return text.replace(/\[[^\]]*\]/g, '').trim();
}

/**
 * Protected proper nouns, brand tokens, and currency/PMS codes that must never
 * be stripped or flagged as untranslated leakage in `id` or `en` modes.
 */
export const PROTECTED_DOMAIN_TOKENS = [
  'Alps Hotel Hakuba',
  'ALPS HOTEL HAKUBA',
  'Hakuba',
  'Johan',
  'PMS',
  'OTA',
  'SOP',
  'ID',
  'Single',
  'Double',
  'JPY',
  '¥',
] as const;

/**
 * Sanitizes accidental Japanese terms inside non-name strings when running in `en` or `id` mode,
 * while leaving protected proper nouns, brand names, `¥`, and PMS codes intact.
 */
export function cleanEmbeddedJapaneseTerms(
  text: string | undefined,
  language: AppLanguage
): string {
  if (!text) return '';
  if (language === 'ja') return text;

  const isId = language === 'id';

  const cleaned = text
    .replace(/\[[^\]]*\]/g, '')
    .replace(/\(bukan 〜になります\)/g, '(hindari ungkapan kasual)')
    .replace(/\(bukan ご来店\)/g, '(bukan sapaan toko ritel)')
    .replace(/\(ご苦労様-style\)/g, '(sapaan atasan ke bawahan)')
    .replace(
      /\(memakai Kenjougo 拝聴 untuk tamu\)/g,
      '(kata ganti merendah yang salah dipakai untuk tamu)'
    )
    .replace(/高層階/g, isId ? 'Lantai Tinggi' : 'High Floor')
    .replace(/静かな部屋/g, isId ? 'Kamar Tenang' : 'Quiet Room')
    .replace(/静か/g, isId ? 'Tenang' : 'Quiet')
    .replace(/希望/g, isId ? 'Permintaan' : 'Requested')
    .replace(/禁煙/g, isId ? 'Bebas Asap Rokok' : 'Non-Smoking')
    .replace(/喫煙/g, isId ? 'Merokok' : 'Smoking')
    .replace(/清掃中/g, isId ? 'Kotor' : 'Dirty')
    .replace(/対応メモ/g, isId ? 'Catatan Tugas' : 'Task Memo')
    .replace(/予約一覧/g, isId ? 'Daftar Reservasi' : 'Reservations')
    .replace(/客室管理/g, isId ? 'Rak Kamar' : 'Room Rack')
    .replace(/本人確認/g, isId ? 'Verifikasi ID' : 'ID Verification')
    .replace(/会計・精算/g, isId ? 'Kasir & Struk' : 'Cashier & Receipt')
    .replace(/領収書発行/g, isId ? 'Cetak Struk' : 'Issue Receipt')
    .replace(/領収書/g, isId ? 'Struk / Kuitansi' : 'Receipt')
    .replace(/会社宛名/g, isId ? 'Nama Perusahaan' : 'Company Payee')
    .replace(/宛名/g, isId ? 'Penerima' : 'Payee Name')
    .replace(/発行/g, isId ? 'Terbitkan' : 'Issue')
    .replace(/事前承認/g, isId ? 'Pra-Otorisasi' : 'Pre-Auth')
    .replace(/現地決済/g, isId ? 'Bayar di Hotel' : 'Pay at Hotel')
    .replace(/キー再発行/g, isId ? 'Terbitkan Ulang Kunci' : 'Reissue Key')
    .replace(/延泊追加/g, isId ? 'Perpanjang Menginap' : 'Extend Stay')
    .replace(/延泊/g, isId ? 'Perpanjang Menginap' : 'Extend Stay')
    .replace(/延長/g, isId ? 'Perpanjang' : 'Extend')
    .replace(/部屋移動/g, isId ? 'Pindah Kamar' : 'Room Transfer')
    .replace(/故障/g, isId ? 'Perbaikan' : 'Maintenance')
    .replace(/確認完了/g, isId ? 'Cocok & Verifikasi' : 'Verify Match')
    .replace(/不一致を報告/g, isId ? 'Lapor Anomali' : 'Flag Discrepancy')
    .replace(/旅館業法/g, isId ? 'Regulasi Penginapan' : 'Hotel Business Act')
    .replace(
      /株式会社サクラ商事/g,
      isId ? 'PT Sakura Shoji' : 'Sakura Shoji Co., Ltd.'
    )
    .replace(/事前決済済/g, isId ? 'Sudah Dibayar' : 'Pre-paid')
    .replace(/荷物預かり登録/g, isId ? 'Titip Bagasi' : 'Store Luggage')
    .replace(/荷物預かり/g, isId ? 'Titip Bagasi' : 'Luggage Hold')
    .replace(/朝食/g, isId ? 'Sarapan' : 'Breakfast')
    .replace(/温泉/g, isId ? 'Pemandian Air Panas (Onsen)' : 'Onsen')
    .replace(/ロッカー/g, isId ? 'Loker Ski' : 'Ski Locker')
    .replace(/（1F）/g, '(1F)')
    .replace(/シングル・?/g, 'Single ')
    .replace(/ダブル・?/g, 'Double ')
    .replace(/(\d+)泊/g, '$1 Malam')
    .replace(/\s+/g, ' ')
    .trim();

  if (isId) {
    // Scrub any parenthetical Japanese character echoes inside Indonesian strings
    return cleaned
      .replace(/\([^)]*[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9faf][^)]*\)/g, '')
      .replace(/「[^」]*[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9faf][^」]*」/g, '')
      .replace(/[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9faf]+/g, '')
      .replace(/\s+/g, ' ')
      .replace(/\s+([.,!?])/g, '$1')
      .trim();
  }

  return cleaned;
}

/**
 * Strict trilingual resolver with Zero-Raw-Japanese guarantee in `en` and `id` modes:
 * - In `ja` mode: returns `jaText` untouched.
 * - In `en` mode: returns `enText` if present; otherwise falls back cleanly to scrubbed `idText` or `fallback`.
 * - In `id` mode: returns pure playable Indonesian (`playIdText`) if present, else scrubbed `idText` (or `fallback`),
 *   NEVER returning raw `jaText` or untranslated English sentences.
 */
export function pickLocalizedPrimary(
  language: AppLanguage,
  jaText: string | undefined,
  enText: string | undefined,
  idText?: string,
  fallback = '',
  playIdText?: string
): string {
  if (language === 'ja') {
    return jaText ?? enText ?? idText ?? fallback;
  }

  if (language === 'id') {
    const candidatePlayId = playIdText
      ? cleanEmbeddedJapaneseTerms(playIdText, 'id')
      : '';
    if (candidatePlayId && !JAPANESE_CHAR_REGEX.test(candidatePlayId)) {
      return candidatePlayId;
    }

    const candidateId = idText ? cleanEmbeddedJapaneseTerms(idText, 'id') : '';
    if (candidateId && !JAPANESE_CHAR_REGEX.test(candidateId)) {
      return candidateId;
    }

    return fallback || 'Pesan resepsionis';
  }

  const candidateEn = enText ? stripInlineBrackets(enText) : '';
  if (candidateEn && !JAPANESE_CHAR_REGEX.test(candidateEn)) {
    return candidateEn;
  }

  const candidateId = idText ? cleanEmbeddedJapaneseTerms(idText, 'en') : '';
  if (candidateId && !JAPANESE_CHAR_REGEX.test(candidateId)) {
    return candidateId;
  }

  return fallback || candidateId || 'Front desk message';
}

export function formatSmokingLabel(
  smoking: SmokingPref,
  language: AppLanguage
): string {
  if (language === 'ja') {
    return smoking;
  }
  if (language === 'id') {
    return smoking === '禁煙' ? 'Bebas Asap Rokok' : 'Area Merokok';
  }
  return smoking === '禁煙' ? 'Non-Smoking' : 'Smoking';
}

export function formatSmokingShort(
  smoking: SmokingPref,
  language: AppLanguage
): string {
  if (language === 'ja') return smoking;
  if (language === 'id') {
    return smoking === '禁煙' ? 'Bebas Rokok' : 'Merokok';
  }
  return smoking === '禁煙' ? 'Non-Smoking' : 'Smoking';
}

export function formatRoomTypeLabel(
  roomType: 'Single' | 'Double',
  language: AppLanguage
): string {
  if (language === 'ja') {
    return roomType === 'Single' ? 'シングル' : 'ダブル';
  }
  return roomType;
}

export const PMS_ACTION_LABELS_EN: Record<PmsActionType, string> = {
  CREATE_WALKIN: 'Create Walk-in',
  RESOLVE_DUPLICATE: 'Resolve Duplicate',
  VERIFY_ID: 'Verify ID',
  FLAG_ID_DISCREPANCY: 'Flag Discrepancy',
  ASSIGN_ROOM: 'Assign Room',
  CHANGE_ROOM: 'Change Room',
  MARK_MAINTENANCE: 'Mark Maintenance',
  REISSUE_KEY: 'Reissue Key',
  EXTEND_STAY: 'Extend +1 Night',
  STORE_LUGGAGE: 'Store Luggage',
  RESOLVE_LOST_FOUND: 'Return Lost Item',
  PROCESS_PAYMENT: 'Process Payment',
  ISSUE_RECEIPT: 'Issue Receipt',
};

export const PMS_ACTION_LABELS_ID: Record<PmsActionType, string> = {
  CREATE_WALKIN: 'Buat Walk-in',
  RESOLVE_DUPLICATE: 'Hapus Duplikat',
  VERIFY_ID: 'Verifikasi ID',
  FLAG_ID_DISCREPANCY: 'Lapor Anomali ID',
  ASSIGN_ROOM: 'Pilih Kamar',
  CHANGE_ROOM: 'Pindah Kamar',
  MARK_MAINTENANCE: 'Tandai Perbaikan',
  REISSUE_KEY: 'Terbitkan Ulang Kunci',
  EXTEND_STAY: 'Perpanjang +1 Malam',
  STORE_LUGGAGE: 'Catat Bagasi',
  RESOLVE_LOST_FOUND: 'Serahkan Barang Tertinggal',
  PROCESS_PAYMENT: 'Proses Pembayaran',
  ISSUE_RECEIPT: 'Cetak Struk',
};

export function formatPmsActionLabel(
  action: PmsActionType,
  language: AppLanguage
): string {
  if (language === 'id') return PMS_ACTION_LABELS_ID[action];
  if (language === 'en') return PMS_ACTION_LABELS_EN[action];
  return PMS_ACTION_LABELS[action];
}

export function formatPmsActionIdLabel(action: PmsActionType): string {
  return PMS_ACTION_LABELS_ID[action];
}

export function formatOccupantNameDisplay(
  occupantName: string | undefined,
  language: AppLanguage
): string {
  if (!occupantName) {
    return t3(language, 'Tamu', 'Guest', 'ご宿泊者');
  }
  const normalized = occupantName.trim().toLowerCase();
  const matchedProfile = ALL_GUEST_PROFILES.find((profile) => {
    const plainJa = stripFurigana(profile.guestNameRuby).trim().toLowerCase();
    const baseName = profile.guestName.replace(/\s*\([^)]*\)\s*/, '').trim().toLowerCase();
    return (
      profile.romajiFull.toLowerCase() === normalized ||
      profile.guestName.toLowerCase() === normalized ||
      plainJa === normalized ||
      baseName === normalized
    );
  });
  if (matchedProfile) {
    return language === 'ja'
      ? stripFurigana(matchedProfile.guestNameRuby)
      : matchedProfile.romajiFull;
  }
  return occupantName;
}

const COUNTRY_NAME_JA: Record<string, string> = {
  Japan: '日本',
  'United States': 'アメリカ合衆国',
  USA: 'アメリカ合衆国',
  Indonesia: 'インドネシア',
  Argentina: 'アルゼンチン',
  Portugal: 'ポルトガル',
  'South Korea': '大韓民国',
  Korea: '大韓民国',
  Australia: 'オーストラリア',
  Belarus: 'ベラルーシ',
  Germany: 'ドイツ',
  'United Kingdom': 'イギリス',
  UK: 'イギリス',
  Canada: 'カナダ',
  France: 'フランス',
  Taiwan: '台湾',
  China: '中国',
  Singapore: 'シンガポール',
};

const COUNTRY_NAME_ID: Record<string, string> = {
  Japan: 'Jepang',
  'United States': 'Amerika Serikat',
  USA: 'Amerika Serikat',
  Indonesia: 'Indonesia',
  Argentina: 'Argentina',
  Portugal: 'Portugal',
  'South Korea': 'Korea Selatan',
  Korea: 'Korea Selatan',
  Australia: 'Australia',
  Belarus: 'Belarus',
  Germany: 'Jerman',
  'United Kingdom': 'Inggris',
  UK: 'Inggris',
  Canada: 'Kanada',
  France: 'Prancis',
  Taiwan: 'Taiwan',
  China: 'Tiongkok',
  Singapore: 'Singapura',
};

export function formatNationalityDisplay(
  nationality: string,
  language: AppLanguage
): string {
  if (language === 'en') return nationality;
  if (language === 'id') return COUNTRY_NAME_ID[nationality] ?? nationality;
  return COUNTRY_NAME_JA[nationality] ?? nationality;
}

export function formatMistakeCategory(
  category: 'Bahasa / Keigo' | 'Bahasa / Hospitality' | 'SOP / PMS',
  language: AppLanguage
): string {
  if (language === 'id') {
    return category === 'SOP / PMS' ? 'SOP / PMS' : 'Etika Pelayanan';
  }
  if (language === 'en') {
    return category === 'SOP / PMS' ? 'SOP / PMS' : 'Hospitality Tone';
  }
  return category === 'SOP / PMS' ? 'SOP・PMS' : '敬語・接客';
}

export function formatCompanyReceiptName(
  companyName: string | undefined,
  language: AppLanguage
): string {
  if (!companyName) return '';
  if (language === 'ja') return companyName;
  if (companyName === '株式会社サクラ商事') {
    return language === 'id' ? 'PT Sakura Shoji' : 'Sakura Shoji Co., Ltd.';
  }
  return cleanEmbeddedJapaneseTerms(companyName, language);
}

export function doesCompanyReceiptMatch(
  entered: string,
  expectedCompany: string
): boolean {
  const norm = (val: string) =>
    val.toLowerCase().replace(/[\s.,'"()\-_/]/g, '').trim();
  const enteredNorm = norm(entered);
  if (!enteredNorm) return false;
  const expectedNorm = norm(expectedCompany);
  if (enteredNorm.includes(expectedNorm) || enteredNorm === expectedNorm) {
    return true;
  }
  if (expectedCompany === '株式会社サクラ商事') {
    return enteredNorm.includes('sakurashoji');
  }
  return false;
}

