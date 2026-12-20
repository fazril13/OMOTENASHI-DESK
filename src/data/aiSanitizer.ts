import { stripFurigana } from '../utils/furigana';

export const AI_CHOICE_MAX_WORDS_EN = 16;
export const AI_CHOICE_MAX_CHARS_JA = 38;

export function countEnglishWords(text: string): number {
  return String(text || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

export function isValidMicroTurnChoice(
  choice: any,
  language: 'ja' | 'en'
): boolean {
  if (!choice || typeof choice !== 'object') return false;
  if (language === 'en') {
    if (typeof choice.textEn !== 'string' || !choice.textEn.trim()) return false;
    return countEnglishWords(choice.textEn) <= AI_CHOICE_MAX_WORDS_EN;
  }
  if (typeof choice.textJa !== 'string' || !choice.textJa.trim()) return false;
  return stripFurigana(choice.textJa).length <= AI_CHOICE_MAX_CHARS_JA;
}

export function hasValidStepChoices(
  choices: any,
  language: 'ja' | 'en'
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
  language: 'ja' | 'en' = 'ja'
): any[] {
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

    const extras =
      category === 'checkout' || subtype === 'late_checkout' || extraAmt > 0
        ? [
            {
              labelJa:
                language === 'en'
                  ? ''
                  : item.reservation?.extraLabelJa || 'ご朝食[ちょうしょく]',
              labelEn:
                item.reservation?.extraLabelEn || 'Hotel Service Charge',
              labelId:
                item.reservation?.extraLabelId || 'Biaya Tambahan Layanan',
              amount:
                category === 'checkout' || subtype === 'late_checkout'
                  ? Math.max(1000, extraAmt)
                  : extraAmt,
            },
          ]
        : [];

    const smokingDisplay =
      language === 'en'
        ? smoking === '喫煙'
          ? 'Smoking'
          : 'Non-Smoking'
        : smoking;

    const initialReservations =
      category === 'walkin'
        ? []
        : [
            {
              id: resId,
              bookingCode,
              guestName: item.reservation?.guestName || item.guestName,
              guestNameRuby: language === 'en' ? undefined : item.guestNameRuby,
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
              note:
                language === 'en'
                  ? item.reservation?.noteEn || `${roomType} ${smokingDisplay}`
                  : item.reservation?.note || `${roomType} ${smoking}`,
              noteJa:
                language === 'en'
                  ? undefined
                  : item.reservation?.noteJa || `${roomType}・${smoking}`,
              noteEn: item.reservation?.noteEn || `${roomType} ${smokingDisplay}`,
            },
            ...(item.reservation?.hasDuplicate
              ? [
                  {
                    id: `${resId}-dup`,
                    bookingCode: `${bookingCode}-D`,
                    guestName: item.reservation?.guestName || item.guestName,
                    roomType,
                    smoking,
                    nights,
                    highFloorRequested: false,
                    quietRequested: false,
                    checkInStatus: 'Pending',
                    prepaid: false,
                    extras: [],
                    isDuplicateOf: resId,
                    note:
                      language === 'en'
                        ? 'OTA System Duplicate'
                        : 'Duplikat sistem OTA',
                    noteJa: language === 'en' ? undefined : '予約サイト重複データ',
                    noteEn: 'OTA System Duplicate',
                  },
                ]
              : []),
          ];

    const buildFallbackChoices = (
      kind: 'open1' | 'open2' | 'close1' | 'close2'
    ) => {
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
          !isCorrect && language === 'ja'
            ? c.mistakeExplanationJa ||
              '【表現・手順の確認】ホテル標準の敬語表現と対応手順を見直しましょう。'
            : c.mistakeExplanationJa;
        const fallbackMistakeEn =
          !isCorrect && language === 'en'
            ? c.mistakeExplanationEn ||
              '[Hospitality Tone / SOP Check] Please review polite hotel English and front-desk procedure.'
            : c.mistakeExplanationEn;
        const rawId =
          typeof c.id === 'string' && c.id.trim()
            ? c.id.trim()
            : `${fallbackPrefix}-${idx}`;

        return {
          id: rawId,
          textJa: language === 'en' ? '' : c.textJa || '',
          textEn: c.textEn,
          textId: c.textId,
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
          guestReplyJa:
            language === 'en'
              ? ''
              : typeof c.guestReplyJa === 'string' && c.guestReplyJa.trim()
                ? c.guestReplyJa
                : defaultReplyJa,
          guestReplyEn:
            typeof c.guestReplyEn === 'string' && c.guestReplyEn.trim()
              ? c.guestReplyEn
              : defaultReplyEn,
          guestReplyId:
            typeof c.guestReplyId === 'string' && c.guestReplyId.trim()
              ? c.guestReplyId
              : defaultReplyId,
          mistakeExplanationJa: language === 'en' ? undefined : fallbackMistakeJa,
          mistakeExplanationId: c.mistakeExplanationId,
          mistakeExplanationEn: fallbackMistakeEn,
          recommendedJa: language === 'en' ? undefined : c.recommendedJa,
          recommendedEn: c.recommendedEn,
          recommendedId: c.recommendedId,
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
      (language === 'en'
        ? typeof item.calculationStep.guestQuestionEn === 'string' &&
          item.calculationStep.guestQuestionEn.trim()
        : typeof item.calculationStep.guestQuestionJa === 'string' &&
          item.calculationStep.guestQuestionJa.trim()) &&
      hasValidStepChoices(item.calculationStep.choices, language);

    const calcFallbackChoices =
      language === 'en'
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

    const calc2FallbackChoices =
      language === 'en'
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
    const openingFollowUpLineId =
      typeof item.openingFollowUp?.guestLineId === 'string' &&
      item.openingFollowUp.guestLineId.trim()
        ? item.openingFollowUp.guestLineId.trim()
        : 'Dokumen apa yang perlu saya tunjukkan untuk verifikasi?';

    const openStep1 = {
      id: 'step-1',
      stepRole: 'opening',
      waitFor: 'dialogue',
      guestLineJa: language === 'en' ? '' : item.openingGuestLineJa || '',
      guestLineEn: item.openingGuestLineEn,
      guestLineId: item.openingGuestLineId,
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
      guestLineJa: language === 'en' ? '' : openingFollowUpLineJa,
      guestLineEn: openingFollowUpLineEn,
      guestLineId: openingFollowUpLineId,
      expression: 'neutral',
      handsOverDocument: item.document?.docType !== 'None',
      choices: mapChoices(
        item.openingFollowUp?.choices,
        `${index}-open2`,
        'open2',
        1
      ),
    };

    const calculationStepObj = paymentRequired
      ? {
          id: 'step-calc',
          stepRole: 'calculation',
          waitFor: 'dialogue',
          guestLineJa:
            language === 'en'
              ? ''
              : hasValidGeminiCalc
                ? item.calculationStep.guestQuestionJa
                : '今回[こんかい]のご利用[りよう]料金[りょうきん]は合計[ごうけい]おいくらになりますか？',
          guestLineEn:
            language === 'en'
              ? hasValidGeminiCalc
                ? item.calculationStep.guestQuestionEn
                : 'Could you let me know what the total amount comes to?'
              : undefined,
          guestLineId: hasValidGeminiCalc
            ? item.calculationStep.guestQuestionId
            : 'Berapa total biaya yang harus saya bayar?',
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

    const calculationFollowUpObj = includeCalcFollowUp
      ? {
          id: 'step-calc-2',
          stepRole: 'calculation',
          waitFor: 'dialogue',
          guestLineJa:
            language === 'en'
              ? ''
              : typeof item.calculationFollowUp?.guestLineJa === 'string' &&
                  item.calculationFollowUp.guestLineJa.trim()
                ? item.calculationFollowUp.guestLineJa.trim()
                : preferredPayment === 'Cash'
                  ? `現金[げんきん]${cashStr}円[えん]でお釣[つ]りはいくらですか？`
                  : 'お支払[しはら]い方法[ほうほう]はいかがいたしましょうか？',
          guestLineEn:
            language === 'en'
              ? typeof item.calculationFollowUp?.guestLineEn === 'string' &&
                item.calculationFollowUp.guestLineEn.trim()
                ? item.calculationFollowUp.guestLineEn.trim()
                : preferredPayment === 'Cash'
                  ? `If I pay ¥${cashStr} in cash, how much is my change?`
                  : 'Should I tap my credit card on the terminal now?'
              : undefined,
          guestLineId:
            typeof item.calculationFollowUp?.guestLineId === 'string' &&
            item.calculationFollowUp.guestLineId.trim()
              ? item.calculationFollowUp.guestLineId.trim()
              : preferredPayment === 'Cash'
                ? `Jika saya bayar tunai ¥${cashStr}, berapa kembaliannya?`
                : 'Bagaimana proses pembayarannya sekarang?',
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
    const hasPrematureThankYou =
      /ありがとう|サンキュー|感謝|thank|terima kasih/i.test(
        `${rawClosingJa} ${rawClosingEn} ${item.closingGuestLineId || ''}`
      );
    const silentWaitingJa =
      language === 'en'
        ? ''
        : rawClosingJa && !hasPrematureThankYou
          ? rawClosingJa
          : '（フロントでの最終[さいしゅう]ご案内[あんない]とお渡[わた]しを待[ま]っている…）';
    const silentWaitingEn =
      language === 'en'
        ? rawClosingEn && !hasPrematureThankYou
          ? rawClosingEn
          : '(Waiting quietly for the front desk agent to complete handover and final closing...)'
        : undefined;
    const silentWaitingId =
      (rawClosingJa || rawClosingEn) &&
      !hasPrematureThankYou &&
      item.closingGuestLineId
        ? item.closingGuestLineId
        : '(Menunggu staf front desk menyelesaikan serah terima & penutupan layanan...)';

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
    const closingFollowUpLineId =
      !closing2HasThanks &&
      typeof item.closingFollowUp?.guestLineId === 'string' &&
      item.closingFollowUp.guestLineId.trim()
        ? item.closingFollowUp.guestLineId.trim()
        : 'Apakah ada informasi tambahan lainnya selama saya menginap?';

    const steps = [
      openStep1,
      openStep2,
      ...(calculationStepObj ? [calculationStepObj] : []),
      ...(calculationFollowUpObj ? [calculationFollowUpObj] : []),
      {
        id: 'step-2',
        stepRole: 'pms',
        waitFor: 'pms',
        guestLineJa: language === 'en' ? '' : item.pmsStepLineJa || '',
        guestLineEn: item.pmsStepLineEn,
        guestLineId: item.pmsStepLineId,
        expression: 'neutral',
        handsOverDocument: true,
        requiredPmsActions,
        pmsPromptHintJa:
          language === 'en'
            ? undefined
            : item.pmsPromptHintJa ||
              'PMSの各タブで予約・本人確認・客室割当・会計処理を行ってください。',
        pmsPromptHintId: item.pmsPromptHintId,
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
        expression: 'neutral',
        choices: mapChoices(item.closingChoices, `${index}-close`, 'close1', 1),
      },
      {
        id: 'step-close-2',
        stepRole: 'closing',
        waitFor: 'dialogue',
        guestLineJa: language === 'en' ? '' : closingFollowUpLineJa,
        guestLineEn: language === 'en' ? closingFollowUpLineEn : undefined,
        guestLineId: closingFollowUpLineId,
        expression: 'neutral',
        choices: mapChoices(
          item.closingFollowUp?.choices,
          `${index}-close2`,
          'close2',
          2
        ),
      },
    ];

    return {
      id: item.id || `ai-scn-${index + 1}`,
      templateId: item.id || `ai-scn-${index + 1}`,
      titleJa:
        language === 'en' ? '' : item.titleJa || 'AI生成[せいせい]シナリオ',
      titleEn:
        item.titleEn || (language === 'en' ? 'AI Dynamic Scenario' : undefined),
      titleId: item.titleId || 'Skenario Dinamis AI',
      category,
      guestName: item.guestName,
      guestNameRuby: language === 'en' ? undefined : item.guestNameRuby,
      archetype: item.archetype || 'salaryman',
      preferredPayment,
      cashTendered,
      memoSummaryJa:
        language === 'en'
          ? undefined
          : item.memoSummaryJa ||
            item.pmsPromptHintJa ||
            'PMSにて予約内容・本人確認・客室・精算の順に対応してください。',
      memoSummaryId: item.memoSummaryId || item.pmsPromptHintId,
      memoSummaryEn:
        item.memoSummaryEn ||
        item.pmsPromptHintEn ||
        'Complete the required PMS workflow steps for this guest.',
      document: {
        docType: item.document?.docType || 'Passport',
        holderName: item.document?.holderName || item.guestName,
        holderNameRuby:
          language === 'en' ? undefined : item.document?.holderNameRuby,
        documentNumber: item.document?.documentNumber || `DOC-${8000 + index}`,
        nationality: item.document?.nationality || 'Japan',
        expiryDate: item.document?.expiryDate || '2030-05-01',
        missingReasonJa:
          language === 'en' ? undefined : item.document?.missingReasonJa,
        missingReasonId: item.document?.missingReasonId,
        missingReasonEn: item.document?.missingReasonEn,
        notes:
          language === 'en'
            ? item.document?.notesEn || item.document?.notes
            : item.document?.notes,
        notesJa:
          language === 'en'
            ? undefined
            : item.document?.notesJa || `${roomType}・${smoking}`,
        notesEn: item.document?.notesEn || `${roomType} ${smokingDisplay}`,
      },
      initialReservations,
      activeReservationId: category === 'walkin' ? undefined : resId,
      occupiedRoomSetup: assignedExistingRoom
        ? {
            roomNumber: assignedExistingRoom,
            occupantName: item.reservation?.guestName || item.guestName,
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
        companyReceiptName: item.reservation?.companyReceiptName || undefined,
        extensionNightRate: subtype === 'stay_extension' ? rate : undefined,
        paymentRequired,
        totalBill,
      },
      steps,
      keyPhrases: [
        {
          phraseJa: language === 'en' ? '' : item.keyPhraseJa || '',
          phraseEn: item.keyPhraseEn,
          phraseId: item.keyPhraseId,
          contextJa:
            language === 'en'
              ? undefined
              : item.keyPhraseContextJa || 'フロントでの接客表現',
          contextId: item.keyPhraseContextId || item.keyPhraseContextEn || '',
          contextEn:
            item.keyPhraseContextEn || 'Front-desk guest service expression',
        },
      ],
    };
  });
}
