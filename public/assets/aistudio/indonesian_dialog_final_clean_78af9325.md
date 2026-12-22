# ALPS HOTEL HAKUBA — Indonesian Dialogue Script Export (`id`)

## Shift 1

### Template: `scn-smooth-checkin`

#### Turn 1 (`step-1`)
- **Guest:** "Selamat malam. Saya {guest_name}, ingin check-in hari ini."
- **A (`c1-keigo` | CORRECT):** "Selamat malam, {guest_honorific} {guest_name}. Terima kasih telah menunggu."
- **B (`c1-baito` | DISTRACTOR):** "Halo {guest_name}! Udah punya booking di sini belum ya?"
  - *Feedback:* "[Terlalu Kasual] Menyapa tamu dengan "Halo" dan "Udah punya booking belum ya?" terdengar seperti obrolan santai, bukan standar resepsionis hotel."
- **C (`c1-sonkeigo-mix` | DISTRACTOR):** "Salam hormat, {guest_honorific} {guest_name}. Saya siap melayani diri saya sendiri."
  - *Feedback:* "[Kaku & Subjek Terbalik] Ungkapan berlebihan dan merujuk diri sendiri terdengar janggal. Gunakan bahasa hotel yang hangat dan jelas."

#### Turn 2 (`step-open-2`)
- **Guest:** "Apakah ada dokumen yang diperlukan untuk memeriksa reservasi saya?"
- **A (`c1b-keigo` | CORRECT):** "Baik, untuk verifikasi, bolehkah saya memeriksa kartu identitas Anda?"
- **B (`c1b-baito` | DISTRACTOR):** "Iya, bisa minta lihat KTP-nya bentar gak?"
  - *Feedback:* "[Terlalu Kasual] Mengatakan "bentar gak" terlalu santai saat meminta dokumen identitas resmi tamu."
- **C (`c1b-sonkeigo-mix` | DISTRACTOR):** "Baik, saya akan periksa identitas milik saya sendiri dulu."
  - *Feedback:* "[Subjek Terbalik] Staf memeriksa kartu identitas milik tamu ("Bolehkah saya memeriksa kartu identitas Anda?"), bukan milik staf sendiri."

#### Turn 3 (`step-calc`)
- **Guest:** "Saya memesan kamar Single Non-Smoking untuk satu malam. Berapa total tagihan saya?"
- **A (`c2-calc-keigo` | CORRECT):** "Baik, Anda memesan kamar Single Non-Smoking satu malam; totalnya ¥9,800."
- **B (`c2-calc-math` | DISTRACTOR):** "Kamar Single Non-Smoking untuk satu malam totalnya ¥14,800."
  - *Feedback:* "[Kesalahan Hitung Tarif] Tarif kamar Single ¥9,800/malam, sedangkan ¥14,800 adalah tarif kamar Double. Selalu periksa kembali tipe kamar di PMS."
- **C (`c2-calc-baito` | DISTRACTOR):** "Jadi yang kamar Single-nya kena ¥9,800 ya, oke?"
  - *Feedback:* "[Terlalu Kasual] Kata "kena" dan "ya, oke?" kurang profesional saat menyampaikan tarif resmi hotel."

#### Turn 4 (`step-calc-2`)
- **Guest:** "Bisakah saya melakukan pembayarannya sekarang?"
- **A (`c2b-keigo` | CORRECT):** "Tentu. Metode pembayaran apa yang ingin Anda gunakan?"
- **B (`c2b-baito` | DISTRACTOR):** "Bayarnya pakai kartu aja nih, gak masalah kan?"
  - *Feedback:* "[Terlalu Kasual] Tanyakan preferensi metode pembayaran tamu dengan sopan, jangan berasumsi dengan "pakai kartu aja nih"."
- **C (`c2b-sop` | DISTRACTOR):** "Kami hanya menerima tunai. Silakan bayar ¥9,800 di muka."
  - *Feedback:* "[Pelanggaran SOP Kasir] Hotel menerima Kartu Kredit dan Tunai. Jangan pernah menolak pembayaran kartu kredit yang sah."

#### Turn 5 (`step-2`)
- **Guest:** "Dengan kartu kredit saja. Terima kasih sudah membantu check-in saya."

#### Turn 6 (`step-3`)
- **Guest:** "(Menunggu staf menyerahkan struk dan kunci kamar...)"
- **A (`c3-keigo` | CORRECT):** "Berikut struk dan kunci kamar Anda. Nomor kamar tertera di sampulnya."
- **B (`c3-sop-privacy` | DISTRACTOR):** "Ini kunci kamar 301. Silakan langsung ke kamar, pemeriksaan data bisa nanti."
  - *Feedback:* "[Pelanggaran SOP Privasi & Check-in] Dilarang menyebut nomor kamar dengan suara keras di lobi serta dilarang menyerahkan kunci sebelum verifikasi selesai."
- **C (`c3-sonkeigo-mix` | DISTRACTOR):** "Struk dan kunci kamar Anda saya simpan di sini dulu ya."
  - *Feedback:* "[Arah Kalimat Terbalik] Anda menyerahkan kunci dan struk kepada tamu ("Berikut struk dan kunci kamar Anda"), bukan menahannya."

#### Turn 7 (`step-close-2`)
- **Guest:** "Kalau boleh tahu liftnya di sebelah mana ya?"
- **A (`c3b-keigo` | CORRECT):** "Lift berada di sebelah kiri Anda. Selamat beristirahat dengan nyaman."
- **B (`c3b-baito` | DISTRACTOR):** "Lift-nya di sebelah situ tuh. Santai aja ya menginapnya!"
  - *Feedback:* "[Terlalu Kasual] Ungkapan "di sebelah situ tuh" dan "santai aja" kurang mencerminkan keramahan hotel profesional."
- **C (`c3b-sonkeigo-mix` | DISTRACTOR):** "Lift di kiri Anda. Silakan saya yang beristirahat."
  - *Feedback:* "[Arahan Janggal] Gunakan kalimat jelas "Lift berada di sebelah kiri Anda" untuk fasilitas hotel tetap."

### Template: `scn-anomaly-typo`

#### Turn 1 (`step-1`)
- **Guest:** "Permisi, saya {guest_name}. Saya memesan kamar Double Non-Smoking untuk dua malam."
- **A (`c1-keigo` | CORRECT):** "Selamat datang, {guest_honorific} {guest_name}. Izinkan saya memeriksa reservasi Anda."
- **B (`c1-baito` | DISTRACTOR):** "Hai {guest_name}! Udah booking atas nama itu kan?"
  - *Feedback:* "[Terlalu Kasual] Menyapa tamu dengan "Hai" dan "udah booking ... kan?" terlalu santai untuk resepsionis."
- **C (`c1-sonkeigo-mix` | DISTRACTOR):** "Izinkan saya mencocokkan nama yang Anda klaim tadi."
  - *Feedback:* "[Kaku & Tidak Alami] Kata seperti "klaim" terdengar canggung. Gunakan kalimat sambutan hotel yang hangat."

#### Turn 2 (`step-open-2`)
- **Guest:** "Apakah saya perlu menunjukkan dokumen identitas sekarang?"
- **A (`c1b-keigo` | CORRECT):** "Ya, silakan. Bolehkah saya memeriksa paspor Anda untuk verifikasi?"
- **B (`c1b-baito` | DISTRACTOR):** "Boleh pinjam paspornya sebentar buat dicek gak?"
  - *Feedback:* "[Terlalu Kasual] Ungkapan "pinjam ... sebentar ... gak?" kurang pantas saat menangani paspor resmi tamu."
- **C (`c1b-sonkeigo-mix` | DISTRACTOR):** "Saya akan mengecek paspor saya sendiri sekarang."
  - *Feedback:* "[Subjek Terbalik] Minta untuk melihat paspor tamu ("Bolehkah saya memeriksa paspor Anda?")."

#### Turn 3 (`step-2`)
- **Guest:** "Saya sudah membayar online lewat situs booking. Apakah semua sudah beres?"

#### Turn 4 (`step-3`)
- **Guest:** "(Menunggu penjelasan perbaikan data reservasi...)"
- **A (`c3-keigo` | CORRECT):** "Kami sudah memperbaiki ejaan nama dan membatalkan reservasi duplikat Anda."
- **B (`c3-baito` | DISTRACTOR):** "Maaf nunggu! Yang dobel tadi udah langsung dihapus kok."
  - *Feedback:* "[Kalimat Tidak Profesional] Menjelaskan duplikat dengan "udah langsung dihapus kok" kurang meyakinkan dan tanpa permintaan maaf resmi."
- **C (`c3-sop-error` | DISTRACTOR):** "Itu kesalahan situs booking. Silakan hubungi pihak mereka langsung."
  - *Feedback:* "[Pelanggaran SOP Pelayanan] Menyalahkan situs OTA dan menolak membantu tamu di resepsionis melanggar standar layanan hotel."

#### Turn 5 (`step-close-2`)
- **Guest:** "Apakah ada kemungkinan kartu saya tertagih dua kali?"
- **A (`c3b-keigo` | CORRECT):** "Anda tidak akan dikenakan tagihan ganda. Berikut paspor dan kunci Anda."
- **B (`c3b-baito` | DISTRACTOR):** "Tagihannya aman cuma satu kok. Nih paspor sama kuncinya."
  - *Feedback:* "[Kalimat Tidak Profesional] Ungkapan "aman cuma satu kok. Nih..." terdengar terlalu santai dan kurang meyakinkan."
- **C (`c3b-sonkeigo-mix` | DISTRACTOR):** "Tidak ada tagihan ganda. Paspor Anda saya tahan dulu di sini."
  - *Feedback:* "[Arah Kalimat Terbalik] Anda mengembalikan paspor kepada tamu ("Berikut paspor dan kunci kamar Anda"), bukan menahannya."

## Shift 2

### Template: `scn-walkin-highfloor`

#### Turn 1 (`step-1`)
- **Guest:** "Permisi, saya belum punya reservasi, apakah ada kamar Single Non-Smoking lantai tinggi untuk dua malam?"
- **A (`c1-keigo` | CORRECT):** "Baik, saya akan segera periksa ketersediaan kamar terlebih dahulu."
- **B (`c1-baito` | DISTRACTOR):** "Iya, santai aja! Biar saya cariin kamar lantai tingginya ya."
  - *Feedback:* "[Terlalu Kasual] "Iya, santai aja!" kurang pantas saat menyambut tamu walk-in di meja resepsionis."
- **C (`c1-sop-error` | DISTRACTOR):** "Silakan bayar ¥19,600 di muka dulu; kamar dicek belakangan."
  - *Feedback:* "[Pelanggaran SOP Walk-In] Jangan menagih bayaran sebelum mengecek ketersediaan kamar di PMS, membuat data Walk-in, dan memverifikasi ID tamu."

#### Turn 2 (`step-open-2`)
- **Guest:** "Apakah saya perlu menunjukkan kartu identitas untuk pendaftaran?"
- **A (`c1b-keigo` | CORRECT):** "Untuk keperluan pendaftaran, bolehkah saya memeriksa kartu identitas Anda?"
- **B (`c1b-baito` | DISTRACTOR):** "Buat daftar, boleh lihat SIM-nya cepet bentar gak?"
  - *Feedback:* "[Terlalu Kasual] "Buat daftar" dan "cepet bentar gak" terlalu santai untuk proses check-in."
- **C (`c1b-sonkeigo-mix` | DISTRACTOR):** "Untuk mendaftar Anda, saya akan memeriksa SIM milik saya sendiri."
  - *Feedback:* "[Subjek Terbalik] Staf memverifikasi kartu identitas tamu ("Bolehkah saya memeriksa kartu identitas Anda?"), bukan milik sendiri."

#### Turn 3 (`step-calc`)
- **Guest:** "Apakah Kamar Single Non-Smoking lantai tinggi masih ada? Berapa total biaya dua malam?"
- **A (`c2-calc-keigo` | CORRECT):** "Single Non-Smoking lantai atas tersedia; total dua malam ¥19,600."
- **B (`c2-calc-math` | DISTRACTOR):** "Dengan tarif ¥9,800 per malam, dua malam totalnya ¥18,600."
  - *Feedback:* "[Kesalahan Hitung Tarif] 2 malam × ¥9,800 = ¥19,600, bukan ¥18,600. Selalu periksa ulang hitungan sebelum menyebut total."
- **C (`c2-calc-baito` | DISTRACTOR):** "Jadi kamar atasnya kena ¥19,600 buat dua malam, oke kan?"
  - *Feedback:* "[Terlalu Kasual] Menggunakan "kena" dan "oke kan?" terdengar tidak profesional saat menyebut tarif kamar."

#### Turn 4 (`step-calc-2`)
- **Guest:** "Bisakah saya check-in dengan harga tersebut?"
- **A (`c2b-keigo` | CORRECT):** "Tentu. Bagaimana Anda ingin menyelesaikan pembayarannya?"
- **B (`c2b-baito` | DISTRACTOR):** "Jadi bayarnya pakai cash aja ya hari ini?"
  - *Feedback:* "[Terlalu Kasual] Hindari menebak dengan "pakai cash aja ya"; tanyakan pilihan pembayaran tamu secara sopan."
- **C (`c2b-sop` | DISTRACTOR):** "Hotel kami hanya menerima pembayaran kartu kredit di resepsionis."
  - *Feedback:* "[Pelanggaran SOP Kasir] Hotel menerima Tunai dan Kartu. Jangan menolak pembayaran tunai yang sah."

#### Turn 5 (`step-2`)
- **Guest:** "Ini uangnya ¥20,000. Tolong proses pembayaran dan kembaliannya."

#### Turn 6 (`step-3`)
- **Guest:** "(Menunggu staf menyerahkan kembalian, struk, dan kunci kamar...)"
- **A (`c3-keigo` | CORRECT):** "Berikut kembalian ¥400, struk pembayaran, dan kartu kunci kamar Anda."
- **B (`c3-baito` | DISTRACTOR):** "Uangnya ¥20,000, kembali ¥400 ya! Nih barang-barangnya."
  - *Feedback:* "[Nada Kasir Terlalu Santai] Kalimat terburu-buru seperti "Nih barang-barangnya" kurang pantas untuk layanan resepsionis hotel."
- **C (`c3-sonkeigo-mix` | DISTRACTOR):** "Kembalian ¥400 dan struknya saya ambil kembali ya."
  - *Feedback:* "[Arah Kalimat Terbalik] Staf menyerahkan kembalian dan kunci kepada tamu ("Berikut kembalian ¥400..."), bukan menerimanya."

### Template: `scn-forgot-id`

#### Turn 1 (`step-1`)
- **Guest:** "Permisi, saya {guest_name}. Saya sudah punya reservasi, tapi ternyata kartu identitas saya tertinggal di rumah..."
- **A (`c1-keigo` | CORRECT):** "Terima kasih sudah datang, {guest_honorific} {guest_name}. Kami catat untuk verifikasi alternatif."
- **B (`c1-sonkeigo-mix` | DISTRACTOR):** "Maaf {guest_honorific} {guest_name}, saya verifikasi diri saya sendiri dulu."
  - *Feedback:* "[Subjek Terbalik] Membingungkan siapa yang sedang diverifikasi."
- **C (`c1-sop-error` | DISTRACTOR):** "Tamu domestik tidak perlu verifikasi—ini kunci kamar Anda langsung."
  - *Feedback:* "[Pelanggaran SOP Keamanan] Meski tamu domestik, jika identitas tertinggal WAJIB melaporkan NO_ID di PMS serta memverifikasi nomor telepon dan alamat rumah."

#### Turn 2 (`step-open-2`)
- **Guest:** "Lalu apa yang harus saya berikan untuk verifikasi alternatif?"
- **A (`c1b-keigo` | CORRECT):** "Bolehkah saya konfirmasi nomor telepon dan alamat rumah Anda?"
- **B (`c1b-sonkeigo-mix` | DISTRACTOR):** "Saya akan menulis nomor telepon saya sendiri."
  - *Feedback:* "[Subjek Terbalik] Mencampuradukkan nomor telepon tamu dengan staf. Minta detail kontak tamu dengan jelas."
- **C (`c1b-baito` | DISTRACTOR):** "Boleh sebutin nomor HP sama alamatnya cepet gak?"
  - *Feedback:* "[Terlalu Kasual] "Cepet gak" kurang menunjukkan ketenangan profesional saat verifikasi keamanan."

#### Turn 3 (`step-2`)
- **Guest:** "Kamarnya sudah pre-paid. Bisakah carikan kamar yang tenang?"

#### Turn 4 (`step-3`)
- **Guest:** "(Menunggu penyelesaian verifikasi dan penyiapan kamar tenang...)"
- **A (`c3-keigo` | CORRECT):** "Verifikasi selesai. Kami telah menyiapkan kamar yang tenang untuk Anda."
- **B (`c3-baito` | DISTRACTOR):** "Ceknya udah beres nih! Nih kamar tenangnya buat kamu."
  - *Feedback:* "[Terlalu Kasual] Ungkapan "udah beres nih" dan "buat kamu" tidak sesuai dengan etika formal hotel."
- **C (`c3-sonkeigo-mix` | DISTRACTOR):** "Saya akan masuk ke kamar saya sendiri, silakan beristirahat."
  - *Feedback:* "[Subjek Terbalik] Staf menyiapkan kamar untuk tamu ("Kami telah menyiapkan kamar tenang untuk Anda"), bukan masuk ke kamar staf."

#### Turn 5 (`step-close-2`)
- **Guest:** "Bolehkah saya minta kunci kamarnya sekarang?"
- **A (`c3b-keigo` | CORRECT):** "Berikut kunci kamar Anda. Silakan beristirahat dengan nyaman."
- **B (`c3b-baito` | DISTRACTOR):** "Nih kartu kuncinya! Santai aja malem ini ya, oke?"
  - *Feedback:* "[Terlalu Kasual] "Nih kartu kuncinya" dan "santai aja" kurang pantas untuk check-in hotel."
- **C (`c3b-sonkeigo-mix` | DISTRACTOR):** "Saya bawa kembali kunci kamar Anda. Selamat beristirahat."
  - *Feedback:* "[Arah Kalimat Terbalik] Anda menyerahkan kunci kepada tamu ("Berikut kunci kamar Anda"), bukan mengambilnya kembali."

## Shift 3

### Template: `scn-complaint-ac`

#### Turn 1 (`step-1`)
- **Guest:** "Permisi! Saya {guest_name} di Kamar 401. AC nya tidak menyala dan panas sekali! Bisa pindahkan saya ke kamar lain?"
- **A (`c1-keigo` | CORRECT):** "Kami mohon maaf sebesar-besarnya atas ketidaknyamanan ini, {guest_honorific} {guest_name}."
- **B (`c1-sonkeigo-mix` | DISTRACTOR):** "Mohon maaf. Saya siap menerima arahan untuk kamar saya sendiri."
  - *Feedback:* "[Kaku & Membingungkan] Kalimat berbelit membuat tidak jelas siapa yang menyiapkan kamar pengganti."
- **C (`c1-sop-skip-apology` | DISTRACTOR):** "Baiklah. Saya akan pindahkan Anda ke kamar Single Non-Smoking lain."
  - *Feedback:* "[Pelanggaran SOP Keluhan] Memproses pindah kamar tanpa meminta maaf terlebih dahulu membuat tamu yang kecewa merasa diabaikan."

#### Turn 2 (`step-open-2`)
- **Guest:** "Bisakah pindahkan saya ke kamar lain sekarang?"
- **A (`c1b-keigo` | CORRECT):** "Kami akan segera menyiapkan kamar pengganti dengan tipe yang sama."
- **B (`c1b-baito` | DISTRACTOR):** "Biar saya tukar ke kamar lain bentar ya, tunggu."
  - *Feedback:* "[Terlalu Kasual] Ungkapan "tukar bentar" dan "tunggu" terdengar meremehkan saat menangani keluhan."
- **C (`c1b-sop-error` | DISTRACTOR):** "Apakah Anda bersedia pindah ke kamar Single Smoking saja?"
  - *Feedback:* "[Pelanggaran SOP Preferensi] Jangan pernah memindahkan tamu Non-Smoking ke kamar Smoking ketika kamar Non-Smoking tersedia."

#### Turn 3 (`step-2`)
- **Guest:** "Tolong siapkan kamar baru dan perbaiki Kamar 401."

#### Turn 4 (`step-3`)
- **Guest:** "(Menunggu kunci kamar baru dan permintaan maaf penutup...)"
- **A (`c3-keigo` | CORRECT):** "Sekali lagi, mohon maaf atas ketidaknyamanannya. Berikut kunci baru Anda."
- **B (`c3-baito` | DISTRACTOR):** "Maaf ya soal tadi! Nih kartu kunci yang barunya."
  - *Feedback:* "[Terlalu Santai] "Maaf ya soal tadi! Nih..." melemahkan permintaan maaf resmi setelah gangguan fasilitas."
- **C (`c3-sonkeigo-mix` | DISTRACTOR):** "Maaf atas kejadian ini. Saya ambil kembali kunci barunya ya."
  - *Feedback:* "[Arah Kalimat Terbalik] Anda menyerahkan kunci baru kepada tamu ("Berikut kunci baru Anda"), bukan mengambilnya kembali."

#### Turn 5 (`step-close-2`)
- **Guest:** "Tolong pastikan AC di Kamar 401 diperbaiki dengan benar."
- **A (`c3b-keigo` | CORRECT):** "Tim teknisi segera memeriksa AC Kamar 401. Selamat beristirahat."
- **B (`c3b-baito` | DISTRACTOR):** "Nanti 401 dicek kok, yang ini AC-nya aman banget."
  - *Feedback:* "[Terlalu Santai] "Dicek kok" dan "aman banget" mengurangi keseriusan tindak lanjut perawatan fasilitas."
- **C (`c3b-sonkeigo-mix` | DISTRACTOR):** "Saya sendiri yang akan memeriksa diri saya di Kamar 401."
  - *Feedback:* "[Makna Keliru] Seolah staf yang diperiksa, bukan Kamar 401 yang dicek teknisi hotel."

### Template: `scn-checkout-extras`

#### Turn 1 (`step-1`)
- **Guest:** "Selamat pagi. Saya {guest_name} dari Kamar 404, ingin melakukan check-out."
- **A (`c1-keigo` | CORRECT):** "Selamat pagi, {guest_honorific} {guest_name}. Bagaimana pengalaman menginap Anda?"
- **B (`c1-baito` | DISTRACTOR):** "Pagi! Mau check-out ya? Menginapnya aman-aman aja kan?"
  - *Feedback:* "[Terlalu Kasual] Menyapa tamu check-out dengan "Pagi!" dan "aman-aman aja" kurang mencerminkan pelayanan hotel."
- **C (`c1-sop-prepaid` | DISTRACTOR):** "Karena kamar Anda sudah pre-paid, Anda bisa langsung berangkat."
  - *Feedback:* "[Pelanggaran SOP Kasir] Meskipun kamar pre-paid, tamu memiliki tagihan tambahan! Selalu cek tagihan di PMS sebelum check-out."

#### Turn 2 (`step-open-2`)
- **Guest:** "Apakah kunci kamarnya perlu saya kembalikan sekarang?"
- **A (`c1b-keigo` | CORRECT):** "Sambil mengecek tagihan tambahan, bolehkah saya menerima kunci kamar Anda?"
- **B (`c1b-baito` | DISTRACTOR):** "Sini kartu kuncinya saya ambil dulu bentar ya?"
  - *Feedback:* "[Terlalu Kasual] "Sini ... saya ambil dulu bentar" kurang sopan di meja resepsionis."
- **C (`c1b-sonkeigo-mix` | DISTRACTOR):** "Saya ambil kunci kamar milik saya sendiri."
  - *Feedback:* "[Subjek Terbalik] Staf menerima kunci kamar milik tamu ("Bolehkah saya menerima kunci kamar Anda?"), bukan milik sendiri."

#### Turn 3 (`step-calc`)
- **Guest:** "Jadi berapa rincian total biaya tambahan saya?"
- **A (`c2-calc-keigo` | CORRECT):** "Biaya sarapan ¥1,500 dan minibar ¥600, jadi totalnya ¥2,100."
- **B (`c2-calc-math` | DISTRACTOR):** "Sarapan ¥1,500 dan minibar ¥600, totalnya ¥2,500."
  - *Feedback:* "[Kesalahan Hitung Tagihan] ¥1,500 + ¥600 = ¥2,100, bukan ¥2,500! Selalu jumlahkan rincian dengan teliti sebelum menyebut total."
- **C (`c2-calc-baito` | DISTRACTOR):** "Jadi jatah sarapan sama minibar totalnya ¥2,100, oke?"
  - *Feedback:* "[Nada Kasir Kasual] Menggunakan "jatah" dan menutup dengan "oke?" terdengar tidak profesional."

#### Turn 4 (`step-calc-2`)
- **Guest:** "Apakah saya perlu membayar biaya kamar lagi?"
- **A (`c2b-keigo` | CORRECT):** "Kamar Anda sudah pre-paid. Metode apa untuk biaya tambahannya?"
- **B (`c2b-baito` | DISTRACTOR):** "Kamar udah beres. Tambahannya mau dibayar pakai apaan nih?"
  - *Feedback:* "[Terlalu Kasual] Ungkapan "udah beres" dan "pakai apaan nih" kurang profesional untuk resepsionis."
- **C (`c2b-sop` | DISTRACTOR):** "Ya, silakan lunasi tarif kamar lagi beserta biaya tambahannya."
  - *Feedback:* "[Pelanggaran SOP Kasir] Jangan menagih ulang kamar pre-paid; hanya tagih biaya tambahan ¥2,100."

#### Turn 5 (`step-2`)
- **Guest:** "Ini ¥5,000 tunai. Tolong berikan kembalian dan struknya."

#### Turn 6 (`step-3`)
- **Guest:** "(Menunggu uang kembalian dan struk check-out...)"
- **A (`c3-keigo` | CORRECT):** "Ini uang kembalian ¥2,900 dan struk Anda."
- **B (`c3-baito` | DISTRACTOR):** "Nih ¥2,900 kembaliannya sama kertas struknya!"
  - *Feedback:* "[Terlalu Kasual] Mengatakan "Nih ... sama kertas struknya!" terdengar tergesa-gesa saat check-out."
- **C (`c3-sonkeigo-mix` | DISTRACTOR):** "Saya terima kembalian ¥2,900 dan struk ini saya bawa kembali."
  - *Feedback:* "[Arah Kalimat Terbalik] Anda menyerahkan kembalian dan struk kepada tamu ("Ini uang kembalian ¥2,900 dan struk Anda")."

#### Turn 7 (`step-close-2`)
- **Guest:** "Check-out sudah selesai semua ya? Semoga hari Anda menyenangkan."
- **A (`c3b-keigo` | CORRECT):** "Hati-hati di perjalanan, kami menantikan kedatangan Anda kembali."
- **B (`c3b-baito` | DISTRACTOR):** "Makasih udah belanja di sini, sampai ketemu lagi ya!"
  - *Feedback:* "[Kesalahan Istilah Perhotelan] Mengucapkan "Makasih udah belanja" cocok untuk toko ritel, bukan hotel! Gunakan "Terima kasih telah menginap"."
- **C (`c3b-sonkeigo-mix` | DISTRACTOR):** "Kami minta Anda segera datang kembali ke sini."
  - *Feedback:* "[Pilihan Kata Keliru] "Minta Anda" terdengar menyuruh tamu. Gunakan "Kami menantikan kedatangan Anda kembali.""

### Template: `scn-noise-complaint`

#### Turn 1 (`step-1`)
- **Guest:** "Permisi! Saya {guest_name} di Kamar 302. Orang-orang di koridor berisik sekali, saya tidak bisa tidur! Bisakah saya pindah ke kamar lain yang tenang?"
- **A (`c1-keigo` | CORRECT):** "Kami mohon maaf atas gangguan malam ini, {guest_honorific} {guest_name}."
- **B (`c1-sonkeigo-mix` | DISTRACTOR):** "Mohon maaf karena Anda sudi mendengarkan tamu saya yang berisik."
  - *Feedback:* "[Pilihan Kata Janggal] Kalimat tidak alami. Akui gangguan kebisingan dengan permintaan maaf yang tulus."
- **C (`c1-sop-preference` | DISTRACTOR):** "Kami minta maaf. Saya pindahkan ke Single Non-Smoking yang tenang ya."
  - *Feedback:* "[Pelanggaran SOP Preferensi Tamu] Tamu memesan kamar Smoking, bukan Non-Smoking! Jangan ubah preferensi merokok tanpa persetujuan tamu."

#### Turn 2 (`step-open-2`)
- **Guest:** "Bisakah saya pindah ke kamar Smoking Single yang tenang sekarang?"
- **A (`c1b-keigo` | CORRECT):** "Baik, saya segera memeriksa dan menyiapkan kamar Smoking Single yang tenang."
- **B (`c1b-baito` | DISTRACTOR):** "Oke, saya geser ke sisi Smoking ya, tunggu bentar."
  - *Feedback:* "[Terlalu Kasual] "Geser" dan "tunggu bentar" terdengar kurang sigap saat menangani keluhan larut malam."
- **C (`c1b-sop-error` | DISTRACTOR):** "Maaf kami tidak bisa ganti kamar malam ini, mohon ditahan saja."
  - *Feedback:* "[Pelanggaran SOP Keluhan] Kamar Smoking Single tenang (Kamar 202) tersedia di PMS! Selalu cek Rak Kamar sebelum menolak."

#### Turn 3 (`step-2`)
- **Guest:** "Tolong periksa juga peredam dan kebisingan untuk Kamar 302."

#### Turn 4 (`step-3`)
- **Guest:** "(Menunggu kunci untuk kamar tenang yang baru...)"
- **A (`c3-keigo` | CORRECT):** "Mohon maaf merepotkan perpindahan kamar Anda. Berikut kunci kamar pengganti Anda."
- **B (`c3-baito` | DISTRACTOR):** "Makasih ya udah mau pindah! Nih kartu kunci barunya."
  - *Feedback:* "[Etika Terbalik] Staf seharusnya meminta maaf karena tamu harus repot pindah kamar, bukan berterima kasih."
- **C (`c3-sonkeigo-mix` | DISTRACTOR):** "Maaf atas gangguannya. Saya terima kembali kunci baru Anda."
  - *Feedback:* "[Arah Kalimat Terbalik] Anda menyerahkan kunci baru kepada tamu ("Berikut kunci kamar baru Anda")."

#### Turn 5 (`step-close-2`)
- **Guest:** "Semoga malam ini saya akhirnya bisa tidur dengan tenang."
- **A (`c3b-keigo` | CORRECT):** "Tim akan memeriksa Kamar 302. Selamat beristirahat dengan tenang malam ini."
- **B (`c3b-baito` | DISTRACTOR):** "Nanti 302 dicek! Semoga tidurnya pules banget malem ini!"
  - *Feedback:* "[Terlalu Kasual] Bahasa gaul seperti "pules banget" tidak cocok dengan pelayanan hotel profesional."
- **C (`c3b-sonkeigo-mix` | DISTRACTOR):** "Malam ini saya sendiri yang akan tertidur pulas menggantikan Anda."
  - *Feedback:* "[Subjek Terbalik] Doakan tamu beristirahat dengan nyaman ("Selamat beristirahat"), bukan staf yang tidur."

## Shift 4

### Template: `scn-lost-key`

#### Turn 1 (`step-1`)
- **Guest:** "Permisi, sepertinya saya kehilangan kunci kamar... Bisakah diterbitkan kunci pengganti?"
- **A (`lk-keigo` | CORRECT):** "Mohon maaf atas kendalanya. Boleh saya tahu nama Anda terlebih dahulu?"
- **B (`lk-baito` | DISTRACTOR):** "Kunci baru ya, sebutin nomor kamarnya aja boleh gak?"
  - *Feedback:* "[Terlalu Kasual] Menanyakan hanya nomor kamar dengan gaya santai kurang meyakinkan dan kurang profesional."
- **C (`lk-sonkeigo-mix` | DISTRACTOR):** "Maaf merepotkan. Saya yang akan memberitahu Anda nama saya sendiri."
  - *Feedback:* "[Subjek Terbalik] Staf menanyakan nama tamu ("Boleh saya tahu nama Anda?"), bukan menyebut nama sendiri."

#### Turn 2 (`step-open-2`)
- **Guest:** "Saya {guest_name} di Kamar 204. Bisakah langsung dibuatkan kunci baru?"
- **A (`lk1b-keigo` | CORRECT):** "Demi keamanan, bolehkah saya memeriksa kartu identitas Anda dulu?"
- **B (`lk1b-sop-nocheck` | DISTRACTOR):** "Tidak perlu cek identitas, langsung saya buatkan kunci baru sekarang."
  - *Feedback:* "[Pelanggaran SOP Keamanan Hotel] Menerbitkan ulang kunci kamar tanpa memverifikasi kartu identitas berisiko tinggi terhadap keamanan tamu!"
- **C (`lk1b-sonkeigo` | DISTRACTOR):** "Baiklah, saya periksa identitas milik saya sendiri dulu ya."
  - *Feedback:* "[Subjek Terbalik] Staf yang memeriksa kartu identitas tamu ("Izinkan saya memeriksa kartu identitas Anda")."

#### Turn 3 (`step-2`)
- **Guest:** "Saya di Kamar 204. Maaf merepotkan, mohon bantuannya."

#### Turn 4 (`step-3`)
- **Guest:** "(Menunggu pengembalian identitas dan penyerahan kartu kunci baru...)"
- **A (`lk3-keigo` | CORRECT):** "Terima kasih telah menunggu. Ini kartu identitas dan kunci baru Anda."
- **B (`lk3-baito` | DISTRACTOR):** "Nih kartu kunci yang barunya, silakan langsung dipakai aja!"
  - *Feedback:* "[Terlalu Kasual] "Nih kartu kunci yang barunya" terdengar kurang sopan di meja resepsionis."
- **C (`lk3-sonkeigo` | DISTRACTOR):** "Saya dengan senang hati menerima kunci baru dan ID dari Anda."
  - *Feedback:* "[Arah Kalimat Terbalik] Staf menyerahkan kunci baru dan identitas kepada tamu, bukan menerimanya."

#### Turn 5 (`step-close-2`)
- **Guest:** "Apa yang harus saya lakukan jika kunci lama nanti ketemu?"
- **A (`lk3b-keigo` | CORRECT):** "Kunci lama sudah dinonaktifkan. Jika ditemukan, mohon kembalikan ke resepsionis."
- **B (`lk3b-baito` | DISTRACTOR):** "Yang lama udah mati kok, balikin ke sini ya kalau ketemu?"
  - *Feedback:* "[Terlalu Kasual] Istilah "udah mati kok" dan "balikin" kurang tepat untuk instruksi keamanan kunci."
- **C (`lk3b-sop` | DISTRACTOR):** "Kunci lama masih aktif, jadi buang saja sendiri nanti."
  - *Feedback:* "[Pelanggaran SOP Keamanan] Selalu pastikan kunci lama dinonaktifkan dan minta tamu mengembalikannya jika ditemukan."

### Template: `scn-late-checkout`

#### Turn 1 (`step-1`)
- **Guest:** "Selamat pagi. Apakah memungkinkan memperpanjang check-out hari ini sampai pukul 14:00?"
- **A (`lc-keigo` | CORRECT):** "Selamat pagi. Kami cek ketersediaannya dulu; perpanjangan hingga 14:00 dapat diatur."
- **B (`lc-baito` | DISTRACTOR):** "Pagi! Nambah sampai jam 14:00 bisa kok, cocok gak?"
  - *Feedback:* "[Terlalu Kasual] "Pagi!" dan "cocok gak?" kurang memiliki nada formal perhotelan."
- **C (`lc-sonkeigo` | DISTRACTOR):** "Selamat pagi. Saya akan cek perpanjangan saya sendiri dulu."
  - *Feedback:* "[Subjek Terbalik] Staf memeriksa data reservasi ("Izinkan saya memeriksa detail kamar Anda"), bukan diperiksa."

#### Turn 2 (`step-open-2`)
- **Guest:** "Saya {guest_name} di Kamar 504. Apakah perlu menunjukkan kartu identitas?"
- **A (`lc1b-keigo` | CORRECT):** "Ya, untuk konfirmasi registrasi, bolehkah saya melihat kartu identitas Anda?"
- **B (`lc1b-sop` | DISTRACTOR):** "Tidak, nomor kamar saja cukup, verifikasi identitas tidak diperlukan."
  - *Feedback:* "[Pelanggaran SOP Verifikasi] Mengubah jadwal check-out kamar tetap memerlukan verifikasi identitas berfoto."
- **C (`lc1b-sonkeigo` | DISTRACTOR):** "Baik, saya akan tunjukkan SIM milik saya sendiri dulu ya."
  - *Feedback:* "[Arah Kalimat Terbalik] Minta tamu menunjukkan identitasnya ("Bolehkah saya melihat kartu identitas Anda?")."

#### Turn 3 (`step-calc`)
- **Guest:** "Jika saya perpanjang dua jam melewati jam check-out normal, berapa total biayanya?"
- **A (`lcc-keigo` | CORRECT):** "Dengan tarif ¥1,500 per jam, jadi perpanjangan dua jam totalnya ¥3,000."
- **B (`lcc-baito` | DISTRACTOR):** "Bagian nambah dua jamnya jadi kena ¥3,000 ya—aman?"
  - *Feedback:* "[Terlalu Kasual] "Bagian nambah" dan "aman?" terdengar kurang rapi saat mengonfirmasi biaya resmi."
- **C (`lcc-wrong-math` | DISTRACTOR):** "Karena tarifnya ¥1,500 per jam, sampai 14:00 totalnya hanya ¥1,500."
  - *Feedback:* "[Kesalahan Hitung Biaya] Pukul 12:00 hingga 14:00 adalah dua jam penuh (2 × ¥1,500 = ¥3,000), bukan ¥1,500!"

#### Turn 4 (`step-calc-2`)
- **Guest:** "¥3,000, baiklah. Apakah pembayarannya bisa diselesaikan sekarang di sini?"
- **A (`lcc2-keigo` | CORRECT):** "Tentu, pembayaran dapat dilakukan sekarang. Apakah Anda ingin menggunakan kartu?"
- **B (`lcc2-baito` | DISTRACTOR):** "Iya, gesek aja kartunya sekarang ya biar cepet?"
  - *Feedback:* "[Terlalu Kasual] Hindari ungkapan "gesek aja ... biar cepet" di meja kasir."
- **C (`lcc2-sonkeigo` | DISTRACTOR):** "Baik, saya yang akan membayar dengan kartu kredit Anda."
  - *Feedback:* "[Subjek Terbalik] Tamu yang melakukan pembayaran; tanyakan "Apakah Anda berkenan membayar dengan kartu kredit?""

#### Turn 5 (`step-2`)
- **Guest:** "Tolong proses pembayarannya dengan kartu kredit ini."

#### Turn 6 (`step-3`)
- **Guest:** "(Menunggu struk dan konfirmasi perpanjangan...)"
- **A (`lc3-keigo` | CORRECT):** "Berikut struk pembayarannya. Silakan menikmati waktu tambahan hingga pukul 14:00."
- **B (`lc3-baito` | DISTRACTOR):** "Nih struknya! Santai aja di kamar sampai jam 14:00 ya."
  - *Feedback:* "[Terlalu Kasual] "Nih struknya" dan "santai aja" terlalu informal untuk tamu hotel bisnis."
- **C (`lc3-sonkeigo` | DISTRACTOR):** "Perpanjangan jam 14:00 diterima, sekarang saya yang pamit istirahat."
  - *Feedback:* "[Subjek Terbalik] Ucapkan selamat menikmati sisa waktu kepada tamu, bukan staf yang pergi beristirahat."

## Shift 5

### Template: `scn-company-receipt`

#### Turn 1 (`step-1`)
- **Guest:** "Saya ingin check-out. Bisakah struk pembayarannya diterbitkan atas nama perusahaan saya?"
- **A (`cr-keigo` | CORRECT):** "Tentu. Kami dapat menerbitkan struk atas nama perusahaan."
- **B (`cr-baito` | DISTRACTOR):** "Boleh, struknya nanti ditulis nama PT-nya aja, beres kan?"
  - *Feedback:* "[Terlalu Kasual] "Ditulis nama PT-nya aja—beres kan?" membuat resepsionis terkesan kurang profesional."
- **C (`cr-sop-nosettle` | DISTRACTOR):** "Tentu. Saya langsung berikan struk kosong saja untuk Anda isi."
  - *Feedback:* "[Pelanggaran SOP Akuntansi] Jangan pernah menyerahkan struk kosong sebelum pembayaran selesai atau tanpa mengisi nama penerima secara resmi."

#### Turn 2 (`step-open-2`)
- **Guest:** "Apakah saya perlu menyebutkan nama perusahaannya sekarang?"
- **A (`cr1b-keigo` | CORRECT):** "Baik. Sambil mencatat nama perusahaannya, bolehkah saya memeriksa tagihannya?"
- **B (`cr1b-baito` | DISTRACTOR):** "Sebutin dong nama kantornya cepet biar saya tulis?"
  - *Feedback:* "[Terlalu Kasual] Hindari perintah kasual seperti "Sebutin dong" dan "cepet"."
- **C (`cr1b-sonkeigo` | DISTRACTOR):** "Baik, saya yang akan menyebutkan nama perusahaan saya sendiri."
  - *Feedback:* "[Subjek Terbalik] Tamu yang menyebutkan nama perusahaan; staf menanyakannya dengan sopan."

#### Turn 3 (`step-calc`)
- **Guest:** "Saya memakai sarapan dan minibar selama menginap—berapa totalnya?"
- **A (`crc-keigo` | CORRECT):** "Biaya sarapan ¥1,600 dan minibar ¥800, sehingga total tagihan Anda ¥2,400."
- **B (`crc-baito` | DISTRACTOR):** "Jajan tambahannya semua jadi ¥2,400—cocok ya?"
  - *Feedback:* "[Terlalu Kasual] "Jajan tambahannya" kurang tepat di meja kasir hotel; selalu rincikan item tagihan dengan jelas."
- **C (`crc-wrong-math` | DISTRACTOR):** "Saya proses ¥1,600 hanya untuk bagian sarapannya saja."
  - *Feedback:* "[Kesalahan Hitung Tagihan] Anda melewatkan biaya minibar ¥800! Total sebenarnya ¥1,600 + ¥800 = ¥2,400."

#### Turn 4 (`step-calc-2`)
- **Guest:** "Bisakah saya bayar kartu kredit dengan nama "PT Sakura Shoji" di struk?"
- **A (`crc2-keigo` | CORRECT):** "Tentu. Saya proses pembayaran kartu dan struk atas nama PT Sakura Shoji."
- **B (`crc2-baito` | DISTRACTOR):** "Sip, namanya saya pasang dan langsung saya gesek kartunya ya!"
  - *Feedback:* "[Terlalu Kasual] "Sip" dan "langsung saya gesek" terdengar seperti kasir toko biasa."
- **C (`crc2-sop` | DISTRACTOR):** "Struk perusahaan hanya berlaku untuk tunai—kartu kredit tidak bisa."
  - *Feedback:* "[Pelanggaran Prosedur Kasir] Pembayaran kartu kredit tetap berhak mendapat struk resmi atas nama perusahaan."

#### Turn 5 (`step-2`)
- **Guest:** "Atas nama PT Sakura Shoji, mohon proses dengan kartu kredit."

#### Turn 6 (`step-3`)
- **Guest:** "(Menunggu staf menyerahkan struk atas nama perusahaan...)"
- **A (`cr3-keigo` | CORRECT):** "Ini struk Anda atas nama PT Sakura Shoji. Terima kasih."
- **B (`cr3-baito` | DISTRACTOR):** "Nih struk kantornya. Sampai ketemu lagi kapan-kapan ya!"
  - *Feedback:* "[Terlalu Kasual] "Sampai ketemu lagi kapan-kapan" tidak pantas saat melepas tamu bisnis."
- **C (`cr3-sonkeigo` | DISTRACTOR):** "Struk sudah diserahkan. Saya menunggu Anda datang lagi."
  - *Feedback:* "[Kalimat Canggung] "Saya menunggu Anda" terdengar tidak profesional. Gunakan salam perpisahan hotel yang hangat."

### Template: `scn-smoke-smell`

#### Turn 1 (`step-1`)
- **Guest:** "Permisi, saya di Kamar 602. Saya memesan Non-Smoking, tapi berbau asap rokok..."
- **A (`sm-keigo` | CORRECT):** "Kami mohon maaf sebesar-besarnya atas bau tidak sedap di kamar."
- **B (`sm-sop-blame` | DISTRACTOR):** "Mungkin tamu sebelumnya merokok—boleh saya pinjamkan semprotan pewangi?"
  - *Feedback:* "[Pelanggaran SOP Keluhan] Menyalahkan tamu sebelumnya dan hanya menawarkan pewangi tidak bisa diterima! Tawarkan pindah kamar terlebih dahulu."
- **C (`sm-sonkeigo` | DISTRACTOR):** "Mohon maaf, bolehkah Anda cek kamar baru untuk saya?"
  - *Feedback:* "[Subjek Keliru] Seolah tamu yang harus membantu staf. Segera tawarkan kamar bersih."

#### Turn 2 (`step-open-2`)
- **Guest:** "Kalau memungkinkan, saya ingin segera pindah ke kamar yang bersih..."
- **A (`sm1b-keigo` | CORRECT):** "Saya siapkan kamar Non-Smoking bersih dan periksa Kamar 602."
- **B (`sm1b-baito` | DISTRACTOR):** "Oke, pindahin ke kamar Non-Smoking satunya ya—aman kan?"
  - *Feedback:* "[Terlalu Kasual] Hindari bahasa santai seperti "pindahin" dan "aman kan?" saat menangani keluhan."
- **C (`sm1b-sop` | DISTRACTOR):** "Sayangnya hari ini kami penuh, jadi mohon bertahan di Kamar 602."
  - *Feedback:* "[Pelanggaran SOP Keluhan] Kamar Single Non-Smoking bersih masih tersedia di Rak Kamar PMS!"

#### Turn 3 (`step-2`)
- **Guest:** "Tolong lakukan pengecekan bau untuk Kamar 602 juga."

#### Turn 4 (`step-3`)
- **Guest:** "(Menunggu penyerahan kunci kamar Non-Smoking yang baru...)"
- **A (`sm3-keigo` | CORRECT):** "Terima kasih telah menunggu. Ini kunci kamar baru Anda yang bersih."
- **B (`sm3-baito` | DISTRACTOR):** "Nih kunci kamar barunya! Sori ya bikin nunggu."
  - *Feedback:* "[Terlalu Kasual] "Nih" dan "sori ya" kurang pantas untuk standar pelayanan hotel."
- **C (`sm3-sonkeigo` | DISTRACTOR):** "Baik, saya akan ambil dulu kunci kamar baru Anda."
  - *Feedback:* "[Arah Kalimat Terbalik] Staf menyerahkan kunci kepada tamu ("Ini kunci kamar baru Anda")."

#### Turn 5 (`step-close-2`)
- **Guest:** "Dengan ini, saya pasti bisa beristirahat dengan nyenyak malam ini."
- **A (`sm3b-keigo` | CORRECT):** "Sekali lagi, mohon maaf atas ketidaknyamanannya. Selamat beristirahat."
- **B (`sm3b-baito` | DISTRACTOR):** "Mantap udah pindah kamar! Selamat santai-santai malam ini!"
  - *Feedback:* "[Etika Keliru] Jangan pernah memberi selamat atas pindah kamar karena keluhan; sampaikan permintaan maaf atas kerepotannya."
- **C (`sm3b-sonkeigo` | DISTRACTOR):** "Terima kasih sudah pindah. Malam ini saya sendiri yang akan tidur nyenyak."
  - *Feedback:* "[Subjek Terbalik] Doakan tamu beristirahat dengan nyaman, bukan diri Anda sendiri."

## Shift 6

### Template: `scn-double-booking`

#### Turn 1 (`step-1`)
- **Guest:** "Selamat malam, saya {guest_name}. Saya dapat dua email konfirmasi untuk satu kamar, jadi saya khawatir..."
- **A (`db-keigo` | CORRECT):** "Mohon maaf membuat Anda khawatir. Saya akan periksa duplikatnya segera."
- **B (`db-sop-blame` | DISTRACTOR):** "Sepertinya Anda klik dua kali, biar saya cek biaya pembatalannya."
  - *Feedback:* "[Pelanggaran Etika Pelayanan] Jangan pernah menuduh tamu mengklik dua kali atau menyebut biaya pembatalan sebelum memeriksa sistem."
- **C (`db-sop` | DISTRACTOR):** "Maaf, duplikatnya saya biarin aja dulu sampai sistem otomatis hapus."
  - *Feedback:* "[Pelanggaran SOP PMS] Segera periksa dan selesaikan duplikasi reservasi agar tidak membingungkan tamu maupun penagihan."

#### Turn 2 (`step-open-2`)
- **Guest:** "Bisakah Anda menghapus reservasi duplikatnya sekarang?"
- **A (`db1b-keigo` | CORRECT):** "Baik, saya akan membatalkan duplikatnya. Boleh saya periksa kartu identitas Anda?"
- **B (`db1b-baito` | DISTRACTOR):** "Yang dobel udah dihapus—boleh minta KTP-nya juga gak?"
  - *Feedback:* "[Terlalu Kasual] Hindari bahasa santai seperti "yang dobel" dan "gak?" di meja resepsionis."
- **C (`db1b-sonkeigo` | DISTRACTOR):** "Baiklah, saya tunjukkan SIM milik saya sendiri dulu ya."
  - *Feedback:* "[Arah Kalimat Terbalik] Minta tamu menunjukkan identitasnya ("Bolehkah saya melihat kartu identitas Anda?")."

#### Turn 3 (`step-2`)
- **Guest:** "Tolong pertahankan hanya satu kamar yang sudah pre-paid saja."

#### Turn 4 (`step-3`)
- **Guest:** "(Menunggu konfirmasi pembatalan reservasi duplikat...)"
- **A (`db3-keigo` | CORRECT):** "Reservasi duplikat sudah dibatalkan, jadi silakan tenang."
- **B (`db3-baito` | DISTRACTOR):** "Batalinnya udah kelar kok, jadi aman banget!"
  - *Feedback:* "[Terlalu Kasual] "Batalinnya udah kelar" terdengar tidak profesional saat menenangkan tamu soal tagihan."
- **C (`db3-sonkeigo` | DISTRACTOR):** "Entri duplikat sudah saya aktifkan untuk Anda, tenang saja."
  - *Feedback:* "[Pilihan Kata Keliru] Pastikan Anda mengonfirmasi duplikat telah dibatalkan, bukan diaktifkan."

#### Turn 5 (`step-close-2`)
- **Guest:** "Jadi sekarang benar-benar hanya satu kamar saja kan?"
- **A (`db3b-keigo` | CORRECT):** "Ya, hanya satu kamar yang terkonfirmasi. Ini kunci kamar Anda."
- **B (`db3b-baito` | DISTRACTOR):** "Sip, jadinya cuma satu kamar! Nih kuncinya ya."
  - *Feedback:* "[Terlalu Kasual] "Sip" dan "nih kuncinya" kurang sopan untuk layanan hotel."
- **C (`db3b-sonkeigo` | DISTRACTOR):** "Satu kamar terkonfirmasi. Saya sendiri yang akan bersantai di dalamnya."
  - *Feedback:* "[Subjek Terbalik] Doakan tamu menikmati masa menginap yang nyaman, bukan staf sendiri."

### Template: `scn-walkin-double-cash`

#### Turn 1 (`step-1`)
- **Guest:** "Maaf datang tiba-tiba, apakah masih ada Double Non-Smoking lantai tinggi untuk dua malam?"
- **A (`wdc-keigo` | CORRECT):** "Ya, kamar Double Non-Smoking lantai tinggi tersedia untuk dua malam."
- **B (`wdc-baito` | DISTRACTOR):** "Iya, ada satu kamar Double atas lagi kosong tuh!"
  - *Feedback:* "[Terlalu Kasual] "Kamar Double atas lagi kosong tuh" terdengar kurang rapi untuk resepsionis hotel."
- **C (`wdc-sop` | DISTRACTOR):** "Langsung saya kasih kamar lantai atas aja, gak perlu cek ketersediaan."
  - *Feedback:* "[Pelanggaran SOP Reservasi] Selalu periksa ketersediaan dan status kamar di PMS sebelum menjanjikan atau menetapkan kamar."

#### Turn 2 (`step-open-2`)
- **Guest:** "Apakah saya perlu menunjukkan kartu identitas untuk mendaftar?"
- **A (`wdc1b-keigo` | CORRECT):** "Ya, bolehkah saya melihat kartu identitas Anda untuk pendaftaran?"
- **B (`wdc1b-baito` | DISTRACTOR):** "Buat daftar, ada SIM atau kartu apa gitu yang bisa dilihat?"
  - *Feedback:* "[Terlalu Kasual] "Buat daftar" dan "apa gitu" kurang mencerminkan kesigapan resepsionis hotel."
- **C (`wdc1b-sop` | DISTRACTOR):** "Karena tanpa reservasi, silakan masuk tanpa verifikasi identitas."
  - *Feedback:* "[Pelanggaran SOP Keamanan] Tamu walk-in WAJIB diverifikasi kartu identitasnya sebelum penempatan kamar."

#### Turn 3 (`step-calc`)
- **Guest:** "Berapa total biaya untuk dua malam?"
- **A (`wdcc-keigo` | CORRECT):** "Tarif kamar Double ¥14,800 per malam, jadi dua malam totalnya ¥29,600."
- **B (`wdcc-baito` | DISTRACTOR):** "Jadi borongan dua malamnya kena ¥29,600, oke?"
  - *Feedback:* "[Terlalu Kasual] "Borongan dua malamnya" tidak sesuai dengan standar kasir hotel."
- **C (`wdcc-wrong-math` | DISTRACTOR):** "Kamar Double untuk dua malam totalnya menjadi ¥28,000."
  - *Feedback:* "[Kesalahan Hitung Tarif] Tarif kamar Double ¥14,800/malam (2 × ¥14,800 = ¥29,600)."

#### Turn 4 (`step-calc-2`)
- **Guest:** "Jika saya membayar tunai ¥30,000, berapa kembalian saya?"
- **A (`wdcc2-keigo` | CORRECT):** "Dari pembayaran ¥30,000, uang kembalian Anda adalah ¥400."
- **B (`wdcc2-baito` | DISTRACTOR):** "Dari ¥30,000, susuknya jadi ¥400 ya!"
  - *Feedback:* "[Terlalu Kasual] Kata "susuknya" terdengar terlalu informal di meja kasir hotel."
- **C (`wdcc2-wrong-math` | DISTRACTOR):** "Dari ¥30,000 dikurangi ¥29,600, kembalian Anda menjadi ¥2,000."
  - *Feedback:* "[Kesalahan Hitung Kembalian] ¥30,000 − ¥29,600 = ¥400, bukan ¥2,000!"

#### Turn 5 (`step-2`)
- **Guest:** "Ini SIM saya dan uang tunai ¥30,000. Mohon struk dan kembaliannya."

#### Turn 6 (`step-3`)
- **Guest:** "(Menunggu kembalian, struk, dan kunci kamar dari staf...)"
- **A (`wdc3-keigo` | CORRECT):** "Berikut kembalian ¥400, struk pembayaran, dan kunci kamar Anda. Selamat beristirahat."
- **B (`wdc3-baito` | DISTRACTOR):** "Kembaliannya jadi ¥400 ya! Nih kuncinya sekalian."
  - *Feedback:* "[Nada Kasir Santai] Menggunakan gaya bahasa terlalu santai saat mengembalikan uang kembalian dan kunci."
- **C (`wdc3-sonkeigo` | DISTRACTOR):** "Saya terima dengan senang hati kembalian ¥400 dari Anda. Selamat tidur."
  - *Feedback:* "[Arah Kalimat Terbalik] Anda menyerahkan kembalian ¥400 kepada tamu ("Berikut kembalian ¥400 Anda"), bukan menerimanya."

### Template: `scn-early-checkin`

#### Turn 1 (`step-1`)
- **Guest:** "Selamat siang. Saya tiba lebih awal sebelum 15:00—bisa check-in sekarang, atau titip bagasi?"
- **A (`ec-keigo` | CORRECT):** "Selamat datang. Saya cek kesiapan kamar dulu, boleh tahu nama Anda?"
- **B (`ec-baito` | DISTRACTOR):** "Selamat datang! Kayaknya belum beres bersih-bersih, mau titip tas?"
  - *Feedback:* "[Menebak Tanpa Cek PMS] Menebak kamar belum siap tanpa memeriksa sistem PMS, serta berbicara terlalu santai."
- **C (`ec-sop-blind` | DISTRACTOR):** "Karena belum jam 15:00, kami tolak early check-in. Tunggu di lobi."
  - *Feedback:* "[Pelanggaran SOP Pelayanan] Staf harus memeriksa status kamar di PMS dulu dan menawarkan penitipan bagasi daripada langsung menolak tamu."

#### Turn 2 (`step-open-2`)
- **Guest:** "Saya {guest_name}. Kalau masih dibersihkan, boleh saya titipkan tas saya?"
- **A (`ec1b-keigo` | CORRECT):** "Tentu, jika kamar masih dibersihkan bagasi kami simpan. Boleh lihat ID?"
- **B (`ec1b-baito` | DISTRACTOR):** "Iya, tasnya masuk gudang dulu, kasih lihat KTP-nya juga dong."
  - *Feedback:* "[Terlalu Kasual] "Masuk gudang dulu" dan "dong" terlalu informal untuk meja resepsionis."
- **C (`ec1b-sonkeigo` | DISTRACTOR):** "Ya, saya akan serahkan ID saya sendiri ke Anda dulu ya."
  - *Feedback:* "[Arah Kalimat Terbalik] Minta tamu menunjukkan identitasnya ("Bolehkah saya melihat kartu identitas Anda?")."

#### Turn 3 (`step-2`)
- **Guest:** "Apakah kamar saya sudah selesai dibersihkan? Jika belum, tolong simpan bagasinya."

#### Turn 4 (`step-3`)
- **Guest:** "(Menunggu tiket klaim bagasi dari staf...)"
- **A (`ec3-keigo` | CORRECT):** "Bagasi Anda sudah kami simpan dengan aman. Berikut tiket klaim Anda."
- **B (`ec3-baito` | DISTRACTOR):** "Tasnya udah disimpen aman sekarang!"
  - *Feedback:* "[Terlalu Kasual & Lupa Tiket] Lupa menyerahkan tiket klaim penitipan bagasi dan memakai gaya bicara santai."
- **C (`ec3-sonkeigo` | DISTRACTOR):** "Saya terima tas Anda dan saya simpan juga tiket klaimnya."
  - *Feedback:* "[Arah Kalimat Terbalik] Serahkan tiket klaim kepada tamu ("Berikut tiket klaim bagasi Anda")."

#### Turn 5 (`step-close-2`)
- **Guest:** "Jika saya kembali sekitar 15:00, bisakah langsung check-in?"
- **A (`ec3b-keigo` | CORRECT):** "Ya, tunjukkan tiket ini saat kembali pukul 15:00. Selamat menikmati waktu Anda."
- **B (`ec3b-baito` | DISTRACTOR):** "Sip, balik lagi jam 15:00 ya! Have fun!"
  - *Feedback:* "[Terlalu Kasual] Lupa mengingatkan tamu membawa tiket klaim dan terdengar terlalu santai."
- **C (`ec3b-sonkeigo` | DISTRACTOR):** "Ya, saya sendiri yang akan kembali ke hotel pukul 15:00."
  - *Feedback:* "[Subjek Terbalik] Tamu yang kembali pukul 15:00 ("Saat Anda kembali pukul 15:00"), bukan staf."

## Shift 7

### Template: `scn-foreign-passport-law`

#### Turn 1 (`step-1`)
- **Guest:** "Permisi, saya ingin check-in. Kenapa diperlukan fotokopi paspor saya?"
- **A (`fpl-keigo` | CORRECT):** "Mohon maaf membuat khawatir. Ini diwajibkan oleh hukum perhotelan Jepang."
- **B (`fpl-baito` | DISTRACTOR):** "Ini memang aturan hotel sini aja sih—boleh difotokopi ya?"
  - *Feedback:* "[Kurang Informatif & Terlalu Kasual] Gagal menjelaskan dasar hukum (UU Perhotelan) sehingga terkesan aturan sepihak."
- **C (`fpl-sonkeigo` | DISTRACTOR):** "Sesuai aturan, saya akan memeriksa paspor saya sendiri dulu."
  - *Feedback:* "[Subjek & Tata Kalimat Keliru] Staf memeriksa paspor tamu ("Izinkan saya memeriksa paspor Anda")."

#### Turn 2 (`step-open-2`)
- **Guest:** "Apakah data pribadi saya akan disimpan dengan aman?"
- **A (`fpl1b-keigo` | CORRECT):** "Ya, kami menjaganya dengan ketat. Bolehkah saya melihat paspor Anda?"
- **B (`fpl1b-baito` | DISTRACTOR):** "Iya, aman kok datanya—bisa pinjam paspornya sebentar?"
  - *Feedback:* "[Terlalu Kasual] Bahasa terlalu santai tidak cukup meyakinkan tamu asing soal keamanan data pribadi."
- **C (`fpl1b-sop` | DISTRACTOR):** "Jika Anda khawatir, kami bisa lewati cek paspor kali ini."
  - *Feedback:* "[Pelanggaran Hukum & SOP] Pemeriksaan dan penyalinan paspor tamu asing wajib menurut UU Perhotelan dan tidak boleh dilewati."

#### Turn 3 (`step-2`)
- **Guest:** "Saya memesan kamar Double Non-Smoking, dan sudah pre-paid."

#### Turn 4 (`step-3`)
- **Guest:** "(Menunggu pengembalian paspor dan penyerahan kunci kamar...)"
- **A (`fpl3-keigo` | CORRECT):** "Terima kasih atas kerja samanya. Ini paspor dan kunci kamar Anda."
- **B (`fpl3-baito` | DISTRACTOR):** "Nih paspornya balik ya! Kuncinya sekalian nih."
  - *Feedback:* "[Terlalu Kasual] Gaya bicara terlalu santai saat mengembalikan dokumen perjalanan resmi."
- **C (`fpl3-sonkeigo` | DISTRACTOR):** "Baik, paspor Anda saya simpan untuk saya sendiri dulu."
  - *Feedback:* "[Subjek Terbalik] Anda mengembalikan paspor kepada tamu ("Ini paspor dan kunci kamar Anda")."

#### Turn 5 (`step-close-2`)
- **Guest:** "Apakah liftnya berada di sebelah kanan meja resepsionis?"
- **A (`fpl3b-keigo` | CORRECT):** "Ya, benar sekali. Selamat menikmati kunjungan Anda di Jepang."
- **B (`fpl3b-baito` | DISTRACTOR):** "Iya, di arah sana tuh! Selamat bersenang-senang!"
  - *Feedback:* "[Terlalu Kasual] "Di arah sana tuh" kurang menunjukkan kehalusan layanan hotel."
- **C (`fpl3b-sonkeigo` | DISTRACTOR):** "Ya, saya sendiri yang akan menikmati kunjungan saya di Jepang."
  - *Feedback:* "[Subjek Terbalik] Doakan tamu menikmati kunjungan di Jepang ("Selamat menikmati kunjungan Anda di Jepang"), bukan diri sendiri."

### Template: `scn-stay-extension`

#### Turn 1 (`step-1`)
- **Guest:** "Selamat pagi. Perjalanan dinas saya diperpanjang—bisa tambah satu malam di kamar sama?"
- **A (`ext-keigo` | CORRECT):** "Selamat pagi. Saya periksa ketersediaan kamar Anda segera."
- **B (`ext-baito` | DISTRACTOR):** "Pagi! Biar saya cek perpanjangannya ya—boleh?"
  - *Feedback:* "[Terlalu Kasual] "Pagi!" dan "boleh?" kurang profesional di meja resepsionis."
- **C (`ext-sonkeigo` | DISTRACTOR):** "Selamat pagi. Saya jelaskan prosedur perpanjangan saya sendiri."
  - *Feedback:* "[Kalimat Tidak Jelas] Gunakan kalimat layanan yang jelas: "Saya periksa ketersediaan kamar Anda segera.""

#### Turn 2 (`step-open-2`)
- **Guest:** "Apakah memungkinkan tetap di kamar yang sama sampai besok?"
- **A (`ext1b-keigo` | CORRECT):** "Ya, kamar yang sama dapat diperpanjang. Mohon tunggu sebentar."
- **B (`ext1b-baito` | DISTRACTOR):** "Iya, kamar yang itu aman banget buat ditambahin!"
  - *Feedback:* "[Terlalu Kasual] "Aman banget buat ditambahin" tidak cocok untuk standar hotel."
- **C (`ext1b-sop` | DISTRACTOR):** "Semua perpanjangan mewajibkan check-out sementara terlebih dahulu."
  - *Feedback:* "[Kesalahan Prosedur PMS] Kamar dapat diperpanjang langsung (+1 Malam) tanpa check-out sementara."

#### Turn 3 (`step-calc`)
- **Guest:** "Berapa biayanya untuk menambah satu malam di kamar Single yang sama?"
- **A (`extc-keigo` | CORRECT):** "Satu malam tambahan di kamar Single Anda adalah ¥9,800."
- **B (`extc-baito` | DISTRACTOR):** "Jadi tambahan semalamnya kena ¥9,800, oke?"
  - *Feedback:* "[Terlalu Kasual] "Kena ... oke?" terlalu santai untuk hotel bisnis."
- **C (`extc-wrong-math` | DISTRACTOR):** "Karena perpanjangan, khusus untuk Anda hanya ¥5,000 saja."
  - *Feedback:* "[Kesalahan Tarif Kamar] Tarif resmi Kamar Single ¥9,800/malam; staf tidak boleh mengarang diskon ¥5,000 tanpa izin."

#### Turn 4 (`step-calc-2`)
- **Guest:** "Apakah ¥9,800 diselesaikan dengan kartu kredit sekarang?"
- **A (`extc2-keigo` | CORRECT):** "Ya, kami akan memproses pembayaran kartu kredit Anda segera."
- **B (`extc2-baito` | DISTRACTOR):** "Iya, langsung saya gesek kartunya sekarang ya?"
  - *Feedback:* "[Terlalu Kasual] "Langsung saya gesek" tidak profesional di meja resepsionis."
- **C (`extc2-sonkeigo` | DISTRACTOR):** "Ya, saya sendiri yang akan menagih kartu milik saya untuk Anda."
  - *Feedback:* "[Subjek Terbalik] Tamu yang membayar dengan kartu; katakan "Kami akan memproses pembayaran kartu Anda.""

#### Turn 5 (`step-2`)
- **Guest:** "Tolong proses dengan kartu kredit saya."

#### Turn 6 (`step-3`)
- **Guest:** "(Menunggu konfirmasi perpanjangan dan penyerahan struk...)"
- **A (`ext3-keigo` | CORRECT):** "Perpanjangan dan pembayaran Anda selesai. Ini struk Anda."
- **B (`ext3-baito` | DISTRACTOR):** "Perpanjangannya udah masuk! Silakan santai lagi."
  - *Feedback:* "[Terlalu Singkat & Santai] Terkesan terburu-buru dan lupa menyerahkan struk pembayaran secara resmi."
- **C (`ext3-sonkeigo` | DISTRACTOR):** "Perpanjangan selesai. Hari ini pun saya akan beristirahat nyaman."
  - *Feedback:* "[Subjek Terbalik] Sampaikan kepada tamu ("Selamat melanjutkan masa menginap Anda"), bukan tentang staf beristirahat."

## Shift 8

### Template: `scn-forgotten-item`

#### Turn 1 (`step-1`)
- **Guest:** "Permisi, saya check-out tadi pagi. Sepertinya charger saya tertinggal di kamar..."
- **A (`fi-keigo` | CORRECT):** "Terima kasih menunggu. Soal barang tertinggal, boleh tahu nama Anda?"
- **B (`fi-baito` | DISTRACTOR):** "Barang ketinggalan ya? Mau saya cek bentar gak nih?"
  - *Feedback:* "[Terlalu Kasual] "Bentar gak nih?" terlalu santai saat tamu sedang cemas mencari barang berharga."
- **C (`fi-sonkeigo` | DISTRACTOR):** "Saya cek dulu barang hilang milik saya sendiri."
  - *Feedback:* "[Kaku & Subjek Keliru] Gunakan kalimat sopan yang jelas: "Izinkan saya memeriksa catatan barang temuan kami.""

#### Turn 2 (`step-open-2`)
- **Guest:** "Saya {guest_name} dari Kamar 201. Kalau ditemukan, bisakah langsung saya ambil?"
- **A (`fi1b-keigo` | CORRECT):** "Untuk verifikasi identitas dan pengecekan, boleh lihat ID Anda?"
- **B (`fi1b-sop-nocheck` | DISTRACTOR):** "Oh, charger putih ditemukan! Ambil saja—tidak perlu cek ID."
  - *Feedback:* "[Pelanggaran SOP Keamanan Lost & Found] Sebelum memberi tahu detail barang temuan atau menyerahkannya, staf WAJIB memverifikasi nama dan ID tamu!"
- **C (`fi1b-sonkeigo` | DISTRACTOR):** "Tentu. Saya sendiri akan menunjukkan kartu identitas saya kepada Anda."
  - *Feedback:* "[Arah Kalimat Terbalik] Minta tamu menunjukkan identitasnya ("Bolehkah saya melihat kartu identitas Anda?")."

#### Turn 3 (`step-2`)
- **Guest:** "Semoga saja ditemukan..."

#### Turn 4 (`step-3`)
- **Guest:** "(Menunggu hasil pengecekan dan pengembalian barang tertinggal...)"
- **A (`fi3-keigo` | CORRECT):** "Terima kasih telah menunggu. Charger Anda ditemukan aman, ini barangnya."
- **B (`fi3-baito` | DISTRACTOR):** "Nih barang ketinggalannya! Untung banget ketemu ya?"
  - *Feedback:* "[Terlalu Kasual] "Nih" dan "untung banget ketemu ya?" kurang pantas saat mengembalikan barang milik tamu."
- **C (`fi3-sonkeigo` | DISTRACTOR):** "Saya dengan senang hati menerima charger milik Anda dari Anda."
  - *Feedback:* "[Arah Kalimat Terbalik] Anda mengembalikan barang ke tamu ("Ini barangnya"), bukan menerimanya."

#### Turn 5 (`step-close-2`)
- **Guest:** "Itu sangat membantu saya. Saya pamit berangkat sekarang."
- **A (`fi3b-keigo` | CORRECT):** "Hati-hati di perjalanan pulang. Kami menantikan kedatangan Anda lagi."
- **B (`fi3b-baito` | DISTRACTOR):** "Oke, makasih udah belanja di toko kami! Dadah!"
  - *Feedback:* "[Kesalahan Istilah] "Belanja di toko kami" cocok untuk ritel, bukan meja resepsionis hotel."
- **C (`fi3b-sonkeigo` | DISTRACTOR):** "Baguslah ketemu. Semoga lain kali ada yang tertinggal lagi."
  - *Feedback:* "[Kesalahan Makna Fatal] Mengatakan berharap barang tamu tertinggal lagi sangat tidak sopan! Ucapkan salam perpisahan yang hangat."

### Template: `scn-hakuba-twin-compare`

#### Turn 1 (`step-1`)
- **Guest:** "Permisi, saya ingin pesan dua malam di Alps Hotel Hakuba. Apa beda Twin dan Classic Twin?"
- **A (`hk1-keigo` | CORRECT):** "Twin standar ¥60,000; Classic Twin Non-Smoking dengan sarapan ¥80,000."
- **B (`hk1-baito` | DISTRACTOR):** "Twin-nya ¥60,000, Classic-nya ¥80,000—mau ambil yang itu aja?"
  - *Feedback:* "[Kurang Informatif & Kasual] Lupa menjelaskan perbedaan fasilitas utama (Non-Smoking + Sarapan) serta memakai bahasa terlalu santai."
- **C (`hk1-sonkeigo` | DISTRACTOR):** "Classic Twin termasuk sarapan untuk saya seharga ¥80,000."
  - *Feedback:* "[Subjek Terbalik] Sarapan disediakan untuk tamu ("sudah termasuk sarapan"), bukan dimakan staf."

#### Turn 2 (`step-open-2`)
- **Guest:** "Saya mau pesan Classic Twin dua malam—apa syarat pendaftarannya?"
- **A (`hk1b-keigo` | CORRECT):** "Tentu. Bolehkah saya memeriksa kartu identitas untuk pendaftaran?"
- **B (`hk1b-baito` | DISTRACTOR):** "Siap! Buat daftar, ada SIM atau KTP gitu?"
  - *Feedback:* "[Terlalu Kasual] "Siap!" dan "atau KTP gitu?" tidak sesuai standar resepsionis hotel."
- **C (`hk1b-sop` | DISTRACTOR):** "Cukup nama Anda saja; verifikasi kartu identitas tidak diperlukan."
  - *Feedback:* "[SOP Verifikasi ID] Memverifikasi identitas berfoto tamu di tab Verifikasi ID wajib dilakukan saat mendaftarkan reservasi."

#### Turn 3 (`step-calc`)
- **Guest:** "Berapa total biaya Classic Twin untuk dua malam tanpa deposit?"
- **A (`hk1c-keigo` | CORRECT):** "Dengan tarif ¥80,000 per malam, dua malam total ¥160,000 tanpa deposit."
- **B (`hk1c-math` | DISTRACTOR):** "Classic Twin ¥80,000 per malam, jadi dua malam totalnya ¥140,000."
  - *Feedback:* "[Kesalahan Hitung Tagihan] 2 malam × ¥80,000 = ¥160,000, bukan ¥140,000!"
- **C (`hk1c-baito` | DISTRACTOR):** "Yang Classic Twin jadi ¥160,000 nih—aman ya?"
  - *Feedback:* "[Terlalu Kasual] "Jadi ¥160,000 nih—aman ya?" di meja reservasi terkesan tidak profesional."

#### Turn 4 (`step-calc-2`)
- **Guest:** "Perlu saya beri tahu perkiraan jam tiba dan metode pembayarannya?"
- **A (`hk1c2-keigo` | CORRECT):** "Ya, bolehkah saya catat jam kedatangan dan metode pembayaran Anda?"
- **B (`hk1c2-baito` | DISTRACTOR):** "Jam berapa datangnya? Bayar pakai kartu oke kan?"
  - *Feedback:* "[Terlalu Kasual] "Jam berapa datangnya?" dan "oke kan?" terdengar terlalu santai."
- **C (`hk1c2-sonkeigo` | DISTRACTOR):** "Jam berapa kami sendiri akan tiba? Izinkan saya bertanya."
  - *Feedback:* "[Subjek Terbalik] Tanyakan kapan tamu berencana tiba."

#### Turn 5 (`step-2`)
- **Guest:** "Classic Twin untuk dua malam—tolong proses pembayaran dengan kartu kredit."

#### Turn 6 (`step-3`)
- **Guest:** "(Menunggu konfirmasi reservasi Classic Twin dan salam penutup...)"
- **A (`hk1e-keigo` | CORRECT):** "Ini konfirmasi reservasi Anda. Kami nantikan kedatangan Anda pukul 15:00."
- **B (`hk1e-baito` | DISTRACTOR):** "Booking-nya udah masuk! Sampai ketemu pas check-in ya!"
  - *Feedback:* "[Terlalu Kasual] "Booking-nya udah masuk!" terlalu santai untuk konfirmasi reservasi hotel resmi."
- **C (`hk1e-sonkeigo` | DISTRACTOR):** "Kami sendiri yang akan tiba di hari check-in—ini konfirmasinya."
  - *Feedback:* "[Subjek Terbalik] Hotel menantikan kedatangan tamu ("Kami nantikan kedatangan Anda"), bukan staf yang datang."

## Shift 9

### Template: `scn-hakuba-deposit-booking`

#### Turn 1 (`step-1`)
- **Guest:** "Saya ingin memesan Classic Twin untuk dua malam. Apakah ada uang jaminan terpisah?"
- **A (`hk2-keigo` | CORRECT):** "Ya, kami memerlukan uang jaminan sebesar ¥20,000 per malam."
- **B (`hk2-baito` | DISTRACTOR):** "Uang jaminannya ¥20,000 semalam—gak keberatan kan?"
  - *Feedback:* "[Terlalu Kasual] "Gak keberatan kan?" kurang rapi saat menjelaskan aturan uang jaminan hotel."
- **C (`hk2-wrong-proc` | DISTRACTOR):** "Depositnya ¥20,000 per malam, dan itu biaya admin yang hangus."
  - *Feedback:* "[Kesalahan SOP Deposit] Uang jaminan BUKAN biaya admin yang hangus—harus dikembalikan atau dipotong tagihan tambahan saat check-out!"

#### Turn 2 (`step-open-2`)
- **Guest:** "Jika tidak ada biaya tambahan, apakah dikembalikan saat check-out?"
- **A (`hk2b-keigo` | CORRECT):** "Ya, dikembalikan penuh saat check-out, jadi silakan tetap tenang."
- **B (`hk2b-baito` | DISTRACTOR):** "Iya, kalau gak jajan apa-apa langsung balik kok—tenang aja!"
  - *Feedback:* "[Terlalu Kasual] "Gak jajan apa-apa langsung balik" terlalu informal."
- **C (`hk2b-sonkeigo` | DISTRACTOR):** "Ya, Anda yang mengembalikan depositnya ke saya."
  - *Feedback:* "[Subjek Terbalik] Pihak hotel yang mengembalikan deposit kepada tamu."

#### Turn 3 (`step-calc`)
- **Guest:** "Menggabungkan Classic Twin ¥80,000 untuk dua malam dan deposit dua malam, berapa totalnya?"
- **A (`hk2c-keigo` | CORRECT):** "Kamar dua malam ¥160,000 ditambah deposit ¥40,000, totalnya ¥200,000."
- **B (`hk2c-math` | DISTRACTOR):** "Kamar ¥160,000 ditambah deposit satu malam ¥20,000, totalnya ¥180,000."
  - *Feedback:* "[Kesalahan Hitung Deposit] Deposit adalah ¥20,000 PER MALAM × 2 malam = ¥40,000! Jadi ¥160,000 + ¥40,000 = ¥200,000."
- **C (`hk2c-baito` | DISTRACTOR):** "Semuanya digabung jadi ¥200,000 ya, oke?"
  - *Feedback:* "[Terlalu Kasual] "Digabung jadi ... ya, oke?" terdengar tidak profesional untuk transaksi ¥200,000."

#### Turn 4 (`step-calc-2`)
- **Guest:** "Bisakah saya membayar ¥200,000 dengan kartu kredit?"
- **A (`hk2c2-keigo` | CORRECT):** "Ya, kami terima kartu kredit. Boleh saya proses kartunya?"
- **B (`hk2c2-baito` | DISTRACTOR):** "Iya, saya gesek kartunya sekarang ya! Sini kartunya?"
  - *Feedback:* "[Terlalu Kasual] "Saya gesek kartunya" dan "Sini kartunya?" terdengar terlalu ketus."
- **C (`hk2c2-sonkeigo` | DISTRACTOR):** "Ya, saya sendiri yang akan membayar dengan kartu kredit Anda."
  - *Feedback:* "[Subjek Terbalik] Tamu yang membayar; staf hanya memproses kartu."

#### Turn 5 (`step-2`)
- **Guest:** "Tolong proses total dua malam pada kartu kredit ini."

#### Turn 6 (`step-3`)
- **Guest:** "(Menunggu ringkasan reservasi dan bukti deposit ¥40,000...)"
- **A (`hk2e-keigo` | CORRECT):** "Ini tanda terima deposit dan rincian kamar Anda. Mohon disimpan."
- **B (`hk2e-baito` | DISTRACTOR):** "Nih rinciannya! Pegang baik-baik ya, oke?"
  - *Feedback:* "[Terlalu Kasual] "Nih rinciannya! Pegang baik-baik" kurang profesional."
- **C (`hk2e-sonkeigo` | DISTRACTOR):** "Bukti deposit Anda saya simpan untuk saya sendiri dulu."
  - *Feedback:* "[Arah Kalimat Terbalik] Anda menyerahkan bukti deposit kepada tamu ("Ini tanda terima deposit Anda"), bukan menyimpannya."

### Template: `scn-hakuba-mountain-view`

#### Turn 1 (`step-1`)
- **Guest:** "Halo. Bisakah saya pesan kamar Twin Mountain View Non-Smoking lantai tinggi yang tenang untuk dua malam?"
- **A (`hk3-keigo` | CORRECT):** "Kami punya kamar Mountain View Non-Smoking tenang di lantai 5 ke atas."
- **B (`hk3-sonkeigo` | DISTRACTOR):** "Saya cek pemandangannya, lalu Anda ambil kamarnya sendiri."
  - *Feedback:* "[Subjek Terbalik & Kaku] Gunakan "Kami memiliki kamar Mountain View tenang di lantai 5 ke atas.""
- **C (`hk3-wrong-proc` | DISTRACTOR):** "Kamar kosong ada, tapi lantai dan pemandangan belum bisa dipastikan."
  - *Feedback:* "[Pelanggaran SOP Reservasi] Cek Rak Kamar PMS untuk kamar 5F–6F yang tersedia dan catat permintaan Mountain View dengan benar!"

#### Turn 2 (`step-open-2`)
- **Guest:** "Bisakah kita lanjutkan pendaftaran reservasinya di sini?"
- **A (`hk3b-keigo` | CORRECT):** "Ya, bolehkah saya lihat paspor dan catat perkiraan jam tiba Anda?"
- **B (`hk3b-baito` | DISTRACTOR):** "Boleh, kasih paspornya sama datangnya jam berapaan nih?"
  - *Feedback:* "[Terlalu Kasual] "Kasih" dan "jam berapaan nih?" terlalu santai untuk meja resepsionis."
- **C (`hk3b-sonkeigo` | DISTRACTOR):** "Saya sendiri menunjukkan paspor saya dan tiba pukul 16:00."
  - *Feedback:* "[Arah Kalimat Terbalik] Minta paspor dan jam tiba tamu."

#### Turn 3 (`step-calc`)
- **Guest:** "Dengan tarif ¥60,000 per malam untuk Mountain View Twin dua malam, berapa totalnya?"
- **A (`hk3c-keigo` | CORRECT):** "Dengan tarif ¥60,000 per malam, total untuk dua malam adalah ¥120,000."
- **B (`hk3c-math` | DISTRACTOR):** "Karena ¥60,000 per malam, dua malam totalnya menjadi ¥100,000."
  - *Feedback:* "[Kesalahan Hitung Tagihan] 2 malam × ¥60,000 = ¥120,000, bukan ¥100,000!"
- **C (`hk3c-baito` | DISTRACTOR):** "Dua malamnya jadi ¥120,000 ya, oke?"
  - *Feedback:* "[Terlalu Kasual] Terlalu santai untuk meja reservasi hotel."

#### Turn 4 (`step-calc-2`)
- **Guest:** "Bisakah catat kedatangan 16:00 dan proses kartu kredit saya?"
- **A (`hk3c2-keigo` | CORRECT):** "Ya, kami catat kedatangan 16:00. Boleh saya terima kartu kreditnya?"
- **B (`hk3c2-baito` | DISTRACTOR):** "Sip, saya kunci jadwal jam 16:00 ya—kartunya sini!"
  - *Feedback:* "[Terlalu Kasual] "Sip" dan "kartunya sini!" kurang sopan untuk pelayanan hotel."
- **C (`hk3c2-sonkeigo` | DISTRACTOR):** "Pukul 16:00 saya sendiri yang tiba, jadi berikan kartu Anda ke saya."
  - *Feedback:* "[Subjek Terbalik] Catat waktu kedatangan tamu pada pukul 16:00."

#### Turn 5 (`step-2`)
- **Guest:** "Tolong daftarkan kamar Non-Smoking lantai tinggi yang tenang dan proses kartu kredit saya."

#### Turn 6 (`step-3`)
- **Guest:** "(Menunggu pengembalian paspor, slip Mountain View, dan salam penutup...)"
- **A (`hk3e-keigo` | CORRECT):** "Ini paspor dan konfirmasi Anda. Kami menantikan pukul 16:00."
- **B (`hk3e-baito` | DISTRACTOR):** "Paspornya balik nih! Sampai ketemu jam 16:00 ya!"
  - *Feedback:* "[Terlalu Kasual] Mengatakan "Sampai ketemu jam 16:00 ya!" kurang menjaga kesan ramah hotel."
- **C (`hk3e-sonkeigo` | DISTRACTOR):** "Paspor Anda saya simpan dulu; pukul 16:00 saya akan tiba."
  - *Feedback:* "[Subjek Terbalik] Staf mengembalikan paspor ke tamu ("Ini paspor Anda"), bukan menyimpannya."

### Template: `scn-hakuba-checkin-preauth`

#### Turn 1 (`step-1`)
- **Guest:** "Halo, saya ingin check-in. Saya sudah bayar lunas kamar secara online."
- **A (`hk4-keigo` | CORRECT):** "Selamat datang. Kamar Anda sudah pre-paid. Boleh verifikasi paspor?"
- **B (`hk4-sonkeigo` | DISTRACTOR):** "Saya cek paspor saya sendiri—silakan keluarkan."
  - *Feedback:* "[Subjek Terbalik] Staf memeriksa paspor tamu ("Izinkan saya memverifikasi paspor Anda")."
- **C (`hk4-wrong-proc` | DISTRACTOR):** "Karena sudah pre-paid, paspor tidak perlu dicek—ini kunci Anda."
  - *Feedback:* "[Pelanggaran SOP Hukum] Paspor tamu mancanegara WAJIB diverifikasi berdasarkan hukum Jepang!"

#### Turn 2 (`step-open-2`)
- **Guest:** "Selain paspor, apakah saya perlu menyerahkan kartu kredit?"
- **A (`hk4b-keigo` | CORRECT):** "Ya, bolehkah saya melihat kartu kredit untuk jaminan tagihan?"
- **B (`hk4b-baito` | DISTRACTOR):** "Iya, pinjam kartunya bentar ya buat jaga-jaga?"
  - *Feedback:* "[Terlalu Kasual] "Pinjam kartunya bentar buat jaga-jaga" terdengar tidak profesional."
- **C (`hk4b-sop` | DISTRACTOR):** "Karena kamar sudah pre-paid, kartu kredit tidak dibutuhkan sama sekali."
  - *Feedback:* "[Pelanggaran SOP] Hotel mewajibkan penahanan pre-authorization kartu kredit ¥20,000 untuk jaminan fasilitas."

#### Turn 3 (`step-calc`)
- **Guest:** "Berapa nilai pre-authorization kartu kreditnya, dan untuk apa?"
- **A (`hk4c-keigo` | CORRECT):** "Kami menahan sementara ¥20,000 untuk restoran dan sewa perlengkapan ski."
- **B (`hk4c-math` | DISTRACTOR):** "Meski pre-paid, kami tagih biaya kamar ¥160,000 sekali lagi."
  - *Feedback:* "[Kesalahan Prosedur Kasir] Tamu pre-paid TIDAK ditagih biaya kamar lagi! Hanya proses penahanan Kartu Pre-Auth ¥20,000 di tab Kasir."
- **C (`hk4c-baito` | DISTRACTOR):** "Tahan sementaranya paling ¥20,000 aja, gak masalah kan?"
  - *Feedback:* "[Terlalu Kasual] Hindari ungkapan "paling ... aja, gak masalah kan?"."

#### Turn 4 (`step-calc-2`)
- **Guest:** "Jika saya tidak menambah tagihan, apakah ¥20,000 akan terpotong?"
- **A (`hk4c2-keigo` | CORRECT):** "Tidak, saldo kamar ¥0, jadi penahanan dilepaskan penuh."
- **B (`hk4c2-baito` | DISTRACTOR):** "Kalau gak belanja apa-apa otomatis batal sendiri kok, santai!"
  - *Feedback:* "[Terlalu Kasual] "Gak belanja apa-apa" dan "santai!" kurang rapi."
- **C (`hk4c2-wrong-proc` | DISTRACTOR):** "Ya, meskipun tidak terpakai, kami tahan sebagai biaya layanan."
  - *Feedback:* "[Kesalahan SOP Pre-Auth] Penahanan pre-authorization yang tidak terpakai selalu dilepas 100% tanpa biaya."

#### Turn 5 (`step-2`)
- **Guest:** "Ini paspor dan kartu kredit saya. Silakan proses check-in saya."

#### Turn 6 (`step-3`)
- **Guest:** "(Menunggu kartu kunci serta penjelasan jam sarapan dan onsen...)"
- **A (`hk4e-keigo` | CORRECT):** "Ini kunci Anda. Sarapan 1F 07:00; Onsen 2F 15:00–22:00 & 06:00–10:00."
- **B (`hk4e-baito` | DISTRACTOR):** "Nih kuncinya! Sarapan di lantai 1, Onsen di lantai 2!"
  - *Feedback:* "[Info Kurang & Kasual] Lupa menyebut jam sarapan (07:00) dan jam Onsen (15:00–22:00 / 06:00–10:00)."
- **C (`hk4e-sonkeigo` | DISTRACTOR):** "Saya duluan mandi di Onsen 2F ya—ini kunci Anda."
  - *Feedback:* "[Subjek Terbalik] Undang tamu menikmati fasilitas, bukan diri sendiri."

#### Turn 7 (`step-close-2`)
- **Guest:** "Bisa jelaskan aturan handuk Onsen, loker ski 1F, dan jam check-out?"
- **A (`hk4e2-keigo` | CORRECT):** "Bawa handuk kamar ke Onsen; kunci buka loker 1F; check-out 11:00."
- **B (`hk4e2-baito` | DISTRACTOR):** "Handuk bawa sendiri, loker 1F, terus check-out-nya jadi 11:00 ya!"
  - *Feedback:* "[Terlalu Kasual] Gaya bicara terlalu singkat dan santai untuk penyampaian fasilitas hotel."
- **C (`hk4e2-sonkeigo` | DISTRACTOR):** "Saya sendiri yang akan membawakan handuk dari kamar Anda ke Onsen."
  - *Feedback:* "[Subjek Terbalik] Minta tamu membawa handuk dari kamar mereka ("Mohon bawa handuk mandi dari kamar Anda")."

## Shift 10

### Template: `scn-hakuba-checkin-payhere`

#### Turn 1 (`step-1`)
- **Guest:** "Selamat malam, saya ingin check-in. Pesanan saya diatur untuk bayar di hotel."
- **A (`hk5-keigo` | CORRECT):** "Selamat datang. Boleh saya tanya nama dan cek ID berfoto Anda?"
- **B (`hk5-baito` | DISTRACTOR):** "Boleh sebut nama sama kasih lihat SIM-nya cepet gak?"
  - *Feedback:* "[Terlalu Kasual] "Kasih lihat ... cepet gak?" tidak memenuhi standar resepsionis hotel."
- **C (`hk5-sonkeigo` | DISTRACTOR):** "Saya periksa SIM milik saya sendiri dulu sekarang."
  - *Feedback:* "[Subjek Terbalik] Staf memeriksa kartu identitas tamu ("Izinkan saya memeriksa kartu identitas Anda")."

#### Turn 2 (`step-open-2`)
- **Guest:** "Apakah pesanan Twin satu malam bayar di hotel saya sudah terlihat?"
- **A (`hk5b-keigo` | CORRECT):** "Ya, {guest_honorific} {guest_name}, pesanan Twin bayar di hotel sudah tercatat."
- **B (`hk5b-baito` | DISTRACTOR):** "Iya {guest_name}, datanya masuk tipe Twin semalam bayar sini ya."
  - *Feedback:* "[Terlalu Kasual] "Bayar sini ya" kurang sopan untuk meja resepsionis."
- **C (`hk5b-wrong-proc` | DISTRACTOR):** "Menginap bayar di hotel wajib tunai saja, kalau tidak pesanan batal."
  - *Feedback:* "[Kesalahan SOP Reservasi] Pesanan bayar di hotel tetap berlaku dan menerima tunai maupun kartu."

#### Turn 3 (`step-calc`)
- **Guest:** "Berapa total biaya Twin Bedroom untuk satu malam?"
- **A (`hk5c-keigo` | CORRECT):** "Biaya Twin Bedroom untuk satu malam totalnya menjadi ¥60,000."
- **B (`hk5c-baito` | DISTRACTOR):** "Tarif semalamnya jadi kena ¥60,000, oke ya?"
  - *Feedback:* "[Terlalu Kasual] Hindari "kena ... oke ya?" di meja resepsionis."
- **C (`hk5c-math-rate` | DISTRACTOR):** "Semalamnya ¥65,000, jadi kami akan menagih jumlah tersebut tunai."
  - *Feedback:* "[Kesalahan Tarif Kamar] Tarif reservasi yang terkonfirmasi adalah ¥60,000 per malam."

#### Turn 4 (`step-calc-2`)
- **Guest:** "Jika saya membayar dengan tunai ¥70,000, berapa uang kembalian saya?"
- **A (`hk5c2-keigo` | CORRECT):** "Dari uang tunai ¥70,000, kembalian tepat Anda adalah ¥10,000."
- **B (`hk5c2-math` | DISTRACTOR):** "Kembalian Anda dari uang tunai ¥70,000 adalah ¥5,000."
  - *Feedback:* "[Kesalahan Hitung Kembalian] ¥70,000 − ¥60,000 = ¥10,000, bukan ¥5,000!"
- **C (`hk5c2-baito` | DISTRACTOR):** "Dipotong dari ¥70,000, susuk baliknya ¥10,000 ya!"
  - *Feedback:* "[Nada Kasir Kasual] "Susuk baliknya" terdengar terlalu santai untuk meja kasir hotel."

#### Turn 5 (`step-2`)
- **Guest:** "Ini uang tunai ¥70,000, silakan lanjutkan proses check-in saya."

#### Turn 6 (`step-3`)
- **Guest:** "(Menunggu kembalian ¥10,000, struk, kartu kunci, serta info onsen/sarapan...)"
- **A (`hk5e-keigo` | CORRECT):** "Ini ¥10,000, struk, dan kunci. Onsen tutup 22:00; sarapan 07:00 1F."
- **B (`hk5e-baito` | DISTRACTOR):** "Kembaliannya ¥10,000 ya! Nih kuncinya sekalian."
  - *Feedback:* "[Info Kurang & Kasual] Lupa menginfokan jam Onsen/Sarapan dan terlalu santai."
- **C (`hk5e-sonkeigo` | DISTRACTOR):** "Saya simpan kembalian ¥10,000 Anda, dan saya tidur sekarang."
  - *Feedback:* "[Subjek & Arah Terbalik] Serahkan kembalian kepada tamu dan ucapkan selamat beristirahat."

#### Turn 7 (`step-close-2`)
- **Guest:** "Apakah saya harus membawa handuk ke Onsen, dan pukul berapa check-out?"
- **A (`hk5e2-keigo` | CORRECT):** "Mohon bawa handuk dari kamar Anda; check-out pukul 11:00."
- **B (`hk5e2-baito` | DISTRACTOR):** "Bawa handuk kamar ya, terus check-out-nya jam 11:00!"
  - *Feedback:* "[Terlalu Kasual] Terlalu singkat dan santai untuk penyampaian prosedur check-out."
- **C (`hk5e2-sonkeigo` | DISTRACTOR):** "Saya sendiri yang bawakan handuk kamar Anda; nikmati istirahat saya."
  - *Feedback:* "[Subjek Terbalik] Minta tamu membawa handuk dari kamar mereka sendiri."

### Template: `scn-hakuba-walkin-late`

#### Turn 1 (`step-1`)
- **Guest:** "Maaf sudah selarut ini! Saya belum punya reservasi—apakah ada kamar Twin Non-Smoking malam ini?"
- **A (`hk6-keigo` | CORRECT):** "Selamat datang di Alps Hotel Hakuba. Twin Non-Smoking tersedia malam ini."
- **B (`hk6-baito` | DISTRACTOR):** "Malam! Kebetulan ada satu Twin Non-Smoking baru kosong tuh!"
  - *Feedback:* "[Terlalu Kasual] Sapaan terdengar terlalu santai untuk meja resepsionis hotel."
- **C (`hk6-wrong-proc` | DISTRACTOR):** "Karena sudah lewat pukul 22:00, pendaftaran walk-in tutup malam ini."
  - *Feedback:* "[Pelanggaran SOP Resepsionis] Selama masih ada kamar Bersih di PMS, tamu walk-in larut malam wajib dibantu dan didaftarkan di PMS!"

#### Turn 2 (`step-open-2`)
- **Guest:** "Untuk mendaftar menginap, apakah cukup menunjukkan identitas?"
- **A (`hk6b-keigo` | CORRECT):** "Bolehkah saya memeriksa paspor untuk mendaftarkan menginap Anda?"
- **B (`hk6b-baito` | DISTRACTOR):** "Boleh pinjam paspornya sebentar buat didata gak?"
  - *Feedback:* "[Terlalu Kasual] "Pinjam ... sebentar ... gak" kurang pantas di meja resepsionis."
- **C (`hk6b-sonkeigo` | DISTRACTOR):** "Saya sendiri menunjukkan paspor saya untuk Anda periksa."
  - *Feedback:* "[Subjek Terbalik] Minta untuk memeriksa paspor tamu."

#### Turn 3 (`step-calc`)
- **Guest:** "Berapa total gabungan untuk satu malam dan uang jaminannya?"
- **A (`hk6c-keigo` | CORRECT):** "Kamar ¥60,000 ditambah deposit ¥20,000 sehingga totalnya ¥80,000."
- **B (`hk6c-math` | DISTRACTOR):** "Satu malam ¥60,000 ditambah deposit ¥20,000 totalnya jadi ¥70,000."
  - *Feedback:* "[Kesalahan Hitung Tagihan] ¥60,000 + ¥20,000 = ¥80,000, bukan ¥70,000!"
- **C (`hk6c-baito` | DISTRACTOR):** "Total sama depositnya kena ¥80,000—aman kan?"
  - *Feedback:* "[Terlalu Kasual] Kurang profesional di meja kasir hotel."

#### Turn 4 (`step-calc-2`)
- **Guest:** "Bisakah saya bayar kartu, dan apakah deposit kembali saat check-out?"
- **A (`hk6c2-keigo` | CORRECT):** "Kami menerima kartu; deposit diselesaikan atau dikembalikan saat check-out."
- **B (`hk6c2-baito` | DISTRACTOR):** "Saya gesek kartunya ya, nanti depositnya balik belakangan!"
  - *Feedback:* "[Terlalu Kasual] "Saya gesek kartunya" kurang menjaga citra profesional hotel."
- **C (`hk6c2-wrong-proc` | DISTRACTOR):** "Deposit ¥20,000 adalah biaya larut malam dan tidak bisa kembali."
  - *Feedback:* "[Kesalahan SOP Deposit] Uang jaminan selalu dikembalikan saat check-out bila tidak terpakai."

#### Turn 5 (`step-2`)
- **Guest:** "Ini paspor dan kartu saya. Maaf berkunjung mendadak—tolong proses check-in saya."

#### Turn 6 (`step-3`)
- **Guest:** "(Menunggu kartu kunci, struk, dan jam buka Onsen pagi...)"
- **A (`hk6e-keigo` | CORRECT):** "Ini paspor, struk, dan kunci. Onsen pagi buka pukul 06:00–10:00."
- **B (`hk6e-baito` | DISTRACTOR):** "Nih kuncinya! Onsen pagi mulai buka jam 6 ya!"
  - *Feedback:* "[Terlalu Kasual] Bahasa terlalu santai untuk resepsionis malam."
- **C (`hk6e-sonkeigo` | DISTRACTOR):** "Kuncinya saya simpan, dan jam 6 pagi saya yang mandi."
  - *Feedback:* "[Subjek & Arah Terbalik] Staf menyerahkan kunci ke tamu dan memberi tahu jam Onsen."

#### Turn 7 (`step-close-2`)
- **Guest:** "Bagaimana aturan handuk Onsen, jam sarapan, dan waktu check-out?"
- **A (`hk6e2-keigo` | CORRECT):** "Bawa handuk kamar ke Onsen; sarapan 07:00 1F, check-out 11:00."
- **B (`hk6e2-baito` | DISTRACTOR):** "Handuk kamar, makan jam 7, terus check-out-nya jam 11:00 ya!"
  - *Feedback:* "[Terlalu Kasual] "Makan jam 7" terdengar kurang rapi."
- **C (`hk6e2-sonkeigo` | DISTRACTOR):** "Saya sendiri akan beristirahat nyaman di kamar Anda malam ini."
  - *Feedback:* "[Subjek Terbalik] Doakan tamu beristirahat dengan nyaman."

## Shift 11

### Template: `scn-hakuba-checkout-extras`

#### Turn 1 (`step-1`)
- **Guest:** "Selamat pagi. Saya {guest_name} dari Kamar 403, dan saya ingin check-out sekarang."
- **A (`hk7-keigo` | CORRECT):** "Selamat pagi, {guest_honorific} {guest_name}. Boleh saya terima kunci dan cek tagihan?"
- **B (`hk7-sonkeigo` | DISTRACTOR):** "Saya kembalikan kunci kamar kepada Anda untuk memeriksa tagihan tambahan."
  - *Feedback:* "[Arah Kalimat Terbalik] Tamu mengembalikan kunci kepada staf dan staf memeriksa tagihan di PMS."
- **C (`hk7-wrong-proc` | DISTRACTOR):** "Karena kamar sudah pre-paid, tidak ada tagihan—silakan langsung pergi."
  - *Feedback:* "[Pelanggaran SOP Kasir] Selalu cek tagihan kamar (Makan Malam & Rental Ski) di PMS sebelum melepas tamu pre-paid!"

#### Turn 2 (`step-open-2`)
- **Guest:** "Kamar saya pre-paid, jadi apakah ada hal lain selain makan malam dan ski?"
- **A (`hk7b-keigo` | CORRECT):** "Apakah ada pemakaian kamar lainnya seperti fasilitas minibar?"
- **B (`hk7b-baito` | DISTRACTOR):** "Kalau minibar, gak minum apa-apa dari situ kan ya?"
  - *Feedback:* "[Terlalu Kasual] Gaya bahasa kurang sopan saat mengonfirmasi pemakaian minibar."
- **C (`hk7b-sonkeigo` | DISTRACTOR):** "Apakah saya sendiri memakai minibar tersebut?"
  - *Feedback:* "[Subjek Terbalik] Tanyakan dengan sopan apakah tamu menggunakan minibar."

#### Turn 3 (`step-calc`)
- **Guest:** "Digabungkan, berapa total biaya makan malam restoran dan sewa ski?"
- **A (`hk7c-keigo` | CORRECT):** "Makan malam ¥12,000 dan sewa ski ¥8,500, totalnya ¥20,500."
- **B (`hk7c-math` | DISTRACTOR):** "Makan malam ¥12,000 dan sewa ski ¥8,500, totalnya menjadi ¥19,500."
  - *Feedback:* "[Kesalahan Hitung Kasir] ¥12,000 + ¥8,500 = ¥20,500, bukan ¥19,500!"
- **C (`hk7c-baito` | DISTRACTOR):** "Biaya tambahannya jadi ¥20,500 nih—cocok gak?"
  - *Feedback:* "[Terlalu Kasual] "Jadi ¥20,500 nih—cocok gak?" terdengar tidak profesional."

#### Turn 4 (`step-calc-2`)
- **Guest:** "Bisa selesaikan pembayaran dengan kartu kredit yang terdaftar?"
- **A (`hk7c2-keigo` | CORRECT):** "Ya, akan kami bebankan ke kartu kredit yang terdaftar."
- **B (`hk7c2-baito` | DISTRACTOR):** "Boleh saya gesek langsung kartu biasanya sekarang ya?"
  - *Feedback:* "[Terlalu Kasual] "Kartu biasanya" dan "gesek langsung" kurang rapi."
- **C (`hk7c2-sonkeigo` | DISTRACTOR):** "Saya sendiri yang akan membayar dengan kartu kredit Anda."
  - *Feedback:* "[Subjek Terbalik] Staf memproses kartu milik tamu, bukan membayar sendiri."

#### Turn 5 (`step-2`)
- **Guest:** "Silakan proses pembayaran ¥20,500 memakai kartu kredit ini."

#### Turn 6 (`step-3`)
- **Guest:** "(Menunggu struk, pertanyaan kesan menginap, dan salam perpisahan...)"
- **A (`hk7e-keigo` | CORRECT):** "Ini struk Anda. Bagaimana pengalaman menginapnya? Kami nantikan kembali."
- **B (`hk7e-baito` | DISTRACTOR):** "Nih struknya! Makasih udah mampir belanja di toko kami hari ini!"
  - *Feedback:* "[Kesalahan Istilah] Mengatakan "belanja di toko kami" cocok untuk toko/restoran, bukan hotel! Gunakan "menginap bersama kami.""
- **C (`hk7e-sonkeigo` | DISTRACTOR):** "Ini struk Anda. Pengalaman menginap saya sendiri sangat menyenangkan."
  - *Feedback:* "[Subjek Terbalik] Tanyakan kesan menginap tamu ("Bagaimana pengalaman menginap Anda?"), bukan cerita tentang staf."

### Template: `scn-hakuba-checkout-partial-refund`

#### Turn 1 (`step-1`)
- **Guest:** "Selamat pagi, saya {guest_name} dari Kamar 504. Saya titip deposit saat check-in, dan ingin check-out sekarang."
- **A (`hk8-keigo` | CORRECT):** "Selamat pagi, {guest_honorific} {guest_name}. Boleh saya terima kunci untuk penyelesaian?"
- **B (`hk8-baito` | DISTRACTOR):** "Sini saya intip dulu depositnya—lempar kuncinya dong?"
  - *Feedback:* "[Terlalu Kasual] "Intip dulu" dan "lempar kuncinya dong" tidak pantas untuk staf resepsionis."
- **C (`hk8-wrong-proc` | DISTRACTOR):** "Karena ada tagihan tambahan, seluruh deposit ¥40,000 dianggap hangus."
  - *Feedback:* "[Pelanggaran SOP Deposit] Hanya pemakaian aktual (¥15,000) yang dipotong dari deposit—jangan pernah menghanguskan seluruhnya!"

#### Turn 2 (`step-open-2`)
- **Guest:** "Jika ada tagihan tambahan, bagaimana penyelesaian deposit ¥40,000 saya?"
- **A (`hk8b-keigo` | CORRECT):** "Kami potong pemakaian aktual dari deposit ¥40,000 dan kembalikan sisanya."
- **B (`hk8b-baito` | DISTRACTOR):** "Kami potong yang dipakai aja terus balikin uang sisanya."
  - *Feedback:* "[Terlalu Kasual] "Yang dipakai aja terus balikin" kurang halus untuk layanan resepsionis."
- **C (`hk8b-sonkeigo` | DISTRACTOR):** "Setelah dipotong, Anda kembalikan sisanya ke saya."
  - *Feedback:* "[Subjek Terbalik] Pihak hotel yang mengembalikan sisa saldo kepada tamu."

#### Turn 3 (`step-calc`)
- **Guest:** "Setelah memotong restoran ¥11,000 dan ski ¥4,000 dari ¥40,000, berapa refund-nya?"
- **A (`hk8c-keigo` | CORRECT):** "Dikurangi tagihan ¥15,000 (¥11,000 + ¥4,000), refund Anda ¥25,000."
- **B (`hk8c-math` | DISTRACTOR):** "Mengurangi ¥15,000 dari ¥40,000 menyisakan refund sebesar ¥15,000."
  - *Feedback:* "[Kesalahan Hitung Refund] ¥40,000 − (¥11,000 + ¥4,000) = ¥40,000 − ¥15,000 = ¥25,000, bukan ¥15,000!"
- **C (`hk8c-baito` | DISTRACTOR):** "Jadi uang baliknya jatuh di angka ¥25,000 ya, oke?"
  - *Feedback:* "[Terlalu Kasual] "Uang baliknya" kurang profesional di meja kasir hotel."

#### Turn 4 (`step-calc-2`)
- **Guest:** "Bisakah cetak struk rincian penyelesaian bersama refund ¥25,000?"
- **A (`hk8c2-keigo` | CORRECT):** "Ya, kami siapkan refund ¥25,000 dan struk rincian Anda segera."
- **B (`hk8c2-baito` | DISTRACTOR):** "Nanti struknya juga diprint sekalian, tunggu bentar ya."
  - *Feedback:* "[Terlalu Kasual] "Tunggu bentar ya" kurang mencerminkan kesopanan hotel."
- **C (`hk8c2-wrong-proc` | DISTRACTOR):** "Kami tidak mencetak struk refund—hanya konfirmasi lisan saja."
  - *Feedback:* "[Pelanggaran SOP Kasir] Setiap penyelesaian refund wajib menerbitkan struk refund di PMS."

#### Turn 5 (`step-2`)
- **Guest:** "Tolong proses refund ¥25,000 beserta struk rinciannya."

#### Turn 6 (`step-3`)
- **Guest:** "(Menunggu refund ¥25,000, struk, dan salam perpisahan...)"
- **A (`hk8e-keigo` | CORRECT):** "Ini ¥25,000 dan struk Anda. Bagaimana pengalaman menginapnya? Terima kasih."
- **B (`hk8e-baito` | DISTRACTOR):** "Nih ¥25,000 baliknya! Struknya sekalian, hati-hati di jalan!"
  - *Feedback:* "[Terlalu Santai] Nada terlalu santai dan lupa menanyakan kesan menginap tamu."
- **C (`hk8e-sonkeigo` | DISTRACTOR):** "Saya terima dengan senang hati ¥25,000 dari Anda—selamat jalan."
  - *Feedback:* "[Arah Kalimat Terbalik] Anda menyerahkan refund ¥25,000 kepada tamu, bukan menerimanya."

## Shift 12

### Template: `scn-hakuba-checkout-full-refund`

#### Turn 1 (`step-1`)
- **Guest:** "Selamat pagi. Saya {guest_name} dari Kamar 603, mau check-out. Saya tidak memakai layanan berbayar tambahan selama menginap."
- **A (`hk9-keigo` | CORRECT):** "Selamat pagi, {guest_honorific} {guest_name}. Boleh saya terima kunci kamar Anda?"
- **B (`hk9-baito` | DISTRACTOR):** "Sini saya ambil kuncinya dulu bentar!"
  - *Feedback:* "[Terlalu Kasual] "Sini saya ambil kuncinya dulu bentar!" kurang pantas di meja resepsionis hotel."
- **C (`hk9-sonkeigo` | DISTRACTOR):** "Ini, saya dengan sopan menyerahkan kembali kunci Anda."
  - *Feedback:* "[Arah Kalimat Terbalik] Saat check-out, staf menerima kunci kamar dari tamu."

#### Turn 2 (`step-open-2`)
- **Guest:** "Ini kuncinya. Jadi bagaimana penyelesaian uang jaminan saya?"
- **A (`hk9o2-keigo` | CORRECT):** "Apakah Anda memakai minibar atau extra? Saya cek tagihan Anda sekarang."
- **B (`hk9o2-baito` | DISTRACTOR):** "Kalau gak beli apa-apa, saya gak usah ngecek lagi deh!"
  - *Feedback:* "[Melewatkan Verifikasi] Jangan pernah berasumsi tanpa mengecek tagihan di sistem PMS."
- **C (`hk9o2-sonkeigo` | DISTRACTOR):** "Apakah saya sendiri memakai minibar atau tidak?"
  - *Feedback:* "[Subjek Keliru] Tanyakan dengan sopan kepada tamu apakah ada pemakaian minibar atau biaya tambahan."

#### Turn 3 (`step-calc`)
- **Guest:** "Tanpa biaya tambahan apa pun, berapa deposit dua malam yang dikembalikan?"
- **A (`hk9c-keigo` | CORRECT):** "Tanpa biaya tambahan, kami kembalikan penuh deposit ¥40,000 Anda."
- **B (`hk9c-math` | DISTRACTOR):** "Setelah dipotong biaya admin, refund Anda menjadi ¥20,000."
  - *Feedback:* "[Kesalahan SOP Deposit] Bila tagihan tambahan nol (¥0), deposit ¥40,000 WAJIB dikembalikan 100% penuh tanpa potongan apa pun!"
- **C (`hk9c-baito` | DISTRACTOR):** "Duitnya utuh balik semua jadi ¥40,000 ya—oke kan?"
  - *Feedback:* "[Terlalu Kasual] Tidak profesional saat mengonfirmasi pengembalian penuh ¥40,000."

#### Turn 4 (`step-calc-2`)
- **Guest:** "Penuh ¥40,000! Bisa proses refund sekarang dan cetak struknya?"
- **A (`hk9c2-keigo` | CORRECT):** "Ya, saya proses refund penuh dan cetak struk rincian sekarang."
- **B (`hk9c2-baito` | DISTRACTOR):** "Bagian refund-nya agak lama nih—mau nunggu bentar gak?"
  - *Feedback:* "[Terlalu Kasual & Lambat] Hindari menunda tamu tanpa alasan; proses refund dan struk segera."
- **C (`hk9c2-wrong` | DISTRACTOR):** "Sesuai kebijakan hotel, kami tidak cetak struk untuk refund penuh."
  - *Feedback:* "[Pelanggaran SOP Struk] Setiap transaksi refund wajib menerbitkan struk refund di PMS."

#### Turn 5 (`step-2`)
- **Guest:** "Silakan proses refund penuh ¥40,000 dan cetak struknya."

#### Turn 6 (`step-3`)
- **Guest:** "(Menunggu refund penuh ¥40,000, struk, dan salam perpisahan...)"
- **A (`hk9e-keigo` | CORRECT):** "Ini refund ¥40,000 dan struk Anda. Semoga perjalanan pulang Anda aman."
- **B (`hk9e-baito` | DISTRACTOR):** "Nih ¥40,000-nya balik! Makasih udah belanja di sini!"
  - *Feedback:* "[Kesalahan Istilah] Jangan pernah mengatakan "belanja di sini" kepada tamu hotel; gunakan "menginap bersama kami"."
- **C (`hk9e-sonkeigo` | DISTRACTOR):** "Saya terima ¥40,000 dari Anda dan mohon Anda tidak kembali."
  - *Feedback:* "[Kata & Arah Keliru] Jangan membalik siapa yang menerima refund, dan jangan pernah melarang tamu kembali!"

### Template: `scn-hakuba-luggage-transport`

#### Turn 1 (`step-1`)
- **Guest:** "Permisi, saya ingin jalan-jalan di Desa Hakuba sebelum kereta sore. Boleh titip koper dan tanya halte shuttle ke Stasiun Hakuba?"
- **A (`hk10-keigo` | CORRECT):** "Tentu, kami senang menyimpan bagasi Anda gratis di meja resepsionis."
- **B (`hk10-sonkeigo` | DISTRACTOR):** "Anda jaga tas saya sementara saya jalan-jalan dulu ya."
  - *Feedback:* "[Subjek Terbalik] Staf menyimpan bagasi tamu di resepsionis dengan sopan."
- **C (`hk10-wrong-proc` | DISTRACTOR):** "Kami tidak bisa titip tas setelah check-out; pakai loker stasiun saja."
  - *Feedback:* "[Pelanggaran SOP Pelayanan] Hotel menyediakan penitipan bagasi gratis bagi tamu yang check-out di hari yang sama! Catat di PMS."

#### Turn 2 (`step-open-2`)
- **Guest:** "Penitipan gratis membantu sekali! Di mana halte shuttle Stasiun Hakuba?"
- **A (`hk10o2-keigo` | CORRECT):** "Di luar pintu utama sebelah kanan, tiap 30 menit. Boleh cek ID?"
- **B (`hk10o2-baito` | DISTRACTOR):** "Tepat di luar pintu! Boleh lihat paspornya sekalian gak?"
  - *Feedback:* "[Terlalu Kasual & Info Kurang] Sebutkan sisi kanan pintu masuk utama dan jadwal keberangkatan tiap 30 menit."
- **C (`hk10o2-wrong` | DISTRACTOR):** "Shuttle berangkat tiap jam dari pintu belakang; tidak perlu cek ID."
  - *Feedback:* "[Info Keliru & SOP] Shuttle berangkat tiap 30 menit dari sisi kanan pintu utama, dan titip bagasi wajib verifikasi ID di PMS."

#### Turn 3 (`step-2`)
- **Guest:** "Ini paspor saya. Saya akan kembali mengambilnya sekitar 15:00, terima kasih!"

#### Turn 4 (`step-3`)
- **Guest:** "(Menunggu pengembalian paspor dan tiket klaim bagasi...)"
- **A (`hk10e-keigo` | CORRECT):** "Ini paspor dan tiket klaim bagasi Anda kembali."
- **B (`hk10e-baito` | DISTRACTOR):** "Nih paspor sama kertas klaimnya—awas jangan sampai hilang ya!"
  - *Feedback:* "[Terlalu Kasual] "Awas jangan sampai hilang ya!" kurang profesional di meja concierge hotel."
- **C (`hk10e-sonkeigo` | DISTRACTOR):** "Saya terima tiket ini dari Anda dan akan saya bawa pulang sendiri."
  - *Feedback:* "[Arah Kalimat Terbalik] Serahkan tiket klaim bagasi kepada tamu agar dapat mengambil kopernya nanti."

#### Turn 5 (`step-close-2`)
- **Guest:** "Saat saya kembali pukul 15:00, apa yang harus ditunjukkan untuk ambil tas?"
- **A (`hk10e2-keigo` | CORRECT):** "Mohon tunjukkan tiket klaim ini saat kembali. Selamat berkeliling Hakuba!"
- **B (`hk10e2-baito` | DISTRACTOR):** "Saya hapal muka Anda kok, gak usah pakai tiket! Have fun!"
  - *Feedback:* "[Pelanggaran SOP & Terlalu Kasual] Selalu minta tamu menunjukkan tiket klaim saat pengambilan daripada mengandalkan ingatan."
- **C (`hk10e2-sonkeigo` | DISTRACTOR):** "Pukul 15:00 saya sendiri yang kembali ke sini, jadi tunggu saya ya."
  - *Feedback:* "[Subjek Terbalik] Tamu yang kembali pukul 15:00 untuk mengambil bagasi, bukan staf."

### Template: `scn-hakuba-onsen-facility`

#### Turn 1 (`step-1`)
- **Guest:** "Permisi, saya {guest_name} di Kamar 401. Saya mau ke Onsen 2F—apakah handuk disediakan di ruang ganti? Kartu kunci saya juga tidak bisa buka loker ski 1F."
- **A (`hk11-keigo` | CORRECT):** "Mohon maaf atas kendalanya. Silakan bawa handuk dari kamar ke Onsen 2F."
- **B (`hk11-baito` | DISTRACTOR):** "Soal handuk bawa aja dari kamar ya—oke?"
  - *Feedback:* "[Lupa Minta Maaf & Kasual] Lupa meminta maaf atas kendala kunci loker dan berbicara terlalu santai."
- **C (`hk11-wrong-proc` | DISTRACTOR):** "Handuk berlimpah di Onsen; tunggu besok saja untuk lokernya."
  - *Feedback:* "[Info Keliru & SOP Buruk] Di ALPS HOTEL HAKUBA, tamu harus membawa handuk dari kamar ke Onsen 2F, dan kendala kunci harus ditangani segera!"

#### Turn 2 (`step-open-2`)
- **Guest:** "Paham, saya bawa handuk kamar. Bagaimana dengan loker ski 1F saya?"
- **A (`hk11o2-keigo` | CORRECT):** "Kami terbitkan ulang kunci Anda segera—boleh cek ID berfoto Anda?"
- **B (`hk11o2-baito` | DISTRACTOR):** "Sini SIM-nya, nanti biasanya langsung bener sendiri."
  - *Feedback:* "[Terlalu Kasual & Tidak Pasti] Hindari tebakan samar; minta kartu identitas dengan sopan untuk menerbitkan ulang kunci."
- **C (`hk11o2-wrong` | DISTRACTOR):** "Tidak perlu ID—saya pinjamkan saja kunci master staf kami."
  - *Feedback:* "[Pelanggaran Keamanan] Jangan pernah menyerahkan kunci master staf atau melewati verifikasi ID saat menerbitkan ulang kunci kamar."

#### Turn 3 (`step-2`)
- **Guest:** "Ini SIM saya. Tolong terbitkan ulang kartu kunci agar membuka loker 1F juga."

#### Turn 4 (`step-3`)
- **Guest:** "(Menunggu kartu kunci pengganti yang tersinkron dan pengembalian SIM...)"
- **A (`hk11e-keigo` | CORRECT):** "Ini SIM dan kartu kunci tersinkron Anda; kartu lama sudah nonaktif."
- **B (`hk11e-baito` | DISTRACTOR):** "Nih kartu kunci barunya—harusnya sih kebuka!"
  - *Feedback:* "[Info Kurang] Lupa mengonfirmasi bahwa kartu sebelumnya telah dinonaktifkan dan kalimatnya terlalu singkat."
- **C (`hk11e-wrong` | DISTRACTOR):** "Ini kunci baru—tetap pakai kartu lama sebagai cadangan ya."
  - *Feedback:* "[Kesalahan SOP Kunci] Menerbitkan ulang kunci otomatis menonaktifkan kartu lama demi keamanan tamu."

#### Turn 5 (`step-close-2`)
- **Guest:** "Lega sekali! Omong-omong, pukul berapa Onsen tutup malam ini?"
- **A (`hk11e2-keigo` | CORRECT):** "Onsen buka hingga pukul 22:00. Selamat berendam dan bersantai!"
- **B (`hk11e2-baito` | DISTRACTOR):** "Onsennya tutup jam 22:00 ya, jangan lupa lihat jam."
  - *Feedback:* "[Terlalu Kasual] "Jangan lupa lihat jam" terdengar ketus untuk tamu hotel."
- **C (`hk11e2-sonkeigo` | DISTRACTOR):** "Saya duluan berendam di Onsen 2F ya."
  - *Feedback:* "[Subjek Terbalik] Doakan tamu menikmati pemandian Onsen, bukan diri Anda sendiri."