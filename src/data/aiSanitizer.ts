import { AppLanguage } from '../types/game';
import { stripFurigana } from '../utils/furigana';
import { cleanEmbeddedJapaneseTerms, JAPANESE_CHAR_REGEX } from '../utils/i18n';

export const AI_CHOICE_MAX_WORDS_EN = 16;
export const AI_CHOICE_MAX_WORDS_ID = 16;
export const AI_CHOICE_MAX_CHARS_JA = 38;

const KEIGO_JARGON_REGEX = /\b(baito keigo|sonkeigo|kenjougo|keigo)\b/i;

export function countEnglishWords(text: string): number {
  return String(text || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

export function sanitizeIdField(raw: unknown, fallback: string): string {
  if (typeof raw !== 'string') return fallback;
  const cleaned = cleanEmbeddedJapaneseTerms(raw, 'id')
    .replace(/\[[^\]]*(?:keigo|baito|sonkeigo|kenjougo)[^\]]*\]/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (
    !cleaned ||
    JAPANESE_CHAR_REGEX.test(cleaned) ||
    KEIGO_JARGON_REGEX.test(cleaned)
  ) {
    return fallback;
  }
  return cleaned;
}

export function isValidMicroTurnChoice(
  choice: any,
  language: AppLanguage
): boolean {
  if (!choice || typeof choice !== 'object') return false;
  if (language === 'id') {
    const candidate =
      typeof choice.textPlayId === 'string' && choice.textPlayId.trim()
        ? choice.textPlayId.trim()
        : typeof choice.textId === 'string'
          ? choice.textId.trim()
          : '';
    if (!candidate) return false;
    if (JAPANESE_CHAR_REGEX.test(candidate)) return false;
    if (KEIGO_JARGON_REGEX.test(candidate)) return false;
    return countEnglishWords(candidate) <= AI_CHOICE_MAX_WORDS_ID;
  }
  if (language === 'en') {
    if (typeof choice.textEn !== 'string' || !choice.textEn.trim()) return false;
    if (JAPANESE_CHAR_REGEX.test(choice.textEn)) return false;
    return countEnglishWords(choice.textEn) <= AI_CHOICE_MAX_WORDS_EN;
  }
  if (typeof choice.textJa !== 'string' || !choice.textJa.trim()) return false;
  return stripFurigana(choice.textJa).length <= AI_CHOICE_MAX_CHARS_JA;
}

export function hasValidStepChoices(
  choices: any,
  language: AppLanguage
): boolean {
  if (!Array.isArray(choices) || choices.length !== 3) return false;

  let correctCount = 0;
  const seenIds = new Set<string>();
  const hasAnyExplicitId = choices.some(
    (c) => c && typeof c === 'object' && 'id' in c && c.id !== undefined
  );

  for (const c of choices) {
    if (!isValidMicroTurnChoice(c, language)) return false;
    if (hasAnyExplicitId) {
      if (typeof c.id !== 'string' || !c.id.trim()) return false;
      if (seenIds.has(c.id.trim())) return false;
      seenIds.add(c.id.trim());
    }
    const isCorrect =
      typeof c.isCorrect === 'boolean' ? c.isCorrect : c.quality === 'keigo';
    if (isCorrect) correctCount += 1;
  }

  return correctCount === 1;
}

export function sanitizeGeneratedScenarios(
  rawScenarios: any[],
  language: AppLanguage = 'id'
): any[] {
  const isId = language === 'id';
  const isEn = language === 'en';
  const isJa = language === 'ja';
  // Convert Gemini JSON output into full GuestScenario objects aligned with our 20-room rack
  // and 4-6 dialogue micro-turn structure (with strict 2-line choice caps and ID hygiene).
  const cleanRoomCandidates: Record<string, string[]> = {
    'Single-禁煙': ['301', '401', '501', '601', '602'],
    'Single-喫煙': ['202', '302'],
    'Double-禁煙': ['303', '403', '503', '603'],
    'Double-喫煙': ['204', '404', '504', '604'],
  };
  const usedOccupiedRooms = new Set<string>(['203', '304', '502']);

  return rawScenarios.slice(0, 6).map((item, index) => {
    const category = item.category || 'smooth_checkin';
    const subtype = item.serviceSubtype || 'none';
    const roomType = item.reservation?.roomType === 'Double' ? 'Double' : 'Single';
    const rawSmoking = String(item.reservation?.smoking || '').trim();
    const smoking =
      rawSmoking === '喫煙' ||
      (/smoking/i.test(rawSmoking) && !/non[-\s]?smoking/i.test(rawSmoking))
        ? '喫煙'
        : '禁煙';
    const nights = Math.max(1, Math.min(3, Number(item.reservation?.nights || 1)));
    const rate = roomType === 'Single' ? 9800 : 14800;
    const extraAmt = Number(item.reservation?.extraAmount || 0);
    const prepaid = Boolean(item.reservation?.prepaid);

    const resId = `ai-res-${index + 1}`;
    const bookingCode = item.reservation?.bookingCode || `OM-${5100 + index}`;

    let assignedExistingRoom: string | undefined;
    if (
      category === 'complaint' ||
      category === 'checkout' ||
      category === 'service_request'
    ) {
      const pool = cleanRoomCandidates[`${roomType}-${smoking}`] || ['301'];
      assignedExistingRoom = pool.find((r) => !usedOccupiedRooms.has(r)) || pool[0];
      usedOccupiedRooms.add(assignedExistingRoom);
    }

    const expectedDiscrepancy =
      item.expectedDiscrepancy && item.expectedDiscrepancy !== 'NONE'
        ? item.expectedDiscrepancy
        : undefined;

    const totalBill =
      category === 'complaint' ||
      subtype === 'lost_key' ||
      subtype === 'early_checkin' ||
      subtype === 'forgotten_item'
        ? 0
        : subtype === 'stay_extension'
          ? rate
          : (prepaid ? 0 : rate * nights) +
            (category === 'checkout' || subtype === 'late_checkout'
              ? Math.max(1000, extraAmt)
              : extraAmt);

    const paymentRequired =
      category !== 'complaint' && category !== 'forgot_id' && totalBill > 0;

    const preferredPayment = item.preferredPayment === 'Cash' ? 'Cash' : 'Card';
    const cashTendered =
      preferredPayment === 'Cash' && paymentRequired
        ? Math.ceil((totalBill + 100) / 1000) * 1000
        : undefined;

    const requiredPmsActions: string[] = [];
    if (category === 'walkin') {
      requiredPmsActions.push('CREATE_WALKIN', 'VERIFY_ID', 'ASSIGN_ROOM');
    } else if (category === 'complaint') {
      requiredPmsActions.push('CHANGE_ROOM', 'MARK_MAINTENANCE');
    } else if (category === 'checkout') {
      // checkout needs payment + receipt
    } else if (category === 'service_request') {
      if (subtype === 'lost_key') {
        requiredPmsActions.push('VERIFY_ID', 'REISSUE_KEY');
      } else if (subtype === 'early_checkin') {
        requiredPmsActions.push('VERIFY_ID', 'STORE_LUGGAGE');
      } else if (subtype === 'forgotten_item') {
        requiredPmsActions.push('VERIFY_ID', 'RESOLVE_LOST_FOUND');
      } else if (subtype === 'stay_extension') {
        requiredPmsActions.push('EXTEND_STAY');
      } else {
        requiredPmsActions.push('VERIFY_ID');
      }
    } else {
      if (item.reservation?.hasDuplicate) {
        requiredPmsActions.push('RESOLVE_DUPLICATE');
      }
      if (expectedDiscrepancy) {
        requiredPmsActions.push('FLAG_ID_DISCREPANCY');
      } else {
        requiredPmsActions.push('VERIFY_ID');
      }
      requiredPmsActions.push('ASSIGN_ROOM');
    }

    if (paymentRequired) {
      requiredPmsActions.push('PROCESS_PAYMENT', 'ISSUE_RECEIPT');
    }

    const isBlockedStaffJohan = (name: string): boolean => {
      const normalized = name.trim();
      if (!normalized) return true;
      if (
        /^johan\s+liebert$/i.test(normalized) ||
        /^liebert\s+johan$/i.test(normalized)
      ) {
        return false;
      }
      return /^johan(\s+.*)?$/i.test(normalized);
    };

    const rawGuestName = String(item.guestName || '').trim();
    const safeGuestName = isBlockedStaffJohan(rawGuestName)
      ? `Tamu ${index + 1}`
      : rawGuestName;
    const rawResGuestName = String(item.reservation?.guestName || '').trim();
    const safeResGuestName = isBlockedStaffJohan(rawResGuestName)
      ? safeGuestName.toUpperCase()
      : rawResGuestName;

    const extras =
      category === 'checkout' || subtype === 'late_checkout' || extraAmt > 0
        ? [
            {
              labelJa: !isJa
                ? ''
                : item.reservation?.extraLabelJa || 'ご朝食[ちょうしょく]',
              labelEn:
                item.reservation?.extraLabelEn || 'Hotel Service Charge',
              labelId: sanitizeIdField(
                item.reservation?.extraLabelId,
                'Biaya Tambahan Layanan'
              ),
              labelPlayId: sanitizeIdField(
                item.reservation?.extraLabelPlayId ??
                  item.reservation?.extraLabelId,
                'Biaya Tambahan Layanan'
              ),
              amount:
                category === 'checkout' || subtype === 'late_checkout'
                  ? Math.max(1000, extraAmt)
                  : extraAmt,
            },
          ]
        : [];

    const smokingDisplay = isId
      ? smoking === '喫煙'
        ? 'Area Merokok'
        : 'Bebas Asap Rokok'
      : isEn
        ? smoking === '喫煙'
          ? 'Smoking'
          : 'Non-Smoking'
        : smoking;

    const cleanResNoteId = sanitizeIdField(
      item.reservation?.notePlayId ?? item.reservation?.note,
      `${roomType} ${smoking === '喫煙' ? 'Area Merokok' : 'Bebas Asap Rokok'}`
    );

    const initialReservations =
      category === 'walkin'
        ? []
        : [
            {
              id: resId,
              bookingCode,
              guestName: safeResGuestName,
              guestNameRuby: !isJa ? undefined : item.guestNameRuby,
              roomType,
              smoking,
              nights,
              highFloorRequested: Boolean(item.reservation?.highFloorRequested),
              quietRequested: Boolean(item.reservation?.quietRequested),
              checkInStatus:
                category === 'complaint' || category === 'checkout'
                  ? 'CheckedIn'
                  : 'Pending',
              assignedRoom: assignedExistingRoom,
              prepaid,
              extras,
              note: isId
                ? cleanResNoteId
                : isEn
                  ? item.reservation?.noteEn || `${roomType} ${smokingDisplay}`
                  : item.reservation?.note || `${roomType} ${smoking}`,
              notePlayId: cleanResNoteId,
              noteJa: !isJa
                ? undefined
                : item.reservation?.noteJa || `${roomType}・${smoking}`,
              noteEn: item.reservation?.noteEn || `${roomType} ${smokingDisplay}`,
            },
            ...(item.reservation?.hasDuplicate
              ? [
                  {
                    id: `${resId}-dup`,
                    bookingCode: `${bookingCode}-D`,
                    guestName: safeResGuestName,
                    roomType,
                    smoking,
                    nights,
                    highFloorRequested: false,
                    quietRequested: false,
                    checkInStatus: 'Pending',
                    prepaid: false,
                    extras: [],
                    isDuplicateOf: resId,
                    note: isEn
                      ? 'OTA System Duplicate'
                      : 'Duplikat sistem OTA',
                    notePlayId: 'Duplikat sistem OTA',
                    noteJa: !isJa ? undefined : '予約サイト重複データ',
                    noteEn: 'OTA System Duplicate',
                  },
                ]
              : []),
          ];

    const buildFallbackChoices = (
      kind: 'open1' | 'open2' | 'close1' | 'close2'
    ) => {
      if (isId) {
        if (kind === 'open2') {
          return [
            {
              textId:
                'Untuk verifikasi, bolehkah saya melihat kartu identitas atau konfirmasi reservasi Anda?',
              textPlayId:
                'Untuk verifikasi, bolehkah saya melihat kartu identitas atau konfirmasi reservasi Anda?',
              isCorrect: true,
              quality: 'keigo',
              guestReplyId: 'Ya, ini dokumen saya. Terima kasih.',
              guestReplyPlayId: 'Ya, ini dokumen saya. Terima kasih.',
            },
            {
              textId: 'Boleh pinjam KTP atau paspornya sebentar ya?',
              textPlayId: 'Boleh pinjam KTP atau paspornya sebentar ya?',
              isCorrect: false,
              quality: 'baito_keigo',
              guestReplyId: 'Oh... baik, ini dia.',
              guestReplyPlayId: 'Oh... baik, ini dia.',
              mistakeExplanationId:
                '[Terlalu Santai] Gunakan permintaan formal yang sopan untuk memeriksa identitas tamu.',
              mistakeExplanationPlayId:
                '[Terlalu Santai] Gunakan permintaan formal yang sopan untuk memeriksa identitas tamu.',
              recommendedId:
                'Untuk verifikasi, bolehkah saya melihat kartu identitas Anda?',
              recommendedPlayId:
                'Untuk verifikasi, bolehkah saya melihat kartu identitas Anda?',
            },
            {
              textId:
                'Mohon izin, biar saya yang menyerahkan kartu identitas kepada Anda.',
              textPlayId:
                'Mohon izin, biar saya yang menyerahkan kartu identitas kepada Anda.',
              isCorrect: false,
              quality: 'sonkeigo_kenjougo',
              guestReplyId: 'Maaf? Bukannya saya yang menunjukkan identitas?',
              guestReplyPlayId: 'Maaf? Bukannya saya yang menunjukkan identitas?',
              mistakeExplanationId:
                '[Arah Subjek Terbalik] Tamu yang menunjukkan dokumen identitas, bukan staf front desk.',
              mistakeExplanationPlayId:
                '[Arah Subjek Terbalik] Tamu yang menunjukkan dokumen identitas, bukan staf front desk.',
              recommendedId: 'Boleh saya melihat kartu identitas Anda untuk verifikasi?',
              recommendedPlayId:
                'Boleh saya melihat kartu identitas Anda untuk verifikasi?',
            },
          ];
        }
        if (kind === 'close1') {
          return [
            {
              textId:
                'Terima kasih sudah menunggu. Ini kartu kunci dan struk kamar Anda.',
              textPlayId:
                'Terima kasih sudah menunggu. Ini kartu kunci dan struk kamar Anda.',
              isCorrect: true,
              quality: 'keigo',
              guestReplyId: 'Terima kasih. Sarapan mulai pukul berapa ya?',
              guestReplyPlayId: 'Terima kasih. Sarapan mulai pukul berapa ya?',
            },
            {
              textId: 'Ini ya kuncinya, sudah beres semua!',
              textPlayId: 'Ini ya kuncinya, sudah beres semua!',
              isCorrect: false,
              quality: 'baito_keigo',
              guestReplyId: 'Oh makasih... kalau sarapannya jam berapa?',
              guestReplyPlayId: 'Oh makasih... kalau sarapannya jam berapa?',
              mistakeExplanationId:
                '[Terlalu Santai] Hindari ungkapan kasual saat menyerahkan kartu kunci kamar.',
              mistakeExplanationPlayId:
                '[Terlalu Santai] Hindari ungkapan kasual saat menyerahkan kartu kunci kamar.',
              recommendedId:
                'Terima kasih sudah menunggu. Ini kartu kunci kamar Anda.',
              recommendedPlayId:
                'Terima kasih sudah menunggu. Ini kartu kunci kamar Anda.',
            },
            {
              textId:
                'Saya titip terima dulu kartu kunci kamar Anda ke tangan saya.',
              textPlayId:
                'Saya titip terima dulu kartu kunci kamar Anda ke tangan saya.',
              isCorrect: false,
              quality: 'sonkeigo_kenjougo',
              guestReplyId: 'Sebentar... saya yang pegang kuncinya kan?',
              guestReplyPlayId: 'Sebentar... saya yang pegang kuncinya kan?',
              mistakeExplanationId:
                '[Arah Subjek Terbalik] Staf menyerahkan kartu kunci kepada tamu, bukan menerimanya.',
              mistakeExplanationPlayId:
                '[Arah Subjek Terbalik] Staf menyerahkan kartu kunci kepada tamu, bukan menerimanya.',
              recommendedId: 'Ini kartu kunci kamar Anda, silakan.',
              recommendedPlayId: 'Ini kartu kunci kamar Anda, silakan.',
            },
          ];
        }
        if (kind === 'close2') {
          return [
            {
              textId:
                'Sarapan tersedia mulai pukul 07:00. Selamat menikmati masa menginap Anda.',
              textPlayId:
                'Sarapan tersedia mulai pukul 07:00. Selamat menikmati masa menginap Anda.',
              isCorrect: true,
              quality: 'keigo',
              guestReplyId: 'Terima kasih banyak atas pelayanan Anda yang ramah!',
              guestReplyPlayId:
                'Terima kasih banyak atas pelayanan Anda yang ramah!',
            },
            {
              textId: 'Selamat beristirahat dan sampai ketemu lagi ya!',
              textPlayId: 'Selamat beristirahat dan sampai ketemu lagi ya!',
              isCorrect: false,
              quality: 'baito_keigo',
              guestReplyId: 'Oh... baik, terima kasih.',
              guestReplyPlayId: 'Oh... baik, terima kasih.',
              mistakeExplanationId:
                '[Terlalu Santai] Hindari kalimat perpisahan santai seperti "sampai ketemu lagi ya".',
              mistakeExplanationPlayId:
                '[Terlalu Santai] Hindari kalimat perpisahan santai seperti "sampai ketemu lagi ya".',
              recommendedId:
                'Selamat menikmati waktu menginap Anda bersama kami.',
              recommendedPlayId:
                'Selamat menikmati waktu menginap Anda bersama kami.',
            },
            {
              textId:
                'Saya sendiri yang akan beristirahat dengan nyaman di kamar Anda.',
              textPlayId:
                'Saya sendiri yang akan beristirahat dengan nyaman di kamar Anda.',
              isCorrect: false,
              quality: 'sonkeigo_kenjougo',
              guestReplyId: 'Sebentar... bukannya saya yang menginap di kamar?',
              guestReplyPlayId:
                'Sebentar... bukannya saya yang menginap di kamar?',
              mistakeExplanationId:
                '[Arah Subjek Terbalik] Ucapkan selamat beristirahat untuk tamu, bukan staf.',
              mistakeExplanationPlayId:
                '[Arah Subjek Terbalik] Ucapkan selamat beristirahat untuk tamu, bukan staf.',
              recommendedId: 'Silakan beristirahat dengan nyaman di kamar Anda.',
              recommendedPlayId:
                'Silakan beristirahat dengan nyaman di kamar Anda.',
            },
          ];
        }
        return [
          {
            textId:
              'Baik, mohon tunggu sebentar agar saya segera memeriksanya untuk Anda.',
            textPlayId:
              'Baik, mohon tunggu sebentar agar saya segera memeriksanya untuk Anda.',
            isCorrect: true,
            quality: 'keigo',
            guestReplyId: 'Baik, terima kasih atas bantuan Anda.',
            guestReplyPlayId: 'Baik, terima kasih atas bantuan Anda.',
          },
          {
            textId: 'Oke siap, saya cekin datanya sebentar ya.',
            textPlayId: 'Oke siap, saya cekin datanya sebentar ya.',
            isCorrect: false,
            quality: 'baito_keigo',
            guestReplyId: 'Oh... baiklah, terima kasih.',
            guestReplyPlayId: 'Oh... baiklah, terima kasih.',
            mistakeExplanationId:
              '[Terlalu Santai] Hindari ungkapan "oke siap" atau "cekin sebentar" di front desk.',
            mistakeExplanationPlayId:
              '[Terlalu Santai] Hindari ungkapan "oke siap" atau "cekin sebentar" di front desk.',
            recommendedId:
              'Baik, mohon izin saya periksa data reservasi Anda terlebih dahulu.',
            recommendedPlayId:
              'Baik, mohon izin saya periksa data reservasi Anda terlebih dahulu.',
          },
          {
            textId:
              'Silakan Anda periksa sendiri data reservasi kami di sistem.',
            textPlayId:
              'Silakan Anda periksa sendiri data reservasi kami di sistem.',
            isCorrect: false,
            quality: 'wrong_procedure',
            guestReplyId: 'Maaf? Bukannya staf front desk yang memeriksanya?',
            guestReplyPlayId:
              'Maaf? Bukannya staf front desk yang memeriksanya?',
            mistakeExplanationId:
              '[Kesalahan Prosedur] Staf front desk yang memeriksa reservasi tamu, bukan sebaliknya.',
            mistakeExplanationPlayId:
              '[Kesalahan Prosedur] Staf front desk yang memeriksa reservasi tamu, bukan sebaliknya.',
            recommendedId:
              'Baik, mohon tunggu sebentar agar saya periksa reservasi Anda.',
            recommendedPlayId:
              'Baik, mohon tunggu sebentar agar saya periksa reservasi Anda.',
          },
        ];
      }
      if (language === 'en') {
        if (kind === 'open2') {
          return [
            {
              textEn:
                'May I see your photo ID or reservation confirmation to verify?',
              textId:
                'Boleh saya lihat kartu identitas atau konfirmasi reservasi Anda?',
              isCorrect: true,
              quality: 'keigo',
              guestReplyEn: 'Yes, here you go. Thank you.',
              guestReplyId: 'Ya, silakan. Terima kasih.',
            },
            {
              textEn: 'Can you pass me your ID real quick?',
              textId: 'Boleh oper kartu identitasnya sebentar?',
              isCorrect: false,
              quality: 'baito_keigo',
              guestReplyEn: 'Oh... okay, here it is.',
              guestReplyId: 'Oh... baik, ini dia.',
              mistakeExplanationEn:
                '[Too Casual] Avoid "pass me... real quick". Use "May I see your photo ID?"',
              mistakeExplanationId:
                '[Terlalu Kasual] Hindari "pass me... real quick". Gunakan "May I see your photo ID?".',
              recommendedEn: 'May I see your photo ID to verify?',
              recommendedId: 'Boleh saya melihat kartu identitas Anda?',
            },
            {
              textEn:
                'Kindly present your identity document unto my humble self.',
              textId: 'Mohon tunjukkan identitas kepada diri saya yang hina.',
              isCorrect: false,
              quality: 'sonkeigo_kenjougo',
              guestReplyEn: 'Excuse me? Here is my ID.',
              guestReplyId: 'Maaf? Ini identitas saya.',
              mistakeExplanationEn:
                '[Stiff & Unnatural] Keep hotel English polite, clear, and modern.',
              mistakeExplanationId:
                '[Terlalu Kaku] Gunakan bahasa Inggris hotel yang sopan dan natural.',
              recommendedEn: 'May I see your photo ID, please?',
              recommendedId: 'Bolehkah saya melihat kartu identitas Anda?',
            },
          ];
        }
        if (kind === 'close1') {
          return [
            {
              textEn:
                'Thank you for waiting. Here is your key card and receipt.',
              textId:
                'Terima kasih sudah menunggu. Ini kartu kunci dan struk Anda.',
              isCorrect: true,
              quality: 'keigo',
              guestReplyEn: 'Thank you. What time is breakfast?',
              guestReplyId: 'Terima kasih. Jam berapa sarapannya?',
            },
            {
              textEn: 'Here you go, all set with your key!',
              textId: 'Ini dia, beres semuanya sama kuncinya!',
              isCorrect: false,
              quality: 'baito_keigo',
              guestReplyEn: 'Oh, thanks... what about breakfast?',
              guestReplyId: 'Oh makasih... bagaimana sarapannya?',
              mistakeExplanationEn:
                '[Too Casual] Avoid "Here you go, all set". Use "Here is your key card."',
              mistakeExplanationId:
                '[Terlalu Kasual] Hindari "Here you go, all set". Gunakan "Here is your key card.".',
              recommendedEn:
                'Thank you for waiting. Here is your key card.',
              recommendedId: 'Terima kasih menunggu. Ini kartu kunci Anda.',
            },
            {
              textEn: 'I humbly receive this key card unto your hands.',
              textId: 'Saya menerima kunci ini ke tangan Anda (terbalik!).',
              isCorrect: false,
              quality: 'sonkeigo_kenjougo',
              guestReplyEn: 'Wait... am I holding the key?',
              guestReplyId: 'Sebentar... saya yang pegang kuncinya kan?',
              mistakeExplanationEn:
                '[Reversed Subject] You are handing the key to the guest, not receiving it.',
              mistakeExplanationId:
                '[Subjek Terbalik] Staf menyerahkan kunci kepada tamu, bukan menerima.',
              recommendedEn: 'Here is your room key card.',
              recommendedId: 'Ini kartu kunci kamar Anda.',
            },
          ];
        }
        if (kind === 'close2') {
          return [
            {
              textEn: 'Breakfast is at 7:00 AM. Please enjoy a wonderful stay!',
              textId:
                'Sarapan mulai jam 07:00. Selamat menikmati masa menginap Anda!',
              isCorrect: true,
              quality: 'keigo',
              guestReplyEn: 'Thank you very much for your wonderful service!',
              guestReplyId: 'Terima kasih banyak atas pelayanan Anda!',
            },
            {
              textEn: 'Enjoy your stay and catch you later!',
              textId: 'Selamat menginap dan sampai ketemu lagi ya!',
              isCorrect: false,
              quality: 'baito_keigo',
              guestReplyEn: 'Oh... okay, thanks.',
              guestReplyId: 'Oh... baik, terima kasih.',
              mistakeExplanationEn:
                '[Too Casual] Avoid "catch you later". Wish the guest a pleasant stay formally.',
              mistakeExplanationId:
                '[Terlalu Kasual] Hindari "catch you later" di front desk hotel.',
              recommendedEn: 'Please enjoy a wonderful stay with us.',
              recommendedId: 'Selamat menikmati waktu menginap Anda bersama kami.',
            },
            {
              textEn: 'I shall presently enjoy resting inside your guest room.',
              textId: 'Saya sendiri akan beristirahat di kamar Anda (terbalik!).',
              isCorrect: false,
              quality: 'sonkeigo_kenjougo',
              guestReplyEn: 'Wait... you are sleeping in my room?',
              guestReplyId: 'Sebentar... staf yang tidur di kamar saya?',
              mistakeExplanationEn:
                '[Reversed Subject] Wish the guest a pleasant rest, not yourself.',
              mistakeExplanationId:
                '[Subjek Terbalik] Ucapkan selamat beristirahat untuk tamu.',
              recommendedEn: 'Please enjoy a restful stay in your room.',
              recommendedId: 'Silakan beristirahat dengan nyaman di kamar Anda.',
            },
          ];
        }
        return [
          {
            textEn:
              'Certainly. Allow me a moment to look into that for you right away.',
            textId:
              'Baik, mohon tunggu sebentar agar saya segera memeriksanya.',
            isCorrect: true,
            quality: 'keigo',
            guestReplyEn: 'Thank you, I appreciate your help.',
            guestReplyId: 'Terima kasih atas bantuan Anda.',
          },
          {
            textEn: 'Sure thing, lemme check that real quick for you.',
            textId: 'Oke sip, saya cekin sebentar ya.',
            isCorrect: false,
            quality: 'baito_keigo',
            guestReplyEn: 'Oh... okay, thanks.',
            guestReplyId: 'Oh... baiklah, terima kasih.',
            mistakeExplanationEn:
              '[Too Casual] Avoid slang like "sure thing" or "lemme" at a hotel front desk.',
            mistakeExplanationId:
              '[Terlalu Kasual] Hindari slang seperti "sure thing" atau "lemme" di front desk.',
            recommendedEn:
              'Certainly. Allow me a moment to verify your reservation.',
            recommendedId: 'Baik, mohon izin saya periksa reservasi Anda.',
          },
          {
            textEn:
              'Esteemed guest, your humble clerk shall presently inspect this matter.',
            textId:
              'Tamu terhormat, pelayan Anda yang hina akan memeriksa masalah ini.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            guestReplyEn: 'Excuse me? Could you say that more naturally?',
            guestReplyId: 'Maaf? Bisakah diucapkan dengan lebih natural?',
            mistakeExplanationEn:
              '[Stiff & Unnatural] Overly theatrical phrasing sounds unnatural. Use clear hotel English.',
            mistakeExplanationId:
              '[Terlalu Kaku] Ungkapan yang terlalu teatrikal terdengar tidak wajar.',
            recommendedEn:
              'Certainly. Allow me a moment to verify that right away.',
            recommendedId: 'Baik, mohon tunggu sebentar agar saya verifikasi.',
          },
        ];
      }

      if (kind === 'open2') {
        return [
          {
            textJa: '確認[かくにん]のため、身分証明書[みぶんしょうめいしょ]をご提示[ていじ]いただけますか。',
            textId: 'Untuk verifikasi, bolehkah saya melihat kartu identitas Anda?',
            isCorrect: true,
            quality: 'keigo',
            guestReplyJa: 'はい、こちらでございます。よろしくお願[ねが]いします。',
            guestReplyId: 'Ya, ini dia. Mohon bantuannya.',
          },
          {
            textJa: '身分証[みぶんしょう]の方[ほう]を拝見[はいけん]してもよろしかったですか。',
            textId: 'Boleh saya lihat bagian identitasnya tadi?',
            isCorrect: false,
            quality: 'baito_keigo',
            guestReplyJa: 'あ、はい…こちらです。',
            guestReplyId: 'Oh ya... ini dia.',
            mistakeExplanationJa:
              '【バイト敬語】「〜の方」「〜よろしかったですか」はホテル接客では避けましょう。',
            mistakeExplanationId:
              '[Baito Keigo] Hindari "〜の方" dan "〜よろしかったですか" di front desk.',
            recommendedJa: '身分証明書[みぶんしょうめいしょ]をご提示[ていじ]いただけますでしょうか。',
            recommendedId: 'Bolehkah Anda menunjukkan kartu identitas?',
          },
          {
            textJa: 'ただいま私[わたくし]が身分証[みぶんしょう]をご提示[ていじ]いたします。',
            textId: 'Sekarang saya yang menunjukkan identitas Anda (terbalik!).',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            guestReplyJa: 'えっと…私[わたし]が出[だ]す方[ほう]ですよね？',
            guestReplyId: 'Ehm... saya yang menunjukkan kan?',
            mistakeExplanationJa:
              '【主語の誤り】身分証を提示するのはお客様ですので「ご提示いただけますか」が正解です。',
            mistakeExplanationId:
              '[Salah Arah] Tamu yang menunjukkan identitas, gunakan "ご提示いただけますか".',
            recommendedJa: '身分証明書[みぶんしょうめいしょ]をご提示[ていじ]いただけますか。',
            recommendedId: 'Boleh saya melihat kartu identitas Anda?',
          },
        ];
      }

      if (kind === 'close1') {
        return [
          {
            textJa: 'お待[ま]たせいたしました。ルームキーと領収書[りょうしゅうしょ]でございます。',
            textId: 'Terima kasih telah menunggu. Ini kartu kunci dan struk Anda.',
            isCorrect: true,
            quality: 'keigo',
            guestReplyJa: 'ありがとうございます。館内[かんない]の案内[あんない]もありますか？',
            guestReplyId: 'Terima kasih. Apakah ada informasi fasilitas hotel?',
          },
          {
            textJa: 'こちらが鍵[かぎ]の方[ほう]になります。お待[ま]たせしました。',
            textId: 'Yang ini menjadi bagian kuncinya. Maaf menunggu.',
            isCorrect: false,
            quality: 'baito_keigo',
            guestReplyJa: 'あ、はい…ありがとうございます。',
            guestReplyId: 'Oh ya... terima kasih.',
            mistakeExplanationJa:
              '【バイト敬語】「〜の方になります」は避け、「〜でございます」を使いましょう。',
            mistakeExplanationId:
              '[Baito Keigo] Hindari "〜の方になります", gunakan "〜でございます".',
            recommendedJa: 'こちらがルームキーでございます。',
            recommendedId: 'Ini kunci kamar Anda.',
          },
          {
            textJa: 'ルームキーを私[わたくし]がお預[あず]かりいたします。',
            textId: 'Saya menahan kunci kamarnya (terbalik!).',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            guestReplyJa: 'えっと…鍵[かぎ]は私[わたし]がもらえますか？',
            guestReplyId: 'Umm... kuncinya boleh saya terima?',
            mistakeExplanationJa:
              '【謙譲語の誤用】鍵をお客様に渡す際は「お渡しいたします」を使いましょう。',
            mistakeExplanationId:
              '[Salah Arah] Gunakan "お渡しいたします" saat menyerahkan kunci.',
            recommendedJa: 'ルームキーをお渡[わた]しいたします。',
            recommendedId: 'Ini kunci kamar yang saya serahkan kepada Anda.',
          },
        ];
      }

      if (kind === 'close2') {
        return [
          {
            textJa: 'ご不明[ふめい]な点[てん]はお声[こえ]がけください。ごゆっくりどうぞ。',
            textId: 'Jika ada pertanyaan silakan hubungi kami. Selamat beristirahat.',
            isCorrect: true,
            quality: 'keigo',
            guestReplyJa: '丁寧[ていねい]なご対応[たいおう]ありがとうございました！',
            guestReplyId: 'Terima kasih banyak atas pelayanan Anda yang ramah!',
          },
          {
            textJa: '何[なに]かあったらフロントまでお願[ねが]いしますね！',
            textId: 'Kalau ada apa-apa ke front desk ya!',
            isCorrect: false,
            quality: 'baito_keigo',
            guestReplyJa: 'あ、はい…失礼[しつれい]します。',
            guestReplyId: 'Oh ya... permisi.',
            mistakeExplanationJa:
              '【カジュアルすぎ】「〜ですね！」は砕けすぎています。丁寧な見送り表現を使いましょう。',
            mistakeExplanationId:
              '[Terlalu Kasual] Gunakan kalimat penutup yang lebih resmi dan sopan.',
            recommendedJa: 'ごゆっくりお過[す]ごしくださいませ。',
            recommendedId: 'Silakan menikmati waktu menginap Anda.',
          },
          {
            textJa: 'お部屋[へや]で私[わたくし]がゆっくりお過[す]ごしいたします。',
            textId: 'Saya sendiri yang beristirahat nyaman di kamar (terbalik!).',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            guestReplyJa: 'え…部屋[へや]で休[やす]むのは私[わたし]ですよね？',
            guestReplyId: 'Eh... bukannya saya yang istirahat di kamar?',
            mistakeExplanationJa:
              '【謙譲語と尊敬語の混同】お客様には「お過ごしくださいませ」を使います。',
            mistakeExplanationId:
              '[Salah Kenjougo vs Sonkeigo] Untuk tamu, gunakan "お過ごしくださいませ".',
            recommendedJa: 'どうぞごゆっくりお過[す]ごしくださいませ。',
            recommendedId: 'Silakan beristirahat dengan nyaman.',
          },
        ];
      }

      return [
        {
          textJa: '恐[おそ]れ入[い]りますが、ただいま確認[かくにん]いたします。',
          textId: 'Mohon izin, saya akan segera memeriksanya.',
          isCorrect: true,
          quality: 'keigo',
          guestReplyJa: 'はい、よろしくお願[ねが]いします。',
          guestReplyId: 'Ya, mohon bantuannya.',
        },
        {
          textJa: '予約[よやく]の方[ほう]、確認[かくにん]してもよろしかったでしょうか。',
          textId: 'Untuk bagian reservasinya, apakah boleh saya cek tadi?',
          isCorrect: false,
          quality: 'baito_keigo',
          guestReplyJa: 'えっと…はい、お願[ねが]いします。',
          guestReplyId: 'Ehm... ya, tolong ya.',
          mistakeExplanationJa:
            '【バイト敬語】ホテルのフロントでは「〜の方」「〜よろしかったでしょうか」は避けましょう。',
          mistakeExplanationId:
            '[Baito Keigo] Hindari "〜の方" dan "〜よろしかったでしょうか" di hotel resmi.',
          recommendedJa: '恐[おそ]れ入[い]りますが、ご予約[よやく]を確認[かくにん]いたします。',
          recommendedId: 'Mohon izin, saya akan memeriksa reservasi Anda.',
        },
        {
          textJa: 'ただいま私[わたくし]がご予約[よやく]を拝見[はいけん]になられます。',
          textId: 'Saat ini saya memeriksa (campuran salah) reservasi Anda.',
          isCorrect: false,
          quality: 'sonkeigo_kenjougo',
          guestReplyJa: 'はあ…よろしくお願いいたします。',
          guestReplyId: 'Haa... baik, mohon bantuannya.',
          mistakeExplanationJa:
            '【尊敬語と謙譲語の混同】「拝見」に「〜になられます」を結び付けることはできません。',
          mistakeExplanationId:
            '[Salah Kenjougo vs Sonkeigo] Jangan gabungkan "拝見" dengan "〜になられます".',
          recommendedJa: 'ただいまご予約[よやく]を確認[かくにん]いたします。',
          recommendedId: 'Saat ini saya akan memeriksa reservasi Anda.',
        },
      ];
    };

    const mapChoices = (
      rawChoices: any[],
      fallbackPrefix: string,
      kind: 'open1' | 'open2' | 'close1' | 'close2',
      positiveReward: 1 | 2 | 3,
      overrideFallback?: any[]
    ) => {
      const isClosing = kind === 'close1' || kind === 'close2';
      const fallbackChoices = overrideFallback || buildFallbackChoices(kind);
      const selectedChoices = hasValidStepChoices(rawChoices, language)
        ? rawChoices
        : fallbackChoices;

      return selectedChoices.map((c: any, idx: number) => {
        const isCorrect =
          typeof c.isCorrect === 'boolean' ? c.isCorrect : c.quality === 'keigo';
        const defaultReplyJa = isCorrect
          ? isClosing && kind === 'close2'
            ? '丁寧[ていねい]なご対応[たいおう]ありがとうございました！'
            : 'はい、よろしくお願[ねが]いします。'
          : 'えっ…もう少[すこ]し詳[くわ]しくお伺[うかが]いできますか？';
        const defaultReplyEn = isCorrect
          ? isClosing && kind === 'close2'
            ? 'Thank you very much for your kind hospitality!'
            : 'Certainly, thank you very much.'
          : 'Excuse me... could you clarify what you mean?';
        const defaultReplyId = isCorrect
          ? isClosing && kind === 'close2'
            ? 'Terima kasih banyak atas pelayanannya!'
            : 'Baik, mohon bantuannya.'
          : 'Eh... maaf, bolehkah saya memastikan maksudnya lagi?';
        const fallbackMistakeJa =
          !isCorrect && isJa
            ? c.mistakeExplanationJa ||
              '【表現・手順の確認】ホテル標準の敬語表現と対応手順を見直しましょう。'
            : c.mistakeExplanationJa;
        const fallbackMistakeEn =
          !isCorrect && isEn
            ? c.mistakeExplanationEn ||
              '[Hospitality Tone / SOP Check] Please review polite hotel English and front-desk procedure.'
            : c.mistakeExplanationEn;
        const cleanIdChoiceText = sanitizeIdField(
          c.textPlayId ?? c.textId,
          'Baik, mohon tunggu sebentar.'
        );
        const cleanIdReply = sanitizeIdField(c.guestReplyPlayId ?? c.guestReplyId, defaultReplyId);
        const fallbackMistakeIdVal = !isCorrect
          ? sanitizeIdField(
              c.mistakeExplanationPlayId ?? c.mistakeExplanationId,
              isId
                ? '[Etika Pelayanan] Pilih respons front desk Bahasa Indonesia yang sopan dan sesuai prosedur.'
                : 'Pilihan respons kurang sesuai dengan standar pelayanan hotel.'
            )
          : c.mistakeExplanationId;
        const cleanRecommendedIdVal = c.recommendedId
          ? sanitizeIdField(
              c.recommendedPlayId ?? c.recommendedId,
              'Mohon tunggu sebentar, saya segera memeriksanya.'
            )
          : undefined;
        const rawId =
          typeof c.id === 'string' && c.id.trim()
            ? c.id.trim()
            : `${fallbackPrefix}-${idx}`;

        return {
          id: rawId,
          textJa: !isJa ? '' : c.textJa || '',
          textEn: c.textEn,
          textId: cleanIdChoiceText,
          textPlayId: cleanIdChoiceText,
          isCorrect,
          quality: c.quality || (isCorrect ? 'keigo' : 'baito_keigo'),
          reputationDelta: isCorrect
            ? positiveReward
            : c.quality === 'wrong_procedure'
              ? -11
              : c.quality === 'sonkeigo_kenjougo'
                ? -9
                : -8,
          reactionExpression: isCorrect
            ? 'happy'
            : c.quality === 'wrong_procedure'
              ? 'angry'
              : 'confused',
          guestReplyJa: !isJa
            ? ''
            : typeof c.guestReplyJa === 'string' && c.guestReplyJa.trim()
              ? c.guestReplyJa
              : defaultReplyJa,
          guestReplyEn:
            typeof c.guestReplyEn === 'string' && c.guestReplyEn.trim()
              ? c.guestReplyEn
              : defaultReplyEn,
          guestReplyId: cleanIdReply,
          guestReplyPlayId: cleanIdReply,
          mistakeExplanationJa: !isJa ? undefined : fallbackMistakeJa,
          mistakeExplanationId: fallbackMistakeIdVal,
          mistakeExplanationPlayId: fallbackMistakeIdVal,
          mistakeExplanationEn: fallbackMistakeEn,
          recommendedJa: !isJa ? undefined : c.recommendedJa,
          recommendedEn: c.recommendedEn,
          recommendedId: cleanRecommendedIdVal,
          recommendedPlayId: cleanRecommendedIdVal,
        };
      });
    };

    const formattedBill = totalBill.toLocaleString('en-US');
    const wrongBill = (
      totalBill >= 2000 ? totalBill - 1000 : totalBill + 1000
    ).toLocaleString('en-US');
    const expectedChange =
      preferredPayment === 'Cash' && cashTendered
        ? Math.max(0, cashTendered - totalBill)
        : 0;
    const cashStr = (cashTendered ?? totalBill).toLocaleString('en-US');
    const changeStr = expectedChange.toLocaleString('en-US');
    const wrongChangeStr = (expectedChange + 1000).toLocaleString('en-US');

    const hasValidGeminiCalc =
      item.calculationStep &&
      (isId
        ? typeof item.calculationStep.guestQuestionId === 'string' &&
          item.calculationStep.guestQuestionId.trim() &&
          !JAPANESE_CHAR_REGEX.test(item.calculationStep.guestQuestionId)
        : isEn
          ? typeof item.calculationStep.guestQuestionEn === 'string' &&
            item.calculationStep.guestQuestionEn.trim()
          : typeof item.calculationStep.guestQuestionJa === 'string' &&
            item.calculationStep.guestQuestionJa.trim()) &&
      hasValidStepChoices(item.calculationStep.choices, language);

    const calcFallbackChoices = isId
      ? [
          {
            textId: `Total tagihan Anda ¥${formattedBill}. Apakah pembayaran bisa kami proses sekarang?`,
            textPlayId: `Total tagihan Anda ¥${formattedBill}. Apakah pembayaran bisa kami proses sekarang?`,
            isCorrect: true,
            quality: 'keigo',
            guestReplyId: `¥${formattedBill} ya, saya mengerti. Silakan diproses.`,
            guestReplyPlayId: `¥${formattedBill} ya, saya mengerti. Silakan diproses.`,
          },
          {
            textId: `Jadi totalnya ¥${formattedBill} aja ya, aman kan?`,
            textPlayId: `Jadi totalnya ¥${formattedBill} aja ya, aman kan?`,
            isCorrect: false,
            quality: 'baito_keigo',
            guestReplyId: `Oh ya... ¥${formattedBill} ya.`,
            guestReplyPlayId: `Oh ya... ¥${formattedBill} ya.`,
            mistakeExplanationId:
              '[Terlalu Santai] Hindari ungkapan "aja ya, aman kan?" saat menjelaskan tagihan.',
            mistakeExplanationPlayId:
              '[Terlalu Santai] Hindari ungkapan "aja ya, aman kan?" saat menjelaskan tagihan.',
            recommendedId: `Total tagihan Anda adalah ¥${formattedBill}.`,
            recommendedPlayId: `Total tagihan Anda adalah ¥${formattedBill}.`,
          },
          {
            textId: `Setelah dihitung, total tagihan Anda sebesar ¥${wrongBill}.`,
            textPlayId: `Setelah dihitung, total tagihan Anda sebesar ¥${wrongBill}.`,
            isCorrect: false,
            quality: 'wrong_procedure',
            guestReplyId: `Lho, bukannya total sebenarnya ¥${formattedBill} ya?`,
            guestReplyPlayId: `Lho, bukannya total sebenarnya ¥${formattedBill} ya?`,
            mistakeExplanationId: `[Salah Hitung] Total yang benar adalah ¥${formattedBill}, bukan ¥${wrongBill}.`,
            mistakeExplanationPlayId: `[Salah Hitung] Total yang benar adalah ¥${formattedBill}, bukan ¥${wrongBill}.`,
            recommendedId: `Mohon maaf, total yang benar adalah ¥${formattedBill}.`,
            recommendedPlayId: `Mohon maaf, total yang benar adalah ¥${formattedBill}.`,
          },
        ]
      : isEn
        ? [
            {
              textEn: `Your total balance is ¥${formattedBill}. May we process payment now?`,
              textId: `Total tagihan Anda ¥${formattedBill}. Apakah pembayaran bisa kami proses?`,
              isCorrect: true,
              quality: 'keigo',
              guestReplyEn: `¥${formattedBill}, understood. Please go ahead.`,
              guestReplyId: `¥${formattedBill} ya, saya mengerti. Mohon diproses.`,
            },
            {
              textEn: `So yeah, your total is ¥${formattedBill}, is that cool?`,
              textId: `Jadi totalnya ¥${formattedBill} ya, aman kan?`,
              isCorrect: false,
              quality: 'baito_keigo',
              guestReplyEn: `Oh... okay, ¥${formattedBill} then.`,
              guestReplyId: `Oh ya... ¥${formattedBill} ya.`,
              mistakeExplanationEn:
                '[Too Casual] Avoid "So yeah" and "is that cool?" at the hotel desk.',
              mistakeExplanationId:
                '[Terlalu Kasual] Hindari "So yeah" dan "is that cool?" di kasir hotel.',
              recommendedEn: `Your total balance is ¥${formattedBill}.`,
              recommendedId: `Total tagihan Anda adalah ¥${formattedBill}.`,
            },
            {
              textEn: `Calculating your stay, the total comes to ¥${wrongBill}.`,
              textId: `Setelah dihitung, totalnya adalah ¥${wrongBill}.`,
              isCorrect: false,
              quality: 'wrong_procedure',
              guestReplyEn: `Wait, shouldn't the total actually be ¥${formattedBill}?`,
              guestReplyId: `Lho, bukannya total sebenarnya ¥${formattedBill} ya?`,
              mistakeExplanationEn: `[Billing Error] The correct total is ¥${formattedBill}, not ¥${wrongBill}.`,
              mistakeExplanationId: `[Salah Hitung] Total yang benar adalah ¥${formattedBill}, bukan ¥${wrongBill}.`,
              recommendedEn: `My apologies—the correct total is ¥${formattedBill}.`,
              recommendedId: `Mohon maaf, total yang benar adalah ¥${formattedBill}.`,
            },
          ]
        : [
            {
              textJa: `合計[ごうけい]は${formattedBill}円[えん]でございます。ご精算[せいさん]でよろしいですか。`,
              textId: `Total tagihan Anda ¥${formattedBill}. Apakah pembayaran bisa diproses?`,
              isCorrect: true,
              quality: 'keigo',
              guestReplyJa: `${formattedBill}円[えん]ですね、承知[しょうち]いたしました。`,
              guestReplyId: `¥${formattedBill} ya, saya mengerti.`,
            },
            {
              textJa: `料金[りょうきん]の方[ほう]が${formattedBill}円[えん]になりますがよろしいですか。`,
              textId: `Bagian biayanya menjadi ¥${formattedBill}, apakah oke?`,
              isCorrect: false,
              quality: 'baito_keigo',
              guestReplyJa: `あ、はい…${formattedBill}円[えん]ですね。`,
              guestReplyId: `Oh ya... ¥${formattedBill} ya.`,
              mistakeExplanationJa:
                '【バイト敬語】「〜の方」「〜になります」は避け、「〜でございます」を使いましょう。',
              mistakeExplanationId:
                '[Baito Keigo] Gunakan "〜でございます", bukan "〜の方/〜になります".',
              recommendedJa: `合計[ごうけい]は${formattedBill}円[えん]でございます。`,
              recommendedId: `Total tagihan Anda adalah ¥${formattedBill}.`,
            },
            {
              textJa: `計算[けいさん]いたしますと、合計[ごうけい]${wrongBill}円[えん]でございます。`,
              textId: `Setelah dihitung, totalnya adalah ¥${wrongBill}.`,
              isCorrect: false,
              quality: 'wrong_procedure',
              guestReplyJa: `あれ、本当[ほんとう]は${formattedBill}円[えん]では？`,
              guestReplyId: `Lho, bukannya total sebenarnya ¥${formattedBill} ya?`,
              mistakeExplanationJa: `【計算ミス】正しい合計は${wrongBill}円ではなく${formattedBill}円です。`,
              mistakeExplanationId: `[Salah Hitung] Total yang benar adalah ¥${formattedBill}, bukan ¥${wrongBill}.`,
              recommendedJa: `正[ただ]しくは合計[ごうけい]${formattedBill}円[えん]でございます。`,
              recommendedId: `Yang benar totalnya ¥${formattedBill}.`,
            },
          ];

    const calc2FallbackChoices = isId
      ? [
          {
            textId: `Dari tunai ¥${cashStr}, kembalian Anda ¥${changeStr}. Bisa kami proses?`,
            textPlayId: `Dari tunai ¥${cashStr}, kembalian Anda ¥${changeStr}. Bisa kami proses?`,
            isCorrect: true,
            quality: 'keigo',
            guestReplyId: 'Jelas! Silakan diproses pembayarannya.',
            guestReplyPlayId: 'Jelas! Silakan diproses pembayarannya.',
          },
          {
            textId: `Dari ¥${cashStr}, kembaliannya jadi ¥${changeStr} ya.`,
            textPlayId: `Dari ¥${cashStr}, kembaliannya jadi ¥${changeStr} ya.`,
            isCorrect: false,
            quality: 'baito_keigo',
            guestReplyId: 'Baik, silakan diproses.',
            guestReplyPlayId: 'Baik, silakan diproses.',
            mistakeExplanationId:
              '[Terlalu Santai] Gunakan bahasa front desk yang lebih formal saat menyebutkan uang kembalian.',
            mistakeExplanationPlayId:
              '[Terlalu Santai] Gunakan bahasa front desk yang lebih formal saat menyebutkan uang kembalian.',
            recommendedId: `Dari ¥${cashStr}, kembalian Anda adalah ¥${changeStr}.`,
            recommendedPlayId: `Dari ¥${cashStr}, kembalian Anda adalah ¥${changeStr}.`,
          },
          {
            textId: `Dari uang tunai ¥${cashStr}, kembalian Anda ¥${wrongChangeStr}.`,
            textPlayId: `Dari uang tunai ¥${cashStr}, kembalian Anda ¥${wrongChangeStr}.`,
            isCorrect: false,
            quality: 'wrong_procedure',
            guestReplyId: `Lho, bukannya kembaliannya ¥${changeStr} ya?`,
            guestReplyPlayId: `Lho, bukannya kembaliannya ¥${changeStr} ya?`,
            mistakeExplanationId: `[Salah Hitung] ¥${cashStr} - ¥${formattedBill} = ¥${changeStr}.`,
            mistakeExplanationPlayId: `[Salah Hitung] ¥${cashStr} - ¥${formattedBill} = ¥${changeStr}.`,
            recommendedId: `Mohon maaf, kembalian Anda adalah ¥${changeStr}.`,
            recommendedPlayId: `Mohon maaf, kembalian Anda adalah ¥${changeStr}.`,
          },
        ]
      : isEn
        ? [
            {
              textEn: `From ¥${cashStr}, your change is ¥${changeStr}. Shall we proceed?`,
              textId: `Dari tunai ¥${cashStr}, kembaliannya ¥${changeStr}. Bisa kami proses?`,
              isCorrect: true,
              quality: 'keigo',
              guestReplyEn: 'Clear! Please go ahead and process payment.',
              guestReplyId: 'Jelas! Silakan diproses pembayarannya.',
            },
            {
              textEn: `Out of ¥${cashStr}, your change is gonna be ¥${changeStr}.`,
              textId: `Dari ¥${cashStr}, kembaliannya jadi ¥${changeStr} ya.`,
              isCorrect: false,
              quality: 'baito_keigo',
              guestReplyEn: 'Okay, please go ahead.',
              guestReplyId: 'Baik, silakan diproses.',
              mistakeExplanationEn:
                '[Too Casual] Avoid "is gonna be" at the front desk.',
              mistakeExplanationId:
                '[Terlalu Kasual] Hindari "is gonna be" saat menjelaskan kembalian.',
              recommendedEn: `From ¥${cashStr}, your change is ¥${changeStr}.`,
              recommendedId: `Dari ¥${cashStr}, kembalian Anda ¥${changeStr}.`,
            },
            {
              textEn: `From ¥${cashStr}, your change comes to ¥${wrongChangeStr}.`,
              textId: `Dari ¥${cashStr}, kembaliannya ¥${wrongChangeStr}.`,
              isCorrect: false,
              quality: 'wrong_procedure',
              guestReplyEn: `Wait, isn't the change actually ¥${changeStr}?`,
              guestReplyId: `Lho, bukannya kembaliannya ¥${changeStr} ya?`,
              mistakeExplanationEn: `[Change Error] ¥${cashStr} - ¥${formattedBill} = ¥${changeStr}.`,
              mistakeExplanationId: `[Salah Hitung] ¥${cashStr} - ¥${formattedBill} = ¥${changeStr}.`,
              recommendedEn: `My apologies—your change is ¥${changeStr}.`,
              recommendedId: `Mohon maaf, kembaliannya adalah ¥${changeStr}.`,
            },
          ]
        : [
            {
              textJa: `${cashStr}円[えん]お預[あず]かりで、お釣[つ]りは${changeStr}円[えん]でございます。`,
              textId: `Dari ¥${cashStr}, kembalian Anda adalah ¥${changeStr}.`,
              isCorrect: true,
              quality: 'keigo',
              guestReplyJa: 'わかりやすいです。お願[ねが]いします。',
              guestReplyId: 'Jelas sekali. Mohon diproses.',
            },
            {
              textJa: `${cashStr}円[えん]からなので、お釣[つ]りの方[ほう]は${changeStr}円[えん]になります。`,
              textId: `Dari ¥${cashStr}, bagian kembaliannya menjadi ¥${changeStr}.`,
              isCorrect: false,
              quality: 'baito_keigo',
              guestReplyJa: 'はい、お願[ねが]いします。',
              guestReplyId: 'Ya, silakan.',
              mistakeExplanationJa:
                '【バイト敬語】「お釣りの方」「〜になります」は避け、「お釣りは〜でございます」を使いましょう。',
              mistakeExplanationId:
                '[Baito Keigo] Gunakan "お釣りは〜でございます".',
              recommendedJa: `お釣[つ]りは${changeStr}円[えん]でございます。`,
              recommendedId: `Kembalian Anda adalah ¥${changeStr}.`,
            },
            {
              textJa: `${cashStr}円[えん]からのお釣[つ]りは${wrongChangeStr}円[えん]でございます。`,
              textId: `Kembalian dari ¥${cashStr} adalah ¥${wrongChangeStr}.`,
              isCorrect: false,
              quality: 'wrong_procedure',
              guestReplyJa: `あれ、お釣[つ]りは${changeStr}円[えん]では？`,
              guestReplyId: `Lho, bukannya kembaliannya ¥${changeStr} ya?`,
              mistakeExplanationJa: `【計算ミス】${cashStr}円 − ${formattedBill}円 = ${changeStr}円です。`,
              mistakeExplanationId: `[Salah Hitung] ¥${cashStr} - ¥${formattedBill} = ¥${changeStr}.`,
              recommendedJa: `お釣[つ]りは${changeStr}円[えん]でございます。`,
              recommendedId: `Kembaliannya adalah ¥${changeStr}.`,
            },
          ];

    const openingGuestLineIdClean = sanitizeIdField(
      item.openingGuestLinePlayId ?? item.openingGuestLineId,
      'Selamat malam, saya ingin dibantu di front desk.'
    );
    const openingFollowUpLineJa =
      typeof item.openingFollowUp?.guestLineJa === 'string' &&
      item.openingFollowUp.guestLineJa.trim()
        ? item.openingFollowUp.guestLineJa.trim()
        : '確認[かくにん]のために何[なに]をお出[だ]しすればよろしいですか？';
    const openingFollowUpLineEn =
      typeof item.openingFollowUp?.guestLineEn === 'string' &&
      item.openingFollowUp.guestLineEn.trim()
        ? item.openingFollowUp.guestLineEn.trim()
        : 'What should I show you to verify my details?';
    const openingFollowUpLineId = sanitizeIdField(
      item.openingFollowUp?.guestLinePlayId ?? item.openingFollowUp?.guestLineId,
      'Dokumen apa yang perlu saya tunjukkan untuk verifikasi?'
    );

    const openStep1 = {
      id: 'step-1',
      stepRole: 'opening',
      waitFor: 'dialogue',
      guestLineJa: !isJa ? '' : item.openingGuestLineJa || '',
      guestLineEn: item.openingGuestLineEn,
      guestLineId: openingGuestLineIdClean,
      guestLinePlayId: openingGuestLineIdClean,
      expression: category === 'complaint' ? 'angry' : 'neutral',
      handsOverDocument: false,
      choices: mapChoices(
        item.openingChoices,
        `${index}-open`,
        'open1',
        category === 'complaint' || category === 'anomaly_checkin' ? 3 : 1
      ),
    };

    const openStep2 = {
      id: 'step-open-2',
      stepRole: 'opening',
      waitFor: 'dialogue',
      guestLineJa: !isJa ? '' : openingFollowUpLineJa,
      guestLineEn: openingFollowUpLineEn,
      guestLineId: openingFollowUpLineId,
      guestLinePlayId: openingFollowUpLineId,
      expression: 'neutral',
      handsOverDocument: item.document?.docType !== 'None',
      choices: mapChoices(
        item.openingFollowUp?.choices,
        `${index}-open2`,
        'open2',
        1
      ),
    };

    const calcQuestionIdClean = hasValidGeminiCalc
      ? sanitizeIdField(
          item.calculationStep.guestQuestionPlayId ??
            item.calculationStep.guestQuestionId,
          'Berapa total biaya yang harus saya bayar?'
        )
      : 'Berapa total biaya yang harus saya bayar?';

    const calculationStepObj = paymentRequired
      ? {
          id: 'step-calc',
          stepRole: 'calculation',
          waitFor: 'dialogue',
          guestLineJa: !isJa
            ? ''
            : hasValidGeminiCalc
              ? item.calculationStep.guestQuestionJa
              : '今回[こんかい]のご利用[りよう]料金[りょうきん]は合計[ごうけい]おいくらになりますか？',
          guestLineEn: isEn
            ? hasValidGeminiCalc
              ? item.calculationStep.guestQuestionEn
              : 'Could you let me know what the total amount comes to?'
            : undefined,
          guestLineId: calcQuestionIdClean,
          guestLinePlayId: calcQuestionIdClean,
          expression: 'neutral',
          choices: mapChoices(
            hasValidGeminiCalc ? item.calculationStep.choices : calcFallbackChoices,
            `${index}-calc`,
            'open1',
            2,
            calcFallbackChoices
          ),
        }
      : null;

    const includeCalcFollowUp =
      paymentRequired &&
      (preferredPayment === 'Cash' ||
        (item.calculationFollowUp &&
          hasValidStepChoices(item.calculationFollowUp.choices, language)));

    const calc2GuestIdClean = sanitizeIdField(
      item.calculationFollowUp?.guestLinePlayId ??
        item.calculationFollowUp?.guestLineId,
      preferredPayment === 'Cash'
        ? `Jika saya bayar tunai ¥${cashStr}, berapa kembaliannya?`
        : 'Bagaimana proses pembayarannya sekarang?'
    );

    const calculationFollowUpObj = includeCalcFollowUp
      ? {
          id: 'step-calc-2',
          stepRole: 'calculation',
          waitFor: 'dialogue',
          guestLineJa: !isJa
            ? ''
            : typeof item.calculationFollowUp?.guestLineJa === 'string' &&
                item.calculationFollowUp.guestLineJa.trim()
              ? item.calculationFollowUp.guestLineJa.trim()
              : preferredPayment === 'Cash'
                ? `現金[げんきん]${cashStr}円[えん]でお釣[つ]りはいくらですか？`
                : 'お支払[しはら]い方法[ほうほう]はいかがいたしましょうか？',
          guestLineEn: isEn
            ? typeof item.calculationFollowUp?.guestLineEn === 'string' &&
              item.calculationFollowUp.guestLineEn.trim()
              ? item.calculationFollowUp.guestLineEn.trim()
              : preferredPayment === 'Cash'
                ? `If I pay ¥${cashStr} in cash, how much is my change?`
                : 'Should I tap my credit card on the terminal now?'
            : undefined,
          guestLineId: calc2GuestIdClean,
          guestLinePlayId: calc2GuestIdClean,
          expression: 'neutral',
          choices: mapChoices(
            item.calculationFollowUp?.choices,
            `${index}-calc2`,
            'open1',
            1,
            calc2FallbackChoices
          ),
        }
      : null;

    const rawClosingJa =
      typeof item.closingGuestLineJa === 'string'
        ? item.closingGuestLineJa.trim()
        : '';
    const rawClosingEn =
      typeof item.closingGuestLineEn === 'string'
        ? item.closingGuestLineEn.trim()
        : '';
    const rawClosingId =
      typeof item.closingGuestLineId === 'string'
        ? item.closingGuestLineId.trim()
        : '';
    const hasPrematureThankYou =
      /ありがとう|サンキュー|感謝|thank|terima kasih/i.test(
        `${rawClosingJa} ${rawClosingEn} ${rawClosingId}`
      );
    const silentWaitingJa = !isJa
      ? ''
      : rawClosingJa && !hasPrematureThankYou
        ? rawClosingJa
        : '（フロントでの最終[さいしゅう]ご案内[あんない]とお渡[わた]しを待[ま]っている…）';
    const silentWaitingEn = isEn
      ? rawClosingEn && !hasPrematureThankYou
        ? rawClosingEn
        : '(Waiting quietly for the front desk agent to complete handover and final closing...)'
      : undefined;
    const silentWaitingId =
      rawClosingId && !hasPrematureThankYou
        ? sanitizeIdField(
            rawClosingId,
            '(Menunggu staf front desk menyelesaikan serah terima dan penutupan layanan...)'
          )
        : '(Menunggu staf front desk menyelesaikan serah terima dan penutupan layanan...)';

    const rawClosing2Ja =
      typeof item.closingFollowUp?.guestLineJa === 'string'
        ? item.closingFollowUp.guestLineJa.trim()
        : '';
    const rawClosing2En =
      typeof item.closingFollowUp?.guestLineEn === 'string'
        ? item.closingFollowUp.guestLineEn.trim()
        : '';
    const closing2HasThanks =
      /ありがとう|サンキュー|感謝|thank|terima kasih/i.test(
        `${rawClosing2Ja} ${rawClosing2En} ${item.closingFollowUp?.guestLineId || ''}`
      );

    const closingFollowUpLineJa =
      rawClosing2Ja && !closing2HasThanks
        ? rawClosing2Ja
        : '館内[かんない]のご案内[あんない]や他[ほか]に気[き]をつけることはありますか？';
    const closingFollowUpLineEn =
      rawClosing2En && !closing2HasThanks
        ? rawClosing2En
        : 'Is there anything else I should know for my stay?';
    const closingFollowUpLineId = !closing2HasThanks
      ? sanitizeIdField(
          item.closingFollowUp?.guestLinePlayId ??
            item.closingFollowUp?.guestLineId,
          'Apakah ada informasi tambahan lainnya selama saya menginap?'
        )
      : 'Apakah ada informasi tambahan lainnya selama saya menginap?';

    const pmsStepLineIdClean = sanitizeIdField(
      item.pmsStepLinePlayId ?? item.pmsStepLineId,
      'Silakan proses data tamu ini di sistem PMS.'
    );
    const pmsPromptHintIdClean = sanitizeIdField(
      item.pmsPromptHintPlayId ?? item.pmsPromptHintId,
      'Selesaikan verifikasi ID, pengaturan kamar, dan kasir di PMS.'
    );

    const steps = [
      openStep1,
      openStep2,
      ...(calculationStepObj ? [calculationStepObj] : []),
      ...(calculationFollowUpObj ? [calculationFollowUpObj] : []),
      {
        id: 'step-2',
        stepRole: 'pms',
        waitFor: 'pms',
        guestLineJa: !isJa ? '' : item.pmsStepLineJa || '',
        guestLineEn: item.pmsStepLineEn,
        guestLineId: pmsStepLineIdClean,
        guestLinePlayId: pmsStepLineIdClean,
        expression: 'neutral',
        handsOverDocument: true,
        requiredPmsActions,
        pmsPromptHintJa: !isJa
          ? undefined
          : item.pmsPromptHintJa ||
            'PMSの各タブで予約・本人確認・客室割当・会計処理を行ってください。',
        pmsPromptHintId: pmsPromptHintIdClean,
        pmsPromptHintPlayId: pmsPromptHintIdClean,
        pmsPromptHintEn: item.pmsPromptHintEn,
      },
      {
        id: 'step-3',
        stepRole: 'closing',
        guestWaitingCueOnly: true,
        waitFor: 'dialogue',
        guestLineJa: silentWaitingJa,
        guestLineEn: silentWaitingEn,
        guestLineId: silentWaitingId,
        guestLinePlayId: silentWaitingId,
        expression: 'neutral',
        choices: mapChoices(item.closingChoices, `${index}-close`, 'close1', 1),
      },
      {
        id: 'step-close-2',
        stepRole: 'closing',
        waitFor: 'dialogue',
        guestLineJa: !isJa ? '' : closingFollowUpLineJa,
        guestLineEn: isEn ? closingFollowUpLineEn : undefined,
        guestLineId: closingFollowUpLineId,
        guestLinePlayId: closingFollowUpLineId,
        expression: 'neutral',
        choices: mapChoices(
          item.closingFollowUp?.choices,
          `${index}-close2`,
          'close2',
          2
        ),
      },
    ];

    const cleanTitleId = sanitizeIdField(
      item.titlePlayId ?? item.titleId,
      'Skenario Dinamis AI'
    );
    const cleanMemoId = sanitizeIdField(
      item.memoSummaryPlayId ?? item.memoSummaryId ?? pmsPromptHintIdClean,
      pmsPromptHintIdClean
    );
    const cleanDocNotesId = sanitizeIdField(
      item.document?.notesPlayId ?? item.document?.notes,
      `${roomType} · ${smoking === '喫煙' ? 'Area Merokok' : 'Bebas Asap Rokok'}`
    );
    const cleanMissingReasonId = item.document?.missingReasonId
      ? sanitizeIdField(
          item.document?.missingReasonPlayId ?? item.document?.missingReasonId,
          'Dokumen tidak dapat ditampilkan saat ini.'
        )
      : undefined;
    const cleanKeyPhraseId = sanitizeIdField(
      item.keyPhrasePlayId ?? item.keyPhraseId,
      'Terima kasih telah menginap di Alps Hotel Hakuba.'
    );
    const cleanKeyPhraseContextId = sanitizeIdField(
      item.keyPhraseContextPlayId ??
        item.keyPhraseContextId ??
        item.keyPhraseContextEn,
      'Ungkapan layanan tamu di front desk.'
    );

    return {
      id: item.id || `ai-scn-${index + 1}`,
      templateId: item.id || `ai-scn-${index + 1}`,
      titleJa: !isJa ? '' : item.titleJa || 'AI生成[せいせい]シナリオ',
      titleEn:
        item.titleEn || (isEn ? 'AI Dynamic Scenario' : undefined),
      titleId: cleanTitleId,
      titlePlayId: cleanTitleId,
      category,
      guestName: safeGuestName,
      guestNameRuby: !isJa ? undefined : item.guestNameRuby,
      archetype: item.archetype || 'salaryman',
      preferredPayment,
      cashTendered,
      memoSummaryJa: !isJa
        ? undefined
        : item.memoSummaryJa ||
          item.pmsPromptHintJa ||
          'PMSにて予約内容・本人確認・客室・精算の順に対応してください。',
      memoSummaryId: cleanMemoId,
      memoSummaryPlayId: cleanMemoId,
      memoSummaryEn:
        item.memoSummaryEn ||
        item.pmsPromptHintEn ||
        'Complete the required PMS workflow steps for this guest.',
      document: {
        docType: item.document?.docType || 'Passport',
        holderName: item.document?.holderName || safeResGuestName,
        holderNameRuby: !isJa ? undefined : item.document?.holderNameRuby,
        documentNumber: item.document?.documentNumber || `DOC-${8000 + index}`,
        nationality: item.document?.nationality || 'Japan',
        expiryDate: item.document?.expiryDate || '2030-05-01',
        missingReasonJa: !isJa ? undefined : item.document?.missingReasonJa,
        missingReasonId: cleanMissingReasonId,
        missingReasonPlayId: cleanMissingReasonId,
        missingReasonEn: item.document?.missingReasonEn,
        notes: isId
          ? cleanDocNotesId
          : isEn
            ? item.document?.notesEn || item.document?.notes
            : item.document?.notes,
        notesPlayId: cleanDocNotesId,
        notesJa: !isJa
          ? undefined
          : item.document?.notesJa || `${roomType}・${smoking}`,
        notesEn: item.document?.notesEn || `${roomType} ${smokingDisplay}`,
      },
      initialReservations,
      activeReservationId: category === 'walkin' ? undefined : resId,
      occupiedRoomSetup: assignedExistingRoom
        ? {
            roomNumber: assignedExistingRoom,
            occupantName: safeResGuestName,
            type: roomType,
            smoking,
          }
        : undefined,
      pmsExpectations: {
        roomType,
        smoking,
        highFloor: Boolean(item.reservation?.highFloorRequested),
        quiet: Boolean(item.reservation?.quietRequested),
        nights,
        expectedDiscrepancy,
        oldBrokenRoom: category === 'complaint' ? assignedExistingRoom : undefined,
        targetOccupiedRoom: assignedExistingRoom,
        companyReceiptName: item.reservation?.companyReceiptName
          ? isId
            ? cleanEmbeddedJapaneseTerms(
                item.reservation.companyReceiptName,
                'id'
              )
            : item.reservation.companyReceiptName
          : undefined,
        extensionNightRate: subtype === 'stay_extension' ? rate : undefined,
        paymentRequired,
        totalBill,
      },
      steps,
      keyPhrases: [
        {
          phraseJa: !isJa ? '' : item.keyPhraseJa || '',
          phraseEn: item.keyPhraseEn,
          phraseId: cleanKeyPhraseId,
          phrasePlayId: cleanKeyPhraseId,
          contextJa: !isJa
            ? undefined
            : item.keyPhraseContextJa || 'フロントでの接客表現',
          contextId: cleanKeyPhraseContextId,
          contextPlayId: cleanKeyPhraseContextId,
          contextEn:
            item.keyPhraseContextEn || 'Front-desk guest service expression',
        },
      ],
    };
  });
}
