import {
  GuestAppearance,
  GuestArchetype,
  GuestGender,
  GuestPortraitSheet,
  PresentedDocument,
} from '../types/game';
import { shuffleChoices } from '../game/rules';

export interface GuestProfile {
  id: string; // e.g. "jp-01" .. "jp-24", "intl-01" .. "intl-10"
  gender: GuestGender;
  guestName: string; // e.g. "佐藤 健太 (Sato Kenta)"
  guestNameRuby: string; // e.g. "佐藤[さとう] 健太[けんた]"
  surnameJa: string; // e.g. "佐藤[さとう]" (must have furigana directly on kanji, or plain katakana)
  surnamePlain: string; // e.g. "Sato" or "Carter"
  romajiFull: string; // e.g. "SATO KENTA"
  typoFull: string; // e.g. "SATOU KENTA" or "CATER EMILY"
  archetype: GuestArchetype;
  nationality: string;
  docType: PresentedDocument['docType'];
  companyName?: string;
  /** Optional 2x2 expression sprite sheet metadata for gradual custom portrait batches */
  portraitSheet?: GuestPortraitSheet;
}

const SUIT_PALETTES = [
  { outfit: '#1e3a5f', shade: '#152945', accent: '#991b1b' }, // Navy + Crimson tie
  { outfit: '#334155', shade: '#1e293b', accent: '#0284c7' }, // Slate + Blue tie
  { outfit: '#3f3f46', shade: '#27272a', accent: '#d97706' }, // Charcoal + Amber tie
  { outfit: '#44403c', shade: '#292524', accent: '#059669' }, // Warm Taupe + Emerald
  { outfit: '#3b2f2f', shade: '#261d1d', accent: '#e11d48' }, // Espresso + Rose
  { outfit: '#0f766e', shade: '#115e59', accent: '#f59e0b' }, // Teal Jacket + Gold
  { outfit: '#312e81', shade: '#1e1b4b', accent: '#f43f5e' }, // Indigo + Coral
  { outfit: '#4d7c0f', shade: '#365314', accent: '#ca8a04' }, // Olive + Mustard
];

export function generateRandomAppearance(
  archetype: GuestArchetype,
  rng: () => number = Math.random,
  portraitSheet?: GuestPortraitSheet
): GuestAppearance {
  const suit = SUIT_PALETTES[Math.floor(rng() * SUIT_PALETTES.length)];
  const hairPool =
    archetype === 'elderly_traveler'
      ? ['#cbd5e1', '#94a3b8', '#475569']
      : archetype === 'foreign_tourist'
        ? ['#b45309', '#78350f', '#271e1b', '#ca8a04', '#3f2e21']
        : ['#1e2430', '#271e1b', '#3f2e21'];
  const hairColor = hairPool[Math.floor(rng() * hairPool.length)];
  const glasses =
    archetype === 'elderly_traveler' ? rng() > 0.25 : rng() > 0.52;
  const hat = archetype === 'elderly_traveler' ? rng() > 0.35 : false;

  return {
    hairColor,
    outfitColor: suit.outfit,
    outfitShade: suit.shade,
    accentColor: suit.accent,
    glasses,
    hat,
    ...(portraitSheet ? { portraitSheet } : {}),
  };
}

/**
 * 24 Japanese Guest Profiles:
 * Balanced mix of 11 salaryman and 13 business_woman (all 24 with custom 2x2 expression sheets).
 */
export const JAPANESE_GUEST_POOL: GuestProfile[] = [
  {
    id: 'jp-01',
    gender: 'male',
    guestName: '虎杖 悠仁 (Itadori Yuji)',
    guestNameRuby: '虎杖[いたどり] 悠仁[ゆうじ]',
    surnameJa: '虎杖[いたどり]',
    surnamePlain: 'Itadori',
    romajiFull: 'ITADORI YUJI',
    typoFull: 'ITADORII YUJI',
    archetype: 'salaryman',
    nationality: 'Japan',
    docType: 'DriverLicense',
    companyName: '東京都立技術サービス',
    portraitSheet: {
      sheetUrl: '/assets/aistudio/Itadori_Yuji_8e8f267f.png',
      layout: '2x2',
      quadrants: ['neutral', 'happy', 'confused', 'angry'],
    },
  },
  {
    id: 'jp-02',
    gender: 'female',
    guestName: '出口 夏希 (Deguchi Natsuki)',
    guestNameRuby: '出口[でぐち] 夏希[なつき]',
    surnameJa: '出口[でぐち]',
    surnamePlain: 'Deguchi',
    romajiFull: 'DEGUCHI NATSUKI',
    typoFull: 'DEGUTI NATSUKI',
    archetype: 'business_woman',
    nationality: 'Japan',
    docType: 'DriverLicense',
    companyName: '日本テクノ株式会社',
    portraitSheet: {
      sheetUrl: '/assets/aistudio/Deguchi_Natsuki_3d9831da.png',
      layout: '2x2',
      quadrants: ['neutral', 'happy', 'confused', 'angry'],
    },
  },
  {
    id: 'jp-03',
    gender: 'male',
    guestName: '鬼塚 英吉 (Onizuka Eikichi)',
    guestNameRuby: '鬼塚[おにずか] 英吉[えいきち]',
    surnameJa: '鬼塚[おにずか]',
    surnamePlain: 'Onizuka',
    romajiFull: 'ONIZUKA EIKICHI',
    typoFull: 'ONIDUKA EIKICHI',
    archetype: 'salaryman',
    nationality: 'Japan',
    docType: 'DriverLicense',
    companyName: '湘南コーポレーション',
    portraitSheet: {
      sheetUrl: '/assets/aistudio/Onizuka_Eikichi_27ec529c.png',
      layout: '2x2',
      quadrants: ['neutral', 'happy', 'confused', 'angry'],
    },
  },
  {
    id: 'jp-04',
    gender: 'female',
    guestName: '浜辺 美波 (Hamabe Minami)',
    guestNameRuby: '浜辺[はまべ] 美波[みなみ]',
    surnameJa: '浜辺[はまべ]',
    surnamePlain: 'Hamabe',
    romajiFull: 'HAMABE MINAMI',
    typoFull: 'HAMABEE MINAMI',
    archetype: 'business_woman',
    nationality: 'Japan',
    docType: 'DriverLicense',
    companyName: '株式会社ミナトデザイン',
    portraitSheet: {
      sheetUrl: '/assets/aistudio/Hamabe_Minami_fac13f3c.png',
      layout: '2x2',
      quadrants: ['neutral', 'happy', 'confused', 'angry'],
    },
  },
  {
    id: 'jp-05',
    gender: 'male',
    guestName: '坂本 太郎 (Sakamoto Taro)',
    guestNameRuby: '坂本[さかもと] 太郎[たろう]',
    surnameJa: '坂本[さかもと]',
    surnamePlain: 'Sakamoto',
    romajiFull: 'SAKAMOTO TARO',
    typoFull: 'SAKAMOTOO TARO',
    archetype: 'salaryman',
    nationality: 'Japan',
    docType: 'DriverLicense',
    companyName: '坂本商店',
    portraitSheet: {
      sheetUrl: '/assets/aistudio/Sakamoto_Taro_a3876ccf.png',
      layout: '2x2',
      quadrants: ['neutral', 'happy', 'confused', 'angry'],
    },
  },
  {
    id: 'jp-06',
    gender: 'female',
    guestName: '榎並 杏紗 (Enami Asa)',
    guestNameRuby: '榎並[えなみ] 杏紗[あさ]',
    surnameJa: '榎並[えなみ]',
    surnamePlain: 'Enami',
    romajiFull: 'ENAMI ASA',
    typoFull: 'ENAMII ASA',
    archetype: 'business_woman',
    nationality: 'Japan',
    docType: 'DriverLicense',
    companyName: '株式会社あさひ企画',
    portraitSheet: {
      sheetUrl: '/assets/aistudio/Enami_Asa_606c5ae1.png',
      layout: '2x2',
      quadrants: ['neutral', 'happy', 'confused', 'angry'],
    },
  },
  {
    id: 'jp-07',
    gender: 'male',
    guestName: '太宰 治 (Dazai Osamu)',
    guestNameRuby: '太宰[だざい] 治[おさむ]',
    surnameJa: '太宰[だざい]',
    surnamePlain: 'Dazai',
    romajiFull: 'DAZAI OSAMU',
    typoFull: 'DAZAY OSAMU',
    archetype: 'salaryman',
    nationality: 'Japan',
    docType: 'DriverLicense',
    companyName: '武装企画事務所',
    portraitSheet: {
      sheetUrl: '/assets/aistudio/Dazai_Osamu_50a02fd9.png',
      layout: '2x2',
      quadrants: ['neutral', 'happy', 'confused', 'angry'],
    },
  },
  {
    id: 'jp-08',
    gender: 'female',
    guestName: '中村 一葉 (Nakamura Kazuha)',
    guestNameRuby: '中村[なかむら] 一葉[かずは]',
    surnameJa: '中村[なかむら]',
    surnamePlain: 'Nakamura',
    romajiFull: 'NAKAMURA KAZUHA',
    typoFull: 'NAKAMRA KAZUHA',
    archetype: 'business_woman',
    nationality: 'Japan',
    docType: 'DriverLicense',
    companyName: '株式会社クレスト',
    portraitSheet: {
      sheetUrl: '/assets/aistudio/Nakamura_Kazuha_1309ccfa.png',
      layout: '2x2',
      quadrants: ['neutral', 'happy', 'confused', 'angry'],
    },
  },
  {
    id: 'jp-09',
    gender: 'female',
    guestName: '平井 桃 (Hirai Momo)',
    guestNameRuby: '平井[ひらい] 桃[もも]',
    surnameJa: '平井[ひらい]',
    surnamePlain: 'Hirai',
    romajiFull: 'HIRAI MOMO',
    typoFull: 'HIRAY MOMO',
    archetype: 'business_woman',
    nationality: 'Japan',
    docType: 'DriverLicense',
    companyName: '株式会社ハクバツーリズム',
    portraitSheet: {
      sheetUrl: '/assets/aistudio/Hirai_Momo_dedcbf59.png',
      layout: '2x2',
      quadrants: ['neutral', 'happy', 'confused', 'angry'],
    },
  },
  {
    id: 'jp-10',
    gender: 'male',
    guestName: '七海 建人 (Nanami Kento)',
    guestNameRuby: '七海[ななみ] 建人[けんと]',
    surnameJa: '七海[ななみ]',
    surnamePlain: 'Nanami',
    romajiFull: 'NANAMI KENTO',
    typoFull: 'NANAMII KENTO',
    archetype: 'salaryman',
    nationality: 'Japan',
    docType: 'DriverLicense',
    companyName: '株式会社サンライズ',
    portraitSheet: {
      sheetUrl: '/assets/aistudio/Nanami_Kento_000724ff.png',
      layout: '2x2',
      quadrants: ['neutral', 'happy', 'confused', 'angry'],
    },
  },
  {
    id: 'jp-11',
    gender: 'female',
    guestName: '田中 安奈 (Tanaka Anna)',
    guestNameRuby: '田中[たなか] 安奈[あんな]',
    surnameJa: '田中[たなか]',
    surnamePlain: 'Tanaka',
    romajiFull: 'TANAKA ANNA',
    typoFull: 'TANAKAA ANNA',
    archetype: 'business_woman',
    nationality: 'Japan',
    docType: 'DriverLicense',
    companyName: '株式会社アルプス企画',
    portraitSheet: {
      sheetUrl: '/assets/aistudio/Tanaka_Anna_358a2a24.png',
      layout: '2x2',
      quadrants: ['neutral', 'happy', 'confused', 'angry'],
    },
  },
  {
    id: 'jp-12',
    gender: 'male',
    guestName: '五条 悟 (Gojo Satoru)',
    guestNameRuby: '五条[ごじょう] 悟[さとる]',
    surnameJa: '五条[ごじょう]',
    surnamePlain: 'Gojo',
    romajiFull: 'GOJO SATORU',
    typoFull: 'GOJOU SATORU',
    archetype: 'salaryman',
    nationality: 'Japan',
    docType: 'DriverLicense',
    companyName: '呪術高専法人サービス',
    portraitSheet: {
      sheetUrl: '/assets/aistudio/Gojo_Satoru_9f0d3c4e.png',
      layout: '2x2',
      quadrants: ['neutral', 'happy', 'confused', 'angry'],
    },
  },
  {
    id: 'jp-13',
    gender: 'female',
    guestName: '喜多川 海夢 (Kitagawa Marin)',
    guestNameRuby: '喜多川[きたがわ] 海夢[まりん]',
    surnameJa: '喜多川[きたがわ]',
    surnamePlain: 'Kitagawa',
    romajiFull: 'KITAGAWA MARIN',
    typoFull: 'KITAGAWA MARINN',
    archetype: 'business_woman',
    nationality: 'Japan',
    docType: 'DriverLicense',
    companyName: 'スタジオ・コスモ企画',
    portraitSheet: {
      sheetUrl: '/assets/aistudio/Kitagawa_Marin_0016df55.png',
      layout: '2x2',
      quadrants: ['neutral', 'happy', 'confused', 'angry'],
    },
  },
  {
    id: 'jp-14',
    gender: 'male',
    guestName: '滝谷 源治 (Takiya Genji)',
    guestNameRuby: '滝谷[たきや] 源治[げんじ]',
    surnameJa: '滝谷[たきや]',
    surnamePlain: 'Takiya',
    romajiFull: 'TAKIYA GENJI',
    typoFull: 'TAKYA GENJI',
    archetype: 'salaryman',
    nationality: 'Japan',
    docType: 'DriverLicense',
    companyName: '鈴蘭観光サービス',
    portraitSheet: {
      sheetUrl: '/assets/aistudio/Takiya_Genji_60a8d0fb.png',
      layout: '2x2',
      quadrants: ['neutral', 'happy', 'confused', 'angry'],
    },
  },
  {
    id: 'jp-15',
    gender: 'female',
    guestName: '湊﨑 紗夏 (Minatozaki Sana)',
    guestNameRuby: '湊﨑[みなとざき] 紗夏[さな]',
    surnameJa: '湊﨑[みなとざき]',
    surnamePlain: 'Minatozaki',
    romajiFull: 'MINATOZAKI SANA',
    typoFull: 'MINATOSAKI SANA',
    archetype: 'business_woman',
    nationality: 'Japan',
    docType: 'DriverLicense',
    companyName: '株式会社スノーリゾート企画',
    portraitSheet: {
      sheetUrl: '/assets/aistudio/Minatozaki_Sana_596a91f5.png',
      layout: '2x2',
      quadrants: ['neutral', 'happy', 'confused', 'angry'],
    },
  },
  {
    id: 'jp-16',
    gender: 'male',
    guestName: '野比 のび太 (Nobi Nobita)',
    guestNameRuby: '野比[のび] のび太[た]',
    surnameJa: '野比[のび]',
    surnamePlain: 'Nobi',
    romajiFull: 'NOBI NOBITA',
    typoFull: 'NOBII NOBITA',
    archetype: 'salaryman',
    nationality: 'Japan',
    docType: 'DriverLicense',
    companyName: '株式会社ミライテック',
    portraitSheet: {
      sheetUrl: '/assets/aistudio/Nobi_Nobita_14150dc2.png',
      layout: '2x2',
      quadrants: ['neutral', 'happy', 'confused', 'angry'],
    },
  },
  {
    id: 'jp-17',
    gender: 'female',
    guestName: '今田 美桜 (Imada Mio)',
    guestNameRuby: '今田[いまだ] 美桜[みお]',
    surnameJa: '今田[いまだ]',
    surnamePlain: 'Imada',
    romajiFull: 'IMADA MIO',
    typoFull: 'IMADAA MIO',
    archetype: 'business_woman',
    nationality: 'Japan',
    docType: 'DriverLicense',
    companyName: '株式会社ブロッサム',
    portraitSheet: {
      sheetUrl: '/assets/aistudio/Imada_Mio_e915e175.png',
      layout: '2x2',
      quadrants: ['neutral', 'happy', 'confused', 'angry'],
    },
  },
  {
    id: 'jp-18',
    gender: 'female',
    guestName: '中野 三玖 (Nakano Miku)',
    guestNameRuby: '中野[なかの] 三玖[みく]',
    surnameJa: '中野[なかの]',
    surnamePlain: 'Nakano',
    romajiFull: 'NAKANO MIKU',
    typoFull: 'NAKANOO MIKU',
    archetype: 'business_woman',
    nationality: 'Japan',
    docType: 'DriverLicense',
    companyName: '五つ葉トラベル企画',
    portraitSheet: {
      sheetUrl: '/assets/aistudio/Nakano_Miku_5ee7c27a.png',
      layout: '2x2',
      quadrants: ['neutral', 'happy', 'confused', 'angry'],
    },
  },
  {
    id: 'jp-19',
    gender: 'female',
    guestName: '桜島 麻衣 (Sakurajima Mai)',
    guestNameRuby: '桜島[さくらじま] 麻衣[まい]',
    surnameJa: '桜島[さくらじま]',
    surnamePlain: 'Sakurajima',
    romajiFull: 'SAKURAJIMA MAI',
    typoFull: 'SAKURAJIMAA MAI',
    archetype: 'business_woman',
    nationality: 'Japan',
    docType: 'DriverLicense',
    companyName: '湘南メディアプロダクション',
    portraitSheet: {
      sheetUrl: '/assets/aistudio/Sakurajima_Mai_3b769f5c.png',
      layout: '2x2',
      quadrants: ['neutral', 'happy', 'confused', 'angry'],
    },
  },
  {
    id: 'jp-20',
    gender: 'male',
    guestName: '立花 瀧 (Tachibana Taki)',
    guestNameRuby: '立花[たちばな] 瀧[たき]',
    surnameJa: '立花[たちばな]',
    surnamePlain: 'Tachibana',
    romajiFull: 'TACHIBANA TAKI',
    typoFull: 'TACHIBANAA TAKI',
    archetype: 'salaryman',
    nationality: 'Japan',
    docType: 'DriverLicense',
    companyName: '株式会社タチバナ建築',
    portraitSheet: {
      sheetUrl: '/assets/aistudio/Tachibana_Taki_04511621.png',
      layout: '2x2',
      quadrants: ['neutral', 'happy', 'confused', 'angry'],
    },
  },
  {
    id: 'jp-21',
    gender: 'male',
    guestName: '埼玉 (Saitama)',
    guestNameRuby: '埼玉[さいたま]',
    surnameJa: '埼玉[さいたま]',
    surnamePlain: 'Saitama',
    romajiFull: 'SAITAMA',
    typoFull: 'SAITAMAA',
    archetype: 'salaryman',
    nationality: 'Japan',
    docType: 'DriverLicense',
    companyName: 'ヒーロー協会',
    portraitSheet: {
      sheetUrl: '/assets/aistudio/Saitama_9e08f027.png',
      layout: '2x2',
      quadrants: ['neutral', 'happy', 'confused', 'angry'],
    },
  },
  {
    id: 'jp-22',
    gender: 'male',
    guestName: '神戸 大助 (Kanbe Daisuke)',
    guestNameRuby: '神戸[かんべ] 大助[だいすけ]',
    surnameJa: '神戸[かんべ]',
    surnamePlain: 'Kanbe',
    romajiFull: 'KANBE DAISUKE',
    typoFull: 'KANBEE DAISUKE',
    archetype: 'salaryman',
    nationality: 'Japan',
    docType: 'DriverLicense',
    companyName: '神戸財閥ホールディングス',
    portraitSheet: {
      sheetUrl: '/assets/aistudio/Kanbe_Daisuke_7d1aa1b8.png',
      layout: '2x2',
      quadrants: ['neutral', 'happy', 'confused', 'angry'],
    },
  },
  {
    id: 'jp-23',
    gender: 'female',
    guestName: '杏奈 (Anna)',
    guestNameRuby: '杏奈[あんな]',
    surnameJa: '杏奈[あんな]',
    surnamePlain: 'Anna',
    romajiFull: 'ANNA',
    typoFull: 'ANNAA',
    archetype: 'business_woman',
    nationality: 'Japan',
    docType: 'DriverLicense',
    companyName: '白馬ゲストサービス',
    portraitSheet: {
      sheetUrl: '/assets/aistudio/Anna_8875f935.png',
      layout: '2x2',
      quadrants: ['neutral', 'happy', 'confused', 'angry'],
    },
  },
  {
    id: 'jp-24',
    gender: 'female',
    guestName: '橋本 環奈 (Hashimoto Kanna)',
    guestNameRuby: '橋本[はしもと] 環奈[かんな]',
    surnameJa: '橋本[はしもと]',
    surnamePlain: 'Hashimoto',
    romajiFull: 'HASHIMOTO KANNA',
    typoFull: 'HASHIMOTOO KANNA',
    archetype: 'business_woman',
    nationality: 'Japan',
    docType: 'DriverLicense',
    companyName: 'ハシモトエンターテインメント',
    portraitSheet: {
      sheetUrl: '/assets/aistudio/Hashimoto_Kanna_baefd148.png',
      layout: '2x2',
      quadrants: ['neutral', 'happy', 'confused', 'angry'],
    },
  },
];

/**
 * 10 Foreign / International Guest Profiles:
 * Diverse Asia (South Korea, Indonesia), Europe (Portugal, Belarus, Germany), Oceania (Australia), and South America (Argentina).
 * All 10 have custom 2x2 expression sheets.
 */
export const FOREIGN_GUEST_POOL: GuestProfile[] = [
  {
    id: 'intl-01',
    gender: 'male',
    guestName: 'Chris Hemsworth',
    guestNameRuby: 'クリス・ヘムズワース',
    surnameJa: 'ヘムズワース',
    surnamePlain: 'Hemsworth',
    romajiFull: 'HEMSWORTH CHRIS',
    typoFull: 'HEMSWORT CHRIS',
    archetype: 'foreign_tourist',
    nationality: 'Australia',
    docType: 'Passport',
    portraitSheet: {
      sheetUrl: '/assets/aistudio/Chris_Hemsworth_78e0b05d.png',
      layout: '2x2',
      quadrants: ['neutral', 'happy', 'confused', 'angry'],
    },
  },
  {
    id: 'intl-02',
    gender: 'female',
    guestName: 'Hwang Ye-ji',
    guestNameRuby: 'ファン・イェジ',
    surnameJa: 'ファン',
    surnamePlain: 'Hwang',
    romajiFull: 'HWANG YE-JI',
    typoFull: 'HWANGG YE-JI',
    archetype: 'foreign_tourist',
    nationality: 'South Korea',
    docType: 'Passport',
    portraitSheet: {
      sheetUrl: '/assets/aistudio/Hwang_Ye-ji_f2824dd8.png',
      layout: '2x2',
      quadrants: ['neutral', 'happy', 'confused', 'angry'],
    },
  },
  {
    id: 'intl-03',
    gender: 'male',
    guestName: 'Windah Basudara',
    guestNameRuby: 'ウィンダ・バスダラ',
    surnameJa: 'バスダラ',
    surnamePlain: 'Basudara',
    romajiFull: 'BASUDARA WINDAH',
    typoFull: 'BASUDARAA WINDAH',
    archetype: 'foreign_tourist',
    nationality: 'Indonesia',
    docType: 'Passport',
    portraitSheet: {
      sheetUrl: '/assets/aistudio/Windah_Basudara_9699a175.png',
      layout: '2x2',
      quadrants: ['neutral', 'happy', 'confused', 'angry'],
    },
  },
  {
    id: 'intl-04',
    gender: 'male',
    guestName: 'Johan Liebert',
    guestNameRuby: 'ヨハン・リーベルト',
    surnameJa: 'リーベルト',
    surnamePlain: 'Liebert',
    romajiFull: 'LIEBERT JOHAN',
    typoFull: 'LIBERT JOHAN',
    archetype: 'foreign_tourist',
    nationality: 'Germany',
    docType: 'Passport',
    portraitSheet: {
      sheetUrl: '/assets/aistudio/Johan_Liebert_31f639a6.png',
      layout: '2x2',
      quadrants: ['neutral', 'happy', 'confused', 'angry'],
    },
  },
  {
    id: 'intl-05',
    gender: 'male',
    guestName: 'Lionel Messi',
    guestNameRuby: 'リオネル・メッシ',
    surnameJa: 'メッシ',
    surnamePlain: 'Messi',
    romajiFull: 'MESSI LIONEL',
    typoFull: 'MESI LIONEL',
    archetype: 'foreign_tourist',
    nationality: 'Argentina',
    docType: 'Passport',
    portraitSheet: {
      sheetUrl: '/assets/aistudio/Lionel_Messi_8beede87.png',
      layout: '2x2',
      quadrants: ['neutral', 'happy', 'confused', 'angry'],
    },
  },
  {
    id: 'intl-06',
    gender: 'male',
    guestName: 'Cristiano Ronaldo',
    guestNameRuby: 'クリスティアーノ・ロナウド',
    surnameJa: 'ロナウド',
    surnamePlain: 'Ronaldo',
    romajiFull: 'RONALDO CRISTIANO',
    typoFull: 'RONALDOO CRISTIANO',
    archetype: 'foreign_tourist',
    nationality: 'Portugal',
    docType: 'Passport',
    portraitSheet: {
      sheetUrl: '/assets/aistudio/Cristiano_Ronaldo_72d9064d.png',
      layout: '2x2',
      quadrants: ['neutral', 'happy', 'confused', 'angry'],
    },
  },
  {
    id: 'intl-07',
    gender: 'male',
    guestName: 'John Wick',
    guestNameRuby: 'ジョン・ウィック',
    surnameJa: 'ウィック',
    surnamePlain: 'Wick',
    romajiFull: 'WICK JOHN',
    typoFull: 'WIKC JOHN',
    archetype: 'foreign_tourist',
    nationality: 'Belarus',
    docType: 'Passport',
    portraitSheet: {
      sheetUrl: '/assets/aistudio/John_Wick_c22a3731.png',
      layout: '2x2',
      quadrants: ['neutral', 'happy', 'confused', 'angry'],
    },
  },
  {
    id: 'intl-08',
    gender: 'male',
    guestName: 'Miawaug',
    guestNameRuby: 'ミャウアウグ',
    surnameJa: 'ミャウアウグ',
    surnamePlain: 'Miawaug',
    romajiFull: 'MIAWAUG',
    typoFull: 'MIAWUG',
    archetype: 'foreign_tourist',
    nationality: 'Indonesia',
    docType: 'Passport',
    portraitSheet: {
      sheetUrl: '/assets/aistudio/Miawaug_1b4b090e.png',
      layout: '2x2',
      quadrants: ['neutral', 'happy', 'confused', 'angry'],
    },
  },
  {
    id: 'intl-09',
    gender: 'female',
    guestName: 'Karina',
    guestNameRuby: 'カリナ',
    surnameJa: 'カリナ',
    surnamePlain: 'Karina',
    romajiFull: 'KARINA',
    typoFull: 'KARINAA',
    archetype: 'foreign_tourist',
    nationality: 'South Korea',
    docType: 'Passport',
    portraitSheet: {
      sheetUrl: '/assets/aistudio/Karina_489df579.png',
      layout: '2x2',
      quadrants: ['neutral', 'happy', 'confused', 'angry'],
    },
  },
  {
    id: 'intl-10',
    gender: 'female',
    guestName: 'Yu Jimin',
    guestNameRuby: 'ユ・ジミン',
    surnameJa: 'ユ',
    surnamePlain: 'Yu',
    romajiFull: 'YU JIMIN',
    typoFull: 'YUU JIMIN',
    archetype: 'foreign_tourist',
    nationality: 'South Korea',
    docType: 'Passport',
    portraitSheet: {
      sheetUrl: '/assets/aistudio/Yu_Jimin_5592cbcd.png',
      layout: '2x2',
      quadrants: ['neutral', 'happy', 'confused', 'angry'],
    },
  },
];

export const ALL_GUEST_PROFILES: GuestProfile[] = [
  ...JAPANESE_GUEST_POOL,
  ...FOREIGN_GUEST_POOL,
];

export function getGuestProfileById(profileId: string): GuestProfile | undefined {
  return ALL_GUEST_PROFILES.find((profile) => profile.id === profileId);
}

export function selectGuestProfileFromPool(options: {
  preferForeign?: boolean;
  preferArchetype?: GuestArchetype;
  usedGuestNames: string[];
  excludeShiftNames: string[];
  rng?: () => number;
}): { profile: GuestProfile; poolExhausted: boolean } {
  const {
    preferForeign = false,
    preferArchetype,
    usedGuestNames,
    excludeShiftNames,
    rng = Math.random,
  } = options;

  const basePool = preferForeign
    ? FOREIGN_GUEST_POOL
    : JAPANESE_GUEST_POOL;

  const excludeCurrent = new Set(excludeShiftNames);
  const usedSet = new Set(usedGuestNames);

  // Filter 1: not used across shifts AND not used in current shift
  let candidates = basePool.filter(
    (g) => !usedSet.has(g.guestName) && !excludeCurrent.has(g.guestName)
  );
  let poolExhausted = false;

  // Filter by archetype if available
  if (preferArchetype) {
    const archMatches = candidates.filter((g) => g.archetype === preferArchetype);
    if (archMatches.length > 0) {
      candidates = archMatches;
    }
  }

  // If exhausted across shifts, reset history but NEVER repeat a guest already in the current shift
  if (candidates.length === 0) {
    poolExhausted = true;
    candidates = basePool.filter((g) => !excludeCurrent.has(g.guestName));
    if (preferArchetype) {
      const archMatches = candidates.filter((g) => g.archetype === preferArchetype);
      if (archMatches.length > 0) {
        candidates = archMatches;
      }
    }
  }

  const picked = shuffleChoices(candidates, rng)[0] || basePool[0];
  return { profile: picked, poolExhausted };
}

export interface BackgroundOccupantProfiles {
  room203: GuestProfile;
  room304: GuestProfile;
  room502: GuestProfile;
}

/**
 * Picks 3 background PMS occupant profiles (203 JP male, 304 foreign, 502 JP female)
 * from the 34-guest pool that do not overlap any excluded active shift guest names.
 */
export function selectBackgroundOccupants(
  excludeGuestNames: string[] = []
): BackgroundOccupantProfiles {
  const excluded = new Set(
    excludeGuestNames.map((name) => name.trim().toLowerCase()).filter(Boolean)
  );
  const isExcluded = (profile: GuestProfile) => {
    const baseName = profile.guestName.replace(/\s*\([^)]*\)\s*/, '').trim().toLowerCase();
    return (
      excluded.has(profile.id.toLowerCase()) ||
      excluded.has(profile.guestName.toLowerCase()) ||
      excluded.has(profile.romajiFull.toLowerCase()) ||
      excluded.has(baseName)
    );
  };

  const jpMales = JAPANESE_GUEST_POOL.filter((p) => p.gender === 'male');
  const jpFemales = JAPANESE_GUEST_POOL.filter((p) => p.gender === 'female');

  const room203 =
    jpMales.find((p) => !isExcluded(p)) ??
    JAPANESE_GUEST_POOL.find((p) => !isExcluded(p)) ??
    jpMales[0];
  const room304 =
    FOREIGN_GUEST_POOL.find((p) => !isExcluded(p) && p.id !== room203.id) ??
    ALL_GUEST_PROFILES.find((p) => !isExcluded(p) && p.id !== room203.id) ??
    FOREIGN_GUEST_POOL[0];
  const room502 =
    jpFemales.find(
      (p) => !isExcluded(p) && p.id !== room203.id && p.id !== room304.id
    ) ??
    ALL_GUEST_PROFILES.find(
      (p) => !isExcluded(p) && p.id !== room203.id && p.id !== room304.id
    ) ??
    jpFemales[0];

  return { room203, room304, room502 };
}

