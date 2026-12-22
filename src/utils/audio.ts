import { AppLanguage, GuestArchetype } from '../types/game';

// Retro 8-bit Web Audio synthesizer + queued Dual-Language (ja/en) Web Speech API helper

let audioCtx: AudioContext | null = null;
export const STAFF_TO_GUEST_PAUSE_MS = 400; // Natural 300-500ms pause between Staff & Guest

let speechGenerationId = 0;
let stopGenerationId = 0;
let activeSequenceId = 0;
let activeSpeechFallbackTimer: number | null = null;
let activeSpeechStartWatchdog: number | null = null;
let activePauseTimer: number | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function tone(
  freq: number,
  duration: number,
  type: OscillatorType = 'square',
  volume = 0.06,
  delay = 0
) {
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export const retroAudio = {
  bell(enabled: boolean) {
    if (!enabled) return;
    tone(1318.5, 0.25, 'triangle', 0.09, 0);
    tone(2637, 0.35, 'sine', 0.04, 0.02);
  },
  blip(enabled: boolean) {
    if (!enabled) return;
    tone(520 + Math.random() * 60, 0.045, 'square', 0.03, 0);
  },
  keyClick(enabled: boolean) {
    if (!enabled) return;
    tone(680, 0.03, 'square', 0.025, 0);
  },
  cashRegister(enabled: boolean) {
    if (!enabled) return;
    tone(880, 0.08, 'square', 0.05, 0);
    tone(1318.5, 0.22, 'triangle', 0.07, 0.08);
  },
  errorBuzz(enabled: boolean) {
    if (!enabled) return;
    tone(165, 0.14, 'sawtooth', 0.06, 0);
    tone(130, 0.22, 'sawtooth', 0.06, 0.12);
  },
  successChime(enabled: boolean) {
    if (!enabled) return;
    tone(523.25, 0.09, 'square', 0.045, 0);
    tone(659.25, 0.09, 'square', 0.045, 0.09);
    tone(783.99, 0.18, 'triangle', 0.06, 0.18);
  },
  stamp(enabled: boolean) {
    if (!enabled) return;
    tone(220, 0.06, 'triangle', 0.08, 0);
    tone(140, 0.09, 'square', 0.04, 0.03);
  },
};

export interface SpeechProfileOptions {
  role?: 'staff' | 'guest';
  archetype?: GuestArchetype;
  language?: AppLanguage;
  onEnd?: () => void;
}

export function getVoiceParams(
  role: 'staff' | 'guest' = 'guest',
  archetype?: GuestArchetype
): { pitch: number; rate: number } {
  if (role === 'staff') {
    // Calm, crisp front desk hospitality tone
    return { pitch: 1.06, rate: 0.94 };
  }
  switch (archetype) {
    case 'salaryman':
      return { pitch: 0.86, rate: 0.98 };
    case 'business_woman':
      return { pitch: 1.16, rate: 1.0 };
    case 'foreign_tourist':
      return { pitch: 1.0, rate: 0.9 };
    case 'elderly_traveler':
      return { pitch: 0.8, rate: 0.84 };
    default:
      return { pitch: 0.96, rate: 0.96 };
  }
}

function clearPendingSpeechTimers() {
  if (typeof globalThis === 'undefined') return;
  if (activeSpeechFallbackTimer !== null) {
    globalThis.clearTimeout(activeSpeechFallbackTimer);
    activeSpeechFallbackTimer = null;
  }
  if (activeSpeechStartWatchdog !== null) {
    globalThis.clearTimeout(activeSpeechStartWatchdog);
    activeSpeechStartWatchdog = null;
  }
  if (activePauseTimer !== null) {
    globalThis.clearTimeout(activePauseTimer);
    activePauseTimer = null;
  }
}

export function getSpeechGenerationId(): number {
  return speechGenerationId;
}

export function stopSpeech() {
  speechGenerationId += 1;
  stopGenerationId += 1;
  activeSequenceId += 1;
  clearPendingSpeechTimers();
  const synth =
    typeof globalThis !== 'undefined'
      ? (globalThis as { speechSynthesis?: SpeechSynthesis }).speechSynthesis
      : undefined;
  if (synth && typeof synth.cancel === 'function') {
    try {
      synth.cancel();
    } catch {
      // ignore
    }
  }
}

export const stopJapaneseSpeech = stopSpeech;

export function speakSpeech(
  plainText: string,
  enabled: boolean,
  options: SpeechProfileOptions = {}
) {
  const { role = 'guest', archetype, language = 'id', onEnd } = options;

  if (!enabled || !plainText.trim()) {
    onEnd?.();
    return;
  }

  const synth =
    typeof globalThis !== 'undefined'
      ? (globalThis as { speechSynthesis?: SpeechSynthesis }).speechSynthesis
      : undefined;
  const UtteranceCtor =
    typeof globalThis !== 'undefined'
      ? (globalThis as { SpeechSynthesisUtterance?: typeof SpeechSynthesisUtterance })
          .SpeechSynthesisUtterance
      : undefined;

  if (!synth || !UtteranceCtor || typeof synth.speak !== 'function') {
    onEnd?.();
    return;
  }

  speechGenerationId += 1;
  const currentGen = speechGenerationId;
  clearPendingSpeechTimers();

  try {
    synth.cancel?.();
    const utterance = new UtteranceCtor(plainText);
    utterance.lang =
      language === 'en' ? 'en-US' : language === 'id' ? 'id-ID' : 'ja-JP';

    const { pitch, rate } = getVoiceParams(role, archetype);
    utterance.pitch = pitch;
    utterance.rate = rate;

    const voices = typeof synth.getVoices === 'function' ? synth.getVoices() : [];
    const targetPrefix =
      language === 'en' ? 'en' : language === 'id' ? 'id' : 'ja';
    const matchingVoices = voices.filter((v) =>
      v.lang.toLowerCase().startsWith(targetPrefix)
    );
    if (matchingVoices.length > 0) {
      if (language === 'en') {
        const preferredEn = matchingVoices.filter((v) => {
          const l = v.lang.toLowerCase();
          return l.startsWith('en-us') || l.startsWith('en-gb');
        });
        const pool = preferredEn.length > 0 ? preferredEn : matchingVoices;
        utterance.voice =
          role === 'staff' ? pool[0] : pool[pool.length - 1];
      } else if (language === 'id') {
        const preferredId = matchingVoices.filter((v) =>
          v.lang.toLowerCase().startsWith('id-id')
        );
        const pool = preferredId.length > 0 ? preferredId : matchingVoices;
        utterance.voice =
          role === 'staff' ? pool[0] : pool[pool.length - 1];
      } else {
        utterance.voice =
          role === 'staff'
            ? matchingVoices[0]
            : matchingVoices[matchingVoices.length - 1];
      }
    }

    let finished = false;
    let hasStarted = false;
    const finishOnce = () => {
      if (finished || currentGen !== speechGenerationId) return;
      finished = true;
      clearPendingSpeechTimers();
      onEnd?.();
    };

    utterance.onstart = () => {
      hasStarted = true;
      if (activeSpeechStartWatchdog !== null) {
        globalThis.clearTimeout(activeSpeechStartWatchdog);
        activeSpeechStartWatchdog = null;
      }
    };
    utterance.onend = finishOnce;
    utterance.onerror = finishOnce;

    // If the browser/OS has no matching voice or no active speech engine,
    // unblock cleanly via watchdog rather than throwing or stalling UI transitions.
    activeSpeechStartWatchdog = Number(
      globalThis.setTimeout(() => {
        if (!hasStarted && !finished && currentGen === speechGenerationId) {
          finishOnce();
        }
      }, matchingVoices.length > 0 ? 1800 : 750)
    );

    const msPerChar = language === 'en' ? 85 : language === 'id' ? 95 : 165;
    const estimatedMs = Math.min(
      12000,
      Math.max(1800, plainText.length * msPerChar)
    );
    activeSpeechFallbackTimer = Number(
      globalThis.setTimeout(finishOnce, estimatedMs)
    );

    synth.speak(utterance);
  } catch {
    clearPendingSpeechTimers();
    onEnd?.();
  }
}

export function speakJapanese(
  plainText: string,
  enabled: boolean,
  options: SpeechProfileOptions = {}
) {
  speakSpeech(plainText, enabled, {
    ...options,
    language: options.language ?? 'ja',
  });
}

export interface SequentialSpeechOptions {
  staffPlainText: string;
  guestPlainText?: string;
  ttsEnabled: boolean;
  archetype?: GuestArchetype;
  language?: AppLanguage;
  pauseMs?: number;
  onGuestTurnReady: () => void;
  onAllComplete?: () => void;
}

/**
 * Pure/testable sequential dialogue runner:
 * 1) Cancels any active speech and speaks the Staff line first (if TTS enabled).
 * 2) Waits for Staff completion + a 300-500ms natural pause (default 400ms).
 * 3) Invokes `onGuestTurnReady()` to reveal the guest's response line and speaks Guest TTS.
 */
export function runStaffThenGuestSequence(
  options: SequentialSpeechOptions,
  speakFn: typeof speakSpeech = speakSpeech,
  setTimeoutFn: (cb: () => void, ms: number) => number = (cb, ms) =>
    window.setTimeout(cb, ms)
) {
  const {
    staffPlainText,
    guestPlainText,
    ttsEnabled,
    archetype,
    language = 'ja',
    pauseMs = STAFF_TO_GUEST_PAUSE_MS,
    onGuestTurnReady,
    onAllComplete,
  } = options;

  const clampedPause = Math.max(300, Math.min(500, pauseMs));
  clearPendingSpeechTimers();
  activeSequenceId += 1;
  const mySeqId = activeSequenceId;
  const startStopGen = stopGenerationId;

  const triggerGuestPhase = () => {
    if (activeSequenceId !== mySeqId || stopGenerationId !== startStopGen) {
      return;
    }
    onGuestTurnReady();

    if (ttsEnabled && guestPlainText && guestPlainText.trim()) {
      speakFn(guestPlainText, true, {
        role: 'guest',
        archetype,
        language,
        onEnd: onAllComplete,
      });
    } else {
      onAllComplete?.();
    }
  };

  if (!ttsEnabled) {
    stopSpeech();
    const offlineGen = speechGenerationId;
    const offlineStopGen = stopGenerationId;
    const offlineSeqId = activeSequenceId;
    activePauseTimer = setTimeoutFn(() => {
      if (
        speechGenerationId !== offlineGen ||
        stopGenerationId !== offlineStopGen ||
        activeSequenceId !== offlineSeqId
      ) {
        return;
      }
      activePauseTimer = null;
      onGuestTurnReady();
      onAllComplete?.();
    }, clampedPause);
    return;
  }

  speakFn(staffPlainText, true, {
    role: 'staff',
    language,
    onEnd: () => {
      if (activeSequenceId !== mySeqId || stopGenerationId !== startStopGen) {
        return;
      }
      const afterStaffGen = speechGenerationId;
      activePauseTimer = setTimeoutFn(() => {
        if (
          activeSequenceId !== mySeqId ||
          stopGenerationId !== startStopGen ||
          speechGenerationId !== afterStaffGen
        ) {
          return;
        }
        activePauseTimer = null;
        triggerGuestPhase();
      }, clampedPause);
    },
  });
}

/**
 * Convenience wrapper speaking Staff -> Pause -> Guest.
 */
export function speakStaffThenGuest(
  staffPlainText: string,
  guestPlainText: string | undefined,
  enabled: boolean,
  archetype?: GuestArchetype,
  onGuestTurnReady?: () => void,
  language: AppLanguage = 'ja'
) {
  runStaffThenGuestSequence({
    staffPlainText,
    guestPlainText,
    ttsEnabled: enabled,
    archetype,
    language,
    onGuestTurnReady: onGuestTurnReady ?? (() => {}),
  });
}
