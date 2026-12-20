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
  meaningJa: string;
  meaningEn: string;
  meaningId: string;
  meaningIdEn?: string;
  category: KamusCategory;
  contextJa: string;
  contextEn: string;
  contextId: string;
  source?: 'scenario' | 'pms';
}

const HOSPITALITY_LEXICON_RULES: LexiconRule[] = [
  // Keigo & Staff Expressions
  {
    matchPlain: '恐れ入りますが',
    wordJa: '恐[おそ]れ入[い]りますが',
    phraseEn: 'Excuse me, may I kindly ask...',
    meaningJa: '依頼や確認の前に添える丁寧なクッション言葉',
    meaningEn: 'Polite cushion phrase used before making a request to a guest.',
    meaningId: 'Mohon maaf / Permisi (kata penyangga sopan sebelum meminta sesuatu kepada tamu)',
    category: 'Keigo & Staff',
    contextJa: '身分証のご提示や署名、お待ちいただく際の前置きに使用',
    contextEn: 'Used before asking for ID, a signature, or asking a guest to wait.',
    contextId: 'Cushion word wajib sebelum meminta ID, tanda tangan, atau menunggu',
  },
  {
    matchPlain: '申し訳ございません',
    wordJa: '申[もう]し訳[わけ]ございません',
    phraseEn: 'We sincerely apologize for the inconvenience.',
    meaningJa: 'ホテルのフロントで用いる正式なお詫びの敬語',
    meaningEn: 'Formal hotel apology for an error, delay, or guest inconvenience.',
    meaningId: 'Mohon maaf sebesar-besarnya (bentuk hormat resmi hotel)',
    category: 'Keigo & Staff',
    contextJa: '設備不良や手違い、クレーム対応時の謝罪に使用',
    contextEn: 'Used when apologizing for a mistake, facility issue, or complaint.',
    contextId: 'Permintaan maaf resmi saat terjadi kesalahan atau keluhan tamu',
  },
  {
    matchPlain: 'かしこまりました',
    wordJa: 'かしこまりました',
    phraseEn: 'Certainly, I will take care of that right away.',
    meaningJa: 'お客様のご要望を謹んで承知したことを表す最上級の承諾表現',
    meaningEn: 'Formal hospitality confirmation meaning "Certainly" or "Understood."',
    meaningId: 'Baik, dimengerti / Siap dilaksanakan (lebih formal dari 分かりました)',
    meaningIdEn: 'Baik, dimengerti / Siap dilaksanakan (respons hormat resepsionis)',
    category: 'Keigo & Staff',
    contextJa: '「分かりました」ではなくホテル標準の承諾として使う',
    contextEn: 'Standard polite response when accepting a guest request.',
    contextId: 'Menyetujui permintaan tamu dengan bahasa perhotelan baku',
  },
  {
    matchPlain: '少々お待ちくださいませ',
    wordJa: '少々[しょうしょう]お待[ま]ちくださいませ',
    phraseEn: 'Please allow me just a brief moment.',
    meaningJa: '確認や手続きのために短時間お待ちいただく際の敬語',
    meaningEn: 'Courteous way to ask a guest to wait briefly during checks.',
    meaningId: 'Mohon tunggu sebentar (sangat sopan)',
    category: 'Keigo & Staff',
    contextJa: 'PMSで予約状況や空室を確認している間に添える',
    contextEn: 'Spoken while looking up reservation details or room status in the PMS.',
    contextId: 'Diucapkan saat memeriksa data di komputer PMS',
  },
  {
    matchPlain: 'お待たせいたしました',
    wordJa: 'お待[ま]たせいたしました',
    phraseEn: 'Thank you very much for waiting.',
    meaningJa: 'お待たせしたことへのねぎらいと感謝を表す挨拶',
    meaningEn: 'Polite greeting acknowledging a guest who has waited at the desk.',
    meaningId: 'Mohon maaf telah membuat Anda menunggu',
    category: 'Keigo & Staff',
    contextJa: '確認完了後やフロントにお迎えした直後の第一声に使う',
    contextEn: 'Used right after finishing a lookup or greeting a waiting guest.',
    contextId: 'Sapaan awal saat menerima tamu atau setelah memeriksa data',
  },
  {
    matchPlain: 'ご提示',
    wordJa: 'ご提示[ていじ]',
    phraseEn: 'May I please see your photo ID?',
    meaningJa: '書類や身分証明書を見せていただくことを表す丁寧語',
    meaningEn: 'Polite request asking a guest to present official identification.',
    meaningId: 'Menunjukkan / Memperlihatkan (dokumen resmi kepada staf)',
    category: 'Keigo & Staff',
    contextJa: 'チェックイン時にパスポートや免許証の提示をお願いする際',
    contextEn: 'Used when requesting a passport or driver license at check-in.',
    contextId: 'Dipakai saat meminta paspor atau kartu identitas tamu',
  },
  {
    matchPlain: '拝見',
    wordJa: '拝見[はいけん]いたします',
    phraseEn: 'Allow me to verify your identification.',
    meaningJa: '「見る」の謙譲語。お客様の書類等を確認する際の敬語',
    meaningEn: 'Humble/polite phrasing when inspecting a guest document or booking.',
    meaningId: 'Saya melihat / memeriksa (Kenjougo / merendahkan diri)',
    meaningIdEn: 'Izinkan saya memeriksa dokumen identitas Anda',
    category: 'Keigo & Staff',
    contextJa: 'パスポート・運転免許証・予約確認書を確認する場面',
    contextEn: 'Used when reviewing a passport, license, or booking slip.',
    contextId: 'Memeriksa paspor, SIM, atau slip reservasi tamu',
  },
  {
    matchPlain: 'お預かり',
    wordJa: 'お預[あず]かりいたします',
    phraseEn: 'I will gladly hold this for you.',
    meaningJa: '身分証・代金・お荷物などを一時的にお受け取りする謙譲語',
    meaningEn: 'Polite phrasing when temporarily accepting IDs, payment, or luggage.',
    meaningId: 'Saya terima / Saya simpan sementara (untuk dokumen, uang, atau bagasi)',
    category: 'Keigo & Staff',
    contextJa: 'チェックイン前後の手荷物預かりや現金・カードの受領時',
    contextEn: 'Used when taking a passport, cash payment, or holding guest luggage.',
    contextId: 'Menerima paspor, uang pembayaran, atau titipan koper tamu',
  },
  {
    matchPlain: 'お渡し',
    wordJa: 'お渡[わた]しいたします',
    phraseEn: 'Here are your room key and receipt.',
    meaningJa: 'ルームキー・領収書・お釣りをお客様へ差し上げる謙譲表現',
    meaningEn: 'Courteous expression when handing over keys, receipts, or change.',
    meaningId: 'Saya serahkan kepada Anda (kunci, kembalian, atau struk)',
    category: 'Keigo & Staff',
    contextJa: '確認後の身分証返却やキー・領収書をお渡しする場面',
    contextEn: 'Used when returning documents or handing over room keys and receipts.',
    contextId: 'Menyerahkan barang kepada tamu sebagai lawan dari お預かり',
  },
  {
    matchPlain: 'ございます',
    wordJa: '〜でございます',
    phraseEn: 'Your total comes to / is available here.',
    meaningJa: '「です」の丁寧な表現。バイト敬語「〜になります」を避ける基本形',
    meaningEn: 'Polite hotel phrasing for stating totals, items, or room availability.',
    meaningId: 'Adalah / Tersedia (Keigo baku pengganti です atau になります)',
    meaningIdEn: 'Adalah / Tersedia (ekspresi formal resmi pengganti bahasa kasual)',
    category: 'Keigo & Staff',
    contextJa: '料金のご案内やルームキー・領収書のお渡し時に使用',
    contextEn: 'Used instead of casual phrasing when quoting rates or handing items.',
    contextId: 'Menghindari Baito Keigo 〜になります saat menyerahkan kunci atau menyebut tarif',
  },
  {
    matchPlain: 'お寛ぎくださいませ',
    wordJa: 'お寛[くつろ]ぎくださいませ',
    phraseEn: 'Please enjoy a comfortable stay with us.',
    meaningJa: 'お部屋でゆっくり休んでいただく際のお見送り表現',
    meaningEn: 'Warm hospitality farewell wishing the guest a relaxing stay.',
    meaningId: 'Silakan beristirahat / bersantai dengan nyaman',
    category: 'Keigo & Staff',
    contextJa: 'チェックイン完了後にお部屋へご案内する結びの挨拶',
    contextEn: 'Closing greeting after handing over the room key at check-in.',
    contextId: 'Ucapan penutup saat menyerahkan kunci kamar kepada tamu',
  },
  {
    matchPlain: '承りました',
    wordJa: '承[うけたまわ]りました',
    phraseEn: 'I have noted your request in our system.',
    meaningJa: 'ご要望や変更内容を受け付けたことを示す謙譲語',
    meaningEn: 'Polite confirmation that a guest request or change is recorded.',
    meaningId: 'Permintaan Anda telah kami terima & catat (Kenjougo resmi)',
    meaningIdEn: 'Permintaan Anda telah kami terima dan catat dengan baik',
    category: 'Keigo & Staff',
    contextJa: '延泊・レイトチェックアウト・客室要望の受付時',
    contextEn: 'Used when confirming stay extensions, late check-out, or room requests.',
    contextId: 'Mengonfirmasi perpanjangan check-out, permintaan kamar, atau catatan khusus',
  },
  {
    matchPlain: 'お伺い',
    wordJa: 'お伺[うかが]いいたします',
    phraseEn: 'May I kindly confirm your name and details?',
    meaningJa: 'お名前やご連絡先などを尋ねる際の謙譲表現',
    meaningEn: 'Polite phrasing when asking for a guest\'s name or contact info.',
    meaningId: 'Saya tanyakan / Saya konfirmasikan kepada Anda (Kenjougo)',
    meaningIdEn: 'Izinkan saya menanyakan / mengonfirmasi data Anda',
    category: 'Keigo & Staff',
    contextJa: 'お名前・お電話番号・ご到着予定時刻などの確認時',
    contextEn: 'Used when asking for a guest\'s name, phone number, or arrival time.',
    contextId: 'Menanyakan nama, nomor telepon, atau alamat tamu',
  },
  {
    matchPlain: 'とんでもございません',
    wordJa: 'とんでもございません',
    phraseEn: 'It is truly my pleasure to assist you.',
    meaningJa: 'お褒めや感謝の言葉に対する謙虚な返答',
    meaningEn: 'Gracious hospitality reply when a guest expresses thanks.',
    meaningId: 'Tidak sama sekali / Sama-sama (balasan rendah hati saat tamu berterima kasih)',
    category: 'Keigo & Staff',
    contextJa: 'お客様から「ありがとう」と感謝された際の応対',
    contextEn: 'Used to respond warmly when a guest thanks you.',
    contextId: 'Merespons ucapan terima kasih tamu dengan sopan',
  },
  {
    matchPlain: 'お気をつけて',
    wordJa: 'お気[き]をつけてお出[で]かけくださいませ',
    phraseEn: 'We wish you safe and pleasant travels ahead.',
    meaningJa: 'ご出発されるお客様へ道中の安全を祈るお見送り表現',
    meaningEn: 'Courteous departure farewell wishing the guest safe travels.',
    meaningId: 'Selamat melanjutkan perjalanan / Hati-hati di jalan',
    category: 'Keigo & Staff',
    contextJa: 'チェックアウト時のお見送りフレーズ',
    contextEn: 'Official farewell phrase when a guest checks out.',
    contextId: 'Ucapan pelepasan resmi saat tamu check-out',
  },

  // Check-in / Check-out Terms
  {
    matchPlain: '予約',
    wordJa: 'ご予約[よやく]',
    phraseEn: 'Reservation / Room Booking',
    meaningJa: '客室のご予約および予約記録',
    meaningEn: 'An advance room booking recorded in the hotel system.',
    meaningId: 'Reservasi / Pemesanan kamar',
    category: 'Check-in / Check-out',
    contextJa: 'チェックイン応対やPMS「予約一覧」タブでの基本用語',
    contextEn: 'Core term used during check-in and in the PMS Reservations tab.',
    contextId: 'Istilah dasar pada dialog check-in dan daftar booking PMS',
  },
  {
    matchPlain: '身分証明書',
    wordJa: '身分証明書[みぶんしょうめいしょ]',
    phraseEn: 'Official Photo Identification',
    meaningJa: '本人確認に用いる公的な写真付き証明書',
    meaningEn: 'Government-issued photo ID such as a passport or driver license.',
    meaningId: 'Kartu identitas resmi (KTP / SIM / Paspor)',
    category: 'Check-in / Check-out',
    contextJa: 'フロントでの本人確認・鍵再発行・遺失物返却時に必須',
    contextEn: 'Required document for check-in, key reissues, and lost property.',
    contextId: 'Dokumen wajib saat verifikasi tamu',
  },
  {
    matchPlain: '運転免許証',
    wordJa: '運転免許証[うんてんめんきょしょう]',
    phraseEn: "Driver's License",
    meaningJa: '国内のお客様が本人確認でよく提示する公的身分証',
    meaningEn: 'Official domestic photo identification commonly presented at check-in.',
    meaningId: 'Surat Izin Mengemudi (SIM Jepang)',
    category: 'Check-in / Check-out',
    contextJa: '国内在住ゲストの本人確認で頻繁に使用',
    contextEn: 'Frequently presented by domestic guests for ID verification.',
    contextId: 'Identitas yang umum digunakan tamu domestik Jepang',
  },
  {
    matchPlain: 'ご宿泊',
    wordJa: 'ご宿泊[しゅくはく]',
    phraseEn: 'Hotel Stay / Overnight Lodging',
    meaningJa: 'ホテルにお泊まりになることを表す敬語',
    meaningEn: 'Polite term referring to a guest\'s overnight stay at the hotel.',
    meaningId: 'Menginap di hotel (bentuk hormat)',
    category: 'Check-in / Check-out',
    contextJa: 'チェックイン案内やチェックアウト時の感謝表現に使用',
    contextEn: 'Used in check-in guidance and check-out thank-you phrases.',
    contextId: 'Digunakan dalam prosedur menginap dan ucapan terima kasih check-out',
  },
  {
    matchPlain: '滞在',
    wordJa: 'ご滞在[たいざい]',
    phraseEn: 'Length of Stay',
    meaningJa: 'ホテルに滞在される期間・お時間',
    meaningEn: 'The duration or experience of a guest\'s stay at the hotel.',
    meaningId: 'Masa menginap / Tinggal di hotel',
    category: 'Check-in / Check-out',
    contextJa: '「ご滞在をお楽しみくださいませ」などの挨拶で使用',
    contextEn: 'Used in expressions like "Please enjoy your stay with us."',
    contextId: 'Digunakan pada ucapan "ご滞在をお楽しみくださいませ"',
  },
  {
    matchPlain: '精算',
    wordJa: 'ご精算[せいさん]',
    phraseEn: 'Payment Settlement',
    meaningJa: '宿泊料金や追加利用分の会計を済ませること',
    meaningEn: 'Settling room charges, incidental fees, or deposit balances.',
    meaningId: 'Pelunasan / Penyelesaian pembayaran',
    category: 'Check-in / Check-out',
    contextJa: 'チェックイン時の前払いおよびチェックアウト時の会計処理',
    contextEn: 'Used at the cashier desk during check-in or check-out.',
    contextId: 'Proses pembayaran di kasir check-in maupun check-out',
  },
  {
    matchPlain: '領収書',
    wordJa: '領収書[りょうしゅうしょ]',
    phraseEn: 'Official Receipt',
    meaningJa: '代金受領を証明する公式書類',
    meaningEn: 'Formal proof of payment often needed for corporate expense claims.',
    meaningId: 'Kuitansi / Struk pembayaran resmi',
    category: 'Check-in / Check-out',
    contextJa: '法人経費精算のために宛名指定で発行を求められることも多い',
    contextEn: 'Frequently requested with a company payee name by business guests.',
    contextId: 'Dokumen bukti bayar yang sering diminta tamu bisnis untuk klaim kantor',
  },
  {
    matchPlain: '宛名',
    wordJa: 'お宛名[あてな]',
    phraseEn: 'Receipt Payee / Company Name',
    meaningJa: '領収書に記載する受取人・会社名',
    meaningEn: 'The company or individual name printed on an official receipt.',
    meaningId: 'Nama penerima / Nama perusahaan pada kuitansi',
    category: 'Check-in / Check-out',
    contextJa: '領収書発行前に法人名などを確認する際に使用',
    contextEn: 'Confirmed before issuing a corporate receipt at the cashier.',
    contextId: 'Menanyakan nama PT/perusahaan sebelum mencetak 領収書',
  },
  {
    matchPlain: '事前決済',
    wordJa: '事前決済[じぜんけっさい]',
    phraseEn: 'Pre-paid Online Booking',
    meaningJa: '予約サイト等で事前に宿泊代金の支払いが完了している状態',
    meaningEn: 'Room rate already paid online prior to arrival at the hotel.',
    meaningId: 'Pembayaran lunas di muka (Pre-paid via OTA/kartu)',
    category: 'Check-in / Check-out',
    contextJa: '宿泊費が決済済でも、館内利用分やデポジットの確認が必要',
    contextEn: 'Indicates room charges are settled, though incidentals or pre-auth may apply.',
    contextId: 'Status tamu yang sudah membayar lewat situs pemesanan',
  },
  {
    matchPlain: '旅館業法',
    wordJa: '旅館業法[りょかんぎょうほう]',
    phraseEn: 'Japanese Hotel Business Act',
    meaningJa: '訪日外国人宿泊客にパスポート呈示・写し保存を義務付ける日本の法律',
    meaningEn: 'Japanese law requiring passport inspection and copying for non-resident foreign guests.',
    meaningId: 'Undang-Undang Usaha Penginapan Jepang',
    category: 'Check-in / Check-out',
    contextJa: '海外からの旅行者にパスポートコピーの理由を説明する際に使用',
    contextEn: 'Cited politely when explaining why a passport copy is mandatory.',
    contextId: 'Aturan hukum yang mewajibkan fotokopi paspor tamu asing tanpa domisili Jepang',
  },
  {
    matchPlain: '延長',
    wordJa: 'ご延長[えんちょう]',
    phraseEn: 'Late Check-Out Extension',
    meaningJa: '通常のチェックアウト時刻を過ぎて客室を利用する時間延長',
    meaningEn: 'Extending check-out past the standard departure hour for a fee.',
    meaningId: 'Perpanjangan waktu (misalnya Late Check-out)',
    category: 'Check-in / Check-out',
    contextJa: '1時間あたりの追加料金（1,500円）のご案内時に使用',
    contextEn: 'Used when arranging and billing hourly late check-out requests.',
    contextId: 'Digunakan saat tamu menambah jam check-out melewati pukul 12:00',
  },
  {
    matchPlain: '延泊',
    wordJa: 'ご延泊[えんぱく]',
    phraseEn: 'Stay Extension (+Additional Nights)',
    meaningJa: 'チェックアウト日を延ばして宿泊日数を追加すること',
    meaningEn: 'Adding one or more extra nights to an existing in-house stay.',
    meaningId: 'Perpanjangan masa menginap (+1 malam atau lebih)',
    category: 'Check-in / Check-out',
    contextJa: '同室での＋1泊延長可否の確認・会計処理時に使用',
    contextEn: 'Used when checking same-room availability and billing extra nights.',
    contextId: 'Menambah malam menginap di kamar yang sama jika tersedia',
  },
  {
    matchPlain: '荷物',
    wordJa: 'お荷物[にもつ]お預[あず]かり',
    phraseEn: 'Complimentary Luggage Storage',
    meaningJa: 'チェックイン前やチェックアウト後の手荷物をフロントで無料保管するサービス',
    meaningEn: 'Free front-desk baggage storage before check-in or after check-out.',
    meaningId: 'Penitipan bagasi / koper tamu di Front Desk',
    category: 'Check-in / Check-out',
    contextJa: 'アーリーチェックインで清掃待ちの際や出発前の観光時に案内',
    contextEn: 'Offered when a room is still being cleaned or after check-out.',
    contextId: 'Layanan saat tamu datang lebih awal sebelum kamar siap (Clean)',
  },
  {
    matchPlain: 'お釣り',
    wordJa: 'お釣[つ]り',
    phraseEn: 'Cash Change',
    meaningJa: '現金でのお支払い時に代金との差額としてお返しするお金',
    meaningEn: 'Exact cash balance returned to the guest after a cash payment.',
    meaningId: 'Uang kembalian',
    category: 'Check-in / Check-out',
    contextJa: '現金精算時に正確にお返しし、金額確認をお願いする際に使用',
    contextEn: 'Counted accurately and confirmed with the guest during cash settlement.',
    contextId: 'Pembayaran tunai (現金) di konter kasir',
  },

  // Room & PMS Terms
  {
    matchPlain: '本人確認',
    wordJa: '本人確認[ほんにんかくにん]',
    phraseEn: 'ID Verification',
    meaningJa: '提示された身分証と予約氏名の照合・記録を行う手順',
    meaningEn: 'Matching a guest\'s photo ID against their reservation record.',
    meaningId: 'Verifikasi identitas tamu',
    category: 'Room & PMS',
    contextJa: 'PMS第3タブ「本人確認」での照合および不備報告操作',
    contextEn: 'Tab 3 in the PMS terminal for confirming IDs or flagging discrepancies.',
    contextId: 'Tab 3 pada sistem PMS hotel',
    source: 'pms',
  },
  {
    matchPlain: '客室管理',
    wordJa: '客室管理[きゃくしつかんり]',
    phraseEn: 'Room Rack',
    meaningJa: '2階〜6階までの各部屋の清掃状況・空室状況を管理する画面',
    meaningEn: 'Live inventory view of floors 2F–6F showing Clean, Dirty, and Occupied rooms.',
    meaningId: 'Manajemen rak kamar lantai 2–6',
    category: 'Room & PMS',
    contextJa: 'PMS第2タブ「客室管理」での割当・部屋移動・鍵再発行・故障設定',
    contextEn: 'Tab 2 in the PMS terminal for assigning, moving, or maintaining rooms.',
    contextId: 'Tab 2 pada sistem PMS hotel',
    source: 'pms',
  },
  {
    matchPlain: '予約一覧',
    wordJa: '予約一覧[よやくいちらん]',
    phraseEn: 'Reservations List',
    meaningJa: '当日の予約データ検索・ウォークイン登録・各種手続きを行う画面',
    meaningEn: 'Booking directory for searching stays, creating walk-ins, and managing requests.',
    meaningId: 'Daftar reservasi & pendaftaran Walk-in',
    category: 'Room & PMS',
    contextJa: 'PMS第1タブ「予約一覧」での重複取消・荷物預かり・遺失物確認',
    contextEn: 'Tab 1 in the PMS terminal for reservations, duplicates, and walk-ins.',
    contextId: 'Tab 1 pada sistem PMS hotel',
    source: 'pms',
  },
  {
    matchPlain: '会計',
    wordJa: '会計[かいけい]・精算[せいさん]',
    phraseEn: 'Cashier & Receipt',
    meaningJa: 'カード・現金精算、返金処理、領収書発行を行う決済画面',
    meaningEn: 'Billing terminal for payments, pre-auths, refunds, and receipts.',
    meaningId: 'Kasir, perhitungan tagihan & cetak struk',
    category: 'Room & PMS',
    contextJa: 'PMS第4タブ「会計・精算」での決済・プリオーソリ・返金処理',
    contextEn: 'Tab 4 in the PMS terminal for cashier settlement and receipts.',
    contextId: 'Tab 4 pada sistem PMS hotel',
    source: 'pms',
  },
  {
    matchPlain: '禁煙',
    wordJa: '禁煙[きんえん]',
    phraseEn: 'Non-Smoking Room',
    meaningJa: '客室内での喫煙が禁止されているお部屋の区分',
    meaningEn: 'Smoke-free guest room preference; must match reservation notes.',
    meaningId: 'Bebas asap rokok (Non-Smoking)',
    category: 'Room & PMS',
    contextJa: '客室アサイン時に必ず確認すべき最も基本的な客室条件',
    contextEn: 'Most common room preference to verify before assigning a room.',
    contextId: 'Preferensi kamar paling umum yang harus dicek di rak kamar',
    source: 'pms',
  },
  {
    matchPlain: '喫煙',
    wordJa: '喫煙[きつえん]',
    phraseEn: 'Smoking Room',
    meaningJa: '客室内での喫煙が許可されているお部屋の区分',
    meaningEn: 'Designated guest room where smoking is permitted.',
    meaningId: 'Diperbolehkan merokok (Smoking Room)',
    category: 'Room & PMS',
    contextJa: '喫煙希望のお客様を無断で禁煙ルームへ変更しないよう注意',
    contextEn: 'Available on designated rooms; never swap without guest consent.',
    contextId: 'Tersedia di kamar tertentu lantai 2–6',
    source: 'pms',
  },
  {
    matchPlain: '空室',
    wordJa: '空室[くうしつ]',
    phraseEn: 'Vacant & Clean Room',
    meaningJa: '清掃が完了しておりすぐにご案内できる空室状態',
    meaningEn: 'Inspected empty room ready for immediate guest check-in.',
    meaningId: 'Kamar kosong & bersih siap pakai (Clean)',
    category: 'Room & PMS',
    contextJa: '新規チェックインや部屋移動でアサイン可能な唯一のステータス',
    contextEn: 'Only room status valid for assigning a new check-in or move.',
    contextId: 'Status kamar yang valid untuk check-in tamu baru',
    source: 'pms',
  },
  {
    matchPlain: '滞在中',
    wordJa: '滞在中[たいざいちゅう]',
    phraseEn: 'Occupied (In-House)',
    meaningJa: '現在お客様がチェックインしてご利用中の客室状態',
    meaningEn: 'Room status indicating an in-house guest is currently checked in.',
    meaningId: 'Sedang ditempati tamu (Occupied)',
    category: 'Room & PMS',
    contextJa: '部屋移動・鍵再発行・延泊対象となる在室ステータス',
    contextEn: 'Active room status for in-house guests during their stay.',
    contextId: 'Status kamar yang sedang aktif digunakan tamu',
    source: 'pms',
  },
  {
    matchPlain: '清掃中',
    wordJa: '清掃中[せいそうちゅう]',
    phraseEn: 'Dirty (Housekeeping in Progress)',
    meaningJa: '客室清掃がまだ完了していない状態（アサイン不可）',
    meaningEn: 'Room currently being cleaned by housekeeping and not ready yet.',
    meaningId: 'Sedang dibersihkan Housekeeping (Dirty)',
    category: 'Room & PMS',
    contextJa: 'アーリーチェックイン時に清掃中であれば手荷物預かりを提案する',
    contextEn: 'Cannot be assigned yet; offer luggage storage on early arrivals.',
    contextId: 'Kamar belum siap ditempati untuk early check-in',
    source: 'pms',
  },
  {
    matchPlain: '故障',
    wordJa: '故障[こしょう]',
    phraseEn: 'Out of Order / Maintenance',
    meaningJa: '空調故障や臭気点検などのため販売停止にする客室状態',
    meaningEn: 'Room blocked from sale due to repair, A/C fault, or odor check.',
    meaningId: 'Rusak / Dalam perbaikan (Maintenance)',
    category: 'Room & PMS',
    contextJa: '設備トラブルで部屋移動した後、元の部屋を必ず故障設定にする',
    contextEn: 'Required status for a defective room after relocating a guest.',
    contextId: 'Status untuk kamar dengan AC rusak atau bau rokok',
    source: 'pms',
  },
  {
    matchPlain: '高層階',
    wordJa: '高層階[こうそうかい]',
    phraseEn: 'High Floor (5F+)',
    meaningJa: '当館の5階・6階にあたる上層フロアの指定希望',
    meaningEn: 'Upper-floor room request (5F or 6F at Alps Hotel Hakuba).',
    meaningId: 'Lantai tinggi (Lantai 5 ke atas di hotel ini)',
    category: 'Room & PMS',
    contextJa: '高層階希望の予約では5F・6Fの空室を優先して選ぶ',
    contextEn: 'Assign a 5F or 6F room in Room Rack when requested.',
    contextId: 'Permintaan posisi kamar tamu di rak PMS',
  },
  {
    matchPlain: '静か',
    wordJa: '静[しず]かなお部屋[へや]',
    phraseEn: 'Quiet Room',
    meaningJa: 'エレベーターや大通りから離れた静かな環境のお部屋',
    meaningEn: 'Room away from elevators and busy hallways for restful sleep.',
    meaningId: 'Kamar yang tenang (jauh dari lift/jalan ramai)',
    category: 'Room & PMS',
    contextJa: '客室管理で「静」タグが付いたお部屋を選んで割り当てる',
    contextEn: 'Select a room marked Quiet in Room Rack when requested.',
    contextId: 'Kamar berlabel 静/Tenang di rak kamar PMS',
  },
  {
    matchPlain: '部屋番号',
    wordJa: 'お部屋番号[へやばんごう]',
    phraseEn: 'Room Number (Written Inside Folder)',
    meaningJa: '防犯上ロビーで口頭読み上げせずキーケース等で示す部屋番号',
    meaningEn: 'Guest room number kept confidential and shown inside the key folder.',
    meaningId: 'Nomor kamar (wajib ditunjuk diam-diam, tidak disebut keras demi privasi)',
    category: 'Room & PMS',
    contextJa: '日本のホテル防犯基準として、鍵を渡す際に声に出して言わない',
    contextEn: 'Never announce a room number aloud in the lobby for guest privacy.',
    contextId: 'Aturan privasi standar hotel Jepang saat menyerahkan kunci',
  },
  {
    matchPlain: '追加料金',
    wordJa: '追加料金[ついかりょうきん]',
    phraseEn: 'Additional / Incidental Charges',
    meaningJa: 'ご朝食・ミニバー・延長料金など宿泊費以外の精算項目',
    meaningEn: 'Extra charges such as breakfast, minibar, ski rental, or extensions.',
    meaningId: 'Biaya tambahan (sarapan, parkir, atau late check-out)',
    category: 'Room & PMS',
    contextJa: '事前決済済のお客様でもチェックアウト前に必ず明細を確認する',
    contextEn: 'Always review in Cashier even if the room rate was pre-paid.',
    contextId: 'Rincian tagihan di tab Kasir PMS',
  },
  {
    matchPlain: 'デポジット',
    wordJa: '保証金[ほしょうきん]（デポジット）',
    phraseEn: 'Security Deposit',
    meaningJa: '滞在中の館内利用に備え一時的にお預かりする前受保証金',
    meaningEn: 'Refundable per-night hold collected at check-in and settled at check-out.',
    meaningId: 'Uang jaminan kamar per malam yang dikembalikan saat check-out',
    category: 'Check-in / Check-out',
    contextJa: 'アルプスホテル白馬では1泊あたり20,000円（チェックアウト時精算）',
    contextEn: '¥20,000 per night at Alps Hotel Hakuba; refunded if unused.',
    contextId: 'Aturan deposit ¥20,000/malam di ALPS HOTEL HAKUBA',
  },
  {
    matchPlain: '事前承認',
    wordJa: '事前承認[じぜんしょうにん]（プリオーソリ）',
    phraseEn: 'Credit Card Pre-Authorization',
    meaningJa: '実際の請求ではなくクレジットカードの利用枠を一時確保する処理',
    meaningEn: 'Temporary card hold for incidental guarantees without immediate billing.',
    meaningId: 'Penahanan limit sementara kartu kredit tanpa penarikan langsung',
    category: 'Check-in / Check-out',
    contextJa: '事前決済済のチェックイン時に20,000円のカード与信確保を行う',
    contextEn: 'Used on pre-paid check-ins when room-charge privileges are enabled.',
    contextId: 'Jaminan room charge tamu Pre-paid saat check-in',
  },
  {
    matchPlain: '全額返金',
    wordJa: '全額[ぜんがく]ご返金[へんきん]',
    phraseEn: 'Full Deposit Refund',
    meaningJa: '追加利用がない場合に保証金を100%お返しすること',
    meaningEn: 'Returning 100% of the security deposit when extras total ¥0.',
    meaningId: 'Pengembalian penuh 100% deposit ketika tidak ada tambahan biaya',
    category: 'Check-in / Check-out',
    contextJa: '追加利用0円のチェックアウト時に会計画面から返金処理を実施',
    contextEn: 'Processed via Refund in Cashier when no incidental charges apply.',
    contextId: 'Proses penyelesaian deposit di tab Kasir saat check-out',
  },
  {
    matchPlain: 'スキーロッカー',
    wordJa: 'スキーロッカー（1F）',
    phraseEn: '1F Ski Storage Locker',
    meaningJa: '1階に設置された宿泊客専用のスキー・ボード保管ロッカー',
    meaningEn: 'First-floor winter gear lockers unlocked with the guest room key card.',
    meaningId: 'Loker penyimpanan ski di lantai 1 yang dibuka dengan kartu kunci kamar',
    category: 'Room & PMS',
    contextJa: 'ルームキーで解錠できるため鍵再発行時は連動設定を案内する',
    contextEn: 'Hakuba winter amenity synced to each guest\'s active room key card.',
    contextId: 'Informasi fasilitas musim dingin ALPS HOTEL HAKUBA',
  },

  // Trouble & Complaint Terms
  {
    matchPlain: '重複',
    wordJa: '重複予約[じゅうふくよやく]',
    phraseEn: 'Duplicate Reservation (Double Booking)',
    meaningJa: 'システム連携等により同一人物の予約が2件登録された状態',
    meaningEn: 'Two booking records for one stay caused by a booking system sync.',
    meaningId: 'Reservasi ganda / Double Booking dari situs pemesanan',
    category: 'Trouble & Complaint',
    contextJa: 'お客様を責めずに予約一覧から重複分のみを取り消す',
    contextEn: 'Cancel only the duplicate entry without blaming the guest.',
    contextId: 'Anomali sistem yang harus dibatalkan agar tamu tidak ditagih dua kali',
  },
  {
    matchPlain: '不一致',
    wordJa: '不一致[ふいっち]',
    phraseEn: 'Name / ID Discrepancy',
    meaningJa: '予約名と身分証表記のスペル相違や期限切れ・未携行などの不整合',
    meaningEn: 'Mismatch between reservation details and ID (typo, expired, or missing).',
    meaningId: 'Ketidakcocokan data (salah eja nama / dokumen kedaluwarsa)',
    category: 'Trouble & Complaint',
    contextJa: '本人確認タブで原因を選択して不備報告を記録する',
    contextEn: 'Flagged in the PMS ID Verification tab before finalizing check-in.',
    contextId: 'Dilaporkan pada tab Verifikasi ID di PMS',
  },
  {
    matchPlain: '紛失',
    wordJa: '紛失[ふんしつ]',
    phraseEn: 'Lost Room Key',
    meaningJa: 'ルームキーや私物をなくされた状態',
    meaningEn: 'Misplaced room key card or personal property requiring security checks.',
    meaningId: 'Kehilangan barang atau kunci kamar (ルームキー紛失)',
    meaningIdEn: 'Kehilangan barang atau kartu kunci kamar',
    category: 'Trouble & Complaint',
    contextJa: '鍵再発行の前には必ず厳格な本人確認（身分証照合）が必要',
    contextEn: 'Requires strict photo ID verification prior to issuing a replacement.',
    contextId: 'Memerlukan verifikasi identitas ketat sebelum menerbitkan kunci ulang',
  },
  {
    matchPlain: '再発行',
    wordJa: '再発行[さいはっこう]',
    phraseEn: 'Key Card Reissue',
    meaningJa: '紛失・磁気不良時に旧カードを無効化し新しい鍵を発行すること',
    meaningEn: 'Deactivating an old key card and encoding a new replacement key.',
    meaningId: 'Penerbitan ulang (kunci kamar atau struk)',
    category: 'Trouble & Complaint',
    contextJa: '本人確認後に客室管理画面から「キー再発行」を実行する',
    contextEn: 'Clicked in Room Rack after verifying ID for a lost or faulty key.',
    contextId: 'Tombol キー再発行 pada kamar tamu yang kehilangan kunci',
    source: 'pms',
  },
  {
    matchPlain: '遺失物',
    wordJa: '遺失物[いしつぶつ]',
    phraseEn: 'Lost & Found Item',
    meaningJa: 'チェックアウト後などに客室・館内で発見されたお忘れ物',
    meaningEn: 'Forgotten guest property found by housekeeping or hotel staff.',
    meaningId: 'Barang tertinggal (Lost & Found)',
    category: 'Trouble & Complaint',
    contextJa: 'お名前と身分証を確認してから特徴・保管品照合を行う',
    contextEn: 'Verify photo ID before confirming found property details or handing over.',
    contextId: 'Prosedur pengecekan ciri barang dan identitas sebelum menyerahkan ke tamu',
  },
  {
    matchPlain: '空調',
    wordJa: '空調[くうちょう]の不具合[ふぐあい]',
    phraseEn: 'Air Conditioning Malfunction',
    meaningJa: '客室のエアコンや冷暖房設備の故障',
    meaningEn: 'Broken or malfunctioning heating/cooling unit in a guest room.',
    meaningId: 'Kerusakan / Gangguan sistem AC kamar',
    category: 'Trouble & Complaint',
    contextJa: '速やかに謝罪し同等客室へ部屋移動＋元の部屋を故障設定にする',
    contextEn: 'Requires moving the guest to a clean room and marking the old room Maintenance.',
    contextId: 'Memerlukan pemindahan kamar dan tanda Maintenance pada kamar lama',
  },
  {
    matchPlain: 'ご不便',
    wordJa: 'ご不便[ふべん]・ご不快[ふかい]',
    phraseEn: 'Inconvenience & Discomfort',
    meaningJa: '設備トラブル等でお客様に与えてしまったご迷惑や不快感',
    meaningEn: 'Formal phrasing acknowledging trouble or discomfort caused to a guest.',
    meaningId: 'Ketidaknyamanan / Gangguan yang dirasakan tamu',
    category: 'Trouble & Complaint',
    contextJa: 'クレーム対応時の共感とお詫びの言葉として欠かせない表現',
    contextEn: 'Essential empathetic phrase when apologizing during complaint handling.',
    contextId: 'Digunakan dalam kalimat empati dan permintaan maaf kepada tamu',
  },
  {
    matchPlain: '部屋移動',
    wordJa: 'お部屋[へや]移動[いどう]',
    phraseEn: 'Room Transfer / Relocation',
    meaningJa: '別のお部屋へご滞在室を変更する手続き',
    meaningEn: 'Moving an in-house guest to another comparable clean room.',
    meaningId: 'Pemindahan kamar ke kamar bersih lain',
    category: 'Trouble & Complaint',
    contextJa: '空調故障・タバコ臭・騒音などのクレーム解決策として実行',
    contextEn: 'PMS action taken when resolving A/C, smoke-odor, or noise complaints.',
    contextId: 'Tindakan PMS saat kamar tamu bermasalah (AC rusak / bau rokok / bising)',
  },
  {
    matchPlain: '騒音',
    wordJa: '騒音[そうおん]',
    phraseEn: 'Noise Disturbance',
    meaningJa: '廊下やエレベーター付近などから伝わる大きな物音',
    meaningEn: 'Loud hallway or elevator noise disturbing a guest\'s rest.',
    meaningId: 'Kebisingan di sekitar kamar',
    category: 'Trouble & Complaint',
    contextJa: '禁煙・喫煙の希望条件を守ったまま静かなお部屋へ変更する',
    contextEn: 'Move the guest to a Quiet room while preserving smoking preference.',
    contextId: 'Keluhan tamu yang meminta pindah ke kamar yang tenang (静か)',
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
      language === 'en'
        ? (entry.phraseEn ?? '').trim().toLowerCase()
        : stripFurigana(entry.wordJa).trim();
    if (!normalizedKey) return;
    if (language === 'en' && JAPANESE_SCRIPT_REGEX.test(normalizedKey)) return;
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
        readingKana: extractReadingKana(rule.wordJa),
        meaningJa: rule.meaningJa,
        meaningEn: rule.meaningEn,
        meaningId:
          language === 'en'
            ? rule.meaningIdEn ?? cleanEmbeddedJapaneseTerms(rule.meaningId, 'en')
            : rule.meaningId,
        category: rule.category,
        contextJa: rule.contextJa,
        contextEn: rule.contextEn,
        contextId: rule.contextId,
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
      addEntry({
        wordJa: kp.phraseJa,
        phraseEn: kp.phraseEn,
        readingKana: extractReadingKana(kp.phraseJa),
        meaningJa: contextJa,
        meaningEn: cleanContextEn,
        meaningId:
          language === 'en'
            ? cleanEmbeddedJapaneseTerms(kp.phraseId, 'en')
            : kp.phraseId,
        category: inferCategory(scn, plain),
        contextJa: `${scenarioTitleJa} · ${contextJa}`,
        contextEn: `${scenarioTitleEn} · ${cleanContextEn}`,
        contextId: `${scn.titleId} · ${kp.contextId}`,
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
      addEntry({
        wordJa: kp.phraseJa,
        phraseEn: kp.phraseEn,
        readingKana: extractReadingKana(kp.phraseJa),
        meaningJa: contextJa,
        meaningEn: cleanContextEn,
        meaningId:
          language === 'en'
            ? cleanEmbeddedJapaneseTerms(kp.phraseId, 'en')
            : kp.phraseId,
        category: inferCategory(scn, plain),
        contextJa: `AIダイナミックシフト · ${contextJa}`,
        contextEn: `AI Dynamic Shift · ${cleanContextEn}`,
        contextId: `AI Shift · ${kp.contextId}`,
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
