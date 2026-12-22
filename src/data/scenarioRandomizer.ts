import {
  GuestScenario,
  GuestScenario as GS,
  TOTAL_DAILY_SHIFTS,
} from '../types/game';
import { doGuestNamesMatch, shuffleChoices } from '../game/rules';
import { stripFurigana } from '../utils/furigana';
import {
  ALL_GUEST_PROFILES,
  FOREIGN_GUEST_POOL,
  generateRandomAppearance,
  GuestProfile,
  JAPANESE_GUEST_POOL,
  selectGuestProfileFromPool,
} from './guestPool';

interface SeedReplacementSpec {
  preferForeign?: boolean;
  typoExplainPair?: string;
}

const TEMPLATE_SEEDS: Record<string, SeedReplacementSpec> = {
  'scn-anomaly-typo': {
    preferForeign: true,
    typoExplainPair: 'CATER vs CARTER',
  },
  'scn-noise-complaint': {
    preferForeign: true,
  },
  'scn-foreign-passport-law': {
    preferForeign: true,
  },
  'scn-hakuba-mountain-view': {
    preferForeign: true,
  },
  'scn-hakuba-checkin-preauth': {
    preferForeign: true,
  },
  'scn-hakuba-walkin-late': {
    preferForeign: true,
  },
  'scn-hakuba-checkout-full-refund': {
    preferForeign: true,
  },
  'scn-hakuba-luggage-transport': {
    preferForeign: true,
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
  targetLang: 'ja' | 'en' | 'id' = 'id'
): string | undefined {
  if (!text) return text;
  let out = text;
  const isEnglishOnly = targetLang === 'en';
  const isJapanese = targetLang === 'ja';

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
  if (out.includes('{guest_honorific}')) {
    const honorific = profile.gender === 'female' ? 'Ibu' : 'Bapak';
    out = out.split('{guest_honorific}').join(honorific);
  }
  if (isJapanese) {
    if (out.includes('{guest_name}様[さま]')) {
      out = out.split('{guest_name}様[さま]').join(`${profile.surnameJa}様[さま]`);
    }
    if (out.includes('{guest_name}様')) {
      out = out.split('{guest_name}様').join(`${profile.surnameJa}様[さま]`);
    }
    if (out.includes('{guest_name}')) {
      const jaGuest = seed.preferForeign
        ? profile.guestNameRuby || profile.surnameJa
        : profile.surnameJa;
      out = out.split('{guest_name}').join(jaGuest);
    }
  } else {
    if (out.includes('{guest_name}様[さま]')) {
      out = out.split('{guest_name}様[さま]').join(`${stripFurigana(profile.surnameJa)}様`);
    }
    if (out.includes('{guest_name}様')) {
      out = out.split('{guest_name}様').join(`${stripFurigana(profile.surnameJa)}様`);
    }
    if (out.includes('{guest_name}')) {
      const displayName = seed.preferForeign
        ? isEnglishOnly
          ? getEnglishGuestDisplay(profile)
          : profile.guestName
        : profile.surnamePlain;
      out = out.split('{guest_name}').join(displayName);
    }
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

  const repJa = (txt?: string) => applyStringReplacements(txt, seed, profile, 'ja') ?? '';
  const rep = (txt?: string) => applyStringReplacements(txt, seed, profile, 'id') ?? '';
  const repEn = (txt?: string) => applyStringReplacements(txt, seed, profile, 'en') ?? '';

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
    titlePlayId: template.titlePlayId ? repEn(template.titlePlayId) : undefined,
    memoSummaryJa: template.memoSummaryJa ? repJa(template.memoSummaryJa) : undefined,
    memoSummaryId: template.memoSummaryId ? rep(template.memoSummaryId) : undefined,
    memoSummaryPlayId: template.memoSummaryPlayId ? repEn(template.memoSummaryPlayId) : undefined,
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
      notesJa: template.document.notesJa ? repJa(template.document.notesJa) : undefined,
      notesEn: template.document.notesEn ? repEn(template.document.notesEn) : undefined,
      notesPlayId: template.document.notesPlayId ? repEn(template.document.notesPlayId) : undefined,
      missingReasonJa: template.document.missingReasonJa
        ? repJa(template.document.missingReasonJa)
        : undefined,
      missingReasonEn: template.document.missingReasonEn
        ? repEn(template.document.missingReasonEn)
        : undefined,
      missingReasonPlayId: template.document.missingReasonPlayId
        ? repEn(template.document.missingReasonPlayId)
        : undefined,
    },
    initialReservations: template.initialReservations.map((res, rIdx) => {
      const hasTypoInRes =
        template.pmsExpectations.expectedDiscrepancy === 'NAME_TYPO';
      return {
        ...res,
        bookingCode: rIdx === 0 ? bookingCode : `${bookingCode}-D`,
        guestName: hasTypoInRes ? profile.typoFull : profile.romajiFull,
        guestNameRuby: profile.guestNameRuby,
        note: res.note ? rep(res.note) : undefined,
        noteJa: res.noteJa ? repJa(res.noteJa) : undefined,
        noteEn: res.noteEn ? repEn(res.noteEn) : undefined,
        notePlayId: res.notePlayId ? repEn(res.notePlayId) : undefined,
        extras: res.extras.map((ex) => ({
          ...ex,
          labelJa: repJa(ex.labelJa),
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
      guestLineJa: repJa(step.guestLineJa),
      guestLineId: rep(step.guestLineId),
      guestLinePlayId: step.guestLinePlayId ? repEn(step.guestLinePlayId) : undefined,
      guestLineEn: step.guestLineEn ? repEn(step.guestLineEn) : undefined,
      pmsPromptHintJa: step.pmsPromptHintJa ? repJa(step.pmsPromptHintJa) : undefined,
      pmsPromptHintId: step.pmsPromptHintId ? rep(step.pmsPromptHintId) : undefined,
      pmsPromptHintPlayId: step.pmsPromptHintPlayId
        ? repEn(step.pmsPromptHintPlayId)
        : undefined,
      pmsPromptHintEn: step.pmsPromptHintEn ? repEn(step.pmsPromptHintEn) : undefined,
      choices: step.choices?.map((c) => ({
        ...c,
        textJa: repJa(c.textJa),
        textId: rep(c.textId),
        textPlayId: c.textPlayId ? repEn(c.textPlayId) : undefined,
        textEn: c.textEn ? repEn(c.textEn) : undefined,
        guestReplyJa: c.guestReplyJa ? repJa(c.guestReplyJa) : undefined,
        guestReplyId: c.guestReplyId ? rep(c.guestReplyId) : undefined,
        guestReplyPlayId: c.guestReplyPlayId ? repEn(c.guestReplyPlayId) : undefined,
        guestReplyEn: c.guestReplyEn ? repEn(c.guestReplyEn) : undefined,
        mistakeExplanationJa: c.mistakeExplanationJa
          ? repJa(c.mistakeExplanationJa)
          : undefined,
        mistakeExplanationId: c.mistakeExplanationId
          ? rep(c.mistakeExplanationId)
          : undefined,
        mistakeExplanationPlayId: c.mistakeExplanationPlayId
          ? repEn(c.mistakeExplanationPlayId)
          : undefined,
        mistakeExplanationEn: c.mistakeExplanationEn
          ? repEn(c.mistakeExplanationEn)
          : undefined,
        recommendedJa: c.recommendedJa ? repJa(c.recommendedJa) : undefined,
        recommendedId: c.recommendedId ? rep(c.recommendedId) : undefined,
        recommendedPlayId: c.recommendedPlayId ? repEn(c.recommendedPlayId) : undefined,
        recommendedEn: c.recommendedEn ? repEn(c.recommendedEn) : undefined,
      })),
    })),
    keyPhrases: template.keyPhrases.map((kp) => ({
      ...kp,
      phraseJa: repJa(kp.phraseJa),
      phraseId: rep(kp.phraseId),
      phrasePlayId: kp.phrasePlayId ? repEn(kp.phrasePlayId) : undefined,
      phraseEn: kp.phraseEn ? repEn(kp.phraseEn) : undefined,
      contextJa: kp.contextJa ? repJa(kp.contextJa) : undefined,
      contextId: rep(kp.contextId),
      contextPlayId: kp.contextPlayId ? repEn(kp.contextPlayId) : undefined,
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

function replaceBonusGuestText(
  text: string | undefined,
  oldName: string,
  oldHolder: string,
  profile: GuestProfile,
  mode: 'ja' | 'id' | 'en'
): string | undefined {
  if (!text) return text;
  let out = text;
  const oldTrim = oldName.trim();
  const oldHolderTrim = oldHolder.trim();
  const oldTokens = oldTrim
    .replace(/\([^)]*\)/g, '')
    .trim()
    .split(/\s+/)
    .filter((t) => t.length >= 2);
  const oldParenMatch = oldTrim.match(/\(([^)]+)\)/);
  const oldParenName = oldParenMatch ? oldParenMatch[1].trim() : '';

  const targetDisplay =
    mode === 'ja'
      ? profile.archetype === 'foreign_tourist'
        ? profile.guestNameRuby || profile.surnameJa
        : profile.surnameJa
      : profile.archetype === 'foreign_tourist'
        ? profile.guestName
        : profile.surnamePlain;

  const replacements: Array<[string, string]> = [];
  if (oldHolderTrim && !doGuestNamesMatch(oldHolderTrim, profile.romajiFull)) {
    replacements.push([oldHolderTrim, profile.romajiFull]);
  }
  if (oldTrim && !doGuestNamesMatch(oldTrim, profile.guestName)) {
    replacements.push([oldTrim, mode === 'ja' ? profile.guestNameRuby : profile.guestName]);
  }
  if (oldParenName && !doGuestNamesMatch(oldParenName, profile.guestName)) {
    replacements.push([oldParenName, targetDisplay]);
  }
  for (const tok of oldTokens) {
    if (tok !== profile.surnamePlain && tok !== profile.guestName) {
      replacements.push([tok, targetDisplay]);
    }
  }

  // Apply longest strings first to avoid partial overlaps
  replacements.sort((a, b) => b[0].length - a[0].length);
  for (const [from, to] of replacements) {
    if (from && out.includes(from)) {
      out = out.split(from).join(to);
    }
  }
  return out;
}

export function bindBonusScenarioToProfile(
  candidate: GuestScenario,
  profile: GuestProfile,
  shiftDay: number,
  rng: () => number = Math.random
): GuestScenario {
  const oldName = candidate.guestName || '';
  const oldHolder = candidate.document?.holderName || '';
  const alreadyMatches =
    candidate.guestProfileId === profile.id ||
    doGuestNamesMatch(oldName, profile.guestName);

  const repJa = (txt?: string) =>
    alreadyMatches ? txt ?? '' : replaceBonusGuestText(txt, oldName, oldHolder, profile, 'ja') ?? '';
  const repId = (txt?: string) =>
    alreadyMatches ? txt : replaceBonusGuestText(txt, oldName, oldHolder, profile, 'id');
  const repEn = (txt?: string) =>
    alreadyMatches ? txt : replaceBonusGuestText(txt, oldName, oldHolder, profile, 'en');

  const isTypo = candidate.pmsExpectations?.expectedDiscrepancy === 'NAME_TYPO';
  const docType =
    candidate.document.docType === 'None' ||
    candidate.document.docType === 'ReservationSlip'
      ? candidate.document.docType
      : profile.docType;

  const baseId = candidate.id || 'ai-bonus';
  const bonusSuffix = `-d${shiftDay}-bonus`;

  return {
    ...candidate,
    id: baseId.endsWith(bonusSuffix) ? baseId : `${baseId}${bonusSuffix}`,
    guestProfileId: profile.id,
    gender: profile.gender,
    guestName: profile.guestName,
    guestNameRuby: profile.guestNameRuby,
    archetype: profile.archetype,
    appearance: generateRandomAppearance(
      profile.archetype,
      rng,
      profile.portraitSheet
    ),
    memoSummaryJa: candidate.memoSummaryJa ? repJa(candidate.memoSummaryJa) : undefined,
    memoSummaryId: repId(candidate.memoSummaryId),
    memoSummaryPlayId: repId(candidate.memoSummaryPlayId),
    memoSummaryEn: repEn(candidate.memoSummaryEn),
    document: {
      ...candidate.document,
      docType,
      holderName: profile.romajiFull,
      holderNameRuby: profile.guestNameRuby,
      nationality: profile.nationality,
    },
    initialReservations: candidate.initialReservations.map((res) => ({
      ...res,
      guestName: isTypo ? profile.typoFull : profile.romajiFull,
      guestNameRuby: profile.guestNameRuby,
    })),
    occupiedRoomSetup: candidate.occupiedRoomSetup
      ? {
          ...candidate.occupiedRoomSetup,
          occupantName: profile.romajiFull,
        }
      : undefined,
    steps: candidate.steps.map((step) => ({
      ...step,
      guestLineJa: repJa(step.guestLineJa),
      guestLineId: repId(step.guestLineId) ?? step.guestLineId,
      guestLinePlayId: repId(step.guestLinePlayId),
      guestLineEn: repEn(step.guestLineEn),
      pmsPromptHintJa: step.pmsPromptHintJa ? repJa(step.pmsPromptHintJa) : undefined,
      pmsPromptHintId: repId(step.pmsPromptHintId),
      pmsPromptHintPlayId: repId(step.pmsPromptHintPlayId),
      pmsPromptHintEn: repEn(step.pmsPromptHintEn),
      choices: step.choices?.map((c) => ({
        ...c,
        textJa: repJa(c.textJa),
        textId: repId(c.textId) ?? c.textId,
        textPlayId: repId(c.textPlayId),
        textEn: repEn(c.textEn),
        guestReplyJa: c.guestReplyJa ? repJa(c.guestReplyJa) : undefined,
        guestReplyId: repId(c.guestReplyId),
        guestReplyPlayId: repId(c.guestReplyPlayId),
        guestReplyEn: repEn(c.guestReplyEn),
        mistakeExplanationJa: c.mistakeExplanationJa
          ? repJa(c.mistakeExplanationJa)
          : undefined,
        mistakeExplanationId: repId(c.mistakeExplanationId),
        mistakeExplanationPlayId: repId(c.mistakeExplanationPlayId),
        mistakeExplanationEn: repEn(c.mistakeExplanationEn),
        recommendedJa: c.recommendedJa ? repJa(c.recommendedJa) : undefined,
        recommendedId: repId(c.recommendedId),
        recommendedPlayId: repId(c.recommendedPlayId),
        recommendedEn: repEn(c.recommendedEn),
      })),
    })),
  };
}

export function mergeHybridBonusScenario(
  curated: GuestScenario[],
  bonusCandidates: GuestScenario[] | undefined,
  shiftDay: number,
  rng: () => number = Math.random,
  usedGuestNames: string[] = []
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

  const curatedNames = curated.map((c) => c.guestName);
  const poolMatch = ALL_GUEST_PROFILES.find(
    (p) =>
      (candidate.guestProfileId && p.id === candidate.guestProfileId) ||
      doGuestNamesMatch(candidate.guestName, p.guestName) ||
      doGuestNamesMatch(candidate.guestName, p.romajiFull)
  );

  let selectedProfile: GuestProfile | undefined =
    poolMatch && !curatedNames.some((n) => doGuestNamesMatch(n, poolMatch.guestName))
      ? poolMatch
      : undefined;

  if (!selectedProfile) {
    const preferForeign = candidate.archetype === 'foreign_tourist';
    const picked = selectGuestProfileFromPool({
      preferForeign,
      usedGuestNames: [...usedGuestNames, ...curatedNames],
      excludeShiftNames: curatedNames,
      rng,
    });
    selectedProfile = picked.profile;
  }

  const normalizedBonus = bindBonusScenarioToProfile(
    candidate,
    selectedProfile,
    shiftDay,
    rng
  );

  return {
    scenarios: [...curated, normalizedBonus],
    addedBonus: normalizedBonus,
  };
}

