import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  generateDailyShiftBase,
  generateStructuredShiftWithMemory,
} from './data/scenarios';
import { mergeHybridBonusScenario } from './data/scenarioRandomizer';
import { buildKamusEntries } from './data/dictionary';
import {
  createInitialRooms,
  evaluateShiftPerformance,
  prepareShuffledScenarios,
  shouldCompleteShiftAfterGuest,
} from './game/rules';
import {
  loadDailyProgress,
  recordShiftCompletion,
  resetDailyProgress,
  saveDailyProgress,
} from './game/progress';
import {
  AppLanguage,
  DailyProgressState,
  DialogueChoice,
  FeedbackPopupData,
  GameScreenState,
  GuestExpression,
  GuestScenario,
  HotelRoom,
  MistakeEntry,
  PmsActionType,
  ReservationRecord,
  RoomType,
  ScenarioPhrase,
  ShiftMode,
  ShiftStats,
  SmokingPref,
  StaffLineDisplay,
  TOTAL_DAILY_SHIFTS,
} from './types/game';
import {
  retroAudio,
  runStaffThenGuestSequence,
  speakSpeech,
  stopSpeech,
} from './utils/audio';
import { stripFurigana } from './utils/furigana';
import {
  cleanEmbeddedJapaneseTerms,
  loadSavedLanguage,
  pickLocalizedPrimary,
  saveLanguagePreference,
} from './utils/i18n';
import { StartScreen } from './components/StartScreen';
import { TopHud } from './components/TopHud';
import { LobbyScene, StaffCounterBar } from './components/LobbyScene';
import { DialogueBox } from './components/DialogueBox';
import { PmsModal } from './components/PmsModal';
import { IdInspectModal } from './components/IdInspectModal';
import { FeedbackToast } from './components/FeedbackToast';
import { TaskMemo } from './components/TaskMemo';
import { ShiftReportModal } from './components/ShiftReportModal';
import { PauseModal } from './components/PauseModal';
import { KamusModal } from './components/KamusModal';

const SHIFT_DURATION_SEC = 420; // 7 minutes per shift

function buildInitialReservationsForScenario(
  scenario: GuestScenario
): ReservationRecord[] {
  // Include a couple realistic background hotel bookings plus the guest's own bookings
  const bgBookings: ReservationRecord[] = [
    {
      id: 'bg-1',
      bookingCode: 'OM-1001',
      guestName: 'TAKAHASHI KENTA',
      roomType: 'Double',
      smoking: '禁煙',
      nights: 2,
      highFloorRequested: false,
      quietRequested: false,
      checkInStatus: 'CheckedIn',
      assignedRoom: '203',
      prepaid: true,
      extras: [],
      note: 'Tamu reguler (Sedang menginap)',
      noteJa: 'リピーター（滞在中）',
      noteEn: 'Returning Guest (Checked In)',
    },
    {
      id: 'bg-2',
      bookingCode: 'OM-1002',
      guestName: 'YAMAMOTO HANAKO',
      roomType: 'Single',
      smoking: '禁煙',
      nights: 3,
      highFloorRequested: true,
      quietRequested: false,
      checkInStatus: 'CheckedIn',
      assignedRoom: '502',
      prepaid: true,
      extras: [],
      note: 'Korporat (Sedang menginap)',
      noteJa: '法人契約（滞在中）',
      noteEn: 'Corporate Account (Checked In)',
    },
  ];

  return [...scenario.initialReservations, ...bgBookings];
}

export default function App() {
  const [screen, setScreen] = useState<GameScreenState>('title');
  const [dailyProgress, setDailyProgress] = useState<DailyProgressState>(() =>
    loadDailyProgress()
  );
  const [shiftDay, setShiftDay] = useState<number>(
    () => loadDailyProgress().unlockedShift
  );
  const [mode, setMode] = useState<ShiftMode>('hybrid');
  const [isLoadingAi, setIsLoadingAi] = useState<boolean>(false);
  const [loadingShiftDay, setLoadingShiftDay] = useState<number | null>(null);
  const [openDailyPathSignal, setOpenDailyPathSignal] = useState<number>(0);
  const [aiNotice, setAiNotice] = useState<string | null>(null);

  // Settings / Learning Toggles
  const [language, setLanguage] = useState<AppLanguage>(() => loadSavedLanguage());
  const [showTranslation, setShowTranslation] = useState<boolean>(false);
  const [showFurigana, setShowFurigana] = useState<boolean>(true);
  const [ttsEnabled, setTtsEnabled] = useState<boolean>(true);
  const [sfxEnabled, setSfxEnabled] = useState<boolean>(true);
  const effectiveShowFurigana = language === 'ja' && showFurigana;

  // Active Shift State
  const [scenarios, setScenarios] = useState<GuestScenario[]>(
    () => generateDailyShiftBase({ shiftDay: 1 }).scenarios
  );
  const [guestIdx, setGuestIdx] = useState<number>(0);
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [reactionReply, setReactionReply] = useState<{
    ja: string;
    en?: string;
    id: string;
  } | null>(null);
  const [guestExpression, setGuestExpression] =
    useState<GuestExpression>('neutral');
  const [staffLine, setStaffLine] = useState<StaffLineDisplay | null>(null);
  const [isSequencingDialogue, setIsSequencingDialogue] =
    useState<boolean>(false);

  // Cross-Shift Anti-Repeat Memory & Kamus Dictionary
  const [usedGuestNames, setUsedGuestNames] = useState<string[]>([]);
  const [recentTemplateIds, setRecentTemplateIds] = useState<string[]>([]);
  const [recentIssues, setRecentIssues] = useState<string[]>([]);
  const [encounteredAiScenarios, setEncounteredAiScenarios] = useState<
    GuestScenario[]
  >([]);
  const kamusEntries = useMemo(
    () => buildKamusEntries(encounteredAiScenarios, language),
    [encounteredAiScenarios, language]
  );

  // Hotel PMS World State
  const [rooms, setRooms] = useState<HotelRoom[]>(() => createInitialRooms());
  const [reservations, setReservations] = useState<ReservationRecord[]>([]);
  const [activeReservationId, setActiveReservationId] = useState<
    string | undefined
  >(undefined);
  const [completedPmsActions, setCompletedPmsActions] = useState<
    PmsActionType[]
  >([]);

  // Modals & Floating Memo
  const [isPmsOpen, setIsPmsOpen] = useState<boolean>(false);
  const [isInspectOpen, setIsInspectOpen] = useState<boolean>(false);
  const [isKamusOpen, setIsKamusOpen] = useState<boolean>(false);
  const [isMemoCollapsed, setIsMemoCollapsed] = useState<boolean>(false);
  const [feedbackPopup, setFeedbackPopup] = useState<FeedbackPopupData | null>(
    null
  );

  // Metrics & Timer
  const [timeRemainingSec, setTimeRemainingSec] =
    useState<number>(SHIFT_DURATION_SEC);
  const timeRemainingSecRef = useRef<number>(SHIFT_DURATION_SEC);
  timeRemainingSecRef.current = timeRemainingSec;

  const [reputation, setReputation] = useState<number>(88);
  const [keigoCorrect, setKeigoCorrect] = useState<number>(0);
  const [keigoTotal, setKeigoTotal] = useState<number>(0);
  const [pmsCorrect, setPmsCorrect] = useState<number>(0);
  const [pmsTotal, setPmsTotal] = useState<number>(0);
  const [guestsServed, setGuestsServed] = useState<number>(0);
  const [mistakes, setMistakes] = useState<MistakeEntry[]>([]);
  const [learnedPhrases, setLearnedPhrases] = useState<ScenarioPhrase[]>([]);

  const autostartCheckedRef = useRef(false);
  const dialogueSequenceEpochRef = useRef<number>(0);
  const pendingGuestTurnRef = useRef<(() => void) | null>(null);

  const currentScenario = scenarios[guestIdx] ?? scenarios[0];
  const currentStep = currentScenario?.steps[stepIdx] ?? currentScenario?.steps[0];

  // Keep document.body.dataset.state synced with game state machine
  useEffect(() => {
    document.body.dataset.state = screen;
  }, [screen]);

  const cancelPendingDialogueSequence = useCallback((flushPending = false) => {
    dialogueSequenceEpochRef.current += 1;
    stopSpeech();
    if (flushPending && pendingGuestTurnRef.current) {
      const fn = pendingGuestTurnRef.current;
      pendingGuestTurnRef.current = null;
      fn();
    } else {
      pendingGuestTurnRef.current = null;
      setIsSequencingDialogue(false);
    }
  }, []);

  useEffect(() => {
    if (screen !== 'playing') {
      cancelPendingDialogueSequence(false);
    }
  }, [screen, cancelPendingDialogueSequence]);

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  const handleChangeLanguage = useCallback(
    (nextLang: AppLanguage) => {
      cancelPendingDialogueSequence(false);
      stopSpeech();
      setLanguage(nextLang);
      saveLanguagePreference(nextLang);
    },
    [cancelPendingDialogueSequence]
  );

  const prepareScenarioWorld = useCallback(
    (scenario: GuestScenario, baseRooms: HotelRoom[]) => {
      dialogueSequenceEpochRef.current += 1;
      pendingGuestTurnRef.current = null;
      const nextRooms = baseRooms.map((rm) => {
        if (
          scenario.occupiedRoomSetup &&
          rm.roomNumber === scenario.occupiedRoomSetup.roomNumber
        ) {
          return {
            ...rm,
            status: 'Occupied' as const,
            occupantName: scenario.occupiedRoomSetup.occupantName,
          };
        }
        return rm;
      });
      setRooms(nextRooms);
      setReservations(buildInitialReservationsForScenario(scenario));
      setActiveReservationId(scenario.activeReservationId);
      setCompletedPmsActions([]);
      setStepIdx(0);
      setReactionReply(null);
      setStaffLine(null);
      setIsSequencingDialogue(false);
      setGuestExpression(scenario.steps[0]?.expression || 'neutral');
      setIsPmsOpen(false);
      setIsInspectOpen(false);
    },
    []
  );

  const beginShiftWithScenarios = useCallback(
    (
      shiftScenarios: GuestScenario[],
      targetDay: number,
      targetMode: ShiftMode,
      overrideDurationSec?: number
    ) => {
      const shuffledScenarios = prepareShuffledScenarios(shiftScenarios);
      const initialRooms = createInitialRooms();
      const duration = overrideDurationSec ?? SHIFT_DURATION_SEC;
      setScenarios(shuffledScenarios);
      setShiftDay(targetDay);
      setMode(targetMode);
      setGuestIdx(0);
      setGuestsServed(0);
      setReputation(88);
      setKeigoCorrect(0);
      setKeigoTotal(0);
      setPmsCorrect(0);
      setPmsTotal(0);
      setMistakes([]);
      setLearnedPhrases([]);
      setFeedbackPopup(null);
      setIsMemoCollapsed(false);
      setShowTranslation(false);
      setTimeRemainingSec(duration);
      timeRemainingSecRef.current = duration;
      prepareScenarioWorld(shuffledScenarios[0], initialRooms);
      setScreen('playing');
      retroAudio.bell(sfxEnabled);
      if (
        ttsEnabled &&
        shuffledScenarios[0]?.steps[0] &&
        !shuffledScenarios[0].steps[0].guestWaitingCueOnly
      ) {
        const firstStep = shuffledScenarios[0].steps[0];
        const firstLinePlain =
          language === 'en'
            ? pickLocalizedPrimary(
                'en',
                firstStep.guestLineJa,
                firstStep.guestLineEn,
                firstStep.guestLineId,
                'Good evening.'
              )
            : stripFurigana(firstStep.guestLineJa);
        speakSpeech(firstLinePlain, true, {
          role: 'guest',
          archetype: shuffledScenarios[0].archetype,
          language,
        });
      }
    },
    [language, prepareScenarioWorld, sfxEnabled, ttsEnabled]
  );

  const handleResetProgress = useCallback(() => {
    const clean = resetDailyProgress();
    setDailyProgress(clean);
    setShiftDay(clean.unlockedShift);
    setUsedGuestNames([]);
    setRecentTemplateIds([]);
    setRecentIssues([]);
  }, []);

  const handleToggleDebugUnlockAll = useCallback(() => {
    setDailyProgress((prev) => {
      const next: DailyProgressState = {
        ...prev,
        debugUnlockAll: !prev.debugUnlockAll,
      };
      saveDailyProgress(next);
      return next;
    });
  }, []);

  const handleStartShift = useCallback(
    async (overrideDay?: number) => {
      if (isLoadingAi) return;
      const resolvedDay = Math.max(
        1,
        Math.min(TOTAL_DAILY_SHIFTS, overrideDay ?? shiftDay)
      );
      cancelPendingDialogueSequence(false);
      setAiNotice(null);

      // Build progressive curated base (2-3 guests mapped from the 28-scenario pool)
      const base = generateDailyShiftBase({
        shiftDay: resolvedDay,
        usedGuestNames,
      });

      setLoadingShiftDay(resolvedDay);
      setIsLoadingAi(true);

      let finalScenarios = base.scenarios;
      let finalUsedGuestNames = base.nextUsedGuestNames;

      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 3500);

      try {
        const res = await fetch('/api/generate-shift', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            shiftDay: resolvedDay,
            language,
            count: 1,
            optional: true,
            previouslyUsedNames: [
              ...usedGuestNames.slice(-24),
              ...base.scenarios.map((s) => s.guestName),
            ],
            previouslyUsedIssues: recentIssues.slice(-12),
          }),
        });
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data?.scenarios) && data.scenarios.length > 0) {
            const merged = mergeHybridBonusScenario(
              base.scenarios,
              data.scenarios,
              resolvedDay
            );
            finalScenarios = merged.scenarios;
            if (merged.addedBonus) {
              finalUsedGuestNames = [
                ...finalUsedGuestNames,
                merged.addedBonus.guestName,
              ];
              setEncounteredAiScenarios((prev) => [
                ...prev,
                merged.addedBonus!,
              ]);
            }
          }
        }
      } catch {
        // Hybrid mode runs seamlessly with curated scenarios when AI bonus is unavailable or times out
      } finally {
        window.clearTimeout(timeoutId);
        setIsLoadingAi(false);
        setLoadingShiftDay(null);
      }

      setUsedGuestNames(finalUsedGuestNames);
      setRecentTemplateIds(base.nextRecentTemplateIds);
      setRecentIssues((prev) =>
        [...prev, ...finalScenarios.map((s) => s.titleId)].slice(-18)
      );
      beginShiftWithScenarios(finalScenarios, resolvedDay, 'hybrid');
    },
    [
      beginShiftWithScenarios,
      cancelPendingDialogueSequence,
      isLoadingAi,
      language,
      recentIssues,
      shiftDay,
      usedGuestNames,
    ]
  );

  // Support ?autostart=1 (and optional ?timer=N for automated overtime testing)
  useEffect(() => {
    if (autostartCheckedRef.current) return;
    autostartCheckedRef.current = true;
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      const timerParam = Number(params.get('timer'));
      const customDuration =
        Number.isFinite(timerParam) && timerParam > 0 ? timerParam : undefined;
      const generated = generateDailyShiftBase({ shiftDay: 1 });
      beginShiftWithScenarios(generated.scenarios, 1, 'hybrid', customDuration);
    }
  }, [beginShiftWithScenarios]);

  // Shift countdown timer (gracefully pauses at 00:00 in "LAST GUEST / 最終対応中" overtime mode)
  useEffect(() => {
    if (screen !== 'playing') return;
    const timer = window.setInterval(() => {
      setTimeRemainingSec((prev) => {
        if (prev <= 0) {
          return 0;
        }
        if (prev === 1) {
          retroAudio.bell(sfxEnabled);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [screen, sfxEnabled]);

  // Global keyboard Escape / P pause handler during playing
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (screen === 'playing') {
        if (e.key === 'Escape') {
          if (isInspectOpen) {
            setIsInspectOpen(false);
          } else if (isPmsOpen) {
            setIsPmsOpen(false);
          } else {
            cancelPendingDialogueSequence(true);
            setScreen('paused');
          }
        } else if (
          (e.key === 'p' || e.key === 'P') &&
          !isPmsOpen &&
          !isInspectOpen &&
          document.activeElement?.tagName !== 'INPUT'
        ) {
          cancelPendingDialogueSequence(true);
          setScreen('paused');
        }
      } else if (screen === 'paused' && e.key === 'Escape' && !isKamusOpen) {
        setScreen('playing');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    screen,
    isInspectOpen,
    isPmsOpen,
    isKamusOpen,
    cancelPendingDialogueSequence,
  ]);

  const recordMistake = useCallback(
    (entry: Omit<MistakeEntry, 'id' | 'guestName'>) => {
      retroAudio.errorBuzz(sfxEnabled);
      setReputation((r) =>
        Math.max(0, Math.min(100, r + entry.reputationPenalty))
      );
      const id = `mk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setMistakes((prev) => [
        ...prev,
        {
          id,
          guestName: currentScenario.guestName,
          ...entry,
        },
      ]);
      setFeedbackPopup({
        id,
        category: entry.category,
        explanationId: entry.explanationId,
        explanationJa: entry.explanationJa,
        explanationEn: entry.explanationEn,
        recommendedJa: entry.recommendedJa,
        recommendedEn: entry.recommendedEn,
        recommendedId: entry.recommendedId,
        reputationPenalty: entry.reputationPenalty,
      });
    },
    [currentScenario?.guestName, sfxEnabled]
  );

  const advanceToNextGuestOrEnd = useCallback(
    (currentRooms: HotelRoom[]) => {
      // Save learned phrases from completed guest
      setLearnedPhrases((prev) => {
        const existing = new Set(prev.map((p) => p.phraseJa));
        const additions = currentScenario.keyPhrases.filter(
          (p) => !existing.has(p.phraseJa)
        );
        return [...prev, ...additions];
      });

      const nextServed = guestsServed + 1;
      setGuestsServed(nextServed);

      const nextGuestIndex = guestIdx + 1;
      if (
        shouldCompleteShiftAfterGuest(
          nextGuestIndex,
          scenarios.length,
          timeRemainingSecRef.current
        )
      ) {
        const finalStats: ShiftStats = {
          shiftDay,
          mode,
          guestsServed: nextServed,
          totalGuests: scenarios.length,
          reputation,
          keigoCorrect,
          keigoTotal,
          pmsCorrect,
          pmsTotal,
          timeRemainingSec: timeRemainingSecRef.current,
          totalShiftSec: SHIFT_DURATION_SEC,
          mistakes,
          learnedPhrases,
        };
        const evaluation = evaluateShiftPerformance(finalStats);
        setDailyProgress((prev) => {
          const next = recordShiftCompletion(
            prev,
            shiftDay,
            evaluation.rank,
            TOTAL_DAILY_SHIFTS
          );
          saveDailyProgress(next);
          return next;
        });
        retroAudio.successChime(sfxEnabled);
        stopSpeech();
        setScreen('gameover');
        return;
      }

      const nextScenario = scenarios[nextGuestIndex];
      setGuestIdx(nextGuestIndex);
      prepareScenarioWorld(nextScenario, currentRooms);
      retroAudio.bell(sfxEnabled);
      if (
        ttsEnabled &&
        nextScenario.steps[0] &&
        !nextScenario.steps[0].guestWaitingCueOnly
      ) {
        const nextStep0 = nextScenario.steps[0];
        const nextPlain =
          language === 'en'
            ? pickLocalizedPrimary(
                'en',
                nextStep0.guestLineJa,
                nextStep0.guestLineEn,
                nextStep0.guestLineId,
                'Good evening.'
              )
            : stripFurigana(nextStep0.guestLineJa);
        speakSpeech(nextPlain, true, {
          role: 'guest',
          archetype: nextScenario.archetype,
          language,
        });
      }
    },
    [
      currentScenario,
      guestIdx,
      guestsServed,
      keigoCorrect,
      keigoTotal,
      language,
      learnedPhrases,
      mistakes,
      mode,
      pmsCorrect,
      pmsTotal,
      prepareScenarioWorld,
      reputation,
      scenarios,
      sfxEnabled,
      shiftDay,
      ttsEnabled,
    ]
  );

  const advanceStep = useCallback(
    (currentRooms: HotelRoom[]) => {
      dialogueSequenceEpochRef.current += 1;
      pendingGuestTurnRef.current = null;
      stopSpeech();
      setIsSequencingDialogue(false);

      const nextStepIdx = stepIdx + 1;
      if (nextStepIdx < currentScenario.steps.length) {
        const nextStep = currentScenario.steps[nextStepIdx];
        setStepIdx(nextStepIdx);
        setReactionReply(null);
        setFeedbackPopup(null);
        if (nextStep.waitFor === 'dialogue') {
          setStaffLine(null);
        }
        setGuestExpression(nextStep.expression);
        setCompletedPmsActions([]);
        retroAudio.blip(sfxEnabled);
        if (ttsEnabled && !nextStep.guestWaitingCueOnly) {
          const stepPlain =
            language === 'en'
              ? pickLocalizedPrimary(
                  'en',
                  nextStep.guestLineJa,
                  nextStep.guestLineEn,
                  nextStep.guestLineId,
                  'Excuse me.'
                )
              : stripFurigana(nextStep.guestLineJa);
          speakSpeech(stepPlain, true, {
            role: 'guest',
            archetype: currentScenario.archetype,
            language,
          });
        }
      } else {
        advanceToNextGuestOrEnd(currentRooms);
      }
    },
    [
      advanceToNextGuestOrEnd,
      currentScenario,
      language,
      sfxEnabled,
      stepIdx,
      ttsEnabled,
    ]
  );

  const handleSelectDialogueChoice = (choice: DialogueChoice) => {
    if (isSequencingDialogue) return;

    const isEn = language === 'en';
    const staffPlain = isEn
      ? pickLocalizedPrimary('en', choice.textJa, choice.textEn, choice.textId, 'Certainly.')
      : stripFurigana(choice.textJa);
    const guestReplyPlain = isEn
      ? choice.guestReplyEn
        ? choice.guestReplyEn
        : choice.guestReplyId
          ? cleanEmbeddedJapaneseTerms(choice.guestReplyId, 'en')
          : undefined
      : choice.guestReplyJa
        ? stripFurigana(choice.guestReplyJa)
        : undefined;

    dialogueSequenceEpochRef.current += 1;
    const sequenceEpoch = dialogueSequenceEpochRef.current;

    setKeigoTotal((t) => t + 1);
    setStaffLine({
      ja: choice.textJa,
      en: choice.textEn,
      id: choice.textId,
      isSpeaking: true,
    });
    setIsSequencingDialogue(true);

    const commitGuestTurn = () => {
      pendingGuestTurnRef.current = null;
      setIsSequencingDialogue(false);
      setStaffLine({
        ja: choice.textJa,
        en: choice.textEn,
        id: choice.textId,
        isSpeaking: false,
      });
      setGuestExpression(choice.reactionExpression);

      if (choice.isCorrect) {
        retroAudio.successChime(sfxEnabled);
        setKeigoCorrect((c) => c + 1);
        setReputation((r) =>
          Math.max(0, Math.min(100, r + choice.reputationDelta))
        );
      } else {
        recordMistake({
          category: isEn ? 'Bahasa / Hospitality' : 'Bahasa / Keigo',
          playerAction: staffPlain,
          explanationJa:
            choice.mistakeExplanationJa ||
            '日本のビジネスホテルのおもてなし基準にふさわしい丁寧な敬語表現を選びましょう。',
          explanationEn:
            choice.mistakeExplanationEn ||
            'Please choose a polite, clear, and SOP-compliant front-desk response.',
          explanationId:
            choice.mistakeExplanationId ||
            (isEn
              ? 'Pilihan respons kurang sesuai dengan standar hospitality hotel.'
              : 'Pilihan respons kurang sesuai dengan standar Omotenashi hotel bisnis Jepang.'),
          recommendedJa: isEn ? undefined : choice.recommendedJa,
          recommendedEn: choice.recommendedEn,
          recommendedId: isEn
            ? cleanEmbeddedJapaneseTerms(choice.recommendedId, 'en') ||
              'Gunakan ungkapan Bahasa Inggris perhotelan yang sopan.'
            : choice.recommendedId || 'Gunakan ungkapan Keigo yang sopan.',
          reputationPenalty: choice.reputationDelta,
        });
      }

      if ((choice.guestReplyJa || choice.guestReplyEn) && choice.guestReplyId) {
        setReactionReply({
          ja: choice.guestReplyJa || '',
          en: choice.guestReplyEn,
          id: choice.guestReplyId,
        });
      } else {
        advanceStep(rooms);
      }
    };

    pendingGuestTurnRef.current = commitGuestTurn;

    runStaffThenGuestSequence({
      staffPlainText: staffPlain,
      guestPlainText: guestReplyPlain,
      ttsEnabled,
      archetype: currentScenario.archetype,
      language,
      onGuestTurnReady: () => {
        if (dialogueSequenceEpochRef.current !== sequenceEpoch) return;
        commitGuestTurn();
      },
    });
  };

  const markPmsActionCompleted = (action: PmsActionType) => {
    setCompletedPmsActions((prev) => {
      if (prev.includes(action)) return prev;
      setPmsTotal((t) => t + 1);
      setPmsCorrect((c) => c + 1);
      return [...prev, action];
    });
  };

  const handleCreateWalkin = (data: {
    guestName: string;
    roomType: RoomType;
    smoking: SmokingPref;
    nights: number;
    highFloorRequested: boolean;
    quietRequested: boolean;
  }) => {
    const newId = `walkin-${Date.now()}`;
    const seedExtras =
      currentScenario.initialReservations[0]?.extras?.map((ex) => ({ ...ex })) ??
      (currentScenario.pmsExpectations.depositAmount &&
      !currentScenario.pmsExpectations.isDepositPreAuthOnly
        ? [
            {
              labelJa: 'デポジット（保証金[ほしょうきん]）',
              labelEn: 'Security Deposit',
              labelId: `Deposit Jaminan (${data.nights} malam, kembali saat check-out)`,
              amount: currentScenario.pmsExpectations.depositAmount,
            },
          ]
        : []);
    const newRec: ReservationRecord = {
      id: newId,
      bookingCode: `WI-${Math.floor(1000 + Math.random() * 8999)}`,
      guestName: data.guestName,
      roomType: data.roomType,
      smoking: data.smoking,
      nights: data.nights,
      highFloorRequested: data.highFloorRequested,
      quietRequested: data.quietRequested,
      checkInStatus: 'Pending',
      prepaid: false,
      customNightRate: currentScenario.pmsExpectations.customNightRate,
      roomPlanLabel: currentScenario.pmsExpectations.roomPlanLabel,
      roomPlanLabelJa: currentScenario.pmsExpectations.roomPlanLabelJa,
      roomPlanLabelEn: currentScenario.pmsExpectations.roomPlanLabelEn,
      extras: seedExtras,
      note: currentScenario.pmsExpectations.roomPlanLabel
        ? `Reservasi Baru · ${currentScenario.pmsExpectations.roomPlanLabel}`
        : 'Walk-in Baru',
      noteJa: currentScenario.pmsExpectations.roomPlanLabelJa
        ? `新規予約 · ${currentScenario.pmsExpectations.roomPlanLabelJa}`
        : 'ウォークイン新規',
      noteEn: currentScenario.pmsExpectations.roomPlanLabelEn
        ? `New Reservation · ${currentScenario.pmsExpectations.roomPlanLabelEn}`
        : currentScenario.pmsExpectations.roomPlanLabel
          ? `New Reservation · ${cleanEmbeddedJapaneseTerms(currentScenario.pmsExpectations.roomPlanLabel, 'en')}`
          : 'New Walk-in',
    };
    setReservations((prev) => [newRec, ...prev]);
    setActiveReservationId(newId);
    retroAudio.stamp(sfxEnabled);
    markPmsActionCompleted('CREATE_WALKIN');
  };

  const handleResolveDuplicate = (dupId: string) => {
    setReservations((prev) =>
      prev.map((r) =>
        r.id === dupId ? { ...r, checkInStatus: 'Cancelled' } : r
      )
    );
    retroAudio.stamp(sfxEnabled);
    markPmsActionCompleted('RESOLVE_DUPLICATE');
  };

  const handleVerifyId = () => {
    retroAudio.successChime(sfxEnabled);
    markPmsActionCompleted('VERIFY_ID');
  };

  const handleFlagDiscrepancy = (
    reason: 'NAME_TYPO' | 'DOUBLE_BOOKING' | 'NO_ID' | 'EXPIRED_ID'
  ) => {
    retroAudio.stamp(sfxEnabled);
    if (reason === 'NAME_TYPO' && activeReservationId) {
      setReservations((prev) =>
        prev.map((r) =>
          r.id === activeReservationId
            ? {
                ...r,
                guestName: currentScenario.document.holderName,
                note: `${r.note || ''} (Nama dikoreksi sesuai paspor)`.trim(),
                noteJa: `${r.noteJa || r.note || ''}（本人確認書類に合わせ氏名修正済）`.trim(),
                noteEn: `${r.noteEn || cleanEmbeddedJapaneseTerms(r.note, 'en') || ''} (Name corrected to match ID)`.trim(),
              }
            : r
        )
      );
    }
    markPmsActionCompleted('FLAG_ID_DISCREPANCY');
  };

  const handleAssignOrChangeRoom = (roomNumber: string) => {
    const reqs = currentStep?.requiredPmsActions || [];
    const isRoomChange = reqs.includes('CHANGE_ROOM');

    setRooms((prevRooms) =>
      prevRooms.map((rm) => {
        // Free old room if moving? Keep old room as Occupied until player marks Maintenance or moves
        if (rm.roomNumber === roomNumber) {
          return {
            ...rm,
            status: 'Occupied',
            occupantName: currentScenario.guestName,
          };
        }
        return rm;
      })
    );

    if (activeReservationId) {
      setReservations((prev) =>
        prev.map((r) =>
          r.id === activeReservationId
            ? { ...r, assignedRoom: roomNumber, checkInStatus: 'CheckedIn' }
            : r
        )
      );
    }

    retroAudio.stamp(sfxEnabled);
    markPmsActionCompleted(isRoomChange ? 'CHANGE_ROOM' : 'ASSIGN_ROOM');
  };

  const handleMarkMaintenance = (roomNumber: string) => {
    const expectedBroken = currentScenario.pmsExpectations.oldBrokenRoom;
    if (expectedBroken && roomNumber !== expectedBroken) {
      setPmsTotal((t) => t + 1);
      recordMistake({
        category: 'SOP / PMS',
        playerAction:
          language === 'en'
            ? `Mark room ${roomNumber} as Maintenance`
            : `${roomNumber}号室を故障登録`,
        explanationJa: `故障対象は${roomNumber}号室ではなく${expectedBroken}号室です。`,
        explanationEn: `The reported out-of-order room is ${expectedBroken}, not room ${roomNumber}.`,
        explanationId: `Kamar yang bermasalah adalah kamar ${expectedBroken}, bukan kamar ${roomNumber}.`,
        recommendedJa: `${expectedBroken}号室を選択して「故障」に設定してください。`,
        recommendedEn: `Select room ${expectedBroken} and mark it as Maintenance.`,
        recommendedId:
          language === 'en'
            ? `Klik kamar ${expectedBroken} lalu tandai Maintenance.`
            : `Klik kamar ${expectedBroken} lalu tandai 故障 (Maintenance).`,
        reputationPenalty: -6,
      });
      return;
    }

    setRooms((prev) =>
      prev.map((rm) =>
        rm.roomNumber === roomNumber
          ? { ...rm, status: 'Maintenance', occupantName: undefined }
          : rm
      )
    );
    retroAudio.stamp(sfxEnabled);
    markPmsActionCompleted('MARK_MAINTENANCE');
  };

  const handleReissueKey = (roomNumber: string) => {
    const expectedRoom = currentScenario.pmsExpectations.targetOccupiedRoom;
    if (expectedRoom && roomNumber !== expectedRoom) {
      setPmsTotal((t) => t + 1);
      recordMistake({
        category: 'SOP / PMS',
        playerAction:
          language === 'en'
            ? `Reissue key for room ${roomNumber}`
            : `${roomNumber}号室のキー再発行`,
        explanationJa: `お客様が宿泊中の客室は${roomNumber}号室ではなく${expectedRoom}号室です。`,
        explanationEn: `The guest's active room is ${expectedRoom}, not room ${roomNumber}.`,
        explanationId: `Kamar tamu yang sedang aktif adalah kamar ${expectedRoom}, bukan ${roomNumber}!`,
        recommendedJa: `${expectedRoom}号室を選択して「キー再発行」を実行してください。`,
        recommendedEn: `Select room ${expectedRoom} and click Reissue Key.`,
        recommendedId:
          language === 'en'
            ? `Pilih kamar ${expectedRoom} lalu klik Reissue Key (Terbitkan Ulang Kunci).`
            : `Pilih kamar ${expectedRoom} lalu klik キー再発行 (Terbitkan Ulang Kunci).`,
        reputationPenalty: -7,
      });
      return;
    }
    retroAudio.stamp(sfxEnabled);
    markPmsActionCompleted('REISSUE_KEY');
  };

  const handleExtendStay = (roomNumber?: string) => {
    const expectedRoom = currentScenario.pmsExpectations.targetOccupiedRoom;
    if (expectedRoom && roomNumber && roomNumber !== expectedRoom) {
      setPmsTotal((t) => t + 1);
      recordMistake({
        category: 'SOP / PMS',
        playerAction:
          language === 'en'
            ? `Extend stay for room ${roomNumber}`
            : `${roomNumber}号室の延泊処理`,
        explanationJa: `お客様のご宿泊部屋は${roomNumber}号室ではなく${expectedRoom}号室です。`,
        explanationEn: `The guest is staying in room ${expectedRoom}, not room ${roomNumber}.`,
        explanationId: `Tamu menginap di kamar ${expectedRoom}, bukan kamar ${roomNumber}.`,
        recommendedJa: `該当予約または${expectedRoom}号室から「+1泊延長」を実行してください。`,
        recommendedEn: `Click Extend +1 Night on the active reservation or room ${expectedRoom}.`,
        recommendedId:
          language === 'en'
            ? `Klik Extend +1 Night pada reservasi aktif atau kamar ${expectedRoom}.`
            : `Klik +1泊延長 pada reservasi aktif atau kamar ${expectedRoom}.`,
        reputationPenalty: -6,
      });
      return;
    }

    const extRate =
      currentScenario.pmsExpectations.extensionNightRate ??
      (currentScenario.pmsExpectations.roomType === 'Single' ? 9800 : 14800);

    if (activeReservationId) {
      setReservations((prev) =>
        prev.map((r) => {
          if (r.id !== activeReservationId) return r;
          const alreadyAdded = r.extras.some((e) => e.labelJa.includes('延泊'));
          if (alreadyAdded) return r;
          return {
            ...r,
            nights: r.nights + 1,
            extras: [
              ...r.extras,
              {
                labelJa: '延泊[えんぱく]追加[ついか]（1泊[はく]）',
                labelEn: 'Stay Extension (+1 Night)',
                labelId: 'Perpanjangan Menginap (+1 Malam)',
                amount: extRate,
              },
            ],
            note: `${r.note || ''} · Diperpanjang +1 Malam`.trim(),
            noteJa: `${r.noteJa || r.note || ''} · +1泊延泊済`.trim(),
            noteEn: `${r.noteEn || cleanEmbeddedJapaneseTerms(r.note, 'en') || ''} · Extended +1 Night`.trim(),
          };
        })
      );
    }

    retroAudio.stamp(sfxEnabled);
    markPmsActionCompleted('EXTEND_STAY');
  };

  const handleStoreLuggage = (resId: string) => {
    setReservations((prev) =>
      prev.map((r) =>
        r.id === resId
          ? {
              ...r,
              note: `${r.note || ''} · Bagasi dititipkan di Front Desk`.trim(),
              noteJa: `${r.noteJa || r.note || ''} · フロントにて手荷物お預かり済`.trim(),
              noteEn: `${r.noteEn || cleanEmbeddedJapaneseTerms(r.note, 'en') || ''} · Luggage stored at Front Desk`.trim(),
            }
          : r
      )
    );
    retroAudio.stamp(sfxEnabled);
    markPmsActionCompleted('STORE_LUGGAGE');
  };

  const handleResolveLostFound = (resId: string) => {
    setReservations((prev) =>
      prev.map((r) =>
        r.id === resId
          ? {
              ...r,
              note: `${r.note || ''} · Barang tertinggal sudah diserahkan`.trim(),
              noteJa: `${r.noteJa || r.note || ''} · お忘れ物お渡し済`.trim(),
              noteEn: `${r.noteEn || cleanEmbeddedJapaneseTerms(r.note, 'en') || ''} · Lost item returned to guest`.trim(),
            }
          : r
      )
    );
    retroAudio.stamp(sfxEnabled);
    markPmsActionCompleted('RESOLVE_LOST_FOUND');
  };

  const handleProcessPayment = (): boolean => {
    retroAudio.cashRegister(sfxEnabled);
    markPmsActionCompleted('PROCESS_PAYMENT');
    return true;
  };

  const handleIssueReceipt = () => {
    retroAudio.stamp(sfxEnabled);
    if (currentScenario.category === 'checkout' && activeReservationId) {
      const activeRes = reservations.find((r) => r.id === activeReservationId);
      setReservations((prev) =>
        prev.map((r) =>
          r.id === activeReservationId
            ? { ...r, checkInStatus: 'CheckedOut' }
            : r
        )
      );
      if (activeRes?.assignedRoom) {
        setRooms((prev) =>
          prev.map((rm) =>
            rm.roomNumber === activeRes.assignedRoom
              ? { ...rm, status: 'Dirty', occupantName: undefined }
              : rm
          )
        );
      }
    }
    markPmsActionCompleted('ISSUE_RECEIPT');
  };

  const shiftStats: ShiftStats = useMemo(
    () => ({
      shiftDay,
      mode,
      guestsServed,
      totalGuests: scenarios.length,
      reputation,
      keigoCorrect,
      keigoTotal,
      pmsCorrect,
      pmsTotal,
      timeRemainingSec,
      totalShiftSec: SHIFT_DURATION_SEC,
      mistakes,
      learnedPhrases,
    }),
    [
      guestsServed,
      keigoCorrect,
      keigoTotal,
      learnedPhrases,
      mistakes,
      mode,
      pmsCorrect,
      pmsTotal,
      reputation,
      scenarios.length,
      shiftDay,
      timeRemainingSec,
    ]
  );

  if (screen === 'title') {
    return (
      <>
        <StartScreen
          language={language}
          onChangeLanguage={handleChangeLanguage}
          dailyProgress={dailyProgress}
          openDailyPathSignal={openDailyPathSignal}
          onStartShift={handleStartShift}
          onResetProgress={handleResetProgress}
          onToggleDebugUnlockAll={handleToggleDebugUnlockAll}
          onOpenKamus={() => {
            retroAudio.keyClick(sfxEnabled);
            setIsKamusOpen(true);
          }}
          isLoadingAi={isLoadingAi}
          loadingShiftDay={loadingShiftDay}
          aiNotice={aiNotice}
          showTranslation={showTranslation}
          onToggleTranslation={() => setShowTranslation((v) => !v)}
          showFurigana={effectiveShowFurigana}
          onToggleFurigana={() => setShowFurigana((v) => !v)}
          ttsEnabled={ttsEnabled}
          onToggleTts={() => {
            setTtsEnabled((v) => {
              if (v) stopSpeech();
              return !v;
            });
          }}
          sfxEnabled={sfxEnabled}
          onToggleSfx={() => setSfxEnabled((v) => !v)}
          onRingBell={() => retroAudio.bell(sfxEnabled)}
        />

        {isKamusOpen && (
          <KamusModal
            language={language}
            entries={kamusEntries}
            showFurigana={effectiveShowFurigana}
            showTranslation={showTranslation}
            onToggleFurigana={() => setShowFurigana((v) => !v)}
            onSpeakWord={(plain) =>
              speakSpeech(plain, true, { role: 'staff', language })
            }
            onClose={() => {
              stopSpeech();
              setIsKamusOpen(false);
            }}
          />
        )}
      </>
    );
  }

  const requiredActions = currentStep?.requiredPmsActions || [];

  return (
    <div className="h-dvh max-h-dvh w-full bg-[#161210] text-[#fef6e4] grid grid-rows-[auto_minmax(0,1fr)] overflow-hidden">
      <TopHud
        language={language}
        shiftDay={shiftDay}
        timeRemainingSec={timeRemainingSec}
        guestsServed={guestsServed}
        totalGuests={scenarios.length}
        reputation={reputation}
        showTranslation={showTranslation}
        onToggleTranslation={() => setShowTranslation((v) => !v)}
        showFurigana={effectiveShowFurigana}
        onToggleFurigana={() => setShowFurigana((v) => !v)}
        ttsEnabled={ttsEnabled}
        onToggleTts={() => {
          setTtsEnabled((v) => {
            if (v) stopSpeech();
            return !v;
          });
        }}
        sfxEnabled={sfxEnabled}
        onToggleSfx={() => setSfxEnabled((v) => !v)}
        onPause={() => {
          cancelPendingDialogueSequence(true);
          setScreen('paused');
        }}
      />

      {currentScenario && currentStep && (
        <main className="min-h-0 grid grid-rows-[minmax(150px,32dvh)_auto_minmax(0,1fr)] landscape:grid-rows-[minmax(104px,1fr)_auto_auto] md:portrait:grid-rows-[minmax(240px,1fr)_auto_auto] lg:grid-rows-[minmax(240px,1fr)_auto_auto] lg:landscape:grid-rows-[minmax(240px,1fr)_auto_auto] overflow-hidden">
          <LobbyScene
            language={language}
            guestName={currentScenario.guestName}
            scenarioTitleJa={currentScenario.titleJa}
            scenarioTitleEn={currentScenario.titleEn}
            scenarioTitleId={currentScenario.titleId}
            archetype={currentScenario.archetype}
            appearance={currentScenario.appearance}
            expression={guestExpression}
            waitFor={currentStep.waitFor}
            stepRole={currentStep.stepRole}
            handsOverDocument={currentStep.handsOverDocument}
            document={currentScenario.document}
            staffLine={staffLine}
            showFurigana={effectiveShowFurigana}
            showTranslation={showTranslation}
            pmsActionNeeded={
              currentStep.waitFor === 'pms' &&
              completedPmsActions.length < requiredActions.length
            }
            onOpenPms={() => {
              retroAudio.keyClick(sfxEnabled);
              if (window.innerWidth < 1024) {
                setIsMemoCollapsed(true);
              }
              setIsPmsOpen(true);
            }}
            onInspectDocument={() => {
              retroAudio.keyClick(sfxEnabled);
              setIsInspectOpen(true);
            }}
            onRingBell={() => retroAudio.bell(sfxEnabled)}
            onSpeakStaff={(plain) => {
              if (isSequencingDialogue) {
                cancelPendingDialogueSequence(true);
              }
              speakSpeech(plain, true, { role: 'staff', language });
            }}
          />

          <StaffCounterBar
            language={language}
            staffLine={staffLine}
            showFurigana={effectiveShowFurigana}
            showTranslation={showTranslation}
            onSpeakStaff={(plain) => {
              if (isSequencingDialogue) {
                cancelPendingDialogueSequence(true);
              }
              speakSpeech(plain, true, { role: 'staff', language });
            }}
          />

          <DialogueBox
            language={language}
            guestName={currentScenario.guestName}
            guestNameRuby={currentScenario.guestNameRuby}
            step={currentStep}
            reactionReply={reactionReply}
            isSequencingDialogue={isSequencingDialogue}
            showFurigana={effectiveShowFurigana}
            showTranslation={showTranslation}
            ttsEnabled={ttsEnabled}
            onSpeakGuest={(plain) => {
              if (isSequencingDialogue) {
                cancelPendingDialogueSequence(true);
              }
              speakSpeech(plain, true, {
                role: 'guest',
                archetype: currentScenario.archetype,
                language,
              });
            }}
            onSpeakStaff={(plain) => {
              if (isSequencingDialogue) {
                cancelPendingDialogueSequence(true);
              }
              speakSpeech(plain, true, { role: 'staff', language });
            }}
            onSelectChoice={handleSelectDialogueChoice}
            onContinueAfterReply={() => advanceStep(rooms)}
            onOpenPms={() => {
              retroAudio.keyClick(sfxEnabled);
              if (window.innerWidth < 1024) {
                setIsMemoCollapsed(true);
              }
              setIsPmsOpen(true);
            }}
            pmsCompletedCount={completedPmsActions.length}
            pmsTotalRequired={requiredActions.length}
            onFinishPmsStep={() => advanceStep(rooms)}
          />
        </main>
      )}

      {isInspectOpen && currentScenario && (
        <IdInspectModal
          language={language}
          document={currentScenario.document}
          showFurigana={effectiveShowFurigana}
          showTranslation={showTranslation}
          onClose={() => setIsInspectOpen(false)}
        />
      )}

      {isPmsOpen && currentScenario && currentStep && (
        <PmsModal
          language={language}
          scenario={currentScenario}
          rooms={rooms}
          reservations={reservations}
          activeReservationId={activeReservationId}
          completedActions={completedPmsActions}
          requiredActions={requiredActions}
          showFurigana={effectiveShowFurigana}
          showTranslation={showTranslation}
          onClose={() => setIsPmsOpen(false)}
          onSelectActiveReservation={(id) => setActiveReservationId(id)}
          onCreateWalkin={handleCreateWalkin}
          onResolveDuplicate={handleResolveDuplicate}
          onVerifyId={handleVerifyId}
          onFlagDiscrepancy={handleFlagDiscrepancy}
          onAssignOrChangeRoom={handleAssignOrChangeRoom}
          onMarkMaintenance={handleMarkMaintenance}
          onReissueKey={handleReissueKey}
          onExtendStay={handleExtendStay}
          onStoreLuggage={handleStoreLuggage}
          onResolveLostFound={handleResolveLostFound}
          onProcessPayment={handleProcessPayment}
          onIssueReceipt={handleIssueReceipt}
          onReportMistake={(info) => {
            setPmsTotal((t) => t + 1);
            recordMistake({
              category: 'SOP / PMS',
              playerAction: info.playerAction,
              explanationJa: info.explanationJa,
              explanationEn: info.explanationEn,
              explanationId: info.explanationId,
              recommendedJa: info.recommendedJa,
              recommendedEn: info.recommendedEn,
              recommendedId: info.recommendedId,
              reputationPenalty: info.penalty,
            });
          }}
          onPlayKeyClick={() => retroAudio.keyClick(sfxEnabled)}
          onFinishPmsAndClose={() => {
            setIsPmsOpen(false);
            advanceStep(rooms);
          }}
        />
      )}

      {/* Top-Right Floating Stack: Always-Visible Task Memo + Correction Toast */}
      {screen === 'playing' && currentScenario && currentStep && (
        <div
          className={`fixed right-2 sm:right-3 z-[70] flex flex-col items-end gap-2 pointer-events-auto max-w-[calc(100vw-1rem)] sm:max-w-[calc(100vw-1.5rem)] max-h-[calc(100vh-100px)] overflow-hidden ${
            isPmsOpen ? 'top-2 lg:top-[60px]' : 'top-[52px] sm:top-[60px]'
          }`}
        >
          <TaskMemo
            language={language}
            scenario={currentScenario}
            step={currentStep}
            stepIdx={stepIdx}
            activeReservation={reservations.find((r) => r.id === activeReservationId)}
            completedPmsActions={completedPmsActions}
            isCollapsed={isMemoCollapsed}
            showTranslation={showTranslation}
            onToggleCollapse={() => setIsMemoCollapsed((c) => !c)}
          />

          {feedbackPopup && (
            <FeedbackToast
              language={language}
              feedback={feedbackPopup}
              showFurigana={effectiveShowFurigana}
              showTranslation={showTranslation}
              onSpeakStaff={(plain) =>
                speakSpeech(plain, true, { role: 'staff', language })
              }
              onDismiss={() => setFeedbackPopup(null)}
            />
          )}
        </div>
      )}

      {screen === 'paused' && (
        <PauseModal
          language={language}
          showTranslation={showTranslation}
          onToggleTranslation={() => setShowTranslation((v) => !v)}
          showFurigana={effectiveShowFurigana}
          onToggleFurigana={() => setShowFurigana((v) => !v)}
          ttsEnabled={ttsEnabled}
          onToggleTts={() => {
            setTtsEnabled((v) => {
              if (v) stopSpeech();
              return !v;
            });
          }}
          sfxEnabled={sfxEnabled}
          onToggleSfx={() => setSfxEnabled((v) => !v)}
          onResume={() => setScreen('playing')}
          onOpenKamus={() => {
            retroAudio.keyClick(sfxEnabled);
            setIsKamusOpen(true);
          }}
          onRestart={() => handleStartShift(shiftDay)}
          onBackToTitle={() => {
            cancelPendingDialogueSequence(false);
            setScreen('title');
          }}
        />
      )}

      {isKamusOpen && (
        <KamusModal
          language={language}
          entries={kamusEntries}
          showFurigana={effectiveShowFurigana}
          showTranslation={showTranslation}
          onToggleFurigana={() => setShowFurigana((v) => !v)}
          onSpeakWord={(plain) =>
            speakSpeech(plain, true, { role: 'staff', language })
          }
          onClose={() => {
            stopSpeech();
            setIsKamusOpen(false);
          }}
        />
      )}

      {screen === 'gameover' && (
        <ShiftReportModal
          language={language}
          stats={shiftStats}
          totalDailyShifts={TOTAL_DAILY_SHIFTS}
          showFurigana={effectiveShowFurigana}
          showTranslation={showTranslation}
          onRetryShift={() => handleStartShift(shiftDay)}
          onNextShift={() =>
            handleStartShift(Math.min(TOTAL_DAILY_SHIFTS, shiftDay + 1))
          }
          onOpenDailyPath={() => {
            cancelPendingDialogueSequence(false);
            setScreen('title');
            setOpenDailyPathSignal((n) => n + 1);
          }}
          onBackToTitle={() => {
            cancelPendingDialogueSequence(false);
            setScreen('title');
          }}
        />
      )}
    </div>
  );
}
