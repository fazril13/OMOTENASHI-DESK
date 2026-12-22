import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { StaffCounterBar } from '../components/LobbyScene';
import {
  calculateExpectedChange,
  calculateReservationBill,
  createInitialRooms,
  describeNameMismatch,
  doGuestNamesMatch,
  evaluateShiftPerformance,
  isShiftInOvertime,
  prepareShuffledScenarios,
  shouldCompleteShiftAfterGuest,
  shuffleChoices,
  validateCashChange,
  validateRefundAmount,
  validateRoomAssignment,
} from './rules';
import {
  ALL_SCENARIO_TEMPLATES,
  generateDailyShiftBase,
  generateStructuredShiftWithMemory,
} from '../data/scenarios';
import { SCENARIO_ENGLISH_TRANSLATIONS } from '../data/scenarioEnglish';
import { SCENARIO_JAPANESE_COMPANION } from '../data/scenarioJapanese';
import { buildKamusEntries, filterKamusEntries } from '../data/dictionary';
import {
  ALL_GUEST_PROFILES,
  FOREIGN_GUEST_POOL,
  getGuestProfileById,
  GuestProfile,
  JAPANESE_GUEST_POOL,
} from '../data/guestPool';
import {
  getCuratedTemplatesForDailyShift,
  instantiateTemplateWithGuest,
  mergeHybridBonusScenario,
} from '../data/scenarioRandomizer';
import {
  createDefaultDailyProgress,
  getHigherRank,
  isShiftUnlocked,
  recordShiftCompletion,
  sanitizeDailyProgress,
} from './progress';
import {
  getSpeechGenerationId,
  getVoiceParams,
  runStaffThenGuestSequence,
  speakSpeech,
  stopSpeech,
} from '../utils/audio';
import {
  cleanEmbeddedJapaneseTerms,
  DEFAULT_LANGUAGE,
  doesCompanyReceiptMatch,
  formatCompanyReceiptName,
  formatOccupantNameDisplay,
  LANGUAGE_STORAGE_KEY,
  loadSavedLanguage,
  pickLocalizedPrimary,
  saveLanguagePreference,
  t3,
} from '../utils/i18n';
import { stripFurigana } from '../utils/furigana';
import {
  countEnglishWords,
  sanitizeGeneratedScenarios,
} from '../data/aiSanitizer';
import { GuestScenario, HotelRoom, ReservationRecord, TOTAL_DAILY_SHIFTS } from '../types/game';

test('createInitialRooms builds 20 rooms across floors 2 to 6 with non-overlapping pool occupants', () => {
  const rooms = createInitialRooms();
  assert.equal(rooms.length, 20);
  assert.equal(rooms[0].roomNumber, '201');
  assert.equal(rooms[19].roomNumber, '604');

  const poolRomaji = new Set(ALL_GUEST_PROFILES.map((p) => p.romajiFull));
  for (const roomNo of ['203', '304', '502']) {
    const rm = rooms.find((r) => r.roomNumber === roomNo);
    assert.ok(rm && rm.status === 'Occupied', `Room ${roomNo} should be Occupied`);
    assert.ok(
      rm.occupantName && poolRomaji.has(rm.occupantName),
      `Room ${roomNo} occupant ${rm.occupantName} must come from the 34-guest pool`
    );
  }

  const excluded = [
    rooms.find((r) => r.roomNumber === '203')!.occupantName!,
    rooms.find((r) => r.roomNumber === '304')!.occupantName!,
    rooms.find((r) => r.roomNumber === '502')!.occupantName!,
  ];
  const shiftedRooms = createInitialRooms(undefined, excluded);
  for (const roomNo of ['203', '304', '502']) {
    const rm = shiftedRooms.find((r) => r.roomNumber === roomNo);
    assert.ok(rm?.occupantName && !excluded.includes(rm.occupantName));
    assert.ok(poolRomaji.has(rm.occupantName));
  }
});

test('validateRoomAssignment rejects dirty, wrong smoking, and low-floor rooms when high floor requested', () => {
  const cleanHighNonSmoking: HotelRoom = {
    roomNumber: '501',
    floor: 5,
    type: 'Single',
    smoking: '禁煙',
    status: 'Clean',
    isQuiet: true,
    ratePerNight: 9800,
  };
  const lowNonSmoking: HotelRoom = {
    roomNumber: '301',
    floor: 3,
    type: 'Single',
    smoking: '禁煙',
    status: 'Clean',
    isQuiet: true,
    ratePerNight: 9800,
  };
  const dirtyRoom: HotelRoom = {
    roomNumber: '201',
    floor: 2,
    type: 'Single',
    smoking: '禁煙',
    status: 'Dirty',
    isQuiet: true,
    ratePerNight: 9800,
  };

  assert.equal(
    validateRoomAssignment(cleanHighNonSmoking, {
      roomType: 'Single',
      smoking: '禁煙',
      highFloor: true,
      quiet: true,
    }).valid,
    true
  );

  assert.equal(
    validateRoomAssignment(lowNonSmoking, {
      roomType: 'Single',
      smoking: '禁煙',
      highFloor: true,
      quiet: false,
    }).valid,
    false
  );

  assert.equal(
    validateRoomAssignment(dirtyRoom, {
      roomType: 'Single',
      smoking: '禁煙',
      highFloor: false,
      quiet: false,
    }).valid,
    false
  );
});

test('calculateReservationBill and validateCashChange compute accurate JPY totals and change', () => {
  const res: ReservationRecord = {
    id: 'res-1',
    bookingCode: 'HTL-101',
    guestName: 'Test Guest',
    roomType: 'Single',
    smoking: '禁煙',
    nights: 2,
    highFloorRequested: false,
    quietRequested: false,
    checkInStatus: 'Pending',
    prepaid: false,
    extras: [{ labelJa: '朝食', labelId: 'Sarapan', amount: 1500 }],
  };

  const bill = calculateReservationBill(res, 9800);
  assert.equal(bill.roomSubtotal, 19600);
  assert.equal(bill.extrasSubtotal, 1500);
  assert.equal(bill.total, 21100);

  assert.equal(calculateExpectedChange(21100, 25000), 3900);
  assert.equal(validateCashChange(21100, 25000, 3900).valid, true);
  assert.equal(validateCashChange(21100, 25000, 4000).valid, false);

  const hakubaRes: ReservationRecord = {
    ...res,
    roomType: 'Double',
    customNightRate: 80000,
    extras: [{ labelJa: 'デポジット', labelId: 'Deposit', amount: 40000 }],
  };
  const hakubaBill = calculateReservationBill(hakubaRes, 14500);
  assert.equal(hakubaBill.roomSubtotal, 160000);
  assert.equal(hakubaBill.extrasSubtotal, 40000);
  assert.equal(hakubaBill.total, 200000);

  assert.equal(validateRefundAmount(-25000, 25000).valid, true);
  assert.equal(validateRefundAmount(-25000, 15000).valid, false);
});

test('evaluateShiftPerformance assigns Rank S only for high accuracy and full completion', () => {
  const evaluation = evaluateShiftPerformance({
    shiftDay: 1,
    mode: 'structured',
    guestsServed: 6,
    totalGuests: 6,
    reputation: 96,
    keigoCorrect: 10,
    keigoTotal: 10,
    pmsCorrect: 8,
    pmsTotal: 8,
    timeRemainingSec: 180,
    totalShiftSec: 360,
    mistakes: [],
    learnedPhrases: [],
  });

  assert.equal(evaluation.rank, 'S');
  assert.equal(evaluation.keigoScore, 100);
  assert.equal(evaluation.pmsScore, 100);

  // Verify rebalanced weights: 0.30 Keigo + 0.32 PMS + 0.28 Satisfaction + 0.10 Speed
  const weightedCheck = evaluateShiftPerformance({
    shiftDay: 1,
    mode: 'structured',
    guestsServed: 6,
    totalGuests: 6,
    reputation: 90,
    keigoCorrect: 8,
    keigoTotal: 10, // 80
    pmsCorrect: 10,
    pmsTotal: 10, // 100
    timeRemainingSec: 180,
    totalShiftSec: 360, // speedScore = 85
    mistakes: [],
    learnedPhrases: [],
  });
  // 80*0.30 + 100*0.32 + 90*0.28 + 85*0.10 = 24 + 32 + 25.2 + 8.5 = 89.7 -> 90 (Rank S)
  assert.equal(weightedCheck.overallScore, 90);
  assert.equal(weightedCheck.rank, 'S');
});

test('shuffleChoices uses Fisher-Yates without mutating input and distributes positions across A/B/C', () => {
  const original = ['A', 'B', 'C'];
  const counts: Record<number, number> = { 0: 0, 1: 0, 2: 0 };

  for (let i = 0; i < 300; i++) {
    const shuffled = shuffleChoices(original);
    assert.equal(shuffled.length, 3);
    assert.deepEqual([...shuffled].sort(), ['A', 'B', 'C']);
    counts[shuffled.indexOf('A')] += 1;
  }

  assert.deepEqual(original, ['A', 'B', 'C']);
  for (const idx of [0, 1, 2]) {
    assert.ok(counts[idx] > 50, `Expected slot ${idx} > 50, got ${counts[idx]}`);
  }
});

test('all 28 scenario templates have 3 realistic choices with 1 isCorrect, valid activeReservationId, and matching clean rooms', () => {
  assert.equal(ALL_SCENARIO_TEMPLATES.length, 28);
  const initialRooms = createInitialRooms();

  for (const scn of ALL_SCENARIO_TEMPLATES) {
    if (scn.activeReservationId) {
      assert.ok(
        scn.initialReservations.some((r) => r.id === scn.activeReservationId),
        `activeReservationId "${scn.activeReservationId}" missing from initialReservations in ${scn.id}`
      );
    }
    const pmsSteps = scn.steps.filter((s) => s.waitFor === 'pms');
    const requiresRoomPick = pmsSteps.some((s) =>
      (s.requiredPmsActions ?? []).some(
        (a) => a === 'ASSIGN_ROOM' || a === 'CHANGE_ROOM'
      )
    );

    if (requiresRoomPick) {
      const matchingRooms = initialRooms.filter(
        (r) =>
          r.roomNumber !== scn.occupiedRoomSetup?.roomNumber &&
          validateRoomAssignment(r, scn.pmsExpectations).valid
      );
      assert.ok(
        matchingRooms.length >= 1,
        `No valid clean room for template ${scn.id} (${JSON.stringify(scn.pmsExpectations)})`
      );
    }

    for (const step of scn.steps) {
      if (step.waitFor === 'dialogue') {
        assert.equal(step.choices?.length, 3, `Expected 3 choices in ${scn.id}/${step.id}`);
        const correctOnes = step.choices!.filter((c) => c.isCorrect);
        assert.equal(correctOnes.length, 1, `Expected 1 isCorrect in ${scn.id}/${step.id}`);
        for (const choice of step.choices!) {
          if (choice.isCorrect) {
            assert.ok(
              choice.reputationDelta === 1 ||
                choice.reputationDelta === 2 ||
                choice.reputationDelta === 3,
              `Expected +1/+2/+3 REP for correct choice ${scn.id}/${choice.id}, got ${choice.reputationDelta}`
            );
          } else {
            assert.ok(
              choice.reputationDelta <= -8 && choice.reputationDelta >= -12,
              `Expected -8..-12 REP penalty for wrong choice ${scn.id}/${choice.id}, got ${choice.reputationDelta}`
            );
          }
          assert.ok(
            choice.guestReplyJa && choice.guestReplyJa.trim().length > 0,
            `Missing guestReplyJa in ${scn.id}/${step.id}/${choice.id}`
          );
          assert.ok(
            choice.guestReplyId && choice.guestReplyId.trim().length > 0,
            `Missing guestReplyId in ${scn.id}/${step.id}/${choice.id}`
          );
        }
        for (const wrong of step.choices!.filter((c) => !c.isCorrect)) {
          assert.ok(wrong.mistakeExplanationId, `Missing mistakeExplanationId in ${scn.id}/${wrong.id}`);
        }
      }
    }
  }

  const shuffled = prepareShuffledScenarios(ALL_SCENARIO_TEMPLATES);
  const firstPositions = new Set(
    shuffled.flatMap((s) =>
      s.steps
        .filter((st) => st.choices)
        .map((st) => st.choices!.findIndex((c) => c.isCorrect))
    )
  );
  assert.ok(firstPositions.size > 1, 'Correct answers should not always stay in index 0');
});

test('all 28 templates enforce Staff-led calculation steps, silent post-PMS closing cues, and no premature thank-you', () => {
  for (const scn of ALL_SCENARIO_TEMPLATES) {
    const pmsIndex = scn.steps.findIndex((s) => s.waitFor === 'pms');
    assert.ok(pmsIndex >= 1, `Expected PMS step after opening in ${scn.id}`);

    if (scn.pmsExpectations.paymentRequired) {
      const prePmsStep = scn.steps[pmsIndex - 1];
      assert.equal(
        prePmsStep.stepRole,
        'calculation',
        `Expected calculation step immediately before PMS in payment scenario ${scn.id}`
      );
      assert.equal(prePmsStep.waitFor, 'dialogue');
    }

    const postPmsSteps = scn.steps.slice(pmsIndex + 1);
    assert.ok(postPmsSteps.length >= 1, `Expected closing dialogue after PMS in ${scn.id}`);
    const firstClosingStep = postPmsSteps[0];
    assert.equal(
      firstClosingStep.guestWaitingCueOnly,
      true,
      `Expected guestWaitingCueOnly=true on post-PMS closing step in ${scn.id}`
    );
    for (const closingStep of postPmsSteps) {
      assert.equal(closingStep.waitFor, 'dialogue');
      assert.equal(
        closingStep.stepRole,
        'closing',
        `Expected stepRole='closing' on post-PMS step ${closingStep.id} in ${scn.id}`
      );
      assert.equal(
        /ありがとう|サンキュー|感謝|thank|terima kasih/i.test(
          `${closingStep.guestLineJa} ${closingStep.guestLineEn ?? ''} ${closingStep.guestLineId}`
        ),
        false,
        `Closing guest cue must NOT thank before Staff speaks in ${scn.id}/${closingStep.id}: "${closingStep.guestLineJa}"`
      );
    }
  }
});

test('generateStructuredShiftWithMemory prevents guest and template repeats across consecutive shifts', () => {
  const shift1 = generateStructuredShiftWithMemory({ shiftDay: 1 });
  const shift2 = generateStructuredShiftWithMemory({
    shiftDay: 2,
    usedGuestNames: shift1.nextUsedGuestNames,
    recentTemplateIds: shift1.nextRecentTemplateIds,
  });
  const shift3 = generateStructuredShiftWithMemory({
    shiftDay: 3,
    usedGuestNames: shift2.nextUsedGuestNames,
    recentTemplateIds: shift2.nextRecentTemplateIds,
  });

  const names1 = new Set(shift1.scenarios.map((s) => s.guestName));
  const names2 = new Set(shift2.scenarios.map((s) => s.guestName));
  const names3 = new Set(shift3.scenarios.map((s) => s.guestName));

  assert.equal(names1.size, 6);
  assert.equal(names2.size, 6);
  assert.equal(names3.size, 6);

  for (const n of names2) {
    assert.equal(names1.has(n), false, `Guest repeated in Shift 2: ${n}`);
  }
  for (const n of names3) {
    assert.equal(names1.has(n) || names2.has(n), false, `Guest repeated in Shift 3: ${n}`);
  }

  const t1 = new Set(shift1.scenarios.map((s) => s.templateId));
  const t2 = new Set(shift2.scenarios.map((s) => s.templateId));
  const t3 = new Set(shift3.scenarios.map((s) => s.templateId));

  for (const id of t2) {
    assert.equal(t1.has(id), false, `Template repeated in Shift 2: ${id}`);
  }
  for (const id of t3) {
    assert.equal(t2.has(id), false, `Template repeated back-to-back in Shift 3: ${id}`);
  }
});

test('isShiftInOvertime and shouldCompleteShiftAfterGuest allow finishing current guest at 00:00 then end shift', () => {
  assert.equal(isShiftInOvertime(1), false);
  assert.equal(isShiftInOvertime(0), true);

  // Mid-shift with time left: continue to next guest
  assert.equal(shouldCompleteShiftAfterGuest(1, 6, 45), false);
  // Final guest finished even with time left: end shift
  assert.equal(shouldCompleteShiftAfterGuest(6, 6, 45), true);
  // Overtime guest just finished at 00:00: end shift immediately instead of spawning guest 2
  assert.equal(shouldCompleteShiftAfterGuest(1, 6, 0), true);
});

test('getVoiceParams differentiates Front Office staff from guest archetypes', () => {
  const staff = getVoiceParams('staff');
  const salaryman = getVoiceParams('guest', 'salaryman');
  const elderly = getVoiceParams('guest', 'elderly_traveler');
  assert.notEqual(staff.pitch, salaryman.pitch);
  assert.notEqual(staff.pitch, elderly.pitch);
});

test('buildKamusEntries aggregates scenario, PMS, and AI vocabulary with category & keyword filtering', () => {
  const baseEntries = buildKamusEntries();
  const categories = new Set(baseEntries.map((e) => e.category));
  assert.equal(categories.has('Keigo & Staff'), true);
  assert.equal(categories.has('Check-in / Check-out'), true);
  assert.equal(categories.has('Room & PMS'), true);
  assert.equal(categories.has('Trouble & Complaint'), true);

  const receiptHits = filterKamusEntries(baseEntries, '領収書', 'Semua');
  assert.ok(receiptHits.length >= 1);
  const passportHits = filterKamusEntries(baseEntries, 'paspor', 'Semua');
  assert.ok(passportHits.length >= 1);

  const aiScenario: GuestScenario = {
    ...ALL_SCENARIO_TEMPLATES[0],
    id: 'ai-shift-custom-1',
    keyPhrases: [
      {
        phraseJa: 'スキー場[じょう]送迎[そうげい]バス',
        phraseId: 'Bus antar-jemput area ski Hakuba',
        contextId: 'Layanan tamu resor musim dingin',
      },
    ],
  };
  const withAi = buildKamusEntries([aiScenario]);
  const aiEntry = withAi.find((e) => e.wordJa.includes('送迎'));
  assert.ok(aiEntry, 'Expected AI-encountered vocabulary entry in Kamus');
  assert.equal(aiEntry?.source, 'ai');
});

test('runStaffThenGuestSequence speaks Staff first, waits 300-500ms pause, then reveals & speaks Guest', () => {
  const events: string[] = [];
  const scheduledTimers: Array<() => void> = [];
  let capturedPauseMs = 0;

  const mockSpeak = (
    text: string,
    _enabled: boolean,
    opts: { role?: 'staff' | 'guest'; onEnd?: () => void } = {}
  ) => {
    events.push(`speak:${opts.role}:${text}`);
    opts.onEnd?.();
  };

  const mockSetTimeout = (cb: () => void, ms: number) => {
    events.push(`pause:${ms}`);
    capturedPauseMs = ms;
    scheduledTimers.push(cb);
    return scheduledTimers.length;
  };

  runStaffThenGuestSequence(
    {
      staffPlainText: 'かしこまりました。少々お待ちくださいませ。',
      guestPlainText: 'はい、お願いいたします。',
      ttsEnabled: true,
      archetype: 'salaryman',
      pauseMs: 400,
      onGuestTurnReady: () => {
        events.push('guestTurnReady');
      },
      onAllComplete: () => {
        events.push('allComplete');
      },
    },
    mockSpeak as typeof import('../utils/audio').speakJapanese,
    mockSetTimeout
  );

  // Immediately after Staff finishes, Guest must NOT have spoken yet — pause must still be pending!
  assert.deepEqual(events, [
    'speak:staff:かしこまりました。少々お待ちくださいませ。',
    'pause:400',
  ]);
  assert.ok(capturedPauseMs >= 300 && capturedPauseMs <= 500);
  assert.equal(scheduledTimers.length, 1);

  // Flush the 400ms natural pause
  scheduledTimers[0]();

  assert.deepEqual(events, [
    'speak:staff:かしこまりました。少々お待ちくださいませ。',
    'pause:400',
    'guestTurnReady',
    'speak:guest:はい、お願いいたします。',
    'allComplete',
  ]);
});

test('guest pool contains exactly 34 profiles (24 Japanese 11/13/0 split + 10 international) with unique metadata and disk assets', () => {
  assert.equal(JAPANESE_GUEST_POOL.length, 24);
  assert.equal(FOREIGN_GUEST_POOL.length, 10);
  assert.equal(ALL_GUEST_PROFILES.length, 34);

  const jpArchetypeCounts = JAPANESE_GUEST_POOL.reduce<Record<string, number>>((acc, p) => {
    acc[p.archetype] = (acc[p.archetype] ?? 0) + 1;
    return acc;
  }, {});
  assert.equal(jpArchetypeCounts.salaryman, 11);
  assert.equal(jpArchetypeCounts.business_woman, 13);
  assert.equal(jpArchetypeCounts.elderly_traveler ?? 0, 0);

  for (const p of FOREIGN_GUEST_POOL) {
    assert.equal(p.archetype, 'foreign_tourist');
  }

  const ids = new Set(ALL_GUEST_PROFILES.map((p) => p.id));
  const names = new Set(ALL_GUEST_PROFILES.map((p) => p.guestName));
  const rubies = new Set(ALL_GUEST_PROFILES.map((p) => p.guestNameRuby));
  const romajis = new Set(ALL_GUEST_PROFILES.map((p) => p.romajiFull));
  const typos = new Set(ALL_GUEST_PROFILES.map((p) => p.typoFull));
  const sheetUrls = new Set(ALL_GUEST_PROFILES.map((p) => p.portraitSheet?.sheetUrl));
  const companies = JAPANESE_GUEST_POOL.map((p) => p.companyName).filter(Boolean);
  assert.equal(ids.size, 34);
  assert.equal(names.size, 34);
  assert.equal(rubies.size, 34);
  assert.equal(romajis.size, 34);
  assert.equal(typos.size, 34);
  assert.equal(sheetUrls.size, 34);
  assert.equal(new Set(companies).size, companies.length);

  const customProfiles = ALL_GUEST_PROFILES.filter((p) => p.portraitSheet?.sheetUrl);
  assert.equal(customProfiles.length, 34);

  for (const p of ALL_GUEST_PROFILES) {
    assert.ok(p.gender === 'male' || p.gender === 'female');
    assert.equal(getGuestProfileById(p.id)?.guestName, p.guestName);
    if (p.portraitSheet?.sheetUrl) {
      const diskPath = path.resolve(
        process.cwd(),
        'public',
        p.portraitSheet.sheetUrl.replace(/^\/+/, '')
      );
      assert.equal(fs.existsSync(diskPath), true, `Missing portrait asset on disk: ${diskPath}`);
    }
  }

  // Verify Hirai Momo & Tanaka Anna custom 2x2 portraitSheet mappings and SVG fallback preservation
  const momo = getGuestProfileById('jp-09');
  assert.ok(momo);
  assert.equal(momo.guestName, '平井 桃 (Hirai Momo)');
  assert.equal(momo.gender, 'female');
  assert.equal(momo.archetype, 'business_woman');
  assert.equal(momo.portraitSheet?.sheetUrl, '/assets/aistudio/Hirai_Momo_dedcbf59.png');
  assert.deepEqual(momo.portraitSheet?.quadrants, ['neutral', 'happy', 'confused', 'angry']);

  const anna = getGuestProfileById('jp-11');
  assert.ok(anna);
  assert.equal(anna.guestName, '田中 安奈 (Tanaka Anna)');
  assert.equal(anna.gender, 'female');
  assert.equal(anna.archetype, 'business_woman');
  assert.equal(anna.portraitSheet?.sheetUrl, '/assets/aistudio/Tanaka_Anna_358a2a24.png');
  assert.deepEqual(anna.portraitSheet?.quadrants, ['neutral', 'happy', 'confused', 'angry']);

  const gojo = getGuestProfileById('jp-12');
  assert.ok(gojo);
  assert.equal(gojo.guestName, '五条 悟 (Gojo Satoru)');
  assert.equal(gojo.gender, 'male');
  assert.equal(gojo.archetype, 'salaryman');
  assert.equal(gojo.portraitSheet?.sheetUrl, '/assets/aistudio/Gojo_Satoru_9f0d3c4e.png');
  assert.deepEqual(gojo.portraitSheet?.quadrants, ['neutral', 'happy', 'confused', 'angry']);

  const sana = getGuestProfileById('jp-15');
  assert.ok(sana);
  assert.equal(sana.guestName, '湊﨑 紗夏 (Minatozaki Sana)');
  assert.equal(sana.gender, 'female');
  assert.equal(sana.archetype, 'business_woman');
  assert.equal(sana.portraitSheet?.sheetUrl, '/assets/aistudio/Minatozaki_Sana_596a91f5.png');
  assert.deepEqual(sana.portraitSheet?.quadrants, ['neutral', 'happy', 'confused', 'angry']);

  const genji = getGuestProfileById('jp-14');
  assert.ok(genji);
  assert.equal(genji.guestName, '滝谷 源治 (Takiya Genji)');
  assert.equal(genji.gender, 'male');
  assert.equal(genji.archetype, 'salaryman');
  assert.equal(genji.portraitSheet?.sheetUrl, '/assets/aistudio/Takiya_Genji_60a8d0fb.png');
  assert.deepEqual(genji.portraitSheet?.quadrants, ['neutral', 'happy', 'confused', 'angry']);

  const nobita = getGuestProfileById('jp-16');
  assert.ok(nobita);
  assert.equal(nobita.guestName, '野比 のび太 (Nobi Nobita)');
  assert.equal(nobita.gender, 'male');
  assert.equal(nobita.archetype, 'salaryman');
  assert.equal(nobita.portraitSheet?.sheetUrl, '/assets/aistudio/Nobi_Nobita_14150dc2.png');
  assert.deepEqual(nobita.portraitSheet?.quadrants, ['neutral', 'happy', 'confused', 'angry']);

  const asa = getGuestProfileById('jp-06');
  assert.ok(asa);
  assert.equal(asa.guestName, '榎並 杏紗 (Enami Asa)');
  assert.equal(asa.gender, 'female');
  assert.equal(asa.archetype, 'business_woman');
  assert.equal(asa.portraitSheet?.sheetUrl, '/assets/aistudio/Enami_Asa_606c5ae1.png');
  assert.deepEqual(asa.portraitSheet?.quadrants, ['neutral', 'happy', 'confused', 'angry']);

  const mio = getGuestProfileById('jp-17');
  assert.ok(mio);
  assert.equal(mio.guestName, '今田 美桜 (Imada Mio)');
  assert.equal(mio.gender, 'female');
  assert.equal(mio.archetype, 'business_woman');
  assert.equal(mio.portraitSheet?.sheetUrl, '/assets/aistudio/Imada_Mio_e915e175.png');
  assert.deepEqual(mio.portraitSheet?.quadrants, ['neutral', 'happy', 'confused', 'angry']);

  const natsuki = getGuestProfileById('jp-02');
  assert.ok(natsuki);
  assert.equal(natsuki.guestName, '出口 夏希 (Deguchi Natsuki)');
  assert.equal(natsuki.gender, 'female');
  assert.equal(natsuki.archetype, 'business_woman');
  assert.equal(natsuki.portraitSheet?.sheetUrl, '/assets/aistudio/Deguchi_Natsuki_3d9831da.png');
  assert.deepEqual(natsuki.portraitSheet?.quadrants, ['neutral', 'happy', 'confused', 'angry']);

  const minami = getGuestProfileById('jp-04');
  assert.ok(minami);
  assert.equal(minami.guestName, '浜辺 美波 (Hamabe Minami)');
  assert.equal(minami.gender, 'female');
  assert.equal(minami.archetype, 'business_woman');
  assert.equal(minami.portraitSheet?.sheetUrl, '/assets/aistudio/Hamabe_Minami_fac13f3c.png');
  assert.deepEqual(minami.portraitSheet?.quadrants, ['neutral', 'happy', 'confused', 'angry']);

  const kazuha = getGuestProfileById('jp-08');
  assert.ok(kazuha);
  assert.equal(kazuha.guestName, '中村 一葉 (Nakamura Kazuha)');
  assert.equal(kazuha.gender, 'female');
  assert.equal(kazuha.archetype, 'business_woman');
  assert.equal(kazuha.portraitSheet?.sheetUrl, '/assets/aistudio/Nakamura_Kazuha_1309ccfa.png');
  assert.deepEqual(kazuha.portraitSheet?.quadrants, ['neutral', 'happy', 'confused', 'angry']);

  const nanami = getGuestProfileById('jp-10');
  assert.ok(nanami);
  assert.equal(nanami.guestName, '七海 建人 (Nanami Kento)');
  assert.equal(nanami.gender, 'male');
  assert.equal(nanami.archetype, 'salaryman');
  assert.equal(nanami.portraitSheet?.sheetUrl, '/assets/aistudio/Nanami_Kento_000724ff.png');
  assert.deepEqual(nanami.portraitSheet?.quadrants, ['neutral', 'happy', 'confused', 'angry']);

  const messi = getGuestProfileById('intl-05');
  assert.ok(messi);
  assert.equal(messi.guestName, 'Lionel Messi');
  assert.equal(messi.gender, 'male');
  assert.equal(messi.archetype, 'foreign_tourist');
  assert.equal(messi.nationality, 'Argentina');
  assert.equal(messi.portraitSheet?.sheetUrl, '/assets/aistudio/Lionel_Messi_8beede87.png');
  assert.deepEqual(messi.portraitSheet?.quadrants, ['neutral', 'happy', 'confused', 'angry']);

  const ronaldo = getGuestProfileById('intl-06');
  assert.ok(ronaldo);
  assert.equal(ronaldo.guestName, 'Cristiano Ronaldo');
  assert.equal(ronaldo.gender, 'male');
  assert.equal(ronaldo.archetype, 'foreign_tourist');
  assert.equal(ronaldo.nationality, 'Portugal');
  assert.equal(ronaldo.portraitSheet?.sheetUrl, '/assets/aistudio/Cristiano_Ronaldo_72d9064d.png');
  assert.deepEqual(ronaldo.portraitSheet?.quadrants, ['neutral', 'happy', 'confused', 'angry']);

  const karina = getGuestProfileById('intl-09');
  assert.ok(karina);
  assert.equal(karina.guestName, 'Karina');
  assert.equal(karina.gender, 'female');
  assert.equal(karina.archetype, 'foreign_tourist');
  assert.equal(karina.nationality, 'South Korea');
  assert.equal(karina.portraitSheet?.sheetUrl, '/assets/aistudio/Karina_489df579.png');
  assert.deepEqual(karina.portraitSheet?.quadrants, ['neutral', 'happy', 'confused', 'angry']);

  const jimin = getGuestProfileById('intl-10');
  assert.ok(jimin);
  assert.equal(jimin.guestName, 'Yu Jimin');
  assert.equal(jimin.gender, 'female');
  assert.equal(jimin.archetype, 'foreign_tourist');
  assert.equal(jimin.nationality, 'South Korea');
  assert.equal(jimin.portraitSheet?.sheetUrl, '/assets/aistudio/Yu_Jimin_5592cbcd.png');
  assert.deepEqual(jimin.portraitSheet?.quadrants, ['neutral', 'happy', 'confused', 'angry']);

  const onizuka = getGuestProfileById('jp-03');
  assert.ok(onizuka);
  assert.equal(onizuka.guestName, '鬼塚 英吉 (Onizuka Eikichi)');
  assert.equal(onizuka.gender, 'male');
  assert.equal(onizuka.archetype, 'salaryman');
  assert.equal(onizuka.portraitSheet?.sheetUrl, '/assets/aistudio/Onizuka_Eikichi_27ec529c.png');
  assert.deepEqual(onizuka.portraitSheet?.quadrants, ['neutral', 'happy', 'confused', 'angry']);

  const sakamoto = getGuestProfileById('jp-05');
  assert.ok(sakamoto);
  assert.equal(sakamoto.guestName, '坂本 太郎 (Sakamoto Taro)');
  assert.equal(sakamoto.gender, 'male');
  assert.equal(sakamoto.archetype, 'salaryman');
  assert.equal(sakamoto.portraitSheet?.sheetUrl, '/assets/aistudio/Sakamoto_Taro_a3876ccf.png');
  assert.deepEqual(sakamoto.portraitSheet?.quadrants, ['neutral', 'happy', 'confused', 'angry']);

  const marin = getGuestProfileById('jp-13');
  assert.ok(marin);
  assert.equal(marin.guestName, '喜多川 海夢 (Kitagawa Marin)');
  assert.equal(marin.gender, 'female');
  assert.equal(marin.archetype, 'business_woman');
  assert.equal(marin.portraitSheet?.sheetUrl, '/assets/aistudio/Kitagawa_Marin_0016df55.png');
  assert.deepEqual(marin.portraitSheet?.quadrants, ['neutral', 'happy', 'confused', 'angry']);

  const annaSolo = getGuestProfileById('jp-23');
  assert.ok(annaSolo);
  assert.equal(annaSolo.guestName, '杏奈 (Anna)');
  assert.equal(annaSolo.gender, 'female');
  assert.equal(annaSolo.archetype, 'business_woman');
  assert.equal(annaSolo.portraitSheet?.sheetUrl, '/assets/aistudio/Anna_8875f935.png');
  assert.deepEqual(annaSolo.portraitSheet?.quadrants, ['neutral', 'happy', 'confused', 'angry']);
  assert.notEqual(annaSolo.id, anna.id);
  assert.notEqual(annaSolo.guestName, anna.guestName);

  const hemsworth = getGuestProfileById('intl-01');
  assert.ok(hemsworth);
  assert.equal(hemsworth.guestName, 'Chris Hemsworth');
  assert.equal(hemsworth.gender, 'male');
  assert.equal(hemsworth.archetype, 'foreign_tourist');
  assert.equal(hemsworth.nationality, 'Australia');
  assert.equal(hemsworth.portraitSheet?.sheetUrl, '/assets/aistudio/Chris_Hemsworth_78e0b05d.png');
  assert.deepEqual(hemsworth.portraitSheet?.quadrants, ['neutral', 'happy', 'confused', 'angry']);

  const windah = getGuestProfileById('intl-03');
  assert.ok(windah);
  assert.equal(windah.guestName, 'Windah Basudara');
  assert.equal(windah.gender, 'male');
  assert.equal(windah.archetype, 'foreign_tourist');
  assert.equal(windah.nationality, 'Indonesia');
  assert.equal(windah.portraitSheet?.sheetUrl, '/assets/aistudio/Windah_Basudara_9699a175.png');
  assert.deepEqual(windah.portraitSheet?.quadrants, ['neutral', 'happy', 'confused', 'angry']);

  const wick = getGuestProfileById('intl-07');
  assert.ok(wick);
  assert.equal(wick.guestName, 'John Wick');
  assert.equal(wick.gender, 'male');
  assert.equal(wick.archetype, 'foreign_tourist');
  assert.equal(wick.nationality, 'Belarus');
  assert.equal(wick.portraitSheet?.sheetUrl, '/assets/aistudio/John_Wick_c22a3731.png');
  assert.deepEqual(wick.portraitSheet?.quadrants, ['neutral', 'happy', 'confused', 'angry']);

  const miawaug = getGuestProfileById('intl-08');
  assert.ok(miawaug);
  assert.equal(miawaug.guestName, 'Miawaug');
  assert.equal(miawaug.gender, 'male');
  assert.equal(miawaug.archetype, 'foreign_tourist');
  assert.equal(miawaug.nationality, 'Indonesia');
  assert.equal(miawaug.portraitSheet?.sheetUrl, '/assets/aistudio/Miawaug_1b4b090e.png');
  assert.deepEqual(miawaug.portraitSheet?.quadrants, ['neutral', 'happy', 'confused', 'angry']);

  const yuji = getGuestProfileById('jp-01');
  assert.ok(yuji);
  assert.equal(yuji.guestName, '虎杖 悠仁 (Itadori Yuji)');
  assert.equal(yuji.gender, 'male');
  assert.equal(yuji.archetype, 'salaryman');
  assert.equal(yuji.portraitSheet?.sheetUrl, '/assets/aistudio/Itadori_Yuji_8e8f267f.png');

  const dazai = getGuestProfileById('jp-07');
  assert.ok(dazai);
  assert.equal(dazai.guestName, '太宰 治 (Dazai Osamu)');
  assert.equal(dazai.gender, 'male');
  assert.equal(dazai.archetype, 'salaryman');
  assert.equal(dazai.portraitSheet?.sheetUrl, '/assets/aistudio/Dazai_Osamu_50a02fd9.png');

  const miku = getGuestProfileById('jp-18');
  assert.ok(miku);
  assert.equal(miku.guestName, '中野 三玖 (Nakano Miku)');
  assert.equal(miku.gender, 'female');
  assert.equal(miku.archetype, 'business_woman');
  assert.equal(miku.portraitSheet?.sheetUrl, '/assets/aistudio/Nakano_Miku_5ee7c27a.png');

  const mai = getGuestProfileById('jp-19');
  assert.ok(mai);
  assert.equal(mai.guestName, '桜島 麻衣 (Sakurajima Mai)');
  assert.equal(mai.gender, 'female');
  assert.equal(mai.archetype, 'business_woman');
  assert.equal(mai.portraitSheet?.sheetUrl, '/assets/aistudio/Sakurajima_Mai_3b769f5c.png');

  const taki = getGuestProfileById('jp-20');
  assert.ok(taki);
  assert.equal(taki.guestName, '立花 瀧 (Tachibana Taki)');
  assert.equal(taki.gender, 'male');
  assert.equal(taki.archetype, 'salaryman');
  assert.equal(taki.portraitSheet?.sheetUrl, '/assets/aistudio/Tachibana_Taki_04511621.png');
  assert.deepEqual(taki.portraitSheet?.quadrants, ['neutral', 'happy', 'confused', 'angry']);

  const saitama = getGuestProfileById('jp-21');
  assert.ok(saitama);
  assert.equal(saitama.guestName, '埼玉 (Saitama)');
  assert.equal(saitama.gender, 'male');
  assert.equal(saitama.archetype, 'salaryman');
  assert.equal(saitama.portraitSheet?.sheetUrl, '/assets/aistudio/Saitama_9e08f027.png');
  assert.deepEqual(saitama.portraitSheet?.quadrants, ['neutral', 'happy', 'confused', 'angry']);

  const kanbe = getGuestProfileById('jp-22');
  assert.ok(kanbe);
  assert.equal(kanbe.guestName, '神戸 大助 (Kanbe Daisuke)');
  assert.equal(kanbe.gender, 'male');
  assert.equal(kanbe.archetype, 'salaryman');
  assert.equal(kanbe.portraitSheet?.sheetUrl, '/assets/aistudio/Kanbe_Daisuke_7d1aa1b8.png');
  assert.deepEqual(kanbe.portraitSheet?.quadrants, ['neutral', 'happy', 'confused', 'angry']);

  const kanna = getGuestProfileById('jp-24');
  assert.ok(kanna);
  assert.equal(kanna.guestName, '橋本 環奈 (Hashimoto Kanna)');
  assert.equal(kanna.gender, 'female');
  assert.equal(kanna.archetype, 'business_woman');
  assert.equal(kanna.portraitSheet?.sheetUrl, '/assets/aistudio/Hashimoto_Kanna_baefd148.png');
  assert.deepEqual(kanna.portraitSheet?.quadrants, ['neutral', 'happy', 'confused', 'angry']);

  const yeji = getGuestProfileById('intl-02');
  assert.ok(yeji);
  assert.equal(yeji.guestName, 'Hwang Ye-ji');
  assert.equal(yeji.gender, 'female');
  assert.equal(yeji.archetype, 'foreign_tourist');
  assert.equal(yeji.nationality, 'South Korea');
  assert.equal(yeji.portraitSheet?.sheetUrl, '/assets/aistudio/Hwang_Ye-ji_f2824dd8.png');
  assert.deepEqual(yeji.portraitSheet?.quadrants, ['neutral', 'happy', 'confused', 'angry']);

  const johan = getGuestProfileById('intl-04');
  assert.ok(johan);
  assert.equal(johan.guestName, 'Johan Liebert');
  assert.equal(johan.gender, 'male');
  assert.equal(johan.archetype, 'foreign_tourist');
  assert.equal(johan.nationality, 'Germany');
  assert.equal(johan.portraitSheet?.sheetUrl, '/assets/aistudio/Johan_Liebert_31f639a6.png');
  assert.deepEqual(johan.portraitSheet?.quadrants, ['neutral', 'happy', 'confused', 'angry']);

  // Verify synthetic fallback profile keeps portraitSheet undefined so SVG pixel sprite fallback stays intact
  const syntheticFallback: GuestProfile = {
    id: 'fallback-test',
    gender: 'male',
    guestName: 'テスト 太郎 (Test Taro)',
    guestNameRuby: 'テスト 太郎[たろう]',
    surnameJa: 'テスト',
    surnamePlain: 'Test',
    romajiFull: 'TEST TARO',
    typoFull: 'TEST TAROO',
    archetype: 'salaryman',
    nationality: 'Japan',
    docType: 'DriverLicense',
  };
  const fallbackInstantiated = instantiateTemplateWithGuest(
    ALL_SCENARIO_TEMPLATES[0],
    syntheticFallback,
    1,
    0
  );
  assert.equal(fallbackInstantiated.appearance?.portraitSheet, undefined);

  // Custom portraitSheet profile forwards its 2x2 metadata into scenario appearance
  const customInstantiated = instantiateTemplateWithGuest(
    ALL_SCENARIO_TEMPLATES[0],
    momo,
    1,
    1
  );
  assert.equal(customInstantiated.guestProfileId, 'jp-09');
  assert.equal(customInstantiated.gender, 'female');
  assert.equal(
    customInstantiated.appearance?.portraitSheet?.sheetUrl,
    '/assets/aistudio/Hirai_Momo_dedcbf59.png'
  );
  assert.equal(customInstantiated.appearance?.portraitSheet?.layout, '2x2');
});

test('doGuestNamesMatch handles case, whitespace, swapped first/last order, mononyms, hyphenated names, and catches real typos', () => {
  assert.equal(doGuestNamesMatch('Lionel Messi', 'MESSI LIONEL'), true);
  assert.equal(doGuestNamesMatch('  sana   minatozaki ', 'MINATOZAKI SANA'), true);
  assert.equal(doGuestNamesMatch('平井 桃 (Hirai Momo)', 'HIRAI MOMO'), true);
  assert.equal(doGuestNamesMatch('Karina', 'KARINA'), true);
  assert.equal(doGuestNamesMatch('杏奈 (Anna)', 'ANNA'), true);
  assert.equal(doGuestNamesMatch('埼玉 (Saitama)', 'SAITAMA'), true);
  assert.equal(doGuestNamesMatch('立花 瀧 (Tachibana Taki)', 'TACHIBANA TAKI'), true);
  assert.equal(doGuestNamesMatch('神戸 大助 (Kanbe Daisuke)', 'KANBE DAISUKE'), true);
  assert.equal(doGuestNamesMatch('橋本 環奈 (Hashimoto Kanna)', 'HASHIMOTO KANNA'), true);
  assert.equal(doGuestNamesMatch('Hwang Ye-ji', 'HWANG YE-JI'), true);
  assert.equal(doGuestNamesMatch('Hwang Ye-ji', 'YE-JI HWANG'), true);
  assert.equal(doGuestNamesMatch('Johan Liebert', 'LIEBERT JOHAN'), true);

  assert.equal(doGuestNamesMatch('CARTER EMILY', 'CATER EMILY'), false);
  assert.equal(doGuestNamesMatch('KARINA', 'KARINAA'), false);
  assert.equal(doGuestNamesMatch('SAITAMA', 'SAITAMAA'), false);
  assert.equal(doGuestNamesMatch('HWANG YE-JI', 'HWANGG YE-JI'), false);
  assert.equal(doGuestNamesMatch('KITAGAWA MARIN', 'KITAGAWA MARINN'), false);

  assert.equal(describeNameMismatch('KITAGAWA MARINN', 'KITAGAWA MARIN'), 'MARINN vs MARIN');
  assert.equal(describeNameMismatch('KARINAA', 'KARINA'), 'KARINAA vs KARINA');
  assert.equal(describeNameMismatch('SAITAMAA', 'SAITAMA'), 'SAITAMAA vs SAITAMA');
  assert.equal(describeNameMismatch('HWANGG YE-JI', 'HWANG YE-JI'), 'HWANGG vs HWANG');
});

test('template instantiation cleanly replaces seed names, typo explanations, and syncs reservation names', () => {
  const deguchi = getGuestProfileById('jp-02')!;
  const marin = getGuestProfileById('jp-13')!;
  const karina = getGuestProfileById('intl-09')!;

  const smoothTpl = ALL_SCENARIO_TEMPLATES.find((t) => t.id === 'scn-smooth-checkin')!;
  const smoothInst = instantiateTemplateWithGuest(smoothTpl, deguchi, 1, 0);
  const smoothBaitoExp = smoothInst.steps[0].choices!.find((c) => c.id === 'c1-baito')!.mistakeExplanationId!;
  assert.equal(smoothBaitoExp.includes('田中様'), false, `Leftover seed surname in smooth check-in: ${smoothBaitoExp}`);
  assert.equal(smoothBaitoExp.includes('出口様'), true);

  const forgotTpl = ALL_SCENARIO_TEMPLATES.find((t) => t.id === 'scn-forgot-id')!;
  const forgotInst = instantiateTemplateWithGuest(forgotTpl, deguchi, 1, 0);
  assert.equal(forgotInst.steps[0].guestLineJa.includes('佐藤'), false);
  assert.equal(forgotInst.steps[0].guestLineJa.includes('出口[でぐち]'), true);

  const typoTpl = ALL_SCENARIO_TEMPLATES.find((t) => t.id === 'scn-anomaly-typo')!;
  const marinTypo = instantiateTemplateWithGuest(typoTpl, marin, 1, 0);
  const marinPmsStep = marinTypo.steps.find((s) => s.waitFor === 'pms')!;
  assert.equal(marinPmsStep.pmsPromptHintId?.includes('MARINN vs MARIN'), true);
  assert.equal(marinPmsStep.pmsPromptHintId?.includes('KITAGAWA vs KITAGAWA'), false);

  const karinaTypo = instantiateTemplateWithGuest(typoTpl, karina, 1, 0);
  const karinaPmsStep = karinaTypo.steps.find((s) => s.waitFor === 'pms')!;
  assert.equal(karinaPmsStep.pmsPromptHintId?.includes('KARINAA vs KARINA'), true);

  for (const tpl of ALL_SCENARIO_TEMPLATES) {
    const inst = instantiateTemplateWithGuest(tpl, deguchi, 1, 0);
    if (inst.pmsExpectations.expectedDiscrepancy !== 'NAME_TYPO') {
      for (const res of inst.initialReservations) {
        assert.equal(doGuestNamesMatch(res.guestName, inst.document.holderName), true, `Name mismatch in ${tpl.id}`);
      }
    }
  }
});

test('8 consecutive structured shifts run cleanly with 34-profile pool and never repeat guests inside a shift', () => {
  let usedGuestNames: string[] = [];
  let recentTemplateIds: string[] = [];

  for (let day = 1; day <= 8; day++) {
    const res = generateStructuredShiftWithMemory({
      shiftDay: day,
      usedGuestNames,
      recentTemplateIds,
    });
    assert.equal(res.scenarios.length, 6);
    const shiftGuestNames = new Set(res.scenarios.map((s) => s.guestName));
    assert.equal(shiftGuestNames.size, 6, `Duplicate guest within shift ${day}`);
    for (const s of res.scenarios) {
      assert.ok(s.guestProfileId, `Missing guestProfileId on ${s.id}`);
      assert.ok(s.gender === 'male' || s.gender === 'female');
    }
    usedGuestNames = res.nextUsedGuestNames;
    recentTemplateIds = res.nextRecentTemplateIds;
  }
});

const STRAY_JP_REGEX = /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9faf]/;

test('all 28 scenario templates have complete English companion fields with zero stray Japanese', () => {
  for (const tpl of ALL_SCENARIO_TEMPLATES) {
    assert.ok(tpl.titleEn && tpl.titleEn.trim().length > 0, `Missing titleEn in ${tpl.id}`);
    assert.equal(STRAY_JP_REGEX.test(tpl.titleEn), false, `Stray JP in titleEn of ${tpl.id}`);

    if (tpl.memoSummaryEn) {
      assert.equal(STRAY_JP_REGEX.test(tpl.memoSummaryEn), false, `Stray JP in memoSummaryEn of ${tpl.id}`);
    }
    if (tpl.document.missingReasonEn) {
      assert.equal(STRAY_JP_REGEX.test(tpl.document.missingReasonEn), false, `Stray JP in missingReasonEn of ${tpl.id}`);
    }
    if (tpl.document.notesEn) {
      assert.equal(STRAY_JP_REGEX.test(tpl.document.notesEn), false, `Stray JP in notesEn of ${tpl.id}`);
    }

    for (const res of tpl.initialReservations) {
      if (res.noteEn) {
        assert.equal(STRAY_JP_REGEX.test(res.noteEn), false, `Stray JP in noteEn of ${tpl.id}`);
      }
      for (const ex of res.extras) {
        assert.ok(ex.labelEn && ex.labelEn.trim().length > 0, `Missing extra labelEn in ${tpl.id}`);
        assert.equal(STRAY_JP_REGEX.test(ex.labelEn), false, `Stray JP in extra labelEn of ${tpl.id}`);
      }
    }

    for (const step of tpl.steps) {
      assert.ok(step.guestLineEn && step.guestLineEn.trim().length > 0, `Missing guestLineEn in ${tpl.id}/${step.id}`);
      assert.equal(STRAY_JP_REGEX.test(step.guestLineEn), false, `Stray JP in guestLineEn of ${tpl.id}/${step.id}`);
      if (step.pmsPromptHintEn) {
        assert.equal(STRAY_JP_REGEX.test(step.pmsPromptHintEn), false, `Stray JP in pmsPromptHintEn of ${tpl.id}/${step.id}`);
      }
      for (const ch of step.choices ?? []) {
        assert.ok(ch.textEn && ch.textEn.trim().length > 0, `Missing textEn in ${tpl.id}/${step.id}/${ch.id}`);
        assert.equal(STRAY_JP_REGEX.test(ch.textEn), false, `Stray JP in textEn of ${tpl.id}/${step.id}/${ch.id}`);
        assert.ok(ch.guestReplyEn && ch.guestReplyEn.trim().length > 0, `Missing guestReplyEn in ${tpl.id}/${step.id}/${ch.id}`);
        assert.equal(STRAY_JP_REGEX.test(ch.guestReplyEn), false, `Stray JP in guestReplyEn of ${tpl.id}/${step.id}/${ch.id}`);
        if (!ch.isCorrect) {
          assert.ok(ch.mistakeExplanationEn && ch.mistakeExplanationEn.trim().length > 0, `Missing mistakeExplanationEn in ${tpl.id}/${step.id}/${ch.id}`);
          assert.equal(STRAY_JP_REGEX.test(ch.mistakeExplanationEn), false, `Stray JP in mistakeExplanationEn of ${tpl.id}/${step.id}/${ch.id}`);
          if (ch.recommendedEn) {
            assert.equal(STRAY_JP_REGEX.test(ch.recommendedEn), false, `Stray JP in recommendedEn of ${tpl.id}/${step.id}/${ch.id}`);
          }
        }
      }
    }

    for (const kp of tpl.keyPhrases) {
      assert.ok(kp.phraseEn && kp.phraseEn.trim().length > 0, `Missing phraseEn in ${tpl.id}`);
      assert.equal(STRAY_JP_REGEX.test(kp.phraseEn), false, `Stray JP in phraseEn of ${tpl.id}`);
      if (kp.contextEn) {
        assert.equal(STRAY_JP_REGEX.test(kp.contextEn), false, `Stray JP in contextEn of ${tpl.id}`);
      }
    }
  }
});

test('randomizer syncs English typo explanations for Japanese, mononym, and foreign names', () => {
  const karina = getGuestProfileById('intl-09')!;
  const annaSolo = getGuestProfileById('jp-23')!;
  const miawaug = getGuestProfileById('intl-08')!;
  const typoTpl = ALL_SCENARIO_TEMPLATES.find((t) => t.id === 'scn-anomaly-typo')!;

  const karinaInst = instantiateTemplateWithGuest(typoTpl, karina, 1, 0);
  const karinaEnPms = karinaInst.steps.find((s) => s.waitFor === 'pms')!;
  assert.equal(karinaEnPms.pmsPromptHintEn?.includes('KARINAA vs KARINA'), true);
  assert.equal(STRAY_JP_REGEX.test(karinaEnPms.pmsPromptHintEn ?? ''), false);

  const miawaugInst = instantiateTemplateWithGuest(typoTpl, miawaug, 1, 0);
  const miawaugEnPms = miawaugInst.steps.find((s) => s.waitFor === 'pms')!;
  assert.equal(miawaugEnPms.pmsPromptHintEn?.includes('MIAWUG vs MIAWAUG'), true);

  const annaInst = instantiateTemplateWithGuest(typoTpl, annaSolo, 1, 0);
  const annaEnPms = annaInst.steps.find((s) => s.waitFor === 'pms')!;
  assert.equal(annaEnPms.pmsPromptHintEn?.includes('ANNAA vs ANNA'), true);
  assert.equal(annaInst.steps[0].guestLineEn?.includes('Anna'), true);
  assert.equal(STRAY_JP_REGEX.test(annaInst.steps[0].guestLineEn ?? ''), false);
});

test('i18n helpers enforce Zero-Raw-Japanese fallback, receipt aliases, and English room validation', () => {
  assert.equal(
    pickLocalizedPrimary('en', 'お名前[なまえ]をお伺[うかが]いできますか。', undefined, 'Boleh saya ketahui nama Anda?', 'May I have your name?'),
    'Boleh saya ketahui nama Anda?'
  );
  assert.equal(
    pickLocalizedPrimary('en', '禁煙[きんえん]ルーム', undefined, undefined, 'Non-Smoking Room'),
    'Non-Smoking Room'
  );
  assert.equal(
    STRAY_JP_REGEX.test(cleanEmbeddedJapaneseTerms('Kamar 禁煙 dengan 領収書 dan 高層階', 'en')),
    false
  );
  assert.equal(formatCompanyReceiptName('株式会社サクラ商事', 'en'), 'Sakura Shoji Co., Ltd.');
  assert.equal(doesCompanyReceiptMatch('Sakura Shoji Co., Ltd.', '株式会社サクラ商事'), true);
  assert.equal(doesCompanyReceiptMatch('株式会社サクラ商事', '株式会社サクラ商事'), true);
  assert.equal(formatOccupantNameDisplay('虎杖 悠仁', 'en'), 'ITADORI YUJI');
  assert.equal(formatOccupantNameDisplay('ITADORI YUJI', 'ja'), '虎杖 悠仁');
  assert.equal(formatOccupantNameDisplay('HEMSWORTH CHRIS', 'ja'), 'クリス・ヘムズワース');
  assert.equal(formatOccupantNameDisplay('DEGUCHI NATSUKI', 'id'), 'DEGUCHI NATSUKI');
  assert.equal(formatOccupantNameDisplay('出口 夏希 (Deguchi Natsuki)', 'en'), 'DEGUCHI NATSUKI');

  const dirtyRoom: HotelRoom = {
    roomNumber: '201',
    floor: 2,
    type: 'Single',
    smoking: '喫煙',
    status: 'Dirty',
    isQuiet: false,
    ratePerNight: 9800,
  };
  const dirtyValidation = validateRoomAssignment(
    dirtyRoom,
    { roomType: 'Double', smoking: '禁煙', highFloor: true, quiet: true },
    'en'
  );
  assert.equal(dirtyValidation.valid, false);
  assert.equal(STRAY_JP_REGEX.test(dirtyValidation.reasonEn ?? ''), false);
  assert.equal(STRAY_JP_REGEX.test(dirtyValidation.reasonId ?? ''), false);
  assert.equal((dirtyValidation.reasonEn ?? '').includes('Dirty (Housekeeping)'), true);
  assert.equal((dirtyValidation.reasonId ?? '').includes('Sedang Dibersihkan'), true);

  const smokingMismatchRoom: HotelRoom = {
    roomNumber: '204',
    floor: 2,
    type: 'Double',
    smoking: '喫煙',
    status: 'Clean',
    isQuiet: false,
    ratePerNight: 14800,
  };
  const smokingValidation = validateRoomAssignment(
    smokingMismatchRoom,
    { roomType: 'Double', smoking: '禁煙', highFloor: false, quiet: false },
    'en'
  );
  assert.equal(smokingValidation.valid, false);
  assert.equal(STRAY_JP_REGEX.test(smokingValidation.reasonEn ?? ''), false);
  assert.equal(STRAY_JP_REGEX.test(smokingValidation.reasonId ?? ''), false);
  assert.equal((smokingValidation.reasonEn ?? '').includes('Non-Smoking'), true);
  assert.equal((smokingValidation.reasonId ?? '').includes('Bebas Asap Rokok'), true);
});

test('Kamus English and Japanese base entries remain strictly pure without mixed-language leakage', () => {
  const INDONESIAN_PROSE_REGEX = /\b(tamu|kamar|resepsionis|bukan|mohon|untuk|dengan|saat|harus|tidak)\b/i;

  const enEntries = buildKamusEntries([], 'en');
  assert.ok(enEntries.length >= 25);
  for (const entry of enEntries) {
    assert.ok(entry.phraseEn && entry.phraseEn.trim().length > 0);
    assert.ok(entry.meaningEn && entry.meaningEn.trim().length > 0);
    assert.equal(STRAY_JP_REGEX.test(entry.phraseEn), false, `Stray JP in phraseEn: ${entry.phraseEn}`);
    assert.equal(STRAY_JP_REGEX.test(entry.meaningEn), false, `Stray JP in meaningEn: ${entry.meaningEn}`);
    assert.equal(INDONESIAN_PROSE_REGEX.test(entry.meaningEn), false, `Indonesian leak in meaningEn: ${entry.meaningEn}`);
    assert.equal(STRAY_JP_REGEX.test(entry.meaningId), false, `Stray JP in meaningId: ${entry.meaningId}`);
    assert.equal(STRAY_JP_REGEX.test(entry.contextEn ?? ''), false);
    assert.equal(INDONESIAN_PROSE_REGEX.test(entry.contextEn ?? ''), false, `Indonesian leak in contextEn: ${entry.contextEn}`);
  }
  const receiptHits = filterKamusEntries(enEntries, 'receipt', 'Semua', 'en');
  assert.ok(receiptHits.length >= 1);

  const jaEntries = buildKamusEntries([], 'ja');
  assert.ok(jaEntries.length >= 25);
  for (const entry of jaEntries) {
    assert.ok(entry.meaningJa && entry.meaningJa.trim().length > 0, `Missing meaningJa on ${entry.id}`);
    assert.equal(INDONESIAN_PROSE_REGEX.test(entry.meaningJa), false, `Indonesian leak in meaningJa: ${entry.meaningJa}`);
    assert.ok(entry.contextJa && entry.contextJa.trim().length > 0, `Missing contextJa on ${entry.id}`);
    assert.equal(INDONESIAN_PROSE_REGEX.test(entry.contextJa), false, `Indonesian leak in contextJa: ${entry.contextJa}`);
  }
});

test('all 28 scenario templates have pure Japanese companion fields and instantiate cleanly in both ja and en', () => {
  const INDONESIAN_PROSE_REGEX = /\b(tamu|kamar|resepsionis|bukan|mohon|untuk|dengan|harus|kesalahan)\b/i;

  for (const tpl of ALL_SCENARIO_TEMPLATES) {
    assert.ok(tpl.memoSummaryJa && tpl.memoSummaryJa.trim().length > 0, `Missing memoSummaryJa in ${tpl.id}`);
    assert.equal(INDONESIAN_PROSE_REGEX.test(tpl.memoSummaryJa), false, `Indonesian leak in memoSummaryJa of ${tpl.id}`);
    if (tpl.document.notesJa) {
      assert.equal(INDONESIAN_PROSE_REGEX.test(tpl.document.notesJa), false, `Indonesian leak in notesJa of ${tpl.id}`);
    }
    if (tpl.document.missingReasonJa) {
      assert.equal(INDONESIAN_PROSE_REGEX.test(tpl.document.missingReasonJa), false, `Indonesian leak in missingReasonJa of ${tpl.id}`);
    }
    for (const step of tpl.steps) {
      if (step.pmsPromptHintJa) {
        assert.equal(INDONESIAN_PROSE_REGEX.test(step.pmsPromptHintJa), false, `Indonesian leak in pmsPromptHintJa of ${tpl.id}/${step.id}`);
      }
      for (const ch of step.choices ?? []) {
        if (!ch.isCorrect) {
          assert.ok(ch.mistakeExplanationJa && ch.mistakeExplanationJa.trim().length > 0, `Missing mistakeExplanationJa in ${tpl.id}/${step.id}/${ch.id}`);
          assert.equal(INDONESIAN_PROSE_REGEX.test(ch.mistakeExplanationJa), false, `Indonesian leak in mistakeExplanationJa of ${tpl.id}/${step.id}/${ch.id}`);
        }
      }
    }
    for (const kp of tpl.keyPhrases) {
      assert.ok(kp.contextJa && kp.contextJa.trim().length > 0, `Missing contextJa in ${tpl.id}`);
      assert.equal(INDONESIAN_PROSE_REGEX.test(kp.contextJa), false, `Indonesian leak in contextJa of ${tpl.id}`);
    }
  }

  const deguchi = getGuestProfileById('jp-02')!;
  const smoothTpl = ALL_SCENARIO_TEMPLATES.find((t) => t.id === 'scn-smooth-checkin')!;
  const smoothInst = instantiateTemplateWithGuest(smoothTpl, deguchi, 1, 0);
  const baitoChoice = smoothInst.steps[0].choices!.find((c) => c.id === 'c1-baito')!;
  assert.equal(stripFurigana(baitoChoice.textJa).includes('田中様'), false);
  assert.equal(stripFurigana(baitoChoice.textJa).includes('出口様'), true);
  assert.equal(stripFurigana(baitoChoice.recommendedJa ?? '').includes('出口様'), true);
  assert.equal(baitoChoice.mistakeExplanationJa?.includes('田中様'), false);
  assert.equal(baitoChoice.mistakeExplanationEn?.includes('Tanaka'), false);
  assert.equal(baitoChoice.recommendedEn?.includes('Deguchi'), true);
  assert.equal(smoothInst.steps[0].guestLineEn?.includes('Deguchi'), true);
});

test('stopSpeech increments generation ID and cancels queued Staff->Guest timer', () => {
  const events: string[] = [];
  const scheduled: Array<() => void> = [];
  const startGen = getSpeechGenerationId();

  runStaffThenGuestSequence(
    {
      staffPlainText: 'Certainly, allow me a moment.',
      guestPlainText: 'Thank you.',
      ttsEnabled: false,
      language: 'en',
      pauseMs: 400,
      onGuestTurnReady: () => {
        events.push('guestTurnReady');
      },
      onAllComplete: () => {
        events.push('allComplete');
      },
    },
    undefined,
    (cb) => {
      scheduled.push(cb);
      return scheduled.length;
    }
  );

  // stopSpeech cancels active generation before queued callback runs
  stopSpeech();
  assert.ok(getSpeechGenerationId() > startGen);
  scheduled.forEach((cb) => cb());
  assert.deepEqual(events, []);
});

test('daily progress sequential unlock, cap at 12, best rank retention, and debug unlock work properly', () => {
  let progress = createDefaultDailyProgress();
  assert.equal(progress.unlockedShift, 1);
  assert.equal(isShiftUnlocked(progress, 1), true);
  assert.equal(isShiftUnlocked(progress, 2), false);
  assert.equal(isShiftUnlocked(progress, 12), false);
  assert.equal(isShiftUnlocked(progress, 0), false);
  assert.equal(isShiftUnlocked(progress, 13), false);

  // Completing Shift 1 with rank B unlocks Shift 2 and records rank B
  progress = recordShiftCompletion(progress, 1, 'B');
  assert.equal(progress.unlockedShift, 2);
  assert.deepEqual(progress.completedShifts, [1]);
  assert.equal(progress.shiftGrades[1], 'B');
  assert.equal(isShiftUnlocked(progress, 2), true);
  assert.equal(isShiftUnlocked(progress, 3), false);

  // Replaying Shift 1 with higher rank S upgrades badge; lower rank C keeps S
  progress = recordShiftCompletion(progress, 1, 'S');
  assert.equal(progress.shiftGrades[1], 'S');
  assert.equal(progress.unlockedShift, 2);

  progress = recordShiftCompletion(progress, 1, 'C');
  assert.equal(progress.shiftGrades[1], 'S');
  assert.equal(getHigherRank('A', 'B'), 'A');
  assert.equal(getHigherRank('C', 'A'), 'A');

  // Advancing sequentially through Shift 12 caps unlockedShift at 12
  for (let d = 2; d <= TOTAL_DAILY_SHIFTS; d++) {
    progress = recordShiftCompletion(progress, d, 'A');
  }
  assert.equal(progress.unlockedShift, TOTAL_DAILY_SHIFTS);
  assert.equal(progress.completedShifts.length, TOTAL_DAILY_SHIFTS);

  // Debug unlock opens all 1-12 without overwriting earned grades
  const freshWithDebug = { ...createDefaultDailyProgress(), debugUnlockAll: true };
  for (let d = 1; d <= TOTAL_DAILY_SHIFTS; d++) {
    assert.equal(isShiftUnlocked(freshWithDebug, d), true);
  }

  // sanitizeDailyProgress guards corrupted storage payloads
  const sanitized = sanitizeDailyProgress({
    unlockedShift: 99,
    completedShifts: [0, 2, 2, 15, 'bad'],
    shiftGrades: { 2: 'S', 5: 'INVALID', 99: 'A' },
    debugUnlockAll: 1,
  });
  assert.equal(sanitized.unlockedShift, 12);
  assert.deepEqual(sanitized.completedShifts, [2]);
  assert.deepEqual(sanitized.shiftGrades, { 2: 'S' });
  assert.equal(sanitized.debugUnlockAll, true);
});

test('progressive 12-shift bucketing covers all 28 curated scenarios evenly and scales if pool size changes', () => {
  const seenTemplateIds = new Set<string>();
  const counts: number[] = [];

  for (let day = 1; day <= TOTAL_DAILY_SHIFTS; day++) {
    const bucket = getCuratedTemplatesForDailyShift(ALL_SCENARIO_TEMPLATES, day, TOTAL_DAILY_SHIFTS);
    assert.ok(bucket.length >= 2 && bucket.length <= 3, `Unexpected bucket size ${bucket.length} on day ${day}`);
    counts.push(bucket.length);
    for (const t of bucket) {
      seenTemplateIds.add(t.id);
    }

    const generated = generateDailyShiftBase({ shiftDay: day });
    assert.equal(generated.scenarios.length, bucket.length);
    const names = new Set(generated.scenarios.map((s) => s.guestName));
    assert.equal(names.size, generated.scenarios.length, `Duplicate guest in day ${day}`);
  }

  // All 28 scenarios appear once across the 12 shifts (sum = 28)
  assert.equal(seenTemplateIds.size, 28);
  assert.equal(counts.reduce((a, b) => a + b, 0), 28);

  // Scales safely if future scenarios are added (e.g., 36 scenarios -> 3 per shift)
  const expandedPool = [
    ...ALL_SCENARIO_TEMPLATES,
    ...ALL_SCENARIO_TEMPLATES.slice(0, 8).map((t, i) => ({ ...t, id: `${t.id}-extra-${i}` })),
  ];
  for (let day = 1; day <= TOTAL_DAILY_SHIFTS; day++) {
    const b = getCuratedTemplatesForDailyShift(expandedPool, day, TOTAL_DAILY_SHIFTS);
    assert.equal(b.length, 3);
  }
});

test('mergeHybridBonusScenario appends 1 non-duplicate bonus guest and rejects colliding names', () => {
  const base = generateDailyShiftBase({ shiftDay: 1 }).scenarios;
  const existingGuest = base[0].guestName;

  const collidingCandidate: GuestScenario = {
    ...ALL_SCENARIO_TEMPLATES[0],
    id: 'ai-colliding',
    guestName: existingGuest,
  };
  const validCandidate: GuestScenario = {
    ...ALL_SCENARIO_TEMPLATES[1],
    id: 'ai-bonus-unique',
    guestName: 'Test Bonus Guest',
  };

  // Colliding guest alone -> fallback to curated base
  const rejected = mergeHybridBonusScenario(base, [collidingCandidate], 1);
  assert.equal(rejected.scenarios.length, base.length);
  assert.equal(rejected.addedBonus, null);

  // Skips colliding guest and binds non-pool bonus candidate to an unused ALL_GUEST_PROFILES entry with 2x2 portraitSheet
  const accepted = mergeHybridBonusScenario(base, [collidingCandidate, validCandidate], 1);
  assert.equal(accepted.scenarios.length, base.length + 1);
  assert.ok(accepted.addedBonus);
  assert.notEqual(accepted.addedBonus?.guestName, 'Test Bonus Guest');
  assert.ok(
    ALL_GUEST_PROFILES.some((p) => p.id === accepted.addedBonus?.guestProfileId),
    `Expected bonus guestProfileId in ALL_GUEST_PROFILES, got ${accepted.addedBonus?.guestProfileId}`
  );
  assert.ok(accepted.addedBonus?.appearance?.portraitSheet?.sheetUrl);
  assert.equal(
    base.some((b) => doGuestNamesMatch(b.guestName, accepted.addedBonus!.guestName)),
    false,
    'Bonus guest must not duplicate a curated guest in the same shift'
  );
  assert.equal(
    accepted.scenarios[accepted.scenarios.length - 1].guestProfileId,
    accepted.addedBonus?.guestProfileId
  );
});

test('all 28 templates have 4-6 dialogue micro-turns (<=65 char JA cap), 1:1 companion key parity, and intact PMS SOP gates', () => {
  assert.equal(ALL_SCENARIO_TEMPLATES.length, 28);

  const longestJpProfile = [...JAPANESE_GUEST_POOL].sort(
    (a, b) => stripFurigana(b.surnameJa).length - stripFurigana(a.surnameJa).length
  )[0];
  const longestForeignProfile = [...FOREIGN_GUEST_POOL].sort(
    (a, b) => stripFurigana(b.guestNameRuby).length - stripFurigana(a.guestNameRuby).length
  )[0];

  let totalTurns = 0;
  let totalChoices = 0;
  let totalDistractors = 0;

  for (const tpl of ALL_SCENARIO_TEMPLATES) {
    const enBundle = SCENARIO_ENGLISH_TRANSLATIONS[tpl.id];
    const jaBundle = SCENARIO_JAPANESE_COMPANION[tpl.id];
    assert.ok(enBundle, `Missing English bundle for ${tpl.id}`);
    assert.ok(jaBundle, `Missing Japanese companion bundle for ${tpl.id}`);

    totalTurns += tpl.steps.length;

    const dlgSteps = tpl.steps.filter((s) => s.waitFor === 'dialogue');
    assert.ok(
      dlgSteps.length >= 4 && dlgSteps.length <= 6,
      `Expected 4-6 dialogue micro-turns in ${tpl.id}, got ${dlgSteps.length}`
    );

    const instJp = instantiateTemplateWithGuest(tpl, longestJpProfile, 1, 0, () => 0.1);
    const instForeign = instantiateTemplateWithGuest(tpl, longestForeignProfile, 1, 0, () => 0.1);

    for (const step of dlgSteps) {
      const choiceIds = (step.choices ?? []).map((c) => c.id);
      assert.equal(choiceIds.length, 3, `Expected 3 choices in ${tpl.id}/${step.id}`);
      totalChoices += choiceIds.length;

      for (const choice of step.choices ?? []) {
        const plainJaLen = stripFurigana(choice.textJa).length;
        assert.ok(
          plainJaLen >= 1 && plainJaLen <= 65,
          `JA choice exceeds 65 chars (${plainJaLen}) in ${tpl.id}/${step.id}/${choice.id}: ${choice.textJa}`
        );

        for (const inst of [instJp, instForeign]) {
          const iStep = inst.steps.find((s) => s.id === step.id)!;
          const iChoice = iStep.choices!.find((c) => c.id === choice.id)!;
          const instJaLen = stripFurigana(iChoice.textJa).length;
          assert.ok(
            instJaLen >= 1 && instJaLen <= 65,
            `Interpolated JA choice exceeds 65 chars (${instJaLen}) in ${tpl.id}/${step.id}/${choice.id}: ${stripFurigana(iChoice.textJa)}`
          );
          assert.equal(/\{guest_(name|honorific)\}/.test(iStep.guestLineJa), false);
          assert.equal(/\{guest_(name|honorific)\}/.test(iChoice.textJa), false);
          assert.equal(/\{guest_(name|honorific)\}/.test(iChoice.recommendedJa ?? ''), false);
          assert.equal(/\{guest_(name|honorific)\}/.test(iChoice.mistakeExplanationJa ?? ''), false);
        }

        const enWords = countEnglishWords(choice.textEn || '');
        assert.ok(
          enWords >= 1 && enWords <= 16,
          `EN choice exceeds 16 words (${enWords}) in ${tpl.id}/${step.id}/${choice.id}: ${choice.textEn}`
        );
      }

      const enChoices = enBundle.steps[step.id]?.choices ?? {};
      assert.deepEqual(
        Object.keys(enChoices).sort(),
        [...choiceIds].sort(),
        `English bundle choice keys out of sync in ${tpl.id}/${step.id}`
      );

      const wrongIds = (step.choices ?? []).filter((c) => !c.isCorrect).map((c) => c.id);
      totalDistractors += wrongIds.length;
      const jaChoices = jaBundle.steps[step.id]?.choices ?? {};
      assert.deepEqual(
        Object.keys(jaChoices).sort(),
        [...wrongIds].sort(),
        `Japanese companion wrong choice keys out of sync in ${tpl.id}/${step.id}`
      );
    }

    // Cashier Cash/Change & Refund SOP protection: calculation dialogue never bypasses PMS payment/change/refund validation
    if (tpl.pmsExpectations.paymentRequired) {
      const pmsStep = tpl.steps.find((s) => s.waitFor === 'pms');
      assert.ok(pmsStep, `Missing PMS step in payment scenario ${tpl.id}`);
      assert.ok(
        pmsStep.requiredPmsActions?.includes('PROCESS_PAYMENT'),
        `Missing PROCESS_PAYMENT gate in ${tpl.id}`
      );

      if (tpl.preferredPayment === 'Cash' && tpl.pmsExpectations.totalBill > 0) {
        const tendered =
          Math.ceil((tpl.pmsExpectations.totalBill + 1000) / 10000) * 10000;
        const expectedChange = calculateExpectedChange(
          tpl.pmsExpectations.totalBill,
          tendered
        );
        assert.equal(
          validateCashChange(
            tpl.pmsExpectations.totalBill,
            tendered,
            expectedChange
          ).valid,
          true,
          `Cash change check failed for ${tpl.id}`
        );
        assert.equal(
          validateCashChange(
            tpl.pmsExpectations.totalBill,
            tendered,
            expectedChange + 500
          ).valid,
          false
        );
      }

      if (tpl.pmsExpectations.totalBill < 0) {
        const expectedRefund = Math.abs(tpl.pmsExpectations.totalBill);
        assert.equal(
          validateRefundAmount(tpl.pmsExpectations.totalBill, expectedRefund).valid,
          true,
          `Refund check failed for ${tpl.id}`
        );
        assert.equal(
          validateRefundAmount(tpl.pmsExpectations.totalBill, expectedRefund - 500).valid,
          false
        );
      }
    }

    // ID Verification & Anomaly SOP protection across all shifts
    if (tpl.pmsExpectations.expectedDiscrepancy) {
      const pmsStep = tpl.steps.find((s) => s.waitFor === 'pms');
      assert.ok(
        pmsStep?.requiredPmsActions?.includes('FLAG_ID_DISCREPANCY'),
        `Missing FLAG_ID_DISCREPANCY gate in ${tpl.id}`
      );
    }
  }

  assert.equal(totalTurns, 161);
  assert.equal(totalChoices, 399);
  assert.equal(totalDistractors, 266);
});

test('AI bonus sanitizer produces 4-6 micro-turns, replaces oversized choices and duplicate IDs with short fallbacks', () => {
  const oversizedEnPayload = [
    {
      id: 'ai-test-en',
      titleEn: 'Late Check-in Cash',
      titleId: 'Check-in Malam Tunai',
      category: 'walkin',
      guestName: 'Alex Mercer',
      archetype: 'foreign_tourist',
      preferredPayment: 'Cash',
      document: {
        docType: 'Passport',
        holderName: 'MERCER ALEX',
        documentNumber: 'US-99102',
        nationality: 'USA',
        expiryDate: '2032-01-01',
      },
      reservation: {
        bookingCode: 'OM-9001',
        guestName: 'MERCER ALEX',
        roomType: 'Single',
        smoking: 'Non-Smoking',
        nights: 1,
        highFloorRequested: false,
        quietRequested: false,
        prepaid: false,
      },
      expectedDiscrepancy: 'NONE',
      openingGuestLineEn: 'Hello, do you have a single room tonight?',
      openingGuestLineId: 'Halo, apakah ada kamar single malam ini?',
      // Oversized > 16 words choice should be replaced by short-turn fallback!
      openingChoices: [
        {
          id: 'dup-id',
          textEn:
            'Good evening esteemed traveler, allow me to welcome you most warmly into our luxurious alpine mountain resort front desk reception area right now.',
          textId: 'Selamat malam.',
          isCorrect: true,
          quality: 'keigo',
          guestReplyEn: 'Thanks.',
          guestReplyId: 'Terima kasih.',
        },
        {
          id: 'dup-id',
          textEn: 'Yeah sure.',
          textId: 'Ya boleh.',
          isCorrect: false,
          quality: 'baito_keigo',
          guestReplyEn: 'Ok.',
          guestReplyId: 'Ok.',
        },
        {
          id: 'third-id',
          textEn: 'No room.',
          textId: 'Penuh.',
          isCorrect: false,
          quality: 'wrong_procedure',
          guestReplyEn: 'What?',
          guestReplyId: 'Apa?',
        },
      ],
      pmsStepLineEn: 'Here is my passport and cash.',
      pmsStepLineId: 'Ini paspor dan uang tunai saya.',
      pmsPromptHintEn: 'Create walk-in and collect cash.',
      pmsPromptHintId: 'Buat walk-in dan terima tunai.',
      closingGuestLineEn: '(Waiting for key...)',
      closingGuestLineId: '(Menunggu kunci...)',
      closingChoices: [],
      keyPhraseEn: 'Welcome to Hakuba.',
      keyPhraseId: 'Selamat datang.',
      keyPhraseContextEn: 'Greeting',
    },
  ];

  const [sanitizedEn] = sanitizeGeneratedScenarios(oversizedEnPayload, 'en');
  const enDlgSteps = sanitizedEn.steps.filter((s: any) => s.waitFor === 'dialogue');
  assert.ok(
    enDlgSteps.length >= 4 && enDlgSteps.length <= 6,
    `Expected 4-6 dialogue micro-turns, got ${enDlgSteps.length}`
  );
  for (const step of enDlgSteps) {
    assert.equal(step.choices.length, 3);
    const ids = new Set(step.choices.map((c: any) => c.id));
    assert.equal(ids.size, 3, `Duplicate choice ID in ${step.id}`);
    for (const c of step.choices) {
      assert.ok(
        countEnglishWords(c.textEn) <= 16,
        `Fallback EN choice exceeded 16 words: ${c.textEn}`
      );
      if (c.isCorrect) {
        assert.ok([1, 2, 3].includes(c.reputationDelta));
      }
    }
  }

  const oversizedJaPayload = [
    {
      id: 'ai-test-ja',
      titleJa: 'チェックイン',
      titleId: 'Check-in',
      category: 'smooth_checkin',
      guestName: '鈴木 健 (Suzuki Ken)',
      archetype: 'salaryman',
      preferredPayment: 'Card',
      document: {
        docType: 'DriverLicense',
        holderName: 'SUZUKI KEN',
        documentNumber: 'JP-9001',
        nationality: 'Japan',
        expiryDate: '2030-01-01',
      },
      reservation: {
        bookingCode: 'OM-9002',
        guestName: 'SUZUKI KEN',
        roomType: 'Single',
        smoking: '禁煙',
        nights: 1,
        highFloorRequested: false,
        quietRequested: false,
        prepaid: true,
      },
      expectedDiscrepancy: 'NONE',
      openingGuestLineJa: 'チェックインをお願[ねが]いします。',
      openingGuestLineId: 'Saya mau check-in.',
      openingChoices: [
        {
          id: 'bad-1',
          textJa:
            'いらっしゃいませ。本日[ほんじつ]はアルプスホテル白馬[はくば]へ遠方[えんぽう]よりお越[こ]しいただきまして誠[まこと]にありがとうございます。ただいまお調べいたします。',
          textId: 'Selamat datang.',
          isCorrect: true,
          quality: 'keigo',
          guestReplyJa: 'よろしく。',
          guestReplyId: 'Tolong ya.',
        },
        {
          id: 'bad-2',
          textJa: 'お名前[なまえ]の方[ほう]どうぞ。',
          textId: 'Namanya silakan.',
          isCorrect: false,
          quality: 'baito_keigo',
          guestReplyJa: '鈴木[すずき]です。',
          guestReplyId: 'Suzuki.',
        },
        {
          id: 'bad-3',
          textJa: '私[わたくし]がお泊[と]まりになられます。',
          textId: 'Saya menginap.',
          isCorrect: false,
          quality: 'sonkeigo_kenjougo',
          guestReplyJa: 'え？',
          guestReplyId: 'Eh?',
        },
      ],
      pmsStepLineJa: 'こちら免許証[めんきょしょう]です。',
      pmsStepLineId: 'Ini SIM saya.',
      pmsPromptHintId: 'Verifikasi ID.',
      closingGuestLineJa: '（鍵[かぎ]を待[ま]っている…）',
      closingGuestLineId: '(Menunggu kunci...)',
      closingChoices: [],
      keyPhraseJa: 'かしこまりました。',
      keyPhraseId: 'Baik.',
      keyPhraseContextId: 'Respon',
    },
  ];

  const [sanitizedJa] = sanitizeGeneratedScenarios(oversizedJaPayload, 'ja');
  const jaDlgSteps = sanitizedJa.steps.filter((s: any) => s.waitFor === 'dialogue');
  assert.equal(jaDlgSteps.length, 4);
  for (const step of jaDlgSteps) {
    assert.equal(step.choices.length, 3);
    for (const c of step.choices) {
      assert.ok(
        stripFurigana(c.textJa).length <= 38,
        `Fallback JA choice exceeded 38 chars: ${c.textJa}`
      );
      if (c.isCorrect) {
        assert.ok([1, 2, 3].includes(c.reputationDelta));
      }
    }
  }
});

test('stopSpeech invalidates pending staff onEnd and active 400ms pause timer so delayed guest audio never fires', () => {
  const scheduledPauseCbs: Array<() => void> = [];
  const capturedOnEnds: Array<() => void> = [];
  let guestReadyCount = 0;
  let spokenGuestCount = 0;

  // Case 1: stopSpeech() called before staff onEnd completes
  runStaffThenGuestSequence(
    {
      staffPlainText: 'Certainly, allow me to check.',
      guestPlainText: 'Thank you very much.',
      ttsEnabled: true,
      language: 'en',
      onGuestTurnReady: () => {
        guestReadyCount++;
      },
    },
    (_text, _enabled, opts) => {
      if (opts?.role === 'staff' && opts.onEnd) {
        capturedOnEnds.push(opts.onEnd);
      } else if (opts?.role === 'guest') {
        spokenGuestCount++;
      }
    },
    (cb) => {
      scheduledPauseCbs.push(cb);
      return 101;
    }
  );

  stopSpeech();
  capturedOnEnds[0]?.();
  assert.equal(scheduledPauseCbs.length, 0, 'Stale onEnd after stopSpeech must not schedule a pause timer');
  assert.equal(guestReadyCount, 0);
  assert.equal(spokenGuestCount, 0);

  // Case 2: stopSpeech() called during the 400ms pause timer before timeout executes
  scheduledPauseCbs.length = 0;
  capturedOnEnds.length = 0;
  runStaffThenGuestSequence(
    {
      staffPlainText: 'Checking now.',
      guestPlainText: 'Sure.',
      ttsEnabled: true,
      language: 'en',
      onGuestTurnReady: () => {
        guestReadyCount++;
      },
    },
    (_text, _enabled, opts) => {
      if (opts?.role === 'staff' && opts.onEnd) {
        capturedOnEnds.push(opts.onEnd);
      } else if (opts?.role === 'guest') {
        spokenGuestCount++;
      }
    },
    (cb) => {
      scheduledPauseCbs.push(cb);
      return 202;
    }
  );

  capturedOnEnds[0]?.();
  assert.equal(scheduledPauseCbs.length, 1, 'Expected 400ms pause timer to be scheduled after staff finishes');
  stopSpeech();
  // Even if timer callback fires late, generation/sequence guards suppress guest turn & TTS
  scheduledPauseCbs[0]();
  assert.equal(guestReadyCount, 0);
  assert.equal(spokenGuestCount, 0);
});

test('Bahasa Indonesia is default language with safe storage persistence and ID Trans reset guard', () => {
  assert.equal(DEFAULT_LANGUAGE, 'id');
  assert.equal(LANGUAGE_STORAGE_KEY, 'omotenashi_language');

  // Null, empty, missing, corrupted, or throwing storage falls back cleanly to 'id'
  assert.equal(loadSavedLanguage(null), 'id');
  assert.equal(loadSavedLanguage({ getItem: () => null }), 'id');
  assert.equal(loadSavedLanguage({ getItem: () => '' }), 'id');
  assert.equal(loadSavedLanguage({ getItem: () => 'fr' }), 'id');
  assert.equal(
    loadSavedLanguage({
      getItem: () => {
        throw new Error('Quota / Privacy error');
      },
    }),
    'id'
  );

  // Saved valid language preferences are honored and persisted safely
  const backingStore = new Map<string, string>();
  const mockStorage = {
    getItem: (k: string) => backingStore.get(k) ?? null,
    setItem: (k: string, v: string) => {
      backingStore.set(k, v);
    },
  };
  saveLanguagePreference('en', mockStorage);
  assert.equal(loadSavedLanguage(mockStorage), 'en');
  saveLanguagePreference('ja', mockStorage);
  assert.equal(loadSavedLanguage(mockStorage), 'ja');
  saveLanguagePreference('id', mockStorage);
  assert.equal(loadSavedLanguage(mockStorage), 'id');

  // Throwing setItem does not throw
  assert.doesNotThrow(() =>
    saveLanguagePreference('id', {
      setItem: () => {
        throw new Error('Read-only storage');
      },
    })
  );

  // t3 & derived ID Trans guard semantics
  assert.equal(t3('id', 'Mulai', 'Play', 'プレイ'), 'Mulai');
  assert.equal(t3('en', 'Mulai', 'Play', 'プレイ'), 'Play');
  assert.equal(t3('ja', 'Mulai', 'Play', 'プレイ'), 'プレイ');
  const effectiveShowTranslation = (lang: 'id' | 'en' | 'ja', raw: boolean) =>
    lang !== 'id' && raw;
  assert.equal(effectiveShowTranslation('id', true), false);
  assert.equal(effectiveShowTranslation('en', false), false);
  assert.equal(effectiveShowTranslation('ja', true), true);
});

test('all 28 templates provide pure playable Bahasa Indonesia fields (<= 16 words, zero Japanese/Keigo leaks) and preserve Yen rates', () => {
  const KEIGO_JARGON_REGEX = /\b(baito keigo|sonkeigo|kenjougo|keigo)\b/i;

  for (const tpl of ALL_SCENARIO_TEMPLATES) {
    assert.ok(
      tpl.titlePlayId && tpl.titlePlayId.trim().length > 0,
      `Missing titlePlayId in ${tpl.id}`
    );
    assert.equal(
      STRAY_JP_REGEX.test(tpl.titlePlayId),
      false,
      `Stray JP in titlePlayId of ${tpl.id}: ${tpl.titlePlayId}`
    );
    if (tpl.memoSummaryPlayId) {
      assert.equal(
        STRAY_JP_REGEX.test(tpl.memoSummaryPlayId),
        false,
        `Stray JP in memoSummaryPlayId of ${tpl.id}`
      );
    }

    for (const res of tpl.initialReservations) {
      if (res.notePlayId) {
        assert.equal(
          STRAY_JP_REGEX.test(res.notePlayId),
          false,
          `Stray JP in notePlayId of ${tpl.id}`
        );
      }
      for (const ex of res.extras) {
        assert.ok(
          ex.labelPlayId && ex.labelPlayId.trim().length > 0,
          `Missing extra labelPlayId in ${tpl.id}`
        );
        assert.equal(
          STRAY_JP_REGEX.test(ex.labelPlayId),
          false,
          `Stray JP in extra labelPlayId of ${tpl.id}`
        );
      }
    }

    for (const step of tpl.steps) {
      assert.ok(
        step.guestLinePlayId && step.guestLinePlayId.trim().length > 0,
        `Missing guestLinePlayId in ${tpl.id}/${step.id}`
      );
      assert.equal(
        STRAY_JP_REGEX.test(step.guestLinePlayId),
        false,
        `Stray JP in guestLinePlayId of ${tpl.id}/${step.id}: ${step.guestLinePlayId}`
      );
      assert.equal(
        KEIGO_JARGON_REGEX.test(step.guestLinePlayId),
        false,
        `Keigo jargon in guestLinePlayId of ${tpl.id}/${step.id}`
      );

      for (const ch of step.choices ?? []) {
        assert.ok(
          ch.textPlayId && ch.textPlayId.trim().length > 0,
          `Missing textPlayId in ${tpl.id}/${step.id}/${ch.id}`
        );
        assert.equal(
          STRAY_JP_REGEX.test(ch.textPlayId),
          false,
          `Stray JP in textPlayId of ${tpl.id}/${step.id}/${ch.id}: ${ch.textPlayId}`
        );
        assert.equal(
          KEIGO_JARGON_REGEX.test(ch.textPlayId),
          false,
          `Keigo jargon in textPlayId of ${tpl.id}/${step.id}/${ch.id}: ${ch.textPlayId}`
        );
        const wordCount = countEnglishWords(ch.textPlayId);
        assert.ok(
          wordCount >= 1 && wordCount <= 16,
          `Indonesian choice exceeds 16 words (${wordCount}) in ${tpl.id}/${step.id}/${ch.id}: ${ch.textPlayId}`
        );
        assert.ok(
          ch.guestReplyPlayId && ch.guestReplyPlayId.trim().length > 0,
          `Missing guestReplyPlayId in ${tpl.id}/${step.id}/${ch.id}`
        );
        assert.equal(
          STRAY_JP_REGEX.test(ch.guestReplyPlayId),
          false,
          `Stray JP in guestReplyPlayId of ${tpl.id}/${step.id}/${ch.id}`
        );
        if (!ch.isCorrect) {
          assert.ok(
            ch.mistakeExplanationPlayId &&
              ch.mistakeExplanationPlayId.trim().length > 0,
            `Missing mistakeExplanationPlayId in ${tpl.id}/${step.id}/${ch.id}`
          );
          assert.equal(
            STRAY_JP_REGEX.test(ch.mistakeExplanationPlayId),
            false,
            `Stray JP in mistakeExplanationPlayId of ${tpl.id}/${step.id}/${ch.id}`
          );
          assert.equal(
            KEIGO_JARGON_REGEX.test(ch.mistakeExplanationPlayId),
            false,
            `Keigo jargon in mistakeExplanationPlayId of ${tpl.id}/${step.id}/${ch.id}: ${ch.mistakeExplanationPlayId}`
          );
        }
      }
    }

    for (const kp of tpl.keyPhrases) {
      assert.ok(
        kp.phrasePlayId && kp.phrasePlayId.trim().length > 0,
        `Missing phrasePlayId in ${tpl.id}`
      );
      assert.equal(STRAY_JP_REGEX.test(kp.phrasePlayId), false);
    }
  }

  // Verify instantiated template in 'id' replaces guest surname cleanly and preserves ¥ pricing
  const deguchi = getGuestProfileById('jp-02')!;
  const walkinTpl = ALL_SCENARIO_TEMPLATES.find((t) => t.id === 'scn-walkin-highfloor')!;
  const walkinInst = instantiateTemplateWithGuest(walkinTpl, deguchi, 1, 0);
  assert.equal(STRAY_JP_REGEX.test(walkinInst.titlePlayId ?? ''), false);
  const calcStep = walkinInst.steps.find((s) => s.stepRole === 'calculation');
  assert.ok(calcStep?.choices?.some((c) => c.textPlayId?.includes('¥')));
});

test('Kamus Indonesian mode returns at least 99 pure Indonesian entries without Japanese leakage', () => {
  const idEntries = buildKamusEntries([], 'id');
  assert.ok(idEntries.length >= 99, `Expected >= 99 entries, got ${idEntries.length}`);
  for (const entry of idEntries) {
    const primary = entry.phrasePlayId || entry.meaningId;
    assert.ok(primary && primary.trim().length > 0, `Missing Indonesian primary on ${entry.id}`);
    assert.equal(STRAY_JP_REGEX.test(primary), false, `Stray JP in primary on ${entry.id}: ${primary}`);
    assert.equal(STRAY_JP_REGEX.test(entry.meaningId), false, `Stray JP in meaningId on ${entry.id}`);
    assert.equal(STRAY_JP_REGEX.test(entry.contextPlayId ?? entry.contextId ?? ''), false, `Stray JP in context on ${entry.id}`);
  }
  const passportHits = filterKamusEntries(idEntries, 'paspor', 'Semua', 'id');
  assert.ok(passportHits.length >= 1);
});

test('AI sanitizer in Indonesian mode enforces pure Indonesian choices (<= 16 words), Johan staff guard, and fallback safety', () => {
  const badIdPayload = [
    {
      id: 'ai-test-id',
      titleId: 'Check-in Tamu 禁煙',
      category: 'walkin',
      guestName: 'Johan',
      archetype: 'foreign_tourist',
      preferredPayment: 'Cash',
      document: {
        docType: 'Passport',
        holderName: 'MEYER LUKAS',
        documentNumber: 'DE-8812',
        nationality: 'Germany',
        expiryDate: '2031-05-01',
      },
      reservation: {
        bookingCode: 'OM-9100',
        guestName: 'MEYER LUKAS',
        roomType: 'Single',
        smoking: 'Bebas Asap Rokok',
        nights: 1,
        highFloorRequested: false,
        quietRequested: false,
        prepaid: false,
      },
      expectedDiscrepancy: 'NONE',
      openingGuestLineId: 'Selamat malam, saya butuh kamar Single malam ini.',
      openingChoices: [
        {
          id: 'dup-id',
          textId:
            'Selamat malam tuan yang sangat terhormat sekali izinkan saya menyambut kedatangan Anda di resepsionis hotel mewah pegunungan Hakuba malam hari ini juga sekarang.',
          isCorrect: true,
          quality: 'keigo',
          guestReplyId: 'Terima kasih.',
        },
        {
          id: 'dup-id',
          textId: 'Baito Keigo tidak boleh ya kak?',
          isCorrect: false,
          quality: 'baito_keigo',
          guestReplyId: 'Maaf?',
        },
        {
          id: 'ok-3',
          textId: 'Kamarnya penuh, silakan keluar.',
          isCorrect: false,
          quality: 'wrong_procedure',
          guestReplyId: 'Lho?',
        },
      ],
      pmsStepLineId: 'Ini paspor dan uang tunai saya.',
      pmsPromptHintId: 'Buat walk-in dan proses tunai.',
      closingGuestLineId: 'Terima kasih banyak sebelumnya!',
      closingChoices: [],
      keyPhraseId: 'Selamat datang di Alps Hotel Hakuba.',
      keyPhraseContextId: 'Sapaan front desk.',
    },
  ];

  const [sanitizedId] = sanitizeGeneratedScenarios(badIdPayload, 'id');
  assert.notEqual(sanitizedId.guestName, 'Johan');
  const [sanitizedJohanLiebert] = sanitizeGeneratedScenarios(
    [
      {
        ...badIdPayload[0],
        category: 'smooth_checkin',
        guestName: 'Johan Liebert',
        document: {
          ...badIdPayload[0].document,
          holderName: 'LIEBERT JOHAN',
        },
        reservation: {
          ...badIdPayload[0].reservation,
          guestName: 'LIEBERT JOHAN',
        },
      },
    ],
    'id'
  );
  assert.equal(sanitizedJohanLiebert.guestName, 'Johan Liebert');
  assert.equal(sanitizedJohanLiebert.document.holderName, 'LIEBERT JOHAN');
  assert.equal(sanitizedJohanLiebert.initialReservations[0].guestName, 'LIEBERT JOHAN');
  assert.equal(STRAY_JP_REGEX.test(sanitizedId.titlePlayId), false);
  const dlgSteps = sanitizedId.steps.filter((s: any) => s.waitFor === 'dialogue');
  assert.ok(dlgSteps.length >= 4 && dlgSteps.length <= 6);
  for (const step of dlgSteps) {
    assert.equal(STRAY_JP_REGEX.test(step.guestLinePlayId), false);
    assert.equal(step.choices.length, 3);
    const ids = new Set(step.choices.map((c: any) => c.id));
    assert.equal(ids.size, 3);
    for (const c of step.choices) {
      assert.equal(STRAY_JP_REGEX.test(c.textPlayId), false);
      assert.ok(
        countEnglishWords(c.textPlayId) <= 16,
        `ID choice exceeded 16 words: ${c.textPlayId}`
      );
    }
  }
  const waitingCue = sanitizedId.steps.find((s: any) => s.guestWaitingCueOnly);
  assert.ok(waitingCue);
  assert.equal(/terima kasih/i.test(waitingCue.guestLinePlayId), false);
});

test('speakSpeech dispatches id-ID language tag and unblocks cleanly via missing-voice watchdog in headless environments', async () => {
  const globalAny = globalThis as Record<string, unknown>;
  const origSynth = globalAny.speechSynthesis;
  const origUtterance = globalAny.SpeechSynthesisUtterance;

  const spokenUtterances: Array<{ text: string; lang: string; onstart?: () => void }> = [];
  let cancelCount = 0;

  class MockUtterance {
    text: string;
    lang = '';
    pitch = 1;
    rate = 1;
    voice: unknown = null;
    onstart?: () => void;
    onend?: () => void;
    onerror?: () => void;
    constructor(text: string) {
      this.text = text;
    }
  }

  globalAny.SpeechSynthesisUtterance = MockUtterance;
  globalAny.speechSynthesis = {
    getVoices: () => [],
    speak: (u: any) => {
      spokenUtterances.push(u);
    },
    cancel: () => {
      cancelCount += 1;
    },
  };

  try {
    let finished = false;
    speakSpeech('Selamat datang di Alps Hotel Hakuba.', true, {
      language: 'id',
      role: 'staff',
      onEnd: () => {
        finished = true;
      },
    });

    assert.equal(spokenUtterances.length, 1);
    assert.equal(spokenUtterances[0].lang, 'id-ID');

    await new Promise((resolve) => setTimeout(resolve, 900));
    assert.equal(finished, true, 'Missing-voice watchdog must complete headless TTS cleanly');

    stopSpeech();
    assert.ok(cancelCount >= 2);
  } finally {
    stopSpeech();
    if (origSynth === undefined) delete globalAny.speechSynthesis;
    else globalAny.speechSynthesis = origSynth;
    if (origUtterance === undefined) delete globalAny.SpeechSynthesisUtterance;
    else globalAny.SpeechSynthesisUtterance = origUtterance;
  }
});

test('Indonesian dialogue templates preserve placeholders verbatim and resolve Bapak/Ibu and guest names cleanly at runtime', () => {
  const smoothTpl = ALL_SCENARIO_TEMPLATES.find((t) => t.id === 'scn-smooth-checkin')!;
  const typoTpl = ALL_SCENARIO_TEMPLATES.find((t) => t.id === 'scn-anomaly-typo')!;
  assert.ok(smoothTpl.steps[0].guestLinePlayId?.includes('{guest_name}'));
  assert.ok(
    smoothTpl.steps[0].choices?.find((c) => c.id === 'c1-keigo')?.textPlayId?.includes(
      '{guest_honorific} {guest_name}'
    )
  );

  // Preserved Shift 6 IDs remain intact
  const dbChoice = ALL_SCENARIO_TEMPLATES.find((t) => t.id === 'scn-double-booking')!.steps[0]
    .choices!.find((c) => c.id === 'db-sonkeigo');
  const wdcChoice = ALL_SCENARIO_TEMPLATES.find((t) => t.id === 'scn-walkin-double-cash')!.steps[0]
    .choices!.find((c) => c.id === 'wdc-sonkeigo');
  assert.ok(dbChoice && dbChoice.isCorrect === false);
  assert.ok(wdcChoice && wdcChoice.isCorrect === false);

  const jpMale = JAPANESE_GUEST_POOL.find((g) => g.gender === 'male')!;
  const jpFemale = JAPANESE_GUEST_POOL.find((g) => g.gender === 'female')!;
  const intlMale = FOREIGN_GUEST_POOL.find((g) => g.gender === 'male')!;
  const intlFemale = FOREIGN_GUEST_POOL.find((g) => g.gender === 'female')!;

  const instJpMale = instantiateTemplateWithGuest(smoothTpl, jpMale, 1, 0, () => 0.1);
  assert.equal(
    instJpMale.steps[0].choices?.find((c) => c.id === 'c1-keigo')?.textPlayId,
    `Selamat malam, Bapak ${jpMale.surnamePlain}. Terima kasih telah menunggu.`
  );

  const instJpFemale = instantiateTemplateWithGuest(smoothTpl, jpFemale, 1, 1, () => 0.2);
  assert.equal(
    instJpFemale.steps[0].choices?.find((c) => c.id === 'c1-keigo')?.textPlayId,
    `Selamat malam, Ibu ${jpFemale.surnamePlain}. Terima kasih telah menunggu.`
  );

  const instIntlMale = instantiateTemplateWithGuest(typoTpl, intlMale, 1, 2, () => 0.3);
  assert.equal(
    instIntlMale.steps[0].choices?.find((c) => c.id === 'c1-keigo')?.textPlayId,
    `Selamat datang, Bapak ${intlMale.guestName}. Izinkan saya memeriksa reservasi Anda.`
  );

  const instIntlFemale = instantiateTemplateWithGuest(typoTpl, intlFemale, 1, 3, () => 0.4);
  assert.equal(
    instIntlFemale.steps[0].choices?.find((c) => c.id === 'c1-keigo')?.textPlayId,
    `Selamat datang, Ibu ${intlFemale.guestName}. Izinkan saya memeriksa reservasi Anda.`
  );

  // Zero unresolved brace tokens across all 28 templates for all 4 profile types
  for (const tpl of ALL_SCENARIO_TEMPLATES) {
    for (const prof of [jpMale, jpFemale, intlMale, intlFemale]) {
      const inst = instantiateTemplateWithGuest(tpl, prof, 2, 0, () => 0.25);
      for (const st of inst.steps) {
        assert.equal(/\{guest_(name|honorific)\}/.test(st.guestLinePlayId ?? ''), false);
        for (const ch of st.choices ?? []) {
          assert.equal(/\{guest_(name|honorific)\}/.test(ch.textPlayId ?? ''), false);
          assert.equal(/\{guest_(name|honorific)\}/.test(ch.mistakeExplanationPlayId ?? ''), false);
        }
      }
    }
  }
});

test('StaffCounterBar renders Skip button only while staff is speaking, immediately left of the audio button', () => {
  const speakingMarkup = renderToStaticMarkup(
    React.createElement(StaffCounterBar, {
      language: 'en',
      staffLine: {
        ja: 'かしこまりました。{guest_name}様[さま]。',
        en: 'Certainly, right away.',
        id: 'Baik, segera kami proses.',
        playId: 'Baik, segera kami proses.',
        isSpeaking: true,
      },
      showFurigana: true,
      showTranslation: false,
      onSpeakStaff: () => {},
      onSkipStaff: () => {},
    })
  );

  const skipIdx = speakingMarkup.indexOf('data-testid="skip-staff-speaking-btn"');
  const speakerIdx = speakingMarkup.indexOf('aria-label="Replay staff audio"');
  assert.ok(skipIdx > -1, 'Skip button should render while staff is speaking');
  assert.ok(speakerIdx > -1, 'Speaker button should render while staffLine is present');
  assert.ok(
    skipIdx < speakerIdx,
    'Skip button must appear immediately to the left of the speaker button'
  );
  assert.ok(speakingMarkup.includes('>Skip<'));

  const jaSpeakingMarkup = renderToStaticMarkup(
    React.createElement(StaffCounterBar, {
      language: 'ja',
      staffLine: {
        ja: 'お名前[なまえ]を頂戴[ちょうだい]できますか。',
        id: 'Boleh saya tahu nama Anda?',
        isSpeaking: true,
      },
      showFurigana: true,
      showTranslation: false,
      onSpeakStaff: () => {},
      onSkipStaff: () => {},
    })
  );
  assert.ok(jaSpeakingMarkup.includes('<ruby>'));
  assert.ok(jaSpeakingMarkup.includes('>スキップ<'));

  const idleMarkup = renderToStaticMarkup(
    React.createElement(StaffCounterBar, {
      language: 'id',
      staffLine: {
        ja: 'かしこまりました。',
        id: 'Baik, segera kami proses.',
        playId: 'Baik, segera kami proses.',
        isSpeaking: false,
      },
      showFurigana: false,
      showTranslation: false,
      onSpeakStaff: () => {},
      onSkipStaff: () => {},
    })
  );
  assert.equal(idleMarkup.includes('skip-staff-speaking-btn'), false);
  assert.ok(idleMarkup.includes('aria-label="Putar ulang audio staf"'));

  const emptyMarkup = renderToStaticMarkup(
    React.createElement(StaffCounterBar, {
      language: 'en',
      staffLine: null,
      showFurigana: false,
      showTranslation: false,
      onSpeakStaff: () => {},
      onSkipStaff: () => {},
    })
  );
  assert.equal(emptyMarkup.includes('skip-staff-speaking-btn'), false);
});

test('skipping an active staff sequence stops queued callbacks/timers and prevents double progression', () => {
  let capturedStaffOnEnd: (() => void) | undefined;
  let queuedTimerCb: (() => void) | undefined;
  const spoke: Array<{ role?: string; text: string }> = [];
  let guestTurnReadyCount = 0;

  let pendingTurn: (() => void) | null = () => {
    pendingTurn = null;
    guestTurnReadyCount += 1;
  };

  runStaffThenGuestSequence(
    {
      staffPlainText: 'Certainly, right away.',
      guestPlainText: 'Thank you very much.',
      ttsEnabled: true,
      language: 'en',
      pauseMs: 400,
      onGuestTurnReady: () => {
        pendingTurn?.();
      },
    },
    (text, enabled, options) => {
      if (!enabled) return;
      spoke.push({ role: options?.role, text });
      if (options?.role === 'staff') {
        capturedStaffOnEnd = options.onEnd;
      }
    },
    (cb) => {
      queuedTimerCb = cb;
      return 999;
    }
  );

  assert.equal(spoke.length, 1);
  assert.equal(spoke[0].role, 'staff');

  // Simulate Skip click: stop active speech/timers and flush pending turn once
  stopSpeech();
  const flushPendingTurn = () => {
    const fn = pendingTurn;
    pendingTurn = null;
    fn?.();
  };
  flushPendingTurn();

  // Simulate rapid double-click (no pending turn left)
  flushPendingTurn();

  // Simulate stale staff onEnd and queued auto-advance timer firing late
  capturedStaffOnEnd?.();
  queuedTimerCb?.();

  assert.equal(guestTurnReadyCount, 1, 'Guest turn must advance strictly once');
  assert.equal(
    spoke.filter((s) => s.role === 'guest').length,
    0,
    'Stale sequence must not emit duplicate guest speech after stopSpeech()'
  );
});




