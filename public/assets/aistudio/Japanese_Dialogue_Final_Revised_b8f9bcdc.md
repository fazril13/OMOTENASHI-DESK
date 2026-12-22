# ALPS HOTEL HAKUBA — Japanese (`ja`) Dialogue Script & Indonesian Gloss Export (Final Revised)

## Shift 1

### Template: `scn-smooth-checkin`

#### Turn 1 (`step-1`)
* **Guest (JA):** "こんばんは。本日チェックインをお願いしたい{guest_name}です。"
  * *Arti (ID):* "Selamat malam. Saya {guest_name}, ingin melakukan check-in hari ini."
* **A (`c1-keigo` | CORRECT):** "いらっしゃいませ、{guest_name}様。お待たせいたしました。"
  * *Arti (ID):* "Selamat datang, {guest_name}様. Mohon maaf telah menunggu."
* **B (`c1-baito` | DISTRACTOR):** "いらっしゃいませ。{guest_name}様のご予約でよろしかったでしょうか。"
  * *Arti (ID):* "Selamat datang. Apakah reservasi {guest_name}様 sudah benar tadi?"
  * *Feedback (JA/ID):* "【時制・バイト敬語】現在確認している内容に過去形「よろしかったでしょうか」を使うのは不自然です。「よろしいでしょうか」を使いましょう。 | Menggunakan bentuk lampau pada konfirmasi yang sedang berlangsung terdengar tidak alami."
* **C (`c1-sonkeigo-mix` | DISTRACTOR):** "いらっしゃいませ。{guest_name}様、ただいま私がお伺いになられます。"
  * *Arti (ID):* "Selamat datang, {guest_name}様. Sekarang saya sendiri akan mengecek."
  * *Feedback (JA/ID):* "【敬語の混同】「お伺い」は謙譲語のため、尊敬の「〜になられます」と組み合わせられません。「確認いたします」を使いましょう。 | Jangan menggabungkan Kenjougo dan Sonkeigo untuk tindakan staf."

#### Turn 2 (`step-open-2`)
* **Guest (JA):** "予約の確認に何か必要ですか？"
  * *Arti (ID):* "Apakah ada yang diperlukan untuk memeriksa reservasi?"
* **A (`c1b-keigo` | CORRECT):** "恐れ入りますが、身分証明書をご提示いただけますでしょうか。"
  * *Arti (ID):* "Mohon maaf, bolehkah Anda menunjukkan kartu identitas?"
* **B (`c1b-sop-context` | DISTRACTOR):** "ご予約番号は控えておりますので、お名前だけで結構です。"
  * *Arti (ID):* "Nomor reservasinya sudah tercatat, jadi cukup nama saja."
  * *Feedback (JA/ID):* "【本人確認SOP違反】チェックイン時は原則として身分証明書の提示・照合が必要です。 | Selalu minta kartu identitas sesuai prosedur check-in."
* **C (`c1b-sonkeigo-mix` | DISTRACTOR):** "ただいま私が身分証明書を拝見されます。"
  * *Arti (ID):* "Sekarang saya sendiri akan melihat kartu identitas Anda."
  * *Feedback (JA/ID):* "【敬語の混同】「拝見」は謙譲語のため「〜されます」と結び付きません。「拝見いたします」が正解です。 | Gunakan bentuk merendah yang tepat untuk tindakan staf."

#### Turn 3 (`step-calc`)
* **Guest (JA):** "禁煙のシングルルームを1泊で予約していますが、本日のお会計はおいくらですか？"
  * *Arti (ID):* "Saya memesan kamar Single Non-Smoking untuk 1 malam. Berapa total tagihan saya hari ini?"
* **A (`c2-calc-keigo` | CORRECT):** "禁煙シングル1泊でございますね。ご料金は9,800円でございます。"
  * *Arti (ID):* "Single Non-Smoking 1 malam ya. Biaya menginap Anda ¥9,800."
* **B (`c2-calc-math` | DISTRACTOR):** "禁煙シングル1泊で、ご料金は14,800円でございます。"
  * *Arti (ID):* "Single Non-Smoking 1 malam, biayanya ¥14,800."
  * *Feedback (JA/ID):* "【料金計算ミス】シングルは1泊9,800円です（14,800円はダブル料金）。PMSの客室タイプと料金を確認しましょう。 | Periksa kembali tipe kamar dan tarif di PMS."
* **C (`c2-calc-baito` | DISTRACTOR):** "シングル1泊で9,800円になりますが、こちらでよろしかったでしょうか。"
  * *Arti (ID):* "Single 1 malam jadi ¥9,800, apakah ini oke tadi?"
  * *Feedback (JA/ID):* "【レジ言葉・時制】料金案内で「〜になります」や過去形「よろしかったでしょうか」を使うと硬さが抜けます。「9,800円でございます」を使いましょう。 | Hindari "〜になります" saat menyampaikan tarif resmi."

#### Turn 4 (`step-calc-2`)
* **Guest (JA):** "そのまま精算をお願いできますか？"
  * *Arti (ID):* "Bisakah kita lanjutkan ke pembayarannya?"
* **A (`c2b-keigo` | CORRECT):** "お支払い方法はいかがいたしましょうか。"
  * *Arti (ID):* "Bagaimana metode pembayaran yang Anda inginkan?"
* **B (`c2b-sop` | DISTRACTOR):** "現金のみでございます。先にお支払いいただけますか。"
  * *Arti (ID):* "Kami hanya menerima uang tunai. Bisa dibayar di muka sekarang?"
  * *Feedback (JA/ID):* "【会計SOP違反】当館ではクレジットカードと現金の両方をご利用いただけます。 | Jangan menolak kartu kredit secara keliru."
* **C (`c2b-assumption` | DISTRACTOR):** "カード決済でよろしいですね。端末にお通しします。"
  * *Arti (ID):* "Pakai kartu kredit saja ya. Saya proses di mesin."
  * *Feedback (JA/ID):* "【確認不足】お客様の希望を伺わずに決済手段を決めつけず、「いかがいたしましょうか」と尋ねましょう。 | Konfirmasi metode pembayaran terlebih dahulu."

#### Turn 5 (`step-2`)
* **Guest (JA):** "クレジットカードでお願いします。手続きをよろしくお願いいたします。"
  * *Arti (ID):* "Mohon proses dengan kartu kredit. Tolong bantuannya untuk prosedurnya."

#### Turn 6 (`step-3`)
* **Guest (JA):** "（領収書とルームキーのお渡しを待っている）"
  * *Arti (ID):* "Menunggu staf menyerahkan struk pembayaran dan kunci kamar..."
* **A (`c3-keigo` | CORRECT):** "領収書とルームキーをお渡しいたします。お部屋番号はキーケースをご確認ください。"
  * *Arti (ID):* "Ini struk dan kunci kamar Anda. Nomor kamar tertera di sampul kunci."
* **B (`c3-sop-privacy` | DISTRACTOR):** "301号室のルームキーでございます。3階へどうぞ。"
  * *Arti (ID):* "Ini kunci kamar 301. Silakan ke lantai 3."
  * *Feedback (JA/ID):* "【防犯・プライバシーSOP違反】ロビーで部屋番号を声に出して読むのは違反です。キーケースの文字をご案内しましょう。 | Dilarang menyebut nomor kamar keras-keras di lobi."
* **C (`c3-direction` | DISTRACTOR):** "領収書とルームキーをお預かりいたします。"
  * *Arti (ID):* "Saya menerima struk dan kunci Anda."
  * *Feedback (JA/ID):* "【方向ミス】お渡しする場面で「お預かりいたします」は逆になります。「お渡しいたします」を使いましょう。 | Arah memberi/menerima terbalik."

#### Turn 7 (`step-close-2`)
* **Guest (JA):** "エレベーターはどちらでしょうか？"
  * *Arti (ID):* "Di sebelah mana posisi liftnya?"
* **A (`c3b-keigo` | CORRECT):** "エレベーターは左手にございます。ごゆっくりお寛ぎくださいませ。"
  * *Arti (ID):* "Lift berada di sebelah kiri. Silakan beristirahat dengan nyaman."
* **B (`c3b-time-sop` | DISTRACTOR):** "エレベーターは左手にございます。朝食はもう終了しております。"
  * *Arti (ID):* "Lift di sebelah kiri. Sarapan sudah selesai."
  * *Feedback (JA/ID):* "【文脈・案内不足】質問に答えた後、不要な案内を断定せず、チェックイン時の基本案内のみに留めましょう。 | Jaga fokus jawaban sesuai konteks check-in."
* **C (`c3b-sonkeigo-mix` | DISTRACTOR):** "エレベーターは左手に参りますので、ごゆっくりどうぞ。"
  * *Arti (ID):* "Liftnya datang ke sebelah kiri, silakan beristirahat."
  * *Feedback (JA/ID):* "【語彙の誤用】移動を表す「参ります」は固定された設備の位置には使えません。「ございます」を使いましょう。 | Gunakan "ございます" untuk lokasi fasilitas."

### Template: `scn-anomaly-typo`

#### Turn 1 (`step-1`)
* **Guest (JA):** "すみません、{guest_name}です。禁煙のダブルルームを2泊で予約しました。"
  * *Arti (ID):* "Permisi, saya {guest_name}. Saya memesan kamar Double Non-Smoking untuk 2 malam."
* **A (`c1-keigo` | CORRECT):** "いらっしゃいませ、{guest_name}様。ただいまご予約をお調べいたします。"
  * *Arti (ID):* "Selamat datang, {guest_name}様. Saya akan segera memeriksa reservasi Anda."
* **B (`c1-sop-context` | DISTRACTOR):** "いらっしゃいませ。本日はチェックアウトのお手続きでございますね。"
  * *Arti (ID):* "Selamat datang. Hari ini proses check-out ya."
  * *Feedback (JA/ID):* "【状況・文脈ミス】お客様はチェックインでご来館されています。画面と状況を確認しましょう。 | Periksa status tamu di PMS sebelum menyapa."
* **C (`c1-sonkeigo-mix` | DISTRACTOR):** "お客様が先ほど申しましたお名前で、ただいまお調べいたします。"
  * *Arti (ID):* "Saya akan mencari menggunakan nama yang tadi Anda katakan."
  * *Feedback (JA/ID):* "【敬語の混同】「申しました」は自分側向けです。お客様には「おっしゃいました」を使いましょう。 | Gunakan "おっしゃいました" untuk tindakan tamu."

#### Turn 2 (`step-open-2`)
* **Guest (JA):** "本人確認の書類をお出ししましょうか？"
  * *Arti (ID):* "Apakah saya perlu menunjukkan dokumen identitas?"
* **A (`c1b-keigo` | CORRECT):** "恐れ入りますが、パスポートをご提示いただけますでしょうか。"
  * *Arti (ID):* "Mohon maaf, bolehkah Anda menunjukkan paspor Anda?"
* **B (`c1b-time-baito` | DISTRACTOR):** "パスポートをお預かりしましたでしょうか。"
  * *Arti (ID):* "Apakah saya sudah menerima paspornya tadi?"
  * *Feedback (JA/ID):* "【時制ミス】依頼する時点では「よろしいでしょうか」または「いただけますでしょうか」を使います。 | Hindari bentuk lampau untuk permintaan saat ini."
* **C (`c1b-sonkeigo-mix` | DISTRACTOR):** "ただいま私がパスポートを拝見なされますので、お渡しください。"
  * *Arti (ID):* "Sekarang saya sendiri akan melihat paspor Anda."
  * *Feedback (JA/ID):* "【敬語の混同】「拝見」に「〜なされます」は付けられません。「拝見いたします」を使いましょう。 | Perbaiki bentuk Kenjougo menjadi "拝見いたします"."

#### Turn 3 (`step-2`)
* **Guest (JA):** "予約サイトで事前決済を済ませていますが、確認できましたか？"
  * *Arti (ID):* "Saya sudah membayar lunas lewat situs booking, apakah sudah terkonfirmasi?"

#### Turn 4 (`step-3`)
* **Guest (JA):** "（予約データ修正の説明を待っている）"
  * *Arti (ID):* "Menunggu staf menjelaskan perbaikan data reservasi..."
* **A (`c3-keigo` | CORRECT):** "お名前の綴りと重複予約を修正いたしました。申し訳ございません。"
  * *Arti (ID):* "Kami telah memperbaiki ejaan nama dan membatalkan reservasi ganda Anda. Mohon maaf."
* **B (`c3-sop-error` | DISTRACTOR):** "予約サイトのミスでございます。サイトへ直接お問い合わせください。"
  * *Arti (ID):* "Itu kesalahan situs booking. Silakan hubungi situs tersebut langsung."
  * *Feedback (JA/ID):* "【おもてなしSOP違反】外部サイトのせいにせず、フロントで誠実に確認・修正案内を行いましょう。 | Jangan melempar tanggung jawab ke OTA."
* **C (`c3-baito` | DISTRACTOR):** "お待たせしてすみません。重複分はキャンセルになりました。"
  * *Arti (ID):* "Maaf menunggu. Bagian duplikatnya jadi batal."
  * *Feedback (JA/ID):* "【表現の精度】ホテルのお詫びでは「申し訳ございません」と「キャンセルいたしました」が適切です。 | Gunakan "申し訳ございません" di meja resepsionis."

#### Turn 5 (`step-close-2`)
* **Guest (JA):** "二重請求の心配はありませんか？"
  * *Arti (ID):* "Apakah tidak ada risiko tertagih dua kali?"
* **A (`c3b-keigo` | CORRECT):** "二重請求はございません。パスポートとルームキーをお返しいたします。"
  * *Arti (ID):* "Tidak ada penagihan ganda. Berikut paspor dan kunci kamar Anda."
* **B (`c3b-baito` | DISTRACTOR):** "請求は二重になりません。こちらパスポートと鍵です。"
  * *Arti (ID):* "Tagihan tidak jadi ganda. Ini paspor dan kuncinya."
  * *Feedback (JA/ID):* "【表現の精度】「二重請求はございません」と明確に伝え、返却表現も整えましょう。 | Gunakan "二重請求はございません"."
* **C (`c3b-direction` | DISTRACTOR):** "二重請求はございません。パスポートをお預かりいたします。"
  * *Arti (ID):* "Tidak ada penagihan ganda. Saya terima paspor Anda."
  * *Feedback (JA/ID):* "【方向ミス】お返しする場面では「お返しいたします」を使います。 | Gunakan "お返しいたします" saat mengembalikan paspor."

## Shift 2

### Template: `scn-walkin-highfloor`

#### Turn 1 (`step-1`)
* **Guest (JA):** "あの、予約をしていないのですが、今夜から2泊で高層階の禁煙シングルは空いていますか？"
  * *Arti (ID):* "Maaf, saya belum memesan. Apakah ada kamar Single Non-Smoking lantai tinggi untuk 2 malam mulai malam ini?"
* **A (`c1-keigo` | CORRECT):** "かしこまりました。ただいま高層階の空室状況を確認いたします。"
  * *Arti (ID):* "Baik, dimengerti. Saya akan segera memeriksa ketersediaan kamar lantai tinggi."
* **B (`c1-sop-error` | DISTRACTOR):** "先に19,600円を頂戴できますか。部屋は後で確認します。"
  * *Arti (ID):* "Bisa bayar ¥19,600 dulu? Kamarnya saya cek nanti."
  * *Feedback (JA/ID):* "【ウォークインSOP違反】空室確認と登録・本人確認の前に料金を請求してはいけません。 | Cek ketersediaan kamar sebelum menagih pembayaran."
* **C (`c1-baito` | DISTRACTOR):** "はい、大丈夫です。高層階をお探しいたしますね。"
  * *Arti (ID):* "Ya, tidak masalah. Saya carikan lantai tingginya ya."
  * *Feedback (JA/ID):* "【口調】承諾時に「大丈夫です」や語尾の「〜ね」は控え、「かしこまりました」を使いましょう。 | Hindari "大丈夫です" sebagai respons formal."

#### Turn 2 (`step-open-2`)
* **Guest (JA):** "本人確認の書類をお出ししましょうか？"
  * *Arti (ID):* "Perlu saya tunjukkan kartu identitas saya?"
* **A (`c1b-keigo` | CORRECT):** "新規登録のため、ご本人確認書類をお預かりできますでしょうか。"
  * *Arti (ID):* "Untuk pendaftaran baru, bolehkah saya meminjam kartu identitas Anda?"
* **B (`c1b-sop-context` | DISTRACTOR):** "常連様ですので、確認はチェックアウト時で結構です。"
  * *Arti (ID):* "Karena tamu reguler, verifikasinya saat check-out saja."
  * *Feedback (JA/ID):* "【SOP違反】新規登録時はチェックイン時点で本人確認を行います。 | Verifikasi identitas wajib dilakukan saat pendaftaran."
* **C (`c1b-sonkeigo-mix` | DISTRACTOR):** "新規登録のため、私が免許証を拝見されます。"
  * *Arti (ID):* "Untuk pendaftaran, saya sendiri akan melihat SIM Anda."
  * *Feedback (JA/ID):* "【敬語の混同】「拝見」に「〜されます」は付けられません。「拝見いたします」が正解です。 | Gunakan "拝見いたします"."

#### Turn 3 (`step-calc`)
* **Guest (JA):** "高層階の禁煙シングルは空いていますか？2泊の料金はおいくらでしょうか。"
  * *Arti (ID):* "Apakah kamar Single Non-Smoking lantai tinggi tersedia? Berapa total biaya untuk 2 malam?"
* **A (`c2-calc-keigo` | CORRECT):** "高層階の禁煙シングルは2泊で合計19,600円でございます。"
  * *Arti (ID):* "High-floor Non-Smoking Single tersedia, total 2 malam ¥19,600."
* **B (`c2-calc-math` | DISTRACTOR):** "1泊9,800円ですので、2泊で合計18,600円でございます。"
  * *Arti (ID):* "Tarif per malam ¥9,800, jadi total 2 malam ¥18,600."
  * *Feedback (JA/ID):* "【料金計算ミス】9,800円 × 2泊 ＝ 19,600円です（18,600円ではありません）。 | Periksa ulang perkalian tarif."
* **C (`c2-calc-baito` | DISTRACTOR):** "高層階は2泊で19,600円になりますが、お決まりでしょうか。"
  * *Arti (ID):* "Lantai tinggi 2 malam jadi ¥19,600, sudah pasti ya?"
  * *Feedback (JA/ID):* "【レジ言葉】「〜になります」を避け、「19,600円でございます」と案内しましょう。 | Gunakan "〜でございます"."

#### Turn 4 (`step-calc-2`)
* **Guest (JA):** "この金額で手続きをお願いできますか？"
  * *Arti (ID):* "Bisakah saya lanjutkan dengan tarif tersebut?"
* **A (`c2b-keigo` | CORRECT):** "お支払い方法はいかがいたしましょうか。"
  * *Arti (ID):* "Bagaimana metode pembayaran yang Anda inginkan?"
* **B (`c2b-sop` | DISTRACTOR):** "当館はカード決済のみとなっております。"
  * *Arti (ID):* "Hotel kami hanya menerima pembayaran kartu saja."
  * *Feedback (JA/ID):* "【会計SOP違反】現金・カードの両方を受け付けております。 | Jangan menolak pembayaran tunai."
* **C (`c2b-time-baito` | DISTRACTOR):** "お支払いは現金でよろしかったでしょうか。"
  * *Arti (ID):* "Apakah bayarnya tunai tadi?"
  * *Feedback (JA/ID):* "【時制ミス】現在確認しているため「よろしいでしょうか」を使いましょう。 | Hindari bentuk lampau pada konfirmasi."

#### Turn 5 (`step-2`)
* **Guest (JA):** "では、こちらの現金20,000円でお願いします。お釣りをいただけますか？"
  * *Arti (ID):* "Kalau begitu, ini uang tunai ¥20,000. Mohon diproses dan kembaliannya ya."

#### Turn 6 (`step-3`)
* **Guest (JA):** "（お釣りと領収書・ルームキーのお渡しを待っている）"
  * *Arti (ID):* "Menunggu staf menyerahkan uang kembalian, struk pembayaran, dan kunci kamar..."
* **A (`c3-keigo` | CORRECT):** "400円のお釣りと領収書、ルームキーをお渡しいたします。"
  * *Arti (ID):* "Berikut kembalian ¥400, struk, dan kunci kamar Anda."
* **B (`c3-baito` | DISTRACTOR):** "2万円からお預かりします。400円のお釣りになります。"
  * *Arti (ID):* "Saya terima dari ¥20,000. Ini jadi kembalian ¥400."
  * *Feedback (JA/ID):* "【バイト敬語】「〜からお預かりします」「〜になります」は避け、「お預かりいたします」「お渡しいたします」を使いましょう。 | Gunakan keigo hotel yang baku."
* **C (`c3-direction` | DISTRACTOR):** "400円のお釣りと領収書をお受け取りいたします。"
  * *Arti (ID):* "Saya menerima kembalian ¥400 dan struk."
  * *Feedback (JA/ID):* "【方向ミス】お渡しする場面で「お受け取りいたします」は逆になります。 | Arah memberi/menerima terbalik."

### Template: `scn-forgot-id`

#### Turn 1 (`step-1`)
* **Guest (JA):** "あのう、{guest_name}と申します。予約しているのですが、うっかり身分証明書を家に忘れてしまいまして…。"
  * *Arti (ID):* "Permisi, nama saya {guest_name}. Saya sudah punya reservasi, tapi saya lupa membawa kartu identitas dari rumah..."
* **A (`c1-keigo` | CORRECT):** "{guest_name}様、ご足労をおかけいたしました。記録の上、代替確認をいたします。"
  * *Arti (ID):* "{guest_name}様, mohon maaf atas kerepotannya. Setelah mencatat, saya akan lakukan verifikasi alternatif."
* **B (`c1-sop-error` | DISTRACTOR):** "国内のお客様ですので確認は不要です。鍵をお渡しします。"
  * *Arti (ID):* "Karena tamu domestik, tidak perlu verifikasi. Ini kunci Anda."
  * *Feedback (JA/ID):* "【防犯SOP違反】身分証をお忘れの場合は代替確認とPMSへの記録が必須です。 | Jangan melewati verifikasi alternatif."
* **C (`c1-sonkeigo-mix` | DISTRACTOR):** "{guest_name}様、恐縮ですが私が代替確認をなさいます。"
  * *Arti (ID):* "{guest_name}様, mohon maaf, saya sendiri melakukan verifikasi alternatif."
  * *Feedback (JA/ID):* "【主語ミス】「なさいます」はお客様向けです。スタッフは「確認いたします」を使います。 | Sesuaikan keigo dengan subjek tindakan."

#### Turn 2 (`step-open-2`)
* **Guest (JA):** "確認のために何をお伝えすればよいでしょうか？"
  * *Arti (ID):* "Apa yang perlu saya sebutkan untuk verifikasi alternatif?"
* **A (`c1b-keigo` | CORRECT):** "恐れ入りますが、お電話番号とご住所をお伺いできますでしょうか。"
  * *Arti (ID):* "Mohon maaf, bolehkah saya menanyakan nomor telepon dan alamat Anda?"
* **B (`c1b-sonkeigo-mix` | DISTRACTOR):** "お電話番号を私がご記入なさいますのでお知らせください。"
  * *Arti (ID):* "Saya sendiri akan menuliskan telepon Anda."
  * *Feedback (JA/ID):* "【敬語の混同】自分の記入動作に「ご記入なさいます」は使えません。「記録いたします」を使いましょう。 | Gunakan bentuk merendah untuk pencatatan staf."
* **C (`c1b-sop-context` | DISTRACTOR):** "お名前だけで結構ですので、連絡先は不要です。"
  * *Arti (ID):* "Cukup nama saja, kontak tidak perlu."
  * *Feedback (JA/ID):* "【SOP違反】代替確認では電話番号や住所の確認が必要です。 | Lengkapi data verifikasi alternatif."

#### Turn 3 (`step-2`)
* **Guest (JA):** "予約の支払いは事前に済んでいます。静かなお部屋をお願いいたします。"
  * *Arti (ID):* "Pembayarannya sudah lunas di muka. Mohon carikan kamar yang tenang ya."

#### Turn 4 (`step-3`)
* **Guest (JA):** "（確認の完了と静かな部屋の案内を待っている）"
  * *Arti (ID):* "Menunggu staf menyelesaikan verifikasi alternatif dan menyiapkan kamar tenang..."
* **A (`c3-keigo` | CORRECT):** "ご本人確認が完了いたしました。静かなお部屋をご用意いたしました。"
  * *Arti (ID):* "Verifikasi identitas selesai. Kami telah menyiapkan kamar yang tenang."
* **B (`c3-sop-context` | DISTRACTOR):** "確認は完了しておりますが、お支払いはまだお済みでございません。"
  * *Arti (ID):* "Konfirmasi selesai, tapi pembayaran belum lunas."
  * *Feedback (JA/ID):* "【文脈確認ミス】事前決済済みの案内を確認してから回答しましょう。 | Periksa status pembayaran di PMS."
* **C (`c3-sonkeigo-mix` | DISTRACTOR):** "私が静かなお部屋をご案内なされますので、お休みください。"
  * *Arti (ID):* "Saya sendiri akan membimbing ke kamar tenang, silakan istirahat."
  * *Feedback (JA/ID):* "【敬語の混同】スタッフの案内には「ご案内いたします」を使います。 | Gunakan "ご案内いたします"."

#### Turn 5 (`step-close-2`)
* **Guest (JA):** "ルームキーをお受け取りしてもよろしいですか？"
  * *Arti (ID):* "Boleh saya terima kunci kamarnya sekarang?"
* **A (`c3b-keigo` | CORRECT):** "ルームキーをお渡しいたします。どうぞごゆっくりお休みくださいませ。"
  * *Arti (ID):* "Ini kunci kamar Anda. Silakan beristirahat dengan nyaman."
* **B (`c3b-baito` | DISTRACTOR):** "こちらカギになります。ごゆっくりどうぞ。"
  * *Arti (ID):* "Ini kuncinya. Silakan santai."
  * *Feedback (JA/ID):* "【表現の精度】「ルームキーをお渡しいたします」と丁寧に案内しましょう。 | Gunakan ungkapan penyerahan yang formal."
* **C (`c3b-direction` | DISTRACTOR):** "お部屋のキーをお預かりいたします。お休みくださいませ。"
  * *Arti (ID):* "Saya menerima kunci kamar Anda."
  * *Feedback (JA/ID):* "【方向ミス】鍵をお渡しする際は「お渡しいたします」を使います。 | Arah penyerahan terbalik."

## Shift 3

### Template: `scn-complaint-ac`

#### Turn 1 (`step-1`)
* **Guest (JA):** "ちょっとすみません！401号室の{guest_name}ですが、部屋のエアコンが全然効かなくて暑いんです。別の禁煙シングルに替えてもらえますか？"
  * *Arti (ID):* "Permisi! Saya {guest_name} dari kamar 401. AC di kamar sama sekali tidak berfungsi dan panas sekali. Bisakah saya pindah ke kamar Single Non-Smoking lain?"
* **A (`c1-keigo` | CORRECT):** "大変申し訳ございません、{guest_name}様。ご不便をおかけいたしました。"
  * *Arti (ID):* "Kami mohon maaf sebesar-besarnya, {guest_name}様, atas ketidaknyamanan ini."
* **B (`c1-sop-skip-apology` | DISTRACTOR):** "かしこまりました。別の禁煙シングルをご案内いたします。"
  * *Arti (ID):* "Baik, dimengerti. Saya arahkan ke kamar Single Non-Smoking lain."
  * *Feedback (JA/ID):* "【クレーム対応SOP違反】最初にお詫びを述べずに手続きへ入ると冷淡な印象を与えます。 | Sampaikan permohonan maaf terlebih dahulu."
* **C (`c1-sonkeigo-mix` | DISTRACTOR):** "大変申し訳ございません。私がお部屋をお決めになります。"
  * *Arti (ID):* "Mohon maaf sebesar-besarnya. Saya sendiri akan menentukan kamar Anda."
  * *Feedback (JA/ID):* "【敬語の混同】「お決めになる」はお客様側の動作です。手配は「ご用意いたします」を使いましょう。 | Gunakan "ご用意いたします" untuk tindakan staf."

#### Turn 2 (`step-open-2`)
* **Guest (JA):** "別の禁煙シングルへすぐ移動できますか？"
  * *Arti (ID):* "Bisakah saya segera pindah ke Single Non-Smoking lain?"
* **A (`c1b-keigo` | CORRECT):** "すぐにご同等の禁煙シングルへご移動の手配をいたします。"
  * *Arti (ID):* "Saya akan segera mengatur perpindahan ke kamar Single Non-Smoking yang setara."
* **B (`c1b-sop-error` | DISTRACTOR):** "それでは喫煙シングルのお部屋へご移動をお願いできますか。"
  * *Arti (ID):* "Kalau begitu bersediakah Anda pindah ke kamar Single Smoking?"
  * *Feedback (JA/ID):* "【客室要望SOP違反】禁煙予約のお客様を喫煙室へ案内してはいけません。同等の禁煙室を用意しましょう。 | Pertahankan preferensi Non-Smoking."
* **C (`c1b-baito` | DISTRACTOR):** "別の禁煙へ部屋を替えますので、少々お待ちください。"
  * *Arti (ID):* "Saya ganti ke kamar Non-Smoking lain, tunggu sebentar."
  * *Feedback (JA/ID):* "【表現の精度】クレーム対応では「ご移動の手配をいたします」を使いましょう。 | Gunakan ungkapan yang lebih formal."

#### Turn 3 (`step-2`)
* **Guest (JA):** "新しい部屋の準備と、401号室の点検手配をお願いしますね。"
  * *Arti (ID):* "Tolong siapkan kamar baru dan atur pengecekan perbaikan untuk kamar 401 ya."

#### Turn 4 (`step-3`)
* **Guest (JA):** "（新しいルームキーのお渡しを待っている）"
  * *Arti (ID):* "Menunggu staf menyerahkan kunci kamar baru dan permohonan maaf..."
* **A (`c3-keigo` | CORRECT):** "改めまして誠に申し訳ございません。新しいお部屋のキーをお渡しいたします。"
  * *Arti (ID):* "Sekali lagi kami sungguh memohon maaf. Ini kunci kamar baru Anda."
* **B (`c3-sop-context` | DISTRACTOR):** "お待たせいたしました。チェックアウトのお手続きでございます。"
  * *Arti (ID):* "Terima kasih menunggu. Ini proses check-out."
  * *Feedback (JA/ID):* "【文脈ミス】現在は部屋移動に伴う鍵のお渡しです。 | Sesuaikan respons dengan konteks pindah kamar."
* **C (`c3-direction` | DISTRACTOR):** "このたびは申し訳ございません。新しいキーをお預かりします。"
  * *Arti (ID):* "Mohon maaf kali ini. Saya menerima kunci baru Anda."
  * *Feedback (JA/ID):* "【方向ミス】新しい鍵をお渡しする際は「お渡しいたします」を使います。 | Arah penyerahan terbalik."

#### Turn 5 (`step-close-2`)
* **Guest (JA):** "401号室のエアコンはしっかり直しておいてくださいね。"
  * *Arti (ID):* "Tolong pastikan AC kamar 401 diperbaiki dengan baik ya."
* **A (`c3b-keigo` | CORRECT):** "401号室は早急に点検いたします。どうぞごゆっくりお寛ぎください。"
  * *Arti (ID):* "Kamar 401 akan segera kami periksa. Silakan beristirahat dengan nyaman."
* **B (`c3b-sonkeigo-mix` | DISTRACTOR):** "私が401号室を点検されますので、ご安心ください。"
  * *Arti (ID):* "Saya sendiri akan memeriksa kamar 401, silakan tenang."
  * *Feedback (JA/ID):* "【敬語の混同】ホテル側の点検作業に「点検されます」は使えません。「点検いたします」が正解です。 | Gunakan "点検いたします"."
* **C (`c3b-baito` | DISTRACTOR):** "401は確認しますね。エアコンは大丈夫です。"
  * *Arti (ID):* "401 kami cek ya. AC aman kok."
  * *Feedback (JA/ID):* "【口調】「大丈夫です」はクレーム後の結びとして軽すぎます。 | Gunakan penutup yang lebih meyakinkan."

### Template: `scn-checkout-extras`

#### Turn 1 (`step-1`)
* **Guest (JA):** "おはようございます。404号室の{guest_name}です。チェックアウトをお願いします。"
  * *Arti (ID):* "Selamat pagi. Saya {guest_name} dari kamar 404. Saya ingin check-out."
* **A (`c1-keigo` | CORRECT):** "おはようございます、{guest_name}様。ご滞在はいかがでしたでしょうか。"
  * *Arti (ID):* "Selamat pagi, {guest_name}様. Bagaimana masa menginap Anda?"
* **B (`c1-sop-prepaid` | DISTRACTOR):** "宿泊料金は事前決済済みですので、このままお帰りいただけます。"
  * *Arti (ID):* "Biaya menginap sudah lunas di muka, Anda bisa langsung pulang sekarang."
  * *Feedback (JA/ID):* "【会計SOP違反】事前決済済みでも、朝食とミニバー（計2,100円）の未精算残高を確認しましょう。 | Periksa POS/folio tambahan sebelum melepas tamu."
* **C (`c1-time-baito` | DISTRACTOR):** "おはようございます。チェックアウトでよろしかったでしょうか。"
  * *Arti (ID):* "Selamat pagi. Check-out ya tadi?"
  * *Feedback (JA/ID):* "【時制ミス】現在確認しているため「よろしいでしょうか」を使いましょう。 | Hindari bentuk lampau saat konfirmasi."

#### Turn 2 (`step-open-2`)
* **Guest (JA):** "ルームキーをお返しすればよろしいですか？"
  * *Arti (ID):* "Apakah saya kembalikan kunci kamarnya sekarang?"
* **A (`c1b-keigo` | CORRECT):** "追加のご利用分を確認いたしますので、ルームキーをお預かりいたします。"
  * *Arti (ID):* "Saya periksa tagihan tambahannya, mohon izin menerima kunci kamarnya."
* **B (`c1b-sonkeigo-mix` | DISTRACTOR):** "ただいま私がルームキーをお預かりされます。"
  * *Arti (ID):* "Sekarang saya sendiri menerima kunci kamar Anda."
  * *Feedback (JA/ID):* "【敬語の混同】「お預かり」に「〜されます」は付けられません。「お預かりいたします」が正解です。 | Gunakan "お預かりいたします"."
* **C (`c1b-sop-context` | DISTRACTOR):** "ルームキーは記念にお持ち帰りいただけます。"
  * *Arti (ID):* "Kunci kamar boleh dibawa pulang sebagai kenang-kenangan."
  * *Feedback (JA/ID):* "【SOP違反】チェックアウト時はルームキーを回収します。 | Minta pengembalian kunci kamar saat check-out."

#### Turn 3 (`step-calc`)
* **Guest (JA):** "追加のご利用分は合計でおいくらになりますか？"
  * *Arti (ID):* "Jadi berapa total rincian biaya tambahannya?"
* **A (`c2-calc-keigo` | CORRECT):** "ご朝食1,500円とミニバー600円で合計2,100円でございます。"
  * *Arti (ID):* "Sarapan ¥1,500 dan minibar ¥600, total tagihan ¥2,100."
* **B (`c2-calc-math` | DISTRACTOR):** "ご朝食1,500円とミニバー600円で合計2,500円でございます。"
  * *Arti (ID):* "Sarapan ¥1,500 dan minibar ¥600, jadi totalnya ¥2,500."
  * *Feedback (JA/ID):* "【料金計算ミス】1,500円 ＋ 600円 ＝ 2,100円です（2,500円ではありません）。 | Jumlahkan rincian dengan teliti."
* **C (`c2-calc-baito` | DISTRACTOR):** "朝食とミニバーで、合計2,100円になります。"
  * *Arti (ID):* "Sarapan dan minibar totalnya jadi ¥2,100."
  * *Feedback (JA/ID):* "【レジ言葉】合計案内は「2,100円でございます」を使いましょう。 | Gunakan "〜でございます"."

#### Turn 4 (`step-calc-2`)
* **Guest (JA):** "お部屋代も一緒に支払う必要はありますか？"
  * *Arti (ID):* "Apakah saya perlu membayar biaya kamar lagi bersamaan?"
* **A (`c2b-keigo` | CORRECT):** "お部屋代は事前決済済みです。お支払い方法はいかがいたしましょうか。"
  * *Arti (ID):* "Biaya kamar sudah lunas di muka. Bagaimana metode pembayaran Anda?"
* **B (`c2b-sop` | DISTRACTOR):** "お部屋代と合わせて改めてご精算をお願いいたします。"
  * *Arti (ID):* "Mohon bayar ulang biaya kamar sekaligus sekarang."
  * *Feedback (JA/ID):* "【会計SOP違反】事前決済済みの客室料金を二重請求してはいけません。 | Tagih hanya biaya tambahan ¥2,100."
* **C (`c2b-baito` | DISTRACTOR):** "部屋代は済んでます。支払いはどうしますか？"
  * *Arti (ID):* "Biaya kamar sudah beres. Bayarnya bagaimana?"
  * *Feedback (JA/ID):* "【口調】「お支払い方法はいかがいたしましょうか」を使いましょう。 | Gunakan keigo yang sesuai."

#### Turn 5 (`step-2`)
* **Guest (JA):** "現金5,000円をお渡しします。お釣りと領収書をお願いします。"
  * *Arti (ID):* "Ini uang tunai ¥5,000. Mohon kembalian dan struknya ya."

#### Turn 6 (`step-3`)
* **Guest (JA):** "（お釣りと領収書のお渡しを待っている）"
  * *Arti (ID):* "Menunggu staf menyerahkan uang kembalian dan struk check-out..."
* **A (`c3-keigo` | CORRECT):** "お釣りの2,900円と領収書をお渡しいたします。"
  * *Arti (ID):* "Berikut saya serahkan kembalian ¥2,900 dan struk Anda."
* **B (`c3-direction` | DISTRACTOR):** "2,900円のお釣りと領収書をお預かりいたします。"
  * *Arti (ID):* "Saya menerima kembalian ¥2,900 dan struk."
  * *Feedback (JA/ID):* "【方向ミス】お渡しする場面で「お預かりいたします」は逆になります。 | Arah penyerahan terbalik."
* **C (`c3-baito` | DISTRACTOR):** "2,900円のお釣りとレシートになります。"
  * *Arti (ID):* "Ini jadi kembalian ¥2,900 dan struk."
  * *Feedback (JA/ID):* "【レジ言葉】「お渡しいたします」を使いましょう。 | Gunakan "お渡しいたします"."

#### Turn 7 (`step-close-2`)
* **Guest (JA):** "これでチェックアウト完了ですね。それでは失礼します。"
  * *Arti (ID):* "Check-out sudah selesai ya. Kalau begitu saya permisi."
* **A (`c3b-keigo` | CORRECT):** "お気をつけていってらっしゃいませ。またのお越しを心よりお待ち申し上げております。"
  * *Arti (ID):* "Hati-hati di jalan. Kami menantikan kedatangan Anda kembali."
* **B (`c3b-baito` | DISTRACTOR):** "ありがとうございました。またのご来店をお待ちしております。"
  * *Arti (ID):* "Terima kasih. Kami menantikan kunjungan toko Anda berikutnya."
  * *Feedback (JA/ID):* "【接客用語ミス】「ご来店」は店舗向けです。ホテルでは「またのお越し」を使いましょう。 | Gunakan istilah khusus hotel."
* **C (`c3b-sonkeigo-mix` | DISTRACTOR):** "私どもがまたお越しになるのをお待ちなさいます。"
  * *Arti (ID):* "Kami sendiri menunggu kedatangan Anda."
  * *Feedback (JA/ID):* "【敬語の混同】ホテル側の待機には「お待ち申し上げております」を使いましょう。 | Gunakan bentuk merendah yang baku."

### Template: `scn-noise-complaint`

#### Turn 1 (`step-1`)
* **Guest (JA):** "すみません、302号室ですが、エレベーターの音がうるさくて眠れません。静かな喫煙シングルに替われますか？"
  * *Arti (ID):* "Permisi, saya dari kamar 302. Suara lift sangat berisik sampai tidak bisa tidur. Bisakah pindah ke Single Smoking yang tenang?"
* **A (`c1-keigo` | CORRECT):** "夜分に大変申し訳ございません。ご迷惑をおかけいたしました。"
  * *Arti (ID):* "Mohon maaf sebesar-besarnya atas gangguan larut malam ini."
* **B (`c1-sop-preference` | DISTRACTOR):** "申し訳ございません。静かな禁煙シングルをご案内いたします。"
  * *Arti (ID):* "Mohon maaf. Saya arahkan ke kamar Single Non-Smoking yang tenang."
  * *Feedback (JA/ID):* "【客室要望SOP違反】ご希望は「喫煙」シングルです。無断で禁煙ルームへ変更してはいけません。 | Pertahankan preferensi merokok tamu."
* **C (`c1-sonkeigo-mix` | DISTRACTOR):** "申し訳ございません。大変な音を拝聴なさったのですね。"
  * *Arti (ID):* "Mohon maaf. Anda telah mendengar suara bising ya."
  * *Feedback (JA/ID):* "【敬語の混同】「拝聴」は謙譲語のためお客様には使えません。 | Gunakan ungkapan permohonan maaf yang wajar."

#### Turn 2 (`step-open-2`)
* **Guest (JA):** "静かな喫煙シングルにすぐ移動できますか？"
  * *Arti (ID):* "Bisakah saya segera pindah ke kamar Single Smoking yang tenang?"
* **A (`c1b-keigo` | CORRECT):** "すぐに静かな喫煙シングルのお部屋へ変更の手配をいたします。"
  * *Arti (ID):* "Saya akan segera mengatur perpindahan ke kamar Single Smoking yang tenang."
* **B (`c1b-sop-error` | DISTRACTOR):** "今夜はお部屋の変更ができかねますので、ご了承ください。"
  * *Arti (ID):* "Malam ini kami tidak bisa memindah kamar, harap maklum."
  * *Feedback (JA/ID):* "【クレーム対応SOP違反】PMSに静かな喫煙シングル（202号室）の空室があります。 | Cek Room Rack sebelum menolak permintaan tamu."
* **C (`c1b-baito` | DISTRACTOR):** "喫煙シングルへ移動になるので、少々お待ちください。"
  * *Arti (ID):* "Karena jadi pindah ke Smoking Single, tunggu sebentar."
  * *Feedback (JA/ID):* "【表現の精度】「変更の手配をいたします」を使いましょう。 | Gunakan kalimat yang lebih formal saat menangani komplain."

#### Turn 3 (`step-2`)
* **Guest (JA):** "302号室は点検に出しておいてください。"
  * *Arti (ID):* "Tolong jadwalkan pengecekan insulasi untuk kamar 302 juga ya."

#### Turn 4 (`step-3`)
* **Guest (JA):** "（新しい部屋のキーのお渡しを待っている）"
  * *Arti (ID):* "Menunggu staf menyerahkan kunci kamar tenang yang baru..."
* **A (`c3-keigo` | CORRECT):** "ご移動のお手数をおかけし申し訳ございません。新しい鍵をお渡しいたします。"
  * *Arti (ID):* "Mohon maaf telah merepotkan Anda berpindah kamar. Ini kunci baru Anda."
* **B (`c3-baito` | DISTRACTOR):** "ご移動ありがとうございました。新しいカギになります。"
  * *Arti (ID):* "Terima kasih sudah pindah. Ini kunci barunya."
  * *Feedback (JA/ID):* "【対応マナー】移動のお手数にはお礼ではなくお詫びを伝えましょう。 | Sampaikan permohonan maaf atas kerepotan pindah kamar."
* **C (`c3-direction` | DISTRACTOR):** "お手数をおかけしました。新しい鍵をお預かりいたします。"
  * *Arti (ID):* "Maaf merepotkan. Saya menerima kunci baru Anda."
  * *Feedback (JA/ID):* "【方向ミス】新しい鍵をお渡しする際は「お渡しいたします」を使います。 | Arah penyerahan terbalik."

#### Turn 5 (`step-close-2`)
* **Guest (JA):** "これなら今晩はゆっくり眠れそうですね。"
  * *Arti (ID):* "Sepertinya malam ini saya bisa tidur nyenyak di kamar baru."
* **A (`c3b-keigo` | CORRECT):** "302号室は点検いたします。今晩はゆっくりお休みくださいませ。"
  * *Arti (ID):* "Kamar 302 akan kami periksa. Selamat beristirahat dengan tenang malam ini."
* **B (`c3b-baito` | DISTRACTOR):** "302は確認しますね。今晩はゆっくり寝てください。"
  * *Arti (ID):* "302 kami cek ya. Malam ini silakan tidur nyenyak."
  * *Feedback (JA/ID):* "【口調】「ゆっくり寝てください」はカジュアルすぎます。「お休みくださいませ」を使いましょう。 | Gunakan keigo penutup yang sopan."
* **C (`c3b-sonkeigo-mix` | DISTRACTOR):** "今晩は私がゆっくりお休みいたしますので、どうぞ。"
  * *Arti (ID):* "Malam ini saya sendiri beristirahat, silakan."
  * *Feedback (JA/ID):* "【主語ミス】「お休みいたします」は自分の動作です。お客様には「お休みくださいませ」を使いましょう。 | Sesuaikan bentuk hormat dengan subjek."

## Shift 4

### Template: `scn-lost-key`

#### Turn 1 (`step-1`)
* **Guest (JA):** "すみません、部屋のルームキーをなくしてしまったようで…再発行できますか？"
  * *Arti (ID):* "Permisi, sepertinya saya kehilangan kunci kamar saya... Apakah bisa diterbitkan ulang?"
* **A (`lk-keigo` | CORRECT):** "ご不便をおかけしております。再発行を承りますので、お名前をお伺いできますでしょうか。"
  * *Arti (ID):* "Mohon maaf atas ketidaknyamanannya. Kami dapat menerbitkan ulang, boleh saya tahu nama Anda?"
* **B (`lk-sop-context` | DISTRACTOR):** "キーの再発行はお部屋番号だけで承っております。"
  * *Arti (ID):* "Penerbitan ulang kunci cukup dengan nomor kamar saja."
  * *Feedback (JA/ID):* "【防犯SOP違反】お名前と本人確認が必要です。 | Jangan hanya mengandalkan nomor kamar."
* **C (`lk-sonkeigo-mix` | DISTRACTOR):** "ご心配おかけいたしました。私がお名前をおっしゃいます。"
  * *Arti (ID):* "Maaf membuat khawatir. Saya sendiri yang mengucapkan nama Anda."
  * *Feedback (JA/ID):* "【敬語の混同】「おっしゃいます」はお客様向けです。「お伺いいたします」を使いましょう。 | Gunakan "お伺いいたします"."

#### Turn 2 (`step-open-2`)
* **Guest (JA):** "204号室の{guest_name}です。すぐ新しいキーをもらえますか？"
  * *Arti (ID):* "Saya {guest_name} dari kamar 204. Bisa langsung dapat kunci baru?"
* **A (`lk1b-keigo` | CORRECT):** "防犯上、身分証明書をご提示いただけますでしょうか。"
  * *Arti (ID):* "Demi keamanan, bolehkah saya melihat kartu identitas Anda terlebih dahulu?"
* **B (`lk1b-sop-nocheck` | DISTRACTOR):** "はい、確認は不要ですのでそのまま新しいキーをお渡ししますね。"
  * *Arti (ID):* "Ya, tidak perlu verifikasi, saya langsung serahkan kunci barunya ya."
  * *Feedback (JA/ID):* "【防犯SOP違反】本人確認なしに鍵を再発行するのは極めて危険です。 | Wajib verifikasi ID sebelum menerbitkan kunci baru."
* **C (`lk1b-sonkeigo` | DISTRACTOR):** "ただいま私が身分証を拝見されますのでお待ちください。"
  * *Arti (ID):* "Sekarang saya melihat identitas Anda, mohon tunggu."
  * *Feedback (JA/ID):* "【敬語の混同】「拝見」に「〜されます」は付けられません。「拝見いたします」を使いましょう。 | Perbaiki bentuk Kenjougo."

#### Turn 3 (`step-2`)
* **Guest (JA):** "部屋は204号室です。すみませんがよろしくお願いします。"
  * *Arti (ID):* "Kamar saya 204. Maaf merepotkan, mohon bantuannya."

#### Turn 4 (`step-3`)
* **Guest (JA):** "（身分証の返却と新しいルームキーのお渡しを待っている…）"
  * *Arti (ID):* "Menunggu staf mengembalikan SIM dan menyerahkan kunci baru..."
* **A (`lk3-keigo` | CORRECT):** "お待たせいたしました。ご身分証をお返しし、新しいルームキーをお渡しいたします。"
  * *Arti (ID):* "Terima kasih telah menunggu. Berikut saya kembalikan identitas dan serahkan kunci kamar baru Anda."
* **B (`lk3-baito` | DISTRACTOR):** "新しいキーになります、どうぞお受け取りくださいね。"
  * *Arti (ID):* "Ini kunci barunya, silakan diambil ya."
  * *Feedback (JA/ID):* "【表現の精度】「お渡しいたします」を使いましょう。 | Hindari "〜になります" saat menyerahkan kunci."
* **C (`lk3-direction` | DISTRACTOR):** "新しいキーとご身分証を私がお預かりいたします。"
  * *Arti (ID):* "Saya menerima kunci baru dan identitas Anda."
  * *Feedback (JA/ID):* "【方向ミス】鍵をお渡しする場面では「お渡しいたします」を使います。 | Arah penyerahan terbalik."

#### Turn 5 (`step-close-2`)
* **Guest (JA):** "もし古いキーが後から見つかったらどうすればいいですか？"
  * *Arti (ID):* "Kalau kunci lamanya nanti ketemu, saya harus bagaimana?"
* **A (`lk3b-keigo` | CORRECT):** "古いキーは無効となっております。見つかりましたらフロントへお戻しください。"
  * *Arti (ID):* "Kunci lama sudah dinonaktifkan. Bila ketemu, mohon kembalikan ke front desk."
* **B (`lk3b-sop` | DISTRACTOR):** "古いキーはそのまま使えますので、ご自身で処分なさってください。"
  * *Arti (ID):* "Kunci lama masih bisa dipakai, silakan Anda buang sendiri."
  * *Feedback (JA/ID):* "【防犯SOP違反】古い鍵は無効化済みであり、フロントへ返却いただくよう案内しましょう。 | Jelaskan bahwa kunci lama sudah dinonaktifkan."
* **C (`lk3b-time-baito` | DISTRACTOR):** "古い方は使えませんので、見つかったらお持ちになってもよろしかったでしょうか。"
  * *Arti (ID):* "Yang lama tidak bisa dipakai, kalau ketemu apakah boleh dibawa ke sini tadi?"
  * *Feedback (JA/ID):* "【時制ミス】案内文で「よろしかったでしょうか」は不自然です。 | Gunakan kalimat instruksi yang jelas."

### Template: `scn-late-checkout`

#### Turn 1 (`step-1`)
* **Guest (JA):** "おはようございます。今日のチェックアウトを14時まで延ばしたいのですが、可能でしょうか。"
  * *Arti (ID):* "Selamat pagi. Saya ingin memperpanjang check-out hari ini sampai jam 14:00, apakah memungkinkan?"
* **A (`lc-keigo` | CORRECT):** "おはようございます。14時までのご延長は可能でございます。"
  * *Arti (ID):* "Selamat pagi. Perpanjangan hingga pukul 14:00 memungkinkan."
* **B (`lc-time-baito` | DISTRACTOR):** "おはようございます。14時まで延長できますがよろしかったでしょうか。"
  * *Arti (ID):* "Selamat pagi. Bisa diperpanjang sampai jam 14:00 ya, oke tadi?"
  * *Feedback (JA/ID):* "【時制ミス】「よろしかったでしょうか」を避け、「可能でございます」と伝えましょう。 | Gunakan bentuk sekarang yang profesional."
* **C (`lc-sonkeigo` | DISTRACTOR):** "おはようございます。ただいま私がご延長を確認なされます。"
  * *Arti (ID):* "Selamat pagi. Sekarang saya sendiri memeriksa perpanjangan Anda."
  * *Feedback (JA/ID):* "【敬語の混同】スタッフの確認には「確認いたします」を使います。 | Gunakan "確認いたします"."

#### Turn 2 (`step-open-2`)
* **Guest (JA):** "504号室の{guest_name}です。身分証を見せた方がいいですか？"
  * *Arti (ID):* "Saya {guest_name} dari kamar 504. Perlu saya tunjukkan kartu identitas?"
* **A (`lc1b-keigo` | CORRECT):** "はい、ご登録確認のためお名前と身分証をお願いできますでしょうか。"
  * *Arti (ID):* "Ya, untuk verifikasi data, bolehkah saya melihat kartu identitas Anda?"
* **B (`lc1b-sop` | DISTRACTOR):** "いいえ、部屋番号だけで結構ですので確認は不要でございます。"
  * *Arti (ID):* "Tidak, cukup nomor kamar saja, verifikasi identitas tidak diperlukan."
  * *Feedback (JA/ID):* "【本人確認SOP違反】延長手続きにも必ずご本人確認が必要です。 | Tetap lakukan verifikasi identitas."
* **C (`lc1b-direction` | DISTRACTOR):** "かしこまりました。私が免許証をお出しいたします。"
  * *Arti (ID):* "Baik. Saya yang akan mengeluarkan SIM Anda."
  * *Feedback (JA/ID):* "【方向ミス】提示するのはお客様です。「ご提示いただけますでしょうか」を使いましょう。 | Arah subjek terbalik."

#### Turn 3 (`step-calc`)
* **Guest (JA):** "通常より2時間延ばすと、追加料金はいくらになりますか？"
  * *Arti (ID):* "Jika diperpanjang 2 jam dari waktu normal, berapa total biaya tambahannya?"
* **A (`lcc-keigo` | CORRECT):** "1時間1,500円ですので、2時間で合計3,000円でございます。"
  * *Arti (ID):* "Tarifnya ¥1,500 per jam, sehingga total untuk 2 jam adalah ¥3,000."
* **B (`lcc-wrong-math` | DISTRACTOR):** "1時間1,500円ですので、14時まででも1,500円のみでございます。"
  * *Arti (ID):* "Karena tarif per jamnya ¥1,500, sampai jam 14:00 cukup ¥1,500 saja."
  * *Feedback (JA/ID):* "【延長料金計算ミス】2時間 × 1,500円 ＝ 3,000円です。 | Hitung durasi perpanjangan dengan tepat."
* **C (`lcc-baito` | DISTRACTOR):** "2時間の延長で合計3,000円になりますがよろしいですか。"
  * *Arti (ID):* "Perpanjangan 2 jam jadi total ¥3,000, oke?"
  * *Feedback (JA/ID):* "【レジ言葉】「3,000円でございます」を使いましょう。 | Gunakan "〜でございます"."

#### Turn 4 (`step-calc-2`)
* **Guest (JA):** "3,000円ですね。お支払いは今ここで済ませますか？"
  * *Arti (ID):* "¥3,000 ya. Apakah pembayarannya diselesaikan sekarang di sini?"
* **A (`lcc2-keigo` | CORRECT):** "はい、ただいま承ります。カードでのご精算でよろしいでしょうか。"
  * *Arti (ID):* "Ya, kami proses sekarang. Apakah Anda berkenan membayar dengan kartu?"
* **B (`lcc2-baito` | DISTRACTOR):** "はい、カードで払っちゃってもよろしいですか。"
  * *Arti (ID):* "Ya, boleh langsung bayar pakai kartu?"
  * *Feedback (JA/ID):* "【口調】「払っちゃって」はプロとして不適切です。 | Gunakan kalimat yang lebih formal."
* **C (`lcc2-sonkeigo` | DISTRACTOR):** "はい、私がカードをご精算なされます。"
  * *Arti (ID):* "Ya, saya sendiri yang akan melunasi kartu Anda."
  * *Feedback (JA/ID):* "【主語ミス】支払うのはお客様です。「カードでのご精算でよろしいでしょうか」を使いましょう。 | Sesuaikan subjek tindakan."

#### Turn 5 (`step-2`)
* **Guest (JA):** "こちらのクレジットカードで精算をお願いします。"
  * *Arti (ID):* "Mohon proses pembayarannya dengan kartu kredit ini."

#### Turn 6 (`step-3`)
* **Guest (JA):** "（カード精算の完了と領収書のお渡しを待っている…）"
  * *Arti (ID):* "(Menunggu penyerahan kartu, struk, dan konfirmasi perpanjangan kamar...)"
* **A (`lc3-keigo` | CORRECT):** "領収書をお渡しいたします。14時までどうぞごゆっくりお過ごしくださいませ。"
  * *Arti (ID):* "Ini struk Anda. Silakan menikmati waktu Anda hingga pukul 14:00."
* **B (`lc3-baito` | DISTRACTOR):** "領収書になります。14時までごゆっくりどうぞ。"
  * *Arti (ID):* "Ini struknya. Silakan santai sampai jam 14:00."
  * *Feedback (JA/ID):* "【表現の精度】「領収書をお渡しいたします」を使いましょう。 | Gunakan ungkapan penyerahan yang baku."
* **C (`lc3-sonkeigo` | DISTRACTOR):** "14時までご延長をお預かりいたしました。ゆっくりお寛ぎいたします。"
  * *Arti (ID):* "Perpanjangan sampai jam 14:00 saya titipkan. Saya akan bersantai."
  * *Feedback (JA/ID):* "【主語ミス】お客様へは「お過ごしくださいませ」を使います。 | Jangan memakai bentuk merendah untuk tamu."

## Shift 5

### Template: `scn-company-receipt`

#### Turn 1 (`step-1`)
* **Guest (JA):** "チェックアウトをお願いします。経費精算したいので、領収書は会社名で出せますか？"
  * *Arti (ID):* "Saya ingin check-out. Karena untuk klaim kantor, bisakah struknya diterbitkan atas nama perusahaan?"
* **A (`cr-keigo` | CORRECT):** "かしこまりました。会社名での発行を承ります。"
  * *Arti (ID):* "Baik, dimengerti. Kami dapat menerbitkan struk atas nama perusahaan."
* **B (`cr-sop-nosettle` | DISTRACTOR):** "承知いたしました。先に空欄の領収書をお渡ししますね。"
  * *Arti (ID):* "Baik. Saya serahkan struk kosong dulu ya agar Anda tulis sendiri."
  * *Feedback (JA/ID):* "【会計SOP違反】精算完了前に白紙（宛名なし）の領収書をお渡しすることは厳禁です。 | Jangan pernah memberikan struk kosong."
* **C (`cr-time-baito` | DISTRACTOR):** "はい、領収書は会社名になりますがよろしかったでしょうか。"
  * *Arti (ID):* "Ya, struknya jadi nama perusahaan, oke tadi?"
  * *Feedback (JA/ID):* "【時制ミス】「会社名での発行を承ります」を使いましょう。 | Hindari bentuk lampau."

#### Turn 2 (`step-open-2`)
* **Guest (JA):** "宛名をお伝えした方がいいでしょうか。"
  * *Arti (ID):* "Perlu saya sebutkan nama perusahaannya sekarang?"
* **A (`cr1b-keigo` | CORRECT):** "はい、お宛名をお伺いできますでしょうか。あわせて追加料金も確認いたします。"
  * *Arti (ID):* "Ya, boleh saya tahu nama perusahaannya? Saya periksa juga biaya tambahannya."
* **B (`cr1b-sop-context` | DISTRACTOR):** "宛名は空欄のままにしておきますので、ご自身でご記入ください。"
  * *Arti (ID):* "Nama penerimanya saya kosongkan saja, silakan isi sendiri."
  * *Feedback (JA/ID):* "【会計SOP違反】宛名はスタッフが正確に記入して発行します。 | Catat nama perusahaan dengan lengkap."
* **C (`cr1b-sonkeigo` | DISTRACTOR):** "はい、ただいま私がお宛名をおっしゃいます。"
  * *Arti (ID):* "Ya, sekarang saya sendiri yang mengucapkan nama perusahaannya."
  * *Feedback (JA/ID):* "【敬語の混同】「おっしゃいます」はお客様向けです。「お伺いいたします」を使いましょう。 | Gunakan "お伺いいたします"."

#### Turn 3 (`step-calc`)
* **Guest (JA):** "朝食とミニバーを利用したのですが、合計はおいくらでしょうか。"
  * *Arti (ID):* "Saya menggunakan sarapan dan minibar selama menginap, berapa total tagihannya?"
* **A (`crc-keigo` | CORRECT):** "ご朝食1,600円とミニバー800円で、合計2,400円でございます。"
  * *Arti (ID):* "Sarapan ¥1,600 dan minibar ¥800, sehingga totalnya ¥2,400."
* **B (`crc-wrong-math` | DISTRACTOR):** "ご朝食分の1,600円のみでご精算いたします。"
  * *Arti (ID):* "Saya proses pembayaran ¥1,600 untuk bagian sarapannya saja."
  * *Feedback (JA/ID):* "【計算ミス】ミニバー利用分800円が抜けています。合計は2,400円です。 | Jumlahkan seluruh item tagihan."
* **C (`crc-baito` | DISTRACTOR):** "追加分は2,400円になりますがよろしいですか。"
  * *Arti (ID):* "Tambahannya jadi ¥2,400, oke?"
  * *Feedback (JA/ID):* "【レジ言葉】「合計2,400円でございます」を使いましょう。 | Gunakan "〜でございます"."

#### Turn 4 (`step-calc-2`)
* **Guest (JA):** "「株式会社サクラ商事」宛てで、カードで払えますか？"
  * *Arti (ID):* "Atas nama \"株式会社サクラ商事\", bisakah saya bayar dengan kartu?"
* **A (`crc2-keigo` | CORRECT):** "はい、承りました。株式会社サクラ商事様宛てでカード精算いたします。"
  * *Arti (ID):* "Ya, baik. Saya proses kartu Anda dengan struk atas nama 株式会社サクラ商事."
* **B (`crc2-sop` | DISTRACTOR):** "法人宛ての領収書は現金払いのみとなっておりましてカードは不可です。"
  * *Arti (ID):* "Struk atas nama perusahaan hanya untuk tunai, kartu tidak dapat digunakan."
  * *Feedback (JA/ID):* "【会計SOP誤り】クレジットカード決済でも会社宛名の領収書を発行できます。 | Jangan menolak kartu kredit untuk struk perusahaan."
* **C (`crc2-baito` | DISTRACTOR):** "はい、その名前でカード払いになりますね。"
  * *Arti (ID):* "Ya, pakai nama itu dan bayar kartu ya."
  * *Feedback (JA/ID):* "【表現の精度】「承りました」「カード精算いたします」を使いましょう。 | Gunakan keigo hotel yang formal."

#### Turn 5 (`step-2`)
* **Guest (JA):** "宛名は「株式会社サクラ商事」で、カードで精算をお願いします。"
  * *Arti (ID):* "Namanya \"株式会社サクラ商事\", dan mohon proses pembayarannya dengan kartu."

#### Turn 6 (`step-3`)
* **Guest (JA):** "（宛名入り領収書のお渡しを待っている…）"
  * *Arti (ID):* "(Menunggu penyerahan struk perusahaan dari staf front desk...)"
* **A (`cr3-keigo` | CORRECT):** "株式会社サクラ商事様宛ての領収書をお渡しいたします。ありがとうございました。"
  * *Arti (ID):* "Ini struk atas nama 株式会社サクラ商事. Terima kasih telah menginap."
* **B (`cr3-baito` | DISTRACTOR):** "こちら領収書になります。またのご利用お待ちしておりますね。"
  * *Arti (ID):* "Ini struknya. Kami tunggu kunjungan berikutnya ya."
  * *Feedback (JA/ID):* "【表現の精度】語尾の「〜ね」やお渡し表現を整えましょう。 | Gunakan "お渡しいたします"."
* **C (`cr3-sonkeigo` | DISTRACTOR):** "領収書をお渡しいたしました。お越しを参りまして待っております。"
  * *Arti (ID):* "Struk sudah saya serahkan. Saya datang menunggu kedatangan Anda lagi."
  * *Feedback (JA/ID):* "【語彙の誤用】「参りまして」は待機には使えません。「お待ち申し上げております」を使いましょう。 | Gunakan ungkapan menunggu yang tepat."

### Template: `scn-smoke-smell`

#### Turn 1 (`step-1`)
* **Guest (JA):** "すみません、602号室なんですが、禁煙ルームを予約したのにタバコの臭いが残っていて…"
  * *Arti (ID):* "Permisi, saya di kamar 602. Padahal saya pesan kamar Non-Smoking, tapi masih tercium bau rokok..."
* **A (`sm-keigo` | CORRECT):** "大変申し訳ございません。ご不快な思いをさせてしまい深くお詫び申し上げます。"
  * *Arti (ID):* "Mohon maaf sebesar-besarnya atas ketidaknyamanan bau tersebut di kamar Anda."
* **B (`sm-sop-blame` | DISTRACTOR):** "前のお客様が吸われたのかもしれませんので、消臭スプレーをお貸ししましょうか。"
  * *Arti (ID):* "Mungkin tamu sebelumnya merokok, bolehkah saya pinjamkan semprotan penghilang bau?"
  * *Feedback (JA/ID):* "【クレーム対応SOP違反】前の宿泊客のせいにせず、まず深くお詫びして別室をご案内しましょう。 | Jangan menyalahkan tamu sebelumnya."
* **C (`sm-sonkeigo` | DISTRACTOR):** "大変申し訳ございません。お客様が新しいお部屋を拝見いたしますか？"
  * *Arti (ID):* "Mohon maaf sebesar-besarnya. Apakah Anda akan melihat kamar baru?"
  * *Feedback (JA/ID):* "【敬語の混同】お客様の行動に「拝見いたします」は使えません。「ご覧になりますか」を使います。 | Sesuaikan keigo dengan subjek."

#### Turn 2 (`step-open-2`)
* **Guest (JA):** "できたらすぐにきれいなお部屋へ移りたいのですが…"
  * *Arti (ID):* "Kalau bisa saya ingin segera pindah ke kamar yang bersih..."
* **A (`sm1b-keigo` | CORRECT):** "別の清潔な禁煙シングルをご用意し、602号室も点検いたします。"
  * *Arti (ID):* "Saya segera siapkan kamar Single Non-Smoking bersih, dan 602 akan kami periksa."
* **B (`sm1b-sop` | DISTRACTOR):** "あいにく本日は空室がないため、同じ602号室でお休みくださいませ。"
  * *Arti (ID):* "Sayangnya hari ini penuh, jadi silakan istirahat saja di kamar 602."
  * *Feedback (JA/ID):* "【クレーム対応SOP違反】PMSに清掃済みの禁煙シングルが空いています。 | Cek rak kamar PMS sebelum menolak."
* **C (`sm1b-time-baito` | DISTRACTOR):** "では別の禁煙ルームへご案内になりますがよろしかったでしょうか。"
  * *Arti (ID):* "Kalau begitu diarahkan ke kamar Non-Smoking lain, oke tadi?"
  * *Feedback (JA/ID):* "【時制ミス】クレーム対応では明確かつ丁寧に案内しましょう。 | Hindari bentuk lampau pada konfirmasi."

#### Turn 3 (`step-2`)
* **Guest (JA):** "602号室は消臭点検をお願いします。"
  * *Arti (ID):* "Tolong jadwalkan pengecekan bau untuk kamar 602 juga."

#### Turn 4 (`step-3`)
* **Guest (JA):** "（新しい禁煙ルームのキーのお渡しを待っている…）"
  * *Arti (ID):* "(Menunggu penyerahan kunci kamar Non-Smoking baru...)"
* **A (`sm3-keigo` | CORRECT):** "お待たせいたしました。こちらが新しい清潔なお部屋のキーでございます。"
  * *Arti (ID):* "Terima kasih telah menunggu. Ini kunci kamar baru Anda yang bersih."
* **B (`sm3-baito` | DISTRACTOR):** "こちらが新しい鍵になります。お待たせいたしました。"
  * *Arti (ID):* "Ini kunci barunya. Maaf menunggu."
  * *Feedback (JA/ID):* "【レジ言葉】「新しいお部屋のキーでございます」を使いましょう。 | Gunakan "〜でございます"."
* **C (`sm3-direction` | DISTRACTOR):** "新しい鍵を私がお預かりいたします。"
  * *Arti (ID):* "Saya menerima kunci baru Anda."
  * *Feedback (JA/ID):* "【方向ミス】新しい鍵を渡す際は「お渡しいたします」を使います。 | Arah penyerahan terbalik."

#### Turn 5 (`step-close-2`)
* **Guest (JA):** "これで今夜はゆっくり休めそうです。"
  * *Arti (ID):* "Dengan begini malam ini saya bisa beristirahat dengan tenang."
* **A (`sm3b-keigo` | CORRECT):** "ご移動のお手数をお詫び申し上げます。ごゆっくりお寛ぎくださいませ。"
  * *Arti (ID):* "Mohon maaf telah merepotkan Anda pindah kamar. Silakan beristirahat nyaman."
* **B (`sm3b-baito` | DISTRACTOR):** "ご移動おつかれさまでした！今晩はゆっくりどうぞ。"
  * *Arti (ID):* "Kerja bagus pindah kamarnya! Silakan santai malam ini."
  * *Feedback (JA/ID):* "【接客マナー違反】「お疲れさまでした」は不適切です。お詫びを述べましょう。 | Gunakan permohonan maaf atas ketidaknyamanan."
* **C (`sm3b-sonkeigo` | DISTRACTOR):** "ご移動ありがとうございました。今晩は私がゆっくりお休みいたします。"
  * *Arti (ID):* "Terima kasih sudah pindah. Malam ini saya istirahat."
  * *Feedback (JA/ID):* "【主語ミス】お客様には「お休みくださいませ」を使います。 | Sesuaikan subjek tindakan."

## Shift 6

### Template: `scn-double-booking`

#### Turn 1 (`step-1`)
* **Guest (JA):** "こんばんは、{guest_name}です。1部屋だけ予約したんですが、確認メールが2通届いていて不安で…"
  * *Arti (ID):* "Selamat malam, saya {guest_name}. Saya cuma pesan 1 kamar, tapi dapat 2 email konfirmasi jadi agak khawatir..."
* **A (`db-keigo` | CORRECT):** "ご心配をおかけし申し訳ございません。すぐにシステム上の重複を確認いたします。"
  * *Arti (ID):* "Mohon maaf membuat Anda khawatir. Saya akan segera memeriksa duplikasi di sistem."
* **B (`db-sop-blame` | DISTRACTOR):** "お客様が2回予約された可能性がございます。キャンセル料を確認します。"
  * *Arti (ID):* "Kemungkinan Anda menekan pesan dua kali, jadi saya cek biaya pembatalannya."
  * *Feedback (JA/ID):* "【おもてなしSOP違反】確認前にお客様の操作ミスと決めつけたりキャンセル料の話を出したりしないようにしましょう。 | Periksa sistem terlebih dahulu."
* **C (`db-sonkeigo` | DISTRACTOR):** "ご心配をおかけいたしました。私が二重予約をご確認になられます。"
  * *Arti (ID):* "Mohon maaf membuat khawatir. Saya sendiri memeriksa reservasi gandanya."
  * *Feedback (JA/ID):* "【敬語の混同】スタッフの確認には「確認いたします」を使いましょう。 | Gunakan "確認いたします"."

#### Turn 2 (`step-open-2`)
* **Guest (JA):** "重複した予約をそのまま消してもらえますか？"
  * *Arti (ID):* "Bisakah reservasi yang ganda itu langsung dihapus?"
* **A (`db1b-keigo` | CORRECT):** "はい、1室のみになるよう整理いたします。確認のため身分証をお願いできますでしょうか。"
  * *Arti (ID):* "Ya, akan kami rapikan menjadi 1 kamar. Boleh saya lihat kartu identitas Anda?"
* **B (`db1b-time-baito` | DISTRACTOR):** "重複は消しておきますので、身分証もよろしかったでしょうか。"
  * *Arti (ID):* "Duplikatnya saya hapus, kartu identitasnya juga boleh tadi?"
  * *Feedback (JA/ID):* "【時制ミス】現在の依頼に過去形は使いません。 | Hindari "よろしかったでしょうか"."
* **C (`db1b-direction` | DISTRACTOR):** "かしこまりました。ただいま免許証をご提示いたします。"
  * *Arti (ID):* "Baik. Sekarang saya menunjukkan SIM Anda."
  * *Feedback (JA/ID):* "【方向ミス】身分証を提示していただくのはお客様です。 | Arah subjek terbalik."

#### Turn 3 (`step-2`)
* **Guest (JA):** "事前決済済みの1部屋だけ残してお願いします。"
  * *Arti (ID):* "Tolong sisakan 1 kamar yang sudah Pre-paid saja ya."

#### Turn 4 (`step-3`)
* **Guest (JA):** "（重複予約の整理とルームキーのお渡しを待っている…）"
  * *Arti (ID):* "(Menunggu konfirmasi pembatalan duplikat & penyerahan kunci kamar...)"
* **A (`db3-keigo` | CORRECT):** "重複分の取消は完了しておりますのでご安心くださいませ。"
  * *Arti (ID):* "Pembatalan reservasi duplikat sudah selesai sehingga Anda tidak perlu khawatir."
* **B (`db3-baito` | DISTRACTOR):** "取消は終わりましたので大丈夫ですよ。"
  * *Arti (ID):* "Pembatalannya sudah selesai, jadi aman kok."
  * *Feedback (JA/ID):* "【表現の精度】「取消は完了しております」と明確に伝えましょう。 | Gunakan kalimat yang lebih formal."
* **C (`db3-wording` | DISTRACTOR):** "重複分をご予約いたしましたのでご安心ください。"
  * *Arti (ID):* "Saya sudah memesan duplikatnya, silakan tenang."
  * *Feedback (JA/ID):* "【用語ミス】「取消は完了しております」と明確にお伝えしましょう。 | Pastikan kata yang digunakan sesuai tindakan."

#### Turn 5 (`step-close-2`)
* **Guest (JA):** "これで本当に1部屋だけですね？"
  * *Arti (ID):* "Dengan ini benar-benar tinggal 1 kamar saja kan?"
* **A (`db3b-keigo` | CORRECT):** "はい、1室のみで確定しております。こちらがルームキーでございます。"
  * *Arti (ID):* "Ya, dipastikan hanya 1 kamar. Ini kunci kamar Anda, silakan bersantai."
* **B (`db3b-baito` | DISTRACTOR):** "はい、1部屋だけになります。こちらがルームキーになります。"
  * *Arti (ID):* "Ya, menjadi 1 kamar saja. Ini menjadi kunci kamarnya."
  * *Feedback (JA/ID):* "【レジ言葉】「〜になります」の連発を避け「〜でございます」を使いましょう。 | Gunakan "〜でございます"."
* **C (`db3b-sonkeigo` | DISTRACTOR):** "1室のみで確定しております。お部屋で私がゆっくりお過ごしいたします。"
  * *Arti (ID):* "Dipastikan 1 kamar. Saya akan bersantai di kamar."
  * *Feedback (JA/ID):* "【主語ミス】お客様には「お過ごしくださいませ」を使います。 | Sesuaikan subjek tindakan."

### Template: `scn-walkin-double-cash`

#### Turn 1 (`step-1`)
* **Guest (JA):** "すみません、予約なしですが、高層階の禁煙ダブルに2泊できますか？現金で払いたいです。"
  * *Arti (ID):* "Permisi, saya belum reservasi. Bisakah menginap 2 malam di kamar Double Non-Smoking lantai tinggi? Saya ingin bayar tunai."
* **A (`wdc-keigo` | CORRECT):** "いらっしゃいませ。高層階の禁煙ダブルに空室がございます。"
  * *Arti (ID):* "Selamat datang. Kamar Double Non-Smoking di lantai tinggi tersedia."
* **B (`wdc-baito` | DISTRACTOR):** "いらっしゃいませ。高層階禁煙ダブルが空室になりますがよろしいですか。"
  * *Arti (ID):* "Selamat datang. Double Non-Smoking lantai tingginya tersedia, oke?"
  * *Feedback (JA/ID):* "【レジ言葉】「空室がございます」を使いましょう。 | Gunakan "〜がございます"."
* **C (`wdc-sonkeigo` | DISTRACTOR):** "いらっしゃいませ。お泊まりになられますお部屋を私がご案内なされます。"
  * *Arti (ID):* "Selamat datang. Saya sendiri mengarahkan kamar Anda."
  * *Feedback (JA/ID):* "【敬語の混同】スタッフの案内には「ご案内いたします」を使います。 | Gunakan "ご案内いたします"."

#### Turn 2 (`step-open-2`)
* **Guest (JA):** "こちらで宿泊登録を書けばいいですか？"
  * *Arti (ID):* "Apakah saya isi pendaftaran tamu di sini?"
* **A (`wdc1b-keigo` | CORRECT):** "はい、ご案内にあたり身分証明書をご提示いただけますでしょうか。"
  * *Arti (ID):* "Ya, untuk pendaftaran, bolehkah saya melihat kartu identitas Anda?"
* **B (`wdc1b-sop` | DISTRACTOR):** "ご予約なしですので、身分証なしでお部屋へどうぞ。"
  * *Arti (ID):* "Karena tanpa reservasi, silakan masuk kamar tanpa cek identitas."
  * *Feedback (JA/ID):* "【防犯SOP違反】ウォークインのお客様も必ず本人確認を行います。 | Wajib verifikasi ID tamu walk-in."
* **C (`wdc1b-baito` | DISTRACTOR):** "登録するので、免許証とか見せてもらえますか？"
  * *Arti (ID):* "Untuk daftarnya, boleh lihat SIM atau semacamnya?"
  * *Feedback (JA/ID):* "【口調】「〜とか」はくだけすぎています。「身分証明書をご提示いただけますでしょうか」を使いましょう。 | Gunakan ungkapan formal."

#### Turn 3 (`step-calc`)
* **Guest (JA):** "2泊の料金はおいくらになりますか？"
  * *Arti (ID):* "Berapa total biaya untuk 2 malam?"
* **A (`wdcc-keigo` | CORRECT):** "1泊14,800円ですので、2泊合計29,600円でございます。"
  * *Arti (ID):* "Kamar Double ¥14,800 per malam, jadi total untuk 2 malam adalah ¥29,600."
* **B (`wdcc-wrong-math` | DISTRACTOR):** "ダブルルーム2泊で合計28,000円でございます。"
  * *Arti (ID):* "Kamar Double 2 malam totalnya adalah ¥28,000."
  * *Feedback (JA/ID):* "【料金計算ミス】2泊 × 14,800円 ＝ 29,600円です。 | Periksa perkalian tarif kamar Double."
* **C (`wdcc-baito` | DISTRACTOR):** "2泊で29,600円になりますがよろしかったでしょうか。"
  * *Arti (ID):* "2 malam jadi ¥29,600, apakah oke tadi?"
  * *Feedback (JA/ID):* "【レジ言葉・時制】「〜でございます」を使いましょう。 | Hindari bentuk lampau."

#### Turn 4 (`step-calc-2`)
* **Guest (JA):** "現金30,000円をお渡ししますと、お釣りはおいくらですか？"
  * *Arti (ID):* "Jika saya menyerahkan tunai ¥30,000, berapa kembaliannya?"
* **A (`wdcc2-keigo` | CORRECT):** "30,000円お預かりいたしますと、お釣りは400円でございます。"
  * *Arti (ID):* "Dari ¥30,000 yang Anda serahkan, uang kembaliannya adalah ¥400."
* **B (`wdcc2-wrong-math` | DISTRACTOR):** "30,000円から29,600円ですと、お釣りは2,000円でございます。"
  * *Arti (ID):* "Dari ¥30,000 dikurangi ¥29,600, kembaliannya adalah ¥2,000."
  * *Feedback (JA/ID):* "【釣銭計算ミス】30,000円 − 29,600円 ＝ 400円です。 | Periksa kembali pengurangan kembalian."
* **C (`wdcc2-baito` | DISTRACTOR):** "3万円からなので、お釣りは400円になります。"
  * *Arti (ID):* "Karena dari ¥30,000, kembaliannya jadi ¥400."
  * *Feedback (JA/ID):* "【レジ言葉】「お釣りは400円でございます」を使いましょう。 | Gunakan "〜でございます"."

#### Turn 5 (`step-2`)
* **Guest (JA):** "こちら免許証と現金30,000円です。お釣りをお願いします。"
  * *Arti (ID):* "Ini SIM dan uang tunai ¥30,000. Mohon kembaliannya ya."

#### Turn 6 (`step-3`)
* **Guest (JA):** "（ルームキー・領収書・お釣りのお渡しを待っている…）"
  * *Arti (ID):* "(Menunggu penyerahan kembalian, struk, dan kunci kamar dari staf...)"
* **A (`wdc3-keigo` | CORRECT):** "お釣り400円と領収書、鍵をお渡しいたします。ごゆっくりお寛ぎくださいませ。"
  * *Arti (ID):* "Ini kembalian ¥400, struk, dan kunci kamar Anda. Silakan beristirahat nyaman."
* **B (`wdc3-baito` | DISTRACTOR):** "ちょうど400円のお返しになります。鍵もどうぞ。"
  * *Arti (ID):* "Uang kembaliannya jadi ¥400 ya. Ini kuncinya juga."
  * *Feedback (JA/ID):* "【レジ言葉】「お返しでございます」と上品に案内しましょう。 | Gunakan keigo yang sesuai."
* **C (`wdc3-direction` | DISTRACTOR):** "400円のお釣りを頂戴いたしました。お部屋でお休みくださいませ。"
  * *Arti (ID):* "Saya menerima kembalian ¥400. Silakan istirahat."
  * *Feedback (JA/ID):* "【方向ミス】お釣りを渡す場面で「頂戴いたしました」は逆になります。 | Arah transaksi terbalik."

### Template: `scn-early-checkin`

#### Turn 1 (`step-1`)
* **Guest (JA):** "こんにちは。15時より早く着いてしまったのですが、今すぐお部屋に入れますか？難しければ荷物だけ預けたいです。"
  * *Arti (ID):* "Selamat siang. Saya tiba lebih awal sebelum jam 15:00, apakah bisa langsung masuk kamar? Jika belum bisa, saya ingin menitipkan tas saja."
* **A (`ec-keigo` | CORRECT):** "清掃状況を確認いたしますので、お名前をお伺いできますでしょうか。"
  * *Arti (ID):* "Selamat datang. Saya periksa status pembersihan kamar, boleh saya tahu nama Anda?"
* **B (`ec-sop-blind` | DISTRACTOR):** "15時前のチェックインはお断りしております。ロビーでお待ちください。"
  * *Arti (ID):* "Karena belum jam 15:00, kami menolak check-in awal. Silakan tunggu di lobi."
  * *Feedback (JA/ID):* "【接客SOP違反】まず清掃状況を確認し、入室不可でもお荷物預かりをご提案しましょう。 | Cek status kamar dan tawarkan penitipan bagasi."
* **C (`ec-time-baito` | DISTRACTOR):** "清掃がまだかもしれず、お荷物をお預かりしてもよろしかったでしょうか。"
  * *Arti (ID):* "Pembersihannya mungkin belum selesai, boleh saya titip tasnya tadi?"
  * *Feedback (JA/ID):* "【時制ミス】確認前に過去形で質問しないようにしましょう。 | Hindari bentuk lampau."

#### Turn 2 (`step-open-2`)
* **Guest (JA):** "{guest_name}と申します。もし清掃中なら荷物を預けられますか？"
  * *Arti (ID):* "Nama saya {guest_name}. Jika masih dibersihkan, bisakah saya titip tas?"
* **A (`ec1b-keigo` | CORRECT):** "はい、清掃中の場合はお荷物をお預かりいたします。身分証をお願いできますでしょうか。"
  * *Arti (ID):* "Ya, jika masih dibersihkan kami titipkan tasnya. Boleh saya lihat identitas Anda?"
* **B (`ec1b-sop-context` | DISTRACTOR):** "お荷物のお預かりはチェックアウト後のみとなっております。"
  * *Arti (ID):* "Penitipan bagasi hanya tersedia setelah check-out."
  * *Feedback (JA/ID):* "【SOP違反】チェックイン前の早期到着時もお荷物をお預かりできます。 | Berikan layanan penitipan bagasi sebelum check-in."
* **C (`ec1b-direction` | DISTRACTOR):** "はい、私が身分証をご提示いたしますのでお待ちください。"
  * *Arti (ID):* "Ya, saya yang akan menunjukkan identitas Anda."
  * *Feedback (JA/ID):* "【方向ミス】身分証を提示していただくのはお客様です。 | Arah subjek terbalik."

#### Turn 3 (`step-2`)
* **Guest (JA):** "予約している部屋はもう清掃終わっていますか？まだなら荷物をお願いします。"
  * *Arti (ID):* "Apakah kamar yang saya pesan sudah selesai dibersihkan? Kalau belum, tolong titipkan tas saya."

#### Turn 4 (`step-3`)
* **Guest (JA):** "（荷物預かり証のお渡しを待っている…）"
  * *Arti (ID):* "(Menunggu tiket penitipan bagasi dari staf...)"
* **A (`ec3-keigo` | CORRECT):** "お荷物は大切にお預かりいたしました。こちらが引換券でございます。"
  * *Arti (ID):* "Bagasi Anda kami simpan dengan baik. Ini tiket penitipan Anda."
* **B (`ec3-baito` | DISTRACTOR):** "お荷物はお預かりになります。"
  * *Arti (ID):* "Tasnya jadi dititip ya."
  * *Feedback (JA/ID):* "【表現の精度】「大切にお預かりいたしました」を使いましょう。 | Gunakan bentuk yang benar."
* **C (`ec3-direction` | DISTRACTOR):** "お荷物を頂戴いたしました。引換券をお預かりします。"
  * *Arti (ID):* "Saya menerima tas dan menahan tiketnya."
  * *Feedback (JA/ID):* "【方向ミス】引換券はお客様にお渡しするものです。 | Serahkan tiket klaim kepada tamu."

#### Turn 5 (`step-close-2`)
* **Guest (JA):** "15時頃に戻ってきたらすぐチェックインできますか？"
  * *Arti (ID):* "Kalau saya kembali sekitar jam 15:00 bisa langsung check-in?"
* **A (`ec3b-keigo` | CORRECT):** "はい、15時にお戻りの際は引換券をご提示くださいませ。いってらっしゃいませ。"
  * *Arti (ID):* "Ya, saat kembali pukul 15:00 silakan tunjukkan tiket ini. Selamat beraktivitas."
* **B (`ec3b-baito` | DISTRACTOR):** "はい、15時に来てくださいね！いってらっしゃい。"
  * *Arti (ID):* "Ya, silakan datang jam 15:00 ya! Selamat jalan."
  * *Feedback (JA/ID):* "【説明不足・口調】引換券の提示案内が抜けています。 | Ingatkan tamu untuk membawa tiket penukaran."
* **C (`ec3b-sonkeigo` | DISTRACTOR):** "はい、15時に私がお戻りになられます。"
  * *Arti (ID):* "Ya, pukul 15:00 saya sendiri yang akan kembali (salah subjek)."
  * *Feedback (JA/ID):* "【主語ミス】「お戻りになられます」は誤りです。「お戻りの際は」を使います。 | Gunakan "お戻りの際は" untuk tamu."

## Shift 7

### Template: `scn-foreign-passport-law`

#### Turn 1 (`step-1`)
* **Guest (JA):** "すみません、チェックインをお願いします。どうしてパスポートのコピーが必要なのですか？"
  * *Arti (ID):* "Permisi, saya ingin check-in. Kenapa fotokopi paspor saya diperlukan ya?"
* **A (`fpl-keigo` | CORRECT):** "ご不安をおかけし申し訳ございません。日本の旅館業法の規定でございます。"
  * *Arti (ID):* "Mohon maaf jika membuat khawatir. Hal ini merupakan ketentuan UU Perhotelan Jepang."
* **B (`fpl-baito` | DISTRACTOR):** "ホテルのルールで決まっておりますので、よろしかったでしょうか。"
  * *Arti (ID):* "Sudah ditentukan di aturan hotel ya, oke tadi?"
  * *Feedback (JA/ID):* "【説明不足・時制】旅館業法という正式な理由を明確に伝えましょう。 | Jelaskan dasar hukum (旅館業法)."
* **C (`fpl-sonkeigo` | DISTRACTOR):** "日本の法律でございますので、私がパスポートを拝見になられます。"
  * *Arti (ID):* "Karena hukum Jepang, saya melihat paspornya."
  * *Feedback (JA/ID):* "【敬語の混同】「拝見」に「〜になられます」は付けられません。「拝見いたします」を使いましょう。 | Perbaiki bentuk Kenjougo."

#### Turn 2 (`step-open-2`)
* **Guest (JA):** "個人情報は厳重に管理されますか？"
  * *Arti (ID):* "Apakah data pribadi saya akan dijaga dengan ketat?"
* **A (`fpl1b-keigo` | CORRECT):** "はい、厳重に保管いたします。パスポートをご提示いただけますでしょうか。"
  * *Arti (ID):* "Ya, kami simpan dengan sangat ketat. Bolehkah saya melihat paspor Anda?"
* **B (`fpl1b-sop` | DISTRACTOR):** "ご心配でしたら今回は確認なしで結構でございます。"
  * *Arti (ID):* "Jika khawatir, kali ini tidak usah diperiksa paspornya."
  * *Feedback (JA/ID):* "【法令・SOP違反】パスポート確認・写し取得は旅館業法の義務です。 | Pemeriksaan paspor tidak boleh dilewati."
* **C (`fpl1b-baito` | DISTRACTOR):** "はい、ちゃんとしてますのでパスポートをもらってもいいですか？"
  * *Arti (ID):* "Ya aman kok, boleh saya ambil paspornya?"
  * *Feedback (JA/ID):* "【口調】「ちゃんとしてます」では安心感を与えられません。 | Gunakan bahasa yang meyakinkan dan formal."

#### Turn 3 (`step-2`)
* **Guest (JA):** "禁煙のダブルルームを事前決済で予約しています。"
  * *Arti (ID):* "Saya memesan kamar Double Non-Smoking secara Pre-paid."

#### Turn 4 (`step-3`)
* **Guest (JA):** "（パスポートのご返却とルームキーのお渡しを待っている…）"
  * *Arti (ID):* "(Menunggu pengembalian paspor & penyerahan kunci kamar dari staf...)"
* **A (`fpl3-keigo` | CORRECT):** "ご協力ありがとうございます。パスポートをお返しし、ルームキーをお渡しいたします。"
  * *Arti (ID):* "Terima kasih atas kerja samanya. Berikut saya kembalikan paspor dan serahkan kunci kamar Anda."
* **B (`fpl3-baito` | DISTRACTOR):** "こちらパスポートのお返しになります。鍵もどうぞ。"
  * *Arti (ID):* "Ini pengembalian paspor Anda. Ini kuncinya juga."
  * *Feedback (JA/ID):* "【レジ言葉】「お返しいたします」を使いましょう。 | Gunakan bentuk yang baku."
* **C (`fpl3-sonkeigo` | DISTRACTOR):** "パスポートをお戻し申し上げられます。"
  * *Arti (ID):* "Saya kembalikan paspor Anda."
  * *Feedback (JA/ID):* "【敬語の混同】「お返しいたします」を使いましょう。 | Hindari bentuk campuran yang salah."

#### Turn 5 (`step-close-2`)
* **Guest (JA):** "エレベーターはフロントの右手で合っていますか？"
  * *Arti (ID):* "Apakah liftnya ada di sebelah kanan front desk?"
* **A (`fpl3b-keigo` | CORRECT):** "はい、その通りでございます。日本でのご滞在をどうぞお楽しみくださいませ。"
  * *Arti (ID):* "Ya, benar sekali. Selamat menikmati masa tinggal Anda di Jepang."
* **B (`fpl3b-baito` | DISTRACTOR):** "はい、そっちです！どうぞお楽しみくださいね。"
  * *Arti (ID):* "Ya, sebelah situ ya! Selamat menikmati ya."
  * *Feedback (JA/ID):* "【口調】「そっち」は不適切です。「その通りでございます」を使いましょう。 | Gunakan sapaan hangat yang sopan."
* **C (`fpl3b-sonkeigo` | DISTRACTOR):** "はい、私が日本でのご滞在をお楽しみなされます。"
  * *Arti (ID):* "Ya, saya sendiri yang akan menikmati masa tinggal di Jepang."
  * *Feedback (JA/ID):* "【主語ミス】お客様には「お楽しみくださいませ」を使います。 | Sesuaikan subjek tindakan."

### Template: `scn-stay-extension`

#### Turn 1 (`step-1`)
* **Guest (JA):** "おはようございます。急に出張が延びてしまいまして、このまま同じ部屋にもう1泊延泊できますか？"
  * *Arti (ID):* "Selamat pagi. Perjalanan dinas saya mendadak diperpanjang, apakah bisa memperpanjang 1 malam lagi di kamar yang sama?"
* **A (`ext-keigo` | CORRECT):** "おはようございます。同じお部屋の空き状況を確認いたします。"
  * *Arti (ID):* "Selamat pagi. Saya akan memeriksa ketersediaan kamar yang sama untuk Anda."
* **B (`ext-time-baito` | DISTRACTOR):** "おはようございます。延泊を確認してもよろしかったでしょうか。"
  * *Arti (ID):* "Selamat pagi. Boleh saya cek perpanjangannya tadi?"
  * *Feedback (JA/ID):* "【時制ミス】「空き状況を確認いたします」とスマートに答えましょう。 | Hindari bentuk lampau."
* **C (`ext-sonkeigo` | DISTRACTOR):** "おはようございます。私が延泊の手続きをおっしゃいますのでお待ちください。"
  * *Arti (ID):* "Selamat pagi. Saya sendiri mengucapkan prosedur perpanjangan."
  * *Feedback (JA/ID):* "【敬語の混同】「おっしゃいます」はスタッフ自身には使えません。 | Gunakan "ご案内いたします" atau "確認いたします"."

#### Turn 2 (`step-open-2`)
* **Guest (JA):** "明日までこのまま延長することは可能でしょうか。"
  * *Arti (ID):* "Apakah memungkinkan untuk memperpanjang sampai besok?"
* **A (`ext1b-keigo` | CORRECT):** "はい、同じお部屋でご延泊を承れます。少々お待ちくださいませ。"
  * *Arti (ID):* "Ya, Anda dapat memperpanjang di kamar yang sama. Mohon tunggu sebentar."
* **B (`ext1b-sop` | DISTRACTOR):** "延泊はすべて一旦チェックアウトが必要でございます。"
  * *Arti (ID):* "Semua perpanjangan wajib check-out terlebih dahulu sementara."
  * *Feedback (JA/ID):* "【PMS手順ミス】そのまま「+1泊延長」処理が可能です。 | Tidak perlu check-out sementara."
* **C (`ext1b-baito` | DISTRACTOR):** "はい、その部屋で延長オッケーになりますよ！"
  * *Arti (ID):* "Ya, kamar itu jadi oke untuk diperpanjang kok!"
  * *Feedback (JA/ID):* "【口調】「オッケーになります」は不適切です。 | Gunakan "ご延泊を承れます"."

#### Turn 3 (`step-calc`)
* **Guest (JA):** "そのまま同じシングルルームを1泊追加すると、おいくらになりますか？"
  * *Arti (ID):* "Jika menambah 1 malam di kamar Single yang sama, berapa biayanya?"
* **A (`extc-keigo` | CORRECT):** "同じシングルルームの1泊延泊料金は9,800円でございます。"
  * *Arti (ID):* "Tarif perpanjangan 1 malam untuk kamar Single yang sama adalah ¥9,800."
* **B (`extc-wrong-math` | DISTRACTOR):** "延泊ですので特別に1泊5,000円だけお支払いくださいませ。"
  * *Arti (ID):* "Karena perpanjangan, khusus Anda cukup membayar ¥5,000 untuk 1 malam."
  * *Feedback (JA/ID):* "【料金計算ミス】シングルの正規料金は1泊9,800円です。 | Jangan mengarang harga diskon."
* **C (`extc-baito` | DISTRACTOR):** "1泊追加で9,800円になりますがよろしいですか。"
  * *Arti (ID):* "Tambah 1 malam jadi ¥9,800, oke?"
  * *Feedback (JA/ID):* "【レジ言葉】「9,800円でございます」を使いましょう。 | Gunakan "〜でございます"."

#### Turn 4 (`step-calc-2`)
* **Guest (JA):** "9,800円は今クレジットカードで精算しますか？"
  * *Arti (ID):* "Apakah ¥9,800 ini saya bayar dengan kartu kredit sekarang?"
* **A (`extc2-keigo` | CORRECT):** "はい、クレジットカードでのご精算をただいま承ります。"
  * *Arti (ID):* "Ya, kami proses pembayaran dengan kartu kredit Anda sekarang."
* **B (`extc2-baito` | DISTRACTOR):** "はい、カードで切っちゃってもよろしいですか。"
  * *Arti (ID):* "Ya, boleh digesek saja kartunya?"
  * *Feedback (JA/ID):* "【口調】「切っちゃって」は不適切です。 | Gunakan "ご精算を承ります"."
* **C (`extc2-sonkeigo` | DISTRACTOR):** "はい、私がカードをご精算なされます。"
  * *Arti (ID):* "Ya, saya sendiri yang akan melunasi kartu Anda."
  * *Feedback (JA/ID):* "【主語ミス】支払うのはお客様です。 | Sesuaikan subjek tindakan."

#### Turn 5 (`step-2`)
* **Guest (JA):** "クレジットカードでお願いします。"
  * *Arti (ID):* "Mohon proses dengan kartu kredit."

#### Turn 6 (`step-3`)
* **Guest (JA):** "（延泊手続きの完了案内を待っている…）"
  * *Arti (ID):* "(Menunggu konfirmasi selesai perpanjangan & penyerahan struk dari staf...)"
* **A (`ext3-keigo` | CORRECT):** "ご延泊と精算が完了いたしました。領収書をお渡しいたします。"
  * *Arti (ID):* "Perpanjangan menginap dan pembayaran selesai. Ini struk Anda."
* **B (`ext3-baito` | DISTRACTOR):** "延泊、登録になりましたのでごゆっくりどうぞ。"
  * *Arti (ID):* "Perpanjangannya sudah jadi terdaftar, silakan santai."
  * *Feedback (JA/ID):* "【表現の精度】「ご延泊と精算が完了いたしました」を使いましょう。 | Gunakan penutup yang standar."
* **C (`ext3-sonkeigo` | DISTRACTOR):** "ご延泊が完了いたしました。本日も私がゆっくりお寛ぎいたします。"
  * *Arti (ID):* "Perpanjangan selesai. Hari ini juga saya bersantai."
  * *Feedback (JA/ID):* "【主語ミス】お客様には「お寛ぎくださいませ」を使います。 | Sesuaikan subjek tindakan."

## Shift 8

### Template: `scn-forgotten-item`

#### Turn 1 (`step-1`)
* **Guest (JA):** "すみません、今朝チェックアウトした者ですが、部屋に充電器を忘れたかもしれません…"
  * *Arti (ID):* "Permisi, saya tamu yang check-out tadi pagi. Sepertinya charger saya tertinggal di kamar..."
* **A (`fi-keigo` | CORRECT):** "お待たせいたしました。お忘れ物でございますね。お名前をお伺いできますでしょうか。"
  * *Arti (ID):* "Terima kasih telah menunggu. Mengenai barang tertinggal ya. Boleh saya tahu nama Anda?"
* **B (`fi-time-baito` | DISTRACTOR):** "お忘れ物を確認してもよろしかったでしょうか。"
  * *Arti (ID):* "Boleh saya cek barang tertinggalnya tadi?"
  * *Feedback (JA/ID):* "【時制ミス】現在の確認に過去形は使いません。 | Hindari "よろしかったでしょうか"."
* **C (`fi-sonkeigo` | DISTRACTOR):** "お忘れ物を私が拝見なされますのでお待ちください。"
  * *Arti (ID):* "Saya melihat barang tertinggalnya, tunggu sebentar."
  * *Feedback (JA/ID):* "【敬語の混同】「拝見なされます」は誤用です。「お調べいたします」を使いましょう。 | Gunakan "お調べいたします"."

#### Turn 2 (`step-open-2`)
* **Guest (JA):** "201号室の{guest_name}です。届いていればすぐ返してもらえますか？"
  * *Arti (ID):* "Saya {guest_name} dari kamar 201. Kalau sudah ditemukan bisakah langsung dikembalikan?"
* **A (`fi1b-keigo` | CORRECT):** "ご本人確認とお調べのため、身分証明書をご提示いただけますでしょうか。"
  * *Arti (ID):* "Untuk verifikasi identitas dan pengecekan, bolehkah Anda menunjukkan kartu identitas?"
* **B (`fi1b-sop-nocheck` | DISTRACTOR):** "あ、白い充電器なら届いています！確認なしですぐお渡ししますね。"
  * *Arti (ID):* "Oh, charger putih ada kok! Saya kasih langsung tanpa cek identitas ya."
  * *Feedback (JA/ID):* "【遺失物SOP違反】本人確認前に特徴を伝えたり引き渡したりするのは厳禁です。 | Wajib verifikasi ID sebelum menyerahkan barang temuan."
* **C (`fi1b-direction` | DISTRACTOR):** "かしこまりました。私が身分証をご提示いたします。"
  * *Arti (ID):* "Baik. Saya yang akan menunjukkan identitas Anda."
  * *Feedback (JA/ID):* "【方向ミス】身分証を提示していただくのはお客様です。 | Arah subjek terbalik."

#### Turn 3 (`step-2`)
* **Guest (JA):** "見つかっていればいいのですが…"
  * *Arti (ID):* "Semoga saja sudah ditemukan..."

#### Turn 4 (`step-3`)
* **Guest (JA):** "（確認結果とお忘れ物のお渡しを待っている…）"
  * *Arti (ID):* "(Menunggu hasil pengecekan & penyerahan barang tertinggal dari staf...)"
* **A (`fi3-keigo` | CORRECT):** "お待たせいたしました。充電器が無事に見つかりましたのでお返しいたします。"
  * *Arti (ID):* "Terima kasih telah menunggu. Charger Anda ditemukan, ini saya kembalikan."
* **B (`fi3-baito` | DISTRACTOR):** "こちらお忘れ物になります。見つかって良かったですね。"
  * *Arti (ID):* "Ini barang tertinggal Anda. Untung ketemu ya."
  * *Feedback (JA/ID):* "【レジ言葉】お客様の所持品には「お返しいたします」を使いましょう。 | Hindari "〜になります"."
* **C (`fi3-direction` | DISTRACTOR):** "充電器を私が頂戴いたしました。"
  * *Arti (ID):* "Saya menerima charger Anda."
  * *Feedback (JA/ID):* "【方向ミス】お客様へ戻す際は「お返しいたします」を使います。 | Arah penyerahan terbalik."

#### Turn 5 (`step-close-2`)
* **Guest (JA):** "本当に助かりました。ではこれで失礼しますね。"
  * *Arti (ID):* "Sangat terbantu sekali. Kalau begitu saya permisi dulu."
* **A (`fi3b-keigo` | CORRECT):** "お気をつけてお帰りくださいませ。またのお越しをお待ちしております。"
  * *Arti (ID):* "Hati-hati dalam perjalanan pulang. Kami nantikan kedatangan Anda kembali."
* **B (`fi3b-baito` | DISTRACTOR):** "はーい、またのご来店お待ちしてまーす！"
  * *Arti (ID):* "Ya, kami tunggu kedatangan di toko lagi ya!"
  * *Feedback (JA/ID):* "【接客用語ミス】「ご来店」は店舗向けです。ホテルでは「またのお越し」を使いましょう。 | Gunakan istilah khusus hotel."
* **C (`fi3b-sop-context` | DISTRACTOR):** "ご滞在はいかがでしたでしょうか。お部屋でゆっくりお休みくださいませ。"
  * *Arti (ID):* "Bagaimana masa menginap Anda? Silakan beristirahat di kamar."
  * *Feedback (JA/ID):* "【文脈ミス】お客様はすでにご出発（チェックアウト後）です。「お気をつけてお帰りくださいませ」を使いましょう。 | Sesuaikan salam penutup dengan situasi tamu yang akan pulang."

### Template: `scn-hakuba-twin-compare`

#### Turn 1 (`step-1`)
* **Guest (JA):** "すみません、アルプスホテル白馬で2泊したいのですが、ツインとクラシックツインの違いは何ですか？"
  * *Arti (ID):* "Permisi, saya ingin memesan kamar 2 malam di Alps Hotel Hakuba. Apa bedanya Twin dan Classic Twin?"
* **A (`hk1-keigo` | CORRECT):** "ツインは60,000円、禁煙・朝食付きクラシックツインは80,000円でございます。"
  * *Arti (ID):* "Twin tarifnya ¥60,000, sedangkan Classic Twin (Non-Smoking + Sarapan) ¥80,000."
* **B (`hk1-baito` | DISTRACTOR):** "ツインは6万円、クラシックは8万円になりますがよろしかったですか。"
  * *Arti (ID):* "Twin jadi ¥60,000, Classic jadi ¥80,000, apakah oke tadi?"
  * *Feedback (JA/ID):* "【説明不足・時制】違い（禁煙・朝食付き）の説明を添え、丁寧な表現を使いましょう。 | Jelaskan perbedaan fasilitasnya."
* **C (`hk1-sonkeigo` | DISTRACTOR):** "私がご朝食をお召し上がりになられますので8万円でございます。"
  * *Arti (ID):* "Saya sendiri yang menyantap sarapannya, tarifnya ¥80,000."
  * *Feedback (JA/ID):* "【主語ミス】「お召し上がりになる」はお客様向けです。 | Jangan memakai Sonkeigo untuk staf."

#### Turn 2 (`step-open-2`)
* **Guest (JA):** "クラシックツイン2泊を予約したいのですが、登録には何が必要ですか？"
  * *Arti (ID):* "Saya ingin pesan Classic Twin 2 malam, apa yang perlu ditunjukkan untuk pendaftaran?"
* **A (`hk1b-keigo` | CORRECT):** "かしこまりました。ご登録のため身分証明書を拝見できますでしょうか。"
  * *Arti (ID):* "Baik, untuk pendaftaran bolehkah saya melihat kartu identitas Anda?"
* **B (`hk1b-sop` | DISTRACTOR):** "お名前だけで十分ですので、身分証の確認は不要でございます。"
  * *Arti (ID):* "Cukup nama saja, pemeriksaan kartu identitas tidak diperlukan."
  * *Feedback (JA/ID):* "【本人確認SOP】新規予約登録時は身分証照合が必須です。 | Wajib verifikasi kartu identitas."
* **C (`hk1b-baito` | DISTRACTOR):** "了解です！登録で免許証とか見せてもらえます？"
  * *Arti (ID):* "Siap! Untuk daftarnya boleh lihat SIM atau semacamnya?"
  * *Feedback (JA/ID):* "【口調】「了解です」「〜とか」は不適切です。 | Gunakan "かしこまりました"."

#### Turn 3 (`step-calc`)
* **Guest (JA):** "クラシックツイン2泊ですと、デポジットなしで合計おいくらになりますか？"
  * *Arti (ID):* "Untuk Classic Twin 2 malam tanpa deposit, total biayanya menjadi berapa ya?"
* **A (`hk1c-keigo` | CORRECT):** "1泊80,000円で2泊合計160,000円でございます。保証金は不要です。"
  * *Arti (ID):* "¥80,000/malam jadi total 2 malam ¥160,000. Tanpa deposit."
* **B (`hk1c-math` | DISTRACTOR):** "1泊80,000円ですので、2泊で合計140,000円でございます。"
  * *Arti (ID):* "Classic Twin ¥80,000/malam, jadi total 2 malam adalah ¥140,000."
  * *Feedback (JA/ID):* "【料金計算ミス】2泊 × 80,000円 ＝ 160,000円です。 | Periksa kembali perkalian tarif."
* **C (`hk1c-baito` | DISTRACTOR):** "クラシックは160,000円になりますがよろしかったでしょうか。"
  * *Arti (ID):* "Classic Twin-nya jadi ¥160,000, apakah oke tadi?"
  * *Feedback (JA/ID):* "【レジ言葉・時制】「160,000円でございます」を使いましょう。 | Hindari bentuk lampau."

#### Turn 4 (`step-calc-2`)
* **Guest (JA):** "当日の到着予定と支払い方法もお伝えした方がいいですか？"
  * *Arti (ID):* "Apakah saya perlu menginformasikan perkiraan jam tiba dan metode pembayaran juga?"
* **A (`hk1c2-keigo` | CORRECT):** "はい、ご到着予定時刻とお支払い方法をお伺いできますでしょうか。"
  * *Arti (ID):* "Ya, bolehkah saya mencatat perkiraan jam tiba dan metode pembayaran Anda?"
* **B (`hk1c2-baito` | DISTRACTOR):** "到着は何時頃になります？カードで大丈夫ですか？"
  * *Arti (ID):* "Tiba kira-kira jam berapa? Kartunya aman kok kan?"
  * *Feedback (JA/ID):* "【口調】「〜で大丈夫ですか」はくだけすぎています。 | Gunakan pertanyaan yang formal."
* **C (`hk1c2-sonkeigo` | DISTRACTOR):** "何時に私どもがご到着なさいますか？お伺いいたします。"
  * *Arti (ID):* "Jam berapa kami sendiri akan tiba?"
  * *Feedback (JA/ID):* "【主語ミス】ご到着されるのはお客様です。 | Jangan memakai "私どもが" dengan "ご到着なさいます"."

#### Turn 5 (`step-2`)
* **Guest (JA):** "クラシックツイン2泊で、カード精算をお願いいたします。"
  * *Arti (ID):* "Classic Twin 2 malam ya, mohon diproses pembayarannya dengan kartu."

#### Turn 6 (`step-3`)
* **Guest (JA):** "（クラシックツイン予約の控えと到着案内を待っている…）"
  * *Arti (ID):* "Menunggu staf menyerahkan bukti reservasi Classic Twin dan menutup konfirmasi pemesanan..."
* **A (`hk1e-keigo` | CORRECT):** "ご予約確認書をお渡しいたします。15時のお越しをお待ちしております。"
  * *Arti (ID):* "Berikut konfirmasi reservasi Anda. Kami nantikan kedatangan Anda pukul 15:00."
* **B (`hk1e-baito` | DISTRACTOR):** "予約は登録になりました！当日よろしくお願いします。"
  * *Arti (ID):* "Reservasinya sudah jadi terdaftar! Mohon kerja samanya nanti."
  * *Feedback (JA/ID):* "【表現の精度】「ご予約確認書をお渡しいたします」を使いましょう。 | Gunakan penutup reservasi resmi."
* **C (`hk1e-sonkeigo` | DISTRACTOR):** "私どもが当日ご到着されます。確認書をどうぞ。"
  * *Arti (ID):* "Kami sendiri yang akan tiba pada hari H, silakan buktinya."
  * *Feedback (JA/ID):* "【主語ミス】「ご到着されます」はお客様の動作です。 | Sesuaikan subjek."

## Shift 9

### Template: `scn-hakuba-deposit-booking`

#### Turn 1 (`step-1`)
* **Guest (JA):** "クラシックツインを2泊で予約したいのですが、デポジットは別にかかりますか？"
  * *Arti (ID):* "Saya ingin memesan Classic Twin untuk 2 malam, apakah ada biaya deposit terpisah?"
* **A (`hk2-keigo` | CORRECT):** "はい、1泊20,000円の保証金をお預かりしております。"
  * *Arti (ID):* "Ya, kami menitipkan deposit jaminan sebesar ¥20,000 per malam."
* **B (`hk2-wrong-proc` | DISTRACTOR):** "保証金は1泊20,000円ですが、ホテルの手数料ですので戻りません。"
  * *Arti (ID):* "Depositnya ¥20,000/malam, dan ini biaya admin hotel jadi tidak kembali."
  * *Feedback (JA/ID):* "【デポジットSOP違反】保証金は返金不可の手数料ではありません。 | Deposit wajib dikembalikan bila tanpa pemakaian tambahan."
* **C (`hk2-baito` | DISTRACTOR):** "デポジットは1泊20,000円になりますが大丈夫ですか？"
  * *Arti (ID):* "Deposit-nya jadi ¥20,000 per malam, tidak masalah kan?"
  * *Feedback (JA/ID):* "【表現の精度】「お預かりしております」を使いましょう。 | Hindari "〜になります"."

#### Turn 2 (`step-open-2`)
* **Guest (JA):** "追加利用がなければチェックアウト時に戻ってきますか？"
  * *Arti (ID):* "Jika tidak ada pemakaian tambahan, apakah uangnya kembali saat check-out?"
* **A (`hk2b-keigo` | CORRECT):** "はい、ご精算後に全額ご返金いたしますのでご安心くださいませ。"
  * *Arti (ID):* "Ya, akan kami kembalikan penuh setelah penyelesaian check-out, jadi silakan tenang."
* **B (`hk2b-baito` | DISTRACTOR):** "はい、使わなければそのまま返ってくるので安心です！"
  * *Arti (ID):* "Ya, kalau tidak dipakai kembali kok, aman!"
  * *Feedback (JA/ID):* "【口調】「全額ご返金いたします」を使いましょう。 | Gunakan kalimat yang formal."
* **C (`hk2b-sonkeigo` | DISTRACTOR):** "はい、お客様から私が全額をご返金なさいます。"
  * *Arti (ID):* "Ya, saya sendiri mengembalikan penuh."
  * *Feedback (JA/ID):* "【敬語の混同】自分の返金動作に「ご返金なさいます」は使えません。 | Gunakan "ご返金いたします"."

#### Turn 3 (`step-calc`)
* **Guest (JA):** "クラシックツイン1泊8万円2泊と、デポジット2泊分で合計はおいくらですか？"
  * *Arti (ID):* "Untuk Classic Twin ¥80,000 selama 2 malam dan deposit 2 malam, berapa totalnya?"
* **A (`hk2c-keigo` | CORRECT):** "室料160,000円と保証金40,000円で計200,000円でございます。"
  * *Arti (ID):* "Kamar ¥160,000 ditambah deposit ¥40,000, sehingga totalnya ¥200,000."
* **B (`hk2c-math` | DISTRACTOR):** "室料160,000円とデポジット1泊20,000円で計180,000円です。"
  * *Arti (ID):* "Kamar ¥160,000 ditambah deposit 1 malam ¥20,000, jadi totalnya ¥180,000."
  * *Feedback (JA/ID):* "【デポジット計算ミス】保証金は1泊20,000円 × 2泊 ＝ 40,000円です。 | Hitung deposit per malam × jumlah malam."
* **C (`hk2c-time-baito` | DISTRACTOR):** "全部で200,000円になりますがよろしかったでしょうか。"
  * *Arti (ID):* "Semuanya jadi ¥200,000, apakah oke tadi?"
  * *Feedback (JA/ID):* "【時制ミス】「200,000円でございます」を使いましょう。 | Hindari bentuk lampau."

#### Turn 4 (`step-calc-2`)
* **Guest (JA):** "200,000円はクレジットカードで支払えますか？"
  * *Arti (ID):* "Bisakah saya membayar ¥200,000 dengan kartu kredit?"
* **A (`hk2c2-keigo` | CORRECT):** "はい、クレジットカードで承ります。カードをお預かりいたします。"
  * *Arti (ID):* "Ya, kami proses dengan kartu kredit. Mohon izin kartu Anda."
* **B (`hk2c2-baito` | DISTRACTOR):** "はい、カードで切りますね！出してもらえますか？"
  * *Arti (ID):* "Ya, saya gesek kartunya ya! Bisa dikeluarkan?"
  * *Feedback (JA/ID):* "【口調】「切りますね」はホテル窓口に不向きです。 | Gunakan "承ります"."
* **C (`hk2c2-sonkeigo` | DISTRACTOR):** "はい、私がカードをご精算なされます。"
  * *Arti (ID):* "Ya, saya sendiri yang akan melunasi kartu Anda."
  * *Feedback (JA/ID):* "【主語ミス】支払うのはお客様です。 | Sesuaikan subjek."

#### Turn 5 (`step-2`)
* **Guest (JA):** "それではこちらのカードで、2泊分の決済をお願いします。"
  * *Arti (ID):* "Kalau begitu mohon proses pembayaran untuk 2 malam dengan kartu ini."

#### Turn 6 (`step-3`)
* **Guest (JA):** "（領収書・デポジット明細のお渡しを待っている…）"
  * *Arti (ID):* "Menunggu staf menyerahkan rincian reservasi beserta bukti penitipan deposit ¥40,000..."
* **A (`hk2e-keigo` | CORRECT):** "ご宿泊と保証金の明細をお渡しいたします。大切にお持ちくださいませ。"
  * *Arti (ID):* "Berikut rincian kamar dan deposit Anda. Mohon disimpan dengan baik."
* **B (`hk2e-baito` | DISTRACTOR):** "こちらが明細になります。大切にしてくださいね。"
  * *Arti (ID):* "Ini rinciannya. Dijaga baik-baik ya."
  * *Feedback (JA/ID):* "【表現の精度】「明細をお渡しいたします」を使いましょう。 | Gunakan ungkapan formal."
* **C (`hk2e-direction` | DISTRACTOR):** "デポジットの明細をお預かりいたしますので、お休みください。"
  * *Arti (ID):* "Saya terima rincian depositnya, selamat beristirahat."
  * *Feedback (JA/ID):* "【方向ミス】書類を渡す場面では「お渡しいたします」を使います。 | Arah penyerahan terbalik."

### Template: `scn-hakuba-mountain-view`

#### Turn 1 (`step-1`)
* **Guest (JA):** "こんにちは。高層階で静かな禁煙ツイン（山側）に2泊予約できますか？"
  * *Arti (ID):* "Halo. Bisakah saya memesan kamar Twin Non-Smoking tenang di lantai tinggi (Mountain View) untuk 2 malam?"
* **A (`hk3-keigo` | CORRECT):** "5階以上の静かなマウンテンビュー・禁煙ルームに空室がございます。"
  * *Arti (ID):* "Kamar Non-Smoking tenang dengan Mountain View di lantai 5 ke atas tersedia."
* **B (`hk3-wrong-proc` | DISTRACTOR):** "空いていますが、階数や景観は当日まで確約できません。"
  * *Arti (ID):* "Kamar tersedia, tapi lantai dan pemandangannya tidak bisa dipastikan sebelum hari H."
  * *Feedback (JA/ID):* "【予約SOP違反】PMSの客室管理で5〜6階の空室を確認し、ご希望を記録しましょう。 | Cek rak kamar PMS untuk Mountain View."
* **C (`hk3-sop-context` | DISTRACTOR):** "喫煙ルームであれば高層階をご用意できますが、禁煙は満室です。"
  * *Arti (ID):* "Jika Smoking bisa lantai tinggi, tapi Non-Smoking penuh."
  * *Feedback (JA/ID):* "【確認ミス】禁煙マウンテンビューに空室があります。 | Pastikan status kamar di PMS sebelum menjawab."

#### Turn 2 (`step-open-2`)
* **Guest (JA):** "こちらで宿泊登録を進めていただけますか？"
  * *Arti (ID):* "Bisakah saya lanjutkan pendaftaran reservasinya di sini?"
* **A (`hk3b-keigo` | CORRECT):** "はい、パスポートとご到着予定時刻をお伺いできますでしょうか。"
  * *Arti (ID):* "Ya, bolehkah saya melihat paspor dan mencatat perkiraan jam tiba Anda?"
* **B (`hk3b-baito` | DISTRACTOR):** "はい、パスポートと何時着かも教えてもらっていいですか？"
  * *Arti (ID):* "Ya, boleh beri tahu paspor dan tiba jam berapa ya?"
  * *Feedback (JA/ID):* "【口調】「ご提示いただけますでしょうか」「お伺いできますでしょうか」を使いましょう。 | Gunakan kalimat yang lebih formal."
* **C (`hk3b-direction` | DISTRACTOR):** "パスポートを私がご提示いたしまして、16時に参られます。"
  * *Arti (ID):* "Saya sendiri yang menunjukkan paspor lalu pergi jam 16:00."
  * *Feedback (JA/ID):* "【方向・主語ミス】パスポートを提示していただくのはお客様です。 | Arah subjek terbalik."

#### Turn 3 (`step-calc`)
* **Guest (JA):** "ツイン・マウンテンビュー1泊6万円で2泊だと、合計はおいくらですか？"
  * *Arti (ID):* "Untuk Twin Mountain View ¥60,000/malam selama 2 malam, totalnya berapa ya?"
* **A (`hk3c-keigo` | CORRECT):** "1泊60,000円でございますので、2泊で合計120,000円でございます。"
  * *Arti (ID):* "Tarifnya ¥60,000 per malam, jadi untuk 2 malam totalnya ¥120,000."
* **B (`hk3c-math` | DISTRACTOR):** "1泊60,000円ですので、2泊で合計100,000円でございます。"
  * *Arti (ID):* "Karena ¥60,000 per malam, untuk 2 malam totalnya ¥100,000."
  * *Feedback (JA/ID):* "【料金計算ミス】2泊 × 60,000円 ＝ 120,000円です。 | Periksa kembali perkalian tarif."
* **C (`hk3c-time-baito` | DISTRACTOR):** "2泊で120,000円になりますがよろしかったでしょうか。"
  * *Arti (ID):* "2 malam jadi ¥120,000, apakah oke tadi?"
  * *Feedback (JA/ID):* "【時制ミス】「120,000円でございます」を使いましょう。 | Hindari bentuk lampau."

#### Turn 4 (`step-calc-2`)
* **Guest (JA):** "16時到着予定で、カード決済をお願いできますか？"
  * *Arti (ID):* "Bisakah dicatat tiba jam 16:00 dan diproses pembayaran kartu?"
* **A (`hk3c2-keigo` | CORRECT):** "はい、16時ご到着にて承ります。カードをお預かりいたします。"
  * *Arti (ID):* "Ya, kami catat kedatangan pukul 16:00. Mohon izin kartu kredit Anda."
* **B (`hk3c2-baito` | DISTRACTOR):** "はい、16時で登録しちゃいますね！カードどうぞ。"
  * *Arti (ID):* "Ya, langsung saya catat jam 16:00 ya! Silakan kartunya."
  * *Feedback (JA/ID):* "【口調】「登録しちゃいますね」は不適切です。 | Gunakan "承ります"."
* **C (`hk3c2-sonkeigo` | DISTRACTOR):** "16時に私がご到着いたしますのでカードをお願いします。"
  * *Arti (ID):* "Jam 16:00 saya sendiri akan tiba, mohon kartunya."
  * *Feedback (JA/ID):* "【主語ミス】16時に到着されるのはお客様です。 | Sesuaikan subjek."

#### Turn 5 (`step-2`)
* **Guest (JA):** "高層階で静かな禁煙ルーム、カードで登録をお願いします。"
  * *Arti (ID):* "Tolong daftarkan kamar Non-Smoking tenang di lantai tinggi dan proses pakai kartu ya."

#### Turn 6 (`step-3`)
* **Guest (JA):** "（パスポートの返却とマウンテンビュー予約確認書を待っている…）"
  * *Arti (ID):* "Menunggu staf mengembalikan paspor, bukti reservasi Mountain View, dan menutup layanan..."
* **A (`hk3e-keigo` | CORRECT):** "パスポートをお返しし、ご予約確認書をお渡しいたします。16時にお待ちしております。"
  * *Arti (ID):* "Berikut saya kembalikan paspor dan serahkan konfirmasi Anda. Kami nantikan pukul 16:00."
* **B (`hk3e-baito` | DISTRACTOR):** "パスポートはお返しになります。16時にお待ちしてますね。"
  * *Arti (ID):* "Paspornya dikembalikan ya. Kami tunggu jam 16:00 ya."
  * *Feedback (JA/ID):* "【表現の精度】「お返しいたします」を使いましょう。 | Hindari "お返しになります"."
* **C (`hk3e-direction` | DISTRACTOR):** "パスポートをお預かりいたしましたので、16時にお待ちしております。"
  * *Arti (ID):* "Paspor sudah saya terima, kami nantikan pukul 16:00."
  * *Feedback (JA/ID):* "【方向ミス】パスポートを戻す際は「お返しいたします」を使います。 | Arah penyerahan terbalik."

### Template: `scn-hakuba-checkin-preauth`

#### Turn 1 (`step-1`)
* **Guest (JA):** "こんにちは、チェックインをお願いします。オンラインで事前に支払いを済ませています。"
  * *Arti (ID):* "Halo, saya ingin check-in. Saya sudah membayar kamar secara online di muka."
* **A (`hk4-keigo` | CORRECT):** "いらっしゃいませ。事前決済済みでございますね。パスポートを拝見できますでしょうか。"
  * *Arti (ID):* "Selamat datang. Pembayaran sudah lunas ya. Bolehkah saya memeriksa paspor Anda?"
* **B (`hk4-wrong-proc` | DISTRACTOR):** "事前決済済みですのでパスポート確認は不要です。すぐ鍵をお渡しします。"
  * *Arti (ID):* "Karena sudah pre-paid, cek paspor tidak diperlukan. Langsung saya beri kuncinya."
  * *Feedback (JA/ID):* "【法令SOP違反】海外からのお客様のパスポート確認（旅館業法）は必須です。 | Wajib memeriksa paspor tamu asing."
* **C (`hk4-sonkeigo` | DISTRACTOR):** "パスポートを私がご覧になられますのでお出しくださいませ。"
  * *Arti (ID):* "Saya sendiri melihat paspor, silakan keluarkan."
  * *Feedback (JA/ID):* "【敬語の混同】「ご覧になられます」は主語が誤っています。「拝見いたします」を使いましょう。 | Gunakan "拝見いたします"."

#### Turn 2 (`step-open-2`)
* **Guest (JA):** "パスポートと別にクレジットカードの提示も必要ですか？"
  * *Arti (ID):* "Selain paspor, apakah perlu menunjukkan kartu kredit juga?"
* **A (`hk4b-keigo` | CORRECT):** "はい、館内利用保証のためクレジットカードをご提示いただけますでしょうか。"
  * *Arti (ID):* "Ya, untuk jaminan pemakaian fasilitas hotel, bolehkah melihat kartu kredit Anda?"
* **B (`hk4b-sop` | DISTRACTOR):** "事前決済済みですのでカードのご提示は一切不要でございます。"
  * *Arti (ID):* "Karena sudah pre-paid, kartu kredit sama sekali tidak diperlukan."
  * *Feedback (JA/ID):* "【フロントSOP違反】事前決済済みでもプリオーソリ手続きが必要です。 | Wajib meminta kartu kredit untuk jaminan room charge."
* **C (`hk4b-time-baito` | DISTRACTOR):** "はい、カードも一応もらってもよろしかったでしょうか。"
  * *Arti (ID):* "Ya, boleh minta kartunya sekalian tadi?"
  * *Feedback (JA/ID):* "【時制ミス】目的を添えて丁寧にお願いしましょう。 | Hindari bentuk lampau."

#### Turn 3 (`step-calc`)
* **Guest (JA):** "カード事前承認（プリオーソリ）はおいくらで、何の保証ですか？"
  * *Arti (ID):* "Berapa nominal pre-authorization kartu kreditnya, dan untuk jaminan apa ya?"
* **A (`hk4c-keigo` | CORRECT):** "レストランやスキー利用の保証として20,000円を事前承認いたします。"
  * *Arti (ID):* "Kami menahan sementara ¥20,000 sebagai jaminan restoran dan rental ski."
* **B (`hk4c-math` | DISTRACTOR):** "事前決済済みですが、もう一度宿泊代160,000円を引き落としいたします。"
  * *Arti (ID):* "Walau sudah pre-paid, kami akan menagih ulang biaya menginap ¥160,000."
  * *Feedback (JA/ID):* "【会計手順ミス】事前決済済みの宿泊代を二重請求してはいけません。 | Cukup Pre-Auth jaminan ¥20,000."
* **C (`hk4c-baito` | DISTRACTOR):** "仮押さえで20,000円になりますがよろしいですか。"
  * *Arti (ID):* "Penahanan sementaranya jadi ¥20,000, oke?"
  * *Feedback (JA/ID):* "【説明不足】用途を明確にお伝えしましょう。 | Jelaskan tujuan pre-authorization."

#### Turn 4 (`step-calc-2`)
* **Guest (JA):** "追加で使わなければ、その20,000円は引き落とされませんか？"
  * *Arti (ID):* "Jika saya tidak memakainya, apakah ¥20,000 itu tidak terpotong?"
* **A (`hk4c2-keigo` | CORRECT):** "はい、お部屋代は精算済みですので、追加がなければ解除されます。"
  * *Arti (ID):* "Ya, kamar sudah lunas, jadi jika tanpa tambahan akan dilepas penuh."
* **B (`hk4c2-wrong-proc` | DISTRACTOR):** "いいえ、事前承認でも使わない場合は手数料としてそのまま頂戴します。"
  * *Arti (ID):* "Tidak, jika tidak dipakai tetap kami potong sebagai biaya administrasi."
  * *Feedback (JA/ID):* "【プリオーソリSOP違反】追加利用がなければ仮押さえは全額解除されます。 | Tidak ada potongan admin jika tanpa tambahan."
* **C (`hk4c2-baito` | DISTRACTOR):** "使わなければ勝手にキャンセルになりますので大丈夫ですよ！"
  * *Arti (ID):* "Kalau tidak dipakai otomatis batal sendiri kok, aman!"
  * *Feedback (JA/ID):* "【口調】「勝手にキャンセル」はホテル接客に不向きです。 | Gunakan kalimat yang meyakinkan."

#### Turn 5 (`step-2`)
* **Guest (JA):** "パスポートとクレジットカードです。チェックインをお願いします。"
  * *Arti (ID):* "Ini paspor dan kartu kredit saya. Mohon proses check-in-nya."

#### Turn 6 (`step-3`)
* **Guest (JA):** "（ルームキーのお渡しと朝食・温泉のご案内を待っている…）"
  * *Arti (ID):* "Menunggu staf menyerahkan kartu kunci kamar serta menginformasikan jam sarapan dan onsen..."
* **A (`hk4e-keigo` | CORRECT):** "鍵をお渡しいたします。ご朝食は1階で7時から、温泉は2階で15時〜22時・6時〜10時でございます。"
  * *Arti (ID):* "Ini kunci Anda. Sarapan di 1F pukul 07:00, dan Onsen di 2F pukul 15:00–22:00 serta 06:00–10:00."
* **B (`hk4e-baito` | DISTRACTOR):** "こちらがキーになります。朝食は1階、温泉は2階ですのでどうぞ！"
  * *Arti (ID):* "Ini kuncinya. Sarapan di 1F, onsen di 2F silakan!"
  * *Feedback (JA/ID):* "【案内漏れ】朝食と温泉の営業時間も必ず案内しましょう。 | Cantumkan jam operasional fasilitas."
* **C (`hk4e-direction` | DISTRACTOR):** "鍵をお預かりいたします。どうぞごゆっくりお寛ぎくださいませ。"
  * *Arti (ID):* "Saya menerima kunci Anda. Silakan beristirahat nyaman."
  * *Feedback (JA/ID):* "【方向ミス】鍵を渡す場面では「お渡しいたします」を使います。 | Arah penyerahan terbalik."

#### Turn 7 (`step-close-2`)
* **Guest (JA):** "温泉のタオルと1階スキーロッカー・チェックアウト時刻も教えていただけますか？"
  * *Arti (ID):* "Bisakah Anda jelaskan soal handuk onsen, loker ski 1F, dan jam check-out juga?"
* **A (`hk4e2-keigo` | CORRECT):** "お部屋のタオルをご持参くださいませ。1階ロッカーは鍵で開錠でき、チェックアウトは11時でございます。"
  * *Arti (ID):* "Mohon bawa handuk dari kamar Anda. Loker 1F dibuka dengan kunci kamar, dan check-out pukul 11:00."
* **B (`hk4e2-baito` | DISTRACTOR):** "タオルは部屋からで、ロッカー1階、チェックアウトは11時になります！"
  * *Arti (ID):* "Handuk dari kamar, loker di 1F, check-out jadi jam 11:00 ya!"
  * *Feedback (JA/ID):* "【レジ言葉】「チェックアウトは11時でございます」を使いましょう。 | Gunakan "〜でございます"."
* **C (`hk4e2-sonkeigo` | DISTRACTOR):** "温泉はお部屋から私がタオルをご持参なさいます。"
  * *Arti (ID):* "Saya sendiri yang membawakan handuk dari kamar ke onsen."
  * *Feedback (JA/ID):* "【主語ミス】タオルをご持参いただくのはお客様です。 | Gunakan "ご持参くださいませ"."

## Shift 10

### Template: `scn-hakuba-checkin-payhere`

#### Turn 1 (`step-1`)
* **Guest (JA):** "こんばんは、チェックインをお願いします。現地決済で予約しています。"
  * *Arti (ID):* "Selamat malam, saya ingin check-in. Reservasi saya bayar di tempat."
* **A (`hk5-keigo` | CORRECT):** "いらっしゃいませ。お名前とご身分証を拝見できますでしょうか。"
  * *Arti (ID):* "Selamat datang. Boleh saya tanya nama dan lihat identitas Anda?"
* **B (`hk5-time-baito` | DISTRACTOR):** "お名前と免許証をいただいてもよろしかったでしょうか。"
  * *Arti (ID):* "Boleh minta nama dan SIM-nya tadi?"
  * *Feedback (JA/ID):* "【時制ミス】「拝見できますでしょうか」を使いましょう。 | Hindari bentuk lampau."
* **C (`hk5-sonkeigo` | DISTRACTOR):** "ただいま私が免許証をご覧になられます。"
  * *Arti (ID):* "Sekarang saya sendiri melihat SIM Anda."
  * *Feedback (JA/ID):* "【敬語の混同】「ご覧になる」はお客様向けです。「拝見いたします」を使いましょう。 | Gunakan "拝見いたします"."

#### Turn 2 (`step-open-2`)
* **Guest (JA):** "現地決済のツイン1泊で予約が入っていますでしょうか？"
  * *Arti (ID):* "Apakah reservasi Twin 1 malam bayar di tempat saya sudah terdaftar?"
* **A (`hk5b-keigo` | CORRECT):** "{guest_name}様、現地決済のツイン1泊でご予約を承っております。"
  * *Arti (ID):* "{guest_name}様, reservasi Twin 1 malam bayar di tempat Anda sudah terdaftar."
* **B (`hk5b-wrong-proc` | DISTRACTOR):** "現地決済は現金のみですので他の予約は無効でございます。"
  * *Arti (ID):* "Bayar di tempat hanya menerima tunai, selain itu reservasinya tidak berlaku."
  * *Feedback (JA/ID):* "【予約SOP違反】現金・カードいずれの方法でもご精算いただけます。 | Reservasi bayar di tempat sah untuk tunai maupun kartu."
* **C (`hk5b-baito` | DISTRACTOR):** "{guest_name}さん、現地払いのツイン1泊になります。"
  * *Arti (ID):* "{guest_name}, ini Twin 1 malam bayar di tempat."
  * *Feedback (JA/ID):* "【呼称・表現】お客様には「〜様」を用い、「承っております」を使いましょう。 | Gunakan `{guest_name}様`."

#### Turn 3 (`step-calc`)
* **Guest (JA):** "ツインベッドルーム1泊は合計おいくらですか？"
  * *Arti (ID):* "Berapa total harga untuk Twin Bedroom 1 malamnya?"
* **A (`hk5c-keigo` | CORRECT):** "ツインベッドルーム1泊で合計60,000円でございます。"
  * *Arti (ID):* "Total untuk Twin Bedroom 1 malam adalah ¥60,000."
* **B (`hk5c-math-rate` | DISTRACTOR):** "1泊65,000円でございますので現金で頂戴いたします。"
  * *Arti (ID):* "1 malam ¥65,000, jadi kami terima secara tunai."
  * *Feedback (JA/ID):* "【料金案内ミス】ご予約の宿泊料金は1泊60,000円です。 | Periksa tarif resmi di PMS."
* **C (`hk5c-time-baito` | DISTRACTOR):** "1泊60,000円になりますがよろしかったでしょうか。"
  * *Arti (ID):* "1 malam jadi ¥60,000, apakah oke tadi?"
  * *Feedback (JA/ID):* "【時制ミス】簡潔に「60,000円でございます」と案内しましょう。 | Hindari bentuk lampau."

#### Turn 4 (`step-calc-2`)
* **Guest (JA):** "現金70,000円でお支払いすると、お釣りはおいくらですか？"
  * *Arti (ID):* "Jika saya bayar tunai ¥70,000, kembaliannya jadi berapa?"
* **A (`hk5c2-keigo` | CORRECT):** "70,000円お預かりいたしますと、お釣りは10,000円でございます。"
  * *Arti (ID):* "Dari uang tunai ¥70,000, kembalian Anda adalah ¥10,000."
* **B (`hk5c2-math` | DISTRACTOR):** "70,000円からのお釣りは5,000円でございます。"
  * *Arti (ID):* "Kembalian dari ¥70,000 adalah ¥5,000."
  * *Feedback (JA/ID):* "【釣銭計算ミス】70,000円 − 60,000円 ＝ 10,000円です。 | Periksa kembali pengurangan."
* **C (`hk5c2-baito` | DISTRACTOR):** "70,000円からお預かりし、10,000円のお返しになります。"
  * *Arti (ID):* "Saya terima dari ¥70,000, menjadi kembalian ¥10,000."
  * *Feedback (JA/ID):* "【バイト敬語】「〜からお預かり」「〜になります」を避けましょう。 | Gunakan keigo hotel baku."

#### Turn 5 (`step-2`)
* **Guest (JA):** "こちらの現金70,000円でお願いします。"
  * *Arti (ID):* "Ini uang tunai ¥70,000, mohon proses check-in-nya."

#### Turn 6 (`step-3`)
* **Guest (JA):** "（お釣り・領収書・ルームキーのお渡しと温泉・朝食案内を待っている…）"
  * *Arti (ID):* "Menunggu staf menyerahkan kembalian ¥10,000, struk, kartu kunci, serta informasi onsen dan sarapan..."
* **A (`hk5e-keigo` | CORRECT):** "お釣りの10,000円、領収書、ルームキーをお渡しいたします。温泉は22時まで、ご朝食は1階で7時からでございます。"
  * *Arti (ID):* "Berikut kembalian ¥10,000, struk, dan kunci kamar Anda. Onsen buka hingga pukul 22:00, dan sarapan di 1F mulai pukul 07:00."
* **B (`hk5e-baito` | DISTRACTOR):** "お釣り10,000円のお返しになります。キーもどうぞ。"
  * *Arti (ID):* "Kembaliannya jadi ¥10,000. Ini kuncinya juga silakan."
  * *Feedback (JA/ID):* "【案内漏れ】温泉と朝食の営業時間も忘れずにお伝えしましょう。 | Lengkapi informasi jam layanan."
* **C (`hk5e-direction` | DISTRACTOR):** "10,000円をお預かりいたしました。私がお休みいたします。"
  * *Arti (ID):* "Saya terima kembalian ¥10,000, dan saya sendiri beristirahat."
  * *Feedback (JA/ID):* "【方向・主語ミス】「お渡しいたします」「ごゆっくりお休みくださいませ」を使いましょう。 | Arah dan subjek terbalik."

#### Turn 7 (`step-close-2`)
* **Guest (JA):** "温泉のタオルは持っていく必要がありますか？チェックアウトは何時でしょうか？"
  * *Arti (ID):* "Apakah saya harus membawa handuk ke onsen, dan jam berapa check-out?"
* **A (`hk5e2-keigo` | CORRECT):** "お部屋のタオルをご持参くださいませ。チェックアウトは11時でございます。"
  * *Arti (ID):* "Mohon bawa handuk dari kamar Anda, dan check-out pukul 11:00."
* **B (`hk5e2-baito` | DISTRACTOR):** "タオルは部屋からで、チェックアウトは11時になります。"
  * *Arti (ID):* "Handuk dari kamar, dan check-out jadi jam 11:00."
  * *Feedback (JA/ID):* "【レジ言葉】「チェックアウトは11時でございます」を使いましょう。 | Gunakan "〜でございます"."
* **C (`hk5e2-sonkeigo` | DISTRACTOR):** "私がタオルをご持参いたします。ゆっくりお休みいたします。"
  * *Arti (ID):* "Saya sendiri yang membawa handuk kamar Anda; saya beristirahat."
  * *Feedback (JA/ID):* "【主語ミス】タオルを持参し休まれるのはお客様です。 | Sesuaikan subjek tindakan."

### Template: `scn-hakuba-walkin-late`

#### Turn 1 (`step-1`)
* **Guest (JA):** "遅い時間にすみません！予約なしですが、今夜1泊できる禁煙ツインはありますか？"
  * *Arti (ID):* "Maaf sudah larut malam! Saya belum punya reservasi, apakah ada kamar Twin Non-Smoking untuk menginap malam ini 1 malam?"
* **A (`hk6-keigo` | CORRECT):** "ようこそ当館へ。禁煙ツインに空室がございますのでご案内できます。"
  * *Arti (ID):* "Selamat datang di Alps Hotel Hakuba. Kami memiliki kamar Twin Non-Smoking malam ini."
* **B (`hk6-wrong-proc` | DISTRACTOR):** "22時を過ぎておりますので当日の受付は終了しております。"
  * *Arti (ID):* "Karena sudah lewat jam 22:00, pendaftaran walk-in hari ini sudah tutup."
  * *Feedback (JA/ID):* "【フロントSOP違反】清掃済の空室がある限り深夜のウォークインも承ります。 | Terima tamu walk-in selama kamar Clean tersedia."
* **C (`hk6-baito` | DISTRACTOR):** "禁煙ツインは1部屋だけ空きになりますよ。"
  * *Arti (ID):* "Twin Non-Smoking jadi kosong 1 kamar kok!"
  * *Feedback (JA/ID):* "【レジ言葉】「空室がございます」を使いましょう。 | Gunakan "〜がございます"."

#### Turn 2 (`step-open-2`)
* **Guest (JA):** "宿泊登録には身分証を見せるだけでよろしいですか？"
  * *Arti (ID):* "Untuk pendaftaran menginap, apakah saya hanya perlu menunjukkan kartu identitas?"
* **A (`hk6b-keigo` | CORRECT):** "ご登録のためパスポートを拝見できますでしょうか。"
  * *Arti (ID):* "Bolehkah saya memeriksa paspor Anda untuk pendaftaran?"
* **B (`hk6b-time-baito` | DISTRACTOR):** "パスポートをこちらにいただいてもよろしかったでしょうか。"
  * *Arti (ID):* "Boleh saya minta paspornya ke sini tadi?"
  * *Feedback (JA/ID):* "【時制ミス】「拝見できますでしょうか」を使いましょう。 | Hindari bentuk lampau."
* **C (`hk6b-direction` | DISTRACTOR):** "ただいま私のパスポートをご覧になられます。"
  * *Arti (ID):* "Sekarang Anda melihat paspor milik saya."
  * *Feedback (JA/ID):* "【方向・言葉遣いミス】お客様のパスポートを「拝見できますでしょうか」とお願いしましょう。 | Subjek/objek terbalik."

#### Turn 3 (`step-calc`)
* **Guest (JA):** "今夜1泊の部屋代とデポジットを合わせておいくらになりますか？"
  * *Arti (ID):* "Total harga kamar 1 malam ini ditambah deposit menjadi berapa ya?"
* **A (`hk6c-keigo` | CORRECT):** "室料60,000円と保証金20,000円で合計80,000円でございます。"
  * *Arti (ID):* "Kamar ¥60,000 ditambah deposit ¥20,000 sehingga totalnya ¥80,000."
* **B (`hk6c-math` | DISTRACTOR):** "1泊60,000円と保証金20,000円で合計70,000円でございます。"
  * *Arti (ID):* "1 malam ¥60,000 dan deposit ¥20,000, jadi totalnya ¥70,000."
  * *Feedback (JA/ID):* "【料金計算ミス】60,000円 ＋ 20,000円 ＝ 80,000円です。 | Periksa kembali penjumlahan."
* **C (`hk6c-baito` | DISTRACTOR):** "保証金込みで80,000円になりますがいいですか。"
  * *Arti (ID):* "Termasuk depositnya jadi ¥80,000, oke?"
  * *Feedback (JA/ID):* "【口調】明瞭な敬語で「80,000円でございます」とお伝えしましょう。 | Gunakan "〜でございます"."

#### Turn 4 (`step-calc-2`)
* **Guest (JA):** "カードで支払えますか？デポジットはチェックアウト時に返金されますか？"
  * *Arti (ID):* "Bisakah saya bayar dengan kartu, dan apakah deposit kembali saat check-out?"
* **A (`hk6c2-keigo` | CORRECT):** "カードで承り、保証金はチェックアウト時に精算・返金いたします。"
  * *Arti (ID):* "Kami terima kartu; deposit diselesaikan atau dikembalikan saat check-out."
* **B (`hk6c2-wrong-proc` | DISTRACTOR):** "保証金20,000円は深夜料金のため返金不可でございます。"
  * *Arti (ID):* "Deposit ¥20,000 adalah biaya larut malam sehingga tidak bisa dikembalikan."
  * *Feedback (JA/ID):* "【デポジットSOP違反】深夜到着でも保証金は条件に従い返金されます。 | Jangan menyebut deposit hangus."
* **C (`hk6c2-baito` | DISTRACTOR):** "カードで切りますね、デポジットも後で返ります。"
  * *Arti (ID):* "Saya gesek kartunya ya, deposit juga nanti balik kok!"
  * *Feedback (JA/ID):* "【口調】「切りますね」は軽すぎます。 | Gunakan bahasa yang lebih profesional."

#### Turn 5 (`step-2`)
* **Guest (JA):** "こちらパスポートとカードです。急なチェックインですがよろしくお願いします。"
  * *Arti (ID):* "Ini paspor dan kartu saya. Maaf mendadak, mohon proses check-in-nya ya."

#### Turn 6 (`step-3`)
* **Guest (JA):** "（深夜の鍵渡しと翌朝の温泉時間案内を待っている…）"
  * *Arti (ID):* "Menunggu staf menyerahkan kartu kunci, struk, dan info jam onsen besok pagi..."
* **A (`hk6e-keigo` | CORRECT):** "パスポートをお返しし、領収書と鍵をお渡しいたします。温泉は明朝6時〜10時でございます。"
  * *Arti (ID):* "Berikut saya kembalikan paspor, serta serahkan struk dan kunci Anda. Onsen buka besok pagi pukul 06:00–10:00."
* **B (`hk6e-baito` | DISTRACTOR):** "鍵はお渡しになります。朝温泉は6時からです。"
  * *Arti (ID):* "Kuncinya diserahkan ya. Onsen pagi mulai jam 6."
  * *Feedback (JA/ID):* "【表現の精度】「ルームキーをお渡しいたします」を使いましょう。 | Hindari "お渡しになります"."
* **C (`hk6e-direction` | DISTRACTOR):** "鍵をお預かりいたしました。明朝6時から温泉でございます。"
  * *Arti (ID):* "Saya terima kunci kamar. Besok pagi onsen buka jam 6."
  * *Feedback (JA/ID):* "【方向ミス】鍵の引き渡しは「お渡しいたします」を使います。 | Arah penyerahan terbalik."

#### Turn 7 (`step-close-2`)
* **Guest (JA):** "温泉のタオル規則と明朝の朝食・チェックアウト時刻も教えていただけますか？"
  * *Arti (ID):* "Bisakah beri tahu aturan handuk onsen, jam sarapan besok pagi, dan waktu check-out?"
* **A (`hk6e2-keigo` | CORRECT):** "お部屋のタオルをご持参くださいませ。ご朝食は1階で7時から、チェックアウトは11時でございます。"
  * *Arti (ID):* "Mohon bawa handuk dari kamar Anda. Sarapan di 1F mulai pukul 07:00, dan check-out pukul 11:00."
* **B (`hk6e2-baito` | DISTRACTOR):** "タオルは部屋から、ご飯7時、チェックアウト11時になります。"
  * *Arti (ID):* "Handuk dari kamar, makan jam 7, check-out jadi jam 11:00!"
  * *Feedback (JA/ID):* "【口調】「ご飯」は避け「ご朝食は7時、チェックアウトは11時でございます」を使いましょう。 | Gunakan istilah hotel yang tepat."
* **C (`hk6e2-sonkeigo` | DISTRACTOR):** "私がお部屋でゆっくりお休みいたしますので、おやすみなさい。"
  * *Arti (ID):* "Saya sendiri akan beristirahat dengan nyaman di kamar Anda malam ini."
  * *Feedback (JA/ID):* "【主語ミス】「どうぞごゆっくりお休みくださいませ」を使いましょう。 | Sesuaikan subjek tindakan."

## Shift 11

### Template: `scn-hakuba-checkout-extras`

#### Turn 1 (`step-1`)
* **Guest (JA):** "おはようございます。403号室の{guest_name}です、チェックアウトをお願いします。"
  * *Arti (ID):* "Selamat pagi. Saya {guest_name} dari kamar 403, saya ingin check-out sekarang."
* **A (`hk7-keigo` | CORRECT):** "おはようございます、{guest_name}様。鍵をお預かりし明細を確認いたします。"
  * *Arti (ID):* "Selamat pagi, {guest_name}様. Saya terima kartu kunci dan periksa tagihan Anda."
* **B (`hk7-wrong-proc` | DISTRACTOR):** "事前決済済みですので精算はございません。このままお帰りいただけます。"
  * *Arti (ID):* "Karena sudah pre-paid tidak ada pembayaran lagi—Anda boleh langsung pulang."
  * *Feedback (JA/ID):* "【会計SOP違反】レストランやスキーレンタル等のお部屋付け残高を確認しましょう。 | Wajib cek room charge sebelum melepas tamu."
* **C (`hk7-direction` | DISTRACTOR):** "ルームキーをご返却し、追加料金をお調べになられます。"
  * *Arti (ID):* "Saya mengembalikan kunci kepada Anda untuk memeriksa tagihan tambahan."
  * *Feedback (JA/ID):* "【方向ミス】鍵をお預かりし、追加料金を確認いたします。 | Arah subjek terbalik."

#### Turn 2 (`step-open-2`)
* **Guest (JA):** "お部屋代は事前決済済みですが、夕食とスキー以外の確認はありますか？"
  * *Arti (ID):* "Kamar saya sudah pre-paid, selain dinner dan ski ada yang perlu dicek?"
* **A (`hk7b-keigo` | CORRECT):** "ほかにミニバー等お部屋付けのご利用はございませんでしたでしょうか。"
  * *Arti (ID):* "Apakah ada pemakaian room charge lain seperti minibar selain itu?"
* **B (`hk7b-baito` | DISTRACTOR):** "ミニバー、飲んだりしてませんでしたよね？"
  * *Arti (ID):* "Minibar-nya tidak sempat diminum ya kan?"
  * *Feedback (JA/ID):* "【口調】「ご利用はございませんでしたでしょうか」を使いましょう。 | Gunakan pertanyaan yang lebih sopan."
* **C (`hk7b-sonkeigo` | DISTRACTOR):** "ミニバーは私がご利用ございませんでしたでしょうか。"
  * *Arti (ID):* "Apakah saya sendiri tidak memakai minibar?"
  * *Feedback (JA/ID):* "【主語ミス】「私が」を付けないようにしましょう。 | Hilangkan subjek yang salah."

#### Turn 3 (`step-calc`)
* **Guest (JA):** "レストランでの夕食とスキーレンタルを合わせて、追加のお会計はおいくらですか？"
  * *Arti (ID):* "Untuk makan malam restoran dan rental ski digabung, total biaya tambahannya berapa ya?"
* **A (`hk7c-keigo` | CORRECT):** "ご夕食12,000円とスキー8,500円で合計20,500円でございます。"
  * *Arti (ID):* "Makan malam ¥12,000 dan rental ski ¥8,500, totalnya ¥20,500."
* **B (`hk7c-math` | DISTRACTOR):** "ご夕食12,000円とスキー8,500円で合計19,500円でございます。"
  * *Arti (ID):* "Makan malam ¥12,000 dan rental ski ¥8,500, menjadi ¥19,500."
  * *Feedback (JA/ID):* "【合算計算ミス】12,000円 ＋ 8,500円 ＝ 20,500円です。 | Jumlahkan rincian dengan tepat."
* **C (`hk7c-baito` | DISTRACTOR):** "追加分は合計20,500円になりますがどうでしょうか。"
  * *Arti (ID):* "Tambahannya jadi ¥20,500, bagaimana?"
  * *Feedback (JA/ID):* "【レジ言葉】「20,500円でございます」を使いましょう。 | Gunakan "〜でございます"."

#### Turn 4 (`step-calc-2`)
* **Guest (JA):** "お支払いはチェックインの際に提示したクレジットカードでよろしいでしょうか？"
  * *Arti (ID):* "Apakah pembayaran bisa memakai kartu kredit yang didaftarkan saat check-in?"
* **A (`hk7c2-keigo` | CORRECT):** "はい、チェックイン時のクレジットカードで承りましょうか。"
  * *Arti (ID):* "Ya, apakah berkenan kami tagihkan ke kartu kredit yang terdaftar?"
* **B (`hk7c2-time-baito` | DISTRACTOR):** "いつものカードで切っちゃってよろしかったですか。"
  * *Arti (ID):* "Boleh saya langsung gesek kartu biasanya tadi?"
  * *Feedback (JA/ID):* "【口調・時制】「切っちゃって」「よろしかったですか」は不適切です。 | Gunakan kalimat yang formal."
* **C (`hk7c2-sonkeigo` | DISTRACTOR):** "クレジットカードで私がお支払いなさいます。"
  * *Arti (ID):* "Saya sendiri akan membayar memakai kartu kredit Anda."
  * *Feedback (JA/ID):* "【主語ミス】決済を受ける立場として「承ります」を使いましょう。 | Sesuaikan subjek."

#### Turn 5 (`step-2`)
* **Guest (JA):** "こちらのクレジットカードで20,500円の精算をお願いします。"
  * *Arti (ID):* "Mohon proses pembayaran ¥20,500 menggunakan kartu kredit ini."

#### Turn 6 (`step-3`)
* **Guest (JA):** "（領収書のお渡しとご滞在の感想・お見送りを待っている…）"
  * *Arti (ID):* "Menunggu staf menyerahkan struk, menanyakan kesan menginap, dan mengucapkan salam perpisahan..."
* **A (`hk7e-keigo` | CORRECT):** "領収書をお渡しいたします。ご滞在はいかがでございましたでしょうか。またのお越しを心よりお待ち申し上げております。"
  * *Arti (ID):* "Berikut saya serahkan struk Anda. Bagaimana kesan menginap Anda? Kami menantikan kedatangan Anda kembali."
* **B (`hk7e-baito` | DISTRACTOR):** "こちら領収書になります。またのご来店お待ちしております。"
  * *Arti (ID):* "Ini struknya. Kami tunggu kunjungan toko Anda lagi."
  * *Feedback (JA/ID):* "【接客用語ミス】「ご来店」は店舗向けです。ホテルでは「またのお越し」を使いましょう。 | Gunakan istilah khusus hotel."
* **C (`hk7e-direction` | DISTRACTOR):** "領収書をお預かりいたしました。ありがとうございました。"
  * *Arti (ID):* "Saya terima struk Anda. Terima kasih."
  * *Feedback (JA/ID):* "【方向ミス】領収書を渡す際は「お渡しいたします」を使い、ご滞在の感想も伺いましょう。 | Arah penyerahan terbalik."

### Template: `scn-hakuba-checkout-partial-refund`

#### Turn 1 (`step-1`)
* **Guest (JA):** "おはようございます、504号室の{guest_name}です。チェックインのときにデポジットを預けていますが、チェックアウトをお願いします。"
  * *Arti (ID):* "Selamat pagi, saya {guest_name} dari kamar 504. Saat check-in saya menitipkan deposit, sekarang saya ingin check-out."
* **A (`hk8-keigo` | CORRECT):** "おはようございます、{guest_name}様。鍵をお預かりしご精算いたします。"
  * *Arti (ID):* "Selamat pagi, {guest_name}様. Saya terima kartu kunci untuk menyelesaikan tagihan."
* **B (`hk8-wrong-proc` | DISTRACTOR):** "追加利用がありましたので、デポジット40,000円はすべて没収です。"
  * *Arti (ID):* "Karena ada pemakaian tambahan, seluruh deposit ¥40,000 hangus."
  * *Feedback (JA/ID):* "【デポジットSOP違反】実費利用分のみ差し引き、残額はご返金します。 | Deposit tidak hangus seluruhnya."
* **C (`hk8-baito` | DISTRACTOR):** "デポジット確認しますので鍵いいですか。"
  * *Arti (ID):* "Saya cek deposit-nya ya, boleh kuncinya?"
  * *Feedback (JA/ID):* "【口調】「鍵をお預かりいたします」を使いましょう。 | Gunakan kalimat yang sopan."

#### Turn 2 (`step-open-2`)
* **Guest (JA):** "追加利用がある場合、預けた40,000円のデポジットはどう処理されますか？"
  * *Arti (ID):* "Jika ada pemakaian tambahan, bagaimana deposit ¥40,000 saya diproses?"
* **A (`hk8b-keigo` | CORRECT):** "デポジット40,000円から実費を差し引き、残額をご返金いたします。"
  * *Arti (ID):* "Kami potong pemakaian aktual dari deposit ¥40,000 dan kembalikan sisanya."
* **B (`hk8b-baito` | DISTRACTOR):** "使った分だけ引いた残りをお返しになります。"
  * *Arti (ID):* "Kami kurangi yang dipakai lalu mengembalikan sisanya."
  * *Feedback (JA/ID):* "【表現の精度】「残額をご返金いたします」を使いましょう。 | Hindari "お返しになります"."
* **C (`hk8b-direction` | DISTRACTOR):** "実費を差し引き、残額をご精算いただきまして承ります。"
  * *Arti (ID):* "Setelah dikurangi biaya, sisa saldonya Anda lunasi kepada kami."
  * *Feedback (JA/ID):* "【方向ミス】残額はホテル側からお客様へご返金するものです。 | Arah pengembalian dana terbalik."

#### Turn 3 (`step-calc`)
* **Guest (JA):** "レストラン11,000円とスキー4,000円を引くと、いくらご返金になりますか？"
  * *Arti (ID):* "Setelah memotong restoran ¥11,000 dan ski ¥4,000 dari ¥40,000, berapa refund saya?"
* **A (`hk8c-keigo` | CORRECT):** "ご利用計15,000円を引きまして、残額25,000円をご返金いたします。"
  * *Arti (ID):* "Dipotong total ¥15,000 (¥11,000 + ¥4,000), sisa refund Anda adalah ¥25,000."
* **B (`hk8c-math` | DISTRACTOR):** "40,000円から15,000円を差し引きまして15,000円のご返金です。"
  * *Arti (ID):* "Dikurangi ¥15,000 dari ¥40,000 meninggalkan refund ¥15,000."
  * *Feedback (JA/ID):* "【返金額計算ミス】40,000円 − 15,000円 ＝ 25,000円です。 | Periksa kembali pengurangan refund."
* **C (`hk8c-time-baito` | DISTRACTOR):** "お返しは25,000円になりますがよろしかったでしょうか。"
  * *Arti (ID):* "Uang kembalinya jadi ¥25,000, oke tadi?"
  * *Feedback (JA/ID):* "【時制ミス】「25,000円をご返金いたします」を使いましょう。 | Hindari bentuk lampau."

#### Turn 4 (`step-calc-2`)
* **Guest (JA):** "25,000円の返金と精算の領収書も発行していただけますか？"
  * *Arti (ID):* "Bisakah terbitkan struk rincian bersamaan dengan refund ¥25,000?"
* **A (`hk8c2-keigo` | CORRECT):** "はい、ただいま25,000円と精算明細書をご準備いたします。"
  * *Arti (ID):* "Ya, kami akan segera menyiapkan refund ¥25,000 dan struk rincian Anda."
* **B (`hk8c2-wrong-proc` | DISTRACTOR):** "返金の領収書は発行しておりませんので口頭のみでございます。"
  * *Arti (ID):* "Kami tidak menerbitkan struk refund—hanya konfirmasi lisan."
  * *Feedback (JA/ID):* "【会計SOP違反】返金処理時は必ずPMSから精算明細書を発行します。 | Wajib mencetak struk refund."
* **C (`hk8c2-baito` | DISTRACTOR):** "レシートも出しますので少々待っててください。"
  * *Arti (ID):* "Saya cetak struknya juga, tunggu sebentar ya."
  * *Feedback (JA/ID):* "【口調】「少々お待ちくださいませ」を使いましょう。 | Gunakan kalimat yang formal."

#### Turn 5 (`step-2`)
* **Guest (JA):** "25,000円のご返金手続きと領収書をお願いします。"
  * *Arti (ID):* "Tolong proses pengembalian ¥25,000 beserta struk rinciannya ya."

#### Turn 6 (`step-3`)
* **Guest (JA):** "（ご返金25,000円と領収書のお渡し・お見送りを待っている…）"
  * *Arti (ID):* "Menunggu staf menyerahkan uang refund ¥25,000 beserta struk dan mengucapkan salam perpisahan..."
* **A (`hk8e-keigo` | CORRECT):** "ご返金の25,000円と精算明細書をお渡しいたします。ご滞在はいかがでございましたでしょうか。"
  * *Arti (ID):* "Berikut refund ¥25,000 dan struk rincian Anda. Bagaimana kesan menginap Anda?"
* **B (`hk8e-baito` | DISTRACTOR):** "25,000円のお返しになります。領収書もどうぞ。"
  * *Arti (ID):* "Ini ¥25,000 kembali! Struknya juga silakan!"
  * *Feedback (JA/ID):* "【レジ言葉】「お渡しいたします」を使い、ご滞在の感想も伺いましょう。 | Hindari "〜になります"."
* **C (`hk8e-direction` | DISTRACTOR):** "25,000円を頂戴いたしました。お気をつけてお帰りくださいませ。"
  * *Arti (ID):* "Saya menerima ¥25,000 dari Anda. Hati-hati di jalan."
  * *Feedback (JA/ID):* "【方向ミス】返金を渡す場面で「頂戴いたしました」は逆になります。 | Arah transaksi terbalik."

## Shift 12

### Template: `scn-hakuba-checkout-full-refund`

#### Turn 1 (`step-1`)
* **Guest (JA):** "おはようございます。603号室です、チェックアウトをお願いします。館内では特に追加利用していません。"
  * *Arti (ID):* "Selamat pagi. Saya dari kamar 603 ingin check-out. Selama menginap saya tidak memakai layanan tambahan berbayar apa pun."
* **A (`hk9-keigo` | CORRECT):** "おはようございます。ルームキーをお預かりいたします。"
  * *Arti (ID):* "Selamat pagi. Saya terima kartu kunci kamar Anda."
* **B (`hk9-baito` | DISTRACTOR):** "鍵、お預かりしますね。"
  * *Arti (ID):* "Saya ambil kuncinya ya."
  * *Feedback (JA/ID):* "【口調】「ルームキーをお預かりいたします」を使いましょう。 | Gunakan kalimat yang lebih formal."
* **C (`hk9-direction` | DISTRACTOR):** "私が鍵をご返却いたします。"
  * *Arti (ID):* "Saya yang mengembalikan kartu kunci kepada Anda."
  * *Feedback (JA/ID):* "【方向ミス】チェックアウト時はスタッフが鍵を「お預かりいたします」。 | Arah penyerahan terbalik."

#### Turn 2 (`step-open-2`)
* **Guest (JA):** "はい、こちら鍵です。ところで預けたデポジットはどうなりますか？"
  * *Arti (ID):* "Ya, ini kuncinya. Lalu bagaimana dengan deposit yang saya titipkan?"
* **A (`hk9o2-keigo` | CORRECT):** "ミニバー等のご利用はございませんでしたか。すぐ確認いたします。"
  * *Arti (ID):* "Apakah tidak ada pemakaian minibar? Segera saya periksa di sistem."
* **B (`hk9o2-baito` | DISTRACTOR):** "追加がなければ確認しなくても大丈夫です。"
  * *Arti (ID):* "Kalau tambahannya tidak ada, tidak usah dicek pun aman kok."
  * *Feedback (JA/ID):* "【確認漏れSOP違反】必ずPMSで追加利用がないか確認しましょう。 | Tetap periksa folio di PMS."
* **C (`hk9o2-sonkeigo` | DISTRACTOR):** "ミニバーはお使いいたしませんでしたか？"
  * *Arti (ID):* "Apakah Anda tidak memakai minibar?"
  * *Feedback (JA/ID):* "【敬語の混同】「ご利用はございませんでしたか」を使いましょう。 | Jangan memakai Kenjougo untuk tamu."

#### Turn 3 (`step-calc`)
* **Guest (JA):** "追加料金がゼロの場合、2泊分預けたデポジットはいくら戻ってきますか？"
  * *Arti (ID):* "Jika biaya tambahannya nol, berapa total deposit 2 malam yang akan kembali kepada saya?"
* **A (`hk9c-keigo` | CORRECT):** "追加は0円ですので、40,000円を全額ご返金いたします。"
  * *Arti (ID):* "Karena tambahan ¥0, kami kembalikan penuh ¥40,000."
* **B (`hk9c-math` | DISTRACTOR):** "基本手数料を引いて20,000円のご返金でございます。"
  * *Arti (ID):* "Dipotong biaya admin, jadi refund-nya ¥20,000."
  * *Feedback (JA/ID):* "【デポジットSOP違反】追加利用が0円なら40,000円を全額ご返金します。 | Tidak ada potongan biaya admin."
* **C (`hk9c-time-baito` | DISTRACTOR):** "全額40,000円のお返しになりますがよろしかったですか。"
  * *Arti (ID):* "Penuhnya jadi pengembalian ¥40,000, oke tadi?"
  * *Feedback (JA/ID):* "【時制ミス】「全額ご返金いたします」を使いましょう。 | Hindari bentuk lampau."

#### Turn 4 (`step-calc-2`)
* **Guest (JA):** "全額40,000円ですね！すぐ返金して領収書もいただけますか？"
  * *Arti (ID):* "Penuh ¥40,000 ya! Bisa diproses sekarang dan cetak struknya?"
* **A (`hk9c2-keigo` | CORRECT):** "はい、ただいま全額返金の上、明細領収書を発行いたします。"
  * *Arti (ID):* "Baik, saya proses refund penuh dan terbitkan struk rincian sekarang."
* **B (`hk9c2-wrong` | DISTRACTOR):** "全額返金の場合、ホテル規定で領収書は発行しておりません。"
  * *Arti (ID):* "Sesuai aturan hotel, untuk refund penuh kami tidak menerbitkan struk."
  * *Feedback (JA/ID):* "【領収書SOP違反】すべての返金処理では必ず返金領収書を発行します。 | Wajib menerbitkan struk refund."
* **C (`hk9c2-baito` | DISTRACTOR):** "返金は少し時間かかりますが待ってもらえますか。"
  * *Arti (ID):* "Refund-nya agak lama sedikit, bisa tunggu dulu ya?"
  * *Feedback (JA/ID):* "【口調・対応】お待たせせず速やかに処理を進めましょう。 | Segera proses refund dengan bahasa sopan."

#### Turn 5 (`step-2`)
* **Guest (JA):** "では、40,000円の返金手続きと領収書をお願いします。"
  * *Arti (ID):* "Kalau begitu mohon proses refund penuh ¥40,000 dan cetak struknya."

#### Turn 6 (`step-3`)
* **Guest (JA):** "（全額返金40,000円と明細書のお渡しを待っている…）"
  * *Arti (ID):* "Menunggu staf menyerahkan refund penuh ¥40,000, struk, dan ucapan perpisahan..."
* **A (`hk9e-keigo` | CORRECT):** "全額40,000円と領収書をお渡しいたします。お気をつけてお帰りくださいませ。"
  * *Arti (ID):* "Berikut saya serahkan refund penuh ¥40,000 dan struk Anda. Hati-hati dalam perjalanan pulang."
* **B (`hk9e-baito` | DISTRACTOR):** "40,000円のお返しになります。またのご来店お待ちしてます。"
  * *Arti (ID):* "Ini pengembalian ¥40,000. Kami tunggu kunjungan toko berikutnya."
  * *Feedback (JA/ID):* "【接客用語ミス】「ご来店」は店舗向けです。「またのお越し」を使いましょう。 | Gunakan istilah khusus hotel."
* **C (`hk9e-direction` | DISTRACTOR):** "40,000円をお預かりいたしまして、またのお越しをお待ちなさいます。"
  * *Arti (ID):* "Saya menerima ¥40,000 dan menunggu Anda lagi."
  * *Feedback (JA/ID):* "【方向・敬語ミス】「ご返金いたします」「お待ち申し上げております」を使いましょう。 | Arah transaksi dan subjek terbalik."

### Template: `scn-hakuba-luggage-transport`

#### Turn 1 (`step-1`)
* **Guest (JA):** "すみません、夕方の電車まで白馬村を散歩したいのですが、荷物を預けて白馬駅行きのシャトルバス乗り場を教えていただけますか？"
  * *Arti (ID):* "Permisi, saya ingin jalan-jalan di Desa Hakuba sebelum kereta sore. Bisakah saya menitipkan koper dan menanyakan lokasi halte bus shuttle ke Stasiun Hakuba?"
* **A (`hk10-keigo` | CORRECT):** "かしこまりました。お荷物はフロントにて無料でお預かりいたします。"
  * *Arti (ID):* "Baik, koper Anda kami simpan gratis di meja front desk."
* **B (`hk10-wrong-proc` | DISTRACTOR):** "チェックアウト後は預かれませんので駅のロッカーへどうぞ。"
  * *Arti (ID):* "Setelah check-out kami tidak menerima penitipan, silakan pakai loker stasiun."
  * *Feedback (JA/ID):* "【おもてなしSOP違反】チェックアウト当日のお荷物預かりは無料で承っております。 | Sediakan layanan penitipan bagasi gratis."
* **C (`hk10-sonkeigo` | DISTRACTOR):** "お荷物をお預かりになられまして、私がご案内なさいます。"
  * *Arti (ID):* "Anda menitipkan kepada saya dan saya sendiri memandu Anda."
  * *Feedback (JA/ID):* "【敬語の混同】スタッフの動作には「お預かりいたします」「ご案内いたします」を使います。 | Gunakan Kenjougo untuk tindakan staf."

#### Turn 2 (`step-open-2`)
* **Guest (JA):** "無料で助かります！白馬駅行きシャトルバスの乗り場はどこですか？"
  * *Arti (ID):* "Gratis sangat membantu! Di mana halte bus shuttle ke Stasiun Hakuba?"
* **A (`hk10o2-keigo` | CORRECT):** "正面玄関右手から30分毎に出ております。身分証を拝見できますでしょうか。"
  * *Arti (ID):* "Di sebelah kanan pintu utama tiap 30 menit. Boleh lihat identitas Anda?"
* **B (`hk10o2-wrong` | DISTRACTOR):** "バスは裏口から1時間おきです。荷物の登録は不要ですよ。"
  * *Arti (ID):* "Bus berangkat tiap 1 jam dari pintu belakang; bagasi tak perlu dicatat."
  * *Feedback (JA/ID):* "【案内・SOP違反】正面玄関右手から30分毎、荷物預かりには本人確認とPMS登録が必要です。 | Berikan info jadwal yang benar dan catat bagasi."
* **C (`hk10o2-baito` | DISTRACTOR):** "玄関出てすぐです。パスポート見せてもらえますか。"
  * *Arti (ID):* "Keluar pintu langsung ya. Boleh lihat paspornya?"
  * *Feedback (JA/ID):* "【案内不足】「正面玄関右手・30分毎」と正確に案内しましょう。 | Cantumkan arah dan jadwal bus."

#### Turn 3 (`step-2`)
* **Guest (JA):** "パスポートです。15時ごろ引き取りに参りますのでよろしくお願いします。"
  * *Arti (ID):* "Ini paspornya. Saya akan kembali mengambil sekitar pukul 15:00, mohon bantuannya."

#### Turn 4 (`step-3`)
* **Guest (JA):** "（パスポートと荷物引換券のお渡しを待っている…）"
  * *Arti (ID):* "Menunggu staf mengembalikan paspor dan menyerahkan tiket penitipan bagasi..."
* **A (`hk10e-keigo` | CORRECT):** "パスポートをお返しし、荷物預かり引換券をお渡しいたします。"
  * *Arti (ID):* "Berikut saya kembalikan paspor dan serahkan tiket penitipan bagasi Anda."
* **B (`hk10e-baito` | DISTRACTOR):** "パスポートと引換券になります。なくさないでくださいね。"
  * *Arti (ID):* "Ini paspor dan tiketnya. Jangan sampai hilang ya."
  * *Feedback (JA/ID):* "【表現の精度】「お渡しいたします」を使いましょう。 | Hindari "〜になります"."
* **C (`hk10e-direction` | DISTRACTOR):** "引換券をお預かりいたしましたので、私が大切に持ち帰ります。"
  * *Arti (ID):* "Saya terima tiketnya dari Anda dan akan saya bawa pulang sendiri."
  * *Feedback (JA/ID):* "【方向ミス】引換券はお客様にお渡しするものです。 | Serahkan tiket klaim kepada tamu."

#### Turn 5 (`step-close-2`)
* **Guest (JA):** "15時に戻る際、受取りに必要なものはありますか？"
  * *Arti (ID):* "Saat kembali pukul 15:00, apa yang perlu saya tunjukkan untuk mengambil koper?"
* **A (`hk10e2-keigo` | CORRECT):** "お戻りの際はこの引換券をご提示くださいませ。白馬散策をお楽しみくださいませ。"
  * *Arti (ID):* "Saat kembali silakan tunjukkan tiket ini. Selamat menikmati jalan-jalan di Hakuba!"
* **B (`hk10e2-baito` | DISTRACTOR):** "顔を覚えてるので手ぶらで大丈夫ですよ！気をつけて！"
  * *Arti (ID):* "Saya hafal wajah Anda kok, jadi datang tanpa tiket pun aman! Hati-hati!"
  * *Feedback (JA/ID):* "【SOP違反】必ず引換券のご提示をお願いしましょう。 | Jangan mengandalkan hafalan wajah."
* **C (`hk10e2-sonkeigo` | DISTRACTOR):** "15時に私がお戻りいたしますので、お待ちくださいませ。"
  * *Arti (ID):* "Pukul 15:00 saya sendiri akan kembali ke sini, jadi harap tunggu saya."
  * *Feedback (JA/ID):* "【主語ミス】戻られるのはお客様ですので「お戻りの際は」を使います。 | Sesuaikan subjek."

### Template: `scn-hakuba-onsen-facility`

#### Turn 1 (`step-1`)
* **Guest (JA):** "すみません、401号室の{guest_name}です。これから2階の温泉に入りたいのですがタオルは脱衣所にありますか？あと、1階のスキーロッカーがカードキーで開かなくて困っています。"
  * *Arti (ID):* "Permisi, saya {guest_name} dari kamar 401. Saya ingin ke onsen di lantai 2, apakah handuk tersedia di ruang ganti? Lalu loker ski saya di 1F tidak mau terbuka dengan kartu kunci."
* **A (`hk11-keigo` | CORRECT):** "ご不便をお詫び申し上げます。2階温泉はお部屋のタオルをご持参くださいませ。"
  * *Arti (ID):* "Mohon maaf atas kendala ini. Mohon bawa handuk dari kamar Anda ke Onsen 2F."
* **B (`hk11-wrong-proc` | DISTRACTOR):** "タオルは温泉にございます。ロッカーは明日までお待ちください。"
  * *Arti (ID):* "Handuk ada banyak di onsen. Untuk loker, tunggu sampai besok saja."
  * *Feedback (JA/ID):* "【施設案内・SOP違反】温泉はお部屋のタオルをご持参いただき、鍵の不具合は直ちに対応します。 | Berikan aturan handuk yang benar dan segera tangani kunci."
* **C (`hk11-time-baito` | DISTRACTOR):** "タオルは部屋から持っていくことになりますがよろしかったですか。"
  * *Arti (ID):* "Handuknya jadi dibawa dari kamar, oke tadi?"
  * *Feedback (JA/ID):* "【謝罪不足・時制】鍵の不具合へのお詫びを添え、丁寧に案内しましょう。 | Minta maaf atas kendala loker terlebih dahulu."

#### Turn 2 (`step-open-2`)
* **Guest (JA):** "なるほど、部屋から持っていきます。1階ロッカーが開かない件はどうなりますか？"
  * *Arti (ID):* "Oh begitu, saya bawa dari kamar. Lalu bagaimana dengan loker ski 1F saya yang tidak terbuka?"
* **A (`hk11o2-keigo` | CORRECT):** "すぐキーを再発行いたしますので、ご本人確認に身分証を拝見できますでしょうか。"
  * *Arti (ID):* "Kami terbitkan ulang kuncinya sekarang—bolehkah saya memeriksa identitas Anda?"
* **B (`hk11o2-wrong` | DISTRACTOR):** "本人確認は不要です。予備のマスターキーをお貸ししますね。"
  * *Arti (ID):* "Tidak perlu cek ID. Saya pinjamkan saja kunci master cadangan staf."
  * *Feedback (JA/ID):* "【セキュリティ違反】マスターキーの貸し出しや本人確認省略は厳禁です。 | Dilarang meminjamkan master key."
* **C (`hk11o2-baito` | DISTRACTOR):** "免許証を出してもらえれば直ると思います。"
  * *Arti (ID):* "Keluarkan saja SIM-nya, nanti paling juga bener sendiri."
  * *Feedback (JA/ID):* "【曖昧表現】再発行手続きを行う旨を明確に伝えましょう。 | Gunakan kalimat yang tegas dan sopan."

#### Turn 3 (`step-2`)
* **Guest (JA):** "こちらが免許証です。1階ロッカーも開くように再発行をお願いします。"
  * *Arti (ID):* "Ini SIM saya. Tolong terbitkan ulang kunci agar bisa membuka loker 1F juga ya."

#### Turn 4 (`step-3`)
* **Guest (JA):** "（新しい連動キーと免許証のお渡しを待っている…）"
  * *Arti (ID):* "Menunggu staf menyerahkan SIM dan kartu kunci baru yang sudah sinkron dengan Ski Locker 1F..."
* **A (`hk11e-keigo` | CORRECT):** "ロッカー連動の新しいキーと免許証をお返しいたします。なお、旧カードは無効となっております。"
  * *Arti (ID):* "Berikut saya kembalikan SIM dan kunci baru yang terhubung ke loker. Sebagai informasi, kartu lama sudah dinonaktifkan."
* **B (`hk11e-wrong` | DISTRACTOR):** "新しいキーです。旧カードも予備としてそのまま使えます。"
  * *Arti (ID):* "Ini kunci barunya. Kartu lama masih bisa dipakai sebagai cadangan kok."
  * *Feedback (JA/ID):* "【キーSOP違反】再発行を行うと旧カードは自動的に無効化されます。 | Jelaskan bahwa kartu lama sudah nonaktif."
* **C (`hk11e-baito` | DISTRACTOR):** "新しいキーになります。これで開くはずですよ。"
  * *Arti (ID):* "Ini kunci barunya. Harusnya pakai ini sudah kebuka ya."
  * *Feedback (JA/ID):* "【確認漏れ・口調】旧カード無効化の案内と丁寧な表現を添えましょう。 | Hindari nada ragu."

#### Turn 5 (`step-close-2`)
* **Guest (JA):** "これで安心です。ところで今夜の温泉は何時まで入れますか？"
  * *Arti (ID):* "Lega rasanya! Ngomong-ngomong, malam ini onsen buka sampai jam berapa ya?"
* **A (`hk11e2-keigo` | CORRECT):** "温泉は22時まで営業しております。どうぞごゆっくりお寛ぎくださいませ。"
  * *Arti (ID):* "Onsen buka sampai 22:00. Silakan menikmati waktu berendam dengan nyaman."
* **B (`hk11e2-baito` | DISTRACTOR):** "温泉は22時までになりますのでお気をつけて。"
  * *Arti (ID):* "Onsennya jadi sampai jam 22:00 ya, hati-hati."
  * *Feedback (JA/ID):* "【レジ言葉】「営業しております」と丁寧にお伝えしましょう。 | Hindari "〜になります"."
* **C (`hk11e2-sonkeigo` | DISTRACTOR):** "私が2階温泉でゆっくりお寛ぎいたしますので、お先にどうぞ。"
  * *Arti (ID):* "Saya sendiri akan bersantai di onsen 2F, silakan duluan."
  * *Feedback (JA/ID):* "【主語ミス】お客様には「お寛ぎくださいませ」を使います。 | Sesuaikan subjek tindakan."