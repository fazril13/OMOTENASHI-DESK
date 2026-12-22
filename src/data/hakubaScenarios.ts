import { GuestScenario } from '../types/game';

/**
 * 11 curated ALPS HOTEL HAKUBA scenarios (bringing total Structured Training Shift
 * templates from 17 to 28) inspired by authentic Hakuba reservation, check-in,
 * check-out, deposit/refund, and guest-service workflows.
 *
 * Strict invariants:
 * - Staff-led turn-taking across all steps (guest never quotes calculated totals
 *   or says thank-you before Staff leads).
 * - Neutral front-desk staff phrasing (no hardcoded personal staff name).
 * - Payment/deposit/refund scenarios include a dedicated stepRole: 'calculation'
 *   immediately before waitFor: 'pms'.
 * - Final closing step uses stepRole: 'closing' and guestWaitingCueOnly: true.
 * - Inline [reading] furigana strictly follows kanji only.
 */
export const HAKUBA_SCENARIO_TEMPLATES: GuestScenario[] = [
  // =========================================================================
  // 18. Reservation — Twin vs. Classic Twin Comparison (No Deposit)
  // =========================================================================
  {
    id: 'scn-hakuba-twin-compare',
    titleJa: '予約相談[よやくそうだん]・ツイン比較[ひかく]（朝食付[ちょうしょくつ]き）',
    titleId: 'Reservasi: Perbandingan Twin vs. Classic Twin (Tanpa Deposit)',
    category: 'walkin',
    guestName: '{guest_name}',
    guestNameRuby: '{guest_name}',
    archetype: 'salaryman',
    preferredPayment: 'Card',
    memoSummaryId:
      'Tamu membandingkan Twin Bedroom (¥60,000/mlm) vs Classic Twin (¥80,000/mlm, 禁煙 + Sarapan), lalu memilih Classic Twin 2 malam (¥160,000, Tanpa Deposit, Kartu) & konfirmasi jam tiba.',
    document: {
      docType: 'DriverLicense',
      holderName: '{guest_name}',
      holderNameRuby: '{guest_name}',
      documentNumber: 'JP-6102-8834',
      nationality: 'Japan',
      expiryDate: '2029-08-15',
      notes: 'Registrasi reservasi baru tanpa deposit.',
    },
    initialReservations: [],
    pmsExpectations: {
      roomType: 'Double',
      smoking: '禁煙',
      highFloor: false,
      quiet: false,
      nights: 2,
      customNightRate: 80000,
      roomPlanLabel: 'Classic Twin (禁煙・Sarapan)',
      paymentRequired: true,
      totalBill: 160000,
    },
    steps: [
      {
        id: 'step-1',
        stepRole: 'opening',
        waitFor: 'dialogue',
        guestLineJa:
          'すみません、アルプスホテル白馬[はくば]で2泊[はく]したいのですが、ツインとクラシックツインの違[ちが]いは何[なに]ですか？',
        guestLineId:
          'Permisi, saya ingin memesan kamar 2 malam di Alps Hotel Hakuba. Apa bedanya Twin dan Classic Twin?',
        expression: 'neutral',
        choices: [
          {
            id: 'hk1-keigo',
            textJa:
              'ツインは60,000円[えん]、禁煙[きんえん]・朝食付[ちょうしょくつ]きクラシックツインは80,000円[えん]でございます。',
            textId:
              'Twin tarifnya ¥60,000, sedangkan Classic (Non-Smoking + Sarapan) ¥80,000.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa:
              '朝食[ちょうしょく]つきの禁煙[きんえん]クラシックツインで2泊[はく]お願[ねが]いします！',
            guestReplyId:
              'Kalau begitu saya pilih Classic Twin Non-Smoking dengan sarapan untuk 2 malam!',
          },
          {
            id: 'hk1-baito',
            textJa:
              'ツインは6万円[まんえん]、クラシックは8万円[まんえん]になりますがよろしかったですか。',
            textId:
              'Bagian Twin menjadi ¥60,000, lalu Classic menjadi ¥80,000, apakah oke tadi?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa:
              'えっと、朝食[ちょうしょく]がつくのはクラシックですよね？それで2泊[はく]お願[ねが]いします。',
            guestReplyId:
              'Umm, yang termasuk sarapan Classic ya? Saya pilih yang itu untuk 2 malam.',
            mistakeExplanationId:
              '[Baito Keigo] Pengulangan "〜の方", "〜になります", dan lupa menjelaskan fasilitas pembedanya (禁煙・朝食付き).',
            recommendedJa:
              'ツインは60,000円[えん]、禁煙[きんえん]・朝食付[ちょうしょくつ]きクラシックツインは80,000円[えん]でございます。',
            recommendedId:
              'Classic Twin adalah kamar Non-Smoking dengan sarapan seharga ¥80,000.',
          },
          {
            id: 'hk1-sonkeigo',
            textJa:
              '私[わたくし]がご朝食[ちょうしょく]をお召[め]し上[あ]がりになられますので8万円[まんえん]でございます。',
            textId:
              'Saya sendiri yang menyantap (Sonkeigo untuk staf!) sarapannya, tarifnya ¥80,000.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa:
              'はあ…とにかく朝食付[ちょうしょくつ]きのクラシックツインで2泊[はく]お願[ねが]いします。',
            guestReplyId:
              'Haa... pokoknya saya pesan Classic Twin dengan sarapan untuk 2 malam.',
            mistakeExplanationId:
              '[Salah Sonkeigo] "お召し上がりになられます" adalah bentuk hormat untuk tamu makan, bukan staf ("私が").',
            recommendedJa:
              'ツインは60,000円[えん]、禁煙[きんえん]・朝食付[ちょうしょくつ]きクラシックツインは80,000円[えん]でございます。',
            recommendedId:
              'Classic Twin Non-Smoking termasuk sarapan adalah ¥80,000.',
          },
        ],
      },
      {
        id: 'step-open-2',
        stepRole: 'opening',
        waitFor: 'dialogue',
        guestLineJa:
          'クラシックツイン2泊[はく]を予約[よやく]したいのですが、登録[とうろく]には何[なに]が必要[ひつよう]ですか？',
        guestLineId:
          'Saya ingin pesan Classic Twin 2 malam, apa yang perlu ditunjukkan untuk pendaftaran?',
        expression: 'neutral',
        choices: [
          {
            id: 'hk1b-keigo',
            textJa:
              'かしこまりました。ご登録[とうろく]のため身分証明書[みぶんしょうめいしょ]を拝見[はいけん]できますでしょうか。',
            textId:
              'Baik, untuk pendaftaran bolehkah saya melihat kartu identitas Anda?',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa:
              'はい、こちら免許証[めんきょしょう]です。2泊[はく]でおいくらになりますか？',
            guestReplyId:
              'Ya, ini SIM saya. Jadi totalnya berapa untuk 2 malam?',
          },
          {
            id: 'hk1b-sop',
            textJa:
              'お名前[なまえ]だけで十分[じゅうぶん]ですので、身分証[みぶんしょう]の確認[かくにん]は不要[ふよう]でございます。',
            textId: 'Cukup nama saja, pemeriksaan kartu identitas tidak diperlukan.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -10,
            reactionExpression: 'confused',
            guestReplyJa:
              'え、確認[かくにん]いらないんですか？念[ねん]のため免許証[めんきょしょう]を出[だ]しますね。',
            guestReplyId: 'Eh, tidak perlu cek? Untuk jaga-jaga ini SIM saya.',
            mistakeExplanationId:
              '[SOP Verifikasi ID] Verifikasi kartu identitas tamu di 本人確認 wajib dilakukan untuk registrasi reservasi baru.',
            recommendedJa:
              'かしこまりました。ご登録[とうろく]のため身分証明書[みぶんしょうめいしょ]を拝見[はいけん]できますでしょうか。',
            recommendedId: 'Bolehkah saya melihat kartu identitas Anda?',
          },
          {
            id: 'hk1b-baito',
            textJa:
              '了解[りょうかい]です！登録[とうろく]で免許証[めんきょしょう]とか見[み]せてもらえます？',
            textId:
              'Siap! Bagian daftarnya boleh lihat SIM atau semacamnya?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa:
              'はい、こちら免許証[めんきょしょう]です。合計[ごうけい]はおいくらですか？',
            guestReplyId: 'Ya, ini SIM saya. Totalnya berapa ya?',
            mistakeExplanationId:
              '[Terlalu Kasual] "了解です" dan "免許証とか" tidak cocok untuk front desk hotel.',
            recommendedJa:
              'かしこまりました。ご登録[とうろく]のため身分証明書[みぶんしょうめいしょ]を拝見[はいけん]できますでしょうか。',
            recommendedId: 'Bolehkah saya melihat kartu identitas Anda?',
          },
        ],
      },
      {
        id: 'step-calc',
        stepRole: 'calculation',
        waitFor: 'dialogue',
        guestLineJa:
          'クラシックツイン2泊[はく]ですと、デポジットなしで合計[ごうけい]おいくらになりますか？',
        guestLineId:
          'Untuk Classic Twin 2 malam tanpa deposit, total biayanya menjadi berapa ya?',
        expression: 'neutral',
        choices: [
          {
            id: 'hk1c-keigo',
            textJa:
              '1泊[ぱく]80,000円[えん]で2泊[はく]合計[ごうけい]160,000円[えん]でございます。保証金[ほしょうきん]は不要[ふよう]です。',
            textId:
              '¥80,000/malam jadi total 2 malam ¥160,000. Tanpa deposit.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa:
              '160,000円[えん]ですね。ほかにお伝[つた]えすることはありますか？',
            guestReplyId:
              '¥160,000 ya. Apakah ada hal lain yang perlu saya informasikan?',
          },
          {
            id: 'hk1c-math',
            textJa:
              '1泊[ぱく]80,000円[えん]ですので、2泊[はく]で合計[ごうけい]140,000円[えん]でございます。',
            textId:
              'Classic Twin ¥80,000/malam, jadi total 2 malam adalah ¥140,000.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -10,
            reactionExpression: 'confused',
            guestReplyJa:
              'えっ、80,000円[えん]の2泊[はく]なら160,000円[えん]ではないでしょうか？',
            guestReplyId:
              'Eh, ¥80,000 kali 2 malam bukannya ¥160,000 ya?',
            mistakeExplanationId:
              '[Salah Hitung Tagihan] 2 malam × ¥80,000 = ¥160,000, bukan ¥140,000!',
            recommendedJa:
              '1泊[ぱく]80,000円[えん]で2泊[はく]合計[ごうけい]160,000円[えん]でございます。保証金[ほしょうきん]は不要[ふよう]です。',
            recommendedId: 'Tarif ¥80,000/malam, jadi 2 malam totalnya ¥160,000.',
          },
          {
            id: 'hk1c-baito',
            textJa:
              'クラシックは160,000円[えん]になりますがよろしかったでしょうか。',
            textId:
              'Bagian Classic Twin-nya menjadi ¥160,000, apakah oke tadi?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa:
              'はい…160,000円[えん]ですね。次[つぎ]はどうしますか？',
            guestReplyId: 'Ya... ¥160,000 ya. Selanjutnya bagaimana?',
            mistakeExplanationId:
              '[Baito Keigo] "〜の方", "〜になります", dan "〜よろしかったでしょうか" tidak cocok di meja reservasi hotel.',
            recommendedJa:
              '1泊[ぱく]80,000円[えん]で2泊[はく]合計[ごうけい]160,000円[えん]でございます。保証金[ほしょうきん]は不要[ふよう]です。',
            recommendedId: 'Totalnya untuk 2 malam adalah ¥160,000.',
          },
        ],
      },
      {
        id: 'step-calc-2',
        stepRole: 'calculation',
        waitFor: 'dialogue',
        guestLineJa:
          '当日[とうじつ]の到着予定[とうちゃくよてい]と支払[しはら]い方法[ほうほう]もお伝[つた]えした方[ほう]がいいですか？',
        guestLineId:
          'Apakah saya perlu menginformasikan perkiraan jam tiba dan metode pembayaran juga?',
        expression: 'neutral',
        choices: [
          {
            id: 'hk1c2-keigo',
            textJa:
              'はい、ご到着[とうちゃく]予定[よてい]時刻[じこく]とお支払[しはら]い方法[ほうほう]をお伺[うかが]いできますでしょうか。',
            textId:
              'Ya, bolehkah saya mencatat perkiraan jam tiba dan metode pembayaran Anda?',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa:
              '15時[じ]ごろ到着[とうちゃく]予定[よてい]です。カードで決済[けっさい]をお願[ねが]いします。',
            guestReplyId:
              'Perkiraan tiba sekitar jam 15:00. Tolong proses pembayarannya dengan kartu ya.',
          },
          {
            id: 'hk1c2-baito',
            textJa:
              '到着[とうちゃく]は何時頃[なんじごろ]になります？カードで大丈夫[だいじょうぶ]ですか？',
            textId: 'Tiba kira-kira jam berapa? Bagian kartunya aman kok kan?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa:
              '15時[じ]頃[ごろ]に伺[うかが]います。カードでお願[ねが]いします。',
            guestReplyId: 'Sekitar jam 15:00. Tolong pakai kartu ya.',
            mistakeExplanationId:
              '[Baito Keigo] "〜になります" dan "カードの方で大丈夫" kurang sopan.',
            recommendedJa:
              'はい、ご到着[とうちゃく]予定[よてい]時刻[じこく]とお支払[しはら]い方法[ほうほう]をお伺[うかが]いできますでしょうか。',
            recommendedId:
              'Bolehkah saya mencatat perkiraan jam tiba dan metode pembayaran Anda?',
          },
          {
            id: 'hk1c2-sonkeigo',
            textJa:
              '何時[なんじ]に私[わたくし]どもがご到着[とうちゃく]なさいますか？お伺[うかが]いいたします。',
            textId: 'Jam berapa kami sendiri (subjek terbalik!) akan tiba?',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa:
              '到着[とうちゃく]するのは私[わたし]ですよ…15時[じ]でカード払[ばら]いです。',
            guestReplyId: 'Yang tiba kan saya... jam 15:00 dan bayar pakai kartu.',
            mistakeExplanationId:
              '[Salah Subjek] Tamu yang tiba; jangan pakai "私どもが" bersama "ご到着なさいます".',
            recommendedJa:
              'はい、ご到着[とうちゃく]予定[よてい]時刻[じこく]とお支払[しはら]い方法[ほうほう]をお伺[うかが]いできますでしょうか。',
            recommendedId: 'Bolehkah saya tanyakan perkiraan jam kedatangan Anda?',
          },
        ],
      },
      {
        id: 'step-2',
        stepRole: 'pms',
        waitFor: 'pms',
        guestLineJa:
          'クラシックツイン2泊[はく]で、カード精算[せいさん]をお願[ねが]いいたします。',
        guestLineId:
          'Classic Twin 2 malam ya, mohon diproses pembayarannya dengan kartu.',
        expression: 'neutral',
        handsOverDocument: true,
        requiredPmsActions: [
          'CREATE_WALKIN',
          'ASSIGN_ROOM',
          'PROCESS_PAYMENT',
          'ISSUE_RECEIPT',
        ],
        pmsPromptHintId:
          'Buka PMS: Buat reservasi baru (Double · 禁煙 · 2 Malam) di 予約一覧, pilih kamar Double 禁煙 bersih di 客室管理, proses Kartu ¥160,000 & cetak struk di 会計・精算.',
      },
      {
        id: 'step-3',
        stepRole: 'closing',
        guestWaitingCueOnly: true,
        waitFor: 'dialogue',
        guestLineJa:
          '（クラシックツイン予約[よやく]の控[ひか]えと到着案内[とうちゃくあんない]を待[ま]っている…）',
        guestLineId:
          'Menunggu staf menyerahkan bukti reservasi Classic Twin dan menutup konfirmasi pemesanan...',
        expression: 'neutral',
        choices: [
          {
            id: 'hk1e-keigo',
            textJa:
              'ご予約[よやく]確認書[かくにんしょ]をお渡[わた]しいたします。15時[じ]のお越[こ]しをお待[ま]ちしております。',
            textId:
              'Berikut konfirmasi reservasi Anda. Kami nantikan kedatangan Anda pukul 15:00.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa:
              '丁寧[ていねい]なご案内[あんない]をありがとうございます！当日[とうじつ]が楽[たの]しみです。',
            guestReplyId:
              'Terima kasih atas penjelasan yang sangat ramah! Saya menantikan hari kedatangannya.',
          },
          {
            id: 'hk1e-baito',
            textJa:
              '予約[よやく]は登録[とうろく]になりました！当日[とうじつ]よろしくお願[ねが]いします。',
            textId:
              'Bagian reservasinya sudah menjadi terdaftar! Mohon kerja samanya nanti.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa:
              'あ、はい…ありがとう。15時[じ]に行[い]きますね。',
            guestReplyId: 'Oh ya... terima kasih. Saya datang jam 15:00 ya.',
            mistakeExplanationId:
              '[Baito Keigo] "予約の方" dan "〜になります" terdengar seperti kasir toko, bukan reservasi hotel resmi.',
            recommendedJa:
              'ご予約[よやく]確認書[かくにんしょ]をお渡[わた]しいたします。15時[じ]のお越[こ]しをお待[ま]ちしております。',
            recommendedId:
              'Berikut kami serahkan konfirmasi reservasi Anda. Kami nantikan kedatangan Anda.',
          },
          {
            id: 'hk1e-sonkeigo',
            textJa:
              '私[わたくし]どもが当日[とうじつ]ご到着[とうちゃく]されます。確認書[かくにんしょ]をどうぞ。',
            textId:
              'Kami sendiri yang akan tiba pada hari H, silakan buktinya.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa:
              'えっ？来[く]るのは私[わたし]ですが…まあ、ありがとうございます。',
            guestReplyId: 'Eh? Yang datang kan saya... ya sudahlah, terima kasih.',
            mistakeExplanationId:
              '[Salah Subjek Sonkeigo] "ご到着なさいます" hanya untuk tamu, tidak boleh dipakai dengan subjek "私ども".',
            recommendedJa:
              'ご予約[よやく]確認書[かくにんしょ]をお渡[わた]しいたします。15時[じ]のお越[こ]しをお待[ま]ちしております。',
            recommendedId: 'Kami menantikan kedatangan Anda pada hari tersebut.',
          },
        ],
      },
    ],
    keyPhrases: [
      {
        phraseJa: 'ご朝食付[ちょうしょくつ]き',
        phraseId: 'Sudah termasuk sarapan',
        contextId: 'Menjelaskan paket Classic Twin',
      },
      {
        phraseJa: 'ご到着[とうちゃく]予定[よてい]時刻[じこく]',
        phraseId: 'Perkiraan jam kedatangan',
        contextId: 'Konfirmasi reservasi',
      },
    ],
  },

  // =========================================================================
  // 19. Reservation — Multi-Night Stay with Per-Night Deposit Explanation
  // =========================================================================
  {
    id: 'scn-hakuba-deposit-booking',
    titleJa: '複数泊[ふくすうはく]予約[よやく]とデポジット説明[せつめい]',
    titleId: 'Reservasi: Menginap 2 Malam + Penjelasan Deposit per Malam',
    category: 'walkin',
    guestName: '{guest_name}',
    guestNameRuby: '{guest_name}',
    archetype: 'salaryman',
    preferredPayment: 'Card',
    memoSummaryId:
      'Tamu pesan Classic Twin 2 malam (¥80,000/mlm = ¥160,000) + Deposit ¥20,000/mlm (¥40,000, total ¥200,000 Kartu). Jelaskan deposit dikembalikan saat check-out.',
    document: {
      docType: 'DriverLicense',
      holderName: '{guest_name}',
      holderNameRuby: '{guest_name}',
      documentNumber: 'JP-7201-4451',
      nationality: 'Japan',
      expiryDate: '2030-03-20',
    },
    initialReservations: [],
    pmsExpectations: {
      roomType: 'Double',
      smoking: '禁煙',
      highFloor: false,
      quiet: false,
      nights: 2,
      customNightRate: 80000,
      roomPlanLabel: 'Classic Twin',
      depositAmount: 40000,
      paymentRequired: true,
      totalBill: 200000,
    },
    steps: [
      {
        id: 'step-1',
        stepRole: 'opening',
        waitFor: 'dialogue',
        guestLineJa:
          'クラシックツインを2泊[はく]で予約[よやく]したいのですが、デポジットは別[べつ]にかかりますか？',
        guestLineId:
          'Saya ingin memesan Classic Twin untuk 2 malam, apakah ada biaya deposit terpisah?',
        expression: 'neutral',
        choices: [
          {
            id: 'hk2-keigo',
            textJa:
              'はい、1泊[ぱく]20,000円[えん]の保証金[ほしょうきん]をお預[あず]かりしております。',
            textId:
              'Ya, kami menitipkan deposit jaminan sebesar ¥20,000 per malam.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa:
              'なるほど。そのデポジットは後[あと]で返金[へんきん]されるのでしょうか？',
            guestReplyId:
              'Oh begitu. Apakah deposit tersebut akan dikembalikan nanti?',
          },
          {
            id: 'hk2-wrong-proc',
            textJa:
              '保証金[ほしょうきん]は1泊[ぱく]20,000円[えん]ですが、ホテルの手数料[てすうりょう]ですので戻[もど]りません。',
            textId:
              'Depositnya ¥20,000/malam, dan ini biaya admin hotel jadi tidak kembali.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -11,
            reactionExpression: 'angry',
            guestReplyJa:
              'えっ、デポジットなのに返金[へんきん]されないんですか？！本当[ほんとう]ですか？',
            guestReplyId:
              'Hah, padahal deposit masa tidak dikembalikan?! Yang benar saja?',
            mistakeExplanationId:
              '[Kesalahan SOP Deposit] Deposit (保証金 / デポジット) BUKAN biaya admin hangus—deposit wajib dikembalikan atau dipotong sesuai pemakaian tambahan saat check-out!',
            recommendedJa:
              'はい、1泊[ぱく]20,000円[えん]の保証金[ほしょうきん]をお預[あず]かりしております。',
            recommendedId:
              'Deposit akan dikembalikan saat check-out setelah dipotong pemakaian tambahan jika ada.',
          },
          {
            id: 'hk2-baito',
            textJa:
              'デポジットは1泊[ぱく]20,000円[えん]になりますが大丈夫[だいじょうぶ]ですか？',
            textId:
              'Bagian deposit-nya menjadi ¥20,000 per malam, tidak masalah kan?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa:
              'えっと…チェックアウト時[じ]に返[かえ]ってくるのでしょうか？',
            guestReplyId:
              'Umm... apakah itu dikembalikan saat check-out?',
            mistakeExplanationId:
              '[Baito Keigo] "〜の方", "〜になります", dan "大丈夫ですか" kurang formal untuk menjelaskan aturan uang jaminan.',
            recommendedJa:
              'はい、1泊[ぱく]20,000円[えん]の保証金[ほしょうきん]をお預[あず]かりしております。',
            recommendedId:
              'Kami menitipkan uang jaminan sebesar ¥20,000 per malam.',
          },
        ],
      },
      {
        id: 'step-open-2',
        stepRole: 'opening',
        waitFor: 'dialogue',
        guestLineJa:
          '追加利用[ついかりよう]がなければチェックアウト時[じ]に戻[もど]ってきますか？',
        guestLineId:
          'Jika tidak ada pemakaian tambahan, apakah uangnya kembali saat check-out?',
        expression: 'neutral',
        choices: [
          {
            id: 'hk2b-keigo',
            textJa:
              'はい、ご精算[せいさん]後[あと]に全額[ぜんがく]ご返金[へんきん]いたしますのでご安心[あんしん]くださいませ。',
            textId:
              'Ya, akan kami kembalikan penuh setelah penyelesaian check-out, jadi silakan tenang.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa:
              '安心[あんしん]しました！では2泊[はく]分[ぶん]の合計[ごうけい]はおいくらですか？',
            guestReplyId:
              'Lega mendengarnya! Jadi berapa totalnya untuk 2 malam?',
          },
          {
            id: 'hk2b-baito',
            textJa:
              'はい、使[つか]わなければそのまま返[かえ]ってくるので安心[あんしん]です！',
            textId: 'Ya, kalau tidak dipakai jadi bagian yang kembali kok, aman!',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa:
              'はあ…では2泊[はく]で全部[ぜんぶ]おいくらになりますか？',
            guestReplyId: 'Ya... jadi total semua untuk 2 malam berapa ya?',
            mistakeExplanationId:
              '[Baito Keigo] "返ってくる方になります" tidak pantas untuk layanan hotel.',
            recommendedJa:
              'はい、ご精算[せいさん]後[あと]に全額[ぜんがく]ご返金[へんきん]いたしますのでご安心[あんしん]くださいませ。',
            recommendedId:
              'Akan kami kembalikan saat check-out, jadi silakan merasa tenang.',
          },
          {
            id: 'hk2b-sonkeigo',
            textJa:
              'はい、お客様[きゃくさま]から私[わたくし]が全額[ぜんがく]をご返金[へんきん]なさいます。',
            textId:
              'Ya, saya sendiri mengembalikan (bentuk hormat untuk staf!) penuh.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa:
              'えっと…とにかく戻[もど]るんですね。合計[ごうけい]はいくらですか？',
            guestReplyId: 'Umm... pokoknya kembali ya. Totalnya berapa?',
            mistakeExplanationId:
              '[Salah Sonkeigo] Jangan gunakan "ご返金なさいます" untuk tindakan staf sendiri ("私が").',
            recommendedJa:
              'はい、ご精算[せいさん]後[あと]に全額[ぜんがく]ご返金[へんきん]いたしますのでご安心[あんしん]くださいませ。',
            recommendedId: 'Kami kembalikan secara penuh saat check-out.',
          },
        ],
      },
      {
        id: 'step-calc',
        stepRole: 'calculation',
        waitFor: 'dialogue',
        guestLineJa:
          'クラシックツイン1泊[ぱく]8万円[まんえん]2泊[はく]と、デポジット2泊分[はくぶん]で合計[ごうけい]はおいくらですか？',
        guestLineId:
          'Untuk Classic Twin ¥80,000 selama 2 malam dan deposit 2 malam, berapa totalnya?',
        expression: 'neutral',
        choices: [
          {
            id: 'hk2c-keigo',
            textJa:
              '室料[しつりょう]160,000円[えん]と保証金[ほしょうきん]40,000円[えん]で計[けい]200,000円[えん]でございます。',
            textId:
              'Kamar ¥160,000 ditambah deposit ¥40,000, sehingga totalnya ¥200,000.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa:
              '200,000円[えん]ですね。お支払[しはら]いはどうすればいいですか？',
            guestReplyId: '¥200,000 ya. Bagaimana saya harus membayarnya?',
          },
          {
            id: 'hk2c-math',
            textJa:
              '室料[しつりょう]160,000円[えん]とデポジット1泊[ぱく]20,000円[えん]で計[けい]180,000円[えん]です。',
            textId:
              'Kamar ¥160,000 ditambah deposit 1 malam ¥20,000, jadi totalnya ¥180,000.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -10,
            reactionExpression: 'confused',
            guestReplyJa:
              'あれ、2泊[はく]ならデポジットも40,000円[えん]で計[けい]200,000円[えん]では？',
            guestReplyId:
              'Lho, kalau 2 malam bukannya depositnya juga ¥40,000 sehingga total ¥200,000 ya?',
            mistakeExplanationId:
              '[Salah Hitung Deposit] Deposit adalah ¥20,000 PER MALAM × 2 malam = ¥40,000! Jadi ¥160,000 + ¥40,000 = ¥200,000.',
            recommendedJa:
              '室料[しつりょう]160,000円[えん]と保証金[ほしょうきん]40,000円[えん]で計[けい]200,000円[えん]でございます。',
            recommendedId:
              'Ditambah deposit 2 malam ¥40,000, totalnya adalah ¥200,000.',
          },
          {
            id: 'hk2c-time-baito',
            textJa:
              '全部[ぜんぶ]で200,000円[えん]になりますがよろしかったでしょうか。',
            textId:
              'Untuk semua bagiannya menjadi ¥200,000, apakah oke tadi?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa:
              'はい、200,000円[えん]ですね。支払[しはら]いはどうしますか？',
            guestReplyId: 'Ya, ¥200,000. Bagaimana cara membayarnya?',
            mistakeExplanationId:
              '[Salah Bentuk Waktu] Hindari kata lampau \'tadi\' saat menyebutkan total harga saat ini.',
            recommendedJa:
              '室料[しつりょう]160,000円[えん]と保証金[ほしょうきん]40,000円[えん]で計[けい]200,000円[えん]でございます。',
            recommendedId: 'Biaya kamar ¥160,000 dan deposit ¥40,000, sehingga totalnya ¥200,000.',
          },
        ],
      },
      {
        id: 'step-calc-2',
        stepRole: 'calculation',
        waitFor: 'dialogue',
        guestLineJa: '200,000円[えん]はクレジットカードで支払[しはら]えますか？',
        guestLineId: 'Bisakah saya membayar ¥200,000 dengan kartu kredit?',
        expression: 'neutral',
        choices: [
          {
            id: 'hk2c2-keigo',
            textJa:
              'はい、クレジットカードで承[うけたまわ]ります。カードをお預[あず]かりいたします。',
            textId:
              'Ya, kami proses dengan kartu kredit. Mohon izin kartu Anda.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa:
              '承知[しょうち]しました。こちらのカードでお願[ねが]いします。',
            guestReplyId: 'Dimengerti. Mohon diproses dengan kartu ini.',
          },
          {
            id: 'hk2c2-baito',
            textJa:
              'はい、カードで切[き]りますね！出[だ]してもらえますか？',
            textId: 'Ya, saya gesek bagian kartunya ya! Bisa dikeluarkan?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'はい…こちらのカードでお願[ねが]いします。',
            guestReplyId: 'Ya... tolong proses dengan kartu ini.',
            mistakeExplanationId:
              '[Baito Keigo] "カードの方で切りますね" terlalu kasual untuk kasir hotel.',
            recommendedJa: 'はい、クレジットカードで承[うけたまわ]ります。カードをお預[あず]かりいたします。',
            recommendedId: 'Ya, kami layani pembayaran kartu kredit Anda.',
          },
          {
            id: 'hk2c2-sonkeigo',
            textJa: 'はい、私[わたくし]がカードをご精算[せいさん]なされます。',
            textId: 'Ya, saya sendiri akan membayar (hormat!) kartu Anda.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: '払[はら]うのは私[わたし]ですよね？カードお願[ねが]いします。',
            guestReplyId: 'Yang membayar kan saya? Ini kartu saya.',
            mistakeExplanationId:
              '[Salah Subjek] Tamu yang membayar; gunakan "クレジットカードで承ります".',
            recommendedJa: 'はい、クレジットカードで承[うけたまわ]ります。カードをお預[あず]かりいたします。',
            recommendedId: 'Kami proses pembayaran kartu kredit Anda.',
          },
        ],
      },
      {
        id: 'step-2',
        stepRole: 'pms',
        waitFor: 'pms',
        guestLineJa:
          'それではこちらのカードで、2泊分[はくぶん]の決済[けっさい]をお願[ねが]いします。',
        guestLineId:
          'Kalau begitu mohon proses pembayaran untuk 2 malam dengan kartu ini.',
        expression: 'neutral',
        handsOverDocument: true,
        requiredPmsActions: [
          'CREATE_WALKIN',
          'ASSIGN_ROOM',
          'PROCESS_PAYMENT',
          'ISSUE_RECEIPT',
        ],
        pmsPromptHintId:
          'Buka PMS: Buat reservasi Double 禁煙 2 Malam di 予約一覧, pilih kamar Double 禁煙 di 客室管理, proses Kartu ¥200,000 (Kamar ¥160,000 + Deposit ¥40,000) & cetak struk di 会計・精算.',
      },
      {
        id: 'step-3',
        stepRole: 'closing',
        guestWaitingCueOnly: true,
        waitFor: 'dialogue',
        guestLineJa:
          '（領収書[りょうしゅうしょ]・デポジット明細[めいさい]のお渡[わた]しを待[ま]っている…）',
        guestLineId:
          'Menunggu staf menyerahkan rincian reservasi beserta bukti penitipan deposit ¥40,000...',
        expression: 'neutral',
        choices: [
          {
            id: 'hk2e-keigo',
            textJa:
              'ご宿泊[しゅくはく]と保証金[ほしょうきん]の明細[めいさい]をお渡[わた]しいたします。大切[たいせつ]にお持[も]ちくださいませ。',
            textId:
              'Berikut rincian kamar dan deposit Anda. Mohon disimpan dengan baik.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa:
              'とても分[わ]かりやすくて安心[あんしん]しました！ありがとうございます。',
            guestReplyId:
              'Penjelasannya sangat jelas sehingga saya tenang! Terima kasih banyak.',
          },
          {
            id: 'hk2e-baito',
            textJa:
              'こちらが明細[めいさい]になります。大切[たいせつ]にしてくださいね。',
            textId:
              'Yang ini menjadi bagian rinciannya. Dijaga baik-baik ya.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa:
              'はい…これを持[も]っていればいいんですね。ありがとう。',
            guestReplyId: 'Ya... cukup simpan ini kan ya. Terima kasih.',
            mistakeExplanationId:
              '[Baito Keigo] "明細の方になります" adalah Baito Keigo. Gunakan "明細をお渡しいたします".',
            recommendedJa:
              'ご宿泊[しゅくはく]と保証金[ほしょうきん]の明細[めいさい]をお渡[わた]しいたします。大切[たいせつ]にお持[も]ちくださいませ。',
            recommendedId:
              'Ini rincian deposit Anda.',
          },
          {
            id: 'hk2e-direction',
            textJa:
              'デポジットの明細[めいさい]をお預[あず]かりいたしますので、お休[やす]みください。',
            textId:
              'Saya terima (arah terbalik!) rincian depositnya, selamat beristirahat.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa:
              'え？明細[めいさい]は私[わたし]が受[う]け取[と]るんですよね…？ありがとう。',
            guestReplyId: 'Lho? Bukannya struk rinciannya untuk saya pegang?',
            mistakeExplanationId:
              '[Arah Terbalik] Struk rincian deposit diserahkan kepada tamu, bukan diterima staf.',
            recommendedJa:
              'ご宿泊[しゅくはく]と保証金[ほしょうきん]の明細[めいさい]をお渡[わた]しいたします。大切[たいせつ]にお持[も]ちくださいませ。',
            recommendedId: 'Ini rincian deposit dan konfirmasi reservasi Anda. Kami nantikan kedatangan Anda.',
          },
        ],
      },
    ],
    keyPhrases: [
      {
        phraseJa: '保証金[ほしょうきん]（デポジット）',
        phraseId: 'Uang jaminan / Deposit',
        contextId: 'Menjelaskan deposit per malam',
      },
      {
        phraseJa: 'ご返金[へんきん]いたします',
        phraseId: 'Akan kami kembalikan (Kenjougo)',
        contextId: 'Menjelaskan pengembalian deposit',
      },
    ],
  },

  // =========================================================================
  // 20. Reservation — Mountain View & Arrival Time Confirmation
  // =========================================================================
  {
    id: 'scn-hakuba-mountain-view',
    titleJa: 'マウンテンビュー指定[してい]予約[よやく]と到着[とうちゃく]時刻[じこく]確認[かくにん]',
    titleId: 'Reservasi: Permintaan Mountain View & Konfirmasi Jam Tiba',
    category: 'walkin',
    guestName: '{guest_name}',
    guestNameRuby: 'サラ・ミラー',
    archetype: 'foreign_tourist',
    preferredPayment: 'Card',
    memoSummaryId:
      'Tamu minta kamar Mountain View (高層階 5F+ & 静か Tenang) Double 禁煙 2 malam (¥60,000/mlm = ¥120,000, Kartu) & konfirmasi jam tiba pukul 16:00.',
    document: {
      docType: 'Passport',
      holderName: '{guest_name}',
      holderNameRuby: 'サラ・ミラー',
      documentNumber: 'PP-3319-5042',
      nationality: 'United Kingdom',
      expiryDate: '2030-05-12',
    },
    initialReservations: [],
    pmsExpectations: {
      roomType: 'Double',
      smoking: '禁煙',
      highFloor: true,
      quiet: true,
      nights: 2,
      customNightRate: 60000,
      roomPlanLabel: 'Twin Mountain View',
      paymentRequired: true,
      totalBill: 120000,
    },
    steps: [
      {
        id: 'step-1',
        stepRole: 'opening',
        waitFor: 'dialogue',
        guestLineJa:
          'こんにちは。高層階[こうそうかい]で静[しず]かな禁煙[きんえん]ツイン（山側[やまがわ]）に2泊[はく]予約[よやく]できますか？',
        guestLineId:
          'Halo. Bisakah saya memesan kamar Twin Non-Smoking tenang di lantai tinggi (Mountain View) untuk 2 malam?',
        expression: 'neutral',
        choices: [
          {
            id: 'hk3-keigo',
            textJa:
              '5階[かい]以上[いじょう]の静[しず]かなマウンテンビュー・禁煙[きんえん]ルームに空室[くうしつ]がございます。',
            textId:
              'Kamar Non-Smoking tenang dengan Mountain View di lantai 5 ke atas tersedia.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa:
              'よかった！予約[よやく]登録[とうろく]には何[なに]をお見[み]せすればよいですか？',
            guestReplyId:
              'Baguslah! Apa yang perlu saya tunjukkan untuk mendaftarkan reservasi?',
          },
          {
            id: 'hk3-wrong-proc',
            textJa:
              '空[あ]いていますが、階数[かいすう]や景観[けいかん]は当日[とうじつ]まで確約[かくやく]できません。',
            textId:
              'Kamar tersedia, tapi lantai dan pemandangannya tidak bisa dipastikan sebelum hari H.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -11,
            reactionExpression: 'confused',
            guestReplyJa:
              'えっ、今[いま]確認[かくにん]できないんですか？景観[けいかん]が大事[だいじ]なんですが…',
            guestReplyId:
              'Hah, tidak bisa dicek sekarang ya? Padahal pemandangan itu penting...',
            mistakeExplanationId:
              '[Pelanggaran SOP Reservasi] Cek rak kamar PMS untuk melihat kamar 5F–6F yang tersedia dan catat permintaan Mountain View dengan tepat!',
            recommendedJa:
              '5階[かい]以上[いじょう]の静[しず]かなマウンテンビュー・禁煙[きんえん]ルームに空室[くうしつ]がございます。',
            recommendedId: 'Kami dapat menyiapkan kamar tenang di lantai 5 ke atas.',
          },
          {
            id: 'hk3-sop-context',
            textJa:
              '喫煙[きつえん]ルームであれば高層階[こうそうかい]をご用意[ようい]できますが、禁煙[きんえん]は満室[まんしつ]です。',
            textId:
              'Saya melihat gunung (Sonkeigo keliru!) lalu Anda mengambil kamar yang tenang.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -10,
            reactionExpression: 'confused',
            guestReplyJa:
              'えっと…禁煙[きんえん]はないのですか？もう一回[かい]確認[かくにん]してもらえますか？',
            guestReplyId: 'Eh... benar tidak ada kamar Bebas Asap Rokok? Bisa cek ulang?',
            mistakeExplanationId:
              '[Salah Cek PMS] Pastikan ketersediaan kamar Bebas Asap Rokok di PMS sebelum menjawab penuh.',
            recommendedJa:
              '5階[かい]以上[いじょう]の静[しず]かなマウンテンビュー・禁煙[きんえん]ルームに空室[くうしつ]がございます。',
            recommendedId: 'Saya periksa ketersediaan kamar Mountain View Bebas Asap Rokok lantai 5 ke atas.',
          },
        ],
      },
      {
        id: 'step-open-2',
        stepRole: 'opening',
        waitFor: 'dialogue',
        guestLineJa: 'こちらで宿泊登録[しゅくはくとうろく]を進[すす]めていただけますか？',
        guestLineId: 'Bisakah saya lanjutkan pendaftaran reservasinya di sini?',
        expression: 'neutral',
        choices: [
          {
            id: 'hk3b-keigo',
            textJa:
              'はい、パスポートとご到着[とうちゃく]予定[よてい]時刻[じこく]をお伺[うかが]いできますでしょうか。',
            textId:
              'Ya, bolehkah saya melihat paspor dan mencatat perkiraan jam tiba Anda?',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa:
              'はい、パスポートです。16時[じ]ごろ到着[とうちゃく]予定[よてい]です。',
            guestReplyId:
              'Ya, ini paspor saya. Perkiraan tiba sekitar pukul 16:00.',
          },
          {
            id: 'hk3b-baito',
            textJa:
              'はい、パスポートと何時着[なんじちゃく]かも教[おし]えてもらっていいですか？',
            textId: 'Ya, boleh beri tahu bagian paspor dan tiba jam berapa ya?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa:
              'こちらパスポートです。16時[じ]ごろに着[つ]きます。',
            guestReplyId: 'Ini paspor saya. Saya tiba sekitar jam 16:00.',
            mistakeExplanationId:
              '[Baito Keigo] "パスポートの方" dan bahasa santai kurang tepat di meja resepsionis.',
            recommendedJa:
              'はい、パスポートとご到着[とうちゃく]予定[よてい]時刻[じこく]をお伺[うかが]いできますでしょうか。',
            recommendedId:
              'Bolehkah saya melihat paspor dan menanyakan perkiraan jam tiba Anda?',
          },
          {
            id: 'hk3b-direction',
            textJa:
              'パスポートを私[わたくし]がご提示[ていじ]いたしまして、16時[じ]に参[まい]られます。',
            textId: 'Saya sendiri yang menunjukkan paspor (terbalik!) lalu pergi jam 16:00.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa:
              '私[わたし]のパスポートですよね？こちらです、16時[じ]着[つ]き予定です。',
            guestReplyId: 'Maksudnya paspor saya kan? Ini, saya tiba jam 16:00.',
            mistakeExplanationId:
              '[Subjek Terbalik] Tamu yang menunjukkan paspor dan memberi tahu jam kedatangan mereka.',
            recommendedJa:
              'はい、パスポートとご到着[とうちゃく]予定[よてい]時刻[じこく]をお伺[うかが]いできますでしょうか。',
            recommendedId: 'Bolehkah saya memeriksa paspor dan menanyakan perkiraan jam tiba Anda?',
          },
        ],
      },
      {
        id: 'step-calc',
        stepRole: 'calculation',
        waitFor: 'dialogue',
        guestLineJa:
          'ツイン・マウンテンビュー1泊[ぱく]6万円[まんえん]で2泊[はく]だと、合計[ごうけい]はおいくらですか？',
        guestLineId:
          'Untuk Twin Mountain View ¥60,000/malam selama 2 malam, totalnya berapa ya?',
        expression: 'neutral',
        choices: [
          {
            id: 'hk3c-keigo',
            textJa:
              '1泊[ぱく]60,000円[えん]でございますので、2泊[はく]で合計[ごうけい]120,000円[えん]でございます。',
            textId:
              'Tarifnya ¥60,000 per malam, jadi untuk 2 malam totalnya ¥120,000.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa:
              '120,000円[えん]ですね。今[いま]カードで事前[じぜん]に払[はら]えますか？',
            guestReplyId:
              '¥120,000 ya. Bisakah saya bayar di muka pakai kartu sekarang?',
          },
          {
            id: 'hk3c-math',
            textJa:
              '1泊[ぱく]60,000円[えん]ですので、2泊[はく]で合計[ごうけい]100,000円[えん]でございます。',
            textId:
              'Karena ¥60,000 per malam, untuk 2 malam totalnya ¥100,000.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -10,
            reactionExpression: 'confused',
            guestReplyJa:
              'えっ、60,000円[えん]×2泊[はく]なら120,000円[えん]では？カードで払[はら]いますね。',
            guestReplyId:
              'Eh, ¥60,000 × 2 malam bukannya ¥120,000 ya? Saya bayar pakai kartu.',
            mistakeExplanationId:
              '[Salah Hitung Tagihan] 2 malam × ¥60,000 = ¥120,000, bukan ¥100,000.',
            recommendedJa:
              '1泊[ぱく]60,000円[えん]でございますので、2泊[はく]で合計[ごうけい]120,000円[えん]でございます。',
            recommendedId: 'Tarif ¥60,000/malam, jadi 2 malam total ¥120,000.',
          },
          {
            id: 'hk3c-time-baito',
            textJa:
              '2泊[はく]で120,000円[えん]になりますがよろしかったでしょうか。',
            textId:
              'Bagian 2 malamnya menjadi ¥120,000, apakah oke tadi?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa:
              'はい、120,000円[えん]ですね。カードで払[はら]えますか？',
            guestReplyId: 'Ya, ¥120,000. Bisa bayar pakai kartu?',
            mistakeExplanationId:
              '[Salah Bentuk Waktu] Hindari kata lampau \'tadi\' saat menyebutkan tarif kamar saat ini.',
            recommendedJa:
              '1泊[ぱく]60,000円[えん]でございますので、2泊[はく]で合計[ごうけい]120,000円[えん]でございます。',
            recommendedId: 'Tarif dua malam kamar Mountain View Twin Anda adalah ¥120,000.',
          },
        ],
      },
      {
        id: 'step-calc-2',
        stepRole: 'calculation',
        waitFor: 'dialogue',
        guestLineJa: '16時[じ]到着予定[とうちゃくよてい]で、カード決済[けっさい]をお願[ねが]いできますか？',
        guestLineId: 'Bisakah dicatat tiba jam 16:00 dan diproses pembayaran kartu?',
        expression: 'neutral',
        choices: [
          {
            id: 'hk3c2-keigo',
            textJa:
              'はい、16時[じ]ご到着[とうちゃく]にて承[うけたまわ]ります。カードをお預[あず]かりいたします。',
            textId:
              'Ya, kami catat kedatangan pukul 16:00. Mohon izin kartu kredit Anda.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa:
              'ありがとうございます！こちらのカードでお願[ねが]いします。',
            guestReplyId: 'Terima kasih! Mohon proses dengan kartu ini.',
          },
          {
            id: 'hk3c2-baito',
            textJa: 'はい、16時[じ]で登録[とうろく]しちゃいますね！カードどうぞ。',
            textId: 'Ya, langsung saya catat bagian jam 16:00 ya! Silakan kartunya.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'はい…カードをお願[ねが]いします。',
            guestReplyId: 'Ya... tolong proses kartu ini.',
            mistakeExplanationId:
              '[Baito Keigo] "登録しちゃいますね" terlalu santai di front desk.',
            recommendedJa: 'はい、16時[じ]ご到着[とうちゃく]にて承[うけたまわ]ります。カードをお預[あず]かりいたします。',
            recommendedId: 'Kami catat perkiraan kedatangan pukul 16:00.',
          },
          {
            id: 'hk3c2-sonkeigo',
            textJa: '16時[じ]に私[わたくし]がご到着[とうちゃく]いたしますのでカードをお願[ねが]いします。',
            textId: 'Jam 16:00 saya sendiri akan tiba (subjek terbalik!), mohon kartunya.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: '着[つ]くのは私[わたし]ですよね？カードこちらです。',
            guestReplyId: 'Yang tiba saya kan? Ini kartu saya.',
            mistakeExplanationId:
              '[Salah Subjek] Gunakan "16時のご到着にて承ります".',
            recommendedJa: 'はい、16時[じ]ご到着[とうちゃく]にて承[うけたまわ]ります。カードをお預[あず]かりいたします。',
            recommendedId: 'Kami catat kedatangan Anda pukul 16:00.',
          },
        ],
      },
      {
        id: 'step-2',
        stepRole: 'pms',
        waitFor: 'pms',
        guestLineJa:
          '高層階[こうそうかい]で静[しず]かな禁煙[きんえん]ルーム、カードで登録[とうろく]をお願[ねが]いします。',
        guestLineId:
          'Tolong daftarkan kamar Non-Smoking tenang di lantai tinggi dan proses pakai kartu ya.',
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
          'Buka PMS: Buat reservasi Double 禁煙 2 Malam (centang 高層階 & 静かな部屋) di 予約一覧, verifikasi Paspor di 本人確認, pilih kamar 503 atau 603 di 客室管理, proses Kartu ¥120,000 & cetak struk di 会計・精算.',
      },
      {
        id: 'step-3',
        stepRole: 'closing',
        guestWaitingCueOnly: true,
        waitFor: 'dialogue',
        guestLineJa:
          '（パスポートの返却[へんきゃく]とマウンテンビュー予約確認書[よやくかくにんしょ]を待[ま]っている…）',
        guestLineId:
          'Menunggu staf mengembalikan paspor, bukti reservasi Mountain View, dan menutup layanan...',
        expression: 'neutral',
        choices: [
          {
            id: 'hk3e-keigo',
            textJa:
              'パスポートをお返[かえ]しし、ご予約[よやく]確認書[かくにんしょ]をお渡[わた]しいたします。16時[じ]にお待[ま]ちしております。',
            textId:
              'Berikut paspor dan konfirmasi Anda. Kami nantikan pukul 16:00.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa:
              '白馬[はくば]の山[やま]を見[み]るのがとても楽[たの]しみです！ありがとうございました！',
            guestReplyId:
              'Saya sangat tidak sabar melihat pemandangan gunung Hakuba! Terima kasih banyak!',
          },
          {
            id: 'hk3e-baito',
            textJa:
              'パスポートはお返[かえ]しになります。16時[じ]にお待[ま]ちしてますね。',
            textId:
              'Bagian paspornya dikembalikan ya. Kami tunggu jam 16:00 ya.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa:
              'あ、はい…ありがとう。',
            guestReplyId: 'Oh ya... terima kasih.',
            mistakeExplanationId:
              '[Baito Keigo] "パスポートの方お返しになります" menggunakan Baito Keigo. Gunakan "パスポートをお返しいたします".',
            recommendedJa:
              'パスポートをお返[かえ]しし、ご予約[よやく]確認書[かくにんしょ]をお渡[わた]しいたします。16時[じ]にお待[ま]ちしております。',
            recommendedId:
              'Saya kembalikan paspor Anda. Kami nantikan kedatangan Anda pukul 16:00.',
          },
          {
            id: 'hk3e-direction',
            textJa:
              'パスポートをお預[あず]かりいたしましたので、16時[じ]にお待[ま]ちしております。',
            textId:
              'Paspor sudah saya terima (padahal dikembalikan!), jam 16:00 saya tiba.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa:
              'えっ、パスポート返[かえ]してもらえますか…？ありがとう。',
            guestReplyId: 'Lho, bukannya paspor saya harus dikembalikan?',
            mistakeExplanationId:
              '[Arah Terbalik] Kembalikan paspor dan serahkan konfirmasi reservasi kepada tamu.',
            recommendedJa:
              'パスポートをお返[かえ]しし、ご予約[よやく]確認書[かくにんしょ]をお渡[わた]しいたします。16時[じ]にお待[ま]ちしております。',
            recommendedId: 'Ini paspor Anda kembali bersama konfirmasi reservasi. Sampai jumpa pukul 16:00.',
          },
        ],
      },
    ],
    keyPhrases: [
      {
        phraseJa: '高層階[こうそうかい]のマウンテンビュー',
        phraseId: 'Kamar Mountain View di lantai tinggi',
        contextId: 'Permintaan pemandangan gunung Hakuba',
      },
      {
        phraseJa: 'お越[こ]しをお待[ま]ち申[もう]し上[あ]げております',
        phraseId: 'Kami menantikan kedatangan Anda (Keigo tinggi)',
        contextId: 'Menutup konfirmasi reservasi',
      },
    ],
  },

  // =========================================================================
  // 21. Check-In — Prepaid Room + Card Pre-Authorization & Hakuba Facilities
  // =========================================================================
  {
    id: 'scn-hakuba-checkin-preauth',
    titleJa: '事前決済[じぜんけっさい]チェックイン・カード事前承認[じぜんしょうにん]と館内[かんない]案内[あんない]',
    titleId: 'Check-In: Kamar Pre-paid + Pre-Auth Kartu & Info Fasilitas Hakuba',
    category: 'smooth_checkin',
    guestName: '{guest_name}',
    guestNameRuby: 'エミリー・チェン',
    archetype: 'foreign_tourist',
    preferredPayment: 'Card',
    memoSummaryId:
      'Kamar Pre-paid (事前決済済), namun perlu Pre-Auth Kartu ¥20,000 untuk jaminan room charge (restoran/rental), verifikasi Paspor, pilih kamar Double 禁煙, lalu jelaskan fasilitas (朝食1F, 温泉2F, ロッカー1F, Check-out 11:00).',
    document: {
      docType: 'Passport',
      holderName: '{guest_name}',
      holderNameRuby: 'エミリー・チェン',
      documentNumber: 'PP-8402-1920',
      nationality: 'Canada',
      expiryDate: '2029-11-30',
    },
    initialReservations: [
      {
        id: 'res-hk-preauth',
        bookingCode: 'OM-4201',
        guestName: '{guest_name}',
        guestNameRuby: 'エミリー・チェン',
        roomType: 'Double',
        smoking: '禁煙',
        nights: 2,
        highFloorRequested: false,
        quietRequested: false,
        checkInStatus: 'Pending',
        prepaid: true,
        customNightRate: 80000,
        roomPlanLabel: 'Classic Twin (Pre-paid)',
        extras: [],
        note: 'Kamar Pre-paid. Wajib Pre-Auth Kartu ¥20,000 untuk jaminan room charge.',
      },
    ],
    activeReservationId: 'res-hk-preauth',
    pmsExpectations: {
      roomType: 'Double',
      smoking: '禁煙',
      highFloor: false,
      quiet: false,
      nights: 2,
      customNightRate: 80000,
      roomPlanLabel: 'Classic Twin (Pre-paid)',
      isDepositPreAuthOnly: true,
      depositAmount: 20000,
      paymentRequired: true,
      totalBill: 0,
    },
    steps: [
      {
        id: 'step-1',
        stepRole: 'opening',
        waitFor: 'dialogue',
        guestLineJa:
          'こんにちは、チェックインをお願[ねが]いします。オンラインで事前[じぜん]に支払[しはら]いを済[す]ませています。',
        guestLineId:
          'Halo, saya ingin check-in. Saya sudah membayar kamar secara online di muka.',
        expression: 'neutral',
        choices: [
          {
            id: 'hk4-keigo',
            textJa:
              'いらっしゃいませ。事前決済済[じぜんけっさいず]みでございますね。パスポートを拝見[はいけん]できますでしょうか。',
            textId:
              'Selamat datang. Pembayaran sudah lunas ya. Bolehkah saya memeriksa paspor Anda?',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa:
              'はい、こちらパスポートです。保証用[ほしょうよう]のカードも必要[ひつよう]ですか？',
            guestReplyId:
              'Ya, ini paspor saya. Apakah kartu untuk jaminan juga diperlukan?',
          },
          {
            id: 'hk4-wrong-proc',
            textJa:
              '事前決済済[じぜんけっさいず]みですのでパスポート確認[かくにん]は不要[ふよう]です。すぐ鍵[かぎ]をお渡[わた]しします。',
            textId:
              'Karena sudah pre-paid, cek paspor tidak diperlukan. Langsung saya beri kuncinya.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -12,
            reactionExpression: 'confused',
            guestReplyJa:
              'えっ、外国人[がいこくじん]のパスポート確認[かくにん]はいらないんですか？念[ねん]のため出[だ]しますね。',
            guestReplyId:
              'Hah, cek paspor turis asing tidak perlu ya? Ini saya keluarkan saja.',
            mistakeExplanationId:
              '[Pelanggaran Hukum] Paspor tamu asing WAJIB diperiksa sesuai 旅館業法!',
            recommendedJa:
              'いらっしゃいませ。事前決済済[じぜんけっさいず]みでございますね。パスポートを拝見[はいけん]できますでしょうか。',
            recommendedId: 'Sesuai hukum, kami memeriksa paspor Anda.',
          },
          {
            id: 'hk4-sonkeigo',
            textJa:
              'パスポートを私[わたくし]がご覧[らん]になられますのでお出[だ]しくださいませ。',
            textId:
              'Saya sendiri melihat paspor (Sonkeigo keliru!), silakan keluarkan.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa:
              'えっと…こちらパスポートです。カードも出[だ]しますか？',
            guestReplyId: 'Umm... ini paspornya. Kartu juga perlu?',
            mistakeExplanationId:
              '[Salah Sonkeigo vs Kenjougo] "ご覧になられます" salah subjek. Gunakan "拝見いたします".',
            recommendedJa:
              'いらっしゃいませ。事前決済済[じぜんけっさいず]みでございますね。パスポートを拝見[はいけん]できますでしょうか。',
            recommendedId:
              'Bolehkah saya memeriksa paspor Anda?',
          },
        ],
      },
      {
        id: 'step-open-2',
        stepRole: 'opening',
        waitFor: 'dialogue',
        guestLineJa: 'パスポートと別[べつ]にクレジットカードの提示[ていじ]も必要[ひつよう]ですか？',
        guestLineId: 'Selain paspor, apakah perlu menunjukkan kartu kredit juga?',
        expression: 'neutral',
        choices: [
          {
            id: 'hk4b-keigo',
            textJa:
              'はい、館内利用保証[かんないりようほしょう]のためクレジットカードをご提示[ていじ]いただけますでしょうか。',
            textId:
              'Ya, untuk jaminan pemakaian fasilitas hotel, bolehkah melihat kartu kredit Anda?',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa:
              'こちらカードです。おいくらほど仮押[かりお]さえされますか？',
            guestReplyId: 'Ini kartu saya. Berapa nominal pre-auth yang ditahan?',
          },
          {
            id: 'hk4b-sop',
            textJa: '事前決済済[じぜんけっさいず]みですのでカードのご提示[ていじ]は一切不要[いっさいふよう]でございます。',
            textId: 'Karena sudah pre-paid, kartu kredit sama sekali tidak diperlukan.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -11,
            reactionExpression: 'confused',
            guestReplyJa: 'え、お部屋付[へやづ]けの保証[ほしょう]もいらないんですか？一応[いちおう]出[だ]しますね。',
            guestReplyId: 'Eh, jaminan room charge tidak perlu? Untuk jaga-jaga ini kartu saya.',
            mistakeExplanationId:
              '[Pelanggaran SOP] Properti mewajibkan Pre-Auth kartu kredit ¥20,000 untuk jaminan room charge.',
            recommendedJa: 'はい、館内利用保証[かんないりようほしょう]のためクレジットカードをご提示[ていじ]いただけますでしょうか。',
            recommendedId: 'Kami meminta kartu kredit sebagai jaminan fasilitas hotel.',
          },
          {
            id: 'hk4b-time-baito',
            textJa: 'はい、カードも一応[いちおう]もらってもよろしかったでしょうか。',
            textId: 'Ya, boleh minta bagian kartunya sekalian tadi?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'こちらカードです。いくら抑[おさ]えられますか？',
            guestReplyId: 'Ini kartunya. Berapa jumlah yang ditahan?',
            mistakeExplanationId:
              '[Salah Bentuk Waktu] Hindari kata lampau \'tadi\' saat meminta kartu untuk jaminan.',
            recommendedJa: 'はい、館内利用保証[かんないりようほしょう]のためクレジットカードをご提示[ていじ]いただけますでしょうか。',
            recommendedId: 'Bolehkah saya meminjam kartu kredit Anda untuk jaminan sementara?',
          },
        ],
      },
      {
        id: 'step-calc',
        stepRole: 'calculation',
        waitFor: 'dialogue',
        guestLineJa:
          'カード事前承認[じぜんしょうにん]（プリオーソリ）はおいくらで、何[なに]の保証[ほしょう]ですか？',
        guestLineId:
          'Berapa nominal pre-authorization kartu kreditnya, dan untuk jaminan apa ya?',
        expression: 'neutral',
        choices: [
          {
            id: 'hk4c-keigo',
            textJa:
              'レストランやスキー利用[りよう]の保証[ほしょう]として20,000円[えん]を事前承認[じぜんしょうにん]いたします。',
            textId:
              'Kami menahan sementara ¥20,000 sebagai jaminan restoran dan rental ski.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa:
              'なるほど。もし追加[ついか]利用[りよう]しなかったらどうなりますか？',
            guestReplyId:
              'Oh begitu. Bagaimana jika saya tidak memakai layanan tambahan?',
          },
          {
            id: 'hk4c-math',
            textJa:
              '事前決済済[じぜんけっさいず]みですが、もう一度宿泊代[いちどしゅくはくだい]160,000円[えん]を引[ひ]き落[お]としいたします。',
            textId:
              'Walau sudah pre-paid, kami akan menagih ulang biaya menginap ¥160,000.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -10,
            reactionExpression: 'angry',
            guestReplyJa:
              'えっ、もう支払[しはら]ったのに二重[にじゅう]請求[せいきゅう]ですか？！20,000円[えん]では？',
            guestReplyId:
              'Hah, kan sudah bayar masa ditagih dua kali?! Bukannya ¥20,000?',
            mistakeExplanationId:
              '[Salah Prosedur Kasir] Tamu Pre-paid TIDAK ditagih biaya kamar lagi! Cukup Pre-Auth jaminan ¥20,000.',
            recommendedJa:
              'レストランやスキー利用[りよう]の保証[ほしょう]として20,000円[えん]を事前承認[じぜんしょうにん]いたします。',
            recommendedId:
              'Kamar sudah lunas, jadi kami hanya menahan sementara ¥20,000.',
          },
          {
            id: 'hk4c-baito',
            textJa:
              '仮押[かりお]さえで20,000円[えん]になりますがよろしいですか。',
            textId:
              'Bagian penahanan sementaranya menjadi ¥20,000, apakah oke tadi?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa:
              'あ、はい…使[つか]わなければどうなりますか？',
            guestReplyId: 'Oh ya... kalau tidak dipakai bagaimana?',
            mistakeExplanationId:
              '[Baito Keigo] Hindari "〜の方" dan "〜よろしかったでしょうか".',
            recommendedJa:
              'レストランやスキー利用[りよう]の保証[ほしょう]として20,000円[えん]を事前承認[じぜんしょうにん]いたします。',
            recommendedId:
              'Pre-authorization sebesar ¥20,000 sebagai jaminan restoran dan fasilitas.',
          },
        ],
      },
      {
        id: 'step-calc-2',
        stepRole: 'calculation',
        waitFor: 'dialogue',
        guestLineJa: '追加[ついか]で使[つか]わなければ、その20,000円[えん]は引[ひ]き落[お]とされませんか？',
        guestLineId: 'Jika saya tidak memakainya, apakah ¥20,000 itu tidak terpotong?',
        expression: 'neutral',
        choices: [
          {
            id: 'hk4c2-keigo',
            textJa:
              'はい、お部屋[へや]代[だい]は精算済[せいさんず]みですので、追加[ついか]がなければ解除[かいじょ]されます。',
            textId:
              'Ya, kamar sudah ¥0 (lunas), jadi jika tanpa tambahan akan dilepas penuh.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa:
              'わかりました、安心[あんしん]です。では20,000円[えん]の事前承認[じぜんしょうにん]をお願[ねが]いします。',
            guestReplyId:
              'Mengerti, lega mendengarnya. Silakan proses pre-auth ¥20,000.',
          },
          {
            id: 'hk4c2-wrong-proc',
            textJa: 'いいえ、事前承認[じぜんしょうにん]でも使[つか]わない場合[ばあい]は手数料[てすうりょう]としてそのまま頂戴[ちょうだい]します。',
            textId: 'Tidak, jika tidak dipakai tetap kami potong sebagai biaya administrasi.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -10,
            reactionExpression: 'angry',
            guestReplyJa: 'えっ、使[つか]わなくても戻[もど]らないんですか？！',
            guestReplyId: 'Hah, walau tidak dipakai tetap tidak kembali?!',
            mistakeExplanationId:
              '[Kesalahan SOP Pre-Auth] Jika tidak ada tambahan, pre-auth ¥20,000 dilepas 100% tanpa potongan.',
            recommendedJa: 'はい、お部屋[へや]代[だい]は精算済[せいさんず]みですので、追加[ついか]がなければ解除[かいじょ]されます。',
            recommendedId: 'Jika tanpa tambahan, penahanan akan dilepas penuh, silakan tenang.',
          },
          {
            id: 'hk4c2-baito',
            textJa: '使[つか]わなければ勝手[かって]にキャンセルになりますので大丈夫[だいじょうぶ]ですよ！',
            textId: 'Kalau tidak dipakai otomatis batal sendiri kok, aman!',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'はあ…では事前承認[じぜんしょうにん]をお願[ねが]いします。',
            guestReplyId: 'Ya... silakan proses pre-auth-nya.',
            mistakeExplanationId:
              '[Terlalu Kasual] "勝手にキャンセル" dan "大丈夫ですよ" kurang meyakinkan.',
            recommendedJa: 'はい、お部屋[へや]代[だい]は精算済[せいさんず]みですので、追加[ついか]がなければ解除[かいじょ]されます。',
            recommendedId: 'Jika tidak ada pemakaian tambahan, penahanan akan langsung dilepas.',
          },
        ],
      },
      {
        id: 'step-2',
        stepRole: 'pms',
        waitFor: 'pms',
        guestLineJa:
          'パスポートとクレジットカードです。チェックインをお願[ねが]いします。',
        guestLineId:
          'Ini paspor dan kartu kredit saya. Mohon proses check-in-nya.',
        expression: 'neutral',
        handsOverDocument: true,
        requiredPmsActions: [
          'VERIFY_ID',
          'ASSIGN_ROOM',
          'PROCESS_PAYMENT',
          'ISSUE_RECEIPT',
        ],
        pmsPromptHintId:
          'Buka PMS: Verifikasi Paspor di 本人確認, pilih kamar Double 禁煙 bersih di 客室管理, proses Pre-Auth Kartu ¥20,000 & cetak slip di 会計・精算.',
      },
      {
        id: 'step-3',
        stepRole: 'closing',
        guestWaitingCueOnly: true,
        waitFor: 'dialogue',
        guestLineJa:
          '（ルームキーのお渡[わた]しと朝食[ちょうしょく]・温泉[おんせん]のご案内[あんない]を待[ま]っている…）',
        guestLineId:
          'Menunggu staf menyerahkan kartu kunci kamar serta menginformasikan jam sarapan dan onsen...',
        expression: 'neutral',
        choices: [
          {
            id: 'hk4e-keigo',
            textJa:
              '鍵[かぎ]をお渡[わた]しいたします。ご朝食[ちょうしょく]は1階[かい]で7時[じ]から、温泉[おんせん]は2階[かい]で15時[じ]〜22時[じ]・6時[じ]〜10時[じ]でございます。',
            textId:
              'Ini kunci Anda. Sarapan di 1F pukul 07:00, Onsen di 2F pukul 15–22 & 06–10.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa:
              'わかりました！温泉[おんせん]タオルやロッカー・チェックアウトも教[おし]えてもらえますか？',
            guestReplyId:
              'Mengerti! Bisakah beri tahu aturan handuk onsen, loker ski, dan jam check-out juga?',
          },
          {
            id: 'hk4e-baito',
            textJa:
              'こちらがキーになります。朝食[ちょうしょく]は1階[かい]、温泉[おんせん]は2階[かい]ですのでどうぞ！',
            textId:
              'Yang ini menjadi bagian kuncinya. Sarapan di 1F, onsen di 2F silakan!',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa:
              'あ、はい…時間[じかん]とかタオルやロッカーはどうなっていますか？',
            guestReplyId:
              'Oh ya... bagaimana jam buka, handuk, dan lokernya?',
            mistakeExplanationId:
              '[Baito Keigo & Info Kurang] Memakai "〜の方になります" dan melewatkan jam operasional Breakfast (07:00) dan Onsen (15-22/06-10).',
            recommendedJa:
              '鍵[かぎ]をお渡[わた]しいたします。ご朝食[ちょうしょく]は1階[かい]で7時[じ]から、温泉[おんせん]は2階[かい]で15時[じ]〜22時[じ]・6時[じ]〜10時[じ]でございます。',
            recommendedId:
              'Sarapan di 1F mulai 07:00, dan Onsen di 2F pukul 15:00–22:00 & 06:00–10:00.',
          },
          {
            id: 'hk4e-direction',
            textJa:
              '鍵[かぎ]をお預[あず]かりいたします。どうぞごゆっくりお寛[くつろ]ぎくださいませ。',
            textId:
              'Saya sendiri yang mandi di onsen 2F (Sonkeigo keliru!), ini kunci kamar Anda.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa:
              'えっ？キーは私[わたし]にくださるんですよね？タオルはどうですか？',
            guestReplyId: 'Lho? Kuncinya diberikan kepada saya kan? Bagaimana soal handuk?',
            mistakeExplanationId:
              '[Arah Terbalik] Gunakan ungkapan menyerahkan kunci kepada tamu saat check-in.',
            recommendedJa:
              '鍵[かぎ]をお渡[わた]しいたします。ご朝食[ちょうしょく]は1階[かい]で7時[じ]から、温泉[おんせん]は2階[かい]で15時[じ]〜22時[じ]・6時[じ]〜10時[じ]でございます。',
            recommendedId: 'Ini kunci Anda. Sarapan 1F jam 07:00, Onsen 2F jam 15:00–22:00 & 06:00–10:00.',
          },
        ],
      },
      {
        id: 'step-close-2',
        stepRole: 'closing',
        waitFor: 'dialogue',
        guestLineJa:
          '温泉[おんせん]のタオルと1階[かい]スキーロッカー・チェックアウト時刻[じこく]も教[おし]えていただけますか？',
        guestLineId:
          'Bisakah Anda jelaskan soal handuk onsen, loker ski 1F, dan jam check-out juga?',
        expression: 'neutral',
        choices: [
          {
            id: 'hk4e2-keigo',
            textJa:
              'お部屋[へや]のタオルをご持参[じさん]くださいませ。1階[かい]ロッカーは鍵[かぎ]で開錠[かいじょう]でき、チェックアウトは11時[じ]でございます。',
            textId:
              'Bawa handuk dari kamar, loker 1F dibuka dengan kunci kamar, dan check-out pukul 11:00.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa:
              'すごく丁寧[ていねい]な説明[せつめい]で全部[ぜんぶ]よく分[わ]かりました！ありがとうございます！',
            guestReplyId:
              'Penjelasannya sangat lengkap dan mudah dipahami! Terima kasih banyak!',
          },
          {
            id: 'hk4e2-baito',
            textJa:
              'タオルは部屋[へや]からで、ロッカー1階[かい]、チェックアウトは11時[じ]になります！',
            textId:
              'Handuk dari kamar, loker di 1F, check-out menjadi bagian jam 11:00 ya!',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa:
              'はい…わかりました。',
            guestReplyId: 'Ya... mengerti.',
            mistakeExplanationId:
              '[Baito Keigo] Hindari "11時の方になります". Gunakan "〜でございます".',
            recommendedJa:
              'お部屋[へや]のタオルをご持参[じさん]くださいませ。1階[かい]ロッカーは鍵[かぎ]で開錠[かいじょう]でき、チェックアウトは11時[じ]でございます。',
            recommendedId:
              'Harap bawa handuk dari kamar. Check-out pukul 11:00.',
          },
          {
            id: 'hk4e2-sonkeigo',
            textJa:
              '温泉[おんせん]はお部屋[へや]から私[わたくし]がタオルをご持参[じさん]なさいます。',
            textId:
              'Saya sendiri (hormat!) yang membawakan handuk dari kamar ke onsen.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa:
              'え？タオルは私[わたし]が持[も]っていくんですよね…？',
            guestReplyId: 'Eh? Handuknya saya yang bawa kan...?',
            mistakeExplanationId:
              '[Salah Subjek] "ご持参ください" untuk meminta tamu membawa handuknya sendiri.',
            recommendedJa:
              'お部屋[へや]のタオルをご持参[じさん]くださいませ。1階[かい]ロッカーは鍵[かぎ]で開錠[かいじょう]でき、チェックアウトは11時[じ]でございます。',
            recommendedId: 'Silakan membawa handuk dari kamar Anda.',
          },
        ],
      },
    ],
    keyPhrases: [
      {
        phraseJa: '事前承認[じぜんしょうにん]（プリオーソリ）',
        phraseId: 'Pre-authorization kartu kredit',
        contextId: 'Jaminan room charge saat check-in',
      },
      {
        phraseJa: 'お部屋[へや]のタオルをご持参[じさん]ください',
        phraseId: 'Harap bawa handuk dari kamar Anda',
        contextId: 'Aturan 2F Onsen Hakuba',
      },
      {
        phraseJa: 'スキーロッカー',
        phraseId: 'Loker perlengkapan ski (1F)',
        contextId: 'Dibuka memakai kartu kunci kamar',
      },
    ],
  },

  // =========================================================================
  // 22. Check-In — Pay-at-Property + Cash Settlement & Facilities
  // =========================================================================
  {
    id: 'scn-hakuba-checkin-payhere',
    titleJa: '現地決済[げんちけっさい]チェックイン（現金精算[げんきんせいさん]・館内[かんない]案内[あんない]）',
    titleId: 'Check-In: Bayar di Tempat (Tunai ¥60,000) & Info Fasilitas',
    category: 'smooth_checkin',
    guestName: '{guest_name}',
    guestNameRuby: '{guest_name}',
    archetype: 'salaryman',
    preferredPayment: 'Cash',
    cashTendered: 70000,
    memoSummaryId:
      'Tamu bayar di tempat: Twin Bedroom 1 malam (¥60,000) bayar tunai ¥70,000 (kembalian ¥10,000). Verifikasi ID, pilih kamar Double 禁煙, proses Cash & jelaskan fasilitas Hakuba.',
    document: {
      docType: 'DriverLicense',
      holderName: '{guest_name}',
      holderNameRuby: '{guest_name}',
      documentNumber: 'JP-5023-7781',
      nationality: 'Japan',
      expiryDate: '2029-12-01',
    },
    initialReservations: [
      {
        id: 'res-hk-payhere',
        bookingCode: 'OM-4518',
        guestName: '{guest_name}',
        guestNameRuby: '{guest_name}',
        roomType: 'Double',
        smoking: '禁煙',
        nights: 1,
        highFloorRequested: false,
        quietRequested: false,
        checkInStatus: 'Pending',
        prepaid: false,
        customNightRate: 60000,
        roomPlanLabel: 'Twin Bedroom',
        extras: [],
        note: 'Bayar di Hotel (現地決済) · Tunai',
      },
    ],
    activeReservationId: 'res-hk-payhere',
    pmsExpectations: {
      roomType: 'Double',
      smoking: '禁煙',
      highFloor: false,
      quiet: false,
      nights: 1,
      customNightRate: 60000,
      roomPlanLabel: 'Twin Bedroom',
      paymentRequired: true,
      totalBill: 60000,
    },
    steps: [
      {
        id: 'step-1',
        stepRole: 'opening',
        waitFor: 'dialogue',
        guestLineJa:
          'こんばんは、チェックインをお願[ねが]いします。現地決済[げんちけっさい]で予約[よやく]しています。',
        guestLineId:
          'Selamat malam, saya ingin check-in. Reservasi saya bayar di tempat.',
        expression: 'neutral',
        handsOverDocument: true,
        choices: [
          {
            id: 'hk5-keigo',
            textJa:
              'いらっしゃいませ。お名前[なまえ]とご身分証[みぶんしょう]を拝見[はいけん]できますでしょうか。',
            textId:
              'Selamat datang. Boleh saya tanya nama dan lihat identitas Anda?',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa:
              '{guest_name}です。こちら免許証[めんきょしょう]です、予約[よやく]を確認[かくにん]できますか？',
            guestReplyId:
              'Saya {guest_name}. Ini SIM saya, bisakah cek reservasi saya?',
          },
          {
            id: 'hk5-time-baito',
            textJa:
              'お名前[なまえ]と免許証[めんきょしょう]をいただいてもよろしかったでしょうか。',
            textId:
              'Boleh minta nama dan bagian SIM-nya tadi?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa:
              'あ、{guest_name}です。こちら免許証[めんきょしょう]です。',
            guestReplyId: 'Oh, baik. Ini SIM saya.',
            mistakeExplanationId:
              '[Salah Bentuk Waktu] Hindari kata lampau \'tadi\' saat baru meminta nama dan identitas.',
            recommendedJa:
              'いらっしゃいませ。お名前[なまえ]とご身分証[みぶんしょう]を拝見[はいけん]できますでしょうか。',
            recommendedId: 'Selamat datang! Bolehkah saya mengetahui nama dan memeriksa identitas Anda?',
          },
          {
            id: 'hk5-sonkeigo',
            textJa:
              'ただいま私[わたくし]が免許証[めんきょしょう]をご覧[らん]になられます。',
            textId:
              'Sekarang saya sendiri melihat (Sonkeigo untuk staf!) SIM Anda.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa:
              'はい、こちら免許証[めんきょしょう]です。予約[よやく]は入[はい]っていますか？',
            guestReplyId: 'Ya, ini SIM saya. Apakah reservasinya sudah masuk?',
            mistakeExplanationId:
              '[Salah Sonkeigo vs Kenjougo] "ご覧になる" hanya untuk tamu. Untuk tindakan staf, gunakan "拝見いたします".',
            recommendedJa:
              'いらっしゃいませ。お名前[なまえ]とご身分証[みぶんしょう]を拝見[はいけん]できますでしょうか。',
            recommendedId: 'Sekarang akan saya periksa kartu identitas Anda.',
          },
        ],
      },
      {
        id: 'step-open-2',
        stepRole: 'opening',
        waitFor: 'dialogue',
        guestLineJa: '現地決済[げんちけっさい]のツイン1泊[ぱく]で予約[よやく]が入[はい]っていますでしょうか？',
        guestLineId: 'Apakah reservasi Twin 1 malam bayar di tempat saya sudah terdaftar?',
        expression: 'neutral',
        choices: [
          {
            id: 'hk5b-keigo',
            textJa:
              '{guest_name}様[さま]、現地決済[げんちけっさい]のツイン1泊[ぱく]でご予約[よやく]を承[うけたまわ]っております。',
            textId:
              '{guest_honorific} {guest_name}, reservasi Twin 1 malam bayar di tempat Anda sudah terdaftar.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa:
              'よかったです！1泊[ぱく]の合計[ごうけい]はおいくらになりますか？',
            guestReplyId: 'Syukurlah! Berapa total biaya untuk 1 malamnya?',
          },
          {
            id: 'hk5b-wrong-proc',
            textJa:
              '現地決済[げんちけっさい]は現金[げんきん]のみですので他[ほか]の予約[よやく]は無効[むこう]でございます。',
            textId:
              'Bayar di tempat hanya menerima tunai, selain itu reservasinya tidak berlaku.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -11,
            reactionExpression: 'angry',
            guestReplyJa: 'えっ、私[わたし]は現金[げんきん]で払[はら]うつもりですが…合計[ごうけい]いくらですか？',
            guestReplyId: 'Eh, saya memang mau bayar tunai kok... totalnya berapa?',
            mistakeExplanationId:
              '[Pelanggaran SOP] Reservasi現地決済 sah dan bisa dibayar tunai maupun kartu.',
            recommendedJa:
              '{guest_name}様[さま]、現地決済[げんちけっさい]のツイン1泊[ぱく]でご予約[よやく]を承[うけたまわ]っております。',
            recommendedId: 'Kami mencatat reservasi bayar di tempat Anda.',
          },
          {
            id: 'hk5b-baito',
            textJa:
              '{guest_name}さん、現地払[げんちばら]いのツイン1泊[ぱく]になります。',
            textId:
              '{guest_name}, ini menjadi bagian Twin 1 malam bayar di tempat.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'はい…1泊[ぱく]おいくらですか？',
            guestReplyId: 'Ya... 1 malamnya berapa?',
            mistakeExplanationId:
              '[Baito Keigo] Gunakan "-様" untuk tamu serta "ご予約を承っております", hindari "〜の方になります".',
            recommendedJa:
              '{guest_name}様[さま]、現地決済[げんちけっさい]のツイン1泊[ぱく]でご予約[よやく]を承[うけたまわ]っております。',
            recommendedId: '{guest_honorific} {guest_name}, reservasi Twin 1 malam bayar di tempat Anda sudah tercatat.',
          },
        ],
      },
      {
        id: 'step-calc',
        stepRole: 'calculation',
        waitFor: 'dialogue',
        guestLineJa:
          'ツインベッドルーム1泊[ぱく]は合計[ごうけい]おいくらですか？',
        guestLineId:
          'Berapa total harga untuk Twin Bedroom 1 malamnya?',
        expression: 'neutral',
        choices: [
          {
            id: 'hk5c-keigo',
            textJa:
              'ツインベッドルーム1泊[ぱく]で合計[ごうけい]60,000円[えん]でございます。',
            textId:
              'Total untuk Twin Bedroom 1 malam adalah ¥60,000.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa:
              '60,000円[えん]ですね。現金[げんきん]70,000円[えん]で支払[しはら]います。',
            guestReplyId:
              '¥60,000 ya. Saya bayar dengan uang tunai ¥70,000.',
          },
          {
            id: 'hk5c-math-rate',
            textJa:
              '1泊[ぱく]65,000円[えん]でございますので現金[げんきん]で頂戴[ちょうだい]いたします。',
            textId:
              '1 malam ¥65,000, jadi kami terima secara tunai.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -10,
            reactionExpression: 'confused',
            guestReplyJa: 'えっ、予約[よやく]は60,000円[えん]のはずでは？70,000円[えん]出[だ]しますね。',
            guestReplyId: 'Eh, bukannya di reservasi ¥60,000 ya? Ini ¥70,000 saya.',
            mistakeExplanationId:
              '[Salah Tarif Kamar] Tarif resmi reservasi ini adalah ¥60,000 per malam.',
            recommendedJa:
              'ツインベッドルーム1泊[ぱく]で合計[ごうけい]60,000円[えん]でございます。',
            recommendedId: 'Twin Bedroom 1 malam adalah ¥60,000.',
          },
          {
            id: 'hk5c-time-baito',
            textJa:
              '1泊[ぱく]60,000円[えん]になりますがよろしかったでしょうか。',
            textId:
              'Bagian 1 malamnya menjadi ¥60,000, apakah oke tadi?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'はい、では現金[げんきん]70,000円[えん]を出[だ]します。',
            guestReplyId: 'Ya, ini uang tunai ¥70,000.',
            mistakeExplanationId:
              '[Salah Bentuk Waktu] Sebutkan tarif kamar saat ini tanpa bentuk lampau \'tadi\'.',
            recommendedJa:
              'ツインベッドルーム1泊[ぱく]で合計[ごうけい]60,000円[えん]でございます。',
            recommendedId: 'Biaya kamar Twin untuk satu malam adalah ¥60,000.',
          },
        ],
      },
      {
        id: 'step-calc-2',
        stepRole: 'calculation',
        waitFor: 'dialogue',
        guestLineJa:
          '現金[げんきん]70,000円[えん]でお支払[しはら]いすると、お釣[つ]りはおいくらですか？',
        guestLineId:
          'Jika saya bayar tunai ¥70,000, kembaliannya jadi berapa?',
        expression: 'neutral',
        choices: [
          {
            id: 'hk5c2-keigo',
            textJa:
              '70,000円[えん]お預[あず]かりいたしますと、お釣[つ]りは10,000円[えん]でございます。',
            textId:
              'Dari uang tunai ¥70,000, kembalian Anda adalah ¥10,000.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa:
              'ぴったり10,000円[えん]のお釣[つ]りですね。ではこちら70,000円[えん]お願[ねが]いします。',
            guestReplyId:
              'Kembaliannya pas ¥10,000 ya. Ini uang ¥70,000-nya, mohon diproses.',
          },
          {
            id: 'hk5c2-math',
            textJa:
              '70,000円[えん]からのお釣[つ]りは5,000円[えん]でございます。',
            textId:
              'Kembalian dari ¥70,000 adalah ¥5,000.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -10,
            reactionExpression: 'confused',
            guestReplyJa:
              'えっ、70,000円[えん]から60,000円[えん]を引[ひ]いたら10,000円[えん]ではないでしょうか？',
            guestReplyId:
              'Eh, ¥70,000 dikurangi ¥60,000 bukannya ¥10,000 ya?',
            mistakeExplanationId:
              '[Salah Hitung Kembalian] ¥70,000 − ¥60,000 = ¥10,000, bukan ¥5,000!',
            recommendedJa:
              '70,000円[えん]お預[あず]かりいたしますと、お釣[つ]りは10,000円[えん]でございます。',
            recommendedId:
              'Saya terima ¥70,000, sehingga uang kembaliannya adalah ¥10,000.',
          },
          {
            id: 'hk5c2-baito',
            textJa:
              '70,000円[えん]からお預[あず]かりし、10,000円[えん]のお返[かえ]しになります。',
            textId:
              'Saya terima dari ¥70,000, menjadi kembalian ¥10,000.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa:
              'はあ…では70,000円[えん]お願[ねが]いします。',
            guestReplyId: 'Ya... kalau begitu ini ¥70,000-nya.',
            mistakeExplanationId:
              '[Baito Keigo] "〜からお預かり" dan "〜になります" adalah Baito Keigo kasir.',
            recommendedJa:
              '70,000円[えん]お預[あず]かりいたしますと、お釣[つ]りは10,000円[えん]でございます。',
            recommendedId:
              'Saya terima uang ¥70,000, dan kembaliannya ¥10,000.',
          },
        ],
      },
      {
        id: 'step-2',
        stepRole: 'pms',
        waitFor: 'pms',
        guestLineJa: 'こちらの現金[げんきん]70,000円[えん]でお願[ねが]いします。',
        guestLineId: 'Ini uang tunai ¥70,000, mohon proses check-in-nya.',
        expression: 'neutral',
        handsOverDocument: true,
        requiredPmsActions: [
          'VERIFY_ID',
          'ASSIGN_ROOM',
          'PROCESS_PAYMENT',
          'ISSUE_RECEIPT',
        ],
        pmsPromptHintId:
          'Buka PMS: Verifikasi ID di 本人確認, pilih kamar Double 禁煙 bersih di 客室管理, proses Tunai (¥70,000 − ¥60,000 = kembalian ¥10,000) & cetak struk di 会計・精算.',
      },
      {
        id: 'step-3',
        stepRole: 'closing',
        guestWaitingCueOnly: true,
        waitFor: 'dialogue',
        guestLineJa:
          '（お釣[つ]り・領収書[りょうしゅうしょ]・ルームキーのお渡[わた]しと温泉[おんせん]・朝食[ちょうしょく]案内[あんない]を待[ま]っている…）',
        guestLineId:
          'Menunggu staf menyerahkan kembalian ¥10,000, struk, kartu kunci, serta informasi onsen dan sarapan...',
        expression: 'neutral',
        choices: [
          {
            id: 'hk5e-keigo',
            textJa:
              'お釣[つ]りの10,000円[えん]、領収書[りょうしゅうしょ]、ルームキーをお渡[わた]しいたします。温泉[おんせん]は22時[じ]まで、ご朝食[ちょうしょく]は1階[かい]で7時[じ]からでございます。',
            textId:
              'Ini kembalian ¥10,000, struk, dan kunci. Onsen tutup 22:00, sarapan 1F pukul 07:00.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa:
              '確認[かくにん]しました！温泉[おんせん]のタオルとチェックアウト時刻[じこく]も教[おし]えていただけますか？',
            guestReplyId:
              'Sudah pas! Bisakah beri tahu aturan handuk onsen dan jam check-out?',
          },
          {
            id: 'hk5e-baito',
            textJa:
              'お釣[つ]り10,000円[えん]のお返[かえ]しになります。キーもどうぞ。',
            textId:
              'Kembaliannya menjadi ¥10,000. Ini bagian kuncinya juga silakan.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa:
              'はあ…タオルとチェックアウトは？',
            guestReplyId: 'Ya... lalu bagaimana handuk dan check-out-nya?',
            mistakeExplanationId:
              '[Baito Keigo & Info Kurang] Memakai "〜になります" dan "〜の方", serta melewatkan jam Onsen & Sarapan.',
            recommendedJa:
              'お釣[つ]りの10,000円[えん]、領収書[りょうしゅうしょ]、ルームキーをお渡[わた]しいたします。温泉[おんせん]は22時[じ]まで、ご朝食[ちょうしょく]は1階[かい]で7時[じ]からでございます。',
            recommendedId: 'Ini kembalian ¥10,000 dan kunci Anda. Onsen buka sampai 22:00.',
          },
          {
            id: 'hk5e-direction',
            textJa:
              '10,000円[えん]をお預[あず]かりいたしました。私[わたくし]がお休[やす]みいたします。',
            textId:
              'Saya terima kembalian ¥10,000 (keliru!), dan saya sendiri beristirahat.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa:
              'えっと…お釣[つ]りは私[わたし]がもらっていいんですよね？',
            guestReplyId: 'Eh... bukannya kembaliannya untuk saya ambil?',
            mistakeExplanationId:
              '[Arah & Subjek Terbalik] Serahkan kembalian ¥10,000 kepada tamu dan persilakan tamu beristirahat.',
            recommendedJa:
              'お釣[つ]りの10,000円[えん]、領収書[りょうしゅうしょ]、ルームキーをお渡[わた]しいたします。温泉[おんせん]は22時[じ]まで、ご朝食[ちょうしょく]は1階[かい]で7時[じ]からでございます。',
            recommendedId: 'Ini kembalian ¥10,000, struk, dan kunci Anda. Onsen hingga 22:00, sarapan 1F 07:00.',
          },
        ],
      },
      {
        id: 'step-close-2',
        stepRole: 'closing',
        waitFor: 'dialogue',
        guestLineJa:
          '温泉[おんせん]のタオルは持[も]っていく必要[ひつよう]がありますか？チェックアウトは何時[なんじ]でしょうか？',
        guestLineId:
          'Apakah saya harus membawa handuk ke onsen, dan jam berapa check-out?',
        expression: 'neutral',
        choices: [
          {
            id: 'hk5e2-keigo',
            textJa:
              'お部屋[へや]のタオルをご持参[じさん]くださいませ。チェックアウトは11時[じ]でございます。',
            textId:
              'Harap bawa handuk dari kamar Anda, dan check-out pukul 11:00.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa:
              'とても丁寧[ていねい]なご案内[あんない]で助[たす]かりました！ありがとうございます！',
            guestReplyId:
              'Penjelasannya sangat ramah dan jelas! Terima kasih banyak!',
          },
          {
            id: 'hk5e2-baito',
            textJa:
              'タオルは部屋[へや]からで、チェックアウトは11時[じ]になります。',
            textId:
              'Handuk dari kamar, dan check-out menjadi bagian jam 11:00.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'はい…わかりました。ありがとう。',
            guestReplyId: 'Ya... mengerti. Terima kasih.',
            mistakeExplanationId:
              '[Baito Keigo] Hindari "11時の方になります". Gunakan "11時でございます".',
            recommendedJa:
              'お部屋[へや]のタオルをご持参[じさん]くださいませ。チェックアウトは11時[じ]でございます。',
            recommendedId: 'Harap bawa handuk dari kamar; check-out pukul 11:00.',
          },
          {
            id: 'hk5e2-sonkeigo',
            textJa:
              '私[わたくし]がタオルをご持参[じさん]いたします。ゆっくりお休[やす]みいたします。',
            textId:
              'Saya sendiri yang membawa handuk kamar Anda; saya beristirahat.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'えっ？自分で持っていきますね。おやすみなさい。',
            guestReplyId: 'Eh? Saya bawa sendiri saja ya. Selamat malam.',
            mistakeExplanationId:
              '[Salah Subjek] Tamu yang membawa handuk dan beristirahat ("ご持参ください").',
            recommendedJa:
              'お部屋[へや]のタオルをご持参[じさん]くださいませ。チェックアウトは11時[じ]でございます。',
            recommendedId: 'Silakan membawa handuk dari kamar Anda.',
          },
        ],
      },
    ],
    keyPhrases: [
      {
        phraseJa: '現地決済[げんちけっさい]',
        phraseId: 'Pembayaran di tempat (saat check-in)',
        contextId: 'Metode pembayaran reservasi',
      },
      {
        phraseJa: 'お返[かえ]しでございます',
        phraseId: 'Berikut kembalian Anda (Sopan)',
        contextId: 'Menyerahkan uang kembalian',
      },
    ],
  },

  // =========================================================================
  // 23. Check-In — Walk-In / Late Arrival with Deposit & Card Auth
  // =========================================================================
  {
    id: 'scn-hakuba-walkin-late',
    titleJa: '深夜[しんや]ウォークイン（宿泊費[しゅくはくひ]＋保証金[ほしょうきん]）',
    titleId: 'Check-In: Walk-In Malam + Deposit & Otorisasi Kartu',
    category: 'walkin',
    guestName: '{guest_name}',
    guestNameRuby: 'アレックス・カーター',
    archetype: 'foreign_tourist',
    preferredPayment: 'Card',
    memoSummaryId:
      'Tamu Walk-in tiba malam tanpa reservasi: butuh 1 malam Double 禁煙 (¥60,000) + Deposit ¥20,000 = ¥80,000 (Kartu). Buat Walk-in, pilih kamar, proses Kartu & jelaskan jam Onsen pagi.',
    document: {
      docType: 'Passport',
      holderName: '{guest_name}',
      holderNameRuby: 'アレックス・カーター',
      documentNumber: 'PP-9124-3088',
      nationality: 'United States',
      expiryDate: '2030-07-19',
    },
    initialReservations: [],
    pmsExpectations: {
      roomType: 'Double',
      smoking: '禁煙',
      highFloor: false,
      quiet: false,
      nights: 1,
      customNightRate: 60000,
      roomPlanLabel: 'Twin Bedroom',
      depositAmount: 20000,
      paymentRequired: true,
      totalBill: 80000,
    },
    steps: [
      {
        id: 'step-1',
        stepRole: 'opening',
        waitFor: 'dialogue',
        guestLineJa:
          '遅[おそ]い時間[じかん]にすみません！予約[よやく]なしですが、今夜[こんや]1泊[ぱく]できる禁煙[きんえん]ツインはありますか？',
        guestLineId:
          'Maaf sudah larut malam! Saya belum punya reservasi, apakah ada kamar Twin Non-Smoking untuk menginap malam ini 1 malam?',
        expression: 'neutral',
        handsOverDocument: true,
        choices: [
          {
            id: 'hk6-keigo',
            textJa:
              'ようこそ当館[とうかん]へ。禁煙[きんえん]ツインに空室[くうしつ]がございますのでご案内[あんない]できます。',
            textId:
              'Selamat datang di Alps Hotel Hakuba. Kami memiliki kamar Twin Non-Smoking malam ini.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa:
              '助[たす]かります！ウォークインの登録[とうろく]には何[なに]が必要[ひつよう]ですか？',
            guestReplyId:
              'Sangat terbantu! Apa yang dibutuhkan untuk mendaftar walk-in?',
          },
          {
            id: 'hk6-wrong-proc',
            textJa:
              '22時[じ]を過[す]ぎておりますので当日[とうじつ]の受付[うけつけ]は終了[しゅうりょう]しております。',
            textId:
              'Karena sudah lewat jam 22:00, pendaftaran walk-in hari ini sudah tutup.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -12,
            reactionExpression: 'angry',
            guestReplyJa:
              'えっ、外[そと]は雪[ゆき]なのに他[ほか]のホテルもないんですよ…確認[かくにん]してもらえませんか？',
            guestReplyId:
              'Hah, di luar bersalju dan tidak ada hotel lain lho... bisakah dicek lagi?',
            mistakeExplanationId:
              '[Pelanggaran SOP Front Desk] Selama ada kamar Clean di PMS, Walk-in malam wajib dilayani dan didaftarkan di PMS!',
            recommendedJa:
              'ようこそ当館[とうかん]へ。禁煙[きんえん]ツインに空室[くうしつ]がございますのでご案内[あんない]できます。',
            recommendedId: 'Kamar masih tersedia, tentu kami layani check-in Anda.',
          },
          {
            id: 'hk6-baito',
            textJa:
              '禁煙[きんえん]ツインは1部屋[へや]だけ空[あ]きになりますよ。',
            textId:
              'Bagian Twin Non-Smoking jadi kosong 1 kamar kok!',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa:
              'よかった！何[なに]を出[だ]せばいいですか？',
            guestReplyId: 'Syukurlah! Apa yang perlu saya serahkan?',
            mistakeExplanationId:
              '[Baito Keigo] "空きになります" dan "〜の方" kurang tepat. Gunakan "空室がございます".',
            recommendedJa:
              'ようこそ当館[とうかん]へ。禁煙[きんえん]ツインに空室[くうしつ]がございますのでご案内[あんない]できます。',
            recommendedId:
              'Kamar Twin Non-Smoking tersedia dan dapat kami siapkan untuk Anda.',
          },
        ],
      },
      {
        id: 'step-open-2',
        stepRole: 'opening',
        waitFor: 'dialogue',
        guestLineJa: '宿泊登録[しゅくはくとうろく]には身分証[みぶんしょう]を見[み]せるだけでよろしいですか？',
        guestLineId: 'Untuk pendaftaran menginap, apakah saya hanya perlu menunjukkan kartu identitas?',
        expression: 'neutral',
        choices: [
          {
            id: 'hk6b-keigo',
            textJa:
              'ご登録[とうろく]のためパスポートを拝見[はいけん]できますでしょうか。',
            textId:
              'Bolehkah saya memeriksa paspor Anda untuk pendaftaran?',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa:
              'こちらパスポートです。料金[りょうきん]と保証金[ほしょうきん]はおいくらですか？',
            guestReplyId: 'Ini paspor saya. Berapa biaya kamar dan depositnya?',
          },
          {
            id: 'hk6b-time-baito',
            textJa:
              'パスポートをこちらにいただいてもよろしかったでしょうか。',
            textId:
              'Boleh saya minta bagian paspornya ke sini tadi?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'はい、こちらパスポートです。料金[りょうきん]はいくらですか？',
            guestReplyId: 'Ini paspor saya. Berapa biaya kamarnya?',
            mistakeExplanationId:
              '[Salah Bentuk Waktu] Hindari kata lampau \'tadi\' saat baru meminta paspor tamu.',
            recommendedJa:
              'ご登録[とうろく]のためパスポートを拝見[はいけん]できますでしょうか。',
            recommendedId: 'Bolehkah saya memeriksa paspor Anda untuk pendaftaran tamu baru?',
          },
          {
            id: 'hk6b-direction',
            textJa:
              'ただいま私[わたくし]のパスポートをご覧[らん]になられます。',
            textId:
              'Sekarang Anda melihat paspor milik saya (subjek terbalik!).',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: '私[わたし]のパスポートですよね？こちらです。',
            guestReplyId: 'Maksudnya paspor saya kan? Ini.',
            mistakeExplanationId:
              '[Subjek Terbalik] Staf memeriksa paspor milik tamu, bukan meminta tamu melihat paspor staf.',
            recommendedJa:
              'ご登録[とうろく]のためパスポートを拝見[はいけん]できますでしょうか。',
            recommendedId: 'Bolehkah saya memeriksa paspor Anda untuk pendaftaran tamu baru?',
          },
        ],
      },
      {
        id: 'step-calc',
        stepRole: 'calculation',
        waitFor: 'dialogue',
        guestLineJa:
          '今夜[こんや]1泊[ぱく]の部屋代[へやだい]とデポジットを合[あ]わせておいくらになりますか？',
        guestLineId:
          'Total harga kamar 1 malam ini ditambah deposit menjadi berapa ya?',
        expression: 'neutral',
        choices: [
          {
            id: 'hk6c-keigo',
            textJa:
              '室料[しつりょう]60,000円[えん]と保証金[ほしょうきん]20,000円[えん]で合計[ごうけい]80,000円[えん]でございます。',
            textId:
              'Kamar ¥60,000 ditambah deposit ¥20,000 sehingga totalnya ¥80,000.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa:
              '80,000円[えん]ですね。カード払[ばら]いとデポジット返金[へんきん]はどうなりますか？',
            guestReplyId:
              '¥80,000 ya. Bagaimana pembayaran kartu dan pengembalian depositnya?',
          },
          {
            id: 'hk6c-math',
            textJa:
              '1泊[ぱく]60,000円[えん]と保証金[ほしょうきん]20,000円[えん]で合計[ごうけい]70,000円[えん]でございます。',
            textId:
              '1 malam ¥60,000 dan deposit ¥20,000, jadi totalnya ¥70,000.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -10,
            reactionExpression: 'confused',
            guestReplyJa:
              'えっと、60,000円[えん]足[た]す20,000円[えん]なら80,000円[えん]ですよね？',
            guestReplyId:
              'Umm, ¥60,000 ditambah ¥20,000 kan ¥80,000 ya?',
            mistakeExplanationId:
              '[Salah Hitung Tagihan] ¥60,000 + ¥20,000 = ¥80,000, bukan ¥70,000!',
            recommendedJa:
              '室料[しつりょう]60,000円[えん]と保証金[ほしょうきん]20,000円[えん]で合計[ごうけい]80,000円[えん]でございます。',
            recommendedId: 'Kamar ¥60,000 dan deposit ¥20,000 sehingga total ¥80,000.',
          },
          {
            id: 'hk6c-baito',
            textJa:
              '保証金込[ほしょうきんこ]みで80,000円[えん]になりますがいいですか。',
            textId:
              'Bagian termasuk depositnya menjadi ¥80,000, oke?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa:
              'はい、80,000円[えん]ですね。カードで払[はら]えますか？',
            guestReplyId: 'Ya, ¥80,000 ya. Bisa bayar kartu?',
            mistakeExplanationId:
              '[Baito Keigo] Hindari "〜の方", "〜になります", dan "いいですか".',
            recommendedJa:
              '室料[しつりょう]60,000円[えん]と保証金[ほしょうきん]20,000円[えん]で合計[ごうけい]80,000円[えん]でございます。',
            recommendedId: 'Termasuk deposit, totalnya adalah ¥80,000.',
          },
        ],
      },
      {
        id: 'step-calc-2',
        stepRole: 'calculation',
        waitFor: 'dialogue',
        guestLineJa: 'カードで支払[しはら]えますか？デポジットはチェックアウト時[じ]に返金[へんきん]されますか？',
        guestLineId: 'Bisakah saya bayar dengan kartu, dan apakah deposit kembali saat check-out?',
        expression: 'neutral',
        choices: [
          {
            id: 'hk6c2-keigo',
            textJa:
              'カードで承[うけたまわ]り、保証金[ほしょうきん]はチェックアウト時[じ]に精算[せいさん]・返金[へんきん]いたします。',
            textId:
              'Kami terima kartu; deposit diselesaikan atau dikembalikan saat check-out.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa: '安心[あんしん]しました！ではこのカードでお願[ねが]いします。',
            guestReplyId: 'Lega mendengarnya! Silakan proses dengan kartu ini.',
          },
          {
            id: 'hk6c2-wrong-proc',
            textJa:
              '保証金[ほしょうきん]20,000円[えん]は深夜料金[しんやりょうきん]のため返金不可[へんきんふか]でございます。',
            textId: 'Deposit ¥20,000 adalah biaya larut malam sehingga tidak bisa dikembalikan.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -10,
            reactionExpression: 'angry',
            guestReplyJa: 'えっ、深夜[しんや]だと保証金[ほしょうきん]が返[かえ]らないんですか？！確認[かくにん]してください！',
            guestReplyId: 'Hah, karena larut malam deposit tidak kembali?! Tolong cek lagi!',
            mistakeExplanationId:
              '[Kesalahan SOP Deposit] Deposit ¥20,000 tetap dikembalikan jika tidak ada pemakaian tambahan.',
            recommendedJa:
              'カードで承[うけたまわ]り、保証金[ほしょうきん]はチェックアウト時[じ]に精算[せいさん]・返金[へんきん]いたします。',
            recommendedId: 'Deposit diselesaikan atau dikembalikan saat check-out.',
          },
          {
            id: 'hk6c2-baito',
            textJa:
              'カードで切[き]りますね、デポジットも後[あと]で返[かえ]ります。',
            textId: 'Saya gesek bagian kartunya ya, deposit juga nanti balik kok!',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'はい…ではこのカードでお願[ねが]いします。',
            guestReplyId: 'Ya... silakan dengan kartu ini.',
            mistakeExplanationId:
              '[Baito Keigo] "カードの方で切りますね" terlalu kasual untuk kasir hotel.',
            recommendedJa:
              'カードで承[うけたまわ]り、保証金[ほしょうきん]はチェックアウト時[じ]に精算[せいさん]・返金[へんきん]いたします。',
            recommendedId: 'Kami terima kartu kredit Anda; deposit dikembalikan saat check-out.',
          },
        ],
      },
      {
        id: 'step-2',
        stepRole: 'pms',
        waitFor: 'pms',
        guestLineJa:
          'こちらパスポートとカードです。急[きゅう]なチェックインですがよろしくお願[ねが]いします。',
        guestLineId:
          'Ini paspor dan kartu saya. Maaf mendadak, mohon proses check-in-nya ya.',
        expression: 'neutral',
        handsOverDocument: true,
        requiredPmsActions: [
          'CREATE_WALKIN',
          'ASSIGN_ROOM',
          'PROCESS_PAYMENT',
          'ISSUE_RECEIPT',
        ],
        pmsPromptHintId:
          'Buka PMS: Buat Walk-in (Double · 禁煙 · 1 Malam) di 予約一覧, pilih kamar Double 禁煙 bersih di 客室管理, proses Kartu ¥80,000 & cetak struk di 会計・精算.',
      },
      {
        id: 'step-3',
        stepRole: 'closing',
        guestWaitingCueOnly: true,
        waitFor: 'dialogue',
        guestLineJa:
          '（深夜[しんや]の鍵渡[かぎわた]しと翌朝[よくあさ]の温泉時間案内[おんせんじかんあんない]を待[ま]っている…）',
        guestLineId:
          'Menunggu staf menyerahkan kartu kunci, struk, dan info jam onsen besok pagi...',
        expression: 'neutral',
        choices: [
          {
            id: 'hk6e-keigo',
            textJa:
              'パスポートをお返[かえ]しし、領収書[りょうしゅうしょ]と鍵[かぎ]をお渡[わた]しいたします。温泉[おんせん]は明朝[みょうちょう]6時[じ]〜10時[じ]でございます。',
            textId:
              'Ini paspor, struk, dan kunci. Onsen malam sudah tutup, namun buka besok 06:00–10:00.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa:
              '朝[あさ]の温泉[おんせん]時間[じかん]がわかって助[たす]かります！タオル・朝食[ちょうしょく]・チェックアウトは？',
            guestReplyId:
              'Senang tahu jam onsen pagi! Bagaimana handuk, sarapan, dan check-out?',
          },
          {
            id: 'hk6e-baito',
            textJa:
              '鍵[かぎ]はお渡[わた]しになります。朝温泉[あさおんせん]は6時[じ]からです。',
            textId:
              'Bagian kuncinya diserahkan ya. Onsen pagi mulai jam 6.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa:
              'はい…タオルや朝食[ちょうしょく]の案内[あんない]はありますか？',
            guestReplyId: 'Ya... apakah ada info handuk dan sarapan?',
            mistakeExplanationId:
              '[Baito Keigo] "鍵の方お渡しになります" adalah Baito Keigo. Gunakan "ルームキーをお渡しいたします".',
            recommendedJa:
              'パスポートをお返[かえ]しし、領収書[りょうしゅうしょ]と鍵[かぎ]をお渡[わた]しいたします。温泉[おんせん]は明朝[みょうちょう]6時[じ]〜10時[じ]でございます。',
            recommendedId:
              'Ini kunci kamar Anda. Besok pagi onsen buka mulai pukul 06:00.',
          },
          {
            id: 'hk6e-direction',
            textJa:
              '鍵[かぎ]をお預[あず]かりいたしました。明朝[みょうちょう]6時[じ]から温泉[おんせん]でございます。',
            textId:
              'Saya terima kunci kamar (keliru!), jam 6 pagi saya mandi sendiri.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa:
              'えっと…鍵[かぎ]は私[わたし]がもらうんですよね？他[ほか]の案内[あんない]は？',
            guestReplyId: 'Lho, kuncinya saya yang bawa kan? Bagaimana info lainnya?',
            mistakeExplanationId:
              '[Arah Terbalik] Kembalikan paspor serta serahkan struk dan kunci kamar kepada tamu.',
            recommendedJa:
              'パスポートをお返[かえ]しし、領収書[りょうしゅうしょ]と鍵[かぎ]をお渡[わた]しいたします。温泉[おんせん]は明朝[みょうちょう]6時[じ]〜10時[じ]でございます。',
            recommendedId: 'Ini paspor, struk, dan kunci Anda. Onsen buka besok pukul 06:00–10:00.',
          },
        ],
      },
      {
        id: 'step-close-2',
        stepRole: 'closing',
        waitFor: 'dialogue',
        guestLineJa:
          '温泉[おんせん]のタオル規則[きそく]と明朝[みょうちょう]の朝食[ちょうしょく]・チェックアウト時刻[じこく]も教[おし]えていただけますか？',
        guestLineId:
          'Bisakah beri tahu aturan handuk onsen, jam sarapan besok pagi, dan waktu check-out?',
        expression: 'neutral',
        choices: [
          {
            id: 'hk6e2-keigo',
            textJa:
              'お部屋[へや]のタオルをご持参[じさん]くださいませ。ご朝食[ちょうしょく]は1階[かい]で7時[じ]から、チェックアウトは11時[じ]でございます。',
            textId:
              'Bawa handuk dari kamar; sarapan di 1F pukul 07:00 dan check-out 11:00.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa:
              '深夜[しんや]なのにとても丁寧[ていねい]な対応[たいおう]、ありがとうございます！おやすみなさい！',
            guestReplyId:
              'Walau larut malam pelayanannya sangat ramah, terima kasih! Selamat malam!',
          },
          {
            id: 'hk6e2-baito',
            textJa:
              'タオルは部屋[へや]から、ご飯[はん]7時[じ]、チェックアウト11時[じ]になります。',
            textId: 'Handuk dari kamar, makan jam 7, check-out jadi jam 11:00!',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'はい…おやすみなさい。',
            guestReplyId: 'Ya... selamat malam.',
            mistakeExplanationId:
              '[Terlalu Kasual] "ご飯" dan "〜になります" kurang sopan untuk front desk hotel.',
            recommendedJa:
              'お部屋[へや]のタオルをご持参[じさん]くださいませ。ご朝食[ちょうしょく]は1階[かい]で7時[じ]から、チェックアウトは11時[じ]でございます。',
            recommendedId: 'Sarapan di 1F pukul 07:00, dan check-out pukul 11:00.',
          },
          {
            id: 'hk6e2-sonkeigo',
            textJa:
              '私[わたくし]がお部屋[へや]でゆっくりお休[やす]みいたしますので、おやすみなさい。',
            textId: 'Saya sendiri akan beristirahat dengan nyaman di kamar Anda malam ini.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'えっ？休[やす]むのは私[わたし]ですよね…おやすみなさい。',
            guestReplyId: 'Eh? Yang beristirahat saya kan... selamat malam.',
            mistakeExplanationId:
              '[Salah Subjek] Ucapkan "どうぞごゆっくりお休みくださいませ" untuk tamu.',
            recommendedJa:
              'お部屋[へや]のタオルをご持参[じさん]くださいませ。ご朝食[ちょうしょく]は1階[かい]で7時[じ]から、チェックアウトは11時[じ]でございます。',
            recommendedId: 'Silakan beristirahat dengan nyaman.',
          },
        ],
      },
    ],
    keyPhrases: [
      {
        phraseJa: 'お疲[つか]れ様[さま]でございます',
        phraseId: 'Terima kasih atas perjalanan Anda / Selamat beristirahat',
        contextId: 'Menyambut tamu yang tiba larut malam',
      },
      {
        phraseJa: '翌朝[よくあさ]6時[じ]から10時[じ]まで',
        phraseId: 'Besok pagi dari pukul 06:00 hingga 10:00',
        contextId: 'Jam operasional Onsen pagi Hakuba',
      },
    ],
  },

  // =========================================================================
  // 24. Check-Out — Prepaid Stay with Extra Charges (Dinner + Ski Rental)
  // =========================================================================
  {
    id: 'scn-hakuba-checkout-extras',
    titleJa: '事前決済済[じぜんけっさいず]み・追加精算[ついかせいさん]チェックアウト（夕食[ゆうしょく]＋スキー）',
    titleId: 'Check-Out: Kamar Pre-paid + Tagihan Tambahan (Dinner & Rental Ski)',
    category: 'checkout',
    guestName: '{guest_name}',
    guestNameRuby: '{guest_name}',
    archetype: 'business_woman',
    preferredPayment: 'Card',
    memoSummaryId:
      'Kamar Pre-paid (事前決済済), ada tagihan tambahan: Makan Malam ¥12,000 + Rental Ski ¥8,500 = ¥20,500 (Kartu). Proses bayar & cetak struk di 会計・精算.',
    document: {
      docType: 'ReservationSlip',
      holderName: '{guest_name}',
      holderNameRuby: '{guest_name}',
      documentNumber: 'ROOM-403',
      nationality: 'Japan',
      expiryDate: '2026-12-31',
    },
    occupiedRoomSetup: {
      roomNumber: '403',
      occupantName: '{guest_name}',
      type: 'Double',
      smoking: '禁煙',
    },
    initialReservations: [
      {
        id: 'res-hk-co-extras',
        bookingCode: 'OM-4702',
        guestName: '{guest_name}',
        guestNameRuby: '{guest_name}',
        roomType: 'Double',
        smoking: '禁煙',
        nights: 2,
        highFloorRequested: false,
        quietRequested: false,
        checkInStatus: 'CheckedIn',
        assignedRoom: '403',
        prepaid: true,
        customNightRate: 80000,
        roomPlanLabel: 'Classic Twin (Pre-paid)',
        extras: [
          {
            labelJa: 'レストランご夕食[ゆうしょく]（ディナー）',
            labelId: 'Makan Malam Restoran',
            amount: 12000,
          },
          {
            labelJa: 'スキーレンタル利用[りよう]',
            labelId: 'Rental Perlengkapan Ski',
            amount: 8500,
          },
        ],
        note: 'Kamar 403 Pre-paid · Cek tambahan Dinner & Ski Rental',
      },
    ],
    activeReservationId: 'res-hk-co-extras',
    pmsExpectations: {
      roomType: 'Double',
      smoking: '禁煙',
      highFloor: false,
      quiet: false,
      nights: 2,
      customNightRate: 80000,
      roomPlanLabel: 'Classic Twin (Pre-paid)',
      paymentRequired: true,
      totalBill: 20500,
    },
    steps: [
      {
        id: 'step-1',
        stepRole: 'opening',
        waitFor: 'dialogue',
        guestLineJa:
          'おはようございます。403号室[ごうしつ]の{guest_name}です、チェックアウトをお願[ねが]いします。',
        guestLineId:
          'Selamat pagi. Saya {guest_name} dari kamar 403, saya ingin check-out sekarang.',
        expression: 'neutral',
        choices: [
          {
            id: 'hk7-keigo',
            textJa:
              'おはようございます、{guest_name}様[さま]。鍵[かぎ]をお預[あず]かりし明細[めいさい]を確認[かくにん]いたします。',
            textId:
              'Selamat pagi, {guest_honorific} {guest_name}. Saya terima kartu kunci dan periksa tagihan Anda.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa:
              'はい、鍵[かぎ]です。レストランでの夕食[ゆうしょく]とスキーレンタルを使[つか]いました。',
            guestReplyId:
              'Ya, ini kuncinya. Saya memakai makan malam restoran dan rental ski.',
          },
          {
            id: 'hk7-wrong-proc',
            textJa:
              '事前決済済[じぜんけっさいず]みですので精算[せいさん]はございません。このままお帰[かえ]りいただけます。',
            textId:
              'Karena sudah pre-paid tidak ada pembayaran lagi—Anda boleh langsung pulang.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -11,
            reactionExpression: 'confused',
            guestReplyJa:
              'えっ、昨日[きのう]のディナーとスキーレンタルの部屋付[へやづ]け分[ぶん]がまだ未精算[みせいさん]のはずですよ？',
            guestReplyId:
              'Eh, bukannya makan malam kemarin dan rental ski saya belum dibayar ya?',
            mistakeExplanationId:
              '[Pelanggaran SOP Kasir] Wajib memeriksa room charge (Dinner & Ski Rental) di PMS sebelum melepas tamu pre-paid!',
            recommendedJa:
              'おはようございます、{guest_name}様[さま]。鍵[かぎ]をお預[あず]かりし明細[めいさい]を確認[かくにん]いたします。',
            recommendedId: 'Izinkan saya memeriksa apakah ada tagihan tambahan di sistem.',
          },
          {
            id: 'hk7-direction',
            textJa:
              'ルームキーをご返却[へんきゃく]し、追加料金[ついかりょうきん]をお調[しら]べになられます。',
            textId:
              'Saya mengembalikan kunci kepada Anda untuk memeriksa tagihan tambahan.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa:
              'えっと…夕食[ゆうしょく]とスキーレンタルの分[ぶん]をお願[ねが]いします。',
            guestReplyId: 'Eh... tolong periksa biaya makan malam dan sewa ski saya.',
            mistakeExplanationId:
              '[Subjek Terbalik] Saat check-out, staf menerima kunci dan memeriksa tagihan tambahan.',
            recommendedJa:
              'おはようございます、{guest_name}様[さま]。鍵[かぎ]をお預[あず]かりし明細[めいさい]を確認[かくにん]いたします。',
            recommendedId:
              'Selamat pagi, {guest_honorific} {guest_name}. Saya terima kunci dan periksa tagihan Anda.',
          },
        ],
      },
      {
        id: 'step-open-2',
        stepRole: 'opening',
        waitFor: 'dialogue',
        guestLineJa: 'お部屋[へや]代[だい]は事前決済済[じぜんけっさいず]みですが、夕食[ゆうしょく]とスキー以外[いがい]の確認[かくにん]はありますか？',
        guestLineId: 'Kamar saya sudah pre-paid, selain dinner dan ski ada yang perlu dicek?',
        expression: 'neutral',
        choices: [
          {
            id: 'hk7b-keigo',
            textJa:
              'ほかにミニバー等[など]お部屋[へや]付[つ]けのご利用[りよう]はございませんでしたでしょうか。',
            textId:
              'Apakah ada pemakaian room charge lain seperti minibar selain itu?',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa:
              'ミニバーは使[つか]っていません。夕食[ゆうしょく]とスキーの合計[ごうけい]はおいくらですか？',
            guestReplyId:
              'Minibar tidak saya pakai. Jadi total dinner dan rental ski berapa?',
          },
          {
            id: 'hk7b-baito',
            textJa:
              'ミニバー、飲[の]んだりしてませんでしたよね？',
            textId:
              'Bagian minibar-nya tidak sempat diminum ya kan?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: '飲んでいませんよ。合計[ごうけい]いくらですか？',
            guestReplyId: 'Tidak minum kok. Totalnya berapa?',
            mistakeExplanationId:
              '[Baito Keigo] "ミニバーの方" dan nada bicara "してませんでしたよね" kurang sopan.',
            recommendedJa:
              'ほかにミニバー等[など]お部屋[へや]付[つ]けのご利用[りよう]はございませんでしたでしょうか。',
            recommendedId: 'Apakah tidak ada pemakaian lain seperti minibar?',
          },
          {
            id: 'hk7b-sonkeigo',
            textJa:
              'ミニバーは私[わたくし]がご利用[りよう]ございませんでしたでしょうか。',
            textId:
              'Apakah saya sendiri tidak memakai (subjek terbalik!) minibar?',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: '使[つか]ったのは私[わたし]ではありません…合計[ごうけい]は？',
            guestReplyId: 'Yang tidak pakai itu saya... totalnya berapa?',
            mistakeExplanationId:
              '[Salah Subjek] Hilangkan "私が" saat bertanya kepada tamu.',
            recommendedJa:
              'ほかにミニバー等[など]お部屋[へや]付[つ]けのご利用[りよう]はございませんでしたでしょうか。',
            recommendedId: 'Apakah Anda tidak menggunakan minibar?',
          },
        ],
      },
      {
        id: 'step-calc',
        stepRole: 'calculation',
        waitFor: 'dialogue',
        guestLineJa:
          'レストランでの夕食[ゆうしょく]とスキーレンタルを合[あ]わせて、追加[ついか]のお会計[かいけい]はおいくらですか？',
        guestLineId:
          'Untuk makan malam restoran dan rental ski digabung, total biaya tambahannya berapa ya?',
        expression: 'neutral',
        choices: [
          {
            id: 'hk7c-keigo',
            textJa:
              'ご夕食[ゆうしょく]12,000円[えん]とスキー8,500円[えん]で合計[ごうけい]20,500円[えん]でございます。',
            textId:
              'Makan malam ¥12,000 dan rental ski ¥8,500, totalnya ¥20,500.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa:
              '20,500円[えん]ですね。チェックイン時[じ]のクレジットカードで払[はら]えますか？',
            guestReplyId:
              '¥20,500 ya. Bisakah dibayar dengan kartu kredit saat check-in?',
          },
          {
            id: 'hk7c-math',
            textJa:
              'ご夕食[ゆうしょく]12,000円[えん]とスキー8,500円[えん]で合計[ごうけい]19,500円[えん]でございます。',
            textId:
              'Makan malam ¥12,000 dan rental ski ¥8,500, menjadi ¥19,500.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -10,
            reactionExpression: 'confused',
            guestReplyJa:
              'あれ、12,000円[えん]と8,500円[えん]なら20,500円[えん]では？カードで払[はら]いますね。',
            guestReplyId:
              'Lho, ¥12,000 + ¥8,500 bukannya ¥20,500 ya? Saya bayar pakai kartu.',
            mistakeExplanationId:
              '[Salah Hitung Kasir] ¥12,000 + ¥8,500 = ¥20,500, bukan ¥19,500!',
            recommendedJa:
              'ご夕食[ゆうしょく]12,000円[えん]とスキー8,500円[えん]で合計[ごうけい]20,500円[えん]でございます。',
            recommendedId: 'Totalnya adalah ¥20,500.',
          },
          {
            id: 'hk7c-baito',
            textJa:
              '追加分[ついかぶん]は合計[ごうけい]20,500円[えん]になりますがどうでしょうか。',
            textId:
              'Bagian tambahannya menjadi ¥20,500, bagaimana?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa:
              'はい、20,500円[えん]ですね。カードで払[はら]います。',
            guestReplyId: 'Ya, ¥20,500 ya. Saya bayar dengan kartu.',
            mistakeExplanationId:
              '[Baito Keigo] Hindari "〜の方" dan "〜になります".',
            recommendedJa:
              'ご夕食[ゆうしょく]12,000円[えん]とスキー8,500円[えん]で合計[ごうけい]20,500円[えん]でございます。',
            recommendedId: 'Total tambahannya adalah ¥20,500.',
          },
        ],
      },
      {
        id: 'step-calc-2',
        stepRole: 'calculation',
        waitFor: 'dialogue',
        guestLineJa: 'お支払[しはら]いはチェックインの際[さい]に提示[ていじ]したクレジットカードでよろしいでしょうか？',
        guestLineId: 'Apakah pembayaran bisa memakai kartu kredit yang didaftarkan saat check-in?',
        expression: 'neutral',
        choices: [
          {
            id: 'hk7c2-keigo',
            textJa:
              'はい、チェックイン時[じ]のクレジットカードで承[うけたまわ]りましょうか。',
            textId:
              'Ya, apakah berkenan kami tagihkan ke kartu kredit yang terdaftar?',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa: 'はい、そちらのカードでお願[ねが]いします。',
            guestReplyId: 'Ya, silakan proses dengan kartu itu.',
          },
          {
            id: 'hk7c2-time-baito',
            textJa:
              'いつものカードで切[き]っちゃってよろしかったですか。',
            textId: 'Boleh saya langsung gesek bagian kartu biasanya tadi?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'はい…カードでお願[ねが]いします。',
            guestReplyId: 'Ya... silakan proses dengan kartu.',
            mistakeExplanationId:
              '[Nada Kurang Formal] Gunakan kalimat sopan dan formal saat memproses pembayaran kartu.',
            recommendedJa:
              'はい、チェックイン時[じ]のクレジットカードで承[うけたまわ]りましょうか。',
            recommendedId: 'Baik. Saya proses pembayaran menggunakan kartu kredit Anda.',
          },
          {
            id: 'hk7c2-sonkeigo',
            textJa:
              'クレジットカードで私[わたくし]がお支払[しはら]いなさいます。',
            textId: 'Saya sendiri akan membayar memakai kartu kredit Anda.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'えっと、カード決済[けっさい]をお願[ねが]いしますね。',
            guestReplyId: 'Umm, mohon proses pembayaran kartunya ya.',
            mistakeExplanationId:
              '[Salah Subjek] Staf menerima pembayaran dengan "承ります", bukan membayar sendiri.',
            recommendedJa:
              'はい、チェックイン時[じ]のクレジットカードで承[うけたまわ]りましょうか。',
            recommendedId: 'Kami proses dengan kartu kredit Anda.',
          },
        ],
      },
      {
        id: 'step-2',
        stepRole: 'pms',
        waitFor: 'pms',
        guestLineJa:
          'こちらのクレジットカードで20,500円[えん]の精算[せいさん]をお願[ねが]いします。',
        guestLineId:
          'Mohon proses pembayaran ¥20,500 menggunakan kartu kredit ini.',
        expression: 'neutral',
        requiredPmsActions: ['PROCESS_PAYMENT', 'ISSUE_RECEIPT'],
        pmsPromptHintId:
          'Buka PMS: Masuk tab 会計・精算, proses pembayaran Kartu Kredit ¥20,500 dan cetak struk (領収書).',
      },
      {
        id: 'step-3',
        stepRole: 'closing',
        guestWaitingCueOnly: true,
        waitFor: 'dialogue',
        guestLineJa:
          '（領収書[りょうしゅうしょ]のお渡[わた]しとご滞在[たいざい]の感想[かんそう]・お見送[みおく]りを待[ま]っている…）',
        guestLineId:
          'Menunggu staf menyerahkan struk, menanyakan kesan menginap, dan mengucapkan salam perpisahan...',
        expression: 'neutral',
        choices: [
          {
            id: 'hk7e-keigo',
            textJa:
              '領収書[りょうしゅうしょ]をお渡[わた]しいたします。ご滞在[たいざい]はいかがでございましたでしょうか。またのお越[こ]しを心[こころ]よりお待[ま]ち申[もう]し上[あ]げております。',
            textId:
              'Ini struk Anda. Bagaimana kesan menginap Anda? Kami nantikan kedatangan Anda kembali.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa:
              'スキーも温泉[おんせん]も最高[さいこう]でした！また冬[ふゆ]に来[き]ますね、ありがとうございました！',
            guestReplyId:
              'Ski dan onsennya luar biasa! Saya pasti kembali lagi musim dingin nanti, terima kasih banyak!',
          },
          {
            id: 'hk7e-baito',
            textJa:
              'こちら領収書[りょうしゅうしょ]になります。またのご来店[らいてん]お待[ま]ちしております。',
            textId:
              'Ini menjadi struknya. Terima kasih telah berkunjung ke toko kami hari ini!',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa:
              'え、ホテルで「ご来店[らいてん]」…まあ、お世話[せわ]になりました。',
            guestReplyId:
              'Eh, di hotel kok "kunjungan toko"... ya sudahlah, terima kasih pelayanannya.',
            mistakeExplanationId:
              '[Kesalahan Istilah & Baito Keigo] "ご来店" untuk toko/restoran, bukan hotel! Gunakan "またのお越しをお待ちしております".',
            recommendedJa:
              '領収書[りょうしゅうしょ]をお渡[わた]しいたします。ご滞在[たいざい]はいかがでございましたでしょうか。またのお越[こ]しを心[こころ]よりお待[ま]ち申[もう]し上[あ]げております。',
            recommendedId:
              'Ini struk Anda. Kami menantikan kedatangan Anda kembali.',
          },
          {
            id: 'hk7e-direction',
            textJa:
              '領収書[りょうしゅうしょ]をお預[あず]かりいたしました。ありがとうございました。',
            textId:
              'Ini struk Anda. Masa menginap saya sendiri sangat menyenangkan.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa:
              'えっと、領収書[りょうしゅうしょ]は私[わたし]にくださるんですよね？ありがとうございました。',
            guestReplyId: 'Eh, struknya untuk saya kan? Terima kasih.',
            mistakeExplanationId:
              '[Arah Terbalik] Struk diserahkan kepada tamu sambil menanyakan kesan menginap mereka.',
            recommendedJa:
              '領収書[りょうしゅうしょ]をお渡[わた]しいたします。ご滞在[たいざい]はいかがでございましたでしょうか。またのお越[こ]しを心[こころ]よりお待[ま]ち申[もう]し上[あ]げております。',
            recommendedId: 'Ini struk Anda. Bagaimana kesan menginap Anda? Kami nantikan kunjungan kembali.',
          },
        ],
      },
    ],
    keyPhrases: [
      {
        phraseJa: 'お部屋付[へやづ]けのご利用[りよう]',
        phraseId: 'Pemakaian yang ditagihkan ke kamar (room charge)',
        contextId: 'Konfirmasi tambahan saat check-out',
      },
      {
        phraseJa: 'ご滞在[たいざい]はいかがでしたでしょうか',
        phraseId: 'Bagaimana kesan menginap Anda?',
        contextId: 'Menanyakan feedback tamu saat check-out',
      },
    ],
  },

  // =========================================================================
  // 25. Check-Out — Deposit Deduction & Partial Refund
  // =========================================================================
  {
    id: 'scn-hakuba-checkout-partial-refund',
    titleJa: 'デポジット差引精算[さしひきせいさん]・一部返金[いちぶへんきん]',
    titleId: 'Check-Out: Potong Deposit & Pengembalian Sebagian (Refund ¥25,000)',
    category: 'checkout',
    guestName: '{guest_name}',
    guestNameRuby: '{guest_name}',
    archetype: 'business_woman',
    preferredPayment: 'Cash',
    memoSummaryId:
      'Tamu punya Deposit ¥40,000, memakai Restoran ¥11,000 + Ski Rental ¥4,000 (¥15,000). Sisa refund yang dikembalikan ke tamu = ¥25,000! Proses Refund di 会計・精算 & cetak struk.',
    document: {
      docType: 'ReservationSlip',
      holderName: '{guest_name}',
      holderNameRuby: '{guest_name}',
      documentNumber: 'ROOM-504',
      nationality: 'Japan',
      expiryDate: '2026-12-31',
    },
    occupiedRoomSetup: {
      roomNumber: '504',
      occupantName: '{guest_name}',
      type: 'Double',
      smoking: '喫煙',
    },
    initialReservations: [
      {
        id: 'res-hk-partial-ref',
        bookingCode: 'OM-4820',
        guestName: '{guest_name}',
        guestNameRuby: '{guest_name}',
        roomType: 'Double',
        smoking: '喫煙',
        nights: 2,
        highFloorRequested: false,
        quietRequested: false,
        checkInStatus: 'CheckedIn',
        assignedRoom: '504',
        prepaid: true,
        customNightRate: 80000,
        roomPlanLabel: 'Classic Twin (Deposit ¥40,000)',
        extras: [
          {
            labelJa: 'レストランご飲食[いんしょく]',
            labelId: 'Restoran Hotel',
            amount: 11000,
          },
          {
            labelJa: 'スキーレンタル追加[ついか]',
            labelId: 'Rental Ski',
            amount: 4000,
          },
          {
            labelJa: '預[あず]かりデポジット精算[せいさん]',
            labelId: 'Kredit Deposit Awal (¥40,000)',
            amount: -40000,
          },
        ],
        note: 'Deposit awal ¥40,000 − Extra ¥15,000 = Refund ¥25,000',
      },
    ],
    activeReservationId: 'res-hk-partial-ref',
    pmsExpectations: {
      roomType: 'Double',
      smoking: '喫煙',
      highFloor: false,
      quiet: false,
      nights: 2,
      customNightRate: 80000,
      roomPlanLabel: 'Classic Twin',
      depositAmount: 40000,
      paymentRequired: true,
      totalBill: -25000,
    },
    steps: [
      {
        id: 'step-1',
        stepRole: 'opening',
        waitFor: 'dialogue',
        guestLineJa:
          'おはようございます、504号室[ごうしつ]の{guest_name}です。チェックインのときにデポジットを預[あず]けていますが、チェックアウトをお願[ねが]いします。',
        guestLineId:
          'Selamat pagi, saya {guest_name} dari kamar 504. Saat check-in saya menitipkan deposit, sekarang saya ingin check-out.',
        expression: 'neutral',
        choices: [
          {
            id: 'hk8-keigo',
            textJa:
              'おはようございます、{guest_name}様[さま]。鍵[かぎ]をお預[あず]かりしご精算[せいさん]いたします。',
            textId:
              'Selamat pagi, {guest_honorific} {guest_name}. Saya terima kartu kunci untuk menyelesaikan tagihan.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa:
              'はい、鍵[かぎ]です。レストランとスキーを少し使[つか]いましたが、デポジットはどうなりますか？',
            guestReplyId:
              'Ya, ini kuncinya. Saya sempat memakai restoran dan ski, bagaimana depositnya?',
          },
          {
            id: 'hk8-wrong-proc',
            textJa:
              '追加利用[ついかりよう]がありましたので、デポジット40,000円[えん]はすべて没収[ぼっしゅう]です。',
            textId:
              'Karena ada pemakaian tambahan, seluruh deposit ¥40,000 hangus.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -12,
            reactionExpression: 'angry',
            guestReplyJa:
              'えっ？！全部[ぜんぶ]使[つか]ったわけではないのに返金[へんきん]されないんですか？！明細[めいさい]を見[み]てください！',
            guestReplyId:
              'Hah?! Saya kan tidak menghabiskan semuanya, masa tidak dikembalikan?! Tolong cek rinciannya!',
            mistakeExplanationId:
              '[Pelanggaran SOP Deposit] Deposit hanya dipotong sesuai nominal pemakaian riil (¥15,000), bukan hangus seluruhnya!',
            recommendedJa:
              'おはようございます、{guest_name}様[さま]。鍵[かぎ]をお預[あず]かりしご精算[せいさん]いたします。',
            recommendedId:
              'Hanya pemakaian aktual yang dipotong, dan sisanya pasti kami kembalikan.',
          },
          {
            id: 'hk8-baito',
            textJa:
              'デポジット確認[かくにん]しますので鍵[かぎ]いいですか。',
            textId:
              'Saya cek bagian deposit-nya ya, boleh lempar kuncinya?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa:
              'はい、どうぞ。デポジットはどう精算[せいさん]されますか？',
            guestReplyId: 'Ya, silakan. Bagaimana depositnya diselesaikan?',
            mistakeExplanationId:
              '[Baito Keigo] Pengulangan "〜の方" dan "いいですか" tidak profesional.',
            recommendedJa:
              'おはようございます、{guest_name}様[さま]。鍵[かぎ]をお預[あず]かりしご精算[せいさん]いたします。',
            recommendedId:
              'Saya terima kartu kuncinya dan periksa penyelesaian deposit Anda.',
          },
        ],
      },
      {
        id: 'step-open-2',
        stepRole: 'opening',
        waitFor: 'dialogue',
        guestLineJa: '追加利用[ついかりよう]がある場合[ばあい]、預[あず]けた40,000円[えん]のデポジットはどう処理[しょり]されますか？',
        guestLineId: 'Jika ada pemakaian tambahan, bagaimana deposit ¥40,000 saya diproses?',
        expression: 'neutral',
        choices: [
          {
            id: 'hk8b-keigo',
            textJa:
              'デポジット40,000円[えん]から実費[じっぴ]を差[さ]し引[ひ]き、残額[ざんがく]をご返金[へんきん]いたします。',
            textId:
              'Kami potong pemakaian aktual dari deposit ¥40,000 dan kembalikan sisanya.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa:
              '安心[あんしん]しました！では追加分[ついかぶん]を引[ひ]いた返金額[へんきんがく]はおいくらですか？',
            guestReplyId: 'Syukurlah! Jadi sisa refund setelah dipotong jadi berapa?',
          },
          {
            id: 'hk8b-baito',
            textJa:
              '使[つか]った分[ぶん]だけ引[ひ]いた残[のこ]りをお返[かえ]しになります。',
            textId: 'Kami kurangi yang dipakai lalu mengembalikan bagian sisanya.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'はい…それでいくら戻[もど]りますか？',
            guestReplyId: 'Ya... jadi berapa yang kembali?',
            mistakeExplanationId:
              '[Baito Keigo] "残りの方をお返しになります" tidak tepat. Gunakan "残額をご返金いたします".',
            recommendedJa:
              'デポジット40,000円[えん]から実費[じっぴ]を差[さ]し引[ひ]き、残額[ざんがく]をご返金[へんきん]いたします。',
            recommendedId: 'Kami kurangi biaya pemakaian dan mengembalikan sisa saldonya.',
          },
          {
            id: 'hk8b-direction',
            textJa:
              '実費[じっぴ]を差[さ]し引[ひ]き、残額[ざんがく]をご精算[せいさん]いただきまして承[うけたまわ]ります。',
            textId: 'Setelah dikurangi biaya, Anda mengembalikan sisanya ke saya.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'えっ？戻[もど]るのは私[わたし]の方[ほう]ですよね…？いくらですか？',
            guestReplyId: 'Lho? Bukannya sisanya dikembalikan ke saya? Berapa?',
            mistakeExplanationId:
              '[Arah Pengembalian Terbalik] Sisa deposit dikembalikan hotel kepada tamu, bukan dibayar tamu.',
            recommendedJa:
              'デポジット40,000円[えん]から実費[じっぴ]を差[さ]し引[ひ]き、残額[ざんがく]をご返金[へんきん]いたします。',
            recommendedId: 'Kami potong biaya pemakaian dan kembalikan sisa deposit kepada Anda.',
          },
        ],
      },
      {
        id: 'step-calc',
        stepRole: 'calculation',
        waitFor: 'dialogue',
        guestLineJa:
          'レストラン11,000円[えん]とスキー4,000円[えん]を引[ひ]くと、いくらご返金[へんきん]になりますか？',
        guestLineId:
          'Setelah memotong restoran ¥11,000 dan ski ¥4,000 dari ¥40,000, berapa refund saya?',
        expression: 'neutral',
        choices: [
          {
            id: 'hk8c-keigo',
            textJa:
              'ご利用[りよう]計[けい]15,000円[えん]を引[ひ]きまして、残額[ざんがく]25,000円[えん]をご返金[へんきん]いたします。',
            textId:
              'Dipotong total ¥15,000 (¥11,000 + ¥4,000), sisa refund Anda adalah ¥25,000.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa:
              '25,000円[えん]の返金[へんきん]ですね、ぴったりです。領収書[りょうしゅうしょ]も出[で]ますか？',
            guestReplyId:
              'Refund ¥25,000 ya, pas sekali. Apakah struk rinciannya juga keluar?',
          },
          {
            id: 'hk8c-math',
            textJa:
              '40,000円[えん]から15,000円[えん]を差[さ]し引[ひ]きまして15,000円[えん]のご返金[へんきん]です。',
            textId:
              'Dikurangi ¥15,000 dari ¥40,000 meninggalkan refund ¥15,000.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -10,
            reactionExpression: 'confused',
            guestReplyJa:
              'あれ、40,000円[えん]から15,000円[えん]を引[ひ]いたら25,000円[えん]ではないでしょうか？',
            guestReplyId:
              'Lho, ¥40,000 dikurangi ¥15,000 bukannya ¥25,000 ya?',
            mistakeExplanationId:
              '[Salah Hitung Refund] ¥40,000 − (¥11,000 + ¥4,000) = ¥40,000 − ¥15,000 = ¥25,000, bukan ¥15,000!',
            recommendedJa:
              'ご利用[りよう]計[けい]15,000円[えん]を引[ひ]きまして、残額[ざんがく]25,000円[えん]をご返金[へんきん]いたします。',
            recommendedId:
              '¥40,000 dikurangi ¥15,000, sehingga refund-nya adalah ¥25,000.',
          },
          {
            id: 'hk8c-time-baito',
            textJa:
              'お返[かえ]しは25,000円[えん]になりますがよろしかったでしょうか。',
            textId:
              'Bagian uang kembalinya berakhir di ¥25,000, oke tadi?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa:
              'はい、25,000円[えん]でお願[ねが]いします。領収書[りょうしゅうしょ]も出[で]ますか？',
            guestReplyId: 'Ya, ¥25,000. Apakah ada struk rinciannya?',
            mistakeExplanationId:
              '[Salah Bentuk Waktu] Hindari kata lampau \'tadi\' saat menyebutkan nominal refund.',
            recommendedJa:
              'ご利用[りよう]計[けい]15,000円[えん]を引[ひ]きまして、残額[ざんがく]25,000円[えん]をご返金[へんきん]いたします。',
            recommendedId: 'Setelah biaya ¥15,000, kami kembalikan dana sebesar ¥25,000.',
          },
        ],
      },
      {
        id: 'step-calc-2',
        stepRole: 'calculation',
        waitFor: 'dialogue',
        guestLineJa: '25,000円[えん]の返金[へんきん]と精算[せいさん]の領収書[りょうしゅうしょ]も発行[はっこう]していただけますか？',
        guestLineId: 'Bisakah terbitkan struk rincian bersamaan dengan refund ¥25,000?',
        expression: 'neutral',
        choices: [
          {
            id: 'hk8c2-keigo',
            textJa:
              'はい、ただいま25,000円[えん]と精算明細書[せいさんめいさいしょ]をご準備[じゅんび]いたします。',
            textId:
              'Ya, kami akan segera menyiapkan refund ¥25,000 dan struk rincian Anda.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa: 'ありがとうございます、お手続[てつづ]きをお願[ねが]いします。',
            guestReplyId: 'Terima kasih, silakan diproses.',
          },
          {
            id: 'hk8c2-wrong-proc',
            textJa:
              '返金[へんきん]の領収書[りょうしゅうしょ]は発行[はっこう]しておりませんので口頭[こうとう]のみでございます。',
            textId: 'Kami tidak menerbitkan struk refund—hanya konfirmasi lisan.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -10,
            reactionExpression: 'confused',
            guestReplyJa: 'えっ、明細[めいさい]がないんですか？システムから発行[はっこう]できますよね？',
            guestReplyId: 'Hah, tidak ada rinciannya? Bukannya bisa diterbitkan dari sistem?',
            mistakeExplanationId:
              '[SOP Kasir] Setiap penyelesaian refund wajib disertai penerbitan struk di PMS.',
            recommendedJa:
              'はい、ただいま25,000円[えん]と精算明細書[せいさんめいさいしょ]をご準備[じゅんび]いたします。',
            recommendedId: 'Segera kami terbitkan struk rincian penyelesaian refund Anda.',
          },
          {
            id: 'hk8c2-baito',
            textJa:
              'レシートも出[だ]しますので少々[しょうしょう]待[ま]っててください。',
            textId: 'Saya cetak bagian struknya juga, tunggu sebentar ya.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'はい…お願[ねが]いします。',
            guestReplyId: 'Ya... silakan.',
            mistakeExplanationId:
              '[Baito Keigo] "レシートの方" dan "待っててください" terlalu kasual.',
            recommendedJa:
              'はい、ただいま25,000円[えん]と精算明細書[せいさんめいさいしょ]をご準備[じゅんび]いたします。',
            recommendedId: 'Kami siapkan struk rinciannya, mohon tunggu sebentar.',
          },
        ],
      },
      {
        id: 'step-2',
        stepRole: 'pms',
        waitFor: 'pms',
        guestLineJa:
          '25,000円[えん]のご返金[へんきん]手続[てつづき]きと領収書[りょうしゅうしょ]をお願[ねが]いします。',
        guestLineId:
          'Tolong proses pengembalian ¥25,000 beserta struk rinciannya ya.',
        expression: 'neutral',
        requiredPmsActions: ['PROCESS_PAYMENT', 'ISSUE_RECEIPT'],
        pmsPromptHintId:
          'Buka PMS: Masuk tab 会計・精算, masukkan nominal Refund ¥25,000 lalu klik Proses Refund & Terbitkan Struk Refund.',
      },
      {
        id: 'step-3',
        stepRole: 'closing',
        guestWaitingCueOnly: true,
        waitFor: 'dialogue',
        guestLineJa:
          '（ご返金[へんきん]25,000円[えん]と領収書[りょうしゅうしょ]のお渡[わた]し・お見送[みおく]りを待[ま]っている…）',
        guestLineId:
          'Menunggu staf menyerahkan uang refund ¥25,000 beserta struk dan mengucapkan salam perpisahan...',
        expression: 'neutral',
        choices: [
          {
            id: 'hk8e-keigo',
            textJa:
              'ご返金[へんきん]の25,000円[えん]と精算明細書[せいさんめいさいしょ]をお渡[わた]しいたします。ご滞在[たいざい]はいかがでございましたでしょうか。',
            textId:
              'Ini ¥25,000 dan struk Anda. Bagaimana kesan menginap Anda? Terima kasih.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa:
              '金額[きんがく]もぴったりです！とても快適[かいてき]に過[す]ごせました、ありがとうございました！',
            guestReplyId:
              'Jumlahnya pas sekali! Saya sangat nyaman menginap di sini, terima kasih banyak!',
          },
          {
            id: 'hk8e-baito',
            textJa:
              '25,000円[えん]のお返[かえ]しになります。領収書[りょうしゅうしょ]もどうぞ。',
            textId: 'Ini ¥25,000 kembali! Bagian struknya juga, hati-hati ya!',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa:
              'はい、受[う]け取[と]りました。ありがとう。',
            guestReplyId: 'Ya, sudah saya terima. Terima kasih.',
            mistakeExplanationId:
              '[Baito Keigo] "お返しになります" dan "領収書の方" kurang tepat. Gunakan "お渡しいたします" dan tanyakan kesan menginap.',
            recommendedJa:
              'ご返金[へんきん]の25,000円[えん]と精算明細書[せいさんめいさいしょ]をお渡[わた]しいたします。ご滞在[たいざい]はいかがでございましたでしょうか。',
            recommendedId: 'Ini uang refund ¥25,000 dan struk Anda.',
          },
          {
            id: 'hk8e-direction',
            textJa:
              '25,000円[えん]を頂戴[ちょうだい]いたしました。お気[き]をつけてお帰[かえ]りくださいませ。',
            textId:
              'Saya menerima (arah terbalik!) ¥25,000 dari Anda—hati-hati di jalan.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa:
              'えっ？25,000円[えん]は私[わたし]に戻[もど]る分[ぶん]ですよね…？',
            guestReplyId: 'Lho? Bukannya ¥25,000 itu dikembalikan kepada saya?',
            mistakeExplanationId:
              '[Arah Transaksi Terbalik] Hotel mengembalikan ¥25,000 kepada tamu, bukan menerima pembayaran.',
            recommendedJa:
              'ご返金[へんきん]の25,000円[えん]と精算明細書[せいさんめいさいしょ]をお渡[わた]しいたします。ご滞在[たいざい]はいかがでございましたでしょうか。',
            recommendedId: 'Ini refund ¥25,000 dan struk rincian Anda. Bagaimana kesan menginap Anda?',
          },
        ],
      },
    ],
    keyPhrases: [
      {
        phraseJa: '差[さ]し引[ひ]きいたしまして',
        phraseId: 'Setelah dipotong / dikurangkan (Kenjougo)',
        contextId: 'Menghitung potongan biaya dari deposit',
      },
      {
        phraseJa: '残額[ざんがく]をご返金[へんきん]いたします',
        phraseId: 'Kami mengembalikan sisa saldonya',
        contextId: 'Partial deposit refund saat check-out',
      },
    ],
  },

  // =========================================================================
  // 26. Check-Out — Full Deposit Refund (No Extra Charges)
  // =========================================================================
  {
    id: 'scn-hakuba-checkout-full-refund',
    titleJa: 'デポジット全額返金[ぜんがくへんきん]チェックアウト（追加利用[ついかりよう]なし）',
    titleId: 'Check-Out: Pengembalian Deposit Penuh ¥40,000 (Tanpa Tambahan)',
    category: 'checkout',
    guestName: '{guest_name}',
    guestNameRuby: 'ブディ・サントソ',
    archetype: 'foreign_tourist',
    preferredPayment: 'Cash',
    memoSummaryId:
      'Tamu punya Deposit ¥40,000 dan TIDAK memakai layanan tambahan (Extra ¥0). Kembalikan penuh ¥40,000 via Refund di 会計・精算 & cetak struk.',
    document: {
      docType: 'ReservationSlip',
      holderName: '{guest_name}',
      holderNameRuby: 'ブディ・サントソ',
      documentNumber: 'ROOM-603',
      nationality: 'Indonesia',
      expiryDate: '2026-12-31',
    },
    occupiedRoomSetup: {
      roomNumber: '603',
      occupantName: '{guest_name}',
      type: 'Double',
      smoking: '禁煙',
    },
    initialReservations: [
      {
        id: 'res-hk-full-ref',
        bookingCode: 'OM-4910',
        guestName: '{guest_name}',
        guestNameRuby: 'ブディ・サントソ',
        roomType: 'Double',
        smoking: '禁煙',
        nights: 2,
        highFloorRequested: true,
        quietRequested: true,
        checkInStatus: 'CheckedIn',
        assignedRoom: '603',
        prepaid: true,
        customNightRate: 80000,
        roomPlanLabel: 'Classic Twin (Deposit ¥40,000)',
        extras: [
          {
            labelJa: '預[あず]かりデポジット全額返金[ぜんがくへんきん]',
            labelId: 'Pengembalian Penuh Deposit (Extra ¥0)',
            amount: -40000,
          },
        ],
        note: 'Tidak ada room charge tambahan · Refund penuh ¥40,000',
      },
    ],
    activeReservationId: 'res-hk-full-ref',
    pmsExpectations: {
      roomType: 'Double',
      smoking: '禁煙',
      highFloor: true,
      quiet: true,
      nights: 2,
      customNightRate: 80000,
      roomPlanLabel: 'Classic Twin',
      depositAmount: 40000,
      paymentRequired: true,
      totalBill: -40000,
    },
    steps: [
      {
        id: 'step-1',
        stepRole: 'opening',
        waitFor: 'dialogue',
        guestLineJa:
          'おはようございます。603号室[ごうしつ]です、チェックアウトをお願[ねが]いします。館内[かんない]では特[とく]に追加利用[ついかりよう]していません。',
        guestLineId:
          'Selamat pagi. Saya dari kamar 603 ingin check-out. Selama menginap saya tidak memakai layanan tambahan berbayar apa pun.',
        expression: 'neutral',
        choices: [
          {
            id: 'hk9-keigo',
            textJa:
              'おはようございます。ルームキーをお預[あず]かりいたします。',
            textId:
              'Selamat pagi. Saya terima kartu kunci kamar Anda.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa:
              'はい、こちら鍵[かぎ]です。預[あず]けたデポジットはどうなりますか？',
            guestReplyId:
              'Ya, ini kuncinya. Jadi deposit yang saya titipkan bagaimana?',
          },
          {
            id: 'hk9-baito',
            textJa:
              '鍵[かぎ]、お預[あず]かりしますね。',
            textId:
              'Saya ambil bagian kuncinya ya.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa:
              'あ、はい…ではデポジットはどうなりますか？',
            guestReplyId: 'Oh ya... kalau begitu depositnya bagaimana?',
            mistakeExplanationId:
              '[Baito Keigo] Hindari "〜の方"; gunakan "ルームキーをお預かりいたします".',
            recommendedJa:
              'おはようございます。ルームキーをお預[あず]かりいたします。',
            recommendedId:
              'Selamat pagi. Saya terima kartu kunci kamar Anda.',
          },
          {
            id: 'hk9-direction',
            textJa:
              '私[わたくし]が鍵[かぎ]をご返却[へんきゃく]いたします。',
            textId:
              'Saya yang mengembalikan kartu kunci kepada Anda.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa:
              'え？鍵[かぎ]を渡[わた]すのは私[わたし]の方[ほう]ですよ。',
            guestReplyId: 'Lho? Saya yang menyerahkan kuncinya kok.',
            mistakeExplanationId:
              '[Arah Terbalik] Saat check-out, staf menerima kartu kunci dari tamu.',
            recommendedJa:
              'おはようございます。ルームキーをお預[あず]かりいたします。',
            recommendedId: 'Selamat pagi. Saya terima kunci kamar Anda dan cek biaya tambahan.',
          },
        ],
      },
      {
        id: 'step-open-2',
        stepRole: 'opening',
        waitFor: 'dialogue',
        guestLineJa:
          'はい、こちら鍵[かぎ]です。ところで預[あず]けたデポジットはどうなりますか？',
        guestLineId:
          'Ya, ini kuncinya. Lalu bagaimana dengan deposit yang saya titipkan?',
        expression: 'neutral',
        choices: [
          {
            id: 'hk9o2-keigo',
            textJa:
              'ミニバー等[など]のご利用[りよう]はございませんでしたか。すぐ確認[かくにん]いたします。',
            textId:
              'Apakah tidak ada pemakaian minibar? Segera saya periksa di sistem.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa:
              'いいえ、ミニバーも全[まった]く使[つか]っていません。',
            guestReplyId: 'Tidak, minibar juga sama sekali tidak saya pakai.',
          },
          {
            id: 'hk9o2-baito',
            textJa:
              '追加[ついか]がなければ確認[かくにん]しなくても大丈夫[だいじょうぶ]です。',
            textId:
              'Kalau bagian tambahannya tidak ada, tidak usah dicek pun aman kok.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa:
              'えっ、システムで確認[かくにん]しなくていいんですか？',
            guestReplyId: 'Eh, memangnya tidak perlu dicek di sistem dulu?',
            mistakeExplanationId:
              '[Baito Keigo & SOP] Hindari "〜の方" dan "大丈夫です", lalu tetap periksa folio di PMS.',
            recommendedJa:
              'ミニバー等[など]のご利用[りよう]はございませんでしたか。すぐ確認[かくにん]いたします。',
            recommendedId:
              'Apakah tidak ada pemakaian minibar? Segera saya periksa di sistem.',
          },
          {
            id: 'hk9o2-sonkeigo',
            textJa:
              'ミニバーはお使[つか]いいたしませんでしたか？',
            textId:
              'Apakah Anda tidak memakai (Kenjougo untuk tamu!) minibar?',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa:
              'え？使[つか]っていませんよ。',
            guestReplyId: 'Eh? Tidak pakai kok.',
            mistakeExplanationId:
              '[Salah Kenjougo vs Sonkeigo] Jangan memakai "お使いいたしませんでしたか" untuk tamu; gunakan "ご利用はございませんでしたか".',
            recommendedJa:
              'ミニバー等[など]のご利用[りよう]はございませんでしたか。すぐ確認[かくにん]いたします。',
            recommendedId: 'Apakah tidak ada pemakaian minibar dan lainnya?',
          },
        ],
      },
      {
        id: 'step-calc',
        stepRole: 'calculation',
        waitFor: 'dialogue',
        guestLineJa:
          '追加料金[ついかりょうきん]がゼロの場合[ばあい]、2泊分[はくぶん]預[あず]けたデポジットはいくら戻[もど]ってきますか？',
        guestLineId:
          'Jika biaya tambahannya nol, berapa total deposit 2 malam yang akan kembali kepada saya?',
        expression: 'neutral',
        choices: [
          {
            id: 'hk9c-keigo',
            textJa:
              '追加[ついか]は0円[えん]ですので、40,000円[えん]を全額[ぜんがく]ご返金[へんきん]いたします。',
            textId:
              'Karena tambahan ¥0, kami kembalikan penuh ¥40,000.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa:
              '全額[ぜんがく]の40,000円[えん]ですね！安心[あんしん]しました。',
            guestReplyId: 'Penuh ¥40,000 ya! Lega mendengarnya.',
          },
          {
            id: 'hk9c-math',
            textJa:
              '基本手数料[きほんてすうりょう]を引[ひ]いて20,000円[えん]のご返金[へんきん]でございます。',
            textId:
              'Dipotong biaya admin, jadi refund-nya ¥20,000.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -10,
            reactionExpression: 'angry',
            guestReplyJa:
              'えっ、手数料[てすうりょう]？使[つか]わなければ40,000円[えん]全額[ぜんがく]戻[もど]るはずですよね？確認[かくにん]してください！',
            guestReplyId:
              'Hah, biaya admin? Kan kalau tidak dipakai harusnya kembali penuh ¥40,000! Tolong dicek!',
            mistakeExplanationId:
              '[Salah SOP Deposit] Bila tidak ada pemakaian tambahan (¥0), deposit ¥40,000 wajib dikembalikan 100% PENUH tanpa potongan!',
            recommendedJa:
              '追加[ついか]は0円[えん]ですので、40,000円[えん]を全額[ぜんがく]ご返金[へんきん]いたします。',
            recommendedId:
              'Karena tambahan ¥0, seluruh ¥40,000 kami kembalikan penuh.',
          },
          {
            id: 'hk9c-time-baito',
            textJa:
              '全額[ぜんがく]40,000円[えん]のお返[かえ]しになりますがよろしかったですか。',
            textId:
              'Bagian penuhnya menjadi pengembalian ¥40,000, oke tadi?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa:
              'はい、40,000円[えん]でお願[ねが]いします。',
            guestReplyId: 'Ya, silakan proses refund ¥40,000.',
            mistakeExplanationId:
              '[Salah Bentuk Waktu] Hindari kata lampau \'tadi\' saat menyebutkan nominal pengembalian dana.',
            recommendedJa:
              '追加[ついか]は0円[えん]ですので、40,000円[えん]を全額[ぜんがく]ご返金[へんきん]いたします。',
            recommendedId: 'Tanpa biaya tambahan, kami kembalikan dana penuh sebesar ¥40,000.',
          },
        ],
      },
      {
        id: 'step-calc-2',
        stepRole: 'calculation',
        waitFor: 'dialogue',
        guestLineJa:
          '全額[ぜんがく]40,000円[えん]ですね！すぐ返金[へんきん]して領収書[りょうしゅうしょ]もいただけますか？',
        guestLineId:
          'Penuh ¥40,000 ya! Bisa diproses sekarang dan cetak struknya?',
        expression: 'neutral',
        choices: [
          {
            id: 'hk9c2-keigo',
            textJa:
              'はい、ただいま全額[ぜんがく]返金[へんきん]の上[うえ]、明細領収書[めいさいりょうしゅうしょ]を発行[はっこう]いたします。',
            textId:
              'Baik, saya proses refund penuh dan terbitkan struk rincian sekarang.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa:
              'よろしくお願[ねが]いします！',
            guestReplyId: 'Mohon bantuannya!',
          },
          {
            id: 'hk9c2-wrong',
            textJa:
              '全額返金[ぜんがくへんきん]の場合[ばあい]、ホテル規定[きてい]で領収書[りょうしゅうしょ]は発行[はっこう]しておりません。',
            textId:
              'Sesuai aturan hotel, untuk refund penuh kami tidak menerbitkan struk.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -10,
            reactionExpression: 'angry',
            guestReplyJa:
              'えっ、返金[へんきん]証明[しょうめい]がもらえないんですか？困[こま]ります！',
            guestReplyId: 'Hah, tidak dapat bukti refund? Merepotkan sekali!',
            mistakeExplanationId:
              '[Salah SOP Struk] Setiap transaksi refund wajib disertai penerbitan struk refund di PMS.',
            recommendedJa:
              'はい、ただいま全額[ぜんがく]返金[へんきん]の上[うえ]、明細領収書[めいさいりょうしゅうしょ]を発行[はっこう]いたします。',
            recommendedId: 'Segera kami proses refund dan terbitkan struknya.',
          },
          {
            id: 'hk9c2-baito',
            textJa:
              '返金[へんきん]は少[すこ]し時間[じかん]かかりますが待[ま]ってもらえますか。',
            textId:
              'Bagian refund agak lama sedikit, bisa tunggu dulu ya?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa:
              'えっ、少[すこ]し急[いそ]いでいるんですが…',
            guestReplyId: 'Eh, saya agak terburu-buru padahal...',
            mistakeExplanationId:
              '[Baito Keigo & Respons Lambat] Hindari "〜の方" dan segera proses refund tanpa menunda tamu.',
            recommendedJa:
              'はい、ただいま全額[ぜんがく]返金[へんきん]の上[うえ]、明細領収書[めいさいりょうしゅうしょ]を発行[はっこう]いたします。',
            recommendedId:
              'Segera saya proses refund penuh dan cetak struknya.',
          },
        ],
      },
      {
        id: 'step-2',
        stepRole: 'pms',
        waitFor: 'pms',
        guestLineJa:
          'では、40,000円[えん]の返金手続[へんきんてつづ]きと領収書[りょうしゅうしょ]をお願[ねが]いします。',
        guestLineId:
          'Kalau begitu mohon proses refund penuh ¥40,000 dan cetak struknya.',
        expression: 'neutral',
        requiredPmsActions: ['PROCESS_PAYMENT', 'ISSUE_RECEIPT'],
        pmsPromptHintId:
          'Buka PMS: Masuk tab 会計・精算, masukkan nominal Refund ¥40,000 lalu klik Proses Refund & Terbitkan Struk Refund.',
      },
      {
        id: 'step-3',
        stepRole: 'closing',
        guestWaitingCueOnly: true,
        waitFor: 'dialogue',
        guestLineJa:
          '（全額返金[ぜんがくへんきん]40,000円[えん]と明細書[めいさいしょ]のお渡[わた]しを待[ま]っている…）',
        guestLineId:
          'Menunggu staf menyerahkan refund penuh ¥40,000, struk, dan ucapan perpisahan...',
        expression: 'neutral',
        choices: [
          {
            id: 'hk9e-keigo',
            textJa:
              '全額[ぜんがく]40,000円[えん]と領収書[りょうしゅうしょ]をお渡[わた]しいたします。お気[き]をつけてお帰[かえ]りくださいませ。',
            textId:
              'Berikut refund ¥40,000 dan struk Anda. Hati-hati dalam perjalanan pulang.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa:
              '白馬[はくば]の景色[けしき]も温泉[おんせん]も素晴[すば]らしかったです！本当[ほんとう]にありがとうございました！',
            guestReplyId:
              'Pemandangan Hakuba dan onsennya luar biasa! Terima kasih banyak atas pelayanannya!',
          },
          {
            id: 'hk9e-baito',
            textJa:
              '40,000円[えん]のお返[かえ]しになります。またのご来店[らいてん]お待[ま]ちしてます。',
            textId:
              'Ini menjadi pengembalian ¥40,000. Kami tunggu kunjungan toko berikutnya.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa:
              'はい、受[う]け取[と]りました。どうも。',
            guestReplyId: 'Ya, sudah saya terima. Terima kasih.',
            mistakeExplanationId:
              '[Baito Keigo & Istilah Salah] Jangan gunakan "お返しになります" dan "ご来店". Gunakan "お渡しいたします" dan "またのお越し".',
            recommendedJa:
              '全額[ぜんがく]40,000円[えん]と領収書[りょうしゅうしょ]をお渡[わた]しいたします。お気[き]をつけてお帰[かえ]りくださいませ。',
            recommendedId:
              'Ini ¥40,000 Anda. Kami nantikan kedatangan Anda kembali.',
          },
          {
            id: 'hk9e-direction',
            textJa:
              '40,000円[えん]をお預[あず]かりいたしまして、またのお越[こ]しをお待[ま]ちなさいます。',
            textId:
              'Saya menerima (arah terbalik!) ¥40,000 dan menunggu (Sonkeigo keliru) Anda lagi.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa:
              'えっと…40,000円[えん]は私[わたし]に返[かえ]していただけますよね？',
            guestReplyId: 'Eh... bukannya ¥40,000 itu dikembalikan kepada saya?',
            mistakeExplanationId:
              '[Arah & Subjek Terbalik] Kembalikan dana ¥40,000 kepada tamu dan nantikan kedatangan tamu kembali.',
            recommendedJa:
              '全額[ぜんがく]40,000円[えん]と領収書[りょうしゅうしょ]をお渡[わた]しいたします。お気[き]をつけてお帰[かえ]りくださいませ。',
            recommendedId:
              'Ini refund penuh ¥40,000 dan struk Anda. Hati-hati dalam perjalanan pulang.',
          },
        ],
      },
    ],
    keyPhrases: [
      {
        phraseJa: '全額[ぜんがく]ご返金[へんきん]いたします',
        phraseId: 'Kami kembalikan secara penuh (100%)',
        contextId: 'Full deposit refund tanpa potongan',
      },
      {
        phraseJa: '追加[ついか]利用[りよう]は0円[えん]でございます',
        phraseId: 'Tidak ada biaya tambahan (¥0)',
        contextId: 'Konfirmasi check-out bersih',
      },
    ],
  },

  // =========================================================================
  // 27. Theme Variation — Luggage Storage & Hakuba Local Transport
  // =========================================================================
  {
    id: 'scn-hakuba-luggage-transport',
    titleJa: 'チェックアウト後[ご]の荷物[にもつ]預[あず]かりと白馬[はくば]シャトル案内[あんない]',
    titleId: 'Layanan: Penitipan Bagasi & Petunjuk Bus Shuttle Hakuba',
    category: 'service_request',
    guestName: '{guest_name}',
    guestNameRuby: 'ハンナ・ウェーバー',
    archetype: 'foreign_tourist',
    preferredPayment: 'Card',
    memoSummaryId:
      'Tamu ingin titip koper setelah check-out hingga pukul 15:00 & tanya rute shuttle bus ke Stasiun Hakuba. Verifikasi reservasi/ID, catat bagasi (荷物預かり登録) di 予約一覧.',
    document: {
      docType: 'Passport',
      holderName: '{guest_name}',
      holderNameRuby: 'ハンナ・ウェーバー',
      documentNumber: 'PP-6482-1190',
      nationality: 'Germany',
      expiryDate: '2031-02-14',
    },
    initialReservations: [
      {
        id: 'res-hk-luggage',
        bookingCode: 'OM-5012',
        guestName: '{guest_name}',
        guestNameRuby: 'ハンナ・ウェーバー',
        roomType: 'Double',
        smoking: '禁煙',
        nights: 2,
        highFloorRequested: false,
        quietRequested: false,
        checkInStatus: 'CheckedOut',
        prepaid: true,
        customNightRate: 60000,
        roomPlanLabel: 'Twin Bedroom',
        extras: [],
        note: 'Minta titip koper hingga 15:00 & info shuttle ke Hakuba Station',
      },
    ],
    activeReservationId: 'res-hk-luggage',
    pmsExpectations: {
      roomType: 'Double',
      smoking: '禁煙',
      highFloor: false,
      quiet: false,
      nights: 2,
      paymentRequired: false,
      totalBill: 0,
    },
    steps: [
      {
        id: 'step-1',
        stepRole: 'opening',
        waitFor: 'dialogue',
        guestLineJa:
          'すみません、夕方[ゆうがた]の電車[でんしゃ]まで白馬村[はくばむら]を散歩[さんぽ]したいのですが、荷物[にもつ]を預[あず]けて白馬駅行[はくばえきゆ]きのシャトルバス乗[の]り場[ば]を教[おし]えていただけますか？',
        guestLineId:
          'Permisi, saya ingin jalan-jalan di Desa Hakuba sebelum kereta sore. Bisakah saya menitipkan koper dan menanyakan lokasi halte bus shuttle ke Stasiun Hakuba?',
        expression: 'neutral',
        handsOverDocument: true,
        choices: [
          {
            id: 'hk10-keigo',
            textJa:
              'かしこまりました。お荷物[にもつ]はフロントにて無料[むりょう]でお預[あず]かりいたします。',
            textId:
              'Baik, koper Anda kami simpan gratis di meja front desk.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa:
              '無料[むりょう]なんですね、助[たす]かります！',
            guestReplyId: 'Gratis ya, sangat membantu!',
          },
          {
            id: 'hk10-wrong-proc',
            textJa:
              'チェックアウト後[ご]は預[あず]かれませんので駅[えき]のロッカーへどうぞ。',
            textId:
              'Setelah check-out kami tidak menerima penitipan, silakan pakai loker stasiun.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -11,
            reactionExpression: 'angry',
            guestReplyJa:
              'えっ、ホテルで預[あず]かってもらえないんですか？大[おお]きいスーツケースなんですが…',
            guestReplyId:
              'Hah, hotel tidak mau menyimpan bagasi ya? Padahal koper saya besar lho...',
            mistakeExplanationId:
              '[Pelanggaran SOP Omotenashi] Hotel selalu menyediakan penitipan bagasi gratis (荷物預かり) bagi tamu check-out di hari yang sama! Catat di PMS.',
            recommendedJa:
              'かしこまりました。お荷物[にもつ]はフロントにて無料[むりょう]でお預[あず]かりいたします。',
            recommendedId:
              'Setelah check-out pun kami simpan bagasi Anda dengan aman di front desk.',
          },
          {
            id: 'hk10-sonkeigo',
            textJa:
              'お荷物[にもつ]をお預[あず]かりになられまして、私[わたくし]がご案内[あんない]なさいます。',
            textId:
              'Anda menitipkan kepada saya (Sonkeigo terbalik!) dan saya sendiri memandu Anda.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa:
              'えっ？敬語[けいご]が少し変[へん]な気[き]がしますが…お願いします。',
            guestReplyId: 'Eh? Bahasanya agak aneh rasanya... tapi tolong ya.',
            mistakeExplanationId:
              '[Salah Subjek Sonkeigo] Staf menggunakan Kenjougo untuk tindakannya sendiri: "お預かりいたします" dan "ご案内いたします".',
            recommendedJa:
              'かしこまりました。お荷物[にもつ]はフロントにて無料[むりょう]でお預[あず]かりいたします。',
            recommendedId:
              'Koper akan kami simpan dengan aman di front desk.',
          },
        ],
      },
      {
        id: 'step-open-2',
        stepRole: 'opening',
        waitFor: 'dialogue',
        guestLineJa:
          '無料[むりょう]で助[たす]かります！白馬駅行[はくばえきゆ]きシャトルバスの乗[の]り場[ば]はどこですか？',
        guestLineId:
          'Gratis sangat membantu! Di mana halte bus shuttle ke Stasiun Hakuba?',
        expression: 'neutral',
        handsOverDocument: true,
        choices: [
          {
            id: 'hk10o2-keigo',
            textJa:
              '正面玄関[しょうめんげんかん]右手[みぎて]から30分[ぷん]毎[ごと]に出[で]ております。身分証[みぶんしょう]を拝見[はいけん]できますでしょうか。',
            textId:
              'Di sebelah kanan pintu utama tiap 30 menit. Boleh lihat identitas Anda?',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa:
              'ホテルのすぐ前[まえ]なんですね！こちらパスポートです。',
            guestReplyId: 'Tepat di depan hotel ya! Ini paspor saya.',
          },
          {
            id: 'hk10o2-wrong',
            textJa:
              'バスは裏口[うらぐち]から1時間[じかん]おきです。荷物[にもつ]の登録[とうろく]は不要[ふよう]ですよ。',
            textId:
              'Bus berangkat tiap 1 jam dari pintu belakang; bagasi tak perlu dicatat.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -10,
            reactionExpression: 'angry',
            guestReplyJa:
              'えっ、荷物[にもつ]を登録[とうろく]しなくて本当[ほんとう]に大丈夫[だいじょうぶ]ですか？',
            guestReplyId: 'Hah, bagasinya tidak dicatat apa benar aman?',
            mistakeExplanationId:
              '[Info & SOP Salah] Shuttle bus berangkat dari kanan pintu utama tiap 30 menit, dan bagasi WAJIB diverifikasi ID serta dicatat di PMS.',
            recommendedJa:
              '正面玄関[しょうめんげんかん]右手[みぎて]から30分[ぷん]毎[ごと]に出[で]ております。身分証[みぶんしょう]を拝見[はいけん]できますでしょうか。',
            recommendedId:
              'Dari sebelah kanan pintu utama tiap 30 menit. Boleh lihat identitas Anda?',
          },
          {
            id: 'hk10o2-baito',
            textJa:
              '玄関[げんかん]出[で]てすぐです。パスポート見[み]せてもらえますか。',
            textId:
              'Bagian keluar pintu langsung ya. Boleh lihat bagian paspornya?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa:
              'はい…こちらパスポートです。右手[みぎて]で合[あ]ってますか？',
            guestReplyId: 'Ya... ini paspor saya. Betul di sebelah kanan kan?',
            mistakeExplanationId:
              '[Baito Keigo & Info Kurang] Hindari pengulangan "〜の方" dan sebutkan arah kanan serta jadwal tiap 30 menit.',
            recommendedJa:
              '正面玄関[しょうめんげんかん]右手[みぎて]から30分[ぷん]毎[ごと]に出[で]ております。身分証[みぶんしょう]を拝見[はいけん]できますでしょうか。',
            recommendedId:
              'Dari sebelah kanan pintu utama tiap 30 menit. Boleh lihat identitas Anda?',
          },
        ],
      },
      {
        id: 'step-2',
        stepRole: 'pms',
        waitFor: 'pms',
        guestLineJa:
          'パスポートです。15時[じ]ごろ引[ひ]き取[と]りに参[まい]りますのでよろしくお願[ねが]いします。',
        guestLineId:
          'Ini paspornya. Saya akan kembali mengambil sekitar pukul 15:00, mohon bantuannya.',
        expression: 'neutral',
        handsOverDocument: true,
        requiredPmsActions: ['VERIFY_ID', 'STORE_LUGGAGE'],
        pmsPromptHintId:
          'Buka PMS: Verifikasi Paspor di 本人確認, lalu klik 荷物預かり登録 (Catat Bagasi) pada reservasi tamu di 予約一覧.',
      },
      {
        id: 'step-3',
        stepRole: 'closing',
        guestWaitingCueOnly: true,
        waitFor: 'dialogue',
        guestLineJa:
          '（パスポートと荷物引換券[にもつひきかえけん]のお渡[わた]しを待[ま]っている…）',
        guestLineId:
          'Menunggu staf mengembalikan paspor dan menyerahkan tiket penitipan bagasi...',
        expression: 'neutral',
        choices: [
          {
            id: 'hk10e-keigo',
            textJa:
              'パスポートをお返[かえ]しし、荷物預[にもつあず]かり引換券[ひきかえけん]をお渡[わた]しいたします。',
            textId:
              'Berikut paspor dan tiket penitipan bagasi Anda.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa:
              'はい、受[う]け取[と]りました！',
            guestReplyId: 'Ya, sudah saya terima!',
          },
          {
            id: 'hk10e-baito',
            textJa:
              'パスポートと引換券[ひきかえけん]になります。なくさないでくださいね。',
            textId:
              'Ini menjadi bagian paspor dan tiketnya. Jangan sampai hilang ya.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa:
              'はい…気[き]をつけます。',
            guestReplyId: 'Ya... akan saya jaga.',
            mistakeExplanationId:
              '[Baito Keigo] "〜の方になります" adalah Baito Keigo. Gunakan "お渡しいたします".',
            recommendedJa:
              'パスポートをお返[かえ]しし、荷物預[にもつあず]かり引換券[ひきかえけん]をお渡[わた]しいたします。',
            recommendedId: 'Berikut paspor dan tiket penitipan bagasi Anda.',
          },
          {
            id: 'hk10e-direction',
            textJa:
              '引換券[ひきかえけん]をお預[あず]かりいたしましたので、私[わたくし]が大切[たいせつ]に持[も]ち帰[かえ]ります。',
            textId:
              'Saya terima tiketnya dari Anda dan akan saya bawa pulang sendiri.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa:
              'えっ？引換券[ひきかえけん]は私[わたし]が持[も]つんですよね？',
            guestReplyId: 'Lho? Bukannya tiket klaimnya saya yang pegang?',
            mistakeExplanationId:
              '[Arah Terbalik] Tiket klaim bagasi wajib diserahkan kepada tamu untuk pengambilan nanti.',
            recommendedJa:
              'パスポートをお返[かえ]しし、荷物預[にもつあず]かり引換券[ひきかえけん]をお渡[わた]しいたします。',
            recommendedId: 'Ini paspor Anda kembali dan tiket penitipan bagasi Anda.',
          },
        ],
      },
      {
        id: 'step-close-2',
        stepRole: 'closing',
        waitFor: 'dialogue',
        guestLineJa:
          '15時[じ]に戻[もど]る際[さい]、受取[うけと]りに必要[ひつよう]なものはありますか？',
        guestLineId:
          'Saat kembali pukul 15:00, apa yang perlu saya tunjukkan untuk mengambil koper?',
        expression: 'neutral',
        choices: [
          {
            id: 'hk10e2-keigo',
            textJa:
              'お戻[もど]りの際[さい]はこの引換券[ひきかえけん]をご提示[ていじ]くださいませ。白馬散策[はくばさんさく]をお楽[たの]しみくださいませ。',
            textId:
              'Saat kembali silakan tunjukkan tiket ini. Selamat menikmati jalan-jalan di Hakuba!',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa:
              '身軽[みがる]になって助[たす]かります！15時[じ]にまた戻[もど]りますね、ありがとうございます！',
            guestReplyId:
              'Senang sekali bisa jalan-jalan tanpa beban koper! Saya kembali jam 15:00 ya, terima kasih!',
          },
          {
            id: 'hk10e2-baito',
            textJa:
              '顔[かお]を覚[おぼ]えてるので手[て]ぶらで大丈夫[だいじょうぶ]ですよ！気[き]をつけて！',
            textId:
              'Saya hafal wajah Anda kok, jadi datang tanpa tiket pun aman! Hati-hati!',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa:
              'えっ、引換券[ひきかえけん]なしだと別[べつ]のスタッフに伝[つた]わりませんか…？',
            guestReplyId: 'Eh, kalau tanpa tiket nanti staf lain bagaimana...?',
            mistakeExplanationId:
              '[SOP & Terlalu Kasual] Tiket klaim bagasi wajib ditunjukkan saat pengambilan, bukan mengandalkan hafalan wajah.',
            recommendedJa:
              'お戻[もど]りの際[さい]はこの引換券[ひきかえけん]をご提示[ていじ]くださいませ。白馬散策[はくばさんさく]をお楽[たの]しみくださいませ。',
            recommendedId: 'Saat kembali silakan tunjukkan tiket klaim ini.',
          },
          {
            id: 'hk10e2-sonkeigo',
            textJa:
              '15時[じ]に私[わたくし]がお戻[もど]りいたしますので、お待[ま]ちくださいませ。',
            textId:
              'Pukul 15:00 saya sendiri akan kembali ke sini, jadi harap tunggu saya.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa:
              'えっ？戻[もど]るのは私[わたし]ですよね…？まあ、どうも。',
            guestReplyId: 'Eh? Yang kembali kan saya...? Ya sudahlah, terima kasih.',
            mistakeExplanationId:
              '[Salah Subjek] Yang kembali adalah tamu ("お戻りの際は"), sedangkan staf menunggu kedatangan tamu.',
            recommendedJa:
              'お戻[もど]りの際[さい]はこの引換券[ひきかえけん]をご提示[ていじ]くださいませ。白馬散策[はくばさんさく]をお楽[たの]しみくださいませ。',
            recommendedId: 'Saat kembali mohon tunjukkan tiket ini. Kami tunggu ya.',
          },
        ],
      },
    ],
    keyPhrases: [
      {
        phraseJa: '荷物[にもつ]預[あず]かり引換券[ひきかえけん]',
        phraseId: 'Tiket klaim penitipan bagasi',
        contextId: 'Serah terima bagasi sementara',
      },
      {
        phraseJa: '正面[しょうめん]玄関[げんかん]を出て右手[みぎて]',
        phraseId: 'Keluar pintu utama lalu di sebelah kanan',
        contextId: 'Petunjuk arah halte bus shuttle Hakuba',
      },
    ],
  },

  // =========================================================================
  // 28. Theme Variation — Facility / Onsen Rule & Locker Key Issue Follow-Up
  // =========================================================================
  {
    id: 'scn-hakuba-onsen-facility',
    titleJa: '温泉[おんせん]ルール説明[せつめい]とロッカー連動[れんどう]キー再発行[さいはっこう]',
    titleId: 'Layanan: Aturan Onsen & Perbaikan Akses Kunci Loker Ski',
    category: 'service_request',
    guestName: '{guest_name}',
    guestNameRuby: '{guest_name}',
    archetype: 'business_woman',
    preferredPayment: 'Card',
    memoSummaryId:
      'Tamu menanyakan aturan handuk Onsen 2F & melapor kunci kartu gagal membuka Ski Locker 1F. Verifikasi ID di 本人確認 & Terbitkan Ulang Kunci (キー再発行) untuk kamar 401 di 客室管理.',
    document: {
      docType: 'DriverLicense',
      holderName: '{guest_name}',
      holderNameRuby: '{guest_name}',
      documentNumber: 'JP-4490-6120',
      nationality: 'Japan',
      expiryDate: '2030-09-05',
    },
    occupiedRoomSetup: {
      roomNumber: '401',
      occupantName: '{guest_name}',
      type: 'Single',
      smoking: '禁煙',
    },
    initialReservations: [
      {
        id: 'res-hk-onsen-key',
        bookingCode: 'OM-5190',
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
        note: 'Kamar 401 · Masalah kartu kunci tidak membuka 1F Ski Locker & tanya aturan Onsen',
      },
    ],
    activeReservationId: 'res-hk-onsen-key',
    pmsExpectations: {
      roomType: 'Single',
      smoking: '禁煙',
      highFloor: false,
      quiet: false,
      nights: 2,
      targetOccupiedRoom: '401',
      paymentRequired: false,
      totalBill: 0,
    },
    steps: [
      {
        id: 'step-1',
        stepRole: 'opening',
        waitFor: 'dialogue',
        guestLineJa:
          'すみません、401号室[ごうしつ]の{guest_name}です。これから2階[かい]の温泉[おんせん]に入[はい]りたいのですがタオルは脱衣所[だついじょ]にありますか？あと、1階[かい]のスキーロッカーがカードキーで開[あ]かなくて困[こま]っています。',
        guestLineId:
          'Permisi, saya {guest_name} dari kamar 401. Saya ingin ke onsen di lantai 2, apakah handuk tersedia di ruang ganti? Lalu loker ski saya di 1F tidak mau terbuka dengan kartu kunci.',
        expression: 'confused',
        handsOverDocument: true,
        choices: [
          {
            id: 'hk11-keigo',
            textJa:
              'ご不便[ふべん]をお詫[わ]び申[もう]し上[あ]げます。2階[かい]温泉[おんせん]はお部屋[へや]のタオルをご持参[じさん]くださいませ。',
            textId:
              'Mohon maaf atas kendala ini. Harap bawa handuk dari kamar Anda ke Onsen 2F.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 3,
            reactionExpression: 'happy',
            guestReplyJa:
              'なるほど、部屋[へや]からタオルを持[も]っていくんですね！',
            guestReplyId: 'Oh begitu, bawa handuk dari kamar ya!',
          },
          {
            id: 'hk11-wrong-proc',
            textJa:
              'タオルは温泉[おんせん]にございます。ロッカーは明日[あした]までお待[ま]ちください。',
            textId:
              'Handuk ada banyak di onsen. Untuk loker, tunggu sampai besok saja.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -12,
            reactionExpression: 'angry',
            guestReplyJa:
              'えっ、今[いま]スキー板[いた]を出[だ]したいんですが…それに本当[ほんとう]に温泉[おんせん]にタオルがあるんですか？',
            guestReplyId:
              'Hah, saya perlu mengambil papan ski sekarang lho... dan apa benar di onsen ada handuk?',
            mistakeExplanationId:
              '[Info Salah & SOP Buruk] Di ALPS HOTEL HAKUBA, Onsen 2F mengharuskan tamu membawa handuk dari kamar, dan kendala kunci wajib segera ditangani!',
            recommendedJa:
              'ご不便[ふべん]をお詫[わ]び申[もう]し上[あ]げます。2階[かい]温泉[おんせん]はお部屋[へや]のタオルをご持参[じさん]くださいませ。',
            recommendedId:
              'Harap bawa handuk dari kamar ke onsen. Kunci loker segera kami tangani.',
          },
          {
            id: 'hk11-time-baito',
            textJa:
              'タオルは部屋[へや]から持[も]っていくことになりますがよろしかったですか。',
            textId:
              'Bagian handuknya menjadi yang dibawa dari kamar, oke ya?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa:
              'はい…それでロッカーの鍵[かぎ]はどうなりますか？',
            guestReplyId: 'Ya... lalu bagaimana dengan kunci loker ski saya?',
            mistakeExplanationId:
              '[Kurang Permintaan Maaf] Minta maaf atas kendala loker dulu dan hindari kata lampau \'tadi\'.',
            recommendedJa:
              'ご不便[ふべん]をお詫[わ]び申[もう]し上[あ]げます。2階[かい]温泉[おんせん]はお部屋[へや]のタオルをご持参[じさん]くださいませ。',
            recommendedId:
              'Mohon maaf atas kendala ini. Mohon bawa handuk dari kamar ke Onsen 2F.',
          },
        ],
      },
      {
        id: 'step-open-2',
        stepRole: 'opening',
        waitFor: 'dialogue',
        guestLineJa:
          'なるほど、部屋[へや]から持[も]っていきます。1階[かい]ロッカーが開[あ]かない件[けん]はどうなりますか？',
        guestLineId:
          'Oh begitu, saya bawa dari kamar. Lalu bagaimana dengan loker ski 1F saya yang tidak terbuka?',
        expression: 'confused',
        handsOverDocument: true,
        choices: [
          {
            id: 'hk11o2-keigo',
            textJa:
              'すぐキーを再発行[さいはっこう]いたしますので、ご本人[ほんにん]確認[かくにん]に身分証[みぶんしょう]を拝見[はいけん]できますでしょうか。',
            textId:
              'Kami terbitkan ulang kuncinya sekarang—bolehkah saya memeriksa identitas Anda?',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa:
              'こちら免許証[めんきょしょう]です、再発行[さいはっこう]をお願[ねが]いします。',
            guestReplyId: 'Ini SIM saya, mohon terbitkan ulang kartunya.',
          },
          {
            id: 'hk11o2-wrong',
            textJa:
              '本人確認[ほんにんかくにん]は不要[ふよう]です。予備[よび]のマスターキーをお貸[か]ししますね。',
            textId:
              'Tidak perlu cek ID. Saya pinjamkan saja kunci master cadangan staf.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -10,
            reactionExpression: 'angry',
            guestReplyJa:
              'えっ、本人[ほんにん]確認[かくにん]なしでマスターキーを渡[わた]すのは危険[きけん]じゃないですか？',
            guestReplyId: 'Hah, bukannya berbahaya meminjamkan master key tanpa cek ID?',
            mistakeExplanationId:
              '[Pelanggaran Keamanan] Terlarang keras meminjamkan master key dan melewatkan verifikasi ID saat penerbitan ulang kunci kamar!',
            recommendedJa:
              'すぐキーを再発行[さいはっこう]いたしますので、ご本人[ほんにん]確認[かくにん]に身分証[みぶんしょう]を拝見[はいけん]できますでしょうか。',
            recommendedId:
              'Kami periksa identitas Anda dan terbitkan ulang kartu kunci khusus kamar Anda.',
          },
          {
            id: 'hk11o2-baito',
            textJa:
              '免許証[めんきょしょう]を出[だ]してもらえれば直[なお]ると思[おも]います。',
            textId:
              'Keluarkan saja bagian SIM-nya, nanti paling juga bener sendiri.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa:
              'え、「直[なお]ると思[おも]います」って…確実[かくじつ]に直[なお]してくださいね。',
            guestReplyId: 'Eh, "paling bener sendiri"... tolong pastikan benar-benar beres ya.',
            mistakeExplanationId:
              '[Baito Keigo & Ragu] Hindari "〜の方" dan kata ragu "直ると思います"; nyatakan penerbitan ulang kunci dengan tegas.',
            recommendedJa:
              'すぐキーを再発行[さいはっこう]いたしますので、ご本人[ほんにん]確認[かくにん]に身分証[みぶんしょう]を拝見[はいけん]できますでしょうか。',
            recommendedId:
              'Segera kami terbitkan ulang kuncinya; bolehkah saya melihat identitas Anda?',
          },
        ],
      },
      {
        id: 'step-2',
        stepRole: 'pms',
        waitFor: 'pms',
        guestLineJa:
          'こちらが免許証[めんきょしょう]です。1階[かい]ロッカーも開[あ]くように再発行[さいはっこう]をお願[ねが]いします。',
        guestLineId:
          'Ini SIM saya. Tolong terbitkan ulang kunci agar bisa membuka loker 1F juga ya.',
        expression: 'neutral',
        handsOverDocument: true,
        requiredPmsActions: ['VERIFY_ID', 'REISSUE_KEY'],
        pmsPromptHintId:
          'Buka PMS: Verifikasi SIM di 本人確認, lalu masuk 客室管理 dan klik kamar 401 -> キー再発行 (Terbitkan Ulang Kunci).',
      },
      {
        id: 'step-3',
        stepRole: 'closing',
        guestWaitingCueOnly: true,
        waitFor: 'dialogue',
        guestLineJa:
          '（新[あたら]しい連動[れんどう]キーと免許証[めんきょしょう]のお渡[わた]しを待[ま]っている…）',
        guestLineId:
          'Menunggu staf menyerahkan SIM dan kartu kunci baru yang sudah sinkron dengan Ski Locker 1F...',
        expression: 'neutral',
        choices: [
          {
            id: 'hk11e-keigo',
            textJa:
              'ロッカー連動[れんどう]の新[あたら]しいキーと免許証[めんきょしょう]をお返[かえ]しいたします。なお、旧[きゅう]カードは無効[むこう]となっております。',
            textId:
              'Berikut SIM dan kunci baru yang terhubung ke loker; kartu lama sudah nonaktif.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa:
              '安心[あんしん]しました！旧[きゅう]カードが無効[むこう]ならセキュリティも万全[ばんぜん]ですね。',
            guestReplyId: 'Lega! Kalau kartu lama dinonaktifkan berarti keamanannya terjaga ya.',
          },
          {
            id: 'hk11e-wrong',
            textJa:
              '新[あたら]しいキーです。旧[きゅう]カードも予備[よび]としてそのまま使[つか]えます。',
            textId:
              'Ini kunci barunya. Kartu lama masih bisa dipakai sebagai cadangan kok.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa:
              'え？不具合[ふぐあい]のあった旧[きゅう]カードも使[つか]えるままなんですか？',
            guestReplyId: 'Eh? Kartu lama yang bermasalah masih aktif juga?',
            mistakeExplanationId:
              '[Salah SOP Kunci] Saat Reissue Key dilakukan, kartu lama otomatis dinonaktifkan demi keamanan.',
            recommendedJa:
              'ロッカー連動[れんどう]の新[あたら]しいキーと免許証[めんきょしょう]をお返[かえ]しいたします。なお、旧[きゅう]カードは無効[むこう]となっております。',
            recommendedId:
              'Berikut kunci baru Anda. Kartu lama sudah kami nonaktifkan.',
          },
          {
            id: 'hk11e-baito',
            textJa:
              '新[あたら]しいキーになります。これで開[あ]くはずですよ。',
            textId:
              'Ini menjadi bagian kunci barunya. Harusnya pakai ini sudah kebuka ya.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa:
              'はい…旧[きゅう]カードはどうなりますか？',
            guestReplyId: 'Ya... lalu kartu lamanya bagaimana?',
            mistakeExplanationId:
              '[Baito Keigo & Info Kurang] Hindari "〜の方になります" dan konfirmasikan bahwa kartu lama sudah dinonaktifkan.',
            recommendedJa:
              'ロッカー連動[れんどう]の新[あたら]しいキーと免許証[めんきょしょう]をお返[かえ]しいたします。なお、旧[きゅう]カードは無効[むこう]となっております。',
            recommendedId:
              'Ini kartu kunci baru Anda. Kartu lama sudah kami nonaktifkan.',
          },
        ],
      },
      {
        id: 'step-close-2',
        stepRole: 'closing',
        waitFor: 'dialogue',
        guestLineJa:
          'これで安心[あんしん]です。ところで今夜[こんや]の温泉[おんせん]は何時[なんじ]まで入[はい]れますか？',
        guestLineId:
          'Lega rasanya! Ngomong-ngomong, malam ini onsen buka sampai jam berapa ya?',
        expression: 'neutral',
        choices: [
          {
            id: 'hk11e2-keigo',
            textJa:
              '温泉[おんせん]は22時[じ]まで営業[えいぎょう]しております。どうぞごゆっくりお寛[くつろ]ぎくださいませ。',
            textId:
              'Onsen buka sampai 22:00. Silakan menikmati waktu berendam dengan nyaman.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa:
              'すぐに対応[たいおう]してくださりありがとうございます！温泉[おんせん]へ行[い]ってきます！',
            guestReplyId:
              'Terima kasih banyak sudah langsung menanganinya! Saya ke onsen dulu!',
          },
          {
            id: 'hk11e2-baito',
            textJa:
              '温泉[おんせん]は22時[じ]までになりますのでお気[き]をつけて。',
            textId:
              'Bagian onsennya menjadi sampai jam 22:00 ya, hati-hati.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa:
              'はい…22時[じ]までですね。',
            guestReplyId: 'Ya... sampai jam 22:00 ya.',
            mistakeExplanationId:
              '[Baito Keigo] "温泉の方" dan "〜になります" adalah Baito Keigo. Gunakan "営業しております".',
            recommendedJa:
              '温泉[おんせん]は22時[じ]まで営業[えいぎょう]しております。どうぞごゆっくりお寛[くつろ]ぎくださいませ。',
            recommendedId:
              'Onsen buka sampai pukul 22:00. Silakan menikmati waktu Anda.',
          },
          {
            id: 'hk11e2-sonkeigo',
            textJa:
              '私[わたくし]が2階[かい]温泉[おんせん]でゆっくりお寛[くつろ]ぎいたしますので、お先[さき]にどうぞ。',
            textId:
              'Saya sendiri akan bersantai (Kenjougo!) di onsen 2F, silakan duluan.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa:
              'えっ…？まあ、キーありがとうございました。',
            guestReplyId: 'Eh...? Ya sudahlah, terima kasih kuncinya.',
            mistakeExplanationId:
              '[Salah Subjek Kenjougo] Jangan menggunakan "お寛ぎいたします" untuk diri sendiri kepada tamu; gunakan "お寛ぎくださいませ".',
            recommendedJa:
              '温泉[おんせん]は22時[じ]まで営業[えいぎょう]しております。どうぞごゆっくりお寛[くつろ]ぎくださいませ。',
            recommendedId: 'Silakan beristirahat dengan nyaman di onsen lantai 2.',
          },
        ],
      },
    ],
    keyPhrases: [
      {
        phraseJa: 'ご不便[ふべん]をおかけし申[もう]し訳[わけ]ございません',
        phraseId: 'Mohon maaf telah menimbulkan ketidaknyamanan',
        contextId: 'Merespons kendala fasilitas / kunci loker',
      },
      {
        phraseJa: '脱衣所[だついじょ]',
        phraseId: 'Ruang ganti (Onsen)',
        contextId: 'Menjelaskan aturan handuk di Onsen',
      },
    ],
  },
];
