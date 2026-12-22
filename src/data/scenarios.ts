import { GuestScenario } from '../types/game';
import { EXTRA_SCENARIO_TEMPLATES } from './extraScenarios';
import { HAKUBA_SCENARIO_TEMPLATES } from './hakubaScenarios';
import {
  buildAntiRepeatShiftScenarios,
  buildDailyShiftBaseScenarios,
  ShiftGenerationResult,
} from './scenarioRandomizer';
import { attachEnglishTranslations } from './scenarioEnglish';
import { attachIndonesianPlayableContent } from './scenarioIndonesian';
import { attachJapaneseCompanionData } from './scenarioJapanese';

export const STRUCTURED_SCENARIOS: GuestScenario[] = [
  {
    id: 'scn-smooth-checkin',
    titleJa: '通常[つうじょう]チェックイン',
    titleId: 'Check-in Standar (Tamu Bisnis)',
    category: 'smooth_checkin',
    guestName: '{guest_name}',
    guestNameRuby: '{guest_name}',
    archetype: 'salaryman',
    preferredPayment: 'Card',
    document: {
      docType: 'DriverLicense',
      holderName: '{guest_name}',
      holderNameRuby: '{guest_name}',
      documentNumber: 'JP-4402-9811',
      nationality: 'Japan',
      expiryDate: '2029-08-15',
      notes: 'Residen Tokyo · Perjalanan Dinas',
    },
    initialReservations: [
      {
        id: 'res-tanaka',
        bookingCode: 'OM-1042',
        guestName: '{guest_name}',
        guestNameRuby: '{guest_name}',
        roomType: 'Single',
        smoking: '禁煙',
        nights: 1,
        highFloorRequested: false,
        quietRequested: false,
        checkInStatus: 'Pending',
        prepaid: false,
        extras: [],
        note: 'シングル・禁煙 1泊 (Single Non-Smoking 1 malam)',
      },
    ],
    activeReservationId: 'res-tanaka',
    pmsExpectations: {
      roomType: 'Single',
      smoking: '禁煙',
      highFloor: false,
      quiet: false,
      nights: 1,
      paymentRequired: true,
      totalBill: 9800,
    },
    steps: [
      {
        id: 'step-1',
        waitFor: 'dialogue',
        stepRole: 'opening',
        guestLineJa:
          'こんばんは。本日[ほんじつ]チェックインをお願[ねが]いしたい{guest_name}です。',
        guestLineId:
          'Selamat malam. Saya {guest_name}, ingin melakukan check-in hari ini.',
        expression: 'neutral',
        choices: [
          {
            id: 'c1-keigo',
            textJa:
              'いらっしゃいませ、{guest_name}様[さま]。お待[ま]たせいたしました。',
            textId:
              'Selamat datang, {guest_honorific} {guest_name}. Mohon maaf telah menunggu.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa: 'はい、予約[よやく]の件[けん]でよろしくお願[ねが]いします。',
            guestReplyId: 'Ya, mohon bantuannya untuk reservasi saya.',
          },
          {
            id: 'c1-baito',
            textJa:
              'いらっしゃいませ。{guest_name}様[さま]のご予約[よやく]でよろしかったでしょうか。',
            textId:
              'Selamat datang. Untuk pihak {guest_honorific} {guest_name}, apakah sudah ada reservasi tadi?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'あ、はい…予約[よやく]しています。',
            guestReplyId: 'Oh, ya... saya sudah reservasi.',
            mistakeExplanationId:
              '[Baito Keigo] Pola "〜の方 (no hou)" untuk merujuk tamu dan bentuk lampau "〜よろしかったでしょうか" adalah kebiasaan bahasa part-time yang tidak profesional di hotel resmi. Gunakan "{guest_name}様" dan "よろしいでしょうか".',
            recommendedJa:
              'いらっしゃいませ、{guest_name}様[さま]。お待[ま]たせいたしました。',
            recommendedId:
              'Selamat datang, {guest_honorific} {guest_name}. Mohon maaf telah menunggu.',
          },
          {
            id: 'c1-sonkeigo-mix',
            textJa:
              'いらっしゃいませ。{guest_name}様[さま]、ただいま私[わたくし]がお伺[うかが]いになられます。',
            textId:
              'Selamat datang, {guest_honorific} {guest_name}. Saya sendiri akan melayani dengan bentuk hormat untuk diri sendiri.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'えっ？はい、お願[ねが]いします。',
            guestReplyId: 'Eh? Ya, mohon bantuannya.',
            mistakeExplanationId:
              '[Salah Sonkeigo vs Kenjougo] "お伺い" (Kenjougo) tidak boleh digabung dengan "〜になられます" (Sonkeigo) untuk tindakan staf sendiri.',
            recommendedJa:
              'いらっしゃいませ、{guest_name}様[さま]。お待[ま]たせいたしました。',
            recommendedId:
              'Selamat datang, {guest_honorific} {guest_name}. Saya akan memeriksa reservasi Anda.',
          },
        ],
      },
      {
        id: 'step-open-2',
        waitFor: 'dialogue',
        stepRole: 'opening',
        guestLineJa:
          '予約[よやく]の確認[かくにん]に何[なに]か必要[ひつよう]ですか？',
        guestLineId: 'Apakah ada yang diperlukan untuk memeriksa reservasi?',
        expression: 'neutral',
        choices: [
          {
            id: 'c1b-keigo',
            textJa:
              '恐[おそ]れ入[い]りますが、身分証明書[みぶんしょうめいしょ]をご提示[ていじ]いただけますでしょうか。',
            textId:
              'Mohon izin, bolehkah Anda menunjukkan kartu identitas?',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa: 'はい、こちらです。よろしくお願[ねが]いします。',
            guestReplyId: 'Ya, ini kartunya. Mohon bantuannya.',
          },
          {
            id: 'c1b-sop-context',
            textJa:
              'ご予約[よやく]番号[ばんごう]は控[ひか]えておりますので、お名前[なまえ]だけで結構[けっこう]です。',
            textId:
              'Untuk pengecekan, boleh lihat bagian kartu identitasnya?',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -10,
            reactionExpression: 'confused',
            guestReplyJa: 'あ、はい…確認[かくにん]のための身分証[みぶんしょう]はいりませんか？',
            guestReplyId: 'Oh... apakah tidak perlu melihat kartu identitas saya?',
            mistakeExplanationId:
              '[Pelanggaran SOP Verifikasi ID] Saat check-in, staf wajib meminta dan mencocokkan kartu identitas tamu.',
            recommendedJa:
              '恐[おそ]れ入[い]りますが、身分証明書[みぶんしょうめいしょ]をご提示[ていじ]いただけますでしょうか。',
            recommendedId:
              'Mohon maaf, bolehkah saya melihat kartu identitas Anda untuk verifikasi?',
          },
          {
            id: 'c1b-sonkeigo-mix',
            textJa:
              'ただいま私[わたくし]が身分証明書[みぶんしょうめいしょ]を拝見[はいけん]されます。',
            textId:
              'Sekarang saya sendiri akan melihat (bentuk hormat untuk diri sendiri) kartu identitas Anda.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'えっ？とりあえずこちらをお渡[わた]ししますね。',
            guestReplyId: 'Eh? Baiklah, saya serahkan kartu ini dulu.',
            mistakeExplanationId:
              '[Salah Sonkeigo vs Kenjougo] "拝見 (haiken)" adalah Kenjougo yang tidak boleh digabung dengan pasif hormat "〜されます". Gunakan "拝見いたします".',
            recommendedJa:
              '恐[おそ]れ入[い]りますが、身分証明書[みぶんしょうめいしょ]をご提示[ていじ]いただけますでしょうか。',
            recommendedId:
              'Mohon izin, saya akan memeriksa kartu identitas Anda.',
          },
        ],
      },
      {
        id: 'step-calc',
        waitFor: 'dialogue',
        stepRole: 'calculation',
        guestLineJa:
          '禁煙[きんえん]のシングルルームを1泊[ぱく]で予約[よやく]していますが、本日[ほんじつ]のお会計[かいけい]はおいくらですか？',
        guestLineId:
          'Saya memesan kamar Single Non-Smoking untuk 1 malam. Berapa total tagihan saya hari ini?',
        expression: 'neutral',
        handsOverDocument: true,
        choices: [
          {
            id: 'c2-calc-keigo',
            textJa:
              '禁煙[きんえん]シングル1泊[ぱく]でございますね。ご料金[りょうきん]は9,800円[えん]でございます。',
            textId:
              'Single Non-Smoking 1 malam ya. Biaya menginap Anda ¥9,800.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa: '承知[しょうち]しました。9,800円[えん]ですね。',
            guestReplyId: 'Dimengerti. Jadi ¥9,800 ya.',
          },
          {
            id: 'c2-calc-math',
            textJa:
              '禁煙[きんえん]シングル1泊[ぱく]で、ご料金[りょうきん]は14,800円[えん]でございます。',
            textId:
              'Single Non-Smoking 1 malam, biayanya adalah ¥14,800.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -10,
            reactionExpression: 'confused',
            guestReplyJa:
              'えっ、シングル1泊[ぱく]で14,800円[えん]ですか？ダブルの値段[ねだん]と違[ちが]いませんか？',
            guestReplyId:
              'Eh, Single 1 malam masa ¥14,800? Bukannya itu tarif Double ya?',
            mistakeExplanationId:
              '[Salah Hitung Tarif] Tarif kamar Single adalah ¥9,800/malam, sedangkan ¥14,800 adalah tarif kamar Double! Selalu periksa tipe kamar di PMS.',
            recommendedJa:
              '禁煙[きんえん]シングル1泊[ぱく]でございますね。ご料金[りょうきん]は9,800円[えん]でございます。',
            recommendedId:
              'Biaya menginap untuk 1 malam adalah ¥9,800.',
          },
          {
            id: 'c2-calc-baito',
            textJa:
              'シングル1泊[ぱく]で9,800円[えん]になりますが、こちらでよろしかったでしょうか。',
            textId:
              'Bagian Single-nya menjadi ¥9,800 untuk 1 malam, apakah sudah oke tadi?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'はあ…では、精算[せいさん]をお願[ねが]いします。',
            guestReplyId: 'Ya... kalau begitu mohon proses pembayarannya.',
            mistakeExplanationId:
              '[Baito Keigo] Menggunakan "〜の方", "〜になります", dan "〜よろしかったでしょうか" saat menjelaskan tagihan terdengar tidak terlatih.',
            recommendedJa:
              '禁煙[きんえん]シングル1泊[ぱく]でございますね。ご料金[りょうきん]は9,800円[えん]でございます。',
            recommendedId: 'Biaya menginap Anda adalah ¥9,800.',
          },
        ],
      },
      {
        id: 'step-calc-2',
        waitFor: 'dialogue',
        stepRole: 'calculation',
        guestLineJa: 'そのまま精算[せいさん]をお願[ねが]いできますか？',
        guestLineId: 'Bisakah kita lanjutkan ke pembayarannya?',
        expression: 'neutral',
        choices: [
          {
            id: 'c2b-keigo',
            textJa: 'お支払[しはら]い方法[ほうほう]はいかがいたしましょうか。',
            textId: 'Bagaimana metode pembayaran yang Anda inginkan?',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa: 'クレジットカードで精算[せいさん]をお願[ねが]いします。',
            guestReplyId: 'Mohon proses dengan kartu kredit.',
          },
          {
            id: 'c2b-sop',
            textJa:
              '現金[げんきん]のみでございます。先[さき]にお支払[しはら]いいただけますか。',
            textId:
              'Kami hanya menerima uang tunai. Bisa dibayar di muka sekarang?',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -10,
            reactionExpression: 'confused',
            guestReplyJa:
              'えっ、カード払[ばら]いもできるはずでは？カードでお願[ねが]いします。',
            guestReplyId:
              'Eh, bukannya bisa bayar pakai kartu? Tolong proses dengan kartu kredit.',
            mistakeExplanationId:
              '[Pelanggaran SOP Kasir] Hotel menerima Kartu Kredit dan Tunai. Jangan menolak kartu kredit secara keliru.',
            recommendedJa: 'お支払[しはら]い方法[ほうほう]はいかがいたしましょうか。',
            recommendedId: 'Bagaimana metode pembayaran yang Anda pilih?',
          },
          {
            id: 'c2b-assumption',
            textJa: 'カード決済[けっさい]でよろしいですね。端末[たんまつ]にお通[とお]しします。',
            textId: 'Apakah pembayarannya pakai bagian kartu?',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'あ、まあ…カードでも構[かま]いませんが、先[さき]に聞[き]いてほしかったです。',
            guestReplyId: 'Oh... kartu boleh saja, tapi seharusnya ditanya dulu.',
            mistakeExplanationId:
              '[Kurang Konfirmasi] Jangan berasumsi soal metode pembayaran; tanyakan pilihan tamu terlebih dahulu.',
            recommendedJa: 'お支払[しはら]い方法[ほうほう]はいかがいたしましょうか。',
            recommendedId: 'Metode pembayaran apa yang ingin Anda gunakan hari ini?',
          },
        ],
      },
      {
        id: 'step-2',
        waitFor: 'pms',
        stepRole: 'pms',
        guestLineJa:
          'クレジットカードでお願[ねが]いします。手続[てつづき]きをよろしくお願[ねが]いいたします。',
        guestLineId:
          'Mohon proses dengan kartu kredit. Tolong bantuannya untuk prosedurnya.',
        expression: 'neutral',
        handsOverDocument: true,
        requiredPmsActions: [
          'VERIFY_ID',
          'ASSIGN_ROOM',
          'PROCESS_PAYMENT',
          'ISSUE_RECEIPT',
        ],
        pmsPromptHintId:
          'Buka PMS: Verifikasi ID (本人確認), pilih kamar Single Non-Smoking bersih (客室管理), proses pembayaran Kartu Kredit ¥9,800 & cetak struk (会計・精算).',
      },
      {
        id: 'step-3',
        waitFor: 'dialogue',
        stepRole: 'closing',
        guestWaitingCueOnly: true,
        guestLineJa:
          '（領収書[りょうしゅうしょ]とルームキーのお渡[わた]しを待[ま]っている）',
        guestLineId:
          'Menunggu staf menyerahkan struk pembayaran dan kunci kamar...',
        expression: 'neutral',
        choices: [
          {
            id: 'c3-keigo',
            textJa:
              '領収書[りょうしゅうしょ]とルームキーをお渡[わた]しいたします。お部屋[へや]番号[ばんごう]はキーケースをご確認[かくにん]ください。',
            textId:
              'Ini struk dan kunci kamar Anda. Nomor kamar tertera di sini.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa:
              'はい、確認[かくにん]しました。エレベーターはどちらですか？',
            guestReplyId: 'Ya, sudah saya cek. Di mana arah liftnya?',
          },
          {
            id: 'c3-sop-privacy',
            textJa:
              '301号室[ごうしつ]のルームキーでございます。3階[がい]へどうぞ。',
            textId: 'Ini kunci kamar 301. Silakan ke lantai 3.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -11,
            reactionExpression: 'confused',
            guestReplyJa:
              'あ、部屋番号[へやばんごう]を声[こえ]に出[だ]すのは少[すこ]し気[き]になりますが…エレベーターはどちらですか？',
            guestReplyId:
              'Oh, agak khawatir kalau nomor kamar disebut keras-keras... Di mana liftnya?',
            mistakeExplanationId:
              '[Pelanggaran SOP Privasi Hotel] Resepsionis hotel Jepang DILARANG menyebut nomor kamar dengan suara keras di lobi demi keamanan tamu. Tunjuk nomor di sampul kunci secara diam-diam.',
            recommendedJa:
              '領収書[りょうしゅうしょ]とルームキーをお渡[わた]しいたします。お部屋[へや]番号[ばんごう]はキーケースをご確認[かくにん]ください。',
            recommendedId:
              'Ini kunci kamar Anda. Nomor kamar tertera di kartu ini.',
          },
          {
            id: 'c3-direction',
            textJa: '領収書[りょうしゅうしょ]とルームキーをお預[あず]かりいたします。',
            textId: 'Saya titipkan/menerima struk dan kunci Anda (terbalik).',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa:
              'えっ？鍵[かぎ]と領収書[りょうしゅうしょ]は私[わたし]にくださるんですよね…？',
            guestReplyId:
              'Lho? Bukannya Anda yang menyerahkan struk dan kunci kepada saya?',
            mistakeExplanationId:
              '[Arah Terbalik] Anda sedang menyerahkan struk dan kunci kepada tamu, bukan menerimanya.',
            recommendedJa: '領収書[りょうしゅうしょ]とルームキーをお渡[わた]しいたします。お部屋[へや]番号[ばんごう]はキーケースをご確認[かくにん]ください。',
            recommendedId: 'Ini struk dan kunci kamar Anda. Nomor kamar tertera di sampul kunci.',
          },
        ],
      },
      {
        id: 'step-close-2',
        waitFor: 'dialogue',
        stepRole: 'closing',
        guestLineJa: 'エレベーターはどちらでしょうか？',
        guestLineId: 'Di sebelah mana posisi liftnya?',
        expression: 'neutral',
        choices: [
          {
            id: 'c3b-keigo',
            textJa:
              'エレベーターは左手[ひだりて]にございます。ごゆっくりお寛[くつろ]ぎくださいませ。',
            textId:
              'Lift berada di sebelah kiri. Silakan beristirahat dengan nyaman.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa: 'ありがとうございます。とても丁寧[ていねい]で助[たす]かります！',
            guestReplyId: 'Terima kasih banyak! Pelayanannya sangat ramah dan membantu.',
          },
          {
            id: 'c3b-time-sop',
            textJa:
              'エレベーターは左手[ひだりて]にございます。朝食[ちょうしょく]はもう終了[しゅうりょう]しております。',
            textId: 'Bagian lift-nya menjadi di sebelah sana. Silakan santai.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'そうですか…今[いま]の質問[しつもん]はエレベーターだけだったのですが。',
            guestReplyId: 'Oh begitu... saya tadi hanya bertanya lokasi lift saja.',
            mistakeExplanationId:
              '[Konteks Kurang Tepat] Jawab pertanyaan lift dengan jelas tanpa info tambahan yang tidak relevan saat check-in.',
            recommendedJa: 'エレベーターは左手[ひだりて]にございます。ごゆっくりお寛[くつろ]ぎくださいませ。',
            recommendedId: 'Lift berada di sebelah kiri. Silakan beristirahat dengan nyaman.',
          },
          {
            id: 'c3b-sonkeigo-mix',
            textJa:
              'エレベーターは左手[ひだりて]に参[まい]りますので、ごゆっくりどうぞ。',
            textId:
              'Liftnya datang (Kenjougo) ke sebelah kiri, silakan beristirahat.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'はあ、左側[ひだりがわ]ですね。ありがとうございます。',
            guestReplyId: 'Oh, di sebelah kiri ya. Terima kasih.',
            mistakeExplanationId:
              '[Salah Kenjougo] "参ります" berarti datang/pergi dan tidak digunakan untuk lokasi fasilitas tetap. Gunakan "ございます".',
            recommendedJa: 'エレベーターは左手[ひだりて]にございます。ごゆっくりお寛[くつろ]ぎくださいませ。',
            recommendedId: 'Lift berada di sebelah kiri.',
          },
        ],
      },
    ],
    keyPhrases: [
      {
        phraseJa:
          '恐[おそ]れ入[い]りますが、身分証明書[みぶんしょうめいしょ]をご提示[ていじ]いただけますでしょうか',
        phraseId: 'Mohon izin, bolehkah Anda menunjukkan kartu identitas?',
        contextId: 'Meminta ID dengan kata penyangga (cushion word)',
      },
      {
        phraseJa: 'こちらがルームキーでございます',
        phraseId: 'Ini kunci kamar Anda (bukan 〜になります)',
        contextId: 'Menyerahkan kunci kamar tanpa Baito Keigo',
      },
    ],
  },
  {
    id: 'scn-anomaly-typo',
    titleJa: '予約名[よやくめい]の不一致[ふいっち]・重複[じゅうふく]',
    titleId: 'Anomali Reservasi (Salah Eja & Double Booking)',
    category: 'anomaly_checkin',
    guestName: '{guest_name}',
    archetype: 'foreign_tourist',
    preferredPayment: 'Card',
    document: {
      docType: 'Passport',
      holderName: '{guest_name}',
      documentNumber: 'US-88201944',
      nationality: 'United States',
      expiryDate: '2030-04-20',
      notes: 'Paspor asli valid · Cocokkan ejaan nama',
    },
    initialReservations: [
      {
        id: 'res-emily-1',
        bookingCode: 'OM-2088',
        guestName: '{guest_name}',
        roomType: 'Double',
        smoking: '禁煙',
        nights: 2,
        highFloorRequested: false,
        quietRequested: false,
        checkInStatus: 'Pending',
        prepaid: true,
        extras: [],
        note: 'OTA Pre-paid · Cek ejaan nama dengan teliti!',
      },
      {
        id: 'res-emily-dup',
        bookingCode: 'OM-2089',
        guestName: '{guest_name}',
        roomType: 'Double',
        smoking: '禁煙',
        nights: 2,
        highFloorRequested: false,
        quietRequested: false,
        checkInStatus: 'Pending',
        prepaid: false,
        extras: [],
        isDuplicateOf: 'res-emily-1',
        note: 'Duplikat sistem OTA (Double Booking)',
      },
    ],
    activeReservationId: 'res-emily-1',
    pmsExpectations: {
      roomType: 'Double',
      smoking: '禁煙',
      highFloor: false,
      quiet: false,
      nights: 2,
      expectedDiscrepancy: 'NAME_TYPO',
      paymentRequired: false,
      totalBill: 0,
    },
    steps: [
      {
        id: 'step-1',
        waitFor: 'dialogue',
        stepRole: 'opening',
        guestLineJa:
          'すみません、{guest_name}です。禁煙[きんえん]のダブルルームを2泊[はく]で予約[よやく]しました。',
        guestLineId:
          'Permisi, saya {guest_name}. Saya memesan kamar Double Non-Smoking untuk 2 malam.',
        expression: 'neutral',
        handsOverDocument: true,
        choices: [
          {
            id: 'c1-keigo',
            textJa:
              'いらっしゃいませ、{guest_name}様[さま]。ただいまご予約[よやく]をお調[しら]べいたします。',
            textId:
              'Selamat datang, {guest_honorific} {guest_name}. Saya akan segera memeriksa reservasi Anda.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 3,
            reactionExpression: 'happy',
            guestReplyJa: 'はい、よろしくお願[ねが]いします。',
            guestReplyId: 'Baik, terima kasih banyak.',
          },
          {
            id: 'c1-sop-context',
            textJa:
              'いらっしゃいませ。本日[ほんじつ]はチェックアウトのお手続[てつづき]きでございますね。',
            textId:
              'Selamat datang. Untuk pihak {guest_honorific} {guest_name}, reservasinya sudah benar ya?',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -10,
            reactionExpression: 'confused',
            guestReplyJa: 'いいえ、チェックインで予約[よやく]を入[い]れてきたのですが…',
            guestReplyId: 'Bukan, saya baru datang untuk check-in reservasi saya...',
            mistakeExplanationId:
              '[Salah Konteks] Tamu datang untuk check-in, bukan check-out. Cek status tamu di PMS sebelum menyapa.',
            recommendedJa:
              'いらっしゃいませ、{guest_name}様[さま]。ただいまご予約[よやく]をお調[しら]べいたします。',
            recommendedId:
              'Selamat datang, {guest_honorific} {guest_name}. Izinkan saya memeriksa reservasi Anda.',
          },
          {
            id: 'c1-sonkeigo-mix',
            textJa:
              'お客様[きゃくさま]が先[さき]ほど申[もう]しましたお名前[なまえ]で、ただいまお調[しら]べいたします。',
            textId:
              'Saya akan mencari menggunakan nama yang tadi tamu katakan (bentuk merendah).',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'えっ？名前[なまえ]はエミリー・カーターです。',
            guestReplyId: 'Eh? Nama saya {guest_name}.',
            mistakeExplanationId:
              '[Salah Sonkeigo vs Kenjougo] "申しました" adalah Kenjougo yang hanya dipakai untuk diri sendiri/staf, bukan tamu. Gunakan "おっしゃいました".',
            recommendedJa:
              'いらっしゃいませ、{guest_name}様[さま]。ただいまご予約[よやく]をお調[しら]べいたします。',
            recommendedId:
              'Dengan {guest_honorific} {guest_name} ya. Saya akan segera memeriksa reservasi Anda.',
          },
        ],
      },
      {
        id: 'step-open-2',
        waitFor: 'dialogue',
        stepRole: 'opening',
        guestLineJa: '本人確認[ほんにんかくにん]の書類[しょるい]をお出[だ]ししましょうか？',
        guestLineId: 'Apakah saya perlu menunjukkan dokumen identitas?',
        expression: 'neutral',
        choices: [
          {
            id: 'c1b-keigo',
            textJa:
              '恐[おそ]れ入[い]りますが、パスポートをご提示[ていじ]いただけますでしょうか。',
            textId:
              'Mohon izin, bolehkah Anda menunjukkan paspor Anda?',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa: 'はい、こちらがパスポートです。',
            guestReplyId: 'Ya, ini paspor saya.',
          },
          {
            id: 'c1b-time-baito',
            textJa:
              'パスポートをお預[あず]かりしましたでしょうか。',
            textId:
              'Bolehkah saya meminjam bagian paspornya tadi?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'いえ、まだ出[だ]していません。こちらがパスポートです。',
            guestReplyId: 'Belum, saya belum memberikannya. Ini paspor saya.',
            mistakeExplanationId:
              '[Salah Bentuk Waktu] Hindari kata lampau \'tadi\' saat baru meminta paspor tamu sekarang.',
            recommendedJa:
              '恐[おそ]れ入[い]りますが、パスポートをご提示[ていじ]いただけますでしょうか。',
            recommendedId: 'Mohon maaf, bolehkah saya melihat paspor Anda untuk verifikasi?',
          },
          {
            id: 'c1b-sonkeigo-mix',
            textJa:
              'ただいま私[わたくし]がパスポートを拝見[はいけん]なされますので、お渡[わた]しください。',
            textId:
              'Sekarang saya sendiri akan melihat (bentuk hormat untuk diri sendiri) paspor Anda.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'えっ？とりあえずパスポートをどうぞ。',
            guestReplyId: 'Eh? Ini paspornya.',
            mistakeExplanationId:
              '[Salah Sonkeigo vs Kenjougo] "拝見" adalah Kenjougo yang tidak boleh digabung dengan "〜されます". Gunakan "拝見いたします".',
            recommendedJa:
              '恐[おそ]れ入[い]りますが、パスポートをご提示[ていじ]いただけますでしょうか。',
            recommendedId: 'Mohon izin, saya akan memeriksa paspor Anda.',
          },
        ],
      },
      {
        id: 'step-2',
        waitFor: 'pms',
        stepRole: 'pms',
        guestLineJa:
          '予約[よやく]サイトで事前決済[じぜんけっさい]を済[す]ませていますが、確認[かくにん]できましたか？',
        guestLineId:
          'Saya sudah membayar lunas lewat situs booking, apakah sudah terkonfirmasi?',
        expression: 'confused',
        handsOverDocument: true,
        requiredPmsActions: [
          'RESOLVE_DUPLICATE',
          'FLAG_ID_DISCREPANCY',
          'ASSIGN_ROOM',
        ],
        pmsPromptHintId:
          'Periksa PMS: (1) Batalkan duplikat booking OM-2089 di 予約一覧, (2) Laporkan salah eja nama (CATER vs CARTER) di 本人確認, (3) Berikan kamar Double Non-Smoking bersih di 客室管理.',
      },
      {
        id: 'step-3',
        waitFor: 'dialogue',
        stepRole: 'closing',
        guestWaitingCueOnly: true,
        guestLineJa: '（予約[よやく]データ修正[しゅうせい]の説明[せつめい]を待[ま]っている）',
        guestLineId:
          'Menunggu staf menjelaskan perbaikan data reservasi...',
        expression: 'neutral',
        choices: [
          {
            id: 'c3-keigo',
            textJa:
              'お名前[なまえ]の綴[つづ]りと重複予約[じゅうふくよやく]を修正[しゅうせい]いたしました。申[もう]し訳[わけ]ございません。',
            textId:
              'Kami telah memperbaiki ejaan nama dan membatalkan reservasi ganda Anda.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 3,
            reactionExpression: 'happy',
            guestReplyJa: 'よかったです。二重[にじゅう]に請求[せいきゅう]されませんか？',
            guestReplyId: 'Syukurlah. Jadi tidak ada penagihan ganda kan?',
          },
          {
            id: 'c3-sop-error',
            textJa:
              '予約[よやく]サイトのミスでございます。サイトへ直接[ちょくせつ]お問[と]い合[あ]わせください。',
            textId:
              'Itu kesalahan situs booking. Silakan hubungi situs tersebut langsung.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -12,
            reactionExpression: 'angry',
            guestReplyJa: 'えっ、ホテルで対応[たいおう]してもらえないんですか？困[こま]ります…。',
            guestReplyId: 'Hah, pihak hotel tidak mau membantu? Merepotkan sekali...',
            mistakeExplanationId:
              '[Pelanggaran SOP Omotenashi] Menyalahkan pihak OTA dan menolak membantu tamu yang berada di front desk melanggar prinsip Omotenashi.',
            recommendedJa:
              'お名前[なまえ]の綴[つづ]りと重複予約[じゅうふくよやく]を修正[しゅうせい]いたしました。申[もう]し訳[わけ]ございません。',
            recommendedId:
              'Mohon maaf telah membuat Anda khawatir. Sistem telah kami perbaiki.',
          },
          {
            id: 'c3-baito',
            textJa:
              'お待[ま]たせしてすみません。重複分[ちょうふくぶん]はキャンセルになりました。',
            textId:
              'Maaf menunggu. Bagian duplikatnya sudah jadi batal.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'ええと…二重[にじゅう]請求[せいきゅう]はありませんよね？',
            guestReplyId: 'Umm... tidak ada penagihan ganda kan?',
            mistakeExplanationId:
              '[Baito Keigo] "〜の方" dan "すみません" kurang formal untuk tamu hotel; gunakan "申し訳ございません" dan "キャンセルいたしました".',
            recommendedJa:
              'お名前[なまえ]の綴[つづ]りと重複予約[じゅうふくよやく]を修正[しゅうせい]いたしました。申[もう]し訳[わけ]ございません。',
            recommendedId:
              'Mohon maaf telah membuat Anda khawatir. Reservasi ganda telah kami perbaiki.',
          },
        ],
      },
      {
        id: 'step-close-2',
        waitFor: 'dialogue',
        stepRole: 'closing',
        guestLineJa: '二重請求[にじゅうせいきゅう]の心配[しんぱい]はありませんか？',
        guestLineId: 'Apakah tidak ada risiko tertagih dua kali?',
        expression: 'confused',
        choices: [
          {
            id: 'c3b-keigo',
            textJa:
              '二重請求[にじゅうせいきゅう]はございません。パスポートとルームキーをお返[かえ]しいたします。',
            textId:
              'Tidak ada penagihan ganda. Berikut paspor dan kunci kamar Anda.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa:
              'とても丁寧[ていねい]な説明[せつめい]で安心[あんしん]しました。ありがとうございます！',
            guestReplyId:
              'Penjelasannya sangat sopan dan melegakan. Terima kasih!',
          },
          {
            id: 'c3b-baito',
            textJa:
              '請求[せいきゅう]は二重[にじゅう]になりません。こちらパスポートと鍵[かぎ]です。',
            textId:
              'Bagian tagihannya tidak menjadi ganda. Ini paspor dan kuncinya.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'はあ…二重[にじゅう]に払[はら]わなくていいんですね？ありがとう。',
            guestReplyId: 'Baiklah... jadi tidak perlu bayar dua kali ya? Terima kasih.',
            mistakeExplanationId:
              '[Baito Keigo] "請求の方" dan "二重になりません" terkesan kasual; gunakan "二重請求はございません".',
            recommendedJa:
              '二重請求[にじゅうせいきゅう]はございません。パスポートとルームキーをお返[かえ]しいたします。',
            recommendedId:
              'Tidak ada penagihan ganda. Berikut paspor dan kunci kamar Anda.',
          },
          {
            id: 'c3b-direction',
            textJa:
              '二重請求[にじゅうせいきゅう]はございません。パスポートをお預[あず]かりいたします。',
            textId:
              'Tidak ada penagihan ganda. Saya terima/pinjam paspor Anda (arah terbalik).',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'え？パスポートは返[かえ]してくださいね…ありがとう。',
            guestReplyId: 'Lho? Bukannya paspor saya harus dikembalikan kepada saya?',
            mistakeExplanationId:
              '[Arah Terbalik] Gunakan ungkapan mengembalikan saat menyerahkan kembali paspor tamu.',
            recommendedJa:
              '二重請求[にじゅうせいきゅう]はございません。パスポートとルームキーをお返[かえ]しいたします。',
            recommendedId: 'Tidak ada penagihan ganda. Ini paspor dan kunci kamar Anda.',
          },
        ],
      },
    ],
    keyPhrases: [
      {
        phraseJa: '少々[しょうしょう]お待[ま]ちくださいませ',
        phraseId: 'Mohon tunggu sebentar (Sangat sopan)',
        contextId: 'Saat mengecek data di komputer PMS',
      },
      {
        phraseJa: 'ご心配[しんぱい]をおかけして申[もう]し訳[わけ]ございません',
        phraseId: 'Mohon maaf telah membuat Anda khawatir',
        contextId: 'Menjelaskan anomali reservasi dengan tenang',
      },
    ],
  },
  {
    id: 'scn-walkin-highfloor',
    titleJa: 'ウォークイン・高層階[こうそうかい]希望[きぼう]',
    titleId: 'Tamu Walk-in (Request Lantai Tinggi & Cash)',
    category: 'walkin',
    guestName: '{guest_name}',
    guestNameRuby: '{guest_name}',
    archetype: 'business_woman',
    preferredPayment: 'Cash',
    cashTendered: 20000,
    document: {
      docType: 'DriverLicense',
      holderName: '{guest_name}',
      holderNameRuby: '{guest_name}',
      documentNumber: 'JP-7710-3325',
      nationality: 'Japan',
      expiryDate: '2028-11-30',
      notes: 'Residen Osaka · Kunjungan mendadak',
    },
    initialReservations: [],
    pmsExpectations: {
      roomType: 'Single',
      smoking: '禁煙',
      highFloor: true,
      quiet: false,
      nights: 2,
      paymentRequired: true,
      totalBill: 19600,
    },
    steps: [
      {
        id: 'step-1',
        waitFor: 'dialogue',
        stepRole: 'opening',
        guestLineJa:
          'あの、予約[よやく]をしていないのですが、今夜[こんや]から2泊[はく]で高層階[こうそうかい]の禁煙[きんえん]シングルは空[あ]いていますか？',
        guestLineId:
          'Maaf, saya belum memesan. Apakah ada kamar Single Non-Smoking lantai tinggi untuk 2 malam mulai malam ini?',
        expression: 'neutral',
        handsOverDocument: true,
        choices: [
          {
            id: 'c1-keigo',
            textJa:
              'かしこまりました。ただいま高層階[こうそうかい]の空室状況[くうしつじょうきょう]を確認[かくにん]いたします。',
            textId:
              'Baik, dimengerti. Saya akan segera memeriksa ketersediaan kamar lantai tinggi.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa: 'お願[ねが]いします。新規[しんき]で登録[とうろく]できますか？',
            guestReplyId: 'Mohon bantuannya. Bisa didaftarkan baru sekarang?',
          },
          {
            id: 'c1-sop-error',
            textJa:
              '先[さき]に19,600円[えん]を頂戴[ちょうだい]できますか。部屋[へや]は後[あと]で確認[かくにん]します。',
            textId:
              'Bisa bayar ¥19,600 dulu? Kamarnya saya cek nanti.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -11,
            reactionExpression: 'confused',
            guestReplyJa:
              'えっ？まだ部屋[へや]の空[あ]きを確認[かくにん]していないのに払[はら]うのですか…？',
            guestReplyId:
              'Hah? Masa bayar dulu sebelum cek ketersediaan kamarnya...?',
            mistakeExplanationId:
              '[Pelanggaran SOP Walk-in] Jangan menagih pembayaran sebelum memeriksa ketersediaan kamar di PMS, membuat data Walk-in, dan memverifikasi identitas tamu!',
            recommendedJa:
              'かしこまりました。ただいま高層階[こうそうかい]の空室状況[くうしつじょうきょう]を確認[かくにん]いたします。',
            recommendedId:
              'Saya akan memeriksa ketersediaan kamar dan mendaftarkan reservasi baru Anda.',
          },
          {
            id: 'c1-baito',
            textJa:
              'はい、大丈夫[だいじょうぶ]です。高層階[こうそうかい]をお探[さが]しいたしますね。',
            textId:
              'Ya, tidak masalah. Saya carikan bagian lantai tingginya ya.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'えっと…空室[くうしつ]はありましたか？',
            guestReplyId: 'Umm... apakah kamarnya tersedia?',
            mistakeExplanationId:
              '[Baito Keigo] "大丈夫です" dan "〜の方 (no hou)" tidak disarankan untuk respons formal. Gunakan "かしこまりました".',
            recommendedJa:
              'かしこまりました。ただいま高層階[こうそうかい]の空室状況[くうしつじょうきょう]を確認[かくにん]いたします。',
            recommendedId:
              'Baik, dimengerti. Saya akan segera memeriksa ketersediaan kamar.',
          },
        ],
      },
      {
        id: 'step-open-2',
        waitFor: 'dialogue',
        stepRole: 'opening',
        guestLineJa: '本人確認[ほんにんかくにん]の書類[しょるい]をお出[だ]ししましょうか？',
        guestLineId: 'Perlu saya tunjukkan kartu identitas saya?',
        expression: 'neutral',
        choices: [
          {
            id: 'c1b-keigo',
            textJa:
              '新規登録[しんきとうろく]のため、ご本人[ほんにん]確認書類[かくにんしょるい]をお預[あず]かりできますでしょうか。',
            textId:
              'Untuk pendaftaran baru, bolehkah saya meminjam kartu identitas Anda?',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa: 'はい、こちらが免許証[めんきょしょう]です。よろしくお願[ねが]いします。',
            guestReplyId: 'Ya, ini SIM saya. Mohon bantuannya.',
          },
          {
            id: 'c1b-sop-context',
            textJa:
              '常連様[じょうれんさま]ですので、確認[かくにん]はチェックアウト時[じ]で結構[けっこう]です。',
            textId: 'Karena mau didaftarkan, boleh lihat bagian SIM-nya?',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -10,
            reactionExpression: 'confused',
            guestReplyJa: 'えっ、今[いま]の登録[とうろく]に身分証[みぶんしょう]はいらないのですか？こちらです。',
            guestReplyId: 'Lho, tidak perlu identitas saat pendaftaran sekarang? Ini kartu saya.',
            mistakeExplanationId:
              '[Pelanggaran SOP Identitas] Verifikasi identitas wajib dilakukan saat pendaftaran awal, bukan ditunda saat check-out.',
            recommendedJa:
              '新規登録[しんきとうろく]のため、ご本人[ほんにん]確認書類[かくにんしょるい]をお預[あず]かりできますでしょうか。',
            recommendedId: 'Bolehkah saya meminjam kartu identitas Anda untuk pendaftaran tamu baru?',
          },
          {
            id: 'c1b-sonkeigo-mix',
            textJa:
              '新規登録[しんきとうろく]のため、私[わたくし]が免許証[めんきょしょう]を拝見[はいけん]されます。',
            textId:
              'Untuk pendaftaran, saya sendiri akan melihat (bentuk hormat) SIM Anda.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'えっ？とりあえずこちらをどうぞ。',
            guestReplyId: 'Eh? Ini SIM saya.',
            mistakeExplanationId:
              '[Salah Sonkeigo vs Kenjougo] "拝見" tidak bisa digabung dengan "〜されます". Gunakan "拝見いたします".',
            recommendedJa:
              '新規登録[しんきとうろく]のため、ご本人[ほんにん]確認書類[かくにんしょるい]をお預[あず]かりできますでしょうか。',
            recommendedId: 'Mohon izin, saya akan memeriksa SIM Anda.',
          },
        ],
      },
      {
        id: 'step-calc',
        waitFor: 'dialogue',
        stepRole: 'calculation',
        guestLineJa:
          '高層階[こうそうかい]の禁煙[きんえん]シングルは空[あ]いていますか？2泊[はく]の料金[りょうきん]はおいくらでしょうか。',
        guestLineId:
          'Apakah kamar Single Non-Smoking lantai tinggi tersedia? Berapa total biaya untuk 2 malam?',
        expression: 'neutral',
        handsOverDocument: true,
        choices: [
          {
            id: 'c2-calc-keigo',
            textJa:
              '高層階[こうそうかい]の禁煙[きんえん]シングルは2泊[はく]で合計[ごうけい]19,600円[えん]でございます。',
            textId:
              'High-floor Non-Smoking Single tersedia, total 2 malam ¥19,600.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa: '承知[しょうち]しました。19,600円[えん]ですね。',
            guestReplyId: 'Baik, setuju. Jadi ¥19,600 ya.',
          },
          {
            id: 'c2-calc-math',
            textJa:
              '1泊[ぱく]9,800円[えん]ですので、2泊[はく]で合計[ごうけい]18,600円[えん]でございます。',
            textId:
              'Tarif per malam ¥9,800, jadi total 2 malam ¥18,600.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -10,
            reactionExpression: 'confused',
            guestReplyJa:
              'あの…9,800円[えん]の2泊[はく]でしたら19,600円[えん]ではありませんか？',
            guestReplyId:
              'Anu... kalau ¥9,800 dikali 2 malam bukannya ¥19,600 ya?',
            mistakeExplanationId:
              '[Salah Hitung Tagihan] 2 malam × ¥9,800 = ¥19,600, bukan ¥18,600! Pastikan hitungan akurat sebelum mengonfirmasi ke tamu.',
            recommendedJa:
              '高層階[こうそうかい]の禁煙[きんえん]シングルは2泊[はく]で合計[ごうけい]19,600円[えん]でございます。',
            recommendedId:
              'Tarifnya ¥9,800 per malam, jadi total 2 malam adalah ¥19,600.',
          },
          {
            id: 'c2-calc-baito',
            textJa:
              '高層階[こうそうかい]は2泊[はく]で19,600円[えん]になりますが、お決[き]まりでしょうか。',
            textId:
              'Bagian lantai tingginya jadi ¥19,600 untuk 2 malam, oke ya?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'はい、それで結構[けっこう]です。',
            guestReplyId: 'Ya, tidak masalah.',
            mistakeExplanationId:
              '[Baito Keigo] "〜の方" dan "〜になります" tidak cocok untuk penawaran harga di hotel resmi.',
            recommendedJa:
              '高層階[こうそうかい]の禁煙[きんえん]シングルは2泊[はく]で合計[ごうけい]19,600円[えん]でございます。',
            recommendedId:
              'Total untuk 2 malam adalah ¥19,600. Apakah Anda berkenan?',
          },
        ],
      },
      {
        id: 'step-calc-2',
        waitFor: 'dialogue',
        stepRole: 'calculation',
        guestLineJa: 'この金額[きんがく]で手続[てつづき]きをお願[ねが]いできますか？',
        guestLineId: 'Bisakah saya lanjutkan dengan tarif tersebut?',
        expression: 'neutral',
        choices: [
          {
            id: 'c2b-keigo',
            textJa: 'お支払[しはら]い方法[ほうほう]はいかがいたしましょうか。',
            textId: 'Bagaimana metode pembayaran yang Anda inginkan?',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa: '現金[げんきん]20,000円[えん]でお願[ねが]いできますか？',
            guestReplyId: 'Boleh saya bayar tunai dengan uang ¥20,000?',
          },
          {
            id: 'c2b-sop',
            textJa: '当館[とうかん]はカード決済[けっさい]のみとなっております。',
            textId: 'Hotel kami hanya menerima pembayaran kartu saja.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -10,
            reactionExpression: 'confused',
            guestReplyJa:
              'えっ、現金[げんきん]も使[つか]えますよね？20,000円[えん]で払[はら]います。',
            guestReplyId: 'Eh, uang tunai juga bisa kan? Saya bayar ¥20,000.',
            mistakeExplanationId:
              '[Pelanggaran SOP Kasir] Hotel menerima pembayaran Tunai maupun Kartu. Jangan menolak pembayaran tunai tamu.',
            recommendedJa: 'お支払[しはら]い方法[ほうほう]はいかがいたしましょうか。',
            recommendedId: 'Bagaimana metode pembayaran yang Anda inginkan?',
          },
          {
            id: 'c2b-time-baito',
            textJa: 'お支払[しはら]いは現金[げんきん]でよろしかったでしょうか。',
            textId: 'Apakah bayarnya pakai bagian uang tunai tadi?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'はい、現金[げんきん]2万円[まんえん]で払[はら]います。',
            guestReplyId: 'Ya, saya akan membayar ¥20,000 tunai.',
            mistakeExplanationId:
              '[Salah Bentuk Waktu] Hindari bentuk lampau \'tadi\' saat mengonfirmasi pembayaran yang sedang berlangsung.',
            recommendedJa: 'お支払[しはら]い方法[ほうほう]はいかがいたしましょうか。',
            recommendedId: 'Bagaimana metode pembayaran yang Anda inginkan?',
          },
        ],
      },
      {
        id: 'step-2',
        waitFor: 'pms',
        stepRole: 'pms',
        guestLineJa:
          'では、こちらの現金[げんきん]20,000円[えん]でお願[ねが]いします。お釣[つ]りをいただけますか？',
        guestLineId:
          'Kalau begitu, ini uang tunai ¥20,000. Mohon diproses dan kembaliannya ya.',
        expression: 'neutral',
        handsOverDocument: true,
        requiredPmsActions: [
          'CREATE_WALKIN',
          'VERIFY_ID',
          'ASSIGN_ROOM',
          'PROCESS_PAYMENT',
          'ISSUE_RECEIPT',
        ],
        pmsPromptHintId:
          'Di PMS: (1) Buat Walk-in (予約一覧: Single, 禁煙, 2泊, High Floor), (2) Verifikasi SIM (本人確認), (3) Pilih kamar bersih Lantai 5/6 Single 禁煙 (客室管理), (4) Proses Tunai ¥20,000 dengan kembalian tepat ¥400 & cetak struk (会計・精算).',
      },
      {
        id: 'step-3',
        waitFor: 'dialogue',
        stepRole: 'closing',
        guestWaitingCueOnly: true,
        guestLineJa:
          '（お釣[つ]りと領収書[りょうしゅうしょ]・ルームキーのお渡[わた]しを待[ま]っている）',
        guestLineId:
          'Menunggu staf menyerahkan uang kembalian, struk pembayaran, dan kunci kamar...',
        expression: 'neutral',
        choices: [
          {
            id: 'c3-keigo',
            textJa:
              '400円[えん]のお釣[つ]りと領収書[りょうしゅうしょ]、ルームキーをお渡[わた]しいたします。',
            textId:
              'Berikut kembalian ¥400, struk, dan kunci kamar Anda.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa:
              '急[きゅう]な出張[しゅっちょう]で助[たす]かりました。ありがとうございます！',
            guestReplyId:
              'Sangat terbantu untuk perjalanan dinas mendadak ini. Terima kasih!',
          },
          {
            id: 'c3-baito',
            textJa:
              '2万円[まんえん]からお預[あず]かりします。400円[えん]のお釣[つ]りになります。',
            textId:
              'Saya terima dari ¥20,000. Ini menjadi kembalian ¥400.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa:
              'はあ、お釣[つ]り400円[えん]ですね。どうもありがとう。',
            guestReplyId: 'Baik, kembaliannya ¥400 ya. Terima kasih.',
            mistakeExplanationId:
              '[Baito Keigo] "〜からお預かりします" dan "〜になります" adalah Baito Keigo kasir minimarket. Gunakan "2万円をお預かりいたします" dan "お渡しいたします".',
            recommendedJa:
              '400円[えん]のお釣[つ]りと領収書[りょうしゅうしょ]、ルームキーをお渡[わた]しいたします。',
            recommendedId:
              'Berikut uang kembalian ¥400, struk, dan kunci kamar Anda.',
          },
          {
            id: 'c3-direction',
            textJa:
              '400円[えん]のお釣[つ]りと領収書[りょうしゅうしょ]をお受[う]け取[と]りいたします。',
            textId:
              'Saya menerima kembalian ¥400 dan struk (tertukar arah pemberi/penerima).',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa:
              'えっ？お釣[つ]りは私[わたし]にくださるんですよね…？',
            guestReplyId:
              'Lho? Bukannya kembaliannya diserahkan kepada saya?',
            mistakeExplanationId:
              '[Arah Terbalik] Uang kembalian dan struk diserahkan kepada tamu, bukan diterima oleh staf.',
            recommendedJa:
              '400円[えん]のお釣[つ]りと領収書[りょうしゅうしょ]、ルームキーをお渡[わた]しいたします。',
            recommendedId:
              'Ini kembalian ¥400, struk pembayaran, dan kunci kamar Anda.',
          },
        ],
      },
    ],
    keyPhrases: [
      {
        phraseJa: '空室状況[くうしつじょうきょう]を確認[かくにん]いたします',
        phraseId: 'Saya akan memeriksa ketersediaan kamar',
        contextId: 'Menyambut tamu walk-in tanpa reservasi',
      },
      {
        phraseJa:
          'お釣[つ]りの400円[えん]と領収書[りょうしゅうしょ]をお渡[わた]しいたします',
        phraseId: 'Berikut saya serahkan kembalian ¥400 dan struknya',
        contextId: 'Penyelesaian pembayaran tunai di kasir tanpa Baito Keigo',
      },
    ],
  },
  {
    id: 'scn-forgot-id',
    titleJa: '身分証[みぶんしょう]忘[わす]れ対応[たいおう]',
    titleId: 'Tamu Lupa Membawa Identitas / Paspor',
    category: 'forgot_id',
    guestName: '{guest_name}',
    guestNameRuby: '{guest_name}',
    archetype: 'elderly_traveler',
    preferredPayment: 'Card',
    document: {
      docType: 'None',
      holderName: '{guest_name}',
      holderNameRuby: '{guest_name}',
      documentNumber: 'TIDAK ADA',
      nationality: 'Japan',
      expiryDate: '-',
      missingReasonId:
        'Tamu lupa membawa KTP/SIM/Paspor di rumah. Sesuai SOP hotel Jepang, wajib laporkan ketiadaan ID (NO_ID) & lakukan verifikasi data reservasi/kontak.',
    },
    initialReservations: [
      {
        id: 'res-sato',
        bookingCode: 'OM-3105',
        guestName: '{guest_name}',
        guestNameRuby: '{guest_name}',
        roomType: 'Single',
        smoking: '禁煙',
        nights: 1,
        highFloorRequested: false,
        quietRequested: true,
        checkInStatus: 'Pending',
        prepaid: true,
        extras: [],
        note: '静かな部屋希望 (Minta kamar tenang) · Pre-paid',
      },
    ],
    activeReservationId: 'res-sato',
    pmsExpectations: {
      roomType: 'Single',
      smoking: '禁煙',
      highFloor: false,
      quiet: true,
      nights: 1,
      expectedDiscrepancy: 'NO_ID',
      paymentRequired: false,
      totalBill: 0,
    },
    steps: [
      {
        id: 'step-1',
        waitFor: 'dialogue',
        stepRole: 'opening',
        guestLineJa:
          'あのう、{guest_name}と申[もう]します。予約[よやく]しているのですが、うっかり身分証明書[みぶんしょうめいしょ]を家[いえ]に忘[わす]れてしまいまして…。',
        guestLineId:
          'Permisi, nama saya {guest_name}. Saya sudah punya reservasi, tapi saya lupa membawa kartu identitas dari rumah...',
        expression: 'confused',
        handsOverDocument: true,
        choices: [
          {
            id: 'c1-keigo',
            textJa:
              '{guest_name}様[さま]、ご足労[そくろう]をおかけいたしました。記録[きろく]の上[うえ]、代替確認[だいたいかくにん]をいたします。',
            textId:
              '{guest_honorific} {guest_name}, terima kasih sudah datang. Setelah mencatat di sistem, saya akan lakukan verifikasi alternatif.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa: 'ああ、助[たす]かります！何[なに]をお伝[つた]えすればいいですか？',
            guestReplyId: 'Oh, syukurlah! Apa yang perlu saya beri tahukan?',
          },
          {
            id: 'c1-sop-error',
            textJa:
              '国内[こくない]のお客様[きゃくさま]ですので確認[かくにん]は不要[ふよう]です。鍵[かぎ]をお渡[わた]しします。',
            textId:
              'Karena tamu domestik, tidak perlu verifikasi. Ini kunci Anda.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -12,
            reactionExpression: 'confused',
            guestReplyJa:
              'えっ、確認[かくにん]なしでいいんですか？念[ねん]のため連絡先[れんらくさき]をお伝[つた]えしますね。',
            guestReplyId:
              'Eh, tidak perlu verifikasi nih? Untuk jaga-jaga saya sebutkan kontak saya ya.',
            mistakeExplanationId:
              '[Pelanggaran SOP Keamanan] Meski tamu domestik Jepang, saat tamu lupa ID wajib mencatat ketiadaan ID di PMS (NO_ID) dan memverifikasi telepon serta alamat.',
            recommendedJa:
              '{guest_name}様[さま]、ご足労[そくろう]をおかけいたしました。記録[きろく]の上[うえ]、代替確認[だいたいかくにん]をいたします。',
            recommendedId:
              'Setelah mencatat di sistem, saya perlu menanyakan telepon dan alamat Anda.',
          },
          {
            id: 'c1-sonkeigo-mix',
            textJa:
              '{guest_name}様[さま]、恐縮[きょうしゅく]ですが私[わたくし]が代替確認[だいたいかくにん]をなさいます。',
            textId:
              '{guest_honorific} {guest_name}, mohon maaf, saya sendiri melakukan (bentuk Sonkeigo) verifikasi alternatif.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'あの…何[なに]をお伝[つた]えすればよろしいでしょうか。',
            guestReplyId: 'Anu... apa yang perlu saya sampaikan ya?',
            mistakeExplanationId:
              '[Salah Sonkeigo vs Kenjougo] "なさいます" hanya untuk tamu, bukan staf ("私が"). Gunakan "確認いたします".',
            recommendedJa:
              '{guest_name}様[さま]、ご足労[そくろう]をおかけいたしました。記録[きろく]の上[うえ]、代替確認[だいたいかくにん]をいたします。',
            recommendedId:
              'Setelah mencatat di sistem, saya akan lakukan verifikasi alternatif.',
          },
        ],
      },
      {
        id: 'step-open-2',
        waitFor: 'dialogue',
        stepRole: 'opening',
        guestLineJa: '確認[かくにん]のために何[なに]をお伝[つた]えすればよいでしょうか？',
        guestLineId: 'Apa yang perlu saya sebutkan untuk verifikasi alternatif?',
        expression: 'neutral',
        choices: [
          {
            id: 'c1b-keigo',
            textJa:
              '恐[おそ]れ入[い]りますが、お電話[でんわ]番号[ばんごう]とご住所[じゅうしょ]をお伺[うかが]いできますでしょうか。',
            textId:
              'Mohon maaf, bolehkah saya menanyakan nomor telepon dan alamat Anda?',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa:
              '東京[とうきょう]の03-5555-0192です。静[しず]かな禁煙[きんえん]ルームをお願[ねが]いできますか。',
            guestReplyId:
              'Nomor saya 03-5555-0192 di Tokyo. Boleh saya minta kamar Non-Smoking yang tenang?',
          },
          {
            id: 'c1b-sonkeigo-mix',
            textJa:
              'お電話[でんわ]番号[ばんごう]を私[わたくし]がご記入[きにゅう]なさいますのでお知[し]らせください。',
            textId:
              'Saya sendiri akan menuliskan (memakai Sonkeigo untuk diri sendiri) telepon Anda.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'あの…03-5555-0192ですが、大丈夫[だいじょうぶ]でしょうか。',
            guestReplyId: 'Anu... nomornya 03-5555-0192, apakah tidak apa-apa?',
            mistakeExplanationId:
              '[Salah Sonkeigo vs Kenjougo] "ご記入なさいます" tidak boleh dipakai untuk diri sendiri ("私が"). Gunakan "記録いたします" atau "お伺いいたします".',
            recommendedJa:
              '恐[おそ]れ入[い]りますが、お電話[でんわ]番号[ばんごう]とご住所[じゅうしょ]をお伺[うかが]いできますでしょうか。',
            recommendedId: 'Bolehkah saya menanyakan nomor telepon dan alamat Anda?',
          },
          {
            id: 'c1b-sop-context',
            textJa:
              'お名前[なまえ]だけで結構[けっこう]ですので、連絡先[れんらくさき]は不要[ふよう]です。',
            textId:
              'Bolehkah saya tanya bagian nomor telepon dan alamatnya tadi?',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -10,
            reactionExpression: 'confused',
            guestReplyJa: 'あ、はい…番号[ばんごう]は03-5555-0192ですが、控[ひか]えなくていいですか？',
            guestReplyId: 'Oh... nomor saya 03-5555-0192, tidak perlu dicatat?',
            mistakeExplanationId:
              '[Pelanggaran SOP] Verifikasi alternatif wajib mencatat nomor telepon dan alamat tempat tinggal tamu.',
            recommendedJa:
              '恐[おそ]れ入[い]りますが、お電話[でんわ]番号[ばんごう]とご住所[じゅうしょ]をお伺[うかが]いできますでしょうか。',
            recommendedId: 'Mohon maaf, bolehkah saya menanyakan nomor telepon dan alamat Anda?',
          },
        ],
      },
      {
        id: 'step-2',
        waitFor: 'pms',
        stepRole: 'pms',
        guestLineJa:
          '予約[よやく]の支払[しはら]いは事前[じぜん]に済[す]んでいます。静[しず]かなお部屋[へや]をお願[ねが]いいたします。',
        guestLineId:
          'Pembayarannya sudah lunas di muka. Mohon carikan kamar yang tenang ya.',
        expression: 'neutral',
        handsOverDocument: true,
        requiredPmsActions: ['FLAG_ID_DISCREPANCY', 'ASSIGN_ROOM'],
        pmsPromptHintId:
          'Di PMS: (1) Laporkan "Tidak Ada ID / NO_ID" di tab 本人確認 sebagai catatan SOP, (2) Pilih kamar Single Non-Smoking yang tenang (静かな部屋) di 客室管理.',
      },
      {
        id: 'step-3',
        waitFor: 'dialogue',
        stepRole: 'closing',
        guestWaitingCueOnly: true,
        guestLineJa: '（確認[かくにん]の完了[かんりょう]と静[しず]かな部屋[へや]の案内[あんない]を待[ま]っている）',
        guestLineId:
          'Menunggu staf menyelesaikan verifikasi alternatif dan menyiapkan kamar tenang...',
        expression: 'neutral',
        choices: [
          {
            id: 'c3-keigo',
            textJa:
              'ご本人[ほんにん]確認[かくにん]が完了[かんりょう]いたしました。静[しず]かなお部屋[へや]をご用意[ようい]いたしました。',
            textId:
              'Verifikasi identitas selesai. Kami telah menyiapkan kamar yang tenang.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa: 'まあ、それは安心[あんしん]しました！',
            guestReplyId: 'Wah, itu melegakan sekali!',
          },
          {
            id: 'c3-sop-context',
            textJa:
              '確認[かくにん]は完了[かんりょう]しておりますが、お支払[しはら]いはまだお済[す]みでございません。',
            textId:
              'Bagian konfirmasinya aman kok. Ini menjadi kamar yang tenang.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -10,
            reactionExpression: 'confused',
            guestReplyJa: 'えっ、予約[よやく]サイトで事前決済[じぜんけっさい]したはずなのですが…',
            guestReplyId: 'Lho, saya seharusnya sudah bayar lunas lewat situs pemesanan...',
            mistakeExplanationId:
              '[Salah Cek Status] Periksa status pembayaran di PMS sebelum menyampaikan bahwa tagihan belum lunas.',
            recommendedJa:
              'ご本人[ほんにん]確認[かくにん]が完了[かんりょう]いたしました。静[しず]かなお部屋[へや]をご用意[ようい]いたしました。',
            recommendedId: 'Verifikasi alternatif selesai. Pembayaran sudah lunas dan kamar tenang Anda sudah siap.',
          },
          {
            id: 'c3-sonkeigo-mix',
            textJa:
              '私[わたくし]が静[しず]かなお部屋[へや]をご案内[あんない]なされますので、お休[やす]みください。',
            textId:
              'Saya sendiri akan membimbing (bentuk hormat) ke kamar tenang, silakan istirahat.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'えっ…鍵[かぎ]をいただいてもよろしいですか？',
            guestReplyId: 'Eh... boleh saya terima kuncinya?',
            mistakeExplanationId:
              '[Salah Sonkeigo vs Kenjougo] "ご案内されます" adalah bentuk hormat untuk tindakan orang lain, bukan staf sendiri. Gunakan "ご案内いたします".',
            recommendedJa:
              'ご本人[ほんにん]確認[かくにん]が完了[かんりょう]いたしました。静[しず]かなお部屋[へや]をご用意[ようい]いたしました。',
            recommendedId: 'Kami telah menyiapkan kamar yang tenang.',
          },
        ],
      },
      {
        id: 'step-close-2',
        waitFor: 'dialogue',
        stepRole: 'closing',
        guestLineJa: 'ルームキーをお受[う]け取[と]りしてもよろしいですか？',
        guestLineId: 'Boleh saya terima kunci kamarnya sekarang?',
        expression: 'neutral',
        choices: [
          {
            id: 'c3b-keigo',
            textJa:
              'ルームキーをお渡[わた]しいたします。どうぞごゆっくりお休[やす]みくださいませ。',
            textId:
              'Ini kunci kamar Anda. Silakan beristirahat dengan nyaman.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa:
              '丁寧[ていねい]にご対応[たいおう]いただき、本当[ほんとう]にありがとうございました！',
            guestReplyId:
              'Terima kasih banyak sudah melayani dengan sangat ramah!',
          },
          {
            id: 'c3b-baito',
            textJa: 'こちらカギになります。ごゆっくりどうぞ。',
            textId: 'Ini menjadi bagian kuncinya. Silakan santai.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'はあ…鍵[かぎ]をいただきました。ありがとう。',
            guestReplyId: 'Ya... kuncinya saya terima. Terima kasih.',
            mistakeExplanationId:
              '[Baito Keigo] "カギの方になります" terlalu kasual; gunakan "ルームキーをお渡しいたします".',
            recommendedJa: 'ルームキーをお渡[わた]しいたします。どうぞごゆっくりお休[やす]みくださいませ。',
            recommendedId: 'Ini kunci kamar Anda. Silakan beristirahat dengan nyaman.',
          },
          {
            id: 'c3b-direction',
            textJa: 'お部屋[へや]のキーをお預[あず]かりいたします。お休[やす]みくださいませ。',
            textId: 'Saya menerima kunci kamar Anda (arah terbalik). Silakan istirahat.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'えっ…鍵[かぎ]は私[わたし]が持[も]つんですよね？ありがとう。',
            guestReplyId: 'Eh... bukannya saya yang memegang kunci kamarnya?',
            mistakeExplanationId:
              '[Arah Terbalik] Gunakan ungkapan menyerahkan kunci saat check-in, bukan menerima.',
            recommendedJa: 'ルームキーをお渡[わた]しいたします。どうぞごゆっくりお休[やす]みくださいませ。',
            recommendedId: 'Ini kunci kamar Anda. Selamat beristirahat dengan tenang.',
          },
        ],
      },
    ],
    keyPhrases: [
      {
        phraseJa:
          'お電話番号[でんわばんごう]とご住所[じゅうしょ]をお伺[うかが]いしてもよろしいでしょうか',
        phraseId: 'Bolehkah saya menanyakan nomor telepon dan alamat Anda?',
        contextId: 'SOP verifikasi alternatif jika tamu lupa ID',
      },
      {
        phraseJa: 'いえ、とんでもございません',
        phraseId: 'Tidak masalah sama sekali / Sama-sama (Sangat sopan)',
        contextId: 'Merespons ucapan terima kasih tamu',
      },
    ],
  },
  {
    id: 'scn-complaint-ac',
    titleJa: 'クレーム対応[たいおう]・空調故障[くうちょうこしょう]',
    titleId: 'Penanganan Komplain (AC Kamar Rusak)',
    category: 'complaint',
    guestName: '{guest_name}',
    guestNameRuby: '{guest_name}',
    archetype: 'salaryman',
    preferredPayment: 'Card',
    document: {
      docType: 'ReservationSlip',
      holderName: '{guest_name}',
      holderNameRuby: '{guest_name}',
      documentNumber: 'ROOM-401',
      nationality: 'Japan',
      expiryDate: '-',
      notes: 'Tamu Menginap Kamar 401 (Single 禁煙) · Komplain AC rusak',
    },
    initialReservations: [
      {
        id: 'res-suzuki',
        bookingCode: 'OM-4001',
        guestName: '{guest_name}',
        guestNameRuby: '{guest_name}',
        roomType: 'Single',
        smoking: '禁煙',
        nights: 2,
        highFloorRequested: false,
        quietRequested: false,
        checkInStatus: 'CheckedIn',
        assignedRoom: '401',
        prepaid: true,
        extras: [],
        note: 'Sedang menginap di Kamar 401 (Single Non-Smoking)',
      },
    ],
    activeReservationId: 'res-suzuki',
    occupiedRoomSetup: {
      roomNumber: '401',
      occupantName: '{guest_name}',
      type: 'Single',
      smoking: '禁煙',
    },
    pmsExpectations: {
      roomType: 'Single',
      smoking: '禁煙',
      highFloor: false,
      quiet: false,
      nights: 2,
      oldBrokenRoom: '401',
      paymentRequired: false,
      totalBill: 0,
    },
    steps: [
      {
        id: 'step-1',
        waitFor: 'dialogue',
        stepRole: 'opening',
        guestLineJa:
          'ちょっとすみません！401号室[ごうしつ]の{guest_name}ですが、部屋[へや]のエアコンが全然効[ぜんぜんき]かなくて暑[あつ]いんです。別[べつ]の禁煙[きんえん]シングルに替[か]えてもらえますか？',
        guestLineId:
          'Permisi! Saya {guest_name} dari kamar 401. AC di kamar sama sekali tidak berfungsi dan panas sekali. Bisakah saya pindah ke kamar Single Non-Smoking lain?',
        expression: 'angry',
        choices: [
          {
            id: 'c1-keigo',
            textJa:
              '大変[たいへん]申[もう]し訳[わけ]ございません、{guest_name}様[さま]。ご不便[ふべん]をおかけいたしました。',
            textId:
              'Kami mohon maaf sebesar-besarnya, {guest_honorific} {guest_name}, atas ketidaknyamanan ini.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 3,
            reactionExpression: 'neutral',
            guestReplyJa: 'そうですか…それで、部屋[へや]は替[か]えられますか？',
            guestReplyId: 'Begitu ya... lalu apakah kamarnya bisa dipindah?',
          },
          {
            id: 'c1-sop-skip-apology',
            textJa:
              'かしこまりました。別[べつ]の禁煙[きんえん]シングルをご案内[あんない]いたします。',
            textId:
              'Baik, dimengerti. Saya arahkan ke kamar Single Non-Smoking lain.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -11,
            reactionExpression: 'angry',
            guestReplyJa: 'ちょっと、謝罪[しゃざい]もないんですか…早くお願[ねが]いします。',
            guestReplyId: 'Sebentar, masa tidak ada permintaan maaf... Tolong cepat ya.',
            mistakeExplanationId:
              '[Pelanggaran SOP Komplain] Meskipun bahasanya sopan, langsung memproses tanpa meminta maaf terlebih dahulu membuat tamu yang marah merasa diabaikan!',
            recommendedJa:
              '大変[たいへん]申[もう]し訳[わけ]ございません、{guest_name}様[さま]。ご不便[ふべん]をおかけいたしました。',
            recommendedId:
              'Mohon maaf sebesar-besarnya atas ketidaknyamanan ini.',
          },
          {
            id: 'c1-sonkeigo-mix',
            textJa:
              '大変[たいへん]申[もう]し訳[わけ]ございません。私[わたくし]がお部屋[へや]をお決[き]めになります。',
            textId:
              'Mohon maaf sebesar-besarnya. Saya sendiri akan menentukan (bentuk Sonkeigo) kamar Anda.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'はい…それで、別[べつ]の部屋[へや]はありますか？',
            guestReplyId: 'Ya... lalu apakah ada kamar penggantinya?',
            mistakeExplanationId:
              '[Salah Sonkeigo vs Kenjougo] "お決めになる" adalah Sonkeigo yang hanya boleh untuk keputusan tamu, bukan tindakan staf ("私が"). Gunakan "ご用意いたします".',
            recommendedJa:
              '大変[たいへん]申[もう]し訳[わけ]ございません、{guest_name}様[さま]。ご不便[ふべん]をおかけいたしました。',
            recommendedId:
              'Kami mohon maaf sebesar-besarnya atas ketidaknyamanan ini.',
          },
        ],
      },
      {
        id: 'step-open-2',
        waitFor: 'dialogue',
        stepRole: 'opening',
        guestLineJa: '別[べつ]の禁煙[きんえん]シングルへすぐ移動[いどう]できますか？',
        guestLineId: 'Bisakah saya segera pindah ke Single Non-Smoking lain?',
        expression: 'angry',
        choices: [
          {
            id: 'c1b-keigo',
            textJa:
              'すぐにご同等[どうとう]の禁煙[きんえん]シングルへご移動[いどう]の手配[てはい]をいたします。',
            textId:
              'Saya akan segera mengatur perpindahan ke kamar Single Non-Smoking yang setara.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'neutral',
            guestReplyJa: 'では、早[はや]く新[あたら]しい部屋[へや]をお願[ねが]いします。',
            guestReplyId: 'Kalau begitu tolong segera siapkan kamar barunya.',
          },
          {
            id: 'c1b-sop-error',
            textJa:
              'それでは喫煙[きつえん]シングルのお部屋[へや]へご移動[いどう]をお願[ねが]いできますか。',
            textId:
              'Kalau begitu bersediakah Anda pindah ke kamar Single Smoking?',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -11,
            reactionExpression: 'angry',
            guestReplyJa: 'いえ、禁煙[きんえん]で予約[よやく]しています！禁煙[きんえん]をお願[ねが]いします。',
            guestReplyId: 'Tidak, saya pesan Non-Smoking! Tolong siapkan yang Non-Smoking.',
            mistakeExplanationId:
              '[Pelanggaran SOP Preferensi] Jangan memindahkan tamu Non-Smoking ke kamar Smoking tanpa persetujuan. Carikan kamar setara (Single Non-Smoking).',
            recommendedJa:
              'すぐにご同等[どうとう]の禁煙[きんえん]シングルへご移動[いどう]の手配[てはい]をいたします。',
            recommendedId:
              'Saya akan segera mengatur perpindahan ke Single Non-Smoking yang setara.',
          },
          {
            id: 'c1b-baito',
            textJa:
              '別[べつ]の禁煙[きんえん]へ部屋[へや]を替[か]えますので、少々[しょうしょう]お待[ま]ちください。',
            textId:
              'Saya ganti ke bagian Non-Smoking lain ya, tunggu sebentar.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'はい、早[はや]くお願[ねが]いしますね。',
            guestReplyId: 'Ya, tolong cepat sedikit ya.',
            mistakeExplanationId:
              '[Baito Keigo] "禁煙の方" dan "部屋を替えます" terdengar kurang sopan saat menangani komplain; gunakan "ご移動の手配をいたします".',
            recommendedJa:
              'すぐにご同等[どうとう]の禁煙[きんえん]シングルへご移動[いどう]の手配[てはい]をいたします。',
            recommendedId:
              'Saya akan segera mengatur perpindahan ke Single Non-Smoking yang setara.',
          },
        ],
      },
      {
        id: 'step-2',
        waitFor: 'pms',
        stepRole: 'pms',
        guestLineJa:
          '新[あたら]しい部屋[へや]の準備[じゅんび]と、401号室[ごうしつ]の点検手配[てんけんてはい]をお願[ねが]いしますね。',
        guestLineId:
          'Tolong siapkan kamar baru dan atur pengecekan perbaikan untuk kamar 401 ya.',
        expression: 'neutral',
        requiredPmsActions: ['CHANGE_ROOM', 'MARK_MAINTENANCE'],
        pmsPromptHintId:
          'Di PMS (客室管理): (1) Pindahkan tamu ke kamar Single Non-Smoking bersih lain (部屋移動), (2) Tandai Kamar 401 sebagai Rusak/Maintenance (故障) agar tidak dijual lagi!',
      },
      {
        id: 'step-3',
        waitFor: 'dialogue',
        stepRole: 'closing',
        guestWaitingCueOnly: true,
        guestLineJa: '（新[あたら]しいルームキーのお渡[わた]しを待[ま]っている）',
        guestLineId:
          'Menunggu staf menyerahkan kunci kamar baru dan permohonan maaf...',
        expression: 'neutral',
        choices: [
          {
            id: 'c3-keigo',
            textJa:
              '改[あらた]めまして誠[まこと]に申[もう]し訳[わけ]ございません。新[あたら]しいお部屋[へや]のキーをお渡[わた]しいたします。',
            textId:
              'Sekali lagi kami sungguh memohon maaf. Ini kunci kamar baru Anda.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 3,
            reactionExpression: 'happy',
            guestReplyJa: '受取[うけと]りました。401号室[ごうしつ]の点検[てんけん]も大丈夫[だいじょうぶ]ですか？',
            guestReplyId: 'Sudah saya terima. Bagaimana dengan pengecekan kamar 401?',
          },
          {
            id: 'c3-sop-context',
            textJa:
              'お待[ま]たせいたしました。チェックアウトのお手続[てつづき]きでございます。',
            textId: 'Maaf merepotkan. Ini menjadi kunci kamar baru.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -10,
            reactionExpression: 'confused',
            guestReplyJa: 'いえ、部屋移動[へやいどう]をお願いしたのですが…まだ泊[と]まりますよ。',
            guestReplyId: 'Bukan, saya minta pindah kamar... saya masih menginap di sini!',
            mistakeExplanationId:
              '[Salah Konteks] Sesuaikan ucapan dengan penyerahan kunci pindah kamar, bukan check-out.',
            recommendedJa:
              '改[あらた]めまして誠[まこと]に申[もう]し訳[わけ]ございません。新[あたら]しいお部屋[へや]のキーをお渡[わた]しいたします。',
            recommendedId:
              'Sekali lagi kami mohon maaf. Ini kunci kamar baru Anda.',
          },
          {
            id: 'c3-direction',
            textJa:
              'このたびは申[もう]し訳[わけ]ございません。新[あたら]しいキーをお預[あず]かりします。',
            textId:
              'Mohon maaf kali ini. Saya menerima kunci baru Anda (arah terbalik).',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'え？鍵[かぎ]は私[わたし]に渡[わた]すんですよね？401号室[ごうしつ]も確認[かくにん]してください。',
            guestReplyId: 'Lho? Kuncinya diberikan kepada saya kan? Tolong cek kamar 401 juga.',
            mistakeExplanationId:
              '[Arah Terbalik] Saat memberikan kunci baru, katakan menyerahkan kunci, bukan menerima.',
            recommendedJa: '改[あらた]めまして誠[まこと]に申[もう]し訳[わけ]ございません。新[あたら]しいお部屋[へや]のキーをお渡[わた]しいたします。',
            recommendedId: 'Sekali lagi kami mohon maaf. Ini kunci kamar baru Anda.',
          },
        ],
      },
      {
        id: 'step-close-2',
        waitFor: 'dialogue',
        stepRole: 'closing',
        guestLineJa: '401号室[ごうしつ]のエアコンはしっかり直[なお]しておいてくださいね。',
        guestLineId: 'Tolong pastikan AC kamar 401 diperbaiki dengan baik ya.',
        expression: 'neutral',
        choices: [
          {
            id: 'c3b-keigo',
            textJa:
              '401号室[ごうしつ]は早急[さっきゅう]に点検[てんけん]いたします。どうぞごゆっくりお寛[くつろ]ぎください。',
            textId:
              'Kamar 401 akan segera kami periksa. Silakan beristirahat dengan nyaman.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa: '迅速[じんそく]で丁寧[ていねい]な対応[たいおう]、ありがとう。',
            guestReplyId: 'Terima kasih atas penanganan yang cepat dan sangat sopan.',
          },
          {
            id: 'c3b-sonkeigo-mix',
            textJa:
              '私[わたくし]が401号室[ごうしつ]を点検[てんけん]されますので、ご安心[あんしん]ください。',
            textId:
              'Saya sendiri akan memeriksa (bentuk Sonkeigo) kamar 401, silakan tenang.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'えっ？とにかく部屋[へや]が涼[すず]しくなればいいですよ。',
            guestReplyId: 'Eh? Pokoknya asal kamar baru ini dingin saja ya.',
            mistakeExplanationId:
              '[Salah Sonkeigo vs Kenjougo] "点検なさいます" tidak boleh dipakai untuk tindakan staf ("私が"). Gunakan "点検いたします".',
            recommendedJa:
              '401号室[ごうしつ]は早急[さっきゅう]に点検[てんけん]いたします。どうぞごゆっくりお寛[くつろ]ぎください。',
            recommendedId:
              'Kamar 401 akan segera kami periksa, jadi silakan beristirahat dengan tenang.',
          },
          {
            id: 'c3b-baito',
            textJa:
              '401は確認[かくにん]しますね。エアコンは大丈夫[だいじょうぶ]です。',
            textId:
              'Bagian 401 akan dicek, jadi bagian AC-nya aman kok.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'はあ…エアコンが動[うご]けばいいですが、ありがとう。',
            guestReplyId: 'Baiklah... asal AC-nya menyala, terima kasih.',
            mistakeExplanationId:
              '[Baito Keigo] "〜の方" dan "大丈夫です" melemahkan keseriusan layanan penutup komplain.',
            recommendedJa:
              '401号室[ごうしつ]は早急[さっきゅう]に点検[てんけん]いたします。どうぞごゆっくりお寛[くつろ]ぎください。',
            recommendedId:
              'Kamar 401 akan segera kami periksa, jadi silakan beristirahat dengan tenang.',
          },
        ],
      },
    ],
    keyPhrases: [
      {
        phraseJa: '大変[たいへん]申[もう]し訳[わけ]ございません',
        phraseId: 'Kami mohon maaf yang sebesar-besarnya',
        contextId: 'Permohonan maaf tulus saat menerima komplain',
      },
      {
        phraseJa: 'ご不便[ふべん]をおかけいたしました',
        phraseId: 'Mohon maaf telah menimbulkan ketidaknyamanan',
        contextId: 'Saat terjadi kerusakan fasilitas kamar',
      },
    ],
  },
  {
    id: 'scn-checkout-extras',
    titleJa: 'チェックアウト・追加精算[ついかせいさん]',
    titleId: 'Check-out & Pembayaran Biaya Tambahan',
    category: 'checkout',
    guestName: '{guest_name}',
    guestNameRuby: '{guest_name}',
    archetype: 'business_woman',
    preferredPayment: 'Cash',
    cashTendered: 5000,
    document: {
      docType: 'ReservationSlip',
      holderName: '{guest_name}',
      holderNameRuby: '{guest_name}',
      documentNumber: 'ROOM-404',
      nationality: 'Japan',
      expiryDate: '-',
      notes:
        'Check-out Kamar 404 · Kamar lunas (Pre-paid), ada biaya Sarapan & Minibar',
    },
    initialReservations: [
      {
        id: 'res-nakamura',
        bookingCode: 'OM-4040',
        guestName: '{guest_name}',
        guestNameRuby: '{guest_name}',
        roomType: 'Double',
        smoking: '喫煙',
        nights: 1,
        highFloorRequested: false,
        quietRequested: false,
        checkInStatus: 'CheckedIn',
        assignedRoom: '404',
        prepaid: true,
        extras: [
          {
            labelJa: 'ご朝食[ちょうしょく] (Breakfast)',
            labelId: 'Sarapan Pagi',
            amount: 1500,
          },
          {
            labelJa: 'ミニバー利用[りよう] (Minibar)',
            labelId: 'Minibar Kamar',
            amount: 600,
          },
        ],
        note: 'Kamar Pre-paid · Tagihan tambahan: ¥2,100',
      },
    ],
    activeReservationId: 'res-nakamura',
    occupiedRoomSetup: {
      roomNumber: '404',
      occupantName: '{guest_name}',
      type: 'Double',
      smoking: '喫煙',
    },
    pmsExpectations: {
      roomType: 'Double',
      smoking: '喫煙',
      highFloor: false,
      quiet: false,
      nights: 1,
      paymentRequired: true,
      totalBill: 2100,
    },
    steps: [
      {
        id: 'step-1',
        waitFor: 'dialogue',
        stepRole: 'opening',
        guestLineJa:
          'おはようございます。404号室[ごうしつ]の{guest_name}です。チェックアウトをお願[ねが]いします。',
        guestLineId:
          'Selamat pagi. Saya {guest_name} dari kamar 404. Saya ingin check-out.',
        expression: 'neutral',
        choices: [
          {
            id: 'c1-keigo',
            textJa:
              'おはようございます、{guest_name}様[さま]。ご滞在[たいざい]はいかがでしたでしょうか。',
            textId:
              'Selamat pagi, {guest_honorific} {guest_name}. Bagaimana masa menginap Anda?',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa:
              'とても快適[かいてき]でした。今朝[けさ]の朝食[ちょうしょく]とミニバーを利用[りよう]しました。',
            guestReplyId:
              'Sangat nyaman. Pagi ini saya memesan sarapan dan minibar.',
          },
          {
            id: 'c1-sop-prepaid',
            textJa:
              '宿泊料金[しゅくはくりょうきん]は事前決済済[じぜんけっさいず]みですので、このままお帰[かえ]りいただけます。',
            textId:
              'Biaya menginap sudah lunas di muka, Anda bisa langsung pulang sekarang.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -11,
            reactionExpression: 'confused',
            guestReplyJa:
              'えっ？今朝[けさ]の朝食[ちょうしょく]とミニバーの分[ぶん]がまだ未精算[みせいさん]のはずですよ…。',
            guestReplyId:
              'Eh? Sarapan pagi dan minibar saya tadi belum dibayar lho...',
            mistakeExplanationId:
              '[Pelanggaran SOP Kasir] Meski tarif kamar pre-paid, tamu memiliki tagihan tambahan (Sarapan & Minibar ¥2,100) di PMS! Wajib periksa POS sebelum melepas tamu.',
            recommendedJa:
              'おはようございます、{guest_name}様[さま]。ご滞在[たいざい]はいかがでしたでしょうか。',
            recommendedId:
              'Saya akan memeriksa tagihan tambahan Anda, mohon tunggu sebentar.',
          },
          {
            id: 'c1-time-baito',
            textJa:
              'おはようございます。チェックアウトでよろしかったでしょうか。',
            textId:
              'Selamat pagi. Untuk bagian check-out-nya sudah benar tadi?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'はあ…はい。朝食[ちょうしょく]とミニバーも利用[りよう]しています。',
            guestReplyId: 'Ya... saya juga memakai sarapan dan minibar.',
            mistakeExplanationId:
              '[Salah Bentuk Waktu] Hindari kata lampau \'tadi\' saat mengonfirmasi proses check-out sekarang.',
            recommendedJa:
              'おはようございます、{guest_name}様[さま]。ご滞在[たいざい]はいかがでしたでしょうか。',
            recommendedId:
              'Selamat pagi, {guest_honorific} {guest_name}. Saya terima kunci dan periksa biaya tambahan.',
          },
        ],
      },
      {
        id: 'step-open-2',
        waitFor: 'dialogue',
        stepRole: 'opening',
        guestLineJa: 'ルームキーをお返[かえ]しすればよろしいですか？',
        guestLineId: 'Apakah saya kembalikan kunci kamarnya sekarang?',
        expression: 'neutral',
        choices: [
          {
            id: 'c1b-keigo',
            textJa:
              '追加[ついか]のご利用分[りようぶん]を確認[かくにん]いたしますので、ルームキーをお預[あず]かりいたします。',
            textId:
              'Saya periksa tagihan tambahannya, mohon izin menerima kunci kamarnya.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa: 'はい、こちらです。追加[ついか]分[ぶん]の精算[せいさん]をお願[ねが]いします。',
            guestReplyId: 'Ya, ini kuncinya. Mohon cek tagihan tambahannya.',
          },
          {
            id: 'c1b-sonkeigo-mix',
            textJa: 'ただいま私[わたくし]がルームキーをお預[あず]かりされます。',
            textId:
              'Sekarang saya sendiri menerima (dengan Sonkeigo) kunci kamar Anda.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'え？とりあえず鍵[かぎ]をお渡[わた]ししますね。',
            guestReplyId: 'Eh? Baiklah, ini kunci saya.',
            mistakeExplanationId:
              '[Salah Sonkeigo vs Kenjougo] "お預かり" tidak boleh digabung dengan "〜になられます" untuk diri sendiri. Gunakan "お預かりいたします".',
            recommendedJa: '追加[ついか]のご利用分[りようぶん]を確認[かくにん]いたしますので、ルームキーをお預[あず]かりいたします。',
            recommendedId: 'Mohon izin menerima kunci kamar Anda.',
          },
          {
            id: 'c1b-sop-context',
            textJa:
              'ルームキーは記念[きねん]にお持[も]ち帰[かえ]りいただけます。',
            textId:
              'Bolehkah saya menerima bagian kunci kamarnya tadi?',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -10,
            reactionExpression: 'confused',
            guestReplyJa: 'え、キーは返[かえ]すんじゃないんですか？一応[いちおう]こちらに置[お]きますね。',
            guestReplyId: 'Lho, bukannya kunci harus dikembalikan? Saya taruh di sini saja.',
            mistakeExplanationId:
              '[Pelanggaran SOP Check-Out] Kunci kamar wajib diminta kembali saat check-out demi keamanan hotel.',
            recommendedJa: '追加[ついか]のご利用分[りようぶん]を確認[かくにん]いたしますので、ルームキーをお預[あず]かりいたします。',
            recommendedId: 'Bolehkah saya meminta kunci kamar Anda dan menanyakan pemakaian minibar?',
          },
        ],
      },
      {
        id: 'step-calc',
        waitFor: 'dialogue',
        stepRole: 'calculation',
        guestLineJa: '追加[ついか]のご利用分[りようぶん]は合計[ごうけい]でおいくらになりますか？',
        guestLineId: 'Jadi berapa total rincian biaya tambahannya?',
        expression: 'neutral',
        choices: [
          {
            id: 'c2-calc-keigo',
            textJa:
              'ご朝食[ちょうしょく]1,500円[えん]とミニバー600円[えん]で合計[ごうけい]2,100円[えん]でございます。',
            textId:
              'Sarapan ¥1,500 dan minibar ¥600, total tagihan ¥2,100.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa: 'わかりました。2,100円[えん]ですね。',
            guestReplyId: 'Baik, dimengerti. Total ¥2,100 ya.',
          },
          {
            id: 'c2-calc-math',
            textJa:
              'ご朝食[ちょうしょく]1,500円[えん]とミニバー600円[えん]で合計[ごうけい]2,500円[えん]でございます。',
            textId:
              'Sarapan ¥1,500 dan minibar ¥600, jadi totalnya ¥2,500.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -10,
            reactionExpression: 'confused',
            guestReplyJa:
              'あの…1,500円[えん]と600円[えん]なら2,100円[えん]ではないでしょうか？',
            guestReplyId:
              'Anu... ¥1,500 ditambah ¥600 bukannya ¥2,100 ya?',
            mistakeExplanationId:
              '[Salah Hitung Tagihan] ¥1,500 + ¥600 = ¥2,100, bukan ¥2,500! Selalu jumlahkan rincian dengan teliti sebelum menyampaikannya ke tamu.',
            recommendedJa:
              'ご朝食[ちょうしょく]1,500円[えん]とミニバー600円[えん]で合計[ごうけい]2,100円[えん]でございます。',
            recommendedId:
              'Sarapan ¥1,500 ditambah minibar ¥600, totalnya adalah ¥2,100.',
          },
          {
            id: 'c2-calc-baito',
            textJa:
              '朝食[ちょうしょく]とミニバーで、合計[ごうけい]2,100円[えん]になります。',
            textId:
              'Bagian sarapan dan minibar-nya menjadi total ¥2,100.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'はい、2,100円[えん]ですね。',
            guestReplyId: 'Ya, ¥2,100 ya.',
            mistakeExplanationId:
              '[Baito Keigo] "〜の方" dan "〜になります" tidak profesional saat menyebutkan total kasir.',
            recommendedJa: 'ご朝食[ちょうしょく]1,500円[えん]とミニバー600円[えん]で合計[ごうけい]2,100円[えん]でございます。',
            recommendedId: 'Totalnya adalah ¥2,100.',
          },
        ],
      },
      {
        id: 'step-calc-2',
        waitFor: 'dialogue',
        stepRole: 'calculation',
        guestLineJa: 'お部屋[へや]代[だい]も一緒[いっしょ]に支払[しはら]う必要[ひつよう]はありますか？',
        guestLineId: 'Apakah saya perlu membayar biaya kamar lagi bersamaan?',
        expression: 'neutral',
        choices: [
          {
            id: 'c2b-keigo',
            textJa:
              'お部屋[へや]代[だい]は事前決済済[じぜんけっさいず]みです。お支払[しはら]い方法[ほうほう]はいかがいたしましょうか。',
            textId:
              'Biaya kamar sudah lunas di muka. Bagaimana metode pembayaran Anda?',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa: '安心[あんしん]しました。現金[げんきん]5,000円[えん]でお願[ねが]いします。',
            guestReplyId: 'Lega mendengarnya. Ini saya bayar tunai ¥5,000.',
          },
          {
            id: 'c2b-sop',
            textJa:
              'お部屋[へや]代[だい]と合[あ]わせて改[あらた]めてご精算[せいさん]をお願[ねが]いいたします。',
            textId: 'Mohon bayar ulang biaya kamar sekaligus sekarang.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -10,
            reactionExpression: 'angry',
            guestReplyJa:
              'えっ、宿泊代[しゅくはくだい]はもう払[はら]いましたよ！追加分[ついかぶん]だけ現金[げんきん]5,000円[えん]で払[はら]います。',
            guestReplyId:
              'Eh, kamar kan sudah saya bayar! Saya hanya bayar biaya tambahan pakai ¥5,000.',
            mistakeExplanationId:
              '[Pelanggaran SOP Kasir] Jangan menagih ulang kamar yang sudah Pre-paid. Hanya tagih biaya tambahan ¥2,100.',
            recommendedJa:
              'お部屋[へや]代[だい]は事前決済済[じぜんけっさいず]みです。お支払[しはら]い方法[ほうほう]はいかがいたしましょうか。',
            recommendedId:
              'Biaya kamar sudah lunas di muka, jadi hanya biaya tambahan yang ditagihkan.',
          },
          {
            id: 'c2b-baito',
            textJa:
              '部屋代[へやだい]は済[す]んでます。支払[しはら]いはどうしますか？',
            textId: 'Biaya kamar sudah beres. Bagian bayarnya mau bagaimana?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: '現金[げんきん]5,000円[えん]で払[はら]います。',
            guestReplyId: 'Saya bayar pakai uang tunai ¥5,000.',
            mistakeExplanationId:
              '[Baito Keigo] Hindari "お支払いの方" dan ungkapan kasual; gunakan "お支払い方法はいかがいたしましょうか".',
            recommendedJa:
              'お部屋[へや]代[だい]は事前決済済[じぜんけっさいず]みです。お支払[しはら]い方法[ほうほう]はいかがいたしましょうか。',
            recommendedId:
              'Biaya kamar sudah lunas di muka. Bagaimana metode pembayaran Anda?',
          },
        ],
      },
      {
        id: 'step-2',
        waitFor: 'pms',
        stepRole: 'pms',
        guestLineJa:
          '現金[げんきん]5,000円[えん]をお渡[わた]しします。お釣[つ]りと領収書[りょうしゅうしょ]をお願[ねが]いします。',
        guestLineId:
          'Ini uang tunai ¥5,000. Mohon kembalian dan struknya ya.',
        expression: 'neutral',
        requiredPmsActions: ['PROCESS_PAYMENT', 'ISSUE_RECEIPT'],
        pmsPromptHintId:
          'Di PMS (会計・精算): Periksa rincian tagihan ¥2,100, pilih Tunai ¥5,000 dengan kembalian tepat ¥2,900, lalu terbitkan struk (領収書) untuk menyelesaikan check-out.',
      },
      {
        id: 'step-3',
        waitFor: 'dialogue',
        stepRole: 'closing',
        guestWaitingCueOnly: true,
        guestLineJa: '（お釣[つ]りと領収書[りょうしゅうしょ]のお渡[わた]しを待[ま]っている）',
        guestLineId:
          'Menunggu staf menyerahkan uang kembalian dan struk check-out...',
        expression: 'neutral',
        choices: [
          {
            id: 'c3-keigo',
            textJa:
              'お釣[つ]りの2,900円[えん]と領収書[りょうしゅうしょ]をお渡[わた]しいたします。',
            textId:
              'Berikut saya serahkan kembalian ¥2,900 dan struk Anda.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa: '確認[かくにん]しました。これで手続[てつづ]きは完了[かんりょう]ですか？',
            guestReplyId: 'Sudah saya cek. Apakah prosesnya sudah selesai?',
          },
          {
            id: 'c3-direction',
            textJa: '2,900円[えん]のお釣[つ]りと領収書[りょうしゅうしょ]をお預[あず]かりいたします。',
            textId: 'Saya menerima kembalian ¥2,900 dan struk (arah terbalik).',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'え？お釣[つ]りは私[わたし]にくださるんですよね？では。',
            guestReplyId: 'Lho? Kembaliannya untuk saya kan? Baiklah.',
            mistakeExplanationId:
              '[Arah Terbalik] Uang kembalian dan struk diserahkan kepada tamu, bukan diterima staf.',
            recommendedJa:
              'お釣[つ]りの2,900円[えん]と領収書[りょうしゅうしょ]をお渡[わた]しいたします。',
            recommendedId:
              'Ini kembalian ¥2,900 dan struk Anda. Terima kasih atas kunjungan Anda.',
          },
          {
            id: 'c3-baito',
            textJa: '2,900円[えん]のお釣[つ]りとレシートになります。',
            textId: 'Ini menjadi kembalian ¥2,900 dan bagian struknya.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'はい、お釣[つ]り確認[かくにん]しました。それでは。',
            guestReplyId: 'Ya, kembaliannya sudah dicek. Kalau begitu saya pamit.',
            mistakeExplanationId:
              '[Baito Keigo] "〜の方になります" kurang tepat di hotel. Gunakan "お渡しいたします".',
            recommendedJa:
              'お釣[つ]りの2,900円[えん]と領収書[りょうしゅうしょ]をお渡[わた]しいたします。',
            recommendedId:
              'Berikut saya serahkan kembalian ¥2,900 dan struk Anda.',
          },
        ],
      },
      {
        id: 'step-close-2',
        waitFor: 'dialogue',
        stepRole: 'closing',
        guestLineJa: 'これでチェックアウト完了[かんりょう]ですね。それでは失礼[しつれい]します。',
        guestLineId: 'Check-out sudah selesai ya. Kalau begitu saya permisi.',
        expression: 'happy',
        choices: [
          {
            id: 'c3b-keigo',
            textJa:
              'お気[き]をつけていってらっしゃいませ。またのお越[こ]しを心[こころ]よりお待[ま]ち申[もう]し上[あ]げております。',
            textId:
              'Hati-hati di jalan. Kami menantikan kedatangan Anda kembali.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa:
              'ありがとうございました！また出張[しゅっちょう]の際[さい]に利用[りよう]しますね！',
            guestReplyId:
              'Terima kasih banyak! Saya pasti akan menginap lagi saat perjalanan dinas berikutnya!',
          },
          {
            id: 'c3b-baito',
            textJa:
              'ありがとうございました。またのご来店[らいてん]をお待[ま]ちしております。',
            textId:
              'Terima kasih. Kami menantikan kunjungan toko Anda berikutnya.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa:
              'はあ…ホテルで「ご来店[らいてん]」は少[すこ]し違和感[いわかん]がありますね。お世話[せわ]になりました。',
            guestReplyId:
              'Ya... kata "kunjungan toko" agak janggal di hotel ya. Terima kasih pelayanannya.',
            mistakeExplanationId:
              '[Kesalahan Istilah Perhotelan] "ご来店 (goraiten)" dipakai untuk toko/restoran, bukan hotel! Gunakan "またのお越しをお待ち申し上げております".',
            recommendedJa:
              'お気[き]をつけていってらっしゃいませ。またのお越[こ]しを心[こころ]よりお待[ま]ち申[もう]し上[あ]げております。',
            recommendedId:
              'Hati-hati di jalan. Kami menantikan kedatangan Anda kembali.',
          },
          {
            id: 'c3b-sonkeigo-mix',
            textJa:
              '私[わたくし]どもがまたお越[こ]しになるのをお待[ま]ちなさいます。',
            textId:
              'Kami sendiri menunggu (memakai Sonkeigo untuk pihak hotel) kedatangan Anda.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'はあ…お世話[せわ]になりました。',
            guestReplyId: 'Baiklah... terima kasih atas pelayanannya.',
            mistakeExplanationId:
              '[Salah Sonkeigo vs Kenjougo] "お待ちなさいます" tidak boleh dipakai untuk subjek staf/hotel ("私ども"). Gunakan "お待ち申し上げております".',
            recommendedJa:
              'お気[き]をつけていってらっしゃいませ。またのお越[こ]しを心[こころ]よりお待[ま]ち申[もう]し上[あ]げております。',
            recommendedId:
              'Kami menantikan kedatangan Anda kembali dengan sepenuh hati.',
          },
        ],
      },
    ],
    keyPhrases: [
      {
        phraseJa: 'ご滞在[たいざい]はいかがでしたでしょうか',
        phraseId: 'Bagaimana pengalaman menginap Anda?',
        contextId: 'Menyapa tamu saat check-out',
      },
      {
        phraseJa:
          'またのお越[こ]しを心[こころ]よりお待[ま]ち申[もう]し上[あ]げております',
        phraseId:
          'Kami menantikan kedatangan Anda kembali dengan sepenuh hati',
        contextId: 'Keigo perpisahan standar hotel Jepang (bukan ご来店)',
      },
    ],
  },
  {
    id: 'scn-noise-complaint',
    titleJa: '騒音[そうおん]クレーム・静[しず]かな部屋[へや]へ変更[へんこう]',
    titleId: 'Komplain Kebisingan & Pindah Kamar Tenang',
    category: 'complaint',
    guestName: '{guest_name}',
    archetype: 'foreign_tourist',
    preferredPayment: 'Card',
    document: {
      docType: 'Passport',
      holderName: '{guest_name}',
      documentNumber: 'SG-50992101',
      nationality: 'Singapore',
      expiryDate: '2031-01-10',
      notes: 'Tamu Menginap Kamar 302 · Mengeluh suara lift',
    },
    initialReservations: [
      {
        id: 'res-chen',
        bookingCode: 'OM-3022',
        guestName: '{guest_name}',
        roomType: 'Single',
        smoking: '喫煙',
        nights: 2,
        highFloorRequested: false,
        quietRequested: true,
        checkInStatus: 'CheckedIn',
        assignedRoom: '302',
        prepaid: true,
        extras: [],
        note: 'Menginap di Kamar 302 (Single Smoking)',
      },
    ],
    activeReservationId: 'res-chen',
    occupiedRoomSetup: {
      roomNumber: '302',
      occupantName: '{guest_name}',
      type: 'Single',
      smoking: '喫煙',
    },
    pmsExpectations: {
      roomType: 'Single',
      smoking: '喫煙',
      highFloor: false,
      quiet: true,
      nights: 2,
      oldBrokenRoom: '302',
      paymentRequired: false,
      totalBill: 0,
    },
    steps: [
      {
        id: 'step-1',
        waitFor: 'dialogue',
        stepRole: 'opening',
        guestLineJa:
          'すみません、302号室[ごうしつ]ですが、エレベーターの音[おと]がうるさくて眠[ねむ]れません。静[しず]かな喫煙[きつえん]シングルに替[か]われますか？',
        guestLineId:
          'Permisi, saya dari kamar 302. Suara lift sangat berisik sampai tidak bisa tidur. Bisakah pindah ke Single Smoking yang tenang?',
        expression: 'angry',
        choices: [
          {
            id: 'c1-keigo',
            textJa:
              '夜分[やぶん]に大変[たいへん]申[もう]し訳[わけ]ございません。ご迷惑[めいわく]をおかけいたしました。',
            textId:
              'Mohon maaf sebesar-besarnya atas gangguan larut malam ini.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 3,
            reactionExpression: 'neutral',
            guestReplyJa: 'よろしくお願[ねが]いします。別[べつ]の部屋[へや]に替[か]われますか？',
            guestReplyId: 'Mohon bantuannya. Bisakah saya dipindah ke kamar lain?',
          },
          {
            id: 'c1-sop-preference',
            textJa:
              '申[もう]し訳[わけ]ございません。静[しず]かな禁煙[きんえん]シングルをご案内[あんない]いたします。',
            textId:
              'Mohon maaf. Saya arahkan ke kamar Single Non-Smoking yang tenang.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -11,
            reactionExpression: 'angry',
            guestReplyJa: 'えっ、私[わたし]は喫煙[きつえん]シングルがいいんです！確認[かくにん]をお願[ねが]いします。',
            guestReplyId: 'Eh, saya maunya kamar Smoking Single! Tolong dicek lagi.',
            mistakeExplanationId:
              '[Pelanggaran SOP Preferensi Tamu] Tamu memesan kamar Merokok (喫煙), bukan Non-Smoking (禁煙)! Jangan diam-diam mengubah preferensi rokok tamu.',
            recommendedJa:
              '夜分[やぶん]に大変[たいへん]申[もう]し訳[わけ]ございません。ご迷惑[めいわく]をおかけいたしました。',
            recommendedId:
              'Saya akan segera mencarikan kamar Single Smoking yang tenang.',
          },
          {
            id: 'c1-sonkeigo-mix',
            textJa:
              '申[もう]し訳[わけ]ございません。大変[たいへん]な音[おと]を拝聴[はいちょう]なさったのですね。',
            textId:
              'Mohon maaf. Anda telah mendengar (memakai Kenjougo 拝聴 untuk tamu) suara bising ya.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'はあ…それで、静[しず]かな部屋[へや]はありますか？',
            guestReplyId: 'Ya... lalu apakah ada kamar yang tenang?',
            mistakeExplanationId:
              '[Salah Kenjougo vs Sonkeigo] "拝聴 (haichou)" adalah Kenjougo yang tidak boleh dipakai untuk tamu. Gunakan "ご迷惑をおかけし申し訳ございません".',
            recommendedJa:
              '夜分[やぶん]に大変[たいへん]申[もう]し訳[わけ]ございません。ご迷惑[めいわく]をおかけいたしました。',
            recommendedId:
              'Mohon maaf sebesar-besarnya atas gangguan di malam hari ini.',
          },
        ],
      },
      {
        id: 'step-open-2',
        waitFor: 'dialogue',
        stepRole: 'opening',
        guestLineJa: '静[しず]かな喫煙[きつえん]シングルにすぐ移動[いどう]できますか？',
        guestLineId: 'Bisakah saya segera pindah ke kamar Single Smoking yang tenang?',
        expression: 'angry',
        choices: [
          {
            id: 'c1b-keigo',
            textJa:
              'すぐに静[しず]かな喫煙[きつえん]シングルのお部屋[へや]へ変更[へんこう]の手配[てはい]をいたします。',
            textId:
              'Saya akan segera mengatur perpindahan ke kamar Single Smoking yang tenang.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'neutral',
            guestReplyJa: 'よろしくお願[ねが]いします。静[しず]かな場所[ばしょ]がいいです。',
            guestReplyId: 'Mohon bantuannya. Saya ingin tempat yang tenang.',
          },
          {
            id: 'c1b-sop-error',
            textJa:
              '今夜[こんや]はお部屋[へや]の変更[へんこう]ができかねますので、ご了承[りょうしょう]ください。',
            textId: 'Malam ini kami tidak bisa memindah kamar, harap maklum.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -11,
            reactionExpression: 'angry',
            guestReplyJa:
              'えっ、全然[ぜんぜん]眠[ねむ]れないのに確認[かくにん]もしてくれないんですか？',
            guestReplyId:
              'Hah, saya sama sekali tidak bisa tidur masa tidak mau dicek dulu?',
            mistakeExplanationId:
              '[Pelanggaran SOP Komplain] Kamar Single Smoking tenang (202) masih tersedia di PMS! Selalu cek Room Rack sebelum menolak permintaan tamu.',
            recommendedJa:
              'すぐに静[しず]かな喫煙[きつえん]シングルのお部屋[へや]へ変更[へんこう]の手配[てはい]をいたします。',
            recommendedId:
              'Saya akan segera mengatur perpindahan ke Single Smoking yang tenang.',
          },
          {
            id: 'c1b-baito',
            textJa:
              '喫煙[きつえん]シングルへ移動[いどう]になるので、少々[しょうしょう]お待[ま]ちください。',
            textId:
              'Karena jadi pindah ke bagian Smoking Single, tunggu sebentar ya.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'はい、できるだけ早[はや]くお願[ねが]いします。',
            guestReplyId: 'Ya, tolong secepatnya ya.',
            mistakeExplanationId:
              '[Baito Keigo] "喫煙シングルの方" dan "ご移動になる" kurang tepat; gunakan "変更の手配をいたします".',
            recommendedJa:
              'すぐに静[しず]かな喫煙[きつえん]シングルのお部屋[へや]へ変更[へんこう]の手配[てはい]をいたします。',
            recommendedId:
              'Saya akan mengatur perpindahan ke Single Smoking yang tenang.',
          },
        ],
      },
      {
        id: 'step-2',
        waitFor: 'pms',
        stepRole: 'pms',
        guestLineJa: '302号室[ごうしつ]は点検[てんけん]に出[だ]しておいてください。',
        guestLineId:
          'Tolong jadwalkan pengecekan insulasi untuk kamar 302 juga ya.',
        expression: 'neutral',
        requiredPmsActions: ['CHANGE_ROOM', 'MARK_MAINTENANCE'],
        pmsPromptHintId:
          'Di PMS (客室管理): Pindahkan ke kamar Single Smoking tenang yang tersedia (202 adalah Single Smoking Clean & tenang) lalu tandai 302 Maintenance (故障).',
      },
      {
        id: 'step-3',
        waitFor: 'dialogue',
        stepRole: 'closing',
        guestWaitingCueOnly: true,
        guestLineJa: '（新[あたら]しい部屋[へや]のキーのお渡[わた]しを待[ま]っている）',
        guestLineId:
          'Menunggu staf menyerahkan kunci kamar tenang yang baru...',
        expression: 'neutral',
        choices: [
          {
            id: 'c3-keigo',
            textJa:
              'ご移動[いどう]のお手数[てすう]をおかけし申[もう]し訳[わけ]ございません。新[あたら]しい鍵[かぎ]をお渡[わた]しいたします。',
            textId:
              'Mohon maaf telah merepotkan Anda berpindah kamar. Ini kunci baru Anda.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 3,
            reactionExpression: 'happy',
            guestReplyJa: '受取[うけと]りました。302号室[ごうしつ]も点検[てんけん]してくれますよね？',
            guestReplyId: 'Sudah saya terima. Kamar 302 juga akan dicek ya?',
          },
          {
            id: 'c3-baito',
            textJa:
              'ご移動[いどう]ありがとうございました。新[あたら]しいカギになります。',
            textId:
              'Terima kasih atas bagian kepindahannya. Ini menjadi kunci barunya.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'はい…302号室[ごうしつ]の点検[てんけん]もお願[ねが]いします。',
            guestReplyId: 'Ya... tolong cek kamar 302 juga.',
            mistakeExplanationId:
              '[Baito Keigo] "ご移動の方ありがとうございました" terbalik etikanya—staf harus meminta maaf atas kerepotan pindah kamar.',
            recommendedJa:
              'ご移動[いどう]のお手数[てすう]をおかけし申[もう]し訳[わけ]ございません。新[あたら]しい鍵[かぎ]をお渡[わた]しいたします。',
            recommendedId:
              'Mohon maaf telah merepotkan Anda untuk berpindah kamar.',
          },
          {
            id: 'c3-direction',
            textJa:
              'お手数[てすう]をおかけしました。新[あたら]しい鍵[かぎ]をお預[あず]かりいたします。',
            textId:
              'Maaf merepotkan. Saya menerima kunci baru Anda (arah terbalik).',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'え？鍵[かぎ]は私[わたし]にくださるんですよね？',
            guestReplyId: 'Lho? Kunci barunya untuk saya kan?',
            mistakeExplanationId:
              '[Arah Terbalik] Saat memberikan kunci pengganti, gunakan ungkapan menyerahkan kepada tamu.',
            recommendedJa: 'ご移動[いどう]のお手数[てすう]をおかけし申[もう]し訳[わけ]ございません。新[あたら]しい鍵[かぎ]をお渡[わた]しいたします。',
            recommendedId: 'Mohon maaf atas ketidaknyamanannya. Ini kunci kamar tenang Anda yang baru.',
          },
        ],
      },
      {
        id: 'step-close-2',
        waitFor: 'dialogue',
        stepRole: 'closing',
        guestLineJa: 'これなら今晩[こんばん]はゆっくり眠[ねむ]れそうですね。',
        guestLineId: 'Sepertinya malam ini saya bisa tidur nyenyak di kamar baru.',
        expression: 'happy',
        choices: [
          {
            id: 'c3b-keigo',
            textJa:
              '302号室[ごうしつ]は点検[てんけん]いたします。今晩[こんばん]はゆっくりお休[やす]みくださいませ。',
            textId:
              'Kamar 302 akan kami periksa. Selamat beristirahat dengan tenang malam ini.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa:
              '静[しず]かな部屋[へや]に替[か]わってほっとしました。ありがとう、おやすみなさい。',
            guestReplyId:
              'Lega sekali bisa pindah ke kamar yang tenang. Terima kasih, selamat malam.',
          },
          {
            id: 'c3b-baito',
            textJa:
              '302は確認[かくにん]しますね。今晩[こんばん]はゆっくり寝[ね]てください。',
            textId:
              'Bagian 302 kami cek ya. Malam ini silakan tidur nyenyak.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'はい…おやすみなさい。',
            guestReplyId: 'Ya... selamat malam.',
            mistakeExplanationId:
              '[Baito Keigo] "302の方" dan "寝てください" terlalu kasual; gunakan "お休みくださいませ".',
            recommendedJa: '302号室[ごうしつ]は点検[てんけん]いたします。今晩[こんばん]はゆっくりお休[やす]みくださいませ。',
            recommendedId: 'Silakan beristirahat nyenyak malam ini.',
          },
          {
            id: 'c3b-sonkeigo-mix',
            textJa:
              '今晩[こんばん]は私[わたくし]がゆっくりお休[やす]みいたしますので、どうぞ。',
            textId:
              'Malam ini saya sendiri beristirahat (bentuk merendah), silakan.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'はあ…おやすみなさい。',
            guestReplyId: 'Baiklah... selamat malam.',
            mistakeExplanationId:
              '[Salah Kenjougo vs Sonkeigo] "お休みいたします" untuk diri sendiri. Untuk tamu gunakan "お休みくださいませ".',
            recommendedJa: '302号室[ごうしつ]は点検[てんけん]いたします。今晩[こんばん]はゆっくりお休[やす]みくださいませ。',
            recommendedId: 'Silakan beristirahat nyenyak malam ini.',
          },
        ],
      },
    ],
    keyPhrases: [
      {
        phraseJa:
          'ご移動[いどう]のお手数[てすう]をおかけし申[もう]し訳[わけ]ございませんでした',
        phraseId: 'Mohon maaf telah merepotkan Anda untuk berpindah kamar',
        contextId: 'Menutup proses room change',
      },
    ],
  },
];

export const ALL_SCENARIO_TEMPLATES: GuestScenario[] = attachJapaneseCompanionData(
  attachIndonesianPlayableContent(
    attachEnglishTranslations([
      ...STRUCTURED_SCENARIOS,
      ...EXTRA_SCENARIO_TEMPLATES,
      ...HAKUBA_SCENARIO_TEMPLATES,
    ])
  )
);

export function generateStructuredShiftWithMemory(options: {
  shiftDay: number;
  count?: number;
  usedGuestNames?: string[];
  recentTemplateIds?: string[];
  rng?: () => number;
}): ShiftGenerationResult {
  return buildAntiRepeatShiftScenarios({
    templates: ALL_SCENARIO_TEMPLATES,
    shiftDay: options.shiftDay,
    count: options.count ?? 6,
    usedGuestNames: options.usedGuestNames ?? [],
    recentTemplateIds: options.recentTemplateIds ?? [],
    rng: options.rng,
  });
}

export function generateDailyShiftBase(options: {
  shiftDay: number;
  usedGuestNames?: string[];
  rng?: () => number;
}): ShiftGenerationResult {
  return buildDailyShiftBaseScenarios({
    templates: ALL_SCENARIO_TEMPLATES,
    shiftDay: options.shiftDay,
    usedGuestNames: options.usedGuestNames ?? [],
    rng: options.rng,
  });
}

export function getStructuredShiftScenarios(shiftDay: number): GuestScenario[] {
  return generateStructuredShiftWithMemory({ shiftDay }).scenarios;
}
