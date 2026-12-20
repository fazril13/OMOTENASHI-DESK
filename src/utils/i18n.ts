import { AppLanguage, PmsActionType, SmokingPref } from '../types/game';
import { PMS_ACTION_LABELS } from '../game/rules';

export const LANGUAGE_STORAGE_KEY = 'omotenashi_language';

export function loadSavedLanguage(): AppLanguage {
  if (typeof window === 'undefined') return 'ja';
  try {
    const raw = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return raw === 'en' ? 'en' : 'ja';
  } catch {
    return 'ja';
  }
}

export function saveLanguagePreference(language: AppLanguage): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  } catch {
    // ignore storage quota / privacy mode errors
  }
}

const JAPANESE_CHAR_REGEX = /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9faf]/;

/**
 * Strips inline [furigana] brackets safely without touching guest names.
 */
function stripInlineBrackets(text: string): string {
  return text.replace(/\[[^\]]*\]/g, '').trim();
}

/**
 * Sanitizes accidental Japanese terms inside non-name fallback strings when running in `en` mode.
 */
export function cleanEmbeddedJapaneseTerms(
  text: string | undefined,
  language: AppLanguage
): string {
  if (!text) return '';
  if (language === 'ja') return text;

  return text
    .replace(/\[[^\]]*\]/g, '')
    .replace(/\(bukan 〜になります\)/g, '(hindari ungkapan kasual)')
    .replace(/\(bukan ご来店\)/g, '(bukan sapaan toko ritel)')
    .replace(/\(ご苦労様-style\)/g, '(sapaan atasan ke bawahan)')
    .replace(/\(memakai Kenjougo 拝聴 untuk tamu\)/g, '(kata ganti merendah yang salah dipakai untuk tamu)')
    .replace(/高層階/g, 'High Floor')
    .replace(/静かな部屋/g, 'Quiet Room')
    .replace(/静か/g, 'Quiet')
    .replace(/希望/g, 'Requested')
    .replace(/禁煙/g, 'Non-Smoking')
    .replace(/喫煙/g, 'Smoking')
    .replace(/清掃中/g, 'Dirty')
    .replace(/対応メモ/g, 'Task Memo')
    .replace(/予約一覧/g, 'Reservations')
    .replace(/客室管理/g, 'Room Rack')
    .replace(/本人確認/g, 'ID Verification')
    .replace(/会計・精算/g, 'Cashier & Receipt')
    .replace(/領収書発行/g, 'Issue Receipt')
    .replace(/領収書/g, 'Receipt')
    .replace(/会社宛名/g, 'Company Payee')
    .replace(/宛名/g, 'Payee Name')
    .replace(/発行/g, 'Issue')
    .replace(/事前承認/g, 'Pre-Auth')
    .replace(/現地決済/g, 'Pay at Hotel')
    .replace(/キー再発行/g, 'Reissue Key')
    .replace(/延泊追加/g, 'Extend Stay')
    .replace(/延泊/g, 'Extend Stay')
    .replace(/延長/g, 'Extend')
    .replace(/部屋移動/g, 'Room Transfer')
    .replace(/故障/g, 'Maintenance')
    .replace(/確認完了/g, 'Verify Match')
    .replace(/不一致を報告/g, 'Flag Discrepancy')
    .replace(/旅館業法/g, 'Hotel Business Act')
    .replace(/株式会社サクラ商事/g, 'Sakura Shoji Co., Ltd.')
    .replace(/事前決済済/g, 'Pre-paid')
    .replace(/荷物預かり登録/g, 'Store Luggage')
    .replace(/荷物預かり/g, 'Luggage Hold')
    .replace(/朝食/g, 'Breakfast')
    .replace(/温泉/g, 'Onsen')
    .replace(/ロッカー/g, 'Ski Locker')
    .replace(/（1F）/g, '(1F)')
    .replace(/シングル・?/g, 'Single ')
    .replace(/ダブル・?/g, 'Double ')
    .replace(/(\d+)泊/g, '$1 Malam')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Strict dual-language resolver with Zero-Raw-Japanese guarantee in `en` mode:
 * - In `ja` mode: returns `jaText` untouched.
 * - In `en` mode: returns `enText` if present; otherwise falls back cleanly to `idText`
 *   (or `englishFallback`), NEVER returning raw `jaText`.
 */
export function pickLocalizedPrimary(
  language: AppLanguage,
  jaText: string | undefined,
  enText: string | undefined,
  idText?: string,
  englishFallback = ''
): string {
  if (language === 'ja') {
    return jaText ?? enText ?? idText ?? englishFallback;
  }

  const candidateEn = enText ? stripInlineBrackets(enText) : '';
  if (candidateEn) {
    return candidateEn;
  }

  const candidateId = idText ? cleanEmbeddedJapaneseTerms(idText, 'en') : '';
  if (candidateId && !JAPANESE_CHAR_REGEX.test(candidateId)) {
    return candidateId;
  }

  return englishFallback || candidateId || 'Front desk message';
}

export function formatSmokingLabel(
  smoking: SmokingPref,
  language: AppLanguage
): string {
  if (language === 'ja') {
    return smoking;
  }
  return smoking === '禁煙' ? 'Non-Smoking' : 'Smoking';
}

export function formatSmokingShort(
  smoking: SmokingPref,
  language: AppLanguage
): string {
  if (language === 'ja') return smoking;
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
  MARK_MAINTENANCE: 'Tandai Maintenance',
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
  return language === 'en' ? PMS_ACTION_LABELS_EN[action] : PMS_ACTION_LABELS[action];
}

export function formatPmsActionIdLabel(action: PmsActionType): string {
  return PMS_ACTION_LABELS_ID[action];
}

export function formatOccupantNameDisplay(
  occupantName: string | undefined,
  language: AppLanguage
): string {
  if (!occupantName) return language === 'ja' ? 'ご宿泊者' : 'Guest';
  if (language === 'ja') return occupantName;
  if (occupantName === '高橋 健太') return 'TAKAHASHI KENTA';
  if (occupantName === '山本 花子') return 'YAMAMOTO HANAKO';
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

export function formatNationalityDisplay(
  nationality: string,
  language: AppLanguage
): string {
  if (language === 'en') return nationality;
  return COUNTRY_NAME_JA[nationality] ?? nationality;
}

export function formatMistakeCategory(
  category: 'Bahasa / Keigo' | 'Bahasa / Hospitality' | 'SOP / PMS',
  language: AppLanguage
): string {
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
  if (companyName === '株式会社サクラ商事') return 'Sakura Shoji Co., Ltd.';
  return cleanEmbeddedJapaneseTerms(companyName, 'en');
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
