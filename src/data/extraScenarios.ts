import { GuestScenario } from '../types/game';

export const EXTRA_SCENARIO_TEMPLATES: GuestScenario[] = [
  // 8. Lost Room Key (ルームキー紛失)
  {
    id: 'scn-lost-key',
    templateId: 'scn-lost-key',
    titleJa: 'ルームキー紛失[ふんしつ]の再発行[さいはっこう]',
    titleId: 'Kehilangan Kunci Kamar (Reissue Key)',
    category: 'service_request',
    guestName: '{guest_name}',
    guestNameRuby: '{guest_name}',
    archetype: 'salaryman',
    preferredPayment: 'Card',
    memoSummaryId:
      'Tamu kamar 204 kehilangan kunci kamar. Verifikasi ID terlebih dahulu demi keamanan lalu terbitkan ulang kunci (キー再発行) di Rak Kamar.',
    document: {
      docType: 'DriverLicense',
      holderName: '{guest_name}',
      holderNameRuby: '{guest_name}',
      documentNumber: 'JP-5190-3321',
      nationality: 'Japan',
      expiryDate: '2030-06-12',
      notes: 'Tamu Menginap Kamar 204 · Kunci Kamar Hilang',
    },
    initialReservations: [
      {
        id: 'res-lost-key',
        bookingCode: 'OM-4101',
        guestName: '{guest_name}',
        guestNameRuby: '{guest_name}',
        roomType: 'Double',
        smoking: '喫煙',
        nights: 2,
        highFloorRequested: false,
        quietRequested: false,
        checkInStatus: 'CheckedIn',
        assignedRoom: '204',
        prepaid: true,
        extras: [],
        note: 'Menginap di Kamar 204 · Lapor kunci hilang',
      },
    ],
    activeReservationId: 'res-lost-key',
    occupiedRoomSetup: {
      roomNumber: '204',
      occupantName: '{guest_name}',
      type: 'Double',
      smoking: '喫煙',
    },
    pmsExpectations: {
      roomType: 'Double',
      smoking: '喫煙',
      highFloor: false,
      quiet: false,
      nights: 2,
      targetOccupiedRoom: '204',
      paymentRequired: false,
      totalBill: 0,
    },
    steps: [
      {
        id: 'step-1',
        stepRole: 'opening',
        waitFor: 'dialogue',
        guestLineJa:
          'すみません、部屋[へや]のルームキーをなくしてしまったようで…再発行[さいはっこう]できますか？',
        guestLineId:
          'Permisi, sepertinya saya kehilangan kunci kamar saya... Apakah bisa diterbitkan ulang?',
        expression: 'confused',
        choices: [
          {
            id: 'lk-keigo',
            textJa:
              'ご不便[ふべん]をおかけしております。再発行[さいはっこう]を承[うけたまわ]りますので、お名前[なまえ]をお伺[うかが]いできますでしょうか。',
            textId:
              'Mohon maaf atas ketidaknyamanannya. Kami dapat menerbitkan ulang, boleh saya tahu nama Anda?',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa: '{guest_name}です。部屋[へや]は204号室[ごうしつ]です。',
            guestReplyId: 'Saya {guest_name}, kamar 204.',
          },
          {
            id: 'lk-sop-context',
            textJa:
              'キーの再発行[さいはっこう]はお部屋[へや]番号[ばんごう]だけで承[うけたまわ]っております。',
            textId:
              'Bagian penerbitan ulang kuncinya cukup nomor kamar saja apakah oke tadi?',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -10,
            reactionExpression: 'confused',
            guestReplyJa: 'えっと、{guest_name}です。204号室[ごうしつ]ですが確認[かくにん]いりませんか？',
            guestReplyId: 'Eh, kamar 204. Apakah tidak perlu verifikasi identitas?',
            mistakeExplanationId:
              '[Pelanggaran SOP Keamanan] Jangan menerbitkan ulang kunci hanya dari nomor kamar tanpa cek identitas.',
            recommendedJa:
              'ご不便[ふべん]をおかけしております。再発行[さいはっこう]を承[うけたまわ]りますので、お名前[なまえ]をお伺[うかが]いできますでしょうか。',
            recommendedId:
              'Baik, kami terbitkan ulang kuncinya. Boleh konfirmasi nama dan nomor kamar?',
          },
          {
            id: 'lk-sonkeigo-mix',
            textJa:
              'ご心配[しんぱい]おかけいたしました。私[わたくし]がお名前[なまえ]をおっしゃいます。',
            textId:
              'Maaf membuat khawatir. Saya sendiri yang mengucapkan (kata hormat) nama Anda.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: '{guest_name}と申[もう]します。部屋[へや]は204号室[ごうしつ]です。',
            guestReplyId: 'Nama saya {guest_name}. Kamar saya 204.',
            mistakeExplanationId:
              '[Salah Sonkeigo vs Kenjougo] "おっしゃいます" untuk ucapan tamu. Gunakan "お伺いいたします".',
            recommendedJa: 'ご不便[ふべん]をおかけしております。再発行[さいはっこう]を承[うけたまわ]りますので、お名前[なまえ]をお伺[うかが]いできますでしょうか。',
            recommendedId: 'Boleh saya menanyakan nama Anda?',
          },
        ],
      },
      {
        id: 'step-open-2',
        stepRole: 'opening',
        waitFor: 'dialogue',
        guestLineJa: '204号室[ごうしつ]の{guest_name}です。すぐ新[あたら]しいキーをもらえますか？',
        guestLineId: 'Saya {guest_name} dari kamar 204. Bisa langsung dapat kunci baru?',
        expression: 'neutral',
        choices: [
          {
            id: 'lk1b-keigo',
            textJa:
              '防犯上[ぼうはんじょう]、身分証明書[みぶんしょうめいしょ]をご提示[ていじ]いただけますでしょうか。',
            textId:
              'Demi keamanan, bolehkah saya memeriksa kartu identitas Anda terlebih dahulu?',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa: 'あ、はい。こちらが免許証[めんきょしょう]です。お願[ねが]いします。',
            guestReplyId: 'Oh, baik. Ini SIM saya. Mohon bantuannya.',
          },
          {
            id: 'lk1b-sop-nocheck',
            textJa:
              'はい、確認[かくにん]は不要[ふよう]ですのでそのまま新[あたら]しいキーをお渡[わた]ししますね。',
            textId:
              'Ya, tidak perlu verifikasi kok, saya langsung serahkan kunci barunya ya.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -11,
            reactionExpression: 'confused',
            guestReplyJa:
              'えっ、身分証[みぶんしょう]の確認[かくにん]はしなくて大丈夫[だいじょうぶ]なんですか？念[ねん]のため出[だ]しますね。',
            guestReplyId:
              'Eh, cek identitas tidak perlu ya? Untuk jaga-jaga ini saya tunjukkan.',
            mistakeExplanationId:
              '[Pelanggaran SOP Keamanan Hotel] Menerbitkan ulang kunci kamar tanpa memverifikasi kartu identitas tamu sangat berbahaya bagi keamanan hotel!',
            recommendedJa:
              '防犯上[ぼうはんじょう]、身分証明書[みぶんしょうめいしょ]をご提示[ていじ]いただけますでしょうか。',
            recommendedId:
              'Demi keamanan, bolehkah saya memeriksa kartu identitas Anda?',
          },
          {
            id: 'lk1b-sonkeigo',
            textJa:
              'ただいま私[わたくし]が身分証[みぶんしょう]を拝見[はいけん]されますのでお待[ま]ちください。',
            textId:
              'Sekarang saya melihat (bentuk hormat diri sendiri) identitas Anda, mohon tunggu.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'えっと…こちら免許証[めんきょしょう]ですので確認[かくにん]してください。',
            guestReplyId: 'Umm... ini SIM saya, silakan diperiksa.',
            mistakeExplanationId:
              '[Salah Kenjougo vs Sonkeigo] Jangan gabungkan "拝見" dengan "〜されます". Gunakan "確認いたします".',
            recommendedJa:
              '防犯上[ぼうはんじょう]、身分証明書[みぶんしょうめいしょ]をご提示[ていじ]いただけますでしょうか。',
            recommendedId:
              'Demi keamanan, izinkan saya memeriksa kartu identitas Anda.',
          },
        ],
      },
      {
        id: 'step-2',
        stepRole: 'pms',
        waitFor: 'pms',
        guestLineJa: '部屋[へや]は204号室[ごうしつ]です。すみませんがよろしくお願[ねが]いします。',
        guestLineId: 'Kamar saya 204. Maaf merepotkan, mohon bantuannya.',
        expression: 'neutral',
        handsOverDocument: true,
        requiredPmsActions: ['VERIFY_ID', 'REISSUE_KEY'],
        pmsPromptHintId:
          'Buka PMS: Verifikasi ID di 本人確認, lalu pilih kamar 204 di 客室管理 dan klik キー再発行 (Reissue Key).',
      },
      {
        id: 'step-3',
        stepRole: 'closing',
        guestWaitingCueOnly: true,
        waitFor: 'dialogue',
        guestLineJa:
          '（身分証[みぶんしょう]の返却[へんきゃく]と新[あたら]しいルームキーのお渡[わた]しを待[ま]っている…）',
        guestLineId:
          'Menunggu staf mengembalikan SIM dan menyerahkan kunci baru...',
        expression: 'neutral',
        choices: [
          {
            id: 'lk3-keigo',
            textJa:
              'お待[ま]たせいたしました。ご身分証[みぶんしょう]をお返[かえ]しし、新[あたら]しいルームキーをお渡[わた]しいたします。',
            textId:
              'Terima kasih telah menunggu. Berikut kartu identitas dan kunci kamar baru Anda.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa: 'ありがとうございます。古[ふる]いキーはどうなりますか？',
            guestReplyId: 'Terima kasih. Lalu bagaimana dengan kunci yang lama?',
          },
          {
            id: 'lk3-baito',
            textJa: '新[あたら]しいキーになります、どうぞお受[う]け取[と]りくださいね。',
            textId: 'Ini menjadi bagian kunci barunya, silakan diambil ya.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'あ、はい…古[ふる]いキーはどうなりますか？',
            guestReplyId: 'Oh ya... lalu kunci yang lama bagaimana?',
            mistakeExplanationId:
              '[Baito Keigo] Pola "〜の方になります" tidak alami untuk penyerahan kunci.',
            recommendedJa:
              'お待[ま]たせいたしました。ご身分証[みぶんしょう]をお返[かえ]しし、新[あたら]しいルームキーをお渡[わた]しいたします。',
            recommendedId: 'Ini kunci kamar baru Anda.',
          },
          {
            id: 'lk3-direction',
            textJa:
              '新[あたら]しいキーとご身分証[みぶんしょう]を私[わたくし]がお預[あず]かりいたします。',
            textId: 'Saya menerima (terbalik!) kunci baru dan identitas Anda.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'えっと…キーは私[わたし]がもらえるんですよね？古[ふる]いのは？',
            guestReplyId: 'Eh... kuncinya saya yang bawa kan? Bagaimana dengan yang lama?',
            mistakeExplanationId:
              '[Arah Terbalik] Anda menyerahkan kunci baru dan mengembalikan identitas tamu, bukan menerimanya.',
            recommendedJa:
              'お待[ま]たせいたしました。ご身分証[みぶんしょう]をお返[かえ]しし、新[あたら]しいルームキーをお渡[わた]しいたします。',
            recommendedId: 'Ini kunci baru dan kartu identitas Anda. Kartu lama sudah dinonaktifkan.',
          },
        ],
      },
      {
        id: 'step-close-2',
        stepRole: 'closing',
        waitFor: 'dialogue',
        guestLineJa: 'もし古[ふる]いキーが後[あと]から見[み]つかったらどうすればいいですか？',
        guestLineId: 'Kalau kunci lamanya nanti ketemu, saya harus bagaimana?',
        expression: 'neutral',
        choices: [
          {
            id: 'lk3b-keigo',
            textJa:
              '古[ふる]いキーは無効[むこう]となっております。見[み]つかりましたらフロントへお戻[もど]しください。',
            textId:
              'Kunci lama sudah dinonaktifkan. Bila ketemu, mohon kembalikan ke front desk.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa: '安心[あんしん]しました！見[み]つかったらすぐお返[かえ]ししますね。ありがとうございます！',
            guestReplyId: 'Saya jadi tenang! Jika ketemu langsung saya kembalikan. Terima kasih!',
          },
          {
            id: 'lk3b-sop',
            textJa:
              '古[ふる]いキーはそのまま使[つか]えますので、ご自身[じしん]で処分[しょぶん]なさってください。',
            textId:
              'Kunci lama masih bisa dipakai kok, silakan Anda buang sendiri.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -10,
            reactionExpression: 'confused',
            guestReplyJa: 'えっ、無効[むこう]にしないんですか？防犯上[ぼうはんじょう]ちょっと心配[しんぱい]ですが…',
            guestReplyId: 'Eh, tidak dinonaktifkan? Agak khawatir soal keamanannya...',
            mistakeExplanationId:
              '[Pelanggaran SOP Keamanan] Kunci lama wajib dijelaskan sudah dinonaktifkan dan diminta kembali ke front desk.',
            recommendedJa:
              '古[ふる]いキーは無効[むこう]となっております。見[み]つかりましたらフロントへお戻[もど]しください。',
            recommendedId: 'Kunci lama sudah dinonaktifkan, mohon kembalikan ke front desk.',
          },
          {
            id: 'lk3b-time-baito',
            textJa:
              '古[ふる]い方[ほう]は使[つか]えませんので、見[み]つかったらお持[も]ちになってもよろしかったでしょうか。',
            textId:
              'Yang lama tidak bisa dipakai, kalau ketemu apakah boleh dibawa ke sini tadi?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'あ、はい…見[み]つかったら持[も]ってきます。',
            guestReplyId: 'Oh, baik... nanti saya kembalikan kalau ketemu.',
            mistakeExplanationId:
              '[Kurang Jelas] Gunakan kalimat instruksi saat ini yang jelas untuk meminta pengembalian kunci lama.',
            recommendedJa:
              '古[ふる]いキーは無効[むこう]となっております。見[み]つかりましたらフロントへお戻[もど]しください。',
            recommendedId: 'Kunci lama sudah nonaktif. Mohon kembalikan ke resepsionis jika ditemukan.',
          },
        ],
      },
    ],
    keyPhrases: [
      {
        phraseJa:
          '防犯上[ぼうはんじょう]、身分証明書[みぶんしょうめいしょ]を確認[かくにん]させていただいてもよろしいでしょうか',
        phraseId: 'Demi keamanan, bolehkah saya memeriksa kartu identitas Anda?',
        contextId: 'SOP verifikasi identitas saat kehilangan kunci kamar',
      },
    ],
  },

  // 9. Late Check-out Request (レイトチェックアウト)
  {
    id: 'scn-late-checkout',
    templateId: 'scn-late-checkout',
    titleJa: 'レイトチェックアウトのご相談[そうだん]',
    titleId: 'Permintaan Late Check-out (+Biaya Per Jam)',
    category: 'service_request',
    guestName: '{guest_name}',
    guestNameRuby: '{guest_name}',
    archetype: 'business_woman',
    preferredPayment: 'Card',
    memoSummaryId:
      'Tamu kamar 504 minta Late Check-out sampai 14:00 (2 jam × ¥1,500 = ¥3,000). Proses pembayaran Kartu Kredit & cetak struk di Kasir.',
    document: {
      docType: 'DriverLicense',
      holderName: '{guest_name}',
      holderNameRuby: '{guest_name}',
      documentNumber: 'JP-7721-9034',
      nationality: 'Japan',
      expiryDate: '2029-11-20',
      notes: 'Menginap Kamar 504 · Minta Late Check-out 14:00',
    },
    initialReservations: [
      {
        id: 'res-late-co',
        bookingCode: 'OM-4205',
        guestName: '{guest_name}',
        guestNameRuby: '{guest_name}',
        roomType: 'Double',
        smoking: '喫煙',
        nights: 1,
        highFloorRequested: true,
        quietRequested: false,
        checkInStatus: 'CheckedIn',
        assignedRoom: '504',
        prepaid: true,
        extras: [
          {
            labelJa: 'レイトチェックアウト延長[えんちょう]（2時間[じかん]）',
            labelId: 'Biaya Late Check-out (2 jam × ¥1,500)',
            amount: 3000,
          },
        ],
        note: 'Kamar 504 · Tambahan Late Check-out hingga 14:00',
      },
    ],
    activeReservationId: 'res-late-co',
    occupiedRoomSetup: {
      roomNumber: '504',
      occupantName: '{guest_name}',
      type: 'Double',
      smoking: '喫煙',
    },
    pmsExpectations: {
      roomType: 'Double',
      smoking: '喫煙',
      highFloor: true,
      quiet: false,
      nights: 1,
      targetOccupiedRoom: '504',
      paymentRequired: true,
      totalBill: 3000,
    },
    steps: [
      {
        id: 'step-1',
        stepRole: 'opening',
        waitFor: 'dialogue',
        guestLineJa:
          'おはようございます。今日[きょう]のチェックアウトを14時[じ]まで延[の]ばしたいのですが、可能[かのう]でしょうか。',
        guestLineId:
          'Selamat pagi. Saya ingin memperpanjang check-out hari ini sampai jam 14:00, apakah memungkinkan?',
        expression: 'neutral',
        choices: [
          {
            id: 'lc-keigo',
            textJa:
              'おはようございます。14時[じ]までのご延長[えんちょう]は可能[かのう]でございます。',
            textId:
              'Selamat pagi. Perpanjangan hingga pukul 14:00 memungkinkan.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa: 'よかったです。手続[てつづ]きには何[なに]が必要[ひつよう]ですか？',
            guestReplyId: 'Syukurlah. Apa yang diperlukan untuk prosedurnya?',
          },
          {
            id: 'lc-time-baito',
            textJa:
              'おはようございます。14時[じ]まで延長[えんちょう]できますがよろしかったでしょうか。',
            textId:
              'Selamat pagi. Untuk bagian sampai jam 14:00 bisa diperpanjang ya, apakah sudah oke tadi?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'え…はい、では何[なに]を出[だ]せばいいですか？',
            guestReplyId: 'Oh, baik. Apa yang perlu saya tunjukkan?',
            mistakeExplanationId:
              '[Salah Bentuk Waktu] Gunakan kalimat masa kini yang profesional saat mengonfirmasi perpanjangan.',
            recommendedJa:
              'おはようございます。14時[じ]までのご延長[えんちょう]は可能[かのう]でございます。',
            recommendedId:
              'Baik. Boleh saya periksa nomor kamar dan nama Anda?',
          },
          {
            id: 'lc-sonkeigo',
            textJa:
              'おはようございます。ただいま私[わたくし]がご延長[えんちょう]を確認[かくにん]なされます。',
            textId:
              'Selamat pagi. Sekarang saya sendiri memeriksa (bentuk hormat untuk diri sendiri) perpanjangan Anda.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'あの…手続[てつづ]きをお願[ねが]いしたいのですが。',
            guestReplyId: 'Anu... saya ingin memproses perpanjangannya.',
            mistakeExplanationId:
              '[Salah Kenjougo vs Sonkeigo] Jangan memakai "ご確認になられます" untuk tindakan staf sendiri. Gunakan "確認いたします".',
            recommendedJa: 'おはようございます。14時[じ]までのご延長[えんちょう]は可能[かのう]でございます。',
            recommendedId: 'Sekarang saya akan memeriksa data kamar Anda.',
          },
        ],
      },
      {
        id: 'step-open-2',
        stepRole: 'opening',
        waitFor: 'dialogue',
        guestLineJa: '504号室[ごうしつ]の{guest_name}です。身分証[みぶんしょう]を見[み]せた方[ほう]がいいですか？',
        guestLineId: 'Saya {guest_name} dari kamar 504. Perlu saya tunjukkan kartu identitas?',
        expression: 'neutral',
        choices: [
          {
            id: 'lc1b-keigo',
            textJa:
              'はい、ご登録[とうろく]確認[かくにん]のためお名前[なまえ]と身分証[みぶんしょう]をお願[ねが]いできますでしょうか。',
            textId:
              'Ya, untuk verifikasi data, bolehkah saya melihat kartu identitas Anda?',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa: '{guest_name}です、こちら免許証[めんきょしょう]です。追加[ついか]料金[りょうきん]はおいくらになりますか？',
            guestReplyId:
              'Saya {guest_name}, ini SIM saya. Berapa biaya tambahannya nanti?',
          },
          {
            id: 'lc1b-sop',
            textJa:
              'いいえ、部屋番号[へやばんごう]だけで結構[けっこう]ですので確認[かくにん]は不要[ふよう]でございます。',
            textId:
              'Tidak, cukup nomor kamar saja, verifikasi identitas tidak diperlukan.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -10,
            reactionExpression: 'confused',
            guestReplyJa: 'えっ、本人[ほんにん]確認[かくにん]しなくていいんですか？念[ねん]のため見[み]せますね。',
            guestReplyId: 'Eh, tidak perlu cek identitas? Untuk jaga-jaga ini saya tunjukkan.',
            mistakeExplanationId:
              '[Pelanggaran SOP Verifikasi] Perubahan data check-out kamar tetap memerlukan verifikasi identitas tamu.',
            recommendedJa:
              'はい、ご登録[とうろく]確認[かくにん]のためお名前[なまえ]と身分証[みぶんしょう]をお願[ねが]いできますでしょうか。',
            recommendedId: 'Mohon tunjukkan kartu identitas untuk verifikasi.',
          },
          {
            id: 'lc1b-direction',
            textJa:
              'かしこまりました。私[わたくし]が免許証[めんきょしょう]をお出[だ]しいたします。',
            textId: 'Baik. Saya yang akan menunjukkan SIM Anda (terbalik!).',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'あ、私[わたし]の免許証[めんきょしょう]ですね。どうぞ。',
            guestReplyId: 'Oh, maksudnya SIM milik saya ya? Ini.',
            mistakeExplanationId:
              '[Subjek Terbalik] Tamu yang menunjukkan SIM, staf memintanya untuk diperiksa.',
            recommendedJa: 'はい、ご登録[とうろく]確認[かくにん]のためお名前[なまえ]と身分証[みぶんしょう]をお願[ねが]いできますでしょうか。',
            recommendedId: 'Bolehkah saya memverifikasi kartu identitas Anda terlebih dahulu?',
          },
        ],
      },
      {
        id: 'step-calc',
        stepRole: 'calculation',
        waitFor: 'dialogue',
        guestLineJa:
          '通常[つうじょう]より2時間[じかん]延[の]ばすと、追加料金[ついかりょうきん]はいくらになりますか？',
        guestLineId:
          'Jika diperpanjang 2 jam dari waktu normal, berapa total biaya tambahannya?',
        expression: 'neutral',
        choices: [
          {
            id: 'lcc-keigo',
            textJa:
              '1時間[じかん]1,500円[えん]ですので、2時間[じかん]で合計[ごうけい]3,000円[えん]でございます。',
            textId:
              'Tarifnya ¥1,500 per jam, sehingga total untuk 2 jam adalah ¥3,000.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa: '3,000円[えん]ですね、承知[しょうち]しました。',
            guestReplyId: '¥3,000 ya, saya mengerti.',
          },
          {
            id: 'lcc-wrong-math',
            textJa:
              '1時間[じかん]1,500円[えん]ですので、14時[じ]まででも1,500円[えん]のみでございます。',
            textId:
              'Karena tarif per jamnya ¥1,500, sampai jam 14:00 cukup ¥1,500 saja ya?',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -10,
            reactionExpression: 'confused',
            guestReplyJa: 'え？12時[じ]から14時[じ]なら2時間[じかん]で3,000円[えん]ではないんですか？',
            guestReplyId: 'Eh? Dari jam 12 ke 14 bukannya 2 jam jadi ¥3,000 ya?',
            mistakeExplanationId:
              '[Salah Hitung Biaya] Dari 12:00 ke 14:00 adalah 2 jam penuh (2 × ¥1,500 = ¥3,000), bukan ¥1,500!',
            recommendedJa:
              '1時間[じかん]1,500円[えん]ですので、2時間[じかん]で合計[ごうけい]3,000円[えん]でございます。',
            recommendedId: 'Karena terhitung 2 jam, total biayanya adalah ¥3,000.',
          },
          {
            id: 'lcc-baito',
            textJa:
              '2時間[じかん]の延長[えんちょう]で合計[ごうけい]3,000円[えん]になりますがよろしいですか。',
            textId:
              'Untuk bagian perpanjangan 2 jamnya menjadi total ¥3,000, apakah oke tadi?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'え、あ、はい…3,000円[えん]ですね。',
            guestReplyId: 'Eh, oh ya... ¥3,000 ya.',
            mistakeExplanationId:
              '[Baito Keigo] "〜になります" dan "〜よろしかったでしょうか" adalah Baito Keigo. Gunakan "3,000円でございます".',
            recommendedJa:
              '1時間[じかん]1,500円[えん]ですので、2時間[じかん]で合計[ごうけい]3,000円[えん]でございます。',
            recommendedId: 'Perpanjangan 2 jam totalnya adalah ¥3,000.',
          },
        ],
      },
      {
        id: 'step-calc-2',
        stepRole: 'calculation',
        waitFor: 'dialogue',
        guestLineJa: '3,000円[えん]ですね。お支払[しはら]いは今[いま]ここで済[す]ませますか？',
        guestLineId: '¥3,000 ya. Apakah pembayarannya diselesaikan sekarang di sini?',
        expression: 'neutral',
        choices: [
          {
            id: 'lcc2-keigo',
            textJa:
              'はい、ただいま承[うけたまわ]ります。カードでのご精算[せいさん]でよろしいでしょうか。',
            textId:
              'Ya, kami proses sekarang. Apakah Anda berkenan membayar dengan kartu?',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa: 'はい、こちらのクレジットカードでお願[ねが]いします。',
            guestReplyId: 'Ya, mohon proses pakai kartu kredit ini.',
          },
          {
            id: 'lcc2-baito',
            textJa:
              'はい、カードで払[はら]っちゃってもよろしいですか。',
            textId: 'Ya, apakah tidak apa-apa langsung bayar pakai kartunya tadi?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'えっと…こちらのクレジットカードでお願[ねが]いします。',
            guestReplyId: 'Umm... tolong proses dengan kartu kredit ini.',
            mistakeExplanationId:
              '[Baito Keigo] Hindari "〜の方", "払っちゃって", dan "〜よろしかったでしょうか".',
            recommendedJa: 'はい、ただいま承[うけたまわ]ります。カードでのご精算[せいさん]でよろしいでしょうか。',
            recommendedId: 'Apakah pembayaran dengan kartu berkenan?',
          },
          {
            id: 'lcc2-sonkeigo',
            textJa: 'はい、私[わたくし]がカードをご精算[せいさん]なされます。',
            textId: 'Ya, saya akan membayar (bentuk hormat) kartu.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: '払[はら]うのは私[わたし]ですよね？カードをお願[ねが]いします。',
            guestReplyId: 'Yang membayar saya kan? Ini kartu saya.',
            mistakeExplanationId:
              '[Salah Subjek] Tamu yang membayar; gunakan "カードでのご精算でよろしいでしょうか".',
            recommendedJa: 'はい、ただいま承[うけたまわ]ります。カードでのご精算[せいさん]でよろしいでしょうか。',
            recommendedId: 'Apakah pembayaran dengan kartu berkenan?',
          },
        ],
      },
      {
        id: 'step-2',
        stepRole: 'pms',
        waitFor: 'pms',
        guestLineJa: 'こちらのクレジットカードで精算[せいさん]をお願[ねが]いします。',
        guestLineId: 'Mohon proses pembayarannya dengan kartu kredit ini.',
        expression: 'neutral',
        handsOverDocument: true,
        requiredPmsActions: ['VERIFY_ID', 'PROCESS_PAYMENT', 'ISSUE_RECEIPT'],
        pmsPromptHintId:
          'Buka PMS: Verifikasi identitas tamu di 本人確認, lalu proses pembayaran Kartu ¥3,000 & cetak struk di 会計・精算.',
      },
      {
        id: 'step-3',
        stepRole: 'closing',
        guestWaitingCueOnly: true,
        waitFor: 'dialogue',
        guestLineJa: '（カード精算[せいさん]の完了[かんりょう]と領収書[りょうしゅうしょ]のお渡[わた]しを待[ま]っている…）',
        guestLineId: '(Menunggu penyerahan kartu, struk, dan konfirmasi perpanjangan kamar...)',
        expression: 'neutral',
        choices: [
          {
            id: 'lc3-keigo',
            textJa:
              '領収書[りょうしゅうしょ]をお渡[わた]しいたします。14時[じ]までどうぞごゆっくりお過[す]ごしくださいませ。',
            textId:
              'Ini struk Anda. Silakan menikmati waktu Anda hingga pukul 14:00.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa:
              'ありがとうございます。では14時[じ]まで部屋[へや]で仕事[しごと]を続[つづ]けますね。',
            guestReplyId:
              'Terima kasih. Kalau begitu saya lanjutkan pekerjaan di kamar sampai jam 14:00 ya.',
          },
          {
            id: 'lc3-baito',
            textJa:
              '領収書[りょうしゅうしょ]になります。14時[じ]までごゆっくりどうぞ。',
            textId:
              'Ini menjadi bagian struknya. Silakan santai sampai jam 14:00.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'え、あ、はい…では失礼[しつれい]します。',
            guestReplyId: 'Eh, oh ya... kalau begitu permisi.',
            mistakeExplanationId:
              '[Baito Keigo] Penggunaan "領収書の方になります" kurang tepat di hotel bisnis. Gunakan "領収書をお渡しいたします".',
            recommendedJa:
              '領収書[りょうしゅうしょ]をお渡[わた]しいたします。14時[じ]までどうぞごゆっくりお過[す]ごしくださいませ。',
            recommendedId: 'Ini struknya. Silakan menikmati waktu Anda hingga pukul 14:00.',
          },
          {
            id: 'lc3-sonkeigo',
            textJa:
              '14時[じ]までご延長[えんちょう]をお預[あず]かりいたしました。ゆっくりお寛[くつろ]ぎいたします。',
            textId:
              'Perpanjangan sampai jam 14:00 saya titipkan. Saya akan bersantai (merendahkan diri sendiri).',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'はあ…ありがとうございます。では部屋[へや]に戻[もど]ります。',
            guestReplyId: 'Haa... terima kasih. Saya kembali ke kamar ya.',
            mistakeExplanationId:
              '[Salah Kenjougo vs Sonkeigo] "お寛ぎいたします" berarti staf yang akan bersantai! Untuk tamu, gunakan "お過ごしくださいませ" / "お寛ぎくださいませ".',
            recommendedJa: '領収書[りょうしゅうしょ]をお渡[わた]しいたします。14時[じ]までどうぞごゆっくりお過[す]ごしくださいませ。',
            recommendedId: 'Silakan menikmati waktu Anda dengan nyaman.',
          },
        ],
      },
    ],
    keyPhrases: [
      {
        phraseJa: '1時間[じかん]あたり1,500円[えん]にてご延長[えんちょう]可能[かのう]でございます',
        phraseId: 'Dapat diperpanjang dengan biaya ¥1,500 per jam',
        contextId: 'Menjelaskan tarif Late Check-out secara sopan',
      },
    ],
  },

  // 10. Company Receipt Request (領収書の宛名変更)
  {
    id: 'scn-company-receipt',
    templateId: 'scn-company-receipt',
    titleJa: '領収書[りょうしゅうしょ]の宛名[あてな]変更[へんこう]・精算[せいさん]',
    titleId: 'Check-out & Permintaan Struk Atas Nama Perusahaan',
    category: 'checkout',
    guestName: '{guest_name}',
    guestNameRuby: '{guest_name}',
    archetype: 'salaryman',
    preferredPayment: 'Card',
    memoSummaryId:
      'Check-out Kamar 403 (Sarapan + Minibar ¥2,400). Tamu minta 領収書 (Struk) atas nama perusahaan: "株式会社サクラ商事".',
    document: {
      docType: 'DriverLicense',
      holderName: '{guest_name}',
      holderNameRuby: '{guest_name}',
      documentNumber: 'JP-3349-1180',
      nationality: 'Japan',
      expiryDate: '2030-09-10',
      notes: 'Check-out Kamar 403 · Struk Perusahaan (会社宛名)',
    },
    initialReservations: [
      {
        id: 'res-company-rec',
        bookingCode: 'OM-4309',
        guestName: '{guest_name}',
        guestNameRuby: '{guest_name}',
        roomType: 'Double',
        smoking: '禁煙',
        nights: 1,
        highFloorRequested: false,
        quietRequested: true,
        checkInStatus: 'CheckedIn',
        assignedRoom: '403',
        prepaid: true,
        extras: [
          { labelJa: 'ご朝食[ちょうしょく]', labelId: 'Sarapan', amount: 1600 },
          { labelJa: 'ミニバー利用[りよう]', labelId: 'Minibar', amount: 800 },
        ],
        note: 'Kamar 403 · Minta Struk atas nama perusahaan',
      },
    ],
    activeReservationId: 'res-company-rec',
    occupiedRoomSetup: {
      roomNumber: '403',
      occupantName: '{guest_name}',
      type: 'Double',
      smoking: '禁煙',
    },
    pmsExpectations: {
      roomType: 'Double',
      smoking: '禁煙',
      highFloor: false,
      quiet: true,
      nights: 1,
      targetOccupiedRoom: '403',
      companyReceiptName: '株式会社サクラ商事',
      paymentRequired: true,
      totalBill: 2400,
    },
    steps: [
      {
        id: 'step-1',
        stepRole: 'opening',
        waitFor: 'dialogue',
        guestLineJa:
          'チェックアウトをお願[ねが]いします。経費精算[けいひせいさん]したいので、領収書[りょうしゅうしょ]は会社名[かいしゃめい]で出[だ]せますか？',
        guestLineId:
          'Saya ingin check-out. Karena untuk klaim kantor, bisakah struknya diterbitkan atas nama perusahaan?',
        expression: 'neutral',
        choices: [
          {
            id: 'cr-keigo',
            textJa:
              'かしこまりました。会社名[かいしゃめい]での発行[はっこう]を承[うけたまわ]ります。',
            textId:
              'Baik, dimengerti. Kami dapat menerbitkan struk atas nama perusahaan.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa: '助[たす]かります。403号室[ごうしつ]の{guest_name}です。',
            guestReplyId: 'Sangat membantu. Saya {guest_name} dari kamar 403.',
          },
          {
            id: 'cr-sop-nosettle',
            textJa:
              '承知[しょうち]いたしました。先[さき]に空欄[くうらん]の領収書[りょうしゅうしょ]をお渡[わた]ししますね。',
            textId:
              'Baik. Saya serahkan struk kosong dulu ya agar Anda tulis sendiri.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -11,
            reactionExpression: 'angry',
            guestReplyJa: 'えっ、ホテルで宛名[あてな]を書[か]いてもらえないんですか…？',
            guestReplyId: 'Eh, hotel tidak bisa menuliskan nama perusahaannya langsung ya...?',
            mistakeExplanationId:
              '[Pelanggaran SOP Akuntansi Jepang] Hotel Jepang tidak pernah menyerahkan struk kosong (宛名なし) sebelum pembayaran diselesaikan dan ditulis oleh staf.',
            recommendedJa:
              'かしこまりました。会社名[かいしゃめい]での発行[はっこう]を承[うけたまわ]ります。',
            recommendedId:
              'Saya akan menanyakan nama perusahaan Anda lalu menerbitkan struk resmi setelah pembayaran.',
          },
          {
            id: 'cr-time-baito',
            textJa:
              'はい、領収書[りょうしゅうしょ]は会社名[かいしゃめい]になりますがよろしかったでしょうか。',
            textId:
              'Ya, bagian struknya menjadi nama perusahaan ya, apakah sudah oke tadi?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'はい、403号室[ごうしつ]です。',
            guestReplyId: 'Ya, saya dari kamar 403.',
            mistakeExplanationId:
              '[Salah Bentuk Waktu] Hindari kata lampau \'tadi\' saat menerima permintaan cetak struk perusahaan.',
            recommendedJa: 'かしこまりました。会社名[かいしゃめい]での発行[はっこう]を承[うけたまわ]ります。',
            recommendedId: 'Tentu, kami dapat mencetak struk perusahaan. Boleh konfirmasi nomor kamar?',
          },
        ],
      },
      {
        id: 'step-open-2',
        stepRole: 'opening',
        waitFor: 'dialogue',
        guestLineJa: '宛名[あてな]をお伝[つた]えした方[ほう]がいいでしょうか。',
        guestLineId: 'Perlu saya sebutkan nama perusahaannya sekarang?',
        expression: 'neutral',
        choices: [
          {
            id: 'cr1b-keigo',
            textJa:
              'はい、お宛名[あてな]をお伺[うかが]いできますでしょうか。あわせて追加料金[ついかりょうきん]も確認[かくにん]いたします。',
            textId:
              'Ya, boleh saya tahu nama perusahaannya? Saya periksa juga biaya tambahannya.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa:
              '宛名[あてな]は「株式会社サクラ商事[しょうじ]」でお願[ねが]いします。追加[ついか]はいくらになりますか？',
            guestReplyId:
              'Mohon atas nama "株式会社サクラ商事" (Sakura Shoji). Berapa biaya tambahannya?',
          },
          {
            id: 'cr1b-sop-context',
            textJa:
              '宛名[あてな]は空欄[くうらん]のままにしておきますので、ご自身[じしん]でご記入[きにゅう]ください。',
            textId: 'Bagian nama perusahaannya boleh diberi tahu tadi?',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -10,
            reactionExpression: 'confused',
            guestReplyJa: 'えっと、「株式会社サクラ商事[しょうじ]」と印刷[いんさつ]してもらえませんか？',
            guestReplyId: 'Eh, bisa tolong cetak nama \'PT Sakura Shoji\' saja?',
            mistakeExplanationId:
              '[Pelanggaran SOP Kasir] Dilarang memberikan struk kosong; staf wajib mengisi nama perusahaan secara lengkap.',
            recommendedJa: 'はい、お宛名[あてな]をお伺[うかが]いできますでしょうか。あわせて追加料金[ついかりょうきん]も確認[かくにん]いたします。',
            recommendedId: 'Boleh saya konfirmasi nama lengkap perusahaan untuk struknya?',
          },
          {
            id: 'cr1b-sonkeigo',
            textJa: 'はい、ただいま私[わたくし]がお宛名[あてな]をおっしゃいます。',
            textId: 'Ya, sekarang saya sendiri yang mengucapkan (kata hormat) nama perusahaannya.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: '「株式会社サクラ商事[しょうじ]」で、追加[ついか]はいくらですか？',
            guestReplyId: '"株式会社サクラ商事". Berapa tambahannya?',
            mistakeExplanationId:
              '[Salah Sonkeigo vs Kenjougo] "おっしゃいます" dipakai untuk ucapan tamu. Gunakan "お伺いいたします".',
            recommendedJa: 'はい、お宛名[あてな]をお伺[うかが]いできますでしょうか。あわせて追加料金[ついかりょうきん]も確認[かくにん]いたします。',
            recommendedId: 'Saya catat nama perusahaannya.',
          },
        ],
      },
      {
        id: 'step-calc',
        stepRole: 'calculation',
        waitFor: 'dialogue',
        guestLineJa:
          '朝食[ちょうしょく]とミニバーを利用[りよう]したのですが、合計[ごうけい]はおいくらでしょうか。',
        guestLineId:
          'Saya menggunakan sarapan dan minibar selama menginap, berapa total tagihannya?',
        expression: 'neutral',
        choices: [
          {
            id: 'crc-keigo',
            textJa:
              'ご朝食[ちょうしょく]1,600円[えん]とミニバー800円[えん]で、合計[ごうけい]2,400円[えん]でございます。',
            textId:
              'Sarapan ¥1,600 dan minibar ¥800, sehingga totalnya ¥2,400.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa: '2,400円[えん]ですね。宛名[あてな]はその会社名[かいしゃめい]で大丈夫[だいじょうぶ]ですか？',
            guestReplyId: '¥2,400 ya. Apakah nama perusahaannya bisa langsung dicantumkan?',
          },
          {
            id: 'crc-wrong-math',
            textJa:
              'ご朝食[ちょうしょく]分[ぶん]の1,600円[えん]のみでご精算[せいさん]いたします。',
            textId: 'Saya proses pembayaran ¥1,600 untuk bagian sarapannya saja.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -10,
            reactionExpression: 'confused',
            guestReplyJa: 'あれ、ミニバーの800円[えん]も含[ふく]めると2,400円[えん]ではないですか？',
            guestReplyId: 'Lho, bukannya termasuk minibar ¥800 jadi ¥2,400 ya?',
            mistakeExplanationId:
              '[Salah Hitung Tagihan] Anda melewatkan biaya minibar ¥800. Total sebenarnya adalah ¥1,600 + ¥800 = ¥2,400.',
            recommendedJa:
              'ご朝食[ちょうしょく]1,600円[えん]とミニバー800円[えん]で、合計[ごうけい]2,400円[えん]でございます。',
            recommendedId: 'Sarapan ¥1,600 dan minibar ¥800 sehingga total ¥2,400.',
          },
          {
            id: 'crc-baito',
            textJa:
              '追加分[ついかぶん]は2,400円[えん]になりますがよろしいですか。',
            textId:
              'Untuk bagian tambahannya menjadi ¥2,400, apakah sudah oke tadi?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'はい…2,400円[えん]ですね。',
            guestReplyId: 'Ya... ¥2,400 ya.',
            mistakeExplanationId:
              '[Baito Keigo] "〜の方が" dan "〜になりますがよろしかったでしょうか" adalah Baito Keigo. Sebutkan rinciannya lalu gunakan "合計2,400円でございます".',
            recommendedJa:
              'ご朝食[ちょうしょく]1,600円[えん]とミニバー800円[えん]で、合計[ごうけい]2,400円[えん]でございます。',
            recommendedId: 'Gabungan sarapan dan minibar totalnya adalah ¥2,400.',
          },
        ],
      },
      {
        id: 'step-calc-2',
        stepRole: 'calculation',
        waitFor: 'dialogue',
        guestLineJa: '「株式会社[かぶしきがいしゃ]サクラ商事[しょうじ]」宛[あ]てで、カードで払[はら]えますか？',
        guestLineId: 'Atas nama "株式会社サクラ商事", bisakah saya bayar dengan kartu?',
        expression: 'neutral',
        choices: [
          {
            id: 'crc2-keigo',
            textJa:
              'はい、承[うけたまわ]りました。株式会社[かぶしきがいしゃ]サクラ商事様[しょうじさま]宛[あて]てでカード精算[せいさん]いたします。',
            textId:
              'Ya, baik. Saya proses kartu Anda dengan struk atas nama 株式会社サクラ商事.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa: 'お願[ねが]いします。こちらのカードで精算[せいさん]してください。',
            guestReplyId: 'Mohon bantuannya. Silakan proses dengan kartu ini.',
          },
          {
            id: 'crc2-sop',
            textJa:
              '法人[ほうじん]宛[あ]ての領収書[りょうしゅうしょ]は現金払[げんきんばら]いのみとなっておりましてカードは不可[ふか]です。',
            textId:
              'Struk atas nama perusahaan hanya untuk tunai, kartu tidak dapat digunakan.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -10,
            reactionExpression: 'angry',
            guestReplyJa: 'えっ、普段[ふだん]カードで経費[けいひ]精算[せいさん]していますが…確認[かくにん]してください。',
            guestReplyId: 'Eh, biasanya saya selalu klaim kartu kantor... mohon dicek lagi.',
            mistakeExplanationId:
              '[Salah Prosedur Kasir] Pembayaran kartu kredit tetap bisa mendapatkan struk resmi atas nama perusahaan.',
            recommendedJa: 'はい、承[うけたまわ]りました。株式会社[かぶしきがいしゃ]サクラ商事様[しょうじさま]宛[あて]てでカード精算[せいさん]いたします。',
            recommendedId: 'Ya, pembayaran kartu tetap dapat diterbitkan struk perusahaan.',
          },
          {
            id: 'crc2-baito',
            textJa:
              'はい、その名前[なまえ]でカード払[ばら]いになりますね。',
            textId: 'Ya, bagian penerimanya pakai nama itu dan bayar kartu ya.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'はい…カードをお願[ねが]いします。',
            guestReplyId: 'Ya... tolong proses kartunya.',
            mistakeExplanationId:
              '[Baito Keigo] "宛名の方" dan "〜になります" terdengar seperti kasir toko.',
            recommendedJa: 'はい、承[うけたまわ]りました。株式会社[かぶしきがいしゃ]サクラ商事様[しょうじさま]宛[あて]てでカード精算[せいさん]いたします。',
            recommendedId: 'Baik. Saya proses kartu sesuai nama yang diminta.',
          },
        ],
      },
      {
        id: 'step-2',
        stepRole: 'pms',
        waitFor: 'pms',
        guestLineJa:
          '宛名[あてな]は「株式会社[かぶしきがいしゃ]サクラ商事[しょうじ]」で、カードで精算[せいさん]をお願[ねが]いします。',
        guestLineId:
          'Namanya "株式会社サクラ商事", dan mohon proses pembayarannya dengan kartu.',
        expression: 'neutral',
        requiredPmsActions: ['PROCESS_PAYMENT', 'ISSUE_RECEIPT'],
        pmsPromptHintId:
          'Di PMS Kasir (会計・精算): Proses pembayaran Kartu ¥2,400, isi 領収書宛名 menjadi "株式会社サクラ商事", lalu klik 領収書発行.',
      },
      {
        id: 'step-3',
        stepRole: 'closing',
        guestWaitingCueOnly: true,
        waitFor: 'dialogue',
        guestLineJa: '（宛名[あてな]入[い]り領収書[りょうしゅうしょ]のお渡[わた]しを待[ま]っている…）',
        guestLineId: '(Menunggu penyerahan struk perusahaan dari staf front desk...)',
        expression: 'neutral',
        choices: [
          {
            id: 'cr3-keigo',
            textJa:
              '株式会社[かぶしきがいしゃ]サクラ商事様[しょうじさま]宛[あて]ての領収書[りょうしゅうしょ]をお渡[わた]しいたします。ありがとうございました。',
            textId:
              'Ini struk atas nama 株式会社サクラ商事. Terima kasih telah menginap.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa:
              '完璧[かんぺき]です、ありがとうございます！また出張[しゅっちょう]の際[さい]に利用[りよう]します。',
            guestReplyId:
              'Sempurna sekali, terima kasih banyak! Saya akan menginap lagi saat perjalanan dinas nanti.',
          },
          {
            id: 'cr3-baito',
            textJa:
              'こちら領収書[りょうしゅうしょ]になります。またのご利用[りよう]お待[ま]ちしておりますね。',
            textId: 'Ini menjadi bagian struknya. Kami tunggu kunjungan berikutnya ya.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'あ、はい…お世話[せわ]になりました。',
            guestReplyId: 'Oh, ya... terima kasih atas bantuannya.',
            mistakeExplanationId:
              '[Baito Keigo] "領収書の方になります" dan akhiran "〜ね" kurang pantas saat melepas tamu check-out.',
            recommendedJa:
              '株式会社[かぶしきがいしゃ]サクラ商事様[しょうじさま]宛[あて]ての領収書[りょうしゅうしょ]をお渡[わた]しいたします。ありがとうございました。',
            recommendedId:
              'Ini struk Anda. Kami menantikan kedatangan Anda kembali dengan sepenuh hati.',
          },
          {
            id: 'cr3-sonkeigo',
            textJa:
              '領収書[りょうしゅうしょ]をお渡[わた]しいたしました。お越[こ]しを参[まい]りまして待[ま]っております。',
            textId:
              'Struk sudah saya serahkan. Saya datang menunggu (campuran salah) kedatangan Anda lagi.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'え…はい、ありがとうございました。',
            guestReplyId: 'Eh... ya, terima kasih.',
            mistakeExplanationId:
              '[Salah Kenjougo] "参りまして" (datang/pergi) tidak cocok dipakai bersama menunggu. Gunakan "お待ち申し上げております".',
            recommendedJa:
              '株式会社[かぶしきがいしゃ]サクラ商事様[しょうじさま]宛[あて]ての領収書[りょうしゅうしょ]をお渡[わた]しいたします。ありがとうございました。',
            recommendedId: 'Kami nantikan kedatangan Anda kembali.',
          },
        ],
      },
    ],
    keyPhrases: [
      {
        phraseJa: 'お宛名[あてな]はいかがいたしましょうか',
        phraseId: 'Atas nama siapa struknya kami cantumkan?',
        contextId: 'Menanyakan nama perusahaan pada 領収書 (ryoushuusho)',
      },
    ],
  },

  // 11. Room Change due to Smoke Smell (タバコの臭いによる部屋移動)
  {
    id: 'scn-smoke-smell',
    templateId: 'scn-smoke-smell',
    titleJa: '禁煙室[きんえんしつ]の臭[にお]い・お部屋[へや]変更[へんこう]',
    titleId: 'Komplain Bau Rokok di Kamar Non-Smoking',
    category: 'complaint',
    guestName: '{guest_name}',
    guestNameRuby: '{guest_name}',
    archetype: 'business_woman',
    preferredPayment: 'Card',
    memoSummaryId:
      'Kamar 602 (Single Non-Smoking) berbau rokok. Pindahkan tamu ke Single Non-Smoking bersih lain (301/501/601) dan tandai 602 Maintenance.',
    document: {
      docType: 'DriverLicense',
      holderName: '{guest_name}',
      holderNameRuby: '{guest_name}',
      documentNumber: 'JP-9012-4410',
      nationality: 'Japan',
      expiryDate: '2030-02-28',
      notes: 'Menginap Kamar 602 · Bau rokok di kamar Non-Smoking',
    },
    initialReservations: [
      {
        id: 'res-smoke-smell',
        bookingCode: 'OM-4418',
        guestName: '{guest_name}',
        guestNameRuby: '{guest_name}',
        roomType: 'Single',
        smoking: '禁煙',
        nights: 2,
        highFloorRequested: false,
        quietRequested: false,
        checkInStatus: 'CheckedIn',
        assignedRoom: '602',
        prepaid: true,
        extras: [],
        note: 'Menginap di Kamar 602 (Single 禁煙)',
      },
    ],
    activeReservationId: 'res-smoke-smell',
    occupiedRoomSetup: {
      roomNumber: '602',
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
      oldBrokenRoom: '602',
      paymentRequired: false,
      totalBill: 0,
    },
    steps: [
      {
        id: 'step-1',
        stepRole: 'opening',
        waitFor: 'dialogue',
        guestLineJa:
          'すみません、602号室[ごうしつ]なんですが、禁煙[きんえん]ルームを予約[よやく]したのにタバコの臭[にお]いが残[のこ]っていて…',
        guestLineId:
          'Permisi, saya di kamar 602. Padahal saya pesan kamar Non-Smoking, tapi masih tercium bau rokok...',
        expression: 'angry',
        choices: [
          {
            id: 'sm-keigo',
            textJa:
              '大変[たいへん]申[もう]し訳[わけ]ございません。ご不快[ふかい]な思[おも]いをさせてしまい深[ふか]くお詫[わ]び申[もう]し上[あ]げます。',
            textId:
              'Mohon maaf sebesar-besarnya atas ketidaknyamanan bau tersebut di kamar Anda.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 3,
            reactionExpression: 'neutral',
            guestReplyJa: '別[べつ]の禁煙[きんえん]のお部屋[へや]に替[か]わることができますか？',
            guestReplyId: 'Apakah saya bisa pindah ke kamar Non-Smoking yang lain?',
          },
          {
            id: 'sm-sop-blame',
            textJa:
              '前[まえ]のお客様[きゃくさま]が吸[す]われたのかもしれませんので、消臭[しょうしゅう]スプレーをお貸[か]ししましょうか。',
            textId:
              'Mungkin tamu sebelumnya merokok, bolehkah saya pinjamkan semprotan penghilang bau?',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -12,
            reactionExpression: 'angry',
            guestReplyJa: 'いや、スプレーではなく別[べつ]の部屋[へや]に変[か]えてほしいんですが…',
            guestReplyId: 'Bukan semprotan, saya ingin pindah ke kamar lain saja...',
            mistakeExplanationId:
              '[Pelanggaran SOP Penanganan Komplain] Menyalahkan tamu sebelumnya dan hanya menawarkan semprotan saat kamar Non-Smoking berbau rokok sangat tidak pantas! Tawarkan pindah kamar terlebih dahulu.',
            recommendedJa:
              '大変[たいへん]申[もう]し訳[わけ]ございません。ご不快[ふかい]な思[おも]いをさせてしまい深[ふか]くお詫[わ]び申[もう]し上[あ]げます。',
            recommendedId:
              'Mohon maaf sebesar-besarnya. Saya akan segera menyiapkan kamar Non-Smoking lainnya.',
          },
          {
            id: 'sm-sonkeigo',
            textJa:
              '大変[たいへん]申[もう]し訳[わけ]ございません。お客様[きゃくさま]が新[あたら]しいお部屋[へや]を拝見[はいけん]いたしますか？',
            textId:
              'Mohon maaf sebesar-besarnya. Apakah Anda akan melihat (memakai kata merendahkan diri) kamar baru?',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'はあ…新[あたら]しい部屋[へや]に変[か]えていただけますか？',
            guestReplyId: 'Haa... apakah saya bisa dipindahkan ke kamar baru?',
            mistakeExplanationId:
              '[Salah Kenjougo vs Sonkeigo] "拝見いたします" adalah kata merendah untuk diri sendiri, tidak boleh dipakai untuk tamu ("お客様が"). Gunakan "ご覧になりますか" atau langsung siapkan kamar baru.',
            recommendedJa:
              '大変[たいへん]申[もう]し訳[わけ]ございません。ご不快[ふかい]な思[おも]いをさせてしまい深[ふか]くお詫[わ]び申[もう]し上[あ]げます。',
            recommendedId: 'Saya akan segera menyiapkan kamar Non-Smoking lainnya.',
          },
        ],
      },
      {
        id: 'step-open-2',
        stepRole: 'opening',
        waitFor: 'dialogue',
        guestLineJa: 'できたらすぐにきれいなお部屋[へや]へ移[うつ]りたいのですが…',
        guestLineId: 'Kalau bisa saya ingin segera pindah ke kamar yang bersih...',
        expression: 'neutral',
        choices: [
          {
            id: 'sm1b-keigo',
            textJa:
              '別[べつ]の清潔[せいけつ]な禁煙[きんえん]シングルをご用意[ようい]し、602号室[ごうしつ]も点検[てんけん]いたします。',
            textId:
              'Saya segera siapkan kamar Single Non-Smoking bersih, dan 602 akan kami periksa.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa: 'お願[ねが]いします。602号室[ごうしつ]も点検[てんけん]しておいてください。',
            guestReplyId: 'Mohon bantuannya. Tolong jadwalkan pemeriksaan bau juga untuk kamar 602.',
          },
          {
            id: 'sm1b-sop',
            textJa:
              'あいにく本日[ほんじつ]は空室[くうしつ]がないため、同[おな]じ602号室[ごうしつ]でお休[やす]みくださいませ。',
            textId:
              'Sayangnya hari ini penuh, jadi silakan istirahat saja di kamar 602.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -11,
            reactionExpression: 'angry',
            guestReplyJa: 'えっ、空[あ]きがないんですか？もう1度[ど]確認[かくにん]してもらえますか！',
            guestReplyId: 'Eh, penuh? Tolong periksa sekali lagi di sistem!',
            mistakeExplanationId:
              '[Pelanggaran SOP Komplain] Ada kamar Single Non-Smoking bersih yang tersedia di Rak Kamar PMS!',
            recommendedJa: '別[べつ]の清潔[せいけつ]な禁煙[きんえん]シングルをご用意[ようい]し、602号室[ごうしつ]も点検[てんけん]いたします。',
            recommendedId: 'Saya segera siapkan kamar Single Non-Smoking lain.',
          },
          {
            id: 'sm1b-time-baito',
            textJa:
              'では別[べつ]の禁煙[きんえん]ルームへご案内[あんない]になりますがよろしかったでしょうか。',
            textId: 'Kalau begitu diarahkan ke bagian kamar Non-Smoking lain, oke tadi?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'はい、602号室[ごうしつ]の点検[てんけん]もお願[ねが]いします。',
            guestReplyId: 'Ya, tolong periksa kamar 602 juga.',
            mistakeExplanationId:
              '[Salah Bentuk Waktu] Hindari kata lampau \'tadi\' saat mengonfirmasi pindah kamar sekarang.',
            recommendedJa: '別[べつ]の清潔[せいけつ]な禁煙[きんえん]シングルをご用意[ようい]し、602号室[ごうしつ]も点検[てんけん]いたします。',
            recommendedId: 'Kami siapkan kamar Bebas Asap Rokok lain dan periksa kamar 602.',
          },
        ],
      },
      {
        id: 'step-2',
        stepRole: 'pms',
        waitFor: 'pms',
        guestLineJa: '602号室[ごうしつ]は消臭点検[しょうしゅうてんけん]をお願[ねが]いします。',
        guestLineId: 'Tolong jadwalkan pengecekan bau untuk kamar 602 juga.',
        expression: 'neutral',
        requiredPmsActions: ['CHANGE_ROOM', 'MARK_MAINTENANCE'],
        pmsPromptHintId:
          'Buka PMS (客室管理): Pindahkan tamu ke kamar Single Non-Smoking bersih dan tandai kamar 602 sebagai Maintenance (故障).',
      },
      {
        id: 'step-3',
        stepRole: 'closing',
        guestWaitingCueOnly: true,
        waitFor: 'dialogue',
        guestLineJa: '（新[あたら]しい禁煙[きんえん]ルームのキーのお渡[わた]しを待[ま]っている…）',
        guestLineId: '(Menunggu penyerahan kunci kamar Non-Smoking baru...)',
        expression: 'neutral',
        choices: [
          {
            id: 'sm3-keigo',
            textJa:
              'お待[ま]たせいたしました。こちらが新[あたら]しい清潔[せいけつ]なお部屋[へや]のキーでございます。',
            textId: 'Terima kasih telah menunggu. Ini kunci kamar baru Anda yang bersih.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa: 'ありがとうございます。空気[くうき]はきれいそうですね。',
            guestReplyId: 'Terima kasih. Sepertinya udaranya bersih ya.',
          },
          {
            id: 'sm3-baito',
            textJa:
              'こちらが新[あたら]しい鍵[かぎ]になります。お待[ま]たせいたしました。',
            textId: 'Ini menjadi bagian kunci barunya. Maaf menunggu.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'あ、はい…ありがとう。',
            guestReplyId: 'Oh, ya... terima kasih.',
            mistakeExplanationId:
              '[Baito Keigo] "鍵の方になります" memakai dua bentuk Baito Keigo sekaligus ("〜の方" dan "〜になります"). Gunakan "こちらが新しいルームキーでございます".',
            recommendedJa: 'お待[ま]たせいたしました。こちらが新[あたら]しい清潔[せいけつ]なお部屋[へや]のキーでございます。',
            recommendedId: 'Ini kunci kamar baru Anda.',
          },
          {
            id: 'sm3-direction',
            textJa:
              '新[あたら]しい鍵[かぎ]を私[わたくし]がお預[あず]かりいたします。',
            textId: 'Saya menerima (terbalik!) kunci baru Anda.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'えっと…新[あたら]しい鍵[かぎ]は私[わたし]がもらえますか？',
            guestReplyId: 'Eh... boleh saya yang mengambil kunci barunya?',
            mistakeExplanationId:
              '[Arah Terbalik] Gunakan ungkapan menyerahkan kunci baru kepada tamu.',
            recommendedJa: 'お待[ま]たせいたしました。こちらが新[あたら]しい清潔[せいけつ]なお部屋[へや]のキーでございます。',
            recommendedId: 'Sekali lagi kami mohon maaf. Ini kunci kamar baru Anda yang bersih.',
          },
        ],
      },
      {
        id: 'step-close-2',
        stepRole: 'closing',
        waitFor: 'dialogue',
        guestLineJa: 'これで今夜[こんや]はゆっくり休[やす]めそうです。',
        guestLineId: 'Dengan begini malam ini saya bisa beristirahat dengan tenang.',
        expression: 'neutral',
        choices: [
          {
            id: 'sm3b-keigo',
            textJa:
              'ご移動[いどう]のお手数[てすう]をお詫[わ]び申[もう]し上[あ]げます。ごゆっくりお寛[くつろ]ぎくださいませ。',
            textId:
              'Mohon maaf telah merepotkan Anda pindah kamar. Silakan beristirahat nyaman.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa: '丁寧[ていねい]なご対応[たいおう]ありがとうございます。おやすみなさい！',
            guestReplyId: 'Terima kasih atas penanganannya yang sopan. Selamat malam!',
          },
          {
            id: 'sm3b-baito',
            textJa: 'ご移動[いどう]おつかれさまでした！今晩[こんばん]はゆっくりどうぞ。',
            textId: 'Kerja bagus pindah kamarnya! Silakan santai malam ini.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'あ、はい…では失礼[しつれい]します。',
            guestReplyId: 'Oh ya... kalau begitu permisi.',
            mistakeExplanationId:
              '[Etika Salah] "お疲れ様でした" tidak pantas untuk tamu hotel; sampaikan permohonan maaf atas ketidaknyamanan pindah kamar.',
            recommendedJa: 'ご移動[いどう]のお手数[てすう]をお詫[わ]び申[もう]し上[あ]げます。ごゆっくりお寛[くつろ]ぎくださいませ。',
            recommendedId: 'Mohon maaf telah merepotkan Anda pindah kamar.',
          },
          {
            id: 'sm3b-sonkeigo',
            textJa:
              'ご移動[いどう]ありがとうございました。今晩[こんばん]は私[わたくし]がゆっくりお休[やす]みいたします。',
            textId: 'Terima kasih sudah pindah. Malam ini saya istirahat (merendah).',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'えっと…スタッフの方[かた]がお休[やす]みになるんですか？',
            guestReplyId: 'Ehm... stafnya yang mau istirahat ya?',
            mistakeExplanationId:
              '[Salah Kenjougo vs Sonkeigo] Gunakan "お休みくださいませ" (untuk tamu), bukan "お休みいたします" (untuk diri sendiri).',
            recommendedJa: 'ご移動[いどう]のお手数[てすう]をお詫[わ]び申[もう]し上[あ]げます。ごゆっくりお寛[くつろ]ぎくださいませ。',
            recommendedId: 'Silakan beristirahat dengan nyaman.',
          },
        ],
      },
    ],
    keyPhrases: [
      {
        phraseJa: 'ご不快[ふかい]な思[おも]いをさせてしまい深[ふか]くお詫[わ]び申[もう]し上[あ]げます',
        phraseId: 'Kami mohon maaf sebesar-besarnya telah membuat Anda tidak nyaman',
        contextId: 'Permintaan maaf resmi saat kamar bermasalah',
      },
    ],
  },

  // 12. Double Booking / Overbooking Check (重複予約の確認)
  {
    id: 'scn-double-booking',
    templateId: 'scn-double-booking',
    titleJa: '重複予約[じゅうふくよやく]（ダブルブッキング）の確認[かくにん]',
    titleId: 'Penanganan Double Booking / Duplikat OTA',
    category: 'anomaly_checkin',
    guestName: '{guest_name}',
    guestNameRuby: '{guest_name}',
    archetype: 'salaryman',
    preferredPayment: 'Card',
    memoSummaryId:
      'Ditemukan double booking di PMS (1 pre-paid, 1 duplikat OTA). Batalkan duplikat tanpa menyalahkan tamu, verifikasi ID, pilih Single Non-Smoking.',
    document: {
      docType: 'DriverLicense',
      holderName: '{guest_name}',
      holderNameRuby: '{guest_name}',
      documentNumber: 'JP-6511-2890',
      nationality: 'Japan',
      expiryDate: '2031-03-15',
      notes: 'Data valid · Sistem OTA tercatat ganda',
    },
    initialReservations: [
      {
        id: 'res-db-main',
        bookingCode: 'OM-4501',
        guestName: '{guest_name}',
        guestNameRuby: '{guest_name}',
        roomType: 'Single',
        smoking: '禁煙',
        nights: 2,
        highFloorRequested: false,
        quietRequested: false,
        checkInStatus: 'Pending',
        prepaid: true,
        extras: [],
        note: 'Reservasi Asli (事前決済済 · Pre-paid)',
      },
      {
        id: 'res-db-dup',
        bookingCode: 'OM-4501-D',
        guestName: '{guest_name}',
        guestNameRuby: '{guest_name}',
        roomType: 'Single',
        smoking: '禁煙',
        nights: 2,
        highFloorRequested: false,
        quietRequested: false,
        checkInStatus: 'Pending',
        prepaid: false,
        extras: [],
        isDuplicateOf: 'res-db-main',
        note: 'Duplikat sistem OTA (Belum bayar)',
      },
    ],
    activeReservationId: 'res-db-main',
    pmsExpectations: {
      roomType: 'Single',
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
          'こんばんは、{guest_name}です。1部屋[へや]だけ予約[よやく]したんですが、確認[かくにん]メールが2通[つう]届[とど]いていて不安[ふあん]で…',
        guestLineId:
          'Selamat malam, saya {guest_name}. Saya cuma pesan 1 kamar, tapi dapat 2 email konfirmasi jadi agak khawatir...',
        expression: 'confused',
        choices: [
          {
            id: 'db-keigo',
            textJa:
              'ご心配[しんぱい]をおかけし申[もう]し訳[わけ]ございません。すぐにシステム上[じょう]の重複[ちょうふく]を確認[かくにん]いたします。',
            textId:
              'Mohon maaf membuat Anda khawatir. Saya akan segera memeriksa duplikasi di sistem.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 3,
            reactionExpression: 'happy',
            guestReplyJa: 'お願[ねが]いします。ちゃんと1部屋[へや]だけになりますよね？',
            guestReplyId: 'Mohon bantuannya. Nanti benar-benar hanya jadi 1 kamar saja kan?',
          },
          {
            id: 'db-sop-blame',
            textJa:
              'お客様[きゃくさま]が2回[かい]予約[よやく]された可能性[かのうせい]がございます。キャンセル料[りょう]を確認[かくにん]します。',
            textId:
              'Kemungkinan Anda menekan pesan dua kali, jadi saya cek biaya pembatalannya.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -12,
            reactionExpression: 'angry',
            guestReplyJa: 'えっ、私[わたし]は1回[かい]しか押[お]していませんし、キャンセル料[りょう]も困[こま]ります…',
            guestReplyId: 'Eh, saya cuma tekan sekali kok, saya tidak mau kena biaya pembatalan...',
            mistakeExplanationId:
              '[Pelanggaran Etika Omotenashi] Jangan pernah menuduh tamu menekan tombol dua kali atau langsung menyinggung biaya pembatalan sebelum memeriksa duplikat sistem.',
            recommendedJa:
              'ご心配[しんぱい]をおかけし申[もう]し訳[わけ]ございません。すぐにシステム上[じょう]の重複[ちょうふく]を確認[かくにん]いたします。',
            recommendedId:
              'Mohon maaf membuat khawatir. Saya akan segera memeriksa dan merapikan duplikasi tersebut.',
          },
          {
            id: 'db-sonkeigo',
            textJa:
              'ご心配[しんぱい]をおかけいたしました。私[わたくし]が二重予約[にじゅうよやく]をご確認[かくにん]になられます。',
            textId:
              'Mohon maaf membuat khawatir. Saya sendiri memeriksa (bentuk hormat untuk diri sendiri) reservasi gandanya.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'あの…重複[じゅうふく]を消[け]してもらえますでしょうか？',
            guestReplyId: 'Anu... apakah duplikasinya bisa dihapus?',
            mistakeExplanationId:
              '[Salah Kenjougo vs Sonkeigo] Jangan memakai "ご確認になられます" (Sonkeigo) untuk tindakan staf sendiri. Gunakan "確認いたします".',
            recommendedJa: 'ご心配[しんぱい]をおかけし申[もう]し訳[わけ]ございません。すぐにシステム上[じょう]の重複[ちょうふく]を確認[かくにん]いたします。',
            recommendedId: 'Sekarang saya akan memeriksa duplikasinya.',
          },
        ],
      },
      {
        id: 'step-open-2',
        stepRole: 'opening',
        waitFor: 'dialogue',
        guestLineJa: '重複[ちょうふく]した予約[よやく]をそのまま消[け]してもらえますか？',
        guestLineId: 'Bisakah reservasi yang ganda itu langsung dihapus?',
        expression: 'neutral',
        choices: [
          {
            id: 'db1b-keigo',
            textJa:
              'はい、1室[しつ]のみになるよう整理[せいり]いたします。確認[かくにん]のため身分証[みぶんしょう]をお願[ねが]いできますでしょうか。',
            textId:
              'Ya, akan kami rapikan menjadi 1 kamar. Boleh saya lihat kartu identitas Anda?',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa: 'ほっとしました。免許証[めんきょしょう]もお出[だ]ししますね。',
            guestReplyId: 'Syukurlah saya jadi lega. Ini SIM saya.',
          },
          {
            id: 'db1b-time-baito',
            textJa:
              '重複[ちょうふく]は消[け]しておきますので、身分証[みぶんしょう]もよろしかったでしょうか。',
            textId: 'Bagian duplikatnya saya hapus, kartu identitasnya juga boleh tadi?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'はい…こちら免許証[めんきょしょう]です。',
            guestReplyId: 'Ya... ini SIM saya.',
            mistakeExplanationId:
              '[Salah Bentuk Waktu] Hindari bentuk lampau saat meminta kartu identitas tamu.',
            recommendedJa: 'はい、1室[しつ]のみになるよう整理[せいり]いたします。確認[かくにん]のため身分証[みぶんしょう]をお願[ねが]いできますでしょうか。',
            recommendedId: 'Baik. Bolehkah saya memeriksa kartu identitas Anda untuk verifikasi?',
          },
          {
            id: 'db1b-direction',
            textJa: 'かしこまりました。ただいま免許証[めんきょしょう]をご提示[ていじ]いたします。',
            textId: 'Baik. Sekarang saya menunjukkan SIM Anda (terbalik!).',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: '私[わたし]が出[だ]す方[ほう]ですよね？こちらです。',
            guestReplyId: 'Saya yang menunjukkan SIM-nya kan? Ini kartunya.',
            mistakeExplanationId:
              '[Subjek Terbalik] Tamu yang menunjukkan SIM untuk diperiksa oleh staf.',
            recommendedJa: 'はい、1室[しつ]のみになるよう整理[せいり]いたします。確認[かくにん]のため身分証[みぶんしょう]をお願[ねが]いできますでしょうか。',
            recommendedId: 'Baik. Bolehkah saya memeriksa kartu identitas Anda?',
          },
        ],
      },
      {
        id: 'step-2',
        stepRole: 'pms',
        waitFor: 'pms',
        guestLineJa: '事前決済済[じぜんけっさいず]みの1部屋[へや]だけ残[のこ]してお願[ねが]いします。',
        guestLineId: 'Tolong sisakan 1 kamar yang sudah Pre-paid saja ya.',
        expression: 'neutral',
        handsOverDocument: true,
        requiredPmsActions: ['RESOLVE_DUPLICATE', 'VERIFY_ID', 'ASSIGN_ROOM'],
        pmsPromptHintId:
          'Di PMS: Batalkan reservasi duplikat di 予約一覧, verifikasi ID di 本人確認, dan pilih kamar Single Non-Smoking bersih di 客室管理.',
      },
      {
        id: 'step-3',
        stepRole: 'closing',
        guestWaitingCueOnly: true,
        waitFor: 'dialogue',
        guestLineJa: '（重複予約[じゅうふくよやく]の整理[せいり]とルームキーのお渡[わた]しを待[ま]っている…）',
        guestLineId: '(Menunggu konfirmasi pembatalan duplikat & penyerahan kunci kamar...)',
        expression: 'neutral',
        choices: [
          {
            id: 'db3-keigo',
            textJa:
              '重複分[ちょうふくぶん]の取消[とりけし]は完了[かんりょう]しておりますのでご安心[あんしん]くださいませ。',
            textId:
              'Pembatalan reservasi duplikat sudah selesai sehingga Anda tidak perlu khawatir.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa: '二重[にじゅう]請求[せいきゅう]にならずに済[す]みましたか？',
            guestReplyId: 'Jadi tidak akan tertagih dua kali kan?',
          },
          {
            id: 'db3-baito',
            textJa: '取消[とりけし]は終[お]わりましたので大丈夫[だいじょうぶ]ですよ。',
            textId: 'Bagian pembatalannya sudah selesai, jadi aman kok.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'あ、はい…二重[にじゅう]請求[せいきゅう]にはなりませんよね？',
            guestReplyId: 'Oh ya... tidak jadi tertagih dua kali kan?',
            mistakeExplanationId:
              '[Baito Keigo] "取消の方" adalah Baito Keigo. Gunakan "取消は完了しております".',
            recommendedJa: '重複分[ちょうふくぶん]の取消[とりけし]は完了[かんりょう]しておりますのでご安心[あんしん]くださいませ。',
            recommendedId: 'Pembatalan reservasi duplikat sudah selesai.',
          },
          {
            id: 'db3-wording',
            textJa: '重複分[ちょうふくぶん]をご予約[よやく]いたしましたのでご安心[あんしん]ください。',
            textId: 'Saya sudah memesan duplikatnya (salah kata!), silakan tenang.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'えっ、予約[よやく]じゃなくて取消[とりけし]ですよね？',
            guestReplyId: 'Lho, maksudnya dibatalkan kan, bukan dipesan?',
            mistakeExplanationId:
              '[Salah Pilihan Kata] Pastikan menyebut membatalkan reservasi duplikat, bukan memesannya.',
            recommendedJa: '重複分[ちょうふくぶん]の取消[とりけし]は完了[かんりょう]しておりますのでご安心[あんしん]くださいませ。',
            recommendedId: 'Reservasi duplikat sudah dibatalkan. Tagihan Anda hanya untuk satu kamar.',
          },
        ],
      },
      {
        id: 'step-close-2',
        stepRole: 'closing',
        waitFor: 'dialogue',
        guestLineJa: 'これで本当[ほんとう]に1部屋[へや]だけですね？',
        guestLineId: 'Dengan ini benar-benar tinggal 1 kamar saja kan?',
        expression: 'neutral',
        choices: [
          {
            id: 'db3b-keigo',
            textJa:
              'はい、1室[しつ]のみで確定[かくてい]しております。こちらがルームキーでございます。',
            textId:
              'Ya, dipastikan hanya 1 kamar. Ini kunci kamar Anda, silakan bersantai.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa: '二重[にじゅう]請求[せいきゅう]にならずに済[す]んで助[たす]かりました！おやすみなさい。',
            guestReplyId: 'Sangat terbantu tidak jadi tertagih dua kali! Selamat malam.',
          },
          {
            id: 'db3b-baito',
            textJa: 'はい、1部屋[へや]だけになります。こちらがルームキーになります。',
            textId: 'Ya, menjadi 1 kamar saja. Ini menjadi kunci kamarnya.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'あ、はい…おやすみなさい。',
            guestReplyId: 'Oh ya... selamat malam.',
            mistakeExplanationId:
              '[Baito Keigo] Pengulangan "〜になります" terdengar tidak profesional. Gunakan "〜でございます".',
            recommendedJa: 'はい、1室[しつ]のみで確定[かくてい]しております。こちらがルームキーでございます。',
            recommendedId: 'Dipastikan 1 kamar saja. Ini kunci kamar Anda.',
          },
          {
            id: 'db3b-sonkeigo',
            textJa:
              '1室[しつ]のみで確定[かくてい]しております。お部屋[へや]で私[わたくし]がゆっくりお過[す]ごしいたします。',
            textId: 'Dipastikan 1 kamar. Saya akan bersantai di kamar (merendahkan diri).',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'えっと…ありがとうございます。部屋[へや]へ行[い]きますね。',
            guestReplyId: 'Ehm... terima kasih. Saya ke kamar ya.',
            mistakeExplanationId:
              '[Salah Kenjougo vs Sonkeigo] Gunakan "お過ごしくださいませ" (untuk tamu), bukan "お過ごしいたします" (untuk diri sendiri).',
            recommendedJa: 'はい、1室[しつ]のみで確定[かくてい]しております。こちらがルームキーでございます。',
            recommendedId: 'Silakan bersantai dengan nyaman di kamar.',
          },
        ],
      },
    ],
    keyPhrases: [
      {
        phraseJa: '重複[じゅうふく]を整理[せいり]いたしますのでご安心[あんしん]くださいませ',
        phraseId: 'Kami akan merapikan duplikasinya, jadi silakan tenang',
        contextId: 'Menenangkan tamu saat terjadi double booking',
      },
    ],
  },

  // 13. Walk-in Double Non-Smoking High Floor 2 Nights Cash
  {
    id: 'scn-walkin-double-cash',
    templateId: 'scn-walkin-double-cash',
    titleJa: 'ウォークイン（高層階[こうそうかい]・禁煙[きんえん]ダブル・2泊[はく]現金[げんきん]）',
    titleId: 'Walk-in Double Non-Smoking Lantai Tinggi (2 Malam Cash)',
    category: 'walkin',
    guestName: '{guest_name}',
    guestNameRuby: '{guest_name}',
    archetype: 'salaryman',
    preferredPayment: 'Cash',
    cashTendered: 30000,
    memoSummaryId:
      'Walk-in: Double Non-Smoking (禁煙), Lantai Tinggi (5F+), 2 malam. Bayar Cash ¥30,000 (Total ¥29,600, kembalian ¥400).',
    document: {
      docType: 'DriverLicense',
      holderName: '{guest_name}',
      holderNameRuby: '{guest_name}',
      documentNumber: 'JP-8114-5023',
      nationality: 'Japan',
      expiryDate: '2030-12-01',
      notes: 'Tamu Walk-in · Double 禁煙 高層階 2泊 · Cash ¥30,000',
    },
    initialReservations: [],
    pmsExpectations: {
      roomType: 'Double',
      smoking: '禁煙',
      highFloor: true,
      quiet: false,
      nights: 2,
      paymentRequired: true,
      totalBill: 29600,
    },
    steps: [
      {
        id: 'step-1',
        stepRole: 'opening',
        waitFor: 'dialogue',
        guestLineJa:
          'すみません、予約[よやく]なしですが、高層階[こうそうかい]の禁煙[きんえん]ダブルに2泊[はく]できますか？現金[げんきん]で払[はら]いたいです。',
        guestLineId:
          'Permisi, saya belum reservasi. Bisakah menginap 2 malam di kamar Double Non-Smoking lantai tinggi? Saya ingin bayar tunai.',
        expression: 'neutral',
        choices: [
          {
            id: 'wdc-keigo',
            textJa:
              'いらっしゃいませ。高層階[こうそうかい]の禁煙[きんえん]ダブルに空室[くうしつ]がございます。',
            textId:
              'Selamat datang. Kamar Double Non-Smoking di lantai tinggi tersedia.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa: 'よかった！手続[てつづ]きには何[なに]を出[だ]せばよろしいですか？',
            guestReplyId: 'Syukurlah! Apa yang perlu saya tunjukkan untuk pendaftaran?',
          },
          {
            id: 'wdc-baito',
            textJa:
              'いらっしゃいませ。高層階禁煙[こうそうかいきんえん]ダブルが空室[くうしつ]になりますがよろしいですか。',
            textId:
              'Selamat datang. Bagian Double Non-Smoking lantai tingginya tersedia ya, apakah oke tadi?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'え…はい、手続[てつづ]きをお願[ねが]いします。',
            guestReplyId: 'Eh... ya, mohon bantuannya untuk pendaftaran.',
            mistakeExplanationId:
              '[Baito Keigo] Menggunakan "〜の方", "空室になります", dan "〜よろしかったでしょうか". Gunakan "空室がございます".',
            recommendedJa: 'いらっしゃいませ。高層階[こうそうかい]の禁煙[きんえん]ダブルに空室[くうしつ]がございます。',
            recommendedId: 'Kamar Double Non-Smoking di lantai tinggi tersedia.',
          },
          {
            id: 'wdc-sonkeigo',
            textJa:
              'いらっしゃいませ。お泊[と]まりになられますお部屋[へや]を私[わたくし]がご案内[あんない]なされます。',
            textId: 'Selamat datang. Saya sendiri mengarahkan (bentuk hormat untuk staf).',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'あの…手続[てつづ]きを進[すす]めてもらえますか？',
            guestReplyId: 'Anu... bisa lanjutkan pendaftarannya?',
            mistakeExplanationId:
              '[Salah Kenjougo vs Sonkeigo] Jangan memakai "ご案内なされます" untuk aksi staf sendiri. Gunakan "ご案内いたします".',
            recommendedJa: 'いらっしゃいませ。高層階[こうそうかい]の禁煙[きんえん]ダブルに空室[くうしつ]がございます。',
            recommendedId: 'Saya akan menyiapkan kamar Double Non-Smoking lantai tinggi.',
          },
        ],
      },
      {
        id: 'step-open-2',
        stepRole: 'opening',
        waitFor: 'dialogue',
        guestLineJa: 'こちらで宿泊登録[しゅくはくとうろく]を書[か]けばいいですか？',
        guestLineId: 'Apakah saya isi pendaftaran tamu di sini?',
        expression: 'neutral',
        choices: [
          {
            id: 'wdc1b-keigo',
            textJa:
              'はい、ご案内[あんない]にあたり身分証明書[みぶんしょうめいしょ]をご提示[ていじ]いただけますでしょうか。',
            textId:
              'Ya, untuk pendaftaran, bolehkah saya melihat kartu identitas Anda?',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa: 'はい、こちら免許証[めんきょしょう]です。2泊[はく]でおいくらになりますか？',
            guestReplyId: 'Ya, ini SIM saya. Untuk 2 malam totalnya berapa ya?',
          },
          {
            id: 'wdc1b-sop',
            textJa: 'ご予約[よやく]なしですので、身分証[みぶんしょう]なしでお部屋[へや]へどうぞ。',
            textId: 'Karena tanpa reservasi, silakan masuk kamar tanpa cek identitas.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -11,
            reactionExpression: 'confused',
            guestReplyJa: 'えっ、確認[かくにん]はいらないんですか？一応[いちおう]免許証[めんきょしょう]を出[だ]しますね。',
            guestReplyId: 'Eh, tidak perlu cek? Untuk jaga-jaga ini SIM saya.',
            mistakeExplanationId:
              '[Pelanggaran SOP Keamanan] Tamu walk-in wajib diverifikasi kartu identitasnya sebelum diberikan kamar.',
            recommendedJa: 'はい、ご案内[あんない]にあたり身分証明書[みぶんしょうめいしょ]をご提示[ていじ]いただけますでしょうか。',
            recommendedId: 'Bolehkah Anda menunjukkan kartu identitas?',
          },
          {
            id: 'wdc1b-baito',
            textJa: '登録[とうろく]するので、免許証[めんきょしょう]とか見[み]せてもらえますか？',
            textId: 'Untuk bagian daftarnya, boleh lihat SIM atau semacamnya?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'はい、こちら免許証[めんきょしょう]です。2泊[はく]でいくらですか？',
            guestReplyId: 'Ya, ini SIM saya. Berapa biaya 2 malam?',
            mistakeExplanationId:
              '[Baito Keigo] "登録の方" dan "〜とか" terlalu kasual. Gunakan "身分証明書をご提示いただけますでしょうか".',
            recommendedJa: 'はい、ご案内[あんない]にあたり身分証明書[みぶんしょうめいしょ]をご提示[ていじ]いただけますでしょうか。',
            recommendedId: 'Bolehkah Anda menunjukkan kartu identitas?',
          },
        ],
      },
      {
        id: 'step-calc',
        stepRole: 'calculation',
        waitFor: 'dialogue',
        guestLineJa: '2泊[はく]の料金[りょうきん]はおいくらになりますか？',
        guestLineId: 'Berapa total biaya untuk 2 malam?',
        expression: 'neutral',
        choices: [
          {
            id: 'wdcc-keigo',
            textJa:
              '1泊[ぱく]14,800円[えん]ですので、2泊[はく]合計[ごうけい]29,600円[えん]でございます。',
            textId:
              'Kamar Double ¥14,800 per malam, jadi total untuk 2 malam adalah ¥29,600.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa: '29,600円[えん]ですね。現金[げんきん]30,000円[えん]でお釣[つ]りはいくらですか？',
            guestReplyId: '¥29,600 ya. Jika bayar tunai ¥30,000 kembaliannya berapa?',
          },
          {
            id: 'wdcc-wrong-math',
            textJa: 'ダブルルーム2泊[はく]で合計[ごうけい]28,000円[えん]でございます。',
            textId: 'Kamar Double 2 malam totalnya adalah ¥28,000.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -10,
            reactionExpression: 'confused',
            guestReplyJa: 'あれ、1泊[ぱく]14,800円[えん]なら2泊[はく]で29,600円[えん]ではないですか？',
            guestReplyId: 'Lho, kalau 1 malam ¥14,800 bukannya 2 malam jadi ¥29,600 ya?',
            mistakeExplanationId:
              '[Salah Hitung Tarif] Tarif kamar Double adalah ¥14,800/malam (2 × ¥14,800 = ¥29,600).',
            recommendedJa: '1泊[ぱく]14,800円[えん]ですので、2泊[はく]合計[ごうけい]29,600円[えん]でございます。',
            recommendedId: 'Total 2 malam adalah ¥29,600.',
          },
          {
            id: 'wdcc-baito',
            textJa: '2泊[はく]で29,600円[えん]になりますがよろしかったでしょうか。',
            textId: 'Bagian 2 malamnya menjadi ¥29,600, apakah oke tadi?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'はい…30,000円[えん]出[だ]すとお釣[つ]りはいくらですか？',
            guestReplyId: 'Ya... kalau saya bayar ¥30,000 kembaliannya berapa?',
            mistakeExplanationId:
              '[Baito Keigo] "〜の方" dan "〜になります" terdengar tidak profesional. Gunakan "〜でございます".',
            recommendedJa: '1泊[ぱく]14,800円[えん]ですので、2泊[はく]合計[ごうけい]29,600円[えん]でございます。',
            recommendedId: 'Total untuk 2 malam adalah ¥29,600.',
          },
        ],
      },
      {
        id: 'step-calc-2',
        stepRole: 'calculation',
        waitFor: 'dialogue',
        guestLineJa: '現金[げんきん]30,000円[えん]をお渡[わた]ししますと、お釣[つ]りはおいくらですか？',
        guestLineId: 'Jika saya menyerahkan tunai ¥30,000, berapa kembaliannya?',
        expression: 'neutral',
        choices: [
          {
            id: 'wdcc2-keigo',
            textJa:
              '30,000円[えん]お預[あず]かりいたしますと、お釣[つ]りは400円[えん]でございます。',
            textId:
              'Dari ¥30,000 yang Anda serahkan, uang kembaliannya adalah ¥400.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa: 'わかりやすいです。では3万円[まんえん]でお願[ねが]いします。',
            guestReplyId: 'Jelas sekali. Kalau begitu ini uang tunai ¥30,000 ya.',
          },
          {
            id: 'wdcc2-wrong-math',
            textJa: '30,000円[えん]から29,600円[えん]ですと、お釣[つ]りは2,000円[えん]でございます。',
            textId: 'Dari ¥30,000 dikurangi ¥29,600, kembaliannya adalah ¥2,000.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -10,
            reactionExpression: 'confused',
            guestReplyJa: 'え？30,000円[えん]引[ひ]く29,600円[えん]は400円[えん]ですよね？',
            guestReplyId: 'Eh? ¥30,000 minus ¥29,600 bukannya ¥400 ya?',
            mistakeExplanationId:
              '[Salah Hitung Kembalian] ¥30,000 − ¥29,600 = ¥400, bukan ¥2,000!',
            recommendedJa: '30,000円[えん]お預[あず]かりいたしますと、お釣[つ]りは400円[えん]でございます。',
            recommendedId: 'Uang kembaliannya adalah ¥400.',
          },
          {
            id: 'wdcc2-baito',
            textJa: '3万円[まんえん]からなので、お釣[つ]りは400円[えん]になります。',
            textId: 'Karena dari ¥30,000, bagian kembaliannya menjadi ¥400.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'はい…では30,000円[えん]をお渡[わた]ししますね。',
            guestReplyId: 'Ya... kalau begitu ini ¥30,000-nya.',
            mistakeExplanationId:
              '[Baito Keigo] Hindari "お釣りの方" dan "〜になります". Gunakan "お釣りは400円でございます".',
            recommendedJa: '30,000円[えん]お預[あず]かりいたしますと、お釣[つ]りは400円[えん]でございます。',
            recommendedId: 'Uang kembaliannya adalah ¥400.',
          },
        ],
      },
      {
        id: 'step-2',
        stepRole: 'pms',
        waitFor: 'pms',
        guestLineJa:
          'こちら免許証[めんきょしょう]と現金[げんきん]30,000円[えん]です。お釣[つ]りをお願[ねが]いします。',
        guestLineId: 'Ini SIM dan uang tunai ¥30,000. Mohon kembaliannya ya.',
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
          'Di PMS: Buat Walk-in (Double, 禁煙, 2 malam, 高層階), verifikasi ID, pilih kamar 503 atau 603, hitung kembalian ¥400 & cetak struk.',
      },
      {
        id: 'step-3',
        stepRole: 'closing',
        guestWaitingCueOnly: true,
        waitFor: 'dialogue',
        guestLineJa: '（ルームキー・領収書[りょうしゅうしょ]・お釣[つ]りのお渡[わた]しを待[ま]っている…）',
        guestLineId: '(Menunggu penyerahan kembalian, struk, dan kunci kamar dari staf...)',
        expression: 'neutral',
        choices: [
          {
            id: 'wdc3-keigo',
            textJa:
              'お釣[つ]り400円[えん]と領収書[りょうしゅうしょ]、鍵[かぎ]をお渡[わた]しいたします。ごゆっくりお寛[くつろ]ぎくださいませ。',
            textId:
              'Ini kembalian ¥400, struk, dan kunci kamar Anda. Silakan beristirahat nyaman.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa: 'お釣[つ]りも確認[かくにん]しました。お世話[せわ]になります！',
            guestReplyId: 'Kembalian sudah saya cek juga. Terima kasih banyak!',
          },
          {
            id: 'wdc3-baito',
            textJa:
              'ちょうど400円[えん]のお返[かえ]しになります。鍵[かぎ]もどうぞ。',
            textId: 'Uang kembaliannya menjadi ¥400 ya. Ini bagian kuncinya juga.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'あ、はい…領収書[りょうしゅうしょ]もこれですね。',
            guestReplyId: 'Oh ya... ini struknya juga kan.',
            mistakeExplanationId:
              '[Baito Keigo] "お返しになります" dan "鍵の方" menggunakan pola Baito Keigo. Gunakan "お返しでございます".',
            recommendedJa: 'お釣[つ]り400円[えん]と領収書[りょうしゅうしょ]、鍵[かぎ]をお渡[わた]しいたします。ごゆっくりお寛[くつろ]ぎくださいませ。',
            recommendedId: 'Ini kembalian ¥400, mohon diperiksa.',
          },
          {
            id: 'wdc3-direction',
            textJa:
              '400円[えん]のお釣[つ]りを頂戴[ちょうだい]いたしました。お部屋[へや]でお休[やす]みくださいませ。',
            textId: 'Saya menerima (terbalik!) kembalian ¥400. Silakan istirahat.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'えっ、私[わたし]が受[う]け取[と]る方[ほう]ですよね…？',
            guestReplyId: 'Lho, bukannya saya yang menerima kembaliannya?',
            mistakeExplanationId:
              '[Arah Transaksi Terbalik] Uang kembalian diberikan kepada tamu, bukan diterima staf.',
            recommendedJa: 'お釣[つ]り400円[えん]と領収書[りょうしゅうしょ]、鍵[かぎ]をお渡[わた]しいたします。ごゆっくりお寛[くつろ]ぎくださいませ。',
            recommendedId: 'Ini kembalian ¥400, struk pembayaran, dan kunci kamar Anda.',
          },
        ],
      },
    ],
    keyPhrases: [
      {
        phraseJa: 'お釣[つ]りの400円[えん]をお確[たし]かめくださいませ',
        phraseId: 'Mohon periksa kembali uang kembalian ¥400 Anda',
        contextId: 'Menyerahkan uang kembalian secara sopan di kasir hotel',
      },
    ],
  },

  // 14. Early Check-in & Luggage Storage (アーリーチェックイン・荷物預かり)
  {
    id: 'scn-early-checkin',
    templateId: 'scn-early-checkin',
    titleJa: 'アーリーチェックイン・お荷物[にもつ]お預[あず]かり',
    titleId: 'Early Check-in & Penitipan Bagasi (Kamar Masih Dibersihkan)',
    category: 'service_request',
    guestName: '{guest_name}',
    guestNameRuby: '{guest_name}',
    archetype: 'business_woman',
    preferredPayment: 'Card',
    memoSummaryId:
      'Tamu tiba lebih awal (12:30). Kamar yang dipesan (201, Single Non-Smoking) masih berstatus Dirty (清掃中) di Rak Kamar. Verifikasi ID & catat Penitipan Bagasi (荷物預かり) di Daftar Reservasi.',
    document: {
      docType: 'DriverLicense',
      holderName: '{guest_name}',
      holderNameRuby: '{guest_name}',
      documentNumber: 'JP-7041-2298',
      nationality: 'Japan',
      expiryDate: '2030-07-19',
      notes: 'Tiba 12:30 · Kamar 201 masih dibersihkan (清掃中)',
    },
    initialReservations: [
      {
        id: 'res-early',
        bookingCode: 'OM-4610',
        guestName: '{guest_name}',
        guestNameRuby: '{guest_name}',
        roomType: 'Single',
        smoking: '禁煙',
        nights: 1,
        highFloorRequested: false,
        quietRequested: true,
        checkInStatus: 'Pending',
        assignedRoom: '201',
        prepaid: true,
        extras: [],
        note: 'Early arrival 12:30 · Kamar 201 masih 清掃中 (Dirty)',
      },
    ],
    activeReservationId: 'res-early',
    pmsExpectations: {
      roomType: 'Single',
      smoking: '禁煙',
      highFloor: false,
      quiet: true,
      nights: 1,
      paymentRequired: false,
      totalBill: 0,
    },
    steps: [
      {
        id: 'step-1',
        stepRole: 'opening',
        waitFor: 'dialogue',
        guestLineJa:
          'こんにちは。15時[じ]より早[はや]く着[つ]いてしまったのですが、今[いま]すぐお部屋[へや]に入[はい]れますか？難[むずか]しければ荷物[にもつ]だけ預[あず]けたいです。',
        guestLineId:
          'Selamat siang. Saya tiba lebih awal sebelum jam 15:00, apakah bisa langsung masuk kamar? Jika belum bisa, saya ingin menitipkan tas saja.',
        expression: 'neutral',
        choices: [
          {
            id: 'ec-keigo',
            textJa:
              '清掃状況[せいそうじょうきょう]を確認[かくにん]いたしますので、お名前[なまえ]をお伺[うかが]いできますでしょうか。',
            textId:
              'Selamat datang. Saya periksa status pembersihan kamar, boleh saya tahu nama Anda?',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa: '{guest_name}です。早[はや]く着[つ]いてしまってすみません。',
            guestReplyId: 'Saya {guest_name}. Maaf datang terlalu awal.',
          },
          {
            id: 'ec-sop-blind',
            textJa:
              '15時前[じまえ]のチェックインはお断[ことわ]りしております。ロビーでお待[ま]ちください。',
            textId:
              'Karena belum jam 15:00, kami menolak check-in awal. Silakan tunggu di lobi.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -11,
            reactionExpression: 'angry',
            guestReplyJa: 'えっ、荷物[にもつ]を預[あず]けることもできないんですか…？',
            guestReplyId: 'Eh, menitipkan tas saja juga tidak bisa ya...?',
            mistakeExplanationId:
              '[Pelanggaran SOP Layanan] Resepsionis harus mengecek status kamar di PMS dulu dan menawarkan layanan penitipan bagasi (荷物預かり), bukan menolak mentah-mentah.',
            recommendedJa:
              '清掃状況[せいそうじょうきょう]を確認[かくにん]いたしますので、お名前[なまえ]をお伺[うかが]いできますでしょうか。',
            recommendedId:
              'Setelah kami cek, bila kamar belum siap kami akan menjaga bagasi Anda.',
          },
          {
            id: 'ec-time-baito',
            textJa:
              '清掃[せいそう]がまだかもしれず、お荷物[にもつ]をお預[あず]かりしてもよろしかったでしょうか。',
            textId:
              'Selamat datang. Pembersihannya mungkin belum selesai, boleh saya titip tasnya tadi?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'あ、はい…まだなら預[あず]けたいんですが。',
            guestReplyId: 'Oh, ya... kalau belum siap saya ingin menitipkan tas.',
            mistakeExplanationId:
              '[Salah Bentuk Waktu] Hindari kata lampau \'tadi\' saat menawarkan penitipan bagasi sekarang.',
            recommendedJa:
              '清掃状況[せいそうじょうきょう]を確認[かくにん]いたしますので、お名前[なまえ]をお伺[うかが]いできますでしょうか。',
            recommendedId:
              'Izinkan saya cek status kamar. Kami dapat menitipkan bagasi Anda.',
          },
        ],
      },
      {
        id: 'step-open-2',
        stepRole: 'opening',
        waitFor: 'dialogue',
        guestLineJa: '{guest_name}と申[もう]します。もし清掃中[せいそうちゅう]なら荷物[にもつ]を預[あず]けられますか？',
        guestLineId: 'Nama saya {guest_name}. Jika masih dibersihkan, bisakah saya titip tas?',
        expression: 'neutral',
        choices: [
          {
            id: 'ec1b-keigo',
            textJa:
              'はい、清掃中[せいそうちゅう]の場合[ばあい]はお荷物[にもつ]をお預[あず]かりいたします。身分証[みぶんしょう]をお願[ねが]いできますでしょうか。',
            textId:
              'Ya, jika masih dibersihkan kami titipkan tasnya. Boleh saya lihat identitas Anda?',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa: 'ありがとうございます。こちら免許証[めんきょしょう]です、よろしくお願[ねが]いします。',
            guestReplyId: 'Terima kasih. Ini SIM saya, mohon bantuannya.',
          },
          {
            id: 'ec1b-sop-context',
            textJa: 'お荷物[にもつ]のお預[あず]かりはチェックアウト後[ご]のみとなっております。',
            textId: 'Ya, bagian tasnya saya titip, bagian identitasnya juga silakan.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -10,
            reactionExpression: 'confused',
            guestReplyJa: 'えっ、チェックイン前[まえ]は預[あず]けられないんですか？困[こま]りましたね…',
            guestReplyId: 'Lho, sebelum check-in tidak bisa titip tas? Repot sekali...',
            mistakeExplanationId:
              '[Pelanggaran SOP Layanan] Hotel melayani penitipan bagasi baik sebelum check-in maupun setelah check-out.',
            recommendedJa: 'はい、清掃中[せいそうちゅう]の場合[ばあい]はお荷物[にもつ]をお預[あず]かりいたします。身分証[みぶんしょう]をお願[ねが]いできますでしょうか。',
            recommendedId: 'Kami senang menitipkan bagasi Anda. Bolehkah saya memeriksa kartu identitas?',
          },
          {
            id: 'ec1b-direction',
            textJa: 'はい、私[わたくし]が身分証[みぶんしょう]をご提示[ていじ]いたしますのでお待[ま]ちください。',
            textId: 'Ya, saya yang akan menunjukkan identitas Anda (terbalik!).',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: '私[わたし]の免許証[めんきょしょう]ですよね？こちらです。',
            guestReplyId: 'Maksudnya SIM saya kan? Ini kartunya.',
            mistakeExplanationId:
              '[Subjek Terbalik] Tamu yang menunjukkan identitas, staf hanya memintanya untuk verifikasi.',
            recommendedJa: 'はい、清掃中[せいそうちゅう]の場合[ばあい]はお荷物[にもつ]をお預[あず]かりいたします。身分証[みぶんしょう]をお願[ねが]いできますでしょうか。',
            recommendedId: 'Baik. Bolehkah saya memeriksa kartu identitas untuk mencatat bagasi?',
          },
        ],
      },
      {
        id: 'step-2',
        stepRole: 'pms',
        waitFor: 'pms',
        guestLineJa:
          '予約[よやく]している部屋[へや]はもう清掃終[せいそうお]わっていますか？まだなら荷物[にもつ]をお願[ねが]いします。',
        guestLineId:
          'Apakah kamar yang saya pesan sudah selesai dibersihkan? Kalau belum, tolong titipkan tas saya.',
        expression: 'neutral',
        handsOverDocument: true,
        requiredPmsActions: ['VERIFY_ID', 'STORE_LUGGAGE'],
        pmsPromptHintId:
          'Di PMS: Verifikasi ID di 本人確認, cek kamar 201 di 客室管理 (masih 清掃中/Dirty), lalu klik 荷物預かり登録 (Catat Bagasi) di 予約一覧.',
      },
      {
        id: 'step-3',
        stepRole: 'closing',
        guestWaitingCueOnly: true,
        waitFor: 'dialogue',
        guestLineJa: '（荷物預[にもつあず]かり証[しょう]のお渡[わた]しを待[ま]っている…）',
        guestLineId: '(Menunggu tiket penitipan bagasi dari staf...)',
        expression: 'neutral',
        choices: [
          {
            id: 'ec3-keigo',
            textJa:
              'お荷物[にもつ]は大切[たいせつ]にお預[あず]かりいたしました。こちらが引換券[ひきかえけん]でございます。',
            textId:
              'Bagasi Anda kami simpan dengan baik. Ini tiket penitipan Anda.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa: 'ありがとうございます。何時[なんじ]頃[ごろ]に戻[もど]れば入[はい]れますか？',
            guestReplyId: 'Terima kasih. Kira-kira jam berapa saya bisa kembali untuk masuk kamar?',
          },
          {
            id: 'ec3-baito',
            textJa: 'お荷物[にもつ]はお預[あず]かりになります。',
            textId: 'Bagian tasnya menjadi dititip ya.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'あ、はい…引換券[ひきかえけん]とか何時[なんじ]戻[もど]りかは？',
            guestReplyId: 'Oh ya... tiket dan jam kembalinya bagaimana?',
            mistakeExplanationId:
              '[Baito Keigo] "お荷物の方" dan "お預かりになります" salah bentuk. Gunakan "大切にお預かりいたしました".',
            recommendedJa: 'お荷物[にもつ]は大切[たいせつ]にお預[あず]かりいたしました。こちらが引換券[ひきかえけん]でございます。',
            recommendedId: 'Bagasi Anda telah kami terima dan simpan dengan baik.',
          },
          {
            id: 'ec3-direction',
            textJa: 'お荷物[にもつ]を頂戴[ちょうだい]いたしました。引換券[ひきかえけん]をお預[あず]かりします。',
            textId: 'Saya menerima tas dan menahan tiketnya (terbalik!).',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'えっと…引換券[ひきかえけん]は私[わたし]が持[も]つんですよね？',
            guestReplyId: 'Eh... bukannya tiket klaimnya saya yang pegang?',
            mistakeExplanationId:
              '[Arah Terbalik] Tiket klaim bagasi wajib diserahkan kepada tamu, bukan ditahan staf.',
            recommendedJa: 'お荷物[にもつ]は大切[たいせつ]にお預[あず]かりいたしました。こちらが引換券[ひきかえけん]でございます。',
            recommendedId: 'Ini tiket klaim bagasi Anda. Kami jaga barang Anda hingga check-in.',
          },
        ],
      },
      {
        id: 'step-close-2',
        stepRole: 'closing',
        waitFor: 'dialogue',
        guestLineJa: '15時頃[じごろ]に戻[もど]ってきたらすぐチェックインできますか？',
        guestLineId: 'Kalau saya kembali sekitar jam 15:00 bisa langsung check-in?',
        expression: 'neutral',
        choices: [
          {
            id: 'ec3b-keigo',
            textJa:
              'はい、15時[じ]にお戻[もど]りの際[さい]は引換券[ひきかえけん]をご提示[ていじ]くださいませ。いってらっしゃいませ。',
            textId:
              'Ya, saat kembali pukul 15:00 silakan tunjukkan tiket ini. Selamat beraktivitas.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa: 'はい、では15時[じ]にまた戻[もど]ります。ありがとうございます！',
            guestReplyId: 'Baik, kalau begitu saya kembali lagi jam 15:00. Terima kasih banyak!',
          },
          {
            id: 'ec3b-baito',
            textJa: 'はい、15時[じ]に来[き]てくださいね！いってらっしゃい。',
            textId: 'Ya, silakan datang jam 15:00 ya! Selamat jalan.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'あ、はい…では15時[じ]に来[き]ます。',
            guestReplyId: 'Oh ya... kalau begitu saya datang jam 15:00.',
            mistakeExplanationId:
              '[Terlalu Kasual] Tidak mengingatkan tiket penukaran dan bahasa kurang sopan ("来てくださいね").',
            recommendedJa: 'はい、15時[じ]にお戻[もど]りの際[さい]は引換券[ひきかえけん]をご提示[ていじ]くださいませ。いってらっしゃいませ。',
            recommendedId: 'Saat kembali pukul 15:00 mohon tunjukkan tiket Anda.',
          },
          {
            id: 'ec3b-sonkeigo',
            textJa: 'はい、15時[じ]に私[わたくし]がお戻[もど]りになられます。',
            textId: 'Ya, pukul 15:00 saya yang akan kembali (subjek salah!).',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'え…15時[じ]に戻[もど]るのは私[わたし]ですよね？',
            guestReplyId: 'Eh... bukannya saya yang kembali jam 15:00 ya?',
            mistakeExplanationId:
              '[Salah Kenjougo] "お戻りいたします" berarti staf yang akan kembali! Untuk tamu, gunakan "お戻りの際は".',
            recommendedJa: 'はい、15時[じ]にお戻[もど]りの際[さい]は引換券[ひきかえけん]をご提示[ていじ]くださいませ。いってらっしゃいませ。',
            recommendedId: 'Saat Anda kembali pukul 15:00, silakan beri tahu kami.',
          },
        ],
      },
    ],
    keyPhrases: [
      {
        phraseJa: 'お荷物[にもつ]は大切[たいせつ]にお預[あず]かりいたしました',
        phraseId: 'Bagasi Anda kami simpan dengan baik dan hati-hati',
        contextId: 'Menitipkan bagasi tamu saat tiba sebelum jam check-in',
      },
    ],
  },

  // 15. Foreign Tourist Passport Verification (旅館業法・パスポート確認)
  {
    id: 'scn-foreign-passport-law',
    templateId: 'scn-foreign-passport-law',
    titleJa: '旅館業法[りょかんぎょうほう]に基[もと]づくパスポート確認[かくにん]',
    titleId: 'Check-in Wisatawan Asing & Prosedur Paspor (Ryokan Gyouhou)',
    category: 'smooth_checkin',
    guestName: '{guest_name}',
    guestNameRuby: 'ブディ・サントソ',
    archetype: 'foreign_tourist',
    preferredPayment: 'Card',
    memoSummaryId:
      'Wisatawan asing memesan Double Non-Smoking (1 malam, Pre-paid). Jelaskan kewajiban hukum Jepang (旅館業法) untuk memfotokopi paspor, verifikasi ID, pilih kamar Double 禁煙.',
    document: {
      docType: 'Passport',
      holderName: '{guest_name}',
      documentNumber: 'ID-7741290',
      nationality: 'Indonesia',
      expiryDate: '2031-08-20',
      notes: 'Wisatawan Asing · Wajib scan paspor (旅館業法)',
    },
    initialReservations: [
      {
        id: 'res-ryokan-law',
        bookingCode: 'OM-4702',
        guestName: '{guest_name}',
        roomType: 'Double',
        smoking: '禁煙',
        nights: 1,
        highFloorRequested: false,
        quietRequested: false,
        checkInStatus: 'Pending',
        prepaid: true,
        extras: [],
        note: 'Double 禁煙 1泊 (Pre-paid · Tamu Asing)',
      },
    ],
    activeReservationId: 'res-ryokan-law',
    pmsExpectations: {
      roomType: 'Double',
      smoking: '禁煙',
      highFloor: false,
      quiet: false,
      nights: 1,
      paymentRequired: false,
      totalBill: 0,
    },
    steps: [
      {
        id: 'step-1',
        stepRole: 'opening',
        waitFor: 'dialogue',
        guestLineJa:
          'すみません、チェックインをお願[ねが]いします。どうしてパスポートのコピーが必要[ひつよう]なのですか？',
        guestLineId:
          'Permisi, saya ingin check-in. Kenapa fotokopi paspor saya diperlukan ya?',
        expression: 'confused',
        choices: [
          {
            id: 'fpl-keigo',
            textJa:
              'ご不安[ふあん]をおかけし申[もう]し訳[わけ]ございません。日本[にほん]の旅館業法[りょかんぎょうほう]の規定[きてい]でございます。',
            textId:
              'Mohon maaf jika membuat khawatir. Hal ini merupakan ketentuan UU Perhotelan Jepang.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa: 'なるほど、法律[ほうりつ]の決[き]まりなんですね。コピーは安全[あんぜん]ですか？',
            guestReplyId: 'Oh begitu, memang aturan hukum ya. Apakah salinannya aman?',
          },
          {
            id: 'fpl-baito',
            textJa:
              'ホテルのルールで決[き]まっておりますので、よろしかったでしょうか。',
            textId: 'Sudah ditentukan di bagian aturan hotel ya, apakah oke tadi?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'えっと…法律[ほうりつ]の決[き]まりということですか？',
            guestReplyId: 'Ehm... maksudnya itu peraturan hukum ya?',
            mistakeExplanationId:
              '[Baito Keigo] Memakai "〜の方" dan "〜よろしかったでしょうか", serta tidak menjelaskan alasan resmi (旅館業法).',
            recommendedJa:
              'ご不安[ふあん]をおかけし申[もう]し訳[わけ]ございません。日本[にほん]の旅館業法[りょかんぎょうほう]の規定[きてい]でございます。',
            recommendedId: 'Ini merupakan ketentuan UU Perhotelan Jepang.',
          },
          {
            id: 'fpl-sonkeigo',
            textJa:
              '日本[にほん]の法律[ほうりつ]でございますので、私[わたくし]がパスポートを拝見[はいけん]になられます。',
            textId: 'Karena hukum Jepang, saya melihat (campuran salah) paspornya.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'はあ…それでコピーも必要[ひつよう]なんですか？',
            guestReplyId: 'Haa... jadi salinannya juga diperlukan ya?',
            mistakeExplanationId:
              '[Salah Kenjougo vs Sonkeigo] Jangan gabungkan "拝見 (Kenjougo)" dengan "〜になられます (Sonkeigo)". Gunakan "拝見いたします".',
            recommendedJa: 'ご不安[ふあん]をおかけし申[もう]し訳[わけ]ございません。日本[にほん]の旅館業法[りょかんぎょうほう]の規定[きてい]でございます。',
            recommendedId: 'Berdasarkan hukum, izinkan saya memeriksa paspor Anda.',
          },
        ],
      },
      {
        id: 'step-open-2',
        stepRole: 'opening',
        waitFor: 'dialogue',
        guestLineJa: '個人情報[こじんじょうほう]は厳重[げんじゅう]に管理[かんり]されますか？',
        guestLineId: 'Apakah data pribadi saya akan dijaga dengan ketat?',
        expression: 'neutral',
        choices: [
          {
            id: 'fpl1b-keigo',
            textJa:
              'はい、厳重[げんじゅう]に保管[ほかん]いたします。パスポートをご提示[ていじ]いただけますでしょうか。',
            textId:
              'Ya, kami simpan dengan sangat ketat. Bolehkah saya melihat paspor Anda?',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa: '安心[あんしん]しました。どうぞこちらがパスポートです。',
            guestReplyId: 'Saya jadi tenang. Silakan ini paspor saya.',
          },
          {
            id: 'fpl1b-sop',
            textJa: 'ご心配[しんぱい]でしたら今回[こんかい]は確認[かくにん]なしで結構[けっこう]でございます。',
            textId: 'Jika khawatir, kali ini tidak usah diperiksa paspornya.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -11,
            reactionExpression: 'confused',
            guestReplyJa: 'えっ、法律[ほうりつ]の義務[ぎむ]じゃないんですか？念[ねん]のため出[だ]しますね。',
            guestReplyId: 'Eh, bukannya wajib menurut hukum? Ini saya tunjukkan saja.',
            mistakeExplanationId:
              '[Pelanggaran Hukum & SOP] Pemeriksaan dan salinan paspor tamu asing diwajibkan oleh UU Perhotelan Jepang (旅館業法), tidak boleh dilewati.',
            recommendedJa: 'はい、厳重[げんじゅう]に保管[ほかん]いたします。パスポートをご提示[ていじ]いただけますでしょうか。',
            recommendedId: 'Kami kelola dengan ketat, mohon tunjukkan paspor Anda.',
          },
          {
            id: 'fpl1b-baito',
            textJa: 'はい、ちゃんとしてますのでパスポートをもらってもいいですか？',
            textId: 'Ya aman kok, boleh saya ambil bagian paspornya?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'はあ…どうぞこちらがパスポートです。',
            guestReplyId: 'Haa... silakan ini paspor saya.',
            mistakeExplanationId:
              '[Terlalu Kasual] "ちゃんとしてます" dan "〜の方もらって" tidak meyakinkan tamu asing.',
            recommendedJa: 'はい、厳重[げんじゅう]に保管[ほかん]いたします。パスポートをご提示[ていじ]いただけますでしょうか。',
            recommendedId: 'Kami simpan secara ketat. Mohon tunjukkan paspor Anda.',
          },
        ],
      },
      {
        id: 'step-2',
        stepRole: 'pms',
        waitFor: 'pms',
        guestLineJa: '禁煙[きんえん]のダブルルームを事前決済[じぜんけっさい]で予約[よやく]しています。',
        guestLineId: 'Saya memesan kamar Double Non-Smoking secara Pre-paid.',
        expression: 'neutral',
        handsOverDocument: true,
        requiredPmsActions: ['VERIFY_ID', 'ASSIGN_ROOM'],
        pmsPromptHintId:
          'Di PMS: Verifikasi Paspor di 本人確認 dan pilih kamar Double Non-Smoking bersih di 客室管理.',
      },
      {
        id: 'step-3',
        stepRole: 'closing',
        guestWaitingCueOnly: true,
        waitFor: 'dialogue',
        guestLineJa: '（パスポートのご返却[へんきゃく]とルームキーのお渡[わた]しを待[ま]っている…）',
        guestLineId: '(Menunggu pengembalian paspor & penyerahan kunci kamar dari staf...)',
        expression: 'neutral',
        choices: [
          {
            id: 'fpl3-keigo',
            textJa:
              'ご協力[きょうりょく]ありがとうございます。パスポートをお返[かえ]しし、ルームキーをお渡[わた]しいたします。',
            textId:
              'Terima kasih atas kerja samanya. Ini paspor dan kunci kamar Anda.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa: '確認[かくにん]できました。お部屋[へや]はどちらですか？',
            guestReplyId: 'Sudah saya cek. Kamar saya di sebelah mana ya?',
          },
          {
            id: 'fpl3-baito',
            textJa: 'こちらパスポートのお返[かえ]しになります。鍵[かぎ]もどうぞ。',
            textId: 'Ini menjadi pengembalian paspor Anda. Ini kuncinya juga.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'あ、はい…部屋[へや]へ行[い]ってもいいですか？',
            guestReplyId: 'Oh ya... saya boleh ke kamar sekarang?',
            mistakeExplanationId:
              '[Baito Keigo] "お返しになります" adalah Baito Keigo. Gunakan "お返しいたします".',
            recommendedJa: 'ご協力[きょうりょく]ありがとうございます。パスポートをお返[かえ]しし、ルームキーをお渡[わた]しいたします。',
            recommendedId: 'Saya kembalikan paspor beserta kunci kamar Anda.',
          },
          {
            id: 'fpl3-sonkeigo',
            textJa: 'パスポートをお戻[もど]し申[もう]し上[あ]げられます。',
            textId: 'Saya kembalikan (campuran salah) paspor Anda.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'え…ありがとう。部屋[へや]に行[い]きますね。',
            guestReplyId: 'Eh... terima kasih. Saya ke kamar ya.',
            mistakeExplanationId:
              '[Salah Kenjougo vs Sonkeigo] Gunakan "お返しいたします" untuk mengembalikan paspor tamu.',
            recommendedJa: 'ご協力[きょうりょく]ありがとうございます。パスポートをお返[かえ]しし、ルームキーをお渡[わた]しいたします。',
            recommendedId: 'Saya kembalikan paspor Anda.',
          },
        ],
      },
      {
        id: 'step-close-2',
        stepRole: 'closing',
        waitFor: 'dialogue',
        guestLineJa: 'エレベーターはフロントの右手[みぎて]で合[あ]っていますか？',
        guestLineId: 'Apakah liftnya ada di sebelah kanan front desk?',
        expression: 'neutral',
        choices: [
          {
            id: 'fpl3b-keigo',
            textJa:
              'はい、その通[とお]りでございます。日本[にほん]でのご滞在[たいざい]をどうぞお楽[たの]しみくださいませ。',
            textId:
              'Ya, benar sekali. Selamat menikmati masa tinggal Anda di Jepang.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa: '丁寧[ていねい]な説明[せつめい]で安心[あんしん]しました。ありがとうございます！',
            guestReplyId: 'Penjelasannya sangat jelas dan membuat saya tenang. Terima kasih banyak!',
          },
          {
            id: 'fpl3b-baito',
            textJa: 'はい、そっちです！どうぞお楽[たの]しみくださいね。',
            textId: 'Ya, sebelah situ ya! Selamat menikmati ya.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'はい、わかりました。',
            guestReplyId: 'Ya, mengerti.',
            mistakeExplanationId:
              '[Terlalu Kasual] "そっちの方" terlalu santai. Gunakan "左様でございます" dan sapaan hangat yang sopan.',
            recommendedJa: 'はい、その通[とお]りでございます。日本[にほん]でのご滞在[たいざい]をどうぞお楽[たの]しみくださいませ。',
            recommendedId: 'Ya, benar sekali. Silakan menikmati masa tinggal Anda.',
          },
          {
            id: 'fpl3b-sonkeigo',
            textJa: 'はい、私[わたくし]が日本[にほん]でのご滞在[たいざい]をお楽[たの]しみなされます。',
            textId: 'Ya, saya yang akan menikmati masa tinggal di Jepang (subjek salah!).',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'え…ありがとう。部屋[へや]に行[い]きますね。',
            guestReplyId: 'Eh... terima kasih. Saya ke kamar ya.',
            mistakeExplanationId:
              '[Salah Kenjougo vs Sonkeigo] Gunakan "お楽しみくださいませ" untuk mendoakan tamu, bukan "お楽しみいたします".',
            recommendedJa: 'はい、その通[とお]りでございます。日本[にほん]でのご滞在[たいざい]をどうぞお楽[たの]しみくださいませ。',
            recommendedId: 'Silakan menikmati masa tinggal Anda di Jepang.',
          },
        ],
      },
    ],
    keyPhrases: [
      {
        phraseJa: '日本[にほん]の旅館業法[りょかんぎょうほう]により、パスポートのご提示[ていじ]をお願いしております',
        phraseId: 'Berdasarkan UU Perhotelan Jepang, kami mohon Anda menunjukkan paspor',
        contextId: 'Menjelaskan regulasi paspor bagi wisatawan asing dengan sopan',
      },
    ],
  },

  // 16. Stay Extension (延泊希望)
  {
    id: 'scn-stay-extension',
    templateId: 'scn-stay-extension',
    titleJa: 'ご延泊[えんぱく]（追加[ついか]1泊[はく]）のお手続[てつづ]き',
    titleId: 'Perpanjangan Menginap (+1 Malam Tambahan)',
    category: 'service_request',
    guestName: '{guest_name}',
    guestNameRuby: '{guest_name}',
    archetype: 'salaryman',
    preferredPayment: 'Card',
    memoSummaryId:
      'Tamu kamar 301 ingin tambah 1 malam (延泊). Klik "Perpanjang +1 Malam" di Daftar Reservasi / Rak Kamar, lalu proses bayar ¥9,800 (Kartu) & cetak struk.',
    document: {
      docType: 'DriverLicense',
      holderName: '{guest_name}',
      holderNameRuby: '{guest_name}',
      documentNumber: 'JP-4910-8832',
      nationality: 'Japan',
      expiryDate: '2030-05-11',
      notes: 'Menginap Kamar 301 · Perpanjang +1 Malam (Single ¥9,800)',
    },
    initialReservations: [
      {
        id: 'res-extend',
        bookingCode: 'OM-4820',
        guestName: '{guest_name}',
        guestNameRuby: '{guest_name}',
        roomType: 'Single',
        smoking: '禁煙',
        nights: 1,
        highFloorRequested: false,
        quietRequested: true,
        checkInStatus: 'CheckedIn',
        assignedRoom: '301',
        prepaid: true,
        extras: [],
        note: 'Kamar 301 · Ingin memperpanjang 1 malam tambahan',
      },
    ],
    activeReservationId: 'res-extend',
    occupiedRoomSetup: {
      roomNumber: '301',
      occupantName: '{guest_name}',
      type: 'Single',
      smoking: '禁煙',
    },
    pmsExpectations: {
      roomType: 'Single',
      smoking: '禁煙',
      highFloor: false,
      quiet: true,
      nights: 1,
      targetOccupiedRoom: '301',
      extensionNightRate: 9800,
      paymentRequired: true,
      totalBill: 9800,
    },
    steps: [
      {
        id: 'step-1',
        stepRole: 'opening',
        waitFor: 'dialogue',
        guestLineJa:
          'おはようございます。急[きゅう]に出張[しゅっちょう]が延[の]びてしまいまして、このまま同[おな]じ部屋[へや]にもう1泊[ぱく]延泊[えんぱく]できますか？',
        guestLineId:
          'Selamat pagi. Perjalanan dinas saya mendadak diperpanjang, apakah bisa memperpanjang 1 malam lagi di kamar yang sama?',
        expression: 'neutral',
        choices: [
          {
            id: 'ext-keigo',
            textJa:
              'おはようございます。同[おな]じお部屋[へや]の空[あ]き状況[じょうきょう]を確認[かくにん]いたします。',
            textId:
              'Selamat pagi. Saya akan memeriksa ketersediaan kamar yang sama untuk Anda.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa: 'お願[ねが]いします。301号室[ごうしつ]の{guest_name}です。',
            guestReplyId: 'Mohon bantuannya. Saya {guest_name} di kamar 301.',
          },
          {
            id: 'ext-time-baito',
            textJa:
              'おはようございます。延泊[えんぱく]を確認[かくにん]してもよろしかったでしょうか。',
            textId:
              'Selamat pagi. Untuk bagian perpanjangannya apakah boleh saya cek tadi?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'え…301号室[ごうしつ]ですが、確認[かくにん]お願[ねが]いします。',
            guestReplyId: 'Eh... saya dari kamar 301, mohon diperiksa.',
            mistakeExplanationId:
              '[Salah Bentuk Waktu] Hindari kata lampau \'tadi\' saat baru akan memeriksa perpanjangan menginap.',
            recommendedJa:
              'おはようございます。同[おな]じお部屋[へや]の空[あ]き状況[じょうきょう]を確認[かくにん]いたします。',
            recommendedId: 'Selamat pagi. Saya periksa ketersediaan kamar untuk perpanjangan Anda.',
          },
          {
            id: 'ext-sonkeigo',
            textJa:
              'おはようございます。私[わたくし]が延泊[えんぱく]の手続[てつづき]きをおっしゃいますのでお待[ま]ちください。',
            textId:
              'Selamat pagi. Saya sendiri mengucapkan (kata hormat untuk tamu) prosedur perpanjangan.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'あの…301号室[ごうしつ]の{guest_name}です。',
            guestReplyId: 'Anu... saya {guest_name} dari kamar 301.',
            mistakeExplanationId:
              '[Salah Sonkeigo vs Kenjougo] "おっしゃいます" hanya untuk perkataan tamu/atasan, tidak bisa dipakai untuk tindakan staf sendiri.',
            recommendedJa: 'おはようございます。同[おな]じお部屋[へや]の空[あ]き状況[じょうきょう]を確認[かくにん]いたします。',
            recommendedId: 'Sekarang saya akan memproses perpanjangan menginap Anda.',
          },
        ],
      },
      {
        id: 'step-open-2',
        stepRole: 'opening',
        waitFor: 'dialogue',
        guestLineJa: '明日[あした]までこのまま延長[えんちょう]することは可能[かのう]でしょうか。',
        guestLineId: 'Apakah memungkinkan untuk memperpanjang sampai besok?',
        expression: 'neutral',
        choices: [
          {
            id: 'ext1b-keigo',
            textJa:
              'はい、同[おな]じお部屋[へや]でご延泊[えんぱく]を承[うけたまわ]れます。少々[しょうしょう]お待[ま]ちくださいませ。',
            textId:
              'Ya, Anda dapat memperpanjang di kamar yang sama. Mohon tunggu sebentar.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa: 'よかったです。1泊[ぱく]延[の]ばすとおいくらですか？',
            guestReplyId: 'Syukurlah. Kalau diperpanjang 1 malam biayanya berapa?',
          },
          {
            id: 'ext1b-sop',
            textJa: '延泊[えんぱく]はすべて一旦[いったん]チェックアウトが必要[ひつよう]でございます。',
            textId: 'Semua perpanjangan wajib check-out terlebih dahulu sementara.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -10,
            reactionExpression: 'confused',
            guestReplyJa: 'えっ、荷物[にもつ]を出[だ]さなきゃいけないんですか？同[おな]じ部屋[へや]は空[あ]いてないんですか？',
            guestReplyId: 'Eh, saya harus keluarkan barang? Kamar yang sama tidak kosong?',
            mistakeExplanationId:
              '[Salah Prosedur PMS] Kamar 301 bisa langsung diperpanjang (+1泊延長) tanpa perlu check-out sementara.',
            recommendedJa: 'はい、同[おな]じお部屋[へや]でご延泊[えんぱく]を承[うけたまわ]れます。少々[しょうしょう]お待[ま]ちくださいませ。',
            recommendedId: 'Anda dapat langsung memperpanjang di kamar yang sama.',
          },
          {
            id: 'ext1b-baito',
            textJa: 'はい、その部屋[へや]で延長[えんちょう]オッケーになりますよ！',
            textId: 'Ya, bagian kamar itu menjadi oke untuk diperpanjang kok!',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'あ、はい…1泊[ぱく]でおいくらですか？',
            guestReplyId: 'Oh ya... untuk 1 malam berapa biayanya?',
            mistakeExplanationId:
              '[Terlalu Kasual] "オッケーになります" terlalu santai. Gunakan "ご延泊を承れます".',
            recommendedJa: 'はい、同[おな]じお部屋[へや]でご延泊[えんぱく]を承[うけたまわ]れます。少々[しょうしょう]お待[ま]ちくださいませ。',
            recommendedId: 'Ya, kami dapat melayani perpanjangan di kamar yang sama.',
          },
        ],
      },
      {
        id: 'step-calc',
        stepRole: 'calculation',
        waitFor: 'dialogue',
        guestLineJa:
          'そのまま同[おな]じシングルルームを1泊[ぱく]追加[ついか]すると、おいくらになりますか？',
        guestLineId:
          'Jika menambah 1 malam di kamar Single yang sama, berapa biayanya?',
        expression: 'neutral',
        choices: [
          {
            id: 'extc-keigo',
            textJa:
              '同[おな]じシングルルームの1泊[ぱく]延泊[えんぱく]料金[りょうきん]は9,800円[えん]でございます。',
            textId:
              'Tarif perpanjangan 1 malam untuk kamar Single yang sama adalah ¥9,800.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa: 'はい、9,800円[えん]ですね。クレジットカードでお払[はら]いできますか？',
            guestReplyId: 'Ya, ¥9,800 ya. Bisakah saya bayar dengan kartu kredit?',
          },
          {
            id: 'extc-wrong-math',
            textJa:
              '延泊[えんぱく]ですので特別[とくべつ]に1泊[ぱく]5,000円[えん]だけお支払[しはら]いくださいませ。',
            textId:
              'Karena perpanjangan, khusus Anda cukup membayar ¥5,000 untuk 1 malam.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -10,
            reactionExpression: 'confused',
            guestReplyJa: 'え？シングルルームは1泊[ぱく]9,800円[えん]ではないんですか？',
            guestReplyId: 'Eh? Bukannya kamar Single tarifnya ¥9,800 per malam ya?',
            mistakeExplanationId:
              '[Salah Tarif Kamar] Tarif resmi Single Room adalah ¥9,800/malam, staf tidak boleh mengarang harga diskon ¥5,000.',
            recommendedJa:
              '同[おな]じシングルルームの1泊[ぱく]延泊[えんぱく]料金[りょうきん]は9,800円[えん]でございます。',
            recommendedId: 'Tarif 1 malam untuk kamar Single yang sama adalah ¥9,800.',
          },
          {
            id: 'extc-baito',
            textJa:
              '1泊[ぱく]追加[ついか]で9,800円[えん]になりますがよろしいですか。',
            textId:
              'Untuk bagian tambahan 1 malamnya menjadi ¥9,800, apakah oke tadi?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'あ、はい…カードで払[はら]えますか？',
            guestReplyId: 'Oh ya... apakah bisa bayar pakai kartu?',
            mistakeExplanationId:
              '[Baito Keigo] "〜の方", "〜になります", dan "〜よろしかったでしょうか" tidak profesional. Gunakan "9,800円でございます".',
            recommendedJa:
              '同[おな]じシングルルームの1泊[ぱく]延泊[えんぱく]料金[りょうきん]は9,800円[えん]でございます。',
            recommendedId: 'Biaya tambahan 1 malam adalah ¥9,800.',
          },
        ],
      },
      {
        id: 'step-calc-2',
        stepRole: 'calculation',
        waitFor: 'dialogue',
        guestLineJa: '9,800円[えん]は今[いま]クレジットカードで精算[せいさん]しますか？',
        guestLineId: 'Apakah ¥9,800 ini saya bayar dengan kartu kredit sekarang?',
        expression: 'neutral',
        choices: [
          {
            id: 'extc2-keigo',
            textJa:
              'はい、クレジットカードでのご精算[せいさん]をただいま承[うけたまわ]ります。',
            textId:
              'Ya, kami proses pembayaran dengan kartu kredit Anda sekarang.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa: 'ではこちらのカードでお願[ねが]いします。',
            guestReplyId: 'Kalau begitu mohon proses pakai kartu ini.',
          },
          {
            id: 'extc2-baito',
            textJa: 'はい、カードで切[き]っちゃってもよろしいですか。',
            textId: 'Ya, boleh digesek saja bagian kartunya tadi?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'はい…こちらのカードでお願[ねが]いします。',
            guestReplyId: 'Ya... tolong proses dengan kartu ini.',
            mistakeExplanationId:
              '[Baito Keigo] "カードの方で切っちゃって" tidak sopan di hotel.',
            recommendedJa: 'はい、クレジットカードでのご精算[せいさん]をただいま承[うけたまわ]ります。',
            recommendedId: 'Kami proses pembayaran kartu kredit Anda.',
          },
          {
            id: 'extc2-sonkeigo',
            textJa: 'はい、私[わたくし]がカードをご精算[せいさん]なされます。',
            textId: 'Ya, saya yang akan membayar (bentuk hormat) kartu Anda.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: '払[はら]うのは私[わたし]ですよね？カードをお願[ねが]いします。',
            guestReplyId: 'Yang membayar saya kan? Ini kartu saya.',
            mistakeExplanationId:
              '[Salah Subjek] Tamu yang membayar; gunakan "ご精算を承ります".',
            recommendedJa: 'はい、クレジットカードでのご精算[せいさん]をただいま承[うけたまわ]ります。',
            recommendedId: 'Kami proses pembayaran kartu kredit Anda.',
          },
        ],
      },
      {
        id: 'step-2',
        stepRole: 'pms',
        waitFor: 'pms',
        guestLineJa: 'クレジットカードでお願[ねが]いします。',
        guestLineId: 'Mohon proses dengan kartu kredit.',
        expression: 'neutral',
        requiredPmsActions: ['EXTEND_STAY', 'PROCESS_PAYMENT', 'ISSUE_RECEIPT'],
        pmsPromptHintId:
          'Di PMS: Klik "+1泊延長 (Perpanjang +1 Malam)" di 予約一覧 atau kamar 301, lalu proses Kartu ¥9,800 & cetak struk di 会計・精算.',
      },
      {
        id: 'step-3',
        stepRole: 'closing',
        guestWaitingCueOnly: true,
        waitFor: 'dialogue',
        guestLineJa: '（延泊手続[えんぱくてつづ]きの完了案内[かんりょうあんない]を待[ま]っている…）',
        guestLineId: '(Menunggu konfirmasi selesai perpanjangan & penyerahan struk dari staf...)',
        expression: 'neutral',
        choices: [
          {
            id: 'ext3-keigo',
            textJa:
              'ご延泊[えんぱく]と精算[せいさん]が完了[かんりょう]いたしました。領収書[りょうしゅうしょ]をお渡[わた]しいたします。',
            textId:
              'Perpanjangan menginap dan pembayaran selesai. Ini struk Anda.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa: '部屋[へや]を替[か]わらずに済[す]んで助[たす]かりました！ありがとうございます。',
            guestReplyId: 'Sangat terbantu tidak perlu pindah kamar! Terima kasih banyak.',
          },
          {
            id: 'ext3-baito',
            textJa: '延泊[えんぱく]、登録[とうろく]になりましたのでごゆっくりどうぞ。',
            textId: 'Bagian perpanjangannya sudah menjadi terdaftar, silakan santai.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'あ、はい…ありがとう。',
            guestReplyId: 'Oh ya... terima kasih.',
            mistakeExplanationId:
              '[Baito Keigo] "〜の方" dan "登録になりました" tidak standar di hotel resmi.',
            recommendedJa: 'ご延泊[えんぱく]と精算[せいさん]が完了[かんりょう]いたしました。領収書[りょうしゅうしょ]をお渡[わた]しいたします。',
            recommendedId: 'Prosedur perpanjangan menginap Anda telah selesai.',
          },
          {
            id: 'ext3-sonkeigo',
            textJa:
              'ご延泊[えんぱく]が完了[かんりょう]いたしました。本日[ほんじつ]も私[わたくし]がゆっくりお寛[くつろ]ぎいたします。',
            textId: 'Perpanjangan selesai. Hari ini juga saya bersantai (merendahkan diri).',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'え…スタッフさんが休[やす]むんですか？',
            guestReplyId: 'Eh... stafnya yang mau beristirahat ya?',
            mistakeExplanationId:
              '[Salah Kenjougo vs Sonkeigo] Jangan memakai "お寛ぎいたします" untuk mendoakan tamu.',
            recommendedJa: 'ご延泊[えんぱく]と精算[せいさん]が完了[かんりょう]いたしました。領収書[りょうしゅうしょ]をお渡[わた]しいたします。',
            recommendedId: 'Silakan terus beristirahat dengan nyaman.',
          },
        ],
      },
    ],
    keyPhrases: [
      {
        phraseJa: 'ご延泊[えんぱく]のお手続[てつづ]きを承[うけたまわ]ります',
        phraseId: 'Saya akan memproses perpanjangan menginap Anda',
        contextId: 'Melayani tamu yang ingin menambah malam menginap',
      },
    ],
  },

  // 17. Forgotten Item Inquiry (忘れ物のお問い合わせ)
  {
    id: 'scn-forgotten-item',
    templateId: 'scn-forgotten-item',
    titleJa: 'お忘[わす]れ物[もの]（遺失物[いしつぶつ]）のお問[と]い合[あ]わせ',
    titleId: 'Penanganan Barang Tertinggal Setelah Check-out',
    category: 'service_request',
    guestName: '{guest_name}',
    guestNameRuby: '{guest_name}',
    archetype: 'elderly_traveler',
    preferredPayment: 'Card',
    memoSummaryId:
      'Tamu sudah check-out (Kamar 201) kembali mencari charger tertinggal. Verifikasi ID di 本人確認, lalu klik "Cek Barang Tertinggal" di 予約一覧.',
    document: {
      docType: 'DriverLicense',
      holderName: '{guest_name}',
      holderNameRuby: '{guest_name}',
      documentNumber: 'JP-2031-7754',
      nationality: 'Japan',
      expiryDate: '2029-12-30',
      notes: 'Tamu Check-out Kamar 201 · Cari Charger Tertinggal',
    },
    initialReservations: [
      {
        id: 'res-lost-found',
        bookingCode: 'OM-4903',
        guestName: '{guest_name}',
        guestNameRuby: '{guest_name}',
        roomType: 'Single',
        smoking: '禁煙',
        nights: 1,
        highFloorRequested: false,
        quietRequested: true,
        checkInStatus: 'CheckedOut',
        assignedRoom: '201',
        prepaid: true,
        extras: [],
        note: 'Barang Tertinggal ditemukan housekeeping: Charger USB-C Putih (Kamar 201)',
      },
    ],
    activeReservationId: 'res-lost-found',
    pmsExpectations: {
      roomType: 'Single',
      smoking: '禁煙',
      highFloor: false,
      quiet: true,
      nights: 1,
      lostItemDesc: 'Charger USB-C Putih (Kamar 201)',
      paymentRequired: false,
      totalBill: 0,
    },
    steps: [
      {
        id: 'step-1',
        stepRole: 'opening',
        waitFor: 'dialogue',
        guestLineJa:
          'すみません、今朝[けさ]チェックアウトした者[もの]ですが、部屋[へや]に充電器[じゅうでんき]を忘[わす]れたかもしれません…',
        guestLineId:
          'Permisi, saya tamu yang check-out tadi pagi. Sepertinya charger saya tertinggal di kamar...',
        expression: 'confused',
        choices: [
          {
            id: 'fi-keigo',
            textJa:
              'お待[ま]たせいたしました。お忘[わす]れ物[もの]でございますね。お名前[なまえ]をお伺[うかが]いできますでしょうか。',
            textId:
              'Terima kasih telah menunggu. Mengenai barang tertinggal ya. Boleh saya tahu nama Anda?',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa: '201号室[ごうしつ]に泊[と]まっていた{guest_name}です。',
            guestReplyId: 'Saya {guest_name} yang menginap di kamar 201.',
          },
          {
            id: 'fi-time-baito',
            textJa: 'お忘[わす]れ物[もの]を確認[かくにん]してもよろしかったでしょうか。',
            textId: 'Bagian barang tertinggalnya boleh saya cek tadi?',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: '201号室[ごうしつ]です。確認[かくにん]お願[ねが]いします。',
            guestReplyId: 'Saya dari kamar 201. Mohon diperiksa.',
            mistakeExplanationId:
              '[Salah Bentuk Waktu] Hindari kata lampau \'tadi\' saat baru akan memeriksa barang tertinggal.',
            recommendedJa: 'お待[ま]たせいたしました。お忘[わす]れ物[もの]でございますね。お名前[なまえ]をお伺[うかが]いできますでしょうか。',
            recommendedId: 'Saya periksa catatan barang temuan kami. Barang apa yang tertinggal?',
          },
          {
            id: 'fi-sonkeigo',
            textJa:
              'お忘[わす]れ物[もの]を私[わたくし]が拝見[はいけん]なされますのでお待[ま]ちください。',
            textId: 'Saya melihat (campuran salah) barang tertinggalnya, tunggu sebentar.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: '{guest_name}と申[もう]します。免許証[めんきょしょう]もお見[み]せしましょうか？',
            guestReplyId: 'Nama saya {guest_name}. Perlu saya tunjukkan SIM?',
            mistakeExplanationId:
              '[Salah Kenjougo vs Sonkeigo] Gunakan "お調べいたします" atau "確認いたします", bukan "拝見なされます".',
            recommendedJa: 'お待[ま]たせいたしました。お忘[わす]れ物[もの]でございますね。お名前[なまえ]をお伺[うかが]いできますでしょうか。',
            recommendedId: 'Sekarang saya akan memeriksa barang tertinggal tersebut.',
          },
        ],
      },
      {
        id: 'step-open-2',
        stepRole: 'opening',
        waitFor: 'dialogue',
        guestLineJa: '201号室[ごうしつ]の{guest_name}です。届[とど]いていればすぐ返[かえ]してもらえますか？',
        guestLineId: 'Saya {guest_name} dari kamar 201. Kalau sudah ditemukan bisakah langsung dikembalikan?',
        expression: 'neutral',
        choices: [
          {
            id: 'fi1b-keigo',
            textJa:
              'ご本人[ほんにん]確認[かくにん]とお調[しら]べのため、身分証明書[みぶんしょうめいしょ]をご提示[ていじ]いただけますでしょうか。',
            textId:
              'Untuk verifikasi identitas dan pengecekan, bolehkah Anda menunjukkan kartu identitas?',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa: 'はい、これです。よろしくお願[ねが]いします。',
            guestReplyId: 'Ya, ini kartunya. Mohon bantuannya.',
          },
          {
            id: 'fi1b-sop-nocheck',
            textJa:
              'あ、白[しろ]い充電器[じゅうでんき]なら届[とど]いています！確認[かくにん]なしですぐお渡[わた]ししますね。',
            textId:
              'Oh, charger putih ada kok! Saya kasih langsung tanpa cek identitas ya.',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -11,
            reactionExpression: 'confused',
            guestReplyJa: 'えっ、確認[かくにん]しなくても誰[だれ]のものか分[わ]かるんですか…？',
            guestReplyId: 'Eh, tanpa cek identitas apakah tahu itu milik siapa...?',
            mistakeExplanationId:
              '[Pelanggaran SOP Keamanan Barang] Sebelum menyebutkan detail barang temuan atau menyerahkannya, staf WAJIB memverifikasi nama/ID agar barang tidak diserahkan ke orang yang salah!',
            recommendedJa:
              'ご本人[ほんにん]確認[かくにん]とお調[しら]べのため、身分証明書[みぶんしょうめいしょ]をご提示[ていじ]いただけますでしょうか。',
            recommendedId:
              'Setelah memverifikasi identitas Anda, saya akan memeriksa catatan barang temuan.',
          },
          {
            id: 'fi1b-direction',
            textJa: 'かしこまりました。私[わたくし]が身分証[みぶんしょう]をご提示[ていじ]いたします。',
            textId: 'Baik. Saya yang akan menunjukkan identitas Anda (terbalik!).',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: '私[わたし]が出[だ]す方[ほう]ですよね？こちらです。',
            guestReplyId: 'Saya yang menunjukkan identitas kan? Ini kartunya.',
            mistakeExplanationId:
              '[Subjek Terbalik] Tamu yang menunjukkan identitas untuk verifikasi pengambilan barang.',
            recommendedJa: 'ご本人[ほんにん]確認[かくにん]とお調[しら]べのため、身分証明書[みぶんしょうめいしょ]をご提示[ていじ]いただけますでしょうか。',
            recommendedId: 'Bolehkah saya memeriksa kartu identitas sebelum menyerahkan barangnya?',
          },
        ],
      },
      {
        id: 'step-2',
        stepRole: 'pms',
        waitFor: 'pms',
        guestLineJa: '見[み]つかっていればいいのですが…',
        guestLineId: 'Semoga saja sudah ditemukan...',
        expression: 'neutral',
        handsOverDocument: true,
        requiredPmsActions: ['VERIFY_ID', 'RESOLVE_LOST_FOUND'],
        pmsPromptHintId:
          'Di PMS: Verifikasi ID di 本人確認, lalu klik "Cek Barang Tertinggal" di kartu reservasi tamu pada tab 予約一覧.',
      },
      {
        id: 'step-3',
        stepRole: 'closing',
        guestWaitingCueOnly: true,
        waitFor: 'dialogue',
        guestLineJa: '（確認結果[かくにんけっか]とお忘[わす]れ物[もの]のお渡[わた]しを待[ま]っている…）',
        guestLineId: '(Menunggu hasil pengecekan & penyerahan barang tertinggal dari staf...)',
        expression: 'neutral',
        choices: [
          {
            id: 'fi3-keigo',
            textJa:
              'お待[ま]たせいたしました。充電器[じゅうでんき]が無事[ぶじ]に見[み]つかりましたのでお返[かえ]しいたします。',
            textId:
              'Terima kasih telah menunggu. Charger Anda ditemukan, ini saya kembalikan.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 1,
            reactionExpression: 'happy',
            guestReplyJa: 'あ、それです！お気[き]遣[づか]いありがとうございます。',
            guestReplyId: 'Oh, benar itu! Terima kasih atas perhatiannya.',
          },
          {
            id: 'fi3-baito',
            textJa:
              'こちらお忘[わす]れ物[もの]になります。見[み]つかって良[よ]かったですね。',
            textId: 'Ini menjadi barang tertinggal Anda. Untung ketemu ya.',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'あ、はい…助[たす]かりました。',
            guestReplyId: 'Oh ya... sangat membantu.',
            mistakeExplanationId:
              '[Baito Keigo] "〜になります" kurang tepat untuk menyerahkan barang milik tamu. Gunakan "お忘れ物でございます".',
            recommendedJa: 'お待[ま]たせいたしました。充電器[じゅうでんき]が無事[ぶじ]に見[み]つかりましたのでお返[かえ]しいたします。',
            recommendedId: 'Syukurlah barang Anda ditemukan dengan baik.',
          },
          {
            id: 'fi3-direction',
            textJa: '充電器[じゅうでんき]を私[わたくし]が頂戴[ちょうだい]いたしました。',
            textId: 'Saya menerima (terbalik!) charger Anda.',
            isCorrect: false,
            quality: 'sonkeigo_kenjougo',
            reputationDelta: -9,
            reactionExpression: 'confused',
            guestReplyJa: 'えっと…私[わたし]が受[う]け取[と]る方[ほう]ですよね？',
            guestReplyId: 'Eh... bukannya saya yang menerima pengisi dayanya kembali?',
            mistakeExplanationId:
              '[Arah Terbalik] Anda mengembalikan pengisi daya kepada tamu, bukan menerimanya.',
            recommendedJa: 'お待[ま]たせいたしました。充電器[じゅうでんき]が無事[ぶじ]に見[み]つかりましたのでお返[かえ]しいたします。',
            recommendedId: 'Pengisi daya Anda ditemukan dengan aman. Ini kami kembalikan.',
          },
        ],
      },
      {
        id: 'step-close-2',
        stepRole: 'closing',
        waitFor: 'dialogue',
        guestLineJa: '本当[ほんとう]に助[たす]かりました。ではこれで失礼[しつれい]しますね。',
        guestLineId: 'Sangat terbantu sekali. Kalau begitu saya permisi dulu.',
        expression: 'neutral',
        choices: [
          {
            id: 'fi3b-keigo',
            textJa:
              'お気[き]をつけてお帰[かえ]りくださいませ。またのお越[こ]しをお待[ま]ちしております。',
            textId:
              'Hati-hati dalam perjalanan pulang. Kami nantikan kedatangan Anda kembali.',
            isCorrect: true,
            quality: 'keigo',
            reputationDelta: 2,
            reactionExpression: 'happy',
            guestReplyJa: 'わざわざ保管[ほかん]してくださりありがとうございました！また利用[りよう]します！',
            guestReplyId: 'Terima kasih banyak sudah menyimpannya! Saya akan menginap lagi!',
          },
          {
            id: 'fi3b-baito',
            textJa: 'はーい、またのご来店[らいてん]お待[ま]ちしてまーす！',
            textId: 'Ya, kami tunggu kedatangan di toko lagi ya!',
            isCorrect: false,
            quality: 'baito_keigo',
            reputationDelta: -8,
            reactionExpression: 'confused',
            guestReplyJa: 'ご来店[らいてん]…？では失礼[しつれい]します。',
            guestReplyId: 'Kedatangan di toko...? Permisi.',
            mistakeExplanationId:
              '[Istilah Ritel] "ご来店" untuk toko, bukan hotel; akhiran santai juga tidak tepat.',
            recommendedJa: 'お気[き]をつけてお帰[かえ]りくださいませ。またのお越[こ]しをお待[ま]ちしております。',
            recommendedId: 'Hati-hati di jalan pulang. Kami nantikan kunjungan Anda kembali.',
          },
          {
            id: 'fi3b-sop-context',
            textJa:
              'ご滞在[たいざい]はいかがでしたでしょうか。お部屋[へや]でゆっくりお休[やす]みくださいませ。',
            textId: 'Untung ketemu. Kami menunggu Anda lupa lagi (makna keliru!).',
            isCorrect: false,
            quality: 'wrong_procedure',
            reputationDelta: -9,
            reactionExpression: 'angry',
            guestReplyJa: 'えっ、もうチェックアウトしたんですが…では帰[かえ]りますね。',
            guestReplyId: 'Lho, saya sudah check-out tadi... baiklah, saya pulang dulu.',
            mistakeExplanationId:
              '[Salah Konteks] Tamu sudah check-out; ucapkan selamat jalan yang hangat, bukan istirahat di kamar.',
            recommendedJa: 'お気[き]をつけてお帰[かえ]りくださいませ。またのお越[こ]しをお待[ま]ちしております。',
            recommendedId: 'Hati-hati dalam perjalanan pulang. Kami nantikan kedatangan Anda kembali.',
          },
        ],
      },
    ],
    keyPhrases: [
      {
        phraseJa: '無事[ぶじ]に見[み]つかりまして何[なに]よりでございます',
        phraseId: 'Syukurlah barangnya dapat ditemukan dengan selamat',
        contextId: 'Menyerahkan kembali barang tertinggal milik tamu',
      },
    ],
  },
];
