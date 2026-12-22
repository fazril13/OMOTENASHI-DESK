import { GuestScenario } from '../types/game';
import { cleanEmbeddedJapaneseTerms } from '../utils/i18n';

export interface ChoiceIndonesianBundle {
  textPlayId: string;
  guestReplyPlayId?: string;
  mistakeExplanationPlayId?: string;
  recommendedPlayId?: string;
}

export interface StepIndonesianBundle {
  guestLinePlayId: string;
  pmsPromptHintPlayId?: string;
  choices?: Record<string, ChoiceIndonesianBundle>;
}

export interface ScenarioIndonesianBundle {
  titlePlayId: string;
  memoSummaryPlayId?: string;
  docNotesPlayId?: string;
  missingReasonPlayId?: string;
  resNotesPlayId?: string[];
  roomPlanLabelPlayId?: string;
  resRoomPlanLabelsPlayId?: string[];
  lostItemDescPlayId?: string;
  steps: Record<string, StepIndonesianBundle>;
  keyPhrases: Array<{
    phrasePlayId: string;
    contextPlayId: string;
  }>;
}

export const SCENARIO_INDONESIAN_PLAYABLE: Record<string, ScenarioIndonesianBundle> = {
  'scn-smooth-checkin': {
    titlePlayId: 'Check-In Standar (Tamu Bisnis)',
    memoSummaryPlayId:
      'Check-in standar tamu bisnis dengan kamar Single Non-Smoking (1 malam, ¥9,800). Verifikasi kartu identitas, berikan kamar Single Non-Smoking bersih, proses pembayaran Kartu, dan cetak struk.',
    docNotesPlayId: 'Residen Tokyo · Perjalanan Bisnis',
    resNotesPlayId: ['Single · Non-Smoking · 1 Malam'],
    steps: {
      'step-1': {
        guestLinePlayId: 'Selamat malam. Saya {guest_name}, ingin check-in hari ini.',
        choices: {
          'c1-keigo': {
            textPlayId: 'Selamat malam, {guest_honorific} {guest_name}. Terima kasih telah menunggu.',
            guestReplyPlayId: 'Ya, mohon bantuannya untuk reservasi saya.',
          },
          'c1-baito': {
            textPlayId: 'Halo {guest_name}! Udah punya booking di sini belum ya?',
            guestReplyPlayId: 'Oh, sudah... saya sudah punya reservasi.',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] Menyapa tamu dengan "Halo" dan "Udah punya booking belum ya?" terdengar seperti obrolan santai, bukan standar resepsionis hotel.',
            recommendedPlayId: 'Selamat malam, {guest_honorific} {guest_name}. Terima kasih telah menunggu.',
          },
          'c1-sonkeigo-mix': {
            textPlayId: 'Salam hormat, {guest_honorific} {guest_name}. Saya siap melayani diri saya sendiri.',
            guestReplyPlayId: 'Permisi? Ya, silakan diproses saja.',
            mistakeExplanationPlayId:
              '[Kaku & Subjek Terbalik] Ungkapan berlebihan dan merujuk diri sendiri terdengar janggal. Gunakan bahasa hotel yang hangat dan jelas.',
            recommendedPlayId: 'Selamat datang, {guest_honorific} {guest_name}. Saya periksa reservasi Anda segera.',
          },
        },
      },
      'step-open-2': {
        guestLinePlayId: 'Apakah ada dokumen yang diperlukan untuk memeriksa reservasi saya?',
        choices: {
          'c1b-keigo': {
            textPlayId: 'Baik, untuk verifikasi, bolehkah saya memeriksa kartu identitas Anda?',
            guestReplyPlayId: 'Ya, ini kartu saya. Terima kasih banyak.',
          },
          'c1b-sop-context': {
            textPlayId: 'Nomor reservasi Anda sudah tercatat, jadi cukup sebutkan nama saja.',
            guestReplyPlayId: 'Oh... apakah tidak perlu melihat kartu identitas saya?',
            mistakeExplanationPlayId:
              '[Pelanggaran SOP Verifikasi ID] Saat check-in, staf wajib meminta dan mencocokkan kartu identitas tamu.',
            recommendedPlayId: 'Mohon maaf, bolehkah saya melihat kartu identitas Anda untuk verifikasi?',
          },
          'c1b-sonkeigo-mix': {
            textPlayId: 'Baik, saya akan periksa identitas milik saya sendiri dulu.',
            guestReplyPlayId: 'Permisi? Pokoknya ini kartu identitas saya.',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Staf memeriksa kartu identitas milik tamu ("Bolehkah saya memeriksa kartu identitas Anda?"), bukan milik staf sendiri.',
            recommendedPlayId: 'Bolehkah saya memverifikasi kartu identitas Anda?',
          },
        },
      },
      'step-calc': {
        guestLinePlayId:
          'Saya memesan kamar Single Non-Smoking untuk satu malam. Berapa total tagihan saya?',
        choices: {
          'c2-calc-keigo': {
            textPlayId: 'Baik, Anda memesan kamar Single Non-Smoking satu malam; totalnya ¥9,800.',
            guestReplyPlayId: 'Dimengerti. Jadi totalnya ¥9,800 ya.',
          },
          'c2-calc-math': {
            textPlayId: 'Kamar Single Non-Smoking untuk satu malam totalnya ¥14,800.',
            guestReplyPlayId:
              'Tunggu, ¥14,800 untuk satu malam di Single? Bukannya itu tarif Double?',
            mistakeExplanationPlayId:
              '[Kesalahan Hitung Tarif] Tarif kamar Single ¥9,800/malam, sedangkan ¥14,800 adalah tarif kamar Double. Selalu periksa kembali tipe kamar di PMS.',
            recommendedPlayId: 'Biaya menginap satu malam di kamar Single adalah ¥9,800.',
          },
          'c2-calc-baito': {
            textPlayId: 'Jadi yang kamar Single-nya kena ¥9,800 ya, oke?',
            guestReplyPlayId: 'Eh... iya, silakan lanjutkan pembayarannya.',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] Kata "kena" dan "ya, oke?" kurang profesional saat menyampaikan tarif resmi hotel.',
            recommendedPlayId: 'Biaya kamar untuk satu malam adalah ¥9,800.',
          },
        },
      },
      'step-calc-2': {
        guestLinePlayId: 'Bisakah saya melakukan pembayarannya sekarang?',
        choices: {
          'c2b-keigo': {
            textPlayId: 'Tentu. Metode pembayaran apa yang ingin Anda gunakan?',
            guestReplyPlayId: 'Saya ingin membayar menggunakan kartu kredit.',
          },
          'c2b-sop': {
            textPlayId: 'Kami hanya menerima tunai. Silakan bayar ¥9,800 di muka.',
            guestReplyPlayId: 'Lho, tidak terima kartu? Tolong pakai kartu kredit.',
            mistakeExplanationPlayId:
              '[Pelanggaran SOP Kasir] Hotel menerima Kartu Kredit dan Tunai. Jangan pernah menolak pembayaran kartu kredit yang sah.',
            recommendedPlayId: 'Metode pembayaran apa yang ingin Anda gunakan hari ini?',
          },
          'c2b-assumption': {
            textPlayId: 'Pakai kartu kredit saja ya, saya proses di mesin sekarang.',
            guestReplyPlayId: 'Oh... kartu boleh saja, tapi seharusnya ditanya dulu.',
            mistakeExplanationPlayId:
              '[Kurang Konfirmasi] Jangan berasumsi soal metode pembayaran; tanyakan pilihan tamu terlebih dahulu.',
            recommendedPlayId: 'Metode pembayaran apa yang ingin Anda gunakan hari ini?',
          },
        },
      },
      'step-2': {
        guestLinePlayId: 'Dengan kartu kredit saja. Terima kasih sudah membantu check-in saya.',
        pmsPromptHintPlayId:
          'Buka PMS: Verifikasi ID di Verifikasi ID, pilih kamar Single Non-Smoking bersih di Rak Kamar, lalu proses pembayaran Kartu ¥9,800 & cetak struk di Kasir.',
      },
      'step-3': {
        guestLinePlayId: '(Menunggu staf menyerahkan struk dan kunci kamar...)',
        choices: {
          'c3-keigo': {
            textPlayId: 'Berikut struk dan kunci kamar Anda. Nomor kamar tertera di sampulnya.',
            guestReplyPlayId: 'Baik, sudah terlihat. Di mana lokasi liftnya?',
          },
          'c3-sop-privacy': {
            textPlayId: 'Ini kunci kamar 301. Silakan langsung ke kamar, pemeriksaan data bisa nanti.',
            guestReplyPlayId:
              'Oh, saya kurang nyaman nomor kamar disebut keras-keras... Di mana liftnya?',
            mistakeExplanationPlayId:
              '[Pelanggaran SOP Privasi & Check-in] Dilarang menyebut nomor kamar dengan suara keras di lobi serta dilarang menyerahkan kunci sebelum verifikasi selesai.',
            recommendedPlayId: 'Ini kunci kamar Anda. Nomor kamar tertera di dalam sampul.',
          },
          'c3-direction': {
            textPlayId: 'Saya menerima struk pembayaran dan kunci kamar Anda.',
            guestReplyPlayId: 'Lho? Bukannya Anda yang menyerahkan struk dan kunci kepada saya?',
            mistakeExplanationPlayId:
              '[Arah Terbalik] Anda sedang menyerahkan struk dan kunci kepada tamu, bukan menerimanya.',
            recommendedPlayId: 'Ini struk dan kunci kamar Anda. Nomor kamar tertera di sampul kunci.',
          },
        },
      },
      'step-close-2': {
        guestLinePlayId: 'Kalau boleh tahu liftnya di sebelah mana ya?',
        choices: {
          'c3b-keigo': {
            textPlayId: 'Lift berada di sebelah kiri Anda. Selamat beristirahat dengan nyaman.',
            guestReplyPlayId: 'Terima kasih banyak. Pelayanan Anda sangat ramah dan membantu!',
          },
          'c3b-time-sop': {
            textPlayId: 'Lift berada di sebelah kiri. Layanan sarapan sudah selesai sekarang.',
            guestReplyPlayId: 'Oh begitu... saya tadi hanya bertanya lokasi lift saja.',
            mistakeExplanationPlayId:
              '[Konteks Kurang Tepat] Jawab pertanyaan lift dengan jelas tanpa info tambahan yang tidak relevan saat check-in.',
            recommendedPlayId: 'Lift berada di sebelah kiri. Silakan beristirahat dengan nyaman.',
          },
          'c3b-sonkeigo-mix': {
            textPlayId: 'Lift di kiri Anda. Silakan saya yang beristirahat.',
            guestReplyPlayId: 'Oh, di sebelah kiri berarti. Terima kasih.',
            mistakeExplanationPlayId:
              '[Arahan Janggal] Gunakan kalimat jelas "Lift berada di sebelah kiri Anda" untuk fasilitas hotel tetap.',
            recommendedPlayId: 'Lift berada di sebelah kiri Anda.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phrasePlayId: 'Bolehkah saya melihat kartu identitas Anda untuk verifikasi?',
        contextPlayId: 'Meminta kartu identitas tamu dengan sopan di meja resepsionis',
      },
      {
        phrasePlayId: 'Ini kunci kamar Anda; nomor kamar tertera di dalamnya.',
        contextPlayId: 'Menyerahkan kunci kamar sambil menjaga privasi nomor kamar',
      },
    ],
  },

  'scn-anomaly-typo': {
    titlePlayId: 'Anomali Reservasi (Salah Eja & Double Booking)',
    memoSummaryPlayId:
      'Anomali reservasi: duplikat sistem OTA (Double Booking) dan salah ketik nama (CATER vs CARTER). Batalkan duplikat di Daftar Reservasi, laporkan ketidaksesuaian di Verifikasi ID, dan berikan kamar Double Non-Smoking bersih.',
    docNotesPlayId: 'Paspor Asli Valid · Cocokkan Ejaan Nama',
    resNotesPlayId: [
      'OTA Pre-paid · Cek ejaan nama dengan teliti!',
      'Entri duplikat sistem OTA (Double Booking)',
    ],
    steps: {
      'step-1': {
        guestLinePlayId:
          'Permisi, saya {guest_name}. Saya memesan kamar Double Non-Smoking untuk dua malam.',
        choices: {
          'c1-keigo': {
            textPlayId: 'Selamat datang, {guest_honorific} {guest_name}. Izinkan saya memeriksa reservasi Anda.',
            guestReplyPlayId: 'Ya, silakan diperiksa.',
          },
          'c1-sop-context': {
            textPlayId: 'Selamat datang. Hari ini proses check-out Anda ya?',
            guestReplyPlayId: 'Bukan, saya baru datang untuk check-in reservasi saya...',
            mistakeExplanationPlayId:
              '[Salah Konteks] Tamu datang untuk check-in, bukan check-out. Cek status tamu di PMS sebelum menyapa.',
            recommendedPlayId: 'Selamat datang, {guest_honorific} {guest_name}. Izinkan saya memeriksa reservasi Anda.',
          },
          'c1-sonkeigo-mix': {
            textPlayId: 'Izinkan saya mencocokkan nama yang Anda klaim tadi.',
            guestReplyPlayId: 'Permisi? Nama saya {guest_name}.',
            mistakeExplanationPlayId:
              '[Kaku & Tidak Alami] Kata seperti "klaim" terdengar canggung. Gunakan kalimat sambutan hotel yang hangat.',
            recommendedPlayId: 'Baik, {guest_honorific} {guest_name}. Saya segera mencari data reservasi Anda.',
          },
        },
      },
      'step-open-2': {
        guestLinePlayId: 'Apakah saya perlu menunjukkan dokumen identitas sekarang?',
        choices: {
          'c1b-keigo': {
            textPlayId: 'Ya, silakan. Bolehkah saya memeriksa paspor Anda untuk verifikasi?',
            guestReplyPlayId: 'Tentu. Ini paspor saya.',
          },
          'c1b-time-baito': {
            textPlayId: 'Apakah saya sudah menerima paspor Anda tadi ya?',
            guestReplyPlayId: 'Belum, saya belum memberikannya. Ini paspor saya.',
            mistakeExplanationPlayId:
              '[Salah Bentuk Waktu] Hindari kata lampau \'tadi\' saat baru meminta paspor tamu sekarang.',
            recommendedPlayId: 'Mohon maaf, bolehkah saya melihat paspor Anda untuk verifikasi?',
          },
          'c1b-sonkeigo-mix': {
            textPlayId: 'Saya akan mengecek paspor saya sendiri sekarang.',
            guestReplyPlayId: 'Permisi? Pokoknya ini paspor saya.',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Minta untuk melihat paspor tamu ("Bolehkah saya memeriksa paspor Anda?").',
            recommendedPlayId: 'Bolehkah saya memeriksa paspor Anda?',
          },
        },
      },
      'step-2': {
        guestLinePlayId: 'Saya sudah membayar online lewat situs booking. Apakah semua sudah beres?',
        pmsPromptHintPlayId:
          'Cek PMS: (1) Batalkan duplikat di Daftar Reservasi, (2) Laporkan salah eja (CATER vs CARTER) di Verifikasi ID, (3) Berikan kamar Double Non-Smoking bersih di Rak Kamar.',
      },
      'step-3': {
        guestLinePlayId: '(Menunggu penjelasan perbaikan data reservasi...)',
        choices: {
          'c3-keigo': {
            textPlayId: 'Kami sudah memperbaiki ejaan nama dan membatalkan reservasi duplikat Anda.',
            guestReplyPlayId: 'Baguslah. Jadi saya tidak akan tertagih dua kali, kan?',
          },
          'c3-sop-error': {
            textPlayId: 'Itu kesalahan situs booking. Silakan hubungi pihak mereka langsung.',
            guestReplyPlayId: 'Tunggu, pihak hotel tidak bisa membantu sama sekali? Merepotkan...',
            mistakeExplanationPlayId:
              '[Pelanggaran SOP Pelayanan] Menyalahkan situs OTA dan menolak membantu tamu di resepsionis melanggar standar layanan hotel.',
            recommendedPlayId:
              'Mohon maaf atas ketidaknyamanannya. Data di sistem kami sudah langsung diperbaiki.',
          },
          'c3-baito': {
            textPlayId: 'Maaf nunggu! Yang dobel tadi udah langsung dihapus kok.',
            guestReplyPlayId: 'Umm... oke, jadi tidak akan ditagih dua kali ya?',
            mistakeExplanationPlayId:
              '[Kalimat Tidak Profesional] Menjelaskan duplikat dengan "udah langsung dihapus kok" kurang meyakinkan dan tanpa permintaan maaf resmi.',
            recommendedPlayId:
              'Mohon maaf atas kebingungannya. Ejaan nama telah diperbaiki dan duplikat telah dihapus.',
          },
        },
      },
      'step-close-2': {
        guestLinePlayId: 'Apakah ada kemungkinan kartu saya tertagih dua kali?',
        choices: {
          'c3b-keigo': {
            textPlayId: 'Anda tidak akan dikenakan tagihan ganda. Berikut paspor dan kunci Anda.',
            guestReplyPlayId: 'Terima kasih sudah menjelaskan dengan sangat jelas dan sopan. Lega sekali!',
          },
          'c3b-baito': {
            textPlayId: 'Tagihannya aman cuma satu kok. Nih paspor sama kuncinya.',
            guestReplyPlayId: 'Oke... jadi pasti tidak bayar dua kali ya? Terima kasih.',
            mistakeExplanationPlayId:
              '[Kalimat Tidak Profesional] Ungkapan "aman cuma satu kok. Nih..." terdengar terlalu santai dan kurang meyakinkan.',
            recommendedPlayId: 'Anda tidak akan tertagih ganda. Berikut paspor dan kunci kamar Anda.',
          },
          'c3b-direction': {
            textPlayId: 'Tidak ada tagihan ganda. Saya terima paspor Anda.',
            guestReplyPlayId: 'Lho? Bukannya paspor saya harus dikembalikan kepada saya?',
            mistakeExplanationPlayId:
              '[Arah Terbalik] Gunakan ungkapan mengembalikan saat menyerahkan kembali paspor tamu.',
            recommendedPlayId: 'Tidak ada penagihan ganda. Ini paspor dan kunci kamar Anda.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phrasePlayId: 'Mohon tunggu sebentar selagi saya memeriksa reservasi Anda.',
        contextPlayId: 'Meminta tamu menunggu sebentar saat mengecek sistem PMS',
      },
      {
        phrasePlayId: 'Mohon maaf atas kekeliruannya; masalahnya telah kami selesaikan.',
        contextPlayId: 'Menenangkan tamu saat menyelesaikan ketidaksesuaian reservasi',
      },
    ],
  },

  'scn-walkin-highfloor': {
    titlePlayId: 'Tamu Walk-In (Minta Lantai Tinggi & Tunai)',
    memoSummaryPlayId:
      'Tamu walk-in meminta Single Non-Smoking lantai tinggi (5F+) untuk 2 malam (¥19,600). Buat data Walk-in di Daftar Reservasi, verifikasi ID, pilih kamar 5F/6F, dan proses Tunai ¥20,000 (kembalian ¥400).',
    docNotesPlayId: 'Residen Osaka · Kunjungan Bisnis Mendadak',
    steps: {
      'step-1': {
        guestLinePlayId:
          'Permisi, saya belum punya reservasi, apakah ada kamar Single Non-Smoking lantai tinggi untuk dua malam?',
        choices: {
          'c1-keigo': {
            textPlayId: 'Baik, saya akan segera periksa ketersediaan kamar terlebih dahulu.',
            guestReplyPlayId: 'Terima kasih. Bisakah kita daftarkan reservasi baru sekarang?',
          },
          'c1-sop-error': {
            textPlayId: 'Silakan bayar ¥19,600 di muka dulu; kamar dicek belakangan.',
            guestReplyPlayId: 'Tunggu, kenapa bayar sebelum tahu kamarnya tersedia atau tidak?',
            mistakeExplanationPlayId:
              '[Pelanggaran SOP Walk-In] Jangan menagih bayaran sebelum mengecek ketersediaan kamar di PMS, membuat data Walk-in, dan memverifikasi ID tamu.',
            recommendedPlayId:
              'Izinkan saya mengecek ketersediaan kamar dan mendaftarkan reservasi Anda terlebih dahulu.',
          },
          'c1-baito': {
            textPlayId: 'Iya, santai aja! Biar saya cariin kamar lantai tingginya ya.',
            guestReplyPlayId: 'Um... kamarnya beneran masih ada?',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] "Iya, santai aja!" kurang pantas saat menyambut tamu walk-in di meja resepsionis.',
            recommendedPlayId: 'Baik. Saya akan segera memeriksa ketersediaan kamar kami.',
          },
        },
      },
      'step-open-2': {
        guestLinePlayId: 'Apakah saya perlu menunjukkan kartu identitas untuk pendaftaran?',
        choices: {
          'c1b-keigo': {
            textPlayId: 'Untuk keperluan pendaftaran, bolehkah saya memeriksa kartu identitas Anda?',
            guestReplyPlayId: 'Ya, ini SIM saya. Terima kasih.',
          },
          'c1b-sop-context': {
            textPlayId: 'Karena tamu reguler, verifikasi identitasnya saat check-out saja.',
            guestReplyPlayId: 'Lho, tidak perlu identitas saat pendaftaran sekarang? Ini kartu saya.',
            mistakeExplanationPlayId:
              '[Pelanggaran SOP Identitas] Verifikasi identitas wajib dilakukan saat pendaftaran awal, bukan ditunda saat check-out.',
            recommendedPlayId: 'Bolehkah saya meminjam kartu identitas Anda untuk pendaftaran tamu baru?',
          },
          'c1b-sonkeigo-mix': {
            textPlayId: 'Untuk mendaftar Anda, saya akan memeriksa SIM milik saya sendiri.',
            guestReplyPlayId: 'Hah? Pokoknya ini SIM saya.',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Staf memverifikasi kartu identitas tamu ("Bolehkah saya memeriksa kartu identitas Anda?"), bukan milik sendiri.',
            recommendedPlayId: 'Bolehkah saya memverifikasi SIM Anda?',
          },
        },
      },
      'step-calc': {
        guestLinePlayId:
          'Apakah Kamar Single Non-Smoking lantai tinggi masih ada? Berapa total biaya dua malam?',
        choices: {
          'c2-calc-keigo': {
            textPlayId: 'Single Non-Smoking lantai atas tersedia; total dua malam ¥19,600.',
            guestReplyPlayId: 'Dimengerti. Jadi totalnya ¥19,600.',
          },
          'c2-calc-math': {
            textPlayId: 'Dengan tarif ¥9,800 per malam, dua malam totalnya ¥18,600.',
            guestReplyPlayId: 'Tunggu... bukannya ¥9,800 dikali dua malam itu ¥19,600?',
            mistakeExplanationPlayId:
              '[Kesalahan Hitung Tarif] 2 malam × ¥9,800 = ¥19,600, bukan ¥18,600. Selalu periksa ulang hitungan sebelum menyebut total.',
            recommendedPlayId: 'Dengan tarif ¥9,800 per malam, total dua malam adalah ¥19,600.',
          },
          'c2-calc-baito': {
            textPlayId: 'Jadi kamar atasnya kena ¥19,600 buat dua malam, oke kan?',
            guestReplyPlayId: 'Ya, jumlah itu tidak masalah bagi saya.',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] Menggunakan "kena" dan "oke kan?" terdengar tidak profesional saat menyebut tarif kamar.',
            recommendedPlayId: 'Total untuk dua malam adalah ¥19,600. Boleh saya lanjutkan?',
          },
        },
      },
      'step-calc-2': {
        guestLinePlayId: 'Bisakah saya check-in dengan harga tersebut?',
        choices: {
          'c2b-keigo': {
            textPlayId: 'Tentu. Bagaimana Anda ingin menyelesaikan pembayarannya?',
            guestReplyPlayId: 'Bolehkah saya membayar tunai dengan uang ¥20,000?',
          },
          'c2b-sop': {
            textPlayId: 'Hotel kami hanya menerima pembayaran kartu kredit di resepsionis.',
            guestReplyPlayId: 'Lho, bukannya terima tunai juga? Ini ¥20,000 tunai.',
            mistakeExplanationPlayId:
              '[Pelanggaran SOP Kasir] Hotel menerima Tunai dan Kartu. Jangan menolak pembayaran tunai yang sah.',
            recommendedPlayId: 'Bagaimana Anda ingin menyelesaikan pembayarannya hari ini?',
          },
          'c2b-time-baito': {
            textPlayId: 'Apakah pembayarannya pakai tunai tadi?',
            guestReplyPlayId: 'Ya, saya akan membayar ¥20,000 tunai.',
            mistakeExplanationPlayId:
              '[Salah Bentuk Waktu] Hindari bentuk lampau \'tadi\' saat mengonfirmasi pembayaran yang sedang berlangsung.',
            recommendedPlayId: 'Bagaimana metode pembayaran yang Anda inginkan?',
          },
        },
      },
      'step-2': {
        guestLinePlayId: 'Ini uangnya ¥20,000. Tolong proses pembayaran dan kembaliannya.',
        pmsPromptHintPlayId:
          'Di PMS: (1) Buat Walk-in (Daftar Reservasi: Single, Non-Smoking, 2 malam, Lantai Tinggi), (2) Verifikasi ID di Verifikasi ID, (3) Pilih kamar 5F/6F Single Non-Smoking bersih di Rak Kamar, (4) Proses Tunai ¥20,000 dengan kembalian tepat ¥400 & cetak struk di Kasir.',
      },
      'step-3': {
        guestLinePlayId: '(Menunggu staf menyerahkan kembalian, struk, dan kunci kamar...)',
        choices: {
          'c3-keigo': {
            textPlayId: 'Berikut kembalian ¥400, struk pembayaran, dan kartu kunci kamar Anda.',
            guestReplyPlayId: 'Ini sangat membantu untuk perjalanan bisnis mendadak. Terima kasih!',
          },
          'c3-baito': {
            textPlayId: 'Uangnya ¥20,000, kembali ¥400 ya! Nih barang-barangnya.',
            guestReplyPlayId: 'Oke, kembalian ¥400. Terima kasih.',
            mistakeExplanationPlayId:
              '[Nada Kasir Terlalu Santai] Kalimat terburu-buru seperti "Nih barang-barangnya" kurang pantas untuk layanan resepsionis hotel.',
            recommendedPlayId: 'Ini kembalian ¥400, struk, dan kunci kamar Anda.',
          },
          'c3-direction': {
            textPlayId: 'Saya menerima uang kembalian ¥400 dan struk Anda.',
            guestReplyPlayId: 'Lho? Bukannya kembaliannya diserahkan kepada saya?',
            mistakeExplanationPlayId:
              '[Arah Terbalik] Uang kembalian dan struk diserahkan kepada tamu, bukan diterima oleh staf.',
            recommendedPlayId: 'Ini kembalian ¥400, struk pembayaran, dan kunci kamar Anda.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phrasePlayId: 'Izinkan saya mengecek ketersediaan kamar dan mendaftarkan reservasi Anda.',
        contextPlayId: 'Menyambut dan membantu tamu walk-in dengan sigap',
      },
      {
        phrasePlayId: 'Ini kembalian, struk, dan kunci kamar Anda. Selamat beristirahat.',
        contextPlayId: 'Menutup transaksi pembayaran tunai secara sopan',
      },
    ],
  },

  'scn-forgot-id': {
    titlePlayId: 'Tamu Lupa Membawa Identitas / Paspor',
    memoSummaryPlayId:
      'Tamu pre-paid lupa membawa identitas dari rumah dan meminta kamar tenang. Laporkan Tanpa Identitas (NO_ID) di Verifikasi ID setelah konfirmasi telepon & alamat, lalu berikan kamar Single Non-Smoking Tenang yang bersih.',
    missingReasonPlayId:
      'Tamu lupa membawa KTP/SIM/paspor dari rumah. Sesuai SOP hotel, laporkan Tanpa Identitas (NO_ID) & verifikasi detail kontak.',
    resNotesPlayId: ['Minta Kamar Tenang · Pre-paid'],
    steps: {
      'step-1': {
        guestLinePlayId:
          'Permisi, saya {guest_name}. Saya sudah punya reservasi, tapi ternyata kartu identitas saya tertinggal di rumah...',
        choices: {
          'c1-keigo': {
            textPlayId: 'Terima kasih sudah datang, {guest_honorific} {guest_name}. Kami catat untuk verifikasi alternatif.',
            guestReplyPlayId: 'Oh, syukurlah! Informasi apa saja yang Anda perlukan?',
          },
          'c1-sop-error': {
            textPlayId: 'Tamu domestik tidak perlu verifikasi—ini kunci kamar Anda langsung.',
            guestReplyPlayId:
              'Tunggu, tidak perlu verifikasi sama sekali? Saya sebutkan kontak saya untuk jaga-jaga.',
            mistakeExplanationPlayId:
              '[Pelanggaran SOP Keamanan] Meski tamu domestik, jika identitas tertinggal WAJIB melaporkan NO_ID di PMS serta memverifikasi nomor telepon dan alamat rumah.',
            recommendedPlayId:
              'Sesuai prosedur keamanan, saya catat dulu dan mohon konfirmasi telepon serta alamat Anda.',
          },
          'c1-sonkeigo-mix': {
            textPlayId: 'Maaf {guest_honorific} {guest_name}, saya verifikasi diri saya sendiri dulu.',
            guestReplyPlayId: 'Eh... informasi apa yang harus saya berikan?',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Membingungkan siapa yang sedang diverifikasi.',
            recommendedPlayId: 'Saya akan mencatatnya di sistem dan melakukan verifikasi alternatif.',
          },
        },
      },
      'step-open-2': {
        guestLinePlayId: 'Lalu apa yang harus saya berikan untuk verifikasi alternatif?',
        choices: {
          'c1b-keigo': {
            textPlayId: 'Bolehkah saya konfirmasi nomor telepon dan alamat rumah Anda?',
            guestReplyPlayId:
              'Nomor saya 03-5555-0192 di Tokyo. Bisakah dapat kamar Non-Smoking yang tenang?',
          },
          'c1b-sonkeigo-mix': {
            textPlayId: 'Saya akan menulis nomor telepon saya sendiri.',
            guestReplyPlayId: 'Eh... nomor saya 03-5555-0192, apakah sudah cukup?',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Mencampuradukkan nomor telepon tamu dengan staf. Minta detail kontak tamu dengan jelas.',
            recommendedPlayId: 'Bolehkah saya konfirmasi nomor telepon dan alamat rumah Anda?',
          },
          'c1b-sop-context': {
            textPlayId: 'Cukup nama saja, nomor telepon dan alamat tidak diperlukan.',
            guestReplyPlayId: 'Oh... nomor saya 03-5555-0192, tidak perlu dicatat?',
            mistakeExplanationPlayId:
              '[Pelanggaran SOP] Verifikasi alternatif wajib mencatat nomor telepon dan alamat tempat tinggal tamu.',
            recommendedPlayId: 'Mohon maaf, bolehkah saya menanyakan nomor telepon dan alamat Anda?',
          },
        },
      },
      'step-2': {
        guestLinePlayId: 'Kamarnya sudah pre-paid. Bisakah carikan kamar yang tenang?',
        pmsPromptHintPlayId:
          'Di PMS: (1) Laporkan "Tanpa Identitas / NO_ID" di Verifikasi ID sebagai catatan SOP, (2) Pilih kamar Single Non-Smoking Tenang bersih di Rak Kamar.',
      },
      'step-3': {
        guestLinePlayId: '(Menunggu penyelesaian verifikasi dan penyiapan kamar tenang...)',
        choices: {
          'c3-keigo': {
            textPlayId: 'Verifikasi selesai. Kami telah menyiapkan kamar yang tenang untuk Anda.',
            guestReplyPlayId: 'Oh, itu sangat melegakan!',
          },
          'c3-sop-context': {
            textPlayId: 'Verifikasi sudah selesai, tetapi pembayaran kamar Anda belum lunas.',
            guestReplyPlayId: 'Lho, saya seharusnya sudah bayar lunas lewat situs pemesanan...',
            mistakeExplanationPlayId:
              '[Salah Cek Status] Periksa status pembayaran di PMS sebelum menyampaikan bahwa tagihan belum lunas.',
            recommendedPlayId: 'Verifikasi alternatif selesai. Pembayaran sudah lunas dan kamar tenang Anda sudah siap.',
          },
          'c3-sonkeigo-mix': {
            textPlayId: 'Saya akan masuk ke kamar saya sendiri, silakan beristirahat.',
            guestReplyPlayId: 'Eh...? Boleh saya ambil kunci kamar saya sekarang?',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Staf menyiapkan kamar untuk tamu ("Kami telah menyiapkan kamar tenang untuk Anda"), bukan masuk ke kamar staf.',
            recommendedPlayId: 'Kami telah menyiapkan kamar tenang untuk Anda.',
          },
        },
      },
      'step-close-2': {
        guestLinePlayId: 'Bolehkah saya minta kunci kamarnya sekarang?',
        choices: {
          'c3b-keigo': {
            textPlayId: 'Berikut kunci kamar Anda. Silakan beristirahat dengan nyaman.',
            guestReplyPlayId: 'Terima kasih banyak atas pelayanan yang hangat dan sangat membantu!',
          },
          'c3b-baito': {
            textPlayId: 'Nih kartu kuncinya! Santai aja malem ini ya, oke?',
            guestReplyPlayId: 'Baik... terima kasih untuk kuncinya.',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] "Nih kartu kuncinya" dan "santai aja" kurang pantas untuk check-in hotel.',
            recommendedPlayId: 'Ini kunci kamar Anda. Semoga malam Anda beristirahat dengan nyaman.',
          },
          'c3b-direction': {
            textPlayId: 'Saya menerima kunci kamar Anda. Silakan beristirahat.',
            guestReplyPlayId: 'Eh... bukannya saya yang memegang kunci kamarnya?',
            mistakeExplanationPlayId:
              '[Arah Terbalik] Gunakan ungkapan menyerahkan kunci saat check-in, bukan menerima.',
            recommendedPlayId: 'Ini kunci kamar Anda. Selamat beristirahat dengan tenang.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phrasePlayId: 'Bolehkah saya konfirmasi nomor telepon dan alamat rumah untuk verifikasi?',
        contextPlayId: 'Prosedur verifikasi alternatif saat tamu lupa membawa identitas',
      },
      {
        phrasePlayId: 'Kami telah menyiapkan kamar tenang yang jauh dari lift untuk Anda.',
        contextPlayId: 'Menjelaskan penempatan kamar tenang kepada tamu',
      },
    ],
  },

  'scn-complaint-ac': {
    titlePlayId: 'Penanganan Keluhan (AC Kamar Rusak)',
    memoSummaryPlayId:
      'Tamu Kamar 401 melaporkan AC rusak dan meminta pindah ke kamar Single Non-Smoking lain. Sampaikan permintaan maaf tulus, pindahkan tamu ke kamar Single Non-Smoking bersih di Rak Kamar, dan tandai Kamar 401 sebagai Perbaikan.',
    docNotesPlayId: 'Tamu Menginap Kamar 401 (Single Non-Smoking) · AC Rusak',
    resNotesPlayId: ['Sedang menginap di Kamar 401 (Single Non-Smoking)'],
    steps: {
      'step-1': {
        guestLinePlayId:
          'Permisi! Saya {guest_name} di Kamar 401. AC nya tidak menyala dan panas sekali! Bisa pindahkan saya ke kamar lain?',
        choices: {
          'c1-keigo': {
            textPlayId: 'Kami mohon maaf sebesar-besarnya atas ketidaknyamanan ini, {guest_honorific} {guest_name}.',
            guestReplyPlayId: 'Baik... bisakah Anda memindahkan saya ke kamar lain?',
          },
          'c1-sop-skip-apology': {
            textPlayId: 'Baiklah. Saya akan pindahkan Anda ke kamar Single Non-Smoking lain.',
            guestReplyPlayId: 'Tunggu—Anda bahkan tidak minta maaf? Tolong segera proses.',
            mistakeExplanationPlayId:
              '[Pelanggaran SOP Keluhan] Memproses pindah kamar tanpa meminta maaf terlebih dahulu membuat tamu yang kecewa merasa diabaikan.',
            recommendedPlayId: 'Kami mohon maaf sebesar-besarnya atas ketidaknyamanannya.',
          },
          'c1-sonkeigo-mix': {
            textPlayId: 'Mohon maaf. Saya siap menerima arahan untuk kamar saya sendiri.',
            guestReplyPlayId: 'Ya... jadi apakah ada kamar lain yang tersedia?',
            mistakeExplanationPlayId:
              '[Kaku & Membingungkan] Kalimat berbelit membuat tidak jelas siapa yang menyiapkan kamar pengganti.',
            recommendedPlayId: 'Kami mohon maaf sebesar-besarnya atas ketidaknyamanan ini.',
          },
        },
      },
      'step-open-2': {
        guestLinePlayId: 'Bisakah pindahkan saya ke kamar lain sekarang?',
        choices: {
          'c1b-keigo': {
            textPlayId: 'Kami akan segera menyiapkan kamar pengganti dengan tipe yang sama.',
            guestReplyPlayId: 'Baik. Tolong siapkan kamar barunya secepat mungkin.',
          },
          'c1b-sop-error': {
            textPlayId: 'Apakah Anda bersedia pindah ke kamar Single Smoking saja?',
            guestReplyPlayId: 'Tidak, saya pesan Non-Smoking! Tolong siapkan kamar Non-Smoking.',
            mistakeExplanationPlayId:
              '[Pelanggaran SOP Preferensi] Jangan pernah memindahkan tamu Non-Smoking ke kamar Smoking ketika kamar Non-Smoking tersedia.',
            recommendedPlayId: 'Kami segera menyiapkan kamar Single Non-Smoking yang setara.',
          },
          'c1b-baito': {
            textPlayId: 'Biar saya tukar ke kamar lain bentar ya, tunggu.',
            guestReplyPlayId: 'Ya, tolong dipercepat sedikit.',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] Ungkapan "tukar bentar" dan "tunggu" terdengar meremehkan saat menangani keluhan.',
            recommendedPlayId: 'Kami segera mengatur kepindahan ke Single Non-Smoking yang setara.',
          },
        },
      },
      'step-2': {
        guestLinePlayId: 'Tolong siapkan kamar baru dan perbaiki Kamar 401.',
        pmsPromptHintPlayId:
          'Di PMS (Rak Kamar): (1) Pindahkan tamu ke kamar Single Non-Smoking bersih lain (Pindah Kamar), (2) Tandai Kamar 401 sebagai Perbaikan agar tidak dijual lagi!',
      },
      'step-3': {
        guestLinePlayId: '(Menunggu kunci kamar baru dan permintaan maaf penutup...)',
        choices: {
          'c3-keigo': {
            textPlayId: 'Sekali lagi, mohon maaf atas ketidaknyamanannya. Berikut kunci baru Anda.',
            guestReplyPlayId: 'Terima kasih. Apakah Kamar 401 akan diperiksa dengan benar?',
          },
          'c3-sop-context': {
            textPlayId: 'Terima kasih telah menunggu. Ini proses check-out Anda.',
            guestReplyPlayId: 'Bukan, saya minta pindah kamar... saya masih menginap di sini!',
            mistakeExplanationPlayId:
              '[Salah Konteks] Sesuaikan ucapan dengan penyerahan kunci pindah kamar, bukan check-out.',
            recommendedPlayId: 'Sekali lagi kami mohon maaf. Ini kunci kamar baru Anda.',
          },
          'c3-direction': {
            textPlayId: 'Mohon maaf kali ini. Saya menerima kunci kamar baru Anda.',
            guestReplyPlayId: 'Lho? Kuncinya diberikan kepada saya kan? Tolong cek kamar 401 juga.',
            mistakeExplanationPlayId:
              '[Arah Terbalik] Saat memberikan kunci baru, katakan menyerahkan kunci, bukan menerima.',
            recommendedPlayId: 'Sekali lagi kami mohon maaf. Ini kunci kamar baru Anda.',
          },
        },
      },
      'step-close-2': {
        guestLinePlayId: 'Tolong pastikan AC di Kamar 401 diperbaiki dengan benar.',
        choices: {
          'c3b-keigo': {
            textPlayId: 'Tim teknisi segera memeriksa AC Kamar 401. Selamat beristirahat.',
            guestReplyPlayId: 'Terima kasih sudah menanganinya dengan cepat dan sopan.',
          },
          'c3b-sonkeigo-mix': {
            textPlayId: 'Saya sendiri yang akan memeriksa diri saya di Kamar 401.',
            guestReplyPlayId: 'Hah? Yang penting pastikan kamar barunya sejuk ya.',
            mistakeExplanationPlayId:
              '[Makna Keliru] Seolah staf yang diperiksa, bukan Kamar 401 yang dicek teknisi hotel.',
            recommendedPlayId: 'Kami segera memeriksa Kamar 401, silakan beristirahat dengan nyaman.',
          },
          'c3b-baito': {
            textPlayId: 'Nanti 401 dicek kok, yang ini AC-nya aman banget.',
            guestReplyPlayId: 'Baiklah... yang penting AC-nya dingin, terima kasih.',
            mistakeExplanationPlayId:
              '[Terlalu Santai] "Dicek kok" dan "aman banget" mengurangi keseriusan tindak lanjut perawatan fasilitas.',
            recommendedPlayId: 'Kamar 401 segera kami periksa, silakan beristirahat dengan nyaman.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phrasePlayId: 'Kami mohon maaf sebesar-besarnya atas ketidaknyamanan ini.',
        contextPlayId: 'Menyampaikan permintaan maaf tulus saat menerima keluhan fasilitas',
      },
      {
        phrasePlayId: 'Kami akan segera menyiapkan kamar pengganti untuk Anda.',
        contextPlayId: 'Menawarkan solusi pindah kamar dengan sigap',
      },
    ],
  },

  'scn-checkout-extras': {
    titlePlayId: 'Check-Out & Tambahan Biaya Kamar',
    memoSummaryPlayId:
      'Check-out Kamar 404 dengan kamar Pre-paid dan tagihan tambahan (Sarapan ¥1,500 + Minibar ¥600 = ¥2,100). Proses Tunai ¥5,000 (kembalian ¥2,900) dan cetak struk di Kasir.',
    docNotesPlayId: 'Check-Out Kamar 404 · Kamar Pre-paid, Tagihan Sarapan & Minibar',
    resNotesPlayId: ['Kamar Pre-paid · Biaya tambahan: ¥2,100'],
    steps: {
      'step-1': {
        guestLinePlayId:
          'Selamat pagi. Saya {guest_name} dari Kamar 404, ingin melakukan check-out.',
        choices: {
          'c1-keigo': {
            textPlayId: 'Selamat pagi, {guest_honorific} {guest_name}. Bagaimana pengalaman menginap Anda?',
            guestReplyPlayId: 'Sangat nyaman. Tadi pagi saya sarapan dan memakai minibar.',
          },
          'c1-sop-prepaid': {
            textPlayId: 'Karena kamar Anda sudah pre-paid, Anda bisa langsung berangkat.',
            guestReplyPlayId: 'Tunggu, saya belum membayar sarapan dan minibar pagi ini...',
            mistakeExplanationPlayId:
              '[Pelanggaran SOP Kasir] Meskipun kamar pre-paid, tamu memiliki tagihan tambahan! Selalu cek tagihan di PMS sebelum check-out.',
            recommendedPlayId: 'Izinkan saya memeriksa tagihan tambahan Anda; mohon tunggu sebentar.',
          },
          'c1-time-baito': {
            textPlayId: 'Selamat pagi. Apakah tadi mau check-out?',
            guestReplyPlayId: 'Ya... saya juga memakai sarapan dan minibar.',
            mistakeExplanationPlayId:
              '[Salah Bentuk Waktu] Hindari kata lampau \'tadi\' saat mengonfirmasi proses check-out sekarang.',
            recommendedPlayId: 'Selamat pagi, {guest_honorific} {guest_name}. Saya terima kunci dan periksa biaya tambahan.',
          },
        },
      },
      'step-open-2': {
        guestLinePlayId: 'Apakah kunci kamarnya perlu saya kembalikan sekarang?',
        choices: {
          'c1b-keigo': {
            textPlayId: 'Sambil mengecek tagihan tambahan, bolehkah saya menerima kunci kamar Anda?',
            guestReplyPlayId: 'Ya, ini kuncinya. Tolong periksa tagihan tambahan saya.',
          },
          'c1b-sonkeigo-mix': {
            textPlayId: 'Saya ambil kunci kamar milik saya sendiri.',
            guestReplyPlayId: 'Permisi? Pokoknya ini kunci kamar saya.',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Staf menerima kunci kamar milik tamu ("Bolehkah saya menerima kunci kamar Anda?"), bukan milik sendiri.',
            recommendedPlayId: 'Bolehkah saya menerima kunci kamar Anda?',
          },
          'c1b-sop-context': {
            textPlayId: 'Kunci kamar boleh Anda bawa pulang sebagai kenang-kenangan.',
            guestReplyPlayId: 'Lho, bukannya kunci harus dikembalikan? Saya taruh di sini saja.',
            mistakeExplanationPlayId:
              '[Pelanggaran SOP Check-Out] Kunci kamar wajib diminta kembali saat check-out demi keamanan hotel.',
            recommendedPlayId: 'Bolehkah saya meminta kunci kamar Anda dan menanyakan pemakaian minibar?',
          },
        },
      },
      'step-calc': {
        guestLinePlayId: 'Jadi berapa rincian total biaya tambahan saya?',
        choices: {
          'c2-calc-keigo': {
            textPlayId: 'Biaya sarapan ¥1,500 dan minibar ¥600, jadi totalnya ¥2,100.',
            guestReplyPlayId: 'Dimengerti. Jadi total ¥2,100 ya.',
          },
          'c2-calc-math': {
            textPlayId: 'Sarapan ¥1,500 dan minibar ¥600, totalnya ¥2,500.',
            guestReplyPlayId: 'Tunggu—¥1,500 ditambah ¥600 bukannya ¥2,100?',
            mistakeExplanationPlayId:
              '[Kesalahan Hitung Tagihan] ¥1,500 + ¥600 = ¥2,100, bukan ¥2,500! Selalu jumlahkan rincian dengan teliti sebelum menyebut total.',
            recommendedPlayId: 'Sarapan ¥1,500 dan minibar ¥600, totalnya menjadi ¥2,100.',
          },
          'c2-calc-baito': {
            textPlayId: 'Jadi jatah sarapan sama minibar totalnya ¥2,100, oke?',
            guestReplyPlayId: 'Ya... ¥2,100 kan?',
            mistakeExplanationPlayId:
              '[Nada Kasir Kasual] Menggunakan "jatah" dan menutup dengan "oke?" terdengar tidak profesional.',
            recommendedPlayId: 'Total biaya tambahan Anda adalah ¥2,100.',
          },
        },
      },
      'step-calc-2': {
        guestLinePlayId: 'Apakah saya perlu membayar biaya kamar lagi?',
        choices: {
          'c2b-keigo': {
            textPlayId: 'Kamar Anda sudah pre-paid. Metode apa untuk biaya tambahannya?',
            guestReplyPlayId: 'Syukurlah. Ini uang tunai ¥5,000.',
          },
          'c2b-sop': {
            textPlayId: 'Ya, silakan lunasi tarif kamar lagi beserta biaya tambahannya.',
            guestReplyPlayId: 'Lho, saya sudah bayar kamarnya! Ini ¥5,000 tunai hanya untuk tambahan.',
            mistakeExplanationPlayId:
              '[Pelanggaran SOP Kasir] Jangan menagih ulang kamar pre-paid; hanya tagih biaya tambahan ¥2,100.',
            recommendedPlayId: 'Kamar Anda sudah pre-paid, jadi hanya biaya tambahan yang ditagihkan.',
          },
          'c2b-baito': {
            textPlayId: 'Kamar udah beres. Tambahannya mau dibayar pakai apaan nih?',
            guestReplyPlayId: 'Ini ¥5,000 tunai untuk biaya tambahannya.',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] Ungkapan "udah beres" dan "pakai apaan nih" kurang profesional untuk resepsionis.',
            recommendedPlayId: 'Kamar Anda sudah lunas. Metode pembayaran apa yang Anda pilih?',
          },
        },
      },
      'step-2': {
        guestLinePlayId: 'Ini ¥5,000 tunai. Tolong berikan kembalian dan struknya.',
        pmsPromptHintPlayId:
          'Di PMS (Kasir): Cek tagihan tambahan ¥2,100, proses Tunai ¥5,000 dengan kembalian tepat ¥2,900, lalu cetak struk untuk menyelesaikan check-out.',
      },
      'step-3': {
        guestLinePlayId: '(Menunggu uang kembalian dan struk check-out...)',
        choices: {
          'c3-keigo': {
            textPlayId: 'Ini uang kembalian ¥2,900 dan struk Anda.',
            guestReplyPlayId: 'Sudah saya cek. Apakah proses check-out sudah selesai?',
          },
          'c3-direction': {
            textPlayId: 'Saya menerima kembalian ¥2,900 dan struk Anda.',
            guestReplyPlayId: 'Lho? Kembaliannya untuk saya kan? Baiklah.',
            mistakeExplanationPlayId:
              '[Arah Terbalik] Uang kembalian dan struk diserahkan kepada tamu, bukan diterima staf.',
            recommendedPlayId: 'Ini kembalian ¥2,900 dan struk Anda. Terima kasih atas kunjungan Anda.',
          },
          'c3-baito': {
            textPlayId: 'Nih ¥2,900 kembaliannya sama kertas struknya!',
            guestReplyPlayId: 'Baik, kembaliannya sudah dicek. Permisi.',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] Mengatakan "Nih ... sama kertas struknya!" terdengar tergesa-gesa saat check-out.',
            recommendedPlayId: 'Ini uang kembalian ¥2,900 dan struk Anda.',
          },
        },
      },
      'step-close-2': {
        guestLinePlayId: 'Check-out sudah selesai semua ya? Semoga hari Anda menyenangkan.',
        choices: {
          'c3b-keigo': {
            textPlayId: 'Hati-hati di perjalanan, kami menantikan kedatangan Anda kembali.',
            guestReplyPlayId: 'Terima kasih banyak! Menginap di sini sangat menyenangkan.',
          },
          'c3b-baito': {
            textPlayId: 'Makasih udah belanja di sini, sampai ketemu lagi ya!',
            guestReplyPlayId: 'Belanja di sini...? Ya sudah, terima kasih untuk semuanya.',
            mistakeExplanationPlayId:
              '[Kesalahan Istilah Perhotelan] Mengucapkan "Makasih udah belanja" cocok untuk toko ritel, bukan hotel! Gunakan "Terima kasih telah menginap".',
            recommendedPlayId: 'Selamat jalan, dan kami menantikan kunjungan Anda berikutnya.',
          },
          'c3b-sonkeigo-mix': {
            textPlayId: 'Kami minta Anda segera datang kembali ke sini.',
            guestReplyPlayId: 'Memerintahkan saya...? Baiklah, permisi.',
            mistakeExplanationPlayId:
              '[Pilihan Kata Keliru] "Minta Anda" terdengar menyuruh tamu. Gunakan "Kami menantikan kedatangan Anda kembali."',
            recommendedPlayId: 'Kami menantikan kedatangan Anda kembali.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phrasePlayId: 'Bagaimana pengalaman menginap Anda bersama kami?',
        contextPlayId: 'Menyapa dan menanyakan kesan tamu saat check-out',
      },
      {
        phrasePlayId: 'Terima kasih telah menginap; kami menantikan kedatangan Anda kembali.',
        contextPlayId: 'Salam perpisahan hotel profesional (bukan istilah toko ritel)',
      },
    ],
  },

  'scn-noise-complaint': {
    titlePlayId: 'Keluhan Kebisingan Malam (Koridor)',
    memoSummaryPlayId:
      'Tamu Kamar 302 (Smoking Single) mengeluhkan suara bising di koridor. Pindahkan tamu ke Smoking Single tenang (Kamar 202) dan tandai Kamar 302 sebagai Perbaikan di Rak Kamar.',
    docNotesPlayId: 'Tamu Menginap Kamar 302 (Single Smoking) · Keluhan Kebisingan',
    resNotesPlayId: ['Kamar 302 (Single Smoking) · Keluhan bising larut malam'],
    steps: {
      'step-1': {
        guestLinePlayId:
          'Permisi! Saya {guest_name} di Kamar 302. Orang-orang di koridor berisik sekali, saya tidak bisa tidur! Bisakah saya pindah ke kamar lain yang tenang?',
        choices: {
          'c1-keigo': {
            textPlayId: 'Kami mohon maaf atas gangguan malam ini, {guest_honorific} {guest_name}.',
            guestReplyPlayId: 'Terima kasih. Bisakah saya pindah ke kamar lain?',
          },
          'c1-sop-preference': {
            textPlayId: 'Kami minta maaf. Saya pindahkan ke Single Non-Smoking yang tenang ya.',
            guestReplyPlayId: 'Tunggu, saya pesan kamar Smoking Single! Tolong cek lagi.',
            mistakeExplanationPlayId:
              '[Pelanggaran SOP Preferensi Tamu] Tamu memesan kamar Smoking, bukan Non-Smoking! Jangan ubah preferensi merokok tanpa persetujuan tamu.',
            recommendedPlayId: 'Kami akan segera memeriksa kamar Smoking Single yang tenang.',
          },
          'c1-sonkeigo-mix': {
            textPlayId: 'Mohon maaf karena Anda sudi mendengarkan tamu saya yang berisik.',
            guestReplyPlayId: 'Ya... jadi apakah ada kamar tenang yang tersedia?',
            mistakeExplanationPlayId:
              '[Pilihan Kata Janggal] Kalimat tidak alami. Akui gangguan kebisingan dengan permintaan maaf yang tulus.',
            recommendedPlayId: 'Kami mohon maaf sebesar-besarnya atas gangguan malam ini.',
          },
        },
      },
      'step-open-2': {
        guestLinePlayId: 'Bisakah saya pindah ke kamar Smoking Single yang tenang sekarang?',
        choices: {
          'c1b-keigo': {
            textPlayId: 'Baik, saya segera memeriksa dan menyiapkan kamar Smoking Single yang tenang.',
            guestReplyPlayId: 'Terima kasih, tolong ya. Saya butuh kamar tenang malam ini.',
          },
          'c1b-sop-error': {
            textPlayId: 'Maaf kami tidak bisa ganti kamar malam ini, mohon ditahan saja.',
            guestReplyPlayId: 'Tunggu, saya sama sekali tidak bisa tidur dan tidak dicek dulu?',
            mistakeExplanationPlayId:
              '[Pelanggaran SOP Keluhan] Kamar Smoking Single tenang (Kamar 202) tersedia di PMS! Selalu cek Rak Kamar sebelum menolak.',
            recommendedPlayId: 'Saya akan segera menyiapkan kamar Smoking Single tenang untuk Anda.',
          },
          'c1b-baito': {
            textPlayId: 'Oke, saya geser ke sisi Smoking ya, tunggu bentar.',
            guestReplyPlayId: 'Ya, tolong dipercepat kalau bisa.',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] "Geser" dan "tunggu bentar" terdengar kurang sigap saat menangani keluhan larut malam.',
            recommendedPlayId: 'Saya akan segera mengatur kepindahan ke kamar Smoking Single tenang.',
          },
        },
      },
      'step-2': {
        guestLinePlayId: 'Tolong periksa juga peredam dan kebisingan untuk Kamar 302.',
        pmsPromptHintPlayId:
          'Di PMS (Rak Kamar): Pindahkan tamu ke kamar Smoking Single tenang yang tersedia (Kamar 202 Bersih & Tenang), lalu tandai Kamar 302 sebagai Perbaikan.',
      },
      'step-3': {
        guestLinePlayId: '(Menunggu kunci untuk kamar tenang yang baru...)',
        choices: {
          'c3-keigo': {
            textPlayId: 'Mohon maaf merepotkan perpindahan kamar Anda. Berikut kunci kamar pengganti Anda.',
            guestReplyPlayId: 'Sudah saya terima. Kamar 302 akan diperiksa juga, kan?',
          },
          'c3-baito': {
            textPlayId: 'Makasih ya udah mau pindah! Nih kartu kunci barunya.',
            guestReplyPlayId: 'Ya... tolong periksa Kamar 302 juga.',
            mistakeExplanationPlayId:
              '[Etika Terbalik] Staf seharusnya meminta maaf karena tamu harus repot pindah kamar, bukan berterima kasih.',
            recommendedPlayId: 'Mohon maaf merepotkan Anda berpindah kamar. Ini kunci baru Anda.',
          },
          'c3-direction': {
            textPlayId: 'Maaf merepotkan. Saya menerima kunci kamar baru Anda.',
            guestReplyPlayId: 'Lho? Kunci barunya untuk saya kan?',
            mistakeExplanationPlayId:
              '[Arah Terbalik] Saat memberikan kunci pengganti, gunakan ungkapan menyerahkan kepada tamu.',
            recommendedPlayId: 'Mohon maaf atas ketidaknyamanannya. Ini kunci kamar tenang Anda yang baru.',
          },
        },
      },
      'step-close-2': {
        guestLinePlayId: 'Semoga malam ini saya akhirnya bisa tidur dengan tenang.',
        choices: {
          'c3b-keigo': {
            textPlayId: 'Tim akan memeriksa Kamar 302. Selamat beristirahat dengan tenang malam ini.',
            guestReplyPlayId: 'Lega sekali bisa pindah ke tempat tenang. Terima kasih, selamat malam.',
          },
          'c3b-baito': {
            textPlayId: 'Nanti 302 dicek! Semoga tidurnya pules banget malem ini!',
            guestReplyPlayId: 'Ya... selamat malam.',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] Bahasa gaul seperti "pules banget" tidak cocok dengan pelayanan hotel profesional.',
            recommendedPlayId: 'Kamar 302 akan kami periksa. Selamat beristirahat dengan nyaman.',
          },
          'c3b-sonkeigo-mix': {
            textPlayId: 'Malam ini saya sendiri yang akan tertidur pulas menggantikan Anda.',
            guestReplyPlayId: 'Baiklah... selamat malam.',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Doakan tamu beristirahat dengan nyaman ("Selamat beristirahat"), bukan staf yang tidur.',
            recommendedPlayId: 'Silakan beristirahat dengan nyaman malam ini.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phrasePlayId: 'Kami mohon maaf sebesar-besarnya atas gangguan malam ini.',
        contextPlayId: 'Merespons keluhan kebisingan larut malam dengan penuh empati',
      },
    ],
  },

  'scn-lost-key': {
    titlePlayId: 'Kunci Kamar Hilang (Terbitkan Ulang Kunci)',
    memoSummaryPlayId:
      'Tamu Kamar 204 kehilangan kunci kamar. Verifikasi identitas terlebih dahulu demi keamanan, lalu klik Terbitkan Ulang Kunci di Rak Kamar.',
    docNotesPlayId: 'Tamu Menginap Kamar 204 · Kunci Kamar Hilang',
    resNotesPlayId: ['Menginap di Kamar 204 · Lapor kunci hilang'],
    steps: {
      'step-1': {
        guestLinePlayId:
          'Permisi, sepertinya saya kehilangan kunci kamar... Bisakah diterbitkan kunci pengganti?',
        choices: {
          'lk-keigo': {
            textPlayId: 'Mohon maaf atas kendalanya. Boleh saya tahu nama Anda terlebih dahulu?',
            guestReplyPlayId: 'Saya {guest_name}, menginap di Kamar 204.',
          },
          'lk-sop-context': {
            textPlayId: 'Penerbitan ulang kunci cukup menyebutkan nomor kamar saja.',
            guestReplyPlayId: 'Eh, kamar 204. Apakah tidak perlu verifikasi identitas?',
            mistakeExplanationPlayId:
              '[Pelanggaran SOP Keamanan] Jangan menerbitkan ulang kunci hanya dari nomor kamar tanpa cek identitas.',
            recommendedPlayId: 'Baik, kami terbitkan ulang kuncinya. Boleh konfirmasi nama dan nomor kamar?',
          },
          'lk-sonkeigo-mix': {
            textPlayId: 'Maaf merepotkan. Saya yang akan memberitahu Anda nama saya sendiri.',
            guestReplyPlayId: 'Nama saya {guest_name}. Kamar saya 204.',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Staf menanyakan nama tamu ("Boleh saya tahu nama Anda?"), bukan menyebut nama sendiri.',
            recommendedPlayId: 'Boleh saya tahu nama Anda?',
          },
        },
      },
      'step-open-2': {
        guestLinePlayId: 'Saya {guest_name} di Kamar 204. Bisakah langsung dibuatkan kunci baru?',
        choices: {
          'lk1b-keigo': {
            textPlayId: 'Demi keamanan, bolehkah saya memeriksa kartu identitas Anda dulu?',
            guestReplyPlayId: 'Oh, tentu saja. Ini SIM saya. Terima kasih.',
          },
          'lk1b-sop-nocheck': {
            textPlayId: 'Tidak perlu cek identitas, langsung saya buatkan kunci baru sekarang.',
            guestReplyPlayId: 'Tunggu, tidak perlu cek KTP? Ini SIM saya untuk jaga-jaga.',
            mistakeExplanationPlayId:
              '[Pelanggaran SOP Keamanan Hotel] Menerbitkan ulang kunci kamar tanpa memverifikasi kartu identitas berisiko tinggi terhadap keamanan tamu!',
            recommendedPlayId: 'Demi keamanan, bolehkah saya memeriksa kartu identitas Anda dulu?',
          },
          'lk1b-sonkeigo': {
            textPlayId: 'Baiklah, saya periksa identitas milik saya sendiri dulu ya.',
            guestReplyPlayId: 'Umm... ini SIM saya, tolong diperiksa.',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Staf yang memeriksa kartu identitas tamu ("Izinkan saya memeriksa kartu identitas Anda").',
            recommendedPlayId: 'Demi keamanan, izinkan saya memeriksa kartu identitas Anda.',
          },
        },
      },
      'step-2': {
        guestLinePlayId: 'Saya di Kamar 204. Maaf merepotkan, mohon bantuannya.',
        pmsPromptHintPlayId:
          'Buka PMS: Verifikasi ID di Verifikasi ID, lalu pilih Kamar 204 di Rak Kamar dan klik Terbitkan Ulang Kunci.',
      },
      'step-3': {
        guestLinePlayId: '(Menunggu pengembalian identitas dan penyerahan kartu kunci baru...)',
        choices: {
          'lk3-keigo': {
            textPlayId: 'Terima kasih telah menunggu. Ini kartu identitas dan kunci baru Anda.',
            guestReplyPlayId: 'Terima kasih! Lalu bagaimana dengan kartu kunci yang lama?',
          },
          'lk3-baito': {
            textPlayId: 'Nih kartu kunci yang barunya, silakan langsung dipakai aja!',
            guestReplyPlayId: 'Oh oke... bagaimana nasib kunci yang lama?',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] "Nih kartu kunci yang barunya" terdengar kurang sopan di meja resepsionis.',
            recommendedPlayId: 'Ini kunci kamar baru Anda.',
          },
          'lk3-direction': {
            textPlayId: 'Saya menerima kunci baru dan kartu identitas Anda.',
            guestReplyPlayId: 'Eh... kuncinya saya yang bawa kan? Bagaimana dengan yang lama?',
            mistakeExplanationPlayId:
              '[Arah Terbalik] Anda menyerahkan kunci baru dan mengembalikan identitas tamu, bukan menerimanya.',
            recommendedPlayId: 'Ini kunci baru dan kartu identitas Anda. Kartu lama sudah dinonaktifkan.',
          },
        },
      },
      'step-close-2': {
        guestLinePlayId: 'Apa yang harus saya lakukan jika kunci lama nanti ketemu?',
        choices: {
          'lk3b-keigo': {
            textPlayId: 'Kunci lama sudah dinonaktifkan. Jika ditemukan, mohon kembalikan ke resepsionis.',
            guestReplyPlayId: 'Lega sekali! Jika ketemu nanti, pasti langsung saya kembalikan. Terima kasih!',
          },
          'lk3b-sop': {
            textPlayId: 'Kunci lama masih aktif, jadi buang saja sendiri nanti.',
            guestReplyPlayId: 'Tunggu, tidak dinonaktifkan? Kedengarannya agak tidak aman...',
            mistakeExplanationPlayId:
              '[Pelanggaran SOP Keamanan] Selalu pastikan kunci lama dinonaktifkan dan minta tamu mengembalikannya jika ditemukan.',
            recommendedPlayId: 'Kunci lama telah dinonaktifkan; mohon kembalikan jika ditemukan.',
          },
          'lk3b-time-baito': {
            textPlayId: 'Kunci lama nonaktif; kalau ketemu, apakah boleh dibawa tadi?',
            guestReplyPlayId: 'Oh, baik... nanti saya kembalikan kalau ketemu.',
            mistakeExplanationPlayId:
              '[Kurang Jelas] Gunakan kalimat instruksi saat ini yang jelas untuk meminta pengembalian kunci lama.',
            recommendedPlayId: 'Kunci lama sudah nonaktif. Mohon kembalikan ke resepsionis jika ditemukan.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phrasePlayId: 'Demi keamanan Anda, bolehkah saya memverifikasi kartu identitas?',
        contextPlayId: 'SOP verifikasi identitas sebelum menerbitkan ulang kunci kamar hilang',
      },
    ],
  },

  'scn-late-checkout': {
    titlePlayId: 'Permintaan Late Check-Out (+Biaya Per Jam)',
    memoSummaryPlayId:
      'Tamu Kamar 504 meminta Late Check-out hingga pukul 14:00 (2 jam × ¥1,500 = ¥3,000). Proses pembayaran Kartu & cetak struk di Kasir.',
    docNotesPlayId: 'Menginap Kamar 504 · Minta Late Check-Out hingga 14:00',
    resNotesPlayId: ['Kamar 504 · Tambahan Late Check-out hingga 14:00'],
    steps: {
      'step-1': {
        guestLinePlayId:
          'Selamat pagi. Apakah memungkinkan memperpanjang check-out hari ini sampai pukul 14:00?',
        choices: {
          'lc-keigo': {
            textPlayId: 'Selamat pagi. Kami cek ketersediaannya dulu; perpanjangan hingga 14:00 dapat diatur.',
            guestReplyPlayId: 'Oh, bagus sekali. Apa saja yang diperlukan untuk prosedurnya?',
          },
          'lc-time-baito': {
            textPlayId: 'Selamat pagi. Bisa perpanjang sampai 14:00, apakah oke tadi?',
            guestReplyPlayId: 'Oh, baik. Apa yang perlu saya tunjukkan?',
            mistakeExplanationPlayId:
              '[Salah Bentuk Waktu] Gunakan kalimat masa kini yang profesional saat mengonfirmasi perpanjangan.',
            recommendedPlayId: 'Baik. Boleh saya periksa nomor kamar dan nama Anda?',
          },
          'lc-sonkeigo': {
            textPlayId: 'Selamat pagi. Saya akan cek perpanjangan saya sendiri dulu.',
            guestReplyPlayId: 'Um... saya ingin mengurus perpanjangannya.',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Staf memeriksa data reservasi ("Izinkan saya memeriksa detail kamar Anda"), bukan diperiksa.',
            recommendedPlayId: 'Izinkan saya memeriksa detail kamar Anda sekarang.',
          },
        },
      },
      'step-open-2': {
        guestLinePlayId: 'Saya {guest_name} di Kamar 504. Apakah perlu menunjukkan kartu identitas?',
        choices: {
          'lc1b-keigo': {
            textPlayId: 'Ya, untuk konfirmasi registrasi, bolehkah saya melihat kartu identitas Anda?',
            guestReplyPlayId: 'Ini SIM saya. Berapa biaya tambahannya nanti?',
          },
          'lc1b-sop': {
            textPlayId: 'Tidak, nomor kamar saja cukup, verifikasi identitas tidak diperlukan.',
            guestReplyPlayId: 'Tunggu, tidak perlu cek ID? Ini SIM saya untuk jaga-jaga.',
            mistakeExplanationPlayId:
              '[Pelanggaran SOP Verifikasi] Mengubah jadwal check-out kamar tetap memerlukan verifikasi identitas berfoto.',
            recommendedPlayId: 'Mohon tunjukkan kartu identitas Anda untuk verifikasi.',
          },
          'lc1b-direction': {
            textPlayId: 'Baik. Saya yang akan menunjukkan SIM Anda.',
            guestReplyPlayId: 'Oh, maksudnya SIM milik saya ya? Ini.',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Tamu yang menunjukkan SIM, staf memintanya untuk diperiksa.',
            recommendedPlayId: 'Bolehkah saya memverifikasi kartu identitas Anda terlebih dahulu?',
          },
        },
      },
      'step-calc': {
        guestLinePlayId:
          'Jika saya perpanjang dua jam melewati jam check-out normal, berapa total biayanya?',
        choices: {
          'lcc-keigo': {
            textPlayId: 'Dengan tarif ¥1,500 per jam, jadi perpanjangan dua jam totalnya ¥3,000.',
            guestReplyPlayId: '¥3,000, dimengerti.',
          },
          'lcc-wrong-math': {
            textPlayId: 'Karena tarifnya ¥1,500 per jam, sampai 14:00 totalnya hanya ¥1,500.',
            guestReplyPlayId: 'Tunggu—dari 12:00 ke 14:00 itu dua jam, bukannya ¥3,000?',
            mistakeExplanationPlayId:
              '[Kesalahan Hitung Biaya] Pukul 12:00 hingga 14:00 adalah dua jam penuh (2 × ¥1,500 = ¥3,000), bukan ¥1,500!',
            recommendedPlayId: 'Karena dua jam, total biayanya adalah ¥3,000.',
          },
          'lcc-baito': {
            textPlayId: 'Bagian nambah dua jamnya jadi kena ¥3,000 ya—aman?',
            guestReplyPlayId: 'Oh, ¥3,000 berarti.',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] "Bagian nambah" dan "aman?" terdengar kurang rapi saat mengonfirmasi biaya resmi.',
            recommendedPlayId: 'Perpanjangan dua jam dikenakan biaya total ¥3,000.',
          },
        },
      },
      'step-calc-2': {
        guestLinePlayId: '¥3,000, baiklah. Apakah pembayarannya bisa diselesaikan sekarang di sini?',
        choices: {
          'lcc2-keigo': {
            textPlayId: 'Tentu, pembayaran dapat dilakukan sekarang. Apakah Anda ingin menggunakan kartu?',
            guestReplyPlayId: 'Ya, silakan proses dengan kartu kredit ini.',
          },
          'lcc2-baito': {
            textPlayId: 'Iya, gesek aja kartunya sekarang ya biar cepet?',
            guestReplyPlayId: 'Um... tolong proses kartu kredit ini.',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] Hindari ungkapan "gesek aja ... biar cepet" di meja kasir.',
            recommendedPlayId: 'Apakah Anda berkenan menyelesaikan pembayaran dengan kartu kredit?',
          },
          'lcc2-sonkeigo': {
            textPlayId: 'Baik, saya yang akan membayar dengan kartu kredit Anda.',
            guestReplyPlayId: 'Bukannya saya yang membayar ya? Ini kartu saya.',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Tamu yang melakukan pembayaran; tanyakan "Apakah Anda berkenan membayar dengan kartu kredit?"',
            recommendedPlayId: 'Apakah Anda berkenan membayar dengan kartu kredit?',
          },
        },
      },
      'step-2': {
        guestLinePlayId: 'Tolong proses pembayarannya dengan kartu kredit ini.',
        pmsPromptHintPlayId:
          'Buka PMS: Verifikasi ID tamu di Verifikasi ID, lalu proses pembayaran Kartu ¥3,000 & cetak struk di Kasir.',
      },
      'step-3': {
        guestLinePlayId: '(Menunggu struk dan konfirmasi perpanjangan...)',
        choices: {
          'lc3-keigo': {
            textPlayId: 'Berikut struk pembayarannya. Silakan menikmati waktu tambahan hingga pukul 14:00.',
            guestReplyPlayId: 'Terima kasih! Saya lanjutkan sedikit pekerjaan di kamar sampai 14:00.',
          },
          'lc3-baito': {
            textPlayId: 'Nih struknya! Santai aja di kamar sampai jam 14:00 ya.',
            guestReplyPlayId: 'Oh, oke... permisi.',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] "Nih struknya" dan "santai aja" terlalu informal untuk tamu hotel bisnis.',
            recommendedPlayId: 'Ini struk Anda. Selamat menikmati waktu menginap hingga 14:00.',
          },
          'lc3-sonkeigo': {
            textPlayId: 'Perpanjangan jam 14:00 diterima, sekarang saya yang pamit istirahat.',
            guestReplyPlayId: 'Baik... terima kasih, saya kembali ke kamar dulu.',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Ucapkan selamat menikmati sisa waktu kepada tamu, bukan staf yang pergi beristirahat.',
            recommendedPlayId: 'Selamat menikmati sisa waktu menginap Anda dengan nyaman.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phrasePlayId: 'Perpanjangan check-out dapat diatur dengan biaya ¥1,500 per jam.',
        contextPlayId: 'Menjelaskan tarif late check-out per jam dengan sopan',
      },
    ],
  },

  'scn-company-receipt': {
    titlePlayId: 'Check-Out & Permintaan Struk Perusahaan',
    memoSummaryPlayId:
      'Check-out Kamar 403 (Sarapan + Minibar ¥2,400). Tamu meminta struk perusahaan atas nama: "PT Sakura Shoji".',
    docNotesPlayId: 'Check-Out Kamar 403 · Atas Nama Struk Perusahaan',
    resNotesPlayId: ['Kamar 403 · Meminta struk atas nama perusahaan'],
    steps: {
      'step-1': {
        guestLinePlayId:
          'Saya ingin check-out. Bisakah struk pembayarannya diterbitkan atas nama perusahaan saya?',
        choices: {
          'cr-keigo': {
            textPlayId: 'Tentu. Kami dapat menerbitkan struk atas nama perusahaan.',
            guestReplyPlayId: 'Itu sangat membantu. Saya {guest_name} dari Kamar 403.',
          },
          'cr-sop-nosettle': {
            textPlayId: 'Tentu. Saya langsung berikan struk kosong saja untuk Anda isi.',
            guestReplyPlayId: 'Tunggu, pihak hotel tidak bisa menuliskan nama perusahaannya langsung?',
            mistakeExplanationPlayId:
              '[Pelanggaran SOP Akuntansi] Jangan pernah menyerahkan struk kosong sebelum pembayaran selesai atau tanpa mengisi nama penerima secara resmi.',
            recommendedPlayId:
              'Saya konfirmasi nama perusahaan Anda dan terbitkan struknya segera setelah pembayaran.',
          },
          'cr-time-baito': {
            textPlayId: 'Ya, struknya jadi nama perusahaan, apakah oke tadi?',
            guestReplyPlayId: 'Ya, saya dari kamar 403.',
            mistakeExplanationPlayId:
              '[Salah Bentuk Waktu] Hindari kata lampau \'tadi\' saat menerima permintaan cetak struk perusahaan.',
            recommendedPlayId: 'Tentu, kami dapat mencetak struk perusahaan. Boleh konfirmasi nomor kamar?',
          },
        },
      },
      'step-open-2': {
        guestLinePlayId: 'Apakah saya perlu menyebutkan nama perusahaannya sekarang?',
        choices: {
          'cr1b-keigo': {
            textPlayId: 'Baik. Sambil mencatat nama perusahaannya, bolehkah saya memeriksa tagihannya?',
            guestReplyPlayId: 'Tolong cantumkan "PT Sakura Shoji". Berapa total tambahannya?',
          },
          'cr1b-sop-context': {
            textPlayId: 'Nama penerimanya saya kosongkan saja, silakan Anda isi sendiri.',
            guestReplyPlayId: 'Eh, bisa tolong cetak nama \'PT Sakura Shoji\' saja?',
            mistakeExplanationPlayId:
              '[Pelanggaran SOP Kasir] Dilarang memberikan struk kosong; staf wajib mengisi nama perusahaan secara lengkap.',
            recommendedPlayId: 'Boleh saya konfirmasi nama lengkap perusahaan untuk struknya?',
          },
          'cr1b-sonkeigo': {
            textPlayId: 'Baik, saya yang akan menyebutkan nama perusahaan saya sendiri.',
            guestReplyPlayId: '"PT Sakura Shoji". Berapa total tambahannya?',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Tamu yang menyebutkan nama perusahaan; staf menanyakannya dengan sopan.',
            recommendedPlayId: 'Bolehkah saya mengetahui nama perusahaan untuk struknya?',
          },
        },
      },
      'step-calc': {
        guestLinePlayId: 'Saya memakai sarapan dan minibar selama menginap—berapa totalnya?',
        choices: {
          'crc-keigo': {
            textPlayId: 'Biaya sarapan ¥1,600 dan minibar ¥800, sehingga total tagihan Anda ¥2,400.',
            guestReplyPlayId: '¥2,400, baik. Bisa cantumkan nama perusahaan itu di struk?',
          },
          'crc-wrong-math': {
            textPlayId: 'Saya proses ¥1,600 hanya untuk bagian sarapannya saja.',
            guestReplyPlayId: 'Tunggu, bukannya ditambah minibar ¥800 jadi totalnya ¥2,400?',
            mistakeExplanationPlayId:
              '[Kesalahan Hitung Tagihan] Anda melewatkan biaya minibar ¥800! Total sebenarnya ¥1,600 + ¥800 = ¥2,400.',
            recommendedPlayId: 'Sarapan ¥1,600 dan minibar ¥800, sehingga totalnya ¥2,400.',
          },
          'crc-baito': {
            textPlayId: 'Jajan tambahannya semua jadi ¥2,400—cocok ya?',
            guestReplyPlayId: 'Ya... ¥2,400 kan?',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] "Jajan tambahannya" kurang tepat di meja kasir hotel; selalu rincikan item tagihan dengan jelas.',
            recommendedPlayId: 'Total gabungan sarapan dan minibar adalah ¥2,400.',
          },
        },
      },
      'step-calc-2': {
        guestLinePlayId: 'Bisakah saya bayar kartu kredit dengan nama "PT Sakura Shoji" di struk?',
        choices: {
          'crc2-keigo': {
            textPlayId: 'Tentu. Saya proses pembayaran kartu dan struk atas nama PT Sakura Shoji.',
            guestReplyPlayId: 'Terima kasih. Silakan proses kartu kredit ini.',
          },
          'crc2-sop': {
            textPlayId: 'Struk perusahaan hanya berlaku untuk tunai—kartu kredit tidak bisa.',
            guestReplyPlayId: 'Tunggu, saya selalu klaim dinas pakai kartu—tolong periksa lagi.',
            mistakeExplanationPlayId:
              '[Pelanggaran Prosedur Kasir] Pembayaran kartu kredit tetap berhak mendapat struk resmi atas nama perusahaan.',
            recommendedPlayId: 'Ya, struk perusahaan juga dapat diterbitkan untuk pembayaran kartu kredit.',
          },
          'crc2-baito': {
            textPlayId: 'Sip, namanya saya pasang dan langsung saya gesek kartunya ya!',
            guestReplyPlayId: 'Ya... silakan proses kartu saya.',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] "Sip" dan "langsung saya gesek" terdengar seperti kasir toko biasa.',
            recommendedPlayId: 'Tentu. Saya akan memproses kartu Anda dengan nama perusahaan tersebut.',
          },
        },
      },
      'step-2': {
        guestLinePlayId: 'Atas nama PT Sakura Shoji, mohon proses dengan kartu kredit.',
        pmsPromptHintPlayId:
          'Di PMS Kasir: Proses pembayaran Kartu ¥2,400, masukkan "PT Sakura Shoji" pada Nama Penerima Struk, lalu klik Cetak Struk.',
      },
      'step-3': {
        guestLinePlayId: '(Menunggu staf menyerahkan struk atas nama perusahaan...)',
        choices: {
          'cr3-keigo': {
            textPlayId: 'Ini struk Anda atas nama PT Sakura Shoji. Terima kasih.',
            guestReplyPlayId: 'Sempurna, terima kasih banyak! Saya akan menginap lagi saat dinas berikutnya.',
          },
          'cr3-baito': {
            textPlayId: 'Nih struk kantornya. Sampai ketemu lagi kapan-kapan ya!',
            guestReplyPlayId: 'Oh, ya... terima kasih bantuannya.',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] "Sampai ketemu lagi kapan-kapan" tidak pantas saat melepas tamu bisnis.',
            recommendedPlayId: 'Ini struk Anda. Kami menantikan kedatangan Anda kembali.',
          },
          'cr3-sonkeigo': {
            textPlayId: 'Struk sudah diserahkan. Saya menunggu Anda datang lagi.',
            guestReplyPlayId: 'Eh... iya, terima kasih.',
            mistakeExplanationPlayId:
              '[Kalimat Canggung] "Saya menunggu Anda" terdengar tidak profesional. Gunakan salam perpisahan hotel yang hangat.',
            recommendedPlayId: 'Kami menantikan kedatangan Anda kembali di kunjungan berikutnya.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phrasePlayId: 'Atas nama siapa struk pembayaran ini ingin dicantumkan?',
        contextPlayId: 'Menanyakan nama perusahaan untuk struk perjalanan dinas',
      },
    ],
  },

  'scn-smoke-smell': {
    titlePlayId: 'Keluhan Bau Rokok di Kamar Non-Smoking',
    memoSummaryPlayId:
      'Kamar 602 (Non-Smoking Single) berbau asap rokok. Pindahkan tamu ke Single Non-Smoking bersih lain (301/501/601) dan tandai 602 sebagai Perbaikan.',
    docNotesPlayId: 'Menginap Kamar 602 · Bau asap rokok di kamar Non-Smoking',
    resNotesPlayId: ['Menginap di Kamar 602 (Single Non-Smoking)'],
    steps: {
      'step-1': {
        guestLinePlayId:
          'Permisi, saya di Kamar 602. Saya memesan Non-Smoking, tapi berbau asap rokok...',
        choices: {
          'sm-keigo': {
            textPlayId: 'Kami mohon maaf sebesar-besarnya atas bau tidak sedap di kamar.',
            guestReplyPlayId: 'Bisakah saya pindah ke kamar Non-Smoking yang lain?',
          },
          'sm-sop-blame': {
            textPlayId: 'Mungkin tamu sebelumnya merokok—boleh saya pinjamkan semprotan pewangi?',
            guestReplyPlayId: 'Saya tidak mau semprotan, saya ingin pindah ke kamar lain...',
            mistakeExplanationPlayId:
              '[Pelanggaran SOP Keluhan] Menyalahkan tamu sebelumnya dan hanya menawarkan pewangi tidak bisa diterima! Tawarkan pindah kamar terlebih dahulu.',
            recommendedPlayId: 'Kami mohon maaf. Kami segera menyiapkan kamar Non-Smoking bersih.',
          },
          'sm-sonkeigo': {
            textPlayId: 'Mohon maaf, bolehkah Anda cek kamar baru untuk saya?',
            guestReplyPlayId: 'Begini... bisakah saya dipindahkan saja ke kamar baru?',
            mistakeExplanationPlayId:
              '[Subjek Keliru] Seolah tamu yang harus membantu staf. Segera tawarkan kamar bersih.',
            recommendedPlayId: 'Kami akan segera menyiapkan kamar Non-Smoking lain untuk Anda.',
          },
        },
      },
      'step-open-2': {
        guestLinePlayId: 'Kalau memungkinkan, saya ingin segera pindah ke kamar yang bersih...',
        choices: {
          'sm1b-keigo': {
            textPlayId: 'Saya siapkan kamar Non-Smoking bersih dan periksa Kamar 602.',
            guestReplyPlayId: 'Terima kasih. Tolong jadwalkan pengecekan bau di Kamar 602 juga.',
          },
          'sm1b-sop': {
            textPlayId: 'Sayangnya hari ini kami penuh, jadi mohon bertahan di Kamar 602.',
            guestReplyPlayId: 'Tunggu, beneran penuh? Bisa tolong cek sistemnya sekali lagi?',
            mistakeExplanationPlayId:
              '[Pelanggaran SOP Keluhan] Kamar Single Non-Smoking bersih masih tersedia di Rak Kamar PMS!',
            recommendedPlayId: 'Saya akan segera menyiapkan kamar Single Non-Smoking bersih lainnya.',
          },
          'sm1b-time-baito': {
            textPlayId: 'Kalau begitu pindah ke kamar Non-Smoking lain, oke tadi?',
            guestReplyPlayId: 'Ya, tolong periksa kamar 602 juga.',
            mistakeExplanationPlayId:
              '[Salah Bentuk Waktu] Hindari kata lampau \'tadi\' saat mengonfirmasi pindah kamar sekarang.',
            recommendedPlayId: 'Kami siapkan kamar Bebas Asap Rokok lain dan periksa kamar 602.',
          },
        },
      },
      'step-2': {
        guestLinePlayId: 'Tolong lakukan pengecekan bau untuk Kamar 602 juga.',
        pmsPromptHintPlayId:
          'Buka PMS (Rak Kamar): Pindahkan tamu ke kamar Single Non-Smoking bersih dan tandai Kamar 602 sebagai Perbaikan.',
      },
      'step-3': {
        guestLinePlayId: '(Menunggu penyerahan kunci kamar Non-Smoking yang baru...)',
        choices: {
          'sm3-keigo': {
            textPlayId: 'Terima kasih telah menunggu. Ini kunci kamar baru Anda yang bersih.',
            guestReplyPlayId: 'Terima kasih. Udaranya terasa segar.',
          },
          'sm3-baito': {
            textPlayId: 'Nih kunci kamar barunya! Sori ya bikin nunggu.',
            guestReplyPlayId: 'Oh, oke... terima kasih.',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] "Nih" dan "sori ya" kurang pantas untuk standar pelayanan hotel.',
            recommendedPlayId: 'Ini kunci kamar baru Anda.',
          },
          'sm3-direction': {
            textPlayId: 'Saya menerima kunci kamar baru Anda.',
            guestReplyPlayId: 'Eh... boleh saya yang mengambil kunci barunya?',
            mistakeExplanationPlayId:
              '[Arah Terbalik] Gunakan ungkapan menyerahkan kunci baru kepada tamu.',
            recommendedPlayId: 'Sekali lagi kami mohon maaf. Ini kunci kamar baru Anda yang bersih.',
          },
        },
      },
      'step-close-2': {
        guestLinePlayId: 'Dengan ini, saya pasti bisa beristirahat dengan nyenyak malam ini.',
        choices: {
          'sm3b-keigo': {
            textPlayId: 'Sekali lagi, mohon maaf atas ketidaknyamanannya. Selamat beristirahat.',
            guestReplyPlayId: 'Terima kasih atas perhatiannya yang sopan. Selamat malam!',
          },
          'sm3b-baito': {
            textPlayId: 'Mantap udah pindah kamar! Selamat santai-santai malam ini!',
            guestReplyPlayId: 'Oh, baiklah... permisi.',
            mistakeExplanationPlayId:
              '[Etika Keliru] Jangan pernah memberi selamat atas pindah kamar karena keluhan; sampaikan permintaan maaf atas kerepotannya.',
            recommendedPlayId: 'Sekali lagi, kami mohon maaf atas kerepotan berpindah kamar.',
          },
          'sm3b-sonkeigo': {
            textPlayId: 'Terima kasih sudah pindah. Malam ini saya sendiri yang akan tidur nyenyak.',
            guestReplyPlayId: 'Tunggu... stafnya yang mau tidur?',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Doakan tamu beristirahat dengan nyaman, bukan diri Anda sendiri.',
            recommendedPlayId: 'Silakan beristirahat dengan nyaman di kamar baru Anda.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phrasePlayId: 'Kami mohon maaf sebesar-besarnya atas kekeliruan inspeksi kamar kami.',
        contextPlayId: 'Permintaan maaf resmi saat dilaporkan masalah kondisi kamar',
      },
    ],
  },

  'scn-double-booking': {
    titlePlayId: 'Penanganan Double Booking / Duplikat OTA',
    memoSummaryPlayId:
      'Ditemukan double booking di PMS (1 pre-paid, 1 duplikat OTA). Batalkan duplikat tanpa menyalahkan tamu, verifikasi ID, dan berikan Single Non-Smoking.',
    docNotesPlayId: 'ID Valid · Entri duplikat sistem OTA',
    resNotesPlayId: ['Reservasi Asli (Pre-paid)', 'Entri duplikat sistem OTA (Belum bayar)'],
    steps: {
      'step-1': {
        guestLinePlayId:
          'Selamat malam, saya {guest_name}. Saya dapat dua email konfirmasi untuk satu kamar, jadi saya khawatir...',
        choices: {
          'db-keigo': {
            textPlayId: 'Mohon maaf membuat Anda khawatir. Saya akan periksa duplikatnya segera.',
            guestReplyPlayId: 'Tolong ya. Nantinya tetap dihitung satu kamar saja, kan?',
          },
          'db-sop-blame': {
            textPlayId: 'Sepertinya Anda klik dua kali, biar saya cek biaya pembatalannya.',
            guestReplyPlayId: 'Apa? Saya cuma klik sekali, dan seharusnya tidak kena denda...',
            mistakeExplanationPlayId:
              '[Pelanggaran Etika Pelayanan] Jangan pernah menuduh tamu mengklik dua kali atau menyebut biaya pembatalan sebelum memeriksa sistem.',
            recommendedPlayId: 'Mohon maaf atas kekhawatirannya. Saya periksa entri duplikatnya segera.',
          },
          'db-sonkeigo': {
            textPlayId: 'Maaf, duplikatnya saya biarin aja dulu sampai sistem otomatis hapus.',
            guestReplyPlayId: 'Um... apakah duplikatnya bisa dihapus?',
            mistakeExplanationPlayId:
              '[Pelanggaran SOP PMS] Segera periksa dan selesaikan duplikasi reservasi agar tidak membingungkan tamu maupun penagihan.',
            recommendedPlayId: 'Saya periksa entri duplikatnya segera.',
          },
        },
      },
      'step-open-2': {
        guestLinePlayId: 'Bisakah Anda menghapus reservasi duplikatnya sekarang?',
        choices: {
          'db1b-keigo': {
            textPlayId: 'Baik, saya akan membatalkan duplikatnya. Boleh saya periksa kartu identitas Anda?',
            guestReplyPlayId: 'Lega sekali. Ini SIM saya juga.',
          },
          'db1b-time-baito': {
            textPlayId: 'Duplikatnya saya hapus, kartu identitasnya juga boleh tadi?',
            guestReplyPlayId: 'Ya... ini SIM saya.',
            mistakeExplanationPlayId:
              '[Salah Bentuk Waktu] Hindari bentuk lampau saat meminta kartu identitas tamu.',
            recommendedPlayId: 'Baik. Bolehkah saya memeriksa kartu identitas Anda untuk verifikasi?',
          },
          'db1b-direction': {
            textPlayId: 'Baik. Sekarang saya menunjukkan SIM Anda.',
            guestReplyPlayId: 'Saya yang menunjukkan SIM-nya kan? Ini kartunya.',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Tamu yang menunjukkan SIM untuk diperiksa oleh staf.',
            recommendedPlayId: 'Baik. Bolehkah saya memeriksa kartu identitas Anda?',
          },
        },
      },
      'step-2': {
        guestLinePlayId: 'Tolong pertahankan hanya satu kamar yang sudah pre-paid saja.',
        pmsPromptHintPlayId:
          'Di PMS: Batalkan reservasi duplikat di Daftar Reservasi, verifikasi ID di Verifikasi ID, dan berikan kamar Single Non-Smoking bersih di Rak Kamar.',
      },
      'step-3': {
        guestLinePlayId: '(Menunggu konfirmasi pembatalan reservasi duplikat...)',
        choices: {
          'db3-keigo': {
            textPlayId: 'Reservasi duplikat sudah dibatalkan, jadi silakan tenang.',
            guestReplyPlayId: 'Jadi saya tidak akan tertagih dua kali, kan?',
          },
          'db3-baito': {
            textPlayId: 'Batalinnya udah kelar kok, jadi aman banget!',
            guestReplyPlayId: 'Oh oke... jadi tidak kena tagihan ganda ya?',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] "Batalinnya udah kelar" terdengar tidak profesional saat menenangkan tamu soal tagihan.',
            recommendedPlayId: 'Reservasi duplikat telah dibatalkan.',
          },
          'db3-wording': {
            textPlayId: 'Saya sudah memesan duplikatnya, silakan tenang.',
            guestReplyPlayId: 'Lho, maksudnya dibatalkan kan, bukan dipesan?',
            mistakeExplanationPlayId:
              '[Salah Pilihan Kata] Pastikan menyebut membatalkan reservasi duplikat, bukan memesannya.',
            recommendedPlayId: 'Reservasi duplikat sudah dibatalkan. Tagihan Anda hanya untuk satu kamar.',
          },
        },
      },
      'step-close-2': {
        guestLinePlayId: 'Jadi sekarang benar-benar hanya satu kamar saja kan?',
        choices: {
          'db3b-keigo': {
            textPlayId: 'Ya, hanya satu kamar yang terkonfirmasi. Ini kunci kamar Anda.',
            guestReplyPlayId: 'Syukurlah saya tidak ditagih dua kali! Selamat malam.',
          },
          'db3b-baito': {
            textPlayId: 'Sip, jadinya cuma satu kamar! Nih kuncinya ya.',
            guestReplyPlayId: 'Oh oke... selamat malam.',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] "Sip" dan "nih kuncinya" kurang sopan untuk layanan hotel.',
            recommendedPlayId: 'Hanya satu kamar yang terkonfirmasi. Ini kunci kamar Anda.',
          },
          'db3b-sonkeigo': {
            textPlayId: 'Satu kamar terkonfirmasi. Saya sendiri yang akan bersantai di dalamnya.',
            guestReplyPlayId: 'Um... terima kasih. Saya menuju kamar saya sekarang.',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Doakan tamu menikmati masa menginap yang nyaman, bukan staf sendiri.',
            recommendedPlayId: 'Silakan bersantai dan menikmati masa menginap Anda.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phrasePlayId: 'Kami akan segera merapikan duplikatnya, jadi mohon tetap tenang.',
        contextPlayId: 'Menenangkan tamu ketika terjadi double booking',
      },
    ],
  },

  'scn-walkin-double-cash': {
    titlePlayId: 'Walk-In Kamar Double + Kembalian Tunai',
    memoSummaryPlayId:
      'Tamu walk-in membutuhkan Double Non-Smoking lantai tinggi untuk 2 malam (¥14,800/malam = ¥29,600), membayar Tunai ¥30,000 (kembalian ¥400). Buat Walk-in, verifikasi ID, pilih kamar 503/603, & hitung kembalian tepat.',
    docNotesPlayId: 'Walk-In Malam · Membutuhkan Double Non-Smoking Lantai Tinggi 2 Malam',
    steps: {
      'step-1': {
        guestLinePlayId:
          'Maaf datang tiba-tiba, apakah masih ada Double Non-Smoking lantai tinggi untuk dua malam?',
        choices: {
          'wdc-keigo': {
            textPlayId: 'Ya, kamar Double Non-Smoking lantai tinggi tersedia untuk dua malam.',
            guestReplyPlayId: 'Wah, menolong sekali! Apa yang perlu saya tunjukkan untuk mendaftar?',
          },
          'wdc-baito': {
            textPlayId: 'Iya, ada satu kamar Double atas lagi kosong tuh!',
            guestReplyPlayId: 'Baguslah... bisakah kita urus pendaftarannya?',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] "Kamar Double atas lagi kosong tuh" terdengar kurang rapi untuk resepsionis hotel.',
            recommendedPlayId: 'Ya, kami memiliki kamar Double Non-Smoking lantai tinggi.',
          },
          'wdc-sonkeigo': {
            textPlayId: 'Langsung saya kasih kamar lantai atas aja, gak perlu cek ketersediaan.',
            guestReplyPlayId: 'Hah? Bagaimana prosedurnya sekarang?',
            mistakeExplanationPlayId:
              '[Pelanggaran SOP Reservasi] Selalu periksa ketersediaan dan status kamar di PMS sebelum menjanjikan atau menetapkan kamar.',
            recommendedPlayId: 'Kami memiliki kamar Double Non-Smoking lantai tinggi yang tersedia.',
          },
        },
      },
      'step-open-2': {
        guestLinePlayId: 'Apakah saya perlu menunjukkan kartu identitas untuk mendaftar?',
        choices: {
          'wdc1b-keigo': {
            textPlayId: 'Ya, bolehkah saya melihat kartu identitas Anda untuk pendaftaran?',
            guestReplyPlayId: 'Tentu, ini SIM saya. Berapa biaya dua malam?',
          },
          'wdc1b-sop': {
            textPlayId: 'Karena tanpa reservasi, silakan masuk tanpa verifikasi identitas.',
            guestReplyPlayId: 'Tunggu, tidak dicek? Saya tunjukkan SIM untuk jaga-jaga.',
            mistakeExplanationPlayId:
              '[Pelanggaran SOP Keamanan] Tamu walk-in WAJIB diverifikasi kartu identitasnya sebelum penempatan kamar.',
            recommendedPlayId: 'Bolehkah saya memverifikasi kartu identitas Anda untuk pendaftaran?',
          },
          'wdc1b-baito': {
            textPlayId: 'Buat daftar, ada SIM atau kartu apa gitu yang bisa dilihat?',
            guestReplyPlayId: 'Ya, ini SIM saya. Berapa biaya dua malam?',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] "Buat daftar" dan "apa gitu" kurang mencerminkan kesigapan resepsionis hotel.',
            recommendedPlayId: 'Bolehkah saya melihat kartu identitas Anda untuk pendaftaran?',
          },
        },
      },
      'step-calc': {
        guestLinePlayId: 'Berapa total biaya untuk dua malam?',
        choices: {
          'wdcc-keigo': {
            textPlayId: 'Tarif kamar Double ¥14,800 per malam, jadi dua malam totalnya ¥29,600.',
            guestReplyPlayId: '¥29,600, baik. Berapa kembalian dari uang tunai ¥30,000?',
          },
          'wdcc-wrong-math': {
            textPlayId: 'Kamar Double untuk dua malam totalnya menjadi ¥28,000.',
            guestReplyPlayId: 'Tunggu, kalau semalam ¥14,800, bukannya dua malam ¥29,600?',
            mistakeExplanationPlayId:
              '[Kesalahan Hitung Tarif] Tarif kamar Double ¥14,800/malam (2 × ¥14,800 = ¥29,600).',
            recommendedPlayId: 'Total untuk dua malam adalah ¥29,600.',
          },
          'wdcc-baito': {
            textPlayId: 'Jadi borongan dua malamnya kena ¥29,600, oke?',
            guestReplyPlayId: 'Baik... berapa kembalian dari ¥30,000?',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] "Borongan dua malamnya" tidak sesuai dengan standar kasir hotel.',
            recommendedPlayId: 'Total biaya untuk dua malam adalah ¥29,600.',
          },
        },
      },
      'step-calc-2': {
        guestLinePlayId: 'Jika saya membayar tunai ¥30,000, berapa kembalian saya?',
        choices: {
          'wdcc2-keigo': {
            textPlayId: 'Dari pembayaran ¥30,000, uang kembalian Anda adalah ¥400.',
            guestReplyPlayId: 'Sangat jelas. Ini uang tunai ¥30,000-nya.',
          },
          'wdcc2-wrong-math': {
            textPlayId: 'Dari ¥30,000 dikurangi ¥29,600, kembalian Anda menjadi ¥2,000.',
            guestReplyPlayId: 'Tunggu, ¥30,000 dikurangi ¥29,600 itu ¥400, kan?',
            mistakeExplanationPlayId:
              '[Kesalahan Hitung Kembalian] ¥30,000 − ¥29,600 = ¥400, bukan ¥2,000!',
            recommendedPlayId: 'Uang kembalian tepat Anda adalah ¥400.',
          },
          'wdcc2-baito': {
            textPlayId: 'Dari ¥30,000, susuknya jadi ¥400 ya!',
            guestReplyPlayId: 'Oke... ini ¥30,000-nya.',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] Kata "susuknya" terdengar terlalu informal di meja kasir hotel.',
            recommendedPlayId: 'Dari ¥30,000, kembalian Anda adalah ¥400.',
          },
        },
      },
      'step-2': {
        guestLinePlayId: 'Ini SIM saya dan uang tunai ¥30,000. Mohon struk dan kembaliannya.',
        pmsPromptHintPlayId:
          'Di PMS: Buat Walk-in (Double, Non-Smoking, 2 malam, Lantai Tinggi), verifikasi ID, pilih Kamar 503 atau 603, hitung kembalian ¥400 & cetak struk.',
      },
      'step-3': {
        guestLinePlayId: '(Menunggu kembalian, struk, dan kunci kamar dari staf...)',
        choices: {
          'wdc3-keigo': {
            textPlayId: 'Berikut kembalian ¥400, struk pembayaran, dan kunci kamar Anda. Selamat beristirahat.',
            guestReplyPlayId: 'Kembaliannya juga sudah saya hitung—semua pas. Terima kasih banyak!',
          },
          'wdc3-baito': {
            textPlayId: 'Kembaliannya jadi ¥400 ya! Nih kuncinya sekalian.',
            guestReplyPlayId: 'Oh oke... dan ini struknya ya?',
            mistakeExplanationPlayId:
              '[Nada Kasir Santai] Menggunakan gaya bahasa terlalu santai saat mengembalikan uang kembalian dan kunci.',
            recommendedPlayId: 'Ini uang kembalian ¥400 Anda; mohon periksa kembali jumlahnya.',
          },
          'wdc3-direction': {
            textPlayId: 'Saya menerima kembalian ¥400. Silakan beristirahat.',
            guestReplyPlayId: 'Lho, bukannya saya yang menerima kembaliannya?',
            mistakeExplanationPlayId:
              '[Arah Transaksi Terbalik] Uang kembalian diberikan kepada tamu, bukan diterima staf.',
            recommendedPlayId: 'Ini kembalian ¥400, struk pembayaran, dan kunci kamar Anda.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phrasePlayId: 'Ini kembalian ¥400 Anda; mohon periksa kembali jumlahnya.',
        contextPlayId: 'Menyerahkan uang kembalian tunai dengan sopan di kasir hotel',
      },
    ],
  },

  'scn-early-checkin': {
    titlePlayId: 'Early Check-In & Penitipan Bagasi (Kamar Dibersihkan)',
    memoSummaryPlayId:
      'Tamu tiba lebih awal (12:30). Kamar yang dialokasikan (201, Single Non-Smoking) masih berstatus Kotor di Rak Kamar. Verifikasi ID & catat Penitipan Bagasi di Daftar Reservasi.',
    docNotesPlayId: 'Tiba pukul 12:30 · Kamar 201 masih dibersihkan (Dirty)',
    resNotesPlayId: ['Tiba awal 12:30 · Kamar 201 masih dibersihkan'],
    steps: {
      'step-1': {
        guestLinePlayId:
          'Selamat siang. Saya tiba lebih awal sebelum 15:00—bisa check-in sekarang, atau titip bagasi?',
        choices: {
          'ec-keigo': {
            textPlayId: 'Selamat datang. Saya cek kesiapan kamar dulu, boleh tahu nama Anda?',
            guestReplyPlayId: 'Saya {guest_name}. Maaf datang terlalu awal.',
          },
          'ec-sop-blind': {
            textPlayId: 'Karena belum jam 15:00, kami tolak early check-in. Tunggu di lobi.',
            guestReplyPlayId: 'Tunggu, bagasi saya pun tidak bisa dititipkan sementara...?',
            mistakeExplanationPlayId:
              '[Pelanggaran SOP Pelayanan] Staf harus memeriksa status kamar di PMS dulu dan menawarkan penitipan bagasi daripada langsung menolak tamu.',
            recommendedPlayId: 'Saya periksa status kamar dan tawarkan penitipan bagasi bila perlu.',
          },
          'ec-time-baito': {
            textPlayId: 'Pembersihan mungkin belum selesai; boleh saya titip tas tadi?',
            guestReplyPlayId: 'Oh, ya... kalau belum siap saya ingin menitipkan tas.',
            mistakeExplanationPlayId:
              '[Salah Bentuk Waktu] Hindari kata lampau \'tadi\' saat menawarkan penitipan bagasi sekarang.',
            recommendedPlayId: 'Izinkan saya cek status kamar. Kami dapat menitipkan bagasi Anda.',
          },
        },
      },
      'step-open-2': {
        guestLinePlayId: 'Saya {guest_name}. Kalau masih dibersihkan, boleh saya titipkan tas saya?',
        choices: {
          'ec1b-keigo': {
            textPlayId: 'Tentu, jika kamar masih dibersihkan bagasi kami simpan. Boleh lihat ID?',
            guestReplyPlayId: 'Terima kasih. Ini SIM saya.',
          },
          'ec1b-sop-context': {
            textPlayId: 'Penitipan bagasi hanya tersedia setelah check-out saja.',
            guestReplyPlayId: 'Lho, sebelum check-in tidak bisa titip tas? Repot sekali...',
            mistakeExplanationPlayId:
              '[Pelanggaran SOP Layanan] Hotel melayani penitipan bagasi baik sebelum check-in maupun setelah check-out.',
            recommendedPlayId: 'Kami senang menitipkan bagasi Anda. Bolehkah saya memeriksa kartu identitas?',
          },
          'ec1b-direction': {
            textPlayId: 'Ya, saya yang akan menunjukkan kartu identitas Anda.',
            guestReplyPlayId: 'Maksudnya SIM saya kan? Ini kartunya.',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Tamu yang menunjukkan identitas, staf hanya memintanya untuk verifikasi.',
            recommendedPlayId: 'Baik. Bolehkah saya memeriksa kartu identitas untuk mencatat bagasi?',
          },
        },
      },
      'step-2': {
        guestLinePlayId: 'Apakah kamar saya sudah selesai dibersihkan? Jika belum, tolong simpan bagasinya.',
        pmsPromptHintPlayId:
          'Di PMS: Verifikasi ID di Verifikasi ID, cek Kamar 201 di Rak Kamar (masih Dirty), lalu klik Titip Bagasi pada reservasi di Daftar Reservasi.',
      },
      'step-3': {
        guestLinePlayId: '(Menunggu tiket klaim bagasi dari staf...)',
        choices: {
          'ec3-keigo': {
            textPlayId: 'Bagasi Anda sudah kami simpan dengan aman. Berikut tiket klaim Anda.',
            guestReplyPlayId: 'Terima kasih. Sekitar pukul berapa saya bisa kembali masuk kamar?',
          },
          'ec3-baito': {
            textPlayId: 'Tasnya udah disimpen aman sekarang!',
            guestReplyPlayId: 'Oh oke... bagaimana dengan tiket klaim dan jam kembalinya?',
            mistakeExplanationPlayId:
              '[Terlalu Kasual & Lupa Tiket] Lupa menyerahkan tiket klaim penitipan bagasi dan memakai gaya bicara santai.',
            recommendedPlayId: 'Bagasi Anda sudah kami simpan aman. Ini tiket klaim Anda.',
          },
          'ec3-direction': {
            textPlayId: 'Saya menerima tas Anda dan menahan tiket pengambilannya.',
            guestReplyPlayId: 'Eh... bukannya tiket klaimnya saya yang pegang?',
            mistakeExplanationPlayId:
              '[Arah Terbalik] Tiket klaim bagasi wajib diserahkan kepada tamu, bukan ditahan staf.',
            recommendedPlayId: 'Ini tiket klaim bagasi Anda. Kami jaga barang Anda hingga check-in.',
          },
        },
      },
      'step-close-2': {
        guestLinePlayId: 'Jika saya kembali sekitar 15:00, bisakah langsung check-in?',
        choices: {
          'ec3b-keigo': {
            textPlayId: 'Ya, tunjukkan tiket ini saat kembali pukul 15:00. Selamat menikmati waktu Anda.',
            guestReplyPlayId: 'Baik, saya kembali pukul 15:00 kalau begitu. Terima kasih banyak!',
          },
          'ec3b-baito': {
            textPlayId: 'Sip, balik lagi jam 15:00 ya! Have fun!',
            guestReplyPlayId: 'Oh oke... saya kembali pukul 15:00.',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] Lupa mengingatkan tamu membawa tiket klaim dan terdengar terlalu santai.',
            recommendedPlayId: 'Mohon tunjukkan tiket klaim Anda saat kembali pukul 15:00.',
          },
          'ec3b-sonkeigo': {
            textPlayId: 'Ya, saya sendiri yang akan kembali ke hotel pukul 15:00.',
            guestReplyPlayId: 'Tunggu, saya yang kembali pukul 15:00 kan?',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Tamu yang kembali pukul 15:00 ("Saat Anda kembali pukul 15:00"), bukan staf.',
            recommendedPlayId: 'Silakan temui kami di resepsionis saat Anda kembali pukul 15:00.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phrasePlayId: 'Bagasi Anda akan kami simpan dengan aman hingga kamar siap.',
        contextPlayId: 'Menawarkan dan mengonfirmasi penitipan bagasi saat tiba lebih awal',
      },
    ],
  },

  'scn-foreign-passport-law': {
    titlePlayId: 'Check-In Tamu Asing & Regulasi Paspor',
    memoSummaryPlayId:
      'Wisatawan mancanegara memesan Double Non-Smoking (1 malam, Pre-paid). Jelaskan dengan sopan UU Perhotelan Jepang yang mewajibkan pemeriksaan & salinan paspor, verifikasi ID, dan berikan kamar Double Non-Smoking.',
    docNotesPlayId: 'Tamu Internasional · Wajib salinan paspor (UU Perhotelan)',
    resNotesPlayId: ['Double Non-Smoking 1 Malam (Pre-paid · Tamu Asing)'],
    steps: {
      'step-1': {
        guestLinePlayId: 'Permisi, saya ingin check-in. Kenapa diperlukan fotokopi paspor saya?',
        choices: {
          'fpl-keigo': {
            textPlayId: 'Mohon maaf membuat khawatir. Ini diwajibkan oleh hukum perhotelan Jepang.',
            guestReplyPlayId: 'Oh, begitu—diwajibkan oleh hukum. Apakah salinannya dijaga aman?',
          },
          'fpl-baito': {
            textPlayId: 'Ini memang aturan hotel sini aja sih—boleh difotokopi ya?',
            guestReplyPlayId: 'Umm... maksud Anda itu memang aturan hukum resmi?',
            mistakeExplanationPlayId:
              '[Kurang Informatif & Terlalu Kasual] Gagal menjelaskan dasar hukum (UU Perhotelan) sehingga terkesan aturan sepihak.',
            recommendedPlayId: 'Hal ini diwajibkan berdasarkan UU Usaha Perhotelan Jepang.',
          },
          'fpl-sonkeigo': {
            textPlayId: 'Sesuai aturan, saya akan memeriksa paspor saya sendiri dulu.',
            guestReplyPlayId: 'Hah... jadi Anda tetap butuh salinannya ya?',
            mistakeExplanationPlayId:
              '[Subjek & Tata Kalimat Keliru] Staf memeriksa paspor tamu ("Izinkan saya memeriksa paspor Anda").',
            recommendedPlayId: 'Sesuai ketentuan hukum, izinkan saya memeriksa paspor Anda.',
          },
        },
      },
      'step-open-2': {
        guestLinePlayId: 'Apakah data pribadi saya akan disimpan dengan aman?',
        choices: {
          'fpl1b-keigo': {
            textPlayId: 'Ya, kami menjaganya dengan ketat. Bolehkah saya melihat paspor Anda?',
            guestReplyPlayId: 'Itu menenangkan saya. Ini paspor saya.',
          },
          'fpl1b-sop': {
            textPlayId: 'Jika Anda khawatir, kami bisa lewati cek paspor kali ini.',
            guestReplyPlayId: 'Tunggu, bukannya wajib menurut hukum? Saya tunjukkan untuk jaga-jaga.',
            mistakeExplanationPlayId:
              '[Pelanggaran Hukum & SOP] Pemeriksaan dan penyalinan paspor tamu asing wajib menurut UU Perhotelan dan tidak boleh dilewati.',
            recommendedPlayId: 'Kami mengelola seluruh data dengan ketat, mohon tunjukkan paspor Anda.',
          },
          'fpl1b-baito': {
            textPlayId: 'Iya, aman kok datanya—bisa pinjam paspornya sebentar?',
            guestReplyPlayId: 'Oke... ini paspor saya.',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] Bahasa terlalu santai tidak cukup meyakinkan tamu asing soal keamanan data pribadi.',
            recommendedPlayId: 'Kami menyimpannya dengan aman. Bolehkah saya melihat paspor Anda?',
          },
        },
      },
      'step-2': {
        guestLinePlayId: 'Saya memesan kamar Double Non-Smoking, dan sudah pre-paid.',
        pmsPromptHintPlayId:
          'Di PMS: Verifikasi Paspor di Verifikasi ID dan berikan kamar Double Non-Smoking bersih di Rak Kamar.',
      },
      'step-3': {
        guestLinePlayId: '(Menunggu pengembalian paspor dan penyerahan kunci kamar...)',
        choices: {
          'fpl3-keigo': {
            textPlayId: 'Terima kasih atas kerja samanya. Ini paspor dan kunci kamar Anda.',
            guestReplyPlayId: 'Sudah saya cek keduanya. Ke arah mana liftnya?',
          },
          'fpl3-baito': {
            textPlayId: 'Nih paspornya balik ya! Kuncinya sekalian nih.',
            guestReplyPlayId: 'Oh, terima kasih... boleh saya naik ke kamar?',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] Gaya bicara terlalu santai saat mengembalikan dokumen perjalanan resmi.',
            recommendedPlayId: 'Ini paspor dan kunci kamar Anda.',
          },
          'fpl3-sonkeigo': {
            textPlayId: 'Baik, paspor Anda saya simpan untuk saya sendiri dulu.',
            guestReplyPlayId: 'Um... terima kasih, saya menuju kamar saya.',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Anda mengembalikan paspor kepada tamu ("Ini paspor dan kunci kamar Anda").',
            recommendedPlayId: 'Ini paspor Anda.',
          },
        },
      },
      'step-close-2': {
        guestLinePlayId: 'Apakah liftnya berada di sebelah kanan meja resepsionis?',
        choices: {
          'fpl3b-keigo': {
            textPlayId: 'Ya, benar sekali. Selamat menikmati kunjungan Anda di Jepang.',
            guestReplyPlayId: 'Penjelasan Anda sangat jelas dan meyakinkan. Terima kasih banyak!',
          },
          'fpl3b-baito': {
            textPlayId: 'Iya, di arah sana tuh! Selamat bersenang-senang!',
            guestReplyPlayId: 'Oke, dimengerti.',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] "Di arah sana tuh" kurang menunjukkan kehalusan layanan hotel.',
            recommendedPlayId: 'Ya, benar sekali. Selamat menikmati masa menginap Anda di Jepang.',
          },
          'fpl3b-sonkeigo': {
            textPlayId: 'Ya, saya sendiri yang akan menikmati kunjungan saya di Jepang.',
            guestReplyPlayId: 'Um... terima kasih, saya ke kamar dulu.',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Doakan tamu menikmati kunjungan di Jepang ("Selamat menikmati kunjungan Anda di Jepang"), bukan diri sendiri.',
            recommendedPlayId: 'Selamat menikmati waktu Anda di Jepang.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phrasePlayId: 'Berdasarkan UU Perhotelan Jepang, kami mohon izin memeriksa paspor Anda.',
        contextPlayId: 'Menjelaskan aturan paspor kepada tamu mancanegara dengan sopan',
      },
    ],
  },

  'scn-stay-extension': {
    titlePlayId: 'Perpanjangan Menginap (+1 Malam Tambahan)',
    memoSummaryPlayId:
      'Tamu Kamar 301 ingin memperpanjang 1 malam. Klik "Perpanjang +1 Malam" di Daftar Reservasi / Rak Kamar, lalu proses pembayaran Kartu ¥9,800 & cetak struk.',
    docNotesPlayId: 'Menginap Kamar 301 · Perpanjang +1 Malam (Single ¥9,800)',
    resNotesPlayId: ['Kamar 301 · Ingin memperpanjang 1 malam tambahan'],
    steps: {
      'step-1': {
        guestLinePlayId:
          'Selamat pagi. Perjalanan dinas saya diperpanjang—bisa tambah satu malam di kamar sama?',
        choices: {
          'ext-keigo': {
            textPlayId: 'Selamat pagi. Saya periksa ketersediaan kamar Anda segera.',
            guestReplyPlayId: 'Terima kasih. Saya {guest_name} di Kamar 301.',
          },
          'ext-time-baito': {
            textPlayId: 'Selamat pagi. Boleh saya cek perpanjangannya tadi?',
            guestReplyPlayId: 'Eh... saya dari kamar 301, mohon diperiksa.',
            mistakeExplanationPlayId:
              '[Salah Bentuk Waktu] Hindari kata lampau \'tadi\' saat baru akan memeriksa perpanjangan menginap.',
            recommendedPlayId: 'Selamat pagi. Saya periksa ketersediaan kamar untuk perpanjangan Anda.',
          },
          'ext-sonkeigo': {
            textPlayId: 'Selamat pagi. Saya jelaskan prosedur perpanjangan saya sendiri.',
            guestReplyPlayId: 'Um... saya {guest_name} dari Kamar 301.',
            mistakeExplanationPlayId:
              '[Kalimat Tidak Jelas] Gunakan kalimat layanan yang jelas: "Saya periksa ketersediaan kamar Anda segera."',
            recommendedPlayId: 'Izinkan saya memeriksa perpanjangan menginap Anda segera.',
          },
        },
      },
      'step-open-2': {
        guestLinePlayId: 'Apakah memungkinkan tetap di kamar yang sama sampai besok?',
        choices: {
          'ext1b-keigo': {
            textPlayId: 'Ya, kamar yang sama dapat diperpanjang. Mohon tunggu sebentar.',
            guestReplyPlayId: 'Lega sekali. Berapa biaya untuk satu malam tambahan?',
          },
          'ext1b-sop': {
            textPlayId: 'Semua perpanjangan mewajibkan check-out sementara terlebih dahulu.',
            guestReplyPlayId: 'Tunggu, saya harus keluar dulu? Kamarnya tidak tersedia?',
            mistakeExplanationPlayId:
              '[Kesalahan Prosedur PMS] Kamar dapat diperpanjang langsung (+1 Malam) tanpa check-out sementara.',
            recommendedPlayId: 'Anda dapat memperpanjang langsung di kamar yang sama.',
          },
          'ext1b-baito': {
            textPlayId: 'Iya, kamar yang itu aman banget buat ditambahin!',
            guestReplyPlayId: 'Oh oke... berapa biaya semalamnya?',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] "Aman banget buat ditambahin" tidak cocok untuk standar hotel.',
            recommendedPlayId: 'Ya, kami dapat memperpanjang masa inap Anda di kamar yang sama.',
          },
        },
      },
      'step-calc': {
        guestLinePlayId: 'Berapa biayanya untuk menambah satu malam di kamar Single yang sama?',
        choices: {
          'extc-keigo': {
            textPlayId: 'Satu malam tambahan di kamar Single Anda adalah ¥9,800.',
            guestReplyPlayId: '¥9,800, dimengerti. Bisakah saya membayar dengan kartu kredit?',
          },
          'extc-wrong-math': {
            textPlayId: 'Karena perpanjangan, khusus untuk Anda hanya ¥5,000 saja.',
            guestReplyPlayId: 'Tunggu, bukannya tarif kamar Single ¥9,800 per malam?',
            mistakeExplanationPlayId:
              '[Kesalahan Tarif Kamar] Tarif resmi Kamar Single ¥9,800/malam; staf tidak boleh mengarang diskon ¥5,000 tanpa izin.',
            recommendedPlayId: 'Tarif untuk satu malam di kamar Single adalah ¥9,800.',
          },
          'extc-baito': {
            textPlayId: 'Jadi tambahan semalamnya kena ¥9,800, oke?',
            guestReplyPlayId: 'Oh oke... bisa bayar pakai kartu?',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] "Kena ... oke?" terlalu santai untuk hotel bisnis.',
            recommendedPlayId: 'Tarif untuk satu malam tambahan adalah ¥9,800.',
          },
        },
      },
      'step-calc-2': {
        guestLinePlayId: 'Apakah ¥9,800 diselesaikan dengan kartu kredit sekarang?',
        choices: {
          'extc2-keigo': {
            textPlayId: 'Ya, kami akan memproses pembayaran kartu kredit Anda segera.',
            guestReplyPlayId: 'Silakan proses dengan kartu kredit ini kalau begitu.',
          },
          'extc2-baito': {
            textPlayId: 'Iya, langsung saya gesek kartunya sekarang ya?',
            guestReplyPlayId: 'Ya... silakan proses kartu ini.',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] "Langsung saya gesek" tidak profesional di meja resepsionis.',
            recommendedPlayId: 'Kami akan segera memproses pembayaran kartu kredit Anda.',
          },
          'extc2-sonkeigo': {
            textPlayId: 'Ya, saya sendiri yang akan menagih kartu milik saya untuk Anda.',
            guestReplyPlayId: 'Tunggu, saya yang bayar kan? Ini kartu saya.',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Tamu yang membayar dengan kartu; katakan "Kami akan memproses pembayaran kartu Anda."',
            recommendedPlayId: 'Kami akan memproses pembayaran kartu kredit Anda sekarang.',
          },
        },
      },
      'step-2': {
        guestLinePlayId: 'Tolong proses dengan kartu kredit saya.',
        pmsPromptHintPlayId:
          'Di PMS: Klik "Perpanjang +1 Malam" di Daftar Reservasi atau Kamar 301, lalu proses Kartu ¥9,800 & cetak struk di Kasir.',
      },
      'step-3': {
        guestLinePlayId: '(Menunggu konfirmasi perpanjangan dan penyerahan struk...)',
        choices: {
          'ext3-keigo': {
            textPlayId: 'Perpanjangan dan pembayaran Anda selesai. Ini struk Anda.',
            guestReplyPlayId: 'Praktis sekali tidak perlu pindah kamar! Terima kasih banyak.',
          },
          'ext3-baito': {
            textPlayId: 'Perpanjangannya udah masuk! Silakan santai lagi.',
            guestReplyPlayId: 'Oh oke... terima kasih.',
            mistakeExplanationPlayId:
              '[Terlalu Singkat & Santai] Terkesan terburu-buru dan lupa menyerahkan struk pembayaran secara resmi.',
            recommendedPlayId: 'Perpanjangan menginap Anda selesai. Ini struk Anda.',
          },
          'ext3-sonkeigo': {
            textPlayId: 'Perpanjangan selesai. Hari ini pun saya akan beristirahat nyaman.',
            guestReplyPlayId: 'Tunggu... stafnya yang mau istirahat?',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Sampaikan kepada tamu ("Selamat melanjutkan masa menginap Anda"), bukan tentang staf beristirahat.',
            recommendedPlayId: 'Selamat melanjutkan waktu menginap Anda bersama kami.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phrasePlayId: 'Izinkan saya memproses perpanjangan masa menginap Anda segera.',
        contextPlayId: 'Membantu tamu yang ingin memperpanjang masa menginap',
      },
    ],
  },

  'scn-forgotten-item': {
    titlePlayId: 'Pertanyaan Barang Tertinggal Setelah Check-Out',
    memoSummaryPlayId:
      'Tamu yang sudah check-out (Kamar 201) kembali mencari charger yang tertinggal. Verifikasi ID di Verifikasi ID, lalu klik "Cek Barang Tertinggal" di Daftar Reservasi.',
    docNotesPlayId: 'Sudah Check-Out Kamar 201 · Mencari Charger Tertinggal',
    resNotesPlayId: ['Ditemukan housekeeping: Charger USB-C Putih (Kamar 201)'],
    lostItemDescPlayId: 'Charger USB-C Putih (Kamar 201)',
    steps: {
      'step-1': {
        guestLinePlayId:
          'Permisi, saya check-out tadi pagi. Sepertinya charger saya tertinggal di kamar...',
        choices: {
          'fi-keigo': {
            textPlayId: 'Terima kasih menunggu. Soal barang tertinggal, boleh tahu nama Anda?',
            guestReplyPlayId: 'Saya {guest_name}; saya menginap di Kamar 201.',
          },
          'fi-time-baito': {
            textPlayId: 'Boleh saya cek barang tertinggalnya tadi?',
            guestReplyPlayId: 'Saya dari kamar 201. Mohon diperiksa.',
            mistakeExplanationPlayId:
              '[Salah Bentuk Waktu] Hindari kata lampau \'tadi\' saat baru akan memeriksa barang tertinggal.',
            recommendedPlayId: 'Saya periksa catatan barang temuan kami. Barang apa yang tertinggal?',
          },
          'fi-sonkeigo': {
            textPlayId: 'Saya cek dulu barang hilang milik saya sendiri.',
            guestReplyPlayId: 'Nama saya {guest_name}. Apakah perlu lihat KTP?',
            mistakeExplanationPlayId:
              '[Kaku & Subjek Keliru] Gunakan kalimat sopan yang jelas: "Izinkan saya memeriksa catatan barang temuan kami."',
            recommendedPlayId: 'Izinkan saya segera memeriksa catatan barang temuan kami.',
          },
        },
      },
      'step-open-2': {
        guestLinePlayId: 'Saya {guest_name} dari Kamar 201. Kalau ditemukan, bisakah langsung saya ambil?',
        choices: {
          'fi1b-keigo': {
            textPlayId: 'Untuk verifikasi identitas dan pengecekan, boleh lihat ID Anda?',
            guestReplyPlayId: 'Ya, ini kartunya. Terima kasih sudah memeriksa.',
          },
          'fi1b-sop-nocheck': {
            textPlayId: 'Oh, charger putih ditemukan! Ambil saja—tidak perlu cek ID.',
            guestReplyPlayId: 'Tunggu, bagaimana Anda yakin ini milik saya tanpa cek ID...?',
            mistakeExplanationPlayId:
              '[Pelanggaran SOP Keamanan Lost & Found] Sebelum memberi tahu detail barang temuan atau menyerahkannya, staf WAJIB memverifikasi nama dan ID tamu!',
            recommendedPlayId: 'Setelah memverifikasi identitas Anda, saya akan mengecek daftar temuan.',
          },
          'fi1b-direction': {
            textPlayId: 'Baik. Saya yang akan menunjukkan identitas Anda.',
            guestReplyPlayId: 'Saya yang menunjukkan identitas kan? Ini kartunya.',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Tamu yang menunjukkan identitas untuk verifikasi pengambilan barang.',
            recommendedPlayId: 'Bolehkah saya memeriksa kartu identitas sebelum menyerahkan barangnya?',
          },
        },
      },
      'step-2': {
        guestLinePlayId: 'Semoga saja ditemukan...',
        pmsPromptHintPlayId:
          'Di PMS: Verifikasi ID di Verifikasi ID, lalu klik "Cek Barang Tertinggal" pada kartu reservasi tamu di Daftar Reservasi.',
      },
      'step-3': {
        guestLinePlayId: '(Menunggu hasil pengecekan dan pengembalian barang tertinggal...)',
        choices: {
          'fi3-keigo': {
            textPlayId: 'Terima kasih telah menunggu. Charger Anda ditemukan aman, ini barangnya.',
            guestReplyPlayId: 'Oh, benar itu punya saya! Terima kasih sudah menjaganya.',
          },
          'fi3-baito': {
            textPlayId: 'Nih barang ketinggalannya! Untung banget ketemu ya?',
            guestReplyPlayId: 'Oh, iya... sangat membantu.',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] "Nih" dan "untung banget ketemu ya?" kurang pantas saat mengembalikan barang milik tamu.',
            recommendedPlayId: 'Kami senang barang Anda ditemukan dengan aman. Ini barangnya.',
          },
          'fi3-direction': {
            textPlayId: 'Saya menerima pengisi daya milik Anda.',
            guestReplyPlayId: 'Eh... bukannya saya yang menerima pengisi dayanya kembali?',
            mistakeExplanationPlayId:
              '[Arah Terbalik] Anda mengembalikan pengisi daya kepada tamu, bukan menerimanya.',
            recommendedPlayId: 'Pengisi daya Anda ditemukan dengan aman. Ini kami kembalikan.',
          },
        },
      },
      'step-close-2': {
        guestLinePlayId: 'Itu sangat membantu saya. Saya pamit berangkat sekarang.',
        choices: {
          'fi3b-keigo': {
            textPlayId: 'Hati-hati di perjalanan pulang. Kami menantikan kedatangan Anda lagi.',
            guestReplyPlayId: 'Terima kasih banyak sudah menyimpannya dengan aman! Saya akan menginap lagi!',
          },
          'fi3b-baito': {
            textPlayId: 'Oke, makasih udah belanja di toko kami! Dadah!',
            guestReplyPlayId: 'Belanja di toko...? Ya sudah, permisi.',
            mistakeExplanationPlayId:
              '[Kesalahan Istilah] "Belanja di toko kami" cocok untuk ritel, bukan meja resepsionis hotel.',
            recommendedPlayId: 'Selamat jalan pulang. Kami menantikan kedatangan Anda kembali.',
          },
          'fi3b-sop-context': {
            textPlayId: 'Bagaimana menginap Anda? Silakan beristirahat di kamar Anda.',
            guestReplyPlayId: 'Lho, saya sudah check-out tadi... baiklah, saya pulang dulu.',
            mistakeExplanationPlayId:
              '[Salah Konteks] Tamu sudah check-out; ucapkan selamat jalan yang hangat, bukan istirahat di kamar.',
            recommendedPlayId: 'Hati-hati dalam perjalanan pulang. Kami nantikan kedatangan Anda kembali.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phrasePlayId: 'Kami lega barang Anda dapat ditemukan dengan aman.',
        contextPlayId: 'Mengembalikan barang yang tertinggal kepada tamu',
      },
    ],
  },

  'scn-hakuba-twin-compare': {
    titlePlayId: 'Reservasi: Perbandingan Twin vs. Classic Twin',
    memoSummaryPlayId:
      'Tamu membandingkan Twin Bedroom (¥60,000/malam) vs Classic Twin (¥80,000/malam, Non-Smoking + Sarapan), memilih Classic Twin 2 malam (¥160,000, Tanpa Deposit, Kartu) & konfirmasi jam tiba.',
    docNotesPlayId: 'Pendaftaran reservasi baru tanpa uang jaminan.',
    roomPlanLabelPlayId: 'Classic Twin (Non-Smoking · Sarapan)',
    steps: {
      'step-1': {
        guestLinePlayId:
          'Permisi, saya ingin pesan dua malam di Alps Hotel Hakuba. Apa beda Twin dan Classic Twin?',
        choices: {
          'hk1-keigo': {
            textPlayId: 'Twin standar ¥60,000; Classic Twin Non-Smoking dengan sarapan ¥80,000.',
            guestReplyPlayId: 'Classic Twin yang sudah termasuk sarapan menarik! Saya pesan dua malam.',
          },
          'hk1-baito': {
            textPlayId: 'Twin-nya ¥60,000, Classic-nya ¥80,000—mau ambil yang itu aja?',
            guestReplyPlayId: 'Bedanya apa selain harga? Baiklah, saya pesan Classic Twin dua malam.',
            mistakeExplanationPlayId:
              '[Kurang Informatif & Kasual] Lupa menjelaskan perbedaan fasilitas utama (Non-Smoking + Sarapan) serta memakai bahasa terlalu santai.',
            recommendedPlayId:
              'Classic Twin adalah kamar Non-Smoking termasuk sarapan seharga ¥80,000 per malam.',
          },
          'hk1-sonkeigo': {
            textPlayId: 'Classic Twin termasuk sarapan untuk saya seharga ¥80,000.',
            guestReplyPlayId: 'Tunggu, saya yang makan sarapannya kan...? Saya pilih Classic Twin.',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Sarapan disediakan untuk tamu ("sudah termasuk sarapan"), bukan dimakan staf.',
            recommendedPlayId: 'Classic Twin sudah termasuk sarapan seharga ¥80,000 per malam.',
          },
        },
      },
      'step-open-2': {
        guestLinePlayId: 'Saya mau pesan Classic Twin dua malam—apa syarat pendaftarannya?',
        choices: {
          'hk1b-keigo': {
            textPlayId: 'Tentu. Bolehkah saya memeriksa kartu identitas untuk pendaftaran?',
            guestReplyPlayId: 'Ya, ini SIM saya. Berapa total untuk dua malam?',
          },
          'hk1b-sop': {
            textPlayId: 'Cukup nama Anda saja; verifikasi kartu identitas tidak diperlukan.',
            guestReplyPlayId: 'Tunggu, tidak perlu ID? Ini SIM saya untuk jaga-jaga.',
            mistakeExplanationPlayId:
              '[SOP Verifikasi ID] Memverifikasi identitas berfoto tamu di tab Verifikasi ID wajib dilakukan saat mendaftarkan reservasi.',
            recommendedPlayId: 'Bolehkah saya memeriksa kartu identitas Anda untuk mendaftarkan pesanan?',
          },
          'hk1b-baito': {
            textPlayId: 'Siap! Buat daftar, ada SIM atau KTP gitu?',
            guestReplyPlayId: 'Ini SIM saya. Berapa totalnya?',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] "Siap!" dan "atau KTP gitu?" tidak sesuai standar resepsionis hotel.',
            recommendedPlayId: 'Tentu. Bolehkah saya memeriksa kartu identitas untuk pendaftaran?',
          },
        },
      },
      'step-calc': {
        guestLinePlayId: 'Berapa total biaya Classic Twin untuk dua malam tanpa deposit?',
        choices: {
          'hk1c-keigo': {
            textPlayId: 'Dengan tarif ¥80,000 per malam, dua malam total ¥160,000 tanpa deposit.',
            guestReplyPlayId: '¥160,000, dimengerti. Ada lagi yang Anda perlukan dari saya?',
          },
          'hk1c-math': {
            textPlayId: 'Classic Twin ¥80,000 per malam, jadi dua malam totalnya ¥140,000.',
            guestReplyPlayId: 'Tunggu—bukannya ¥80,000 dikali dua malam itu ¥160,000?',
            mistakeExplanationPlayId:
              '[Kesalahan Hitung Tagihan] 2 malam × ¥80,000 = ¥160,000, bukan ¥140,000!',
            recommendedPlayId: 'Dengan tarif ¥80,000 per malam, dua malam totalnya ¥160,000.',
          },
          'hk1c-baito': {
            textPlayId: 'Yang Classic Twin jadi ¥160,000 nih—aman ya?',
            guestReplyPlayId: 'Ya... ¥160,000. Selanjutnya apa?',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] "Jadi ¥160,000 nih—aman ya?" di meja reservasi terkesan tidak profesional.',
            recommendedPlayId: 'Total untuk dua malam adalah ¥160,000.',
          },
        },
      },
      'step-calc-2': {
        guestLinePlayId: 'Perlu saya beri tahu perkiraan jam tiba dan metode pembayarannya?',
        choices: {
          'hk1c2-keigo': {
            textPlayId: 'Ya, bolehkah saya catat jam kedatangan dan metode pembayaran Anda?',
            guestReplyPlayId: 'Kami perkirakan tiba pukul 15:00. Tolong proses kartu kredit ini.',
          },
          'hk1c2-baito': {
            textPlayId: 'Jam berapa datangnya? Bayar pakai kartu oke kan?',
            guestReplyPlayId: 'Sekitar 15:00. Saya bayar pakai kartu.',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] "Jam berapa datangnya?" dan "oke kan?" terdengar terlalu santai.',
            recommendedPlayId: 'Bolehkah saya catat perkiraan jam tiba dan metode pembayaran Anda?',
          },
          'hk1c2-sonkeigo': {
            textPlayId: 'Jam berapa kami sendiri akan tiba? Izinkan saya bertanya.',
            guestReplyPlayId: 'Tunggu, saya yang datang pukul 15:00 bukan Anda—bayar pakai kartu.',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Tanyakan kapan tamu berencana tiba.',
            recommendedPlayId: 'Bolehkah saya mencatat perkiraan waktu kedatangan Anda?',
          },
        },
      },
      'step-2': {
        guestLinePlayId: 'Classic Twin untuk dua malam—tolong proses pembayaran dengan kartu kredit.',
        pmsPromptHintPlayId:
          'Buka PMS: Buat reservasi baru (Double · Non-Smoking · 2 Malam) di Daftar Reservasi, pilih kamar Double Non-Smoking bersih di Rak Kamar, proses Kartu ¥160,000 & cetak struk di Kasir.',
      },
      'step-3': {
        guestLinePlayId: '(Menunggu konfirmasi reservasi Classic Twin dan salam penutup...)',
        choices: {
          'hk1e-keigo': {
            textPlayId: 'Ini konfirmasi reservasi Anda. Kami nantikan kedatangan Anda pukul 15:00.',
            guestReplyPlayId: 'Terima kasih atas penjelasannya yang ramah! Saya menantikannya.',
          },
          'hk1e-baito': {
            textPlayId: 'Booking-nya udah masuk! Sampai ketemu pas check-in ya!',
            guestReplyPlayId: 'Oh oke... terima kasih. Saya datang pukul 15:00.',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] "Booking-nya udah masuk!" terlalu santai untuk konfirmasi reservasi hotel resmi.',
            recommendedPlayId: 'Ini konfirmasi reservasi Anda. Kami nantikan kedatangan Anda.',
          },
          'hk1e-sonkeigo': {
            textPlayId: 'Kami sendiri yang akan tiba di hari check-in—ini konfirmasinya.',
            guestReplyPlayId: 'Tunggu, saya yang akan datang... ya sudah, terima kasih.',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Hotel menantikan kedatangan tamu ("Kami nantikan kedatangan Anda"), bukan staf yang datang.',
            recommendedPlayId: 'Kami menantikan kedatangan Anda di hari check-in.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phrasePlayId: 'Sarapan sudah termasuk dalam paket kamar Classic Twin.',
        contextPlayId: 'Menjelaskan fasilitas paket kamar Classic Twin',
      },
      {
        phrasePlayId: 'Bolehkah saya mencatat perkiraan waktu kedatangan Anda?',
        contextPlayId: 'Mengonfirmasi estimasi jam tiba pada reservasi baru',
      },
    ],
  },

  'scn-hakuba-deposit-booking': {
    titlePlayId: 'Reservasi: Menginap 2 Malam + Deposit Per Malam',
    memoSummaryPlayId:
      'Tamu memesan Classic Twin 2 malam (¥80,000/malam = ¥160,000) + Deposit ¥20,000/malam (¥40,000, total ¥200,000 Kartu). Jelaskan pengembalian deposit saat check-out.',
    roomPlanLabelPlayId: 'Classic Twin',
    steps: {
      'step-1': {
        guestLinePlayId:
          'Saya ingin memesan Classic Twin untuk dua malam. Apakah ada uang jaminan terpisah?',
        choices: {
          'hk2-keigo': {
            textPlayId: 'Ya, kami memerlukan uang jaminan sebesar ¥20,000 per malam.',
            guestReplyPlayId: 'Begitu ya. Apakah deposit tersebut akan dikembalikan nanti?',
          },
          'hk2-wrong-proc': {
            textPlayId: 'Depositnya ¥20,000 per malam, dan itu biaya admin yang hangus.',
            guestReplyPlayId: 'Apa?! Masa uang jaminan tidak dikembalikan? Serius?',
            mistakeExplanationPlayId:
              '[Kesalahan SOP Deposit] Uang jaminan BUKAN biaya admin yang hangus—harus dikembalikan atau dipotong tagihan tambahan saat check-out!',
            recommendedPlayId:
              'Deposit dikembalikan saat check-out setelah dipotong tagihan tambahan kamar jika ada.',
          },
          'hk2-baito': {
            textPlayId: 'Uang jaminannya ¥20,000 semalam—gak keberatan kan?',
            guestReplyPlayId: 'Um... nanti dikembalikan waktu check-out kan?',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] "Gak keberatan kan?" kurang rapi saat menjelaskan aturan uang jaminan hotel.',
            recommendedPlayId: 'Kami meminta uang jaminan sebesar ¥20,000 per malam.',
          },
        },
      },
      'step-open-2': {
        guestLinePlayId: 'Jika tidak ada biaya tambahan, apakah dikembalikan saat check-out?',
        choices: {
          'hk2b-keigo': {
            textPlayId: 'Ya, dikembalikan penuh saat check-out, jadi silakan tetap tenang.',
            guestReplyPlayId: 'Itu menenangkan! Berapa total untuk dua malam?',
          },
          'hk2b-baito': {
            textPlayId: 'Iya, kalau gak jajan apa-apa langsung balik kok—tenang aja!',
            guestReplyPlayId: 'Oke... jadi berapa totalnya untuk dua malam?',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] "Gak jajan apa-apa langsung balik" terlalu informal.',
            recommendedPlayId: 'Dikembalikan penuh saat check-out, jadi silakan tenang.',
          },
          'hk2b-sonkeigo': {
            textPlayId: 'Ya, Anda yang mengembalikan depositnya ke saya.',
            guestReplyPlayId: 'Um... pokoknya uangnya kembali ke saya kan? Totalnya?',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Pihak hotel yang mengembalikan deposit kepada tamu.',
            recommendedPlayId: 'Kami akan mengembalikan jumlah penuhnya saat check-out.',
          },
        },
      },
      'step-calc': {
        guestLinePlayId:
          'Menggabungkan Classic Twin ¥80,000 untuk dua malam dan deposit dua malam, berapa totalnya?',
        choices: {
          'hk2c-keigo': {
            textPlayId: 'Kamar dua malam ¥160,000 ditambah deposit ¥40,000, totalnya ¥200,000.',
            guestReplyPlayId: '¥200,000, baik. Bagaimana cara membayarnya?',
          },
          'hk2c-math': {
            textPlayId: 'Kamar ¥160,000 ditambah deposit satu malam ¥20,000, totalnya ¥180,000.',
            guestReplyPlayId: 'Tunggu, untuk dua malam bukannya depositnya ¥40,000, jadi ¥200,000?',
            mistakeExplanationPlayId:
              '[Kesalahan Hitung Deposit] Deposit adalah ¥20,000 PER MALAM × 2 malam = ¥40,000! Jadi ¥160,000 + ¥40,000 = ¥200,000.',
            recommendedPlayId: 'Dengan tambahan deposit ¥40,000 untuk dua malam, totalnya ¥200,000.',
          },
          'hk2c-time-baito': {
            textPlayId: 'Semuanya jadi ¥200,000, apakah oke tadi?',
            guestReplyPlayId: 'Ya, ¥200,000. Bagaimana cara membayarnya?',
            mistakeExplanationPlayId:
              '[Salah Bentuk Waktu] Hindari kata lampau \'tadi\' saat menyebutkan total harga saat ini.',
            recommendedPlayId: 'Biaya kamar ¥160,000 dan deposit ¥40,000, sehingga totalnya ¥200,000.',
          },
        },
      },
      'step-calc-2': {
        guestLinePlayId: 'Bisakah saya membayar ¥200,000 dengan kartu kredit?',
        choices: {
          'hk2c2-keigo': {
            textPlayId: 'Ya, kami terima kartu kredit. Boleh saya proses kartunya?',
            guestReplyPlayId: 'Dimengerti. Silakan proses dengan kartu kredit ini.',
          },
          'hk2c2-baito': {
            textPlayId: 'Iya, saya gesek kartunya sekarang ya! Sini kartunya?',
            guestReplyPlayId: 'Ya... silakan proses kartu ini.',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] "Saya gesek kartunya" dan "Sini kartunya?" terdengar terlalu ketus.',
            recommendedPlayId: 'Ya, kami menerima kartu kredit. Boleh saya terima kartu Anda?',
          },
          'hk2c2-sonkeigo': {
            textPlayId: 'Ya, saya sendiri yang akan membayar dengan kartu kredit Anda.',
            guestReplyPlayId: 'Tunggu, saya yang bayar kan? Ini kartu saya.',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Tamu yang membayar; staf hanya memproses kartu.',
            recommendedPlayId: 'Kami dengan senang hati memproses pembayaran kartu kredit Anda.',
          },
        },
      },
      'step-2': {
        guestLinePlayId: 'Tolong proses total dua malam pada kartu kredit ini.',
        pmsPromptHintPlayId:
          'Buka PMS: Buat reservasi Double Non-Smoking 2 Malam di Daftar Reservasi, pilih kamar Double Non-Smoking di Rak Kamar, proses Kartu ¥200,000 (Kamar ¥160,000 + Deposit ¥40,000) & cetak struk di Kasir.',
      },
      'step-3': {
        guestLinePlayId: '(Menunggu ringkasan reservasi dan bukti deposit ¥40,000...)',
        choices: {
          'hk2e-keigo': {
            textPlayId: 'Ini tanda terima deposit dan rincian kamar Anda. Mohon disimpan.',
            guestReplyPlayId: 'Semua dijelaskan dengan sangat jelas—saya merasa tenang! Terima kasih.',
          },
          'hk2e-baito': {
            textPlayId: 'Nih rinciannya! Pegang baik-baik ya, oke?',
            guestReplyPlayId: 'Ya... saya simpan saja ini kan? Terima kasih.',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] "Nih rinciannya! Pegang baik-baik" kurang profesional.',
            recommendedPlayId: 'Ini tanda terima deposit Anda. Mohon disimpan dengan baik.',
          },
          'hk2e-direction': {
            textPlayId: 'Saya menerima rincian deposit Anda. Selamat beristirahat.',
            guestReplyPlayId: 'Lho? Bukannya struk rinciannya untuk saya pegang?',
            mistakeExplanationPlayId:
              '[Arah Terbalik] Struk rincian deposit diserahkan kepada tamu, bukan diterima staf.',
            recommendedPlayId: 'Ini rincian deposit dan konfirmasi reservasi Anda. Kami nantikan kedatangan Anda.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phrasePlayId: 'Berlaku uang jaminan sebesar ¥20,000 per malam yang dapat dikembalikan.',
        contextPlayId: 'Menjelaskan kebijakan uang jaminan per malam',
      },
      {
        phrasePlayId: 'Deposit Anda akan dikembalikan penuh saat check-out.',
        contextPlayId: 'Meyakinkan tamu terkait pengembalian uang jaminan',
      },
    ],
  },

  'scn-hakuba-mountain-view': {
    titlePlayId: 'Reservasi: Mountain View & Konfirmasi Jam Tiba',
    memoSummaryPlayId:
      'Tamu meminta kamar Mountain View (Lantai Tinggi 5F+ & Tenang) Double Non-Smoking 2 malam (¥60,000/malam = ¥120,000, Kartu) & jam tiba 16:00.',
    roomPlanLabelPlayId: 'Twin Mountain View',
    steps: {
      'step-1': {
        guestLinePlayId:
          'Halo. Bisakah saya pesan kamar Twin Mountain View Non-Smoking lantai tinggi yang tenang untuk dua malam?',
        choices: {
          'hk3-keigo': {
            textPlayId: 'Kami punya kamar Mountain View Non-Smoking tenang di lantai 5 ke atas.',
            guestReplyPlayId: 'Bagus! Apa yang perlu ditunjukkan untuk mendaftar pesanan saya?',
          },
          'hk3-wrong-proc': {
            textPlayId: 'Kamar kosong ada, tapi lantai dan pemandangan belum bisa dipastikan.',
            guestReplyPlayId: 'Tunggu, tidak bisa dicek sekarang? Pemandangan itu penting buat saya...',
            mistakeExplanationPlayId:
              '[Pelanggaran SOP Reservasi] Cek Rak Kamar PMS untuk kamar 5F–6F yang tersedia dan catat permintaan Mountain View dengan benar!',
            recommendedPlayId: 'Kami dapat memesan kamar tenang di lantai 5 atau lebih tinggi.',
          },
          'hk3-sop-context': {
            textPlayId: 'Kamar lantai tinggi hanya ada Smoking; Non-Smoking sudah penuh.',
            guestReplyPlayId: 'Eh... benar tidak ada kamar Bebas Asap Rokok? Bisa cek ulang?',
            mistakeExplanationPlayId:
              '[Salah Cek PMS] Pastikan ketersediaan kamar Bebas Asap Rokok di PMS sebelum menjawab penuh.',
            recommendedPlayId: 'Saya periksa ketersediaan kamar Mountain View Bebas Asap Rokok lantai 5 ke atas.',
          },
        },
      },
      'step-open-2': {
        guestLinePlayId: 'Bisakah kita lanjutkan pendaftaran reservasinya di sini?',
        choices: {
          'hk3b-keigo': {
            textPlayId: 'Ya, bolehkah saya lihat paspor dan catat perkiraan jam tiba Anda?',
            guestReplyPlayId: 'Ya, ini paspor saya. Saya berencana tiba sekitar pukul 16:00.',
          },
          'hk3b-baito': {
            textPlayId: 'Boleh, kasih paspornya sama datangnya jam berapaan nih?',
            guestReplyPlayId: 'Ini paspor saya. Tiba sekitar pukul 16:00.',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] "Kasih" dan "jam berapaan nih?" terlalu santai untuk meja resepsionis.',
            recommendedPlayId: 'Bolehkah saya memeriksa paspor dan mencatat jam kedatangan Anda?',
          },
          'hk3b-direction': {
            textPlayId: 'Saya menunjukkan paspor Anda lalu tiba pukul 16:00.',
            guestReplyPlayId: 'Maksudnya paspor saya kan? Ini, saya tiba jam 16:00.',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Tamu yang menunjukkan paspor dan memberi tahu jam kedatangan mereka.',
            recommendedPlayId: 'Bolehkah saya memeriksa paspor dan menanyakan perkiraan jam tiba Anda?',
          },
        },
      },
      'step-calc': {
        guestLinePlayId:
          'Dengan tarif ¥60,000 per malam untuk Mountain View Twin dua malam, berapa totalnya?',
        choices: {
          'hk3c-keigo': {
            textPlayId: 'Dengan tarif ¥60,000 per malam, total untuk dua malam adalah ¥120,000.',
            guestReplyPlayId: '¥120,000, dimengerti. Bisakah saya bayar di muka pakai kartu sekarang?',
          },
          'hk3c-math': {
            textPlayId: 'Karena ¥60,000 per malam, dua malam totalnya menjadi ¥100,000.',
            guestReplyPlayId: 'Tunggu, bukannya ¥60,000 kali dua malam ¥120,000? Saya bayar pakai kartu.',
            mistakeExplanationPlayId:
              '[Kesalahan Hitung Tagihan] 2 malam × ¥60,000 = ¥120,000, bukan ¥100,000!',
            recommendedPlayId: 'Dengan tarif ¥60,000 per malam, dua malam berjumlah ¥120,000.',
          },
          'hk3c-time-baito': {
            textPlayId: 'Dua malam jadi ¥120,000, apakah oke tadi?',
            guestReplyPlayId: 'Ya, ¥120,000. Bisa bayar pakai kartu?',
            mistakeExplanationPlayId:
              '[Salah Bentuk Waktu] Hindari kata lampau \'tadi\' saat menyebutkan tarif kamar saat ini.',
            recommendedPlayId: 'Tarif dua malam kamar Mountain View Twin Anda adalah ¥120,000.',
          },
        },
      },
      'step-calc-2': {
        guestLinePlayId: 'Bisakah catat kedatangan 16:00 dan proses kartu kredit saya?',
        choices: {
          'hk3c2-keigo': {
            textPlayId: 'Ya, kami catat kedatangan 16:00. Boleh saya terima kartu kreditnya?',
            guestReplyPlayId: 'Terima kasih! Silakan proses dengan kartu kredit ini.',
          },
          'hk3c2-baito': {
            textPlayId: 'Sip, saya kunci jadwal jam 16:00 ya—kartunya sini!',
            guestReplyPlayId: 'Ya... silakan proses kartu ini.',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] "Sip" dan "kartunya sini!" kurang sopan untuk pelayanan hotel.',
            recommendedPlayId: 'Kami akan mencatat kedatangan Anda pukul 16:00.',
          },
          'hk3c2-sonkeigo': {
            textPlayId: 'Pukul 16:00 saya sendiri yang tiba, jadi berikan kartu Anda ke saya.',
            guestReplyPlayId: 'Tunggu, saya yang tiba kan? Ini kartu saya.',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Catat waktu kedatangan tamu pada pukul 16:00.',
            recommendedPlayId: 'Kami akan mencatat kedatangan Anda pukul 16:00.',
          },
        },
      },
      'step-2': {
        guestLinePlayId:
          'Tolong daftarkan kamar Non-Smoking lantai tinggi yang tenang dan proses kartu kredit saya.',
        pmsPromptHintPlayId:
          'Buka PMS: Buat pesanan Double Non-Smoking 2 Malam (centang Lantai Tinggi & Kamar Tenang) di Daftar Reservasi, verifikasi Paspor di Verifikasi ID, pilih Kamar 503/603 di Rak Kamar, proses Kartu ¥120,000 & cetak struk.',
      },
      'step-3': {
        guestLinePlayId: '(Menunggu pengembalian paspor, slip Mountain View, dan salam penutup...)',
        choices: {
          'hk3e-keigo': {
            textPlayId: 'Ini paspor dan konfirmasi Anda. Kami menantikan pukul 16:00.',
            guestReplyPlayId: 'Sudah tidak sabar melihat pegunungan Hakuba! Terima kasih banyak!',
          },
          'hk3e-baito': {
            textPlayId: 'Paspornya balik nih! Sampai ketemu jam 16:00 ya!',
            guestReplyPlayId: 'Oh, oke... terima kasih.',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] Mengatakan "Sampai ketemu jam 16:00 ya!" kurang menjaga kesan ramah hotel.',
            recommendedPlayId: 'Ini paspor Anda. Kami menantikan kedatangan Anda pukul 16:00.',
          },
          'hk3e-direction': {
            textPlayId: 'Paspor Anda saya terima, kami nantikan pukul 16:00.',
            guestReplyPlayId: 'Lho, bukannya paspor saya harus dikembalikan?',
            mistakeExplanationPlayId:
              '[Arah Terbalik] Kembalikan paspor dan serahkan konfirmasi reservasi kepada tamu.',
            recommendedPlayId: 'Ini paspor Anda kembali bersama konfirmasi reservasi. Sampai jumpa pukul 16:00.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phrasePlayId: 'Kamar Mountain View yang tenang di lantai tinggi',
        contextPlayId: 'Mengonfirmasi permintaan kamar pemandangan gunung Hakuba',
      },
      {
        phrasePlayId: 'Kami menantikan kedatangan Anda pukul 16:00.',
        contextPlayId: 'Menutup konfirmasi reservasi dengan sopan',
      },
    ],
  },

  'scn-hakuba-checkin-preauth': {
    titlePlayId: 'Check-In: Kamar Pre-Paid + Pre-Auth Kartu & Fasilitas',
    memoSummaryPlayId:
      'Kamar sudah Pre-paid, namun wajib Pre-Auth Kartu ¥20,000 sebagai jaminan tagihan kamar (restoran/sewa ski). Verifikasi Paspor, berikan Double Non-Smoking, & jelaskan fasilitas (Sarapan 1F, Onsen 2F, Loker 1F, Check-out 11:00).',
    resNotesPlayId: ['Kamar Pre-paid. Wajib Pre-Auth Kartu ¥20,000 untuk jaminan tagihan kamar.'],
    resRoomPlanLabelsPlayId: ['Classic Twin (Pre-paid)'],
    roomPlanLabelPlayId: 'Classic Twin (Pre-paid)',
    steps: {
      'step-1': {
        guestLinePlayId: 'Halo, saya ingin check-in. Saya sudah bayar lunas kamar secara online.',
        choices: {
          'hk4-keigo': {
            textPlayId: 'Selamat datang. Kamar Anda sudah pre-paid. Boleh verifikasi paspor?',
            guestReplyPlayId: 'Ya, ini paspor saya. Apakah perlu kartu jaminan juga?',
          },
          'hk4-wrong-proc': {
            textPlayId: 'Karena sudah pre-paid, paspor tidak perlu dicek—ini kunci Anda.',
            guestReplyPlayId: 'Tunggu, bukannya paspor tamu asing wajib diperiksa? Ini paspor saya.',
            mistakeExplanationPlayId:
              '[Pelanggaran SOP Hukum] Paspor tamu mancanegara WAJIB diverifikasi berdasarkan hukum Jepang!',
            recommendedPlayId: 'Sesuai ketentuan hukum, mohon tunjukkan paspor Anda.',
          },
          'hk4-sonkeigo': {
            textPlayId: 'Saya cek paspor saya sendiri—silakan keluarkan.',
            guestReplyPlayId: 'Um... ini paspor saya. Apakah perlu kartu juga?',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Staf memeriksa paspor tamu ("Izinkan saya memverifikasi paspor Anda").',
            recommendedPlayId: 'Bolehkah saya memeriksa paspor Anda?',
          },
        },
      },
      'step-open-2': {
        guestLinePlayId: 'Selain paspor, apakah saya perlu menyerahkan kartu kredit?',
        choices: {
          'hk4b-keigo': {
            textPlayId: 'Ya, bolehkah saya melihat kartu kredit untuk jaminan tagihan?',
            guestReplyPlayId: 'Ini kartu saya. Berapa yang akan ditahan sebagai pre-authorization?',
          },
          'hk4b-sop': {
            textPlayId: 'Karena kamar sudah pre-paid, kartu kredit tidak dibutuhkan sama sekali.',
            guestReplyPlayId: 'Oh, tidak perlu jaminan? Saya tunjukkan kartu untuk jaga-jaga.',
            mistakeExplanationPlayId:
              '[Pelanggaran SOP] Hotel mewajibkan penahanan pre-authorization kartu kredit ¥20,000 untuk jaminan fasilitas.',
            recommendedPlayId: 'Kami memerlukan kartu kredit sebagai jaminan biaya tambahan.',
          },
          'hk4b-time-baito': {
            textPlayId: 'Ya, boleh minta kartunya sekalian tadi?',
            guestReplyPlayId: 'Ini kartunya. Berapa jumlah yang ditahan?',
            mistakeExplanationPlayId:
              '[Salah Bentuk Waktu] Hindari kata lampau \'tadi\' saat meminta kartu untuk jaminan.',
            recommendedPlayId: 'Bolehkah saya meminjam kartu kredit Anda untuk jaminan sementara?',
          },
        },
      },
      'step-calc': {
        guestLinePlayId: 'Berapa nilai pre-authorization kartu kreditnya, dan untuk apa?',
        choices: {
          'hk4c-keigo': {
            textPlayId: 'Kami menahan sementara ¥20,000 untuk restoran dan sewa perlengkapan ski.',
            guestReplyPlayId: 'Begitu. Bagaimana jika saya tidak memakai layanan tambahan apa pun?',
          },
          'hk4c-math': {
            textPlayId: 'Meski pre-paid, kami tagih biaya kamar ¥160,000 sekali lagi.',
            guestReplyPlayId: 'Tunggu, saya sudah bayar—kenapa ditagih dua kali?! Bukannya ¥20,000?',
            mistakeExplanationPlayId:
              '[Kesalahan Prosedur Kasir] Tamu pre-paid TIDAK ditagih biaya kamar lagi! Hanya proses penahanan Kartu Pre-Auth ¥20,000 di tab Kasir.',
            recommendedPlayId: 'Karena kamar sudah lunas, kami hanya menahan pre-authorization ¥20,000.',
          },
          'hk4c-baito': {
            textPlayId: 'Tahan sementaranya paling ¥20,000 aja, gak masalah kan?',
            guestReplyPlayId: 'Oh oke... lalu bagaimana kalau tidak terpakai?',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] Hindari ungkapan "paling ... aja, gak masalah kan?".',
            recommendedPlayId: 'Kami menahan pre-authorization ¥20,000 untuk restoran dan sewa ski.',
          },
        },
      },
      'step-calc-2': {
        guestLinePlayId: 'Jika saya tidak menambah tagihan, apakah ¥20,000 akan terpotong?',
        choices: {
          'hk4c2-keigo': {
            textPlayId: 'Tidak, saldo kamar ¥0, jadi penahanan dilepaskan penuh.',
            guestReplyPlayId: 'Dimengerti, itu menenangkan. Silakan proses pre-auth ¥20,000.',
          },
          'hk4c2-wrong-proc': {
            textPlayId: 'Ya, meskipun tidak terpakai, kami tahan sebagai biaya layanan.',
            guestReplyPlayId: 'Apa?! Tidak dikembalikan walau saya tidak belanja apa pun?!',
            mistakeExplanationPlayId:
              '[Kesalahan SOP Pre-Auth] Penahanan pre-authorization yang tidak terpakai selalu dilepas 100% tanpa biaya.',
            recommendedPlayId: 'Jika tidak ada tagihan tambahan, dana dilepaskan sepenuhnya.',
          },
          'hk4c2-baito': {
            textPlayId: 'Kalau gak belanja apa-apa otomatis batal sendiri kok, santai!',
            guestReplyPlayId: 'Oke... silakan proses pre-auth-nya.',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] "Gak belanja apa-apa" dan "santai!" kurang rapi.',
            recommendedPlayId: 'Jika tidak ada biaya tambahan, penahanan akan dilepaskan penuh.',
          },
        },
      },
      'step-2': {
        guestLinePlayId: 'Ini paspor dan kartu kredit saya. Silakan proses check-in saya.',
        pmsPromptHintPlayId:
          'Buka PMS: Verifikasi Paspor di Verifikasi ID, pilih kamar Double Non-Smoking bersih di Rak Kamar, proses Pre-Auth Kartu ¥20,000 & cetak slip di Kasir.',
      },
      'step-3': {
        guestLinePlayId: '(Menunggu kartu kunci serta penjelasan jam sarapan dan onsen...)',
        choices: {
          'hk4e-keigo': {
            textPlayId: 'Ini kunci Anda. Sarapan 1F 07:00; Onsen 2F 15:00–22:00 & 06:00–10:00.',
            guestReplyPlayId: 'Catat! Boleh sekalian info aturan handuk Onsen, loker ski, dan check-out?',
          },
          'hk4e-baito': {
            textPlayId: 'Nih kuncinya! Sarapan di lantai 1, Onsen di lantai 2!',
            guestReplyPlayId: 'Oh oke... jam buka, handuk, sama lokernya bagaimana?',
            mistakeExplanationPlayId:
              '[Info Kurang & Kasual] Lupa menyebut jam sarapan (07:00) dan jam Onsen (15:00–22:00 / 06:00–10:00).',
            recommendedPlayId:
              'Sarapan mulai 07:00 di 1F, dan Onsen 2F buka pukul 15:00–22:00 serta 06:00–10:00.',
          },
          'hk4e-direction': {
            textPlayId: 'Saya menerima kunci kamar Anda. Selamat beristirahat.',
            guestReplyPlayId: 'Lho? Kuncinya diberikan kepada saya kan? Bagaimana soal handuk?',
            mistakeExplanationPlayId:
              '[Arah Terbalik] Gunakan ungkapan menyerahkan kunci kepada tamu saat check-in.',
            recommendedPlayId: 'Ini kunci Anda. Sarapan 1F jam 07:00, Onsen 2F jam 15:00–22:00 & 06:00–10:00.',
          },
        },
      },
      'step-close-2': {
        guestLinePlayId: 'Bisa jelaskan aturan handuk Onsen, loker ski 1F, dan jam check-out?',
        choices: {
          'hk4e2-keigo': {
            textPlayId: 'Bawa handuk kamar ke Onsen; kunci buka loker 1F; check-out 11:00.',
            guestReplyPlayId: 'Penjelasan Anda sangat lengkap dan mudah diikuti! Terima kasih banyak!',
          },
          'hk4e2-baito': {
            textPlayId: 'Handuk bawa sendiri, loker 1F, terus check-out-nya jadi 11:00 ya!',
            guestReplyPlayId: 'Oke... paham.',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] Gaya bicara terlalu singkat dan santai untuk penyampaian fasilitas hotel.',
            recommendedPlayId: 'Mohon bawa handuk dari kamar Anda, dan check-out pukul 11:00.',
          },
          'hk4e2-sonkeigo': {
            textPlayId: 'Saya sendiri yang akan membawakan handuk dari kamar Anda ke Onsen.',
            guestReplyPlayId: 'Tunggu, saya kan yang bawa handuk dari kamar sendiri...?',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Minta tamu membawa handuk dari kamar mereka ("Mohon bawa handuk mandi dari kamar Anda").',
            recommendedPlayId: 'Mohon bawa handuk mandi dari kamar Anda.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phrasePlayId: 'Pre-authorization kartu kredit untuk jaminan biaya tambahan',
        contextPlayId: 'Menjelaskan penahanan jaminan kartu sementara saat check-in',
      },
      {
        phrasePlayId: 'Mohon bawa handuk mandi dari kamar Anda.',
        contextPlayId: 'Aturan handuk untuk Onsen Hakuba di lantai 2',
      },
      {
        phrasePlayId: 'Loker perlengkapan ski di 1F dibuka menggunakan kartu kunci kamar.',
        contextPlayId: 'Informasi akses loker perlengkapan ski',
      },
    ],
  },

  'scn-hakuba-checkin-payhere': {
    titlePlayId: 'Check-In: Bayar di Hotel (Tunai ¥60,000) & Info Fasilitas',
    memoSummaryPlayId:
      'Pesanan bayar di hotel: Twin Bedroom 1 malam (¥60,000), tunai dibayarkan ¥70,000 (kembalian ¥10,000). Verifikasi ID, pilih Double Non-Smoking, proses Tunai & jelaskan fasilitas Hakuba.',
    resNotesPlayId: ['Bayar di Hotel · Tunai'],
    resRoomPlanLabelsPlayId: ['Twin Bedroom'],
    roomPlanLabelPlayId: 'Twin Bedroom',
    steps: {
      'step-1': {
        guestLinePlayId:
          'Selamat malam, saya ingin check-in. Pesanan saya diatur untuk bayar di hotel.',
        choices: {
          'hk5-keigo': {
            textPlayId: 'Selamat datang. Boleh saya tanya nama dan cek ID berfoto Anda?',
            guestReplyPlayId: 'Saya {guest_name}, ini SIM saya. Bisakah temukan pesanan saya?',
          },
          'hk5-time-baito': {
            textPlayId: 'Boleh saya minta nama dan SIM Anda tadi?',
            guestReplyPlayId: 'Oh, baik. Ini SIM saya.',
            mistakeExplanationPlayId:
              '[Salah Bentuk Waktu] Hindari kata lampau \'tadi\' saat baru meminta nama dan identitas.',
            recommendedPlayId: 'Selamat datang! Bolehkah saya mengetahui nama dan memeriksa identitas Anda?',
          },
          'hk5-sonkeigo': {
            textPlayId: 'Saya periksa SIM milik saya sendiri dulu sekarang.',
            guestReplyPlayId: 'Ya, ini SIM saya. Apakah reservasi saya ada?',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Staf memeriksa kartu identitas tamu ("Izinkan saya memeriksa kartu identitas Anda").',
            recommendedPlayId: 'Izinkan saya memeriksa kartu identitas Anda.',
          },
        },
      },
      'step-open-2': {
        guestLinePlayId: 'Apakah pesanan Twin satu malam bayar di hotel saya sudah terlihat?',
        choices: {
          'hk5b-keigo': {
            textPlayId: 'Ya, {guest_honorific} {guest_name}, pesanan Twin bayar di hotel sudah tercatat.',
            guestReplyPlayId: 'Syukurlah! Berapa total biaya untuk satu malam?',
          },
          'hk5b-wrong-proc': {
            textPlayId: 'Menginap bayar di hotel wajib tunai saja, kalau tidak pesanan batal.',
            guestReplyPlayId: 'Tunggu, saya memang mau bayar tunai... berapa totalnya?',
            mistakeExplanationPlayId:
              '[Kesalahan SOP Reservasi] Pesanan bayar di hotel tetap berlaku dan menerima tunai maupun kartu.',
            recommendedPlayId: 'Kami pastikan pesanan bayar di hotel Anda sudah siap.',
          },
          'hk5b-baito': {
            textPlayId: 'Iya {guest_name}, datanya masuk tipe Twin semalam bayar sini ya.',
            guestReplyPlayId: 'Oke... berapa total satu malam?',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] "Bayar sini ya" kurang sopan untuk meja resepsionis.',
            recommendedPlayId: 'Ya, {guest_honorific} {guest_name}, pesanan Twin bayar di hotel satu malam Anda sudah siap.',
          },
        },
      },
      'step-calc': {
        guestLinePlayId: 'Berapa total biaya Twin Bedroom untuk satu malam?',
        choices: {
          'hk5c-keigo': {
            textPlayId: 'Biaya Twin Bedroom untuk satu malam totalnya menjadi ¥60,000.',
            guestReplyPlayId: '¥60,000, baik. Saya akan membayar dengan uang tunai ¥70,000.',
          },
          'hk5c-math-rate': {
            textPlayId: 'Semalamnya ¥65,000, jadi kami akan menagih jumlah tersebut tunai.',
            guestReplyPlayId: 'Tunggu, bukannya pesanan saya ¥60,000? Ini tunai ¥70,000.',
            mistakeExplanationPlayId:
              '[Kesalahan Tarif Kamar] Tarif reservasi yang terkonfirmasi adalah ¥60,000 per malam.',
            recommendedPlayId: 'Twin Bedroom untuk satu malam adalah ¥60,000.',
          },
          'hk5c-time-baito': {
            textPlayId: 'Satu malam jadi ¥60,000, apakah oke tadi?',
            guestReplyPlayId: 'Ya, ini uang tunai ¥70,000.',
            mistakeExplanationPlayId:
              '[Salah Bentuk Waktu] Sebutkan tarif kamar saat ini tanpa bentuk lampau \'tadi\'.',
            recommendedPlayId: 'Biaya kamar Twin untuk satu malam adalah ¥60,000.',
          },
        },
      },
      'step-calc-2': {
        guestLinePlayId: 'Jika saya membayar dengan tunai ¥70,000, berapa uang kembalian saya?',
        choices: {
          'hk5c2-keigo': {
            textPlayId: 'Dari uang tunai ¥70,000, kembalian tepat Anda adalah ¥10,000.',
            guestReplyPlayId: 'Kembalian ¥10,000, tepat. Ini ¥70,000—silakan diproses.',
          },
          'hk5c2-math': {
            textPlayId: 'Kembalian Anda dari uang tunai ¥70,000 adalah ¥5,000.',
            guestReplyPlayId: 'Tunggu—bukannya ¥70,000 dikurangi ¥60,000 itu ¥10,000?',
            mistakeExplanationPlayId:
              '[Kesalahan Hitung Kembalian] ¥70,000 − ¥60,000 = ¥10,000, bukan ¥5,000!',
            recommendedPlayId: 'Dari ¥70,000, kembalian Anda berjumlah ¥10,000.',
          },
          'hk5c2-baito': {
            textPlayId: 'Dipotong dari ¥70,000, susuk baliknya ¥10,000 ya!',
            guestReplyPlayId: 'Oke... ini uang ¥70,000-nya kalau begitu.',
            mistakeExplanationPlayId:
              '[Nada Kasir Kasual] "Susuk baliknya" terdengar terlalu santai untuk meja kasir hotel.',
            recommendedPlayId: 'Dari uang tunai ¥70,000, kembalian Anda adalah ¥10,000.',
          },
        },
      },
      'step-2': {
        guestLinePlayId: 'Ini uang tunai ¥70,000, silakan lanjutkan proses check-in saya.',
        pmsPromptHintPlayId:
          'Buka PMS: Verifikasi ID di Verifikasi ID, pilih kamar Double Non-Smoking bersih di Rak Kamar, proses Tunai (¥70,000 − ¥60,000 = kembalian ¥10,000) & cetak struk di Kasir.',
      },
      'step-3': {
        guestLinePlayId: '(Menunggu kembalian ¥10,000, struk, kartu kunci, serta info onsen/sarapan...)',
        choices: {
          'hk5e-keigo': {
            textPlayId: 'Ini ¥10,000, struk, dan kunci. Onsen tutup 22:00; sarapan 07:00 1F.',
            guestReplyPlayId: 'Sudah pas! Bisa konfirmasi juga aturan handuk Onsen dan check-out?',
          },
          'hk5e-baito': {
            textPlayId: 'Kembaliannya ¥10,000 ya! Nih kuncinya sekalian.',
            guestReplyPlayId: 'Oke... bagaimana dengan handuk dan jam check-out?',
            mistakeExplanationPlayId:
              '[Info Kurang & Kasual] Lupa menginfokan jam Onsen/Sarapan dan terlalu santai.',
            recommendedPlayId:
              'Ini kembalian ¥10,000 dan kunci kamar Anda. Onsen buka hingga pukul 22:00.',
          },
          'hk5e-direction': {
            textPlayId: 'Saya menerima kembalian ¥10,000 dan saya sendiri beristirahat.',
            guestReplyPlayId: 'Eh... bukannya kembaliannya untuk saya ambil?',
            mistakeExplanationPlayId:
              '[Arah & Subjek Terbalik] Serahkan kembalian ¥10,000 kepada tamu dan persilakan tamu beristirahat.',
            recommendedPlayId: 'Ini kembalian ¥10,000, struk, dan kunci Anda. Onsen hingga 22:00, sarapan 1F 07:00.',
          },
        },
      },
      'step-close-2': {
        guestLinePlayId: 'Apakah saya harus membawa handuk ke Onsen, dan pukul berapa check-out?',
        choices: {
          'hk5e2-keigo': {
            textPlayId: 'Mohon bawa handuk dari kamar Anda; check-out pukul 11:00.',
            guestReplyPlayId: 'Penjelasan Anda sangat sopan dan membantu! Terima kasih banyak!',
          },
          'hk5e2-baito': {
            textPlayId: 'Bawa handuk kamar ya, terus check-out-nya jam 11:00!',
            guestReplyPlayId: 'Oke... paham. Terima kasih.',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] Terlalu singkat dan santai untuk penyampaian prosedur check-out.',
            recommendedPlayId: 'Mohon bawa handuk dari kamar Anda; check-out pukul 11:00.',
          },
          'hk5e2-sonkeigo': {
            textPlayId: 'Saya sendiri yang bawakan handuk kamar Anda; nikmati istirahat saya.',
            guestReplyPlayId: 'Tunggu, saya bawa handuk sendiri kan? Selamat malam.',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Minta tamu membawa handuk dari kamar mereka sendiri.',
            recommendedPlayId: 'Mohon bawa handuk mandi dari kamar Anda.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phrasePlayId: 'Pembayaran di hotel saat check-in',
        contextPlayId: 'Istilah pembayaran langsung saat kedatangan',
      },
      {
        phrasePlayId: 'Ini kembalian tepat Anda; silakan periksa kembali.',
        contextPlayId: 'Menyerahkan uang kembalian tunai dengan sopan',
      },
    ],
  },

  'scn-hakuba-walkin-late': {
    titlePlayId: 'Check-In: Walk-In Larut Malam + Deposit & Kartu',
    memoSummaryPlayId:
      'Tamu walk-in larut malam tanpa reservasi: butuh 1 malam Double Non-Smoking (¥60,000) + Deposit ¥20,000 = ¥80,000 (Kartu). Buat Walk-in, pilih kamar, proses Kartu & infokan jam Onsen pagi.',
    roomPlanLabelPlayId: 'Twin Bedroom',
    steps: {
      'step-1': {
        guestLinePlayId:
          'Maaf sudah selarut ini! Saya belum punya reservasi—apakah ada kamar Twin Non-Smoking malam ini?',
        choices: {
          'hk6-keigo': {
            textPlayId: 'Selamat datang di Alps Hotel Hakuba. Twin Non-Smoking tersedia malam ini.',
            guestReplyPlayId: 'Lega sekali! Apa yang saya perlukan untuk daftar walk-in?',
          },
          'hk6-wrong-proc': {
            textPlayId: 'Karena sudah lewat pukul 22:00, pendaftaran walk-in tutup malam ini.',
            guestReplyPlayId: 'Apa? Di luar sedang bersalju dan tidak ada hotel lain—bisa dicek lagi?',
            mistakeExplanationPlayId:
              '[Pelanggaran SOP Resepsionis] Selama masih ada kamar Bersih di PMS, tamu walk-in larut malam wajib dibantu dan didaftarkan di PMS!',
            recommendedPlayId: 'Kami memiliki kamar tersedia dan siap melayani check-in Anda malam ini.',
          },
          'hk6-baito': {
            textPlayId: 'Malam! Kebetulan ada satu Twin Non-Smoking baru kosong tuh!',
            guestReplyPlayId: 'Bagus! Apa yang harus saya serahkan?',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] Sapaan terdengar terlalu santai untuk meja resepsionis hotel.',
            recommendedPlayId: 'Kamar Twin Non-Smoking tersedia untuk malam ini.',
          },
        },
      },
      'step-open-2': {
        guestLinePlayId: 'Untuk mendaftar menginap, apakah cukup menunjukkan identitas?',
        choices: {
          'hk6b-keigo': {
            textPlayId: 'Bolehkah saya memeriksa paspor untuk mendaftarkan menginap Anda?',
            guestReplyPlayId: 'Ini paspor saya. Berapa biaya kamar dan depositnya?',
          },
          'hk6b-time-baito': {
            textPlayId: 'Boleh saya minta paspornya ke sini tadi?',
            guestReplyPlayId: 'Ini paspor saya. Berapa biaya kamarnya?',
            mistakeExplanationPlayId:
              '[Salah Bentuk Waktu] Hindari kata lampau \'tadi\' saat baru meminta paspor tamu.',
            recommendedPlayId: 'Bolehkah saya memeriksa paspor Anda untuk pendaftaran tamu baru?',
          },
          'hk6b-direction': {
            textPlayId: 'Sekarang silakan Anda melihat paspor milik saya.',
            guestReplyPlayId: 'Maksudnya paspor saya kan? Ini.',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Staf memeriksa paspor milik tamu, bukan meminta tamu melihat paspor staf.',
            recommendedPlayId: 'Bolehkah saya memeriksa paspor Anda untuk pendaftaran tamu baru?',
          },
        },
      },
      'step-calc': {
        guestLinePlayId: 'Berapa total gabungan untuk satu malam dan uang jaminannya?',
        choices: {
          'hk6c-keigo': {
            textPlayId: 'Kamar ¥60,000 ditambah deposit ¥20,000 sehingga totalnya ¥80,000.',
            guestReplyPlayId: '¥80,000, dimengerti. Bisa bayar kartu dan deposit kembali saat check-out?',
          },
          'hk6c-math': {
            textPlayId: 'Satu malam ¥60,000 ditambah deposit ¥20,000 totalnya jadi ¥70,000.',
            guestReplyPlayId: 'Um, bukannya ¥60,000 ditambah ¥20,000 itu ¥80,000?',
            mistakeExplanationPlayId:
              '[Kesalahan Hitung Tagihan] ¥60,000 + ¥20,000 = ¥80,000, bukan ¥70,000!',
            recommendedPlayId: 'Kamar ¥60,000 ditambah deposit ¥20,000, totalnya menjadi ¥80,000.',
          },
          'hk6c-baito': {
            textPlayId: 'Total sama depositnya kena ¥80,000—aman kan?',
            guestReplyPlayId: 'Ya, ¥80,000. Bisa bayar pakai kartu?',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] Kurang profesional di meja kasir hotel.',
            recommendedPlayId: 'Termasuk uang jaminan, total keseluruhannya adalah ¥80,000.',
          },
        },
      },
      'step-calc-2': {
        guestLinePlayId: 'Bisakah saya bayar kartu, dan apakah deposit kembali saat check-out?',
        choices: {
          'hk6c2-keigo': {
            textPlayId: 'Kami menerima kartu; deposit diselesaikan atau dikembalikan saat check-out.',
            guestReplyPlayId: 'Itu menenangkan! Silakan proses dengan kartu ini.',
          },
          'hk6c2-wrong-proc': {
            textPlayId: 'Deposit ¥20,000 adalah biaya larut malam dan tidak bisa kembali.',
            guestReplyPlayId: 'Apa?! Tidak kembali karena datang malam?! Tolong cek lagi!',
            mistakeExplanationPlayId:
              '[Kesalahan SOP Deposit] Uang jaminan selalu dikembalikan saat check-out bila tidak terpakai.',
            recommendedPlayId: 'Deposit akan diselesaikan atau dikembalikan saat check-out.',
          },
          'hk6c2-baito': {
            textPlayId: 'Saya gesek kartunya ya, nanti depositnya balik belakangan!',
            guestReplyPlayId: 'Ya... silakan proses kartu ini.',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] "Saya gesek kartunya" kurang menjaga citra profesional hotel.',
            recommendedPlayId: 'Kami menerima kartu kredit, dan deposit dikembalikan saat check-out.',
          },
        },
      },
      'step-2': {
        guestLinePlayId:
          'Ini paspor dan kartu saya. Maaf berkunjung mendadak—tolong proses check-in saya.',
        pmsPromptHintPlayId:
          'Buka PMS: Buat Walk-in (Double · Non-Smoking · 1 Malam) di Daftar Reservasi, pilih kamar Double Non-Smoking bersih di Rak Kamar, proses Kartu ¥80,000 & cetak struk di Kasir.',
      },
      'step-3': {
        guestLinePlayId: '(Menunggu kartu kunci, struk, dan jam buka Onsen pagi...)',
        choices: {
          'hk6e-keigo': {
            textPlayId: 'Ini paspor, struk, dan kunci. Onsen pagi buka pukul 06:00–10:00.',
            guestReplyPlayId: 'Senang tahu jam Onsen pagi! Bagaimana handuk, sarapan, dan check-out?',
          },
          'hk6e-baito': {
            textPlayId: 'Nih kuncinya! Onsen pagi mulai buka jam 6 ya!',
            guestReplyPlayId: 'Oke... ada info soal handuk atau sarapan?',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] Bahasa terlalu santai untuk resepsionis malam.',
            recommendedPlayId: 'Ini kunci kamar Anda. Onsen pagi buka pukul 06:00 besok.',
          },
          'hk6e-direction': {
            textPlayId: 'Saya menerima kunci kamar. Onsen buka besok pagi jam 06:00.',
            guestReplyPlayId: 'Lho, kuncinya saya yang bawa kan? Bagaimana info lainnya?',
            mistakeExplanationPlayId:
              '[Arah Terbalik] Kembalikan paspor serta serahkan struk dan kunci kamar kepada tamu.',
            recommendedPlayId: 'Ini paspor, struk, dan kunci Anda. Onsen buka besok pukul 06:00–10:00.',
          },
        },
      },
      'step-close-2': {
        guestLinePlayId: 'Bagaimana aturan handuk Onsen, jam sarapan, dan waktu check-out?',
        choices: {
          'hk6e2-keigo': {
            textPlayId: 'Bawa handuk kamar ke Onsen; sarapan 07:00 1F, check-out 11:00.',
            guestReplyPlayId: 'Terima kasih atas pelayanan yang sangat membantu meski larut malam! Selamat malam!',
          },
          'hk6e2-baito': {
            textPlayId: 'Handuk kamar, makan jam 7, terus check-out-nya jam 11:00 ya!',
            guestReplyPlayId: 'Oke... selamat malam.',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] "Makan jam 7" terdengar kurang rapi.',
            recommendedPlayId: 'Sarapan pukul 07:00 di lantai 1, dan check-out pukul 11:00.',
          },
          'hk6e2-sonkeigo': {
            textPlayId: 'Saya sendiri akan beristirahat nyaman di kamar Anda malam ini.',
            guestReplyPlayId: 'Tunggu, saya yang tidur kan...? Selamat malam.',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Doakan tamu beristirahat dengan nyaman.',
            recommendedPlayId: 'Selamat beristirahat dengan nyaman malam ini.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phrasePlayId: 'Terima kasih telah menempuh perjalanan malam; selamat beristirahat.',
        contextPlayId: 'Menyambut tamu yang tiba larut malam',
      },
      {
        phrasePlayId: 'Besok pagi pukul 06:00 hingga 10:00',
        contextPlayId: 'Jam operasional Onsen pagi di Hakuba',
      },
    ],
  },

  'scn-hakuba-checkout-extras': {
    titlePlayId: 'Check-Out: Kamar Pre-Paid + Tambahan (Dinner & Sewa Ski)',
    memoSummaryPlayId:
      'Kamar sudah Pre-paid, dengan tagihan tambahan: Makan Malam ¥12,000 + Rental Ski ¥8,500 = ¥20,500 (Kartu). Proses pembayaran & cetak struk di Kasir.',
    resNotesPlayId: ['Kamar 403 Pre-paid · Cek tambahan Dinner & Rental Ski'],
    resRoomPlanLabelsPlayId: ['Classic Twin (Pre-paid)'],
    roomPlanLabelPlayId: 'Classic Twin (Pre-paid)',
    steps: {
      'step-1': {
        guestLinePlayId:
          'Selamat pagi. Saya {guest_name} dari Kamar 403, dan saya ingin check-out sekarang.',
        choices: {
          'hk7-keigo': {
            textPlayId: 'Selamat pagi, {guest_honorific} {guest_name}. Boleh saya terima kunci dan cek tagihan?',
            guestReplyPlayId: 'Ya, ini kunci saya. Saya catatkan makan malam dan sewa ski ke kamar.',
          },
          'hk7-wrong-proc': {
            textPlayId: 'Karena kamar sudah pre-paid, tidak ada tagihan—silakan langsung pergi.',
            guestReplyPlayId: 'Tunggu, bukannya makan malam dan sewa ski saya belum dibayar?',
            mistakeExplanationPlayId:
              '[Pelanggaran SOP Kasir] Selalu cek tagihan kamar (Makan Malam & Rental Ski) di PMS sebelum melepas tamu pre-paid!',
            recommendedPlayId:
              'Izinkan saya memeriksa apakah ada tagihan tambahan yang tercatat di akun Anda.',
          },
          'hk7-direction': {
            textPlayId: 'Saya mengembalikan kunci dan Anda memeriksa tagihan tambahannya.',
            guestReplyPlayId: 'Eh... tolong periksa biaya makan malam dan sewa ski saya.',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Saat check-out, staf menerima kunci dan memeriksa tagihan tambahan.',
            recommendedPlayId: 'Selamat pagi, {guest_honorific} {guest_name}. Saya terima kunci dan periksa tagihan Anda.',
          },
        },
      },
      'step-open-2': {
        guestLinePlayId:
          'Kamar saya pre-paid, jadi apakah ada hal lain selain makan malam dan ski?',
        choices: {
          'hk7b-keigo': {
            textPlayId: 'Apakah ada pemakaian kamar lainnya seperti fasilitas minibar?',
            guestReplyPlayId: 'Minibar tidak dipakai. Berapa total makan malam dan sewa ski?',
          },
          'hk7b-baito': {
            textPlayId: 'Kalau minibar, gak minum apa-apa dari situ kan ya?',
            guestReplyPlayId: 'Tidak minum apa pun. Berapa totalnya?',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] Gaya bahasa kurang sopan saat mengonfirmasi pemakaian minibar.',
            recommendedPlayId: 'Apakah ada biaya tambahan lain seperti penggunaan minibar?',
          },
          'hk7b-sonkeigo': {
            textPlayId: 'Apakah saya sendiri memakai minibar tersebut?',
            guestReplyPlayId: 'Saya tamunya, bukan Anda... berapa totalnya?',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Tanyakan dengan sopan apakah tamu menggunakan minibar.',
            recommendedPlayId: 'Apakah Anda memiliki tagihan minibar?',
          },
        },
      },
      'step-calc': {
        guestLinePlayId: 'Digabungkan, berapa total biaya makan malam restoran dan sewa ski?',
        choices: {
          'hk7c-keigo': {
            textPlayId: 'Makan malam ¥12,000 dan sewa ski ¥8,500, totalnya ¥20,500.',
            guestReplyPlayId: '¥20,500, baik. Bisa dibebankan ke kartu saat check-in?',
          },
          'hk7c-math': {
            textPlayId: 'Makan malam ¥12,000 dan sewa ski ¥8,500, totalnya menjadi ¥19,500.',
            guestReplyPlayId: 'Tunggu—bukannya ¥12,000 ditambah ¥8,500 itu ¥20,500? Pakai kartu ya.',
            mistakeExplanationPlayId:
              '[Kesalahan Hitung Kasir] ¥12,000 + ¥8,500 = ¥20,500, bukan ¥19,500!',
            recommendedPlayId: 'Total keseluruhannya menjadi ¥20,500.',
          },
          'hk7c-baito': {
            textPlayId: 'Biaya tambahannya jadi ¥20,500 nih—cocok gak?',
            guestReplyPlayId: 'Ya, ¥20,500. Silakan pakai kartu saya.',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] "Jadi ¥20,500 nih—cocok gak?" terdengar tidak profesional.',
            recommendedPlayId: 'Total biaya tambahan Anda adalah ¥20,500.',
          },
        },
      },
      'step-calc-2': {
        guestLinePlayId: 'Bisa selesaikan pembayaran dengan kartu kredit yang terdaftar?',
        choices: {
          'hk7c2-keigo': {
            textPlayId: 'Ya, akan kami bebankan ke kartu kredit yang terdaftar.',
            guestReplyPlayId: 'Ya, silakan gunakan kartu tersebut.',
          },
          'hk7c2-time-baito': {
            textPlayId: 'Boleh saya langsung gesek kartu biasanya tadi?',
            guestReplyPlayId: 'Ya... silakan proses dengan kartu.',
            mistakeExplanationPlayId:
              '[Nada Kurang Formal] Gunakan kalimat sopan dan formal saat memproses pembayaran kartu.',
            recommendedPlayId: 'Baik. Saya proses pembayaran menggunakan kartu kredit Anda.',
          },
          'hk7c2-sonkeigo': {
            textPlayId: 'Saya sendiri yang akan membayar dengan kartu kredit Anda.',
            guestReplyPlayId: 'Um, silakan lanjutkan proses kartunya.',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Staf memproses kartu milik tamu, bukan membayar sendiri.',
            recommendedPlayId: 'Kami dengan senang hati memproses kartu kredit Anda.',
          },
        },
      },
      'step-2': {
        guestLinePlayId: 'Silakan proses pembayaran ¥20,500 memakai kartu kredit ini.',
        pmsPromptHintPlayId:
          'Buka PMS: Masuk ke Kasir, proses pembayaran Kartu ¥20,500 dan cetak struk.',
      },
      'step-3': {
        guestLinePlayId: '(Menunggu struk, pertanyaan kesan menginap, dan salam perpisahan...)',
        choices: {
          'hk7e-keigo': {
            textPlayId: 'Ini struk Anda. Bagaimana pengalaman menginapnya? Kami nantikan kembali.',
            guestReplyPlayId: 'Ski dan pemandian air panasnya luar biasa! Pasti kembali musim dingin nanti!',
          },
          'hk7e-baito': {
            textPlayId: 'Nih struknya! Makasih udah mampir belanja di toko kami hari ini!',
            guestReplyPlayId: 'Mampir belanja di toko...? Pokoknya terima kasih pelayanannya.',
            mistakeExplanationPlayId:
              '[Kesalahan Istilah] Mengatakan "belanja di toko kami" cocok untuk toko/restoran, bukan hotel! Gunakan "menginap bersama kami."',
            recommendedPlayId: 'Ini struk Anda. Kami menantikan kedatangan Anda kembali.',
          },
          'hk7e-direction': {
            textPlayId: 'Saya menerima struk Anda. Terima kasih banyak.',
            guestReplyPlayId: 'Eh, struknya untuk saya kan? Terima kasih.',
            mistakeExplanationPlayId:
              '[Arah Terbalik] Struk diserahkan kepada tamu sambil menanyakan kesan menginap mereka.',
            recommendedPlayId: 'Ini struk Anda. Bagaimana kesan menginap Anda? Kami nantikan kunjungan kembali.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phrasePlayId: 'Biaya tambahan yang ditagihkan ke kamar Anda',
        contextPlayId: 'Mengonfirmasi tagihan kamar tambahan saat check-out',
      },
      {
        phrasePlayId: 'Bagaimana kesan menginap Anda bersama kami?',
        contextPlayId: 'Menanyakan pengalaman menginap tamu saat check-out',
      },
    ],
  },

  'scn-hakuba-checkout-partial-refund': {
    titlePlayId: 'Check-Out: Potongan Deposit & Refund Sebagian (¥25,000)',
    memoSummaryPlayId:
      'Tamu memiliki Deposit ¥40,000 dan memakai Restoran ¥11,000 + Rental Ski ¥4,000 (¥15,000). Sisa refund yang harus diberikan = ¥25,000! Proses Refund di Kasir & cetak struk.',
    resNotesPlayId: ['Deposit awal ¥40,000 − Extra ¥15,000 = Refund ¥25,000'],
    resRoomPlanLabelsPlayId: ['Classic Twin (Deposit ¥40,000)'],
    roomPlanLabelPlayId: 'Classic Twin',
    steps: {
      'step-1': {
        guestLinePlayId:
          'Selamat pagi, saya {guest_name} dari Kamar 504. Saya titip deposit saat check-in, dan ingin check-out sekarang.',
        choices: {
          'hk8-keigo': {
            textPlayId: 'Selamat pagi, {guest_honorific} {guest_name}. Boleh saya terima kunci untuk penyelesaian?',
            guestReplyPlayId: 'Ini kuncinya. Saya pakai restoran dan sewa ski—bagaimana depositnya?',
          },
          'hk8-wrong-proc': {
            textPlayId: 'Karena ada tagihan tambahan, seluruh deposit ¥40,000 dianggap hangus.',
            guestReplyPlayId: 'Apa?! Saya belanja jauh di bawah ¥40,000—masa tidak kembali sama sekali?!',
            mistakeExplanationPlayId:
              '[Pelanggaran SOP Deposit] Hanya pemakaian aktual (¥15,000) yang dipotong dari deposit—jangan pernah menghanguskan seluruhnya!',
            recommendedPlayId:
              'Hanya tagihan aktual yang dipotong, dan sisa saldonya dikembalikan kepada Anda.',
          },
          'hk8-baito': {
            textPlayId: 'Sini saya intip dulu depositnya—lempar kuncinya dong?',
            guestReplyPlayId: 'Ya, silakan. Bagaimana perhitungan depositnya?',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] "Intip dulu" dan "lempar kuncinya dong" tidak pantas untuk staf resepsionis.',
            recommendedPlayId:
              'Bolehkah saya menerima kunci kamar dan memeriksa penyelesaian deposit Anda?',
          },
        },
      },
      'step-open-2': {
        guestLinePlayId: 'Jika ada tagihan tambahan, bagaimana penyelesaian deposit ¥40,000 saya?',
        choices: {
          'hk8b-keigo': {
            textPlayId: 'Kami potong pemakaian aktual dari deposit ¥40,000 dan kembalikan sisanya.',
            guestReplyPlayId: 'Itu menenangkan! Berapa yang dikembalikan setelah dipotong?',
          },
          'hk8b-baito': {
            textPlayId: 'Kami potong yang dipakai aja terus balikin uang sisanya.',
            guestReplyPlayId: 'Oke... jadi berapa yang balik?',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] "Yang dipakai aja terus balikin" kurang halus untuk layanan resepsionis.',
            recommendedPlayId: 'Kami memotong pemakaian aktual dan mengembalikan sisa saldonya.',
          },
          'hk8b-direction': {
            textPlayId: 'Setelah dikurangi biaya, sisa saldonya Anda bayarkan kepada kami.',
            guestReplyPlayId: 'Lho? Bukannya sisanya dikembalikan ke saya? Berapa?',
            mistakeExplanationPlayId:
              '[Arah Pengembalian Terbalik] Sisa deposit dikembalikan hotel kepada tamu, bukan dibayar tamu.',
            recommendedPlayId: 'Kami potong biaya pemakaian dan kembalikan sisa deposit kepada Anda.',
          },
        },
      },
      'step-calc': {
        guestLinePlayId:
          'Setelah memotong restoran ¥11,000 dan ski ¥4,000 dari ¥40,000, berapa refund-nya?',
        choices: {
          'hk8c-keigo': {
            textPlayId: 'Dikurangi tagihan ¥15,000 (¥11,000 + ¥4,000), refund Anda ¥25,000.',
            guestReplyPlayId: 'Refund ¥25,000, tepat. Apakah saya mendapat struk rinciannya juga?',
          },
          'hk8c-math': {
            textPlayId: 'Mengurangi ¥15,000 dari ¥40,000 menyisakan refund sebesar ¥15,000.',
            guestReplyPlayId: 'Tunggu—bukannya ¥40,000 dikurangi ¥15,000 itu sama dengan ¥25,000?',
            mistakeExplanationPlayId:
              '[Kesalahan Hitung Refund] ¥40,000 − (¥11,000 + ¥4,000) = ¥40,000 − ¥15,000 = ¥25,000, bukan ¥15,000!',
            recommendedPlayId: '¥40,000 dikurangi ¥15,000 menyisakan refund sebesar ¥25,000.',
          },
          'hk8c-time-baito': {
            textPlayId: 'Uang kembalinya jadi ¥25,000, apakah oke tadi?',
            guestReplyPlayId: 'Ya, ¥25,000. Apakah ada struk rinciannya?',
            mistakeExplanationPlayId:
              '[Salah Bentuk Waktu] Hindari kata lampau \'tadi\' saat menyebutkan nominal refund.',
            recommendedPlayId: 'Setelah biaya ¥15,000, kami kembalikan dana sebesar ¥25,000.',
          },
        },
      },
      'step-calc-2': {
        guestLinePlayId: 'Bisakah cetak struk rincian penyelesaian bersama refund ¥25,000?',
        choices: {
          'hk8c2-keigo': {
            textPlayId: 'Ya, kami siapkan refund ¥25,000 dan struk rincian Anda segera.',
            guestReplyPlayId: 'Terima kasih, silakan dilanjutkan.',
          },
          'hk8c2-wrong-proc': {
            textPlayId: 'Kami tidak mencetak struk refund—hanya konfirmasi lisan saja.',
            guestReplyPlayId: 'Tunggu, tidak ada struk? Masa tidak bisa cetak dari sistem?',
            mistakeExplanationPlayId:
              '[Pelanggaran SOP Kasir] Setiap penyelesaian refund wajib menerbitkan struk refund di PMS.',
            recommendedPlayId: 'Kami akan segera menerbitkan struk rincian refund Anda.',
          },
          'hk8c2-baito': {
            textPlayId: 'Nanti struknya juga diprint sekalian, tunggu bentar ya.',
            guestReplyPlayId: 'Oke... lanjutkan saja.',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] "Tunggu bentar ya" kurang mencerminkan kesopanan hotel.',
            recommendedPlayId: 'Kami akan segera menerbitkan struk rincian penyelesaian Anda.',
          },
        },
      },
      'step-2': {
        guestLinePlayId: 'Tolong proses refund ¥25,000 beserta struk rinciannya.',
        pmsPromptHintPlayId:
          'Buka PMS: Masuk ke Kasir, isi Nominal Refund ¥25,000, klik Proses Refund & Cetak Struk Refund.',
      },
      'step-3': {
        guestLinePlayId: '(Menunggu refund ¥25,000, struk, dan salam perpisahan...)',
        choices: {
          'hk8e-keigo': {
            textPlayId: 'Ini ¥25,000 dan struk Anda. Bagaimana pengalaman menginapnya? Terima kasih.',
            guestReplyPlayId: 'Jumlahnya tepat! Saya sangat menikmati menginap di sini, terima kasih banyak!',
          },
          'hk8e-baito': {
            textPlayId: 'Nih ¥25,000 baliknya! Struknya sekalian, hati-hati di jalan!',
            guestReplyPlayId: 'Ya, sudah diterima. Terima kasih.',
            mistakeExplanationPlayId:
              '[Terlalu Santai] Nada terlalu santai dan lupa menanyakan kesan menginap tamu.',
            recommendedPlayId:
              'Ini refund ¥25,000 dan struk Anda. Mohon periksa kembali jumlahnya.',
          },
          'hk8e-direction': {
            textPlayId: 'Saya menerima ¥25,000 dari Anda. Hati-hati di jalan.',
            guestReplyPlayId: 'Lho? Bukannya ¥25,000 itu dikembalikan kepada saya?',
            mistakeExplanationPlayId:
              '[Arah Transaksi Terbalik] Hotel mengembalikan ¥25,000 kepada tamu, bukan menerima pembayaran.',
            recommendedPlayId: 'Ini refund ¥25,000 dan struk rincian Anda. Bagaimana kesan menginap Anda?',
          },
        },
      },
    },
    keyPhrases: [
      {
        phrasePlayId: 'Setelah dipotong dari uang jaminan Anda',
        contextPlayId: 'Menghitung potongan pemakaian dari deposit keamanan',
      },
      {
        phrasePlayId: 'Kami akan mengembalikan sisa saldonya.',
        contextPlayId: 'Mengembalikan sisa deposit saat check-out',
      },
    ],
  },

  'scn-hakuba-checkout-full-refund': {
    titlePlayId: 'Check-Out: Pengembalian Deposit Penuh ¥40,000 (Tanpa Extra)',
    memoSummaryPlayId:
      'Tamu memiliki Deposit ¥40,000 dan TIDAK ada biaya tambahan (Extra ¥0). Kembalikan ¥40,000 penuh melalui Refund di Kasir & cetak struk.',
    resNotesPlayId: ['Tidak ada tagihan tambahan · Refund penuh ¥40,000'],
    resRoomPlanLabelsPlayId: ['Classic Twin (Deposit ¥40,000)'],
    roomPlanLabelPlayId: 'Classic Twin',
    steps: {
      'step-1': {
        guestLinePlayId:
          'Selamat pagi. Saya {guest_name} dari Kamar 603, mau check-out. Saya tidak memakai layanan berbayar tambahan selama menginap.',
        choices: {
          'hk9-keigo': {
            textPlayId: 'Selamat pagi, {guest_honorific} {guest_name}. Boleh saya terima kunci kamar Anda?',
            guestReplyPlayId: 'Ya, ini kuncinya. Jadi bagaimana dengan deposit saya?',
          },
          'hk9-baito': {
            textPlayId: 'Sini saya ambil kuncinya dulu bentar!',
            guestReplyPlayId: 'Oh oke... jadi bagaimana dengan deposit saya?',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] "Sini saya ambil kuncinya dulu bentar!" kurang pantas di meja resepsionis hotel.',
            recommendedPlayId: 'Selamat pagi. Bolehkah saya menerima kunci kamar Anda?',
          },
          'hk9-direction': {
            textPlayId: 'Saya sendiri yang mengembalikan kartu kunci kepada Anda.',
            guestReplyPlayId: 'Lho? Saya yang menyerahkan kuncinya kok.',
            mistakeExplanationPlayId:
              '[Arah Terbalik] Saat check-out, staf menerima kartu kunci dari tamu.',
            recommendedPlayId: 'Selamat pagi. Saya terima kunci kamar Anda dan cek biaya tambahan.',
          },
        },
      },
      'step-open-2': {
        guestLinePlayId: 'Ini kuncinya. Jadi bagaimana penyelesaian uang jaminan saya?',
        choices: {
          'hk9o2-keigo': {
            textPlayId: 'Apakah Anda memakai minibar atau extra? Saya cek tagihan Anda sekarang.',
            guestReplyPlayId: 'Tidak, saya tidak memakai minibar sama sekali.',
          },
          'hk9o2-baito': {
            textPlayId: 'Kalau gak beli apa-apa, saya gak usah ngecek lagi deh!',
            guestReplyPlayId: 'Tunggu, bukannya harus dicek di sistem dulu?',
            mistakeExplanationPlayId:
              '[Melewatkan Verifikasi] Jangan pernah berasumsi tanpa mengecek tagihan di sistem PMS.',
            recommendedPlayId:
              'Apakah Anda memakai minibar atau layanan tambahan? Saya periksa folio Anda.',
          },
          'hk9o2-sonkeigo': {
            textPlayId: 'Apakah saya sendiri memakai minibar atau tidak?',
            guestReplyPlayId: 'Um... saya tidak memakainya.',
            mistakeExplanationPlayId:
              '[Subjek Keliru] Tanyakan dengan sopan kepada tamu apakah ada pemakaian minibar atau biaya tambahan.',
            recommendedPlayId: 'Boleh saya pastikan tidak ada pemakaian minibar?',
          },
        },
      },
      'step-calc': {
        guestLinePlayId:
          'Tanpa biaya tambahan apa pun, berapa deposit dua malam yang dikembalikan?',
        choices: {
          'hk9c-keigo': {
            textPlayId: 'Tanpa biaya tambahan, kami kembalikan penuh deposit ¥40,000 Anda.',
            guestReplyPlayId: 'Penuh ¥40,000! Lega sekali mendengarnya.',
          },
          'hk9c-math': {
            textPlayId: 'Setelah dipotong biaya admin, refund Anda menjadi ¥20,000.',
            guestReplyPlayId: 'Tunggu, biaya admin?! Kalau tidak belanja apa-apa, bukannya kembali penuh ¥40,000?',
            mistakeExplanationPlayId:
              '[Kesalahan SOP Deposit] Bila tagihan tambahan nol (¥0), deposit ¥40,000 WAJIB dikembalikan 100% penuh tanpa potongan apa pun!',
            recommendedPlayId: 'Tanpa biaya tambahan, kami kembalikan penuh deposit ¥40,000 Anda.',
          },
          'hk9c-time-baito': {
            textPlayId: 'Pengembalian penuhnya jadi ¥40,000, apakah oke tadi?',
            guestReplyPlayId: 'Ya, silakan proses refund ¥40,000.',
            mistakeExplanationPlayId:
              '[Salah Bentuk Waktu] Hindari kata lampau \'tadi\' saat menyebutkan nominal pengembalian dana.',
            recommendedPlayId: 'Tanpa biaya tambahan, kami kembalikan dana penuh sebesar ¥40,000.',
          },
        },
      },
      'step-calc-2': {
        guestLinePlayId: 'Penuh ¥40,000! Bisa proses refund sekarang dan cetak struknya?',
        choices: {
          'hk9c2-keigo': {
            textPlayId: 'Ya, saya proses refund penuh dan cetak struk rincian sekarang.',
            guestReplyPlayId: 'Silakan dilanjutkan!',
          },
          'hk9c2-wrong': {
            textPlayId: 'Sesuai kebijakan hotel, kami tidak cetak struk untuk refund penuh.',
            guestReplyPlayId: 'Tunggu, saya tidak dapat bukti refund sama sekali? Itu bermasalah!',
            mistakeExplanationPlayId:
              '[Pelanggaran SOP Struk] Setiap transaksi refund wajib menerbitkan struk refund di PMS.',
            recommendedPlayId: 'Kami akan memproses refund dan mencetak struk rincian Anda segera.',
          },
          'hk9c2-baito': {
            textPlayId: 'Bagian refund-nya agak lama nih—mau nunggu bentar gak?',
            guestReplyPlayId: 'Um, sebenarnya saya agak terburu-buru...',
            mistakeExplanationPlayId:
              '[Terlalu Kasual & Lambat] Hindari menunda tamu tanpa alasan; proses refund dan struk segera.',
            recommendedPlayId: 'Saya proses pengembalian penuh dan cetak struk Anda sekarang juga.',
          },
        },
      },
      'step-2': {
        guestLinePlayId: 'Silakan proses refund penuh ¥40,000 dan cetak struknya.',
        pmsPromptHintPlayId:
          'Buka PMS: Masuk ke Kasir, isi Nominal Refund ¥40,000, klik Proses Refund & Cetak Struk Refund.',
      },
      'step-3': {
        guestLinePlayId: '(Menunggu refund penuh ¥40,000, struk, dan salam perpisahan...)',
        choices: {
          'hk9e-keigo': {
            textPlayId: 'Ini refund ¥40,000 dan struk Anda. Semoga perjalanan pulang Anda aman.',
            guestReplyPlayId: 'Pemandangan Hakuba dan Onsennya luar biasa! Terima kasih banyak atas pelayanannya!',
          },
          'hk9e-baito': {
            textPlayId: 'Nih ¥40,000-nya balik! Makasih udah belanja di sini!',
            guestReplyPlayId: 'Ya, sudah saya terima. Terima kasih.',
            mistakeExplanationPlayId:
              '[Kesalahan Istilah] Jangan pernah mengatakan "belanja di sini" kepada tamu hotel; gunakan "menginap bersama kami".',
            recommendedPlayId: 'Ini ¥40,000 Anda. Kami menantikan kedatangan Anda kembali.',
          },
          'hk9e-direction': {
            textPlayId: 'Saya menerima ¥40,000 dan menantikan kunjungan saya sendiri.',
            guestReplyPlayId: 'Eh... bukannya ¥40,000 itu dikembalikan kepada saya?',
            mistakeExplanationPlayId:
              '[Arah & Subjek Terbalik] Kembalikan dana ¥40,000 kepada tamu dan nantikan kedatangan tamu kembali.',
            recommendedPlayId: 'Ini refund penuh ¥40,000 dan struk Anda. Hati-hati dalam perjalanan pulang.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phrasePlayId: 'Dikembalikan secara penuh (100%)',
        contextPlayId: 'Pengembalian penuh uang jaminan tanpa potongan apa pun',
      },
      {
        phrasePlayId: 'Tidak ada biaya tambahan kamar (¥0)',
        contextPlayId: 'Mengonfirmasi tagihan check-out bersih tanpa biaya tambahan',
      },
    ],
  },

  'scn-hakuba-luggage-transport': {
    titlePlayId: 'Concierge: Penitipan Bagasi & Info Shuttle Stasiun Hakuba',
    memoSummaryPlayId:
      'Tamu meminta penitipan bagasi setelah check-out dan info bus shuttle ke Stasiun Hakuba. Verifikasi Paspor di Verifikasi ID, klik "Titip Bagasi" di Daftar Reservasi, & jelaskan shuttle berangkat tiap 30 menit dari sisi kanan pintu utama.',
    resNotesPlayId: ['Sudah check-out · Minta Titip Bagasi & info Shuttle Bus Stasiun Hakuba'],
    resRoomPlanLabelsPlayId: ['Twin Bedroom'],
    steps: {
      'step-1': {
        guestLinePlayId:
          'Permisi, saya ingin jalan-jalan di Desa Hakuba sebelum kereta sore. Boleh titip koper dan tanya halte shuttle ke Stasiun Hakuba?',
        choices: {
          'hk10-keigo': {
            textPlayId: 'Tentu, kami senang menyimpan bagasi Anda gratis di meja resepsionis.',
            guestReplyPlayId: 'Penitipan gratis sangat membantu!',
          },
          'hk10-wrong-proc': {
            textPlayId: 'Kami tidak bisa titip tas setelah check-out; pakai loker stasiun saja.',
            guestReplyPlayId: 'Tunggu, hotel tidak bisa titip sama sekali? Koper saya besar sekali...',
            mistakeExplanationPlayId:
              '[Pelanggaran SOP Pelayanan] Hotel menyediakan penitipan bagasi gratis bagi tamu yang check-out di hari yang sama! Catat di PMS.',
            recommendedPlayId: 'Meski setelah check-out, kami tetap menyimpan bagasi Anda dengan aman.',
          },
          'hk10-sonkeigo': {
            textPlayId: 'Anda jaga tas saya sementara saya jalan-jalan dulu ya.',
            guestReplyPlayId: 'Tunggu, kalimatnya terdengar aneh... masih bisa bantu saya kan?',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Staf menyimpan bagasi tamu di resepsionis dengan sopan.',
            recommendedPlayId: 'Tentu, kami siap menyimpan bagasi Anda secara gratis di resepsionis.',
          },
        },
      },
      'step-open-2': {
        guestLinePlayId: 'Penitipan gratis membantu sekali! Di mana halte shuttle Stasiun Hakuba?',
        choices: {
          'hk10o2-keigo': {
            textPlayId: 'Di luar pintu utama sebelah kanan, tiap 30 menit. Boleh cek ID?',
            guestReplyPlayId: 'Oh, tepat di luar hotel! Ini paspor saya.',
          },
          'hk10o2-wrong': {
            textPlayId: 'Shuttle berangkat tiap jam dari pintu belakang; tidak perlu cek ID.',
            guestReplyPlayId: 'Tunggu, beneran aman tidak mencatat titipan bagasi saya sama sekali?',
            mistakeExplanationPlayId:
              '[Info Keliru & SOP] Shuttle berangkat tiap 30 menit dari sisi kanan pintu utama, dan titip bagasi wajib verifikasi ID di PMS.',
            recommendedPlayId: 'Di luar pintu utama sebelah kanan, tiap 30 menit. Boleh cek ID?',
          },
          'hk10o2-baito': {
            textPlayId: 'Tepat di luar pintu! Boleh lihat paspornya sekalian gak?',
            guestReplyPlayId: 'Boleh... ini paspor saya. Di luar sebelah kanan ya?',
            mistakeExplanationPlayId:
              '[Terlalu Kasual & Info Kurang] Sebutkan sisi kanan pintu masuk utama dan jadwal keberangkatan tiap 30 menit.',
            recommendedPlayId:
              'Di luar pintu masuk utama sebelah kanan, setiap 30 menit. Boleh saya cek ID?',
          },
        },
      },
      'step-2': {
        guestLinePlayId: 'Ini paspor saya. Saya akan kembali mengambilnya sekitar 15:00, terima kasih!',
        pmsPromptHintPlayId:
          'Buka PMS: Verifikasi Paspor di Verifikasi ID, lalu klik Titip Bagasi pada reservasi tamu di Daftar Reservasi.',
      },
      'step-3': {
        guestLinePlayId: '(Menunggu pengembalian paspor dan tiket klaim bagasi...)',
        choices: {
          'hk10e-keigo': {
            textPlayId: 'Ini paspor dan tiket klaim bagasi Anda kembali.',
            guestReplyPlayId: 'Ya, sudah saya terima!',
          },
          'hk10e-baito': {
            textPlayId: 'Nih paspor sama kertas klaimnya—awas jangan sampai hilang ya!',
            guestReplyPlayId: 'Oke... saya akan hati-hati menjaganya.',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] "Awas jangan sampai hilang ya!" kurang profesional di meja concierge hotel.',
            recommendedPlayId: 'Ini paspor dan tiket klaim bagasi Anda.',
          },
          'hk10e-direction': {
            textPlayId: 'Tiket klaimnya saya terima dan akan saya bawa sendiri.',
            guestReplyPlayId: 'Lho? Bukannya tiket klaimnya saya yang pegang?',
            mistakeExplanationPlayId:
              '[Arah Terbalik] Tiket klaim bagasi wajib diserahkan kepada tamu untuk pengambilan nanti.',
            recommendedPlayId: 'Ini paspor Anda kembali dan tiket penitipan bagasi Anda.',
          },
        },
      },
      'step-close-2': {
        guestLinePlayId: 'Saat saya kembali pukul 15:00, apa yang harus ditunjukkan untuk ambil tas?',
        choices: {
          'hk10e2-keigo': {
            textPlayId: 'Mohon tunjukkan tiket klaim ini saat kembali. Selamat berkeliling Hakuba!',
            guestReplyPlayId: 'Jalan-jalan tanpa bawa koper enak sekali! Sampai jumpa jam 15:00!',
          },
          'hk10e2-baito': {
            textPlayId: 'Saya hapal muka Anda kok, gak usah pakai tiket! Have fun!',
            guestReplyPlayId: 'Tunggu, bagaimana kalau stafnya ganti sif tanpa tiket...?',
            mistakeExplanationPlayId:
              '[Pelanggaran SOP & Terlalu Kasual] Selalu minta tamu menunjukkan tiket klaim saat pengambilan daripada mengandalkan ingatan.',
            recommendedPlayId: 'Mohon tunjukkan tiket klaim ini saat Anda kembali pukul 15:00.',
          },
          'hk10e2-sonkeigo': {
            textPlayId: 'Pukul 15:00 saya sendiri yang kembali ke sini, jadi tunggu saya ya.',
            guestReplyPlayId: 'Tunggu, saya yang kembali kan...? Terima kasih.',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Tamu yang kembali pukul 15:00 untuk mengambil bagasi, bukan staf.',
            recommendedPlayId:
              'Mohon tunjukkan tiket klaim ini saat Anda kembali. Kami nantikan kedatangan Anda.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phrasePlayId: 'Ini tiket klaim penitipan bagasi Anda.',
        contextPlayId: 'Menyerahkan tiket klaim penitipan bagasi sementara',
      },
      {
        phrasePlayId: 'Keluar pintu masuk utama lalu belok kanan menuju halte shuttle.',
        contextPlayId: 'Petunjuk arah menuju halte bus shuttle Stasiun Hakuba',
      },
    ],
  },

  'scn-hakuba-onsen-facility': {
    titlePlayId: 'Layanan: Aturan Onsen & Perbaikan Kunci Loker Ski 1F',
    memoSummaryPlayId:
      'Tamu bertanya aturan handuk Onsen 2F & melaporkan kartu kunci gagal membuka Loker Ski 1F. Verifikasi ID di Verifikasi ID & Terbitkan Ulang Kunci untuk Kamar 401 di Rak Kamar.',
    resNotesPlayId: ['Kamar 401 · Kartu kunci gagal buka Loker Ski 1F & tanya aturan Onsen'],
    steps: {
      'step-1': {
        guestLinePlayId:
          'Permisi, saya {guest_name} di Kamar 401. Saya mau ke Onsen 2F—apakah handuk disediakan di ruang ganti? Kartu kunci saya juga tidak bisa buka loker ski 1F.',
        choices: {
          'hk11-keigo': {
            textPlayId: 'Mohon maaf atas kendalanya. Silakan bawa handuk dari kamar ke Onsen 2F.',
            guestReplyPlayId: 'Oh, begitu—bawa handuk dari kamar ya!',
          },
          'hk11-wrong-proc': {
            textPlayId: 'Handuk berlimpah di Onsen; tunggu besok saja untuk lokernya.',
            guestReplyPlayId: 'Tunggu, saya butuh ski sekarang... dan benarkah ada handuk di Onsen?',
            mistakeExplanationPlayId:
              '[Info Keliru & SOP Buruk] Di ALPS HOTEL HAKUBA, tamu harus membawa handuk dari kamar ke Onsen 2F, dan kendala kunci harus ditangani segera!',
            recommendedPlayId:
              'Mohon bawa handuk dari kamar untuk Onsen; kunci Anda segera kami perbaiki.',
          },
          'hk11-time-baito': {
            textPlayId: 'Handuknya jadi dibawa dari kamar, apakah oke tadi?',
            guestReplyPlayId: 'Ya... lalu bagaimana dengan kunci loker ski saya?',
            mistakeExplanationPlayId:
              '[Kurang Permintaan Maaf] Minta maaf atas kendala loker dulu dan hindari kata lampau \'tadi\'.',
            recommendedPlayId: 'Mohon maaf atas kendala ini. Mohon bawa handuk dari kamar ke Onsen 2F.',
          },
        },
      },
      'step-open-2': {
        guestLinePlayId: 'Paham, saya bawa handuk kamar. Bagaimana dengan loker ski 1F saya?',
        choices: {
          'hk11o2-keigo': {
            textPlayId: 'Kami terbitkan ulang kunci Anda segera—boleh cek ID berfoto Anda?',
            guestReplyPlayId: 'Ini SIM saya—tolong terbitkan ulang kartu kuncinya.',
          },
          'hk11o2-wrong': {
            textPlayId: 'Tidak perlu ID—saya pinjamkan saja kunci master staf kami.',
            guestReplyPlayId: 'Tunggu, meminjamkan kunci master tanpa cek ID bukannya berisiko?',
            mistakeExplanationPlayId:
              '[Pelanggaran Keamanan] Jangan pernah menyerahkan kunci master staf atau melewati verifikasi ID saat menerbitkan ulang kunci kamar.',
            recommendedPlayId:
              'Bolehkah saya memverifikasi identitas Anda agar kami terbitkan kunci tersinkron?',
          },
          'hk11o2-baito': {
            textPlayId: 'Sini SIM-nya, nanti biasanya langsung bener sendiri.',
            guestReplyPlayId: 'Um, "bener sendiri"? Tolong pastikan kartunya benar-benar berfungsi.',
            mistakeExplanationPlayId:
              '[Terlalu Kasual & Tidak Pasti] Hindari tebakan samar; minta kartu identitas dengan sopan untuk menerbitkan ulang kunci.',
            recommendedPlayId: 'Kami terbitkan ulang kunci Anda segera—boleh cek ID berfoto?',
          },
        },
      },
      'step-2': {
        guestLinePlayId: 'Ini SIM saya. Tolong terbitkan ulang kartu kunci agar membuka loker 1F juga.',
        pmsPromptHintPlayId:
          'Buka PMS: Verifikasi SIM di Verifikasi ID, lalu buka Rak Kamar dan klik Kamar 401 -> Terbitkan Ulang Kunci.',
      },
      'step-3': {
        guestLinePlayId: '(Menunggu kartu kunci pengganti yang tersinkron dan pengembalian SIM...)',
        choices: {
          'hk11e-keigo': {
            textPlayId: 'Ini SIM dan kartu kunci tersinkron Anda; kartu lama sudah nonaktif.',
            guestReplyPlayId: 'Itu menenangkan! Bagus tahu kartu lama sudah dinonaktifkan.',
          },
          'hk11e-wrong': {
            textPlayId: 'Ini kunci baru—tetap pakai kartu lama sebagai cadangan ya.',
            guestReplyPlayId: 'Tunggu, kartu lama yang rusak itu tetap aktif juga?',
            mistakeExplanationPlayId:
              '[Kesalahan SOP Kunci] Menerbitkan ulang kunci otomatis menonaktifkan kartu lama demi keamanan tamu.',
            recommendedPlayId: 'Ini kartu kunci baru Anda. Kartu lama Anda telah dinonaktifkan.',
          },
          'hk11e-baito': {
            textPlayId: 'Nih kartu kunci barunya—harusnya sih kebuka!',
            guestReplyPlayId: 'Oke... bagaimana dengan kartu lama saya?',
            mistakeExplanationPlayId:
              '[Info Kurang] Lupa mengonfirmasi bahwa kartu sebelumnya telah dinonaktifkan dan kalimatnya terlalu singkat.',
            recommendedPlayId: 'Ini kartu kunci baru Anda. Kartu sebelumnya telah dinonaktifkan.',
          },
        },
      },
      'step-close-2': {
        guestLinePlayId: 'Lega sekali! Omong-omong, pukul berapa Onsen tutup malam ini?',
        choices: {
          'hk11e2-keigo': {
            textPlayId: 'Onsen buka hingga pukul 22:00. Selamat berendam dan bersantai!',
            guestReplyPlayId: 'Terima kasih banyak sudah langsung memperbaikinya! Saya ke Onsen dulu!',
          },
          'hk11e2-baito': {
            textPlayId: 'Onsennya tutup jam 22:00 ya, jangan lupa lihat jam.',
            guestReplyPlayId: 'Oke... sampai pukul 22:00 berarti.',
            mistakeExplanationPlayId:
              '[Terlalu Kasual] "Jangan lupa lihat jam" terdengar ketus untuk tamu hotel.',
            recommendedPlayId: 'Onsen buka hingga pukul 22:00. Selamat berendam dengan nyaman.',
          },
          'hk11e2-sonkeigo': {
            textPlayId: 'Saya duluan berendam di Onsen 2F ya.',
            guestReplyPlayId: 'Hah...? Baiklah, terima kasih kuncinya.',
            mistakeExplanationPlayId:
              '[Subjek Terbalik] Doakan tamu menikmati pemandian Onsen, bukan diri Anda sendiri.',
            recommendedPlayId: 'Selamat berendam dan bersantai di Onsen lantai 2.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phrasePlayId: 'Kami mohon maaf atas kendala pada akses kunci Anda.',
        contextPlayId: 'Merespons keluhan fasilitas atau kendala kunci loker',
      },
      {
        phrasePlayId: 'Ruang ganti (Onsen 2F)',
        contextPlayId: 'Menjelaskan aturan handuk di ruang ganti Onsen',
      },
    ],
  },
};

export function attachIndonesianPlayableContent(
  scenarios: GuestScenario[]
): GuestScenario[] {
  return scenarios.map((scn) => {
    const bundle = SCENARIO_INDONESIAN_PLAYABLE[scn.id];
    if (!bundle) return scn;

    return {
      ...scn,
      titlePlayId: bundle.titlePlayId,
      memoSummaryPlayId: bundle.memoSummaryPlayId ?? scn.memoSummaryPlayId,
      document: {
        ...scn.document,
        notesPlayId: bundle.docNotesPlayId ?? scn.document.notesPlayId,
        missingReasonPlayId: bundle.missingReasonPlayId ?? scn.document.missingReasonPlayId,
      },
      initialReservations: scn.initialReservations.map((res, idx) => ({
        ...res,
        roomPlanLabelPlayId:
          bundle.resRoomPlanLabelsPlayId?.[idx] ?? res.roomPlanLabelPlayId,
        notePlayId: bundle.resNotesPlayId?.[idx] ?? res.notePlayId,
        extras: res.extras.map((ex) => ({
          ...ex,
          labelPlayId:
            ex.labelPlayId ??
            (cleanEmbeddedJapaneseTerms(ex.labelId, 'id') || ex.labelId),
        })),
      })),
      pmsExpectations: {
        ...scn.pmsExpectations,
        roomPlanLabelPlayId:
          bundle.roomPlanLabelPlayId ?? scn.pmsExpectations.roomPlanLabelPlayId,
        lostItemDescPlayId:
          bundle.lostItemDescPlayId ?? scn.pmsExpectations.lostItemDescPlayId,
      },
      steps: scn.steps.map((step) => {
        const stepIdBundle = bundle.steps[step.id];
        if (!stepIdBundle) return step;
        return {
          ...step,
          guestLinePlayId: stepIdBundle.guestLinePlayId,
          pmsPromptHintPlayId:
            stepIdBundle.pmsPromptHintPlayId ?? step.pmsPromptHintPlayId,
          choices: step.choices?.map((ch) => {
            const cIdBundle = stepIdBundle.choices?.[ch.id];
            if (!cIdBundle) return ch;
            return {
              ...ch,
              textPlayId: cIdBundle.textPlayId,
              guestReplyPlayId: cIdBundle.guestReplyPlayId ?? ch.guestReplyPlayId,
              mistakeExplanationPlayId:
                cIdBundle.mistakeExplanationPlayId ?? ch.mistakeExplanationPlayId,
              recommendedPlayId: cIdBundle.recommendedPlayId ?? ch.recommendedPlayId,
            };
          }),
        };
      }),
      keyPhrases: scn.keyPhrases.map((kp, idx) => ({
        ...kp,
        phrasePlayId: bundle.keyPhrases[idx]?.phrasePlayId ?? kp.phrasePlayId,
        contextPlayId: bundle.keyPhrases[idx]?.contextPlayId ?? kp.contextPlayId,
      })),
    };
  });
}
