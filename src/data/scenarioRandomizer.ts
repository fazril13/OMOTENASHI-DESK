import {
  GuestScenario,
  GuestScenario as GS,
  TOTAL_DAILY_SHIFTS,
} from '../types/game';
import { doGuestNamesMatch, shuffleChoices } from '../game/rules';
import { stripFurigana } from '../utils/furigana';
import {
  FOREIGN_GUEST_POOL,
  generateRandomAppearance,
  GuestProfile,
  JAPANESE_GUEST_POOL,
  selectGuestProfileFromPool,
} from './guestPool';

interface SeedReplacementSpec {
  preferForeign?: boolean;
  jaSurnameWithSama?: string;
  jaSurname?: string;
  jaSurnamePlain?: string;
  jaFull?: string;
  romajiFull?: string;
  typoFull?: string;
  idDisplay?: string;
  idSurname?: string;
  typoExplainPair?: string;
}

const TEMPLATE_SEEDS: Record<string, SeedReplacementSpec> = {
  'scn-smooth-checkin': {
    jaSurnameWithSama: '田中様[たなかさま]',
    jaSurname: '田中[たなか]',
    jaSurnamePlain: '田中',
    romajiFull: 'TANAKA KENJI',
    idDisplay: 'Tanaka',
    idSurname: 'Tanaka',
  },
  'scn-anomaly-typo': {
    preferForeign: true,
    jaFull: 'エミリー・カーター',
    jaSurnameWithSama: 'カーター様[さま]',
    jaSurname: 'カーター',
    romajiFull: 'CARTER EMILY',
    typoFull: 'CATER EMILY',
    idDisplay: 'Emily Carter',
    idSurname: 'Carter',
    typoExplainPair: 'CATER vs CARTER',
  },
  'scn-walkin-highfloor': {
    jaSurnameWithSama: '高橋様[たかはしさま]',
    jaSurname: '高橋[たかはし]',
    romajiFull: 'TAKAHASHI MISAKI',
    idDisplay: 'Misaki',
    idSurname: 'Takahashi',
  },
  'scn-forgot-id': {
    jaSurnameWithSama: '佐藤様[さとうさま]',
    jaSurname: '佐藤[さとう]',
    romajiFull: 'SATO HIROSHI',
    idDisplay: 'Sato',
    idSurname: 'Sato',
  },
  'scn-complaint-ac': {
    jaSurnameWithSama: '鈴木様[すずきさま]',
    jaSurname: '鈴木[すずき]',
    romajiFull: 'SUZUKI ICHIRO',
    idDisplay: 'Suzuki',
    idSurname: 'Suzuki',
  },
  'scn-checkout-extras': {
    jaSurnameWithSama: '中村様[なかむらさま]',
    jaSurname: '中村[なかむら]',
    romajiFull: 'NAKAMURA YUKO',
    idDisplay: 'Nakamura',
    idSurname: 'Nakamura',
  },
  'scn-noise-complaint': {
    preferForeign: true,
    romajiFull: 'CHEN ROBERT',
    idDisplay: 'Robert Chen',
    idSurname: 'Chen',
  },
  'scn-lost-key': {
    jaSurname: '佐藤[さとう]',
    romajiFull: 'SATO KENTA',
    idDisplay: 'Sato',
    idSurname: 'Sato',
  },
  'scn-late-checkout': {
    jaSurname: '渡辺[わたなべ]',
    romajiFull: 'WATANABE YOKO',
    idDisplay: 'Watanabe',
    idSurname: 'Watanabe',
  },
  'scn-company-receipt': {
    jaSurname: '伊藤[いとう]',
    romajiFull: 'ITO DAISUKE',
    idDisplay: 'Ito',
    idSurname: 'Ito',
  },
  'scn-smoke-smell': {
    jaSurname: '小林[こばやし]',
    romajiFull: 'KOBAYASHI AYA',
    idDisplay: 'Kobayashi',
    idSurname: 'Kobayashi',
  },
  'scn-double-booking': {
    jaSurname: '中村[なかむら]',
    romajiFull: 'NAKAMURA SHOTA',
    idDisplay: 'Nakamura',
    idSurname: 'Nakamura',
  },
  'scn-walkin-double-cash': {
    jaSurname: '山口[やまぐち]',
    romajiFull: 'YAMAGUCHI TAKUMI',
    idDisplay: 'Yamaguchi',
    idSurname: 'Yamaguchi',
  },
  'scn-early-checkin': {
    jaSurname: '松本[まつもと]',
    romajiFull: 'MATSUMOTO YUI',
    idDisplay: 'Matsumoto',
    idSurname: 'Matsumoto',
  },
  'scn-foreign-passport-law': {
    preferForeign: true,
    romajiFull: 'SANTOSO BUDI',
    idDisplay: 'Budi Santoso',
    idSurname: 'Budi',
  },
  'scn-stay-extension': {
    jaSurname: '高橋[たかはし]',
    romajiFull: 'TAKAHASHI MAKOTO',
    idDisplay: 'Takahashi',
    idSurname: 'Takahashi',
  },
  'scn-forgotten-item': {
    jaSurname: '加藤[かとう]',
    romajiFull: 'KATO TSUYOSHI',
    idDisplay: 'Kato',
    idSurname: 'Kato',
  },
  'scn-hakuba-twin-compare': {
    jaSurname: '高橋[たかはし]',
    romajiFull: 'TAKAHASHI MAKOTO',
    idDisplay: 'Takahashi',
    idSurname: 'Takahashi',
  },
  'scn-hakuba-deposit-booking': {
    jaSurname: '伊藤[いとう]',
    romajiFull: 'ITO DAISUKE',
    idDisplay: 'Ito',
    idSurname: 'Ito',
  },
  'scn-hakuba-mountain-view': {
    preferForeign: true,
    romajiFull: 'MILLER SARAH',
    idDisplay: 'Sarah Miller',
    idSurname: 'Miller',
  },
  'scn-hakuba-checkin-preauth': {
    preferForeign: true,
    romajiFull: 'CHEN EMILY',
    idDisplay: 'Emily Chen',
    idSurname: 'Chen',
  },
  'scn-hakuba-checkin-payhere': {
    jaSurnameWithSama: '佐藤様[さとうさま]',
    jaSurname: '佐藤[さとう]',
    romajiFull: 'SATO KENTA',
    idDisplay: 'Sato',
    idSurname: 'Sato',
  },
  'scn-hakuba-walkin-late': {
    preferForeign: true,
    romajiFull: 'CARTER ALEX',
    idDisplay: 'Alex Carter',
    idSurname: 'Carter',
  },
  'scn-hakuba-checkout-extras': {
    jaSurnameWithSama: '渡辺様[わたなべさま]',
    jaSurname: '渡辺[わたなべ]',
    romajiFull: 'WATANABE YOKO',
    idDisplay: 'Watanabe',
    idSurname: 'Watanabe',
  },
  'scn-hakuba-checkout-partial-refund': {
    jaSurnameWithSama: '小林様[こばやしさま]',
    jaSurname: '小林[こばやし]',
    romajiFull: 'KOBAYASHI AYA',
    idDisplay: 'Kobayashi',
    idSurname: 'Kobayashi',
  },
  'scn-hakuba-checkout-full-refund': {
    preferForeign: true,
    romajiFull: 'SANTOSO BUDI',
    idDisplay: 'Budi Santoso',
    idSurname: 'Budi',
  },
  'scn-hakuba-luggage-transport': {
    preferForeign: true,
    romajiFull: 'WEBER HANNAH',
    idDisplay: 'Hannah Weber',
    idSurname: 'Weber',
  },
  'scn-hakuba-onsen-facility': {
    jaSurname: '鈴木[すずき]',
    romajiFull: 'SUZUKI MISAKI',
    idDisplay: 'Suzuki',
    idSurname: 'Suzuki',
  },
};

function getEnglishGuestDisplay(profile: GuestProfile): string {
  const parenMatch = profile.guestName.match(/\(([^)]+)\)/);
  if (parenMatch) return parenMatch[1].trim();
  return profile.guestName;
}

function applyStringReplacements(
  text: string | undefined,
  seed: SeedReplacementSpec,
  profile: GuestProfile,
  isEnglishOnly = false
): string | undefined {
  if (!text) return text;
  let out = text;

  if (seed.typoFull && out.includes(seed.typoFull)) {
    out = out.split(seed.typoFull).join(profile.typoFull);
  }
  if (seed.romajiFull && out.includes(seed.romajiFull)) {
    out = out.split(seed.romajiFull).join(profile.romajiFull);
  }
  if (seed.typoExplainPair && out.includes(seed.typoExplainPair)) {
    const typoTokens = profile.typoFull.split(/\s+/);
    const realTokens = profile.romajiFull.split(/\s+/);
    const diffIdx = typoTokens.findIndex((tok, i) => tok !== realTokens[i]);
    const pairText =
      diffIdx !== -1 && realTokens[diffIdx]
        ? `${typoTokens[diffIdx]} vs ${realTokens[diffIdx]}`
        : `${profile.typoFull} vs ${profile.romajiFull}`;
    out = out.split(seed.typoExplainPair).join(pairText);
  }
  if (seed.jaFull && out.includes(seed.jaFull)) {
    out = out.split(seed.jaFull).join(profile.guestNameRuby || profile.guestName);
  }
  if (seed.jaSurnameWithSama && out.includes(seed.jaSurnameWithSama)) {
    out = out.split(seed.jaSurnameWithSama).join(`${profile.surnameJa}様[さま]`);
  }
  if (seed.jaSurname && out.includes(seed.jaSurname)) {
    out = out.split(seed.jaSurname).join(profile.surnameJa);
  }
  if (seed.jaSurnamePlain && out.includes(`${seed.jaSurnamePlain}様`)) {
    out = out
      .split(`${seed.jaSurnamePlain}様`)
      .join(`${stripFurigana(profile.surnameJa)}様`);
  }
  if (seed.idDisplay && out.includes(seed.idDisplay)) {
    const replacement = seed.preferForeign
      ? isEnglishOnly
        ? getEnglishGuestDisplay(profile)
        : profile.guestName
      : profile.surnamePlain;
    out = out.split(seed.idDisplay).join(replacement);
  }
  if (seed.idSurname && seed.idSurname !== seed.idDisplay && out.includes(seed.idSurname)) {
    out = out.split(seed.idSurname).join(profile.surnamePlain);
  }
  return out;
}

export function instantiateTemplateWithGuest(
  template: GuestScenario,
  profile: GuestProfile,
  shiftDay: number,
  index: number,
  rng: () => number = Math.random
): GS {
  const seed = TEMPLATE_SEEDS[template.id] || {};
  const bookingPrefix = template.category === 'walkin' ? 'WI' : 'OM';
  const randNum = Math.floor(1100 + rng() * 8800);
  const bookingCode = `${bookingPrefix}-${randNum}`;
  const docNum =
    template.document.docType === 'None'
      ? 'NONE'
      : template.document.docType === 'ReservationSlip'
        ? template.document.documentNumber
        : `${profile.nationality === 'Japan' ? 'JP' : 'PP'}-${Math.floor(1000 + rng() * 8999)}-${Math.floor(1000 + rng() * 8999)}`;

  const rep = (txt?: string) => applyStringReplacements(txt, seed, profile, false) ?? '';
  const repEn = (txt?: string) => applyStringReplacements(txt, seed, profile, true) ?? '';

  return {
    ...template,
    id: `${template.id}-d${shiftDay}-${index + 1}`,
    templateId: template.templateId || template.id,
    guestProfileId: profile.id,
    gender: profile.gender,
    guestName: profile.guestName,
    guestNameRuby: profile.guestNameRuby,
    archetype: profile.archetype,
    appearance: generateRandomAppearance(profile.archetype, rng, profile.portraitSheet),
    titleEn: template.titleEn ? repEn(template.titleEn) : undefined,
    memoSummaryJa: template.memoSummaryJa ? rep(template.memoSummaryJa) : undefined,
    memoSummaryId: template.memoSummaryId ? rep(template.memoSummaryId) : undefined,
    memoSummaryEn: template.memoSummaryEn ? repEn(template.memoSummaryEn) : undefined,
    document: {
      ...template.document,
      docType:
        template.document.docType === 'None' || template.document.docType === 'ReservationSlip'
          ? template.document.docType
          : profile.docType,
      holderName: profile.romajiFull,
      holderNameRuby: profile.guestNameRuby,
      documentNumber: docNum,
      nationality: profile.nationality,
      notes: template.document.notes ? rep(template.document.notes) : undefined,
      notesJa: template.document.notesJa ? rep(template.document.notesJa) : undefined,
      notesEn: template.document.notesEn ? repEn(template.document.notesEn) : undefined,
      missingReasonJa: template.document.missingReasonJa
        ? rep(template.document.missingReasonJa)
        : undefined,
      missingReasonEn: template.document.missingReasonEn
        ? repEn(template.document.missingReasonEn)
        : undefined,
    },
    initialReservations: template.initialReservations.map((res, rIdx) => {
      const hasTypoInRes =
        template.pmsExpectations.expectedDiscrepancy === 'NAME_TYPO' ||
        (seed.typoFull && res.guestName.includes(seed.typoFull));
      return {
        ...res,
        bookingCode: rIdx === 0 ? bookingCode : `${bookingCode}-D`,
        guestName: hasTypoInRes ? profile.typoFull : profile.romajiFull,
        guestNameRuby: profile.guestNameRuby,
        note: res.note ? rep(res.note) : undefined,
        noteJa: res.noteJa ? rep(res.noteJa) : undefined,
        noteEn: res.noteEn ? repEn(res.noteEn) : undefined,
        extras: res.extras.map((ex) => ({
          ...ex,
          labelJa: rep(ex.labelJa),
          labelEn: ex.labelEn ? repEn(ex.labelEn) : undefined,
        })),
      };
    }),
    occupiedRoomSetup: template.occupiedRoomSetup
      ? {
          ...template.occupiedRoomSetup,
          occupantName: profile.romajiFull,
        }
      : undefined,
    steps: template.steps.map((step) => ({
      ...step,
      guestLineJa: rep(step.guestLineJa),
      guestLineId: rep(step.guestLineId),
      guestLineEn: step.guestLineEn ? repEn(step.guestLineEn) : undefined,
      pmsPromptHintJa: step.pmsPromptHintJa ? rep(step.pmsPromptHintJa) : undefined,
      pmsPromptHintId: step.pmsPromptHintId ? rep(step.pmsPromptHintId) : undefined,
      pmsPromptHintEn: step.pmsPromptHintEn ? repEn(step.pmsPromptHintEn) : undefined,
      choices: step.choices?.map((c) => ({
        ...c,
        textJa: rep(c.textJa),
        textId: rep(c.textId),
        textEn: c.textEn ? repEn(c.textEn) : undefined,
        guestReplyJa: c.guestReplyJa ? rep(c.guestReplyJa) : undefined,
        guestReplyId: c.guestReplyId ? rep(c.guestReplyId) : undefined,
        guestReplyEn: c.guestReplyEn ? repEn(c.guestReplyEn) : undefined,
        mistakeExplanationJa: c.mistakeExplanationJa
          ? rep(c.mistakeExplanationJa)
          : undefined,
        mistakeExplanationId: c.mistakeExplanationId
          ? rep(c.mistakeExplanationId)
          : undefined,
        mistakeExplanationEn: c.mistakeExplanationEn
          ? repEn(c.mistakeExplanationEn)
          : undefined,
        recommendedJa: c.recommendedJa ? rep(c.recommendedJa) : undefined,
        recommendedId: c.recommendedId ? rep(c.recommendedId) : undefined,
        recommendedEn: c.recommendedEn ? repEn(c.recommendedEn) : undefined,
      })),
    })),
    keyPhrases: template.keyPhrases.map((kp) => ({
      ...kp,
      phraseJa: rep(kp.phraseJa),
      phraseId: rep(kp.phraseId),
      phraseEn: kp.phraseEn ? repEn(kp.phraseEn) : undefined,
      contextJa: kp.contextJa ? rep(kp.contextJa) : undefined,
      contextId: rep(kp.contextId),
      contextEn: kp.contextEn ? repEn(kp.contextEn) : undefined,
    })),
  };
}

export interface ShiftGenerationResult {
  scenarios: GuestScenario[];
  nextUsedGuestNames: string[];
  nextRecentTemplateIds: string[];
}

export function buildAntiRepeatShiftScenarios(options: {
  templates: GuestScenario[];
  shiftDay: number;
  count?: number;
  usedGuestNames?: string[];
  recentTemplateIds?: string[];
  rng?: () => number;
}): ShiftGenerationResult {
  const {
    templates,
    shiftDay,
    count = 6,
    usedGuestNames = [],
    recentTemplateIds = [],
    rng = Math.random,
  } = options;

  const targetCount = Math.min(count, templates.length);
  const recentSet = new Set(recentTemplateIds);

  // Exclude templates used in prior shifts until exhausted
  const freshTemplates = templates.filter(
    (t) => !recentSet.has(t.templateId || t.id)
  );

  let chosenTemplates: GuestScenario[] = [];
  let resetTemplates = false;

  if (freshTemplates.length >= targetCount) {
    chosenTemplates = shuffleChoices(freshTemplates, rng).slice(0, targetCount);
  } else {
    // Take remaining fresh templates first, then fill from oldest (excluding immediate last shift if possible)
    resetTemplates = true;
    const freshIds = new Set(freshTemplates.map((t) => t.templateId || t.id));
    const immediatePrevCount = Math.min(targetCount, recentTemplateIds.length);
    const immediatePrevSet = new Set(recentTemplateIds.slice(-immediatePrevCount));

    let refillPool = templates.filter(
      (t) => !freshIds.has(t.templateId || t.id) && !immediatePrevSet.has(t.templateId || t.id)
    );
    if (freshTemplates.length + refillPool.length < targetCount) {
      refillPool = templates.filter((t) => !freshIds.has(t.templateId || t.id));
    }

    chosenTemplates = [
      ...shuffleChoices(freshTemplates, rng),
      ...shuffleChoices(refillPool, rng).slice(0, targetCount - freshTemplates.length),
    ];
  }

  let rollingUsedGuests = [...usedGuestNames];
  const currentShiftNames: string[] = [];

  const scenarios = chosenTemplates.map((tpl, idx) => {
    const seed = TEMPLATE_SEEDS[tpl.id] || {};
    const { profile, poolExhausted } = selectGuestProfileFromPool({
      preferForeign: seed.preferForeign,
      usedGuestNames: rollingUsedGuests,
      excludeShiftNames: currentShiftNames,
      rng,
    });

    if (poolExhausted) {
      const exhaustedPoolNames = new Set(
        (seed.preferForeign ? FOREIGN_GUEST_POOL : JAPANESE_GUEST_POOL).map(
          (g) => g.guestName
        )
      );
      const currentShiftSet = new Set(currentShiftNames);
      rollingUsedGuests = rollingUsedGuests.filter(
        (name) => !exhaustedPoolNames.has(name) || currentShiftSet.has(name)
      );
    }
    rollingUsedGuests.push(profile.guestName);
    currentShiftNames.push(profile.guestName);

    return instantiateTemplateWithGuest(tpl, profile, shiftDay, idx, rng);
  });

  const pickedTemplateIds = chosenTemplates.map((t) => t.templateId || t.id);
  const nextRecentTemplateIds = resetTemplates
    ? pickedTemplateIds
    : [...recentTemplateIds, ...pickedTemplateIds];

  return {
    scenarios,
    nextUsedGuestNames: rollingUsedGuests,
    nextRecentTemplateIds,
  };
}

/**
 * Proportionally maps curated templates across shifts 1..totalShifts (2-3 per shift for 28 templates).
 * Remains safe if the scenario pool grows or shrinks later.
 */
export function getCuratedTemplatesForDailyShift(
  templates: GuestScenario[],
  shiftDay: number,
  totalShifts = TOTAL_DAILY_SHIFTS
): GuestScenario[] {
  if (templates.length === 0) return [];
  const safeTotal = Math.max(1, Math.floor(totalShifts));
  const idx = Math.max(0, Math.min(safeTotal - 1, Math.floor(shiftDay) - 1));
  const start = Math.floor((idx * templates.length) / safeTotal);
  const end = Math.floor(((idx + 1) * templates.length) / safeTotal);
  const bucket = templates.slice(start, end);

  if (bucket.length >= Math.min(2, templates.length)) {
    return bucket;
  }

  // Defensive padding for very small pools without duplicating template IDs
  const seen = new Set(bucket.map((t) => t.templateId || t.id));
  const padded = [...bucket];
  for (let offset = 0; offset < templates.length && padded.length < Math.min(2, templates.length); offset++) {
    const candidate = templates[(end + offset) % templates.length];
    const cid = candidate.templateId || candidate.id;
    if (!seen.has(cid)) {
      seen.add(cid);
      padded.push(candidate);
    }
  }
  return padded;
}

export function buildDailyShiftBaseScenarios(options: {
  templates: GuestScenario[];
  shiftDay: number;
  usedGuestNames?: string[];
  totalShifts?: number;
  rng?: () => number;
}): ShiftGenerationResult {
  const {
    templates,
    shiftDay,
    usedGuestNames = [],
    totalShifts = TOTAL_DAILY_SHIFTS,
    rng = Math.random,
  } = options;

  const chosenTemplates = getCuratedTemplatesForDailyShift(
    templates,
    shiftDay,
    totalShifts
  );

  let rollingUsedGuests = [...usedGuestNames];
  const currentShiftNames: string[] = [];

  const scenarios = chosenTemplates.map((tpl, idx) => {
    const seed = TEMPLATE_SEEDS[tpl.id] || {};
    const { profile, poolExhausted } = selectGuestProfileFromPool({
      preferForeign: seed.preferForeign,
      usedGuestNames: rollingUsedGuests,
      excludeShiftNames: currentShiftNames,
      rng,
    });

    if (poolExhausted) {
      const exhaustedPoolNames = new Set(
        (seed.preferForeign ? FOREIGN_GUEST_POOL : JAPANESE_GUEST_POOL).map(
          (g) => g.guestName
        )
      );
      const currentShiftSet = new Set(currentShiftNames);
      rollingUsedGuests = rollingUsedGuests.filter(
        (name) => !exhaustedPoolNames.has(name) || currentShiftSet.has(name)
      );
    }

    rollingUsedGuests.push(profile.guestName);
    currentShiftNames.push(profile.guestName);

    return instantiateTemplateWithGuest(tpl, profile, shiftDay, idx, rng);
  });

  return {
    scenarios,
    nextUsedGuestNames: rollingUsedGuests,
    nextRecentTemplateIds: chosenTemplates.map((t) => t.templateId || t.id),
  };
}

export function mergeHybridBonusScenario(
  curated: GuestScenario[],
  bonusCandidates: GuestScenario[] | undefined,
  shiftDay: number,
  rng: () => number = Math.random
): { scenarios: GuestScenario[]; addedBonus: GuestScenario | null } {
  if (!bonusCandidates || bonusCandidates.length === 0) {
    return { scenarios: curated, addedBonus: null };
  }

  const candidate = bonusCandidates.find(
    (cand) =>
      cand &&
      typeof cand.guestName === 'string' &&
      cand.guestName.trim().length > 0 &&
      !curated.some((c) => doGuestNamesMatch(c.guestName, cand.guestName))
  );

  if (!candidate) {
    return { scenarios: curated, addedBonus: null };
  }

  const normalizedBonus: GuestScenario = {
    ...candidate,
    id: `${candidate.id || 'ai-bonus'}-d${shiftDay}-bonus`,
    appearance:
      candidate.appearance || generateRandomAppearance(candidate.archetype, rng),
  };

  return {
    scenarios: [...curated, normalizedBonus],
    addedBonus: normalizedBonus,
  };
}

