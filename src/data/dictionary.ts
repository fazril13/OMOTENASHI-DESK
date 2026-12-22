import {
  AppLanguage,
  GuestScenario,
  KamusCategory,
  KamusEntry,
} from '../types/game';
import { ALL_SCENARIO_TEMPLATES } from './scenarios';
import { parseFurigana, stripFurigana } from '../utils/furigana';
import { cleanEmbeddedJapaneseTerms } from '../utils/i18n';

export const KAMUS_CATEGORIES: ('Semua' | KamusCategory)[] = [
  'Semua',
  'Check-in / Check-out',
  'Keigo & Staff',
  'Room & PMS',
  'Trouble & Complaint',
];

export function formatKamusCategoryLabel(
  cat: 'Semua' | KamusCategory,
  language: AppLanguage
): string {
  if (language === 'id') {
    switch (cat) {
      case 'Semua':
        return 'Semua';
      case 'Check-in / Check-out':
        return 'Check-in & Out';
      case 'Keigo & Staff':
        return 'Etika & Bahasa';
      case 'Room & PMS':
        return 'Kamar & PMS';
      case 'Trouble & Complaint':
        return 'Masalah & Keluhan';
    }
  }
  if (language === 'en') {
    switch (cat) {
      case 'Semua':
        return 'All';
      case 'Check-in / Check-out':
        return 'Check-in & Out';
      case 'Keigo & Staff':
        return 'Hospitality & Tone';
      case 'Room & PMS':
        return 'Rooms & PMS';
      case 'Trouble & Complaint':
        return 'Issues & Complaints';
    }
  }
  switch (cat) {
    case 'Semua':
      return 'すべて';
    case 'Check-in / Check-out':
      return 'チェックイン・アウト';
    case 'Keigo & Staff':
      return '敬語・接客';
    case 'Room & PMS':
      return '客室・PMS';
    case 'Trouble & Complaint':
      return 'トラブル・対応';
  }
}

interface LexiconRule {
  matchPlain: string;
  wordJa: string;
  phraseEn: string;
  phrasePlayId: string;
  meaningJa: string;
  meaningEn: string;
  meaningId: string;
  meaningIdEn?: string;
  meaningPlayId: string;
  category: KamusCategory;
  contextJa: string;
  contextEn: string;
  contextId: string;
  contextPlayId: string;
  source?: 'scenario' | 'pms';
}

const HOSPITALITY_LEXICON_RULES: LexiconRule[] = [
  // Hospitality & Tone Expressions
  {
    matchPlain: '恐れ入りますが',
    wordJa: '恐[おそ]れ入[い]りますが',
    phraseEn: 'Excuse me, may I kindly ask...',
    phrasePlayId: 'Mohon maaf, izinkan saya...',
    meaningJa: '依頼や確認の前に添える丁寧なクッション言葉',
    meaningEn: 'Polite cushion phrase used before making a request to a guest.',
    meaningId: 'Mohon maaf / Permisi (kata penyangga sopan sebelum meminta sesuatu kepada tamu)',
    meaningPlayId: 'Ungkapan pembuka sopan sebelum meminta atau mengonfirmasi sesuatu kepada tamu',
    category: 'Keigo & Staff',
    contextJa: '身分証のご提示や署名、お待ちいただく際の前置きに使用',
    contextEn: 'Used before asking for ID, a signature, or asking a guest to wait.',
    contextId: 'Cushion word wajib sebelum meminta ID, tanda tangan, atau menunggu',
    contextPlayId: 'Diucapkan sebelum meminta kartu identitas, tanda tangan, atau meminta tamu menunggu',
  },
  {
    matchPlain: '申し訳ございません',
    wordJa: '申[もう]し訳[わけ]ございません',
    phraseEn: 'We sincerely apologize for the inconvenience.',
    phrasePlayId: 'Kami mohon maaf sebesar-besarnya atas ketidaknyamanan ini.',
    meaningJa: 'ホテルのフロントで用いる正式なお詫びの敬語',
    meaningEn: 'Formal hotel apology for an error, delay, or guest inconvenience.',
    meaningId: 'Mohon maaf sebesar-besarnya (bentuk hormat resmi hotel)',
    meaningPlayId: 'Permintaan maaf resmi meja depan atas kendala, keterlambatan, atau kesalahan layanan',
    category: 'Keigo & Staff',
    contextJa: '設備不良や手違い、クレーム対応時の謝罪に使用',
    contextEn: 'Used when apologizing for a mistake, facility issue, or complaint.',
    contextId: 'Permintaan maaf resmi saat terjadi kesalahan atau keluhan tamu',
    contextPlayId: 'Diucapkan saat meminta maaf atas keluhan tamu, kendala fasilitas, atau kekeliruan',
  },
  {
    matchPlain: 'かしこまりました',
    wordJa: 'かしこまりました',
    phraseEn: 'Certainly, I will take care of that right away.',
    phrasePlayId: 'Baik, akan segera kami tindak lanjuti.',
    meaningJa: 'お客様のご要望を謹んで承知したことを表す最上級の承諾表現',
    meaningEn: 'Formal hospitality confirmation meaning "Certainly" or "Understood."',
    meaningId: 'Baik, dimengerti / Siap dilaksanakan (lebih formal dari 分かりました)',
    meaningIdEn: 'Baik, dimengerti / Siap dilaksanakan (respons hormat resepsionis)',
    meaningPlayId: 'Konfirmasi sopan resepsionis bahwa permintaan tamu siap ditangani',
    category: 'Keigo & Staff',
    contextJa: '「分かりました」ではなくホテル標準の承諾として使う',
    contextEn: 'Standard polite response when accepting a guest request.',
    contextId: 'Menyetujui permintaan tamu dengan bahasa perhotelan baku',
    contextPlayId: 'Respons standar profesional saat menerima permintaan atau instruksi tamu',
  },
  {
    matchPlain: '少々お待ちくださいませ',
    wordJa: '少々[しょうしょう]お待[ま]ちくださいませ',
    phraseEn: 'Please allow me just a brief moment.',
    phrasePlayId: 'Mohon berkenan menunggu sebentar.',
    meaningJa: '確認や手続きのために短時間お待ちいただく際の敬語',
    meaningEn: 'Courteous way to ask a guest to wait briefly during checks.',
    meaningId: 'Mohon tunggu sebentar (sangat sopan)',
    meaningPlayId: 'Cara santun meminta tamu menunggu sejenak selama pengecekan',
    category: 'Keigo & Staff',
    contextJa: 'PMSで予約状況や空室を確認している間に添える',
    contextEn: 'Spoken while looking up reservation details or room status in the PMS.',
    contextId: 'Diucapkan saat memeriksa data di komputer PMS',
    contextPlayId: 'Diucapkan sembari memeriksa data reservasi atau status kamar di sistem PMS',
  },
  {
    matchPlain: 'お待たせいたしました',
    wordJa: 'お待[ま]たせいたしました',
    phraseEn: 'Thank you very much for waiting.',
    phrasePlayId: 'Terima kasih banyak telah berkenan menunggu.',
    meaningJa: 'お待たせしたことへのねぎらいと感謝を表す挨拶',
    meaningEn: 'Polite greeting acknowledging a guest who has waited at the desk.',
    meaningId: 'Mohon maaf telah membuat Anda menunggu',
    meaningPlayId: 'Sapaan santun sebagai bentuk penghargaan kepada tamu yang menunggu di konter',
    category: 'Keigo & Staff',
    contextJa: '確認完了後やフロントにお迎えした直後の第一声に使う',
    contextEn: 'Used right after finishing a lookup or greeting a waiting guest.',
    contextId: 'Sapaan awal saat menerima tamu atau setelah memeriksa data',
    contextPlayId: 'Diucapkan segera setelah selesai memeriksa data atau menyambut tamu yang menunggu',
  },
  {
    matchPlain: 'ご提示',
    wordJa: 'ご提示[ていじ]',
    phraseEn: 'May I please see your photo ID?',
    phrasePlayId: 'Bolehkah kami melihat kartu identitas resmi Anda?',
    meaningJa: '書類や身分証明書を見せていただくことを表す丁寧語',
    meaningEn: 'Polite request asking a guest to present official identification.',
    meaningId: 'Menunjukkan / Memperlihatkan (dokumen resmi kepada staf)',
    meaningPlayId: 'Permintaan sopan kepada tamu untuk menunjukkan kartu identitas resmi',
    category: 'Keigo & Staff',
    contextJa: 'チェックイン時にパスポートや免許証の提示をお願いする際',
    contextEn: 'Used when requesting a passport or driver license at check-in.',
    contextId: 'Dipakai saat meminta paspor atau kartu identitas tamu',
    contextPlayId: 'Diucapkan saat meminta paspor atau SIM pada proses check-in',
  },
  {
    matchPlain: '拝見',
    wordJa: '拝見[はいけん]いたします',
    phraseEn: 'Allow me to verify your identification.',
    phrasePlayId: 'Izinkan saya memverifikasi identitas Anda.',
    meaningJa: '「見る」の謙譲語。お客様の書類等を確認する際の敬語',
    meaningEn: 'Humble/polite phrasing when inspecting a guest document or booking.',
    meaningId: 'Saya melihat / memeriksa (Kenjougo / merendahkan diri)',
    meaningIdEn: 'Izinkan saya memeriksa dokumen identitas Anda',
    meaningPlayId: 'Ungkapan hormat saat memeriksa dokumen identitas atau bukti reservasi tamu',
    category: 'Keigo & Staff',
    contextJa: 'パスポート・運転免許証・予約確認書を確認する場面',
    contextEn: 'Used when reviewing a passport, license, or booking slip.',
    contextId: 'Memeriksa paspor, SIM, atau slip reservasi tamu',
    contextPlayId: 'Dipakai saat meninjau paspor, SIM, atau konfirmasi reservasi tamu',
  },
  {
    matchPlain: 'お預かり',
    wordJa: 'お預[あず]かりいたします',
    phraseEn: 'I will gladly hold this for you.',
    phrasePlayId: 'Dengan senang hati akan kami terima dan jaga sementara.',
    meaningJa: '身分証・代金・お荷物などを一時的にお受け取りする謙譲語',
    meaningEn: 'Polite phrasing when temporarily accepting IDs, payment, or luggage.',
    meaningId: 'Saya terima / Saya simpan sementara (untuk dokumen, uang, atau bagasi)',
    meaningPlayId: 'Ungkapan santun saat menerima sementara kartu identitas, pembayaran, atau bagasi',
    category: 'Keigo & Staff',
    contextJa: 'チェックイン前後の手荷物預かりや現金・カードの受領時',
    contextEn: 'Used when taking a passport, cash payment, or holding guest luggage.',
    contextId: 'Menerima paspor, uang pembayaran, atau titipan koper tamu',
    contextPlayId: 'Diucapkan saat menerima paspor, pembayaran tunai, atau penitipan koper tamu',
  },
  {
    matchPlain: 'お渡し',
    wordJa: 'お渡[わた]しいたします',
    phraseEn: 'Here are your room key and receipt.',
    phrasePlayId: 'Ini kartu kunci kamar dan kuitansi pembayaran Anda.',
    meaningJa: 'ルームキー・領収書・お釣りをお客様へ差し上げる謙譲表現',
    meaningEn: 'Courteous expression when handing over keys, receipts, or change.',
    meaningId: 'Saya serahkan kepada Anda (kunci, kembalian, atau struk)',
    meaningPlayId: 'Ungkapan sopan saat menyerahkan kartu kunci, struk, atau uang kembalian',
    category: 'Keigo & Staff',
    contextJa: '確認後の身分証返却やキー・領収書をお渡しする場面',
    contextEn: 'Used when returning documents or handing over room keys and receipts.',
    contextId: 'Menyerahkan barang kepada tamu sebagai lawan dari お預かり',
    contextPlayId: 'Diucapkan saat mengembalikan dokumen dan menyerahkan kartu kunci serta struk',
  },
  {
    matchPlain: 'ございます',
    wordJa: '〜でございます',
    phraseEn: 'Your total comes to / is available here.',
    phrasePlayId: 'Total tagihan Anda sebesar / Kamar tersedia.',
    meaningJa: '「です」の丁寧な表現。バイト敬語「〜になります」を避ける基本形',
    meaningEn: 'Polite hotel phrasing for stating totals, items, or room availability.',
    meaningId: 'Adalah / Tersedia (Keigo baku pengganti です atau になります)',
    meaningIdEn: 'Adalah / Tersedia (ekspresi formal resmi pengganti bahasa kasual)',
    meaningPlayId: 'Penyampaian tarif, barang, atau ketersediaan kamar dengan bahasa hotel resmi',
    category: 'Keigo & Staff',
    contextJa: '料金のご案内やルームキー・領収書のお渡し時に使用',
    contextEn: 'Used instead of casual phrasing when quoting rates or handing items.',
    contextId: 'Menghindari Baito Keigo 〜になります saat menyerahkan kunci atau menyebut tarif',
    contextPlayId: 'Menghindari bahasa kasual saat menyebutkan tarif kamar atau menyerahkan kunci',
  },
  {
    matchPlain: 'お寛ぎくださいませ',
    wordJa: 'お寛[くつろ]ぎくださいませ',
    phraseEn: 'Please enjoy a comfortable stay with us.',
    phrasePlayId: 'Selamat beristirahat dengan nyaman di hotel kami.',
    meaningJa: 'お部屋でゆっくり休んでいただく際のお見送り表現',
    meaningEn: 'Warm hospitality farewell wishing the guest a relaxing stay.',
    meaningId: 'Silakan beristirahat / bersantai dengan nyaman',
    meaningPlayId: 'Ucapan hangat di meja depan yang mendoakan tamu beristirahat nyaman',
    category: 'Keigo & Staff',
    contextJa: 'チェックイン完了後にお部屋へご案内する結びの挨拶',
    contextEn: 'Closing greeting after handing over the room key at check-in.',
    contextId: 'Ucapan penutup saat menyerahkan kunci kamar kepada tamu',
    contextPlayId: 'Ucapan penutup setelah menyerahkan kartu kunci kamar saat check-in',
  },
  {
    matchPlain: '承りました',
    wordJa: '承[うけたまわ]りました',
    phraseEn: 'I have noted your request in our system.',
    phrasePlayId: 'Permintaan Anda telah kami terima dan catat di sistem.',
    meaningJa: 'ご要望や変更内容を受け付けたことを示す謙譲語',
    meaningEn: 'Polite confirmation that a guest request or change is recorded.',
    meaningId: 'Permintaan Anda telah kami terima & catat (Kenjougo resmi)',
    meaningIdEn: 'Permintaan Anda telah kami terima dan catat dengan baik',
    meaningPlayId: 'Konfirmasi resmi bahwa permintaan atau perubahan jadwal tamu telah dicatat',
    category: 'Keigo & Staff',
    contextJa: '延泊・レイトチェックアウト・客室要望の受付時',
    contextEn: 'Used when confirming stay extensions, late check-out, or room requests.',
    contextId: 'Mengonfirmasi perpanjangan check-out, permintaan kamar, atau catatan khusus',
    contextPlayId: 'Diucapkan saat mengonfirmasi perpanjangan inap, late check-out, atau permintaan kamar',
  },
  {
    matchPlain: 'お伺い',
    wordJa: 'お伺[うかが]いいたします',
    phraseEn: 'May I kindly confirm your name and details?',
    phrasePlayId: 'Bolehkah saya mengonfirmasi nama dan detail reservasi Anda?',
    meaningJa: 'お名前やご連絡先などを尋ねる際の謙譲表現',
    meaningEn: 'Polite phrasing when asking for a guest\'s name or contact info.',
    meaningId: 'Saya tanyakan / Saya konfirmasikan kepada Anda (Kenjougo)',
    meaningIdEn: 'Izinkan saya menanyakan / mengonfirmasi data Anda',
    meaningPlayId: 'Pertanyaan santun untuk menanyakan nama lengkap atau kontak tamu',
    category: 'Keigo & Staff',
    contextJa: 'お名前・お電話番号・ご到着予定時刻などの確認時',
    contextEn: 'Used when asking for a guest\'s name, phone number, or arrival time.',
    contextId: 'Menanyakan nama, nomor telepon, atau alamat tamu',
    contextPlayId: 'Diucapkan saat mengonfirmasi nama, nomor telepon, atau perkiraan waktu tiba',
  },
  {
    matchPlain: 'とんでもございません',
    wordJa: 'とんでもございません',
    phraseEn: 'It is truly my pleasure to assist you.',
    phrasePlayId: 'Dengan senang hati dapat membantu Anda.',
    meaningJa: 'お褒めや感謝の言葉に対する謙虚な返答',
    meaningEn: 'Gracious hospitality reply when a guest expresses thanks.',
    meaningId: 'Tidak sama sekali / Sama-sama (balasan rendah hati saat tamu berterima kasih)',
    meaningPlayId: 'Balasan santun dan rendah hati saat tamu menyampaikan terima kasih',
    category: 'Keigo & Staff',
    contextJa: 'お客様から「ありがとう」と感謝された際の応対',
    contextEn: 'Used to respond warmly when a guest thanks you.',
    contextId: 'Merespons ucapan terima kasih tamu dengan sopan',
    contextPlayId: 'Digunakan untuk membalas ucapan terima kasih tamu secara hangat dan profesional',
  },
  {
    matchPlain: 'お気をつけて',
    wordJa: 'お気[き]をつけてお出[で]かけくださいませ',
    phraseEn: 'We wish you safe and pleasant travels ahead.',
    phrasePlayId: 'Semoga perjalanan Anda aman dan menyenangkan.',
    meaningJa: 'ご出発されるお客様へ道中の安全を祈るお見送り表現',
    meaningEn: 'Courteous departure farewell wishing the guest safe travels.',
    meaningId: 'Selamat melanjutkan perjalanan / Hati-hati di jalan',
    meaningPlayId: 'Salam pelepasan resmi yang mendoakan keselamatan perjalanan tamu',
    category: 'Keigo & Staff',
    contextJa: 'チェックアウト時のお見送りフレーズ',
    contextEn: 'Official farewell phrase when a guest checks out.',
    contextId: 'Ucapan pelepasan resmi saat tamu check-out',
    contextPlayId: 'Salam perpisahan resmi staf meja depan saat tamu selesai check-out',
  },

  // Check-in / Check-out Terms
  {
    matchPlain: '予約',
    wordJa: 'ご予約[よやく]',
    phraseEn: 'Reservation / Room Booking',
    phrasePlayId: 'Reservasi / Pemesanan Kamar',
    meaningJa: '客室のご予約および予約記録',
    meaningEn: 'An advance room booking recorded in the hotel system.',
    meaningId: 'Reservasi / Pemesanan kamar',
    meaningPlayId: 'Pemesanan kamar yang tercatat lebih awal di sistem hotel',
    category: 'Check-in / Check-out',
    contextJa: 'チェックイン応対やPMS「予約一覧」タブでの基本用語',
    contextEn: 'Core term used during check-in and in the PMS Reservations tab.',
    contextId: 'Istilah dasar pada dialog check-in dan daftar booking PMS',
    contextPlayId: 'Istilah inti saat dialog check-in dan pengecekan di tab Daftar Reservasi PMS',
  },
  {
    matchPlain: '身分証明書',
    wordJa: '身分証明書[みぶんしょうめいしょ]',
    phraseEn: 'Official Photo Identification',
    phrasePlayId: 'Kartu Identitas Resmi Berfoto',
    meaningJa: '本人確認に用いる公的な写真付き証明書',
    meaningEn: 'Government-issued photo ID such as a passport or driver license.',
    meaningId: 'Kartu identitas resmi (KTP / SIM / Paspor)',
    meaningPlayId: 'Identitas resmi terbitan pemerintah yang memuat foto seperti paspor atau SIM',
    category: 'Check-in / Check-out',
    contextJa: 'フロントでの本人確認・鍵再発行・遺失物返却時に必須',
    contextEn: 'Required document for check-in, key reissues, and lost property.',
    contextId: 'Dokumen wajib saat verifikasi tamu',
    contextPlayId: 'Dokumen wajib untuk check-in, penerbitan ulang kunci, dan pengambilan barang',
  },
  {
    matchPlain: '運転免許証',
    wordJa: '運転免許証[うんてんめんきょしょう]',
    phraseEn: "Driver's License",
    phrasePlayId: 'Surat Izin Mengemudi (SIM)',
    meaningJa: '国内のお客様が本人確認でよく提示する公的身分証',
    meaningEn: 'Official domestic photo identification commonly presented at check-in.',
    meaningId: 'Surat Izin Mengemudi (SIM Jepang)',
    meaningPlayId: 'Identitas resmi berfoto yang umum ditunjukkan tamu domestik saat check-in',
    category: 'Check-in / Check-out',
    contextJa: '国内在住ゲストの本人確認で頻繁に使用',
    contextEn: 'Frequently presented by domestic guests for ID verification.',
    contextId: 'Identitas yang umum digunakan tamu domestik Jepang',
    contextPlayId: 'Sering digunakan tamu domestik untuk verifikasi identitas di meja depan',
  },
  {
    matchPlain: 'ご宿泊',
    wordJa: 'ご宿泊[しゅくはく]',
    phraseEn: 'Hotel Stay / Overnight Lodging',
    phrasePlayId: 'Masa Inap / Bermalam di Hotel',
    meaningJa: 'ホテルにお泊まりになることを表す敬語',
    meaningEn: 'Polite term referring to a guest\'s overnight stay at the hotel.',
    meaningId: 'Menginap di hotel (bentuk hormat)',
    meaningPlayId: 'Istilah sopan yang merujuk pada kunjungan bermalam tamu di hotel',
    category: 'Check-in / Check-out',
    contextJa: 'チェックイン案内やチェックアウト時の感謝表現に使用',
    contextEn: 'Used in check-in guidance and check-out thank-you phrases.',
    contextId: 'Digunakan dalam prosedur menginap dan ucapan terima kasih check-out',
    contextPlayId: 'Dipakai dalam panduan check-in serta ucapan terima kasih saat check-out',
  },
  {
    matchPlain: '滞在',
    wordJa: 'ご滞在[たいざい]',
    phraseEn: 'Length of Stay',
    phrasePlayId: 'Durasi / Masa Menginap',
    meaningJa: 'ホテルに滞在される期間・お時間',
    meaningEn: 'The duration or experience of a guest\'s stay at the hotel.',
    meaningId: 'Masa menginap / Tinggal di hotel',
    meaningPlayId: 'Lama waktu atau pengalaman menginap tamu selama di hotel',
    category: 'Check-in / Check-out',
    contextJa: '「ご滞在をお楽しみくださいませ」などの挨拶で使用',
    contextEn: 'Used in expressions like "Please enjoy your stay with us."',
    contextId: 'Digunakan pada ucapan "ご滞在をお楽しみくださいませ"',
    contextPlayId: 'Dipakai dalam sapaan hangat seperti selamat menikmati masa menginap Anda',
  },
  {
    matchPlain: '精算',
    wordJa: 'ご精算[せいさん]',
    phraseEn: 'Payment Settlement',
    phrasePlayId: 'Pelunasan / Penyelesaian Pembayaran',
    meaningJa: '宿泊料金や追加利用分の会計を済ませること',
    meaningEn: 'Settling room charges, incidental fees, or deposit balances.',
    meaningId: 'Pelunasan / Penyelesaian pembayaran',
    meaningPlayId: 'Menyelesaikan tagihan kamar, biaya insidental, maupun saldo deposit',
    category: 'Check-in / Check-out',
    contextJa: 'チェックイン時の前払いおよびチェックアウト時の会計処理',
    contextEn: 'Used at the cashier desk during check-in or check-out.',
    contextId: 'Proses pembayaran di kasir check-in maupun check-out',
    contextPlayId: 'Dilakukan di tab Kasir saat pembayaran check-in maupun pelunasan check-out',
  },
  {
    matchPlain: '領収書',
    wordJa: '領収書[りょうしゅうしょ]',
    phraseEn: 'Official Receipt',
    phrasePlayId: 'Kuitansi / Struk Pembayaran Resmi',
    meaningJa: '代金受領を証明する公式書類',
    meaningEn: 'Formal proof of payment often needed for corporate expense claims.',
    meaningId: 'Kuitansi / Struk pembayaran resmi',
    meaningPlayId: 'Bukti pembayaran resmi yang sering dibutuhkan untuk klaim biaya perjalanan dinas',
    category: 'Check-in / Check-out',
    contextJa: '法人経費精算のために宛名指定で発行を求められることも多い',
    contextEn: 'Frequently requested with a company payee name by business guests.',
    contextId: 'Dokumen bukti bayar yang sering diminta tamu bisnis untuk klaim kantor',
    contextPlayId: 'Sering diminta tamu bisnis lengkap dengan nama perusahaan penerima',
  },
  {
    matchPlain: '宛名',
    wordJa: 'お宛名[あてな]',
    phraseEn: 'Receipt Payee / Company Name',
    phrasePlayId: 'Nama Penerima / Perusahaan pada Struk',
    meaningJa: '領収書に記載する受取人・会社名',
    meaningEn: 'The company or individual name printed on an official receipt.',
    meaningId: 'Nama penerima / Nama perusahaan pada kuitansi',
    meaningPlayId: 'Nama perusahaan atau individu yang dicetak pada kuitansi resmi hotel',
    category: 'Check-in / Check-out',
    contextJa: '領収書発行前に法人名などを確認する際に使用',
    contextEn: 'Confirmed before issuing a corporate receipt at the cashier.',
    contextId: 'Menanyakan nama PT/perusahaan sebelum mencetak 領収書',
    contextPlayId: 'Dikonfirmasi di kasir sebelum menerbitkan struk atas nama perusahaan',
  },
  {
    matchPlain: '事前決済',
    wordJa: '事前決済[じぜんけっさい]',
    phraseEn: 'Pre-paid Online Booking',
    phrasePlayId: 'Reservasi Sudah Dibayar di Muka',
    meaningJa: '予約サイト等で事前に宿泊代金の支払いが完了している状態',
    meaningEn: 'Room rate already paid online prior to arrival at the hotel.',
    meaningId: 'Pembayaran lunas di muka (Pre-paid via OTA/kartu)',
    meaningPlayId: 'Tarif kamar yang sudah dilunasi secara daring sebelum tamu tiba di hotel',
    category: 'Check-in / Check-out',
    contextJa: '宿泊費が決済済でも、館内利用分やデポジットの確認が必要',
    contextEn: 'Indicates room charges are settled, though incidentals or pre-auth may apply.',
    contextId: 'Status tamu yang sudah membayar lewat situs pemesanan',
    contextPlayId: 'Menandakan tarif kamar lunas, namun biaya tambahan atau pra-otorisasi tetap berlaku',
  },
  {
    matchPlain: '旅館業法',
    wordJa: '旅館業法[りょかんぎょうほう]',
    phraseEn: 'Japanese Hotel Business Act',
    phrasePlayId: 'Regulasi Usaha Penginapan Jepang',
    meaningJa: '訪日外国人宿泊客にパスポート呈示・写し保存を義務付ける日本の法律',
    meaningEn: 'Japanese law requiring passport inspection and copying for non-resident foreign guests.',
    meaningId: 'Undang-Undang Usaha Penginapan Jepang',
    meaningPlayId: 'Hukum Jepang yang mewajibkan pemeriksaan dan salinan paspor tamu asing non-residen',
    category: 'Check-in / Check-out',
    contextJa: '海外からの旅行者にパスポートコピーの理由を説明する際に使用',
    contextEn: 'Cited politely when explaining why a passport copy is mandatory.',
    contextId: 'Aturan hukum yang mewajibkan fotokopi paspor tamu asing tanpa domisili Jepang',
    contextPlayId: 'Dijelaskan dengan sopan saat menerangkan kewajiban salinan paspor tamu mancanegara',
  },
  {
    matchPlain: '延長',
    wordJa: 'ご延長[えんちょう]',
    phraseEn: 'Late Check-Out Extension',
    phrasePlayId: 'Perpanjangan Check-Out (Late Check-Out)',
    meaningJa: '通常のチェックアウト時刻を過ぎて客室を利用する時間延長',
    meaningEn: 'Extending check-out past the standard departure hour for a fee.',
    meaningId: 'Perpanjangan waktu (misalnya Late Check-out)',
    meaningPlayId: 'Memperpanjang waktu check-out melewati jam keberangkatan standar dengan biaya tambahan',
    category: 'Check-in / Check-out',
    contextJa: '1時間あたりの追加料金（1,500円）のご案内時に使用',
    contextEn: 'Used when arranging and billing hourly late check-out requests.',
    contextId: 'Digunakan saat tamu menambah jam check-out melewati pukul 12:00',
    contextPlayId: 'Dipakai saat mengatur dan menghitung biaya tambahan per jam untuk late check-out',
  },
  {
    matchPlain: '延泊',
    wordJa: 'ご延泊[えんぱく]',
    phraseEn: 'Stay Extension (+Additional Nights)',
    phrasePlayId: 'Perpanjangan Masa Menginap (+Malam Tambahan)',
    meaningJa: 'チェックアウト日を延ばして宿泊日数を追加すること',
    meaningEn: 'Adding one or more extra nights to an existing in-house stay.',
    meaningId: 'Perpanjangan masa menginap (+1 malam atau lebih)',
    meaningPlayId: 'Menambah satu atau lebih malam menginap pada reservasi yang sedang berlangsung',
    category: 'Check-in / Check-out',
    contextJa: '同室での＋1泊延長可否の確認・会計処理時に使用',
    contextEn: 'Used when checking same-room availability and billing extra nights.',
    contextId: 'Menambah malam menginap di kamar yang sama jika tersedia',
    contextPlayId: 'Dipakai saat mengecek ketersediaan kamar yang sama dan menagihkan malam tambahan',
  },
  {
    matchPlain: '荷物',
    wordJa: 'お荷物[にもつ]お預[あず]かり',
    phraseEn: 'Complimentary Luggage Storage',
    phrasePlayId: 'Layanan Penitipan Bagasi Gratis',
    meaningJa: 'チェックイン前やチェックアウト後の手荷物をフロントで無料保管するサービス',
    meaningEn: 'Free front-desk baggage storage before check-in or after check-out.',
    meaningId: 'Penitipan bagasi / koper tamu di Front Desk',
    meaningPlayId: 'Penitipan bagasi gratis di meja depan sebelum check-in maupun setelah check-out',
    category: 'Check-in / Check-out',
    contextJa: 'アーリーチェックインで清掃待ちの際や出発前の観光時に案内',
    contextEn: 'Offered when a room is still being cleaned or after check-out.',
    contextId: 'Layanan saat tamu datang lebih awal sebelum kamar siap (Clean)',
    contextPlayId: 'Ditawarkan bila kamar masih dibersihkan saat kedatangan awal atau selepas check-out',
  },
  {
    matchPlain: 'お釣り',
    wordJa: 'お釣[つ]り',
    phraseEn: 'Cash Change',
    phrasePlayId: 'Uang Kembalian Tunai',
    meaningJa: '現金でのお支払い時に代金との差額としてお返しするお金',
    meaningEn: 'Exact cash balance returned to the guest after a cash payment.',
    meaningId: 'Uang kembalian',
    meaningPlayId: 'Selisih uang tunai yang dikembalikan secara tepat kepada tamu setelah pembayaran',
    category: 'Check-in / Check-out',
    contextJa: '現金精算時に正確にお返しし、金額確認をお願いする際に使用',
    contextEn: 'Counted accurately and confirmed with the guest during cash settlement.',
    contextId: 'Pembayaran tunai (現金) di konter kasir',
    contextPlayId: 'Dihitung cermat dan dikonfirmasi bersama tamu saat pelunasan tunai di kasir',
  },

  // Room & PMS Terms
  {
    matchPlain: '本人確認',
    wordJa: '本人確認[ほんにんかくにん]',
    phraseEn: 'ID Verification',
    phrasePlayId: 'Verifikasi Identitas',
    meaningJa: '提示された身分証と予約氏名の照合・記録を行う手順',
    meaningEn: 'Matching a guest\'s photo ID against their reservation record.',
    meaningId: 'Verifikasi identitas tamu',
    meaningPlayId: 'Mencocokkan identitas berfoto milik tamu dengan catatan reservasi di sistem',
    category: 'Room & PMS',
    contextJa: 'PMS第3タブ「本人確認」での照合および不備報告操作',
    contextEn: 'Tab 3 in the PMS terminal for confirming IDs or flagging discrepancies.',
    contextId: 'Tab 3 pada sistem PMS hotel',
    contextPlayId: 'Tab ke-3 di terminal PMS untuk mencocokkan ID atau melaporkan anomali',
    source: 'pms',
  },
  {
    matchPlain: '客室管理',
    wordJa: '客室管理[きゃくしつかんり]',
    phraseEn: 'Room Rack',
    phrasePlayId: 'Rak Kamar',
    meaningJa: '2階〜6階までの各部屋の清掃状況・空室状況を管理する画面',
    meaningEn: 'Live inventory view of floors 2F–6F showing Clean, Dirty, and Occupied rooms.',
    meaningId: 'Manajemen rak kamar lantai 2–6',
    meaningPlayId: 'Tampilan status kamar lantai 2F–6F yang memuat kondisi Bersih, Kotor, dan Terisi',
    category: 'Room & PMS',
    contextJa: 'PMS第2タブ「客室管理」での割当・部屋移動・鍵再発行・故障設定',
    contextEn: 'Tab 2 in the PMS terminal for assigning, moving, or maintaining rooms.',
    contextId: 'Tab 2 pada sistem PMS hotel',
    contextPlayId: 'Tab ke-2 di terminal PMS untuk memilih kamar, pindah kamar, atau menandai perbaikan',
    source: 'pms',
  },
  {
    matchPlain: '予約一覧',
    wordJa: '予約一覧[よやくいちらん]',
    phraseEn: 'Reservations List',
    phrasePlayId: 'Daftar Reservasi',
    meaningJa: '当日の予約データ検索・ウォークイン登録・各種手続きを行う画面',
    meaningEn: 'Booking directory for searching stays, creating walk-ins, and managing requests.',
    meaningId: 'Daftar reservasi & pendaftaran Walk-in',
    meaningPlayId: 'Direktori reservasi untuk mencari tamu, mendaftarkan walk-in, dan mengelola permintaan',
    category: 'Room & PMS',
    contextJa: 'PMS第1タブ「予約一覧」での重複取消・荷物預かり・遺失物確認',
    contextEn: 'Tab 1 in the PMS terminal for reservations, duplicates, and walk-ins.',
    contextId: 'Tab 1 pada sistem PMS hotel',
    contextPlayId: 'Tab ke-1 di terminal PMS untuk daftar reservasi, hapus duplikat, dan walk-in',
    source: 'pms',
  },
  {
    matchPlain: '会計',
    wordJa: '会計[かいけい]・精算[せいさん]',
    phraseEn: 'Cashier & Receipt',
    phrasePlayId: 'Kasir & Struk',
    meaningJa: 'カード・現金精算、返金処理、領収書発行を行う決済画面',
    meaningEn: 'Billing terminal for payments, pre-auths, refunds, and receipts.',
    meaningId: 'Kasir, perhitungan tagihan & cetak struk',
    meaningPlayId: 'Terminal kasir untuk pembayaran, pra-otorisasi, pengembalian deposit, dan kuitansi',
    category: 'Room & PMS',
    contextJa: 'PMS第4タブ「会計・精算」での決済・プリオーソリ・返金処理',
    contextEn: 'Tab 4 in the PMS terminal for cashier settlement and receipts.',
    contextId: 'Tab 4 pada sistem PMS hotel',
    contextPlayId: 'Tab ke-4 di terminal PMS untuk penyelesaian tagihan kasir dan cetak struk',
    source: 'pms',
  },
  {
    matchPlain: '禁煙',
    wordJa: '禁煙[きんえん]',
    phraseEn: 'Non-Smoking Room',
    phrasePlayId: 'Kamar Bebas Asap Rokok',
    meaningJa: '客室内での喫煙が禁止されているお部屋の区分',
    meaningEn: 'Smoke-free guest room preference; must match reservation notes.',
    meaningId: 'Bebas asap rokok (Non-Smoking)',
    meaningPlayId: 'Preferensi kamar bebas asap rokok yang wajib sesuai dengan catatan reservasi',
    category: 'Room & PMS',
    contextJa: '客室アサイン時に必ず確認すべき最も基本的な客室条件',
    contextEn: 'Most common room preference to verify before assigning a room.',
    contextId: 'Preferensi kamar paling umum yang harus dicek di rak kamar',
    contextPlayId: 'Preferensi paling umum yang wajib diperiksa sebelum mengalokasikan kamar',
    source: 'pms',
  },
  {
    matchPlain: '喫煙',
    wordJa: '喫煙[きつえん]',
    phraseEn: 'Smoking Room',
    phrasePlayId: 'Kamar Area Merokok',
    meaningJa: '客室内での喫煙が許可されているお部屋の区分',
    meaningEn: 'Designated guest room where smoking is permitted.',
    meaningId: 'Diperbolehkan merokok (Smoking Room)',
    meaningPlayId: 'Kamar khusus tamu yang mengizinkan aktivitas merokok di dalam kamar',
    category: 'Room & PMS',
    contextJa: '喫煙希望のお客様を無断で禁煙ルームへ変更しないよう注意',
    contextEn: 'Available on designated rooms; never swap without guest consent.',
    contextId: 'Tersedia di kamar tertentu lantai 2–6',
    contextPlayId: 'Tersedia di kamar khusus tertentu dan tidak boleh ditukar tanpa izin tamu',
    source: 'pms',
  },
  {
    matchPlain: '空室',
    wordJa: '空室[くうしつ]',
    phraseEn: 'Vacant & Clean Room',
    phrasePlayId: 'Kamar Kosong & Bersih (Clean)',
    meaningJa: '清掃が完了しておりすぐにご案内できる空室状態',
    meaningEn: 'Inspected empty room ready for immediate guest check-in.',
    meaningId: 'Kamar kosong & bersih siap pakai (Clean)',
    meaningPlayId: 'Kamar kosong yang telah diperiksa bersih dan siap langsung ditempati tamu',
    category: 'Room & PMS',
    contextJa: '新規チェックインや部屋移動でアサイン可能な唯一のステータス',
    contextEn: 'Only room status valid for assigning a new check-in or move.',
    contextId: 'Status kamar yang valid untuk check-in tamu baru',
    contextPlayId: 'Satu-satunya status kamar yang sah untuk check-in baru atau pindah kamar',
    source: 'pms',
  },
  {
    matchPlain: '滞在中',
    wordJa: '滞在中[たいざいちゅう]',
    phraseEn: 'Occupied (In-House)',
    phrasePlayId: 'Sedang Terisi (Occupied)',
    meaningJa: '現在お客様がチェックインしてご利用中の客室状態',
    meaningEn: 'Room status indicating an in-house guest is currently checked in.',
    meaningId: 'Sedang ditempati tamu (Occupied)',
    meaningPlayId: 'Status kamar yang menandakan tamu sedang aktif menginap di hotel',
    category: 'Room & PMS',
    contextJa: '部屋移動・鍵再発行・延泊対象となる在室ステータス',
    contextEn: 'Active room status for in-house guests during their stay.',
    contextId: 'Status kamar yang sedang aktif digunakan tamu',
    contextPlayId: 'Status kamar aktif bagi tamu menginap selama masa tinggal berlangsung',
    source: 'pms',
  },
  {
    matchPlain: '清掃中',
    wordJa: '清掃中[せいそうちゅう]',
    phraseEn: 'Dirty (Housekeeping in Progress)',
    phrasePlayId: 'Kotor (Sedang Dibersihkan)',
    meaningJa: '客室清掃がまだ完了していない状態（アサイン不可）',
    meaningEn: 'Room currently being cleaned by housekeeping and not ready yet.',
    meaningId: 'Sedang dibersihkan Housekeeping (Dirty)',
    meaningPlayId: 'Kamar masih dibersihkan petugas housekeeping dan belum siap ditempati',
    category: 'Room & PMS',
    contextJa: 'アーリーチェックイン時に清掃中であれば手荷物預かりを提案する',
    contextEn: 'Cannot be assigned yet; offer luggage storage on early arrivals.',
    contextId: 'Kamar belum siap ditempati untuk early check-in',
    contextPlayId: 'Belum boleh diberikan kepada tamu; tawarkan penitipan bagasi saat kedatangan awal',
    source: 'pms',
  },
  {
    matchPlain: '故障',
    wordJa: '故障[こしょう]',
    phraseEn: 'Out of Order / Maintenance',
    phrasePlayId: 'Rusak / Perbaikan (Maintenance)',
    meaningJa: '空調故障や臭気点検などのため販売停止にする客室状態',
    meaningEn: 'Room blocked from sale due to repair, A/C fault, or odor check.',
    meaningId: 'Rusak / Dalam perbaikan (Maintenance)',
    meaningPlayId: 'Kamar diblokir sementara dari penjualan karena kerusakan AC, fasilitas, atau bau',
    category: 'Room & PMS',
    contextJa: '設備トラブルで部屋移動した後、元の部屋を必ず故障設定にする',
    contextEn: 'Required status for a defective room after relocating a guest.',
    contextId: 'Status untuk kamar dengan AC rusak atau bau rokok',
    contextPlayId: 'Status wajib untuk kamar bermasalah setelah tamu dipindahkan ke kamar pengganti',
    source: 'pms',
  },
  {
    matchPlain: '高層階',
    wordJa: '高層階[こうそうかい]',
    phraseEn: 'High Floor (5F+)',
    phrasePlayId: 'Lantai Tinggi (5F+)',
    meaningJa: '当館の5階・6階にあたる上層フロアの指定希望',
    meaningEn: 'Upper-floor room request (5F or 6F at Alps Hotel Hakuba).',
    meaningId: 'Lantai tinggi (Lantai 5 ke atas di hotel ini)',
    meaningPlayId: 'Permintaan kamar di lantai atas, yaitu lantai 5F atau 6F di Alps Hotel Hakuba',
    category: 'Room & PMS',
    contextJa: '高層階希望の予約では5F・6Fの空室を優先して選ぶ',
    contextEn: 'Assign a 5F or 6F room in Room Rack when requested.',
    contextId: 'Permintaan posisi kamar tamu di rak PMS',
    contextPlayId: 'Pilih kamar kosong di lantai 5F atau 6F pada Rak Kamar bila diminta',
  },
  {
    matchPlain: '静か',
    wordJa: '静[しず]かなお部屋[へや]',
    phraseEn: 'Quiet Room',
    phrasePlayId: 'Kamar Tenang',
    meaningJa: 'エレベーターや大通りから離れた静かな環境のお部屋',
    meaningEn: 'Room away from elevators and busy hallways for restful sleep.',
    meaningId: 'Kamar yang tenang (jauh dari lift/jalan ramai)',
    meaningPlayId: 'Kamar yang jauh dari lift dan lorong ramai agar tamu beristirahat nyaman',
    category: 'Room & PMS',
    contextJa: '客室管理で「静」タグが付いたお部屋を選んで割り当てる',
    contextEn: 'Select a room marked Quiet in Room Rack when requested.',
    contextId: 'Kamar berlabel 静/Tenang di rak kamar PMS',
    contextPlayId: 'Pilih kamar berlabel Tenang di Rak Kamar PMS saat tercantum pada permintaan',
  },
  {
    matchPlain: '部屋番号',
    wordJa: 'お部屋番号[へやばんごう]',
    phraseEn: 'Room Number (Written Inside Folder)',
    phrasePlayId: 'Nomor Kamar (Ditulis di Sampul Kunci)',
    meaningJa: '防犯上ロビーで口頭読み上げせずキーケース等で示す部屋番号',
    meaningEn: 'Guest room number kept confidential and shown inside the key folder.',
    meaningId: 'Nomor kamar (wajib ditunjuk diam-diam, tidak disebut keras demi privasi)',
    meaningPlayId: 'Nomor kamar tamu yang dijaga kerahasiaannya dan hanya ditunjukkan pada sampul kunci',
    category: 'Room & PMS',
    contextJa: '日本のホテル防犯基準として、鍵を渡す際に声に出して言わない',
    contextEn: 'Never announce a room number aloud in the lobby for guest privacy.',
    contextId: 'Aturan privasi standar hotel Jepang saat menyerahkan kunci',
    contextPlayId: 'Standar privasi hotel untuk tidak menyebut nomor kamar secara lantang di lobi',
  },
  {
    matchPlain: '追加料金',
    wordJa: '追加料金[ついかりょうきん]',
    phraseEn: 'Additional / Incidental Charges',
    phrasePlayId: 'Biaya Tambahan / Insidental',
    meaningJa: 'ご朝食・ミニバー・延長料金など宿泊費以外の精算項目',
    meaningEn: 'Extra charges such as breakfast, minibar, ski rental, or extensions.',
    meaningId: 'Biaya tambahan (sarapan, parkir, atau late check-out)',
    meaningPlayId: 'Tagihan tambahan seperti sarapan, minibar, sewa perlengkapan ski, atau perpanjangan jam',
    category: 'Room & PMS',
    contextJa: '事前決済済のお客様でもチェックアウト前に必ず明細を確認する',
    contextEn: 'Always review in Cashier even if the room rate was pre-paid.',
    contextId: 'Rincian tagihan di tab Kasir PMS',
    contextPlayId: 'Selalu periksa rincian di tab Kasir meski tarif kamar sudah dibayar di muka',
  },
  {
    matchPlain: 'デポジット',
    wordJa: '保証金[ほしょうきん]（デポジット）',
    phraseEn: 'Security Deposit',
    phrasePlayId: 'Uang Jaminan Kamar (Deposit)',
    meaningJa: '滞在中の館内利用に備え一時的にお預かりする前受保証金',
    meaningEn: 'Refundable per-night hold collected at check-in and settled at check-out.',
    meaningId: 'Uang jaminan kamar per malam yang dikembalikan saat check-out',
    meaningPlayId: 'Jaminan per malam yang dititipkan saat check-in dan diselesaikan saat check-out',
    category: 'Check-in / Check-out',
    contextJa: 'アルプスホテル白馬では1泊あたり20,000円（チェックアウト時精算）',
    contextEn: '¥20,000 per night at Alps Hotel Hakuba; refunded if unused.',
    contextId: 'Aturan deposit ¥20,000/malam di ALPS HOTEL HAKUBA',
    contextPlayId: 'Sebesar ¥20,000 per malam di Alps Hotel Hakuba dan dikembalikan penuh bila tidak terpakai',
  },
  {
    matchPlain: '事前承認',
    wordJa: '事前承認[じぜんしょうにん]（プリオーソリ）',
    phraseEn: 'Credit Card Pre-Authorization',
    phrasePlayId: 'Pra-Otorisasi Kartu Kredit',
    meaningJa: '実際の請求ではなくクレジットカードの利用枠を一時確保する処理',
    meaningEn: 'Temporary card hold for incidental guarantees without immediate billing.',
    meaningId: 'Penahanan limit sementara kartu kredit tanpa penarikan langsung',
    meaningPlayId: 'Penahanan limit sementara kartu kredit sebagai jaminan biaya tambahan tanpa penarikan langsung',
    category: 'Check-in / Check-out',
    contextJa: '事前決済済のチェックイン時に20,000円のカード与信確保を行う',
    contextEn: 'Used on pre-paid check-ins when room-charge privileges are enabled.',
    contextId: 'Jaminan room charge tamu Pre-paid saat check-in',
    contextPlayId: 'Digunakan saat check-in tamu pre-paid yang mengaktifkan fasilitas tagihan kamar',
  },
  {
    matchPlain: '全額返金',
    wordJa: '全額[ぜんがく]ご返金[へんきん]',
    phraseEn: 'Full Deposit Refund',
    phrasePlayId: 'Pengembalian Penuh Deposit',
    meaningJa: '追加利用がない場合に保証金を100%お返しすること',
    meaningEn: 'Returning 100% of the security deposit when extras total ¥0.',
    meaningId: 'Pengembalian penuh 100% deposit ketika tidak ada tambahan biaya',
    meaningPlayId: 'Mengembalikan 100% uang jaminan tamu saat total biaya tambahan berjumlah ¥0',
    category: 'Check-in / Check-out',
    contextJa: '追加利用0円のチェックアウト時に会計画面から返金処理を実施',
    contextEn: 'Processed via Refund in Cashier when no incidental charges apply.',
    contextId: 'Proses penyelesaian deposit di tab Kasir saat check-out',
    contextPlayId: 'Diproses melalui menu Pengembalian Deposit di tab Kasir saat tidak ada biaya tambahan',
  },
  {
    matchPlain: 'スキーロッカー',
    wordJa: 'スキーロッカー（1F）',
    phraseEn: '1F Ski Storage Locker',
    phrasePlayId: 'Loker Penyimpanan Ski 1F',
    meaningJa: '1階に設置された宿泊客専用のスキー・ボード保管ロッカー',
    meaningEn: 'First-floor winter gear lockers unlocked with the guest room key card.',
    meaningId: 'Loker penyimpanan ski di lantai 1 yang dibuka dengan kartu kunci kamar',
    meaningPlayId: 'Loker peralatan musim dingin di lantai 1 yang dibuka memakai kartu kunci kamar tamu',
    category: 'Room & PMS',
    contextJa: 'ルームキーで解錠できるため鍵再発行時は連動設定を案内する',
    contextEn: 'Hakuba winter amenity synced to each guest\'s active room key card.',
    contextId: 'Informasi fasilitas musim dingin ALPS HOTEL HAKUBA',
    contextPlayId: 'Fasilitas musim dingin Hakuba yang terhubung langsung dengan kartu kunci aktif tamu',
  },

  // Trouble & Complaint Terms
  {
    matchPlain: '重複',
    wordJa: '重複予約[じゅうふくよやく]',
    phraseEn: 'Duplicate Reservation (Double Booking)',
    phrasePlayId: 'Reservasi Ganda (Double Booking)',
    meaningJa: 'システム連携等により同一人物の予約が2件登録された状態',
    meaningEn: 'Two booking records for one stay caused by a booking system sync.',
    meaningId: 'Reservasi ganda / Double Booking dari situs pemesanan',
    meaningPlayId: 'Dua catatan reservasi untuk satu masa inap akibat sinkronisasi sistem pemesanan',
    category: 'Trouble & Complaint',
    contextJa: 'お客様を責めずに予約一覧から重複分のみを取り消す',
    contextEn: 'Cancel only the duplicate entry without blaming the guest.',
    contextId: 'Anomali sistem yang harus dibatalkan agar tamu tidak ditagih dua kali',
    contextPlayId: 'Batalkan hanya data ganda di Daftar Reservasi tanpa menyalahkan tamu',
  },
  {
    matchPlain: '不一致',
    wordJa: '不一致[ふいっち]',
    phraseEn: 'Name / ID Discrepancy',
    phrasePlayId: 'Ketidakcocokan Nama / Identitas',
    meaningJa: '予約名と身分証表記のスペル相違や期限切れ・未携行などの不整合',
    meaningEn: 'Mismatch between reservation details and ID (typo, expired, or missing).',
    meaningId: 'Ketidakcocokan data (salah eja nama / dokumen kedaluwarsa)',
    meaningPlayId: 'Ketidaksesuaian antara data reservasi dan kartu ID seperti salah ketik, kedaluwarsa, atau tertinggal',
    category: 'Trouble & Complaint',
    contextJa: '本人確認タブで原因を選択して不備報告を記録する',
    contextEn: 'Flagged in the PMS ID Verification tab before finalizing check-in.',
    contextId: 'Dilaporkan pada tab Verifikasi ID di PMS',
    contextPlayId: 'Dilaporkan melalui tab Verifikasi ID PMS sebelum menyelesaikan proses check-in',
  },
  {
    matchPlain: '紛失',
    wordJa: '紛失[ふんしつ]',
    phraseEn: 'Lost Room Key',
    phrasePlayId: 'Kehilangan Kunci Kamar',
    meaningJa: 'ルームキーや私物をなくされた状態',
    meaningEn: 'Misplaced room key card or personal property requiring security checks.',
    meaningId: 'Kehilangan barang atau kunci kamar (ルームキー紛失)',
    meaningIdEn: 'Kehilangan barang atau kartu kunci kamar',
    meaningPlayId: 'Kartu kunci kamar atau barang pribadi tamu yang hilang dan membutuhkan pemeriksaan keamanan',
    category: 'Trouble & Complaint',
    contextJa: '鍵再発行の前には必ず厳格な本人確認（身分証照合）が必要',
    contextEn: 'Requires strict photo ID verification prior to issuing a replacement.',
    contextId: 'Memerlukan verifikasi identitas ketat sebelum menerbitkan kunci ulang',
    contextPlayId: 'Wajib melalui verifikasi identitas berfoto secara ketat sebelum menerbitkan kunci pengganti',
  },
  {
    matchPlain: '再発行',
    wordJa: '再発行[さいはっこう]',
    phraseEn: 'Key Card Reissue',
    phrasePlayId: 'Penerbitan Ulang Kartu Kunci',
    meaningJa: '紛失・磁気不良時に旧カードを無効化し新しい鍵を発行すること',
    meaningEn: 'Deactivating an old key card and encoding a new replacement key.',
    meaningId: 'Penerbitan ulang (kunci kamar atau struk)',
    meaningPlayId: 'Menonaktifkan kartu kunci lama dan mencetak kartu kunci pengganti yang baru',
    category: 'Trouble & Complaint',
    contextJa: '本人確認後に客室管理画面から「キー再発行」を実行する',
    contextEn: 'Clicked in Room Rack after verifying ID for a lost or faulty key.',
    contextId: 'Tombol キー再発行 pada kamar tamu yang kehilangan kunci',
    contextPlayId: 'Dijalankan di tab Rak Kamar setelah verifikasi identitas untuk kunci hilang atau rusak',
    source: 'pms',
  },
  {
    matchPlain: '遺失物',
    wordJa: '遺失物[いしつぶつ]',
    phraseEn: 'Lost & Found Item',
    phrasePlayId: 'Barang Tertinggal (Lost & Found)',
    meaningJa: 'チェックアウト後などに客室・館内で発見されたお忘れ物',
    meaningEn: 'Forgotten guest property found by housekeeping or hotel staff.',
    meaningId: 'Barang tertinggal (Lost & Found)',
    meaningPlayId: 'Barang milik tamu yang ditemukan petugas housekeeping atau staf di area hotel',
    category: 'Trouble & Complaint',
    contextJa: 'お名前と身分証を確認してから特徴・保管品照合を行う',
    contextEn: 'Verify photo ID before confirming found property details or handing over.',
    contextId: 'Prosedur pengecekan ciri barang dan identitas sebelum menyerahkan ke tamu',
    contextPlayId: 'Verifikasi ID berfoto sebelum mengonfirmasi detail temuan dan menyerahkan barang',
  },
  {
    matchPlain: '空調',
    wordJa: '空調[くうちょう]の不具合[ふぐあい]',
    phraseEn: 'Air Conditioning Malfunction',
    phrasePlayId: 'Gangguan Pendingin / Pemanas Kamar',
    meaningJa: '客室のエアコンや冷暖房設備の故障',
    meaningEn: 'Broken or malfunctioning heating/cooling unit in a guest room.',
    meaningId: 'Kerusakan / Gangguan sistem AC kamar',
    meaningPlayId: 'Unit pendingin atau pemanas kamar tamu yang rusak atau tidak berfungsi normal',
    category: 'Trouble & Complaint',
    contextJa: '速やかに謝罪し同等客室へ部屋移動＋元の部屋を故障設定にする',
    contextEn: 'Requires moving the guest to a clean room and marking the old room Maintenance.',
    contextId: 'Memerlukan pemindahan kamar dan tanda Maintenance pada kamar lama',
    contextPlayId: 'Memerlukan pemindahan tamu ke kamar bersih dan menandai kamar lama sebagai Perbaikan',
  },
  {
    matchPlain: 'ご不便',
    wordJa: 'ご不便[ふべん]・ご不快[ふかい]',
    phraseEn: 'Inconvenience & Discomfort',
    phrasePlayId: 'Ketidaknyamanan & Gangguan Layanan',
    meaningJa: '設備トラブル等でお客様に与えてしまったご迷惑や不快感',
    meaningEn: 'Formal phrasing acknowledging trouble or discomfort caused to a guest.',
    meaningId: 'Ketidaknyamanan / Gangguan yang dirasakan tamu',
    meaningPlayId: 'Ungkapan resmi untuk mengakui gangguan atau ketidaknyamanan yang dialami tamu',
    category: 'Trouble & Complaint',
    contextJa: 'クレーム対応時の共感とお詫びの言葉として欠かせない表現',
    contextEn: 'Essential empathetic phrase when apologizing during complaint handling.',
    contextId: 'Digunakan dalam kalimat empati dan permintaan maaf kepada tamu',
    contextPlayId: 'Frasa empati penting saat menyampaikan permohonan maaf selama penanganan keluhan',
  },
  {
    matchPlain: '部屋移動',
    wordJa: 'お部屋[へや]移動[いどう]',
    phraseEn: 'Room Transfer / Relocation',
    phrasePlayId: 'Pemindahan Kamar Tamu',
    meaningJa: '別のお部屋へご滞在室を変更する手続き',
    meaningEn: 'Moving an in-house guest to another comparable clean room.',
    meaningId: 'Pemindahan kamar ke kamar bersih lain',
    meaningPlayId: 'Memindahkan tamu yang sedang menginap ke kamar lain yang bersih dan setara',
    category: 'Trouble & Complaint',
    contextJa: '空調故障・タバコ臭・騒音などのクレーム解決策として実行',
    contextEn: 'PMS action taken when resolving A/C, smoke-odor, or noise complaints.',
    contextId: 'Tindakan PMS saat kamar tamu bermasalah (AC rusak / bau rokok / bising)',
    contextPlayId: 'Tindakan di Rak Kamar PMS untuk mengatasi keluhan AC rusak, bau asap, atau bising',
  },
  {
    matchPlain: '騒音',
    wordJa: '騒音[そうおん]',
    phraseEn: 'Noise Disturbance',
    phrasePlayId: 'Gangguan Kebisingan',
    meaningJa: '廊下やエレベーター付近などから伝わる大きな物音',
    meaningEn: 'Loud hallway or elevator noise disturbing a guest\'s rest.',
    meaningId: 'Kebisingan di sekitar kamar',
    meaningPlayId: 'Suara gaduh dari lorong atau dekat lift yang mengganggu kenyamanan istirahat tamu',
    category: 'Trouble & Complaint',
    contextJa: '禁煙・喫煙の希望条件を守ったまま静かなお部屋へ変更する',
    contextEn: 'Move the guest to a Quiet room while preserving smoking preference.',
    contextId: 'Keluhan tamu yang meminta pindah ke kamar yang tenang (静か)',
    contextPlayId: 'Pindahkan tamu ke kamar Tenang sambil tetap mempertahankan preferensi rokoknya',
  },
];

function inferCategory(scenario: GuestScenario, textPlain: string): KamusCategory {
  if (
    textPlain.includes('申し訳') ||
    textPlain.includes('ご不便') ||
    textPlain.includes('ご不快') ||
    textPlain.includes('重複') ||
    textPlain.includes('紛失') ||
    textPlain.includes('遺失物') ||
    scenario.category === 'complaint' ||
    scenario.category === 'anomaly_checkin'
  ) {
    return 'Trouble & Complaint';
  }
  if (
    scenario.category === 'checkout' ||
    textPlain.includes('チェックイン') ||
    textPlain.includes('領収書') ||
    textPlain.includes('延泊') ||
    textPlain.includes('延長')
  ) {
    return 'Check-in / Check-out';
  }
  if (
    textPlain.includes('部屋') ||
    textPlain.includes('空室') ||
    textPlain.includes('禁煙') ||
    textPlain.includes('荷物')
  ) {
    return 'Room & PMS';
  }
  return 'Keigo & Staff';
}

function extractReadingKana(wordJa: string): string {
  const segments = parseFurigana(wordJa);
  return segments.map((s) => s.ruby ?? s.text).join('');
}

const JAPANESE_SCRIPT_REGEX = /[\u3040-\u30ff\u3400-\u9faf]/;

/**
 * Automatically aggregates hospitality & business vocabulary
 * from all built-in scenario texts, PMS terminology, and any AI-generated shifts.
 */
export function buildKamusEntries(
  encounteredAiScenarios: GuestScenario[] = [],
  language: AppLanguage = 'ja'
): KamusEntry[] {
  const allScenarios = [...ALL_SCENARIO_TEMPLATES, ...encounteredAiScenarios];
  const entriesByKey = new Map<string, KamusEntry>();

  const addEntry = (entry: Omit<KamusEntry, 'id'>) => {
    const normalizedKey =
      language === 'id'
        ? (entry.phrasePlayId ?? '').trim().toLowerCase()
        : language === 'en'
          ? (entry.phraseEn ?? '').trim().toLowerCase()
          : stripFurigana(entry.wordJa).trim();
    if (!normalizedKey) return;
    if ((language === 'en' || language === 'id') && JAPANESE_SCRIPT_REGEX.test(normalizedKey)) {
      return;
    }
    if (entriesByKey.has(normalizedKey)) return;
    entriesByKey.set(normalizedKey, {
      ...entry,
      id: `kamus-${entriesByKey.size + 1}`,
    });
  };

  // Build corpus string of all built-in + AI scenario texts so lexicon words
  // found in dialogues and choices are verified and surfaced in the dictionary
  const scenarioCorpus = allScenarios
    .map((scn) => {
      const parts: string[] = [scn.titleJa];
      for (const step of scn.steps) {
        parts.push(step.guestLineJa);
        for (const ch of step.choices ?? []) {
          parts.push(ch.textJa);
          if (ch.guestReplyJa) parts.push(ch.guestReplyJa);
          if (ch.recommendedJa) parts.push(ch.recommendedJa);
        }
      }
      for (const kp of scn.keyPhrases) {
        parts.push(kp.phraseJa);
      }
      return stripFurigana(parts.join('\n'));
    })
    .join('\n');

  for (const rule of HOSPITALITY_LEXICON_RULES) {
    if (rule.source === 'pms' || scenarioCorpus.includes(rule.matchPlain)) {
      addEntry({
        wordJa: rule.wordJa,
        phraseEn: rule.phraseEn,
        phrasePlayId: rule.phrasePlayId,
        readingKana: extractReadingKana(rule.wordJa),
        meaningJa: rule.meaningJa,
        meaningEn: rule.meaningEn,
        meaningId:
          language === 'id'
            ? rule.meaningPlayId
            : language === 'en'
              ? rule.meaningIdEn ?? cleanEmbeddedJapaneseTerms(rule.meaningId, 'en')
              : rule.meaningId,
        meaningPlayId: rule.meaningPlayId,
        category: rule.category,
        contextJa: rule.contextJa,
        contextEn: rule.contextEn,
        contextId:
          language === 'id' ? rule.contextPlayId : rule.contextId,
        contextPlayId: rule.contextPlayId,
        source: rule.source ?? 'scenario',
      });
    }
  }

  // Also include every keyPhrase extracted directly from built-in and AI Dynamic scenarios
  ALL_SCENARIO_TEMPLATES.forEach((scn) => {
    for (const kp of scn.keyPhrases) {
      const plain = stripFurigana(kp.phraseJa);
      const scenarioTitleJa = stripFurigana(scn.titleJa);
      const contextJa = kp.contextJa || `${scenarioTitleJa}の応対表現`;
      const cleanContextEn = cleanEmbeddedJapaneseTerms(
        kp.contextEn ?? kp.contextId,
        'en'
      );
      const scenarioTitleEn =
        scn.titleEn ?? cleanEmbeddedJapaneseTerms(scn.titleId, 'en');
      const scenarioTitlePlayId =
        scn.titlePlayId ?? cleanEmbeddedJapaneseTerms(scn.titleId, 'id');
      const cleanPhrasePlayId = cleanEmbeddedJapaneseTerms(
        kp.phrasePlayId ?? kp.phraseId,
        'id'
      );
      const cleanContextPlayId = cleanEmbeddedJapaneseTerms(
        kp.contextPlayId ?? kp.contextId,
        'id'
      );
      addEntry({
        wordJa: kp.phraseJa,
        phraseEn: kp.phraseEn,
        phrasePlayId: cleanPhrasePlayId,
        readingKana: extractReadingKana(kp.phraseJa),
        meaningJa: contextJa,
        meaningEn: cleanContextEn,
        meaningId:
          language === 'id'
            ? cleanPhrasePlayId
            : language === 'en'
              ? cleanEmbeddedJapaneseTerms(kp.phraseId, 'en')
              : kp.phraseId,
        meaningPlayId: cleanContextPlayId,
        category: inferCategory(scn, plain),
        contextJa: `${scenarioTitleJa} · ${contextJa}`,
        contextEn: `${scenarioTitleEn} · ${cleanContextEn}`,
        contextId:
          language === 'id'
            ? `${scenarioTitlePlayId} · ${cleanContextPlayId}`
            : `${scn.titleId} · ${kp.contextId}`,
        contextPlayId: `${scenarioTitlePlayId} · ${cleanContextPlayId}`,
        source: 'scenario',
      });
    }
  });

  encounteredAiScenarios.forEach((scn) => {
    for (const kp of scn.keyPhrases) {
      const plain = stripFurigana(kp.phraseJa);
      const scenarioTitleJa = stripFurigana(scn.titleJa);
      const contextJa = kp.contextJa || `${scenarioTitleJa}の応対表現`;
      const cleanContextEn = cleanEmbeddedJapaneseTerms(
        kp.contextEn ?? kp.contextId,
        'en'
      );
      const cleanPhrasePlayId = cleanEmbeddedJapaneseTerms(
        kp.phrasePlayId ?? kp.phraseId,
        'id'
      );
      const cleanContextPlayId = cleanEmbeddedJapaneseTerms(
        kp.contextPlayId ?? kp.contextId,
        'id'
      );
      addEntry({
        wordJa: kp.phraseJa,
        phraseEn: kp.phraseEn,
        phrasePlayId: cleanPhrasePlayId,
        readingKana: extractReadingKana(kp.phraseJa),
        meaningJa: contextJa,
        meaningEn: cleanContextEn,
        meaningId:
          language === 'id'
            ? cleanPhrasePlayId
            : language === 'en'
              ? cleanEmbeddedJapaneseTerms(kp.phraseId, 'en')
              : kp.phraseId,
        meaningPlayId: cleanContextPlayId,
        category: inferCategory(scn, plain),
        contextJa: `AIダイナミックシフト · ${contextJa}`,
        contextEn: `AI Dynamic Shift · ${cleanContextEn}`,
        contextId:
          language === 'id'
            ? `Shift AI · ${cleanContextPlayId}`
            : `AI Shift · ${kp.contextId}`,
        contextPlayId: `Shift AI · ${cleanContextPlayId}`,
        source: 'ai',
      });
    }
  });

  return Array.from(entriesByKey.values());
}

export function filterKamusEntries(
  entries: KamusEntry[],
  searchQuery: string,
  category: 'Semua' | KamusCategory,
  language: AppLanguage = 'ja'
): KamusEntry[] {
  const q = searchQuery.trim().toLowerCase();
  return entries.filter((item) => {
    if (category !== 'Semua' && item.category !== category) {
      return false;
    }
    if (!q) return true;
    if (language === 'id') {
      return (
        (item.phrasePlayId ?? '').toLowerCase().includes(q) ||
        (item.meaningPlayId ?? '').toLowerCase().includes(q) ||
        (item.contextPlayId ?? '').toLowerCase().includes(q) ||
        item.meaningId.toLowerCase().includes(q) ||
        item.contextId.toLowerCase().includes(q)
      );
    }
    if (language === 'en') {
      return (
        (item.phraseEn ?? '').toLowerCase().includes(q) ||
        (item.meaningEn ?? '').toLowerCase().includes(q) ||
        (item.contextEn ?? '').toLowerCase().includes(q) ||
        item.meaningId.toLowerCase().includes(q) ||
        item.contextId.toLowerCase().includes(q)
      );
    }
    const plainJa = stripFurigana(item.wordJa).toLowerCase();
    return (
      plainJa.includes(q) ||
      item.readingKana.toLowerCase().includes(q) ||
      (item.meaningJa ?? '').toLowerCase().includes(q) ||
      (item.contextJa ?? '').toLowerCase().includes(q) ||
      item.meaningId.toLowerCase().includes(q) ||
      item.contextId.toLowerCase().includes(q)
    );
  });
}
