# ALPS HOTEL HAKUBA — Japanese (`ja`) Dialogue Script & Indonesian Gloss Export

## Shift 1

### Template: `scn-smooth-checkin`

#### Turn 1 (`step-1`)
- **Guest (JA):** "こんばんは。本日チェックインをお願いしたい{guest_name}です。"
  - *Arti (ID):* "Selamat malam. Saya {guest_name}, ingin melakukan check-in hari ini."
- **A (`c1-keigo` | CORRECT):** "いらっしゃいませ、{guest_name}様。お待たせいたしました。"
  - *Arti (ID):* "Selamat datang, Bapak/Ibu {guest_name}. Mohon maaf telah menunggu."
- **B (`c1-baito` | DISTRACTOR):** "いらっしゃいませ。{guest_name}様の方、ご予約でよろしかったでしょうか。"
  - *Arti (ID):* "Selamat datang. Untuk pihak Bapak/Ibu {guest_name}, apakah sudah ada reservasi tadi?"
  - *Feedback (JA/ID):* "【バイト敬語】お客様を「〜の方」と呼ぶ表現や、現在のご確認に過去形「よろしかったでしょうか」を使うのは不適切です。「{guest_name}様」「よろしいでしょうか」を使いましょう。 | Pola "〜の方 (no hou)" untuk merujuk tamu dan bentuk lampau "〜よろしかったでしょうか" adalah kebiasaan bahasa part-time yang tidak profesional di hotel resmi. Gunakan "{guest_name}様" dan "よろしいでしょうか"."
- **C (`c1-sonkeigo-mix` | DISTRACTOR):** "いらっしゃいませ。{guest_name}様、私がお伺いになられます。"
  - *Arti (ID):* "Selamat datang, Bapak/Ibu {guest_name}. Saya sendiri akan melayani dengan bentuk hormat untuk diri sendiri."
  - *Feedback (JA/ID):* "【尊敬語と謙譲語の混同】「お伺い」は謙譲語のため、尊敬の「〜になられます」と組み合わせることはできません。「確認いたします」を使いましょう。 | "お伺い" (Kenjougo) tidak boleh digabung dengan "〜になられます" (Sonkeigo) untuk tindakan staf sendiri."

#### Turn 2 (`step-open-2`)
- **Guest (JA):** "予約の確認に何か必要ですか？"
  - *Arti (ID):* "Apakah ada yang diperlukan untuk memeriksa reservasi?"
- **A (`c1b-keigo` | CORRECT):** "恐れ入りますが、身分証明書をご提示いただけますか。"
  - *Arti (ID):* "Mohon izin, bolehkah Anda menunjukkan kartu identitas?"
- **B (`c1b-baito` | DISTRACTOR):** "確認のため、身分証の方をお見せいただけますか。"
  - *Arti (ID):* "Untuk pengecekan, boleh lihat bagian kartu identitasnya?"
  - *Feedback (JA/ID):* "【バイト敬語】身分証などの名詞に「〜の方」を付けるのは不適切です。「身分証明書をご提示いただけますでしょうか」を使いましょう。 | Menambahkan "〜の方 (no hou)" pada kata benda seperti "身分証の方" kurang tepat. Cukup katakan "身分証明書をご提示いただけますでしょうか"."
- **C (`c1b-sonkeigo-mix` | DISTRACTOR):** "ただいま私が身分証明書を拝見されます。"
  - *Arti (ID):* "Sekarang saya sendiri akan melihat (bentuk hormat untuk diri sendiri) kartu identitas Anda."
  - *Feedback (JA/ID):* "【尊敬語と謙譲語の混同】「拝見」は自分の動作をへりくだる謙譲語のため、尊敬の「〜されます」と結び付けることはできません。「拝見いたします」が正解です。 | "拝見 (haiken)" adalah Kenjougo yang tidak boleh digabung dengan pasif hormat "〜されます". Gunakan "拝見いたします"."

#### Turn 3 (`step-calc`)
- **Guest (JA):** "禁煙のシングルルームを1泊で予約していますが、本日のお会計はおいくらですか？"
  - *Arti (ID):* "Saya memesan kamar Single Non-Smoking untuk 1 malam. Berapa total tagihan saya hari ini?"
- **A (`c2-calc-keigo` | CORRECT):** "禁煙シングル1泊でございますね。料金は9,800円でございます。"
  - *Arti (ID):* "Single Non-Smoking 1 malam ya. Biaya menginap Anda ¥9,800."
- **B (`c2-calc-math` | DISTRACTOR):** "禁煙シングル1泊で、料金は14,800円でございます。"
  - *Arti (ID):* "Single Non-Smoking 1 malam, biayanya adalah ¥14,800."
  - *Feedback (JA/ID):* "【料金計算ミス】シングルルームは1泊9,800円です（14,800円はダブルルームの料金）。PMSの客室タイプと料金を必ず確認しましょう。 | Tarif kamar Single adalah ¥9,800/malam, sedangkan ¥14,800 adalah tarif kamar Double! Selalu periksa tipe kamar di PMS."
- **C (`c2-calc-baito` | DISTRACTOR):** "シングルの方、1泊9,800円になりますがよろしかったでしょうか。"
  - *Arti (ID):* "Bagian Single-nya menjadi ¥9,800 untuk 1 malam, apakah sudah oke tadi?"
  - *Feedback (JA/ID):* "【バイト敬語】料金案内で「〜の方」「〜になります」「よろしかったでしょうか」を使うと未熟な印象を与えます。「9,800円でございます」を使いましょう。 | Menggunakan "〜の方", "〜になります", dan "〜よろしかったでしょうか" saat menjelaskan tagihan terdengar tidak terlatih."

#### Turn 4 (`step-calc-2`)
- **Guest (JA):** "そのまま精算をお願いできますか？"
  - *Arti (ID):* "Bisakah kita lanjutkan ke pembayarannya?"
- **A (`c2b-keigo` | CORRECT):** "お支払い方法はいかがいたしましょうか。"
  - *Arti (ID):* "Bagaimana metode pembayaran yang Anda inginkan?"
- **B (`c2b-baito` | DISTRACTOR):** "お支払いはカードの方になさいますでしょうか。"
  - *Arti (ID):* "Apakah pembayarannya pakai bagian kartu?"
  - *Feedback (JA/ID):* "【バイト敬語】「カードの方」という表現や、お客様のご希望を伺わずに決めつける言い方は控えましょう。「お支払い方法はいかがいたしましょうか」が適切です。 | Hindari menambahkan "〜の方" pada "カード" dan menebak metode bayar tanpa menanyakan pilihan tamu."
- **C (`c2b-sop` | DISTRACTOR):** "現金のみでございます。先にお支払いいただけますか。"
  - *Arti (ID):* "Kami hanya menerima uang tunai. Bisa dibayar di muka sekarang?"
  - *Feedback (JA/ID):* "【会計SOP違反】当館ではクレジットカードと現金の両方をご利用いただけます。誤ってカード決済をお断りしてはいけません。 | Hotel menerima Kartu Kredit dan Tunai. Jangan menolak kartu kredit secara keliru."

#### Turn 5 (`step-2`)
- **Guest (JA):** "クレジットカードでお願いします。手続きをよろしくお願いいたします。"
  - *Arti (ID):* "Mohon proses dengan kartu kredit. Tolong bantuannya untuk prosedurnya."

#### Turn 6 (`step-3`)
- **Guest (JA):** "（領収書とルームキーのお渡しを待っている）"
  - *Arti (ID):* "Menunggu staf menyerahkan struk pembayaran dan kunci kamar..."
- **A (`c3-keigo` | CORRECT):** "領収書とルームキーをお渡しいたします。部屋番号はこちらです。"
  - *Arti (ID):* "Ini struk dan kunci kamar Anda. Nomor kamar tertera di sini."
- **B (`c3-sop-privacy` | DISTRACTOR):** "301号室のルームキーでございます。3階へどうぞ。"
  - *Arti (ID):* "Ini kunci kamar 301. Silakan ke lantai 3."
  - *Feedback (JA/ID):* "【防犯・プライバシーSOP違反】どれほど敬語が丁寧でも、ロビーで部屋番号を声に出して読み上げるのは防犯上の重大な違反です。カードキーケースの文字を指し示しましょう。 | Resepsionis hotel Jepang DILARANG menyebut nomor kamar dengan suara keras di lobi demi keamanan tamu. Tunjuk nomor di sampul kunci secara diam-diam."
- **C (`c3-sonkeigo-mix` | DISTRACTOR):** "領収書とルームキーをお預かりいたします。"
  - *Arti (ID):* "Saya titipkan/menerima struk dan kunci Anda (terbalik)."
  - *Feedback (JA/ID):* "【謙譲語の誤用】鍵をお渡しする場面で「お預かりいたします」と言うと意味が逆になります。正しくは「お渡しいたします」です。 | "お預かりいたします" berarti menerima dari tamu, padahal staf sedang menyerahkan ke tamu ("お渡しいたします")."

#### Turn 7 (`step-close-2`)
- **Guest (JA):** "エレベーターはどちらでしょうか？"
  - *Arti (ID):* "Di sebelah mana posisi liftnya?"
- **A (`c3b-keigo` | CORRECT):** "エレベーターは左手にございます。ごゆっくりお寛ぎくださいませ。"
  - *Arti (ID):* "Lift berada di sebelah kiri. Silakan beristirahat dengan nyaman."
- **B (`c3b-baito` | DISTRACTOR):** "エレベーターの方はあちらになります。ごゆっくりどうぞ。"
  - *Arti (ID):* "Bagian lift-nya menjadi di sebelah sana. Silakan santai."
  - *Feedback (JA/ID):* "【バイト敬語】場所のご案内で「〜の方」「〜になります」は使いません。「左手にございます」を使いましょう。 | "〜の方" dan "〜になります" kurang tepat untuk menunjukkan lokasi fasilitas. Gunakan "左手にごさいます"."
- **C (`c3b-sonkeigo-mix` | DISTRACTOR):** "エレベーターは左手に参りますので、ごゆっくりどうぞ。"
  - *Arti (ID):* "Liftnya datang (Kenjougo) ke sebelah kiri, silakan beristirahat."
  - *Feedback (JA/ID):* "【謙譲語の誤用】移動を表す「参ります」は固定された場所には使えません。施設の位置には「ございます」を使います。 | "参ります" berarti datang/pergi dan tidak digunakan untuk lokasi fasilitas tetap. Gunakan "ございます"."

### Template: `scn-anomaly-typo`

#### Turn 1 (`step-1`)
- **Guest (JA):** "すみません、{guest_name}です。禁煙のダブルルームを2泊で予約しました。"
  - *Arti (ID):* "Permisi, saya {guest_name}. Saya memesan kamar Double Non-Smoking untuk 2 malam."
- **A (`c1-keigo` | CORRECT):** "いらっしゃいませ、{guest_name}様。ただいまご予約をお調べいたします。"
  - *Arti (ID):* "Selamat datang, Bapak/Ibu {guest_name}. Saya akan segera memeriksa reservasi Anda."
- **B (`c1-baito` | DISTRACTOR):** "いらっしゃいませ。{guest_name}様の方、ご予約でお間違いないですか。"
  - *Arti (ID):* "Selamat datang. Untuk pihak Bapak/Ibu {guest_name}, reservasinya sudah benar ya?"
  - *Feedback (JA/ID):* "【バイト敬語】お名前に「〜の方」を付けるのは不適切です。「{guest_name}様」とお呼びしましょう。 | Hindari menambahkan "〜の方 (no hou)" pada nama tamu; cukup sebutkan "{guest_name}様"."
- **C (`c1-sonkeigo-mix` | DISTRACTOR):** "お客様が先ほど申しましたお名前で、ただいまお調べいたします。"
  - *Arti (ID):* "Saya akan mencari menggunakan nama yang tadi tamu katakan (bentuk merendah)."
  - *Feedback (JA/ID):* "【尊敬語と謙譲語の混同】「申しました」は自分側に使う謙譲語のため、お客様の動作には使えません。お客様には「おっしゃいました」を使います。 | "申しました" adalah Kenjougo yang hanya dipakai untuk diri sendiri/staf, bukan tamu. Gunakan "おっしゃいました"."

#### Turn 2 (`step-open-2`)
- **Guest (JA):** "本人確認の書類をお出ししましょうか？"
  - *Arti (ID):* "Apakah saya perlu menunjukkan dokumen identitas?"
- **A (`c1b-keigo` | CORRECT):** "恐れ入りますが、パスポートをご提示いただけますでしょうか。"
  - *Arti (ID):* "Mohon izin, bolehkah Anda menunjukkan paspor Anda?"
- **B (`c1b-baito` | DISTRACTOR):** "パスポートの方をお預かりしてもよろしかったでしょうか。"
  - *Arti (ID):* "Bolehkah saya meminjam bagian paspornya tadi?"
  - *Feedback (JA/ID):* "【バイト敬語】パスポートに「〜の方」を付けたり、現在の依頼に「よろしかったでしょうか」を使ったりするのは控えましょう。 | Hindari menambahkan "の方 (no hou)" pada benda ("パスポートの方") dan bentuk lampau "よろしかったでしょうか"."
- **C (`c1b-sonkeigo-mix` | DISTRACTOR):** "ただいま私がパスポートを拝見されますので、お渡しください。"
  - *Arti (ID):* "Sekarang saya sendiri akan melihat (bentuk hormat untuk diri sendiri) paspor Anda."
  - *Feedback (JA/ID):* "【尊敬語と謙譲語の混同】「拝見」に尊敬の「〜されます」を付けることはできません。「拝見いたします」を使いましょう。 | "拝見" adalah Kenjougo yang tidak boleh digabung dengan "〜されます". Gunakan "拝見いたします"."

#### Turn 3 (`step-2`)
- **Guest (JA):** "予約サイトで事前決済を済ませていますが、確認できましたか？"
  - *Arti (ID):* "Saya sudah membayar lunas lewat situs booking, apakah sudah terkonfirmasi?"

#### Turn 4 (`step-3`)
- **Guest (JA):** "（予約データ修正の説明を待っている）"
  - *Arti (ID):* "Menunggu staf menjelaskan perbaikan data reservasi..."
- **A (`c3-keigo` | CORRECT):** "お名前の綴りと重複予約を修正いたしました。"
  - *Arti (ID):* "Kami telah memperbaiki ejaan nama dan membatalkan reservasi ganda Anda."
- **B (`c3-baito` | DISTRACTOR):** "お待たせしてすみません。重複の方はキャンセルになりました。"
  - *Arti (ID):* "Maaf menunggu. Bagian duplikatnya sudah jadi batal."
  - *Feedback (JA/ID):* "【バイト敬語】「〜の方」や「すみません」はホテルのお詫びとしては不十分です。「申し訳ございません」「修正いたしました」を使いましょう。 | "〜の方" dan "すみません" kurang formal untuk tamu hotel; gunakan "申し訳ございません" dan "キャンセルいたしました"."
- **C (`c3-sop-error` | DISTRACTOR):** "予約サイトのミスでございます。サイトへ直接お問い合わせください。"
  - *Arti (ID):* "Itu kesalahan situs booking. Silakan hubungi situs tersebut langsung."
  - *Feedback (JA/ID):* "【おもてなしSOP違反】予約サイトのせいにして目の前のお客様への対応を断るのは、フロント業務として不適切です。誠実にシステム修正を行いましょう。 | Menyalahkan pihak OTA dan menolak membantu tamu yang berada di front desk melanggar prinsip Omotenashi."

#### Turn 5 (`step-close-2`)
- **Guest (JA):** "二重請求の心配はありませんか？"
  - *Arti (ID):* "Apakah tidak ada risiko tertagih dua kali?"
- **A (`c3b-keigo` | CORRECT):** "二重請求はございません。パスポートとルームキーをお渡しいたします。"
  - *Arti (ID):* "Tidak ada penagihan ganda. Berikut paspor dan kunci kamar Anda."
- **B (`c3b-baito` | DISTRACTOR):** "請求の方は二重になりません。こちらパスポートと鍵です。"
  - *Arti (ID):* "Bagian tagihannya tidak menjadi ganda. Ini paspor dan kuncinya."
  - *Feedback (JA/ID):* "【バイト敬語】「請求の方」「二重になりません」はカジュアルすぎます。「二重請求はございません」と明確にお伝えしましょう。 | "請求の方" dan "二重になりません" terkesan kasual; gunakan "二重請求はございません"."
- **C (`c3b-sonkeigo-mix` | DISTRACTOR):** "二重請求はございません。パスポートをお預かりいたします。"
  - *Arti (ID):* "Tidak ada penagihan ganda. Saya terima/pinjam paspor Anda (arah terbalik)."
  - *Feedback (JA/ID):* "【謙譲語の方向ミス】パスポートをお返しする場面では「お渡しいたします」を使い、「お預かりいたします」とは言いません。 | Saat mengembalikan paspor kepada tamu gunakan "お返しいたします" atau "お渡しいたします", bukan "お預かりいたします"."

## Shift 2

### Template: `scn-walkin-highfloor`

#### Turn 1 (`step-1`)
- **Guest (JA):** "あの、予約をしていないのですが、今夜から2泊で高層階の禁煙シングルは空いていますか？"
  - *Arti (ID):* "Maaf, saya belum memesan. Apakah ada kamar Single Non-Smoking lantai tinggi untuk 2 malam mulai malam ini?"
- **A (`c1-keigo` | CORRECT):** "かしこまりました。ただいま高層階の空室状況を確認いたします。"
  - *Arti (ID):* "Baik, dimengerti. Saya akan segera memeriksa ketersediaan kamar lantai tinggi."
- **B (`c1-baito` | DISTRACTOR):** "はい、大丈夫です。高層階の方をお探しいたしますね。"
  - *Arti (ID):* "Ya, tidak masalah. Saya carikan bagian lantai tingginya ya."
  - *Feedback (JA/ID):* "【バイト敬語】承諾時に「大丈夫です」を使うのは避け、「かしこまりました」を用いましょう。「〜の方」も不自然です。 | "大丈夫です" dan "〜の方 (no hou)" tidak disarankan untuk respons formal. Gunakan "かしこまりました"."
- **C (`c1-sop-error` | DISTRACTOR):** "先に19,600円を頂戴できますか。部屋は後で確認します。"
  - *Arti (ID):* "Bisa bayar ¥19,600 dulu? Kamarnya saya cek nanti."
  - *Feedback (JA/ID):* "【ウォークインSOP違反】空室確認・新規予約登録・本人確認を済ませる前に宿泊代金を請求してはいけません。 | Jangan menagih pembayaran sebelum memeriksa ketersediaan kamar di PMS, membuat data Walk-in, dan memverifikasi identitas tamu!"

#### Turn 2 (`step-open-2`)
- **Guest (JA):** "本人確認の書類をお出ししましょうか？"
  - *Arti (ID):* "Perlu saya tunjukkan kartu identitas saya?"
- **A (`c1b-keigo` | CORRECT):** "新規登録のため、ご本人確認書類をお預かりできますでしょうか。"
  - *Arti (ID):* "Untuk pendaftaran baru, bolehkah saya meminjam kartu identitas Anda?"
- **B (`c1b-baito` | DISTRACTOR):** "登録するので、免許証の方をお見せいただけますか。"
  - *Arti (ID):* "Karena mau didaftarkan, boleh lihat bagian SIM-nya?"
  - *Feedback (JA/ID):* "【バイト敬語】「免許証の方」のように書類へ「〜の方」を付けるのは避けましょう。 | Hindari menambahkan "〜の方" pada benda ("免許証の方"). Gunakan "お預かりできますでしょうか"."
- **C (`c1b-sonkeigo-mix` | DISTRACTOR):** "新規登録のため、私が免許証を拝見されます。"
  - *Arti (ID):* "Untuk pendaftaran, saya sendiri akan melihat (bentuk hormat) SIM Anda."
  - *Feedback (JA/ID):* "【尊敬語と謙譲語の混同】「拝見」に「〜されます」は付けられません。「拝見いたします」が正解です。 | "拝見" tidak bisa digabung dengan "〜されます". Gunakan "拝見いたします"."

#### Turn 3 (`step-calc`)
- **Guest (JA):** "高層階の禁煙シングルは空いていますか？2泊の料金はおいくらでしょうか。"
  - *Arti (ID):* "Apakah kamar Single Non-Smoking lantai tinggi tersedia? Berapa total biaya untuk 2 malam?"
- **A (`c2-calc-keigo` | CORRECT):** "高層階の禁煙シングルは2泊で合計19,600円でございます。"
  - *Arti (ID):* "High-floor Non-Smoking Single tersedia, total 2 malam ¥19,600."
- **B (`c2-calc-math` | DISTRACTOR):** "1泊9,800円ですので、2泊で合計18,600円でございます。"
  - *Arti (ID):* "Tarif per malam ¥9,800, jadi total 2 malam ¥18,600."
  - *Feedback (JA/ID):* "【料金計算ミス】シングル1泊9,800円 × 2泊 ＝ 19,600円です（18,600円ではありません）。お案内の前に必ず検算しましょう。 | 2 malam × ¥9,800 = ¥19,600, bukan ¥18,600! Pastikan hitungan akurat sebelum mengonfirmasi ke tamu."
- **C (`c2-calc-baito` | DISTRACTOR):** "高層階の方、2泊で19,600円になりますがよろしいですか。"
  - *Arti (ID):* "Bagian lantai tingginya jadi ¥19,600 untuk 2 malam, oke ya?"
  - *Feedback (JA/ID):* "【バイト敬語】料金案内に「〜の方」「〜になります」を使うのは不適切です。「19,600円でございます」を使いましょう。 | "〜の方" dan "〜になります" tidak cocok untuk penawaran harga di hotel resmi."

#### Turn 4 (`step-calc-2`)
- **Guest (JA):** "この金額で手続きをお願いできますか？"
  - *Arti (ID):* "Bisakah saya lanjutkan dengan tarif tersebut?"
- **A (`c2b-keigo` | CORRECT):** "お支払い方法はいかがいたしましょうか。"
  - *Arti (ID):* "Bagaimana metode pembayaran yang Anda inginkan?"
- **B (`c2b-baito` | DISTRACTOR):** "お支払いは現金の方でよろしかったでしょうか。"
  - *Arti (ID):* "Apakah bayarnya pakai bagian uang tunai tadi?"
  - *Feedback (JA/ID):* "【バイト敬語】「現金の方」「よろしかったでしょうか」は不適切です。「お支払い方法はいかがいたしましょうか」を使いましょう。 | "現金の方" dan "よろしかったでしょうか" tidak profesional."
- **C (`c2b-sop` | DISTRACTOR):** "当館はカード決済のみとなっております。"
  - *Arti (ID):* "Hotel kami hanya menerima pembayaran kartu saja."
  - *Feedback (JA/ID):* "【会計SOP違反】当館では現金とカードの両方を受け付けております。現金払いを誤って断ってはいけません。 | Hotel menerima pembayaran Tunai maupun Kartu. Jangan menolak pembayaran tunai tamu."

#### Turn 5 (`step-2`)
- **Guest (JA):** "では、こちらの現金20,000円でお願いします。お釣りをいただけますか？"
  - *Arti (ID):* "Kalau begitu, ini uang tunai ¥20,000. Mohon diproses dan kembaliannya ya."

#### Turn 6 (`step-3`)
- **Guest (JA):** "（お釣りと領収書・ルームキーのお渡しを待っている）"
  - *Arti (ID):* "Menunggu staf menyerahkan uang kembalian, struk pembayaran, dan kunci kamar..."
- **A (`c3-keigo` | CORRECT):** "400円のお釣りと領収書、ルームキーをお渡しいたします。"
  - *Arti (ID):* "Berikut kembalian ¥400, struk, dan kunci kamar Anda."
- **B (`c3-baito` | DISTRACTOR):** "2万円からお預かりします。400円のお釣りになります。"
  - *Arti (ID):* "Saya terima dari ¥20,000. Ini menjadi kembalian ¥400."
  - *Feedback (JA/ID):* "【バイト敬語】「〜からお預かりします」「〜になります」はコンビニ等のレジ言葉です。「2万円をお預かりいたします」「お渡しいたします」を使いましょう。 | "〜からお預かりします" dan "〜になります" adalah Baito Keigo kasir minimarket. Gunakan "2万円をお預かりいたします" dan "お渡しいたします"."
- **C (`c3-sonkeigo-mix` | DISTRACTOR):** "400円のお釣りと領収書をお受け取りいたします。"
  - *Arti (ID):* "Saya menerima kembalian ¥400 dan struk (tertukar arah pemberi/penerima)."
  - *Feedback (JA/ID):* "【謙譲語の方向ミス】お釣りと鍵をお客様へ差し出す場面で「お受け取りいたします」と言うと意味が逆になります。「お渡しいたします」を使いましょう。 | "お受け取りいたします" berarti Anda yang menerima dari tamu, padahal Anda menyerahkan ke tamu ("お渡しいたします")."

### Template: `scn-forgot-id`

#### Turn 1 (`step-1`)
- **Guest (JA):** "あのう、{guest_name}と申します。予約しているのですが、うっかり身分証明書を家に忘れてしまいまして…。"
  - *Arti (ID):* "Permisi, nama saya {guest_name}. Saya sudah punya reservasi, tapi saya lupa membawa kartu identitas dari rumah..."
- **A (`c1-keigo` | CORRECT):** "{guest_name}様、ご足労ありがとうございます。記録の上、代替確認をいたします。"
  - *Arti (ID):* "Bapak/Ibu {guest_name}, terima kasih sudah datang. Setelah mencatat di sistem, saya akan lakukan verifikasi alternatif."
- **B (`c1-sonkeigo-mix` | DISTRACTOR):** "{guest_name}様、恐縮ですが私が代替確認をなさいます。"
  - *Arti (ID):* "Bapak/Ibu {guest_name}, mohon maaf, saya sendiri melakukan (bentuk Sonkeigo) verifikasi alternatif."
  - *Feedback (JA/ID):* "【尊敬語と謙譲語の混同】自分（「私が」）の動作に尊敬語「なさいます」は使えません。「確認いたします」を使いましょう。 | "なさいます" hanya untuk tamu, bukan staf ("私が"). Gunakan "確認いたします"."
- **C (`c1-sop-error` | DISTRACTOR):** "国内のお客様ですので確認は不要です。鍵をお渡しします。"
  - *Arti (ID):* "Karena tamu domestik, tidak perlu verifikasi. Ini kunci Anda."
  - *Feedback (JA/ID):* "【防犯SOP違反】国内のお客様であっても、身分証をお忘れの場合は連絡先等の代替確認とPMSへの「身分証なし」記録が必須です。 | Meski tamu domestik Jepang, saat tamu lupa ID wajib mencatat ketiadaan ID di PMS (NO_ID) dan memverifikasi telepon serta alamat."

#### Turn 2 (`step-open-2`)
- **Guest (JA):** "確認のために何をお伝えすればよいでしょうか？"
  - *Arti (ID):* "Apa yang perlu saya sebutkan untuk verifikasi alternatif?"
- **A (`c1b-keigo` | CORRECT):** "恐れ入りますが、お電話番号とご住所をお伺いできますか。"
  - *Arti (ID):* "Mohon maaf, bolehkah saya menanyakan nomor telepon dan alamat Anda?"
- **B (`c1b-sonkeigo-mix` | DISTRACTOR):** "お電話番号を私がご記入なさいますのでお知らせください。"
  - *Arti (ID):* "Saya sendiri akan menuliskan (memakai Sonkeigo untuk diri sendiri) telepon Anda."
  - *Feedback (JA/ID):* "【尊敬語と謙譲語の混同】自分の記入動作に尊敬語「ご記入なさいます」は使えません。「記録いたします」「お伺いいたします」を使いましょう。 | "ご記入なさいます" tidak boleh dipakai untuk diri sendiri ("私が"). Gunakan "記録いたします" atau "お伺いいたします"."
- **C (`c1b-baito` | DISTRACTOR):** "お電話番号とご住所の方をお聞きしてもよろしかったですか。"
  - *Arti (ID):* "Bolehkah saya tanya bagian nomor telepon dan alamatnya tadi?"
  - *Feedback (JA/ID):* "【バイト敬語】「〜の方」と過去形「よろしかったですか」は不適切です。「お伺いできますか」を使いましょう。 | "〜の方" dan bentuk lampau "よろしかったですか" kurang formal. Gunakan "お伺いできますか"."

#### Turn 3 (`step-2`)
- **Guest (JA):** "予約の支払いは事前に済んでいます。静かなお部屋をお願いいたします。"
  - *Arti (ID):* "Pembayarannya sudah lunas di muka. Mohon carikan kamar yang tenang ya."

#### Turn 4 (`step-3`)
- **Guest (JA):** "（確認の完了と静かな部屋の案内を待っている）"
  - *Arti (ID):* "Menunggu staf menyelesaikan verifikasi alternatif dan menyiapkan kamar tenang..."
- **A (`c3-keigo` | CORRECT):** "ご本人確認が完了いたしました。静かなお部屋をご用意いたしました。"
  - *Arti (ID):* "Verifikasi identitas selesai. Kami telah menyiapkan kamar yang tenang."
- **B (`c3-baito` | DISTRACTOR):** "確認の方は大丈夫です。静かなお部屋の方になります。"
  - *Arti (ID):* "Bagian konfirmasinya aman kok. Ini menjadi kamar yang tenang."
  - *Feedback (JA/ID):* "【バイト敬語】「〜の方」の連発と「〜になります」は不自然です。「ご用意いたしました」を用いましょう。 | "〜の方" berkali-kali dan "〜になります" kurang baku. Gunakan "ご用意いたしました"."
- **C (`c3-sonkeigo-mix` | DISTRACTOR):** "私が静かなお部屋をご案内されますので、お休みください。"
  - *Arti (ID):* "Saya sendiri akan membimbing (bentuk hormat) ke kamar tenang, silakan istirahat."
  - *Feedback (JA/ID):* "【尊敬語と謙譲語の混同】スタッフ自身の動作に受け身・尊敬の「ご案内されます」は使えません。「ご案内いたします」を使いましょう。 | "ご案内されます" adalah bentuk hormat untuk tindakan orang lain, bukan staf sendiri. Gunakan "ご案内いたします"."

#### Turn 5 (`step-close-2`)
- **Guest (JA):** "ルームキーをお受け取りしてもよろしいですか？"
  - *Arti (ID):* "Boleh saya terima kunci kamarnya sekarang?"
- **A (`c3b-keigo` | CORRECT):** "ルームキーをお渡しいたします。どうぞごゆっくりお休みくださいませ。"
  - *Arti (ID):* "Ini kunci kamar Anda. Silakan beristirahat dengan nyaman."
- **B (`c3b-baito` | DISTRACTOR):** "こちらカギの方になります。ごゆっくりどうぞ。"
  - *Arti (ID):* "Ini menjadi bagian kuncinya. Silakan santai."
  - *Feedback (JA/ID):* "【バイト敬語】「カギの方になります」は不自然です。「ルームキーをお渡しいたします」を使いましょう。 | "カギの方になります" terlalu kasual; gunakan "ルームキーをお渡しいたします"."
- **C (`c3b-sonkeigo-mix` | DISTRACTOR):** "お部屋のキーをお預かりいたします。お休みくださいませ。"
  - *Arti (ID):* "Saya menerima kunci kamar Anda (arah terbalik). Silakan istirahat."
  - *Feedback (JA/ID):* "【謙譲語の方向ミス】鍵をお渡しする際は「お渡しいたします」を使い、「お預かりいたします」とは言いません。 | Menyerahkan kunci ke tamu harus memakai "お渡しいたします", bukan "お預かりいたします"."

## Shift 3

### Template: `scn-complaint-ac`

#### Turn 1 (`step-1`)
- **Guest (JA):** "ちょっとすみません！401号室の{guest_name}ですが、部屋のエアコンが全然効かなくて暑いんです。別の禁煙シングルに替えてもらえますか？"
  - *Arti (ID):* "Permisi! Saya {guest_name} dari kamar 401. AC di kamar sama sekali tidak berfungsi dan panas sekali. Bisakah saya pindah ke kamar Single Non-Smoking lain?"
- **A (`c1-keigo` | CORRECT):** "大変申し訳ございません、{guest_name}様。ご不便をおかけいたしました。"
  - *Arti (ID):* "Kami mohon maaf sebesar-besarnya, Bapak/Ibu {guest_name}, atas ketidaknyamanan ini."
- **B (`c1-sonkeigo-mix` | DISTRACTOR):** "大変申し訳ございません。私がお部屋をお決めになります。"
  - *Arti (ID):* "Mohon maaf sebesar-besarnya. Saya sendiri akan menentukan (bentuk Sonkeigo) kamar Anda."
  - *Feedback (JA/ID):* "【尊敬語と謙譲語の混同】「お決めになる」はお客様側の動作です。スタッフが手配する場合は「ご用意いたします」を使いましょう。 | "お決めになる" adalah Sonkeigo yang hanya boleh untuk keputusan tamu, bukan tindakan staf ("私が"). Gunakan "ご用意いたします"."
- **C (`c1-sop-skip-apology` | DISTRACTOR):** "かしこまりました。別の禁煙シングルをご案内いたします。"
  - *Arti (ID):* "Baik, dimengerti. Saya arahkan ke kamar Single Non-Smoking lain."
  - *Feedback (JA/ID):* "【クレーム対応SOP違反】敬語が正しくても、最初にお詫びの言葉を述べずに手続きへ入ると、ご立腹のお客様に冷淡な印象を与えます。 | Meskipun bahasanya sopan, langsung memproses tanpa meminta maaf terlebih dahulu membuat tamu yang marah merasa diabaikan!"

#### Turn 2 (`step-open-2`)
- **Guest (JA):** "別の禁煙シングルへすぐ移動できますか？"
  - *Arti (ID):* "Bisakah saya segera pindah ke Single Non-Smoking lain?"
- **A (`c1b-keigo` | CORRECT):** "すぐにご同等の禁煙シングルへご移動の手配をいたします。"
  - *Arti (ID):* "Saya akan segera mengatur perpindahan ke kamar Single Non-Smoking yang setara."
- **B (`c1b-baito` | DISTRACTOR):** "別の禁煙の方へお部屋を替えますので、少々お待ちください。"
  - *Arti (ID):* "Saya ganti ke bagian Non-Smoking lain ya, tunggu sebentar."
  - *Feedback (JA/ID):* "【バイト敬語】「禁煙の方」「部屋を替えます」はクレーム対応では軽すぎます。「ご移動の手配をいたします」を使いましょう。 | "禁煙の方" dan "部屋を替えます" terdengar kurang sopan saat menangani komplain; gunakan "ご移動の手配をいたします"."
- **C (`c1b-sop-error` | DISTRACTOR):** "それでは喫煙シングルのお部屋へご移動をお願いできますか。"
  - *Arti (ID):* "Kalau begitu bersediakah Anda pindah ke kamar Single Smoking?"
  - *Feedback (JA/ID):* "【客室要望SOP違反】禁煙ルームでご予約のお客様を無断で喫煙ルームへ移動してはいけません。同等の禁煙シングルをご用意しましょう。 | Jangan memindahkan tamu Non-Smoking ke kamar Smoking tanpa persetujuan. Carikan kamar setara (Single Non-Smoking)."

#### Turn 3 (`step-2`)
- **Guest (JA):** "新しい部屋の準備と、401号室の点検手配をお願いしますね。"
  - *Arti (ID):* "Tolong siapkan kamar baru dan atur pengecekan perbaikan untuk kamar 401 ya."

#### Turn 4 (`step-3`)
- **Guest (JA):** "（新しいルームキーのお渡しを待っている）"
  - *Arti (ID):* "Menunggu staf menyerahkan kunci kamar baru dan permohonan maaf..."
- **A (`c3-keigo` | CORRECT):** "改めまして誠に申し訳ございません。新しいお部屋のキーです。"
  - *Arti (ID):* "Sekali lagi kami sungguh memohon maaf. Ini kunci kamar baru Anda."
- **B (`c3-baito` | DISTRACTOR):** "ご迷惑をおかけしました。新しいお部屋のキーになります。"
  - *Arti (ID):* "Maaf merepotkan. Ini menjadi kunci kamar baru."
  - *Feedback (JA/ID):* "【バイト敬語】「キーになります」といった表現と謝罪不足は、クレーム解決後の対応として不適切です。 | "キーになります" dan kalimat singkat tanpa "誠に申し訳ございません" kurang tepat setelah komplain."
- **C (`c3-sonkeigo-mix` | DISTRACTOR):** "このたびは申し訳ございません。新しいキーをお預かりします。"
  - *Arti (ID):* "Mohon maaf kali ini. Saya menerima kunci baru Anda (arah terbalik)."
  - *Feedback (JA/ID):* "【謙譲語の方向ミス】新しい鍵をお渡しする場面で「お預かりします」と言うと意味が逆になります。「お渡しいたします」を使いましょう。 | Saat menyerahkan kunci baru ke tamu gunakan "お渡しいたします", bukan "お預かりします"."

#### Turn 5 (`step-close-2`)
- **Guest (JA):** "401号室のエアコンはしっかり直しておいてくださいね。"
  - *Arti (ID):* "Tolong pastikan AC kamar 401 diperbaiki dengan baik ya."
- **A (`c3b-keigo` | CORRECT):** "401号室は早急に点検いたします。どうぞごゆっくりお寛ぎください。"
  - *Arti (ID):* "Kamar 401 akan segera kami periksa. Silakan beristirahat dengan nyaman."
- **B (`c3b-baito` | DISTRACTOR):** "401の方は点検しますので、エアコンの方は大丈夫です。"
  - *Arti (ID):* "Bagian 401 akan dicek, jadi bagian AC-nya aman kok."
  - *Feedback (JA/ID):* "【バイト敬語】「〜の方」「大丈夫です」といった軽い表現は、クレーム後のクロージングとして不適切です。 | "〜の方" dan "大丈夫です" melemahkan keseriusan layanan penutup komplain."
- **C (`c3b-sonkeigo-mix` | DISTRACTOR):** "私が401号室を点検なさいますので、ご安心ください。"
  - *Arti (ID):* "Saya sendiri akan memeriksa (bentuk Sonkeigo) kamar 401, silakan tenang."
  - *Feedback (JA/ID):* "【尊敬語と謙譲語の混同】ホテル側の点検作業に尊敬語「点検なさいます」は使えません。「点検いたします」が正解です。 | "点検なさいます" tidak boleh dipakai untuk tindakan staf ("私が"). Gunakan "点検いたします"."

### Template: `scn-checkout-extras`

#### Turn 1 (`step-1`)
- **Guest (JA):** "おはようございます。404号室の{guest_name}です。チェックアウトをお願いします。"
  - *Arti (ID):* "Selamat pagi. Saya {guest_name} dari kamar 404. Saya ingin check-out."
- **A (`c1-keigo` | CORRECT):** "おはようございます、{guest_name}様。ご滞在はいかがでしたでしょうか。"
  - *Arti (ID):* "Selamat pagi, Bapak/Ibu {guest_name}. Bagaimana masa menginap Anda?"
- **B (`c1-baito` | DISTRACTOR):** "おはようございます。チェックアウトの方でよろしかったでしょうか。"
  - *Arti (ID):* "Selamat pagi. Untuk bagian check-out-nya sudah benar tadi?"
  - *Feedback (JA/ID):* "【バイト敬語】「〜の方」「よろしかったでしょうか」は不適切です。丁寧にご挨拶とご滞在の感想を伺いましょう。 | Menggunakan "〜の方" dan bentuk lampau "よろしかったでしょうか" adalah ciri Baito Keigo."
- **C (`c1-sop-prepaid` | DISTRACTOR):** "宿泊料金は事前決済済みですので、このままお帰りいただけます。"
  - *Arti (ID):* "Biaya menginap sudah lunas di muka, Anda bisa langsung pulang sekarang."
  - *Feedback (JA/ID):* "【会計SOP違反】宿泊費が事前決済済であっても、朝食とミニバー（計2,100円）の未精算残高があります！必ず追加利用の有無を確認しましょう。 | Meski tarif kamar pre-paid, tamu memiliki tagihan tambahan (Sarapan & Minibar ¥2,100) di PMS! Wajib periksa POS sebelum melepas tamu."

#### Turn 2 (`step-open-2`)
- **Guest (JA):** "ルームキーをお返しすればよろしいですか？"
  - *Arti (ID):* "Apakah saya kembalikan kunci kamarnya sekarang?"
- **A (`c1b-keigo` | CORRECT):** "追加のご利用分を確認いたしますので、ルームキーをお預かりいたします。"
  - *Arti (ID):* "Saya periksa tagihan tambahannya, mohon izin menerima kunci kamarnya."
- **B (`c1b-baito` | DISTRACTOR):** "ルームキーの方をお預かりしてもよろしかったでしょうか。"
  - *Arti (ID):* "Bolehkah saya menerima bagian kunci kamarnya tadi?"
  - *Feedback (JA/ID):* "【バイト敬語】「ルームキーの方」「よろしかったでしょうか」は不適切です。「ルームキーをお預かりいたします」を使いましょう。 | "ルームキーの方" dan "よろしかったでしょうか" tidak profesional. Gunakan "ルームキーをお預かりいたします"."
- **C (`c1b-sonkeigo-mix` | DISTRACTOR):** "ただいま私がルームキーをお預かりになられます。"
  - *Arti (ID):* "Sekarang saya sendiri menerima (dengan Sonkeigo) kunci kamar Anda."
  - *Feedback (JA/ID):* "【尊敬語と謙譲語の混同】「お預かり」は謙譲語のため「〜になられます」と結合できません。「お預かりいたします」が正解です。 | "お預かり" tidak boleh digabung dengan "〜になられます" untuk diri sendiri. Gunakan "お預かりいたします"."

#### Turn 3 (`step-calc`)
- **Guest (JA):** "追加のご利用分は合計でおいくらになりますか？"
  - *Arti (ID):* "Jadi berapa total rincian biaya tambahannya?"
- **A (`c2-calc-keigo` | CORRECT):** "ご朝食1,500円とミニバー600円で合計2,100円でございます。"
  - *Arti (ID):* "Sarapan ¥1,500 dan minibar ¥600, total tagihan ¥2,100."
- **B (`c2-calc-math` | DISTRACTOR):** "ご朝食1,500円とミニバー600円で合計2,500円でございます。"
  - *Arti (ID):* "Sarapan ¥1,500 dan minibar ¥600, jadi totalnya ¥2,500."
  - *Feedback (JA/ID):* "【料金計算ミス】ご朝食1,500円 ＋ ミニバー600円 ＝ 2,100円です（2,500円ではありません）。明細の合算を正確に行いましょう。 | ¥1,500 + ¥600 = ¥2,100, bukan ¥2,500! Selalu jumlahkan rincian dengan teliti sebelum menyampaikannya ke tamu."
- **C (`c2-calc-baito` | DISTRACTOR):** "朝食とミニバーの方、合計で2,100円になります。"
  - *Arti (ID):* "Bagian sarapan dan minibar-nya menjadi total ¥2,100."
  - *Feedback (JA/ID):* "【バイト敬語】会計金額を伝える場面で「〜の方」「〜になります」を使うのは不適切です。「2,100円でございます」を使いましょう。 | "〜の方" dan "〜になります" tidak profesional saat menyebutkan total kasir."

#### Turn 4 (`step-calc-2`)
- **Guest (JA):** "お部屋代も一緒に支払う必要はありますか？"
  - *Arti (ID):* "Apakah saya perlu membayar biaya kamar lagi bersamaan?"
- **A (`c2b-keigo` | CORRECT):** "お部屋代は事前決済済みです。お支払い方法はいかがいたしましょうか。"
  - *Arti (ID):* "Biaya kamar sudah lunas di muka. Bagaimana metode pembayaran Anda?"
- **B (`c2b-baito` | DISTRACTOR):** "お部屋代は済んでいます。お支払いの方はどうなさいますか。"
  - *Arti (ID):* "Biaya kamar sudah beres. Bagian bayarnya mau bagaimana?"
  - *Feedback (JA/ID):* "【バイト敬語】「お支払いの方」ではなく「お支払い方法はいかがいたしましょうか」を使いましょう。 | Hindari "お支払いの方" dan ungkapan kasual; gunakan "お支払い方法はいかがいたしましょうか"."
- **C (`c2b-sop` | DISTRACTOR):** "お部屋代と合わせて改めてご精算をお願いいたします。"
  - *Arti (ID):* "Mohon bayar ulang biaya kamar sekaligus sekarang."
  - *Feedback (JA/ID):* "【会計SOP違反】事前決済済のお部屋代を二重請求してはいけません。追加利用分の2,100円のみをご精算します。 | Jangan menagih ulang kamar yang sudah Pre-paid. Hanya tagih biaya tambahan ¥2,100."

#### Turn 5 (`step-2`)
- **Guest (JA):** "現金5,000円をお渡しします。お釣りと領収書をお願いします。"
  - *Arti (ID):* "Ini uang tunai ¥5,000. Mohon kembalian dan struknya ya."

#### Turn 6 (`step-3`)
- **Guest (JA):** "（お釣りと領収書のお渡しを待っている）"
  - *Arti (ID):* "Menunggu staf menyerahkan uang kembalian dan struk check-out..."
- **A (`c3-keigo` | CORRECT):** "お釣りの2,900円と領収書をお渡しいたします。"
  - *Arti (ID):* "Berikut saya serahkan kembalian ¥2,900 dan struk Anda."
- **B (`c3-baito` | DISTRACTOR):** "2,900円のお釣りとレシートの方になります。"
  - *Arti (ID):* "Ini menjadi kembalian ¥2,900 dan bagian struknya."
  - *Feedback (JA/ID):* "【バイト敬語】「〜の方になります」はレジ言葉です。「お渡しいたします」を使いましょう。 | "〜の方になります" kurang tepat di hotel. Gunakan "お渡しいたします"."
- **C (`c3-sonkeigo-mix` | DISTRACTOR):** "2,900円のお釣りと領収書をお預かりいたします。"
  - *Arti (ID):* "Saya menerima kembalian ¥2,900 dan struk (arah terbalik)."
  - *Feedback (JA/ID):* "【謙譲語の方向ミス】お釣りと領収書をお渡しする場面で「お預かりいたします」と言うと意味が逆になります。 | Menyerahkan uang kembalian harus menggunakan "お渡しいたします", bukan "お預かりいたします"."

#### Turn 7 (`step-close-2`)
- **Guest (JA):** "これでチェックアウト完了ですね。それでは失礼します。"
  - *Arti (ID):* "Check-out sudah selesai ya. Kalau begitu saya permisi."
- **A (`c3b-keigo` | CORRECT):** "お気をつけていってらっしゃいませ。またのお越しをお待ちしております。"
  - *Arti (ID):* "Hati-hati di jalan. Kami menantikan kedatangan Anda kembali."
- **B (`c3b-baito` | DISTRACTOR):** "ありがとうございました。またのご来店をお待ちしております。"
  - *Arti (ID):* "Terima kasih. Kami menantikan kunjungan toko Anda berikutnya."
  - *Feedback (JA/ID):* "【接客用語の誤り】小売店向けの「ご来店」はホテルでは使いません。「いってらっしゃいませ」「またのお越しをお待ちしております」が正解です。 | "ご来店 (goraiten)" dipakai untuk toko/restoran, bukan hotel! Gunakan "またのお越しをお待ち申し上げております"."
- **C (`c3b-sonkeigo-mix` | DISTRACTOR):** "私どもがまたお越しになるのをお待ちなさいます。"
  - *Arti (ID):* "Kami sendiri menunggu (memakai Sonkeigo untuk pihak hotel) kedatangan Anda."
  - *Feedback (JA/ID):* "【尊敬語と謙譲語の混同】自分たち（「私ども」）にお待ちなさいますは誤用です。「お待ち申し上げております」を使いましょう。 | "お待ちなさいます" tidak boleh dipakai untuk subjek staf/hotel ("私ども"). Gunakan "お待ち申し上げております"."

### Template: `scn-noise-complaint`

#### Turn 1 (`step-1`)
- **Guest (JA):** "すみません、302号室ですが、エレベーターの音がうるさくて眠れません。静かな喫煙シングルに替われますか？"
  - *Arti (ID):* "Permisi, saya dari kamar 302. Suara lift sangat berisik sampai tidak bisa tidur. Bisakah pindah ke Single Smoking yang tenang?"
- **A (`c1-keigo` | CORRECT):** "夜分に大変申し訳ございません。ご迷惑をおかけいたしました。"
  - *Arti (ID):* "Mohon maaf sebesar-besarnya atas gangguan larut malam ini."
- **B (`c1-sonkeigo-mix` | DISTRACTOR):** "申し訳ございません。大変な音を拝聴なさったのですね。"
  - *Arti (ID):* "Mohon maaf. Anda telah mendengar (memakai Kenjougo 拝聴 untuk tamu) suara bising ya."
  - *Feedback (JA/ID):* "【謙譲語と尊敬語の混同】「拝聴」は自分側の謙譲語でありお客様には使えません。「ご迷惑をおかけし申し訳ございません」を使いましょう。 | "拝聴 (haichou)" adalah Kenjougo yang tidak boleh dipakai untuk tamu. Gunakan "ご迷惑をおかけし申し訳ございません"."
- **C (`c1-sop-preference` | DISTRACTOR):** "申し訳ございません。静かな禁煙シングルをご案内いたします。"
  - *Arti (ID):* "Mohon maaf. Saya arahkan ke kamar Single Non-Smoking yang tenang."
  - *Feedback (JA/ID):* "【客室要望SOP違反】お客様のご希望は「喫煙」シングルです！無断で禁煙ルームへ変更してはいけません。 | Tamu memesan kamar Merokok (喫煙), bukan Non-Smoking (禁煙)! Jangan diam-diam mengubah preferensi rokok tamu."

#### Turn 2 (`step-open-2`)
- **Guest (JA):** "静かな喫煙シングルにすぐ移動できますか？"
  - *Arti (ID):* "Bisakah saya segera pindah ke kamar Single Smoking yang tenang?"
- **A (`c1b-keigo` | CORRECT):** "すぐに静かな喫煙シングルのお部屋へ変更の手配をいたします。"
  - *Arti (ID):* "Saya akan segera mengatur perpindahan ke kamar Single Smoking yang tenang."
- **B (`c1b-baito` | DISTRACTOR):** "喫煙シングルの方へご移動になるので、少々お待ちください。"
  - *Arti (ID):* "Karena jadi pindah ke bagian Smoking Single, tunggu sebentar ya."
  - *Feedback (JA/ID):* "【バイト敬語】「喫煙シングルの方」「ご移動になる」は不自然です。「変更の手配をいたします」を使いましょう。 | "喫煙シングルの方" dan "ご移動になる" kurang tepat; gunakan "変更の手配をいたします"."
- **C (`c1b-sop-error` | DISTRACTOR):** "今夜はお部屋の変更ができかねますので、ご了承ください。"
  - *Arti (ID):* "Malam ini kami tidak bisa memindah kamar, harap maklum."
  - *Feedback (JA/ID):* "【クレーム対応SOP違反】PMSには静かな喫煙シングル（202号室）に空室があります。客室状況を確認せずお断りしてはいけません。 | Kamar Single Smoking tenang (202) masih tersedia di PMS! Selalu cek Room Rack sebelum menolak permintaan tamu."

#### Turn 3 (`step-2`)
- **Guest (JA):** "302号室は点検に出しておいてください。"
  - *Arti (ID):* "Tolong jadwalkan pengecekan insulasi untuk kamar 302 juga ya."

#### Turn 4 (`step-3`)
- **Guest (JA):** "（新しい部屋のキーのお渡しを待っている）"
  - *Arti (ID):* "Menunggu staf menyerahkan kunci kamar tenang yang baru..."
- **A (`c3-keigo` | CORRECT):** "ご移動のお手数をおかけし申し訳ございません。新しい鍵です。"
  - *Arti (ID):* "Mohon maaf telah merepotkan Anda berpindah kamar. Ini kunci baru Anda."
- **B (`c3-baito` | DISTRACTOR):** "ご移動の方ありがとうございました。新しいカギになります。"
  - *Arti (ID):* "Terima kasih atas bagian kepindahannya. Ini menjadi kunci barunya."
  - *Feedback (JA/ID):* "【バイト敬語】「ご移動の方ありがとうございました」は不自然で、移動のお手間をおかけしたお詫びを述べるべき場面です。 | "ご移動の方ありがとうございました" terbalik etikanya—staf harus meminta maaf atas kerepotan pindah kamar."
- **C (`c3-sonkeigo-mix` | DISTRACTOR):** "お手数をおかけしました。新しい鍵をお預かりいたします。"
  - *Arti (ID):* "Maaf merepotkan. Saya menerima kunci baru Anda (arah terbalik)."
  - *Feedback (JA/ID):* "【謙譲語の方向ミス】新しい鍵をお渡しする際は「お渡しいたします」を使い、「お預かりいたします」とは言いません。 | Saat memberikan kunci kamar baru kepada tamu gunakan "お渡しいたします", bukan "お預かりいたします"."

#### Turn 5 (`step-close-2`)
- **Guest (JA):** "これなら今晩はゆっくり眠れそうですね。"
  - *Arti (ID):* "Sepertinya malam ini saya bisa tidur nyenyak di kamar baru."
- **A (`c3b-keigo` | CORRECT):** "302号室は点検いたします。今晩はゆっくりお休みくださいませ。"
  - *Arti (ID):* "Kamar 302 akan kami periksa. Selamat beristirahat dengan tenang malam ini."
- **B (`c3b-baito` | DISTRACTOR):** "302の方は確認しますね。今晩はゆっくり寝てください。"
  - *Arti (ID):* "Bagian 302 kami cek ya. Malam ini silakan tidur nyenyak."
  - *Feedback (JA/ID):* "【バイト敬語】「302の方」「ゆっくり寝てください」はカジュアルすぎます。「お休みくださいませ」を使いましょう。 | "302の方" dan "寝てください" terlalu kasual; gunakan "お休みくださいませ"."
- **C (`c3b-sonkeigo-mix` | DISTRACTOR):** "今晩は私がゆっくりお休みいたしますので、どうぞ。"
  - *Arti (ID):* "Malam ini saya sendiri beristirahat (bentuk merendah), silakan."
  - *Feedback (JA/ID):* "【謙譲語と尊敬語の混同】「お休みいたします」は自分が休む意味になります。お客様には「お休みくださいませ」を使いましょう。 | "お休みいたします" untuk diri sendiri. Untuk tamu gunakan "お休みくださいませ"."

## Shift 4

### Template: `scn-lost-key`

#### Turn 1 (`step-1`)
- **Guest (JA):** "すみません、部屋のルームキーをなくしてしまったようで…再発行できますか？"
  - *Arti (ID):* "Permisi, sepertinya saya kehilangan kunci kamar saya... Apakah bisa diterbitkan ulang?"
- **A (`lk-keigo` | CORRECT):** "ご不便をおかけしております。再発行を承りますので、お名前をお伺いできますか。"
  - *Arti (ID):* "Mohon maaf atas ketidaknyamanannya. Kami dapat menerbitkan ulang, boleh saya tahu nama Anda?"
- **B (`lk-baito` | DISTRACTOR):** "キーの再発行の方、お部屋番号だけでよろしかったでしょうか。"
  - *Arti (ID):* "Bagian penerbitan ulang kuncinya cukup nomor kamar saja apakah oke tadi?"
  - *Feedback (JA/ID):* "【バイト敬語】「〜の方」「よろしかったでしょうか」はホテルのフロント対応として不適切です。 | "〜の方" dan "よろしかったでしょうか" tidak sopan untuk penerbitan ulang kunci kamar."
- **C (`lk-sonkeigo-mix` | DISTRACTOR):** "ご心配おかけいたしました。私がお名前をおっしゃいます。"
  - *Arti (ID):* "Maaf membuat khawatir. Saya sendiri yang mengucapkan (kata hormat) nama Anda."
  - *Feedback (JA/ID):* "【尊敬語と謙譲語の混同】「おっしゃいます」はお客様の動作に使う語です。伺う際は「お伺いいたします」を使いましょう。 | "おっしゃいます" untuk ucapan tamu. Gunakan "お伺いいたします"."

#### Turn 2 (`step-open-2`)
- **Guest (JA):** "204号室の{guest_name}です。すぐ新しいキーをもらえますか？"
  - *Arti (ID):* "Saya {guest_name} dari kamar 204. Bisa langsung dapat kunci baru?"
- **A (`lk1b-keigo` | CORRECT):** "防犯上、身分証明書を確認させていただいてもよろしいでしょうか。"
  - *Arti (ID):* "Demi keamanan, bolehkah saya memeriksa kartu identitas Anda terlebih dahulu?"
- **B (`lk1b-sop-nocheck` | DISTRACTOR):** "はい、確認は不要ですのでそのまま新しいキーをお渡ししますね。"
  - *Arti (ID):* "Ya, tidak perlu verifikasi kok, saya langsung serahkan kunci barunya ya."
  - *Feedback (JA/ID):* "【防犯SOP違反】お名前や部屋番号の確認だけで本人確認（身分証照合）なしに鍵を再発行するのは極めて危険です。必ず身分証を確認しましょう。 | Menerbitkan ulang kunci kamar tanpa memverifikasi kartu identitas tamu sangat berbahaya bagi keamanan hotel!"
- **C (`lk1b-sonkeigo` | DISTRACTOR):** "ただいま私が身分証を拝見されますのでお待ちください。"
  - *Arti (ID):* "Sekarang saya melihat (bentuk hormat diri sendiri) identitas Anda, mohon tunggu."
  - *Feedback (JA/ID):* "【謙譲語と尊敬語の混同】「拝見」に「〜されます」を付けることはできません。「確認いたします」を使いましょう。 | Jangan gabungkan "拝見" dengan "〜されます". Gunakan "確認いたします"."

#### Turn 3 (`step-2`)
- **Guest (JA):** "部屋は204号室です。すみませんがよろしくお願いします。"
  - *Arti (ID):* "Kamar saya 204. Maaf merepotkan, mohon bantuannya."

#### Turn 4 (`step-3`)
- **Guest (JA):** "（身分証の返却と新しいルームキーのお渡しを待っている…）"
  - *Arti (ID):* "Menunggu staf mengembalikan SIM dan menyerahkan kunci baru..."
- **A (`lk3-keigo` | CORRECT):** "お待たせいたしました。ご身分証と新しいルームキーをお渡しいたします。"
  - *Arti (ID):* "Terima kasih telah menunggu. Berikut kartu identitas dan kunci kamar baru Anda."
- **B (`lk3-baito` | DISTRACTOR):** "新しいキーの方になります、どうぞお受け取りくださいね。"
  - *Arti (ID):* "Ini menjadi bagian kunci barunya, silakan diambil ya."
  - *Feedback (JA/ID):* "【バイト敬語】「〜の方になります」は不自然です。「お渡しいたします」を使いましょう。 | Pola "〜の方になります" tidak alami untuk penyerahan kunci."
- **C (`lk3-sonkeigo` | DISTRACTOR):** "新しいキーとご身分証を私がお預かりいたします。"
  - *Arti (ID):* "Saya menerima (terbalik!) kunci baru dan identitas Anda."
  - *Feedback (JA/ID):* "【謙譲語の方向ミス】鍵をお客様に差し出す際は「お渡しいたします」を使います。 | Gunakan "お渡しいたします" saat menyerahkan kunci kepada tamu."

#### Turn 5 (`step-close-2`)
- **Guest (JA):** "もし古いキーが後から見つかったらどうすればいいですか？"
  - *Arti (ID):* "Kalau kunci lamanya nanti ketemu, saya harus bagaimana?"
- **A (`lk3b-keigo` | CORRECT):** "古いキーは無効です。見つかりましたらフロントへお戻しください。"
  - *Arti (ID):* "Kunci lama sudah dinonaktifkan. Bila ketemu, mohon kembalikan ke front desk."
- **B (`lk3b-baito` | DISTRACTOR):** "古い方は使えませんので、見つかったらお持ちになってもよろしかったでしょうか。"
  - *Arti (ID):* "Yang lama tidak bisa dipakai, kalau ketemu apakah boleh dibawa ke sini tadi?"
  - *Feedback (JA/ID):* "【バイト敬語】「よろしかったでしょうか」はセキュリティ案内には不向きです。 | "〜よろしかったでしょうか" tidak alami untuk instruksi keamanan."
- **C (`lk3b-sop` | DISTRACTOR):** "古いキーはそのまま使えますので、ご自身で処分なさってください。"
  - *Arti (ID):* "Kunci lama masih bisa dipakai kok, silakan Anda buang sendiri."
  - *Feedback (JA/ID):* "【防犯SOP違反】古い鍵は無効化済みであることと、見つかった場合はフロントへ返却いただくよう必ず案内しましょう。 | Kunci lama wajib dijelaskan sudah dinonaktifkan dan diminta kembali ke front desk."

### Template: `scn-late-checkout`

#### Turn 1 (`step-1`)
- **Guest (JA):** "おはようございます。今日のチェックアウトを14時まで延ばしたいのですが、可能でしょうか。"
  - *Arti (ID):* "Selamat pagi. Saya ingin memperpanjang check-out hari ini sampai jam 14:00, apakah memungkinkan?"
- **A (`lc-keigo` | CORRECT):** "おはようございます。14時までのご延長は可能でございます。"
  - *Arti (ID):* "Selamat pagi. Perpanjangan hingga pukul 14:00 memungkinkan."
- **B (`lc-baito` | DISTRACTOR):** "おはようございます。14時までの方、延長できますがよろしかったでしょうか。"
  - *Arti (ID):* "Selamat pagi. Untuk bagian sampai jam 14:00 bisa diperpanjang ya, apakah sudah oke tadi?"
  - *Feedback (JA/ID):* "【バイト敬語】「14時までの方」「よろしかったでしょうか」は不自然です。「ご延長は可能でございます」と答えましょう。 | "14時までの方" dan "〜よろしかったでしょうか" adalah Baito Keigo."
- **C (`lc-sonkeigo` | DISTRACTOR):** "おはようございます。ただいま私がご延長をご確認になられます。"
  - *Arti (ID):* "Selamat pagi. Sekarang saya sendiri memeriksa (bentuk hormat untuk diri sendiri) perpanjangan Anda."
  - *Feedback (JA/ID):* "【尊敬語と謙譲語の混同】スタッフ自身の確認動作に「ご確認になられます」は使えません。「確認いたします」を使いましょう。 | Jangan memakai "ご確認になられます" untuk tindakan staf sendiri. Gunakan "確認いたします"."

#### Turn 2 (`step-open-2`)
- **Guest (JA):** "504号室の{guest_name}です。身分証を見せた方がいいですか？"
  - *Arti (ID):* "Saya {guest_name} dari kamar 504. Perlu saya tunjukkan kartu identitas?"
- **A (`lc1b-keigo` | CORRECT):** "はい、ご登録確認のためお名前と身分証をお願いできますでしょうか。"
  - *Arti (ID):* "Ya, untuk verifikasi data, bolehkah saya melihat kartu identitas Anda?"
- **B (`lc1b-sop` | DISTRACTOR):** "いいえ、部屋番号だけで結構ですので確認は不要でございます。"
  - *Arti (ID):* "Tidak, cukup nomor kamar saja, verifikasi identitas tidak diperlukan."
  - *Feedback (JA/ID):* "【本人確認SOP違反】チェックアウト延長の手続きにも必ず身分証によるご本人確認が必要です。 | Perubahan data check-out kamar tetap memerlukan verifikasi identitas tamu."
- **C (`lc1b-sonkeigo` | DISTRACTOR):** "かしこまりました。私が免許証をご提示いたします。"
  - *Arti (ID):* "Baik. Saya yang akan menunjukkan SIM Anda (terbalik!)."
  - *Feedback (JA/ID):* "【方向ミス】身分証を提示するのはお客様ですので「ご提示いただけますでしょうか」を使いましょう。 | Gunakan "ご提示いただけますでしょうか" agar tamu yang menunjukkan identitasnya."

#### Turn 3 (`step-calc`)
- **Guest (JA):** "通常より2時間延ばすと、追加料金はいくらになりますか？"
  - *Arti (ID):* "Jika diperpanjang 2 jam dari waktu normal, berapa total biaya tambahannya?"
- **A (`lcc-keigo` | CORRECT):** "1時間1,500円ですので、2時間で合計3,000円でございます。"
  - *Arti (ID):* "Tarifnya ¥1,500 per jam, sehingga total untuk 2 jam adalah ¥3,000."
- **B (`lcc-baito` | DISTRACTOR):** "2時間の延長の方、合計3,000円になりますがよろしかったでしょうか。"
  - *Arti (ID):* "Untuk bagian perpanjangan 2 jamnya menjadi total ¥3,000, apakah oke tadi?"
  - *Feedback (JA/ID):* "【バイト敬語】「〜になります」「よろしかったでしょうか」ではなく「3,000円でございます」と案内しましょう。 | "〜になります" dan "〜よろしかったでしょうか" adalah Baito Keigo. Gunakan "3,000円でございます"."
- **C (`lcc-wrong-math` | DISTRACTOR):** "1時間1,500円ですので、14時まででも1,500円のみでございます。"
  - *Arti (ID):* "Karena tarif per jamnya ¥1,500, sampai jam 14:00 cukup ¥1,500 saja ya?"
  - *Feedback (JA/ID):* "【延長料金計算ミス】12:00〜14:00は2時間分（2時間 × 1,500円 ＝ 3,000円）です。1時間分の1,500円ではありません！ | Dari 12:00 ke 14:00 adalah 2 jam penuh (2 × ¥1,500 = ¥3,000), bukan ¥1,500!"

#### Turn 4 (`step-calc-2`)
- **Guest (JA):** "3,000円ですね。お支払いは今ここで済ませますか？"
  - *Arti (ID):* "¥3,000 ya. Apakah pembayarannya diselesaikan sekarang di sini?"
- **A (`lcc2-keigo` | CORRECT):** "はい、ただいま承ります。カードでのご精算でよろしいでしょうか。"
  - *Arti (ID):* "Ya, kami proses sekarang. Apakah Anda berkenan membayar dengan kartu?"
- **B (`lcc2-baito` | DISTRACTOR):** "はい、カードの方で払っちゃってもよろしかったでしょうか。"
  - *Arti (ID):* "Ya, apakah tidak apa-apa langsung bayar pakai kartunya tadi?"
  - *Feedback (JA/ID):* "【バイト敬語】「〜の方」「払っちゃって」はプロとして不適切な表現です。 | Hindari "〜の方", "払っちゃって", dan "〜よろしかったでしょうか"."
- **C (`lcc2-sonkeigo` | DISTRACTOR):** "はい、私がカードをお支払いになられます。"
  - *Arti (ID):* "Ya, saya akan membayar (bentuk hormat) kartu."
  - *Feedback (JA/ID):* "【主語ミス】支払うのはお客様ですので「カードでのご精算でよろしいでしょうか」と伺いましょう。 | Tamu yang membayar; gunakan "カードでのご精算でよろしいでしょうか"."

#### Turn 5 (`step-2`)
- **Guest (JA):** "こちらのクレジットカードで精算をお願いします。"
  - *Arti (ID):* "Mohon proses pembayarannya dengan kartu kredit ini."

#### Turn 6 (`step-3`)
- **Guest (JA):** "（カード精算の完了と領収書のお渡しを待っている…）"
  - *Arti (ID):* "(Menunggu penyerahan kartu, struk, dan konfirmasi perpanjangan kamar...)"
- **A (`lc3-keigo` | CORRECT):** "領収書をお渡しいたします。14時までどうぞごゆっくりお過ごしくださいませ。"
  - *Arti (ID):* "Ini struk Anda. Silakan menikmati waktu Anda hingga pukul 14:00."
- **B (`lc3-baito` | DISTRACTOR):** "領収書の方になります。14時までごゆっくりどうぞ。"
  - *Arti (ID):* "Ini menjadi bagian struknya. Silakan santai sampai jam 14:00."
  - *Feedback (JA/ID):* "【バイト敬語】「領収書の方になります」ではなく「領収書をお渡しいたします」を使いましょう。 | Penggunaan "領収書の方になります" kurang tepat di hotel bisnis. Gunakan "領収書をお渡しいたします"."
- **C (`lc3-sonkeigo` | DISTRACTOR):** "14時までご延長をお預かりいたしました。ゆっくりお寛ぎいたします。"
  - *Arti (ID):* "Perpanjangan sampai jam 14:00 saya titipkan. Saya akan bersantai (merendahkan diri sendiri)."
  - *Feedback (JA/ID):* "【謙譲語と尊敬語の混同】「お寛ぎいたします」は自分がくつろぐ意味になります。お客様へは「お過ごしくださいませ」を使います。 | "お寛ぎいたします" berarti staf yang akan bersantai! Untuk tamu, gunakan "お過ごしくださいませ" / "お寛ぎくださいませ"."

## Shift 5

### Template: `scn-company-receipt`

#### Turn 1 (`step-1`)
- **Guest (JA):** "チェックアウトをお願いします。経費精算したいので、領収書は会社名で出せますか？"
  - *Arti (ID):* "Saya ingin check-out. Karena untuk klaim kantor, bisakah struknya diterbitkan atas nama perusahaan?"
- **A (`cr-keigo` | CORRECT):** "かしこまりました。会社名での発行を承ります。"
  - *Arti (ID):* "Baik, dimengerti. Kami dapat menerbitkan struk atas nama perusahaan."
- **B (`cr-baito` | DISTRACTOR):** "はい、領収書の方、会社名になりますがよろしかったでしょうか。"
  - *Arti (ID):* "Ya, bagian struknya menjadi nama perusahaan ya, apakah sudah oke tadi?"
  - *Feedback (JA/ID):* "【バイト敬語】「領収書の方」「よろしかったでしょうか」は未熟な印象を与えます。「会社名での発行を承ります」を使いましょう。 | Menggunakan "領収書の方" dan "〜よろしかったでしょうか" terdengar kurang terlatih."
- **C (`cr-sop-nosettle` | DISTRACTOR):** "承知いたしました。先に空欄の領収書をお渡ししますね。"
  - *Arti (ID):* "Baik. Saya serahkan struk kosong dulu ya agar Anda tulis sendiri."
  - *Feedback (JA/ID):* "【会計SOP違反】精算完了前に白紙（宛名なし）の領収書をお渡しすることは厳禁です。必ず精算後にスタッフが正しく宛名を記入して発行します。 | Hotel Jepang tidak pernah menyerahkan struk kosong (宛名なし) sebelum pembayaran diselesaikan dan ditulis oleh staf."

#### Turn 2 (`step-open-2`)
- **Guest (JA):** "宛名をお伝えした方がいいでしょうか。"
  - *Arti (ID):* "Perlu saya sebutkan nama perusahaannya sekarang?"
- **A (`cr1b-keigo` | CORRECT):** "はい、お宛名をお伺いできますでしょうか。あわせて追加料金も確認いたします。"
  - *Arti (ID):* "Ya, boleh saya tahu nama perusahaannya? Saya periksa juga biaya tambahannya."
- **B (`cr1b-baito` | DISTRACTOR):** "会社名の方、教えてもらってもよろしかったでしょうか。"
  - *Arti (ID):* "Bagian nama perusahaannya boleh diberi tahu tadi?"
  - *Feedback (JA/ID):* "【バイト敬語】「会社名の方」「よろしかったでしょうか」は避けましょう。 | Hindari "〜の方" dan "〜よろしかったでしょうか". Gunakan "お宛名はお伺いできますでしょうか"."
- **C (`cr1b-sonkeigo` | DISTRACTOR):** "はい、ただいま私がお宛名をおっしゃいます。"
  - *Arti (ID):* "Ya, sekarang saya sendiri yang mengucapkan (kata hormat) nama perusahaannya."
  - *Feedback (JA/ID):* "【尊敬語と謙譲語の混同】「おっしゃいます」はお客様に使う語です。「お伺いいたします」を使いましょう。 | "おっしゃいます" dipakai untuk ucapan tamu. Gunakan "お伺いいたします"."

#### Turn 3 (`step-calc`)
- **Guest (JA):** "朝食とミニバーを利用したのですが、合計はおいくらでしょうか。"
  - *Arti (ID):* "Saya menggunakan sarapan dan minibar selama menginap, berapa total tagihannya?"
- **A (`crc-keigo` | CORRECT):** "ご朝食1,600円とミニバー800円で、合計2,400円でございます。"
  - *Arti (ID):* "Sarapan ¥1,600 dan minibar ¥800, sehingga totalnya ¥2,400."
- **B (`crc-baito` | DISTRACTOR):** "追加の方が2,400円になりますがよろしかったでしょうか。"
  - *Arti (ID):* "Untuk bagian tambahannya menjadi ¥2,400, apakah sudah oke tadi?"
  - *Feedback (JA/ID):* "【バイト敬語】「〜の方が」「〜になりますがよろしかったでしょうか」を避け、「合計2,400円でございます」と伝えましょう。 | "〜の方が" dan "〜になりますがよろしかったでしょうか" adalah Baito Keigo. Sebutkan rinciannya lalu gunakan "合計2,400円でございます"."
- **C (`crc-wrong-math` | DISTRACTOR):** "ご朝食分の1,600円のみでご精算いたします。"
  - *Arti (ID):* "Saya proses pembayaran ¥1,600 untuk bagian sarapannya saja."
  - *Feedback (JA/ID):* "【計算ミス】ミニバー利用分800円の合算が抜けています。正しい合計は1,600円 ＋ 800円 ＝ 2,400円です。 | Anda melewatkan biaya minibar ¥800. Total sebenarnya adalah ¥1,600 + ¥800 = ¥2,400."

#### Turn 4 (`step-calc-2`)
- **Guest (JA):** "「株式会社サクラ商事」宛てで、カードで払えますか？"
  - *Arti (ID):* "Atas nama "株式会社サクラ商事", bisakah saya bayar dengan kartu?"
- **A (`crc2-keigo` | CORRECT):** "はい、承りました。株式会社サクラ商事様宛てでカード精算いたします。"
  - *Arti (ID):* "Ya, baik. Saya proses kartu Anda dengan struk atas nama 株式会社サクラ商事."
- **B (`crc2-baito` | DISTRACTOR):** "はい、宛名の方、その名前でカード払いになりますね。"
  - *Arti (ID):* "Ya, bagian penerimanya pakai nama itu dan bayar kartu ya."
  - *Feedback (JA/ID):* "【バイト敬語】「宛名の方」「〜になりますね」はレジ対応のような軽い表現です。 | "宛名の方" dan "〜になります" terdengar seperti kasir toko."
- **C (`crc2-sop` | DISTRACTOR):** "法人宛ての領収書は現金払いのみとなっておりましてカードは不可です。"
  - *Arti (ID):* "Struk atas nama perusahaan hanya untuk tunai, kartu tidak dapat digunakan."
  - *Feedback (JA/ID):* "【会計SOP誤り】クレジットカードでのご精算でも、ご指定の会社宛名で領収書を発行できます。 | Pembayaran kartu kredit tetap bisa mendapatkan struk resmi atas nama perusahaan."

#### Turn 5 (`step-2`)
- **Guest (JA):** "宛名は「株式会社サクラ商事」で、カードで精算をお願いします。"
  - *Arti (ID):* "Namanya "株式会社サクラ商事", dan mohon proses pembayarannya dengan kartu."

#### Turn 6 (`step-3`)
- **Guest (JA):** "（宛名入り領収書のお渡しを待っている…）"
  - *Arti (ID):* "(Menunggu penyerahan struk perusahaan dari staf front desk...)"
- **A (`cr3-keigo` | CORRECT):** "株式会社サクラ商事様宛ての領収書をお渡しいたします。ありがとうございました。"
  - *Arti (ID):* "Ini struk atas nama 株式会社サクラ商事. Terima kasih telah menginap."
- **B (`cr3-baito` | DISTRACTOR):** "こちら領収書の方になります。またのご利用お待ちしておりますね。"
  - *Arti (ID):* "Ini menjadi bagian struknya. Kami tunggu kunjungan berikutnya ya."
  - *Feedback (JA/ID):* "【バイト敬語】「領収書の方になります」や語尾の「〜ね」はお見送りの場面にふさわしくありません。 | "領収書の方になります" dan akhiran "〜ね" kurang pantas saat melepas tamu check-out."
- **C (`cr3-sonkeigo` | DISTRACTOR):** "領収書をお渡しいたしました。お越しを参りまして待っております。"
  - *Arti (ID):* "Struk sudah saya serahkan. Saya datang menunggu (campuran salah) kedatangan Anda lagi."
  - *Feedback (JA/ID):* "【謙譲語の誤用】「参りまして」は移動を表す語のため、待機を表す場面には不適切です。「お待ち申し上げております」を使いましょう。 | "参りまして" (datang/pergi) tidak cocok dipakai bersama menunggu. Gunakan "お待ち申し上げております"."

### Template: `scn-smoke-smell`

#### Turn 1 (`step-1`)
- **Guest (JA):** "すみません、602号室なんですが、禁煙ルームを予約したのにタバコの臭いが残っていて…"
  - *Arti (ID):* "Permisi, saya di kamar 602. Padahal saya pesan kamar Non-Smoking, tapi masih tercium bau rokok..."
- **A (`sm-keigo` | CORRECT):** "大変申し訳ございません。ご不快な思いをさせてしまい深くお詫び申し上げます。"
  - *Arti (ID):* "Mohon maaf sebesar-besarnya atas ketidaknyamanan bau tersebut di kamar Anda."
- **B (`sm-sop-blame` | DISTRACTOR):** "前のお客様が吸われたのかもしれませんので、消臭スプレーをお貸ししましょうか。"
  - *Arti (ID):* "Mungkin tamu sebelumnya merokok, bolehkah saya pinjamkan semprotan penghilang bau?"
  - *Feedback (JA/ID):* "【クレーム対応SOP違反】前の宿泊客のせいにしたり消臭スプレーだけで済ませようとしたりするのは厳禁です。まず深くお詫びしましょう。 | Menyalahkan tamu sebelumnya dan hanya menawarkan semprotan saat kamar Non-Smoking berbau rokok sangat tidak pantas! Tawarkan pindah kamar terlebih dahulu."
- **C (`sm-sonkeigo` | DISTRACTOR):** "大変申し訳ございません。お客様が新しいお部屋を拝見いたしますか？"
  - *Arti (ID):* "Mohon maaf sebesar-besarnya. Apakah Anda akan melihat (memakai kata merendahkan diri) kamar baru?"
  - *Feedback (JA/ID):* "【謙譲語と尊敬語の混同】お客様の行動に「拝見いたします」は使えません。「ご覧になりますか」とするか、すぐにお部屋替えをご案内しましょう。 | "拝見いたします" adalah kata merendah untuk diri sendiri, tidak boleh dipakai untuk tamu ("お客様が"). Gunakan "ご覧になりますか" atau langsung siapkan kamar baru."

#### Turn 2 (`step-open-2`)
- **Guest (JA):** "できたらすぐにきれいなお部屋へ移りたいのですが…"
  - *Arti (ID):* "Kalau bisa saya ingin segera pindah ke kamar yang bersih..."
- **A (`sm1b-keigo` | CORRECT):** "別の清潔な禁煙シングルをご用意し、602号室も点検いたします。"
  - *Arti (ID):* "Saya segera siapkan kamar Single Non-Smoking bersih, dan 602 akan kami periksa."
- **B (`sm1b-baito` | DISTRACTOR):** "では別の禁煙ルームの方にご案内になりますがよろしかったでしょうか。"
  - *Arti (ID):* "Kalau begitu diarahkan ke bagian kamar Non-Smoking lain, oke tadi?"
  - *Feedback (JA/ID):* "【バイト敬語】クレーム対応で「〜の方」「よろしかったでしょうか」は不適切です。 | Hindari "〜の方" dan "〜よろしかったでしょうか" saat menangani komplain."
- **C (`sm1b-sop` | DISTRACTOR):** "あいにく本日は空室がないため、同じ602号室でお休みくださいませ。"
  - *Arti (ID):* "Sayangnya hari ini penuh, jadi silakan istirahat saja di kamar 602."
  - *Feedback (JA/ID):* "【クレーム対応SOP違反】PMSの客室管理には清掃済みの禁煙シングルが空いています。必ず別室をご案内しましょう。 | Ada kamar Single Non-Smoking bersih yang tersedia di Rak Kamar PMS!"

#### Turn 3 (`step-2`)
- **Guest (JA):** "602号室は消臭点検をお願いします。"
  - *Arti (ID):* "Tolong jadwalkan pengecekan bau untuk kamar 602 juga."

#### Turn 4 (`step-3`)
- **Guest (JA):** "（新しい禁煙ルームのキーのお渡しを待っている…）"
  - *Arti (ID):* "(Menunggu penyerahan kunci kamar Non-Smoking baru...)"
- **A (`sm3-keigo` | CORRECT):** "お待たせいたしました。こちらが新しい清潔なお部屋のキーでございます。"
  - *Arti (ID):* "Terima kasih telah menunggu. Ini kunci kamar baru Anda yang bersih."
- **B (`sm3-baito` | DISTRACTOR):** "こちらが新しい鍵の方になります。お待たせいたしました。"
  - *Arti (ID):* "Ini menjadi bagian kunci barunya. Maaf menunggu."
  - *Feedback (JA/ID):* "【バイト敬語】「鍵の方になります」は二重のバイト敬語です。「新しいお部屋のキーでございます」を使いましょう。 | "鍵の方になります" memakai dua bentuk Baito Keigo sekaligus ("〜の方" dan "〜になります"). Gunakan "こちらが新しいルームキーでございます"."
- **C (`sm3-sonkeigo` | DISTRACTOR):** "新しい鍵を私がお預かりいたします。"
  - *Arti (ID):* "Saya menerima (terbalik!) kunci baru Anda."
  - *Feedback (JA/ID):* "【方向ミス】新しい鍵をお客様に渡す際は「お渡しいたします」を使いましょう。 | Gunakan "お渡しいたします" saat menyerahkan kunci baru."

#### Turn 5 (`step-close-2`)
- **Guest (JA):** "これで今夜はゆっくり休めそうです。"
  - *Arti (ID):* "Dengan begini malam ini saya bisa beristirahat dengan tenang."
- **A (`sm3b-keigo` | CORRECT):** "ご移動のお手数をお詫び申し上げます。ごゆっくりお寛ぎくださいませ。"
  - *Arti (ID):* "Mohon maaf telah merepotkan Anda pindah kamar. Silakan beristirahat nyaman."
- **B (`sm3b-baito` | DISTRACTOR):** "ご移動おつかれさまでした！今晩はゆっくりどうぞ。"
  - *Arti (ID):* "Kerja bagus pindah kamarnya! Silakan santai malam ini."
  - *Feedback (JA/ID):* "【接客マナー違反】お部屋移動のご足労に対して「お疲れさまでした」は不適切です。お詫びとご休養のお声かけをしましょう。 | "お疲れ様でした" tidak pantas untuk tamu hotel; sampaikan permohonan maaf atas ketidaknyamanan pindah kamar."
- **C (`sm3b-sonkeigo` | DISTRACTOR):** "ご移動ありがとうございました。今晩は私がゆっくりお休みいたします。"
  - *Arti (ID):* "Terima kasih sudah pindah. Malam ini saya istirahat (merendah)."
  - *Feedback (JA/ID):* "【謙譲語と尊敬語の混同】お客様へ休養をお祈りする際は、自分の行為を表す「お休みいたします」ではなく「お休みくださいませ」を使います。 | Gunakan "お休みくださいませ" (untuk tamu), bukan "お休みいたします" (untuk diri sendiri)."

## Shift 6

### Template: `scn-double-booking`

#### Turn 1 (`step-1`)
- **Guest (JA):** "こんばんは、{guest_name}です。1部屋だけ予約したんですが、確認メールが2通届いていて不安で…"
  - *Arti (ID):* "Selamat malam, saya {guest_name}. Saya cuma pesan 1 kamar, tapi dapat 2 email konfirmasi jadi agak khawatir..."
- **A (`db-keigo` | CORRECT):** "ご心配をおかけし申し訳ございません。すぐにシステム上の重複を確認いたします。"
  - *Arti (ID):* "Mohon maaf membuat Anda khawatir. Saya akan segera memeriksa duplikasi di sistem."
- **B (`db-sop-blame` | DISTRACTOR):** "お客様が2回予約された可能性がございます。キャンセル料を確認します。"
  - *Arti (ID):* "Kemungkinan Anda menekan pesan dua kali, jadi saya cek biaya pembatalannya."
  - *Feedback (JA/ID):* "【おもてなしSOP違反】確認前に「お客様が二度押しされたのでは」と疑ったりキャンセル料の話を出したりするのは厳禁です。まず丁寧に状況を確認しましょう。 | Jangan pernah menuduh tamu menekan tombol dua kali atau langsung menyinggung biaya pembatalan sebelum memeriksa duplikat sistem."
- **C (`db-sonkeigo` | DISTRACTOR):** "ご心配をおかけいたしました。私が二重予約をご確認になられます。"
  - *Arti (ID):* "Mohon maaf membuat khawatir. Saya sendiri memeriksa (bentuk hormat untuk diri sendiri) reservasi gandanya."
  - *Feedback (JA/ID):* "【尊敬語と謙譲語の混同】スタッフ自身の確認作業に「ご確認になられます」は誤用です。「確認いたします」を使いましょう。 | Jangan memakai "ご確認になられます" (Sonkeigo) untuk tindakan staf sendiri. Gunakan "確認いたします"."

#### Turn 2 (`step-open-2`)
- **Guest (JA):** "重複した予約をそのまま消してもらえますか？"
  - *Arti (ID):* "Bisakah reservasi yang ganda itu langsung dihapus?"
- **A (`db1b-keigo` | CORRECT):** "はい、1室のみになるよう整理いたします。確認のため身分証をお願いできますか。"
  - *Arti (ID):* "Ya, akan kami rapikan menjadi 1 kamar. Boleh saya lihat kartu identitas Anda?"
- **B (`db1b-baito` | DISTRACTOR):** "重複の方、消しておきますので身分証の方もよろしかったでしょうか。"
  - *Arti (ID):* "Bagian duplikatnya saya hapus, kartu identitasnya juga boleh tadi?"
  - *Feedback (JA/ID):* "【バイト敬語】「〜の方」の重複と「よろしかったでしょうか」は不適切です。 | Pengulangan "〜の方" dan "よろしかったでしょうか" tidak profesional."
- **C (`db1b-sonkeigo` | DISTRACTOR):** "かしこまりました。ただいま免許証をご提示いたします。"
  - *Arti (ID):* "Baik. Sekarang saya menunjukkan SIM Anda (terbalik!)."
  - *Feedback (JA/ID):* "【方向ミス】身分証をご提示いただくのはお客様ですので「ご提示いただけますでしょうか」を使いましょう。 | Gunakan "ご提示いただけますでしょうか" agar tamu yang menunjukkan identitas."

#### Turn 3 (`step-2`)
- **Guest (JA):** "事前決済済みの1部屋だけ残してお願いします。"
  - *Arti (ID):* "Tolong sisakan 1 kamar yang sudah Pre-paid saja ya."

#### Turn 4 (`step-3`)
- **Guest (JA):** "（重複予約の整理とルームキーのお渡しを待っている…）"
  - *Arti (ID):* "(Menunggu konfirmasi pembatalan duplikat & penyerahan kunci kamar...)"
- **A (`db3-keigo` | CORRECT):** "重複分の取消は完了しておりますのでご安心くださいませ。"
  - *Arti (ID):* "Pembatalan reservasi duplikat sudah selesai sehingga Anda tidak perlu khawatir."
- **B (`db3-baito` | DISTRACTOR):** "取消の方は終わりましたので大丈夫ですよ。"
  - *Arti (ID):* "Bagian pembatalannya sudah selesai, jadi aman kok."
  - *Feedback (JA/ID):* "【バイト敬語】「取消の方」は不適切です。「取消は完了しております」と伝えましょう。 | "取消の方" adalah Baito Keigo. Gunakan "取消は完了しております"."
- **C (`db3-sonkeigo` | DISTRACTOR):** "重複分をご予約いたしましたのでご安心ください。"
  - *Arti (ID):* "Saya sudah memesan duplikatnya (salah kata!), silakan tenang."
  - *Feedback (JA/ID):* "【用語ミス】「ご予約いたしました」ではなく「取消は完了しております」と明確にお伝えしましょう。 | Katakan "取消が完了しております" agar jelas duplikat sudah dibatalkan."

#### Turn 5 (`step-close-2`)
- **Guest (JA):** "これで本当に1部屋だけですね？"
  - *Arti (ID):* "Dengan ini benar-benar tinggal 1 kamar saja kan?"
- **A (`db3b-keigo` | CORRECT):** "はい、1室のみで確定しております。こちらがルームキーでございます。"
  - *Arti (ID):* "Ya, dipastikan hanya 1 kamar. Ini kunci kamar Anda, silakan bersantai."
- **B (`db3b-baito` | DISTRACTOR):** "はい、1部屋だけになります。こちらがルームキーになります。"
  - *Arti (ID):* "Ya, menjadi 1 kamar saja. Ini menjadi kunci kamarnya."
  - *Feedback (JA/ID):* "【バイト敬語】「〜になります」の連発を避け「〜でございます」を使いましょう。 | Pengulangan "〜になります" terdengar tidak profesional. Gunakan "〜でございます"."
- **C (`db3b-sonkeigo` | DISTRACTOR):** "1室のみで確定しております。お部屋で私がゆっくりお過ごしいたします。"
  - *Arti (ID):* "Dipastikan 1 kamar. Saya akan bersantai di kamar (merendahkan diri)."
  - *Feedback (JA/ID):* "【謙譲語と尊敬語の混同】お客様に寛ぎを促す際は「お過ごしいたします」ではなく「お過ごしくださいませ」を使います。 | Gunakan "お過ごしくださいませ" (untuk tamu), bukan "お過ごしいたします" (untuk diri sendiri)."

### Template: `scn-walkin-double-cash`

#### Turn 1 (`step-1`)
- **Guest (JA):** "すみません、予約なしですが、高層階の禁煙ダブルに2泊できますか？現金で払いたいです。"
  - *Arti (ID):* "Permisi, saya belum reservasi. Bisakah menginap 2 malam di kamar Double Non-Smoking lantai tinggi? Saya ingin bayar tunai."
- **A (`wdc-keigo` | CORRECT):** "いらっしゃいませ。高層階の禁煙ダブルに空室がございます。"
  - *Arti (ID):* "Selamat datang. Kamar Double Non-Smoking di lantai tinggi tersedia."
- **B (`wdc-baito` | DISTRACTOR):** "いらっしゃいませ。高層階禁煙ダブルの方、空室になりますがよろしいですか。"
  - *Arti (ID):* "Selamat datang. Bagian Double Non-Smoking lantai tingginya tersedia ya, apakah oke tadi?"
  - *Feedback (JA/ID):* "【バイト敬語】「〜の方」「空室になります」「よろしかったでしょうか」は誤用です。「空室がございます」を使いましょう。 | Menggunakan "〜の方", "空室になります", dan "〜よろしかったでしょうか". Gunakan "空室がございます"."
- **C (`wdc-sonkeigo` | DISTRACTOR):** "いらっしゃいませ。お泊まりになられますお部屋を私がご案内なされます。"
  - *Arti (ID):* "Selamat datang. Saya sendiri mengarahkan (bentuk hormat untuk staf)."
  - *Feedback (JA/ID):* "【尊敬語と謙譲語の混同】自分側の動作に「ご案内なされます」は使えません。「ご案内いたします」を使いましょう。 | Jangan memakai "ご案内なされます" untuk aksi staf sendiri. Gunakan "ご案内いたします"."

#### Turn 2 (`step-open-2`)
- **Guest (JA):** "こちらで宿泊登録を書けばいいですか？"
  - *Arti (ID):* "Apakah saya isi pendaftaran tamu di sini?"
- **A (`wdc1b-keigo` | CORRECT):** "はい、ご案内にあたり身分証明書をご提示いただけますでしょうか。"
  - *Arti (ID):* "Ya, untuk pendaftaran, bolehkah saya melihat kartu identitas Anda?"
- **B (`wdc1b-baito` | DISTRACTOR):** "登録の方、免許証とか見せてもらえますか？"
  - *Arti (ID):* "Untuk bagian daftarnya, boleh lihat SIM atau semacamnya?"
  - *Feedback (JA/ID):* "【バイト敬語】「登録の方」「〜とか」はくだけすぎています。「身分証明書をご提示いただけますでしょうか」を使いましょう。 | "登録の方" dan "〜とか" terlalu kasual. Gunakan "身分証明書をご提示いただけますでしょうか"."
- **C (`wdc1b-sop` | DISTRACTOR):** "ご予約なしですので、身分証なしでお部屋へどうぞ。"
  - *Arti (ID):* "Karena tanpa reservasi, silakan masuk kamar tanpa cek identitas."
  - *Feedback (JA/ID):* "【防犯SOP違反】ウォークインのお客様も必ず本人確認（身分証照合）を行ってから客室を割り当てます。 | Tamu walk-in wajib diverifikasi kartu identitasnya sebelum diberikan kamar."

#### Turn 3 (`step-calc`)
- **Guest (JA):** "2泊の料金はおいくらになりますか？"
  - *Arti (ID):* "Berapa total biaya untuk 2 malam?"
- **A (`wdcc-keigo` | CORRECT):** "1泊14,800円ですので、2泊合計29,600円でございます。"
  - *Arti (ID):* "Kamar Double ¥14,800 per malam, jadi total untuk 2 malam adalah ¥29,600."
- **B (`wdcc-baito` | DISTRACTOR):** "2泊の方が29,600円になりますがよろしかったでしょうか。"
  - *Arti (ID):* "Bagian 2 malamnya menjadi ¥29,600, apakah oke tadi?"
  - *Feedback (JA/ID):* "【バイト敬語】「〜の方」「〜になります」の繰り返しを避け、「〜でございます」を用いましょう。 | "〜の方" dan "〜になります" terdengar tidak profesional. Gunakan "〜でございます"."
- **C (`wdcc-wrong-math` | DISTRACTOR):** "ダブルルーム2泊で合計28,000円でございます。"
  - *Arti (ID):* "Kamar Double 2 malam totalnya adalah ¥28,000."
  - *Feedback (JA/ID):* "【料金計算ミス】ダブルは1泊14,800円のため、2泊合計は29,600円です。 | Tarif kamar Double adalah ¥14,800/malam (2 × ¥14,800 = ¥29,600)."

#### Turn 4 (`step-calc-2`)
- **Guest (JA):** "現金30,000円をお渡ししますと、お釣りはおいくらですか？"
  - *Arti (ID):* "Jika saya menyerahkan tunai ¥30,000, berapa kembaliannya?"
- **A (`wdcc2-keigo` | CORRECT):** "30,000円お預かりいたしますと、お釣りは400円でございます。"
  - *Arti (ID):* "Dari ¥30,000 yang Anda serahkan, uang kembaliannya adalah ¥400."
- **B (`wdcc2-baito` | DISTRACTOR):** "3万円からなので、お釣りの方が400円になります。"
  - *Arti (ID):* "Karena dari ¥30,000, bagian kembaliannya menjadi ¥400."
  - *Feedback (JA/ID):* "【バイト敬語】「お釣りの方」「〜になります」を避け、「お釣りは400円でございます」と答えましょう。 | Hindari "お釣りの方" dan "〜になります". Gunakan "お釣りは400円でございます"."
- **C (`wdcc2-wrong-math` | DISTRACTOR):** "30,000円から29,600円ですと、お釣りは2,000円でございます。"
  - *Arti (ID):* "Dari ¥30,000 dikurangi ¥29,600, kembaliannya adalah ¥2,000."
  - *Feedback (JA/ID):* "【釣銭計算ミス】30,000円 − 29,600円 ＝ 400円です（2,000円ではありません）。 | ¥30,000 − ¥29,600 = ¥400, bukan ¥2,000!"

#### Turn 5 (`step-2`)
- **Guest (JA):** "こちら免許証と現金30,000円です。お釣りをお願いします。"
  - *Arti (ID):* "Ini SIM dan uang tunai ¥30,000. Mohon kembaliannya ya."

#### Turn 6 (`step-3`)
- **Guest (JA):** "（ルームキー・領収書・お釣りのお渡しを待っている…）"
  - *Arti (ID):* "(Menunggu penyerahan kembalian, struk, dan kunci kamar dari staf...)"
- **A (`wdc3-keigo` | CORRECT):** "お釣り400円と領収書、鍵をお渡しいたします。ごゆっくりお寛ぎください。"
  - *Arti (ID):* "Ini kembalian ¥400, struk, dan kunci kamar Anda. Silakan beristirahat nyaman."
- **B (`wdc3-baito` | DISTRACTOR):** "ちょうど400円のお返しになります。鍵の方もどうぞ。"
  - *Arti (ID):* "Uang kembaliannya menjadi ¥400 ya. Ini bagian kuncinya juga."
  - *Feedback (JA/ID):* "【バイト敬語】「お返しになります」「鍵の方」を避け、「お返しでございます」と上品にご案内しましょう。 | "お返しになります" dan "鍵の方" menggunakan pola Baito Keigo. Gunakan "お返しでございます"."
- **C (`wdc3-sonkeigo` | DISTRACTOR):** "400円のお釣りを頂戴いたしました。お部屋でお休みくださいませ。"
  - *Arti (ID):* "Saya menerima (terbalik!) kembalian ¥400. Silakan istirahat."
  - *Feedback (JA/ID):* "【謙譲語の方向ミス】お釣りを渡す場面で「頂戴いたしました」と言うと逆の意味になります。「お返しでございます」を使いましょう。 | "頂戴いたしました" berarti Anda yang menerima uang dari tamu, padahal Anda sedang menyerahkan kembalian ("お返しでございます")."

### Template: `scn-early-checkin`

#### Turn 1 (`step-1`)
- **Guest (JA):** "こんにちは。15時より早く着いてしまったのですが、今すぐお部屋に入れますか？難しければ荷物だけ預けたいです。"
  - *Arti (ID):* "Selamat siang. Saya tiba lebih awal sebelum jam 15:00, apakah bisa langsung masuk kamar? Jika belum bisa, saya ingin menitipkan tas saja."
- **A (`ec-keigo` | CORRECT):** "清掃状況を確認いたしますので、お名前をお伺いできますか。"
  - *Arti (ID):* "Selamat datang. Saya periksa status pembersihan kamar, boleh saya tahu nama Anda?"
- **B (`ec-baito` | DISTRACTOR):** "清掃の方がまだかもしれず、お荷物お預かりしてもよろしかったでしょうか。"
  - *Arti (ID):* "Selamat datang. Pembersihannya mungkin belum selesai, boleh saya titip tasnya tadi?"
  - *Feedback (JA/ID):* "【バイト敬語】PMS確認前の「清掃の方」「よろしかったでしょうか」は不適切です。 | Menggunakan "清掃の方" dan "〜よろしかったでしょうか" sebelum memeriksa PMS terlebih dahulu."
- **C (`ec-sop-blind` | DISTRACTOR):** "15時前のチェックインはお断りしております。ロビーでお待ちください。"
  - *Arti (ID):* "Karena belum jam 15:00, kami menolak check-in awal. Silakan tunggu di lobi."
  - *Feedback (JA/ID):* "【接客SOP違反】まずPMSで清掃状況を確認し、入室不可の場合でもお荷物預かりサービスをご提案するのがホテルの基本です。 | Resepsionis harus mengecek status kamar di PMS dulu dan menawarkan layanan penitipan bagasi (荷物預かり), bukan menolak mentah-mentah."

#### Turn 2 (`step-open-2`)
- **Guest (JA):** "{guest_name}と申します。もし清掃中なら荷物を預けられますか？"
  - *Arti (ID):* "Nama saya {guest_name}. Jika masih dibersihkan, bisakah saya titip tas?"
- **A (`ec1b-keigo` | CORRECT):** "はい、清掃中の場合はお荷物をお預かりいたします。身分証をお願いできますか。"
  - *Arti (ID):* "Ya, jika masih dibersihkan kami titipkan tasnya. Boleh saya lihat identitas Anda?"
- **B (`ec1b-baito` | DISTRACTOR):** "はい、荷物の方預かりますので身分証の方もどうぞ。"
  - *Arti (ID):* "Ya, bagian tasnya saya titip, bagian identitasnya juga silakan."
  - *Feedback (JA/ID):* "【バイト敬語】「〜の方」の連発はフロント接客として不適切です。 | Pengulangan "〜の方" tidak sopan di front desk."
- **C (`ec1b-sonkeigo` | DISTRACTOR):** "はい、私が身分証をご提示いたしますのでお待ちください。"
  - *Arti (ID):* "Ya, saya yang akan menunjukkan identitas Anda (terbalik!)."
  - *Feedback (JA/ID):* "【方向ミス】身分証を提示していただくのはお客様ですので、「ご提示いただけますでしょうか」を使いましょう。 | Gunakan "ご提示いただけますでしょうか" agar tamu yang menunjukkan identitasnya."

#### Turn 3 (`step-2`)
- **Guest (JA):** "予約している部屋はもう清掃終わっていますか？まだなら荷物をお願いします。"
  - *Arti (ID):* "Apakah kamar yang saya pesan sudah selesai dibersihkan? Kalau belum, tolong titipkan tas saya."

#### Turn 4 (`step-3`)
- **Guest (JA):** "（荷物預かり証のお渡しを待っている…）"
  - *Arti (ID):* "(Menunggu tiket penitipan bagasi dari staf...)"
- **A (`ec3-keigo` | CORRECT):** "お荷物は大切にお預かりいたしました。こちらが引換券でございます。"
  - *Arti (ID):* "Bagasi Anda kami simpan dengan baik. Ini tiket penitipan Anda."
- **B (`ec3-baito` | DISTRACTOR):** "お荷物の方、お預かりになります。"
  - *Arti (ID):* "Bagian tasnya menjadi dititip ya."
  - *Feedback (JA/ID):* "【バイト敬語】「お荷物の方」「お預かりになります」は誤りです。「大切にお預かりいたしました」を使いましょう。 | "お荷物の方" dan "お預かりになります" salah bentuk. Gunakan "大切にお預かりいたしました"."
- **C (`ec3-sonkeigo` | DISTRACTOR):** "お荷物を頂戴いたしました。引換券をお預かりします。"
  - *Arti (ID):* "Saya menerima tas dan menahan tiketnya (terbalik!)."
  - *Feedback (JA/ID):* "【方向ミス】お預かり証（引換券）はお客様にお渡しするものです。「こちらが引換券でございます」と伝えましょう。 | Tiket penitipan diserahkan ke tamu ("こちらが引換券でございます")."

#### Turn 5 (`step-close-2`)
- **Guest (JA):** "15時頃に戻ってきたらすぐチェックインできますか？"
  - *Arti (ID):* "Kalau saya kembali sekitar jam 15:00 bisa langsung check-in?"
- **A (`ec3b-keigo` | CORRECT):** "はい、15時にお戻りの際は引換券をご提示くださいませ。いってらっしゃいませ。"
  - *Arti (ID):* "Ya, saat kembali pukul 15:00 silakan tunjukkan tiket ini. Selamat beraktivitas."
- **B (`ec3b-baito` | DISTRACTOR):** "はい、15時に来てくださいね！いってらっしゃい。"
  - *Arti (ID):* "Ya, silakan datang jam 15:00 ya! Selamat jalan."
  - *Feedback (JA/ID):* "【説明不足・口調】引換券の提示案内が抜けており、「来てくださいね」もくだけすぎています。 | Tidak mengingatkan tiket penukaran dan bahasa kurang sopan ("来てくださいね")."
- **C (`ec3b-sonkeigo` | DISTRACTOR):** "はい、15時に私がお戻りいたします。"
  - *Arti (ID):* "Ya, pukul 15:00 saya yang akan kembali (subjek salah!)."
  - *Feedback (JA/ID):* "【謙譲語・主語ミス】「お戻りいたします」では自分が戻る意味になってしまいます。お客様に対しては「お戻りの際は」を使います。 | "お戻りいたします" berarti staf yang akan kembali! Untuk tamu, gunakan "お戻りの際は"."

## Shift 7

### Template: `scn-foreign-passport-law`

#### Turn 1 (`step-1`)
- **Guest (JA):** "すみません、チェックインをお願いします。どうしてパスポートのコピーが必要なのですか？"
  - *Arti (ID):* "Permisi, saya ingin check-in. Kenapa fotokopi paspor saya diperlukan ya?"
- **A (`fpl-keigo` | CORRECT):** "ご不安をおかけし申し訳ございません。日本の旅館業法の規定でございます。"
  - *Arti (ID):* "Mohon maaf jika membuat khawatir. Hal ini merupakan ketentuan UU Perhotelan Jepang."
- **B (`fpl-baito` | DISTRACTOR):** "ホテルのルールの方で決まっておりますので、よろしかったでしょうか。"
  - *Arti (ID):* "Sudah ditentukan di bagian aturan hotel ya, apakah oke tadi?"
  - *Feedback (JA/ID):* "【バイト敬語】「〜の方」「よろしかったでしょうか」が多用されており、旅館業法という正式な理由の説明も抜けています。 | Memakai "〜の方" dan "〜よろしかったでしょうか", serta tidak menjelaskan alasan resmi (旅館業法)."
- **C (`fpl-sonkeigo` | DISTRACTOR):** "日本の法律でございますので、私がパスポートを拝見になられます。"
  - *Arti (ID):* "Karena hukum Jepang, saya melihat (campuran salah) paspornya."
  - *Feedback (JA/ID):* "【謙譲語と尊敬語の混同】「拝見」に「〜になられます」は結び付きません。「拝見いたします」を使いましょう。 | Jangan gabungkan "拝見 (Kenjougo)" dengan "〜になられます (Sonkeigo)". Gunakan "拝見いたします"."

#### Turn 2 (`step-open-2`)
- **Guest (JA):** "個人情報は厳重に管理されますか？"
  - *Arti (ID):* "Apakah data pribadi saya akan dijaga dengan ketat?"
- **A (`fpl1b-keigo` | CORRECT):** "はい、厳重に保管いたします。パスポートをご提示いただけますでしょうか。"
  - *Arti (ID):* "Ya, kami simpan dengan sangat ketat. Bolehkah saya melihat paspor Anda?"
- **B (`fpl1b-baito` | DISTRACTOR):** "はい、ちゃんとしてますのでパスポートの方もらってもいいですか？"
  - *Arti (ID):* "Ya aman kok, boleh saya ambil bagian paspornya?"
  - *Feedback (JA/ID):* "【口調が軽い】「ちゃんとしてます」「〜の方もらって」では個人情報保護への安心感を与えられません。 | "ちゃんとしてます" dan "〜の方もらって" tidak meyakinkan tamu asing."
- **C (`fpl1b-sop` | DISTRACTOR):** "ご心配でしたら今回は確認なしで結構でございます。"
  - *Arti (ID):* "Jika khawatir, kali ini tidak usah diperiksa paspornya."
  - *Feedback (JA/ID):* "【法令・SOP違反】旅館業法に基づく訪日外国人のお客様のパスポート確認・写し取得は義務であり、省略できません。 | Pemeriksaan dan salinan paspor tamu asing diwajibkan oleh UU Perhotelan Jepang (旅館業法), tidak boleh dilewati."

#### Turn 3 (`step-2`)
- **Guest (JA):** "禁煙のダブルルームを事前決済で予約しています。"
  - *Arti (ID):* "Saya memesan kamar Double Non-Smoking secara Pre-paid."

#### Turn 4 (`step-3`)
- **Guest (JA):** "（パスポートのご返却とルームキーのお渡しを待っている…）"
  - *Arti (ID):* "(Menunggu pengembalian paspor & penyerahan kunci kamar dari staf...)"
- **A (`fpl3-keigo` | CORRECT):** "ご協力ありがとうございます。パスポートとルームキーをお返しいたします。"
  - *Arti (ID):* "Terima kasih atas kerja samanya. Ini paspor dan kunci kamar Anda."
- **B (`fpl3-baito` | DISTRACTOR):** "こちらパスポートのお返しになります。鍵もどうぞ。"
  - *Arti (ID):* "Ini menjadi pengembalian paspor Anda. Ini kuncinya juga."
  - *Feedback (JA/ID):* "【バイト敬語】「お返しになります」ではなく「お返しいたします」を使いましょう。 | "お返しになります" adalah Baito Keigo. Gunakan "お返しいたします"."
- **C (`fpl3-sonkeigo` | DISTRACTOR):** "パスポートをお戻し申し上げられます。"
  - *Arti (ID):* "Saya kembalikan (campuran salah) paspor Anda."
  - *Feedback (JA/ID):* "【謙譲語と尊敬語の混同】「お戻し申し上げられます」は誤用です。「お返しいたします」を使いましょう。 | Gunakan "お返しいたします" untuk mengembalikan paspor tamu."

#### Turn 5 (`step-close-2`)
- **Guest (JA):** "エレベーターはフロントの右手で合っていますか？"
  - *Arti (ID):* "Apakah liftnya ada di sebelah kanan front desk?"
- **A (`fpl3b-keigo` | CORRECT):** "はい、左様でございます。日本でのご滞在をどうぞお楽しみくださいませ。"
  - *Arti (ID):* "Ya, benar sekali. Selamat menikmati masa tinggal Anda di Jepang."
- **B (`fpl3b-baito` | DISTRACTOR):** "はい、そっちの方です！どうぞお楽しみくださいね。"
  - *Arti (ID):* "Ya, sebelah situ ya! Selamat menikmati ya."
  - *Feedback (JA/ID):* "【口調が軽い】「そっちの方」は不適切です。「左様でございます」を使いましょう。 | "そっちの方" terlalu santai. Gunakan "左様でございます" dan sapaan hangat yang sopan."
- **C (`fpl3b-sonkeigo` | DISTRACTOR):** "はい、私が日本でのご滞在をお楽しみいたします。"
  - *Arti (ID):* "Ya, saya yang akan menikmati masa tinggal di Jepang (subjek salah!)."
  - *Feedback (JA/ID):* "【謙譲語と尊敬語の混同】お客様に旅の楽しみを願う表現は「お楽しみいたします」ではなく「お楽しみくださいませ」です。 | Gunakan "お楽しみくださいませ" untuk mendoakan tamu, bukan "お楽しみいたします"."

### Template: `scn-stay-extension`

#### Turn 1 (`step-1`)
- **Guest (JA):** "おはようございます。急に出張が延びてしまいまして、このまま同じ部屋にもう1泊延泊できますか？"
  - *Arti (ID):* "Selamat pagi. Perjalanan dinas saya mendadak diperpanjang, apakah bisa memperpanjang 1 malam lagi di kamar yang sama?"
- **A (`ext-keigo` | CORRECT):** "おはようございます。同じお部屋の空き状況を確認いたします。"
  - *Arti (ID):* "Selamat pagi. Saya akan memeriksa ketersediaan kamar yang sama untuk Anda."
- **B (`ext-baito` | DISTRACTOR):** "おはようございます。延泊の方、確認してもよろしかったでしょうか。"
  - *Arti (ID):* "Selamat pagi. Untuk bagian perpanjangannya apakah boleh saya cek tadi?"
  - *Feedback (JA/ID):* "【バイト敬語】「延泊の方」「よろしかったでしょうか」を避け、「空き状況を確認いたします」とスマートに答えましょう。 | "延泊の方" dan "〜よろしかったでしょうか" tidak profesional. Gunakan "空き状況を確認いたします"."
- **C (`ext-sonkeigo` | DISTRACTOR):** "おはようございます。私が延泊の手続きをおっしゃいますのでお待ちください。"
  - *Arti (ID):* "Selamat pagi. Saya sendiri mengucapkan (kata hormat untuk tamu) prosedur perpanjangan."
  - *Feedback (JA/ID):* "【尊敬語と謙譲語の混同】「おっしゃいます」はお客様・目上の方の発言に使う言葉で、スタッフ自身の対応には使えません。 | "おっしゃいます" hanya untuk perkataan tamu/atasan, tidak bisa dipakai untuk tindakan staf sendiri."

#### Turn 2 (`step-open-2`)
- **Guest (JA):** "明日までこのまま延長することは可能でしょうか。"
  - *Arti (ID):* "Apakah memungkinkan untuk memperpanjang sampai besok?"
- **A (`ext1b-keigo` | CORRECT):** "はい、同じお部屋でご延泊を承れます。少々お待ちくださいませ。"
  - *Arti (ID):* "Ya, Anda dapat memperpanjang di kamar yang sama. Mohon tunggu sebentar."
- **B (`ext1b-baito` | DISTRACTOR):** "はい、その部屋の方で延長オッケーになりますよ！"
  - *Arti (ID):* "Ya, bagian kamar itu menjadi oke untuk diperpanjang kok!"
  - *Feedback (JA/ID):* "【口調が軽い】「オッケーになります」は不適切です。「ご延泊を承れます」を使いましょう。 | "オッケーになります" terlalu santai. Gunakan "ご延泊を承れます"."
- **C (`ext1b-sop` | DISTRACTOR):** "延泊はすべて一旦チェックアウトが必要でございます。"
  - *Arti (ID):* "Semua perpanjangan wajib check-out terlebih dahulu sementara."
  - *Feedback (JA/ID):* "【PMS手順ミス】301号室は一旦チェックアウトせず、そのまま「+1泊延長」処理が可能です。 | Kamar 301 bisa langsung diperpanjang (+1泊延長) tanpa perlu check-out sementara."

#### Turn 3 (`step-calc`)
- **Guest (JA):** "そのまま同じシングルルームを1泊追加すると、おいくらになりますか？"
  - *Arti (ID):* "Jika menambah 1 malam di kamar Single yang sama, berapa biayanya?"
- **A (`extc-keigo` | CORRECT):** "同じシングルルームの1泊延泊料金は9,800円でございます。"
  - *Arti (ID):* "Tarif perpanjangan 1 malam untuk kamar Single yang sama adalah ¥9,800."
- **B (`extc-baito` | DISTRACTOR):** "1泊追加の方が9,800円になりますがよろしかったでしょうか。"
  - *Arti (ID):* "Untuk bagian tambahan 1 malamnya menjadi ¥9,800, apakah oke tadi?"
  - *Feedback (JA/ID):* "【バイト敬語】「〜の方」「〜になります」「よろしかったでしょうか」を控え、「9,800円でございます」を使いましょう。 | "〜の方", "〜になります", dan "〜よろしかったでしょうか" tidak profesional. Gunakan "9,800円でございます"."
- **C (`extc-wrong-math` | DISTRACTOR):** "延泊ですので特別に1泊5,000円だけお支払いくださいませ。"
  - *Arti (ID):* "Karena perpanjangan, khusus Anda cukup membayar ¥5,000 untuk 1 malam."
  - *Feedback (JA/ID):* "【料金計算ミス】シングルの正規料金は1泊9,800円です。根拠のない割引料金（5,000円）を案内してはいけません。 | Tarif resmi Single Room adalah ¥9,800/malam, staf tidak boleh mengarang harga diskon ¥5,000."

#### Turn 4 (`step-calc-2`)
- **Guest (JA):** "9,800円は今クレジットカードで精算しますか？"
  - *Arti (ID):* "Apakah ¥9,800 ini saya bayar dengan kartu kredit sekarang?"
- **A (`extc2-keigo` | CORRECT):** "はい、クレジットカードでのご精算をただいま承ります。"
  - *Arti (ID):* "Ya, kami proses pembayaran dengan kartu kredit Anda sekarang."
- **B (`extc2-baito` | DISTRACTOR):** "はい、カードの方で切っちゃってもよろしかったでしょうか。"
  - *Arti (ID):* "Ya, boleh digesek saja bagian kartunya tadi?"
  - *Feedback (JA/ID):* "【バイト敬語】「カードの方で切っちゃって」は不適切です。「ご精算を承ります」を使いましょう。 | "カードの方で切っちゃって" tidak sopan di hotel."
- **C (`extc2-sonkeigo` | DISTRACTOR):** "はい、私がカードをお支払いになられます。"
  - *Arti (ID):* "Ya, saya yang akan membayar (bentuk hormat) kartu Anda."
  - *Feedback (JA/ID):* "【主語ミス】支払うのはお客様ですので、「ご精算を承ります」を使いましょう。 | Tamu yang membayar; gunakan "ご精算を承ります"."

#### Turn 5 (`step-2`)
- **Guest (JA):** "クレジットカードでお願いします。"
  - *Arti (ID):* "Mohon proses dengan kartu kredit."

#### Turn 6 (`step-3`)
- **Guest (JA):** "（延泊手続きの完了案内を待っている…）"
  - *Arti (ID):* "(Menunggu konfirmasi selesai perpanjangan & penyerahan struk dari staf...)"
- **A (`ext3-keigo` | CORRECT):** "ご延泊と精算が完了いたしました。領収書をお渡しいたします。"
  - *Arti (ID):* "Perpanjangan menginap dan pembayaran selesai. Ini struk Anda."
- **B (`ext3-baito` | DISTRACTOR):** "延泊の方、登録になりましたのでごゆっくりどうぞ。"
  - *Arti (ID):* "Bagian perpanjangannya sudah menjadi terdaftar, silakan santai."
  - *Feedback (JA/ID):* "【バイト敬語】「〜の方」「登録になりました」はホテル公式の結びとして不適切です。 | "〜の方" dan "登録になりました" tidak standar di hotel resmi."
- **C (`ext3-sonkeigo` | DISTRACTOR):** "ご延泊が完了いたしました。本日も私がゆっくりお寛ぎいたします。"
  - *Arti (ID):* "Perpanjangan selesai. Hari ini juga saya bersantai (merendahkan diri)."
  - *Feedback (JA/ID):* "【謙譲語と尊敬語の混同】お客様へ「お寛ぎいたします」と自らの動作を表す言葉を向けるのは誤りです。「お寛ぎくださいませ」を使いましょう。 | Jangan memakai "お寛ぎいたします" untuk mendoakan tamu."

## Shift 8

### Template: `scn-forgotten-item`

#### Turn 1 (`step-1`)
- **Guest (JA):** "すみません、今朝チェックアウトした者ですが、部屋に充電器を忘れたかもしれません…"
  - *Arti (ID):* "Permisi, saya tamu yang check-out tadi pagi. Sepertinya charger saya tertinggal di kamar..."
- **A (`fi-keigo` | CORRECT):** "お待たせいたしました。お忘れ物でございますね。お名前をお伺いできますか。"
  - *Arti (ID):* "Terima kasih telah menunggu. Mengenai barang tertinggal ya. Boleh saya tahu nama Anda?"
- **B (`fi-baito` | DISTRACTOR):** "お忘れ物の方、確認してもよろしかったでしょうか。"
  - *Arti (ID):* "Bagian barang tertinggalnya boleh saya cek tadi?"
  - *Feedback (JA/ID):* "【バイト敬語】「お忘れ物の方」「よろしかったでしょうか」は不適切です。 | "〜の方" dan "〜よろしかったでしょうか" tidak profesional."
- **C (`fi-sonkeigo` | DISTRACTOR):** "お忘れ物を私が拝見なされますのでお待ちください。"
  - *Arti (ID):* "Saya melihat (campuran salah) barang tertinggalnya, tunggu sebentar."
  - *Feedback (JA/ID):* "【尊敬語と謙譲語の混同】「拝見なされます」は誤用です。スタッフの確認には「お調べいたします」「確認いたします」を使いましょう。 | Gunakan "お調べいたします" atau "確認いたします", bukan "拝見なされます"."

#### Turn 2 (`step-open-2`)
- **Guest (JA):** "201号室の{guest_name}です。届いていればすぐ返してもらえますか？"
  - *Arti (ID):* "Saya {guest_name} dari kamar 201. Kalau sudah ditemukan bisakah langsung dikembalikan?"
- **A (`fi1b-keigo` | CORRECT):** "ご本人確認とお調べのため、身分証明書をご提示いただけますでしょうか。"
  - *Arti (ID):* "Untuk verifikasi identitas dan pengecekan, bolehkah Anda menunjukkan kartu identitas?"
- **B (`fi1b-sop-nocheck` | DISTRACTOR):** "あ、白い充電器なら届いています！確認なしですぐお渡ししますね。"
  - *Arti (ID):* "Oh, charger putih ada kok! Saya kasih langsung tanpa cek identitas ya."
  - *Feedback (JA/ID):* "【遺失物SOP違反】お名前・本人確認を済ませる前に遺失物の特徴を伝えたり引き渡したりすると、別人に誤交付する重大事故につながります。 | Sebelum menyebutkan detail barang temuan atau menyerahkannya, staf WAJIB memverifikasi nama/ID agar barang tidak diserahkan ke orang yang salah!"
- **C (`fi1b-sonkeigo` | DISTRACTOR):** "かしこまりました。私が身分証をご提示いたします。"
  - *Arti (ID):* "Baik. Saya yang akan menunjukkan identitas Anda (terbalik!)."
  - *Feedback (JA/ID):* "【方向ミス】身分証を提示していただくのはお客様です。「ご提示いただけますでしょうか」を使いましょう。 | Gunakan "ご提示いただけますでしょうか" agar tamu yang menunjukkan identitasnya."

#### Turn 3 (`step-2`)
- **Guest (JA):** "見つかっていればいいのですが…"
  - *Arti (ID):* "Semoga saja sudah ditemukan..."

#### Turn 4 (`step-3`)
- **Guest (JA):** "（確認結果とお忘れ物のお渡しを待っている…）"
  - *Arti (ID):* "(Menunggu hasil pengecekan & penyerahan barang tertinggal dari staf...)"
- **A (`fi3-keigo` | CORRECT):** "お待たせいたしました。充電器が無事に見つかりましたのでお返しいたします。"
  - *Arti (ID):* "Terima kasih telah menunggu. Charger Anda ditemukan, ini saya kembalikan."
- **B (`fi3-baito` | DISTRACTOR):** "こちらお忘れ物になります。見つかって良かったですね。"
  - *Arti (ID):* "Ini menjadi barang tertinggal Anda. Untung ketemu ya."
  - *Feedback (JA/ID):* "【バイト敬語】お客様の所持品をお渡しする際に「〜になります」は不適切です。「お忘れ物でございます」を用いましょう。 | "〜になります" kurang tepat untuk menyerahkan barang milik tamu. Gunakan "お忘れ物でございます"."
- **C (`fi3-sonkeigo` | DISTRACTOR):** "充電器を私が頂戴いたしました。"
  - *Arti (ID):* "Saya menerima (terbalik!) charger Anda."
  - *Feedback (JA/ID):* "【方向ミス】お客様へお品物を戻す際は「お返しいたします」を使いましょう。 | Gunakan "お返しいたします" saat mengembalikan barang milik tamu."

#### Turn 5 (`step-close-2`)
- **Guest (JA):** "本当に助かりました。ではこれで失礼しますね。"
  - *Arti (ID):* "Sangat terbantu sekali. Kalau begitu saya permisi dulu."
- **A (`fi3b-keigo` | CORRECT):** "お気をつけてお帰りくださいませ。またのお越しをお待ちしております。"
  - *Arti (ID):* "Hati-hati dalam perjalanan pulang. Kami nantikan kedatangan Anda kembali."
- **B (`fi3b-baito` | DISTRACTOR):** "はーい、またのご来店お待ちしてまーす！"
  - *Arti (ID):* "Ya, kami tunggu kedatangan di toko lagi ya!"
  - *Feedback (JA/ID):* "【接客用語ミス】「ご来店」は店舗用のためホテルでは誤用です。「またのお越しをお待ちしております」を使いましょう。 | "ご来店" untuk toko, bukan hotel; akhiran santai juga tidak tepat."
- **C (`fi3b-sonkeigo` | DISTRACTOR):** "見つかりまして幸いです。またお忘れになられますのをお待ちしております。"
  - *Arti (ID):* "Untung ketemu. Kami menunggu Anda lupa lagi (makna keliru!)."
  - *Feedback (JA/ID):* "【重大な意味の誤り】「またお忘れになるのをお待ちしております」は極めて失礼です！「またのお越しをお待ちしております」と伝えましょう。 | Mengatakan menunggu tamu "lupa lagi" sangat tidak sopan! Ucapkan "またのお越しをお待ちしております"."

### Template: `scn-hakuba-twin-compare`

#### Turn 1 (`step-1`)
- **Guest (JA):** "すみません、アルプスホテル白馬で2泊したいのですが、ツインとクラシックツインの違いは何ですか？"
  - *Arti (ID):* "Permisi, saya ingin memesan kamar 2 malam di Alps Hotel Hakuba. Apa bedanya Twin dan Classic Twin?"
- **A (`hk1-keigo` | CORRECT):** "ツインは6万円、禁煙・朝食付きクラシックは8万円でございます。"
  - *Arti (ID):* "Twin tarifnya ¥60,000, sedangkan Classic (Non-Smoking + Sarapan) ¥80,000."
- **B (`hk1-baito` | DISTRACTOR):** "ツインの方6万円、クラシックの方8万円になりますがよろしかったですか。"
  - *Arti (ID):* "Bagian Twin menjadi ¥60,000, lalu Classic menjadi ¥80,000, apakah oke tadi?"
  - *Feedback (JA/ID):* "【バイト敬語・説明不足】「〜の方」「〜になります」が多用され、肝心の違い（禁煙・朝食付）の説明も漏れています。 | Pengulangan "〜の方", "〜になります", dan lupa menjelaskan fasilitas pembedanya (禁煙・朝食付き)."
- **C (`hk1-sonkeigo` | DISTRACTOR):** "私がご朝食をお召し上がりになられますので8万円でございます。"
  - *Arti (ID):* "Saya sendiri yang menyantap (Sonkeigo untuk staf!) sarapannya, tarifnya ¥80,000."
  - *Feedback (JA/ID):* "【尊敬語と謙譲語の混同】「お召し上がりになられます」はお客様への敬語であり、自分の行動（「私が」）には使えません。 | "お召し上がりになられます" adalah bentuk hormat untuk tamu makan, bukan staf ("私が")."

#### Turn 2 (`step-open-2`)
- **Guest (JA):** "クラシックツイン2泊を予約したいのですが、登録には何が必要ですか？"
  - *Arti (ID):* "Saya ingin pesan Classic Twin 2 malam, apa yang perlu ditunjukkan untuk pendaftaran?"
- **A (`hk1b-keigo` | CORRECT):** "かしこまりました。ご登録のため身分証明書を拝見できますでしょうか。"
  - *Arti (ID):* "Baik, untuk pendaftaran bolehkah saya melihat kartu identitas Anda?"
- **B (`hk1b-baito` | DISTRACTOR):** "了解です！登録の方、免許証とか見せてもらえます？"
  - *Arti (ID):* "Siap! Bagian daftarnya boleh lihat SIM atau semacamnya?"
  - *Feedback (JA/ID):* "【口調が軽い】「了解です」「免許証とか」はホテルフロントの表現として不適切です。 | "了解です" dan "免許証とか" tidak cocok untuk front desk hotel."
- **C (`hk1b-sop` | DISTRACTOR):** "お名前だけで十分ですので、身分証の確認は不要でございます。"
  - *Arti (ID):* "Cukup nama saja, pemeriksaan kartu identitas tidak diperlukan."
  - *Feedback (JA/ID):* "【本人確認SOP】新規予約登録時は「本人確認」画面でお客様の身分証を照合する手順が必須です。 | Verifikasi kartu identitas tamu di 本人確認 wajib dilakukan untuk registrasi reservasi baru."

#### Turn 3 (`step-calc`)
- **Guest (JA):** "クラシックツイン2泊ですと、デポジットなしで合計おいくらになりますか？"
  - *Arti (ID):* "Untuk Classic Twin 2 malam tanpa deposit, total biayanya menjadi berapa ya?"
- **A (`hk1c-keigo` | CORRECT):** "1泊8万円で2泊合計160,000円でございます。保証金は不要です。"
  - *Arti (ID):* "¥80,000/malam jadi total 2 malam ¥160,000. Tanpa deposit."
- **B (`hk1c-math` | DISTRACTOR):** "1泊8万円ですので、2泊で合計140,000円でございます。"
  - *Arti (ID):* "Classic Twin ¥80,000/malam, jadi total 2 malam adalah ¥140,000."
  - *Feedback (JA/ID):* "【料金計算ミス】2泊 × 80,000円 ＝ 160,000円です（140,000円ではありません）。 | 2 malam × ¥80,000 = ¥160,000, bukan ¥140,000!"
- **C (`hk1c-baito` | DISTRACTOR):** "クラシックの方、160,000円になりますがよろしかったでしょうか。"
  - *Arti (ID):* "Bagian Classic Twin-nya menjadi ¥160,000, apakah oke tadi?"
  - *Feedback (JA/ID):* "【バイト敬語】予約受付の場面で「〜の方」「〜になります」「よろしかったでしょうか」を使うのは不適切です。 | "〜の方", "〜になります", dan "〜よろしかったでしょうか" tidak cocok di meja reservasi hotel."

#### Turn 4 (`step-calc-2`)
- **Guest (JA):** "当日の到着予定と支払い方法もお伝えした方がいいですか？"
  - *Arti (ID):* "Apakah saya perlu menginformasikan perkiraan jam tiba dan metode pembayaran juga?"
- **A (`hk1c2-keigo` | CORRECT):** "はい、ご到着予定時刻とお支払い方法をお伺いできますでしょうか。"
  - *Arti (ID):* "Ya, bolehkah saya mencatat perkiraan jam tiba dan metode pembayaran Anda?"
- **B (`hk1c2-baito` | DISTRACTOR):** "到着は何時頃になります？カードの方で大丈夫ですか？"
  - *Arti (ID):* "Tiba kira-kira jam berapa? Bagian kartunya aman kok kan?"
  - *Feedback (JA/ID):* "【バイト敬語】「〜になります」「カードの方で大丈夫」はくだけすぎています。 | "〜になります" dan "カードの方で大丈夫" kurang sopan."
- **C (`hk1c2-sonkeigo` | DISTRACTOR):** "何時に私どもがご到着なさいますか？お伺いいたします。"
  - *Arti (ID):* "Jam berapa kami sendiri (subjek terbalik!) akan tiba?"
  - *Feedback (JA/ID):* "【主語ミス】ご到着されるのはお客様ですので、「私ども」と「ご到着なさいます」を併用してはいけません。 | Tamu yang tiba; jangan pakai "私どもが" bersama "ご到着なさいます"."

#### Turn 5 (`step-2`)
- **Guest (JA):** "クラシックツイン2泊で、カード精算をお願いいたします。"
  - *Arti (ID):* "Classic Twin 2 malam ya, mohon diproses pembayarannya dengan kartu."

#### Turn 6 (`step-3`)
- **Guest (JA):** "（クラシックツイン予約の控えと到着案内を待っている…）"
  - *Arti (ID):* "Menunggu staf menyerahkan bukti reservasi Classic Twin dan menutup konfirmasi pemesanan..."
- **A (`hk1e-keigo` | CORRECT):** "ご予約確認書をお渡しいたします。15時のお越しをお待ちしております。"
  - *Arti (ID):* "Berikut konfirmasi reservasi Anda. Kami nantikan kedatangan Anda pukul 15:00."
- **B (`hk1e-baito` | DISTRACTOR):** "予約の方、登録になりました！当日よろしくお願いします。"
  - *Arti (ID):* "Bagian reservasinya sudah menjadi terdaftar! Mohon kerja samanya nanti."
  - *Feedback (JA/ID):* "【バイト敬語】「予約の方」「〜になります」は小売店の接客表現のようで予約完了の挨拶に不向きです。 | "予約の方" dan "〜になります" terdengar seperti kasir toko, bukan reservasi hotel resmi."
- **C (`hk1e-sonkeigo` | DISTRACTOR):** "私どもが当日ご到着なさいます。確認書をどうぞ。"
  - *Arti (ID):* "Kami sendiri yang akan tiba pada hari H, silakan buktinya."
  - *Feedback (JA/ID):* "【尊敬語の主語ミス】「ご到着なさいます」はお客様の動作に使う語であり、「私ども」を主語にすることはできません。 | "ご到着なさいます" hanya untuk tamu, tidak boleh dipakai dengan subjek "私ども"."

## Shift 9

### Template: `scn-hakuba-deposit-booking`

#### Turn 1 (`step-1`)
- **Guest (JA):** "クラシックツインを2泊で予約したいのですが、デポジットは別にかかりますか？"
  - *Arti (ID):* "Saya ingin memesan Classic Twin untuk 2 malam, apakah ada biaya deposit terpisah?"
- **A (`hk2-keigo` | CORRECT):** "はい、1泊20,000円の保証金をお預かりしております。"
  - *Arti (ID):* "Ya, kami menitipkan deposit jaminan sebesar ¥20,000 per malam."
- **B (`hk2-baito` | DISTRACTOR):** "デポジットの方、1泊20,000円になりますが大丈夫ですか？"
  - *Arti (ID):* "Bagian deposit-nya menjadi ¥20,000 per malam, tidak masalah kan?"
  - *Feedback (JA/ID):* "【バイト敬語】保証金の説明に「〜の方」「〜になります」「大丈夫ですか」といった軽い表現はふさわしくありません。 | "〜の方", "〜になります", dan "大丈夫ですか" kurang formal untuk menjelaskan aturan uang jaminan."
- **C (`hk2-wrong-proc` | DISTRACTOR):** "保証金は1泊20,000円ですが、ホテルの手数料ですので戻りません。"
  - *Arti (ID):* "Depositnya ¥20,000/malam, dan ini biaya admin hotel jadi tidak kembali."
  - *Feedback (JA/ID):* "【デポジットSOP違反】保証金（デポジット）は返金不可の手数料ではありません。追加利用がなければチェックアウト時に全額返金する規定です。 | Deposit (保証金 / デポジット) BUKAN biaya admin hangus—deposit wajib dikembalikan atau dipotong sesuai pemakaian tambahan saat check-out!"

#### Turn 2 (`step-open-2`)
- **Guest (JA):** "追加利用がなければチェックアウト時に戻ってきますか？"
  - *Arti (ID):* "Jika tidak ada pemakaian tambahan, apakah uangnya kembali saat check-out?"
- **A (`hk2b-keigo` | CORRECT):** "はい、ご精算後に全額ご返金いたしますのでご安心くださいませ。"
  - *Arti (ID):* "Ya, akan kami kembalikan penuh setelah penyelesaian check-out, jadi silakan tenang."
- **B (`hk2b-baito` | DISTRACTOR):** "はい、使わなければそのまま返ってくる方になりますので安心です！"
  - *Arti (ID):* "Ya, kalau tidak dipakai jadi bagian yang kembali kok, aman!"
  - *Feedback (JA/ID):* "【バイト敬語】「返ってくる方になります」は不自然な接客表現です。 | "返ってくる方になります" tidak pantas untuk layanan hotel."
- **C (`hk2b-sonkeigo` | DISTRACTOR):** "はい、お客様から私が全額をご返金なさいます。"
  - *Arti (ID):* "Ya, saya sendiri mengembalikan (bentuk hormat untuk staf!) penuh."
  - *Feedback (JA/ID):* "【尊敬語と謙譲語の混同】自分側の返金動作に「ご返金なさいます」は使えません。「ご返金いたします」が正解です。 | Jangan gunakan "ご返金なさいます" untuk tindakan staf sendiri ("私が")."

#### Turn 3 (`step-calc`)
- **Guest (JA):** "クラシックツイン1泊8万円2泊と、デポジット2泊分で合計はおいくらですか？"
  - *Arti (ID):* "Untuk Classic Twin ¥80,000 selama 2 malam dan deposit 2 malam, berapa totalnya?"
- **A (`hk2c-keigo` | CORRECT):** "室料160,000円と保証金40,000円で計200,000円でございます。"
  - *Arti (ID):* "Kamar ¥160,000 ditambah deposit ¥40,000, sehingga totalnya ¥200,000."
- **B (`hk2c-math` | DISTRACTOR):** "室料160,000円とデポジット1泊20,000円で計180,000円です。"
  - *Arti (ID):* "Kamar ¥160,000 ditambah deposit 1 malam ¥20,000, jadi totalnya ¥180,000."
  - *Feedback (JA/ID):* "【デポジット計算ミス】保証金は1泊あたり20,000円のため、2泊で40,000円です。宿泊費160,000円＋保証金40,000円＝合計200,000円となります。 | Deposit adalah ¥20,000 PER MALAM × 2 malam = ¥40,000! Jadi ¥160,000 + ¥40,000 = ¥200,000."
- **C (`hk2c-baito` | DISTRACTOR):** "全部の方、200,000円になりますがよろしかったでしょうか。"
  - *Arti (ID):* "Untuk semua bagiannya menjadi ¥200,000, apakah oke tadi?"
  - *Feedback (JA/ID):* "【バイト敬語】「全部の方」「〜になります」「よろしかったでしょうか」の使用は避けましょう。 | Hindari "全部の方", "〜になります", dan "〜よろしかったでしょうか"."

#### Turn 4 (`step-calc-2`)
- **Guest (JA):** "200,000円はクレジットカードで支払えますか？"
  - *Arti (ID):* "Bisakah saya membayar ¥200,000 dengan kartu kredit?"
- **A (`hk2c2-keigo` | CORRECT):** "はい、クレジットカードで承ります。カードをお預かりいたします。"
  - *Arti (ID):* "Ya, kami proses dengan kartu kredit. Mohon izin kartu Anda."
- **B (`hk2c2-baito` | DISTRACTOR):** "はい、カードの方で切りますね！出してもらえますか？"
  - *Arti (ID):* "Ya, saya gesek bagian kartunya ya! Bisa dikeluarkan?"
  - *Feedback (JA/ID):* "【バイト敬語】「カードの方で切りますね」はホテル窓口に不向きです。 | "カードの方で切りますね" terlalu kasual untuk kasir hotel."
- **C (`hk2c2-sonkeigo` | DISTRACTOR):** "はい、私がカードをお支払いになられます。"
  - *Arti (ID):* "Ya, saya sendiri akan membayar (hormat!) kartu Anda."
  - *Feedback (JA/ID):* "【主語ミス】支払うのはお客様ですので、「クレジットカードで承ります」と案内しましょう。 | Tamu yang membayar; gunakan "クレジットカードで承ります"."

#### Turn 5 (`step-2`)
- **Guest (JA):** "それではこちらのカードで、2泊分の決済をお願いします。"
  - *Arti (ID):* "Kalau begitu mohon proses pembayaran untuk 2 malam dengan kartu ini."

#### Turn 6 (`step-3`)
- **Guest (JA):** "（領収書・デポジット明細のお渡しを待っている…）"
  - *Arti (ID):* "Menunggu staf menyerahkan rincian reservasi beserta bukti penitipan deposit ¥40,000..."
- **A (`hk2e-keigo` | CORRECT):** "ご宿泊と保証金の明細をお渡しいたします。大切にお持ちくださいませ。"
  - *Arti (ID):* "Berikut rincian kamar dan deposit Anda. Mohon disimpan dengan baik."
- **B (`hk2e-baito` | DISTRACTOR):** "こちらが明細の方になります。大切にしてくださいね。"
  - *Arti (ID):* "Yang ini menjadi bagian rinciannya. Dijaga baik-baik ya."
  - *Feedback (JA/ID):* "【バイト敬語】「明細の方になります」は誤用です。「明細をお渡しいたします」を使いましょう。 | "明細の方になります" adalah Baito Keigo. Gunakan "明細をお渡しいたします"."
- **C (`hk2e-sonkeigo` | DISTRACTOR):** "デポジットの明細をお預かりいたしますので、お休みください。"
  - *Arti (ID):* "Saya terima (arah terbalik!) rincian depositnya, selamat beristirahat."
  - *Feedback (JA/ID):* "【謙譲語の方向ミス】書類をお客様に渡す場面では「お預かりいたします」ではなく「お渡しいたします」を使用します。 | Saat menyerahkan dokumen ke tamu, gunakan "お渡しいたします", bukan "お預かりいたします"."

### Template: `scn-hakuba-mountain-view`

#### Turn 1 (`step-1`)
- **Guest (JA):** "こんにちは。高層階で静かな禁煙ツイン（山側）に2泊予約できますか？"
  - *Arti (ID):* "Halo. Bisakah saya memesan kamar Twin Non-Smoking tenang di lantai tinggi (Mountain View) untuk 2 malam?"
- **A (`hk3-keigo` | CORRECT):** "5階以上の静かなマウンテンビュー・禁煙ルームに空室がございます。"
  - *Arti (ID):* "Kamar Non-Smoking tenang dengan Mountain View di lantai 5 ke atas tersedia."
- **B (`hk3-sonkeigo` | DISTRACTOR):** "私が山をご覧になりまして、静かな部屋をお取りになられます。"
  - *Arti (ID):* "Saya melihat gunung (Sonkeigo keliru!) lalu Anda mengambil kamar yang tenang."
  - *Feedback (JA/ID):* "【尊敬語と謙譲語の混同】スタッフ自身の確認には「ご覧になる」は使えません。「空室がございます」が正解です。 | Jangan pakai "ご覧になる" untuk staf ("私が"). Gunakan "空室がございます"."
- **C (`hk3-wrong-proc` | DISTRACTOR):** "空いていますが、階数や景観は当日まで確約できません。"
  - *Arti (ID):* "Kamar tersedia, tapi lantai dan pemandangannya tidak bisa dipastikan sebelum hari H."
  - *Feedback (JA/ID):* "【予約SOP違反】必ずPMSの客室管理で5〜6階の空室状況を確認し、高層階・静かなお部屋のご希望を正確に記録しましょう。 | Cek rak kamar PMS untuk melihat kamar 5F–6F yang tersedia dan catat permintaan Mountain View dengan tepat!"

#### Turn 2 (`step-open-2`)
- **Guest (JA):** "こちらで宿泊登録を進めていただけますか？"
  - *Arti (ID):* "Bisakah saya lanjutkan pendaftaran reservasinya di sini?"
- **A (`hk3b-keigo` | CORRECT):** "はい、パスポートとご到着予定時刻をお伺いできますでしょうか。"
  - *Arti (ID):* "Ya, bolehkah saya melihat paspor dan mencatat perkiraan jam tiba Anda?"
- **B (`hk3b-baito` | DISTRACTOR):** "はい、パスポートの方と何時着かも教えてもらっていいですか？"
  - *Arti (ID):* "Ya, boleh beri tahu bagian paspor dan tiba jam berapa ya?"
  - *Feedback (JA/ID):* "【バイト敬語】「パスポートの方」は不適切です。「ご提示いただけますでしょうか」を使いましょう。 | "パスポートの方" dan bahasa santai kurang tepat di meja resepsionis."
- **C (`hk3b-sonkeigo` | DISTRACTOR):** "パスポートを私がご提示いたしまして、16時に参られます。"
  - *Arti (ID):* "Saya sendiri yang menunjukkan paspor (terbalik!) lalu pergi jam 16:00."
  - *Feedback (JA/ID):* "【方向・主語ミス】パスポートを提示していただくのはお客様ですので、「ご提示いただけますでしょうか」とお願いしましょう。 | Gunakan "パスポートをご提示いただけますでしょうか"."

#### Turn 3 (`step-calc`)
- **Guest (JA):** "ツイン・マウンテンビュー1泊6万円で2泊だと、合計はおいくらですか？"
  - *Arti (ID):* "Untuk Twin Mountain View ¥60,000/malam selama 2 malam, totalnya berapa ya?"
- **A (`hk3c-keigo` | CORRECT):** "1泊6万円でございますので、2泊で合計120,000円でございます。"
  - *Arti (ID):* "Tarifnya ¥60,000 per malam, jadi untuk 2 malam totalnya ¥120,000."
- **B (`hk3c-math` | DISTRACTOR):** "1泊60,000円ですので、2泊で合計100,000円でございます。"
  - *Arti (ID):* "Karena ¥60,000 per malam, untuk 2 malam totalnya ¥100,000."
  - *Feedback (JA/ID):* "【料金計算ミス】2泊 × 60,000円 ＝ 120,000円です（100,000円ではありません）。 | 2 malam × ¥60,000 = ¥120,000, bukan ¥100,000."
- **C (`hk3c-baito` | DISTRACTOR):** "2泊の方、120,000円になりますがよろしかったでしょうか。"
  - *Arti (ID):* "Bagian 2 malamnya menjadi ¥120,000, apakah oke tadi?"
  - *Feedback (JA/ID):* "【バイト敬語】「2泊の方」「〜になります」「よろしかったでしょうか」は予約窓口の表現として不適切です。 | Hindari "2泊の方", "〜になります", dan "〜よろしかったでしょうか"."

#### Turn 4 (`step-calc-2`)
- **Guest (JA):** "16時到着予定で、カード決済をお願いできますか？"
  - *Arti (ID):* "Bisakah dicatat tiba jam 16:00 dan diproses pembayaran kartu?"
- **A (`hk3c2-keigo` | CORRECT):** "はい、16時ご到着にて承ります。カードをお預かりいたします。"
  - *Arti (ID):* "Ya, kami catat kedatangan pukul 16:00. Mohon izin kartu kredit Anda."
- **B (`hk3c2-baito` | DISTRACTOR):** "はい、16時の方で登録しちゃいますね！カードどうぞ。"
  - *Arti (ID):* "Ya, langsung saya catat bagian jam 16:00 ya! Silakan kartunya."
  - *Feedback (JA/ID):* "【口調が軽い】「登録しちゃいますね」はホテルフロントの表現として不適切です。 | "登録しちゃいますね" terlalu santai di front desk."
- **C (`hk3c2-sonkeigo` | DISTRACTOR):** "16時に私がご到着いたしますのでカードをお願いします。"
  - *Arti (ID):* "Jam 16:00 saya sendiri akan tiba (subjek terbalik!), mohon kartunya."
  - *Feedback (JA/ID):* "【主語ミス】16時に到着されるのはお客様ですので、「16時のご到着にて承ります」を使いましょう。 | Gunakan "16時のご到着にて承ります"."

#### Turn 5 (`step-2`)
- **Guest (JA):** "高層階で静かな禁煙ルーム、カードで登録をお願いします。"
  - *Arti (ID):* "Tolong daftarkan kamar Non-Smoking tenang di lantai tinggi dan proses pakai kartu ya."

#### Turn 6 (`step-3`)
- **Guest (JA):** "（パスポートの返却とマウンテンビュー予約確認書を待っている…）"
  - *Arti (ID):* "Menunggu staf mengembalikan paspor, bukti reservasi Mountain View, dan menutup layanan..."
- **A (`hk3e-keigo` | CORRECT):** "パスポートと確認書をお返しいたします。16時にお待ちしております。"
  - *Arti (ID):* "Berikut paspor dan konfirmasi Anda. Kami nantikan pukul 16:00."
- **B (`hk3e-baito` | DISTRACTOR):** "パスポートの方、お返しになります。16時にお待ちしてますね。"
  - *Arti (ID):* "Bagian paspornya dikembalikan ya. Kami tunggu jam 16:00 ya."
  - *Feedback (JA/ID):* "【バイト敬語】「パスポートの方お返しになります」は不自然です。「パスポートをお返しいたします」を使いましょう。 | "パスポートの方お返しになります" menggunakan Baito Keigo. Gunakan "パスポートをお返しいたします"."
- **C (`hk3e-sonkeigo` | DISTRACTOR):** "パスポートをお預かりいたしましたので、16時に私がご到着なさいます。"
  - *Arti (ID):* "Paspor sudah saya terima (padahal dikembalikan!), jam 16:00 saya tiba."
  - *Feedback (JA/ID):* "【謙譲語の方向ミス】お客様のパスポートを戻す際は「お返しいたします」を使います。 | Gunakan "お返しいたします" saat mengembalikan paspor tamu."

### Template: `scn-hakuba-checkin-preauth`

#### Turn 1 (`step-1`)
- **Guest (JA):** "こんにちは、チェックインをお願いします。オンラインで事前に支払いを済ませています。"
  - *Arti (ID):* "Halo, saya ingin check-in. Saya sudah membayar kamar secara online di muka."
- **A (`hk4-keigo` | CORRECT):** "いらっしゃいませ。事前決済済みですね。パスポートを拝見できますか。"
  - *Arti (ID):* "Selamat datang. Pembayaran sudah lunas ya. Bolehkah saya memeriksa paspor Anda?"
- **B (`hk4-sonkeigo` | DISTRACTOR):** "パスポートを私がご覧になられますのでお出しくださいませ。"
  - *Arti (ID):* "Saya sendiri melihat paspor (Sonkeigo keliru!), silakan keluarkan."
  - *Feedback (JA/ID):* "【尊敬語と謙譲語の混同】「ご覧になられます」は主語が誤っています。「拝見いたします」を使いましょう。 | "ご覧になられます" salah subjek. Gunakan "拝見いたします"."
- **C (`hk4-wrong-proc` | DISTRACTOR):** "事前決済済みですのでパスポート確認は不要です。すぐ鍵をお渡しします。"
  - *Arti (ID):* "Karena sudah pre-paid, cek paspor tidak diperlukan. Langsung saya beri kuncinya."
  - *Feedback (JA/ID):* "【法令SOP違反】海外からのお客様のパスポート確認（旅館業法）は必須です。 | Paspor tamu asing WAJIB diperiksa sesuai 旅館業法!"

#### Turn 2 (`step-open-2`)
- **Guest (JA):** "パスポートと別にクレジットカードの提示も必要ですか？"
  - *Arti (ID):* "Selain paspor, apakah perlu menunjukkan kartu kredit juga?"
- **A (`hk4b-keigo` | CORRECT):** "はい、館内利用保証のためクレジットカードをご提示いただけますでしょうか。"
  - *Arti (ID):* "Ya, untuk jaminan pemakaian fasilitas hotel, bolehkah melihat kartu kredit Anda?"
- **B (`hk4b-baito` | DISTRACTOR):** "はい、カードの方も一応もらってもよろしかったでしょうか。"
  - *Arti (ID):* "Ya, boleh minta bagian kartunya sekalian tadi?"
  - *Feedback (JA/ID):* "【バイト敬語】「カードの方」「よろしかったでしょうか」を控え、目的を添えて丁寧にお願いしましょう。 | "カードの方" dan "よろしかったでしょうか" tidak profesional."
- **C (`hk4b-sop` | DISTRACTOR):** "事前決済済みですのでカードのご提示は一切不要でございます。"
  - *Arti (ID):* "Karena sudah pre-paid, kartu kredit sama sekali tidak diperlukan."
  - *Feedback (JA/ID):* "【フロントSOP違反】事前決済済でも、お部屋付け保証のためカード事前承認（プリオーソリ）の手続きは必須です。 | Properti mewajibkan Pre-Auth kartu kredit ¥20,000 untuk jaminan room charge."

#### Turn 3 (`step-calc`)
- **Guest (JA):** "カード事前承認（プリオーソリ）はおいくらで、何の保証ですか？"
  - *Arti (ID):* "Berapa nominal pre-authorization kartu kreditnya, dan untuk jaminan apa ya?"
- **A (`hk4c-keigo` | CORRECT):** "レストランやスキー利用の保証として20,000円を事前承認いたします。"
  - *Arti (ID):* "Kami menahan sementara ¥20,000 sebagai jaminan restoran dan rental ski."
- **B (`hk4c-math` | DISTRACTOR):** "事前決済済みですが、もう一度宿泊代160,000円を引き落としいたします。"
  - *Arti (ID):* "Walau sudah pre-paid, kami akan menagih ulang biaya menginap ¥160,000."
  - *Feedback (JA/ID):* "【会計手順ミス】事前決済済のお客様に宿泊代を二重請求してはいけません！プリオーソリ保証枠20,000円のみを処理します。 | Tamu Pre-paid TIDAK ditagih biaya kamar lagi! Cukup Pre-Auth jaminan ¥20,000."
- **C (`hk4c-baito` | DISTRACTOR):** "仮押さえの方、20,000円になりますがよろしかったでしょうか。"
  - *Arti (ID):* "Bagian penahanan sementaranya menjadi ¥20,000, apakah oke tadi?"
  - *Feedback (JA/ID):* "【バイト敬語・説明不足】「〜の方」「よろしかったでしょうか」を控え、用途を明確にお伝えしましょう。 | Hindari "〜の方" dan "〜よろしかったでしょうか"."

#### Turn 4 (`step-calc-2`)
- **Guest (JA):** "追加で使わなければ、その20,000円は引き落とされませんか？"
  - *Arti (ID):* "Jika saya tidak memakainya, apakah ¥20,000 itu tidak terpotong?"
- **A (`hk4c2-keigo` | CORRECT):** "はい、お部屋代は0円で精算済みですので、追加がなければ解除されます。"
  - *Arti (ID):* "Ya, kamar sudah ¥0 (lunas), jadi jika tanpa tambahan akan dilepas penuh."
- **B (`hk4c2-baito` | DISTRACTOR):** "使わなければ勝手にキャンセルになりますので大丈夫ですよ！"
  - *Arti (ID):* "Kalau tidak dipakai otomatis batal sendiri kok, aman!"
  - *Feedback (JA/ID):* "【口調が軽い】「勝手にキャンセル」「大丈夫ですよ」はホテル接客に不向きです。 | "勝手にキャンセル" dan "大丈夫ですよ" kurang meyakinkan."
- **C (`hk4c2-wrong-proc` | DISTRACTOR):** "いいえ、事前承認でも使わない場合は手数料としてそのまま頂戴します。"
  - *Arti (ID):* "Tidak, jika tidak dipakai tetap kami potong sebagai biaya administrasi."
  - *Feedback (JA/ID):* "【プリオーソリSOP違反】追加利用がなければ仮押さえは手数料なしで全額解除されます。 | Jika tidak ada tambahan, pre-auth ¥20,000 dilepas 100% tanpa potongan."

#### Turn 5 (`step-2`)
- **Guest (JA):** "パスポートとクレジットカードです。チェックインをお願いします。"
  - *Arti (ID):* "Ini paspor dan kartu kredit saya. Mohon proses check-in-nya."

#### Turn 6 (`step-3`)
- **Guest (JA):** "（ルームキーのお渡しと朝食・温泉のご案内を待っている…）"
  - *Arti (ID):* "Menunggu staf menyerahkan kartu kunci kamar serta menginformasikan jam sarapan dan onsen..."
- **A (`hk4e-keigo` | CORRECT):** "鍵をお渡しいたします。朝食1階7時〜、温泉2階15-22・6-10時です。"
  - *Arti (ID):* "Ini kunci Anda. Sarapan di 1F pukul 07:00, Onsen di 2F pukul 15–22 & 06–10."
- **B (`hk4e-baito` | DISTRACTOR):** "こちらがキーの方になります。朝食は1階、温泉は2階になりますのでどうぞ！"
  - *Arti (ID):* "Yang ini menjadi bagian kuncinya. Sarapan di 1F, onsen di 2F silakan!"
  - *Feedback (JA/ID):* "【バイト敬語・案内漏れ】「〜の方になります」の使用に加え、朝食（7:00〜）や温泉（15-22時・6-10時）の営業時間案内が抜けています。 | Memakai "〜の方になります" dan melewatkan jam operasional Breakfast (07:00) dan Onsen (15-22/06-10)."
- **C (`hk4e-sonkeigo` | DISTRACTOR):** "私が2階の温泉にお入りになられますので、キーをお渡しいたします。"
  - *Arti (ID):* "Saya sendiri yang mandi di onsen 2F (Sonkeigo keliru!), ini kunci kamar Anda."
  - *Feedback (JA/ID):* "【尊敬語の主語ミス】自分に対して「お入りになられます」は誤用です。お客様へは「どうぞごゆっくりお寛ぎくださいませ」とご案内しましょう。 | Jangan memakai "お入りになられます" untuk "私 (staf)"."

#### Turn 7 (`step-close-2`)
- **Guest (JA):** "温泉のタオルと1階スキーロッカー・チェックアウト時刻も教えていただけますか？"
  - *Arti (ID):* "Bisakah Anda jelaskan soal handuk onsen, loker ski 1F, dan jam check-out juga?"
- **A (`hk4e2-keigo` | CORRECT):** "タオルはご持参いただき、1階ロッカーは鍵開錠、11時チェックアウトです。"
  - *Arti (ID):* "Bawa handuk dari kamar, loker 1F dibuka dengan kunci kamar, dan check-out pukul 11:00."
- **B (`hk4e2-baito` | DISTRACTOR):** "タオルは部屋からで、ロッカー1階、チェックアウト11時の方になります！"
  - *Arti (ID):* "Handuk dari kamar, loker di 1F, check-out menjadi bagian jam 11:00 ya!"
  - *Feedback (JA/ID):* "【バイト敬語】「11時の方になります」は誤用です。「チェックアウトは11時でございます」を使いましょう。 | Hindari "11時の方になります". Gunakan "〜でございます"."
- **C (`hk4e2-sonkeigo` | DISTRACTOR):** "温泉はお部屋から私がタオルをご持参なさいます。"
  - *Arti (ID):* "Saya sendiri (hormat!) yang membawakan handuk dari kamar ke onsen."
  - *Feedback (JA/ID):* "【主語ミス】タオルをご持参いただくのはお客様ですので、「お部屋のタオルをご持参くださいませ」と案内しましょう。 | "ご持参ください" untuk meminta tamu membawa handuknya sendiri."

## Shift 10

### Template: `scn-hakuba-checkin-payhere`

#### Turn 1 (`step-1`)
- **Guest (JA):** "こんばんは、チェックインをお願いします。現地決済で予約しています。"
  - *Arti (ID):* "Selamat malam, saya ingin check-in. Reservasi saya bayar di tempat."
- **A (`hk5-keigo` | CORRECT):** "いらっしゃいませ。お名前とご身分証を拝見できますでしょうか。"
  - *Arti (ID):* "Selamat datang. Boleh saya tanya nama dan lihat identitas Anda?"
- **B (`hk5-baito` | DISTRACTOR):** "お名前と免許証の方、いただいてもよろしかったでしょうか。"
  - *Arti (ID):* "Boleh minta nama dan bagian SIM-nya tadi?"
  - *Feedback (JA/ID):* "【バイト敬語】「〜の方」「よろしかったでしょうか」の重複はホテルのフロントとして不適切です。 | Pengulangan "〜の方" dan "〜よろしかったでしょうか" kurang tepat untuk resepsionis hotel."
- **C (`hk5-sonkeigo` | DISTRACTOR):** "ただいま私が免許証をご覧になられます。"
  - *Arti (ID):* "Sekarang saya sendiri melihat (Sonkeigo untuk staf!) SIM Anda."
  - *Feedback (JA/ID):* "【尊敬語と謙譲語の混同】「ご覧になる」はお客様側の動作です。スタッフが確認する際は「拝見いたします」を使いましょう。 | "ご覧になる" hanya untuk tamu. Untuk tindakan staf, gunakan "拝見いたします"."

#### Turn 2 (`step-open-2`)
- **Guest (JA):** "現地決済のツイン1泊で予約が入っていますでしょうか？"
  - *Arti (ID):* "Apakah reservasi Twin 1 malam bayar di tempat saya sudah terdaftar?"
- **A (`hk5b-keigo` | CORRECT):** "{guest_name}様、現地決済のツイン1泊でご予約を承っております。"
  - *Arti (ID):* "{guest_name}-sama, reservasi Twin 1 malam bayar di tempat Anda sudah terdaftar."
- **B (`hk5b-baito` | DISTRACTOR):** "{guest_name}さん、現地払いのツイン1泊の方になります。"
  - *Arti (ID):* "{guest_name}-san, ini menjadi bagian Twin 1 malam bayar di tempat."
  - *Feedback (JA/ID):* "【バイト敬語】お客様には「〜様」を用い、「〜の方になります」は避けて「ご予約を承っております」を使いましょう。 | Gunakan "-様" untuk tamu serta "ご予約を承っております", hindari "〜の方になります"."
- **C (`hk5b-wrong-proc` | DISTRACTOR):** "現地決済は現金のみですので他の予約は無効でございます。"
  - *Arti (ID):* "Bayar di tempat hanya menerima tunai, selain itu reservasinya tidak berlaku."
  - *Feedback (JA/ID):* "【予約SOP違反】現地決済のご予約も有効であり、現金・カードいずれの方法でもご精算いただけます。 | Reservasi現地決済 sah dan bisa dibayar tunai maupun kartu."

#### Turn 3 (`step-calc`)
- **Guest (JA):** "ツインベッドルーム1泊は合計おいくらですか？"
  - *Arti (ID):* "Berapa total harga untuk Twin Bedroom 1 malamnya?"
- **A (`hk5c-keigo` | CORRECT):** "ツインベッドルーム1泊で合計60,000円でございます。"
  - *Arti (ID):* "Total untuk Twin Bedroom 1 malam adalah ¥60,000."
- **B (`hk5c-baito` | DISTRACTOR):** "1泊の方、60,000円になりますがよろしかったでしょうか。"
  - *Arti (ID):* "Bagian 1 malamnya menjadi ¥60,000, apakah oke tadi?"
  - *Feedback (JA/ID):* "【バイト敬語】「1泊の方」「よろしかったでしょうか」を避け、簡潔に料金をご案内しましょう。 | Hindari "1泊の方" dan "〜よろしかったでしょうか"."
- **C (`hk5c-math-rate` | DISTRACTOR):** "1泊65,000円でございますので現金で頂戴いたします。"
  - *Arti (ID):* "1 malam ¥65,000, jadi kami terima secara tunai."
  - *Feedback (JA/ID):* "【料金案内ミス】ご予約の宿泊料金は1泊60,000円です（65,000円ではありません）。 | Tarif resmi reservasi ini adalah ¥60,000 per malam."

#### Turn 4 (`step-calc-2`)
- **Guest (JA):** "現金70,000円でお支払いすると、お釣りはおいくらですか？"
  - *Arti (ID):* "Jika saya bayar tunai ¥70,000, kembaliannya jadi berapa?"
- **A (`hk5c2-keigo` | CORRECT):** "70,000円お預かりいたしますと、お釣りは10,000円でございます。"
  - *Arti (ID):* "Dari uang tunai ¥70,000, kembalian Anda adalah ¥10,000."
- **B (`hk5c2-math` | DISTRACTOR):** "70,000円からのお釣りは5,000円でございます。"
  - *Arti (ID):* "Kembalian dari ¥70,000 adalah ¥5,000."
  - *Feedback (JA/ID):* "【釣銭計算ミス】70,000円 − 60,000円 ＝ お釣りは10,000円です（5,000円ではありません）。 | ¥70,000 − ¥60,000 = ¥10,000, bukan ¥5,000!"
- **C (`hk5c2-baito` | DISTRACTOR):** "70,000円からお預かりし、10,000円のお返しになります。"
  - *Arti (ID):* "Saya terima dari ¥70,000, menjadi kembalian ¥10,000."
  - *Feedback (JA/ID):* "【バイト敬語】「〜からお預かり」「〜になります」はレジ・コンビニ型のバイト敬語です。 | "〜からお預かり" dan "〜になります" adalah Baito Keigo kasir."

#### Turn 5 (`step-2`)
- **Guest (JA):** "こちらの現金70,000円でお願いします。"
  - *Arti (ID):* "Ini uang tunai ¥70,000, mohon proses check-in-nya."

#### Turn 6 (`step-3`)
- **Guest (JA):** "（お釣り・領収書・ルームキーのお渡しと温泉・朝食案内を待っている…）"
  - *Arti (ID):* "Menunggu staf menyerahkan kembalian ¥10,000, struk, kartu kunci, serta informasi onsen dan sarapan..."
- **A (`hk5e-keigo` | CORRECT):** "10,000円と領収書・鍵です。温泉22時・朝食1階7時です。"
  - *Arti (ID):* "Ini kembalian ¥10,000, struk, dan kunci. Onsen tutup 22:00, sarapan 1F pukul 07:00."
- **B (`hk5e-baito` | DISTRACTOR):** "お釣り10,000円のお返しになります。キーの方もどうぞ。"
  - *Arti (ID):* "Kembaliannya menjadi ¥10,000. Ini bagian kuncinya juga silakan."
  - *Feedback (JA/ID):* "【バイト敬語・案内漏れ】「〜になります」「〜の方」の使用に加え、温泉と朝食の営業時間案内が抜けています。 | Memakai "〜になります" dan "〜の方", serta melewatkan jam Onsen & Sarapan."
- **C (`hk5e-sonkeigo` | DISTRACTOR):** "10,000円をお預かりいたしました。私がお休みいたします。"
  - *Arti (ID):* "Saya terima kembalian ¥10,000 (keliru!), dan saya sendiri beristirahat."
  - *Feedback (JA/ID):* "【謙譲語の誤用】お釣り渡しや挨拶で「お預かり」「お休みいたします」と方向・主語を逆にしてはいけません。 | "お預かりいたしました" dan "お休みいたします" terbalik arah dan subjeknya."

#### Turn 7 (`step-close-2`)
- **Guest (JA):** "温泉のタオルは持っていく必要がありますか？チェックアウトは何時でしょうか？"
  - *Arti (ID):* "Apakah saya harus membawa handuk ke onsen, dan jam berapa check-out?"
- **A (`hk5e2-keigo` | CORRECT):** "お部屋のタオルをご持参ください。チェックアウトは11時でございます。"
  - *Arti (ID):* "Harap bawa handuk dari kamar Anda, dan check-out pukul 11:00."
- **B (`hk5e2-baito` | DISTRACTOR):** "タオルは部屋からで、チェックアウトは11時の方になります。"
  - *Arti (ID):* "Handuk dari kamar, dan check-out menjadi bagian jam 11:00."
  - *Feedback (JA/ID):* "【バイト敬語】「11時の方になります」は誤用です。「チェックアウトは11時でございます」を使いましょう。 | Hindari "11時の方になります". Gunakan "11時でございます"."
- **C (`hk5e2-sonkeigo` | DISTRACTOR):** "私がタオルをご持参いたします。ゆっくりお休みいたします。"
  - *Arti (ID):* "Saya sendiri yang membawa handuk kamar Anda; saya beristirahat."
  - *Feedback (JA/ID):* "【主語ミス】タオルを持参し休まれるのはお客様ですので、「ご持参ください」「お休みくださいませ」を使いましょう。 | Tamu yang membawa handuk dan beristirahat ("ご持参ください")."

### Template: `scn-hakuba-walkin-late`

#### Turn 1 (`step-1`)
- **Guest (JA):** "遅い時間にすみません！予約なしですが、今夜1泊できる禁煙ツインはありますか？"
  - *Arti (ID):* "Maaf sudah larut malam! Saya belum punya reservasi, apakah ada kamar Twin Non-Smoking untuk menginap malam ini 1 malam?"
- **A (`hk6-keigo` | CORRECT):** "ようこそ当館へ。禁煙ツインに空室がございますのでご案内できます。"
  - *Arti (ID):* "Selamat datang di Alps Hotel Hakuba. Kami memiliki kamar Twin Non-Smoking malam ini."
- **B (`hk6-baito` | DISTRACTOR):** "禁煙ツインの方、1部屋だけ空きになりますよ。"
  - *Arti (ID):* "Bagian Twin Non-Smoking jadi kosong 1 kamar kok!"
  - *Feedback (JA/ID):* "【バイト敬語】「空きになります」「〜の方」は不自然です。「空室がございます」を使いましょう。 | "空きになります" dan "〜の方" kurang tepat. Gunakan "空室がございます"."
- **C (`hk6-wrong-proc` | DISTRACTOR):** "22時を過ぎておりますので当日の受付は終了しております。"
  - *Arti (ID):* "Karena sudah lewat jam 22:00, pendaftaran walk-in hari ini sudah tutup."
  - *Feedback (JA/ID):* "【フロントSOP違反】PMSに清掃済の空室がある限り、深夜のウォークインのお客様も丁重にお受けし、PMSへ新規登録を行うのが原則です。 | Selama ada kamar Clean di PMS, Walk-in malam wajib dilayani dan didaftarkan di PMS!"

#### Turn 2 (`step-open-2`)
- **Guest (JA):** "宿泊登録には身分証を見せるだけでよろしいですか？"
  - *Arti (ID):* "Untuk pendaftaran menginap, apakah saya hanya perlu menunjukkan kartu identitas?"
- **A (`hk6b-keigo` | CORRECT):** "ご登録のためパスポートを拝見できますでしょうか。"
  - *Arti (ID):* "Bolehkah saya memeriksa paspor Anda untuk pendaftaran?"
- **B (`hk6b-baito` | DISTRACTOR):** "パスポートの方、こちらにいただいてもよろしかったでしょうか。"
  - *Arti (ID):* "Boleh saya minta bagian paspornya ke sini tadi?"
  - *Feedback (JA/ID):* "【バイト敬語】「パスポートの方」「よろしかったでしょうか」は避け、「拝見できますでしょうか」を使いましょう。 | Hindari "パスポートの方" dan "よろしかったでしょうか"."
- **C (`hk6b-sonkeigo` | DISTRACTOR):** "ただいま私のパスポートをご覧になられます。"
  - *Arti (ID):* "Sekarang Anda melihat paspor milik saya (subjek terbalik!)."
  - *Feedback (JA/ID):* "【主語・言葉遣いミス】「私のパスポート」ではなく、お客様のパスポートを「拝見できますでしょうか」とお願いしましょう。 | Staf meminta izin memeriksa paspor tamu dengan "拝見できますでしょうか"."

#### Turn 3 (`step-calc`)
- **Guest (JA):** "今夜1泊の部屋代とデポジットを合わせておいくらになりますか？"
  - *Arti (ID):* "Total harga kamar 1 malam ini ditambah deposit menjadi berapa ya?"
- **A (`hk6c-keigo` | CORRECT):** "室料60,000円と保証金20,000円で合計80,000円でございます。"
  - *Arti (ID):* "Kamar ¥60,000 ditambah deposit ¥20,000 sehingga totalnya ¥80,000."
- **B (`hk6c-math` | DISTRACTOR):** "1泊60,000円と保証金20,000円で合計70,000円でございます。"
  - *Arti (ID):* "1 malam ¥60,000 dan deposit ¥20,000, jadi totalnya ¥70,000."
  - *Feedback (JA/ID):* "【料金計算ミス】60,000円 ＋ 20,000円 ＝ 合計80,000円です（70,000円ではありません）。 | ¥60,000 + ¥20,000 = ¥80,000, bukan ¥70,000!"
- **C (`hk6c-baito` | DISTRACTOR):** "保証金込みの方、80,000円になりますがいいですか。"
  - *Arti (ID):* "Bagian termasuk depositnya menjadi ¥80,000, oke?"
  - *Feedback (JA/ID):* "【バイト敬語】「〜の方」「〜になります」「いいですか」を控え、明瞭な敬語で金額をお伝えしましょう。 | Hindari "〜の方", "〜になります", dan "いいですか"."

#### Turn 4 (`step-calc-2`)
- **Guest (JA):** "カードで支払えますか？デポジットはチェックアウト時に返金されますか？"
  - *Arti (ID):* "Bisakah saya bayar dengan kartu, dan apakah deposit kembali saat check-out?"
- **A (`hk6c2-keigo` | CORRECT):** "カードで承り、保証金はチェックアウト時に精算・返金いたします。"
  - *Arti (ID):* "Kami terima kartu; deposit diselesaikan atau dikembalikan saat check-out."
- **B (`hk6c2-baito` | DISTRACTOR):** "カードの方で切りますね、デポジットも後で返ります。"
  - *Arti (ID):* "Saya gesek bagian kartunya ya, deposit juga nanti balik kok!"
  - *Feedback (JA/ID):* "【バイト敬語】「カードの方で切りますね」はホテルフロントの表現として軽すぎます。 | "カードの方で切りますね" terlalu kasual untuk kasir hotel."
- **C (`hk6c2-wrong-proc` | DISTRACTOR):** "保証金20,000円は深夜料金のため返金不可でございます。"
  - *Arti (ID):* "Deposit ¥20,000 adalah biaya larut malam sehingga tidak bisa dikembalikan."
  - *Feedback (JA/ID):* "【デポジットSOP違反】深夜到着であっても保証金20,000円は追加利用がなければチェックアウト時に返金されます。 | Deposit ¥20,000 tetap dikembalikan jika tidak ada pemakaian tambahan."

#### Turn 5 (`step-2`)
- **Guest (JA):** "こちらパスポートとカードです。急なチェックインですがよろしくお願いします。"
  - *Arti (ID):* "Ini paspor dan kartu saya. Maaf mendadak, mohon proses check-in-nya ya."

#### Turn 6 (`step-3`)
- **Guest (JA):** "（深夜の鍵渡しと翌朝の温泉時間案内を待っている…）"
  - *Arti (ID):* "Menunggu staf menyerahkan kartu kunci, struk, dan info jam onsen besok pagi..."
- **A (`hk6e-keigo` | CORRECT):** "パスポート・領収書・鍵です。夜温泉終了後のため朝6-10時です。"
  - *Arti (ID):* "Ini paspor, struk, dan kunci. Onsen malam sudah tutup, namun buka besok 06:00–10:00."
- **B (`hk6e-baito` | DISTRACTOR):** "鍵の方、お渡しになります。朝温泉は6時からです。"
  - *Arti (ID):* "Bagian kuncinya diserahkan ya. Onsen pagi mulai jam 6."
  - *Feedback (JA/ID):* "【バイト敬語】「鍵の方お渡しになります」は誤りです。「ルームキーをお渡しいたします」を使いましょう。 | "鍵の方お渡しになります" adalah Baito Keigo. Gunakan "ルームキーをお渡しいたします"."
- **C (`hk6e-sonkeigo` | DISTRACTOR):** "鍵をお預かりいたしました。朝6時に私が温泉へ参られます。"
  - *Arti (ID):* "Saya terima kunci kamar (keliru!), jam 6 pagi saya mandi sendiri."
  - *Feedback (JA/ID):* "【謙譲語・尊敬語ミス】鍵の引き渡しは「お渡しいたします」を使い、「参ります」に尊敬の「〜られます」を付ける二重敬語ミスも避けましょう。 | Gunakan "お渡しいたします" saat menyerahkan kunci, dan "参ります" tidak boleh digabung "〜られます"."

#### Turn 7 (`step-close-2`)
- **Guest (JA):** "温泉のタオル規則と明朝の朝食・チェックアウト時刻も教えていただけますか？"
  - *Arti (ID):* "Bisakah beri tahu aturan handuk onsen, jam sarapan besok pagi, dan waktu check-out?"
- **A (`hk6e2-keigo` | CORRECT):** "部屋のタオルをご持参ください。朝食1階7時・11時チェックアウトです。"
  - *Arti (ID):* "Bawa handuk dari kamar; sarapan di 1F pukul 07:00 dan check-out 11:00."
- **B (`hk6e2-baito` | DISTRACTOR):** "タオルは部屋から、ご飯7時、チェックアウト11時になります。"
  - *Arti (ID):* "Handuk dari kamar, makan jam 7, check-out jadi jam 11:00!"
  - *Feedback (JA/ID):* "【口調が軽い】「ご飯」「〜になります」は避け、「ご朝食は7時、チェックアウトは11時でございます」と伝えましょう。 | "ご飯" dan "〜になります" kurang sopan untuk front desk hotel."
- **C (`hk6e2-sonkeigo` | DISTRACTOR):** "私がお部屋でゆっくりお休みいたしますので、おやすみなさい。"
  - *Arti (ID):* "Saya sendiri akan beristirahat dengan nyaman di kamar Anda malam ini."
  - *Feedback (JA/ID):* "【主語ミス】お休みになるのはお客様ですので、「どうぞごゆっくりお休みくださいませ」と伝えましょう。 | Ucapkan "どうぞごゆっくりお休みくださいませ" untuk tamu."

## Shift 11

### Template: `scn-hakuba-checkout-extras`

#### Turn 1 (`step-1`)
- **Guest (JA):** "おはようございます。403号室の{guest_name}です、チェックアウトをお願いします。"
  - *Arti (ID):* "Selamat pagi. Saya {guest_name} dari kamar 403, saya ingin check-out sekarang."
- **A (`hk7-keigo` | CORRECT):** "おはようございます、{guest_name}様。鍵をお預かりし明細を確認いたします。"
  - *Arti (ID):* "Selamat pagi, {guest_name}. Saya terima kartu kunci dan periksa tagihan Anda."
- **B (`hk7-sonkeigo` | DISTRACTOR):** "ルームキーをご返却し、追加料金をお調べになられます。"
  - *Arti (ID):* "Saya mengembalikan kunci kepada Anda untuk memeriksa tagihan tambahan."
  - *Feedback (JA/ID):* "【謙譲語の方向ミス】鍵をお預かりする際は「お預かりいたします」、請求を確認する際は「確認いたします」を使いましょう。 | Tamu yang mengembalikan kunci ("お預かりいたします"), dan staf yang memeriksa tagihan ("確認いたします")."
- **C (`hk7-wrong-proc` | DISTRACTOR):** "事前決済済みですので精算はございません。このままお帰りいただけます。"
  - *Arti (ID):* "Karena sudah pre-paid tidak ada pembayaran lagi—Anda boleh langsung pulang."
  - *Feedback (JA/ID):* "【会計SOP違反】宿泊費が事前決済済でも、レストランやスキーレンタル等のお部屋付け残高がある場合は必ず精算が必要です。 | Wajib memeriksa room charge (Dinner & Ski Rental) di PMS sebelum melepas tamu pre-paid!"

#### Turn 2 (`step-open-2`)
- **Guest (JA):** "お部屋代は事前決済済みですが、夕食とスキー以外の確認はありますか？"
  - *Arti (ID):* "Kamar saya sudah pre-paid, selain dinner dan ski ada yang perlu dicek?"
- **A (`hk7b-keigo` | CORRECT):** "ほかにミニバー等お部屋付けのご利用はございませんでしたでしょうか。"
  - *Arti (ID):* "Apakah ada pemakaian room charge lain seperti minibar selain itu?"
- **B (`hk7b-baito` | DISTRACTOR):** "ミニバーの方、飲んだりしてませんでしたよね？"
  - *Arti (ID):* "Bagian minibar-nya tidak sempat diminum ya kan?"
  - *Feedback (JA/ID):* "【バイト敬語】「ミニバーの方」「してませんでしたよね」は不適切です。「ご利用はございませんでしたでしょうか」を使いましょう。 | "ミニバーの方" dan nada bicara "してませんでしたよね" kurang sopan."
- **C (`hk7b-sonkeigo` | DISTRACTOR):** "ミニバーは私がご利用ございませんでしたでしょうか。"
  - *Arti (ID):* "Apakah saya sendiri tidak memakai (subjek terbalik!) minibar?"
  - *Feedback (JA/ID):* "【主語ミス】「私が」を付けて自分の動作にしてはいけません。 | Hilangkan "私が" saat bertanya kepada tamu."

#### Turn 3 (`step-calc`)
- **Guest (JA):** "レストランでの夕食とスキーレンタルを合わせて、追加のお会計はおいくらですか？"
  - *Arti (ID):* "Untuk makan malam restoran dan rental ski digabung, total biaya tambahannya berapa ya?"
- **A (`hk7c-keigo` | CORRECT):** "ご夕食12,000円とスキー8,500円で合計20,500円でございます。"
  - *Arti (ID):* "Makan malam ¥12,000 dan rental ski ¥8,500, totalnya ¥20,500."
- **B (`hk7c-math` | DISTRACTOR):** "ご夕食12,000円とスキー8,500円で合計19,500円でございます。"
  - *Arti (ID):* "Makan malam ¥12,000 dan rental ski ¥8,500, menjadi ¥19,500."
  - *Feedback (JA/ID):* "【合算計算ミス】ご夕食12,000円 ＋ スキーレンタル8,500円 ＝ 20,500円です（19,500円ではありません）。 | ¥12,000 + ¥8,500 = ¥20,500, bukan ¥19,500!"
- **C (`hk7c-baito` | DISTRACTOR):** "追加の方、合計20,500円になりますがどうでしょうか。"
  - *Arti (ID):* "Bagian tambahannya menjadi ¥20,500, bagaimana?"
  - *Feedback (JA/ID):* "【バイト敬語】「追加の方」「〜になります」を避けてご案内しましょう。 | Hindari "〜の方" dan "〜になります"."

#### Turn 4 (`step-calc-2`)
- **Guest (JA):** "お支払いはチェックインの際に提示したクレジットカードでよろしいでしょうか？"
  - *Arti (ID):* "Apakah pembayaran bisa memakai kartu kredit yang didaftarkan saat check-in?"
- **A (`hk7c2-keigo` | CORRECT):** "はい、チェックイン時のクレジットカードで承りましょうか。"
  - *Arti (ID):* "Ya, apakah berkenan kami tagihkan ke kartu kredit yang terdaftar?"
- **B (`hk7c2-baito` | DISTRACTOR):** "いつものカードの方で切っちゃってよろしかったですか。"
  - *Arti (ID):* "Boleh saya langsung gesek bagian kartu biasanya tadi?"
  - *Feedback (JA/ID):* "【口調が軽い】「切っちゃって」「よろしかったですか」はホテルフロントに不向きです。 | "切っちゃって" dan "よろしかったですか" terlalu kasual."
- **C (`hk7c2-sonkeigo` | DISTRACTOR):** "クレジットカードで私がお支払いなさいます。"
  - *Arti (ID):* "Saya sendiri akan membayar memakai kartu kredit Anda."
  - *Feedback (JA/ID):* "【主語ミス】決済手続きを行う立場として「クレジットカードにて承ります」を使いましょう。 | Staf menerima pembayaran dengan "承ります", bukan membayar sendiri."

#### Turn 5 (`step-2`)
- **Guest (JA):** "こちらのクレジットカードで20,500円の精算をお願いします。"
  - *Arti (ID):* "Mohon proses pembayaran ¥20,500 menggunakan kartu kredit ini."

#### Turn 6 (`step-3`)
- **Guest (JA):** "（領収書のお渡しとご滞在の感想・お見送りを待っている…）"
  - *Arti (ID):* "Menunggu staf menyerahkan struk, menanyakan kesan menginap, dan mengucapkan salam perpisahan..."
- **A (`hk7e-keigo` | CORRECT):** "領収書です。ご滞在はいかがでしたか。またのお越しをお待ちしております。"
  - *Arti (ID):* "Ini struk Anda. Bagaimana kesan menginap Anda? Kami nantikan kedatangan Anda kembali."
- **B (`hk7e-baito` | DISTRACTOR):** "こちら領収書になります。またのご来店お待ちしております。"
  - *Arti (ID):* "Ini menjadi struknya. Terima kasih telah berkunjung ke toko kami hari ini!"
  - *Feedback (JA/ID):* "【接客用語の誤り】「ご来店」は店舗用のためホテルでは不適切です。「またのお越しをお待ちしております」を使いましょう。 | "ご来店" untuk toko/restoran, bukan hotel! Gunakan "またのお越しをお待ちしております"."
- **C (`hk7e-sonkeigo` | DISTRACTOR):** "領収書をお渡しいたします。私の滞在はとても楽しかったです。"
  - *Arti (ID):* "Ini struk Anda. Masa menginap saya sendiri sangat menyenangkan."
  - *Feedback (JA/ID):* "【主語ミス】ご滞在の感想を伺う際は「ご滞在はいかがでしたでしょうか」とお客様を主語にして尋ねましょう。 | Tanya kesan tamu dengan "ご滞在はいかがでしたでしょうか", bukan membicarakan diri sendiri."

### Template: `scn-hakuba-checkout-partial-refund`

#### Turn 1 (`step-1`)
- **Guest (JA):** "おはようございます、504号室の{guest_name}です。チェックインのときにデポジットを預けていますが、チェックアウトをお願いします。"
  - *Arti (ID):* "Selamat pagi, saya {guest_name} dari kamar 504. Saat check-in saya menitipkan deposit, sekarang saya ingin check-out."
- **A (`hk8-keigo` | CORRECT):** "おはようございます、{guest_name}様。鍵をお預かりしご精算いたします。"
  - *Arti (ID):* "Selamat pagi, {guest_name}. Saya terima kartu kunci untuk menyelesaikan tagihan."
- **B (`hk8-baito` | DISTRACTOR):** "デポジットの方、確認しますので鍵の方いいですか。"
  - *Arti (ID):* "Saya cek bagian deposit-nya ya, boleh lempar kuncinya?"
  - *Feedback (JA/ID):* "【バイト敬語】「〜の方」および「いいですか」の使用はプロらしくありません。 | Pengulangan "〜の方" dan "いいですか" tidak profesional."
- **C (`hk8-wrong-proc` | DISTRACTOR):** "追加利用がありましたので、デポジット40,000円はすべて没収です。"
  - *Arti (ID):* "Karena ada pemakaian tambahan, seluruh deposit ¥40,000 hangus."
  - *Feedback (JA/ID):* "【デポジットSOP違反】保証金は実費利用分（15,000円）のみを差し引き、残額は必ずお客様へご返金します。没収は厳禁です。 | Deposit hanya dipotong sesuai nominal pemakaian riil (¥15,000), bukan hangus seluruhnya!"

#### Turn 2 (`step-open-2`)
- **Guest (JA):** "追加利用がある場合、預けた40,000円のデポジットはどう処理されますか？"
  - *Arti (ID):* "Jika ada pemakaian tambahan, bagaimana deposit ¥40,000 saya diproses?"
- **A (`hk8b-keigo` | CORRECT):** "デポジット40,000円から実費を差し引き、残額をご返金いたします。"
  - *Arti (ID):* "Kami potong pemakaian aktual dari deposit ¥40,000 dan kembalikan sisanya."
- **B (`hk8b-baito` | DISTRACTOR):** "使った分だけ引いた残りの方をお返しになります。"
  - *Arti (ID):* "Kami kurangi yang dipakai lalu mengembalikan bagian sisanya."
  - *Feedback (JA/ID):* "【バイト敬語】「残りの方をお返しになります」は不自然です。「残額をご返金いたします」を使いましょう。 | "残りの方をお返しになります" tidak tepat. Gunakan "残額をご返金いたします"."
- **C (`hk8b-sonkeigo` | DISTRACTOR):** "実費を差し引き、お客様が私へご返金なさいます。"
  - *Arti (ID):* "Setelah dikurangi biaya, Anda mengembalikan sisanya ke saya."
  - *Feedback (JA/ID):* "【主語ミス】返金するのはホテル側ですので「私どもよりご返金いたします」が正解です。 | Hotel yang mengembalikan sisa saldo kepada tamu."

#### Turn 3 (`step-calc`)
- **Guest (JA):** "レストラン11,000円とスキー4,000円を引くと、いくらご返金になりますか？"
  - *Arti (ID):* "Setelah memotong restoran ¥11,000 dan ski ¥4,000 dari ¥40,000, berapa refund saya?"
- **A (`hk8c-keigo` | CORRECT):** "ご利用計15,000円を引きまして、残額25,000円をご返金いたします。"
  - *Arti (ID):* "Dipotong total ¥15,000 (¥11,000 + ¥4,000), sisa refund Anda adalah ¥25,000."
- **B (`hk8c-math` | DISTRACTOR):** "40,000円から15,000円を差し引きまして15,000円のご返金です。"
  - *Arti (ID):* "Dikurangi ¥15,000 dari ¥40,000 meninggalkan refund ¥15,000."
  - *Feedback (JA/ID):* "【返金額計算ミス】40,000円 −（11,000円 ＋ 4,000円）＝ 25,000円です（15,000円ではありません）。 | ¥40,000 − (¥11,000 + ¥4,000) = ¥40,000 − ¥15,000 = ¥25,000, bukan ¥15,000!"
- **C (`hk8c-baito` | DISTRACTOR):** "お返しの方、25,000円になりますがよろしかったでしょうか。"
  - *Arti (ID):* "Bagian uang kembalinya berakhir di ¥25,000, oke tadi?"
  - *Feedback (JA/ID):* "【バイト敬語】「お返しの方」「〜になりますがよろしかったでしょうか」は不自然です。 | "お返しの方" dan "〜になりますがよろしかったでしょうか" terdengar kurang terlatih."

#### Turn 4 (`step-calc-2`)
- **Guest (JA):** "25,000円の返金と精算の領収書も発行していただけますか？"
  - *Arti (ID):* "Bisakah terbitkan struk rincian bersamaan dengan refund ¥25,000?"
- **A (`hk8c2-keigo` | CORRECT):** "はい、ただいま25,000円と精算明細書をご準備いたします。"
  - *Arti (ID):* "Ya, kami akan segera menyiapkan refund ¥25,000 dan struk rincian Anda."
- **B (`hk8c2-baito` | DISTRACTOR):** "レシートの方も出しますので少々待っててください。"
  - *Arti (ID):* "Saya cetak bagian struknya juga, tunggu sebentar ya."
  - *Feedback (JA/ID):* "【口調が軽い】「レシートの方」「待っててください」を避け、丁寧な表現にしましょう。 | "レシートの方" dan "待っててください" terlalu kasual."
- **C (`hk8c2-wrong-proc` | DISTRACTOR):** "返金の領収書は発行しておりませんので口頭のみでございます。"
  - *Arti (ID):* "Kami tidak menerbitkan struk refund—hanya konfirmasi lisan."
  - *Feedback (JA/ID):* "【会計SOP違反】返金処理時は必ずPMSから精算明細書（領収書）を発行してお渡しします。 | Setiap penyelesaian refund wajib disertai penerbitan struk di PMS."

#### Turn 5 (`step-2`)
- **Guest (JA):** "25,000円のご返金手続きと領収書をお願いします。"
  - *Arti (ID):* "Tolong proses pengembalian ¥25,000 beserta struk rinciannya ya."

#### Turn 6 (`step-3`)
- **Guest (JA):** "（ご返金25,000円と領収書のお渡し・お見送りを待っている…）"
  - *Arti (ID):* "Menunggu staf menyerahkan uang refund ¥25,000 beserta struk dan mengucapkan salam perpisahan..."
- **A (`hk8e-keigo` | CORRECT):** "25,000円と明細書です。ご滞在はいかがでしたか。ありがとうございました。"
  - *Arti (ID):* "Ini ¥25,000 dan struk Anda. Bagaimana kesan menginap Anda? Terima kasih."
- **B (`hk8e-baito` | DISTRACTOR):** "25,000円のお返しになります。領収書の方もどうぞ。"
  - *Arti (ID):* "Ini ¥25,000 kembali! Bagian struknya juga, hati-hati ya!"
  - *Feedback (JA/ID):* "【バイト敬語】「お返しになります」「領収書の方」は避け、「お渡しいたします」を用いてご滞在の感想も添えましょう。 | "お返しになります" dan "領収書の方" kurang tepat. Gunakan "お渡しいたします" dan tanyakan kesan menginap."
- **C (`hk8e-sonkeigo` | DISTRACTOR):** "25,000円を頂戴いたしました。お気をつけてお帰りくださいませ。"
  - *Arti (ID):* "Saya menerima (arah terbalik!) ¥25,000 dari Anda—hati-hati di jalan."
  - *Feedback (JA/ID):* "【謙譲語の方向ミス】返金をお客様へお渡しする場面で「頂戴いたしました」と逆に表現してはいけません。「ご返金いたします」「お渡しいたします」を使いましょう。 | Mengembalikan refund ke tamu memakai "お渡しいたします" atau "ご返金いたします", bukan "頂戴いたしました"."

## Shift 12

### Template: `scn-hakuba-checkout-full-refund`

#### Turn 1 (`step-1`)
- **Guest (JA):** "おはようございます。603号室です、チェックアウトをお願いします。館内では特に追加利用していません。"
  - *Arti (ID):* "Selamat pagi. Saya dari kamar 603 ingin check-out. Selama menginap saya tidak memakai layanan tambahan berbayar apa pun."
- **A (`hk9-keigo` | CORRECT):** "おはようございます。ルームキーをお預かりいたします。"
  - *Arti (ID):* "Selamat pagi. Saya terima kartu kunci kamar Anda."
- **B (`hk9-baito` | DISTRACTOR):** "鍵の方、お預かりしますね。"
  - *Arti (ID):* "Saya ambil bagian kuncinya ya."
  - *Feedback (JA/ID):* "【バイト敬語】「〜の方」は避け、「ルームキーをお預かりいたします」と丁寧に受け取りましょう。 | Hindari "〜の方"; gunakan "ルームキーをお預かりいたします"."
- **C (`hk9-sonkeigo` | DISTRACTOR):** "私が鍵をご返却いたします。"
  - *Arti (ID):* "Saya yang mengembalikan kartu kunci kepada Anda."
  - *Feedback (JA/ID):* "【方向の誤り】チェックアウト時はスタッフが鍵を「お預かりいたします」のであり、返却するのではありません。 | Saat check-out, staf menerima kunci ("お預かりいたします"), bukan mengembalikannya."

#### Turn 2 (`step-open-2`)
- **Guest (JA):** "はい、こちら鍵です。ところで預けたデポジットはどうなりますか？"
  - *Arti (ID):* "Ya, ini kuncinya. Lalu bagaimana dengan deposit yang saya titipkan?"
- **A (`hk9o2-keigo` | CORRECT):** "ミニバー等のご利用はございませんでしたか。すぐ確認いたします。"
  - *Arti (ID):* "Apakah tidak ada pemakaian minibar? Segera saya periksa di sistem."
- **B (`hk9o2-baito` | DISTRACTOR):** "追加の方がなければ確認しなくても大丈夫です。"
  - *Arti (ID):* "Kalau bagian tambahannya tidak ada, tidak usah dicek pun aman kok."
  - *Feedback (JA/ID):* "【バイト敬語・確認漏れ】「〜の方」「大丈夫です」を避け、必ずPMSで追加利用がないか確認しましょう。 | Hindari "〜の方" dan "大丈夫です", lalu tetap periksa folio di PMS."
- **C (`hk9o2-sonkeigo` | DISTRACTOR):** "ミニバーはお使いいたしませんでしたか？"
  - *Arti (ID):* "Apakah Anda tidak memakai (Kenjougo untuk tamu!) minibar?"
  - *Feedback (JA/ID):* "【謙譲語と尊敬語の混同】お客様の利用を尋ねる際に「お使いいたしませんでしたか」は誤用です。「ご利用はございませんでしたか」を使いましょう。 | Jangan memakai "お使いいたしませんでしたか" untuk tamu; gunakan "ご利用はございませんでしたか"."

#### Turn 3 (`step-calc`)
- **Guest (JA):** "追加料金がゼロの場合、2泊分預けたデポジットはいくら戻ってきますか？"
  - *Arti (ID):* "Jika biaya tambahannya nol, berapa total deposit 2 malam yang akan kembali kepada saya?"
- **A (`hk9c-keigo` | CORRECT):** "追加は0円ですので、40,000円を全額ご返金いたします。"
  - *Arti (ID):* "Karena tambahan ¥0, kami kembalikan penuh ¥40,000."
- **B (`hk9c-math` | DISTRACTOR):** "基本手数料を引いて20,000円のご返金でございます。"
  - *Arti (ID):* "Dipotong biaya admin, jadi refund-nya ¥20,000."
  - *Feedback (JA/ID):* "【デポジットSOP違反】追加利用が0円の場合、お預かりしているデポジット40,000円は1円も差し引かず全額ご返金します。 | Bila tidak ada pemakaian tambahan (¥0), deposit ¥40,000 wajib dikembalikan 100% PENUH tanpa potongan!"
- **C (`hk9c-baito` | DISTRACTOR):** "全額の方、40,000円のお返しになりますがよろしかったですか。"
  - *Arti (ID):* "Bagian penuhnya menjadi pengembalian ¥40,000, oke tadi?"
  - *Feedback (JA/ID):* "【バイト敬語】「全額の方」「〜になりますがよろしかったですか」は不適切です。 | "全額の方" dan "〜になりますがよろしかったですか" tidak profesional."

#### Turn 4 (`step-calc-2`)
- **Guest (JA):** "全額40,000円ですね！すぐ返金して領収書もいただけますか？"
  - *Arti (ID):* "Penuh ¥40,000 ya! Bisa diproses sekarang dan cetak struknya?"
- **A (`hk9c2-keigo` | CORRECT):** "はい、ただいま全額返金の上、明細領収書を発行いたします。"
  - *Arti (ID):* "Baik, saya proses refund penuh dan terbitkan struk rincian sekarang."
- **B (`hk9c2-baito` | DISTRACTOR):** "返金の方、少し時間かかりますが待ってもらえますか。"
  - *Arti (ID):* "Bagian refund agak lama sedikit, bisa tunggu dulu ya?"
  - *Feedback (JA/ID):* "【バイト敬語・対応遅延】「返金の方」を避け、お待たせせず速やかに返金と領収書の発行を進めましょう。 | Hindari "〜の方" dan segera proses refund tanpa menunda tamu."
- **C (`hk9c2-wrong` | DISTRACTOR):** "全額返金の場合、ホテル規定で領収書は発行しておりません。"
  - *Arti (ID):* "Sesuai aturan hotel, untuk refund penuh kami tidak menerbitkan struk."
  - *Feedback (JA/ID):* "【領収書SOP違反】全額返金であっても、すべての返金処理では必ずPMSから返金領収書を発行します。 | Setiap transaksi refund wajib disertai penerbitan struk refund di PMS."

#### Turn 5 (`step-2`)
- **Guest (JA):** "では、40,000円の返金手続きと領収書をお願いします。"
  - *Arti (ID):* "Kalau begitu mohon proses refund penuh ¥40,000 dan cetak struknya."

#### Turn 6 (`step-3`)
- **Guest (JA):** "（全額返金40,000円と明細書のお渡しを待っている…）"
  - *Arti (ID):* "Menunggu staf menyerahkan refund penuh ¥40,000, struk, dan ucapan perpisahan..."
- **A (`hk9e-keigo` | CORRECT):** "全額40,000円と領収書でございます。お気をつけてお帰りくださいませ。"
  - *Arti (ID):* "Berikut refund ¥40,000 dan struk Anda. Hati-hati dalam perjalanan pulang."
- **B (`hk9e-baito` | DISTRACTOR):** "40,000円のお返しになります。またのご来店お待ちしてます。"
  - *Arti (ID):* "Ini menjadi pengembalian ¥40,000. Kami tunggu kunjungan toko berikutnya."
  - *Feedback (JA/ID):* "【バイト敬語・用語ミス】「お返しになります」「ご来店」は誤りです。「お渡しいたします」「またのお越し」を使いましょう。 | Jangan gunakan "お返しになります" dan "ご来店". Gunakan "お渡しいたします" dan "またのお越し"."
- **C (`hk9e-sonkeigo` | DISTRACTOR):** "40,000円をお預かりいたしまして、またのお越しをお待ちなさいます。"
  - *Arti (ID):* "Saya menerima (arah terbalik!) ¥40,000 dan menunggu (Sonkeigo keliru) Anda lagi."
  - *Feedback (JA/ID):* "【謙譲語と尊敬語の混同】返金と再訪の挨拶には「ご返金いたします」「お待ち申し上げております」を正しく使いましょう。 | Gunakan "ご返金いたします" dan "お待ち申し上げております"."

### Template: `scn-hakuba-luggage-transport`

#### Turn 1 (`step-1`)
- **Guest (JA):** "すみません、夕方の電車まで白馬村を散歩したいのですが、荷物を預けて白馬駅行きのシャトルバス乗り場を教えていただけますか？"
  - *Arti (ID):* "Permisi, saya ingin jalan-jalan di Desa Hakuba sebelum kereta sore. Bisakah saya menitipkan koper dan menanyakan lokasi halte bus shuttle ke Stasiun Hakuba?"
- **A (`hk10-keigo` | CORRECT):** "かしこまりました。お荷物はフロントにて無料でお預かりいたします。"
  - *Arti (ID):* "Baik, koper Anda kami simpan gratis di meja front desk."
- **B (`hk10-sonkeigo` | DISTRACTOR):** "お荷物をお預かりになられまして、私がご案内なさいます。"
  - *Arti (ID):* "Anda menitipkan kepada saya (Sonkeigo terbalik!) dan saya sendiri memandu Anda."
  - *Feedback (JA/ID):* "【尊敬語の主語ミス】お客様をお預かり・ご案内するのはスタッフですので、謙譲語「お預かりいたします」「ご案内いたします」を使いましょう。 | Staf menggunakan Kenjougo untuk tindakannya sendiri: "お預かりいたします" dan "ご案内いたします"."
- **C (`hk10-wrong-proc` | DISTRACTOR):** "チェックアウト後は預かれませんので駅のロッカーへどうぞ。"
  - *Arti (ID):* "Setelah check-out kami tidak menerima penitipan, silakan pakai loker stasiun."
  - *Feedback (JA/ID):* "【おもてなしSOP違反】当ホテルではチェックアウト当日のお荷物預かりを無料で承っております。PMSで荷物預かりを登録しましょう。 | Hotel selalu menyediakan penitipan bagasi gratis (荷物預かり) bagi tamu check-out di hari yang sama! Catat di PMS."

#### Turn 2 (`step-open-2`)
- **Guest (JA):** "無料で助かります！白馬駅行きシャトルバスの乗り場はどこですか？"
  - *Arti (ID):* "Gratis sangat membantu! Di mana halte bus shuttle ke Stasiun Hakuba?"
- **A (`hk10o2-keigo` | CORRECT):** "正面玄関右手から30分毎に出ております。身分証を拝見できますか。"
  - *Arti (ID):* "Di sebelah kanan pintu utama tiap 30 menit. Boleh lihat identitas Anda?"
- **B (`hk10o2-baito` | DISTRACTOR):** "玄関出てすぐの方です。パスポートの方、見せてもらえますか。"
  - *Arti (ID):* "Bagian keluar pintu langsung ya. Boleh lihat bagian paspornya?"
  - *Feedback (JA/ID):* "【バイト敬語・案内不足】「〜の方」の重複を避け、「正面玄関右手・30分毎」と身分証の確認を正確に伝えましょう。 | Hindari pengulangan "〜の方" dan sebutkan arah kanan serta jadwal tiap 30 menit."
- **C (`hk10o2-wrong` | DISTRACTOR):** "バスは裏口から1時間おきです。荷物の登録は不要ですよ。"
  - *Arti (ID):* "Bus berangkat tiap 1 jam dari pintu belakang; bagasi tak perlu dicatat."
  - *Feedback (JA/ID):* "【案内・SOP違反】シャトルは正面玄関右手から30分毎に出発し、お荷物預かりには必ず本人確認とPMS登録が必要です。 | Shuttle bus berangkat dari kanan pintu utama tiap 30 menit, dan bagasi WAJIB diverifikasi ID serta dicatat di PMS."

#### Turn 3 (`step-2`)
- **Guest (JA):** "パスポートです。15時ごろ引き取りに参りますのでよろしくお願いします。"
  - *Arti (ID):* "Ini paspornya. Saya akan kembali mengambil sekitar pukul 15:00, mohon bantuannya."

#### Turn 4 (`step-3`)
- **Guest (JA):** "（パスポートと荷物引換券のお渡しを待っている…）"
  - *Arti (ID):* "Menunggu staf mengembalikan paspor dan menyerahkan tiket penitipan bagasi..."
- **A (`hk10e-keigo` | CORRECT):** "パスポートと荷物預かり引換券をお渡しいたします。"
  - *Arti (ID):* "Berikut paspor dan tiket penitipan bagasi Anda."
- **B (`hk10e-baito` | DISTRACTOR):** "パスポートと引換券の方になります。なくさないでくださいね。"
  - *Arti (ID):* "Ini menjadi bagian paspor dan tiketnya. Jangan sampai hilang ya."
  - *Feedback (JA/ID):* "【バイト敬語】「〜の方になります」ではなく「お渡しいたします」を使いましょう。 | "〜の方になります" adalah Baito Keigo. Gunakan "お渡しいたします"."
- **C (`hk10e-sonkeigo` | DISTRACTOR):** "引換券をお預かりいたしましたので、私が大切に持ち帰ります。"
  - *Arti (ID):* "Saya terima tiketnya dari Anda dan akan saya bawa pulang sendiri."
  - *Feedback (JA/ID):* "【方向の誤り】荷物引換券はお客様に「お渡しいたします」ものであり、スタッフが持ち帰るものではありません。 | Tiket klaim bagasi diserahkan kepada tamu ("お渡しいたします"), bukan dibawa staf."

#### Turn 5 (`step-close-2`)
- **Guest (JA):** "15時に戻る際、受取りに必要なものはありますか？"
  - *Arti (ID):* "Saat kembali pukul 15:00, apa yang perlu saya tunjukkan untuk mengambil koper?"
- **A (`hk10e2-keigo` | CORRECT):** "お戻りの際はこの引換券をお見せください。白馬散策をお楽しみくださいませ。"
  - *Arti (ID):* "Saat kembali silakan tunjukkan tiket ini. Selamat menikmati jalan-jalan di Hakuba!"
- **B (`hk10e2-baito` | DISTRACTOR):** "顔を覚えてるので手ぶらで大丈夫ですよ！気をつけて！"
  - *Arti (ID):* "Saya hafal wajah Anda kok, jadi datang tanpa tiket pun aman! Hati-hati!"
  - *Feedback (JA/ID):* "【SOP違反・言葉遣い】お引き取り時は別スタッフ対応の場合もあるため、必ず引換券のご提示をお願いしましょう。 | Tiket klaim bagasi wajib ditunjukkan saat pengambilan, bukan mengandalkan hafalan wajah."
- **C (`hk10e2-sonkeigo` | DISTRACTOR):** "15時に私がお戻りいたしますので、お待ちくださいませ。"
  - *Arti (ID):* "Pukul 15:00 saya sendiri akan kembali ke sini, jadi harap tunggu saya."
  - *Feedback (JA/ID):* "【主語の誤り】15時に戻られるのはお客様ですので、「お戻りの際はこちらをお見せください」が正解です。 | Yang kembali adalah tamu ("お戻りの際は"), sedangkan staf menunggu kedatangan tamu."

### Template: `scn-hakuba-onsen-facility`

#### Turn 1 (`step-1`)
- **Guest (JA):** "すみません、401号室の{guest_name}です。これから2階の温泉に入りたいのですがタオルは脱衣所にありますか？あと、1階のスキーロッカーがカードキーで開かなくて困っています。"
  - *Arti (ID):* "Permisi, saya {guest_name} dari kamar 401. Saya ingin ke onsen di lantai 2, apakah handuk tersedia di ruang ganti? Lalu loker ski saya di 1F tidak mau terbuka dengan kartu kunci."
- **A (`hk11-keigo` | CORRECT):** "ご不便をお詫び申し上げます。2階温泉はお部屋のタオルをご持参ください。"
  - *Arti (ID):* "Mohon maaf atas kendala ini. Harap bawa handuk dari kamar Anda ke Onsen 2F."
- **B (`hk11-baito` | DISTRACTOR):** "タオルの方、部屋から持っていく方になりますがよろしかったですか。"
  - *Arti (ID):* "Bagian handuknya menjadi yang dibawa dari kamar, oke ya?"
  - *Feedback (JA/ID):* "【バイト敬語・謝罪不足】「〜の方」の重複に加え、ロッカーの鍵が開かなかったご不便へのお詫びが漏れています。 | Pengulangan "〜の方" dan lupa meminta maaf atas kendala kartu kunci."
- **C (`hk11-wrong-proc` | DISTRACTOR):** "タオルは温泉にございます。ロッカーは明日までお待ちください。"
  - *Arti (ID):* "Handuk ada banyak di onsen. Untuk loker, tunggu sampai besok saja."
  - *Feedback (JA/ID):* "【施設案内・SOP違反】アルプスホテル白馬の2階温泉はお部屋のタオルをご持参いただく規則であり、鍵の不具合は直ちに対応する必要があります。 | Di ALPS HOTEL HAKUBA, Onsen 2F mengharuskan tamu membawa handuk dari kamar, dan kendala kunci wajib segera ditangani!"

#### Turn 2 (`step-open-2`)
- **Guest (JA):** "なるほど、部屋から持っていきます。1階ロッカーが開かない件はどうなりますか？"
  - *Arti (ID):* "Oh begitu, saya bawa dari kamar. Lalu bagaimana dengan loker ski 1F saya yang tidak terbuka?"
- **A (`hk11o2-keigo` | CORRECT):** "すぐキーを再発行いたしますので、ご本人確認に身分証を拝見できますか。"
  - *Arti (ID):* "Kami terbitkan ulang kuncinya sekarang—bolehkah saya memeriksa identitas Anda?"
- **B (`hk11o2-baito` | DISTRACTOR):** "免許証の方、出してもらえれば直ると思います。"
  - *Arti (ID):* "Keluarkan saja bagian SIM-nya, nanti paling juga bener sendiri."
  - *Feedback (JA/ID):* "【バイト敬語・曖昧表現】「〜の方」「直ると思います」を避け、キー再発行のため身分証を拝見する旨を明確に伝えましょう。 | Hindari "〜の方" dan kata ragu "直ると思います"; nyatakan penerbitan ulang kunci dengan tegas."
- **C (`hk11o2-wrong` | DISTRACTOR):** "本人確認は不要です。予備のマスターキーをお貸ししますね。"
  - *Arti (ID):* "Tidak perlu cek ID. Saya pinjamkan saja kunci master cadangan staf."
  - *Feedback (JA/ID):* "【セキュリティ違反】本人確認なしでの対応や、スタッフ用マスターキーの貸し出しは厳禁です。 | Terlarang keras meminjamkan master key dan melewatkan verifikasi ID saat penerbitan ulang kunci kamar!"

#### Turn 3 (`step-2`)
- **Guest (JA):** "こちらが免許証です。1階ロッカーも開くように再発行をお願いします。"
  - *Arti (ID):* "Ini SIM saya. Tolong terbitkan ulang kunci agar bisa membuka loker 1F juga ya."

#### Turn 4 (`step-3`)
- **Guest (JA):** "（新しい連動キーと免許証のお渡しを待っている…）"
  - *Arti (ID):* "Menunggu staf menyerahkan SIM dan kartu kunci baru yang sudah sinkron dengan Ski Locker 1F..."
- **A (`hk11e-keigo` | CORRECT):** "ロッカー連動の新しいキーと免許証をお渡しします。旧カードは無効です。"
  - *Arti (ID):* "Berikut SIM dan kunci baru yang terhubung ke loker; kartu lama sudah nonaktif."
- **B (`hk11e-baito` | DISTRACTOR):** "新しいキーの方になります。これで開くはずですよ。"
  - *Arti (ID):* "Ini menjadi bagian kunci barunya. Harusnya pakai ini sudah kebuka ya."
  - *Feedback (JA/ID):* "【バイト敬語・確認漏れ】「〜の方になります」を避け、旧カードが無効化されたことも明確にお伝えしましょう。 | Hindari "〜の方になります" dan konfirmasikan bahwa kartu lama sudah dinonaktifkan."
- **C (`hk11e-wrong` | DISTRACTOR):** "新しいキーです。旧カードも予備としてそのまま使えます。"
  - *Arti (ID):* "Ini kunci barunya. Kartu lama masih bisa dipakai sebagai cadangan kok."
  - *Feedback (JA/ID):* "【キーSOP違反】セキュリティ上、キー再発行を行うと旧カードは自動的に無効化されます。 | Saat Reissue Key dilakukan, kartu lama otomatis dinonaktifkan demi keamanan."

#### Turn 5 (`step-close-2`)
- **Guest (JA):** "これで安心です。ところで今夜の温泉は何時まで入れますか？"
  - *Arti (ID):* "Lega rasanya! Ngomong-ngomong, malam ini onsen buka sampai jam berapa ya?"
- **A (`hk11e2-keigo` | CORRECT):** "温泉は22時まで営業しております。どうぞごゆっくりお寛ぎくださいませ。"
  - *Arti (ID):* "Onsen buka sampai 22:00. Silakan menikmati waktu berendam dengan nyaman."
- **B (`hk11e2-baito` | DISTRACTOR):** "温泉の方、22時までになりますのでお気をつけて。"
  - *Arti (ID):* "Bagian onsennya menjadi sampai jam 22:00 ya, hati-hati."
  - *Feedback (JA/ID):* "【バイト敬語】「温泉の方」「〜になります」を避け、「営業しております」と丁寧にお伝えしましょう。 | "温泉の方" dan "〜になります" adalah Baito Keigo. Gunakan "営業しております"."
- **C (`hk11e2-sonkeigo` | DISTRACTOR):** "私が2階温泉でごゆっくりお寛ぎいたしますので、お先にどうぞ。"
  - *Arti (ID):* "Saya sendiri akan bersantai (Kenjougo!) di onsen 2F, silakan duluan."
  - *Feedback (JA/ID):* "【謙譲語と尊敬語の混同】お客様に温泉でのリラックスを勧める際に「お寛ぎいたします」は誤用です。「お寛ぎくださいませ」を使いましょう。 | Jangan menggunakan "お寛ぎいたします" untuk diri sendiri kepada tamu; gunakan "お寛ぎくださいませ"."

## Audit Summary

| Metric | Value | Status |
| --- | --- | --- |
| Shifts Exported | 12 (Shift 1–12) | Verified |
| Scenario Templates | 28 (all unique) | Verified |
| Dialogue & Wait Turns | 161 | Verified |
| Response Options (A/B/C) | 399 (incl. `db-sonkeigo` & `wdc-sonkeigo`) | Zero ID Mismatches |
| Distractor Feedbacks | 266 | Verified |
| Furigana / Ruby Markup | 0 remaining | Zero Furigana Tags |
| `{guest_name}` Placeholders | 28 JA / 28 ID | Preserved Verbatim (No Extra Honorific Tokens) |
| Currency Format (`¥X,XXX` / `X,XXX円`) | 0 dot-separator defects | Comma Thousand Separators Intact |
